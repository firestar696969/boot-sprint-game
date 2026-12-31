// Three rival drivers to race against. Before the race starts, each one works out how
// fast it can take every part of the road; during the race it follows that plan.
// The planned finishing times are the gold, silver and bronze medal times.
// To keep races close, a rival eases off a little when far ahead of you and pushes a
// little when far behind. It is at most 6% and fades out near the finish.
import { makeCar } from "./car.js";
import { STEP, tilt } from "./track.js";
import { clamp } from "./util.js";

// top = top speed (m/s), corner = how hard they dare to corner, accel = how fast they speed up.
// Raise these to make the race harder. "body" is only how their car looks.
export const DRIVERS = [
  { name: "Apex Annie",    medal: "Gold",   body: "Arrow",   paint: 0xf2b824, top: 61,   corner: 62, accel: 20,   lane: 3.6 },
  { name: "Dusty Miles",   medal: "Silver", body: "Thumper", paint: 0x9aa7b8, top: 56.5, corner: 50, accel: 16.5,   lane: -3.6 },
  { name: "Backfire Bob", medal: "Bronze", body: "Badger",  paint: 0xc9713f, top: 50,   corner: 40, accel: 13,   lane: 0 }
];

export function makeRivals(scene) {
  return DRIVERS.map(d => { const car = makeCar(d.paint, false, d.body); scene.add(car); return { ...d, car, times: [], i: 0, x: 0, z: 0 }; });
}

export function planRivals(rivals, track) {
  const { S, start, finish } = track;
  for (const r of rivals) {
    // Fastest speed each sample allows, then work backwards so they brake before corners,
    // then forwards so they cannot speed up instantly.
    // On a slippery road they take bends more gently, so storm medals are a little slower.
    const grip = track.biome.slick ? .5 + track.biome.slick / 2 : 1;
    const v = S.map(s => Math.min(r.top, Math.sqrt(r.corner * grip / Math.max(Math.abs(s.curve), 1e-4))));
    for (let i = v.length - 2; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * 22 * STEP));
    v[start] = 0;
    for (let i = start + 1; i < v.length; i++) v[i] = Math.min(v[i], Math.sqrt(v[i - 1] ** 2 + 2 * r.accel * STEP));
    // times[i] = seconds after "GO" when this driver reaches sample i
    r.times = new Array(S.length).fill(0);
    for (let i = start + 1; i < S.length; i++) r.times[i] = r.times[i - 1] + STEP / Math.max(3, (v[i] + v[i - 1]) / 2);
    r.finishTime = r.times[finish];
  }
}

// Move every rival along. dt = time since the last step (0 puts them on the start line).
export function driveRivals(rivals, track, dt, playerI = 0) {
  const { S } = track;
  const progress = (playerI - track.start) / (track.finish - track.start);
  const fade = clamp((.95 - progress) / .15, 0, 1);      // no help either way near the end
  for (const r of rivals) {
    if (dt === 0) { r.clock = 0; r.i = track.start; }
    else {
      const gap = (r.i - playerI) * STEP;                  // metres this rival is ahead of you
      const nudge = Math.sign(gap) * clamp((Math.abs(gap) - 30) / 1500, 0, .06);
      r.clock += dt * (1 - nudge * fade) * (r.form || 1);     // form = a good or bad day in a cup
    }
    seat(r, track);
  }
}
// Put one rival where their own clock says they are. Used by the race and by replays.
export function seat(r, track) {
  const { S } = track, clock = r.clock;
  let i = r.times[r.i] > clock ? track.start : r.i;      // the clock went back: look from the start again
  while (i < S.length - 2 && r.times[i + 1] <= clock) i++;
  r.i = i;
  const a = S[i], b = S[i + 1];
  const f = clamp((clock - r.times[i]) / Math.max(.001, r.times[i + 1] - r.times[i]), 0, 1);
  // Start in their own lane, then drift towards the inside of bends.
  const off = clamp(r.lane * (1 - Math.min(1, clock / 6) * .6) + a.curve * 180, -5.5, 5.5);
  r.x = a.pos.x + (b.pos.x - a.pos.x) * f + a.r.x * off;
  r.z = a.pos.z + (b.pos.z - a.pos.z) * f + a.r.z * off;
  r.car.position.set(r.x, a.y + (b.y - a.y) * f * (b.lift < a.lift ? 0 : 1) + tilt(a, off), r.z);
  r.car.rotation.z = Math.atan(a.bank);                // lean with the banked road
  r.car.rotation.y = Math.atan2(a.t.x, a.t.z);
  for (const w of r.car.userData.wheels) w.spin.rotation.x = clock * 40;
}
