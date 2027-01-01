// Take turns: two to four people share one screen. Everyone drives the same track once, against the
// ghosts of the players who went before. The quickest gets the most points, and after a few tracks
// there is a podium. This file holds the rules and the score. main.js does the driving.
//
// Players are known by the colour of their car, so nobody types a name. Nothing here is saved: the
// device owner's best times, medals and goals stay as they were.
import { TOUR } from "./places.js";

export const SEATS = ["Red", "Blue", "White", "Lime"];       // names from PAINTS in main.js, easy to tell apart
const POINTS = [5, 3, 2, 1];

// A party looks like { seats: the players' colours, tracks: [ids], race: 0 for the first track,
// order: seats in the order they drive this track, turn: whose go it is in that order,
// runs: [{ seat, time, splits, path }] on this track (time is null for a skipped turn), points: { seat: total } }.
export function newParty(players, races) {
  const seats = SEATS.slice(0, players), left = TOUR.map((_, i) => `tour-${i + 1}`), tracks = [];
  while (tracks.length < races) tracks.push(left.splice(Math.floor(Math.random() * left.length), 1)[0]);
  return { seats, tracks, race: 0, order: [...seats], turn: 0, runs: [], points: Object.fromEntries(seats.map(s => [s, 0])) };
}
// The track being driven now, whose turn it is, and whether everybody has had all their turns.
export const trackNow = p => p.tracks[p.race];
export const seatNow = p => p.order[p.turn];
// This track's runs, quickest first, with skipped turns at the end.
export const ranked = p => [...p.runs].sort((a, b) => (a.time ?? 1e9) - (b.time ?? 1e9));
// The run to beat, if anyone has finished yet.
export const leader = p => ranked(p).find(r => r.time !== null) || null;

// Somebody's go is over. Returns true when that was the last player on this track; the points are then added.
export function endTurn(p, run) {
  p.runs.push({ seat: seatNow(p), ...run }); p.turn++;
  if (p.turn < p.order.length) return false;
  ranked(p).forEach((r, i) => { r.got = r.time === null ? 0 : POINTS[i]; p.points[r.seat] += r.got; });
  return true;
}
export const partyOver = p => p.race === p.tracks.length - 1 && p.turn >= p.order.length;
// On to the next track. The player in front drives first, so the one who is behind knows what to beat.
export function nextTrack(p) { p.order = table(p).map(s => s.seat); p.race++; p.turn = 0; p.runs = []; }
// Everyone by points. A tie goes to whoever was quicker on the last track.
export const table = p => p.seats.map(seat => ({ seat, points: p.points[seat] }))
  .sort((a, b) => b.points - a.points || ranked(p).findIndex(r => r.seat === a.seat) - ranked(p).findIndex(r => r.seat === b.seat));
