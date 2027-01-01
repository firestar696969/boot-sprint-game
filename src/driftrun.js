// Drift runs: any track, driven for points instead of a time, and alone on the road.
// Every slide earns points for how far you go, how sideways you are and how fast. Slides that follow each other
// closely form a chain, and the longer the chain the more it is multiplied by. A knock against the rail ends the chain,
// and hitting a barrier loses its points.
// Sliding wider than the good part of the drift gauge earns nothing extra.
// This file holds the rules and the medal scores. main.js does the driving.
import { clamp, store } from "./util.js";

const LINK = 80;                                           // metres of sliding for each step of the multiplier
const MOST = 5;                                            // the highest multiplier
export const GAP = 60;                                     // metres you may drive straight before a chain ends
const ENOUGH = 60;                                         // a chain with fewer points than this is not worth a message

// score = points that are safe, chain = points still at risk, metres = slid in this chain, gap = metres since the last slide,
// far = the road sample reached so far (going back and forth over the same road earns nothing), top = the best chain.
export const newDriftRun = id => ({ id, score: 0, chain: 0, metres: 0, gap: 0, far: 0, top: 0 });
// How many times the chain counts: one more for every LINK metres, up to MOST.
export const times = run => Math.min(MOST, 1 + Math.floor(run.metres / LINK));

// After every physics step. When run.gap goes over GAP the chain is over, and main.js calls bank().
export function slideOn(run, P, dt) {
  const speed = Math.hypot(P.vx, P.vz), fresh = P.i >= run.far - 2; run.far = Math.max(run.far, P.i);
  if (P.drifting && !P.air) {
    // P.worth is 0 when you only weave from side to side on a straight, and 1 when the slide takes you round a bend.
    if (fresh) { const real = .15 + .85 * P.worth; run.chain += Math.sin(clamp(Math.abs(P.lead), 0, .72)) * speed * dt * 10 * clamp(speed / 45, .4, 1.2) * real; run.metres += speed * dt * real; }
    run.gap = 0;
  } else if (run.chain && !P.air) run.gap += Math.max(5, speed) * dt;   // a jump doesn't break a chain
}
// Make the chain's points safe and start a new one. Returns the points, or 0 if they are too few for a message.
export function bank(run) {
  const got = Math.round(run.chain * times(run)); run.score += got; run.top = Math.max(run.top, got); run.chain = run.metres = run.gap = 0; return got >= ENOUGH ? got : 0;
}
// The chain is gone. Returns the points that were lost, or 0 if there was nothing much to lose.
export function lose(run) { const gone = Math.round(run.chain * times(run)); run.chain = run.metres = run.gap = 0; return gone >= ENOUGH ? gone : 0; }

// The scores for a medal, the same on every track: pretend drivers scored about as much on the short twisty ones as on the long open ones.
export const DRIFT_MEDALS = [["Gold", 9000], ["Silver", 5500], ["Bronze", 2500]];
// The best medal this score is enough for, or nothing.
export const driftMedal = score => DRIFT_MEDALS.find(([, n]) => score >= n)?.[0] || "";
// The best score on each track, by track id.
export const driftBests = () => { const b = store.get("drifts"); return b && typeof b === "object" ? b : {}; };
// Remember the score if it is the best on this track.
export function saveDrift(run) { const all = driftBests(); if (run.score > (all[run.id] || 0)) store.set("drifts", { ...all, [run.id]: run.score }); }
