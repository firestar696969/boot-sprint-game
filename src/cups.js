// Cups: a run of three or four races on the permanent tracks. Every race gives points, and the
// driver with the most at the end wins the trophy. Everything is kept in this browser only.
import { store, rng, hash } from "./util.js";
import { TOUR, BIOMES, stormy } from "./places.js";
import { DRIVERS } from "./rivals.js";

// tracks = numbers in the TOUR list (places.js), counting from 1. how = "s" to race them in storms
// or "m" to race them mirrored. New cups go at the end, so a cup left half way stays the right one. prize = the car colour you win
// for finishing first on any level. To add a cup, add a line here and its colour to PAINTS in main.js.
export const CUPS = [
  { name: "Breeze Cup", emoji: "🌴", tracks: [1, 2, 4], prize: "Orange" },
  { name: "Canyon Cup", emoji: "🏜️", tracks: [3, 10, 7], prize: "Purple" },
  { name: "Summit Cup", emoji: "🏔️", tracks: [6, 13, 8, 9], prize: "Teal" },
  { name: "Midnight Cup", emoji: "🌃", tracks: [5, 11, 12, 14], prize: "Gold" },
  { name: "Storm Cup", emoji: "⛈️", tracks: [2, 6, 3, 7], how: "s", prize: "Silver" },
  { name: "Mirror Cup", emoji: "🪞", tracks: [4, 1, 10, 5], how: "m", prize: "Pink" },
  { name: "Explorer Cup", emoji: "🧭", tracks: [15, 16, 17, 18], prize: "Lime" }
];
// How quick the rivals are in a cup. Medal times never change, only how the race itself goes.
export const LEVELS = { Relaxed: .93, Normal: 1, Expert: 1.05 };
const POINTS = [10, 7, 5, 3];
export const YOU = "You";

/* ---------- the cup being raced ---------- */
// A cup looks like { k: which cup, race: 0 for the first, level, points: { name: total }, last: [names in order] }.
export const newCup = (k, level) => ({ k, level, race: 0, points: Object.fromEntries([YOU, ...DRIVERS.map(d => d.name)].map(n => [n, 0])), last: [] });
export const cupTrack = cup => `tour-${CUPS[cup.k].tracks[cup.race]}${CUPS[cup.k].how || ""}`;
export const cupOver = cup => cup.race >= CUPS[cup.k].tracks.length;

// Rivals have good and bad days, so the same driver does not win every race. This gives how fast
// each one runs in this race (1 = the pace their medal time comes from). It is worked out from
// the cup, race and level, so restarting a race never changes it.
const DAY = { Gold: [.94, 1.01], Silver: [.98, 1.085], Bronze: [.99, 1.13] };
export function formOf(cup, driver) {
  const [slow, fast] = DAY[driver.medal], luck = rng(hash(`cup ${cup.k} ${cup.race} ${driver.name}`))();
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
export function saveTrophy(cup, place) {
  const all = trophies(), name = CUPS[cup.k].name;
  if (place < (all[name] || 9)) store.set("cups", { ...all, [name]: place });
}
// A cup left half way can be picked up again. Anything that does not look right is ignored.
export function savedCup() {
  const c = store.get("cupNow"), fresh = c && CUPS[c.k] && LEVELS[c.level] && newCup(c.k, c.level);
  if (!fresh || !Number.isInteger(c.race) || c.race < 1 || cupOver(c) || !Array.isArray(c.last)) return null;
  return Object.keys(fresh.points).every(n => Number.isFinite(c.points?.[n]) && c.last.includes(n)) ? c : null;
}

/* ---------- the Cups screen ---------- */
export const CUP_MEDAL = { 1: "🏆", 2: "🥈", 3: "🥉" };
// One card for each cup, showing its tracks and your best place. pick(k) is called when one is chosen.
export function cupCards(pick) {
  const won = trophies(), now = savedCup();
  return CUPS.map((cup, k) => {
    const b = document.createElement("button"), title = document.createElement("strong"), list = document.createElement("span"), info = document.createElement("small");
    title.textContent = `${cup.emoji} ${cup.name}`;
    list.textContent = cup.tracks.map(n => `${(cup.how === "s" ? stormy(TOUR[n - 1][1]) : BIOMES[TOUR[n - 1][1]]).emoji} ${TOUR[n - 1][0]}`).join(", ");
    const best = won[cup.name], place = best ? `${CUP_MEDAL[best] || ""} Best: ${["1st", "2nd", "3rd", "4th"][best - 1]}` : `Win it for ${cup.prize} paint`;
    info.textContent = now?.k === k ? `Continue: race ${now.race + 1} of ${cup.tracks.length}` : place;
    b.type = "button"; b.className = "cuppick"; b.append(title, " ", list, " ", info);
    b.onclick = () => pick(k);
    return b;
  });
}
