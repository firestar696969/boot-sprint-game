// The places you can race in, the plants and landmarks that grow there, the shapes a road can
// take, and the names of the tracks. track.js and world.js build the 3D world from these lists.
//
// To change a place, edit its entry in BIOMES. To add a permanent track, add a line to TOUR.
import * as THREE from "three";
import { readMade } from "./pieces.js";
import { STYLES, styleFor } from "./daily.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { rng, hash } from "./util.js";

/* ---------- the places ---------- */
// sky = [overhead, middle, horizon]    hills = far, middle and near ridges    tall = their heights
// light = colour of the sun, fill = light from [sky, ground], dim = how strong the sun is (1 = full)
// patch = the loose or slippery stretches of road; a lower "grip" means the car slides more
// tuft = colours of the little plants beside the road       air = what floats about in the air
// thick = how solid [first plant, second plant, rock] are when you hit them in free roam
// sea = water all round: y = how high it is, or near = how far below the lowest part of the road. reeds = tall grass at the water's edge.
// clouds = a painted sky (clouds.js), low = the sun stands just above the horizon, treeline = low banks with trees far off instead of mountains.
// lawn = grass along the road: [clumps for every 4 metres, how tall in metres].
// Some places also have: sea (water around the road), river (a stream or lava beside the road),
// peak (one big mountain), skyline (towers instead of hills), stars, a planet in the sky, clear (no
// clouds) or gravity (how hard things are pulled down; everywhere else it is 30).
export const BIOMES = {
  woods: {
    label: "Pine Woods", emoji: "🌲", names: [["Fern", "Mossy", "Timber", "Owl", "Bracken", "Acorn"], ["Hollow", "Trail", "Bend", "Dash", "Run", "Chase"]],
    sky: [0x2a5bb8, 0x7db8e8, 0xffd59a], sun: 0xffd58a, light: 0xffdcae, fill: [0xcfe3ff, 0x4c6a34], fog: 0xd9d3ac,
    cloud: 0xfff0dc, ground: 0x3f9448, hills: [0x86a5b8, 0x4f8a86, 0x2c6450], road: 0x666e7e, patch: 0x96714a, patchName: "dirt", grip: 4.2, dust: 0x9c7c55,
    lawn: [6, .8], tuft: [0x57a845, 0x7cbb47], air: "fireflies", thick: [.6, .75, 1.5]
  },
  desert: {
    label: "Red Desert", emoji: "🏜️", names: [["Dusty", "Copper", "Cactus", "Mesa", "Scorched", "Tumble"], ["Flats", "Canyon", "Dash", "Drift", "Run", "Trail"]],
    sky: [0x3a3f9c, 0xf0707c, 0xffc163], sun: 0xffa640, light: 0xffbd78, fill: [0xffd0b0, 0x8a4a30], fog: 0xf0a26c,
    cloud: 0xffc3b0, ground: 0xd9914f, hills: [0xc9707a, 0xa8505a, 0x7e3a44], road: 0x596480, patch: 0xd29a58, patchName: "sand", grip: 3.5, dust: 0xe0b47c,
    lawn: [.8, .6], tuft: [0x9a8a3c, 0xb59a48], air: "sand", thick: [.6, 2.2, 1.6]
  },
  highlands: {
    label: "Snow Highlands", emoji: "🏔️", names: [["Frosty", "Glacier", "Icicle", "Avalanche", "Silver", "Snowcap"], ["Pass", "Ridge", "Climb", "Slide", "Run", "Descent"]],
    sky: [0x1f2466, 0x8d6cc4, 0xffb4a8], sun: 0xffc9c0, light: 0xffd2cc, fill: [0xc3c6ff, 0x55607e], fog: 0xc7a6c6,
    cloud: 0xf3c9e0, ground: 0xb6c4d4, hills: [0x9d8cc0, 0x6b649c, 0x474a78], road: 0x586178, patch: 0xbfe6f7, patchName: "ice", grip: 1.8, dust: 0xe8f4ff,
    lawn: [.6, .5], tuft: [0xdfe8f2, 0xc4d3e4], air: "snow", thick: [.6, 2.2, 1.7]
  },
  coast: {
    label: "Palm Coast", emoji: "🌴", names: [["Palm", "Lagoon", "Coral", "Driftwood", "Seagull", "Sandy"], ["Bay", "Breeze", "Boulevard", "Dash", "Run", "Shore"]],
    sky: [0x1d74d1, 0x62c4ee, 0xffe6b8], sun: 0xffe2a0, light: 0xffe9c4, fill: [0xd6f0ff, 0x9a8a5c], fog: 0xcfe6dd,
    cloud: 0xffffff, ground: 0xe3cb90, hills: [0x8fc0c4, 0x5a9f98, 0x3f8a76], tall: [70, 45, 22], road: 0x6b7284, patch: 0xe8cf96, patchName: "sand", grip: 3.8, dust: 0xeedcae,
    lawn: [5, .75], tuft: [0x6fae46, 0xa3c257], air: "spray", thick: [.5, .9, 1.5], sea: { y: -23, color: 0x1f9dc0 }
  },
  city: {
    label: "Neon City", emoji: "🌃", names: [["Neon", "Midnight", "Downtown", "Electric", "Rooftop", "Subway"], ["Mile", "Avenue", "Dash", "Rush", "Crossing", "Run"]],
    sky: [0x070b22, 0x1d1f55, 0x8a3f8f], sun: 0xdfe6ff, light: 0xb9c8ff, fill: [0x9aa6ff, 0x5b3f78], fog: 0x3f2c63, dim: .62,
    cloud: 0x5a3f86, ground: 0x2b3046, hills: [0x3b2f6b, 0x2a2654, 0x1a1b3c], tall: [170, 130, 85], road: 0x5c6480, patch: 0x5f7fae, patchName: "wet", grip: 3.2, dust: 0xa9c4ee,
    tuft: [0x3f7a58, 0x55946a], air: "", thick: [.5, .4, 1.4], skyline: true, stars: true, towers: true
  },
  blossom: {
    label: "Blossom Valley", emoji: "🌸", names: [["Petal", "Lantern", "Willow", "Rosy", "Garden", "Spring"], ["Lane", "Stream", "Valley", "Dash", "Run", "Path"]],
    sky: [0x4d8fdc, 0xa9d2f5, 0xffdbe2], sun: 0xfff0d0, light: 0xffeedd, fill: [0xe6ecff, 0x7b8f5a], fog: 0xecd6dc,
    cloud: 0xffffff, ground: 0x7dae5c, hills: [0xa9b7d6, 0x7fa39c, 0x557f62], road: 0x6d7080, patch: 0xc9a98a, patchName: "gravel", grip: 4, dust: 0xd8c0a6,
    lawn: [6, .75], tuft: [0xe88fb0, 0x8fc05e], air: "petals", thick: [.6, .9, .8], river: { color: 0x4fb4e6, glow: 1 }, peak: { x: -170, r: 210, h: 235, color: 0x7f93c4, top: 0xf7f9ff }
  },
  volcano: {
    label: "Ember Peak", emoji: "🌋", names: [["Cinder", "Magma", "Ashen", "Ember", "Obsidian", "Furnace"], ["Climb", "Rush", "Crater", "Dash", "Run", "Trail"]],
    sky: [0x1a1530, 0x6a2a3c, 0xff8a45], sun: 0xffb070, light: 0xffc098, fill: [0xd9b0b8, 0x7a3528], fog: 0x8a4a42,
    cloud: 0x5c3440, ground: 0x4b3f45, hills: [0x7a3c46, 0x552c3a, 0x33202c], road: 0x5a5c6a, patch: 0x7d6a68, patchName: "ash", grip: 3.4, dust: 0x9a8a88,
    tuft: [0x6b5a4a, 0x8a4a34], air: "embers", thick: [.5, 1.5, 1.5], river: { color: 0xff6a1a, glow: 2.6 }, peak: { x: -170, r: 230, h: 250, color: 0x3a2230, top: 0xff7a2a, glow: true }
  },
  moon: {
    label: "Moon Base", emoji: "🌙", names: [["Crater", "Orbit", "Lunar", "Eclipse", "Tranquil", "Starlight"], ["Basin", "Ridge", "Dash", "Run", "Relay", "Hop"]],
    sky: [0x020309, 0x070a18, 0x232a48], sun: 0xf4f7ff, light: 0xf2f4ff, fill: [0x8fa4d8, 0x4c5063], fog: 0x1c2238, dim: .95,
    cloud: 0x20263c, ground: 0x7e828e, hills: [0x5d6377, 0x4a4f62, 0x393d4f], tall: [95, 62, 34], road: 0x4d5468, patch: 0xb0b3bd, patchName: "moon dust", grip: 3.4, dust: 0xcdd0da,
    tuft: [0x9397a4, 0x6d717f], air: "stardust", thick: [1.3, 1.1, 0], stars: true, clear: true, planet: true, gravity: 13
  },
  jungle: {
    label: "Jungle Ruins", emoji: "🦜", names: [["Vine", "Jade", "Monsoon", "Parrot", "Mango", "Canopy"], ["Falls", "Steps", "Trail", "Dash", "Run", "Path"]],
    sky: [0x1d7f9c, 0x86d2bd, 0xfff0b4], sun: 0xfff0b0, light: 0xfff2c8, fill: [0xd8ffe8, 0x3f6a2c], fog: 0xbfdcae,
    cloud: 0xffffff, ground: 0x2c7a3c, hills: [0x7fb5a4, 0x46896c, 0x235c42], tall: [120, 85, 50], road: 0x656c74, patch: 0x7a5230, patchName: "mud", grip: 3.6, dust: 0x8a6440,
    lawn: [7, 1.2], tuft: [0x43a047, 0x9ccc3c], air: "leaves", thick: [.7, .7, 1.3], river: { color: 0x35c2b0, glow: 1 }
  },
  lake: {
    label: "Sunset Lake", emoji: "🌅", names: [["Heron", "Marsh", "Amber", "Reed", "Dusky", "Stillwater"], ["Shore", "Causeway", "Bay", "Dash", "Run", "Point"]],
    sky: [0x3b3c46, 0x8f5364, 0xffb454], sun: 0xffa443, light: 0xffa266, fill: [0xc79aa0, 0x4a3a34], fog: 0x9c5c4a, dim: .85,
    cloud: 0x4a4450, ground: 0x47502c, hills: [0x4a2f3a, 0x2a1c26], road: 0x586072, patch: 0x6b5238, patchName: "mud", grip: 3.7, dust: 0x8a7052,
    lawn: [9, 1.15], tuft: [0x5d6232, 0xb99a4c], air: "fireflies", thick: [.6, 1.5, .5], sea: { near: 4.6, color: 0x16202c, calm: .34, shore: .5 }, reeds: true, treeline: true, low: true,
    clouds: { gap: [0x7a6474, 0xff8f58], dark: [0x33323e, 0x8a3a55], fire: [0xd98a66, 0xff6a52], hot: 0xffcf45 }
  }
};

/* ---------- the shapes a road can take ---------- */
// count = how many bends, gap = metres between them, bend = how sharply it may turn at each one,
// limit = how far sideways it may head (always under a quarter turn, so it cannot loop back),
// tight = the tightest a bend may be (its radius in metres) and ease = how gently bends begin (see lay in track.js),
// hill = how much it may climb or drop between bends, low/high = the lowest and highest it goes.
export const LAYOUTS = {
  classic: { count: 38, gap: 66, bend: 2.3, limit: 1.45, hill: 15, low: -12, high: 22, ramps: 5, tunnels: 1, tight: 62, ease: 9 },
  fast:    { count: 34, gap: 84, bend: 1.6, limit: 1.2,  hill: 15, low: -12, high: 24, ramps: 4, tunnels: 2, tight: 80 },
  twisty:  { count: 44, gap: 54, bend: 2.7, limit: 1.25, hill: 9,  low: -10, high: 16, ramps: 3, tunnels: 1, tight: 54, ease: 8 },
  hilly:   { count: 37, gap: 70, bend: 1.9, limit: 1.2,  hill: 24, low: -14, high: 34, ramps: 6, tunnels: 1, tight: 66, ease: 9 }
};

// The driving lesson's road: one long bend after another, to and fro (sweep = how quickly they change over), and nothing in the way.
// So there is always room to try a drift. It is kept out of the list above,
// because the daily track picks its shape from that list.
const LESSON = { count: 38, gap: 74, sweep: .8, limit: 1.25, hill: 7, low: -6, high: 10, ramps: 0, tunnels: 0, plain: true };
// A track built by a player gets its ramps, tunnels and loose ground from its pieces instead.
const MADE = { ramps: 0, tunnels: 0 };
// The road round the Sunset Lake: long bends, and never far above the water. It stays out of the list for the same reason.
const SHORE = { count: 39, gap: 74, bend: 1.9, limit: 1.25, hill: 4, low: -1, high: 5, ramps: 4, tunnels: 0, tight: 72, ease: 9 };
// The road shape with this name, including the ones that are not picked at random.
export const shapeOf = layout => layout === "lesson" ? LESSON : layout === "shore" ? SHORE : layout === "made" ? MADE : LAYOUTS[layout] || STYLES[layout];

/* ---------- the permanent tracks ---------- */
// [name, place, shape]. Their ids are tour-1, tour-2 and so on, in this order. Add new ones at
// the end: moving a line would give people's saved times to a different track.
export const TOUR = [
  ["Fernway", "woods", "classic"], ["Palm Breeze", "coast", "fast"], ["Dust Devil Dash", "desert", "fast"], ["Petal Run", "blossom", "classic"],
  ["Neon Mile", "city", "classic"], ["Icicle Pass", "highlands", "hilly"], ["Cinder Climb", "volcano", "hilly"],
  ["Owlwood Twist", "woods", "twisty"], ["Lagoon Leap", "coast", "hilly"], ["Stone Arch Sprint", "desert", "hilly"], ["Lantern Lane", "blossom", "twisty"],
  ["After Dark Alley", "city", "twisty"], ["Frostbite Switchbacks", "highlands", "twisty"], ["Magma Rush", "volcano", "fast"],
  ["Crater Hop", "moon", "hilly"], ["Jade Steps", "jungle", "classic"], ["Starlight Relay", "moon", "fast"], ["Monsoon Mile", "jungle", "twisty"],
  ["Heron Causeway", "lake", "shore"], ["Last Light Drive", "lake", "shore"]
];

/* ---------- storms ---------- */
// The bad weather each place can have. sky, fog and dim replace the place's own; the road is a
// little more slippery (slick), mix is how much of the storm's sky covers the usual one, and haze
// is how quickly things far off fade away.
// On the Moon it is a meteor shower: slow glowing streaks high up.
// There is no lightning: flashes can harm people who are sensitive to them.
export const STORMS = {
  rain: { emoji: "🌧️", label: "rain", sky: [0x3a444f, 0x65717c, 0xa0adb4], fog: 0x8f9ca4, light: 0xdfe8f0, dim: .42, slick: .84, mix: .92, haze: .0052, dust: 0xe2ecf4 },
  snow: { emoji: "🌨️", label: "snowstorm", sky: [0x7a86a2, 0xa9b4c8, 0xd8dfe9], fog: 0xc3ccda, light: 0xeef3ff, dim: .55, slick: .82, mix: .88, haze: .0062, dust: 0xf4f8ff },
  sand: { emoji: "🌪️", label: "sandstorm", sky: [0x7d5238, 0xc08450, 0xe2b374], fog: 0xd09a62, light: 0xffc890, dim: .55, slick: .88, mix: .8, haze: .0062, dust: 0xe0b47c },
  ash:  { emoji: "🌫️", label: "falling ash", sky: [0x16131a, 0x3d2b31, 0x8d5a45], fog: 0x5d4242, light: 0xffb890, dim: .7, slick: .88, mix: .7, haze: .0048, dust: 0x8d8388 },
  meteors: { emoji: "☄️", label: "meteor shower", sky: [0x0a0716, 0x24163a, 0x6b3a4e], fog: 0x3a2a40, light: 0xffd9b8, dim: .8, slick: .88, mix: .6, haze: .0034, dust: 0xcdd0da }
};
export const STORM_OF = { desert: "sand", highlands: "snow", volcano: "ash", moon: "meteors" };      // everywhere else it rains
// What falls or blows about in each kind of storm (effects.js).
export const STORM_AIR = { rain: "rain", snow: "snowstorm", sand: "sandstorm", ash: "ashfall", meteors: "meteors" };
// A place as it looks in its storm.
export function stormy(place) {
  const kind = STORM_OF[place] || "rain", b = BIOMES[place], s = STORMS[kind], night = b.dim ? .6 : 1;
  // Mix a colour with the storm's.
  const blend = (from, to) => new THREE.Color(from).lerp(new THREE.Color(to).multiplyScalar(night), s.mix).getHex();
  return { ...b, clouds: null, low: false, sky: b.sky.map((c, i) => blend(c, s.sky[i])), hills: b.hills.map(c => new THREE.Color(c).lerp(new THREE.Color(s.fog).multiplyScalar(night), .45).getHex()), fog: blend(b.fog, s.fog), haze: s.haze, ground: new THREE.Color(b.ground).lerp(new THREE.Color(s.fog).multiplyScalar(night), .22).multiplyScalar(kind === "rain" ? .78 : .95).getHex(), cloud: blend(b.cloud, s.sky[1]),
    light: s.light, dim: s.dim * (b.dim || 1), slick: s.slick, dust: s.dust, storm: kind, emoji: s.emoji, weather: s.label, stars: kind === "meteors", starsWere: b.stars };
}

/* ---------- night ---------- */
// A place as it looks at night. Only the colours change.
const dim = c => new THREE.Color(c).lerp(new THREE.Color(0x0c1534), .78).getHex();
// The same place at night: a dark sky with stars, and everything dimmer.
export const nightOf = b => ({ ...b, clouds: null, low: false, hills: b.hills.map(dim), peak: b.peak && { ...b.peak, color: dim(b.peak.color), top: b.peak.glow ? b.peak.top : dim(b.peak.top) },
  sky: [0x050a1e, 0x122047, 0x33477c], sun: 0xe8eeff, light: 0xafc2ff, fill: [0x4a5c9c, 0x1f2640], fog: 0x172142, dim: .3, cloud: 0x26315a, stars: true, night: true });
// The place as it looks today: d has { place, storm, night }.
export const lookOf = d => d.storm ? stormy(d.place) : d.night ? nightOf(BIOMES[d.place]) : BIOMES[d.place];

// Everything about a track that follows from its id: { name, place, layout, mirror, storm, night }.
// A permanent track can be driven mirrored ("tour-3m"), in a storm ("tour-3s"), at night ("tour-3n")
// or mirrored as well ("tour-3ms", "tour-3mn").
// base is the id without those letters: it decides the road, so all of them share the same bends.
// Two more places joined in January 2027: daily tracks before the 8th, and practice codes of up to five
// letters, still choose from the first seven, so the road behind an old link never changes.
// Daily tracks up to the end of 2026 keep the three places and the road shape they were raced on.
// From the 8th on the nine places take turns: they are shuffled afresh every nine days, so each one comes
// round once and none comes twice running. The tenth place, Sunset Lake, is left out: it would need its own starting day in here.
const TURNS_FROM = "2027-01-08", ROUND = 9;
// From this day, and for random tracks with an eight letter code, roads are put together from stretches
// (daily.js) instead of being picked from LAYOUTS. Earlier days and shorter codes keep their old roads.
export const NEW_ROADS = "2027-01-04";
// Which place a day's track is in. All of them take turns in shuffled rounds, so none comes back too soon.
function placeOfDay(day) {
  const days = Math.round((Date.parse(day) - Date.parse(TURNS_FROM)) / 864e5), round = Math.floor(days / ROUND);
  const order = n => { const R = rng(hash("places " + n)), left = Object.keys(BIOMES).slice(0, ROUND), out = []; while (left.length) out.push(...left.splice(Math.floor(R() * left.length), 1)); return out; };
  const now = order(round); if (round && now[0] === order(round - 1).at(-1)) [now[0], now[1]] = [now[1], now[0]];   // not the same place as the day before
  return now[days % ROUND];
}
// Everything that follows from a track's id: its place, name, shape and weather.
export function describe(id) {
  const parts = /^tour-(\d{1,2})(m?)([sn]?)$/.exec(id), tour = TOUR[+parts?.[1] - 1];
  if (tour) return { name: tour[0], place: tour[1], layout: tour[2], old: false, mirror: !!parts[2], storm: parts[3] === "s", night: parts[3] === "n", base: `tour-${parts[1]}` };
  if (id === "lesson") return { name: "Driving lesson", place: "coast", layout: "lesson", old: false, mirror: false, storm: false, base: id };
  const made = readMade(id);
  if (made) {
    const N = rng(hash(id + "name")), place = Object.keys(BIOMES)[made.place], [a, b] = BIOMES[place].names, pick = list => list[Math.floor(N() * list.length)];
    return { name: `${pick(a)} ${pick(b)}`, place, layout: "made", old: false, mirror: false, storm: made.sky === "s", night: made.sky === "z", base: id, pieces: made.pieces };
  }
  const old = /^\d{4}-/.test(id) && id < "2027-01-01";
  const dated = /^\d{4}-\d\d-\d\d$/.test(id) && id >= TURNS_FROM && !isNaN(Date.parse(id)), wide = dated || /^practice-.{6}/.test(id);
  const roll = rng(hash(id))(), places = Object.keys(BIOMES).slice(0, old ? 3 : wide ? 9 : 7), place = dated ? placeOfDay(id) : places[Math.floor(roll * places.length)];
  const N = rng(hash(id + "name")), [a, b] = BIOMES[place].names, pick = list => list[Math.floor(N() * list.length)];
  const name = `${pick(a)} ${pick(b)}`, shapes = Object.keys(LAYOUTS);
  const fresh = (/^\d{4}-\d\d-\d\d$/.test(id) && id >= NEW_ROADS && !isNaN(Date.parse(id))) || /^practice-.{8}$/.test(id);
  const usual = old ? "classic" : shapes[Math.floor(N() * shapes.length)], layout = fresh ? styleFor(place, rng(hash(id + "style"))) : usual;
  const storm = !old && N() < .2, night = dated && !storm && rng(hash(id + "night"))() < .25;     // one day in five is stormy, and later one in five is at night
  return { name, place, layout, old, mirror: false, storm, night, base: id };
}

/* ---------- building blocks for plants and landmarks ---------- */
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
// Light that never reaches the inside and the foot of a tree, painted into its colours once. It costs nothing while racing.
export function shaded(geo, dark = .5) {
  geo.computeBoundingBox(); const { min, max } = geo.boundingBox, p = geo.attributes.position, c = geo.attributes.color, wide = Math.max(max.x, max.z, .01), high = max.y - Math.max(0, min.y) || 1;
  for (let i = 0; i < p.count; i++) {
    const up = Math.min(1, Math.max(0, p.getY(i) / high)), out = Math.min(1, Math.hypot(p.getX(i), p.getZ(i)) / wide), k = dark + (1.12 - dark) * Math.min(1, up * .75 + out * .45);
    c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * k * (1.06 - up * .08));
  }
  return geo;
}
// A clump of grass: thin blades that lean out from one spot, dark at the foot and bright at the tip.
export function grass(low, high, blades = 9, tall = 1) {
  const pos = [], col = [], a = new THREE.Color(low).multiplyScalar(.7), b = new THREE.Color(high), R = rng(31);
  for (let i = 0; i < blades; i++) {
    const turn = i / blades * 6.283 + R(), r = R() * .55, h = tall * (.55 + R() * .45), lean = .12 + R() * .3, x = Math.sin(turn) * r, z = Math.cos(turn) * r, w = .07 + R() * .05;
    pos.push(x + Math.cos(turn) * w, 0, z - Math.sin(turn) * w, x - Math.cos(turn) * w, 0, z + Math.sin(turn) * w, x + Math.sin(turn) * lean * h, h, z + Math.cos(turn) * lean * h);
    const tip = b.clone().multiplyScalar(1 + R() * .35); col.push(a.r, a.g, a.b, a.r, a.g, a.b, tip.r, tip.g, tip.b);
  }
  const g = new THREE.BufferGeometry(), up = new Float32Array(blades * 9); for (let i = 1; i < up.length; i += 3) up[i] = 1;      // lit like the ground it stands on
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setAttribute("normal", new THREE.BufferAttribute(up, 3));
  return g;
}
// Short names for the shapes that trees, rocks and houses are made of.
export const cyl = (a, b, h, s = 7) => new THREE.CylinderGeometry(a, b, h, s);
export const cone = (r, h, s = 8) => new THREE.ConeGeometry(r, h, s);
export const cube = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const ball = (r, detail = 0) => new THREE.IcosahedronGeometry(r, detail);
const squash = (r, tall) => { const g = new THREE.SphereGeometry(r, 10, 5); g.scale(1, tall / r * 2, 1); return g; };   // a flat blob
// A long pointed leaf: starts at the middle, points in direction "a" and droops at the tip.
const leaf = (long, wide, a, droop) => { const g = new THREE.ConeGeometry(wide, long, 3); g.scale(1, 1, .16); g.rotateX(Math.PI / 2); g.translate(0, 0, long / 2); g.rotateX(droop); g.rotateY(a); return g; };
// A house roof: a triangle pulled out into a block.
const roof = (w, h, d) => { const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]), g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
// A triangle of cloth for the boats.
const sail = () => { const s = new THREE.Shape([new THREE.Vector2(-2.1, 0), new THREE.Vector2(.2, 0), new THREE.Vector2(.2, 5.6)]), g = new THREE.ExtrudeGeometry(s, { depth: .06, bevelEnabled: false }); g.rotateY(Math.PI / 2); return g; };

// Things that shine by themselves (lit windows, lava, neon). Brighter than white, so the glow
// effect on High picks them up.
export const glowing = new THREE.MeshBasicMaterial({ vertexColors: true });
// Shapes that shine by themselves, such as lava and lamps.
export const glowShape = parts => { const g = shape(parts), c = g.attributes.color; for (let i = 0; i < c.array.length; i++) c.array[i] *= 1.9; return g; };

// The plants and rocks of each place, as [main tree, second tree, rock, glowing part of the
// second tree, glowing part of the rock]. The last two are only there where something glows.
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
  ],
  coast: () => {
    // Palm tree: a trunk that leans a little more with each piece, then a crown of drooping leaves.
    const trunk = [], crown = [], at = k => .05 * k * k;
    for (let k = 0; k < 6; k++) trunk.push([cyl(.2, .28, 1.35, 6), k % 2 ? 0x9a7650 : 0x86643f, at(k), .65 + k * 1.2, 0, -.09 * k]);
    for (let k = 0; k < 8; k++) crown.push([leaf(3.3, .62, k / 8 * Math.PI * 2, .42), k % 2 ? 0x3f9a4a : 0x5bb552, at(6) - .05, 7.7]);
    return [
      shape([...trunk, ...crown, [ball(.26), 0x6b4a2c, at(6) - .3, 7.45, .2], [ball(.26), 0x6b4a2c, at(6) + .15, 7.4, -.25]]),
      shape([[ball(1.3, 1), 0x4d9a48, 0, .7], [ball(1, 1), 0x6db24e, 1.1, .5], [ball(.3), 0xff6f91, .3, 1.9, .5], [ball(.26), 0xffd35c, 1.3, 1.4, .3], [ball(.26), 0xff6f91, -.6, 1.5, -.6]]),
      shape([[new THREE.DodecahedronGeometry(1.4), 0xc9b48c, 0, .4], [new THREE.DodecahedronGeometry(.8), 0xdcc9a2, 1.4, .1]])
    ];
  },
  city: () => [
    // A street tree in a planter, a lit sign on a pole, and a low wall block.
    shape([[cube(1.8, .8, 1.8), 0x596178, 0, .4], [cyl(.16, .2, 2.4, 6), 0x54433c, 0, 1.9], [ball(1.35, 1), 0x3f8a5c, 0, 3.8], [ball(.9, 1), 0x4f9d6c, .8, 4.5]]),
    shape([[cyl(.12, .16, 6, 6), 0x3a4058, 0, 3], [cube(.5, 3.2, 1.5), 0x161a2c, 0, 5.2]]),
    shape([[cube(3.2, 1.1, 1.3), 0x565e78, 0, .5], [cube(3.4, .2, 1.5), 0x7b84a2, 0, 1.1]]),
    glowShape([[cube(.6, 2.7, .12), 0xff3fa4, 0, 5.2, .55], [cube(.6, 2.7, .12), 0x2fd8ff, 0, 5.2, -.55], [cube(.62, .14, 1.2), 0xffe066, 0, 3.9]]),
    null
  ],
  blossom: () => [
    shape([[cyl(.26, .42, 2.8, 6), 0x5b4038, 0, 1.4], [ball(1.9, 1), 0xf3a6c0, 0, 3.9], [ball(1.4, 1), 0xf9c3d5, 1.4, 4.3, .4], [ball(1.35, 1), 0xe88aae, -1.4, 3.6, -.3], [ball(1.1, 1), 0xfbd7e3, .1, 5.2, -.5]]),
    // Bamboo: a clump of thin stems with leaves near the top.
    shape([0, 1, 2, 3, 4, 5].flatMap(k => { const x = Math.sin(k * 2.4) * .8, z = Math.cos(k * 2.4) * .8, h = 5 + (k * 37 % 5) * .5; return [[cyl(.09, .11, h, 5), k % 2 ? 0x86ad4a : 0x6f9a3e, x, h / 2, z], [cone(.55, 1.5, 4), 0x8fc05e, x * 1.2, h, z], [cone(.45, 1.2, 4), 0x79ad4c, x * 1.5, h - 1.2, z]]; })),
    // Stone lantern. Its little window glows.
    shape([[cube(1, .3, 1), 0x9aa0a0, 0, .15], [cyl(.2, .26, 1.1, 6), 0x8a9090, 0, .8], [cube(.8, .16, .8), 0x9aa0a0, 0, 1.4], [cube(.14, .5, .14), 0x8a9090, .27, 1.7, .27], [cube(.14, .5, .14), 0x8a9090, -.27, 1.7, .27], [cube(.14, .5, .14), 0x8a9090, .27, 1.7, -.27], [cube(.14, .5, .14), 0x8a9090, -.27, 1.7, -.27], [cone(.85, .5, 4), 0x7d8484, 0, 2.2]]),
    null,
    glowShape([[cube(.36, .4, .36), 0xffc873, 0, 1.7]])
  ],
  volcano: () => [
    // A burnt tree, a cluster of six-sided rock columns, and a boulder sitting in glowing lava.
    shape([[cyl(.16, .4, 4.6, 6), 0x2b2226, 0, 2.3], [cyl(.07, .14, 2, 5), 0x352a2e, .75, 3.5, 0, -.9], [cyl(.06, .12, 1.7, 5), 0x352a2e, -.65, 2.9, .1, .9], [cyl(.05, .1, 1.2, 5), 0x352a2e, .3, 4.7, 0, -.4]]),
    shape([[cyl(.85, .95, 4.6, 6), 0x4a4350, 0, 2.3], [cyl(.75, .85, 3.3, 6), 0x3c3642, 1.35, 1.6, .4], [cyl(.7, .8, 2.3, 6), 0x565060, -1.1, 1.1, .7], [cyl(.65, .75, 1.6, 6), 0x453e4a, .4, .8, 1.4]]),
    shape([[new THREE.DodecahedronGeometry(1.5), 0x3a3038, 0, .5], [new THREE.DodecahedronGeometry(.75), 0x4a3c44, 1.6, .2]]),
    null,
    glowShape([[squash(2.5, .14), 0xff5a14, .3, .02], [squash(1.5, .2), 0xffa030, .5, .03]])
  ],
  moon: () => [
    // Boulders, a clump of crystals with glowing tips, and a crater: a low ring around a dark floor.
    shape([[new THREE.DodecahedronGeometry(1.7), 0x8d919e, 0, .7], [new THREE.DodecahedronGeometry(1.05), 0xa3a7b3, 1.9, .35, .5], [new THREE.DodecahedronGeometry(.7), 0x747886, -1.5, .25, .9]]),
    shape([[cone(.7, 3.4, 5), 0x5a6a9c, 0, 1.6], [cone(.5, 2.3, 5), 0x6b7cb0, .8, 1, .3, -.35], [cone(.45, 1.9, 5), 0x4d5c8c, -.7, .8, -.2, .4], [new THREE.DodecahedronGeometry(.9), 0x747886, 0, .1, .6]]),
    shape([...Array.from({ length: 11 }, (_, k) => { const a = k / 11 * Math.PI * 2; return [cone(1.25, 1.2 + (k * 5 % 3) * .16, 5), k % 2 ? 0x9da1ad : 0x8a8e9b, Math.sin(a) * 3, .15, Math.cos(a) * 3]; }), [squash(2.6, .1), 0x4c505e, 0, .12]]),
    glowShape([[cone(.3, 1.45, 5), 0x7fe3ff, 0, 2.62], [cone(.2, .9, 5), 0xb79bff, 1.16, 1.95, .3, -.35], [cone(.19, .8, 5), 0x7fe3ff, -1.03, 1.55, -.2, .4]]),
    null
  ],
  jungle: () => [
    // A tall tree with flat layers of leaves and hanging vines, a broad-leaved plant, and mossy ruins.
    shape([[cyl(.34, .75, 6.4, 7), 0x6a4f36, 0, 3.2], [cone(1, 1.3, 5), 0x5a4230, .4, .5, .3], [squash(3.4, 1), 0x23743a, 0, 6.6], [squash(2.6, .9), 0x2f9048, .7, 7.6, .4], [squash(1.7, .8), 0x55b04e, -.4, 8.5, -.3], [cyl(.05, .05, 3, 4), 0x4f9a3c, 2.2, 5, .6], [cyl(.05, .05, 2.2, 4), 0x4f9a3c, -2.1, 5.4, -.9], [cyl(.05, .05, 2.6, 4), 0x3f8a3a, .4, 5.2, -2.3]]),
    shape([[cyl(.2, .3, 1.8, 6), 0x7a8f45, 0, .9], ...Array.from({ length: 7 }, (_, k) => [leaf(3, .72, k / 7 * Math.PI * 2, .12 + k % 2 * .28), k % 2 ? 0x3da34a : 0x6cc04e, 0, 1.9 + k % 3 * .22]), [cone(.24, .9, 5), 0xff5a4a, 0, 2.7]]),
    shape([[cube(1.5, 1.1, 1.5), 0x9a9c86, 0, .5], [cyl(.55, .62, 2.6, 8), 0xaaa98f, .1, 2.2], [cube(1.4, .4, 1.4), 0x8b8e78, .1, 3.6], [cube(1.1, .8, .9), 0x8b8e78, 1.8, .3, .5, .3], [squash(.95, .2), 0x5fa04a, .1, 3.82], [squash(.8, .16), 0x5fa04a, 1.8, .72, .5]])
  ],
  lake: () => [
    // An umbrella pine: a tall, bare, slightly bent trunk with flat clouds of needles at the top. Then a dark
    // thicket with bare twigs, and a stand of bulrushes.
    shape([[cyl(.24, .4, 4.2, 6), 0x3b2c26, 0, 2.1], [cyl(.18, .25, 3.6, 6), 0x443229, .16, 5.8, 0, -.09], [cyl(.12, .18, 2.6, 6), 0x443229, .2, 8.6, 0, .07], [cyl(.05, .09, 2.2, 5), 0x3b2c26, -.75, 6.6, .1, 1.05], [cyl(.05, .09, 1.7, 5), 0x3b2c26, 1, 8.1, 0, -.95], [cyl(.04, .06, 1.4, 4), 0x3b2c26, .3, 5, .5, -1.2],
      [squash(2.5, .55), 0x2b3a26, .1, 10], [squash(1.8, .5), 0x374a2c, .9, 10.7, .3], [squash(1.5, .45), 0x26331f, -1.2, 10.5, -.4], [squash(1.1, .35), 0x32432a, -1.8, 7.3, .1], [squash(.95, .3), 0x2b3a26, 1.8, 8.7, .1], [squash(1.1, .4), 0x43552f, .1, 11.4]]),
    shape([[ball(1.7, 1), 0x2f3d22, 0, 1], [ball(1.4, 1), 0x3a4a28, 1.5, .8, .3], [ball(1.2, 1), 0x26321c, -1.4, .7, -.2], [ball(1, 1), 0x46552c, .4, 2.3, -.3], ...[0, 1, 2, 3, 4].map(k => [cyl(.02, .05, 2.4, 4), 0x33261f, Math.sin(k * 2.2) * 1.1, 2.7, Math.cos(k * 2.2) * .8, Math.sin(k * 3.1) * .5])]),
    shape([0, 1, 2, 3, 4, 5, 6, 7].flatMap(k => { const x = Math.sin(k * 2.4) * (.3 + k * .09), z = Math.cos(k * 2.4) * (.3 + k * .09), h = 2.1 + (k * 37 % 5) * .22, lean = Math.sin(k * 1.7) * .12; return [[cyl(.03, .05, h, 4), k % 2 ? 0x7d7a3c : 0x65682f, x, h / 2, z, lean], ...(k % 3 ? [[cyl(.1, .1, .5, 6), 0x5a3420, x - Math.sin(lean) * h / 2, h, z, lean]] : [])]; }))
  ]
};

/* ---------- landmarks: one kind per place, to help you remember where you are ---------- */
// Each entry gives { solid, glow, off }: the shape, its glowing parts (or null) and how many
// metres from the road it stands. They face the road. grow = how many times bigger to build it.
export const LANDMARKS = {
  woods: () => ({                                          // windmill
    solid: shape([[cyl(2.1, 3.3, 13, 8), 0xe9e2d2, 0, 6.5], [cyl(2.5, 2.5, .5, 8), 0x7a5238, 0, 12.8], [cone(2.6, 3, 8), 0xa5402f, 0, 14.6], [cube(1.5, 2.4, .3), 0x5d4030, 0, 1.2, 3.15],
      ...[0, 1, 2, 3].flatMap(k => { const a = k * Math.PI / 2 + .5; return [[cube(.3, 9.4, .2), 0x5d4030, -Math.sin(a) * 4.7, 12.6 + Math.cos(a) * 4.7, 3, a], [cube(1.5, 7, .08), 0xf4eedd, -Math.sin(a) * 5.4 + Math.cos(a) * .8, 12.6 + Math.cos(a) * 5.4 + Math.sin(a) * .8, 2.95, a]]; })]),
    glow: null, off: 38
  }),
  desert: () => ({                                         // a tall balancing rock beside two flat-topped ones
    solid: shape([[cyl(3.4, 5, 10, 8), 0xa8553a, 0, 5], [cyl(2.2, 3, 6, 8), 0xc4754a, 0, 13], [new THREE.DodecahedronGeometry(4.2), 0xb0603f, .4, 19], [cyl(4.6, 6, 8, 9), 0xb86242, 11, 4, -3], [cyl(4.9, 4.7, 1.6, 9), 0x8e4634, 11, 8.8, -3]]),
    glow: null, off: 46
  }),
  highlands: () => ({                                      // wooden lodge with lit windows and snow on the roof
    solid: shape([[cube(9, 4, 7), 0x7a4e34, 0, 2], [cube(9.2, .5, 7.2), 0x5d3a26, 0, 4.1], [roof(10.4, 3.6, 8.6), 0xf2f6ff, 0, 4.3], [cube(1.1, 3.4, 1.1), 0x6d6f7c, 2.8, 7, -1], [cube(1.4, 2.4, .2), 0x4a2e20, 0, 1.2, 3.55]]),
    glow: glowShape([[cube(1.3, 1.2, .12), 0xffc26a, -2.7, 2.3, 3.55], [cube(1.3, 1.2, .12), 0xffc26a, 2.7, 2.3, 3.55]]), off: 34
  }),
  coast: () => ({                                          // striped lighthouse
    solid: shape([[cyl(4.4, 5, 1.6, 10), 0xb9a884, 0, .6], ...[0, 1, 2, 3, 4].map(k => [cyl(2.5 - k * .22, 2.72 - k * .22, 3.4, 12), k % 2 ? 0xe0383c : 0xf7f4ee, 0, 3 + k * 3.4]), [cyl(2.3, 2.3, .4, 12), 0x2f3a4c, 0, 18.4], [cone(1.7, 1.7, 12), 0xc92f34, 0, 21.4]]),
    glow: glowShape([[cyl(1.15, 1.15, 2, 12), 0xffe9a8, 0, 19.6]]), off: 40
  }),
  city: () => ({                                           // big wheel with coloured cabins
    solid: shape([[new THREE.TorusGeometry(13, .35, 6, 40), 0x8088a8, 0, 17], [cube(1, 19, 1), 0x596178, -4, 8.6, 1.6, -.42], [cube(1, 19, 1), 0x596178, 4, 8.6, 1.6, .42], [cube(14, .8, 6), 0x3a4058, 0, .4],
      ...Array.from({ length: 6 }, (_, k) => [cube(.16, 26, .16), 0x6b7394, 0, 17, 0, k * Math.PI / 6])]),
    glow: glowShape([[new THREE.TorusGeometry(12.3, .16, 5, 40), 0x2fd8ff, 0, 17, .3], ...Array.from({ length: 12 }, (_, k) => { const a = k / 12 * Math.PI * 2; return [cube(1.5, 1.6, 1.4), [0xff3fa4, 0xffe066, 0x2fd8ff][k % 3], Math.sin(a) * 13, 17 + Math.cos(a) * 13 - 1, 0]; })]), off: 52
  }),
  blossom: () => ({                                        // garden tower: five floors, each a little smaller
    solid: shape([[cube(9.4, .9, 9.4), 0x8d9292, 0, .3], ...[0, 1, 2, 3, 4].flatMap(k => { const w = 6.6 - k * .85, y = 2 + k * 3.1; return [[cube(w, 2.4, w), k % 2 ? 0xf1e4d0 : 0xe9d8c0, 0, y], [cone(w * 1.06, 1.3, 4), 0x3d5a68, 0, y + 1.75], [cube(w * 1.24, .16, w * 1.24), 0xa8483e, 0, y + 1.16]]; }), [cyl(.1, .16, 3, 5), 0xd6a43c, 0, 18]]),
    glow: glowShape([0, 1, 2, 3].map(k => [cube(1.2, 1.1, .1), 0xffc873, 0, 2 + k * 3.1, (6.6 - k * .85) / 2 + .03])), off: 38
  }),
  volcano: () => ({                                        // black rock spires with glowing cracks
    solid: shape([[cone(4.6, 22, 6), 0x2f2730, 0, 10.5], [cone(3.4, 14, 6), 0x3b323c, 5.6, 6.6, 1.5], [cone(2.8, 10, 6), 0x2a222a, -4.6, 4.6, 2]]),
    glow: glowShape([[squash(7.4, .3), 0xff5a14, .6, .1, .6], [cube(.34, 7, .3), 0xff7a22, .7, 5, 3.05, .12], [cube(.26, 5, .3), 0xffa030, -.9, 3.4, 3.4, -.1]]), off: 36
  }),
  moon: () => ({                                           // a base: three domes, a mast and a dish
    solid: shape([[new THREE.SphereGeometry(6, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2), 0xe6e9f2, 0, .4], [cyl(6.3, 6.6, 1.2, 14), 0x8b91a6, 0, .4], [new THREE.SphereGeometry(3.6, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0xd3d8e6, 9.4, .4, 1.5], [cyl(3.8, 4, 1, 12), 0x8b91a6, 9.4, .3, 1.5], [cyl(1.1, 1.1, 5, 8), 0xb4bacb, 5.6, 1.3, 1, Math.PI / 2],
      [new THREE.SphereGeometry(2.8, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0xd3d8e6, -8.6, .4, 2], [cyl(3, 3.2, .9, 12), 0x8b91a6, -8.6, .3, 2], [cyl(.9, .9, 4, 8), 0xb4bacb, -5.4, 1.1, 1, Math.PI / 2], [cyl(.18, .34, 15, 6), 0x9aa1b6, -3, 7.5, -6.5], [cube(2.6, .16, .16), 0x9aa1b6, -3, 11.5, -6.5], [cyl(.25, .35, 5, 6), 0x9aa1b6, 12.6, 2.5, -5], [cyl(3.2, .5, 1.5, 12), 0xf0f2f8, 12.6, 5.6, -4.8, .7]]),
    glow: glowShape([...[-2, -1, 0, 1, 2].map(k => [cube(1, .8, .3), 0xffd48a, Math.sin(k * .42) * 5.85, 2.1, Math.cos(k * .42) * 5.85]), [cube(1.5, .7, .3), 0x7fe3ff, 9.4, 1.8, 4.9], [cube(1.2, .6, .3), 0x7fe3ff, -8.6, 1.6, 4.6], [ball(.42), 0xff6a5a, -3, 15.2, -6.5]]), off: 40, grow: 1.6
  }),
  jungle: () => ({                                         // stepped stone temple with a stair and two fires
    solid: shape([...[0, 1, 2, 3, 4].map(k => [cube(20 - k * 3.6, 3, 20 - k * 3.6), k % 2 ? 0xa5a58c : 0xb5b399, 0, 1.4 + k * 3]), ...[0, 1, 2, 3, 4].map(k => [cube(20.4 - k * 3.6, .35, 20.4 - k * 3.6), 0x6f9a55, 0, 2.95 + k * 3]), ...Array.from({ length: 10 }, (_, k) => [cube(4.4, 1.5, 1), 0xc6c3a8, 0, .7 + k * 1.5, 10.8 - k * .9]), [cube(4.6, 3.4, 4.2), 0x9a9c86, 0, 16.6], [cube(5.4, .7, 5), 0xb5b399, 0, 18.6], [cube(1.6, 2.4, .3), 0x2f3a34, 0, 16.2, 2.1], [cyl(.5, .7, 1.6, 7), 0x8b8e78, -4.6, .9, 12], [cyl(.5, .7, 1.6, 7), 0x8b8e78, 4.6, .9, 12]]),
    glow: glowShape([[cone(.5, 1.3, 6), 0xffa030, -4.6, 2.3, 12], [cone(.5, 1.3, 6), 0xffa030, 4.6, 2.3, 12], [cube(1, 1.6, .1), 0xffb858, 0, 15.9, 2.3]]), off: 42, grow: 1.3
  }),
  lake: () => ({                                           // a boathouse on stilts, with a long jetty and lamps
    solid: shape([...[-3, 3].flatMap(x => [-3, 0, 3].map(z => [cyl(.2, .24, 5, 6), 0x33261f, x, -.6, z])), [cube(8.4, .35, 8.4), 0x5a4030, 0, 1.9], [cube(6, 3.2, 5.6), 0x6d3a2e, 0, 3.6, -.6], [roof(7.4, 2.6, 7), 0x3a3038, 0, 5.1], [cube(1.3, 2.3, .2), 0x33261f, -1.4, 3.2, 2.25],
      [cube(1.9, .25, 17), 0x6b4d38, 2.6, 1.8, -12], ...[0, 1, 2, 3, 4].flatMap(k => [[cyl(.12, .14, 5, 5), 0x33261f, 1.8, 0, -5.5 - k * 3.6], [cyl(.12, .14, 5, 5), 0x33261f, 3.4, 0, -5.5 - k * 3.6]]), [cyl(.07, .09, 3, 5), 0x33261f, 3.4, 3.4, -20], [cyl(.07, .09, 3, 5), 0x33261f, -3.8, 3.4, 3.8]]),
    glow: glowShape([[cube(1.5, 1.2, .12), 0xffc26a, 1.4, 3.9, 2.22], [ball(.32), 0xffd08a, 3.4, 5.1, -20], [ball(.32), 0xffd08a, -3.8, 5.1, 3.8]]), off: 25, grow: 1.25
  })
};

// Little sailing boats for the sea around the coast.
export const boat = () => shape([[cube(1.6, .7, 4.6), 0xf7f4ee, 0, .3], [cube(1.7, .2, 4.7), 0x2f6fc4, 0, .62], [cyl(.07, .09, 6.4, 5), 0x8a6a48, 0, 3.8, .3], [sail(), 0xffffff, 0, 1]]);

/* ---------- the city's towers ---------- */
// Three sizes of building. The windows are painted once on a small picture and repeated.
export function makeTowers() {
  const c = document.createElement("canvas"), W = 8, H = 16; c.width = W * 8; c.height = H * 8;
  const g = c.getContext("2d"), R = rng(11); g.fillStyle = "#000"; g.fillRect(0, 0, c.width, c.height);
  for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (R() < .5) {
    g.fillStyle = ["#ffd79a", "#ffc06a", "#9fd8ff", "#ff9ad0"][Math.floor(R() ** 1.6 * 4)]; g.globalAlpha = .45 + R() * .55; g.fillRect(x * 8 + 2, y * 8 + 2, 4, 5);
  }
  const map = new THREE.CanvasTexture(c); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.colorSpace = THREE.SRGBColorSpace;
  const material = Object.assign(new THREE.MeshLambertMaterial({ color: 0x2f3860, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: .95 }), { userData: { own: true, maps: [map] } });
  const sizes = [[13, 26, 13], [16, 44, 15], [13, 68, 13]];
  return sizes.map(([w, h, d]) => {
    const geo = new THREE.BoxGeometry(w, h + 24, d), uv = geo.attributes.uv, n = geo.attributes.normal;
    // Repeat the picture so every window is about the same size; roofs get a plain dark corner.
    for (let i = 0; i < uv.count; i++) uv.setXY(i, n.getY(i) ? .01 : uv.getX(i) * w / 16, n.getY(i) ? .01 : uv.getY(i) * (h + 24) / 32);
    geo.translate(0, h / 2 - 12, 0);                        // the foot goes well below ground, for slopes
    const frame = tone => glowShape([[cube(w + .5, .35, .3), tone, 0, h - .6, d / 2 + .1], [cube(w + .5, .35, .3), tone, 0, h - .6, -d / 2 - .1], [cube(.3, .35, d + .5), tone, w / 2 + .1, h - .6], [cube(.3, .35, d + .5), tone, -w / 2 - .1, h - .6], [cube(.4, h * .55, .4), tone, w / 2 + .05, h * .7, d / 2 + .05]]);
    return { geo, material, frames: [0xff3fa4, 0x2fd8ff, 0xffc94a].map(frame) };
  });
}
