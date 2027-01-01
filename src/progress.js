// Reasons to come back, all kept in this browser: the daily streak, the time each part of the
// track took, "race my time" links, and the little picture of your run that you can share.
import { store } from "./util.js";
import { RACE_ID } from "./codes.js";
import { readMade } from "./pieces.js";

// A time as text, such as 1:02.35.
export const fmt = t => Math.floor(t / 60) + ":" + (t % 60).toFixed(2).padStart(5, "0");
// A date as text, such as 2027-01-01. Today's is also the id of today's track.
const stamp = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const today = () => stamp(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return stamp(d); };

// Days in a row the daily track has been finished. 0 once a day has been missed.
export function streak() {
  const s = store.get("streak");
  return s && (s.day === today() || s.day === yesterday()) ? s.n | 0 : 0;
}
// Count today's race for the streak of days in a row, and return how long it is.
export function countToday() {
  const s = store.get("streak");
  if (s?.day === today()) return s.n | 0;
  const n = streak() + 1;
  store.set("streak", { day: today(), n });
  return n;
}

// Seconds gained (negative) or lost (positive) on each stretch between checkpoints,
// compared with the best run. Returns [] if there is nothing to compare with.
export function sectors(splits, time, best) {
  if (!best?.splits || best.splits.length !== splits.length) return [];
  // From times at the checkpoints to the time spent on each part.
  const cut = (marks, end) => [...marks, end].map((m, i, all) => m - (i ? all[i - 1] : 0));
  const was = cut(best.splits, best.time);
  return cut(splits, time).map((t, i) => t - was[i]);
}

// A link like  ...#race=2026-12-30,52.31  means "race this track, the time to beat is 52.31".
// It can end in a ghost too: one letter or number for the car, one for its colour, then the run (ghostlink.js).
// Only those exact shapes are accepted; anything else in the address is ignored.
export function readChallenge(hash) {
  const m = new RegExp(`^#race=(${RACE_ID}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(hash);
  if (m?.[1].startsWith("made-") && !readMade(m[1])) return null;       // pieces that cannot follow each other
  return m && Number(m[2]) > 5 ? { id: m[1], time: Number(m[2]), ghost: m[5] ? { car: parseInt(m[3], 36), paint: parseInt(m[4], 36), run: m[5] } : null } : null;
}
// The link that lets a friend race the same track against your time (and your ghost, if given).
export function challengeLink(id, time, ghost = "") {
  if (!location.protocol.startsWith("http")) return "";
  return `${location.origin}${location.pathname}#race=${id},${time.toFixed(2)}${ghost && "," + ghost}`;
}

// How each stretch of your run went, as the best medal pace it matched: "Gold", "Silver",
// "Bronze" or "". rivals each have a medal and times[sample]; marks = the samples where stretches end.
export function paces(splits, time, rivals, marks) {
  // From times at the checkpoints to the time spent on each part, here for you and for the medals.
  const cut = ends => ends.map((t, i) => t - (i ? ends[i - 1] : 0)), mine = cut([...splits, time]);
  const theirs = rivals.map(r => ({ medal: r.medal, parts: cut(marks.map(i => r.times[i])) }));
  return mine.map((t, i) => theirs.find(r => t <= r.parts[i])?.medal || "");
}
// The text that "Share result" copies: a few lines of emoji that show how the run went without
// giving away what the track is like. It holds nothing about the player.
export const PACE = { Gold: "🥇", Silver: "🥈", Bronze: "🥉", "": "🐢" };
// "1 boost", "2 boosts", "1 crash", "2 crashes".
const many = (n, word) => `${n} ${word}${n === 1 ? "" : word.endsWith("sh") ? "es" : "s"}`;
// The few lines of text that "Share result" copies.
export function shareCard({ game, id, name, emoji, time, medal, place, pace, boosts, crashes, days, link }) {
  const which = /^\d{4}-/.test(id) ? ` ${id}` : id.startsWith("tour-") ? ` track ${parseInt(id.slice(5))}${/m/.test(id) ? ", mirrored" : ""}${/s$/.test(id) ? ", storm" : /n$/.test(id) ? ", night" : ""}` : id.startsWith("made-") ? " built track" : " practice";
  const extras = [`🔥 ${many(boosts, "drift boost")}`, crashes ? `💥 ${many(crashes, "crash")}` : "✨ no crashes", days > 1 ? `📅 ${days} days in a row` : ""].filter(Boolean);
  return [game + which, `${emoji} ${name}`, `${PACE[medal || ""]} ${fmt(time)}, ${place} place`, pace.map(p => PACE[p]).join(""), extras.join("  "), link && `Beat my time: ${link}`].filter(Boolean).join("\n");
}
