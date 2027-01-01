// The driving lesson: a wide, empty road and eight short steps, each finished by doing the thing.
// main.js starts it for the track called "lesson" and tells it what the car is doing.
import { $ } from "./util.js";
import { keyNames } from "./keys.js";
import { speedText } from "./units.js";

// The wording of each step for a keyboard, a phone and a controller. "need" says when it is done:
// c = what the car is doing now, m = what has been counted since the step began.
// "help" is added when a step is taking a while.
const STEPS = [
  { title: "Speed up", keys: () => `Hold ${keyNames("gas").join(" or ")} to accelerate.`, touch: "Hold Gas to accelerate.", pad: "Hold the right trigger to accelerate.",
    auto: "Your car accelerates by itself. Just steer.", need: c => c.speed > 24 },
  { title: "Steer", keys: () => `Steer left with ${keyNames("left").join(" or ")} and right with ${keyNames("right").join(" or ")}. Try both.`, touch: "Slide your thumb on the arrows, left and right. Try both.",
    pad: "Push the left stick left and right. Try both.", need: (c, m) => m.left > .4 && m.right > .4 },
  { title: "Brake", keys: () => `Your car is heavy, so slow down before a sharp bend, not in it. Hold ${keyNames("brake").join(" or ")} now.`, touch: "Your car is heavy, so slow down before a sharp bend, not in it. Hold Brake now.",
    pad: "Your car is heavy, so slow down before a sharp bend, not in it. Hold the left trigger now.", need: (c, m) => m.brake > .5 },
  { title: "Drift", keys: () => `Steer and hold ${keyNames("drift")[0]}. The back of the car slides out.`, touch: "Steer and hold Drift. The back of the car slides out.", pad: "Steer and hold X. The back of the car slides out.",
    help: () => `Go faster than ${speedText(80)} first, and keep steering the same way.`, need: (c, m) => m.drift > .5 },
  { title: "Balance it", all: "The bar below your car shows how wide you slide. Steer in to slide wider and the other way to slide less. Keep the marker in the green.",
    help: "Too little and the tyres grip again. Too much and you spin.", need: (c, m) => m.green > 1.2 },
  { title: "Drift boost", all: "Drift until your smoke turns blue, then straighten up for a boost.",
    help: "Stay in the green for a full second first.", need: (c, m) => m.boost > 0 },
  { title: "Nitro", keys: () => `Drifting fills the nitro bar. It is full now: press ${keyNames("nitro")[0]}.`, touch: "Drifting fills the nitro bar. It is full now: tap Nitro.", pad: "Drifting fills the nitro bar. It is full now: press LB or RB.",
    begin: P => { P.nitro = 1; }, need: (c, m) => m.nitro > 0 },
  { title: "Back on track", keys: () => `Stuck or facing the wrong way? Press ${keyNames("reset")[0]}. Try it now.`, touch: "Stuck or facing the wrong way? Tap ↺. Try it now.", pad: "Stuck or facing the wrong way? Press Y. Try it now.",
    need: (c, m) => m.reset > 0 }
];
const HELP_AFTER = 14, PRAISE = 1.3;      // seconds

// done(at) is called when a step is finished, and over() after the last one.
export function makeLesson({ done, over }) {
  let at = -1, m = null, praise = 0, shown = "";
  // The text of this step, fitting the controls: accelerating by itself, controller, touch or keyboard.
  const words = how => { const s = STEPS[at], t = s.all || (how.auto && s.auto) || s[how.pad ? "pad" : how.touch ? "touch" : "keys"]; return typeof t === "function" ? t() : t; };
  // On to the next step, with everything that is counted back at 0.
  const next = P => { at++; m = { left: 0, right: 0, brake: 0, drift: 0, green: 0, boost: 0, nitro: 0, reset: 0, secs: 0 }; STEPS[at]?.begin?.(P); };
  return {
    get at() { return at; }, steps: STEPS.length,
    // Something that happens in an instant: "boost", "nitro" or "reset".
    did(what) { if (m) m[what]++; },
    // Runs with the physics. c = { speed, steer (1 left, -1 right), drifting, braking }.
    update(dt, c, P, how) {
      if (at < 0) next(P);
      if (at >= STEPS.length) return;
      if (praise > 0) { if ((praise -= dt) <= 0) { next(P); if (at >= STEPS.length) return over(); } else return; }
      m.secs += dt; if (c.steer > .3) m.left += dt; if (c.steer < -.3) m.right += dt; if (c.drifting) m.drift += dt; if (c.green) m.green += dt; if (c.braking) m.brake += dt;
      const s = STEPS[at], good = s.need(c, m) && m.secs > 1.2;          // long enough to have read it
      const text = good ? "Nice!" : words(how) + (s.help && m.secs > HELP_AFTER ? " " + (s.help.call ? s.help() : s.help) : "");
      if (text !== shown) { shown = text; $("#lesson").className = good ? "good" : ""; $("#lessonStep").textContent = `${at + 1} of ${STEPS.length}: ${s.title}`; $("#lessonText").textContent = text; }
      if (good) { praise = PRAISE; done(at); }
    }
  };
}
