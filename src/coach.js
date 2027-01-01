// Short tips for new players, shown while racing. Each one goes away for good once the
// player has done the thing it teaches, so people who know the game never see them.
import { $, store } from "./util.js";
import { keyNames } from "./keys.js";

// The tips that show up while you drive, until you have done what they say.
export function makeCoach(touch) {
  // Which tips this player no longer needs, and the wording for touch or keyboard.
  const learned = store.get("learned2") || {};
  // auto = the car accelerates by itself, brakes = the brake key also starts a drift.
  const wording = (byTouch, auto, brakes) => byTouch
    ? { start: auto ? "Hold Drift just before GO" : "Tap Gas just before GO", brake: "Hold Brake before a sharp bend", drift: "Tap Drift while you steer", release: "Straighten up to boost", balance: "Steer in and out: keep the marker in the green", wide: "Too wide! Steer the other way", nitro: "Tap Nitro to boost" }
    : { start: `Press ${keyNames("gas").join(" or ")} just before GO`, brake: `Hold ${keyNames("brake").join(" or ")} to brake before a sharp bend`, drift: `Tap ${keyNames("drift")[0]}${brakes ? ` or ${keyNames("brake").at(-1)}` : ""} while you steer to drift`, release: "Straighten up to boost", balance: "Steer in and out: keep the marker in the green", wide: "Too wide! Steer the other way", nitro: `Press ${keyNames("nitro")[0]} to use nitro` };
  let words = wording(touch, touch, true);
  let shown = "";
  // Show one tip, or none.
  const show = key => {
    if (key === shown) return;
    shown = key; $("#tip").textContent = key ? words[key] : ""; $("#tip").classList.toggle("go", key === "release");
  };
  return {
    // Call every frame with what the car is doing. wide = the drift is about to spin. "Straighten up to boost" and
    // "Too wide!" show every time they apply; the other tips stop once you have done the thing.
    update({ counting, bend, fast, speed, drifting, wide, ready, nitro }) {
      show(counting ? (!learned.start && "start") || ""
        : drifting && wide ? "wide"
        : drifting && ready ? "release"
        : drifting && !learned.balance ? "balance"
        : !learned.nitro && nitro && !drifting ? "nitro"
        : !learned.brake && bend && fast ? "brake"
        : !learned.drift && bend && speed > 25 ? "drift" : "");
    },
    // The player switched between touch and keys, or changed a driving setting.
    words(byTouch, auto, brakes) { words = wording(byTouch, auto, brakes); shown = ""; },
    learn(key) { if (!learned[key]) { learned[key] = true; store.set("learned2", learned); } },
    hide: () => show("")
  };
}
