// Reasons to come back, all kept in this browser: the daily streak, the time each part of
// the track took, and "race my time" links that can be sent to a friend.
import { store } from "./util.js";

export const fmt = t => Math.floor(t / 60) + ":" + (t % 60).toFixed(2).padStart(5, "0");
const stamp = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const today = () => stamp(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return stamp(d); };

// Days in a row the daily track has been finished. 0 once a day has been missed.
export function streak() {
  const s = store.get("streak");
  return s && (s.day === today() || s.day === yesterday()) ? s.n | 0 : 0;
}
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
  const cut = (marks, end) => [...marks, end].map((m, i, all) => m - (i ? all[i - 1] : 0));
  const was = cut(best.splits, best.time);
  return cut(splits, time).map((t, i) => t - was[i]);
}

// A link like  ...#race=2026-12-30,52.31  means "race this track, the time to beat is 52.31".
// Only those exact shapes are accepted; anything else in the address is ignored.
export function readChallenge(hash) {
  const m = /^#race=(\d{4}-\d{2}-\d{2}|practice-[a-z0-9]{1,8}),(\d{1,3}\.\d{2})$/.exec(hash);
  return m && Number(m[2]) > 5 ? { id: m[1], time: Number(m[2]) } : null;
}
export function challengeLink(id, time) {
  if (!location.protocol.startsWith("http")) return "";
  return `${location.origin}${location.pathname}#race=${id},${time.toFixed(2)}`;
}
