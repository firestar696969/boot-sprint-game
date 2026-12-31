// The car: an original 90s-style arcade sports car, built from code so there are no model files
// to download. Low pointed nose, wide rear haunches, smoked glass cabin, a full-width LED tail
// light and twin exhausts that spit flames on boost. Rivals use the same shape in other colours; the ghost is see-through.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { softDot } from "./util.js";

// Paint, glass and chrome never go far above white, so the glow effect only picks up lights and
// the sun. Without this a shiny car in sunshine glows all over.
const noGlow = shader => { shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", "outgoingLight = min( outgoingLight, vec3( 1.5 ) );\n#include <opaque_fragment>"); };
const shiny = opts => Object.assign(new THREE.MeshPhysicalMaterial(opts), { onBeforeCompile: noGlow });
// Lights brighter than white, so the glow effect picks them up.
const light = (color, power) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) });

// These are the same on every car.
const glass = shiny({ color: 0x0d1626, metalness: .7, roughness: .06, clearcoat: 1 });
const chrome = shiny({ color: 0xd9dee6, metalness: 1, roughness: .18 });
const trim = new THREE.MeshStandardMaterial({ color: 0x14161b, metalness: .2, roughness: .6 });
const rubber = new THREE.MeshStandardMaterial({ color: 0x101114, roughness: .85 });
const head = light(0xfff1cf, 2.3);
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

// The shape, from tail (z = -2.16) to nose (z = 2.3): half width, shoulder height, deck height.
const TAIL = -2.16, NOSE = 2.3;
const width = curve([[TAIL, 1.04], [-1.9, 1.17], [-1.3, 1.23], [-.7, 1.12], [-.15, 1.0], [.55, 1.0], [1.35, 1.12], [1.9, 1.02], [NOSE, .8]]);
const shoulder = curve([[TAIL, .93], [-1.9, 1.04], [-1.3, 1.12], [-.7, 1.0], [-.15, .86], [.55, .84], [1.35, .99], [1.85, .76], [NOSE, .47]]);
const deck = curve([[TAIL, .94], [-1.9, .99], [-1.3, .99], [-.7, .97], [-.15, .93], [.55, .89], [1.35, .76], [1.85, .61], [NOSE, .43]]);

export const WHEEL = .46;                       // wheel radius
const AXLES = [[1.36, .99], [-1.32, 1.05]];     // [z, distance of the wheel from the middle]
// The bottom edge of the body: flat, and arched up over each wheel.
function sill(z) {
  let y = .32;
  for (const [az] of AXLES) { const d = Math.abs(z - az), r = .57; if (d < r) y = Math.max(y, WHEEL + Math.sqrt(r * r - d * d)); }
  return y;
}

// Half a cross-section of the body at z, from the middle of the floor to the middle of the deck.
function section(z) {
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
const tube = (r, len, seg = 16, r2 = r) => new THREE.CylinderGeometry(r, r2, len, seg);

// What sets the three bodies apart: the roof line, how high they ride and what is bolted on.
const BODIES = {
  Comet: { roof: [[-1.3, .97], [-.75, 1.39], [-.35, 1.47], [.05, 1.43], [.78, .88]], from: -1.3, glassTail: -.74, lift: 0, wheel: 1 },
  Badger: { roof: [[-1.98, .97], [-1.8, 1.55], [-.5, 1.64], [.05, 1.52], [.78, .88]], from: -1.98, glassTail: -1.7, lift: .1, wheel: 1.12 },
  Arrow: { roof: [[-1.15, .97], [-.7, 1.23], [-.35, 1.3], [.0, 1.27], [.78, .88]], from: -1.15, glassTail: -.7, lift: -.03, wheel: 1 }
};

// The shapes of each body are worked out once and shared by every car of that kind.
const shapeCache = {};
function buildShapes(kind) {
  const style = BODIES[kind];
  const P = collector();
  const zs = []; for (let i = 0; i <= 72; i++) zs.push(TAIL + (NOSE - TAIL) * i / 72);
  const secs = zs.map(section);
  P.add("trim", loft(secs, zs, 0, 3));                     // floor and wheel wells
  P.add("paint", loft(secs, zs, 3, 9));                    // the painted body
  P.add("paint", cap(secs[0], TAIL, false)); P.add("paint", cap(secs.at(-1), NOSE, true));

  // Cabin: smoked glass all round with a painted roof and roof edges.
  const roof = curve(style.roof);
  const cz = []; for (let i = 0; i <= 40; i++) cz.push(style.from + (.78 - style.from) * i / 40);
  const cab = cz.map(z => {
    const t = roof(z), base = deck(z) - .02, rise = Math.max(0, t - base), k = Math.min(1, rise / .5);
    return [[.86 - .06 * k, base], [.84 - .26 * k, base + rise * .9], [(.84 - .26 * k) * .86, base + rise * .975], [0, base + rise]];
  });
  P.add("glass", loft(cab, cz, 0, 1));
  P.add("paint", loft(cab, cz, 1, 2));
  P.add("paint", loft(cab, cz, 2, 3, z => z > style.glassTail && z < .06));
  P.add("glass", loft(cab, cz, 2, 3, z => z <= style.glassTail || z >= .06));

  // Nose: splitter and slim LED headlights lying along the slope.
  P.add("trim", cube(1.6, .05, .24), 0, .29, 2.2);
  P.add("trim", cube(.9, .1, .05), 0, .37, 2.31);          // air intake
  for (const x of [-.54, .54]) {
    P.add("trim", cube(.56, .04, .24), x, deck(2.04) + .012, 2.04, .36, x > 0 ? .14 : -.14);
    P.add("head", cube(.46, .045, .085), x, deck(2.07) + .032, 2.07, .36, x > 0 ? .14 : -.14);
  }
  // Sides: skirts, door vents and mirrors.
  for (const s of [-1, 1]) {
    P.add("trim", cube(.12, .1, 1.5), s * 1.0, .33, 0);
    for (let k = 0; k < 3; k++) P.add("trim", cube(.05, .035, .5), s * (1.06 + k * .012), .56 + k * .085, -.6, .12);
    P.add("trim", cube(.2, .035, .05), s * .86, .99, .5);
    P.add("paint", cube(.14, .085, .1), s * .99, 1.02, .5, 0, s * .2);
  }
  // Tail: dark panel, full-width light bar, diffuser fins and twin exhausts.
  P.add("trim", cube(1.86, .26, .05), 0, .76, TAIL - .015);
  P.add("brake", cube(1.74, .085, .04), 0, .8, TAIL - .045);
  for (const y of [.665, .715]) P.add("chrome", cube(.95, .012, .03), 0, y, TAIL - .045);     // grille bars
  for (const x of [-.72, .72]) P.add("brake", cube(.3, .05, .04), x, .7, TAIL - .045);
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
  } else {
    // Speedster: two tail fins instead of a wing, and a pair of humps behind the seats.
    const fin = new THREE.Shape(); fin.moveTo(-.5, 0); fin.lineTo(.45, 0); fin.lineTo(-.4, .42); fin.lineTo(-.55, .4);
    const blade = new THREE.ExtrudeGeometry(fin, { depth: .05, bevelEnabled: false }); blade.translate(0, 0, -.025); blade.rotateY(-Math.PI / 2);
    for (const s of [-1, 1]) { P.add("paint", blade, s * .9, .96, -1.65); P.add("paint", tube(.04, .75, 12, .2), s * .42, 1.02, -1.45, -Math.PI / 2 + .2); }
  }

  // One wheel: rounded tyre, five-spoke rim and brake disc.
  const profile = [[.27, -.2], [.4, -.22], [.455, -.17], [WHEEL, -.08], [WHEEL, .08], [.455, .17], [.4, .22], [.27, .2]].map(([x, y]) => new THREE.Vector2(x, y));
  const tyre = new THREE.LatheGeometry(profile, 24); tyre.rotateZ(Math.PI / 2);
  const R = collector();
  const ring = new THREE.TorusGeometry(.29, .035, 8, 24); ring.rotateY(Math.PI / 2);
  for (const s of [-1, 1]) {
    R.add("rim", ring, s * .19);
    for (let k = 0; k < 10; k++) { const a = (Math.floor(k / 2) / 5 + (k % 2 ? .04 : -.04)) * Math.PI * 2; R.add("rim", cube(.035, .27, .036), s * .19, Math.cos(a) * .15, Math.sin(a) * .15, a); }   // five pairs of spokes
    R.add("rim", tube(.085, .05, 12), s * .2, 0, 0, 0, 0, Math.PI / 2);
  }

  // Boost flames: two see-through cones, orange outside and blue inside, pointing backwards.
  const flame = (r, len) => { const g = new THREE.ConeGeometry(r, len, 12, 1, true); g.translate(0, len / 2, 0); g.rotateX(-Math.PI / 2); return g; };

  return { body: P.merged(), tyre, rim: R.merged().rim, flameOuter: flame(.2, 2), flameInner: flame(.11, 1.1) };
}

const flameMat = (color, power) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const outerFire = flameMat(0xff7a1e, 1.8), innerFire = flameMat(0x3fb4ff, 2.6);
const glowTail = new THREE.SpriteMaterial({ map: softDot(), color: 0xff2a1e, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });

export function makeCar(paint = 0xeef1f5, ghost = false, kind = "Comet") {
  const style = BODIES[kind], shapes = shapeCache[kind] ||= buildShapes(kind);
  const car = new THREE.Group(), body = new THREE.Group(); car.add(body);
  const shell = new THREE.Group(); shell.position.y = style.lift; body.add(shell);   // the body, at its ride height
  car.rotation.order = "YXZ";                           // turn first, then tilt with the banked road
  // One material for all the painted panels, so the colour can be changed later.
  const skin = shiny({ color: paint, metalness: .55, roughness: .34, clearcoat: 1, clearcoatRoughness: .03 });
  // The tail light has its own material so it can brighten when braking.
  const brake = new THREE.MeshStandardMaterial({ color: 0x8c0f0f, emissive: 0xff1a14, emissiveIntensity: 2, roughness: .35 });
  const materials = { paint: skin, trim, glass, chrome, head, brake, caliper };
  for (const [key, geo] of Object.entries(shapes.body)) {
    const m = new THREE.Mesh(geo, materials[key]); m.castShadow = key === "paint" || key === "trim"; m.receiveShadow = key === "paint"; shell.add(m);
  }

  // Four wheels. "hub" turns for steering, "spin" rolls as the car moves.
  const wheels = [];
  for (const [z, out] of AXLES) for (const s of [-1, 1]) {
    const hub = new THREE.Group(), spin = new THREE.Group(); hub.position.set(s * out, WHEEL * style.wheel, z); hub.scale.setScalar(style.wheel); hub.add(spin);
    const tyre = new THREE.Mesh(shapes.tyre, rubber); tyre.castShadow = true;
    spin.add(tyre, new THREE.Mesh(shapes.rim, chrome));
    car.add(hub); wheels.push({ hub, spin, front: z > 0 });
  }

  // Flames stay hidden until a boost.
  const flames = [];
  for (const x of [-.55, .55]) {
    const f = new THREE.Group(); f.position.set(x, .47, TAIL - .14); f.visible = false;
    f.add(new THREE.Mesh(shapes.flameOuter, outerFire), new THREE.Mesh(shapes.flameInner, innerFire));
    shell.add(f); flames.push(f);
  }
  // A soft red halo behind the tail light while braking (also shows without the glow effect).
  const halo = new THREE.Sprite(glowTail.clone()); halo.position.set(0, .8, TAIL - .12); halo.scale.set(2.6, .7, 1); halo.visible = false; shell.add(halo);

  if (ghost) {
    const see = new THREE.MeshBasicMaterial({ color: 0x8fd0ff, transparent: true, opacity: .22, depthWrite: false });
    car.traverse(o => { if (o.isMesh) { o.material = see; o.castShadow = o.receiveShadow = false; } });
  }
  car.userData = { body, wheels, flames, halo, skin, brake, shiny: [skin, glass, chrome] };
  return car;
}
