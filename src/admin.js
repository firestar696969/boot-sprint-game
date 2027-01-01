// The admin car: a silly fast car for the owner of the game, to play alone with.
//
// It is unlocked by typing a secret phrase into the box for loading progress (Settings, Saved progress). Only a
// fingerprint of the phrase (its SHA-256) is in the code. The code is public, and nobody can work the phrase out from that.
// After that, Settings has a switch for it. While it is switched on:
//   - the car is added to the garage (addAdminCar). Otherwise the game does not know it, so friends and shared links can't bring it in.
//   - nothing that is won is kept: util.js puts it all in a pretend store, which is gone when the switch goes off.
//   - playing with friends and sharing results are switched off (main.js and the "admin" class in style.css).
// The switch lasts until the tab is closed. Each change opens the page again, so nothing from before is left in memory.
import { store, pretending, pretend } from "./util.js";
import { CARS } from "./garage.js";

// The fingerprint (SHA-256) of the phrase. The phrase itself can't be worked out from it.
const FINGERPRINT = "a9f7587609c052f5106eab48c490215d09fa36720674c24a5c80bd3f8ed80a82";
export const adminOn = pretending;                         // is the admin car out now?
export const adminKnown = () => store.get("admin") === true; // has the phrase been typed in this browser?

// Is this text the phrase? Capitals and spaces around it don't matter.
export async function isPhrase(text) {
  const plain = text.trim().toLowerCase(); if (!plain || plain.length > 60 || !globalThis.crypto?.subtle) return false;
  const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(plain)));
  return [...bytes].map(b => b.toString(16).padStart(2, "0")).join("") === FINGERPRINT;
}
// Switch the admin car on or off. The caller opens the page again afterwards.
export function setAdmin(on) { if (on) store.set("admin", true); pretend(on); }

// What the car is made of (see garage.js). boss = the nitro never runs out, it never spins out, and barriers cost it nothing.
if (adminOn) CARS.Admin = {
  ...CARS.Arrow, about: "The boss of the road: endless nitro, and barriers bounce off. Nothing you win with it is saved.",
  mass: 2400, power: 1500, top: 45, gears: [22, 42, 64, 88, 125], shift: .06, rear: .6, front: .5, lag: .07, lazy: .8, swing: .8, grip: 1.9, loose: 2.4, tail: 1, fill: 1, need: null, boss: true
};
