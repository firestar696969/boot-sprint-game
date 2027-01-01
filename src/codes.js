// Room codes and track ids: small rules shared by the game and by the networking file.
export const MAX_PLAYERS = 4;
export const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";      // no I, O, 0 or 1: easy to read out

export const newCode = () => [...crypto.getRandomValues(new Uint8Array(6))].map(n => LETTERS[n % 32]).join("");
// Accepts a code typed by hand, or a whole invite link.
export const readCode = text => /^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(text).trim())?.[1].toUpperCase() || null;

// The ready-made messages friends can send each other. Only the number of the line is sent, so nobody
// can type anything to anyone. Add new ones at the end.
export const LINES = ["👋 Hello!", "👍 Good race!", "🔥 Nice drift!", "🔁 Again?", "😅 Oops!", "✅ Ready!", "⏳ Wait for me!", "👉 You pick!"];

// The only shapes a race track's id can have: a date, a permanent track (with m for mirrored and
// s for a storm or n for night), a practice code, or a track somebody built from pieces (pieces.js).
export const RACE_ID = "\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d|20)m?[sn]?|practice-[a-z0-9]{1,8}|made-[0-9][sz]?[b-df-hj-np]{6,20}";
// The open maps (world.js). What is found in each is saved under a name that ends like its id: "wheels",
// "wheels-isles" and so on, which is what ENDINGS is for. Add new ones at the end.
export const OPEN_MAPS = ["roam", "roam-isles", "roam-frontier", "roam-lake"], ENDINGS = OPEN_MAPS.map(id => id.slice(4));
// Everything friends may start together, including the open maps.
export const OPEN = new RegExp(`^(?:${OPEN_MAPS.join("|")})$`), TRACK = new RegExp(`^(?:${OPEN_MAPS.join("|")}|${RACE_ID})$`);
