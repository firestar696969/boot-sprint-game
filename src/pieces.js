// The pieces of a track that a player builds. A built track is nothing more than its id: "made-",
// the number of the place, an "s" if it is stormy or a "z" if it is night, and one letter for each piece, such as
// "made-3sbcmfgn". So a link holds the whole track, and nothing has to be kept anywhere.
//
// Each piece is three steps of road. turn = how much the road bends at each step (left is more than
// zero), climb = how many metres it rises, and has = what stands on it. Never change or remove a line
// or reorder the places: links that people have shared would lead to another road. Only add letters.
// There are no vowels among the letters, so an id never spells a word.
export const GAP = 62;                                      // metres to a step
export const PIECES = {
  b: { name: "Straight", turn: [0, 0, 0] },
  c: { name: "Bend left", turn: [.21, .21, .21] },
  d: { name: "Bend right", turn: [-.21, -.21, -.21] },
  f: { name: "Sharp left", turn: [.8, .4, 0] },
  g: { name: "Sharp right", turn: [-.8, -.4, 0] },
  h: { name: "Left, then right", turn: [.6, -1.1, .5] },
  j: { name: "Right, then left", turn: [-.6, 1.1, -.5] },
  k: { name: "Climb", climb: [5, 7, 4], icon: "⛰️" },
  l: { name: "Drop", climb: [-5, -7, -4], icon: "🎢" },
  m: { name: "Jump", has: "ramp", icon: "🚀" },
  n: { name: "Tunnel", has: "tunnel", icon: "🚇" },
  p: { name: "Loose ground", has: "patch", icon: "🟤" }
};
export const LEAST = 6, MOST = 20;                          // how many pieces a track may have
const TURNED = 1.31, LOW = -20, HIGH = 36;                  // the road may never point backwards, or get too high or low

// Where a row of pieces leaves the road: h = the way it points, y = how high it is.
export function endOf(list) {
  let h = 0, y = 0; for (const c of list) { for (const t of PIECES[c].turn || []) h += t; for (const u of PIECES[c].climb || []) y += u; }
  return { h, y };
}
// Why a piece cannot come next, in words, or "" when it can.
export function whyNot(list, c) {
  if (list.length >= MOST) return "The track is as long as it can be.";
  const { h, y } = endOf([...list, c]);
  if (h > TURNED) return "The road points as far left as it can. Turn right first.";
  if (h < -TURNED) return "The road points as far right as it can. Turn left first.";
  if (y > HIGH) return "That is as high as the road goes. Add a drop first."; if (y < LOW) return "That is as low as the road goes. Add a climb first.";
  return "";
}

// Take an id apart, or return null when it is not a proper built track.
export function readMade(id) {
  const m = /^made-([0-8])([sz]?)([b-df-hj-np]{6,20})$/.exec(id); if (!m) return null;
  const list = []; for (const c of m[3]) { if (whyNot(list, c)) return null; list.push(c); }
  return { place: +m[1], sky: m[2], pieces: m[3] };
}
export const madeId = (place, sky, list) => `made-${place}${sky}${list.join("")}`;                 // sky: "s" for a storm, "z" for night

// The points of the road, on from (0, 0, 70) where every track begins. Each is { x, y, z }.
export function pointsOf(pieces) {
  let h = 0, x = 0, y = 0, z = 70; const out = [];
  for (const c of pieces) for (let i = 0; i < 3; i++) {
    h += PIECES[c].turn?.[i] || 0; y += PIECES[c].climb?.[i] || 0;
    x += Math.sin(h) * GAP; z += Math.cos(h) * GAP; out.push({ x, y, z });
  }
  return { out, h };
}

// A track nobody thought of yet: a fitting piece each time, seldom the same twice running.
export function surprise(random = Math.random) {
  const list = [], letters = "bccddffgghhjjkkllmmnp", want = 11 + Math.floor(random() * 5);
  for (let tries = 0; list.length < want && tries < 400; tries++) {
    const c = letters[Math.floor(random() * letters.length)];
    if (c === list.at(-1) || (!list.length && PIECES[c].has) || whyNot(list, c)) continue;
    list.push(c);
  }
  return list;
}
