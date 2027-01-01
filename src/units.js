// Kilometres or miles. Everything inside the game is measured in metres, and only the words and
// numbers on screen change. The first choice comes from the language the browser is set to:
// drivers in the United States and the United Kingdom use miles. Settings can change it.
import { store } from "./util.js";

// How many miles are in a kilometre, and feet in a metre.
const KM_TO_MILES = .621371, M_TO_FEET = 3.28084;
// Miles are usual in these countries, so the browser's language decides until the player does.
const guess = () => /-(US|GB|LR)$/i.test(navigator.language || "");
let miles = store.get("miles") ?? guess();

// Which one is on, and changing it. Remembered.
export const inMiles = () => miles;
export function useMiles(on) { miles = on; store.set("miles", on); }

// The words behind a number.
export const speedUnit = () => miles ? "mph" : "km/h";
export const speedNumber = kmh => kmh * (miles ? KM_TO_MILES : 1);             // for the dial
export const speedText = kmh => `${Math.round(speedNumber(kmh))} ${speedUnit()}`;
// A long way as text, such as 3.2 km or 2.0 miles.
export const farText = (km, digits = 1) => `${(km * (miles ? KM_TO_MILES : 1)).toFixed(digits)} ${miles ? "miles" : "km"}`;
// Goals and badges are set in round kilometres. "6 km" stays "6 km", and in miles it reads "3.7 miles".
export const goalText = km => miles ? `${+(km * KM_TO_MILES).toFixed(km < 50 ? 1 : 0)} miles` : `${km} km`;
// Short distances such as a jump, in metres or feet. "step" rounds a number that changes all the time.
export const nearText = (metres, step = 1) => `${Math.round(metres * (miles ? M_TO_FEET : 1) / step) * step} ${miles ? "ft" : "m"}`;
// How heavy a car is, in kilograms or pounds.
export const weightText = kg => miles ? `${(Math.round(kg * 2.20462 / 10) * 10).toLocaleString("en")} lb` : `${kg.toLocaleString("en")} kg`;
