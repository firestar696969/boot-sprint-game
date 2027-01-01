// "Race my ghost" links: a whole run squeezed into the end of a web address, so a friend can race
// your car without any server, account or upload. It holds the driving line, the car and its
// colour, and nothing about the player.
//
// The run is written as a few hundred points, each packed into 24 bits (4 letters):
//   8 bits  metres driven since the last point
//   6 bits  how far left or right of the middle of the road
//   5 bits  which way the nose points, compared with the road
//   5 bits  height above the road, for jumps
import { STEP, tilt } from "./track.js";
import { clamp, lerp, turnTo } from "./util.js";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";     // safe in a web address
const MOST = 280;                  // most points in a link, so it fits in any chat message
const UNIT = { go: .15, side: .25, turn: .06, high: .3 };       // what one step of each number is worth

// rec = the run, saved 20 times a second as [x, y, z, heading]. Returns the letters.
export function packGhost(rec, time, track) {
  const { S } = track, start = track.start - 3, count = Math.min(MOST, Math.ceil(time * 4) + 1);
  let i = start, gone = 0, out = "";
  for (let k = 0; k < count; k++) {
    const at = Math.min(rec.length - 1, k / (count - 1) * time * 20), a = rec[Math.floor(at)], b = rec[Math.min(rec.length - 1, Math.floor(at) + 1)], f = at % 1;
    const x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f), z = lerp(a[2], b[2], f), h = a[3] + turnTo(a[3], b[3]) * f;
    // The closest piece of road, looking a little either side of the last one.
    let best = Infinity, near = i;
    for (let j = Math.max(0, i - 10); j <= Math.min(S.length - 1, i + 45); j++) { const d = (S[j].pos.x - x) ** 2 + (S[j].pos.z - z) ** 2; if (d < best) { best = d; near = j; } }
    i = near; const s = S[i], dx = x - s.pos.x, dz = z - s.pos.z, side = dx * s.r.x + dz * s.r.z;
    const go = clamp(Math.round(((i - start) * STEP + dx * s.t.x + dz * s.t.z - gone) / UNIT.go), 0, 255); gone += go * UNIT.go;
    const high = y - s.pos.y - tilt(s, side) - (dx * s.t.x + dz * s.t.z) * slope(S, i);
    const n = go * 65536 + clamp(Math.round(side / UNIT.side) + 32, 0, 63) * 1024
      + clamp(Math.round(turnTo(Math.atan2(s.t.x, s.t.z), h) / UNIT.turn) + 16, 0, 31) * 32 + clamp(Math.round(high / UNIT.high), 0, 31);
    for (const shift of [262144, 4096, 64, 1]) out += LETTERS[Math.floor(n / shift) % 64];
  }
  return out;
}
// How steep the road is at a sample.
const slope = (S, i) => i + 1 < S.length ? (S[i + 1].pos.y - S[i].pos.y) / STEP : 0;

// The other way round: letters back into a run saved 20 times a second. Returns null if they are
// not a run. Everything is read as plain numbers and kept on the road, so a bad link does no harm.
export function unpackGhost(text, time, track) {
  if (text.length % 4 || text.length < 40 || text.length > MOST * 4) return null;
  const { S } = track, start = track.start - 3, points = [];     // cars line up three pieces of road before the line
  let gone = 0;
  for (let k = 0; k < text.length; k += 4) {
    const n = [...text.slice(k, k + 4)].reduce((sum, c) => sum * 64 + LETTERS.indexOf(c), 0);
    gone += Math.floor(n / 65536) * UNIT.go;
    points.push({ gone, side: (Math.floor(n / 1024) % 64 - 32) * UNIT.side, turn: (Math.floor(n / 32) % 32 - 16) * UNIT.turn, high: n % 32 * UNIT.high });
  }
  // Smooth curves through the points, measured along the road, so the ghost follows every bend.
  const curve = (key, k, f) => {
    const [a, b, c, d] = [k - 1, k, k + 1, k + 2].map(j => points[clamp(j, 0, points.length - 1)][key]);
    return b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
  };
  return Array.from({ length: Math.ceil(time * 20) + 1 }, (_, j) => {
    const at = Math.min(points.length - 1.001, j / 20 / time * (points.length - 1)), k = Math.floor(at), f = at - k;
    const way = clamp(start + curve("gone", k, f) / STEP, 0, S.length - 1.001), i = Math.floor(way), g = way - i, s = S[i], q = S[i + 1];
    const side = clamp(curve("side", k, f), -8, 8), t = Math.atan2(s.t.x, s.t.z);
    const mix = key => lerp(s.pos[key] + s.r[key] * side, q.pos[key] + q.r[key] * side, g);
    return [mix("x"), lerp(s.pos.y, q.pos.y, g) + tilt(s, side) + Math.max(0, lerp(points[k].high, points[k + 1].high, f)), mix("z"),
      t + turnTo(t, Math.atan2(q.t.x, q.t.z)) * g + lerp(points[k].turn, points[k + 1].turn, f)];
  });
}
