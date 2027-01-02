// The garage: the cars you can drive, how each one handles, and how to unlock them.
// They feel very different, but over a whole lap they are close, so the medal times stay fair for all of them.
import { clamp, store } from "./util.js";
import { ENDINGS } from "./codes.js";

// What a car is made of (drive.js turns this into how it feels):
//   mass = kilograms, and what it brings to a crash. power = how hard the engine pulls for that weight. top = extra top speed (m/s).
//   gears = the speed (m/s) at which each gear runs out. shift = seconds a gear change takes.
//   rear = share of the engine's pull that goes to the rear wheels: 1 is rear-wheel drive, 0 front-wheel drive, between is both.
//   front = share of the weight on the front wheels. base = metres between the axles. tall = how high the weight sits.
//   lag = how slowly the weight moves about. lazy = how slowly it answers the wheel. swing = how hard it is to start or stop turning.
//   grip = on asphalt, loose = on dirt, sand and ice, wet = how much of a storm's slipperiness it feels (1 = all). tail = how well the rear holds on in a drift.
//   soft = how much the body leans and dives. fill = how fast the nitro tank fills.
// need = the ways to unlock it (any one of them is enough): the best medal won
// (1 bronze to 3 gold), gold wheels found in free roam, or medals or golds on the permanent tracks.
const plain = { mass: 1250, power: 400, top: 0, gears: [15, 25, 36, 47, 60, 80], shift: .2, rear: 1, front: .48, base: 2.6, tall: .5, lag: .13, lazy: 1, swing: 1.05, grip: 1.02, loose: 1, wet: 1, tail: .96, soft: 1, fill: 1, drag: .0009, glide: .2 };
// Every car. New ones go at the end, because links and saves count on the order.
export const CARS = {
  Comet: { ...plain, about: "All-rounder coupe: balanced, never far off the best on any road", need: null },
  Badger: { ...plain, about: "Rally hatch: best in storms and on loose ground", mass: 1180, power: 395, top: -2, rear: .55, front: .55, base: 2.5, tall: .58, lag: .17, loose: 1.6, wet: .25, soft: 1.35, need: { medal: 1, wheels: 3 } },
  Arrow: { ...plain, about: "Speedster: best on fast, dry roads. Nervous in storms", mass: 1080, power: 440, top: 3, gears: [16, 27, 39, 51, 64, 82], shift: .11, front: .42, base: 2.55, tall: .4, lag: .09, lazy: .88, swing: .92, grip: 1, loose: .85, wet: 1.2, tail: .9, soft: .65, need: { medal: 3, wheels: 8 } },
  Thumper: { ...plain, about: "Muscle car: the fastest in a straight line, long slides", mass: 1720, power: 520, top: 6, gears: [18, 32, 47, 62, 82], shift: .3, front: .55, base: 2.8, tall: .55, lag: .18, lazy: 1.18, swing: 1.2, grip: .98, tail: .9, soft: 1.3, need: { medals: 4, wheels: 14 } },
  Wisp: { ...plain, about: "Featherweight: best on twisty roads, runs out of speed on straights", mass: 760, power: 375, top: -2.5, shift: .14, front: .47, base: 2.35, tall: .4, lag: .08, lazy: .82, swing: .9, grip: 1.13, loose: .85, soft: .6, need: { golds: 5, wheels: 24 } },
  Pebble: { ...plain, about: "Tiny bubble car: fills its nitro twice as fast, so use it all the time", mass: 690, power: 385, top: -2, gears: [14, 23, 33, 44, 57, 78], shift: .18, rear: 0, front: .6, base: 2.05, tall: .55, lag: .12, lazy: .9, swing: 1, grip: 1.1, soft: 1.25, fill: 2, need: { medals: 7, wheels: 18 } },
  Mammoth: { ...plain, about: "Monster pickup: shrugs off barriers, sure-footed in storms and dirt, slow to turn", mass: 2600, power: 410, top: 0, gears: [15, 27, 41, 57, 78], shift: .32, rear: .5, front: .54, base: 3.2, tall: .85, lag: .25, lazy: 1.35, swing: 1.25, grip: .99, loose: 1.4, wet: .5, tail: 1, soft: 1.7, need: { medals: 11, wheels: 32 } },
  Gearloft: { ...plain, about: "Flying machine made of blocks: brass, cogs and a balloon. Light, floaty and quick with its nitro", mass: 900, power: 375, top: -1, gears: [15, 25, 36, 48, 62, 80], shift: .24, rear: 1, front: .5, base: 2.68, tall: .72, lag: .2, lazy: 1.02, swing: 1, grip: 1.03, loose: 1.1, tail: .97, soft: 1.45, fill: 1.15, need: null }
};
// How much of your speed is left after hitting a barrier. The heavier the car, the less it cares.
export const barge = car => clamp(1 - .27 * (1250 / car.mass) ** 1.2, .6, .9);

// Wheel colours, as [colour, stars needed]. Stars come from the daily goals (records.js).
export const RIMS = { Chrome: [0xd9dee6, 0], Black: [0x2a2d35, 3], White: [0xf6f8fb, 6], Bronze: [0xb0743a, 10], Red: [0xdd3a30, 15], Blue: [0x2f7cf6, 21], Green: [0x2fbf71, 28], Gold: [0xf2b32a, 36], Pink: [0xff5fa8, 45] };

// Medals are numbered 1 bronze, 2 silver, 3 gold. Only the best one you ever won is kept, plus
// the best on each permanent track.
const RANKS = { Bronze: 1, Silver: 2, Gold: 3 };
// The best medal on each track, as { track id: medal number }.
export const tourMedals = () => { const m = store.get("tour"); return m && typeof m === "object" ? m : {}; };
// Remember a medal, if it is better than the one this track already has.
export const winMedal = (name, id) => {
  const rank = RANKS[name] || 0;
  if (rank > (store.get("rank") || 0)) store.set("rank", rank);
  const all = tourMedals();
  if (id.startsWith("tour-") && rank > (all[id] || 0)) store.set("tour", { ...all, [id]: rank });
};
// From a medal's name to its number (1 to 3), and back.
export const rankOf = name => RANKS[name] || 0;
export const medalName = rank => Object.keys(RANKS).find(k => RANKS[k] === rank) || "";
// Gold wheels found on all the open maps.
const wheelsFound = () => ENDINGS.reduce((n, end) => n + (store.get("wheels" + end)?.length || 0), 0);
// May this car be driven yet?
export const unlocked = name => {
  const need = CARS[name].need; if (!need) return true;
  const won = Object.values(tourMedals());
  return wheelsFound() >= need.wheels || (need.medal && (store.get("rank") || 0) >= need.medal)
    || (need.medals && won.length >= need.medals) || (need.golds && won.filter(r => r === 3).length >= need.golds) || false;
};
// What is still missing, in words.
export const howToUnlock = name => {
  const need = CARS[name].need;
  const win = need.medal ? `Win ${need.medal > 1 ? "a gold medal" : "any medal"}` : need.medals ? `Win medals on ${need.medals} different tour tracks` : `Win gold on ${need.golds} tour tracks`;
  return `${win} or find ${need.wheels} gold wheels to unlock the ${name}.`;
};
