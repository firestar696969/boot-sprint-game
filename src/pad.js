// Game controllers. A controller flips the same switches as the keyboard. A switch is only
// touched when the controller's own state changes, so keyboard and controller don't fight.
export function makePad(keys, press) {
  const was = {};
  return function poll() {
    // The first connected controller, if there is one.
    const pad = [...(navigator.getGamepads?.() || [])].find(Boolean);
    if (!pad) return false;
    const down = i => (pad.buttons[i]?.value || 0) > .3;
    const stick = pad.axes[0] || 0;
    // Buttons 7/0 = right trigger or A, 6/1 = left trigger or B, 2 = X, 14/15 = the arrow pad.
    const now = {
      gas: down(7) || down(0), brake: down(6) || down(1), drift: down(2),
      left: stick < -.3 || down(14), right: stick > .3 || down(15)
    };
    for (const k in now) if (now[k] !== !!was[k]) { keys[k] = now[k]; was[k] = now[k]; }
    // one-shot buttons: A = go again, Y = back to checkpoint, shoulders = nitro, Start = pause
    for (const [name, i] of [["ok", 0], ["reset", 3], ["nitro", 4], ["nitro", 5], ["pause", 9]]) {
      if (down(i) && !was[i]) press(name);
      was[i] = down(i);
    }
    return true;
  };
}
