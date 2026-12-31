// Marathon: race against the clock, track after track, for as long as you can last. Every checkpoint
// and every car you pass adds time, but each stage gives a little less than the one before.
// This file holds the rules. main.js does the driving, and the best result is kept in the record book.
import { TOUR } from "./places.js";

const STEP = 2;                                            // metres between two road samples (as in track.js)
export const PASS = 2;                                     // seconds for passing a car
const FULL = 32;                                           // the most seconds the clock can hold
const START = 4;                                           // extra seconds for the standing start
// How generous the clock is: 1 would be just enough for a very strong driver who passes nobody. It keeps
// shrinking, so every marathon ends some time.
const slack = stage => 1.62 * .885 ** (stage - 1);

// stage counts from 1, left = seconds on the clock, metres = driven on the tracks that are done,
// out = for how long the clock has been empty, id = the track being driven, bag = tracks still to come.
export function newMarathon() { const m = { stage: 0, left: START, metres: 0, out: 0, id: "", bag: [] }; nextStage(m); return m; }

// Pick the next track: every permanent track once, in any order, before one comes back. From stage 4
// some are mirrored, and from stage 3 some are at night and from stage 6 some in a storm.
export function nextStage(m) {
  if (!m.bag.length) m.bag = TOUR.map((_, i) => i + 1).sort(() => Math.random() - .5);
  m.stage++; const n = m.bag.pop();
  m.id = `tour-${n}${m.stage > 3 && Math.random() < .5 ? "m" : ""}${m.stage > 5 && Math.random() < .5 ? "s" : m.stage > 2 && Math.random() < .4 ? "n" : ""}`;
}
// Seconds for the stretch that ends at checkpoint k (0 is the first; one past the last is the finish).
// gold = the driver whose planned times the clock is worked out from.
export function stretch(m, track, gold, k) {
  const ends = [track.start, ...track.cps, track.finish], secs = (gold.times[ends[k + 1]] - gold.times[ends[k]]) / gold.ease;
  return secs * slack(m.stage);
}
// Add time. An empty clock starts again from nothing, and a full one holds no more, so an easy start can't carry you for ever.
export function addTime(m, secs) { m.left = Math.min(FULL, Math.max(0, m.left) + secs); m.out = 0; }
// How far you have come, in kilometres. i = the road sample you are at.
export const far = (m, track, i) => (m.metres + Math.max(0, Math.min(i, track.finish) - track.start) * STEP) / 1000;
// Where the three cars to pass begin, in road samples past the start, and how fast they go compared with their plan.
export const AHEAD = [330, 190, 75], CRUISE = .8;
