// Moving your progress to another browser or phone. There are no accounts, so everything you have
// won can be turned into a piece of text, and that text can be loaded somewhere else. Loading never
// takes anything away: the better of the two results is kept each time.
import { store } from "./util.js";
import { RACE_ID } from "./codes.js";
import { readMade } from "./pieces.js";

const MARK = "BOOTSPRINT1.";                            // so the text can be recognised
const isNum = v => typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 1e9;
const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
// Merge two lists of { name: number }, keeping the higher (or lower) number. Odd entries are dropped.
const merge = (a, b, low = () => false) => {
  const out = { ...obj(a) };
  for (const [k, v] of Object.entries(obj(b)).slice(0, 400)) if (/^[\w\/ .-]{1,40}$/.test(k) && isNum(v)) out[k] = !isNum(out[k]) ? v : low(k) ? Math.min(out[k], v) : Math.max(out[k], v);
  return out;
};
const together = (a, b, ok) => [...new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])].filter(ok))].slice(0, 100);
// Every saved thing that moves, and how two copies become one.
const PARTS = {
  tour: merge, stats: merge, eventWins: merge, cups: (a, b) => merge(a, b, () => true),
  events: (a, b) => merge(a, b, k => k.startsWith("trial")), "events-isles": (a, b) => merge(a, b, k => k.startsWith("trial")),
  wheels: (a, b) => together(a, b, n => Number.isInteger(n) && n >= 0 && n < 24), "wheels-isles": (a, b) => together(a, b, n => Number.isInteger(n) && n >= 0 && n < 24),
  // The later week wins, and the higher number of weeks won.
  week: (a, b) => !/^\d{4}-\d\d-\d\d$/.test(b?.week) || !isNum(b.won) || !isNum(b.place) ? a : { ...(!a || b.week > a.week || (b.week === a.week && b.place && b.place < (a.place || 9)) ? { week: b.week, place: b.place } : { week: a.week, place: a.place }), won: Math.max(a?.won || 0, b.won) },
  made: (a, b) => together(a, b, id => typeof id === "string" && !!readMade(id)).slice(0, 8),
  badges: (a, b) => together(a, b, n => typeof n === "string" && n.length < 40),
  streak: (a, b) => !/^\d{4}-\d\d-\d\d$/.test(b?.day) || !isNum(b?.n) ? a : !a || b.day > a.day || (b.day === a.day && b.n > a.n) ? { day: b.day, n: b.n } : a
};
for (const k of ["rank", "jump", "jump-isles", ...[0, 1, 2].flatMap(n => ["trap" + n, "trap-isles" + n])]) PARTS[k] = (a, b) => !isNum(b) ? a : isNum(a) ? Math.max(a, b) : b;
const ID = new RegExp(`^(?:${RACE_ID})$`);

// Squeeze text and back. Browsers without the tools for it just get longer text.
async function through(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }
const toText = bytes => { let s = ""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", ""); };
const toBytes = text => Uint8Array.from(atob(text.replaceAll("-", "+").replaceAll("_", "/")), c => c.charCodeAt(0));

// Everything you have won, as text.
export async function packSave() {
  const data = { best: {} };
  for (const k in PARTS) { const v = store.get(k); if (v !== null) data[k] = v; }
  for (const k of store.names()) if (k.startsWith("best4.") && !k.includes("practice")) { const b = store.get(k); if (isNum(b?.time)) data.best[k.slice(6)] = [+b.time.toFixed(3), ...(b.splits || []).map(s => +s.toFixed(2))]; }
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  return MARK + (typeof CompressionStream === "function" ? "z" + toText(await through(bytes, new CompressionStream("deflate-raw"))) : "p" + toText(bytes));
}
// Load that text here. Returns how many best times got better, or -1 if the text isn't a save.
export async function loadSave(text) {
  const m = new RegExp(`${MARK.replace(".", "\\.")}([zp])([\\w-]{10,200000})`).exec(text.replace(/\s+/g, "")); if (!m) return -1;
  let data;
  try { let bytes = toBytes(m[2]); if (m[1] === "z") bytes = await through(bytes, new DecompressionStream("deflate-raw")); if (bytes.length > 2e6) return -1; data = obj(JSON.parse(new TextDecoder().decode(bytes))); } catch { return -1; }
  for (const k in PARTS) if (data[k] !== undefined && data[k] !== null) { const v = PARTS[k](store.get(k), data[k]); if (v !== null && v !== undefined) store.set(k, v); }
  let better = 0;
  for (const [id, row] of Object.entries(obj(data.best)).slice(0, 1000)) {
    if (!ID.test(id) || !Array.isArray(row) || !row.every(isNum) || row[0] < 12 || row.length > 8) continue;
    const mine = store.get("best4." + id); if (mine && mine.time <= row[0]) continue;
    store.set("best4." + id, { time: row[0], splits: row.slice(1) }); better++;
  }
  return better;
}
