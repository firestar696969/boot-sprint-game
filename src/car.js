// The cars: original arcade cars, built from code so there are no model files to download.
// Each one is a skin stretched over a list of outlines (see BODIES), with its own lights, wings
// and trim bolted on. None of them copies a real car. The rivals drive them too, and the ghost
// is a see-through one.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { softDot } from "./util.js";
import { buildBlockBody, cogShape, propellerShape, MOVING } from "./blockcar.js";
import { patterned, setPattern, shareAt, deepen } from "./paint.js";

// Paint, glass and chrome never go far above white, so the glow effect only picks up lights and
// the sun. Without this a shiny car in sunshine glows all over. Red, green and blue are turned down
// together: limiting each one by itself made red paint pink and blue paint pale in the sun.
const noGlow = shader => { shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", "float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );\nif ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;\n#include <opaque_fragment>"); };
// Car paint and chrome: shiny, but without the glow effect lighting up their reflections.
const shiny = opts => Object.assign(new THREE.MeshPhysicalMaterial(opts), { onBeforeCompile: noGlow });
// Lights brighter than white, so the glow effect picks them up.
const light = (color, power) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) });

// These are the same on every car.
const glass = shiny({ color: 0x0d1626, metalness: .7, roughness: .06, clearcoat: 1 });
// The materials that every car shares: chrome, dark trim, rubber, and the two kinds of lamp.
const chrome = shiny({ color: 0xd9dee6, metalness: 1, roughness: .18 });
const trim = new THREE.MeshStandardMaterial({ color: 0x14161b, metalness: .2, roughness: .6 });
const rubber = new THREE.MeshStandardMaterial({ color: 0x101114, roughness: .85 });
const head = light(0xfff1cf, 2.3);
const block = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .25, roughness: .62 }), ember = light(0xff7a1e, 1.5), brass = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: .25, roughness: .55 });      // for the car made of blocks
const caliper = new THREE.MeshStandardMaterial({ color: 0xd7262e, roughness: .4 });

// Smooth line through [z, value] points (Catmull-Rom), so the body flows instead of kinking.
function curve(keys) {
  return z => {
    let i = 0; while (i < keys.length - 2 && z > keys[i + 1][0]) i++;
    const [z0, a] = keys[Math.max(0, i - 1)], [z1, b] = keys[i], [z2, c] = keys[i + 1], [z3, d] = keys[Math.min(keys.length - 1, i + 2)];
    const t = THREE.MathUtils.clamp((z - z1) / (z2 - z1), 0, 1), h = z2 - z1;
    const m1 = (c - a) / Math.max(1e-3, z2 - z0) * h, m2 = (d - b) / Math.max(1e-3, z3 - z1) * h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * b + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * c + (t3 - t2) * m2;
  };
}

// Every car runs from the tail (z = -2.16) to the nose (z = 2.3).
const TAIL = -2.16, NOSE = 2.3;

/* ---------- what sets the bodies apart ---------- */
// Three outlines give each body its shape, as [z, value] points from tail to nose:
//   width = half its width, shoulder = the height of its sides, deck = the height down the middle.
// roof = the cabin's outline, front = where the windscreen meets the bonnet, glassTail = where
// the rear window starts, lift = how high it rides, wheel = wheel size, spokes = pairs per wheel.
const BODIES = {
  // Wedge-nosed coupe with wide hips and a big wing.
  Comet: {
    width: [[TAIL, 1.04], [-1.9, 1.17], [-1.3, 1.23], [-.7, 1.12], [-.15, 1.0], [.55, 1.0], [1.35, 1.12], [1.9, 1.02], [NOSE, .8]],
    shoulder: [[TAIL, .93], [-1.9, 1.04], [-1.3, 1.12], [-.7, 1.0], [-.15, .86], [.55, .84], [1.35, .99], [1.85, .76], [NOSE, .47]],
    deck: [[TAIL, .94], [-1.9, .99], [-1.3, .99], [-.7, .97], [-.15, .93], [.55, .89], [1.35, .76], [1.85, .61], [NOSE, .43]],
    roof: [[-1.3, .97], [-.75, 1.39], [-.35, 1.47], [.05, 1.43], [.78, .88]], from: -1.3, front: .78, glassTail: -.74, lift: 0, wheel: 1, spokes: 5
  },
  // Tall, square rally hatch.
  Badger: {
    width: [[TAIL, 1.05], [-1.9, 1.12], [-1.3, 1.17], [-.7, 1.07], [-.15, 1.03], [.55, 1.03], [1.35, 1.13], [1.9, 1.08], [NOSE, .96]],
    shoulder: [[TAIL, 1.0], [-1.9, 1.04], [-1.3, 1.07], [-.7, 1.0], [-.15, .97], [.55, .97], [1.35, 1.02], [1.9, .92], [NOSE, .72]],
    deck: [[TAIL, 1.0], [-1.9, 1.02], [-1.3, 1.02], [-.7, 1.02], [-.15, 1.02], [.55, 1.0], [1.35, .94], [1.9, .86], [NOSE, .68]],
    roof: [[-1.98, 1.0], [-1.8, 1.6], [-.5, 1.7], [.05, 1.6], [.8, .98]], from: -1.98, front: .8, glassTail: -1.7, lift: .1, wheel: 1.12, spokes: 4
  },
  // Low speedster with a long nose and a narrow waist.
  Arrow: {
    width: [[TAIL, .92], [-1.9, 1.08], [-1.3, 1.22], [-.7, 1.06], [-.15, .92], [.55, .94], [1.35, 1.13], [1.9, .95], [NOSE, .6]],
    shoulder: [[TAIL, .84], [-1.9, .98], [-1.3, 1.08], [-.7, .92], [-.15, .76], [.55, .75], [1.35, .98], [1.85, .68], [NOSE, .4]],
    deck: [[TAIL, .86], [-1.9, .9], [-1.3, .9], [-.7, .88], [-.15, .84], [.55, .78], [1.35, .64], [1.85, .5], [NOSE, .37]],
    roof: [[-1.15, .88], [-.7, 1.14], [-.35, 1.21], [.0, 1.18], [.9, .74]], from: -1.15, front: .9, glassTail: -.7, lift: -.03, wheel: 1, spokes: 7
  },
  // Muscle car: long flat bonnet, blunt nose, fastback roof and stripes.
  Thumper: {
    width: [[TAIL, 1.08], [-1.9, 1.14], [-1.3, 1.2], [-.7, 1.1], [-.15, 1.06], [.55, 1.06], [1.35, 1.14], [1.9, 1.1], [NOSE, 1.0]],
    shoulder: [[TAIL, .98], [-1.9, 1.04], [-1.3, 1.08], [-.7, 1.0], [-.15, .94], [.55, .95], [1.35, 1.0], [1.9, .95], [NOSE, .8]],
    deck: [[TAIL, 1.04], [-1.9, 1.03], [-1.3, 1.0], [-.7, .99], [-.15, .99], [.4, .98], [1.35, .95], [1.9, .91], [NOSE, .78]],
    roof: [[-1.85, 1.02], [-1.1, 1.3], [-.55, 1.45], [-.15, 1.43], [.42, .97]], from: -1.85, front: .42, glassTail: -.72, lift: .03, wheel: 1.06, spokes: 5
  },
  // Smooth electric featherweight with a bubble cabin and one long light across the nose.
  Wisp: {
    width: [[TAIL, .78], [-1.9, .98], [-1.3, 1.16], [-.7, 1.1], [-.15, 1.0], [.55, 1.0], [1.35, 1.12], [1.9, .98], [NOSE, .72]],
    shoulder: [[TAIL, .78], [-1.9, .92], [-1.3, 1.06], [-.7, .98], [-.15, .88], [.55, .86], [1.35, .98], [1.85, .78], [NOSE, .52]],
    deck: [[TAIL, .84], [-1.9, .95], [-1.3, 1.04], [-.7, 1.05], [-.15, 1.0], [.55, .92], [1.35, .8], [1.85, .66], [NOSE, .5]],
    roof: [[-1.75, .98], [-1.1, 1.27], [-.45, 1.43], [.1, 1.4], [1.15, .82]], from: -1.75, front: 1.15, glassTail: -1.3, lift: .02, wheel: .98, spokes: 9
  },
  // Little round bubble car. "size" shrinks the whole thing.
  Pebble: {
    width: [[TAIL, .8], [-1.9, 1.02], [-1.3, 1.18], [-.7, 1.16], [-.15, 1.14], [.55, 1.14], [1.35, 1.16], [1.9, 1.0], [NOSE, .74]],
    shoulder: [[TAIL, .86], [-1.9, 1.02], [-1.3, 1.12], [-.7, 1.08], [-.15, 1.04], [.55, 1.02], [1.35, 1.08], [1.9, .96], [NOSE, .74]],
    deck: [[TAIL, .94], [-1.9, 1.08], [-1.3, 1.16], [-.7, 1.16], [-.15, 1.14], [.55, 1.12], [1.35, 1.06], [1.9, .94], [NOSE, .74]],
    roof: [[-1.8, 1.08], [-1.3, 1.62], [-.6, 1.94], [.1, 1.94], [.75, 1.62], [1.4, 1.04]], from: -1.8, front: 1.4, glassTail: -1.2, lift: 0, wheel: .96, spokes: 6, size: .8
  },
  // Pickup on huge wheels, with an open bed behind the cabin.
  Mammoth: {
    width: [[TAIL, 1.08], [-1.9, 1.1], [-1.3, 1.12], [-.7, 1.1], [-.15, 1.08], [.55, 1.08], [1.35, 1.12], [1.9, 1.1], [NOSE, 1.0]],
    shoulder: [[TAIL, .9], [-1.9, .92], [-1.3, .94], [-.75, .95], [-.5, 1.02], [.55, 1.04], [1.35, 1.06], [1.9, 1.02], [NOSE, .9]],
    deck: [[TAIL, .9], [-1.9, .9], [-1.3, .9], [-.75, .92], [-.5, 1.06], [.55, 1.08], [1.35, 1.06], [1.9, 1.02], [NOSE, .9]],
    roof: [[-.62, 1.0], [-.5, 1.62], [-.1, 1.76], [.35, 1.72], [1.05, 1.08]], from: -.62, front: 1.05, glassTail: -.48, lift: .26, wheel: 1.34, spokes: 6
  },
  // Built from little blocks instead of a skin (blockcar.js).
  Gearloft: { blocks: true, lift: .06, wheel: 1.1, spokes: 4 }
};
// The outlines of one body, as smooth functions of z.
const outline = style => ({ width: curve(style.width), shoulder: curve(style.shoulder), deck: curve(style.deck) });

export const WHEEL = .46;                       // wheel radius
const AXLES = [[1.36, .99], [-1.32, 1.05]];     // [z, distance of the wheel from the middle]
// The bottom edge of the body: flat, and arched up over each wheel.
function sill(z) {
  let y = .32;
  for (const [az] of AXLES) { const d = Math.abs(z - az), r = .57; if (d < r) y = Math.max(y, WHEEL + Math.sqrt(r * r - d * d)); }
  return y;
}

// Half a cross-section of the body at z, from the middle of the floor to the middle of the deck.
function section({ width, shoulder, deck }, z) {
  const w = width(z), lo = sill(z), sh = Math.max(shoulder(z), lo + .07), top = deck(z), inner = Math.min(.7, w * .8);
  return [[0, .28], [inner, .28], [inner, lo], [w * .97, lo], [w * 1.0, lo + (sh - lo) * .55], [w * .96, sh - .05], [w * .84, sh], [w * .6, top + (sh - top) * .25], [w * .32, top + .015], [0, top + .03]];
}

// A skin stretched over cross-sections. Takes the points from "from" to "to" of each section,
// on both sides. Normals are smooth inside one skin and sharp between two skins.
function loft(sections, zs, from, to, keep = () => true) {
  const pos = [], index = [], m = to - from + 1;
  // Once for each side of the car: list the points, then join neighbours into triangles.
  for (const side of [1, -1]) {
    const base = pos.length / 3;
    zs.forEach((z, i) => { for (let k = from; k <= to; k++) pos.push(sections[i][k][0] * side, sections[i][k][1], z); });
    for (let i = 0; i < zs.length - 1; i++) {
      if (!keep((zs[i] + zs[i + 1]) / 2)) continue;
      for (let k = 0; k < m - 1; k++) {
        const a = base + i * m + k, b = a + 1, c = a + m, d = c + 1;
        if (side > 0) index.push(a, b, c, b, d, c); else index.push(a, c, b, b, c, d);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(index); g.computeVertexNormals();
  return g;
}

// The flat face that closes the nose or the tail.
function cap(points, z, front) {
  const shape = new THREE.Shape([...points.map(([x, y]) => new THREE.Vector2(x, y)), ...points.slice(1, -1).reverse().map(([x, y]) => new THREE.Vector2(-x, y))]);
  const g = new THREE.ShapeGeometry(shape); if (!front) g.rotateY(Math.PI); g.translate(0, 0, z);
  return g;
}

// Collects pieces by material, so each material is drawn once per car.
function collector() {
  const lists = new Map();
  return {
    // Put one shape in place (position, then tilt) and file it under its material.
    add(key, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
      const g = geo.index ? geo.toNonIndexed() : geo.clone();
      g.deleteAttribute("uv");
      g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
      if (!lists.has(key)) lists.set(key, []);
      lists.get(key).push(g);
    },
    // Glue each material's shapes into a single shape.
    merged() { return Object.fromEntries([...lists].map(([k, l]) => [k, mergeGeometries(l)])); }
  };
}

// Short names for a box and a tube.
const cube = (w, h, d) => new THREE.BoxGeometry(w, h, d);
// The tube stands upright. r2 = the radius of its other end, if that differs.
const tube = (r, len, seg = 16, r2 = r) => new THREE.CylinderGeometry(r, r2, len, seg);

// Boost flames: two see-through cones, orange outside and blue inside, pointing backwards.
const flame = (r, len) => { const g = new THREE.ConeGeometry(r, len, 12, 1, true); g.translate(0, len / 2, 0); g.rotateX(-Math.PI / 2); return g; };

// The shapes of each body are worked out once and shared by every car of that kind.
const shapeCache = {};
// The car made of blocks: its body, square-cut wheels and the parts that turn.
function buildBlocks() {
  const P = collector(), flat = g => { g = g.toNonIndexed(); g.computeVertexNormals(); g.deleteAttribute("uv"); return g; };
  buildBlockBody(P, AXLES, TAIL);
  const tyre = flat(new THREE.LatheGeometry([[.3, -.2], [WHEEL, -.2], [WHEEL, .2], [.3, .2]].map(([x, y]) => new THREE.Vector2(x, y)), 10)); tyre.rotateZ(Math.PI / 2);
  const R = collector(); for (const s of [-1, 1]) { for (let k = 0; k < 2; k++) R.add("rim", cube(.06, .62, .12), s * .17, 0, 0, k * Math.PI / 2); R.add("rim", cube(.1, .2, .2), s * .18); }
  return { lamp: .78, body: P.merged(), tyre, rim: R.merged().rim, flameOuter: flame(.2, 2), flameInner: flame(.11, 1.1),
    moving: { cog: cogShape(mergeGeometries, .42, 10, .07, 0xd9a441), pinion: cogShape(mergeGeometries, .24, 7, .07, 0xb96a42), propeller: propellerShape(mergeGeometries, .44) } };
}
// Works out all the shapes of one kind of car. That takes a moment, so each kind is only built once and then shared.
function buildShapes(kind) {
  if (BODIES[kind].blocks) return buildBlocks();
  const style = BODIES[kind], lines = outline(style), { width, deck } = lines;
  const P = collector();
  const zs = []; for (let i = 0; i <= 72; i++) zs.push(TAIL + (NOSE - TAIL) * i / 72);
  const secs = zs.map(z => section(lines, z));
  P.add("trim", loft(secs, zs, 0, 3));                     // floor and wheel wells
  P.add("paint", loft(secs, zs, 3, 9));                    // the painted body
  P.add("paint", cap(secs[0], TAIL, false)); P.add("paint", cap(secs.at(-1), NOSE, true));

  // Cabin: smoked glass all round with a painted roof and roof edges.
  const roof = curve(style.roof);
  const cz = []; for (let i = 0; i <= 40; i++) cz.push(style.from + (style.front - style.from) * i / 40);
  const cab = cz.map(z => {
    const t = roof(z), base = deck(z) - .02, rise = Math.max(0, t - base), k = Math.min(1, rise / .5);
    return [[.86 - .06 * k, base], [.84 - .26 * k, base + rise * .9], [(.84 - .26 * k) * .86, base + rise * .975], [0, base + rise]];
  });
  P.add("glass", loft(cab, cz, 0, 1));
  P.add("paint", loft(cab, cz, 1, 2));
  const screen = style.front - .72;                        // where the windscreen starts
  P.add("paint", loft(cab, cz, 2, 3, z => z > style.glassTail && z < screen));
  P.add("glass", loft(cab, cz, 2, 3, z => z <= style.glassTail || z >= screen));
  // Door pillars over the side glass, door lines and handles.
  for (const s of [-1, 1]) {
    const pillar = Math.max(style.glassTail + .1, -.62), foot = deck(pillar);
    P.add("paint", cube(.05, roof(pillar) - foot, .11), s * .71, (roof(pillar) + foot) / 2 - .02, pillar, 0, 0, s * .42);
    for (const z of [-.62, .62]) P.add("trim", cube(.012, .42, .018), s * (width(z) + .003), .66, z, 0, 0, s * -.04);
    P.add("chrome", cube(.03, .03, .16), s * (width(-.42) + .005), .78, -.42);
  }

  // Nose: a splitter, an air intake, and the kind of headlights this body has.
  const nose = width(2.2), blunt = deck(NOSE) - .43;        // blunt = how much taller the nose is than the Comet's
  P.add("trim", cube(nose * 1.85, .05, .24), 0, .29, 2.2);
  P.add("trim", cube(nose * 1.1, .1 + blunt * .7, .05), 0, .38 + blunt * .3, 2.31);
  if (kind === "Pebble") {                                  // two big round eyes and a small grille
    for (const s of [-1, 1]) { P.add("chrome", tube(.2, .1, 20), s * .56, .82, 2.14, Math.PI / 2 - .12); P.add("head", tube(.155, .1, 20), s * .56, .825, 2.16, Math.PI / 2 - .12); }
    P.add("chrome", cube(.5, .03, .03), 0, .62, 2.32); P.add("chrome", cube(.38, .03, .03), 0, .54, 2.32);
  } else if (["Badger", "Thumper", "Mammoth"].includes(kind)) {   // round lamps in the grille
    P.add("trim", cube(nose * 1.8, .2, .04), 0, deck(NOSE) - .13, 2.3);
    for (const x of kind !== "Thumper" ? [-.66, .66] : [-.76, -.5, .5, .76]) { P.add("chrome", tube(.115, .05, 18), x, deck(NOSE) - .13, 2.32, Math.PI / 2); P.add("head", tube(.09, .05, 18), x, deck(NOSE) - .13, 2.335, Math.PI / 2); }
    for (const y of [-.2, -.13, -.06]) P.add("chrome", cube(.74, .014, .03), 0, deck(NOSE) + y, 2.325);
  } else if (kind === "Wisp") P.add("head", cube(1.16, .045, .05), 0, deck(2.2) + .005, 2.24, .5);                      // one long strip
  else for (const x of [-.54, .54]) {                       // slim lights lying along the slope
    P.add("trim", cube(.56, .04, .24), x * nose / .85, deck(2.04) + .012, 2.04, .36, x > 0 ? .14 : -.14);
    P.add("head", cube(.46, .045, .085), x * nose / .85, deck(2.07) + .032, 2.07, .36, x > 0 ? .14 : -.14);
  }
  // Sides: skirts, door vents and mirrors.
  for (const s of [-1, 1]) {
    P.add("trim", cube(.12, .1, 1.5), s * 1.0, .33, 0);
    if (kind === "Comet" || kind === "Arrow") for (let k = 0; k < 3; k++) P.add("trim", cube(.05, .035, .5), s * (width(-.9) - .06 + k * .012), .56 + k * .085, -.9, .12);
    const my = deck(style.front - .28) + .1, mx = width(style.front - .28);
    P.add("trim", cube(.2, .035, .05), s * (mx - .14), my - .03, style.front - .28);
    P.add("paint", cube(.14, .085, .1), s * mx, my, style.front - .28, 0, s * .2);
  }
  // Tail: a dark panel with this body's own lights, a number plate, diffuser fins and twin exhausts.
  const back = width(TAIL), ty = deck(TAIL) - .16;          // ty = the height of the lights
  P.add("trim", cube(back * 1.8, .26, .05), 0, ty - .02, TAIL - .015);
  if (kind === "Badger" || kind === "Pebble") for (const s of [-1, 1]) for (const y of [0, .15]) P.add("brake", tube(.075, .05, 16), s * (back - .2), ty - .08 + y, TAIL - .04, Math.PI / 2);
  else if (kind === "Thumper") for (const s of [-1, 1]) for (let k = 0; k < 3; k++) P.add("brake", cube(.15, .16, .04), s * (back - .2 - k * .2), ty, TAIL - .045);
  else {
    P.add("brake", cube(back * 1.67, .085, .04), 0, ty + .02, TAIL - .045);
    if (kind === "Comet") for (const x of [-.72, .72]) P.add("brake", cube(.3, .05, .04), x, ty - .08, TAIL - .045);
    if (kind === "Arrow") for (const s of [-1, 1]) P.add("brake", tube(.07, .05, 16), s * .62, ty - .1, TAIL - .04, Math.PI / 2);
  }
  P.add("chrome", cube(.44, .12, .02), 0, ty - .085, TAIL - .05); P.add("trim", cube(.34, .05, .02), 0, ty - .085, TAIL - .055);
  P.add("trim", cube(1.7, .14, .3), 0, .36, TAIL + .08, -.25);
  for (const x of [-.24, 0, .24]) P.add("trim", cube(.035, .13, .36), x, .31, TAIL);
  for (const x of [-.55, .55]) {
    P.add("chrome", tube(.095, .2), x, .47, TAIL - .04, Math.PI / 2);
    P.add("trim", tube(.068, .02), x, .47, TAIL - .145, Math.PI / 2);
  }
  // Behind the spokes: a dark brake disc and a red caliper.
  for (const [z, out] of AXLES) for (const s of [-1, 1]) {
    P.add("trim", tube(.25, .04, 20), s * (out + .08), WHEEL, z, 0, 0, Math.PI / 2);
    P.add("caliper", cube(.07, .14, .2), s * (out + .125), WHEEL + .15, z);
  }
  if (kind === "Comet") {
    // Rear wing on two stands, with end plates.
    const foil = new THREE.Shape(); foil.moveTo(-.22, 0); foil.quadraticCurveTo(.02, .09, .22, .02); foil.quadraticCurveTo(0, -.02, -.22, 0);
    const wing = new THREE.ExtrudeGeometry(foil, { depth: 2.08, bevelEnabled: false, curveSegments: 6 });
    wing.translate(0, 0, -1.04); wing.rotateY(-Math.PI / 2);
    P.add("paint", wing, 0, 1.27, -1.93, -.08);
    for (const s of [-1, 1]) { P.add("trim", cube(.05, .2, .46), s * 1.05, 1.3, -1.93); P.add("trim", cube(.07, .3, .16), s * .66, 1.11, -1.89, -.2); }
    // Engine deck: a row of slats to let the heat out.
    for (let k = 0; k < 5; k++) P.add("trim", cube(.9, .03, .06), 0, deck(-1.34 - k * .12) + .03, -1.34 - k * .12);
  } else if (kind === "Badger") {
    // Rally hatch: a small wing off the roof, a row of lamps over the windscreen and mud flaps.
    P.add("paint", cube(1.3, .06, .34), 0, 1.57, -1.86, -.12);
    P.add("trim", cube(1.0, .05, .09), 0, 1.57, .02);
    for (const x of [-.36, -.12, .12, .36]) { P.add("trim", cube(.19, .14, .09), x, 1.65, .02); P.add("head", cube(.14, .09, .02), x, 1.65, .07); }
    for (const s of [-1, 1]) P.add("trim", cube(.36, .32, .04), s * 1.02, .3, -1.92);
    // Black arches bolted over the wheels.
    const flare = new THREE.TorusGeometry(.62, .055, 6, 16, Math.PI); flare.rotateY(Math.PI / 2);
    for (const [z] of AXLES) for (const s of [-1, 1]) P.add("trim", flare, s * (width(z) - .01), WHEEL - .02, z);
  } else if (kind === "Thumper") {
    // Muscle car: a pair of stripes from nose to tail, a bonnet scoop and a small lip on the boot.
    const strip = (from, to, height) => { for (const s of [-1, 1]) for (let k = 0; k < 16; k++) { const z0 = from + (to - from) * k / 16, z1 = from + (to - from) * (k + 1) / 16, y0 = height(z0), y1 = height(z1); P.add("trim", cube(.2, .012, Math.hypot(z1 - z0, y1 - y0) + .012), s * .2, (y0 + y1) / 2 + .034, (z0 + z1) / 2, -Math.atan2(y1 - y0, z1 - z0)); } };
    strip(style.front, NOSE - .06, deck); strip(style.glassTail, screen, z => roof(z) - .03);
    P.add("paint", cube(.62, .13, .7), 0, deck(1.15) + .07, 1.15, .05); P.add("trim", cube(.52, .08, .03), 0, deck(1.5) + .085, 1.505);
    P.add("paint", cube(2.0, .07, .26), 0, deck(TAIL) + .07, -2.05, .22);
  } else if (kind === "Wisp") {
    // Featherweight: a slim ring of a wing that flows out of the tail, and covers over the rear wheels.
    P.add("paint", cube(1.7, .045, .3), 0, 1.16, -2.0, -.1);
    for (const s of [-1, 1]) { P.add("paint", cube(.045, .32, .3), s * .84, 1.02, -1.98, -.15); P.add("trim", cube(.03, .1, 1.1), s * (width(1.36) - .02), .4, .55); }
  } else if (kind === "Pebble") {
    // Bubble car: a suitcase strapped to the roof rack, and an aerial with a ball on top.
    for (const s of [-1, 1]) P.add("chrome", cube(.04, .04, .9), s * .42, 1.98, -.3);
    for (const z of [-.62, 0]) P.add("chrome", cube(.88, .03, .04), 0, 2.0, z);
    P.add("caliper", cube(.66, .22, .44), 0, 2.12, -.32); for (const s of [-1, 1]) P.add("trim", cube(.05, .235, .455), s * .2, 2.12, -.32);
    P.add("trim", tube(.012, .7, 6), .6, 1.75, -1.4, -.3); P.add("head", new THREE.IcosahedronGeometry(.055, 1), .6, 2.1, -1.51);
  } else if (kind === "Mammoth") {
    // Pickup: walls round the bed, a roll bar with lamps, a bull bar, a snorkel and black arches.
    for (const s of [-1, 1]) { P.add("paint", cube(.1, .34, 1.5), s * 1.03, 1.05, -1.38); P.add("trim", cube(.13, .04, 1.52), s * 1.03, 1.235, -1.38); }
    P.add("paint", cube(2.0, .34, .09), 0, 1.05, -2.1); P.add("trim", cube(1.94, .03, 1.42), 0, .925, -1.38);
    for (const s of [-1, 1]) { P.add("trim", tube(.05, .72, 10), s * .82, 1.52, -.86); P.add("trim", tube(.045, .95, 10), s * .82, 1.45, -1.18, .72); }
    P.add("trim", tube(.05, 1.7, 10), 0, 1.86, -.86, 0, 0, Math.PI / 2);
    for (const x of [-.54, -.18, .18, .54]) { P.add("trim", tube(.12, .1, 14), x, 1.98, -.86, Math.PI / 2); P.add("head", tube(.095, .1, 14), x, 1.98, -.84, Math.PI / 2); }
    for (const x of [-.42, .42]) P.add("chrome", tube(.04, .62, 10), x, .62, 2.44);
    for (const y of [.4, .66, .92]) P.add("chrome", tube(.04, y > .9 ? .9 : 1.5, 10), 0, y, 2.45, 0, 0, Math.PI / 2);
    P.add("trim", tube(.05, .95, 10), 1.0, 1.42, .78); P.add("trim", cube(.13, .13, .16), 1.0, 1.9, .82);
    const flare = new THREE.TorusGeometry(.64, .07, 6, 16, Math.PI); flare.rotateY(Math.PI / 2);
    for (const [z] of AXLES) for (const s of [-1, 1]) P.add("trim", flare, s * (width(z) - .01), WHEEL - .02, z);
    P.add("caliper", tube(.3, .16, 16), -.35, 1.03, -1.5); P.add("rubber", new THREE.TorusGeometry(.36, .14, 8, 18), -.35, 1.06, -1.5, Math.PI / 2);     // the spare wheel
  } else {
    // Speedster: two tail fins instead of a wing, and a pair of humps behind the seats.
    const fin = new THREE.Shape(); fin.moveTo(-.5, 0); fin.lineTo(.45, 0); fin.lineTo(-.4, .42); fin.lineTo(-.55, .4);
    const blade = new THREE.ExtrudeGeometry(fin, { depth: .05, bevelEnabled: false }); blade.translate(0, 0, -.025); blade.rotateY(-Math.PI / 2);
    for (const s of [-1, 1]) { P.add("paint", blade, s * .9, .96, -1.65); P.add("paint", tube(.04, .75, 12, .2), s * .42, 1.02, -1.45, -Math.PI / 2 + .2); }
  }

  // One wheel: rounded tyre, five-spoke rim and brake disc.
  const profile = [[.27, -.2], [.4, -.22], [.455, -.17], [WHEEL, -.08], [WHEEL, .08], [.455, .17], [.4, .22], [.27, .2]].map(([x, y]) => new THREE.Vector2(x, y));
  const tyre = new THREE.LatheGeometry(profile, 24); tyre.rotateZ(Math.PI / 2);
  const R = collector(), N = style.spokes;
  const ring = new THREE.TorusGeometry(.29, .035, 8, 24); ring.rotateY(Math.PI / 2);
  for (const s of [-1, 1]) {
    R.add("rim", ring, s * .19);
    for (let k = 0; k < N * 2; k++) { const a = (Math.floor(k / 2) / N + (k % 2 ? .2 : -.2) / N) * Math.PI * 2; R.add("rim", cube(.035, .27, .15 / N + .006), s * .19, Math.cos(a) * .15, Math.sin(a) * .15, a); }   // pairs of spokes
    R.add("rim", tube(.085, .05, 12), s * .2, 0, 0, 0, 0, Math.PI / 2);
  }

  return { lamp: ty, body: P.merged(), tyre, rim: R.merged().rim, flameOuter: flame(.2, 2), flameInner: flame(.11, 1.1) };
}

// The fire from the exhausts: bright, see-through and glowing.
const flameMat = (color, power) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const outerFire = flameMat(0xff6a14, 1.15), innerFire = flameMat(0x2f9cff, 1.25);     // brighter than this and their glow bleaches the car
const glowTail = new THREE.SpriteMaterial({ map: softDot(), color: 0xff2a1e, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });

// Give one car its own wheel colour. Chrome is what every car starts with.
export function paintRims(car, color) {
  const u = car.userData; let own = u.rimSkin;
  if (!own) { own = u.rimSkin = shiny({ color, metalness: .75, roughness: .24, envMap: chrome.envMap, envMapIntensity: .95 }); u.shiny.push(own); for (const r of u.rims) r.material = own; }
  own.color.set(color);
}

// A simple one-piece copy of a car, drawn instead of the real one when it is far away. The real
// one takes 15 drawing jobs, and from that distance nobody can tell.
const FAR = 85;              // metres from the camera
const farPaint = new THREE.MeshLambertMaterial({ vertexColors: true });
// The simple car that is drawn when one is far away: a few blocks in the right colours instead of every detail.
function farCopy(shapes, style, paint, art) {
  const second = art.uSecond.value, mixed = new THREE.Color(), colours = { paint, trim: 0x14161b, glass: 0x2b3850, chrome: 0xb9bec8, head: 0xffffff, brake: 0xff2a1e, caliper: 0xd7262e, rubber: 0x101114, ember: 0xff8a2a, block: 0xffffff }, list = [], c = new THREE.Color();
  // Adds one coloured block to it, at this place and size.
  const part = (geo, colour, x = 0, y = 0, z = 0, size = 1) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(), n = g.attributes.position.count, colors = new Float32Array(n * 3); c.set(colour);
    if (g.attributes.color) colors.set(g.attributes.color.array); else for (let i = 0; i < n; i++) c.toArray(colors, i * 3);       // blocks bring their own colours
    if (colour === paint) for (let i = 0, at = g.attributes.position; i < n; i++) deepen(mixed.copy(c).lerp(second, shareAt(art, at.getX(i), at.getY(i), at.getZ(i)))).toArray(colors, i * 3);
    g.deleteAttribute("uv"); g.scale(size, size, size); g.translate(x, y, z); g.setAttribute("color", new THREE.BufferAttribute(colors, 3)); list.push(g);
  };
  for (const [key, geo] of Object.entries(shapes.body)) if (colours[key] !== undefined) part(geo, colours[key], 0, style.lift, 0);
  for (const [z, out] of AXLES) for (const s of [-1, 1]) { const at = [s * out, WHEEL * style.wheel, z, style.wheel]; part(shapes.tyre, 0x101114, ...at); part(shapes.rim, style.blocks ? 0xd9a441 : 0xc9cdd6, ...at); }
  const mesh = new THREE.Mesh(mergeGeometries(list).scale(style.size || 1, style.size || 1, style.size || 1), farPaint); mesh.castShadow = true; mesh.visible = false; list.forEach(g => g.dispose());
  return mesh;
}
// Swap between the real car and its simple copy. Swapping back happens a little closer, so a car
// that hovers around the limit does not flicker between the two.
export function pickDetail(car, camera) {
  // A zoomed-in camera brings things closer, so the angle of its view counts too.
  const u = car.userData, away = car.position.distanceTo(camera.position) * Math.tan(camera.fov * Math.PI / 360) / .6, simple = away > (u.far?.visible ? FAR - 10 : FAR);
  if (!u.far && !simple) return;
  if (!u.far) car.add(u.far = u.makeFar());
  if (u.far.visible === simple) return;
  u.far.visible = simple; u.body.visible = !simple; for (const w of u.wheels) w.hub.visible = !simple;
}
// Change the colours of a finished car: the paint, and a pattern in a second colour (see paint.js).
export function repaint(car, colour, pattern = "Plain", second = 0xffffff) {
  const u = car.userData; u.skin.color.set(colour); setPattern(u.art, pattern, second);
  if (u.far) { u.far.geometry.dispose(); u.far.removeFromParent(); u.far = null; u.body.visible = true; for (const w of u.wheels) w.hub.visible = true; }
}

// A whole car, ready to put in the scene. paint = its colour, ghost = see-through, kind = which car (a name from CARS).
// userData holds the parts that move or change: body, wheels, paint, lamps and flames.
export function makeCar(paint = 0xeef1f5, ghost = false, kind = "Comet") {
  const boss = kind === "Admin"; if (boss) kind = "Arrow";   // the admin car (admin.js) is an Arrow with a golden crown
  const style = BODIES[kind], shapes = shapeCache[kind] ||= buildShapes(kind);
  const car = new THREE.Group(), body = new THREE.Group(), size = style.size || 1; car.add(body);
  const shell = new THREE.Group(); shell.position.y = style.lift; shell.scale.setScalar(size); body.add(shell);   // the body, at its ride height
  car.rotation.order = "YXZ";                           // turn first, then tilt with the banked road
  // One material for all the painted panels, so the colour can be changed later.
  const skin = shiny({ color: paint, metalness: .55, roughness: .34, clearcoat: 1, clearcoatRoughness: .03 });
  const art = patterned(skin);
  // The tail light has its own material so it can brighten when braking.
  const brake = new THREE.MeshStandardMaterial({ color: 0x8c0f0f, emissive: 0xff1a14, emissiveIntensity: 2, roughness: .35 });
  const materials = { paint: skin, trim, glass, chrome, head, brake, caliper, rubber, block, ember };
  for (const [key, geo] of Object.entries(shapes.body)) {
    const m = new THREE.Mesh(geo, materials[key]); m.castShadow = ["paint", "trim", "block"].includes(key); m.receiveShadow = key === "paint" || key === "block"; shell.add(m);
  }

  // Four wheels. "hub" turns for steering, "spin" rolls as the car moves.
  const wheels = [], rims = [];
  for (const [z, out] of AXLES) for (const s of [-1, 1]) {
    const hub = new THREE.Group(), spin = new THREE.Group(); hub.position.set(s * out * size, WHEEL * style.wheel * size, z * size); hub.scale.setScalar(style.wheel * size); hub.add(spin);
    const tyre = new THREE.Mesh(shapes.tyre, rubber); tyre.castShadow = true;
    const rim = new THREE.Mesh(shapes.rim, style.blocks ? brass : chrome); rims.push(rim); spin.add(tyre, rim);
    car.add(hub); wheels.push({ hub, spin, front: z > 0 });
  }

  // Cogs and propellers turn with the wheels, and slowly when the car stands still. Each works out its own turn just before it is drawn.
  if (shapes.moving) for (const [what, x, y, z, turns, axis] of MOVING(TAIL)) {
    const part = new THREE.Mesh(shapes.moving[what], block); part.position.set(x, y, z); part.castShadow = true; shell.add(part);
    part.onBeforeRender = () => { part.rotation[axis] = (wheels[0].spin.rotation.x + performance.now() * .0012) * turns; };
  }

  // Flames stay hidden until a boost.
  const flames = [];
  for (const x of [-.55, .55]) {
    const f = new THREE.Group(); f.position.set(x, .47, TAIL - .14); f.visible = false;
    f.add(new THREE.Mesh(shapes.flameOuter, outerFire), new THREE.Mesh(shapes.flameInner, innerFire));
    shell.add(f); flames.push(f);
  }
  // A soft red halo behind the tail light while braking (also shows without the glow effect).
  const halo = new THREE.Sprite(glowTail.clone()); halo.position.set(0, shapes.lamp, TAIL - .12); halo.scale.set(2.6, .7, 1); halo.visible = false; shell.add(halo);

  if (boss) {                                                // five points and a band, in gold, on the roof
    const gold = new THREE.MeshStandardMaterial({ color: 0xffc93c, metalness: .9, roughness: .25, emissive: 0x7a4b00, emissiveIntensity: .6 }), crown = new THREE.Group();
    crown.add(new THREE.Mesh(new THREE.CylinderGeometry(.34, .3, .16, 15, 1, true), gold)); gold.side = THREE.DoubleSide;
    for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.ConeGeometry(.11, .3, 6), gold), a = k / 5 * Math.PI * 2; p.position.set(Math.sin(a) * .31, .2, Math.cos(a) * .31); crown.add(p); }
    crown.position.set(0, 1.36, -.35); shell.add(crown);
  }

  if (ghost) {
    const see = new THREE.MeshBasicMaterial({ color: 0x8fd0ff, transparent: true, opacity: .22, depthWrite: false });
    car.traverse(o => { if (o.isMesh) { o.material = see; o.castShadow = o.receiveShadow = false; } });
  }
  car.userData = { art, makeFar: () => farCopy(shapes, style, skin.color, art), body, wheels, rims, flames, halo, skin, brake, shiny: [skin, glass, chrome] };
  return car;
}
