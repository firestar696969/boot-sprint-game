// The Gearloft: a car put together from little blocks, like something built in a block game. Wood, brass and copper, cogs that turn,
// two propellers and a small balloon. It is our own design, in the spirit of player-built flying machines. No other game's pictures,
// models or names are used, and please keep it that way.
import * as THREE from "three";

const SIZE = .21, C = SIZE;                                  // the size of one block in metres
const WOOD = 0x8a5a33, DARKWOOD = 0x5f3b20, BRASS = 0xd9a441, COPPER = 0xb96a42, IRON = 0x4a4f57, CREAM = 0xe9dcc0;

// A small random number that is always the same for the same block, so every Gearloft has the same grain.
const grain = (x, y, z) => { const n = Math.sin(x * 12.9 + y * 78.2 + z * 37.7) * 43758.5; return n - Math.floor(n); };

// Collects blocks on a grid and turns them into one shape. Only the sides you can see are made.
function blocks(C = SIZE) {
  const all = new Map(), key = (x, y, z) => x + "," + y + "," + z;
  const SIDES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  return {
    // what = a colour, "paint" for the player's own colour, or null to take the block away.
    put(x, y, z, what) { if (what === null) all.delete(key(x, y, z)); else all.set(key(x, y, z), { x, y, z, what }); },
    fill(x0, x1, y0, y1, z0, z1, what) { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) this.put(x, y, z, typeof what === "function" ? what(x, y, z) : what); },
    // The shape of every block that passes the test. at = where block 0,0,0 has its lower corner.
    shape(test, at, coloured) {
      const pos = [], nor = [], col = [], c = new THREE.Color();
      for (const b of all.values()) {
        if (!test(b)) continue;
        for (const [nx, ny, nz] of SIDES) {
          if (all.has(key(b.x + nx, b.y + ny, b.z + nz))) continue;
          const u = nx ? [0, 1, 0] : [1, 0, 0], n = [nx, ny, nz], v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
          const corner = (s, t) => [b.x, b.y, b.z].map((p, i) => at[i] + (p + .5 + n[i] * .5 + u[i] * s * .5 + v[i] * t * .5) * C);
          const q = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)];
          for (const i of [0, 1, 2, 0, 2, 3]) { pos.push(...q[i]); nor.push(...n); }
          if (coloured) { c.set(b.what).multiplyScalar(.82 + grain(b.x, b.y, b.z) * .32); for (let i = 0; i < 6; i++) col.push(c.r, c.g, c.b); }
        }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
      if (coloured) g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      return g;
    }
  };
}
// Give a plain shape one colour, so that it can be glued to the blocks.
function dyed(geo, colour) {
  const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count, c = new THREE.Color(colour), a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(a, i * 3);
  g.deleteAttribute("uv"); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
}
// A plain block: width, height, depth.
const cube = (w, h, d) => new THREE.BoxGeometry(w, h, d);

// Everything that stands still. P = the collector of car.js, axles = [z, distance from the middle] of the wheels.
export function buildBlockBody(P, axles, tail) {
  const at = [-5 * C, .3, tail], B = blocks(), LAST = 20;     // 10 blocks wide (x 0 to 9), 21 long (z 0 is the tail)
  const edge = x => x === 0 || x === 9;
  // The hull: planks below, the player's colour above, brass along the corners. The nose gets narrower, like a boat.
  B.fill(0, 9, 0, 0, 0, LAST, (x, y, z) => edge(x) ? DARKWOOD : IRON);
  B.fill(0, 9, 1, 1, 0, LAST, (x, y, z) => edge(x) || z === 0 || z === LAST ? WOOD : IRON);
  B.fill(0, 9, 2, 2, 0, LAST, (x, y, z) => edge(x) || z === 0 || z === LAST ? "paint" : DARKWOOD);
  B.fill(0, 9, 3, 3, 12, 18, (x, y, z) => x === 4 || x === 5 ? BRASS : "paint");               // bonnet with a brass spine
  B.fill(0, 9, 3, 3, 0, 11, (x, y, z) => edge(x) ? BRASS : (x + (z >> 2)) % 2 ? WOOD : DARKWOOD);      // wooden deck with a brass rail
  for (const x of [0, 9]) for (const z of [0, LAST]) B.fill(x, x, 0, 2, z, z, null);
  for (const x of [0, 9]) { B.fill(x, x, 3, 3, 18, 18, null); B.fill(x, x, 0, 2, 1, 1, BRASS); B.fill(x, x, 0, 2, 19, 19, null); }
  // Room for the wheels.
  for (const [az] of axles) for (let z = 0; z <= LAST; z++) for (let y = 0; y <= 3; y++) for (const x of [0, 1, 8, 9]) {
    const dz = Math.abs(at[2] + (z + .5) * C - az), dy = at[1] + (y + .5) * C - .5; if (Math.hypot(dz, dy) < .6) B.put(x, y, z, null);
  }
  for (const [az] of axles) { const z = Math.round((az - at[2]) / C - .5); for (const x of [0, 9]) { for (let k = -2; k <= 2; k++) B.put(x, 4, z + k, COPPER); for (const k of [-3, 3]) B.put(x, 3, z + k, COPPER); } }      // mudguards
  // The cabin: brass posts, a roof in the player's colour, and room for the windows.
  const post = (x, z) => B.fill(x, x, 4, 6, z, z, BRASS);
  for (const x of [1, 8]) { post(x, 5); post(x, 8); post(x, 11); }
  B.fill(1, 8, 4, 4, 5, 11, (x, y, z) => x === 1 || x === 8 || z === 5 || z === 11 ? WOOD : DARKWOOD);
  B.fill(1, 8, 7, 7, 5, 11, (x, y, z) => x === 1 || x === 8 || z === 5 || z === 11 ? BRASS : "paint");
  // Behind it: a copper boiler lying across the deck, and two chimneys.
  B.fill(2, 7, 4, 5, 1, 3, (x, y, z) => x === 2 || x === 7 ? BRASS : COPPER); for (const x of [3, 6]) { B.put(x, 6, 2, IRON); B.put(x, 7, 2, BRASS); }
  // The front: a brass grille with a fire behind it.
  B.fill(3, 6, 1, 2, LAST, LAST, BRASS); B.fill(2, 7, 0, 0, LAST, LAST, IRON);
  P.add("paint", B.shape(b => b.what === "paint", at, false)); P.add("block", B.shape(b => b.what !== "paint", at, true));
  for (const x of [-.21, 0, .21]) P.add("ember", cube(.11, .25, .04), x, .72, tail + 21 * C + .005);

  // The balloon: an egg of blocks in the player's colour with cream bands, hanging over the roof on four ropes.
  const S = blocks(.13), R = [5.1, 3.2, 10.6];            // its blocks are smaller, so that it looks round
  for (let x = -6; x <= 5; x++) for (let y = -4; y <= 3; y++) for (let z = -11; z <= 10; z++) if (((x + .5) / R[0]) ** 2 + ((y + .5) / R[1]) ** 2 + ((z + .5) / R[2]) ** 2 < 1) S.put(x, y, z, z === -5 || z === 4 ? BRASS : z === -6 || z === 5 || z === -4 || z === 3 ? CREAM : Math.abs(z + .5) > 9 ? COPPER : "paint");
  const up = [0, 2.5, -.4];
  P.add("paint", S.shape(b => b.what === "paint", up, false)); P.add("block", S.shape(b => b.what !== "paint", up, true));
  for (const s of [-1, 1]) for (const z of [-1.0, .12]) P.add("block", dyed(cube(.035, .42, .035), CREAM), s * .55, 2.18, z, 0, 0, s * .2);
  for (const s of [-1, 1]) P.add("block", dyed(cube(.4, .05, .3), BRASS), s * .34, 2.5, up[2] - 1.2);     // small fins at its tail
  P.add("block", dyed(cube(.05, .4, .3), BRASS), 0, 2.68, up[2] - 1.2);

  // Windows, lamps and tail lights.
  const zc = z => at[2] + z * C;
  for (const s of [-1, 1]) for (const z of [7, 10]) P.add("glass", cube(.05, .42, .42), s * .73, 1.56, zc(z));
  P.add("glass", cube(1.27, .42, .05), 0, 1.56, zc(11.6)); P.add("glass", cube(1.27, .42, .05), 0, 1.56, zc(5.4));
  for (const s of [-1, 1]) {
    P.add("block", dyed(cube(.34, .34, .14), BRASS), s * .68, .83, zc(21) + .03); P.add("head", cube(.22, .22, .06), s * .68, .83, zc(21) + .1);
    P.add("block", dyed(cube(.3, .26, .08), BRASS), s * .74, .78, tail - .03); P.add("brake", cube(.2, .16, .06), s * .74, .78, tail - .07);
    P.add("block", dyed(cube(.2, .2, .22), COPPER), s * .55, .47, tail - .06); P.add("trim", cube(.12, .12, .02), s * .55, .47, tail - .175);      // exhausts
    P.add("block", dyed(cube(.07, .07, .3), IRON), s * .5, 1.62, tail - .02);                         // the shafts of the propellers
    P.add("block", dyed(cube(.07, .62, .07), BRASS), s * .5, 1.31, tail + .1);
  }
}

// A cog lying in the y-z plane: a ring of square teeth, a rim and four spokes.
export function cogShape(merge, r, teeth, thick, colour, hub = IRON) {
  const parts = [], bit = (w, h, d, y, a, c) => { const g = dyed(cube(w, h, d), c); g.translate(0, y, 0); g.rotateX(a); parts.push(g); };
  for (let k = 0; k < teeth; k++) bit(thick, r * .26, r * 1.5 * Math.PI / teeth * .62, r * .95, k / teeth * Math.PI * 2, colour);
  for (let k = 0; k < 8; k++) bit(thick * .8, r * .24, r * .68, r * .74, k / 8 * Math.PI * 2, colour);
  for (let k = 0; k < 2; k++) bit(thick * .6, r * 1.4, r * .2, 0, k * Math.PI / 2, colour);
  bit(thick * 1.5, r * .36, r * .36, 0, Math.PI / 4, hub);
  return merge(parts);
}
// A propeller in the x-y plane: four wooden blades with brass tips.
export function propellerShape(merge, r) {
  const parts = [];
  for (let k = 0; k < 4; k++) for (const [len, y, c] of [[r * .7, r * .42, WOOD], [r * .22, r * .88, BRASS]]) { const g = dyed(cube(r * .42, len, .05), c); g.rotateY(.5); g.translate(0, y, 0); g.rotateZ(k * Math.PI / 2); parts.push(g); }
  parts.push(dyed(cube(r * .32, r * .32, .1), BRASS)); return merge(parts);
}
// Where the moving parts sit: [what, x, y, z, turns for every turn of the wheels, which way it turns].
export const MOVING = tail => [
  ["cog", 1.09, .78, .18, .6, "x"], ["cog", -1.09, .78, .18, .6, "x"], ["pinion", 1.11, .78, -.42, -1.05, "x"], ["pinion", -1.11, .78, -.42, -1.05, "x"],
  ["propeller", .5, 1.62, tail - .2, 1.7, "z"], ["propeller", -.5, 1.62, tail - .2, -1.7, "z"]
];
