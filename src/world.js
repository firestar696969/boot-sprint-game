// Free roam: four open maps, each made of three places that meet in the middle. There is no clock
// and there are no rivals. Drive where you like, find the hidden gold wheels, fly off the ramps
// and see how fast you can go through the speed traps.
//
// The ground is flat. x and z are across the ground, the middle of the map is (0, 0).
// Three roads run out from the middle to a ring road; everything off the road is loose ground.
import * as THREE from "three";
import { padMeshes, clearTrack, makeSky, solid, steel, grain, blades, tinted } from "./track.js";
import { shape, shaded, grass, cube, glowing, BIOMES, nightOf, PLANTS, LANDMARKS, STORM_AIR, makeTowers } from "./places.js";
import { clamp, label, rng, hash, store, turnTo, softDot, bothSides } from "./util.js";
import { makeEvents } from "./events.js";
import { makeTraffic } from "./traffic.js";
import { makeSmash } from "./smash.js";
import { makeLamps, nightHaze } from "./night.js";
import { makeWater } from "./water.js";
import { paintSky } from "./clouds.js";
import { sunOf } from "./look.js";
import { makeWeather } from "./weather.js";

const EDGE = 520;            // you can drive this far from the middle
const RING = 300;            // how far out the ring road runs
const HALF = 7;              // half the width of a road
const CHUNK = 160;           // scenery is filed in squares this big, so far ones can be skipped
const HAZE = .0023;               // how quickly things far away fade in fair weather
const SPOKES = [0, 1, 2].map(k => (k + .5) * Math.PI * 2 / 3);     // the road through each region
// The maps. names = the three places, sky = whose sky is overhead, rings = how far out the ring
// roads run, ramps = [distance out, how far to the side, which way it points] in every region,
// lake = a slippery patch of ice or water, save = what the finds are stored under.
const MAPS = {
  roam: { names: ["woods", "desert", "highlands"], sky: () => BIOMES.desert, seed: "free-roam", save: "", rings: [RING], ramps: [[120, 34, 0], [225, -40, Math.PI / 2]],
    lake: { region: 2, turn: .42, far: 190, r: 62, place: "highlands", word: "ice", grip: 1.8 } },
  "roam-isles": { names: ["coast", "blossom", "volcano"], sky: () => ({ ...BIOMES.coast, peak: BIOMES.volcano.peak }), seed: "isles", save: "-isles", rings: [RING, 140], ramps: [[200, 32, 0], [95, -34, Math.PI / 2], [395, 18, Math.PI / 2]],
    lake: { region: 0, turn: -.45, far: 215, r: 55, place: "coast", word: "wet", grip: 2.6, color: 0x35b8d8 }, sea: BIOMES.coast.sea.color },
  // Dusk over the edge of the known world, with a blue planet in the sky. The Moon Base part has the
  // Moon's own low gravity, and the city part has real blocks to drive between (towers).
  "roam-frontier": { names: ["moon", "city", "jungle"], sky: () => ({ ...BIOMES.moon, sky: [0x10143c, 0x54479a, 0xf2a0a0], light: 0xe6dcff, fill: [0xb9b4ff, 0x4d4468], fog: 0x8d6f9e, dim: .8, hills: [0x6d5c9c, 0x544a86, 0x3f3a6c] }), haze: .55, towers: true,
    seed: "frontier", save: "-frontier", rings: [RING, 200, 100], ramps: [[222, 32, 0], [140, -34, Math.PI / 2], [395, 18, Math.PI / 2]],
    lake: { region: 2, turn: .5, far: 250, r: 34, place: "jungle", word: "wet", grip: 2.6, color: 0x35c2b0 } },
  // A wide, shallow lake at sunset fills the middle. You start on its island, the three roads cross it on causeways,
  // and an inner ring road runs along the shore. wide = this lake has a wavy shore (shoreAt) instead of being a circle.
  "roam-lake": { names: ["lake", "blossom", "woods"], sky: () => BIOMES.lake, haze: .7, seed: "lakeside", save: "-lake", rings: [RING, 215], ramps: [[238, 34, 0], [204, -46, Math.PI], [395, 18, Math.PI / 2]],
    lake: { region: 0, turn: 0, far: 0, r: 172, wide: true, place: "lake", word: "wet", grip: 2.9, color: BIOMES.lake.sea.color } }
};
// The shore of the wide lake, and the island in it: how far out each lies in a direction. bank = the ground beside a causeway.
const shoreAt = a => 172 + 12 * Math.sin(a * 3 + .6) + 7 * Math.sin(a * 7 + 1), isleAt = a => 46 + 4 * Math.sin(a * 2 + 1) + 2 * Math.sin(a * 5), BANK = HALF + 4;
// The colour of what can be collected.
const GOLD = 0xffc21f;
// The events in each map (the rules are in events.js). trials = the routes: from is where the start
// pad goes, route the gates, medals the bronze, silver and gold times. zones = drift zones on a ring
// road, as [start angle, end angle].
const THIRD = Math.PI * 2 / 3;
// The events of each open map, by region (see events.js).
const EVENTS = {
  roam: {
    trials: ({ arc, spoke, wild, ring, S, TURN }) => [
      { name: "Ring Lap", from: arc(ring, S[0], S[0] + .08, 1)[0], route: arc(ring, S[0] + .1, S[0] + TURN, 15), medals: [56, 45, 39] },
      { name: "There and Back", from: spoke(1, 50, 52, 1)[0], route: [...spoke(1, 60, ring - 20, 4), ...arc(ring, S[1] + .1, S[2] - .1, 5), ...spoke(2, ring - 20, 20, 4)], medals: [42, 34, 30] },
      { name: "Cross Country", from: arc(200, S[1] - .55, S[1] - .5, 1)[0], open: true, route: wild(S[1] - .5, 200, 9), medals: [58, 50, 45] }
    ],
    zones: [0, 1, 2].map(k => [k * THIRD + .38, k * THIRD + .92]), zoneNames: ["Pinewood Slide", "Dune Slide", "Frozen Slide"], trapNames: ["Woods Trap", "Desert Trap", "Snow Trap"]
  },
  "roam-isles": {
    trials: ({ arc, spoke, wild, ring, S, TURN }) => [
      { name: "Island Lap", from: arc(ring, S[1], S[1] + .08, 1)[0], route: arc(ring, S[1] + .1, S[1] + TURN, 15), medals: [56, 45, 39] },
      { name: "Inner Loop", from: spoke(0, 40, 42, 1)[0], route: [...spoke(0, 50, 120, 2), ...arc(140, S[0] + .15, S[0] + TURN - .1, 9), ...spoke(0, 155, ring - 10, 3)], medals: [47, 38, 33] },
      { name: "Volcano Scramble", from: arc(215, S[2] - .95, S[2] - .9, 1)[0], open: true, route: wild(S[2] - .9, 215, 9), medals: [72, 64, 58] }
    ],
    zones: [0, 1, 2].map(k => [k * THIRD + .38, k * THIRD + .92]), zoneNames: ["Beach Slide", "Petal Slide", "Ember Slide"], trapNames: ["Palm Trap", "Blossom Trap", "Ember Trap"]
  },
  "roam-frontier": {
    trials: ({ arc, spoke, wild, ring, S, TURN }) => [
      { name: "Frontier Lap", from: arc(ring, S[2], S[2] + .08, 1)[0], route: arc(ring, S[2] + .1, S[2] + TURN, 15), medals: [56, 45, 39] },
      { name: "Spider's Web", from: spoke(1, 40, 42, 1)[0], route: [...spoke(1, 50, 90, 1), ...arc(100, S[1] + .2, S[2] - .15, 3), ...spoke(2, 110, 190, 2), ...arc(200, S[2] + .1, S[0] + TURN - .1, 4), ...spoke(0, 210, ring - 10, 2), ...arc(ring, S[0] + TURN + .08, S[1] + TURN, 4)], medals: [70, 58, 51] },
      { name: "Moonwalk", from: arc(250, S[0] - .95, S[0] - .9, 1)[0], open: true, route: wild(S[0] - .9, 250, 8), medals: [50, 43, 39] }
    ],
    zones: [0, 1, 2].map(k => [k * THIRD + .38, k * THIRD + .92]), zoneNames: ["Stardust Slide", "Neon Slide", "Canopy Slide"], trapNames: ["Orbit Trap", "Downtown Trap", "Ruins Trap"], jumpMedals: [50, 80, 105]
  },
  "roam-lake": {
    trials: ({ arc, spoke, wild, ring, S, TURN }) => [
      { name: "Shoreline Lap", from: arc(215, S[0], S[0] + .1, 1)[0], route: arc(215, S[0] + .14, S[0] + TURN, 13), medals: [58, 50, 40] },
      { name: "Three Causeways", from: spoke(1, 60, 62, 1)[0], route: [...spoke(1, 70, 200, 3), ...arc(215, S[1] + .12, S[2] - .12, 4), ...spoke(2, 200, 20, 3), ...spoke(0, 30, 200, 3), ...arc(215, S[0] + .12, S[1] - .12, 4)], medals: [62, 52, 45] },
      { name: "Reeds and Roots", from: arc(256, S[0] - .95, S[0] - .9, 1)[0], open: true, route: wild(S[0] - .9, 256, 8), medals: [52, 44, 39] }
    ],
    zones: [0, 1, 2].map(k => [k * THIRD + .38, k * THIRD + .92]), zoneNames: ["Reed Slide", "Garden Slide", "Timber Slide"], trapNames: ["Marsh Trap", "Garden Trap", "Timber Trap"]
  }
};

// Which region a spot is in (0, 1 or 2), from its direction as seen from the middle.
const angleOf = (x, z) => (Math.atan2(x, z) + Math.PI * 2) % (Math.PI * 2);
const regionOf = (x, z) => Math.floor(angleOf(x, z) / (Math.PI * 2 / 3)) % 3;

// How far a spot is from the nearest road, and the closest point on that road.
function nearRoad(rings, x, z) {
  const r = Math.hypot(x, z) || 1, ring = rings.reduce((a, b) => Math.abs(r - b) < Math.abs(r - a) ? b : a);
  let best = { d: Math.abs(r - ring), x: x / r * ring, z: z / r * ring, h: Math.atan2(x, z) + Math.PI / 2 };
  for (const a of SPOKES) {
    const along = clamp(x * Math.sin(a) + z * Math.cos(a), 0, RING), px = Math.sin(a) * along, pz = Math.cos(a) * along;
    const d = Math.hypot(x - px, z - pz); if (d < best.d) best = { d, x: px, z: pz, h: a };
  }
  return best;
}

// Where each ramp stands: a spot on the map and the way it points.
const rampSpots = map => [0, 1, 2].flatMap(k => map.ramps.map(([far, side, turn]) => {
  const a = SPOKES[k]; return { x: Math.sin(a) * far + Math.cos(a) * side, z: Math.cos(a) * far - Math.sin(a) * side, dir: a + turn };
}));
const RAMP = { len: 16, width: 10, high: 3, soft: 2.5 };     // soft = how wide the sloping sides are
// How high the ground is at a spot: zero everywhere except on a ramp.
function rampHeight(ramps, x, z) {
  for (const p of ramps) {
    const dx = x - p.x, dz = z - p.z, u = dx * Math.sin(p.dir) + dz * Math.cos(p.dir), v = Math.abs(dx * Math.cos(p.dir) - dz * Math.sin(p.dir));
    if (u < 0 || u > RAMP.len + RAMP.soft || v > RAMP.width / 2 + RAMP.soft) continue;
    const up = u <= RAMP.len ? u / RAMP.len : 1 - (u - RAMP.len) / RAMP.soft;
    return RAMP.high * up * clamp((RAMP.width / 2 + RAMP.soft - v) / RAMP.soft, 0, 1);
  }
  return 0;
}

// Build an open map. The result has the same parts as a race track, plus its own rules.
// onAir(name) is called when the car enters a region where something else floats in the air.
// rivals = the three rival drivers, who cruise about here (traffic.js). night = is it dark (night.js).
export function buildWorld(scene, old, id = "roam", onAir = () => {}, rivals = [], night = false) {
  clearTrack(scene, old);
  const map = MAPS[id] || MAPS.roam, NAMES = map.names, RAMPS = rampSpots(map), save = map.save;
  // How far the nearest road is, and how high the ground is (only the ramps are).
  const road = (x, z) => nearRoad(map.rings, x, z), heightAt = (x, z) => rampHeight(RAMPS, x, z);
  const la = SPOKES[map.lake.region] + map.lake.turn, LAKE = { x: Math.sin(la) * map.lake.far, z: Math.cos(la) * map.lake.far, r: map.lake.r, wide: map.lake.wide };
  // Is a spot in the lake, or closer than "room" metres to it? (On the wide lake: anywhere inside the shore, island and causeways too.)
  const byLake = (x, z, room = 0) => Math.hypot(x - LAKE.x, z - LAKE.z) < (LAKE.wide ? shoreAt(Math.atan2(x, z)) : LAKE.r) + room;
  // Is it really wet there?
  const wet = (x, z) => byLake(x, z) && (!LAKE.wide || (Math.hypot(x, z) > isleAt(Math.atan2(x, z)) && !SPOKES.some(a => x * Math.sin(a) + z * Math.cos(a) > 0 && Math.abs(x * Math.cos(a) - z * Math.sin(a)) < BANK)));
  const world = new THREE.Group(), extra = new THREE.Group(); world.add(extra); scene.add(world);
  const R = rng(hash(map.seed));                        // the same map every time
  const sunset = night ? nightOf(map.sky()) : map.sky(), haze = (into, k) => { into.set(BIOMES[NAMES[k]].fog); if (map.haze) into.lerp(dusk, map.haze); return night ? nightHaze(into) : into; };
  const dusk = new THREE.Color(sunset.fog), sky = makeSky(sunset, rng(5)); scene.add(sky);
  scene.fog = new THREE.FogExp2(sunset.fog, HAZE);
  const weather = makeWeather(sky, map.save.slice(1) || "lands", NAMES, night, map.lake.wide ? .42 : 1);      // only light rain over the lake, so the sunset shines through
  const waters = [], pond = look => { const m = makeWater(sunset, { clouds: sunset.clouds && paintSky(sunset.clouds), sun: sunOf(sunset), ...look }); waters.push(m); return m; };     // everything that mirrors the sky
  // Small helpers: add a shape to the map, and build a coloured shape from a list of corners.
  const own = m => Object.assign(m, { userData: { own: true } });
  // Put one thing into the world.
  const add = (geo, material, shadows = false) => { const m = new THREE.Mesh(geo, material); m.receiveShadow = shadows; world.add(m); return m; };
  // A flat shape with its own colour at every corner, for grounds and roads.
  const painted = (positions, colors, uv, map) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    if (uv) g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return add(g, own(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, map: map || null })), true);
  };

  // The colour of the ground in a place. Under the lake map's evening sky the greens turn towards olive.
  const evening = new THREE.Color(BIOMES.lake.ground), soil = n => { const s = new THREE.Color(BIOMES[n].ground); return LAKE.wide ? s.lerp(evening, .55) : s; };
  // The ground: a big disc, coloured by region, blending where two regions meet.
  {
    const pos = [], col = [], tones = NAMES.map(n => soil(n)), c = new THREE.Color();
    const AROUND = 180, OUT = [0, 40, 90, 150, 220, 290, 360, 440, 530, map.sea ? 560 : 720];
    // The ground colour for a direction, fading from one region into the next.
    const colourAt = a => {
      const t = ((a / (Math.PI * 2 / 3)) % 3 + 3) % 3, k = Math.floor(t), f = t - k;
      c.copy(tones[k]);
      if (f < .06) c.lerp(tones[(k + 2) % 3], .5 - f / .12); else if (f > .94) c.lerp(tones[(k + 1) % 3], .5 - (1 - f) / .12);
      return [c.r, c.g, c.b];
    };
    const at = (a, r) => { const far = map.lake.wide ? Math.max(r, shoreAt(a)) : r; return [Math.sin(a) * far, -.02, Math.cos(a) * far]; };      // the ground stops at the wide lake
    for (let i = 0; i < AROUND; i++) {
      const a = i / AROUND * Math.PI * 2, b = (i + 1) / AROUND * Math.PI * 2;
      for (let j = 0; j < OUT.length - 1; j++) for (const [an, r] of [[a, OUT[j]], [b, OUT[j + 1]], [b, OUT[j]], [a, OUT[j]], [a, OUT[j + 1]], [b, OUT[j + 1]]]) { pos.push(...at(an, r)); col.push(...colourAt(an)); }
    }
    painted(pos, col);
    if (map.sea) {                                          // an island: water all the way round
      const sea = add(new THREE.CircleGeometry(3000, 40), pond({ color: map.sea }));
      sea.rotation.x = -Math.PI / 2; sea.position.y = -1.2;
    }
  }

  // Roads: a strip through a list of points, with the same asphalt as the race tracks.
  const strip = (points, half, y, colour, map) => {
    const pos = [], col = [], uv = [], c = new THREE.Color(colour), N = points.length; let run = 0;
    // sides = the left and right edge at each point, square to the way the road goes there. Both
    // neighbours share them, so a bend has no gaps. A closed ring goes on where it began.
    const ring = N > 3 && Math.hypot(points[0][0] - points[N - 1][0], points[0][1] - points[N - 1][1]) < .01;
    const sides = points.map(([x, z], i) => {
      const [ax, az] = points[i ? i - 1 : ring ? N - 2 : 0], [bx, bz] = points[i < N - 1 ? i + 1 : ring ? 1 : i], len = Math.hypot(bx - ax, bz - az), nx = (bz - az) / len * half, nz = -(bx - ax) / len * half;
      return [x + nx, z + nz, x - nx, z - nz];
    });
    for (let i = 0; i < N - 1; i++) {
      const [ax, az] = points[i], [bx, bz] = points[i + 1], len = Math.hypot(bx - ax, bz - az), [alx, alz, arx, arz] = sides[i], [blx, blz, brx, brz] = sides[i + 1];
      for (const [x, z, u, v] of [[alx, alz, 0, run], [arx, arz, 1, run], [brx, brz, 1, run + len], [alx, alz, 0, run], [brx, brz, 1, run + len], [blx, blz, 0, run + len]]) { pos.push(x, y, z); col.push(c.r, c.g, c.b); uv.push(u, v / 16); }
      run += len;
    }
    painted(pos, col, uv, map);
  };
  const ringRoads = map.rings.map(r => Array.from({ length: 145 }, (_, i) => [Math.sin(i / 144 * Math.PI * 2) * r, Math.cos(i / 144 * Math.PI * 2) * r]));
  const roads = [...ringRoads, ...SPOKES.map(a => [[0, 0], [Math.sin(a) * RING, Math.cos(a) * RING]])];
  roads.forEach((pts, k) => {
    strip(pts, HALF, .02 + k * .002, 0x596480, grain);
    if (k >= ringRoads.length) for (let d = 14; d < RING - 14; d += 9) {               // dashed middle line
      const [bx, bz] = pts[1], s = d / RING, t = (d + 4) / RING;
      strip([[bx * s, bz * s], [bx * t, bz * t]], .16, .05, 0xfff6d8);
    }
  });
  for (const pts of ringRoads) strip(pts, .16, .05, 0xfff6d8);
  // The lake: ice, or shallow water you can splash through.
  const icy = map.lake.word === "ice", lake = add(new THREE.CircleGeometry(LAKE.wide ? 200 : LAKE.r, 48), icy ? own(new THREE.MeshStandardMaterial({ color: BIOMES[map.lake.place].patch, roughness: .15, metalness: .4 })) : pond({ ...BIOMES.lake.sea, color: map.lake.color }), true);
  lake.rotation.x = -Math.PI / 2; lake.position.set(LAKE.x, LAKE.wide ? -.09 : .04, LAKE.z);
  if (LAKE.wide) {
    // The island, the banks of the causeways (they slope into the water), and reeds along every shore.
    const pos = [], col = [], c = new THREE.Color(), put = (x, y, z, dark) => { pos.push(x, y, z); c.copy(soil(NAMES[regionOf(x, z)])).multiplyScalar(dark); col.push(c.r, c.g, c.b); };
    const slab = (p, q, r, s, d1, d2) => { put(...p, d1); put(...q, d2); put(...r, d2); put(...p, d1); put(...r, d2); put(...s, d1); };
    const rim = (a, r, y) => [Math.sin(a) * r, y, Math.cos(a) * r];
    for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, b = (i + 1) / 72 * Math.PI * 2; slab(rim(a, 0, -.01), rim(a, isleAt(a), -.01), rim(b, isleAt(b), -.01), rim(b, 0, -.01), 1, 1); slab(rim(a, isleAt(a), -.01), rim(a, isleAt(a) + 2, -.3), rim(b, isleAt(b) + 2, -.3), rim(b, isleAt(b), -.01), 1, .5); }
    for (const a of SPOKES) for (let d = 30; d < 200; d += 5) for (const side of [-1, 1]) {
      const at = (far, off, y) => [Math.sin(a) * far + Math.cos(a) * off * side, y, Math.cos(a) * far - Math.sin(a) * off * side];
      slab(at(d, 0, -.012), at(d, BANK, -.012), at(d + 5, BANK, -.012), at(d + 5, 0, -.012), 1, 1); slab(at(d, BANK, -.012), at(d, BANK + 1.6, -.3), at(d + 5, BANK + 1.6, -.3), at(d + 5, BANK, -.012), 1, .5);
    }
    painted(pos, col);
  }

  // Scenery, filed in squares so only the ones near you are drawn.
  const chunks = new Map(), solids = new Map(), dummy = new THREE.Object3D();
  // The square of a grid that a place is in. Looking only in the squares nearby makes finding things quick.
  const cell = (x, z, size) => Math.floor(x / size) + "," + Math.floor(z / size);
  const chunk = (x, z, parent, near = 0) => {             // near = how close you must be to see it, if not the usual distance
    const key = (parent === extra ? "x" : "w") + near + cell(x, z, CHUNK);
    if (!chunks.has(key)) { const g = new THREE.Group(); g.userData = { near, x: (Math.floor(x / CHUNK) + .5) * CHUNK, z: (Math.floor(z / CHUNK) + .5) * CHUNK }; parent.add(g); chunks.set(key, g); }
    return chunks.get(key);
  };
  // Draw the same shape in many places at once, which is far quicker than one by one. near = only drawn this close to you.
  const scatter = (geo, list, { parent = world, shadow = false, material = solid, vary = 0, near = 0 } = {}) => {
    const groups = new Map();
    for (const s of list) { const g = chunk(s.x, s.z, parent, near); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(s); }
    for (const [g, items] of groups) {
      const m = new THREE.InstancedMesh(geo, material, items.length);
      items.forEach((s, i) => { dummy.position.set(s.x, 0, s.z); dummy.rotation.set(0, s.rot || 0, 0); dummy.scale.setScalar(s.sc || 1); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); if (vary) m.setColorAt(i, tinted(s.x, s.z, vary)); });
      m.castShadow = shadow; m.computeBoundingSphere(); g.add(m);
    }
  };
  const lists = NAMES.map(() => [[], [], [], []]);        // per region: tree, second tree, rock, extra trees
  const thick = NAMES.map(n => BIOMES[n].thick);           // how solid each plant is, per metre of size
  const nearRamp = (x, z) => RAMPS.some(p => Math.hypot(x - p.x - Math.sin(p.dir) * 24, z - p.z - Math.cos(p.dir) * 24) < 52);
  // City blocks: towers with lit windows, in rows that follow the ring roads. They come before the
  // plants, which keep out of their way. yards = where they stand.
  const yards = [], lots = [[], [], []];
  if (map.towers) {
    const T = rng(hash(map.seed + " towers"));
    for (const far of [68, 132, 168, 232, 268, 334, 372, 412]) NAMES.forEach((name, k) => {
      if (name !== "city") return; const n = Math.floor(far * Math.PI * 2 / 3 / 34);
      for (let i = 0; i < n; i++) {
        const a = k * Math.PI * 2 / 3 + (i + .5) / n * Math.PI * 2 / 3, x = Math.sin(a) * far, z = Math.cos(a) * far, size = Math.floor(T() * 3), tone = Math.floor(T() * 3);
        if (T() < .3 || road(x, z).d < HALF + 13 || nearRamp(x, z)) continue;
        yards.push({ x, z }); lots[size].push({ x, z, rot: a, tone });
        const key = cell(x, z, 20); if (!solids.has(key)) solids.set(key, []); solids.get(key).push({ x, z, r: 9 });
      }
    });
    makeTowers().forEach(({ geo, material, frames }, k) => { scatter(geo, lots[k], { shadow: true, material }); frames.forEach((f, tone) => scatter(f, lots[k].filter(l => l.tone === tone), { material: glowing })); });
  }
  // Plant the map on a loose grid, keeping roads, ramps, the lake and the middle clear.
  // "solids" remembers which trees and rocks you can bump into.
  for (let gx = -EDGE; gx < EDGE; gx += 21) for (let gz = -EDGE; gz < EDGE; gz += 21) {
    const x = gx + R() * 17, z = gz + R() * 17, far = Math.hypot(x, z), pick = R(), sc = .7 + R() * .7, rot = R() * 7;
    if (far > EDGE - 8 || far < 36 || road(x, z).d < HALF + 7 || byLake(x, z, 5) || nearRamp(x, z) || pick < .3 || yards.some(y => Math.hypot(y.x - x, y.z - z) < 14)) continue;
    const k = regionOf(x, z), kind = pick < .55 ? 3 : pick < .72 ? 0 : pick < .88 ? 1 : 2;
    lists[k][kind].push({ x, z, sc, rot });
    if (kind === 3) continue;                              // the far-off extras are only for looks
    const key = cell(x, z, 20); if (!solids.has(key)) solids.set(key, []);
    solids.get(key).push({ x, z, r: thick[k][kind] * sc });
  }
  // Extra trees are hidden on Low, so they sit outside the ring where you rarely drive into them.
  NAMES.forEach((name, k) => {
    const [a, b, rock, glowB, glowRock] = PLANTS[name](), look = { shadow: true, vary: .22 }; shaded(a); shaded(b); shaded(rock, .6);
    const inner = lists[k][3].filter(s => Math.hypot(s.x, s.z) < RING), outer = lists[k][3].filter(s => Math.hypot(s.x, s.z) >= RING);
    for (const s of inner) { const key = cell(s.x, s.z, 20); if (!solids.has(key)) solids.set(key, []); solids.get(key).push({ x: s.x, z: s.z, r: thick[k][0] * s.sc }); }
    scatter(a, [...lists[k][0], ...inner], look); scatter(a, outer, { parent: extra, vary: .22 });
    scatter(b, lists[k][1], look); scatter(rock, lists[k][2]);
    if (glowB) scatter(glowB, lists[k][1], { material: glowing });
    if (glowRock) scatter(glowRock, lists[k][2], { material: glowing });
  });
  // Grass beside the roads, where the place has any. It is small, so only the part close to the car is drawn.
  const G = rng(hash(map.seed + " grass")), lawns = NAMES.map(() => []);
  // Maybe plant a tuft of grass here, if grass grows in this region and the spot is free.
  const sow = (x, z) => { const { lawn } = BIOMES[NAMES[regionOf(x, z)]]; if (lawn && G() * 7 < lawn[0] && road(x, z).d > HALF + 1.2 && !nearRamp(x, z) && !wet(x, z)) lawns[regionOf(x, z)].push({ x, z, sc: .7 + G() * .7, rot: G() * 7 }); };
  // A distance beside the road, mostly close to it, on either side.
  const aside = () => (HALF + 1.4 + G() ** 1.8 * 12) * (G() < .5 ? -1 : 1);
  for (const r of map.rings) for (let run = 0; run < Math.PI * 2 * r; run += .7) { const a = run / r, far = r + aside(); sow(Math.sin(a) * far, Math.cos(a) * far); }
  for (const a of SPOKES) for (let far = 40; far < RING; far += .7) { const off = aside(); sow(Math.sin(a) * far + Math.cos(a) * off, Math.cos(a) * far - Math.sin(a) * off); }
  lawns.forEach((list, k) => { const b = BIOMES[NAMES[k]]; if (list.length) scatter(grass(soil(NAMES[k]), b.tuft[1], 9, b.lawn[1]), list.sort((a, b) => a.rot - b.rot), { parent: extra, material: blades, vary: .2, near: 150 }); });
  if (LAKE.wide) {
    // Reeds stand in the shallow water along the shore, the island and the causeways, and a few old pines grow on the island.
    const stand = [], reed = (a, far) => { const x = Math.sin(a) * far, z = Math.cos(a) * far; if (road(x, z).d > HALF + 2 && !nearRamp(x, z)) stand.push({ x, z, sc: .7 + G() * .7, rot: G() * 7 }); };
    for (let i = 0; i < 1500; i++) { const a = G() * Math.PI * 2; if (Math.sin(a * 5) + G() * 1.6 > .5) reed(a, shoreAt(a) + G() * 9 - 7); if (i % 4 === 0) reed(a, isleAt(a) + G() * 4 - 1); }
    for (const a of SPOKES) for (let d = 48; d < 170; d += .8) { if (Math.sin(d * .09 + a) + G() > .7) { const off = (BANK + G() * 2.5) * (G() < .5 ? -1 : 1); reed(a + Math.atan2(off, d), Math.hypot(d, off)); } }
    scatter(grass(0x20261a, BIOMES.lake.tuft[1], 11, 2.1), stand.sort((a, b) => a.rot - b.rot), { parent: extra, material: blades, vary: .25, near: 260 });
    // Their directions keep them well clear of the three roads that cross the island.
    const pines = [.58, 1.55, 2.6, 3.7, 4.7, 5.85].map((a, i) => ({ x: Math.sin(a) * (27 + i % 3 * 5), z: Math.cos(a) * (27 + i % 3 * 5), sc: 1 + i % 3 * .18, rot: a * 3 }));
    scatter(shaded(PLANTS.lake()[0]), pines, { shadow: true, vary: .2 });
    for (const p of pines) { const key = cell(p.x, p.z, 20); if (!solids.has(key)) solids.set(key, []); solids.get(key).push({ x: p.x, z: p.z, r: .7 }); }
  }
  // A red and white fence marks the edge of the map.
  const posts = Array.from({ length: 360 }, (_, i) => ({ x: Math.sin(i / 360 * Math.PI * 2) * (EDGE + 2), z: Math.cos(i / 360 * Math.PI * 2) * (EDGE + 2), rot: i / 360 * Math.PI * 2 }));
  scatter(shape([[cube(.4, 1.4, .4), 0xe0262c, 0, .7], [cube(9, .2, .1), 0xf7f4ee, 0, 1]]), posts);

  // Ramps, drawn from the same height rule the car drives on.
  for (const p of RAMPS) {
    const wide = RAMP.width + RAMP.soft * 2, long = RAMP.len + RAMP.soft;
    const g = new THREE.PlaneGeometry(wide, long, Math.round(wide / 1.25), Math.round(long / 1.25)).toNonIndexed(), at = g.attributes.position, col = [];
    for (let i = 0; i < at.count; i++) {
      const v = at.getX(i), u = at.getY(i) + long / 2;
      const x = p.x + Math.sin(p.dir) * u + Math.cos(p.dir) * v, z = p.z + Math.cos(p.dir) * u - Math.sin(p.dir) * v;
      at.setXYZ(i, x, heightAt(x, z) + .06, z);
      const c = new THREE.Color(Math.abs(v) > RAMP.width / 2 || u > RAMP.len ? 0xff7a1a : 0x3d8bff); col.push(c.r, c.g, c.b);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
    add(g, own(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })), true);
  }

  // Speed traps: an arch over each road out of the middle. Your best speed is remembered.
  const traps = SPOKES.map((a, k) => {
    const g = new THREE.Group(), far = 185;
    for (const x of [-HALF - 1.2, HALF + 1.2]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(.6, 8, .6), steel); leg.position.set(x, 4, 0); g.add(leg); }
    const face = label("SPEED TRAP", HALF * 2 + 3, 2.2, "#11141d", "#ffd21f"); face.position.y = 8; g.add(bothSides(face));
    g.position.set(Math.sin(a) * far, 0, Math.cos(a) * far); g.rotation.y = a + Math.PI; world.add(g);
    return { k, a, far };
  });

  // Boost pads on the ring roads, one in each lane, pointing the way that lane goes. They keep to the stretch between a
  // drift zone's crossroads and the next zone, and away from the speed traps, so they never spoil an event's score.
  const pads = [], arrows = own(new THREE.MeshBasicMaterial({ color: new THREE.Color(0x35d6ff).multiplyScalar(2.4), side: THREE.DoubleSide })), plate = own(new THREE.MeshLambertMaterial({ color: 0x10182a, side: THREE.DoubleSide }));
  for (const r of map.rings) if (r > 130) for (let k = 0; k < 3; k++) for (const [turn, way] of [[1.42, 1], [1.8, -1]]) {
    const a = k * Math.PI * 2 / 3 + turn, h = a + way * Math.PI / 2, off = 3, cx = Math.sin(a) * r - Math.cos(h) * off, cz = Math.cos(a) * r + Math.sin(h) * off; if (nearRamp(cx, cz) || wet(cx, cz)) continue;
    const spot = (side, ahead) => [cx + Math.sin(h) * ahead - Math.cos(h) * side, .04, cz + Math.cos(h) * ahead + Math.sin(h) * side];
    for (const m of padMeshes(spot, arrows, plate)) world.add(m); pads.push({ i: 0, x: cx, z: cz });
  }

  // Gold wheels to find: some on the roads, more out in the open, one high above each region's ramp.
  const found = new Set((store.get("wheels" + save) || []).filter(n => Number.isInteger(n)));
  const spots = [];
  for (const [k, a] of SPOKES.entries()) {
    spots.push([Math.sin(a) * 80, Math.cos(a) * 80, 1.3], [Math.sin(a) * 265, Math.cos(a) * 265, 1.3]);
    const b = a + Math.PI / 3; spots.push([Math.sin(b) * RING, Math.cos(b) * RING, 1.3]);
    const p = RAMPS[k * map.ramps.length]; spots.push([p.x + Math.sin(p.dir) * 30, p.z + Math.cos(p.dir) * 30, 3.6]);
  }
  spots.push(LAKE.wide ? [Math.sin(1.9) * 118, Math.cos(1.9) * 118, 1.3] : [LAKE.x, LAKE.z, 1.3]);     // one out on the lake
  while (spots.length < 24) {                               // the rest hide in the open country
    const a = R() * Math.PI * 2, far = 90 + R() * (EDGE - 140), x = Math.sin(a) * far, z = Math.cos(a) * far;
    if (road(x, z).d > 25 && !nearRamp(x, z) && !(solids.get(cell(x, z, 20)) || []).some(s => Math.hypot(s.x - x, s.z - z) < s.r + 4)) spots.push([x, z, 1.3]);
  }
  // One landmark in each region, on open ground, that you can see from far off and bump into.
  NAMES.forEach((name, k) => {
    const mark = LANDMARKS[name]();
    for (let t = 0; t < 200; t++) {
      const a = SPOKES[k] + (R() - .5) * 1.7, far = 70 + R() * 190, x = Math.sin(a) * far, z = Math.cos(a) * far, r = road(x, z);
      let free = r.d > 24 && !nearRamp(x, z) && !byLake(x, z, 14) && !spots.some(([sx, sz]) => Math.hypot(sx - x, sz - z) < 18);
      for (let i = -1; i <= 1 && free; i++) for (let j = -1; j <= 1; j++) if ((solids.get(cell(x + i * 20, z + j * 20, 20)) || []).some(q => Math.hypot(q.x - x, q.z - z) < 9 + q.r)) free = false;
      if (!free && t < 199) continue;
      const spot = [{ x, z, rot: Math.atan2(r.x - x, r.z - z) }];
      scatter(mark.solid, spot, { shadow: true }); if (mark.glow) scatter(mark.glow, spot, { material: glowing });
      const key = cell(x, z, 20); if (!solids.has(key)) solids.set(key, []); solids.get(key).push({ x, z, r: 5 });
      break;
    }
  });

  // A tall beam of light above each wheel, so you can spot it from far away.
  const beamGeo = new THREE.CylinderGeometry(.35, .35, 30, 8, 1, true);
  // A wheel: a tyre-shaped ring with a hub and five spokes, all in gold.
  const wheelGeo = shape([[new THREE.TorusGeometry(.8, .22, 8, 20), GOLD], [new THREE.SphereGeometry(.22, 8, 6), GOLD],
    ...[0, 1, 2, 3, 4].map(k => { const a = k / 5 * Math.PI * 2, spoke = cube(.14, .75, .14); spoke.rotateZ(a); return [spoke, GOLD, -Math.sin(a) * .38, Math.cos(a) * .38]; })]);
  const shine = own(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 1.8, 1.8), vertexColors: true }));
  const glowBeam = own(new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: .22, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  const wheels = spots.map(([x, z, y], n) => {
    const g = new THREE.Group(), spinner = new THREE.Mesh(wheelGeo.clone(), shine), beam = new THREE.Mesh(beamGeo, glowBeam);
    spinner.position.y = y; beam.position.y = y + 17; g.add(spinner, beam); g.position.set(x, 0, z); g.visible = !found.has(n); world.add(g);
    return { n, x, y, z, group: g, spinner };
  });
  wheelGeo.dispose();

  // The events. They are placed last, on ground that is already clear, so the map itself never changes.
  const free = (x, z, room) => {
    if (Math.hypot(x, z) > EDGE - 12 || nearRamp(x, z)) return false;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if ((solids.get(cell(x + i * 20, z + j * 20, 20)) || []).some(q => Math.hypot(q.x - x, q.z - z) < q.r + room)) return false;
    return true;
  };
  const events = makeEvents(world, { ...EVENTS[MAPS[id] ? id : "roam"], id: MAPS[id] ? id : "roam", ring: RING, half: HALF, spokes: SPOKES, free, pave: strip, steel, save, random: rng(hash(map.seed + " events")), traps, ramp: RAMPS[0], driftMedals: [120, 260, 400], jumpMedals: EVENTS[MAPS[id] ? id : "roam"].jumpMedals || [25, 40, 55] });

  // Things to knock over, off the road and away from the gold wheels, the lake and the start pads.
  const smash = makeSmash(world, { spokes: SPOKES, near: road, free, random: rng(hash(map.seed + " smash")),
    clear: (x, z) => Math.hypot(x, z) < EDGE - 40 && !byLake(x, z, 12) && !spots.some(([sx, sz]) => Math.hypot(sx - x, sz - z) < 16) && !events.events.some(e => Math.hypot(e.x - x, e.z - z) < 22 || e.px !== undefined && Math.hypot(e.px - x, e.pz - z) < 22) });

  const traffic = makeTraffic(world, { rings: map.rings, ring: RING, spokes: SPOKES, random: rng(hash(map.seed + " traffic")), night }, rivals);

  // Lamp posts beside the roads, clear of the speed traps, the ramps, the water and the drift zones,
  // where a good slide runs wide of the road.
  const slides = EVENTS[MAPS[id] ? id : "roam"].zones, inSlide = (x, z) => Math.abs(Math.hypot(x, z) - RING) < 20 && slides.some(([from, to]) => { const a = angleOf(x, z); return a > from - .06 && a < to + .06; });
  const lamps = makeLamps(world, { rings: map.rings, ring: RING, spokes: SPOKES, half: HALF, night,
    clear: (x, z) => !nearRamp(x, z) && !inSlide(x, z) && !byLake(x, z, 4) && !traps.some(t => Math.hypot(Math.sin(t.a) * t.far - x, Math.cos(t.a) * t.far - z) < 18) });

  // One stand-in road sample. main.js reads it where a race track would have its road.
  const sample = { pos: new THREE.Vector3(), t: new THREE.Vector3(0, 0, 1), r: new THREE.Vector3(1, 0, 0), y: 0, lift: 0, bank: 0, curve: 0, patch: false };
  const biome = { ...sunset }, fog = new THREE.Color();
  // Jumping and speed trap bookkeeping.
  let region = 0, was = null, jump = null, spin = 0, floating = null;

  return {
    id: MAPS[id] ? id : "roam", roam: true, S: [sample], n: 0, start: 0, finish: 1, cps: [], pads, hazards: [], slices: [],
    biome, biomeName: NAMES[0], placeAt: p => NAMES[regionOf(p.x, p.z)], world, sky, extra, wheels, found, roads, lake: LAKE, edge: EDGE,
    heightAt,
    events, traffic, smash, lamps, night, weather, fallen: () => smash.count() + lamps.count(), count: () => `${found.size}/${wheels.length} wheels, ${events.won()}/${events.events.length} events`,
    // What main.js reads: the map's size, its features and the functions below.
    // What the tyres are on: sets the grip and dust for this spot.
    surface(P) {
      region = regionOf(P.x, P.z);
      const onLake = wet(P.x, P.z), b = BIOMES[NAMES[region]];
      sample.patch = onLake || (road(P.x, P.z).d > HALF + .5 && Math.hypot(P.x, P.z) > 18);
      biome.grip = onLake ? map.lake.grip : b.patchName === "ice" ? 4.2 : b.grip;       // snow grips better than the ice
      biome.patchName = onLake ? map.lake.word : b.patchName === "ice" ? "snow" : b.patchName;
      biome.dust = onLake && !icy ? 0xb9c9d2 : b.dust; biome.gravity = b.gravity;       // lighter on the Moon
    },
    // Trees and rocks close enough to touch.
    near(x, z) {
      const list = [], gx = Math.floor(x / 20), gz = Math.floor(z / 20);
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const c = solids.get(`${gx + i},${gz + j}`); if (c) list.push(...c); }
      list.push(...traffic.solids(x, z)); return list;
    },
    nearestRoad: (x, z) => road(x, z),
    // Gold wheels, speed traps and jumps. Returns a message to show, or nothing.
    // quiet = no events or duels may start, because friends are playing tag.
    update(P, dt, quiet) {
      let news = quiet ? null : events.update(P, dt, traffic.busy); const other = traffic.update(P, dt, !quiet && !events.line); news = news || other;
      lamps.update(P, dt); const bang = smash.update(P, dt); if (bang && !news) news = events.line ? { nitro: bang.nitro, strike: bang.strike } : bang;       // no words over a time trial
      for (const p of wheels) if (!found.has(p.n) && Math.hypot(p.x - P.x, p.z - P.z) < 3.2 && Math.abs(P.y + 1 - p.y) < 3) {
        found.add(p.n); store.set("wheels" + save, [...found]); p.group.visible = false;
        news = { text: found.size === wheels.length ? "ALL GOLD WHEELS FOUND!" : `GOLD WHEEL  ${found.size}/${wheels.length}`, secs: 2, tone: 880 };
      }
      const speed = Math.round(Math.hypot(P.vx, P.vz) * 3.6);
      for (const t of traps) {
        const along = P.x * Math.sin(t.a) + P.z * Math.cos(t.a), across = Math.abs(P.x * Math.cos(t.a) - P.z * Math.sin(t.a));
        if (was && across < HALF + 1 && (was[t.k] - t.far) * (along - t.far) < 0 && speed > 40) {
          const best = store.get("trap" + save + t.k) || 0; if (speed > best) store.set("trap" + save + t.k, speed);
          news = events.record("trap" + t.k, speed);
        }
      }
      was = traps.map(t => P.x * Math.sin(t.a) + P.z * Math.cos(t.a));
      if (P.air && !jump) jump = { x: P.x, z: P.z, t: 0 };
      if (jump && P.air) jump.t += dt;
      if (jump && !P.air) {
        const far = Math.round(Math.hypot(P.x - jump.x, P.z - jump.z));
        if (jump.t > .45 && far >= 5) { const best = store.get("jump" + save) || 0; if (far > best) store.set("jump" + save, far); news = events.record("jump", far); }
        jump = null;
      }
      return news;
    },
    // Call after jumping the car somewhere else, so nothing counts as crossed or flown.
    moved() { was = null; jump = null; events.stop(); traffic.stop(); },
    // Each frame: spin the wheels, skip far scenery and tint the haze to match the region.
    // friends = are there friends in the room, few = fewer cars (Low graphics), honk = play a horn.
    frame(P, dt, friends, few, honk) {
      traffic.frame(P, dt, () => !friends && !(events.target), few, honk);
      smash.frame(P); lamps.frame(P); spin += dt; weather.frame(regionOf(P.x, P.z), dt); const air = STORM_AIR[weather.kind] || BIOMES[NAMES[regionOf(P.x, P.z)]].air; if (air !== floating) { floating = air; onAir(air); }
      for (const p of wheels) p.spinner.rotation.y = spin * 2 + p.n;
      for (const c of chunks.values()) c.visible = Math.hypot(c.userData.x - P.x, c.userData.z - P.z) < (c.userData.near || 430);
      scene.fog.color.lerp(weather.haze(haze(fog, regionOf(P.x, P.z))), Math.min(1, dt * 1.5)); scene.fog.density = weather.thick(HAZE);
      for (const w of waters) w.userData.veil(weather.fog, weather.level * .8);
    }
  };
}
