// Cups: a run of three or four races on the permanent tracks. Every race gives points, and the
// driver with the most at the end wins the trophy. Everything is kept in this browser only.
import { store, rng, hash } from "./util.js";
import { TOUR, BIOMES, stormy, describe, lookOf } from "./places.js";
import { DRIVERS } from "./rivals.js";
import { surprise, madeId } from "./pieces.js";

// tracks = numbers in the TOUR list (places.js), counting from 1. how = "s" to race them in storms
// "n" at night or "m" mirrored. New cups go at the end, so a cup left half way stays the right one. prize = the car colour you win
// for finishing first on any level. To add a cup, add a line here and its colour to PAINTS in main.js.
export const CUPS = [
  { name: "Breeze Cup", emoji: "🌴", tracks: [1, 2, 4], prize: "Orange" },
  { name: "Canyon Cup", emoji: "🏜️", tracks: [3, 10, 7], prize: "Purple" },
  { name: "Summit Cup", emoji: "🏔️", tracks: [6, 13, 8, 9], prize: "Teal" },
  { name: "Midnight Cup", emoji: "🌃", tracks: [5, 11, 12, 14], prize: "Gold" },
  { name: "Storm Cup", emoji: "⛈️", tracks: [2, 6, 3, 7], how: "s", prize: "Silver" },
  { name: "Mirror Cup", emoji: "🪞", tracks: [4, 1, 10, 5], how: "m", prize: "Pink" },
  { name: "Explorer Cup", emoji: "🧭", tracks: [15, 16, 17, 18], prize: "Lime" },
  { name: "Moonlight Cup", emoji: "🌙", tracks: [8, 10, 13, 18], how: "n", prize: "Navy" }
];
// The Cup of the Week: three tracks put together from pieces (pieces.js). They are worked out from the date
// of Monday, so everybody gets the same three and a new cup starts every week without a server.
// Winning it earns stars, once a week. Its number in a saved cup is "week".
export const WEEK = "week", WEEK_STARS = 2;
// The Monday of this week as text, such as "2026-12-28". It names the week's cup.
export function thisWeek(d = new Date()) {
  const m = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7);
  return `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}-${String(m.getDate()).padStart(2, "0")}`;
}
// The cup of the week is worked out once and kept here.
let made = null;
export function weekly(week = thisWeek()) {
  if (made?.week === week) return made;
  const R = rng(hash("week " + week)), N = rng(hash("week nights " + week)), places = [0, 1, 2, 3, 4, 5, 6, 7, 8], tracks = [];
  while (tracks.length < 3) tracks.push(madeId(places.splice(Math.floor(R() * places.length), 1)[0], R() < .25 ? "s" : week > "2026-12-28" && N() < .3 ? "z" : "", surprise(R)));
  return made = { name: "Cup of the Week", emoji: "📅", week, tracks };
}
// A cup's name, prize and tracks, for the usual ones and the weekly one.
export const cupInfo = cup => cup.k === WEEK ? weekly(cup.week) : CUPS[cup.k];
// How quick the rivals are in a cup. Medal times never change, only how the race itself goes.
export const LEVELS = { Relaxed: .93, Normal: 1, Expert: 1.05 };
// Points for 1st, 2nd, 3rd and 4th place.
const POINTS = [10, 7, 5, 3];
// What the player is called in the points table.
export const YOU = "You";

/* ---------- the cup being raced ---------- */
// A cup looks like { k: which cup, race: 0 for the first, level, points: { name: total }, last: [names in order] }.
export const newCup = (k, level) => ({ k, ...(k === WEEK && { week: thisWeek() }), level, race: 0, points: Object.fromEntries([YOU, ...DRIVERS.map(d => d.name)].map(n => [n, 0])), last: [] });
// The track of the race that is on now, and whether all races have been driven.
export const cupTrack = cup => cup.k === WEEK ? cupInfo(cup).tracks[cup.race] : `tour-${CUPS[cup.k].tracks[cup.race]}${CUPS[cup.k].how || ""}`;
export const cupOver = cup => cup.race >= cupInfo(cup).tracks.length;

// Rivals have good and bad days, so the same driver does not win every race. This gives how fast
// each one runs in this race (1 = the pace their medal time comes from). It is worked out from
// the cup, race and level, so restarting a race never changes it.
const DAY = { Gold: [.94, 1.01], Silver: [.98, 1.085], Bronze: [.99, 1.13] };
// How well a rival does in this race of the cup: each has better and worse days, but always the same ones for the same cup.
export function formOf(cup, driver) {
  const [slow, fast] = DAY[driver.medal], luck = rng(hash(`cup ${cup.k}${cup.week || ""} ${cup.race} ${driver.name}`))();
  return (slow + (fast - slow) * luck) * LEVELS[cup.level];
}

// A race is over: order = every name, first to last. Adds the points and moves on to the next race.
export function scoreRace(cup, order) {
  order.forEach((name, i) => { cup.points[name] += POINTS[i]; });
  cup.last = order; cup.race++;
  store.set("cupNow", cupOver(cup) ? null : cup);
}
// Everyone in order of points. A tie goes to whoever did better in the latest race.
export const standings = cup => Object.keys(cup.points)
  .sort((a, b) => cup.points[b] - cup.points[a] || cup.last.indexOf(a) - cup.last.indexOf(b))
  .map(name => ({ name, points: cup.points[name], got: POINTS[cup.last.indexOf(name)] || 0 }));

/* ---------- what is saved ---------- */
// Trophies: the best place in each cup, by name, such as { "Breeze Cup": 1 }.
export const trophies = () => { const t = store.get("cups"); return t && typeof t === "object" ? t : {}; };
// Remember the best place ever reached in this cup.
export function saveTrophy(cup, place) {
  if (cup.k === WEEK) {                                     // { week, place: your best this week, won: weeks won so far }
    const w = weekRecord(), first = place === 1 && w.place !== 1; if (cup.week < w.week) return false;
    store.set("week", { week: cup.week, place: Math.min(place, w.week === cup.week ? w.place || 9 : 9), won: w.won + (first ? 1 : 0) }); return first;
  }
  const all = trophies(), name = CUPS[cup.k].name;
  if (place < (all[name] || 9)) store.set("cups", { ...all, [name]: place });
}
// How the Cup of the Week went. The place is forgotten when a new week starts, the number of wins is not.
export function weekRecord() {
  const w = store.get("week"), won = Number.isInteger(w?.won) && w.won > 0 ? w.won : 0;
  return w?.week === thisWeek() ? { week: w.week, place: w.place, won } : { week: thisWeek(), place: 0, won };
}
// A cup left half way can be picked up again. Anything that does not look right is ignored.
export function savedCup() {
  const c = store.get("cupNow"), fresh = c && (CUPS[c.k] || (c.k === WEEK && c.week === thisWeek())) && LEVELS[c.level] && newCup(c.k, c.level);
  if (!fresh || !Number.isInteger(c.race) || c.race < 1 || cupOver(c) || !Array.isArray(c.last)) return null;
  return Object.keys(fresh.points).every(n => Number.isFinite(c.points?.[n]) && c.last.includes(n)) ? c : null;
}

/* ---------- the Cups screen ---------- */
export const CUP_MEDAL = { 1: "🏆", 2: "🥈", 3: "🥉" };
// One card for each cup, showing its tracks and your best place. pick(k) is called when one is chosen.
export function cupCards(pick) {
  const won = trophies(), now = savedCup(), w = weekRecord(), nth = n => ["1st", "2nd", "3rd", "4th"][n - 1];
  return [[WEEK, weekly()], ...CUPS.entries()].map(([k, cup]) => {
    const b = document.createElement("button"), title = document.createElement("strong"), list = document.createElement("span"), info = document.createElement("small");
    title.textContent = `${cup.emoji} ${cup.name}`;
    list.textContent = k === WEEK ? cup.tracks.map(id => { const d = describe(id); return `${lookOf(d).emoji} ${d.name}${d.night ? " 🌙" : ""}`; }).join(", ") : cup.tracks.map(n => `${(cup.how === "s" ? stormy(TOUR[n - 1][1]) : BIOMES[TOUR[n - 1][1]]).emoji} ${TOUR[n - 1][0]}`).join(", ");
    const best = won[cup.name], place = best ? `${CUP_MEDAL[best] || ""} Best: ${nth(best)}` : `Win it for ${cup.prize} paint`;
    const week = `${w.place ? `${CUP_MEDAL[w.place] || ""} This week: ${nth(w.place)}` : `New tracks every Monday. Win it for ${WEEK_STARS} stars`}${w.won ? `. Weeks won: ${w.won}` : ""}`;
    info.textContent = now?.k === k ? `Continue: race ${now.race + 1} of ${cup.tracks.length}` : k === WEEK ? week : place;
    b.type = "button"; b.className = "cuppick" + (k === WEEK ? " week" : ""); b.append(title, " ", list, " ", info);
    b.onclick = () => pick(k);
    return b;
  });
}
