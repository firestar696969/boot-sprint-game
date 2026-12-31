// The garage: the three cars you can drive, how each one handles, and how to unlock them.
// The numbers are small changes to the tuning in main.js, so the medal times stay fair.
import { store } from "./util.js";

export const CARS = {
  Comet: { about: "All-rounder coupe", top: 0, accel: 1, grip: 1, loose: 1, need: null },
  Badger: { about: "Rally hatch: grips loose ground", top: -2, accel: 1.1, grip: 1.15, loose: 1.45, need: { medal: 1, wheels: 3 } },
  Arrow: { about: "Speedster: fastest, slides more", top: 3, accel: .97, grip: .86, loose: .9, need: { medal: 3, wheels: 8 } }
};

// Medals are numbered 1 bronze, 2 silver, 3 gold. Only the best one you ever won is kept.
export const winMedal = name => {
  const rank = { Bronze: 1, Silver: 2, Gold: 3 }[name] || 0;
  if (rank > (store.get("rank") || 0)) store.set("rank", rank);
};
// A car opens with a good enough medal in a race, or enough gold wheels found in free roam.
export const unlocked = name => {
  const need = CARS[name].need;
  return !need || (store.get("rank") || 0) >= need.medal || (store.get("wheels")?.length || 0) >= need.wheels;
};
export const howToUnlock = name => {
  const need = CARS[name].need;
  return `Win ${need.medal > 1 ? "a gold medal" : "any medal"} or find ${need.wheels} gold wheels to unlock the ${name}.`;
};
