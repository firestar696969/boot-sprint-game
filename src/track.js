// Builds the world for one track: road, guardrails, ground, sky, scenery, jumps, boost pads,
// obstacles and checkpoints. The same track id always builds the same track.
//
// The road is stored as a list of "samples", one every STEP metres. Each sample has:
//   pos    where it is        t  which way the road goes      r  which way is left
//   y      road height        lift  extra height from a jump ramp
//   bank   how much the road tilts in a bend (height gained per metre to the left)
//   patch  true on dirt, sand or ice        curve  how sharply the road bends here
//   tunnel true inside a tunnel
// The places themselves (colours, plants, landmarks) and the list of tracks are in places.js.
// The roads of new daily tracks are planned in daily.js, and the arches over the road are in arches.js.
import * as THREE from "three";
import { sway, sunOf } from "./look.js";
import { makeWater } from "./water.js";
import { paintSky, cloudy } from "./clouds.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { CONFIG } from "./config.js";
import { clamp, lerp, mat, box, signSheet, rng, hash, turnTo, softDot, softGlow } from "./util.js";
import { PIECES, pointsOf } from "./pieces.js";
import { planRoad } from "./daily.js";
import { ARCHES } from "./arches.js";
import { pool, makeHeadlights } from "./night.js";
import { shaded, grass, BIOMES, shapeOf, PLANTS, LANDMARKS, describe, lookOf, shape, glowing, cyl, cone, cube, boat, makeTowers } from "./places.js";

export const ROAD = 8;     // half the road width in metres
export const STEP = 2;     // metres between samples
const V = THREE.Vector3;
const SLICE = 200;          // length of one slice of scenery, in metres
// How much higher the road is "off" metres to the left of the middle, because of banking.
export const tilt = (s, off) => s.bank * clamp(off, -ROAD - 1, ROAD + 1);

// Made-up sponsors for the signs over the road. Edit freely; do not use real company names.
const SPONSORS = [["KERBSTONE TYRES", "#16c7b7"], ["VELTRA FUEL", "#ffb21f"], ["SNAILSPUR", "#38a5ff"], ["PISTONLEAF OIL", "#8fd14f"], ["TORQUELLO", "#ff5d73"]];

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
// No two trees are quite the same colour: some warmer, some darker. (x, z) = where it stands, vary = by how much.
const tint = new THREE.Color();
export const tinted = (x, z, vary) => { const a = (x * 7.31 + z * 3.17) % 1, b = (x * 1.73 + z * 9.41) % 1; return tint.setRGB(1 + a * vary, 1 + b * vary * .6, 1 - Math.abs(a) * vary * .7).multiplyScalar(1 - Math.abs(b) * vary * .8); };
export const blades = sway(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));       // grass
const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd9a0).multiplyScalar(2.4) });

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
  g.add(new THREE.Mesh(geo, own(biome.clouds ? cloudy(paintSky(biome.clouds)) : new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: true }))));

  // The low sun and the glow around it.
  const sunAt = sunOf(biome).clone().multiplyScalar(640);
  const halo = new THREE.Sprite(own(new THREE.SpriteMaterial({ map: softGlow(), color: biome.sun, fog: false, transparent: true, opacity: biome.storm ? .22 : biome.night ? .2 : biome.stars ? .3 : .75, blending: THREE.AdditiveBlending, depthWrite: false })));
  halo.position.copy(sunAt); halo.scale.set(...(biome.clear || biome.night ? [230, 230, 1] : [760, 540, 1])); g.add(halo);
  const sun = new THREE.Mesh(new THREE.CircleGeometry(30, 32), own(new THREE.MeshBasicMaterial({ color: new THREE.Color(biome.sun).multiplyScalar(biome.stars ? 1.3 : 3), fog: false, transparent: true, depthWrite: false })));      // drawn after its glow, or the two would cut through each other
  sun.position.copy(sunAt); sun.lookAt(0, 0, 0); if (!biome.storm) g.add(sun);           // hidden behind the storm

  for (let i = 0; i < (biome.clear || biome.clouds ? 0 : 12); i++) {                   // long, soft clouds
    const a = i / 12 * Math.PI * 2 + R() * .3, far = 560, y = 90 + R() * 150;
    const puff = new THREE.Sprite(own(new THREE.SpriteMaterial({ map: softDot(), color: biome.cloud, fog: false, transparent: true, opacity: (biome.storm ? .6 : .35) + R() * .3, depthWrite: false })));
    puff.position.set(Math.sin(a) * far, y, Math.cos(a) * far); puff.scale.set(160 + R() * 180, 18 + R() * 30, 1); g.add(puff);
  }

  // Stars, for places raced at night: small still dots high up.
  if (biome.stars) {
    const dots = [];
    for (let i = 0; i < 260; i++) { const a = R() * Math.PI * 2, up = .25 + R() * 1.2, r = 740; dots.push(Math.sin(a) * Math.cos(up) * r, Math.sin(up) * r, Math.cos(a) * Math.cos(up) * r); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(dots, 3));
    const stars = new THREE.Points(sg, own(new THREE.PointsMaterial({ color: 0xdfe6ff, size: 2, sizeAttenuation: false, fog: false, transparent: true, opacity: .8 }))); stars.frustumCulled = false; g.add(stars);
  }

  // A blue world hanging in the sky, painted once on a small picture. Its seas and lands are made up.
  if (biome.planet) {
    const pic = document.createElement("canvas"); pic.width = pic.height = 256; const q = pic.getContext("2d"), W = rng(5);
    q.beginPath(); q.arc(128, 128, 120, 0, 7); q.clip(); q.fillStyle = "#2a6fd0"; q.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 9; i++) { q.fillStyle = i % 3 ? "#4fa564" : "#c2a765"; q.beginPath(); const x = W() * 256, y = W() * 256; for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283, d = 14 + W() * 32; q.lineTo(x + Math.cos(a) * d * 1.3, y + Math.sin(a) * d); } q.fill(); }
    q.strokeStyle = "rgba(255,255,255,.75)"; q.lineCap = "round"; for (let i = 0; i < 16; i++) { q.lineWidth = 3 + W() * 8; const x = W() * 256, y = W() * 256; q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + 24, y - 10, x + 30 + W() * 44, y + 4); q.stroke(); }
    const dark = q.createRadialGradient(168, 96, 30, 128, 128, 128); dark.addColorStop(0, "rgba(4,6,16,0)"); dark.addColorStop(.62, "rgba(4,6,16,.18)"); dark.addColorStop(1, "rgba(4,6,16,.94)"); q.fillStyle = dark; q.fillRect(0, 0, 256, 256);
    const map = new THREE.CanvasTexture(pic); map.colorSpace = THREE.SRGBColorSpace;
    const world = new THREE.Sprite(Object.assign(new THREE.SpriteMaterial({ map, fog: false, transparent: true, depthWrite: false, toneMapped: false }), { userData: { own: true, maps: [map] } })); world.position.set(-190, 205, 610); world.scale.setScalar(150); g.add(world);
  }

  // One big mountain on the horizon, with snow or glowing lava at the top.
  if (biome.peak) {
    const { x, r, h, color, top, glow } = biome.peak, cut = .72, tint = v => new THREE.Color(v).lerp(low, glow ? .14 : .32);
    const part = (r0, r1, y0, y1, colour, bright = 1) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, y1 - y0, 18, 1, true), own(new THREE.MeshBasicMaterial({ color: glow && bright > 1 ? new THREE.Color(colour).multiplyScalar(bright) : tint(colour), fog: false })));
      m.position.set(x, (y0 + y1) / 2 - 45, 590); g.add(m);
    };
    const rim = glow ? 26 : 8, at = f => r + (rim - r) * (1 - (1 - f) ** 1.7);     // sides curve in towards the top
    for (let k = 0; k < 6; k++) part(at(k / 6), at((k + 1) / 6), h * k / 6, h * (k + 1) / 6, !glow && (k + 1) / 6 > cut ? top : color);
    if (glow) {
      part(rim - 1, rim - 5, h - 1, h + 3, top, 2.4);
      const haze = new THREE.Sprite(own(new THREE.SpriteMaterial({ map: softDot(), color: top, fog: false, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false })));
      haze.position.set(x, h - 30, 560); haze.scale.set(230, 170, 1); g.add(haze);
    }
  }

  // The city's far-off towers: flat-topped blocks of different heights, dotted with lit windows.
  function towers(radius, tall, color, foot) {
    const pos = [], col = [], dots = [], dotCol = [], seg = 84;
    const push = (a, y, r, c2) => { pos.push(Math.sin(a) * r, y, Math.cos(a) * r); col.push(c2.r, c2.g, c2.b); };
    for (let i = 0; i < seg; i++) {
      const a0 = i / seg * Math.PI * 2, a1 = a0 + Math.PI * 2 / seg * (.7 + R() * .3), high = tall * (.3 + R() ** 2 * .7) - 25;
      push(a0, -70, radius, foot); push(a1, -70, radius, foot); push(a1, high, radius, color); push(a0, -70, radius, foot); push(a1, high, radius, color); push(a0, high, radius, color);
      for (let k = 0; k < 9; k++) { const a = a0 + (a1 - a0) * (.12 + R() * .76), y = -20 + R() * (high + 14); if (y > high - 5) continue; dots.push(Math.sin(a) * (radius - 3), y, Math.cos(a) * (radius - 3)); const w = new THREE.Color(R() < .7 ? 0xffd08a : R() < .5 ? 0x7fd8ff : 0xff8fd0); dotCol.push(w.r, w.g, w.b); }
    }
    const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); tg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    const wall = new THREE.Mesh(tg, own(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }))); wall.frustumCulled = false; g.add(wall);
    const wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.Float32BufferAttribute(dots, 3)); wg.setAttribute("color", new THREE.Float32BufferAttribute(dotCol, 3));
    const lit = new THREE.Points(wg, own(new THREE.PointsMaterial({ vertexColors: true, size: 2.4, sizeAttenuation: false, fog: false }))); lit.frustumCulled = false; g.add(lit);
  }

  // Low banks across the water, each with a row of trees on it. The second one is nearer and has gaps.
  if (biome.treeline) {
    biome.hills.forEach((color, row) => {
      const radius = 650 - row * 90, seg = 520, pos = [], tint = new THREE.Color(color).lerp(low, row ? .04 : .2);
      const land = Array.from({ length: seg }, (_, i) => { const a = i / seg * Math.PI * 2, bank = row ? 2.5 * Math.sin(a * 3 + 1.2) + 1.6 * Math.sin(a * 7) - .4 : 3.4 + 1.2 * Math.sin(a * 5) + .8 * Math.sin(a * 11 + 2); return bank < 0 ? -9 : bank + (2 + 7 * R() ** 2.5) * (.6 + .4 * Math.sin(a * 9 + row)); });
      const at = (i, y) => { const a = i / seg * Math.PI * 2; return [Math.sin(a) * radius, y, Math.cos(a) * radius]; };
      for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; pos.push(...at(i, -40), ...at(i + 1, -40), ...at(i + 1, land[j]), ...at(i, -40), ...at(i + 1, land[j]), ...at(i, land[i])); }
      const bank = new THREE.BufferGeometry(); bank.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      const m = new THREE.Mesh(bank, own(new THREE.MeshBasicMaterial({ color: tint, fog: false, side: THREE.DoubleSide }))); m.frustumCulled = false; g.add(m);
    });
    return g;
  }

  // Mountain rows: a jagged outline all the way round. Further rows fade into the sky.
  biome.hills.forEach((color, row) => {
    const radius = 660 - row * 55, seg = 96, pos = [], col = [], base = new THREE.Color(color).lerp(low, [.5, .28, .08][row]);
    const snow = biome.patchName === "ice" ? new THREE.Color(0xf6e6f2).lerp(low, [.35, .2, .05][row]) : null;
    const tall = (biome.tall || [150, 100, 55])[row], heights = [];
    if (biome.skyline) return towers(radius, tall, base, base.clone().lerp(low, .3));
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
// per slice, and the same for the signs, lamps and boost pads, which each share one surface.
// Hundreds of little drawing jobs become a handful, which phones care about a lot.
function bake(world, slice, shared) {
  world.updateMatrixWorld(true);
  const found = [], bright = new Set([lamp, ...shared]), flat = [];
  // Go through a thing and everything it is made of, and sort its plain shapes: shining ones and ordinary ones.
  const walk = o => {
    if (o.userData.moving || o.userData.keep) return;
    if (o.isMesh && bright.has(o.material)) flat.push(o);
    else if (o.isMesh && !o.isInstancedMesh && o.material.isMeshLambertMaterial && !o.material.map && !o.material.vertexColors) found.push(o);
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
  // The bright flat things: one shape per slice for each surface.
  const piles = new Map();
  for (const m of flat) {
    const into = slice(at.setFromMatrixPosition(m.matrixWorld).z), key = into.id + "|" + m.material.id;
    if (!piles.has(key)) piles.set(key, { into, material: m.material, list: [] });
    piles.get(key).list.push(m.geometry.applyMatrix4(m.matrixWorld)); m.removeFromParent();
  }
  for (const { into, material, list } of piles.values()) { into.add(new THREE.Mesh(mergeGeometries(list), material)); list.forEach(g => g.dispose()); }
}

// Throw away the previous track (or the open map) so memory does not pile up.
export function clearTrack(scene, old) {
  if (old) {
    scene.remove(old.world, old.sky);
    for (const root of [old.world, old.sky]) root.traverse(o => {
      if (!o.isSprite) o.geometry?.dispose();
      const m = o.material;
      if (m?.userData?.own) { m.userData.maps?.forEach(t => t.dispose()); m.dispose(); } else if (m?.map && m.map !== grain && !o.isSprite) { m.map.dispose(); m.dispose(); }
      o.dispose?.();
    });
  }
}

// Choose the points a road goes through. It always heads "forwards" (the turn is limited), so it
// can never loop back and cross itself. R = the track's random numbers, L = its shape (LAYOUTS in places.js).
function plot(R, L) {
  const pts = [new V(0, 0, -60), new V(0, 0, 0), new V(0, 0, 70)];
  let h = 0, y = 0; const p = pts[2].clone();
  for (let i = 0; i < L.count; i++) {
    h = L.sweep ? Math.sin(i * L.sweep) * L.limit : clamp(h + (R() - .5) * L.bend, -L.limit, L.limit);
    y = clamp(y + (R() - .5) * L.hill, L.low, L.high);
    p.x += Math.sin(h) * L.gap; p.z += Math.cos(h) * L.gap; p.y = y; pts.push(p.clone());
  }
  for (let i = 0; i < 3; i++) { p.x += Math.sin(h) * 55; p.z += Math.cos(h) * 55; pts.push(p.clone()); }
  return pts;
}
// The points for a road of this shape: planned from stretches (daily.js) if it has a mix of them.
const pointsFor = (R, L) => L.mix ? planRoad(R, L) : plot(R, L);
// The points of a road that a player built from pieces (pieces.js).
function plotPieces(pieces) {
  const { out, h } = pointsOf(pieces), p = out.at(-1), pts = [[0, 0, -60], [0, 0, 0], [0, 0, 70], ...out.map(q => [q.x, q.y, q.z])];
  for (let i = 1; i <= 3; i++) pts.push([p.x + Math.sin(h) * 55 * i, p.y, p.z + Math.cos(h) * 55 * i]);
  return pts.map(q => new V(...q));
}
// The same road seen in a mirror: left and right change places.
const flip = (pts, on) => { if (on) for (const p of pts) p.x = -p.x; return pts; };
const SKIP = 391;            // random numbers passed over first: keeps every day's road exactly as it was
// Lay the road through its points: a smooth line, cut into a sample every STEP metres, with the bends opened up so the
// cars can take them at a good speed. Each sample is { pos, t }: where it is and which way it points.
// The points alone can ask for a bend that is hardly wider than the road, or for one that starts from
// nothing. So the turning is worked out sample by sample first. Where it is tighter than the shape
// allows (L.tight, a radius in metres), the part that is too much is handed on to the samples on both
// sides, over and over, so the same bend becomes longer and wider. L.ease then rounds off how bends
// begin and end. The road never points further sideways than it did, so it still cannot cross itself.
export const TIGHT = 54, EASE = 8;
// Turn rough points into a smooth road, and open up any bend that is too tight for the cars.
function lay(pts, { tight = TIGHT, ease = EASE }) {
  const line = new THREE.CatmullRomCurve3(pts, false, "centripetal"), n = Math.floor(line.getLength() / STEP);
  const at = [], way = []; for (let i = 0; i <= n; i++) at.push(line.getPointAt(i / n));
  for (let i = 0; i < n; i++) way.push(Math.atan2(at[i + 1].x - at[i].x, at[i + 1].z - at[i].z));
  let turn = Float64Array.from(way, (w, i) => i ? turnTo(way[i - 1], w) : 0), next = turn.slice(); const most = STEP / tight * .97;
  for (let round = 0, over = true; over && round < 900; round++) {
    over = false; next.set(turn);
    for (let i = 3; i < n - 3; i++) { const extra = turn[i] - clamp(turn[i], -most, most); if (Math.abs(extra) > most * .02) { over = true; next[i] -= extra; next[i - 3] += extra / 6; next[i - 2] += extra / 6; next[i - 1] += extra / 6; next[i + 1] += extra / 6; next[i + 2] += extra / 6; next[i + 3] += extra / 6; } }
    [turn, next] = [next, turn];
  }
  for (let k = 0; k < 2; k++) turn = turn.map((_, i) => { let sum = 0, many = 0; for (let j = Math.max(0, i - ease); j <= Math.min(n - 1, i + ease); j++) { sum += turn[j]; many++; } return sum / many; });
  let h = way[0], x = at[0].x, z = at[0].z; const out = [];
  for (let i = 0; i <= n; i++) {
    const was = h; if (i && i < n) h += turn[i];
    out.push({ pos: new V(x, at[i].y, z), t: new V(Math.sin((was + h) / 2), 0, Math.cos((was + h) / 2)) }); x += Math.sin(h) * STEP; z += Math.cos(h) * STEP;
  }
  out.at = at; return out;                               // at = where the samples were before the bends were opened up
}
// Just the points of a road, for drawing its shape on the Tracks screen. They are kept, because the screen asks for all of them each time.
const drawn = new Map();
// Only the road of a track, without the scenery. For the little maps in the menus.
export function routeOf(id) {
  if (drawn.has(id)) return drawn.get(id);
  const { base, layout, mirror, pieces } = describe(id), R = rng(hash(base)); for (let i = 0; i < SKIP; i++) R();
  const pts = lay(pieces ? plotPieces(pieces) : flip(pointsFor(R, shapeOf(layout)), mirror), shapeOf(layout)).filter((_, i) => i % 8 === 0).map(s => s.pos);
  drawn.set(id, pts); return pts;
}

// What a boost pad looks like, here and in the open maps: three arrows on a dark strip. spot(side, ahead) says where a point of the pad is.
export const PAD = 3.6;                                  // how close to its middle a car has to come, in metres
export function padMeshes(spot, bright, dark) {
  const mid = spot(0, 0), arrow = k => new THREE.Shape([[0, 2.4], [2.2, -1.2], [2.2, -2.8], [0, .8], [-2.2, -2.8], [-2.2, -1.2]].map(([x, y]) => new THREE.Vector2(x, y + k * 3.1 - 2.9)));
  return [[new THREE.PlaneGeometry(5.2, 12, 2, 8), dark, .05], [new THREE.ShapeGeometry([0, 1, 2].map(arrow)), bright, .1]].map(([g, material, up]) => {
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y, z] = spot(p.getX(i), p.getY(i)); p.setXYZ(i, x - mid[0], y + up - mid[1], z - mid[2]); }
    g.computeVertexNormals(); g.computeBoundingSphere(); const m = new THREE.Mesh(g, material); m.position.set(...mid); return m;      // it stands where it lies, so it is filed with the scenery around it
  });
}

// Build the whole track for one id. The numbered steps below go in order.
export function buildTrack(scene, id, old) {
  clearTrack(scene, old);
  const world = new THREE.Group(), extra = new THREE.Group(); world.add(extra); scene.add(world);   // "extra" is hidden on Low
  // Scenery is filed in slices along the track, so slices far off in the haze can be skipped.
  const slices = new Map();
  // The scenery is kept in slices along the road, so that the far ones can be left out of the picture. This finds or makes one.
  const slice = (z, parent = world) => {
    const key = (parent === extra ? "x" : "w") + Math.floor(z / SLICE);
    if (!slices.has(key)) { const g = new THREE.Group(); g.userData.z = (Math.floor(z / SLICE) + .5) * SLICE; parent.add(g); slices.set(key, g); }
    return slices.get(key);
  };
  const { name, place: biomeName, layout, old: classic, mirror, base, pieces } = describe(id), biome = lookOf(describe(id)), L = shapeOf(layout);
  const R = rng(hash(base));   // this track's own repeatable random numbers
  const D = rng(hash(base + "scenery"));   // a second set just for looks, so looks never move the road
  const F = rng(hash(base + "features"));  // and a third for tunnels, rivers and landmarks
  for (let i = 0; i < SKIP; i++) R();
  const sky = makeSky(biome, D); scene.add(sky);
  scene.fog = new THREE.FogExp2(biome.fog, biome.haze || .0023);

  // 1. Place control points.
  const pts = pieces ? plotPieces(pieces) : flip(pointsFor(R, L), mirror);

  // 2. Draw a smooth line through them, cut into evenly spaced samples.
  const road = lay(pts, L), n = road.length - 1, S = road.map(({ pos, t }) => ({ pos, t, r: new V(t.z, 0, -t.x), patch: false, lift: 0, curve: 0, bank: 0 }));
  for (let i = 3; i < n - 3; i++) S[i].curve = turnTo(Math.atan2(S[i - 3].t.x, S[i - 3].t.z), Math.atan2(S[i + 3].t.x, S[i + 3].t.z)) / (6 * STEP);

  // The race runs between two sample numbers, leaving road to line up on and to slow down on.
  const start = 24, finish = n - 40, span = finish - start;
  const along = f => Math.floor(start + span * f);         // sample number at a fraction of the race

  // 3. Features on the road.
  // Neither belongs in a sharp bend, where they would throw a car off the road. So each may move up to 90 m, to where the
  // road is straightest. bends = how much the road turns from a few samples before one to some way after it.
  const bends = (i, after) => { let sum = 0; for (let j = i - 10; j < i + after; j++) sum += Math.abs(S[clamp(j, 0, n)].curve); return sum; };
  const gates = [1, 2, 3, 4].map(k => along(k / 5) + 10);   // the checkpoints stay clear of both
  const calm = (a, after, reach = 45) => { let best = a, least = Infinity; for (let i = Math.max(start + 40, a - reach); i <= a + reach; i++) { if (gates.some(g => g > i - 16 && g < i + 30)) continue; const sum = bends(i, after) + Math.abs(i - a) * .004; if (sum < least) { least = sum; best = i; } } return best; };
  // Patches of dirt, sand or ice, then jump ramps.
  for (let k = 0; k < 6 && !L.plain && !pieces; k++) { const a = calm(along(.08 + k * .15 + R() * .05), 30); for (let i = a; i < a + 30; i++) if (S[i]) S[i].patch = true; }
  // A jump that lands in a bend feels like running into a wall: you are in the air, then at once you have to brake. So a ramp only
  // goes where the road stays almost straight from its foot until well past the landing (RUNOUT samples after the lip). It looks
  // up to 200 m either way for such a place, and where there is none there is one jump fewer.
  const RUNOUT = 48, STRAIGHT = 1 / 130;
  for (let k = 0; k < L.ramps; k++) {                       // ramps rise over 8 samples, then drop
    const want = along(.14 + k * .9 / L.ramps + R() * .03); let a = -1, least = Infinity;
    for (let i = Math.max(start + 40, want - 100); i <= Math.min(finish - RUNOUT, want + 100); i++) {
      if (gates.some(g => g > i - 16 && g < i + 30) || S.slice(Math.max(0, i - 40), i + 48).some(s => s.lift)) continue;
      let worst = 0; for (let j = i - 6; j < i + 8 + RUNOUT; j++) worst = Math.max(worst, Math.abs(S[Math.min(n, j)].curve));
      if (worst > STRAIGHT) continue;
      const cost = worst + Math.abs(i - want) * 4e-5; if (cost < least) { least = cost; a = i; }
    }
    if (a >= 0) for (let i = 0; i < 8; i++) S[a + i].lift = 2.6 * (i + 1) / 8;
  }
  // On a built track the pieces say what goes where. nearest = the sample closest to a point of the road.
  const tunnels = [], nearest = p => { let b = 0, far = Infinity; road.at.forEach((q, i) => { const d = (q.x - p.x) ** 2 + (q.z - p.z) ** 2; if (d < far) { far = d; b = i; } }); return b; };
  [...pieces || ""].forEach((c, k) => {
    const has = PIECES[c].has, from = has && nearest(pts[2 + k * 3]), to = has && nearest(pts[5 + k * 3]), mid = Math.round((from + to) / 2);
    if (has === "ramp") for (let i = 0; i < 8; i++) S[mid + i].lift = 2.6 * (i + 1) / 8;
    if (has === "patch") for (let i = from + 12; i < to - 12; i++) S[i].patch = true;
    if (has === "tunnel") { tunnels.push({ a: from + 14, b: to - 12 }); for (let i = from + 14; i <= to - 12; i++) S[i].tunnel = true; }
  });
  S.forEach(s => s.y = s.pos.y + s.lift);

  // Sample numbers of the four checkpoints.
  const clearAt = i => S.slice(i - 12, i + 12).every(s => !s.lift && !s.tunnel);
  const cps = [1, 2, 3, 4].map(k => { const i = gates[k - 1]; for (let d = 0; pieces && d < 90; d++) { if (clearAt(i + d)) return i + d; if (clearAt(i - d)) return i - d; } return i; });
  // Tunnels go on gentle stretches, away from ramps, checkpoints and each other.
  for (let k = 0; k < 60 && !classic && tunnels.length < L.tunnels; k++) {
    const a = along(.07 + F() * .8), b = a + 34 + Math.floor(F() * 26);
    if (b > finish - 40 || cps.some(c => c > a - 10 && c < b + 10) || tunnels.some(t => a < t.b + 70 && b > t.a - 70)) continue;
    if (S.slice(a - 14, b + 20).some(s => s.lift || Math.abs(s.curve) > .02)) continue;
    tunnels.push({ a, b }); for (let i = a; i <= b; i++) S[i].tunnel = true;
  }
  // Is there a tunnel here, or a river?
  const inTunnel = (i, near = 0) => tunnels.some(t => i > t.a - near && i < t.b + near);
  // A stream or lava runs beside parts of the road in some places.
  const rivers = [];
  if (biome.river) for (let k = 0; k < 4; k++) { const from = along(.03 + k * .24 + F() * .05); rivers.push({ from, to: Math.min(n - 4, from + 70 + Math.floor(F() * 70)), side: F() < .5 ? 1 : -1 }); }
  const inRiver = (i, side, off) => off > 12 && off < 24 && rivers.some(r => r.side === side && i > r.from - 3 && i < r.to + 3);

  // Banking: bends tilt so the outside edge is higher. Flat near ramps and the start.
  const average = (list, reach) => list.map((_, i) => { let sum = 0, k = 0; for (let j = Math.max(0, i - reach); j <= Math.min(n, i + reach); j++) { sum += list[j]; k++; } return sum / k; });
  const raw = average(S.map(s => s.curve), 8).map((c, i) => S.slice(Math.max(0, i - 6), i + 12).some(s => s.lift) || i < start + 10 ? 0 : clamp(-c * 6.5, -.12, .12));
  average(raw, 5).forEach((b, i) => S[i].bank = b);

  // A "ribbon" is a strip that follows the road. offA and offB are how far its edges sit
  // from the middle, dyA and dyB how high. Road, kerbs, rails and ground all use it.
  const ribbon = (offA, offB, dyA, dyB, colorOf, lifted, material, shadows = true, from = 0, to = n) => {
    const pos = [], col = [], uv = [], c = new THREE.Color();
    const map = material === grain;
    // Two triangles for each pair of neighbouring samples.
    for (let i = from; i < to; i++) {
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
  // In the rain the road is dark and shiny. "wet" is handed back so main.js can give it the sky to reflect.
  const wet = biome.storm === "rain" ? Object.assign(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, map: grain, roughness: .3, metalness: .25 }), { userData: { own: true } }) : null;
  // Wet road is darker.
  const dark = c => wet ? new THREE.Color(c).multiplyScalar(.62) : c;
  ribbon(ROAD, -ROAD, 0, 0, i => dark(S[i].lift ? 0x3d8bff : S[i].patch ? biome.patch : biome.road), true, wet || grain);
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
    // The ground isn't one flat colour: it drifts between a darker and a lighter tone along the way.
    const earth = new THREE.Color(biome.ground), tone = new THREE.Color(), soil = (slow, phase) => i => tone.copy(earth).multiplyScalar(1 + .07 * Math.sin(i * slow + phase + side) + .05 * Math.sin(i * slow * 2.7 + phase * 3));
    flat(ROAD + 1.3, 26, -.05, -3, soil(.05, 0), false);
    flat(26, 80, -3, -28, soil(.03, 2), false);
    flat(80, 130, -28, -52, () => biome.ground, false);
    // Metal guardrail: two bright rails on posts.
    for (const [a, b] of [[.42, .62], [.74, .94]]) ribbon(side * (ROAD + .98), side * (ROAD + .98), a, b, () => 0xffffff, true, steel, false);
  }
  // A flat floor far below, so there is never a gap under the hills. At the coast it is the sea.
  // How high the water stands: fixed, or a little below the lowest part of this road.
  const seaY = biome.sea ? biome.sea.y ?? Math.min(...S.map(s => s.pos.y)) - biome.sea.near : -58;
  const water = biome.sea && makeWater(biome, { ...biome.sea, clouds: biome.clouds && paintSky(biome.clouds), sun: sunOf(biome) });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), water || mat(biome.ground));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, seaY, 1200); floor.userData.keep = true; world.add(floor);

  // Streams and lava: a bright strip lying on the bank, with darker edges.
  const flow = v => Object.assign(new THREE.MeshBasicMaterial({ color: new THREE.Color(biome.river.color).multiplyScalar(biome.river.glow * v), side: THREE.DoubleSide }), { userData: { own: true } });
  for (const { from, to, side } of rivers) {
    const bank = off => -.05 - (off - ROAD - 1.3) / 16.7 * 2.95;          // the ground's height there
    ribbon(side * 14.5, side * 21.5, bank(14.5) + .06, bank(21.5) + .06, () => 0xffffff, false, flow(.55), false, from, to);
    ribbon(side * 16, side * 20, bank(16) + .1, bank(20) + .1, () => 0xffffff, false, flow(1), false, from, to);
  }

  // Tunnels: a dark lining with a line of light along each side, inside a rocky hill. The lights
  // are unbroken lines, not dashes, so nothing flashes past.
  for (const { a, b } of tunnels) {
    for (const side of [-1, 1]) ribbon(side * (ROAD + .8), side * 10.6, .01, .01, () => 0x4a5168, false, null, true, a, b);     // paved edge, so no grass inside
    const K = 12, pos = [], col = [], c = new THREE.Color();
    // A point on the arch: k = 0 to K from one foot to the other, "wide" and "high" set its size.
    const arch = (i, k, wide, high, foot, rough = 0) => { const s = S[i], th = k / K * Math.PI, off = Math.cos(th) * (wide + rough), y = s.pos.y + foot + Math.sin(th) * (high + rough); return [s.pos.x + s.r.x * off, y, s.pos.z + s.r.z * off]; };
    const quad = (p0, p1, p2, p3, colour) => { pos.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3); c.set(colour); for (let v = 0; v < 6; v++) col.push(c.r, c.g, c.b); };
    const bump = Array.from({ length: b - a + 3 }, () => Array.from({ length: K + 1 }, () => F() * 2.6));
    const rock = new THREE.Color(biome.ground).multiplyScalar(biome.dim ? 1.25 : .82), rock2 = rock.clone().multiplyScalar(.86);
    for (let i = a; i < b; i += 2) for (let k = 0; k < K; k++) {
      const j = Math.min(b, i + 2), u = i - a, w = j - a;
      quad(arch(i, k, 10.4, 9.5, -1.2), arch(i, k + 1, 10.4, 9.5, -1.2), arch(j, k + 1, 10.4, 9.5, -1.2), arch(j, k, 10.4, 9.5, -1.2), (u / 2) % 6 < 1 ? 0x8b95b8 : 0x59627f);
      quad(arch(i, k, 16, 14.5, -4, bump[u][k]), arch(i, k + 1, 16, 14.5, -4, bump[u][k + 1]), arch(j, k + 1, 16, 14.5, -4, bump[w][k + 1]), arch(j, k, 16, 14.5, -4, bump[w][k]), (u / 2 + k) % 2 ? rock : rock2);
    }
    // The two mouths: a ring of stone joining the lining to the hill, with a bright rim.
    for (const i of [a, b]) for (let k = 0; k < K; k++) quad(arch(i, k, 10.4, 9.5, -1.2), arch(i, k + 1, 10.4, 9.5, -1.2), arch(i, k + 1, 16, 14.5, -4, bump[i - a][k + 1]), arch(i, k, 16, 14.5, -4, bump[i - a][k]), 0x4a5068);
    const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); tg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); tg.computeVertexNormals();
    const hill = new THREE.Mesh(tg, Object.assign(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), { userData: { own: true } })); hill.castShadow = true; world.add(hill);
    const line = [], bright = (i, k, j, m, out) => { const at = (x, y) => arch(x, y, out, out - .9, -1.2); const p0 = at(i, k), p1 = at(i, m), p2 = at(j, m), p3 = at(j, k); line.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3); };
    for (let i = a; i < b; i += 2) for (const [k, m] of [[2.6, 2.7], [K - 2.7, K - 2.6]]) bright(i, k, Math.min(b, i + 2), m, 10.25);
    for (const i of [a, b]) { const s = S[i], out = i === a ? -.08 : .08; for (let k = 0; k < K; k++) { const lift = v => { v[0] += s.t.x * out; v[2] += s.t.z * out; return v; }, q = [arch(i, k, 10.4, 9.5, -1.2), arch(i, k + 1, 10.4, 9.5, -1.2), arch(i, k + 1, 10.8, 9.9, -1.2), arch(i, k, 10.8, 9.9, -1.2)].map(lift); line.push(...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]); } }
    const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(line, 3));
    world.add(new THREE.Mesh(lg, Object.assign(new THREE.MeshBasicMaterial({ color: new THREE.Color(biomeName === "city" ? 0x2fd8ff : 0xffc98a).multiplyScalar(1.7), side: THREE.DoubleSide }), { userData: { own: true } })));
  }

  // 4. Scenery. "Instanced" meshes draw hundreds of copies of one shape very cheaply.
  const dummy = new THREE.Object3D();
  // Draw the same shape in many places at once, which is far quicker than one by one. vary = how much their shades differ.
  const scatter = (geo, material, list, { parent = world, shadow = false, vary = 0 } = {}) => {
    const groups = new Map();
    for (const s of list) { const g = slice(s.v.z, parent); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(s); }
    for (const [g, items] of groups) {
      const m = new THREE.InstancedMesh(geo, material, items.length);
      items.forEach((s, i) => { dummy.position.copy(s.v); dummy.rotation.set(0, s.rot || 0, 0); dummy.scale.setScalar(s.sc || 1); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix);
        if (vary) m.setColorAt(i, tinted(s.v.x, s.v.z, vary));
      });
      m.castShadow = shadow; m.computeBoundingSphere(); g.add(m);
    }
  };
  // Height of the ground "off" metres from the road.
  const groundAt = (s, off, side) => s.pos.y + tilt(s, side * Math.min(off, ROAD + 1)) - (off < 26 ? .05 + (off - ROAD - 1.3) / 16.7 * 2.95 : off < 80 ? 3 + (off - 26) / 54 * 25 : 28 + (off - 80) / 50 * 24);
  // True if a spot is well away from every part of the road ("room" metres), any tunnel and the sea.
  const clear = (v, room = ROAD + 5) => S.every((s, i) => i % 4 || (s.pos.x - v.x) ** 2 + (s.pos.z - v.z) ** 2 > (s.tunnel ? Math.max(room, 21) : room) ** 2);
  // Is this spot above the water?
  const dry = v => !biome.sea || v.y > seaY + (biome.reeds ? .6 : 1.5);
  const spots = [];
  for (let i = 0; i < n; i += 3) for (const side of [-1, 1]) {
    if (R() < .25) continue;
    const off = 13 + R() * 40, s = S[i], v = s.pos.clone().addScaledVector(s.r, side * off);
    if (!clear(v)) continue;
    v.y = groundAt(s, off, side);
    const spot = { v, sc: .7 + R() * .8, rot: R() * 7 };
    if (dry(v) && !inRiver(i, side, off)) spots.push(spot);
  }
  const [treeA, treeB, rock, glowB, glowRock] = PLANTS[biomeName](); shaded(treeA); shaded(treeB); shaded(rock, .6);
  const mainSpots = spots.filter((_, i) => i % 5);
  scatter(treeA, solid, mainSpots.filter((_, i) => i % 3), { shadow: true, vary: .22 });
  scatter(treeB, solid, mainSpots.filter((_, i) => !(i % 3)), { shadow: true, vary: .22 });
  scatter(rock, solid, spots.filter((_, i) => !(i % 5)));
  if (glowB) scatter(glowB, glowing, mainSpots.filter((_, i) => !(i % 3)));
  if (glowRock) scatter(glowRock, glowing, spots.filter((_, i) => !(i % 5)));
  // A thicker second wall of trees further out (skipped on Low).
  const far = [];
  for (let i = 0; i < n; i += 2) for (const side of [-1, 1]) {
    const off = 34 + D() * 60, s = S[i], v = s.pos.clone().addScaledVector(s.r, side * off).addScaledVector(s.t, D() * 4);
    if (!clear(v)) continue;
    v.y = groundAt(s, off, side);
    const spot = { v, sc: .9 + D() * 1.1, rot: D() * 7 };
    if (dry(v) && !biome.towers) far.push(spot);
  }
  scatter(treeA, solid, far.filter((_, i) => i % 3), { parent: extra, vary: .22 });
  scatter(treeB, solid, far.filter((_, i) => !(i % 3)), { parent: extra, vary: .22 });
  if (glowB) scatter(glowB, glowing, far.filter((_, i) => !(i % 3)), { parent: extra });

  // City blocks: towers of three sizes with lit windows and a coloured edge, lined up with the road.
  if (biome.towers) {
    const lots = [[], [], []], gapTo = v => Math.min(...S.map((s, i) => i % 3 ? Infinity : Math.hypot(s.pos.x - v.x, s.pos.z - v.z)));
    const taken = [];
    for (let i = 4; i < n; i += 9) for (const side of [-1, 1]) for (const ring of [25, 48, 72]) {
      const s = S[i], off = ring + F() * 9, v = s.pos.clone().addScaledVector(s.r, side * off);
      if (F() < .12 || gapTo(v) < 21 || taken.some(t => (t.x - v.x) ** 2 + (t.z - v.z) ** 2 < 400)) continue;
      v.y = groundAt(s, off, side); taken.push(v);
      const size = ring === 25 ? (F() < .75 ? 0 : 1) : Math.floor(F() * 3);
      lots[size].push({ v, rot: Math.atan2(s.t.x, s.t.z), tone: Math.floor(F() * 3), far: ring > 60 });
    }
    makeTowers().forEach(({ geo, material, frames }, k) => {
      scatter(geo, material, lots[k].filter(l => !l.far)); scatter(geo, material, lots[k].filter(l => l.far), { parent: extra });
      frames.forEach((f, tone) => scatter(f, glowing, lots[k].filter(l => l.tone === tone)));
    });
  }
  // Two or three landmarks facing the road, and boats out at sea.
  const mark = LANDMARKS[biomeName](), marks = [];
  for (let k = 0; k < 24 && marks.length < 3; k++) {
    const i = along(.06 + (k % 3) * .3 + F() * .24), side = F() < .5 ? 1 : -1, s = S[i], off = mark.off + F() * 6, v = s.pos.clone().addScaledVector(s.r, side * off);
    v.y = groundAt(s, off, side) - .6;
    if (!clear(v, mark.off - 12) || !dry(v) || marks.some(m => m.v.distanceTo(v) < 250)) continue;
    marks.push({ v, rot: Math.atan2(-s.r.x * side, -s.r.z * side), sc: mark.grow || 1 });
  }
  scatter(mark.solid, solid, marks, { shadow: true }); if (mark.glow) scatter(mark.glow, glowing, marks);
  if (biome.sea) {
    const fleet = [];
    for (let i = 10; i < n; i += 26) for (const side of [-1, 1]) {
      const s = S[i], v = s.pos.clone().addScaledVector(s.r, side * (105 + F() * 90)); v.y = seaY;
      const spot = { v, rot: F() * 7, sc: 1.2 + F() * 1.4 };
      if (clear(v, 95)) fleet.push(spot);
    }
    scatter(boat(), solid, fleet);
  }
  // Tufts and stones right beside the road; they rush past and sell the speed.
  const tufts = [];
  for (let i = 0; i < n; i += 2) for (const side of [-1, 1]) {
    const off = ROAD + 2.4 + D() * 5, s = S[i], v = s.pos.clone().addScaledVector(s.r, side * off).addScaledVector(s.t, D() * 4);
    v.y = groundAt(s, off, side);
    const spot = { v, sc: .22 + D() * .3, rot: D() * 7 };
    if (!inTunnel(i, 3) && !inRiver(i, side, off)) tufts.push(spot);
  }
  scatter(shape([[cone(.9, 1.6, 5), biome.tuft[0], 0, .7], [cone(.7, 1.1, 5), biome.tuft[1], .7, .5]]), solid, tufts, { parent: extra });
  // Grass that sways, thick beside the road and thinner further out.
  if (biome.lawn) {
    const [many, tall] = biome.lawn, G = rng(hash(base + "grass")), clumps = [];
    for (let i = 0; i < n; i += 2) for (const side of [-1, 1]) for (let k = many * (.4 + G() * .9); k > G(); k--) {
      const off = ROAD + 1.7 + G() ** 1.8 * 13, s = S[i], v = s.pos.clone().addScaledVector(s.r, side * off).addScaledVector(s.t, G() * 4); v.y = groundAt(s, off, side) - .05;
      if (!inTunnel(i, 4) && !inRiver(i, side, off) && dry(v)) clumps.push({ v, sc: .7 + G() * .7, rot: G() * 7 });
    }
    clumps.sort((a, b) => a.rot - b.rot);                // in no order, so that drawing only half thins the grass evenly
    scatter(grass(biome.ground, biome.tuft[1], 9, tall), blades, clumps, { parent: extra, vary: .2 });
  }

  // Reeds in the shallow water, where the bank runs into the lake.
  if (biome.reeds) {
    const G = rng(hash(base + "reeds")), stand = [];
    for (let i = 0; i < n; i++) for (const side of [-1, 1]) if (Math.sin(i * .021 + side) + G() * 1.4 > .5) for (let k = 0; k < 2; k++) {
      const s = S[i], drop = s.pos.y + tilt(s, side * (ROAD + 1)) - seaY, edge = drop < 3 ? ROAD + 1.3 + (drop - .05) / 2.95 * 16.7 : 26 + (drop - 3) / 25 * 54, off = edge + G() * 7 - 4, v = s.pos.clone().addScaledVector(s.r, side * off).addScaledVector(s.t, G() * 3);
      if (!clear(v, ROAD + 3)) continue;
      v.y = Math.max(seaY - .3, groundAt(s, off, side) - .1); stand.push({ v, sc: .7 + G() * .7, rot: G() * 7 });
    }
    stand.sort((a, b) => a.rot - b.rot);
    scatter(grass(0x20261a, biome.tuft[1], 11, 2.5), blades, stand, { parent: extra, vary: .25 });
  }

  // Where things stand right beside the road, as [sample, side, samples of room they need]. The
  // replay cameras keep away from these.
  const beside = [];
  // Street lamps with glowing heads, every 30 metres, alternating sides.
  const poles = [], heads = [], lit = [];
  for (let i = 8; i < n - 4; i += 15) {
    if (inTunnel(i, 2)) continue;
    const s = S[i], side = (i / 15) % 2 < 1 ? 1 : -1, yaw = Math.atan2(s.t.x, s.t.z) + (side > 0 ? 0 : Math.PI);
    const v = s.pos.clone().addScaledVector(s.r, side * (ROAD + 2.1)); v.y = s.y - s.lift + tilt(s, side * (ROAD + 1)) - .1;
    beside.push([i, side, 3]); lit.push([i, side]); poles.push({ v, rot: yaw }); heads.push({ v: v.clone().addScaledVector(s.r, -side * 1.7).add(new V(0, 6.35, 0)), rot: yaw });
  }
  scatter(shape([[cyl(.1, .16, 6.5, 6), 0x4a505c, 0, 3.25], [cube(1.9, .1, .1), 0x4a505c, -.9, 6.5], [cube(.66, .12, .36), 0x2c3038, -1.7, 6.46]]), solid, poles);
  scatter(cube(.5, .07, .26), lamp, heads);
  // At night each lamp lights the road below it. The light is a strip that follows the road, so it
  // lies flat on hills and in banked bends.
  if (biome.night) {
    const pos = [], uv = [], edge = ROAD - .6, REACH = 6;                    // REACH = samples to each side of the lamp
    for (const [i, side] of lit) for (let k = -REACH; k < REACH; k++) {
      const a = S[i + k], b = S[i + k + 1]; if (!a || !b || a.tunnel || b.tunnel) continue;
      const at = (s, off, v) => { pos.push(s.pos.x + s.r.x * off, (b.lift < a.lift ? s.pos.y : s.y) + tilt(s, off) + .05, s.pos.z + s.r.z * off); uv.push(.5 + (off - side * 4) / 22, v); };
      const v0 = .5 + k / (REACH * 2), v1 = .5 + (k + 1) / (REACH * 2);
      at(a, edge, v0); at(a, -edge, v0); at(b, -edge, v1); at(a, edge, v0); at(b, -edge, v1); at(b, edge, v1);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    const m = new THREE.Mesh(g, pool(0xffc67a, .4)); m.material.side = THREE.DoubleSide; m.frustumCulled = false; m.userData.moving = true; world.add(m);
  }
  // Guardrail posts.
  const posts = [];
  for (let i = 0; i <= n; i += 2) for (const side of [-1, 1]) { const s = S[i], v = s.pos.clone().addScaledVector(s.r, side * (ROAD + 1.04)); v.y = (i && S[i - 1].lift > s.lift ? s.pos.y : s.y) + tilt(s, side * (ROAD + 1)) + .42; posts.push({ v, rot: Math.atan2(s.t.x, s.t.z) }); }
  scatter(cube(.12, 1.06, .16), mat(0x565d69), posts);

  const signs = signSheet();
  // Gantries: steel frames over the road carrying the sponsors' signs.
  const gantries = [];
  const gantry = (i, text, color, tall = 7.6) => {
    gantries.push(i);
    const s = S[i], g = new THREE.Group(), half = ROAD + 1.7; beside.push([i, 1, 3], [i, -1, 3]);
    for (const x of [-half, half]) {
      box(.55, tall + 3, .55, 0x596170, x, (tall - 3) / 2, 0, g);
      box(1.2, .5, 1.2, 0x2a2f38, x, .1, 0, g);
    }
    for (const h2 of [tall - .2, tall + 2.1]) box(half * 2 + .55, .22, .3, 0x596170, 0, h2, .12, g);
    for (let x = -half + 1.2; x < half - 1; x += 2.4) { const brace = box(.12, 2.6, .12, 0x747d8d, x, tall + .95, .2, g); brace.rotation.z = (Math.round(x / 2.4) % 2 ? .75 : -.75); }
    const face = signs.sign(text, ROAD * 2 - 1, 2.1, "#11141d", "#ffffff"); face.position.set(0, tall + .95, -.14); face.rotation.y = Math.PI; g.add(face);
    box(ROAD * 2 - .7, .22, .12, color, 0, tall + 2.0, -.14, g); box(ROAD * 2 - .7, .22, .12, color, 0, tall - .1, -.14, g);
    for (const x of [-6, -2, 2, 6]) { const bulb = new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .2), lamp); bulb.position.set(x, tall - .38, -.1); g.add(bulb); }
    g.position.set(s.pos.x, s.y, s.pos.z); g.lookAt(g.position.clone().add(s.t)); world.add(g);
  };
  // Sponsor gates go in between the checkpoints.
  for (let i = 150, k = 0; i < n - 60; i += 190, k++) {
    if (S[i].lift || inTunnel(i, 8) || cps.some(c => Math.abs(c - i) < 30)) continue;
    const [name, color] = SPONSORS[k % SPONSORS.length]; gantry(i, name, color);
  }

  // Grandstands with a crowd beside the start and the finish.
  const crowd = [], standAt = [start + 6, start + 20, finish - 20, finish - 6];
  for (const i of standAt) for (const side of [-1, 1]) {
    // Steps, posts and a roof, then people standing in the front rows.
    const s = S[i], g = new THREE.Group(); beside.push([i, side, 8]);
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
    const s = S[i]; if (Math.abs(s.curve) < .014 || inTunnel(i, 4)) continue;
    const outside = s.curve > 0 ? -1 : 1, v = s.pos.clone().addScaledVector(s.r, outside * (ROAD + 2.4));
    v.y = s.y + tilt(s, outside * (ROAD + 1)) - .2;
    tyres.push({ v }); beside.push([i, outside, 3]);
    if (i % 12 < 4) arrows.push({ i, outside });
  }
  // A tyre, lying flat. The barriers are stacks of them.
  const ring = () => { const t = new THREE.TorusGeometry(.55, .24, 5, 9); t.rotateX(Math.PI / 2); return t; };
  scatter(shape([[ring(), 0x17191f, 0, .25], [ring(), 0xe8ebf0, 0, .72], [ring(), 0x17191f, 0, 1.19]]), solid, tyres, { shadow: true });
  for (const { i, outside } of arrows) {
    const s = S[i], face = signs.sign(s.curve > 0 ? "<<<" : ">>>", 3.2, 1.3, "#e5453b");
    face.position.copy(s.pos).addScaledVector(s.r, outside * (ROAD + 3.3)); face.position.y += 2.2 + tilt(s, outside * (ROAD + 1));
    face.rotation.y = Math.atan2(s.t.x, s.t.z) + Math.PI; world.add(face);
  }

  // Roadside signs. Edit these lines to change what they say.
  const slogans = [CONFIG.gameName.toUpperCase(), "DRIFT TO BOOST", "FULL THROTTLE", "PEDAL DOWN", "HIT THE APEX", "KEEP IT PINNED"];
  for (let i = 55, k = 0; i < finish - 10; i += 85, k++) {
    if (inTunnel(i, 6)) continue;
    const s = S[i], side = k % 2 ? 1 : -1, g = new THREE.Group();
    box(.3, 4, .3, 0x2a2f38, -4, 2, 0, g); box(.3, 4, .3, 0x2a2f38, 4, 2, 0, g);
    const face = signs.sign(slogans[k % slogans.length], 10, 2.8); face.position.set(0, 5.2, -.02); face.rotation.y = Math.PI; g.add(face);
    box(10.2, 3, .1, 0x2a2f38, 0, 5.2, .07, g);
    g.position.copy(s.pos).addScaledVector(s.r, side * (ROAD + 7)); g.position.y -= 1.2;
    g.lookAt(g.position.clone().add(s.t)); world.add(g); beside.push([i, side, 5]);
  }

  // 5. Gates over the road: start, checkpoints and finish.
  gantry(start, CONFIG.gameName.toUpperCase(), "#3d8bff");
  cps.forEach((i, k) => gantry(i, "CHECKPOINT " + (k + 1), "#ff7a1a"));
  gantry(finish, "FINISH", "#3d8bff");

  // The arch of this place (arches.js), up to three times along the way, on the straightest spot near each
  // third. Never over a tunnel or a jump, and never on top of a gate or a roadside sign.
  if (!L.plain) {
    const arch = ARCHES[biomeName](), spots = [];
    for (const f of [.3, .55, .8]) {
      let best = -1, least = .018;
      for (let i = along(f) - 60; i < along(f) + 60; i++) {
        if (i < start + 30 || i > finish - 30 || inTunnel(i, 18) || S.slice(i - 22, i + 10).some(s => s.lift) || gantries.some(g => Math.abs(g - i) < 16) || (i - 55 + 850) % 85 < 12 || (i - 55 + 850) % 85 > 73) continue;
        let worst = 0; for (let j = i - 8; j < i + 8; j++) worst = Math.max(worst, Math.abs(S[j].curve));
        if (worst >= least || ![-1, 1].every(side => clear(S[i].pos.clone().addScaledVector(S[i].r, side * 13.5), ROAD + 4))) continue;
        least = worst; best = i;
      }
      if (best < 0) continue;
      const s = S[best], v = s.pos.clone(); v.y = s.y;
      spots.push({ v, rot: Math.atan2(s.t.x, s.t.z) }); beside.push([best, 1, 6], [best, -1, 6]);
    }
    scatter(arch.solid, solid, spots, { shadow: true }); if (arch.glow) scatter(arch.glow, glowing, spots);
  }

  const usual = Array.from({ length: 9 }, (_, k) => along(.05 + k * .105 + R() * .03));       // the usual places of the boost pads, chosen before the barriers' (see 7)
  // 6. Obstacles: striped road barriers. Steer around them. You should always see one coming, and never meet it in the
  // middle of a slide. So each looks up to 90 m either way for the straightest run-up: 56 m before it and 20 m after it.
  // Places right behind a jump do not count, and where the best place is still in a sharp bend there is no barrier.
  const stripes = [.65, 1.3].flatMap(y => [0, 1, 2, 3, 4, 5].map(n => [cube(.4, .42, .2), n % 2 ? 0xf7f4ee : 0xe0262c, -1 + n * .4, y, 0]));
  const legs = [-1, 1].flatMap(x => [[cube(.14, 1.55, .14), 0x2a2f38, x, .78, .14], [cube(.3, .1, .8), 0x2a2f38, x, .05, .14], [cube(.22, .22, .22), 0xffb21f, x, 1.66, .14]]);
  const hazards = [], barrier = shape([...stripes, ...legs]);
  for (let k = 0; k < 10 && !L.plain; k++) {
    const usually = along(.1 + k * .088 + R() * .02), far = 2.5 + R() * 3; let i = -1, least = 1 / 66;
    for (let at = Math.max(start + 40, usually - 45); at <= usually + 45; at++) {
      if (S.slice(at - 54, at + 8).some(q => q.lift || q.tunnel) || cps.some(c => Math.abs(c - at) < 12)) continue;
      let worst = 0; for (let j = at - 28; j < at + 10; j++) worst = Math.max(worst, Math.abs(S[Math.min(n, j)].curve));
      worst += Math.abs(at - usually) * 2e-5; if (worst < least) { least = worst; i = at; }
    }
    if (i < 0) continue;
    // It stands on the inside of the bend before it, because cars run wide on the way out of a bend.
    let before = 0; for (let j = i - 45; j < i; j++) before += S[j].curve;
    const s = S[i], off = (before < 0 ? -1 : 1) * far, g = new THREE.Mesh(barrier, solid); g.castShadow = true;
    g.position.copy(s.pos).addScaledVector(s.r, off); g.position.y = s.y + tilt(s, off); g.rotation.y = Math.atan2(s.t.x, s.t.z); g.userData.moving = true; world.add(g);
    hazards.push({ i, x: g.position.x, z: g.position.z, y: g.position.y, off, mesh: g });
  }

  // 7. Boost pads: a dark strip with bright arrows that gives a burst of speed. A burst is only worth something with open
  // road ahead of it, so each one looks for a good spot up to 110 m from its usual place: at the way out of a bend or on a straight, on
  // firm road, clear of jumps, landings, checkpoints, barriers and the other pads.
  const pads = [], padMat = Object.assign(new THREE.MeshBasicMaterial({ color: new THREE.Color(0x35d6ff).multiplyScalar(2.4), side: THREE.DoubleSide }), { userData: { own: true } }), plate = Object.assign(new THREE.MeshLambertMaterial({ color: 0x10182a, side: THREE.DoubleSide }), { userData: { own: true } });
  // How many samples a car on a boost (about 62 m/s) can stay flat out from sample i, before it must brake for a bend. 65 is as far as it looks.
  const open = i => { for (let j = i + 4; j < i + 65; j++) if (62 * 62 > 26 / Math.max(1e-4, Math.abs(S[Math.min(n, j)].curve)) + 34 * (j - i) * STEP) return j - i; return 65; };
  usual.forEach((at, k) => {
    let best = null;
    for (let i = Math.max(start + 22, at - 55); i <= Math.min(finish - 22, at + 55); i++) {
      if (S.slice(i - 4, i + 6).some(q => q.patch) || S.slice(Math.max(0, i - 32), i + 20).some(q => q.lift) || cps.some(c => Math.abs(c - i) < 8) || pads.some(p => Math.abs(p.i - i) < 42)) continue;
      // Which side: where a car drifts to on the way out of a bend, or else left, right and middle in turn, so there is something to steer for.
      let turned = 0; for (let j = i - 26; j < i - 2; j++) turned += S[Math.max(0, j)].curve * STEP;
      const out = Math.abs(turned) > .35, want = out ? -Math.sign(turned) * 2.9 : [-3, 3, 0][k % 3];
      const off = [want, 0, 3, -3].find(o => !hazards.some(h => h.i > i - 8 && h.i < i + 34 && Math.abs(h.off - o) < 3.9)); if (off === undefined) continue;
      const score = open(i) + (out ? 14 : 0) - Math.abs(S[i].curve) * 1400 - Math.abs(i - at) * .12;
      if (!best || score > best.score) best = { i, off, score };
    }
    if (!best) return;
    const { i, off } = best, s = S[i];
    // The strip follows the road over hills and through banking. side = metres across from the middle of the pad, ahead = metres along it.
    const spot = (side, ahead) => { const j = i + ahead / STEP, a = S[Math.floor(j)], b = S[Math.floor(j) + 1], f = j - Math.floor(j), o = off + side; return [lerp(a.pos.x + a.r.x * o, b.pos.x + b.r.x * o, f), lerp(a.y + tilt(a, o), b.y + tilt(b, o), f), lerp(a.pos.z + a.r.z * o, b.pos.z + b.r.z * o, f)]; };
    for (const m of padMeshes(spot, padMat, plate)) world.add(m);
    pads.push({ i, off, x: s.pos.x + s.r.x * off, z: s.pos.z + s.r.z * off });
  });

  signs.paint();
  bake(world, slice, [padMat, plate, signs.surface]);
  return { id, name, layout, S, n, start, finish, cps, pads, hazards, tunnels, biome, biomeName, mirror, wet, night: !!biome.night, lights: biome.night ? makeHeadlights(world) : null, beside, world, sky, extra, slices: [...slices.values()] };
}
