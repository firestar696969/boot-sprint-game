// The three rival drivers: who they are, the medal times that come from them, and drawing them where they are.
// How they drive is in racing.js. The medal times are planned finishing times, the same for everybody. In the race itself
// they can also drive at about your own pace (see matchPace), which never changes the medal times.
import { makeCar, repaint } from "./car.js";
import { STEP, tilt } from "./track.js";
import { G } from "./drive.js";
import { allowed, pacing, timing, soften, racingLine, planLine, setOff, raceStep, touching, shove } from "./racing.js";
import { CARS } from "./garage.js";
import { clamp, lerp, turnTo } from "./util.js";

// ease = how their planned time compares with a very strong lap (1.08 is 8% slower). Lower it to make the medals harder.
// top, corner and accel (m/s and m/s2) only decide how that time is spread over the road, for the split times.
// body, paint, art and second are how their car looks, and lane is where they stand on the grid.
// The rest is their character. width = how much of the road they use, habit = metres they always keep to one side, pads = how far they go out of their way for a
// boost pad, slide = how far they let the tail out (radians), brave = how tight a bend must be before they slide through it (the lower, the more often), slips = how often they get a bend wrong,
// guard = how often they cover the inside, flick = swings the car the other way first, asleep = longest reaction at the start, in seconds.
export const DRIVERS = [
  { name: "Apex Annie",    medal: "Gold",   ease: 1.08, body: "Arrow",   paint: 0xf2b824, art: "Flash", second: 0x23262e, top: 58, corner: 26, accel: 16,   lane: 3.6,
    width: 1, habit: 0, pads: 4.5, slide: .3, brave: .017, slips: .012, guard: .75, flick: false, asleep: .12 },
  { name: "Dusty Miles",   medal: "Silver", ease: 1.18, body: "Thumper", paint: 0x9aa7b8, art: "Stripes", second: 0x27406b, top: 56, corner: 22, accel: 14,   lane: -3.6,
    width: .86, habit: -.4, pads: 3, slide: .46, brave: .015, slips: .035, guard: .35, flick: false, asleep: .25 },
  { name: "Backfire Bob", medal: "Bronze", ease: 1.36, body: "Badger",  paint: 0xc9713f, art: "Two-tone", second: 0xf1e6d0, top: 51, corner: 18, accel: 12,   lane: 0,
    width: .7, habit: .5, pads: 2, slide: .6, brave: .011, slips: .07, guard: .1, flick: true, asleep: .4 }
];

// The three rivals: who they are and their cars.
export function makeRivals(scene) {
  return DRIVERS.map(d => { const car = makeCar(d.paint, false, d.body); repaint(car, d.paint, d.art, d.second); scene.add(car); car.rotation.order = "YXZ"; return { ...d, car, mass: CARS[d.body].mass, times: [], at: 0, i: 0, x: 0, z: 0, v: 0, dodge: 0, dodgeV: 0, slip: 0, nose: 0, clock: 0 }; });
}

// The time of a very strong lap, in seconds. Pretend drivers were run through drive.js on all 18 permanent tracks, and
// these limits land within about 2% of the best of them on every one.
const middle = track => soften(track.S.map(s => s.curve), 7);                    // drivers cut across small wiggles
const strongLap = (track, bends) => timing(track, pacing(track, bends, { top: 57, corner: 26, brake: 14, accel: 15 }))[track.finish] * .955;

// Work out how each of them will drive this track, and the medal times with it.
export function planRivals(rivals, track) {
  const bends = middle(track), strong = strongLap(track, bends), base = racingLine(track);
  for (const r of rivals) {
    r.times = timing(track, pacing(track, bends, { ...r, brake: 16 }));
    const scale = strong * r.ease / r.times[track.finish];       // stretch or squeeze the whole drive to the medal time
    r.times = r.times.map(t => t * scale); r.finishTime = r.times[track.finish];
    planLine(r, track, base);
  }
  // The most anybody could do on the best line, for the braking help (main.js).
  track.safe = allowed(track, soften(rivals[0].plan.bend, 3), { top: 99, corner: 27, brake: 15 });
}
// Everybody has good and bad days, so it isn't always the same one in front (toss this before each race).
export function toss(rivals) { for (const r of rivals) r.luck = 1 + (Math.random() - .5) * .036; }

// Make the race close for this player. ratio = how their usual finishing time compares with bronze,
// best = their best time here, if any. Bob ends up near their time, Dusty a bit quicker and Annie
// quicker still. For somebody who beats the gold time they go faster than their own medal time too, up to about the
// best lap the car can do (BEST, compared with a very strong lap).
const AHEAD = { Gold: .972, Silver: .99, Bronze: 1.018 }, BEST = { Gold: .985, Silver: 1.01, Bronze: 1.04 };
// Returns the finishing time they expect from the player, compared with bronze.
export function matchPace(rivals, ratio, best) {
  const bronze = rivals.find(r => r.medal === "Bronze").finishTime, likely = Math.min(ratio * bronze, best ? best * 1.03 : Infinity);
  for (const r of rivals) r.form = Math.min(r.ease / BEST[r.medal], r.finishTime / (likely * AHEAD[r.medal] * (r.luck || 1)));
  return likely / bronze;
}

// Everybody on the grid.
export function lineUp(rivals, track) { for (const r of rivals) { setOff(r, track); land(r, track, 0); seat(r, track); } }
// Put one on the road already moving, at road sample "at" (marathon).
export function rollFrom(r, track, at) { setOff(r, track, at, true); land(r, track, 0); seat(r, track); }

// Move every rival along by one step. me = your car as { at, off, v, side }: how far along the road in samples, how far across
// in metres, how fast along it and across it. Or null when nobody is racing them.
export function driveRivals(rivals, track, dt, me) {
  const cars = rivals.map(r => ({ who: r, at: r.at, off: lerp(r.plan.line[r.i], r.plan.line[r.i + 1], r.at - r.i) + r.dodge, v: r.v, side: r.dodgeV })); if (me) cars.push({ who: "you", ...me });
  for (const r of rivals) raceStep(r, cars, track, dt);
  // Two of them touch: both are pushed aside, the lighter one the most.
  rivals.forEach((a, k) => { for (const b of rivals.slice(k + 1)) { const hit = Math.abs(a.at - b.at) < 3 && touching(body(a), body(b)); if (!hit) continue; const { nx, nz, deep } = hit, share = b.mass / (a.mass + b.mass); shove(a, track, nx * 2.4 * share, nz * 2.4 * share, nx * deep * share * .5, nz * deep * share * .5); shove(b, track, -nx * 2.4 * (1 - share), -nz * 2.4 * (1 - share), -nx * deep * (1 - share) * .5, -nz * deep * (1 - share) * .5); } });
  for (const r of rivals) { land(r, track, dt); seat(r, track); }
}
// Where a rival is, as the rules for bumping into each other want it.
export const body = r => ({ x: r.x, z: r.z, h: r.car.rotation.y });
// How high the road is under a rival.
function under(r, { S }) {
  const a = S[r.i], b = S[r.i + 1], f = r.at - r.i; return lerp(a.y, b.lift < a.lift - 1 ? a.y : b.y, f) + tilt(a, lerp(r.plan.line[r.i], r.plan.line[r.i + 1], f) + r.dodge);
}
// Follow the road up and down, or fly after a ramp.
function land(r, track, dt) {
  const ground = under(r, track); if (r.y === null || !dt) { r.y = ground; r.vy = 0; r.air = false; return; }
  if (r.y > ground + .25 || (r.air && r.y + r.vy * dt > ground)) { r.air = true; r.vy -= r.plan.pull * dt; r.y = Math.max(ground, r.y + r.vy * dt); }
  else { r.vy = clamp((ground - r.y) / dt, -20, 15); r.y = ground; r.air = false; }
}

// Draw one rival where they are. Used by the race and by replays.
export function seat(r, track) {
  const { S } = track, i = r.i = clamp(Math.floor(r.at), 0, S.length - 2), f = r.at - i, a = S[i], b = S[i + 1], p = r.plan, off = lerp(p.line[i], p.line[i + 1], f) + r.dodge, u = r.car.userData;
  r.clock = lerp(r.times[i], r.times[i + 1], f);           // where they are, in seconds of their medal drive
  r.x = lerp(a.pos.x + a.r.x * off, b.pos.x + b.r.x * off, f); r.z = lerp(a.pos.z + a.r.z * off, b.pos.z + b.r.z * off, f);
  r.car.position.set(r.x, r.y, r.z);
  const nose = r.air ? r.vy / Math.max(20, r.v) * .6 : Math.abs(b.lift - a.lift) > 1 ? 0 : (b.y - a.y) / STEP, bend = lerp(p.bend[i], p.bend[i + 1], f);
  r.skew = r.nose + r.slip;                                // the nose points where they are going, and further round when the tail is out
  r.car.rotation.set(-Math.atan(nose), p.h[i] + turnTo(p.h[i], p.h[i + 1]) * f + r.skew, r.air ? 0 : Math.atan(a.bank));      // up or down hill, sideways in bends, tilted with the road
  // The body leans out of bends and dips under braking, and the brake lights come on.
  u.body.rotation.z = clamp(r.v * r.v * bend / G, -1, 1) * .08; u.body.rotation.x = -clamp(r.push / G, -1, 1) * .06;
  r.braking = r.push < -5 && r.v > 1; u.brake.emissiveIntensity = r.braking ? 3.4 : 2; u.halo.visible = r.braking;
  for (const w of u.wheels) { w.spin.rotation.x = r.at * STEP / .52; if (w.front) w.hub.rotation.y = clamp(bend * 9 - r.slip * 1.1, -.5, .5); }
}

// For replays: everything that is needed to draw a rival, as a short list of numbers, and back.
export const NOTES = 7;                                    // how many numbers that is
export const note = r => [+r.at.toFixed(3), +r.dodge.toFixed(2), +r.skew.toFixed(3), +(r.y || 0).toFixed(2), +r.v.toFixed(1), +r.push.toFixed(1), +r.chasing];
// Put a rival where a replay's note says it was. note() writes them.
export function readNote(r, track, [at, dodge, skew, y, v, push, hot]) { Object.assign(r, { at, dodge, dodgeV: 0, nose: 0, slip: skew, y, v, push, chasing: hot > .5, air: false }); seat(r, track); }
// A replay without notes: they simply drive their medal time.
export function byClock(r, track, secs) {
  let i = r.times[r.i] > secs ? track.start : r.i; while (i < track.S.length - 2 && r.times[i + 1] <= secs) i++;
  const at = Math.min(track.S.length - 2.001, i + clamp((secs - r.times[i]) / Math.max(.001, r.times[i + 1] - r.times[i]), 0, 1));
  Object.assign(r, { at, i, dodge: 0, dodgeV: 0, nose: 0, slip: 0, push: 0, chasing: false, v: secs > 0 && at < track.S.length - 3 ? STEP / Math.max(.01, r.times[i + 1] - r.times[i]) : 0 }); r.y = under(r, track); seat(r, track);
}
