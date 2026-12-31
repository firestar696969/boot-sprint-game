// Three rival drivers to race against. Before the race starts, each one works out how
// fast it can take every part of the road; during the race it follows that plan.
// The planned finishing times are the gold, silver and bronze medal times. In the race itself they
// can also drive at about your own pace (see matchPace), which never changes the medal times.
// To keep races close, a rival eases off a little when far ahead of you and pushes a
// little when far behind. It is at most 6% and fades out near the finish.
import { makeCar, repaint } from "./car.js";
import { STEP, tilt } from "./track.js";
import { clamp, lerp, turnTo } from "./util.js";

// ease = how their planned time compares with a very strong lap (1.07 is 7% slower). Lower it to make
// the medals harder. top = top speed (m/s), corner = how hard they dare to corner, accel = how fast
// they speed up: these decide where on the road they gain and lose time. body, paint, art and second are only how their car looks.
export const DRIVERS = [
  { name: "Apex Annie",    medal: "Gold",   ease: 1.07, body: "Arrow",   paint: 0xf2b824, art: "Flash", second: 0x23262e, top: 61,   corner: 62, accel: 20,   lane: 3.6 },
  { name: "Dusty Miles",   medal: "Silver", ease: 1.18, body: "Thumper", paint: 0x9aa7b8, art: "Stripes", second: 0x27406b, top: 56.5, corner: 50, accel: 16.5,   lane: -3.6 },
  { name: "Backfire Bob", medal: "Bronze", ease: 1.36, body: "Badger",  paint: 0xc9713f, art: "Two-tone", second: 0xf1e6d0, top: 50,   corner: 40, accel: 13,   lane: 0 }
];

export function makeRivals(scene) {
  return DRIVERS.map(d => { const car = makeCar(d.paint, false, d.body); repaint(car, d.paint, d.art, d.second); scene.add(car); car.rotation.order = "YXZ"; return { ...d, car, times: [], i: 0, x: 0, z: 0, dodge: 0 }; });
}

// The time of a very strong lap, in seconds. Test drivers were run on 48 tracks: with good drifts and
// nitro a player averages 57 m/s on straight roads and a little more on twisty ones.
function strongLap({ S, start, finish }) {
  const twisty = S.reduce((sum, s) => sum + Math.min(1, Math.abs(s.curve) / .02), 0) / S.length;
  return (finish - start) * STEP / (53.5 + 17 * twisty);
}

export function planRivals(rivals, track) {
  const { S, start, finish } = track, strong = strongLap(track);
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
    // Stretch or squeeze the whole drive to the medal time.
    const scale = strong * r.ease / r.times[finish], cruise = v.map(a => a / scale);
    r.times = r.times.map(t => t * scale); r.finishTime = r.times[finish];
    planLine(r, track, cruise, grip / scale / scale);
  }
}
// Make the race close for this player. ratio = how their usual finishing time compares with bronze,
// best = their best time here, if any. Bob ends up near their time, Dusty a bit quicker and Annie
// quicker still, but nobody ever drives faster than their medal time.
const AHEAD = { Gold: .955, Silver: .985, Bronze: 1.035 };
export function matchPace(rivals, ratio, best) {
  const bronze = rivals.find(r => r.medal === "Bronze").finishTime, likely = Math.min(ratio * bronze, best ? best * 1.03 : Infinity);
  for (const r of rivals) r.form = Math.min(1, r.finishTime / (likely * AHEAD[r.medal]));
}

// Average each number with its neighbours, n on each side, so nothing changes in a jerk.
const soften = (list, n) => list.map((_, i) => { let sum = 0, k = 0; for (let j = Math.max(0, i - n); j <= Math.min(list.length - 1, i + n); j++) { sum += list[j]; k++; } return sum / k; });
// Decide everything about how a rival looks on the way round, once, before the race. None of it changes
// their times. For every road sample: line = how far across the road, h = which way they travel,
// bend = how tightly that turns, slip = how sideways the car hangs in fast bends, push = speeding up or braking.
function planLine(r, track, v, grip) {
  const { S } = track, N = S.length;
  // Start in their own lane, then drift towards the inside of bends.
  const line = soften(S.map((s, i) => clamp(r.lane * (1 - Math.min(1, r.times[i] / 6) * .6) + s.curve * 180, -5.5, 5.5)), 3);
  // Steer round barriers, on the side they are already nearer to if there is room there.
  for (const hz of track.hazards) {
    const side = line[hz.i] >= hz.off ? 1 : -1, space = 3.2; if (Math.abs(line[hz.i] - hz.off) > space) continue;
    const to = Math.abs(hz.off + side * space) < 6 ? hz.off + side * space : hz.off - side * space;
    for (let j = -30; j <= 22; j++) { const i = hz.i + j; if (i < 0 || i >= N) continue; const near = clamp(1 - (j < 0 ? -j - 3 : j - 3) / (j < 0 ? 27 : 19), 0, 1); line[i] = lerp(line[i], to, near * near * (3 - 2 * near)); }
  }
  const at = S.map((s, i) => [s.pos.x + s.r.x * line[i], s.pos.z + s.r.z * line[i]]);
  const h = at.map((p, i) => { const a = at[Math.min(i, N - 2)], b = at[Math.min(i, N - 2) + 1]; return Math.atan2(b[0] - a[0], b[1] - a[1]); });
  const bend = soften(h.map((a, i) => i ? turnTo(h[i - 1], a) / STEP : 0), 3);
  const slip = soften(bend.map((b, i) => Math.sign(b) * .34 * clamp((v[i] * v[i] * Math.abs(b) / (r.corner * grip) - .62) / .3, 0, 1)), 5);
  const push = soften(v.map((a, i) => i < N - 1 ? (v[i + 1] ** 2 - a * a) / (2 * STEP) : 0), 2);
  // Take-offs: when they leave each ramp and how fast they are going up at that moment.
  const jumps = []; for (let i = 1; i < N - 1; i++) if (S[i].lift - S[i + 1].lift > 1) jumps.push({ at: r.times[i], y: S[i].y, up: (S[i].y - S[i - 1].y) / STEP * v[i] });
  r.plan = { line, h, bend, slip, push, v, jumps, pull: track.biome.gravity || 30 };
}

// Move every rival along. dt = time since the last step (0 puts them on the start line).
export function driveRivals(rivals, track, dt, playerI = 0, player = null) {
  const { S } = track;
  const progress = (playerI - track.start) / (track.finish - track.start);
  const fade = clamp((.95 - progress) / .15, 0, 1);      // no help either way near the end
  // How far across the road the player is, so rivals can make room when someone is right beside them.
  const here = S[playerI], mine = player && { i: playerI, side: (player.x - here.pos.x) * here.r.x + (player.z - here.pos.z) * here.r.z };
  for (const r of rivals) {
    if (dt === 0) { r.clock = 0; r.i = track.start; r.dodge = 0; r.chasing = false; r.out = 0; }
    else if (r.out) {                                      // knocked out (knockout.js): roll to a stop at the side of the road
      const line = r.plan.line[r.i], side = line + r.dodge < 0 ? -6 : 6; r.out += dt; r.chasing = false;
      r.clock += dt * Math.max(0, 1 - r.out / 2.4) * (r.form || 1); r.dodge += (side - line - r.dodge) * Math.min(1, dt * 1.6);
    } else {
      const gap = (r.i - playerI) * STEP;                  // metres this rival is ahead of you
      const nudge = Math.sign(gap) * clamp((Math.abs(gap) - 30) / 1500, 0, .06);
      r.clock += dt * (1 - nudge * fade) * (r.form || 1);     // form = how this drive compares with the plan
      r.chasing = nudge * fade < -.02;                      // working hard to catch you: flames from the exhaust
      let room = 0; const line = r.plan.line[r.i];
      for (const o of player ? [mine, ...rivals] : []) {
        const side = o === mine ? o.side : o.plan.line[o.i] + o.dodge, gap = line + r.dodge - side;
        if (o !== r && Math.abs(r.i - o.i) * STEP < 5.5 && Math.abs(gap) < 2.7) room += (gap < 0 ? -1 : 1) * (2.7 - Math.abs(gap));
      }
      r.dodge = clamp(r.dodge + (room ? room * 5 : -r.dodge * .8) * dt, -6 - line, 6 - line);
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
  const a = S[i], b = S[i + 1], p = r.plan, mix = list => lerp(list[i], list[i + 1], f);
  const f = clamp((clock - r.times[i]) / Math.max(.001, r.times[i + 1] - r.times[i]), 0, 1);
  const off = mix(p.line) + r.dodge, u = r.car.userData;
  r.x = lerp(a.pos.x + a.r.x * off, b.pos.x + b.r.x * off, f);
  r.z = lerp(a.pos.z + a.r.z * off, b.pos.z + b.r.z * off, f);
  r.v = clock > 0 && i < S.length - 2 ? mix(p.v) * (r.out ? Math.max(0, 1 - r.out / 2.4) : 1) : 0; r.slip = mix(p.slip); r.push = r.v ? mix(p.push) : 0;
  // Height: along the road, or through the air after a ramp.
  let y = lerp(a.y, b.lift < a.lift - 1 ? a.y : b.y, f) + tilt(a, off), nose = Math.abs(b.lift - a.lift) > 1 ? 0 : (b.y - a.y) / STEP; r.air = false;
  for (const j of p.jumps) { const t = clock - j.at, fly = j.y + j.up * t - p.pull / 2 * t * t; if (t > 0 && t < 4 && fly > y) { y = fly; nose = (j.up - p.pull * t) / Math.max(20, r.v) * .6; r.air = true; } }
  r.car.position.set(r.x, y, r.z);
  const h = p.h[i] + turnTo(p.h[i], p.h[i + 1]) * f, bend = mix(p.bend);
  r.car.rotation.set(-Math.atan(nose), h + r.slip, r.air ? 0 : Math.atan(a.bank));      // up or down hill, sideways in bends, tilted with the road
  // The body leans out of bends and dips under braking, and the brake lights come on.
  u.body.rotation.z = clamp(r.v * r.v * bend / 42, -1, 1) * .085; u.body.rotation.x = -clamp(r.push / 36, -1, 1) * .065;
  r.braking = r.push < -7; u.brake.emissiveIntensity = r.braking ? 3.4 : 2; u.halo.visible = r.braking;
  for (const w of u.wheels) { w.spin.rotation.x = clock * 40; if (w.front) w.hub.rotation.y = clamp(bend * 9 - r.slip * 1.1, -.5, .5); }
}
