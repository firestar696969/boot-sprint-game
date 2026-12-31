// Builds the world for one track: road, guardrails, ground, sky, scenery, jumps, boost pads,
// obstacles and checkpoints. The same track id always builds the same track.
//
// The road is stored as a list of "samples", one every STEP metres. Each sample has:
//   pos    where it is        t  which way the road goes      r  which way is left
//   y      road height        lift  extra height from a jump ramp
//   bank   how much the road tilts in a bend (height gained per metre to the left)
//   patch  true on dirt, sand or ice        curve  how sharply the road bends here
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { CONFIG } from "./config.js";
import { clamp, mat, box, label, rng, hash, turnTo, softDot } from "./util.js";

export const ROAD = 8;     // half the road width in metres
export const STEP = 2;     // metres between samples
const V = THREE.Vector3;
const SLICE = 200;          // length of one slice of scenery, in metres
// How much higher the road is "off" metres to the left of the middle, because of banking.
export const tilt = (s, off) => s.bank * clamp(off, -ROAD - 1, ROAD + 1);

// The kinds of scenery, each with its own golden-hour sky. A lower "grip" means the car slides
// more on the patches. sky = [overhead, middle, horizon]; hills = far, middle and near ridges.
export const BIOMES = {
  woods: {
    sky: [0x2a5bb8, 0x7db8e8, 0xffd59a], sun: 0xffd58a, light: 0xffdcae, fill: [0xcfe3ff, 0x4c6a34], fog: 0xd9d3ac,
    cloud: 0xfff0dc, ground: 0x3f9448, hills: [0x86a5b8, 0x4f8a86, 0x2c6450], road: 0x666e7e, patch: 0x96714a, patchName: "dirt", grip: 4.2, dust: 0x9c7c55
  },
  desert: {
    sky: [0x3a3f9c, 0xf0707c, 0xffc163], sun: 0xffa640, light: 0xffbd78, fill: [0xffd0b0, 0x8a4a30], fog: 0xf0a26c,
    cloud: 0xffc3b0, ground: 0xd9914f, hills: [0xc9707a, 0xa8505a, 0x7e3a44], road: 0x596480, patch: 0xd29a58, patchName: "sand", grip: 3.5, dust: 0xe0b47c
  },
  highlands: {
    sky: [0x1f2466, 0x8d6cc4, 0xffb4a8], sun: 0xffc9c0, light: 0xffd2cc, fill: [0xc3c6ff, 0x55607e], fog: 0xc7a6c6,
    cloud: 0xf3c9e0, ground: 0xb6c4d4, hills: [0x9d8cc0, 0x6b649c, 0x474a78], road: 0x586178, patch: 0xbfe6f7, patchName: "ice", grip: 1.8, dust: 0xe8f4ff
  }
};
// Made-up sponsors for the signs over the road. Edit freely; do not use real company names.
const SPONSORS = [["KERBSTONE TYRES", "#16c7b7"], ["VELTRA FUEL", "#ffb21f"], ["BRAKEWELL", "#38a5ff"], ["PISTONLEAF OIL", "#8fd14f"], ["TORQUELLO", "#ff5d73"]];

// Asphalt: small stones, plus the darker grooves that tyres wear into each lane. One copy of the
// picture covers the whole width of the road.
function asphalt() {
  const size = 512, c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d"), R = rng(7), px = m => (m + ROAD) / (ROAD * 2) * size;
  g.fillStyle = "#dcdcdc"; g.fillRect(0, 0, size, size);
  for (const lane of [-4.2, 0, 4.2]) for (const wheel of [-1.05, 1.05]) {
    const x = px(lane + wheel), w = 26, fade = g.createLinearGradient(x - w, 0, x + w, 0);
    fade.addColorStop(0, "rgba(20,20,25,0)"); fade.addColorStop(.5, "rgba(20,20,25,.24)"); fade.addColorStop(1, "rgba(20,20,25,0)");
    g.fillStyle = fade; g.fillRect(x - w, 0, w * 2, size);
    for (let k = 0; k < 5; k++) {                        // thin rubber streaks inside the groove
      g.fillStyle = `rgba(15,15,18,${.06 + R() * .1})`; g.fillRect(x - 12 + R() * 24, R() * size, 1 + R() * 2, 40 + R() * 160);
    }
  }
  for (let i = 0; i < 40000; i++) {                       // small stones, light and dark
    const v = 180 + Math.floor(R() * 75); g.fillStyle = `rgba(${v},${v},${v},.6)`;
    g.fillRect(R() * size, R() * size, 1 + R(), 1 + R());
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
export const grain = asphalt();       // main.js turns its filtering up as high as the device allows

// Materials shared by every track.
export const steel = new THREE.MeshStandardMaterial({ color: 0xdfe4ec, metalness: .8, roughness: .38, side: THREE.DoubleSide });
export const solid = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });   // shapes with their own colours
const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd9a0).multiplyScalar(2.4) });

// Glue several coloured shapes into one, so a whole tree or pole is drawn in one go.
// Each part is [geometry, colour, x, y, z, turnZ].
export function shape(parts) {
  return mergeGeometries(parts.map(([geo, color, x = 0, y = 0, z = 0, rz = 0]) => {
    // Copy each part, move it into place and paint every corner of it one colour.
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.deleteAttribute("uv"); if (rz) g.rotateZ(rz); g.translate(x, y, z);
    const c = new THREE.Color(color), n = g.attributes.position.count, colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) colors.set([c.r, c.g, c.b], i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }));
}
export const cyl = (a, b, h, s = 7) => new THREE.CylinderGeometry(a, b, h, s);
const cone = (r, h, s = 8) => new THREE.ConeGeometry(r, h, s);
export const cube = (w, h, d) => new THREE.BoxGeometry(w, h, d);

// The plants and rocks of each biome, as [main tree, second tree, rock].
export const PLANTS = {
  woods: () => [
    shape([[cyl(.3, .45, 2), 0x6b472c, 0, 1], [cone(2.7, 3.6), 0x22703c, 0, 3.3], [cone(2.1, 3.2), 0x2c8847, 0, 4.9], [cone(1.4, 2.6), 0x46a455, 0, 6.4]]),
    shape([[cyl(.28, .4, 2.6), 0x6b472c, 0, 1.3], [new THREE.IcosahedronGeometry(2.1, 0), 0x6aa83a, 0, 3.9], [new THREE.IcosahedronGeometry(1.5, 0), 0x8cbc42, 1.1, 4.8], [new THREE.IcosahedronGeometry(1.3, 0), 0x4f9a3c, -1.2, 3.4]]),
    shape([[new THREE.DodecahedronGeometry(1.5), 0x8b9284, 0, .6]])
  ],
  desert: () => [
    shape([[cyl(.55, .65, 5, 8), 0x3f7d52, 0, 2.5], [new THREE.SphereGeometry(.55, 8, 4), 0x3f7d52, 0, 5], [cyl(.34, .34, 1.4), 0x4b8d5c, .95, 2.4, 0, Math.PI / 2], [cyl(.36, .36, 1.8), 0x4b8d5c, 1.6, 3.2], [new THREE.SphereGeometry(.36, 7, 4), 0x4b8d5c, 1.6, 4.1], [cyl(.32, .32, 1.1), 0x4b8d5c, -.85, 3.2, 0, Math.PI / 2], [cyl(.33, .33, 1.3), 0x4b8d5c, -1.35, 3.8]]),
    shape([[cyl(1.9, 2.4, 3.2, 7), 0xb0603f, 0, 1.6], [cyl(1.4, 1.75, 2.2, 7), 0xc4754a, .2, 4.2], [cyl(1.1, 1.3, .7, 7), 0x8e4634, .2, 5.6]]),
    shape([[new THREE.DodecahedronGeometry(1.6), 0xb5683f, 0, .5], [new THREE.DodecahedronGeometry(.8), 0xc98456, 1.7, .2]])
  ],
  highlands: () => [
    shape([[cyl(.25, .35, 1.4), 0x5a4a44, 0, .7], [cone(2.2, 4.2, 7), 0x2e5450, 0, 3], [cone(1.6, 3.2, 7), 0x3b6860, 0, 4.9], [cone(.95, 2, 7), 0xf2f6ff, 0, 6.2]]),
    shape([[cone(2.6, 4.6, 5), 0x77809c, 0, 2.3], [cone(1.15, 2, 5), 0xf4f7ff, 0, 3.75]]),
    shape([[new THREE.DodecahedronGeometry(1.7), 0x8f97ac, 0, .6], [new THREE.DodecahedronGeometry(1), 0xeef3fb, .2, 1.6]])
  ]
};

// Sky: a huge ball around the camera that shades from the horizon up, with a low sun,
// soft clouds and three rows of mountains.
export function makeSky(biome, R) {
  const g = new THREE.Group();
  const own = o => Object.assign(o, { userData: { own: true } });       // thrown away with the track
  // The sky ball, shaded bottom to top.
  const geo = new THREE.SphereGeometry(760, 32, 40), colors = [], c = new THREE.Color();
  const [top, mid, low] = biome.sky.map(v => new THREE.Color(v)), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    if (y < 110) c.lerpColors(low, mid, clamp(y / 110, 0, 1)); else c.lerpColors(mid, top, clamp((y - 110) / 260, 0, 1));
    colors.push(c.r, c.g, c.b);
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.add(new THREE.Mesh(geo, own(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: true }))));

  // The low sun and the glow around it.
  const sunAt = new V(190, 115, 600);
  const halo = new THREE.Sprite(own(new THREE.SpriteMaterial({ map: softDot(), color: biome.sun, fog: false, transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false })));
  halo.position.copy(sunAt); halo.scale.set(420, 300, 1); g.add(halo);
  const sun = new THREE.Mesh(new THREE.CircleGeometry(30, 32), own(new THREE.MeshBasicMaterial({ color: new THREE.Color(biome.sun).multiplyScalar(3), fog: false })));
  sun.position.copy(sunAt); sun.lookAt(0, 0, 0); g.add(sun);

  for (let i = 0; i < 12; i++) {                                       // long, soft clouds
    const a = i / 12 * Math.PI * 2 + R() * .3, far = 560, y = 90 + R() * 150;
    const puff = new THREE.Sprite(own(new THREE.SpriteMaterial({ map: softDot(), color: biome.cloud, fog: false, transparent: true, opacity: .35 + R() * .3, depthWrite: false })));
    puff.position.set(Math.sin(a) * far, y, Math.cos(a) * far); puff.scale.set(160 + R() * 180, 18 + R() * 30, 1); g.add(puff);
  }

  // Mountain rows: a jagged outline all the way round. Further rows fade into the sky.
  biome.hills.forEach((color, row) => {
    const radius = 660 - row * 55, seg = 96, pos = [], col = [], base = new THREE.Color(color).lerp(low, [.5, .28, .08][row]);
    const snow = biome.patchName === "ice" ? new THREE.Color(0xf6e6f2).lerp(low, [.35, .2, .05][row]) : null;
    const tall = [150, 100, 55][row], heights = [];
    for (let i = 0; i < seg; i++) heights.push((i % 2 ? .35 + R() * .3 : .65 + R() * .35) * tall * (.75 + .25 * Math.sin(i * .37 + row * 2)));
    for (let i = 0; i < seg; i++) {
      const a0 = i / seg * Math.PI * 2, a1 = (i + 1) / seg * Math.PI * 2, h0 = heights[i], h1 = heights[(i + 1) % seg];
      const v = (a, y) => [Math.sin(a) * radius, y, Math.cos(a) * radius];
      const tri = (pts, cols) => pts.forEach((q, k) => { pos.push(...q); col.push(cols[k].r, cols[k].g, cols[k].b); });
      const foot = base.clone().lerp(low, .35);
      tri([v(a0, -70), v(a1, -70), v(a1, h1 - 25)], [foot, foot, base]);
      tri([v(a0, -70), v(a1, h1 - 25), v(a0, h0 - 25)], [foot, base, base]);
      // Snow on the tall peaks: a small triangle just in front of the summit.
      const prev = heights[(i + seg - 1) % seg], da = a1 - a0;
      if (snow && h0 > tall * .62 && h0 >= prev && h0 >= h1) {
        const at = (aa, y) => [Math.sin(aa) * (radius - 2), y, Math.cos(aa) * (radius - 2)];
        tri([at(a0, h0 - 25), at(a0 - da * .55, h0 + (prev - h0) * .55 - 25), at(a0 + da * .55, h0 + (h1 - h0) * .55 - 25)], [snow, snow, snow]);
      }
    }
    const mg = new THREE.BufferGeometry();
    mg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); mg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    const ridge = new THREE.Mesh(mg, own(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })));
    ridge.frustumCulled = false; g.add(ridge);
  });
  return g;
}

// Melt all the plain coloured boxes that never move (gantries, stands, sign posts) into one shape
// per slice. Hundreds of little drawing jobs become a handful, which phones care about a lot.
function bake(world, slice) {
  world.updateMatrixWorld(true);
  const found = [];
  const walk = o => {
    if (o.userData.moving || o.userData.keep) return;
    if (o.isMesh && !o.isInstancedMesh && o.material.isMeshLambertMaterial && !o.material.map && !o.material.vertexColors) found.push(o);
    o.children.forEach(walk);
  };
  walk(world);
  // Copy each box's colour into its corners, then pile the boxes up by slice.
  const parts = new Map(), at = new THREE.Vector3();
  for (const m of found) {
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    g.deleteAttribute("uv"); g.applyMatrix4(m.matrixWorld);
    const c = m.material.color, n = g.attributes.position.count, colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) colors.set([c.r, c.g, c.b], i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const into = slice(at.setFromMatrixPosition(m.matrixWorld).z);
    if (!parts.has(into)) parts.set(into, []);
    parts.get(into).push(g); m.geometry.dispose(); m.removeFromParent();
  }
  for (const [into, list] of parts) {
    const mesh = new THREE.Mesh(mergeGeometries(list), solid);
    mesh.castShadow = true; into.add(mesh); list.forEach(g => g.dispose());
  }
}

// Throw away the previous track (or the open map) so memory does not pile up.
export function clearTrack(scene, old) {
  if (old) {
    scene.remove(old.world, old.sky);
    for (const root of [old.world, old.sky]) root.traverse(o => {
      if (!o.isSprite) o.geometry?.dispose();
      const m = o.material;
      if (m?.userData?.own) m.dispose(); else if (m?.map && m.map !== grain && !o.isSprite) { m.map.dispose(); m.dispose(); }
      o.dispose?.();
    });
  }
}

// Build the whole track for one id. The numbered steps below go in order.
export function buildTrack(scene, id, old) {
  clearTrack(scene, old);
  const world = new THREE.Group(), extra = new THREE.Group(); world.add(extra); scene.add(world);   // "extra" is hidden on Low
  // Scenery is filed in slices along the track, so slices far off in the haze can be skipped.
  const slices = new Map();
  const slice = (z, parent = world) => {
    const key = (parent === extra ? "x" : "w") + Math.floor(z / SLICE);
    if (!slices.has(key)) { const g = new THREE.Group(); g.userData.z = (Math.floor(z / SLICE) + .5) * SLICE; parent.add(g); slices.set(key, g); }
    return slices.get(key);
  };
  const R = rng(hash(id));   // this track's own repeatable random numbers
  const D = rng(hash(id + "scenery"));   // a second set just for looks, so looks never move the road
  const biomeName = Object.keys(BIOMES)[Math.floor(R() * 3)], biome = BIOMES[biomeName];
  for (let i = 0; i < 390; i++) R();     // skip ahead: keeps each day's road exactly as it was
  const sky = makeSky(biome, D); scene.add(sky);
  scene.fog = new THREE.FogExp2(biome.fog, .0023);

  // 1. Place control points. The road always heads "forwards" (the turn is limited),
  //    so it can never loop back and cross itself.
  const pts = [new V(0, 0, -60), new V(0, 0, 0), new V(0, 0, 70)];
  let h = 0, y = 0; const p = pts[2].clone();
  for (let i = 0; i < 38; i++) {
    h = clamp(h + (R() - .5) * 2.3, -1.45, 1.45);
    y = clamp(y + (R() - .5) * 15, -12, 22);
    p.x += Math.sin(h) * 66; p.z += Math.cos(h) * 66; p.y = y; pts.push(p.clone());
  }
  for (let i = 0; i < 3; i++) { p.x += Math.sin(h) * 55; p.z += Math.cos(h) * 55; pts.push(p.clone()); }

  // 2. Draw a smooth line through them and cut it into evenly spaced samples.
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  const n = Math.floor(curve.getLength() / STEP), S = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, pos = curve.getPointAt(u), t = curve.getTangentAt(u).setY(0).normalize();
    S.push({ pos, t, r: new V(t.z, 0, -t.x), patch: false, lift: 0, curve: 0, bank: 0 });
  }
  for (let i = 3; i < n - 3; i++) S[i].curve = turnTo(Math.atan2(S[i - 3].t.x, S[i - 3].t.z), Math.atan2(S[i + 3].t.x, S[i + 3].t.z)) / (6 * STEP);

  // The race runs between two sample numbers, leaving road to line up on and to slow down on.
  const start = 24, finish = n - 40, span = finish - start;
  const along = f => Math.floor(start + span * f);         // sample number at a fraction of the race

  // 3. Features on the road.
  // Patches of dirt, sand or ice, then jump ramps.
  for (let k = 0; k < 6; k++) { const a = along(.08 + k * .15 + R() * .05); for (let i = a; i < a + 30; i++) if (S[i]) S[i].patch = true; }
  for (let k = 0; k < 5; k++) {                             // ramps rise over 8 samples, then drop
    const a = along(.14 + k * .18 + R() * .03); for (let i = 0; i < 8; i++) S[a + i].lift = 2.6 * (i + 1) / 8;
  }
  S.forEach(s => s.y = s.pos.y + s.lift);

  // Banking: bends tilt so the outside edge is higher. Flat near ramps and the start.
  const average = (list, reach) => list.map((_, i) => { let sum = 0, k = 0; for (let j = Math.max(0, i - reach); j <= Math.min(n, i + reach); j++) { sum += list[j]; k++; } return sum / k; });
  const raw = average(S.map(s => s.curve), 8).map((c, i) => S.slice(Math.max(0, i - 6), i + 12).some(s => s.lift) || i < start + 10 ? 0 : clamp(-c * 6.5, -.12, .12));
  average(raw, 5).forEach((b, i) => S[i].bank = b);

  // A "ribbon" is a strip that follows the road. offA and offB are how far its edges sit
  // from the middle, dyA and dyB how high. Road, kerbs, rails and ground all use it.
  const ribbon = (offA, offB, dyA, dyB, colorOf, lifted, material, shadows = true) => {
    const pos = [], col = [], uv = [], c = new THREE.Color();
    const map = material === grain;
    // Two triangles for each pair of neighbouring samples.
    for (let i = 0; i < n; i++) {
      const a = S[i], b = S[i + 1];
      const P = (s, off, dy) => [s.pos.x + s.r.x * off, (lifted && !(b.lift < a.lift) ? s.y : s.pos.y) + tilt(s, off) + dy, s.pos.z + s.r.z * off];
      const q = [P(a, offA, dyA), P(a, offB, dyB), P(b, offB, dyB), P(a, offA, dyA), P(b, offB, dyB), P(b, offA, dyA)];
      c.set(colorOf(i)); for (const v of q) { pos.push(...v); col.push(c.r, c.g, c.b); }
      const v0 = i * STEP / (ROAD * 2), v1 = (i + 1) * STEP / (ROAD * 2); uv.push(0, v0, 1, v0, 1, v1, 0, v0, 1, v1, 0, v1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, material?.isMaterial ? material : Object.assign(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, map: map ? grain : null }), { userData: { own: !map } }));
    if (map) m.material.userData.own = true;
    m.receiveShadow = shadows; m.frustumCulled = false; world.add(m);
  };
  // The road, painted lines and curbs. Normals point up for both windings.
  ribbon(ROAD, -ROAD, 0, 0, i => S[i].lift ? 0x3d8bff : S[i].patch ? biome.patch : biome.road, true, grain);
  ribbon(.16, -.16, .03, .03, i => (i % 6 < 3 && !S[i].patch && !S[i].lift ? 0xfff6d8 : S[i].patch ? biome.patch : biome.road), true);
  for (const side of [-1, 1]) {
    // ribbons run "left edge to right edge" so their surface faces up on both sides of the road
    const flat = (a, b, ya, yb, colors, lifted = true) => side > 0 ? ribbon(b, a, yb, ya, colors, lifted) : ribbon(-a, -b, ya, yb, colors, lifted);
    flat(ROAD - .5, ROAD - .2, .035, .035, i => S[i].patch ? biome.patch : 0xf2f4f7);
    // Raised red-and-white curb: a slope up, a flat top and a slope down. Stripes are 2 m long.
    const stripes = i => (i % 2 ? 0xf7f4ee : 0xe0262c);
    flat(ROAD - .05, ROAD + .2, .02, .18, stripes);
    flat(ROAD + .2, ROAD + .62, .18, .18, stripes);
    flat(ROAD + .62, ROAD + .82, .18, 0, stripes);
    flat(ROAD + .82, ROAD + 1.3, -.02, -.02, () => 0x3c3f47);                 // gravel strip under the rail
    flat(ROAD + 1.3, 26, -.05, -3, () => biome.ground, false);
    flat(26, 80, -3, -28, () => biome.ground, false);
    flat(80, 130, -28, -52, () => biome.ground, false);
    // Metal guardrail: two bright rails on posts.
    for (const [a, b] of [[.42, .62], [.74, .94]]) ribbon(side * (ROAD + .98), side * (ROAD + .98), a, b, () => 0xffffff, true, steel, false);
  }
  // A flat floor far below, so there is never a gap under the hills.
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), mat(biome.ground));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, -58, 1200); floor.userData.keep = true; world.add(floor);

  // 4. Scenery. "Instanced" meshes draw hundreds of copies of one shape very cheaply.
  const dummy = new THREE.Object3D();
  const scatter = (geo, material, list, { parent = world, shadow = false } = {}) => {
    const groups = new Map();
    for (const s of list) { const g = slice(s.v.z, parent); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(s); }
    for (const [g, items] of groups) {
      const m = new THREE.InstancedMesh(geo, material, items.length);
      items.forEach((s, i) => { dummy.position.copy(s.v); dummy.rotation.set(0, s.rot || 0, 0); dummy.scale.setScalar(s.sc || 1); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); });
      m.castShadow = shadow; m.computeBoundingSphere(); g.add(m);
    }
  };
  // Height of the ground "off" metres from the road.
  const groundAt = (s, off, side) => s.pos.y + tilt(s, side * Math.min(off, ROAD + 1)) - (off < 26 ? .05 + (off - ROAD - 1.3) / 16.7 * 2.95 : off < 80 ? 3 + (off - 26) / 54 * 25 : 28 + (off - 80) / 50 * 24);
  // True if a spot is well away from every part of the road.
  const clear = v => S.every((s, i) => i % 4 || (s.pos.x - v.x) ** 2 + (s.pos.z - v.z) ** 2 > (ROAD + 5) ** 2);
  const spots = [];
  for (let i = 0; i < n; i += 3) for (const side of [-1, 1]) {
    if (R() < .25) continue;
    const off = 13 + R() * 40, s = S[i], v = s.pos.clone().addScaledVector(s.r, side * off);
    if (!clear(v)) continue;
    v.y = groundAt(s, off, side);
    spots.push({ v, sc: .7 + R() * .8, rot: R() * 7 });
  }
  const [treeA, treeB, rock] = PLANTS[biomeName]();
  const near = a => a.v.distanceToSquared(S[Math.min(n, Math.max(0, Math.round(a.v.z / STEP)))].pos) < 900;
  const mainSpots = spots.filter((_, i) => i % 5);
  scatter(treeA, solid, mainSpots.filter((_, i) => i % 3), { shadow: true });
  scatter(treeB, solid, mainSpots.filter((_, i) => !(i % 3)), { shadow: true });
  scatter(rock, solid, spots.filter((_, i) => !(i % 5)));
  // A thicker second wall of trees further out (skipped on Low).
  const far = [];
  for (let i = 0; i < n; i += 2) for (const side of [-1, 1]) {
    const off = 34 + D() * 60, s = S[i], v = s.pos.clone().addScaledVector(s.r, side * off).addScaledVector(s.t, D() * 4);
    if (!clear(v)) continue;
    v.y = groundAt(s, off, side);
    far.push({ v, sc: .9 + D() * 1.1, rot: D() * 7 });
  }
  scatter(treeA, solid, far.filter((_, i) => i % 3), { parent: extra });
  scatter(treeB, solid, far.filter((_, i) => !(i % 3)), { parent: extra });
  // Tufts and stones right beside the road; they rush past and sell the speed.
  const tufts = [];
  for (let i = 0; i < n; i += 2) for (const side of [-1, 1]) {
    const off = ROAD + 2.4 + D() * 5, s = S[i], v = s.pos.clone().addScaledVector(s.r, side * off).addScaledVector(s.t, D() * 4);
    v.y = groundAt(s, off, side);
    tufts.push({ v, sc: .22 + D() * .3, rot: D() * 7 });
  }
  scatter(shape([[cone(.9, 1.6, 5), biomeName === "desert" ? 0x9a8a3c : biomeName === "woods" ? 0x57a845 : 0xdfe8f2, 0, .7], [cone(.7, 1.1, 5), biomeName === "desert" ? 0xb59a48 : biomeName === "woods" ? 0x7cbb47 : 0xc4d3e4, .7, .5]]), solid, tufts, { parent: extra });

  // Street lamps with glowing heads, every 30 metres, alternating sides.
  const poles = [], heads = [];
  for (let i = 8; i < n - 4; i += 15) {
    const s = S[i], side = (i / 15) % 2 < 1 ? 1 : -1, yaw = Math.atan2(s.t.x, s.t.z) + (side > 0 ? 0 : Math.PI);
    const v = s.pos.clone().addScaledVector(s.r, side * (ROAD + 2.1)); v.y = s.y - s.lift + tilt(s, side * (ROAD + 1)) - .1;
    poles.push({ v, rot: yaw }); heads.push({ v: v.clone().addScaledVector(s.r, -side * 1.7).add(new V(0, 6.35, 0)), rot: yaw });
  }
  scatter(shape([[cyl(.1, .16, 6.5, 6), 0x4a505c, 0, 3.25], [cube(1.9, .1, .1), 0x4a505c, -.9, 6.5], [cube(.66, .12, .36), 0x2c3038, -1.7, 6.46]]), solid, poles);
  scatter(cube(.5, .07, .26), lamp, heads);
  // Guardrail posts.
  const posts = [];
  for (let i = 0; i <= n; i += 2) for (const side of [-1, 1]) { const s = S[i], v = s.pos.clone().addScaledVector(s.r, side * (ROAD + 1.04)); v.y = (i && S[i - 1].lift > s.lift ? s.pos.y : s.y) + tilt(s, side * (ROAD + 1)) + .42; posts.push({ v, rot: Math.atan2(s.t.x, s.t.z) }); }
  scatter(cube(.12, 1.06, .16), mat(0x565d69), posts);

  // Gantries: steel frames over the road carrying the sponsors' signs.
  const gantry = (i, text, color, tall = 7.6) => {
    const s = S[i], g = new THREE.Group(), half = ROAD + 1.7;
    for (const x of [-half, half]) {
      box(.55, tall + 3, .55, 0x596170, x, (tall - 3) / 2, 0, g);
      box(1.2, .5, 1.2, 0x2a2f38, x, .1, 0, g);
    }
    for (const h2 of [tall - .2, tall + 2.1]) box(half * 2 + .55, .22, .3, 0x596170, 0, h2, .12, g);
    for (let x = -half + 1.2; x < half - 1; x += 2.4) { const brace = box(.12, 2.6, .12, 0x747d8d, x, tall + .95, .2, g); brace.rotation.z = (Math.round(x / 2.4) % 2 ? .75 : -.75); }
    const face = label(text, ROAD * 2 - 1, 2.1, "#11141d", "#ffffff"); face.position.set(0, tall + .95, -.14); face.rotation.y = Math.PI; g.add(face);
    box(ROAD * 2 - .7, .22, .12, color, 0, tall + 2.0, -.14, g); box(ROAD * 2 - .7, .22, .12, color, 0, tall - .1, -.14, g);
    for (const x of [-6, -2, 2, 6]) { const bulb = new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .2), lamp); bulb.position.set(x, tall - .38, -.1); g.add(bulb); }
    g.position.set(s.pos.x, s.y, s.pos.z); g.lookAt(g.position.clone().add(s.t)); world.add(g);
  };
  // Sample numbers of the four checkpoints. Sponsor gates go in between them.
  const cps = [1, 2, 3, 4].map(k => along(k / 5) + 10);
  for (let i = 150, k = 0; i < n - 60; i += 190, k++) {
    if (S[i].lift || cps.some(c => Math.abs(c - i) < 30)) continue;
    const [name, color] = SPONSORS[k % SPONSORS.length]; gantry(i, name, color);
  }

  // Grandstands with a crowd beside the start and the finish.
  const crowd = [], standAt = [start + 6, start + 20, finish - 20, finish - 6];
  for (const i of standAt) for (const side of [-1, 1]) {
    // Steps, posts and a roof, then people standing in the front rows.
    const s = S[i], g = new THREE.Group();
    for (let row = 0; row < 5; row++) box(1.7, 1 + row * .8, 14, row % 2 ? 0x9aa3b5 : 0x828ca0, side * row * 1.7, (1 + row * .8) / 2, 0, g);
    for (const z of [-7, 0, 7]) box(.22, 9, .22, 0x596170, side * 8.2, 4.5, z, g);
    const roof = box(7.6, .24, 15, i < start + 14 ? 0x3d8bff : 0xe5453b, side * 5, 9, 0, g); roof.rotation.z = side * .12;
    g.position.copy(s.pos).addScaledVector(s.r, side * (ROAD + 3.6)); g.position.y -= 1; g.rotation.y = Math.atan2(s.t.x, s.t.z); world.add(g);
    for (let row = 0; row < 3; row++) for (let k = -6; k <= 6; k += 1.5) {
      const v = s.pos.clone().addScaledVector(s.r, side * (ROAD + 3.6 + row * 2)).addScaledVector(s.t, k + R() * .5);
      v.y = s.pos.y + 1 + row; crowd.push({ v, sc: 1, rot: R() * 7, row });
    }
  }
  // The crowd: little people in four shirt colours.
  const fans = [0xe5453b, 0x3d8bff, 0xf2b824, 0xf2f4f7].map(shirt => shape([[cube(.36, .48, .24), shirt, 0, .24], [new THREE.IcosahedronGeometry(.15, 0), 0xc98f66, 0, .64]]));
  const seats = [];
  for (const i of standAt) for (const side of [-1, 1]) for (let row = 0; row < 5; row++) for (let k = -6.6; k <= 6.6; k += .8) {
    if (D() < .25) continue;
    const s = S[i], v = s.pos.clone().addScaledVector(s.r, side * (ROAD + 3.6 + row * 1.7)).addScaledVector(s.t, k); v.y = s.pos.y + row * .8;
    seats.push({ v, rot: Math.atan2(s.t.x, s.t.z), shirt: Math.floor(D() * 4) });
  }
  fans.forEach((geo, k) => scatter(geo, solid, seats.filter(a => a.shirt === k), { parent: k < 2 ? world : extra }));

  // Tyre stacks and arrow boards on the outside of sharp bends, as a warning.
  const tyres = [], arrows = [];
  for (let i = 30; i < n - 30; i += 4) {
    const s = S[i]; if (Math.abs(s.curve) < .014) continue;
    const outside = s.curve > 0 ? -1 : 1, v = s.pos.clone().addScaledVector(s.r, outside * (ROAD + 2.4));
    v.y = s.y + tilt(s, outside * (ROAD + 1)) - .2;
    tyres.push({ v });
    if (i % 12 < 4) arrows.push({ i, outside });
  }
  const ring = () => { const t = new THREE.TorusGeometry(.55, .24, 5, 9); t.rotateX(Math.PI / 2); return t; };
  scatter(shape([[ring(), 0x17191f, 0, .25], [ring(), 0xe8ebf0, 0, .72], [ring(), 0x17191f, 0, 1.19]]), solid, tyres, { shadow: true });
  for (const { i, outside } of arrows) {
    const s = S[i], face = label(s.curve > 0 ? "<<<" : ">>>", 3.2, 1.3, "#e5453b");
    face.position.copy(s.pos).addScaledVector(s.r, outside * (ROAD + 3.3)); face.position.y += 2.2 + tilt(s, outside * (ROAD + 1));
    face.rotation.y = Math.atan2(s.t.x, s.t.z) + Math.PI; world.add(face);
  }

  // Roadside signs. Edit these lines to change what they say.
  const slogans = [CONFIG.gameName.toUpperCase(), "DRIFT TO BOOST", "FULL THROTTLE", "PEDAL DOWN", "HIT THE APEX", "KEEP IT PINNED"];
  for (let i = 55, k = 0; i < finish - 10; i += 85, k++) {
    const s = S[i], side = k % 2 ? 1 : -1, g = new THREE.Group();
    box(.3, 4, .3, 0x2a2f38, -4, 2, 0, g); box(.3, 4, .3, 0x2a2f38, 4, 2, 0, g);
    const face = label(slogans[k % slogans.length], 10, 2.8); face.position.set(0, 5.2, -.02); face.rotation.y = Math.PI; g.add(face);
    box(10.2, 3, .1, 0x2a2f38, 0, 5.2, .07, g);
    g.position.copy(s.pos).addScaledVector(s.r, side * (ROAD + 7)); g.position.y -= 1.2;
    g.lookAt(g.position.clone().add(s.t)); world.add(g);
  }

  // 5. Gates over the road: start, checkpoints and finish.
  gantry(start, CONFIG.gameName.toUpperCase(), "#3d8bff");
  cps.forEach((i, k) => gantry(i, "CHECKPOINT " + (k + 1), "#ff7a1a"));
  gantry(finish, "FINISH", "#3d8bff");

  // A tilted holder for things lying on the road, so they follow the banking.
  const lie = (object, i, off, lift) => {
    const s = S[i];
    object.position.copy(s.pos).addScaledVector(s.r, off); object.position.y = Math.max(s.y, S[i + 2].y) + tilt(s, off) + lift;
    object.rotation.order = "YXZ"; object.rotation.set(0, Math.atan2(s.t.x, s.t.z), Math.atan(s.bank));
    world.add(object);
  };

  // 6. Boost pads: bright arrows on the road that give a burst of speed.
  const chevron = new THREE.Shape([[0, 1.2], [1.8, -.6], [1.8, -1.4], [0, .4], [-1.8, -1.4], [-1.8, -.6]].map(a => new THREE.Vector2(...a)));
  const pads = [], padMat = Object.assign(new THREE.MeshBasicMaterial({ color: new THREE.Color(0x35d6ff).multiplyScalar(2.4), side: THREE.DoubleSide }), { userData: { own: true } });
  for (let k = 0; k < 9; k++) {
    const i = along(.05 + k * .105 + R() * .03), s = S[i]; if (s.lift || S[i + 6].lift) continue;
    const off = clamp(s.curve * 260, -4, 4), g = new THREE.Group();
    for (let a = 0; a < 3; a++) {
      const m = new THREE.Mesh(new THREE.ShapeGeometry(chevron), padMat);
      m.rotation.x = Math.PI / 2; m.position.z = a * 2 - 2; g.add(m);
    }
    lie(g, i, off, .12); g.userData.moving = true;
    pads.push({ i, x: g.position.x, z: g.position.z });
  }

  // 7. Obstacles: striped road barriers. Steer around them.
  const hazards = [];
  for (let k = 0; k < 10; k++) {
    const i = along(.1 + k * .088 + R() * .02), s = S[i];
    if (S.slice(i - 25, i + 8).some(q => q.lift) || cps.some(c => Math.abs(c - i) < 8)) continue;
    const off = (s.curve > 0 ? -1 : s.curve < 0 ? 1 : R() < .5 ? 1 : -1) * (2.5 + R() * 3), g = new THREE.Group();
    for (const y of [.65, 1.3]) for (let n = 0; n < 6; n++) box(.4, .42, .2, n % 2 ? 0xf7f4ee : 0xe0262c, -1 + n * .4, y, 0, g);
    for (const x of [-1, 1]) { box(.14, 1.55, .14, 0x2a2f38, x, .78, .14, g); box(.3, .1, .8, 0x2a2f38, x, .05, .14, g); box(.22, .22, .22, 0xffb21f, x, 1.66, .14, g); }
    g.position.copy(s.pos).addScaledVector(s.r, off); g.position.y = s.y + tilt(s, off); g.rotation.y = Math.atan2(s.t.x, s.t.z); g.userData.moving = true; world.add(g);
    hazards.push({ i, x: g.position.x, z: g.position.z, y: g.position.y, off, mesh: g });
  }

  bake(world, slice);
  return { id, S, n, start, finish, cps, pads, hazards, biome, biomeName, world, sky, extra, slices: [...slices.values()] };
}
