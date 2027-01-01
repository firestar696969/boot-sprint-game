// Which key does what. Players can change the keys in Settings; their choice is kept in this browser.
// Keys are remembered by their place on the keyboard ("KeyW"), so they work on any keyboard layout.
import { store } from "./util.js";

// [what it does, the keys it starts with]
export const ACTIONS = {
  gas: ["Accelerate", ["KeyW", "ArrowUp"]], brake: ["Brake and reverse", ["KeyS", "ArrowDown"]], left: ["Steer left", ["KeyA", "ArrowLeft"]], right: ["Steer right", ["KeyD", "ArrowRight"]],
  drift: ["Drift", ["Space"]], nitro: ["Nitro", ["ShiftLeft", "ShiftRight"]], reset: ["Back to checkpoint", ["KeyR"]], restart: ["Restart the race", ["KeyF"]], camera: ["Change camera", ["KeyC"]]
};
// Keys that may be used. Ctrl, Alt and the like are left out: Ctrl+W would close the page mid-race.
const ALLOWED = /^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/;

// The keys as they are at first.
const start = () => Object.fromEntries(Object.entries(ACTIONS).map(([k, [, list]]) => [k, [...list]]));
let binds = start();
{ const old = store.get("keys"); if (old && Object.keys(ACTIONS).every(k => Array.isArray(old[k]) && old[k].length && old[k].every(c => ALLOWED.test(c)))) binds = Object.fromEntries(Object.keys(ACTIONS).map(k => [k, old[k].slice(0, 2)])); }

// What a key does, or undefined.
export const actionOf = code => Object.keys(binds).find(k => binds[k].includes(code));
// Give an action a new main key. If another action was using that key, it gets the old one instead.
// Returns false if the key can't be used.
export function bind(action, code) {
  if (!ALLOWED.test(code)) return false;
  const was = binds[action][0], other = actionOf(code);
  if (other === action) binds[action].sort((a, b) => (b === code) - (a === code));
  else {
    if (other) { binds[other] = binds[other].filter(c => c !== code); if (!binds[other].length) binds[other] = [was]; }
    binds[action][0] = code;
  }
  store.set("keys", binds); return true;
}
// Back to those, and forget the player's own.
export function resetKeys() { binds = start(); store.drop(k => k === "keys"); }

// The names printed on the keys. Where the browser can tell, they follow the player's own layout.
let layout = null;
// Ask the browser what is printed on the keys, so that a French keyboard shows Z where an English one has W.
export const readLayout = async () => { try { layout = await navigator.keyboard?.getLayoutMap?.(); } catch { /* not allowed here: use the plain names */ } };
// Short names for the keys that have no letter on them.
const PLAIN = { ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→", ShiftLeft: "Shift", ShiftRight: "Shift", Comma: ",", Period: ".", Slash: "/", Semicolon: ";", Quote: "'", BracketLeft: "[", BracketRight: "]", Backslash: "\\", IntlBackslash: "\\", Minus: "-", Equal: "=", Backquote: "`" };
// What to call one key on screen.
const nameOf = code => (!PLAIN[code] || PLAIN[code].length === 1 && !code.startsWith("Arrow")) && layout?.get(code)?.toUpperCase() || PLAIN[code] || code.replace(/^(Key|Digit)/, "").replace(/^Numpad/, "Num ");
// The names of all keys that do this, without doubles.
export const keyNames = action => [...new Set(binds[action].map(nameOf))];
