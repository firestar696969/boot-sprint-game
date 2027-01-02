// The road of a new daily track (and of a random track). The permanent tracks wander: each bend is a
// new random nudge, so one road feels much like the next. These are put together from stretches
// instead (a long sweeper, a set of S bends, a climb), and each day has one character that decides
// which stretches turn up most.
//
// IMPORTANT: once a day has been raced, its road must never change, or saved times and shared links
// point at another road. To change how roads are made, add a second version of this that starts on a
// later date (see NEW_ROADS in places.js).
import * as THREE from "three";
import { clamp } from "./util.js";

// The characters a day can have. gap = metres between the points of the road, tight, ease, ramps and
// tunnels are as in LAYOUTS (places.js), low/high = the lowest and highest the road goes,
// long = about how many metres it runs, mix = how often each stretch is picked.
export const STYLES = {
  fast:      { label: "fast road",      gap: 76, tight: 80, ease: 10, ramps: 4, tunnels: 2, low: -10, high: 24, long: 2500,
               mix: { sweeper: 4, straight: 3, double: 2, crest: 1, esses: 1 } },
  flowing:   { label: "flowing road",   gap: 68, tight: 64, ease: 9,  ramps: 5, tunnels: 1, low: -12, high: 28, long: 2350,
               mix: { sweeper: 3, esses: 3, double: 2, crest: 2, straight: 1 } },
  technical: { label: "technical road", gap: 60, tight: 54, ease: 8,  ramps: 3, tunnels: 1, low: -10, high: 20, long: 2150,
               mix: { esses: 3, switchback: 2, double: 2, straight: 2, sweeper: 1 } },
  mountain:  { label: "mountain road",  gap: 64, tight: 58, ease: 8,  ramps: 4, tunnels: 2, low: -12, high: 32, long: 2250,
               mix: { switchback: 3, climb: 2, drop: 2, crest: 2, sweeper: 2 } }
};
// Which characters suit which place. A name listed twice comes up twice as often.
const SUITS = {
  woods: ["flowing", "flowing", "technical", "fast"], coast: ["fast", "fast", "flowing", "technical"], desert: ["fast", "fast", "flowing", "mountain"],
  highlands: ["mountain", "mountain", "technical", "flowing"], city: ["technical", "technical", "fast", "flowing"], blossom: ["flowing", "flowing", "technical", "mountain"],
  volcano: ["mountain", "mountain", "fast", "technical"], moon: ["fast", "mountain", "flowing", "flowing"], jungle: ["technical", "flowing", "mountain", "mountain"]
};
export const styleFor = (place, R) => { const list = SUITS[place] || Object.keys(STYLES); return list[Math.floor(R() * list.length)]; };

const LIMIT = 1.3;                          // how far sideways the road may head: under a quarter turn, so it cannot cross itself
const BUSY = ["esses", "switchback"];       // after one of these comes an easier stretch
const EASY = ["straight", "sweeper", "crest", "climb", "drop"];

// The points of the road. R = the track's random numbers, S = one of STYLES.
export function planRoad(R, S) {
  const V = THREE.Vector3, pts = [new V(0, 0, -60), new V(0, 0, 0), new V(0, 0, 70)], p = pts[2].clone();
  let h = 0, y = 0, run = 0, last = "straight";
  // One more point: turn by "turn" and rise by "rise".
  const go = (turn = 0, rise = 0) => {
    h = clamp(h + turn + (R() - .5) * .08, -LIMIT, LIMIT); y = clamp(y + rise + (R() - .5) * 3, S.low, S.high);
    p.x += Math.sin(h) * S.gap; p.z += Math.cos(h) * S.gap; p.y = y; pts.push(p.clone()); run += S.gap;
  };
  const times = (n, turn, rise = 0) => { for (let i = 0; i < n; i++) go(turn, rise); };
  // Which way to turn: back towards straight ahead if the road already heads well to one side.
  const side = () => Math.abs(h) > .35 ? -Math.sign(h) : R() < .5 ? -1 : 1;
  const STRETCH = {
    straight: () => times(3 + Math.floor(R() * 2), 0),
    sweeper: () => { const n = 4 + Math.floor(R() * 2), s = side(); times(n, s * (1.2 + R() * .9) / n); },        // one long bend
    double: () => { const s = side(); times(2, s * .45); times(2, 0); times(2, s * .4); },                        // two bends the same way
    esses: () => { const a = .55 + R() * .3, n = 4 + Math.floor(R() * 3); let s = side(); go(s * a / 2); for (let i = 0; i < n; i++) { s = -s; go(s * a); } },
    switchback: () => { const s = side(); times(2, (s * 1.25 - h) / 2, 2); go(); times(3, -s * .84, 2); go(); },  // out wide one way, then back the other
    crest: () => { const up = 8 + R() * 4; [up * .6, up, 0, -up, -up * .6].forEach(r => go(0, r)); },            // up and over
    climb: () => times(4, side() * .16, 8),
    drop: () => times(4, side() * .16, -8)
  };
  const pick = () => {
    const list = Object.entries(S.mix).filter(([name]) => name !== last && (!BUSY.includes(last) || EASY.includes(name))
      && (name !== "climb" || y < S.high - 16) && (name !== "drop" || y > S.low + 16));       // no climbing at the top, no drop at the bottom
    let left = R() * list.reduce((sum, [, w]) => sum + w, 0);
    return (list.find(([, w]) => (left -= w) < 0) || ["sweeper"])[0];
  };
  times(2, 0);                              // room to get going
  while (run < S.long) { last = pick(); STRETCH[last](); }
  times(2, 0);                              // a run to the line
  for (let i = 0; i < 3; i++) { p.x += Math.sin(h) * 55; p.z += Math.cos(h) * 55; pts.push(p.clone()); }
  return pts;
}
