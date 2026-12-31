// The garage: the cars you can drive, how each one handles, and how to unlock them.
// The numbers are small changes to the tuning in main.js, so the medal times stay fair.
import { store } from "./util.js";
import { ENDINGS } from "./codes.js";

// top = extra top speed (m/s), accel = how hard it pulls, grip = on asphalt, loose = on dirt,
// sand and ice, fill = how fast the nitro tank fills, tough = barriers take little speed. need = the ways to unlock it (any one of them is enough): the best medal won
// (1 bronze to 3 gold), gold wheels found in free roam, or medals or golds on the permanent tracks.
export const CARS = {
  Comet: { about: "All-rounder coupe", top: 0, accel: 1, grip: 1, loose: 1, need: null },
  Badger: { about: "Rally hatch: grips loose ground", top: -2, accel: 1.1, grip: 1.15, loose: 1.45, need: { medal: 1, wheels: 3 } },
  Arrow: { about: "Speedster: fastest, slides more", top: 3, accel: .97, grip: .86, loose: .9, need: { medal: 3, wheels: 8 } },
  Thumper: { about: "Muscle car: huge launch, heavy in bends", top: 1, accel: 1.24, grip: .9, loose: 1, need: { medals: 4, wheels: 14 } },
  Wisp: { about: "Featherweight: sticks to corners, lower top speed", top: -2, accel: 1.04, grip: 1.26, loose: .85, need: { golds: 5, wheels: 24 } },
  Pebble: { about: "Tiny bubble car: nitro fills faster, lower top speed", top: -3, accel: 1.16, grip: 1.12, loose: 1, fill: 1.4, need: { medals: 7, wheels: 18 } },
  Mammoth: { about: "Monster pickup: barriers barely slow it down", top: -1, accel: 1.06, grip: .96, loose: 1.4, tough: true, need: { medals: 11, wheels: 32 } }
};

// Wheel colours, as [colour, stars needed]. Stars come from the daily goals (records.js).
export const RIMS = { Chrome: [0xd9dee6, 0], Black: [0x2a2d35, 3], White: [0xf6f8fb, 6], Bronze: [0xb0743a, 10], Red: [0xdd3a30, 15], Blue: [0x2f7cf6, 21], Green: [0x2fbf71, 28], Gold: [0xf2b32a, 36], Pink: [0xff5fa8, 45] };

// Medals are numbered 1 bronze, 2 silver, 3 gold. Only the best one you ever won is kept, plus
// the best on each permanent track.
const RANKS = { Bronze: 1, Silver: 2, Gold: 3 };
export const tourMedals = () => { const m = store.get("tour"); return m && typeof m === "object" ? m : {}; };
export const winMedal = (name, id) => {
  const rank = RANKS[name] || 0;
  if (rank > (store.get("rank") || 0)) store.set("rank", rank);
  const all = tourMedals();
  if (id.startsWith("tour-") && rank > (all[id] || 0)) store.set("tour", { ...all, [id]: rank });
};
export const rankOf = name => RANKS[name] || 0;
export const medalName = rank => Object.keys(RANKS).find(k => RANKS[k] === rank) || "";
// Gold wheels found on all the open maps.
const wheelsFound = () => ENDINGS.reduce((n, end) => n + (store.get("wheels" + end)?.length || 0), 0);
export const unlocked = name => {
  const need = CARS[name].need; if (!need) return true;
  const won = Object.values(tourMedals());
  return wheelsFound() >= need.wheels || (need.medal && (store.get("rank") || 0) >= need.medal)
    || (need.medals && won.length >= need.medals) || (need.golds && won.filter(r => r === 3).length >= need.golds) || false;
};
export const howToUnlock = name => {
  const need = CARS[name].need;
  const win = need.medal ? `Win ${need.medal > 1 ? "a gold medal" : "any medal"}` : need.medals ? `Win medals on ${need.medals} different tour tracks` : `Win gold on ${need.golds} tour tracks`;
  return `${win} or find ${need.wheels} gold wheels to unlock the ${name}.`;
};
