// The "Build a track" screen: pick a place, add pieces one by one and watch the road grow on a map.
// The rules for the pieces are in pieces.js. What you are building, and the last few built tracks you
// raced (your own and those from friends' links), are remembered in this browser only.
import { $, store } from "./util.js";
import { BIOMES, describe } from "./places.js";
import { PIECES, LEAST, MOST, whyNot, readMade, madeId, pointsOf, surprise } from "./pieces.js";
import { farText } from "./units.js";

const KEEP = 8, PLACES = Object.keys(BIOMES).slice(0, 10);
const SKIES = [["#buildDay", ""], ["#buildNight", "z"], ["#buildStorm", "s"]];          // the three kinds of weather, as pieces.js writes them
const COLOURS = { ramp: "#ff8a3d", tunnel: "#9fb0d0", patch: "#c08a55" };

// Draw a road seen from above, starting at the bottom. The newest piece is yellow, and ramps, tunnels
// and loose ground have their own colours. Also used, without the extras, for the piece buttons.
function draw(pic, pieces, { wide = 5, extras = true, room = 16 } = {}) {
  const g = pic.getContext("2d"), W = pic.width, H = pic.height, pts = [{ x: 0, y: 0, z: extras ? 0 : 40 }, { x: 0, y: 0, z: 70 }, ...pointsOf(pieces).out];
  const xs = pts.map(p => p.x), zs = pts.map(p => p.z), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  const k = Math.min((W - room * 2) / Math.max(x1 - x0, 1), (H - room * 2) / Math.max(z1 - z0, 1), extras ? .5 : .2), X = p => W / 2 - (p.x - (x0 + x1) / 2) * k, Y = p => H / 2 - (p.z - (z0 + z1) / 2) * k;
  // A smooth line through points a to b.
  const line = (a, b, width, colour) => {
    g.lineWidth = width; g.strokeStyle = colour; g.beginPath(); g.moveTo(X(pts[a]), Y(pts[a]));
    for (let i = a; i < b; i++) {
      const [p, q, r, s] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]];
      g.bezierCurveTo(X(q) + (X(r) - X(p)) / 6, Y(q) + (Y(r) - Y(p)) / 6, X(r) - (X(s) - X(q)) / 6, Y(r) - (Y(s) - Y(q)) / 6, X(r), Y(r));
    }
    g.stroke();
  };
  g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = "round"; const last = pts.length - 1;
  line(0, last, wide + 6, "rgba(8,11,20,.8)"); line(0, last, wide, "#ffffff"); if (!extras) return;
  [...pieces].forEach((c, n) => { const colour = COLOURS[PIECES[c].has]; if (colour) line(1 + n * 3, 4 + n * 3, wide, colour); });
  if (pieces.length) line(last - 3, last, wide, "#ffd21f");
  g.fillStyle = "#5ad27a"; g.beginPath(); g.arc(X(pts[0]), Y(pts[0]), wide + 1, 0, 7); g.fill();                    // the start
}

// race(id) starts a race. best(id) gives your best time on a track as text, or "".
export function makeBuilder({ race, best }) {
  const half = String(store.get("draft") || "").split(".");
  // A track of fewer than six pieces is not a real id yet, so the draft is kept as "place.sky.pieces".
  let list = [...half[2] || ""].filter((c, i, all) => PIECES[c] && !whyNot(all.slice(0, i), c));
  let place = Math.min(8, Math.max(0, Math.floor(+half[0]) || 0)), sky = ["s", "z"].includes(half[1]) ? half[1] : "";
  const made = () => (store.get("made") || []).filter(id => typeof id === "string" && readMade(id));

  // One button for each kind of piece, with a drawing or a small picture of it.
  const buttons = Object.entries(PIECES).map(([c, piece]) => {
    const b = document.createElement("button"), text = document.createElement("span"); let pic;
    if (piece.icon) { pic = document.createElement("i"); pic.textContent = piece.icon; } else { pic = document.createElement("canvas"); pic.width = pic.height = 64; draw(pic, c, { wide: 7, extras: false, room: 9 }); }
    pic.ariaHidden = "true"; text.textContent = piece.name; b.type = "button"; b.append(pic, text);
    // A button that cannot be used now stays reachable, and says why.
    b.onclick = () => { const why = whyNot(list, c); if (why) { $("#buildInfo").textContent = why; return; } list.push(c); refresh(); };
    return [c, b];
  });
  $("#pieceList").replaceChildren(...buttons.map(([, b]) => b));
  $("#buildPlace").append(...PLACES.map((p, i) => new Option(`${BIOMES[p].emoji} ${BIOMES[p].label}`, i)));

  function refresh() {
    store.set("draft", `${place}.${sky}.${list.join("")}`);
    $("#buildPlace").value = place; for (const [id, s] of SKIES) $(id).ariaPressed = String(s === sky);
    draw($("#buildMap"), list.join("")); const few = LEAST - list.length, km = (list.length * 186 + 230) / 1000;
    $("#buildMap").ariaLabel = list.length ? `Map of your track: ${list.map(c => PIECES[c].name.toLowerCase()).join(", ")}` : "Map of your track, still empty";
    $("#buildInfo").textContent = few > 0 ? `${list.length ? "" : "Start with any piece. "}${few} more piece${few === 1 ? "" : "s"} and you can race it.` : `${describe(madeId(place, sky, list)).name}: ${farText(km)}, ${list.length} of ${MOST} pieces.`;
    for (const [c, b] of buttons) b.ariaDisabled = String(!!whyNot(list, c));
    $("#buildGo").disabled = few > 0; $("#buildUndo").disabled = $("#buildClear").disabled = !list.length;
    const ids = made(); $("#madeHead").hidden = $("#madeNote").hidden = !ids.length;
    $("#madeList").replaceChildren(...ids.map(id => {
      const { pieces } = readMade(id), d = describe(id), b = document.createElement("button"), pic = document.createElement("canvas"), text = document.createElement("span"), info = document.createElement("small");
      pic.width = pic.height = 96; pic.ariaHidden = "true"; draw(pic, pieces, { wide: 4, room: 10 }); text.textContent = `${BIOMES[d.place].emoji} ${d.name}`; info.textContent = best(id) || "Not finished yet";
      b.type = "button"; b.className = "trackpick"; b.append(pic, text, " ", info); b.onclick = () => { edit(id); $("#buildGo").focus(); }; return b;
    }));
  }
  // Put a built track on the table, to race it again or change it.
  function edit(id) { const m = readMade(id); if (!m) return; place = m.place; sky = m.sky; list = [...m.pieces]; refresh(); }

  $("#buildPlace").onchange = e => { place = +e.target.value; refresh(); };
  for (const [id, s] of SKIES) $(id).onclick = () => { sky = s; refresh(); };
  $("#buildUndo").onclick = () => { list.pop(); refresh(); if (!list.length) buttons[0][1].focus(); };
  $("#buildClear").onclick = () => { list = []; refresh(); buttons[0][1].focus(); };
  $("#buildLuck").onclick = () => { list = surprise(); place = Math.floor(Math.random() * PLACES.length); refresh(); };
  $("#buildGo").onclick = () => race(madeId(place, sky, list));
  return {
    refresh, edit,
    // Put the kept tracks at the end of a menu, for racing them with friends.
    offer(menu) {
      menu.querySelector("optgroup")?.remove(); const ids = made(); if (!ids.length) return;
      const group = document.createElement("optgroup"); group.label = "Built tracks"; menu.append(group);
      group.append(...ids.map(id => { const d = describe(id); return new Option(`${BIOMES[d.place].emoji} ${d.name}${d.storm ? ", storm" : d.night ? ", night" : ""}`, id); }));
    },
    // A built track is being raced: remember it. The oldest ones make room.
    remember(id) { if (readMade(id)) store.set("made", [id, ...made().filter(x => x !== id)].slice(0, KEEP)); }
  };
}
