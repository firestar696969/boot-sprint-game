// One big thing over the road for each place, so you can tell where you are and how far you have got.
// They are scenery only: the road is the same with or without them.
// Measured in metres across the road (x), up (y) and along it (z). The posts stand beyond the
// guardrails and everything over the road is at least 10 metres up, clear of a jumping car.
import * as THREE from "three";
import { shape, glowShape, cyl, cone, cube } from "./places.js";

const rock = r => new THREE.DodecahedronGeometry(r);
const clump = r => new THREE.IcosahedronGeometry(r, 0);
const OUT = 13.5;                                 // how far from the middle of the road the posts stand
const both = make => [-1, 1].flatMap(make);

// A natural arch: lumps of rock piled up on both sides and joined overhead. "cap" lies on top of it.
function rockArch(a, b, cap) {
  const parts = both(x => [0, 1, 2, 3].map(k => [rock(2.9 - k * .2), k % 2 ? a : b, x * (OUT + (k % 2) * .5), k * 2.6 - .5, (k % 2) * .6 - .3]));
  for (let k = 0; k <= 10; k++) {
    const t = k / 10 * Math.PI, x = Math.cos(t) * OUT, y = 9 + Math.sin(t) * 5;
    parts.push([rock(2 + (k * 7 % 3) * .25), k % 2 ? a : b, x, y, (k % 3 - 1) * .4]);
    if (cap) parts.push([rock(1.15), cap, x, y + 1.75, 0]);
  }
  return parts;
}
// Two posts and a beam across, for the built ones.
const frame = (r, high, post, beam, thick) => [...both(x => [[cyl(r, r * 1.2, high + 3, 8), post, x * OUT, (high - 3) / 2]]), [cube(OUT * 2 + 2.4, thick, thick), beam, 0, high]];

export const ARCHES = {
  woods: () => ({ solid: shape([...frame(.8, 11, 0x6b472c, 0x7a5238, 1.1), [cube(OUT * 2 - 1, .7, .7), 0x5d3a26, 0, 13.4],
    ...both(x => [[cyl(.22, .22, 4.4, 6), 0x5d3a26, x * (OUT - 2), 9.6, 0, x * .75], [clump(2.2), 0x3f9448, x * OUT, 13.6], [clump(1.5), 0x57a845, x * (OUT - 2), 14.3]])]) }),
  desert: () => ({ solid: shape(rockArch(0xb0603f, 0xc4754a)) }),
  highlands: () => ({ solid: shape([...rockArch(0x8f97ac, 0xa9c4dd, 0xf4f7ff), ...[-6, -3.5, -1, 2, 4.5, 7].map((x, k) => [cone(.28, 1.6 + k % 3 * .5, 5), 0xcfeeff, x, 11.2, 0, Math.PI])]) }),
  volcano: () => ({ solid: shape(rockArch(0x3a3038, 0x4a3c44)), glow: glowShape(both(x => [[cube(.4, 5, .3), 0xff7a22, x * (OUT - 2.4), 3, 1.8, x * .15], [cube(.3, 3.4, .3), 0xffa030, x * 7, 12.4, 2.1, x * .9]])) }),
  // A harbour gate: two striped posts, a line between them and little flags.
  coast: () => ({ solid: shape([...frame(.45, 12, 0xf7f4ee, 0x86643f, .35), ...both(x => [[cyl(.6, .6, 1.4, 8), 0xe0383c, x * OUT, 3], [cyl(.55, .55, 1.4, 8), 0xe0383c, x * OUT, 7.4], [cone(1, 1.6, 8), 0x2f6fc4, x * OUT, 12.9]]),
    ...Array.from({ length: 17 }, (_, k) => [cone(.62, 1.4, 3), [0xe5453b, 0xffd35c, 0x2fb6c4, 0xf7f4ee][k % 4], (k - 8) * 1.45, 11.1, 0, Math.PI])]) }),
  // A walkway between the towers, with neon along its edges.
  city: () => ({ solid: shape([...both(x => [[cube(2, 14, 3), 0x565e78, x * OUT, 5]]), [cube(OUT * 2 + 3, 1.8, 3.4), 0x3a4058, 0, 12], ...Array.from({ length: 12 }, (_, k) => [cube(.18, 1.3, .18), 0x7b84a2, (k - 5.5) * 2.4, 13.5, 1.5]), [cube(OUT * 2 + 3, .18, .18), 0x7b84a2, 0, 14.2, 1.5]]),
    glow: glowShape(both(z => [[cube(OUT * 2 + 2, .22, .14), z > 0 ? 0xff3fa4 : 0x2fd8ff, 0, 11.35, z * 1.75]]).concat(both(x => [[cube(.22, 9, .22), 0x2fd8ff, x * (OUT - 1.1), 5.5, 1.6]]))) }),
  // A red garden gate.
  blossom: () => ({ solid: shape([...frame(.65, 11.4, 0xc0453a, 0xc0453a, .7), [cube(OUT * 2 + 6, .9, 1.3), 0x3d2a2a, 0, 13.6], [cube(OUT * 2 + 5, .45, 1.1), 0xc0453a, 0, 12.95],
    ...both(x => [[cube(2.6, .6, 1.2), 0x3d2a2a, x * (OUT + 3.6), 14.05, 0, x * .3], [cyl(1.1, 1.1, .5, 6), 0x8d9292, x * OUT, -.2]]), [cube(.7, 1.8, .5), 0xc0453a, 0, 12.4]]) }),
  // A gate from the ruins, grown over.
  jungle: () => ({ solid: shape([...both(x => [0, 1, 2, 3, 4].map(k => [cube(3 - k % 2 * .35, 2.5, 3 - k % 2 * .35), k % 2 ? 0xa5a58c : 0x8b8e78, x * OUT, k * 2.5 - 1.2])),
    ...Array.from({ length: 9 }, (_, k) => [cube(3.2, 2, 2.6 + k % 2 * .4), k % 2 ? 0xaaa98f : 0x9a9c86, (k - 4) * 3.2, 12.2]), [cube(9, 1.6, 2.4), 0xb5b399, 0, 14], [cube(4, 1.4, 2.2), 0x9a9c86, 0, 15.5],
    ...[-10, -7, -2, 3, 8, 11].map((x, k) => [cyl(.07, .07, .8 + k % 3 * .5, 4), 0x4f9a3c, x, 11 - (.4 + k % 3 * .25), 1.3]), ...both(x => [[clump(1.6), 0x2f9048, x * (OUT - .4), 13.6, .4], [clump(1.1), 0x55b04e, x * (OUT - 3), 13.4]])]) }),
  // A ring from the base: metal tube with lamps along it.
  moon: () => ({ solid: shape([[new THREE.TorusGeometry(OUT, .7, 6, 28, Math.PI), 0xb4bacb, 0, 0], ...both(x => [[cube(3, 2, 3), 0x8b91a6, x * OUT, -.2], [cyl(.7, .7, 3, 6), 0xb4bacb, x * OUT, -1.5]])]),
    glow: glowShape(Array.from({ length: 9 }, (_, k) => { const t = (k + 1) / 10 * Math.PI; return [cube(.7, .7, 1.7), k % 2 ? 0x7fe3ff : 0xffd48a, Math.cos(t) * (OUT - .5), Math.sin(t) * (OUT - .5)]; })) }),
  // A wooden footbridge with a lantern at each end.
  lake: () => ({ solid: shape([...both(x => [[cyl(.3, .36, 14, 6), 0x33261f, x * OUT, 4.5, -1.2], [cyl(.3, .36, 14, 6), 0x33261f, x * OUT, 4.5, 1.2], [cyl(.16, .16, 5, 5), 0x33261f, x * (OUT - 1.8), 9.4, 0, x * .8]]), [cube(OUT * 2 + 4, .5, 3.4), 0x5a4030, 0, 11.2],
    ...both(z => [[cube(OUT * 2 + 4, .22, .22), 0x6b4d38, 0, 12.8, z * 1.6], ...Array.from({ length: 11 }, (_, k) => [cube(.2, 1.4, .2), 0x6b4d38, (k - 5) * 3, 12, z * 1.6])])]),
    glow: glowShape(both(x => [[new THREE.IcosahedronGeometry(.5, 0), 0xffd08a, x * (OUT - 1.6), 10.4]])) })
};
