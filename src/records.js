// The record book: what you have done in total, three small goals a day, and badges.
// All of it is counted and kept in this browser only.
//
// Everything counted has a short name, such as "near" for near misses. main.js calls add() when
// something happens and most() for records like the longest drift.
import { store, rng, hash } from "./util.js";
import { ENDINGS } from "./codes.js";
import { BIOMES } from "./places.js";
import { CUPS, trophies, weekly } from "./cups.js";
import { tourMedals } from "./garage.js";
import { driftBests, driftMedal } from "./driftrun.js";
import { today } from "./progress.js";
import { goalText, speedText, farText } from "./units.js";

// A saved list, or an empty one if there is none (or something odd was saved).
const keep = name => { const v = store.get(name); return v && typeof v === "object" ? v : {}; };
const all = keep("stats");                              // since the first race: { near: 12, km: 40.2, ... }
let day = keep("goals"), dirty = false;                 // today only: { day, n: { near: 2, ... }, done: [goal numbers] }

// A new day starts with an empty page.
function page() { const d = today(); if (day.day !== d) day = { day: d, n: {}, done: [] }; return day; }
// While friends take turns on this device, nothing is counted: rest(true) stops it and rest(false) starts it again.
let resting = false;
export const rest = on => { resting = on; };
// Count something (add), or keep the highest value seen (most), for all time and for today.
export function add(what, n = 1) { if (resting) return; const p = page(); all[what] = (all[what] || 0) + n; p.n[what] = (p.n[what] || 0) + n; dirty = true; }
export function most(what, v) { if (resting) return; const p = page(); if (v > (all[what] || 0)) { all[what] = v; dirty = true; } if (v > (p.n[what] || 0)) { p.n[what] = v; dirty = true; } }
// Write it to the browser's storage, if anything changed.
export function save() { if (!dirty || save.off) return; dirty = false; store.set("stats", all); store.set("goals", day); }
// Forget what is not saved yet. Used just before the saved data is replaced or deleted.
export function drop() { dirty = false; save.off = true; }
// How much of something there has been in all.
export const total = what => all[what] || 0;

/* ---------- three goals a day ---------- */
// [what is counted, the goal in words, how many (one of these is picked)]
const s = n => n === 1 ? "" : "s";
// The daily goals to pick from. Nothing may be added here, or everybody's goals for today would change.
const POOL = [
  ["drift", n => `Drift for ${n} seconds in total`, [20, 30, 45]], ["longDrift", n => `Hold one drift for ${n} seconds`, [2, 3]],
  ["near", n => `Get ${n} near misses`, [2, 4, 6]], ["passed", n => `Pass ${n} rivals`, [4, 8, 12]],
  ["nitro", n => `Use nitro ${n} times`, [5, 10, 15]], ["boosts", n => `Earn ${n} drift boosts`, [2, 4, 6]],
  ["air", n => `Spend ${n} seconds in the air`, [2, 4]], ["clean", n => `Finish ${n} race${s(n)} without hitting a barrier`, [1, 2, 3]],
  ["medals", n => `Win ${n} medal${s(n)}`, [1, 2, 3]], ["storm", n => `Finish ${n} race${s(n)} in a storm`, [1, 2]],
  ["mirror", n => `Finish ${n} mirrored race${s(n)}`, [1, 2]], ["km", n => `Drive ${goalText(n)}`, [6, 9, 15]],
  ["roamKm", n => `Drive ${goalText(n)} in free roam`, [3, 5, 8]], ["slings", n => `Slingshot out of ${n} slipstream${s(n)}`, [1, 2, 3]],
  ["starts", n => `Get ${n} perfect start${s(n)}`, [1, 2, 3]],
  ["events", n => `Win ${n} medal${s(n)} in free roam events`, [1, 2]],
  ["duels", n => `Win ${n} duel${s(n)} in free roam`, [1, 2]],
  ...Object.entries(BIOMES).slice(0, 9).map(([place, b]) => ["in-" + place, n => `Finish ${n} race${s(n)} in ${b.label}`, [1, 2]])
];       // The Sunset Lake is left out: a longer list would change which goals a day has.
// The same three for everyone on the same day: the daily track, and two picked from the list.
export function goals() {
  const p = page(), R = rng(hash("goals " + p.day)), list = [["daily", () => "Finish today's track", 1]];
  while (list.length < 3) { const [what, words, sizes] = POOL[Math.floor(R() * POOL.length)]; if (!list.some(g => g[0] === what)) list.push([what, words, sizes[Math.floor(R() * sizes.length)]]); }
  // "far" says how far along you are, such as "2.5 of 6", or "1.6 of 3.7 miles" for a distance.
  const far = (what, n) => { const have = Math.min(n, p.n[what] || 0); return /km$/i.test(what) ? `${farText(have).split(" ")[0]} of ${goalText(n)}` : `${Math.floor(have * 10) / 10} of ${n}`; };
  return list.map(([what, words, n], i) => ({ text: words(n), far: far(what, n), n, have: Math.min(n, p.n[what] || 0), done: p.done.includes(i) }));
}
// Goals finished since the last time this was asked. Each one earns a star.
export function newlyDone() {
  const fresh = goals().map((g, i) => ({ ...g, i })).filter(g => !g.done && g.have >= g.n);
  for (const g of fresh) { page().done.push(g.i); add("stars"); }
  if (fresh.length) save();
  return fresh;
}
// Stars earned with daily goals. They unlock wheel colours.
export const stars = () => Math.floor(total("stars"));

/* ---------- badges ---------- */
const wheels = () => ENDINGS.reduce((n, end) => n + (store.get("wheels" + end)?.length || 0), 0);
// On how many tracks there is a medal of at least this rank. kind = "m" mirrored, "s" storm, "n" night, or none for the plain ones.
const versions = (kind, rank = 1) => Object.entries(tourMedals()).filter(([id, r]) => (kind ? new RegExp(kind).test(id.slice(5)) : /^\d+$/.test(id.slice(5))) && r >= rank).length;
// How many cups have been won.
const cupsWon = () => Object.values(trophies()).filter(p => p === 1).length;
// [picture, name, how to earn it, how far you are, how much is needed]
const goalOf = km => goalText(Math.floor(km));
// Every badge: picture, name, how to get it, how far you are, and how much it takes.
const BADGES = [
  ["🏁", "First Finish", "Finish a race", () => total("races"), 1], ["🔁", "Regular", "Finish 25 races", () => total("races"), 25], ["🎖️", "Veteran", "Finish 100 races", () => total("races"), 100],
  ["🌀", "Sideways", "Drift for 5 minutes in total", () => total("drift"), 300], ["📏", "Long Slide", "Hold one drift for 4 seconds", () => total("longDrift"), 4],
  ["🪽", "Airborne", "Spend 30 seconds in the air", () => total("air"), 30], ["😮", "Close Call", "Get 50 near misses", () => total("near"), 50],
  ["💨", "Overtaker", "Pass 100 rivals", () => total("passed"), 100], ["🚀", "Flat Out", () => `Reach ${speedText(285)}`, () => total("top"), 285, speedText],
  ["🧼", "Clean Sheet", "Finish 10 races without hitting a barrier", () => total("clean"), 10], ["🛣️", "Road Trip", () => `Drive ${goalText(500)}`, () => total("km"), 500, goalOf],
  ["🥉", "Medal Wall", "Win a medal on 18 tracks", () => versions(""), 18], ["🥇", "Golden", "Win gold on 18 tracks", () => versions("", 3), 18],
  ["⛈️", "Storm Chaser", "Win medals on 7 storm tracks", () => versions("s$"), 7], ["🦉", "Night Owl", "Win medals on 7 night tracks", () => versions("n$"), 7], ["🪞", "Other Way Round", "Win medals on 7 mirrored tracks", () => versions("m"), 7],
  ["🏆", "Cup Holder", "Win a cup", cupsWon, 1], ["👑", "Clean Sweep", `Win all ${CUPS.length} cups`, cupsWon, CUPS.length],
  ["🛞", "Explorer", "Find 48 gold wheels in the open maps", wheels, 48], ["🗺️", "Open Road", "Win medals in 20 events in the open maps", () => Object.keys(store.get("eventWins") || {}).length, 20], ["📅", "Daily Driver", "Finish the daily track on 7 days", () => total("days"), 7], ["⭐", "Goal Getter", "Earn 30 stars", () => total("stars"), 30],
  ["🤝", "Duellist", "Win 10 duels in the open maps", () => total("duels"), 10],
  ["🎳", "Strike", "Knock over all 10 pins in one go in an open map", () => total("strike"), 1], ["🔨", "Wrecking Ball", "Knock over 300 things in the open maps", () => total("smash"), 300],
  ["🏃", "Long Haul", () => `Drive ${goalText(15)} in one marathon`, () => total("marathonKm"), 15, goalOf],
  ["🥊", "Last One Standing", "Win 5 rounds in one knockout", () => total("knockRounds"), 5],
  ["🌪️", "Slide Show", "Win a drift medal on 6 tracks", () => Object.values(driftBests()).filter(driftMedal).length, 6],
  ["🏗️", "Road Builder", "Finish a track built from pieces", () => total("built"), 1], ["🏷️", "Untouchable", "Win a game of tag", () => total("tagWins"), 1], ["🛸", "Pathfinder", "Find 72 gold wheels in the open maps", wheels, 72]
];
// The badges as the record book shows them.
export const badges = () => BADGES.map(([icon, name, how, have, n, show = Math.floor]) => ({ far: n === 1 ? "" : ` (${String(show(Math.min(n, have()))).split(" ")[0]} of ${show(n)})`, icon, name, how: how.call ? how() : how, n, have: Math.min(n, have()), won: have() >= n }));
// Badges won since the last time this was asked.
export function newBadges() {
  const seen = store.get("badges") || [], fresh = badges().filter(b => b.won && !seen.includes(b.name));
  if (fresh.length) store.set("badges", [...seen, ...fresh.map(b => b.name)]);
  return fresh;
}

/* ---------- keeping the saved data small ---------- */
// Practice tracks are never seen again, built tracks only while they are on the list in builder.js, and the ghosts of old daily tracks are not needed, so both
// are thrown away when the game opens. The times of old daily tracks stay.
export function tidy() {
  const kept = [...store.get("made") || [], ...weekly().tracks]; store.drop(k => /^best7\.practice-/.test(k) || (/^best7\.made-/.test(k) && !kept.includes(k.slice(6))));
  const d = new Date(); d.setDate(d.getDate() - 14); const old = d.toISOString().slice(0, 10);
  for (const k of store.names()) if (/^best7\.\d{4}-/.test(k) && k.slice(6) < old) { const b = store.get(k); if (b?.path) store.set(k, { time: b.time, splits: b.splits }); }
}
