// Short tips for new players, shown while racing. Each one goes away for good once the
// player has done the thing it teaches, so people who know the game never see them.
import { $, store } from "./util.js";

export function makeCoach(touch) {
  // Which tips this player no longer needs, and the wording for touch or keyboard.
  const learned = store.get("learned2") || {};
  // auto = the car accelerates by itself, brakes = the brake key also starts a drift.
  const wording = (byTouch, auto, brakes) => byTouch
    ? { start: auto ? "Hold Drift just before GO" : "Tap Gas just before GO", drift: "Tap Drift while you steer", release: "Let go to boost", nitro: "Tap Nitro to boost" }
    : { start: "Press ↑ or W just before GO", drift: brakes ? "Tap Space or ↓ while you steer to drift" : "Tap Space while you steer to drift", release: "Let go to boost", nitro: "Press Shift to use nitro" };
  let words = wording(touch, touch, true);
  let shown = "";
  // Show one tip, or none.
  const show = key => {
    if (key === shown) return;
    shown = key; $("#tip").textContent = key ? words[key] : ""; $("#tip").classList.toggle("go", key === "release");
  };
  return {
    // Call every frame with what the car is doing. "Let go to boost" shows every time it
    // applies; the other tips stop once you have done the thing.
    update({ counting, bend, speed, drifting, ready, nitro }) {
      show(counting ? (!learned.start && "start") || ""
        : drifting && ready ? "release"
        : !learned.nitro && nitro && !drifting ? "nitro"
        : !learned.drift && bend && speed > 25 ? "drift" : "");
    },
    // The player switched between touch and keys, or changed a driving setting.
    words(byTouch, auto, brakes) { words = wording(byTouch, auto, brakes); shown = ""; },
    learn(key) { if (!learned[key]) { learned[key] = true; store.set("learned2", learned); } },
    hide: () => show("")
  };
}
