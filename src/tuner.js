// Automatic graphics: finds the best picture this device can draw smoothly.
//
// While racing, main.js reports the frame rate every couple of seconds. If it is low, the picture
// gets one step simpler. If two steps in a row change nothing, the drawing was never the problem
// (many phones hold every page to 30 pictures a second to save battery), so the picture goes back
// to how it was and is left alone. A device that is far slower than that keeps the simplest picture.
const SLOW = 35, VERY_SLOW = 20, HELD = 24;     // frames a second
const HELPED = 1.08;                 // a step counts as a help if the frame rate rises by 8%

// From best to simplest: a preset from graphics.js, and how sharply it is drawn.
const ALL = [["high", 1.75], ["high", 1.25], ["medium", 1.25], ["medium", 1], ["low", 1], ["low", .8], ["low", .65]];
// The steps that look different on a screen with this many dots per point.
export const stepsFor = dots => ALL.filter(([level, sharp], k) => !k || ALL[k - 1][0] !== level || Math.min(dots, ALL[k - 1][1]) !== Math.min(dots, sharp));

// steps = the list above, start = where to begin, use(step, settled) = called after every change.
export function makeTuner(steps, start, use) {
  let at = start, good = start;      // good = the last step that was worth taking
  let before = 0, useless = 0, settled = false;
  // Done looking: stay at this level.
  const leave = step => { settled = true; at = step; use(steps[at], true); return true; };
  return {
    get at() { return at; },
    // Tell the tuner how the race is running. Returns true if it changed the picture.
    report(fps) {
      if (settled) return false;
      if (before) {
        if (fps >= before * HELPED) { useless = 0; good = at; }
        else if (++useless === 2 && fps >= HELD) return leave(good);
      }
      before = 0;
      if (fps >= SLOW) { useless = 0; good = at; return false; }
      if (at === steps.length - 1) return leave(useless && fps >= HELD ? good : at);
      before = fps; at = Math.min(steps.length - 1, at + (fps < VERY_SLOW ? 2 : 1)); use(steps[at], false);
      return true;
    }
  };
}
