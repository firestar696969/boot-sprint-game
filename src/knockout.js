// Knockout: four cars set off, and whoever is last at checkpoint 2 is out. The same happens at checkpoint 4,
// and the last two race for the line. Win and the next round starts on another track with quicker rivals.
// This file holds the rules and the red signs over the road. main.js does the driving.
import * as THREE from "three";
import { TOUR } from "./places.js";
import { ROAD } from "./track.js";
import { bothSides, label } from "./util.js";

const GATES = [1, 3];                                      // the checkpoints where a car goes out, counting from 0
// How long the quickest rival takes, compared with a very strong lap: about bronze pace in round 1, and then
// 3.5% quicker each round. Somebody who usually needs longer than that gets an easier first round.
const FIRST = 1.3, EASIEST = 1.65, QUICKER = .965;
const BEHIND = [1, 1.012, 1.03];                           // the other two follow this close behind, in a new order each round

// round counts from 1, cut = how many have gone out in this round, id = the track, bag = tracks still to come,
// first = the pace of round 1, over = seconds until the result shows once you are out (0 while you are in).
// usual = how this player's times compare with bronze, or nothing for a new player.
export function newKnockout(rivals, usual) {
  const bronze = Math.max(...rivals.map(r => r.ease)), k = { round: 0, first: Math.min(EASIEST, Math.max(FIRST, (usual || 1.1) * bronze * 1.02)), bag: [], id: "" };
  return nextRound(k);
}
// Every permanent track comes once, in any order, before one comes back. Some are mirrored from round 3,
// at night from round 4 and stormy from round 6.
export function nextRound(k) {
  if (!k.bag.length) k.bag = TOUR.map((_, i) => i + 1).sort(() => Math.random() - .5);
  k.round++; k.cut = k.over = 0; k.won = false; const n = k.bag.pop(), some = (from, chance) => k.round >= from && Math.random() < chance;
  k.id = `tour-${n}${some(3, .5) ? "m" : ""}${some(6, .4) ? "s" : some(4, .4) ? "n" : ""}`; return k;
}
// Give the rivals this round's pace. ease and finishTime are their planned drive (rivals.js), and form speeds that up or slows it down.
export function setPace(k, rivals) {
  const order = [...BEHIND].sort(() => Math.random() - .5), goal = k.first * QUICKER ** (k.round - 1);
  rivals.forEach((r, i) => { r.out = 0; r.form = r.ease / (goal * order[i]); });
}
// Does a car go out at checkpoint n (counting from 0)? And the road sample of the next such gate, or the finish, for a car at sample i.
export const cutsAt = n => GATES.includes(n);
// The next gate where the last car drops out (or the finish), and how many cars are left.
export const gateAhead = (track, i) => GATES.map(n => track.cps[n]).find(at => at > i) ?? track.finish;
export const carsLeft = k => GATES.length + 2 - k.cut;
// Has everyone but one gone through the gate where the next car goes out? Then that one is out: this returns the
// rival, or "you", or null when nobody is out yet. i = the road sample you are at. If you arrive together, you stay in.
export function judge(k, track, i, rivals) {
  const gate = k.cut < GATES.length ? track.cps[GATES[k.cut]] : track.finish, left = rivals.filter(r => !r.out), late = left.filter(r => r.i < gate);
  if (i < gate) return late.length ? null : "you";
  if (late.length > 1) return null;
  k.cut++; const last = late[0] || left.sort((a, b) => a.i - b.i)[0]; last.out = .001; return last;
}

// The red signs that hang under the two gates.
export function makeWarnings(scene) {
  let signs = null;
  return {
    show(track) {
      if (!signs) signs = GATES.map(() => { const s = bothSides(label("LAST CAR OUT", ROAD * 1.5, 1.5, "#c0281f")); s.material.color.setScalar(1.25); scene.add(s); return s; });
      signs.forEach((s, k) => { const { pos, y, t } = track.S[track.cps[GATES[k]]]; s.position.set(pos.x - t.x * .2, y + 6.55, pos.z - t.z * .2); s.rotation.y = Math.atan2(-t.x, -t.z); s.visible = true; });
    },
    hide() { for (const s of signs || []) s.visible = false; }
  };
}
