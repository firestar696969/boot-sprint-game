// Game controllers: driving, moving about the menus, and rumble.
//
// A controller flips the same switches as the keyboard. A switch is only
// touched when the controller's own state changes, so keyboard and controller don't fight.
let connected = null;                                      // the first connected controller, if there is one
// press(name) is called once for each push of a button. Its names are "ok", "back", "reset", "nitro" and
// "pause", and "up", "down", "left" and "right" for the menus, which repeat while held.
export function makePad(keys, press) {
  const was = {}; let held = "", again = 0;
  return function poll(now_ = performance.now()) {
    const pad = connected = [...(navigator.getGamepads?.() || [])].find(Boolean) || null;
    if (!pad) return false;
    const down = i => (pad.buttons[i]?.value || 0) > .3;
    const stick = pad.axes[0] || 0;
    // Buttons 7/0 = right trigger or A, 6/1 = left trigger or B, 2 = X, 14/15 = the arrow pad.
    const now = {
      gas: down(7) || down(0), brake: down(6) || down(1), drift: down(2),
      left: down(14), right: down(15),
      // The stick steers by how far it is pushed. A small dead zone hides a worn stick's drift.
      axis: Math.abs(stick) < .14 ? 0 : -Math.sign(stick) * Math.min(1, (Math.abs(stick) - .14) / .72) ** 1.25
    };
    if (now.axis !== (was.axis || 0)) { keys.axis = now.axis; was.axis = now.axis; }
    delete now.axis;
    for (const k in now) if (now[k] !== !!was[k]) { keys[k] = now[k]; was[k] = now[k]; }
    // one-shot buttons: A = go again, Y = back to checkpoint, shoulders = nitro, Start = pause
    for (const [name, i] of [["ok", 0], ["back", 1], ["reset", 3], ["nitro", 4], ["nitro", 5], ["pause", 9]]) {
      if (down(i) && !was[i]) press(name);
      was[i] = down(i);
    }
    // Which way the arrow pad or the stick points, for the menus.
    const x = pad.axes[0] || 0, y = pad.axes[1] || 0, big = Math.max(Math.abs(x), Math.abs(y)) > .6;
    const way = down(12) ? "up" : down(13) ? "down" : down(14) ? "left" : down(15) ? "right" : !big ? "" : Math.abs(y) >= Math.abs(x) ? (y < 0 ? "up" : "down") : x < 0 ? "left" : "right";
    if (way && (way !== held || now_ > again)) { again = now_ + (way === held ? 130 : 380); press(way); }
    held = way; return true;
  };
}
// Shake the controller, if it can. strength is 0 to 1.
export function rumble(strength, ms) {
  const power = Math.min(1, strength);
  try { connected?.vibrationActuator?.playEffect?.("dual-rumble", { duration: ms, strongMagnitude: power, weakMagnitude: power * .6 })?.catch?.(() => {}); } catch { /* some controllers only say no when asked */ }
}

/* ---------- moving about a menu ---------- */
const canUse = "button, a[href], select, input, textarea";
// Move the focus to the nearest thing in that direction on the open screen. On a list or a slider,
// left and right change it instead.
export function moveFocus(screen, way) {
  const items = [...screen.querySelectorAll(canUse)].filter(e => !e.disabled && e.offsetParent), at = document.activeElement;
  if (!items.length) return;
  const side = way === "left" ? -1 : way === "right" ? 1 : 0;
  if (side && at.tagName === "SELECT" && items.includes(at)) {
    const to = at.selectedIndex + side; if (to >= 0 && to < at.options.length) { at.selectedIndex = to; at.dispatchEvent(new Event("change", { bubbles: true })); }
    return;
  }
  if (side && at.type === "range" && items.includes(at)) { side > 0 ? at.stepUp() : at.stepDown(); for (const e of ["input", "change"]) at.dispatchEvent(new Event(e, { bubbles: true })); return; }
  let to = null;
  if (!items.includes(at)) to = items.find(e => e.classList.contains("primary")) || items[0];
  else {
    // Closest wins, but something straight ahead beats something off to the side.
    const a = at.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2; let near = 1e9;
    for (const e of items) {
      if (e === at) continue;
      const b = e.getBoundingClientRect(), dx = b.left + b.width / 2 - ax, dy = b.top + b.height / 2 - ay;
      const on = way === "up" ? a.top - b.bottom : way === "down" ? b.top - a.bottom : way === "left" ? a.left - b.right : b.left - a.right; if (on < -4) continue;
      const off = side ? Math.max(0, Math.abs(dy) - (a.height + b.height) / 2) * 3 + Math.abs(dy) * .2 : Math.max(0, b.left - a.right, a.left - b.right) + Math.abs(dx) * .2;
      if (on + off < near) { near = on + off; to = e; }
    }
  }
  if (to) { to.focus({ preventScroll: true }); to.scrollIntoView({ block: "nearest" }); }
  else if (!side) for (const e of [screen, screen.firstElementChild]) e.scrollBy(0, way === "up" ? -160 : 160);      // nothing further that way: scroll the text
}
