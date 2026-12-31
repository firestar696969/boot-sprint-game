// Room codes and track ids: small rules shared by the game and by the networking file.
export const MAX_PLAYERS = 4;
export const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";      // no I, O, 0 or 1: easy to read out

export const newCode = () => [...crypto.getRandomValues(new Uint8Array(6))].map(n => LETTERS[n % 32]).join("");
// Accepts a code typed by hand, or a whole invite link.
export const readCode = text => /^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(text).trim())?.[1].toUpperCase() || null;

// The ready-made messages friends can send each other. Only the number of the line is sent, so nobody
// can type anything to anyone. Add new ones at the end.
export const LINES = ["👋 Hello!", "👍 Good race!", "🔥 Nice drift!", "🔁 Again?", "😅 Oops!"];

// The only shapes a race track's id can have: a date, a permanent track (with m for mirrored and
// s for a storm or n for night), a practice code, or a track somebody built from pieces (pieces.js).
export const RACE_ID = "\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?[sn]?|practice-[a-z0-9]{1,8}|made-[0-8][sz]?[b-df-hj-np]{6,20}";
// Everything friends may start together, including the two open maps.
export const OPEN = /^(?:roam|roam-isles)$/, TRACK = new RegExp(`^(?:roam|roam-isles|${RACE_ID})$`);
