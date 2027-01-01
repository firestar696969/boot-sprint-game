// Friends' cars arrive as messages, five to eight a second. This moves them smoothly in between, so that they never go in little jumps.
// There are two ways. While you race, glide() guesses ahead, so a friend is drawn about where they really are. While you watch somebody,
// recall() shows everything a quarter of a second late instead. Then the next message is nearly always there already, nothing has to be
// guessed, and it looks as smooth as your own car. Nothing in here draws or knows about the game, so it can be tested on its own.
import { clamp, lerp, turnTo } from "./util.js";

const EASE = 9;                                            // glide(): higher follows the messages more closely, lower is smoother
const LATE = 270;                                          // recall(): how far behind it shows things, in milliseconds
const KEEP = 8;                                            // how many messages are remembered

// Messages are sent at an even pace but arrive unevenly. sent = the sender's own clock when it left, seen = ours when it arrived. The quickest
// one shows how far the two clocks are apart, and from then on each message counts from when it was sent. Returns that time on our clock.
export function timed(u, sent, seen) {
  if (sent === undefined) return seen;
  const apart = seen - sent; if (u.apart === undefined || Math.abs(apart - u.apart) > 2000) u.apart = apart;
  u.apart = Math.min(apart, u.apart + .2);                 // (creeping up a little, in case the way really became longer)
  return Math.max(sent + u.apart, (u.trail?.at(-1)?.when ?? -Infinity) + 1);
}
// Remember a message once. u = what is known about this car, news = [x, y, z, h, vx, vz, ...], when = its time.
// From one message to the next it works out how fast the car turns and climbs.
function hear(u, news, seen, sent) {
  if (u.seen === seen) return; u.seen = seen;
  const when = timed(u, sent, seen), [x, y, z, h, vx, vz] = news, trail = u.trail ||= [], was = trail.at(-1), gap = was ? (when - was.when) / 1000 : 0;
  const fine = gap > .03 && gap < .7, far = was && Math.hypot(x - was.x, z - was.z) > 30 + gap * 90;      // far = put back on the road, or a new race
  if (was && (far || gap > 2)) trail.length = 0;
  trail.push({ when, x, y, z, h, vx, vz, turning: fine && !far ? clamp(turnTo(was.h, h) / gap, -2.5, 2.5) : 0, climbing: fine && !far ? clamp((y - was.y) / gap, -20, 20) : 0 });
  if (trail.length > KEEP) trail.shift();
}
// Carry on from a message for "age" seconds: the way it was going, round the same bend and up the same hill.
function onward(m, age) {
  const bend = m.turning * age, way = (turn, sin = Math.sin(turn), cos = Math.cos(turn)) => [m.vx * cos + m.vz * sin, m.vz * cos - m.vx * sin], [mx, mz] = way(bend / 2);
  return { x: m.x + mx * age, y: m.y + m.climbing * age, z: m.z + mz * age, h: m.h + bend, going: way(bend) };
}

// Guess where the car is now, and ease it towards that. at = where it is drawn and u.h = how it faces (both changed here),
// u.going = its speed. Returns nothing.
export function glide(u, news, seen, sent, at, dt, now) {
  hear(u, news, seen, sent);
  const m = u.trail.at(-1), age = clamp((now - m.when) / 1000, 0, .45), to = onward(m, age); u.going = to.going;
  const jump = Math.hypot(to.x - at.x, to.z - at.z) > 20, k = jump ? 1 : 1 - Math.exp(-EASE * dt);      // far off: go there at once
  if (!jump && age < .45) { at.x += to.going[0] * dt; at.y += m.climbing * dt; at.z += to.going[1] * dt; u.h += m.turning * dt; }
  at.x = lerp(at.x, to.x, k); at.y = lerp(at.y, to.y, k); at.z = lerp(at.z, to.z, k); u.h += turnTo(u.h, to.h) * k;
}

// Show the car as it was LATE milliseconds ago, on a smooth curve through the messages around that moment.
export function recall(u, news, seen, sent, at, dt, now) {
  hear(u, news, seen, sent);
  const t = now - LATE, l = u.trail; let k = l.length - 1; while (k > 0 && l[k].when > t) k--;
  const a = l[k], b = l[k + 1]; let to;
  if (!b) to = onward(a, clamp((t - a.when) / 1000, 0, .45));      // the next one is not here yet
  else {
    const T = (b.when - a.when) / 1000, f = clamp((t - a.when) / 1000 / T, 0, 1), f2 = f * f, f3 = f2 * f;
    // A curve that leaves a at a's speed and reaches b at b's speed.
    const curve = (p, v, q, w) => (2 * f3 - 3 * f2 + 1) * p + (f3 - 2 * f2 + f) * T * v + (3 * f2 - 2 * f3) * q + (f3 - f2) * T * w;
    const c = l[k + 2], rise = c ? (b.climbing + c.climbing) / 2 : b.climbing, spin = c ? (b.turning + c.turning) / 2 : b.turning;
    to = {
      x: curve(a.x, a.vx, b.x, b.vx), y: curve(a.y, (a.climbing + b.climbing) / 2, b.y, rise), z: curve(a.z, a.vz, b.z, b.vz),
      h: curve(a.h, (a.turning + b.turning) / 2, a.h + turnTo(a.h, b.h), spin), going: [lerp(a.vx, b.vx, f), lerp(a.vz, b.vz, f)]
    };
  }
  // Ease into it: after a late message, and when switching over from glide().
  const off = Math.hypot(to.x - at.x - to.going[0] * dt, to.z - at.z - to.going[1] * dt), s = off > 20 ? 1 : 1 - Math.exp(-20 * dt); u.going = to.going;
  if (s < 1) { at.x += to.going[0] * dt; at.z += to.going[1] * dt; }
  at.x = lerp(at.x, to.x, s); at.y = lerp(at.y, to.y, s); at.z = lerp(at.z, to.z, s); u.h += turnTo(u.h, to.h) * s;
}
