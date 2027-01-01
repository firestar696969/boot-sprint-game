import { clamp } from "./util.js";
// The little map: the whole road as clean lines, with an arrow for you and a dot for each rival.
// It helps you see how close the race is and what bends are coming.
export function makeMap(canvas) {
  // Two pictures: the one on screen, and a saved one of the road so it is only drawn once.
  const g = canvas.getContext("2d"), road = document.createElement("canvas");
  const W = canvas.width, H = canvas.height, pad = 10, k = 2;   // drawn at twice the size, for sharp lines
  canvas.width = road.width = W * k; canvas.height = road.height = H * k;
  g.scale(k, k);
  // toX and toY turn a place in the world into a place on the map. open = the drawing of an open map, if that is what it shows.
  let toX = () => 0, toY = () => 0, open = null;
  const SCALE = .26;                  // free roam: map pixels per metre, centred on you
  // A triangle pointing the way the car faces.
  const arrow = (x, y, h, paint) => {
    g.save(); g.translate(x, y); g.rotate(-h);
    g.beginPath(); g.moveTo(0, -9); g.lineTo(6.5, 7); g.lineTo(0, 3.5); g.lineTo(-6.5, 7); g.closePath();
    g.fillStyle = "#" + paint.toString(16).padStart(6, "0"); g.strokeStyle = "#ffd21f"; g.lineWidth = 2.5; g.stroke(); g.fill(); g.restore();
  };
  // Free roam: the roads, the frozen lake and the gold wheels still to find, around the car.
  // Wheels further away than the map reaches sit on its edge, to show which way to go.
  function drawOpen(P, paint, friends) {
    const X = x => W / 2 - (x - P.x) * SCALE, Y = z => H / 2 - (z - P.z) * SCALE;
    g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = "round";
    g.fillStyle = "rgba(120,200,255,.35)"; g.beginPath(); g.arc(X(open.lake.x), Y(open.lake.z), open.lake.r * SCALE, 0, Math.PI * 2); g.fill();
    if (open.lake.wide) { g.fillStyle = "rgba(20,24,34,.55)"; g.beginPath(); g.arc(X(0), Y(0), 46 * SCALE, 0, Math.PI * 2); g.fill(); }     // the island
    for (const [width, colour] of [[6, "rgba(8,11,20,.8)"], [2.4, "#ffffff"]]) {
      g.lineWidth = width; g.strokeStyle = colour;
      for (const pts of open.roads) { g.beginPath(); pts.forEach(([x, z], i) => i ? g.lineTo(X(x), Y(z)) : g.moveTo(X(x), Y(z))); g.stroke(); }
    }
    g.lineWidth = 1.5; g.strokeStyle = "#ff5d73"; g.beginPath(); g.arc(X(0), Y(0), open.edge * SCALE, 0, Math.PI * 2); g.stroke();
    // Events: blue rings are time trials, purple stretches of road are drift zones, and the big blue dot is the next gate.
    for (const e of open.events.events) {
      const x = X(e.px ?? e.x), y = Y(e.pz ?? e.z); g.lineWidth = 2.4;
      if (e.kind === "trial" && x > -5 && x < W + 5 && y > -5 && y < H + 5) { g.strokeStyle = "#35d6ff"; g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.stroke(); }
      if (e.kind === "drift") { g.lineWidth = 4; g.strokeStyle = "#b56bff"; g.beginPath(); for (let i = 0; i <= 8; i++) { const a = e.from + (e.to - e.from) * i / 8; g.lineTo(X(Math.sin(a) * e.r), Y(Math.cos(a) * e.r)); } g.stroke(); }
    }
    // Boost pads: small bright blue squares.
    g.fillStyle = "#35d6ff"; for (const p of open.pads) { const x = X(p.x), y = Y(p.z); if (x > 0 && x < W && y > 0 && y < H) g.fillRect(x - 2, y - 2, 4, 4); }
    // Things to knock over: little white squares.
    g.fillStyle = "#ffffff"; for (const s of open.smash.sites) { const x = X(s.x), y = Y(s.z); if (x > 0 && x < W && y > 0 && y < H) g.fillRect(x - 2, y - 2, 4, 4); }
    const aim = open.events.target;
    if (aim) { g.fillStyle = "#35d6ff"; g.strokeStyle = "#0b0e16"; g.lineWidth = 2; g.beginPath(); g.arc(clamp(X(aim.x), 7, W - 7), clamp(Y(aim.z), 7, H - 7), 5.5, 0, Math.PI * 2); g.fill(); g.stroke(); }
    for (const p of open.wheels) if (!open.found.has(p.n)) {
      const x = clamp(X(p.x), 5, W - 5), y = clamp(Y(p.z), 5, H - 5), near = x === X(p.x) && y === Y(p.z);
      g.fillStyle = "#ffc21f"; g.beginPath(); g.arc(x, y, near ? 3.6 : 2, 0, Math.PI * 2); g.fill();
    }
    // Friends: a dot in their colour, held at the edge of the map when they are further away.
    for (const f of friends) {
      const x = clamp(X(f.x), 9, W - 9), y = clamp(Y(f.z), 9, H - 9);
      g.fillStyle = "#" + f.paint.toString(16).padStart(6, "0"); g.strokeStyle = "#0b0e16"; g.lineWidth = 2;
      g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill(); g.stroke();
      if (f.hot) { g.strokeStyle = "#ff3b4e"; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 8, 0, Math.PI * 2); g.stroke(); }     // this one is "it"
    }
    arrow(W / 2, H / 2, P.h, paint);
  }

  return {
    // Draw the road once per track; it is reused every frame.
    load(track) {
      open = track.roam ? track : null; if (open) return;
      const pts = track.S.slice(track.start, track.finish).map(s => s.pos);
      const xs = pts.map(p => p.x), zs = pts.map(p => p.z);
      const minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
      const scale = Math.min((W - pad * 2) / Math.max(1, maxX - minX), (H - pad * 2) / Math.max(1, maxZ - minZ));
      // Start is at the bottom. x is flipped so left on the map matches left on screen.
      toX = p => W / 2 - (p.x - (minX + maxX) / 2) * scale;
      toY = p => H / 2 - (p.z - (minZ + maxZ) / 2) * scale;
      const r = road.getContext("2d"); r.setTransform(k, 0, 0, k, 0, 0); r.clearRect(0, 0, W, H);
      r.lineJoin = r.lineCap = "round";
      for (const [width, colour] of [[10, "rgba(8,11,20,.8)"], [5, "rgba(53,214,255,.45)"], [2.2, "#ffffff"]]) {
        r.lineWidth = width; r.strokeStyle = colour; r.beginPath();
        pts.forEach((p, i) => i ? r.lineTo(toX(p), toY(p)) : r.moveTo(toX(p), toY(p))); r.stroke();
      }
      r.fillStyle = "#0a84c6"; for (const p of track.pads) { r.beginPath(); r.arc(toX(p), toY(p), 2.6, 0, Math.PI * 2); r.fill(); }      // boost pads
      const end = pts.at(-1); r.fillStyle = "#ffd21f"; r.fillRect(toX(end) - 5, toY(end) - 3, 10, 6);     // finish line
    },
    draw(player, rivals, paint) {
      if (open) return drawOpen(player, paint, rivals);
      g.clearRect(0, 0, W, H); g.drawImage(road, 0, 0, W, H);
      g.lineWidth = 2; g.strokeStyle = "#0b0e16";
      for (const r of rivals) {
        g.beginPath(); g.arc(toX(r), toY(r), 4.5, 0, Math.PI * 2);
        g.fillStyle = "#" + r.paint.toString(16).padStart(6, "0"); g.fill(); g.stroke();
      }
      arrow(toX(player), toY(player), player.h, paint);             // you, pointing the way you face
    }
  };
}
