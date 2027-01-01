// Replays: the race you just drove, played back and filmed the way racing is shown on television.
// It also holds the free camera, which is what photo mode uses.
//
// Two things are played back. "path" is where the car was, 20 times a second (the same list the
// ghost uses). "tape" has the rest for the same moments: drifting, boost, steering and springs.
import * as THREE from "three";
import { ROAD, STEP, tilt } from "./track.js";
import { NOTES, note } from "./rivals.js";
import { clamp, lerp, turnTo } from "./util.js";

const RATE = 20;                                        // saved moments a second
export const SHOTS = ["TV", "Chase", "Low", "Above", "Free"];
// The order the TV director uses its cameras in.
const CUTS = ["roadside", "low", "roadside", "above", "front", "roadside", "chase", "circle"];

// One saved moment of a race, as a list of numbers. pose() below reads it back.
export const tapeRow = (P, sus, rivals) => [P.i, +P.drifting, +(P.boost > 0), +P.air, P.steer, P.charge, P.lead, sus.roll, sus.pitch, sus.y, ...rivals.flatMap(note)];
const RIVALS_FROM = 10;                                 // where the rivals start in that list (NOTES numbers each, see note() in rivals.js)

// A smooth curve through four saved points, so the car does not look as if it turns in tiny steps.
const curve = (a, b, c, d, f) => b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));

// The player for replays. It moves the car along the saved path and the camera around it.
export function makeReplay(camera) {
  let track = null, path = [], tape = null, hits = [], at = 0, i = 0, wait = 0;
  let cut = 0, kind = "low", left = 0, yaw = 0, spin = 0, spotAt = 0;
  const spot = new THREE.Vector3(), aim = new THREE.Vector3();
  // The road sample closest to a saved point, looking only between two sample numbers.
  function nearest(p, from, to) {
    let best = Math.max(0, from), gap = Infinity;
    for (let k = best; k <= Math.min(track.n, to); k++) { const s = track.S[k].pos, d = (s.x - p[0]) ** 2 + (s.z - p[2]) ** 2; if (d < gap) { gap = d; best = k; } }
    return best;
  }
  // How far to the side of the road's middle something is, near the car's part of the road.
  const across = (at, i = at.i) => { const s = track.S[i]; return (at.x - s.pos.x) * s.r.x + (at.z - s.pos.z) * s.r.z; };
  // Cameras that ride along stay between the guardrails and above the road.
  function keepIn(P) {
    const c = camera.position, j = nearest([c.x, 0, c.z], P.i - 10, P.i + 10), s = track.S[j], off = across(c, j), over = off - clamp(off, -ROAD - .3, ROAD + .3);
    c.x -= s.r.x * over; c.z -= s.r.z * over; c.y = Math.max(c.y, s.y + tilt(s, off) + .5);
  }
  // The director: keep a camera for a few seconds, then cut to the next one.
  function direct(P, speed, dt) {
    left -= dt; const gone = kind === "roadside" && P.i > spotAt && Math.hypot(spot.x - P.x, spot.z - P.z) > 46;
    if (left > 0 && !gone) return kind;
    const tunnelBy = far => track.S.slice(P.i, P.i + far).some(s => s.tunnel);
    kind = CUTS[cut++ % CUTS.length]; left = 4.2 + (cut * 7 % 5) * .4; yaw = P.h;
    if (kind === "roadside") {                            // pick a place beside the road a little way ahead
      const first = P.i + Math.round(clamp(speed * 1.5, 24, 88) / STEP), like = cut % 4 < 2 ? 1 : -1;
      let j = 0, side = 0;                                 // try a few places on both sides until one has a clear view
      for (let k = 0; k < 24 && !side; k++) { const at = first + (k >> 1) * 2, on = k % 2 ? -like : like; if (!track.beside.some(([n, who, room]) => who === on && Math.abs(n - at) <= room) && !track.S.slice(Math.max(0, at - 30), at + 4).some(s => s.lift)) { j = at; side = on; } }
      if (!side || j > track.n - 3 || tunnelBy(j - P.i + 14)) kind = "low";
      else { const s = track.S[j], off = side * (ROAD + 2.6); spot.set(s.pos.x + s.r.x * off, s.pos.y + tilt(s, off) + 1.8 + (cut % 3) * .9, s.pos.z + s.r.z * off); spotAt = j; left = 7; }
    } else if ((kind === "above" || kind === "circle") && tunnelBy(160)) kind = "chase";
    return kind;
  }
  return {
    shot: "TV", speed: 1, paused: false,
    free: { yaw: .7, up: .22, far: 8.5 },                // the free camera: angle, height and distance
    get time() { return at; }, get length() { return Math.max(0, (path.length - 2) / RATE); },
    // race = { track, path, tape, hits }. hits = barriers knocked over, as { at, hz, fly }.
    load(race) { ({ track, path, tape = null, hits = [] } = race); cut = 0; this.seek(0); },
    // Film a car that is driving right now instead of a saved race (watching a friend).
    follow(road, P) { track = road; cut = 0; left = 0; yaw = P.h; },
    seek(t) {
      at = clamp(t, 0, this.length); wait = 0; left = 0;
      const k = Math.floor(at * RATE); i = tape ? tape[k][0] : nearest(path[k], 0, track.n);
    },
    // Move on by dt seconds. Returns true when it has gone back to the start.
    play(dt) {
      if (this.paused) return false;
      if (at >= this.length) { if ((wait += dt) < 1.4) return false; this.seek(0); return true; }
      at = Math.min(this.length, at + dt * this.speed); return false;
    },
    // Put the car and its springs where they were. Returns a list of numbers for each rival (see note() in rivals.js), or null if not known.
    pose(P, sus) {
      const k = Math.min(path.length - 2, Math.floor(at * RATE)), f = clamp(at * RATE - k, 0, 1);
      const point = n => path[clamp(n, 0, path.length - 1)], [a, b, c, d] = [k - 1, k, k + 1, k + 2].map(point);
      const moved = Math.hypot(c[0] - b[0], c[2] - b[2]) > 12;    // put back on the road by hand (R): jump, don't slide
      P.x = moved ? b[0] : curve(a[0], b[0], c[0], d[0], f); P.z = moved ? b[2] : curve(a[2], b[2], c[2], d[2], f); P.y = moved ? b[1] : lerp(b[1], c[1], f);
      P.h = b[3] + turnTo(b[3], c[3]) * f;
      P.flair = P.slack = 0;                               // the saved heading already has a drift's extra angle in it
      const go = at >= this.length || moved ? 0 : RATE; P.vx = (c[0] - b[0]) * go; P.vz = (c[2] - b[2]) * go; P.vy = (c[1] - b[1]) * go;
      if (!tape) { P.i = i = nearest(b, i - 2, i + 12); P.drifting = P.air = false; P.boost = P.steer = P.charge = 0; return null; }
      const m = tape[k], n = tape[k + 1] || m, mix = q => lerp(m[q], n[q], f);
      P.i = m[0]; P.drifting = !!m[1]; P.boost = m[2]; P.air = !!m[3]; P.steer = mix(4); P.charge = m[5]; P.lead = mix(6);
      sus.roll = mix(7); sus.pitch = mix(8); sus.y = mix(9);
      const all = m.slice(RIVALS_FROM).map((_, q) => mix(RIVALS_FROM + q)); return Array.from({ length: all.length / NOTES }, (_, k) => all.slice(k * NOTES, (k + 1) * NOTES));
    },
    // Barriers hit up to this moment.
    hitsSoFar: () => hits.filter(h => h.at <= at),
    // Aim the camera at the car (P) for this frame.
    film(P, dt) {
      const speed = Math.hypot(P.vx, P.vz), tall = camera.aspect < 1 ? 1.35 : 1;
      yaw += turnTo(yaw, P.h) * (1 - Math.exp(-7 * dt)); spin += dt * .3;
      const from = (angle, far, up) => camera.position.set(P.x + Math.sin(angle) * far * tall, P.y + up, P.z + Math.cos(angle) * far * tall);
      let see = 50; aim.set(P.x, P.y + .8, P.z);          // see = how wide the view is, in degrees
      const shot = this.shot === "TV" ? direct(P, speed, dt) : this.shot.toLowerCase();
      if (shot === "roadside") {                          // stands beside the road and turns to follow, zooming in from afar
        camera.position.copy(spot); see = clamp(Math.atan(5.5 * tall / Math.max(4, spot.distanceTo(aim))) * 115, 12, 62);
      } else if (shot === "chase") { from(yaw + Math.PI, 7.4, 2.7); aim.y += .5; see = 62; }
      else if (shot === "low") { from(yaw + Math.PI * (across(P) > 0 ? 1.2 : .8), 5, .75); aim.x += Math.sin(P.h) * 3; aim.z += Math.cos(P.h) * 3; see = 66; }
      else if (shot === "front") { from(yaw + .35, 6.4, 1.3); see = 56; }
      else if (shot === "above") { from(yaw + Math.PI * .85, 19, 15); see = 44; }
      else if (shot === "circle") { from(spin, 9.5, 2.6); see = 52; }
      else {                                              // free: moved about by the player
        const { yaw: turn, up, far } = this.free, flat = Math.cos(up) * far;
        camera.position.set(P.x + Math.sin(turn) * flat, P.y + .7 + Math.sin(up) * far, P.z + Math.cos(turn) * flat);
      }
      if (["chase", "low", "front", "circle"].includes(shot)) keepIn(P);
      camera.lookAt(aim); camera.fov = see; camera.updateProjectionMatrix();
    }
  };
}
