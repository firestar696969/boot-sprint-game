// How the three rivals drive. rivals.js says who they are and how fast they should be; this file does the driving.
//
// Before a race each rival works out a line round the track (wide, in, wide again) and how fast every part of it can be
// taken at their own level. During the race they decide what to do 120 times a second: brake for the next bend, let the
// tail swing out, tuck in behind a car and pull past it, leave room for a car beside them, cover the inside, use nitro on a
// straight, and now and then get a bend wrong, more often with you on their bumper.
//
// They live in road coordinates: how far along the road (at, in road samples), and how far across it (off, metres from the
// middle, positive to the right). So they can never get lost or stuck, whatever the track looks like.
import { PAD, STEP } from "./track.js";
import { clamp, lerp, turnTo } from "./util.js";

const EDGE = 6.5;                 // how far from the middle of the road they go at most, in metres
const ROOM = 2.7;                 // how far apart two cars side by side stay
const LONG = 5.2;                 // closer than this along the road means side by side

/* ---------- before the race ---------- */
// Average each number with its neighbours, n on each side, so nothing changes in a jerk.
export const soften = (list, n) => list.map((_, i) => { let sum = 0, k = 0; for (let j = Math.max(0, i - n); j <= Math.min(list.length - 1, i + n); j++) { sum += list[j]; k++; } return sum / k; });

// The racing line: how far across the road to be at every sample, so that the bends become as gentle as the road allows.
// It works like a springy ruler that is held between the guardrails and pushes itself as straight as it can. That is
// done on every 6th sample, many times over, and the points in between are filled in.
export function racingLine({ S }) {
  const HOP = 6, h = HOP * STEP, n = Math.floor((S.length - 1) / HOP) + 1, wide = 5.2, straighten = 2e-9;
  const curve = soften(S.map(s => s.curve), 3), k = Array.from({ length: n + 4 }, (_, j) => curve[clamp((j - 2) * HOP, 0, S.length - 1)]), x = new Array(n + 4).fill(0);
  // How sharply the racing line bends at point j: the road's own bend, and what moving sideways adds or takes away.
  const bend = j => k[j] + (x[j - 1] - 2 * x[j] + x[j + 1]) / (h * h);
  for (let sweep = 0; sweep < 420; sweep++) for (let j = 2; j < n + 2; j++) {
    const pull = (bend(j - 1) - 2 * bend(j) + bend(j + 1)) / (h * h) + straighten * x[j];
    x[j] = clamp(x[j] - pull * h ** 4 / 6.5, -wide, wide);
  }
  return soften(S.map((_, i) => { const j = i / HOP + 2, a = Math.floor(j), f = j - a; return lerp(x[a], x[Math.min(a + 1, n + 3)], f * f * (3 - 2 * f)); }), 4);
}

// The fastest speed the road allows at every sample, with these limits (m/s and m/s2): how fast each bend can be taken, then
// backwards so there is room to brake for it.
export function allowed({ S, biome }, bends, { top, corner, brake }) {
  const wet = biome.slick || 1;
  const v = S.map((s, i) => Math.min(top, Math.sqrt(corner * wet * (s.patch ? .8 : 1) / Math.max(Math.abs(bends[i]), 1e-4))));
  for (let i = v.length - 2; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * brake * wet * STEP));
  return v;
}
// The same for a real drive from the start: forwards too, because a car can't speed up in an instant.
export function pacing(track, bends, limits) {
  const { S, start } = track, { top, accel } = limits, v = allowed(track, bends, limits);
  v[start] = 0;
  for (let i = start + 1; i < v.length; i++) v[i] = Math.min(v[i], Math.sqrt(v[i - 1] ** 2 + 2 * accel * Math.max(.05, 1 - (v[i - 1] / (top + 3)) ** 1.5) * STEP));
  return v;
}
// Seconds after "GO" when a car at these speeds reaches each sample.
export function timing({ S, start }, v) {
  const times = new Array(S.length).fill(0);
  for (let i = start + 1; i < S.length; i++) times[i] = times[i - 1] + STEP / Math.max(3, (v[i] + v[i - 1]) / 2);
  return times;
}

// Everything about one rival's way round this track that doesn't change during the race. base = the racing line.
// line = how far across the road, h = the direction they travel in, bend = how tightly that turns.
export function planLine(r, track, base) {
  const { S } = track, N = S.length, ease = f => f * f * (3 - 2 * f);
  // Not everybody uses the whole road. From the grid they move over to their line bit by bit.
  const line = base.map((x, i) => lerp(r.lane, clamp(x * r.width + r.habit, -5.6, 5.6), ease(clamp((i - track.start - 4) / 70, 0, 1))));
  // Bend the line so that it passes the point "to" at sample "at", easing in from "before" samples earlier until "after" later.
  const through = (at, to, before, after) => { for (let j = -before; j <= after; j++) { const i = at + j; if (i < 0 || i >= N) continue; line[i] = lerp(line[i], to, ease(clamp(1 - (j < 0 ? -j - 3 : j - 3) / ((j < 0 ? before : after) - 3), 0, 1))); } };
  // Over the boost pads that are nearly on the way.
  for (const pad of track.pads) { const s = S[pad.i], off = (pad.x - s.pos.x) * s.r.x + (pad.z - s.pos.z) * s.r.z; if (Math.abs(off - line[pad.i]) < r.pads) through(pad.i, off, 34, 26); }
  // Round the barriers, on the side they are already nearer to if there is room there.
  for (const hz of track.hazards) {
    const side = line[hz.i] >= hz.off ? 1 : -1, space = 3.2; if (Math.abs(line[hz.i] - hz.off) > space) continue;
    through(hz.i, Math.abs(hz.off + side * space) < 6 ? hz.off + side * space : hz.off - side * space, 34, 24);
  }
  const at = S.map((s, i) => [s.pos.x + s.r.x * line[i], s.pos.z + s.r.z * line[i]]);
  const h = at.map((_, i) => { const a = at[Math.min(i, N - 2)], b = at[Math.min(i, N - 2) + 1]; return Math.atan2(b[0] - a[0], b[1] - a[1]); });
  r.plan = { line, h, bend: soften(h.map((a, i) => i ? turnTo(h[i - 1], a) / STEP : 0), 4), pull: track.biome.gravity || 30 };
  r.run = null;
}
// How they drive when the whole race should take them "goal" seconds. A slower driver brakes earlier and is more careful in
// the bends and on the gas, but is nearly as quick on the straights. level = how much of the car they dare to use.
function pace(r, track, goal) {
  // What a driver of quality q (1 is good) can do: top speed, cornering, braking and accelerating.
  const limits = q => ({ top: Math.min(60, 57 * q ** .3), corner: 26 * q, brake: 15 * q ** .6, accel: 15.5 * q ** .25 });
  let lo = .08, hi = 2.6, v, times; const bends = soften(r.plan.bend, 3);
  for (let k = 0; k < 13; k++) { const q = Math.sqrt(lo * hi); v = pacing(track, bends, limits(q)); times = timing(track, v); if (times[track.finish] > goal) lo = q; else hi = q; }
  const level = Math.sqrt(lo * hi), off = goal / times[track.finish];
  r.run = { goal, v, times: times.map(t => t * off), ...limits(level), grip: 26 * level * (track.biome.slick || 1) };
}

/* ---------- during the race ---------- */
// Read a list with a number for every road sample at a place between two samples.
const read = (list, at) => { const i = clamp(Math.floor(at), 0, list.length - 2); return lerp(list[i], list[i + 1], at - i); };
// True once in a while: p is how often (0 to 1).
const chance = p => Math.random() < p;

// Put a rival on the road at sample "at", standing on the grid or already on the move.
export function setOff(r, track, at = track.start, rolling = false) {
  ready(r, track);
  Object.assign(r, { at, i: Math.floor(at), dodge: 0, dodgeV: 0, v: rolling ? read(r.run.v, at) : 0, slip: 0, slipV: 0, nose: 0, push: 0, y: null, vy: 0, air: false, out: 0, goal: read(r.run.times, at),
    late: rolling ? 0 : r.asleep * Math.random(), tank: .3, nitro: 0, tow: 0, oops: 0, wide: 0, pass: null, cover: 0, sliding: 0, feint: 0, chasing: false, braking: false });
}
// The drive has to fit the pace asked for (form), which the cups, the knockout and the marathon set just before a race.
function ready(r, track) {
  const goal = r.finishTime / (r.form || 1); if (r.run && Math.abs(r.run.goal - goal) < .01) return;
  const lag = r.run ? clamp(r.goal - read(r.run.times, r.at), -1.5, 1.5) : 0; pace(r, track, goal); r.goal = read(r.run.times, r.at) + lag;       // changed during the race: carry on from here at the new pace
}

// One step for one rival. cars = every car on the road, as { at, off, v } with who = the rival, or "you".
export function raceStep(r, cars, track, dt) {
  ready(r, track);
  const { S } = track, { plan, run } = r, line = read(plan.line, r.at), off = line + r.dodge, bendAt = secs => read(plan.bend, Math.min(S.length - 2, r.at + r.v * secs / STEP));
  const me = cars.find(c => c.who === "you"), behindMe = me ? (r.at - me.at) * STEP : 0;       // metres ahead of you

  // Their own clock. To keep the race close it runs a little slower far ahead of you and faster far behind, 13% at most, and not near the end.
  const fade = clamp((.95 - (Math.max(r.at, me?.at || 0) - track.start) / (track.finish - track.start)) / .15, 0, 1);
  r.goal += dt * (1 - Math.sign(behindMe) * clamp((Math.abs(behindMe) - 15) / 600, 0, .13) * fade);
  if (r.late > 0) { r.late -= dt; return; }                // still reacting to the lights
  const lag = r.goal - read(run.times, r.at);              // seconds behind that clock (minus = ahead of it)

  /* How fast: what the road ahead allows, a little more when late and a little less when early. */
  let want = read(run.v, Math.min(S.length - 2, r.at + 1 + r.v * .12 / STEP)) * (1 + clamp(lag * .04, -.08, .07)), aim = 0;

  /* The cars around them. aim = how far off their usual line they want to be. */
  const here = o => (o.at - r.at) * STEP; let front = null, gap = 99, squeezed = false; r.tow = 0;
  for (const o of cars) {
    if (o.who === r) continue; const g = here(o), side = o.off - off; if (g < -20 || g > 45) continue;
    if (g > 3 && g < 20 && Math.abs(side) < 1.9 && r.v > 28 && o.v > 24) r.tow = 1;                                             // slipstream
    if (g > 0 && g < gap && Math.abs(side + (o.side || 0) * .3) < 2.4) { gap = g; front = o; }
  }
  // Somebody slower in the way: choose a side to go past and stick to it.
  if (r.pass && ((r.pass.time -= dt) < 0 || here(r.pass.who) < -LONG || here(r.pass.who) > 50)) r.pass = null;
  const closing = front ? want - front.v : 0;
  if (front && !r.pass && !r.oops && closing > .4 && gap < 9 + closing * 1.8 + r.v * .12) {
    const cost = to => Math.abs(to) > EDGE ? 99 : Math.abs(to - read(plan.line, r.at + r.v * .8 / STEP)) * .6 + Math.abs(to - off) * .4
      + cars.reduce((n, o) => n + (o.who !== r && o !== front && Math.abs(here(o)) < 16 && Math.abs(o.off - to) < ROOM ? 8 : 0), 0)
      + track.hazards.reduce((n, z) => n + (!z.hit && z.i > r.at && (z.i - r.at) * STEP < r.v * 1.6 && Math.abs(z.off - to) < 3 ? 9 : 0), 0);
    const [left, right] = [-1, 1].map(s => ({ s, cost: cost(front.off + s * ROOM) })), best = left.cost < right.cost ? left : right;
    if (best.cost < 8) r.pass = { who: front, s: best.s, time: 3.5 };
  }
  if (r.pass) { const o = cars.find(c => c.who === r.pass.who.who); if (o) { r.pass.who = o; aim = clamp(o.off + r.pass.s * ROOM, -EDGE, EDGE) - line; } }
  // No way past yet: fall in behind.
  if (front && gap < LONG + 1.5 + Math.max(0, r.v - front.v) * .7) want = Math.min(want, Math.max(0, front.v + (gap - LONG - .6) * 1.6));
  // Covering the inside: somebody quicker is coming up on one side, so move over once, a little and early. Never when they are already beside.
  r.cover -= dt;
  if (me && !r.pass && behindMe > 8 && behindMe < 24 && me.v > r.v + .5 && Math.abs(me.off - off) > .8 && r.cover < -3.5 && Math.abs(bendAt(.8)) < .006) r.cover = chance(r.guard) ? 1.3 : -1;
  if (r.cover > 0 && me && behindMe > LONG + 1.5) aim = clamp(me.off - line, r.dodge - 2, r.dodge + 2) * .8;

  /* A bend. The tail starts to swing out just before it, and the other way first if the driver likes to show off. */
  const near = bendAt(.38), pull = r.v * r.v * Math.abs(near) / run.grip, way = Math.sign(near), fast = clamp((r.v - 17) / 14, 0, 1);
  if (!r.sliding && pull > .8 && Math.abs(near) > r.brave && fast > .2 && !r.air) {
    r.sliding = way; if (!r.oops && chance(r.slips * (behindMe > 0 && behindMe < 14 ? 2.5 : 1))) { r.oops = 1.2; r.wide = way; }        // too fast into it: wide and slow
  } else if (r.sliding && (pull < .5 || Math.abs(near) < r.brave * .6 || way !== r.sliding)) r.sliding = 0;
  const far = bendAt(.95); r.feint = r.flick && !r.sliding && r.v * r.v * Math.abs(far) / run.grip > .95 && Math.abs(near) < .004 ? -Math.sign(far) * .13 : 0;
  const tail = r.sliding ? r.sliding * r.slide * fast * clamp(pull, .75, 1.1) * (r.oops ? 1.25 : 1) : r.feint;
  r.slipV += ((r.air ? r.slip : tail) - r.slip) * 24 * dt - r.slipV * 6.4 * dt; r.slip += r.slipV * dt;      // a weight on a spring, so it swings out, a touch too far, and settles
  if (r.oops > 0) { r.oops = Math.max(0, r.oops - dt); aim = -r.wide * 3.4; want *= .86; }

  /* Nitro, earned by sliding like yours. It is saved for a straight, to attack, to get away from you or to catch up. */
  if (Math.abs(r.slip) > .12) r.tank = Math.min(1, r.tank + dt * .2);
  if (r.nitro > 0) r.nitro -= dt;
  else if (r.tank > .5 && r.v > 25 && r.at < track.finish && !r.oops && lag > -.6 && [.2, .7, 1.2, 1.7].every(t => Math.abs(bendAt(t)) < .005) && (lag > .25 || (me && Math.abs(behindMe) < 40)) && chance(dt * 1.6)) { r.nitro = 1.1; r.tank -= .5; }
  r.chasing = r.nitro > 0; if (r.chasing) want = want * 1.03 + 5; if (r.tow) want += 2.5;
  for (const pad of track.pads) if (Math.abs(pad.i - r.at) < 1.2 && Math.hypot(pad.x - r.x, pad.z - r.z) < PAD && r.nitro < .5) r.nitro = .6;

  /* Room for the others. Whoever is beside them keeps their space, so the line has to give way. */
  let to = clamp(line + aim, -EDGE, EDGE);
  for (const o of cars) {
    if (o.who === r || Math.abs(here(o)) > LONG + 1) continue; const side = off < o.off || (off === o.off && r.lane < 0) ? -1 : 1, edge = o.off + side * ROOM;
    if (side < 0 ? to > edge : to < edge) { to = edge; if (Math.abs(to) > EDGE) squeezed = true; }
  }
  for (const z of track.hazards) if (!z.hit && z.i > r.at - 1 && (z.i - r.at) * STEP < Math.max(16, r.v * .9) && Math.abs(to - z.off) < 3) { const side = Math.abs(off - z.off) > 1 ? Math.sign(off - z.off) : z.off > 0 ? -1 : 1; to = Math.abs(z.off + side * 3.1) < EDGE + .3 ? z.off + side * 3.1 : z.off - side * 3.1; }
  to = clamp(to, -EDGE, EDGE); if (squeezed) want -= 3;
  if (r.out) { r.out += dt; to = off < 0 ? -EDGE : EDGE; want = Math.max(0, r.v - 1.7); r.sliding = 0; }      // knocked out (knockout.js): roll to a stop at the side

  /* Across the road: quick enough to dodge, but a car this heavy can't jump sideways. */
  const quick = r.air || r.v < 4 ? 0 : 1; r.dodgeV += clamp((to - line - r.dodge) * 5 - r.dodgeV * 4.2, -15, 15) * dt * quick; r.dodge += r.dodgeV * dt * (r.v < 4 ? r.v / 4 : 1);
  const over = line + r.dodge - clamp(line + r.dodge, -EDGE - .6, EDGE + .6); if (over) { r.dodge -= over; if (r.dodgeV * over > 0) r.dodgeV = 0; }

  r.nose += (Math.atan2(r.dodgeV, Math.max(12, r.v)) - r.nose) * Math.min(1, dt * 9);        // the car points where it is going, a moment later

  /* Along the road. After the finish they brake to a stop. */
  if (r.at > track.finish) want = Math.min(want, Math.sqrt(Math.max(0, (S.length - 5 - r.at) * STEP * 2 * 17)));
  const most = run.accel * 1.1 * Math.max(.08, 1 - (r.v / (run.top + 4)) ** 1.5) + (r.nitro > 0 ? 9 : 0) + (r.tow ? 3 : 0);
  const push = r.air ? 0 : clamp((want - r.v) * 8, r.at > track.finish ? -26 : -20, most); r.push += (push - r.push) * Math.min(1, dt * 18);
  r.v = Math.max(0, r.v + push * dt);
  r.at = Math.min(S.length - 2.001, r.at + r.v * dt / (STEP * Math.max(.6, 1 - off * S[r.i].curve))); r.i = Math.floor(r.at);     // the inside of a bend is shorter
}

// A rival hits a barrier: slower, and thrown off line for a moment. keep = the share of its speed it has left.
export function clip(r, keep) { r.v *= keep; r.slipV += (Math.random() < .5 ? -1 : 1) * 2.2; r.nitro = 0; r.oops = Math.max(r.oops, .3); }

// Two cars touch, or don't: each is as long as a car, so it is checked as a pair of circles at the front and the back.
// a and b are { x, z, h }. Returns the direction from b to a and how far they overlap, or null.
export function touching(a, b) {
  let hit = null; const dx = a.x - b.x, dz = a.z - b.z; if (dx * dx + dz * dz > 25) return null;
  for (const p of [1.15, -1.15]) for (const q of [1.15, -1.15]) {
    const x = dx + Math.sin(a.h) * p - Math.sin(b.h) * q, z = dz + Math.cos(a.h) * p - Math.cos(b.h) * q, d = Math.hypot(x, z), deep = 2 - d;
    if (deep > 0 && (!hit || deep > hit.deep) && d > .01) hit = { nx: x / d, nz: z / d, deep };
  }
  return hit;
}
// A rival is pushed: (jx, jz) = the change of its speed in m/s, (px, pz) = how far it is moved at once.
export function shove(r, track, jx, jz, px, pz) {
  const s = track.S[r.i]; r.v = Math.max(0, r.v + jx * s.t.x + jz * s.t.z); r.dodgeV += jx * s.r.x + jz * s.r.z;
  const some = v => clamp(v, -.05, .05);                   // moved apart over a few steps, so nobody jumps
  r.dodge += some(px * s.r.x + pz * s.r.z); r.at = clamp(r.at + some(px * s.t.x + pz * s.t.z) / STEP, 0, track.S.length - 2.001);
}
