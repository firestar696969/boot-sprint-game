// Things to do in the open maps: time trials through glowing gates, drift zones, speed traps and
// the longest jump. Each has a bronze, silver and gold target, and your best is kept in this browser.
//
// world.js builds one of these for each map and calls update() as the car moves. An event is
// { id, kind, name, medals: [bronze, silver, gold], x, z, h }, where x, z and h are a good place to
// start from and the way to face.
import * as THREE from "three";
import { clamp, label, store, bothSides } from "./util.js";
import { speedText, nearText } from "./units.js";

// A time as text, such as 1:05.3.
const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, "0")}`;
// The medals' names and pictures, by number (0 = none), and the colours of the gates.
const MEDALS = ["", "Bronze", "Silver", "Gold"], ICONS = ["", "🥉", "🥈", "🥇"];
const CYAN = 0x35d6ff, PURPLE = 0xb56bff, GOLD = 0xffc21f;
// How a result is written, and which way is better.
const KINDS = {
  trial: { icon: "⏱️", word: "Time trial", low: true, show: fmt }, drift: { icon: "🌀", word: "Drift zone", show: v => `${Math.round(v)} points` },
  trap: { icon: "📸", word: "Speed trap", show: speedText }, jump: { icon: "🪂", word: "Longest jump", show: v => nearText(v) }
};
// The medal for a result: 0 none, 1 bronze, 2 silver, 3 gold.
const medalFor = (e, v) => v == null || !v ? 0 : e.medals.filter(m => KINDS[e.kind].low ? v <= m : v >= m).length;

// map: what world.js knows about the map: id, ring = radius of the ring road, half = half a road's width,
// spokes = the angles of the roads out, free(x, z, room) = is there space here, pave = draw a strip of road,
// trials and zones = the routes. world = the scene group everything is added to.
export function makeEvents(world, map) {
  const { ring, half, spokes: S, free, pave, save } = map, TURN = Math.PI * 2;
  // A spot on the map from a direction (angle) and a distance from the middle.
  const polar = (a, r) => [Math.sin(a) * r, Math.cos(a) * r];
  // Points along a circle round the middle, or along the road through region k.
  const arc = (r, from, to, n) => Array.from({ length: n }, (_, i) => polar(from + (to - from) * (i + 1) / n, r));
  // Gates along one of the roads that lead outwards.
  const spoke = (k, from, to, n) => Array.from({ length: n }, (_, i) => polar(S[k], from + (to - from) * (i + 1) / n));
  // A path over open country: from spot to spot, always onwards, choosing places with no trees on them.
  function wild(from, far, n) {
    const pts = []; let a = from;
    for (let i = 0; i < n; i++) {
      a += .2; let best = polar(a, far);
      for (let k = 0; k < 40; k++) { const [x, z] = polar(a + map.random() * .06, far + (i % 2 ? 1 : -1) * (12 + map.random() * 34)); if (free(x, z, 9)) { best = [x, z]; break; } }
      pts.push(best);
    }
    return pts;
  }

  /* ---------- the list of events ---------- */
  const events = map.trials({ arc, spoke, wild, ring, S, TURN }).map((t, k) => ({ id: `trial${k}`, kind: "trial", ...t }));
  // Start pads stand beside the road (or on open ground), clear of trees.
  for (const e of events) {
    const [gx, gz] = e.route[0], [ax, az] = e.from, h = Math.atan2(gx - ax, gz - az); let spot = [ax, az];
    search: for (let along = 0; along < 60; along += 4) for (const side of e.open ? [0, 6, -6] : [half + 4.5, -half - 4.5]) {
      const x = ax - Math.sin(h) * along + Math.cos(h) * side, z = az - Math.cos(h) * along - Math.sin(h) * side; if (free(x, z, 5)) { spot = [x, z]; break search; }
    }
    [e.px, e.pz] = spot; e.h = Math.atan2(gx - e.px, gz - e.pz); e.x = e.px - Math.sin(e.h) * 14; e.z = e.pz - Math.cos(e.h) * 14;
  }
  // Drift zones: a stretch of ring road in each region, edged in purple.
  map.zones.forEach(([from, to, r = ring], k) => {
    const [x, z] = polar(from - 34 / r, r); events.push({ id: `drift${k}`, kind: "drift", name: map.zoneNames[k], medals: map.driftMedals, from, to, r, x, z, h: from - 34 / r + Math.PI / 2 });
    for (const d of [-half + .5, half - .5]) pave(Array.from({ length: 21 }, (_, i) => polar(from + (to - from) * i / 20, r + d)), .4, .07, PURPLE);
    for (const a of [from, to]) sign("DRIFT ZONE", ...polar(a, r), a + Math.PI / 2, half * 2 + 3, 7.6, "#b56bff", true);
  });
  map.traps.forEach((t, k) => { const [x, z] = polar(t.a, 40); events.push({ id: `trap${k}`, kind: "trap", name: map.trapNames[k], medals: [180, 210, 235], x, z, h: t.a }); });
  { const p = map.ramp; events.push({ id: "jump", kind: "jump", name: "Longest jump", medals: map.jumpMedals, x: p.x - Math.sin(p.dir) * 70, z: p.z - Math.cos(p.dir) * 70, h: p.dir }); }

  /* ---------- what they look like ---------- */
  const own = m => Object.assign(m, { userData: { own: true } });
  // A glowing material for gates and rings.
  const glow = (colour, opacity = 1) => own(new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(1.6), transparent: opacity < 1, opacity, depthWrite: opacity >= 1, side: THREE.DoubleSide }));
  // A sign on two legs. wide = across the road.
  function sign(words, x, z, h, width, high, colour, across) {
    const g = new THREE.Group(), steel = map.steel, reach = width / 2 - .3;
    for (const s of [-reach, reach]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(across ? .5 : .16, high, across ? .5 : .16), steel); leg.position.set(s, high / 2, 0); g.add(leg); }
    const face = label(words, width, across ? 2 : 1.1, "#11141d", colour); face.position.y = high; g.add(bothSides(face));
    g.position.set(x, 0, z); g.rotation.y = h + Math.PI; world.add(g);
  }
  const padRing = new THREE.RingGeometry(3.1, 4, 36), padBeam = new THREE.CylinderGeometry(.5, .5, 26, 8, 1, true), cyan = glow(CYAN), faint = glow(CYAN, .2);
  for (const e of events) if (e.kind === "trial") {
    const ringMesh = new THREE.Mesh(padRing, cyan), beam = new THREE.Mesh(padBeam, faint); ringMesh.rotation.x = -Math.PI / 2; ringMesh.position.set(e.px, .08, e.pz); beam.position.set(e.px, 13, e.pz); world.add(ringMesh, beam);
    sign("TIME TRIAL", e.px + Math.sin(e.h) * 5, e.pz + Math.cos(e.h) * 5, e.h, 4.4, 3.4, "#35d6ff");
  }
  // Two gates that move along the route: the next one, and a fainter one after it.
  const hoop = new THREE.TorusGeometry(half - .6, .26, 8, 40), tall = new THREE.CylinderGeometry(.6, .6, 60, 8, 1, true);
  const gates = [1, .3].map((o, k) => { const g = new THREE.Group(), m = glow(CYAN, o); g.add(new THREE.Mesh(hoop, m)); if (!k) g.add(new THREE.Mesh(tall, faint)); g.children[0].position.y = 1.6; g.visible = false; g.userData.skin = m; world.add(g); return g; });
  // Show the gates of the trial that is on, or the starting rings of all of them.
  function showGates() {
    gates.forEach((g, k) => {
      const at = trial && trial.route[next + k]; g.visible = !!at; if (!at) return;
      const from = trial.route[next + k - 1] || [trial.px, trial.pz]; g.position.set(at[0], 0, at[1]); g.rotation.y = Math.atan2(at[0] - from[0], at[1] - from[1]);
      g.userData.skin.color.set(next + k === trial.route.length - 1 ? GOLD : CYAN).multiplyScalar(1.6);
    });
  }

  /* ---------- playing them ---------- */
  const saved = () => { const v = store.get("events" + save); return v && typeof v === "object" ? v : {}; };
  // Speed traps and jumps were counted before there were events, so their records live where they always did.
  const bestOf = e => e.kind === "trap" ? store.get(`trap${save}${e.id.slice(4)}`) : e.kind === "jump" ? store.get("jump" + save) : saved()[e.id];
  let trial = null, next = 0, clock = 0, zone = null, score = 0, wasOn = null, bests = {};
  // The medals won on both maps are also kept in one list, "eventWins", for the badges in records.js.
  function noteWins() {
    const old = store.get("eventWins") || {}, now = Object.fromEntries(events.map(e => [map.id + "/" + e.id, medalFor(e, bests[e.id])]).filter(([k, m]) => m > (old[k] || 0)));
    if (Object.keys(now).length) store.set("eventWins", { ...old, ...now });
  }
  bests = Object.fromEntries(events.map(e => [e.id, bestOf(e)])); noteWins();
  // The medal you have for an event. When the driving changed, old times were cleared but the medals stayed.
  const medalOf = e => Math.max(medalFor(e, bests[e.id]), store.get("eventWins")?.[map.id + "/" + e.id] || 0);
  // Something was finished: save it if it is a best, and say how it went.
  function finish(e, v) {
    const was = bests[e.id], kind = KINDS[e.kind], better = !was || (kind.low ? v < was : v > was), medal = medalFor(e, v), had = medalOf(e);
    if (better) { if (e.kind === "trial" || e.kind === "drift") store.set("events" + save, { ...saved(), [e.id]: +v.toFixed(2) }); bests[e.id] = v; noteWins(); }
    const goal = medal < 3 ? `${MEDALS[medal + 1]} is ${kind.show(e.medals[medal])}` : "";
    return { text: `${ICONS[medal]} ${kind.show(v)}${better && was ? "  NEW BEST" : ""}`.trim(), more: `${e.name}. ${medal ? `${MEDALS[medal]} medal. ` : ""}${goal}`, secs: 2.4, tone: medal ? 1040 : 520, medal, fresh: medal > had };
  }
  // End whatever event is on, without a result.
  const stop = () => { trial = null; zone = null; showGates(); };

  return {
    events, stop,
    // The gate to drive to, for the tag on screen and the map.
    get target() { return trial ? { x: trial.route[next][0], z: trial.route[next][1], name: next === trial.route.length - 1 ? "Finish" : `Gate ${next + 1}` } : null; },
    // What to show at the top of the screen while something is going on.
    get line() {
      if (trial) { const want = [...trial.medals].reverse().find(m => clock <= m); return `⏱️ ${fmt(clock)}   Gate ${next + 1} of ${trial.route.length}${want ? `   ${MEDALS[trial.medals.indexOf(want) + 1]} ${fmt(want)}` : ""}`; }
      if (zone) { const want = zone.medals.find(m => score < m); return `🌀 ${Math.round(score)} points${want ? `   ${MEDALS[zone.medals.indexOf(want) + 1]} ${want}` : "   Gold!"}`; }
      return "";
    },
    // For the list of events.
    table: () => events.map(e => { const best = bests[e.id], medal = medalOf(e), k = KINDS[e.kind]; return { ...e, icon: k.icon, word: k.word, medal, best: best ? k.show(best) : "", want: medal < 3 ? `${MEDALS[medal + 1]}: ${k.show(e.medals[medal])}` : "Gold won" }; }),
    won: () => events.filter(medalOf).length,
    // A speed trap was crossed or a jump landed (world.js measures those). best = it beat the old record.
    record(id, v) { const e = events.find(q => q.id === id), n = finish(e, v); return n; },
    // busy = something else is going on (a duel), so nothing new starts.
    update(P, dt, busy) {
      if (busy) return null;
      // Time trials. Driving onto a pad starts one (again).
      const on = events.find(e => e.kind === "trial" && Math.hypot(P.x - e.px, P.z - e.pz) < 4.2) || null, fresh = on && on !== wasOn; wasOn = on;
      if (fresh) { trial = on; next = 0; clock = 0; zone = null; showGates(); return { text: on.name.toUpperCase(), more: "Drive through the gates", secs: 1.6, tone: 880 }; }
      if (trial) {
        clock += dt; const [gx, gz] = trial.route[next];
        if (Math.hypot(P.x - gx, P.z - gz) < half + 1) {
          next++; if (next < trial.route.length) { showGates(); return { tone: 700 + next * 20 }; }
          const e = trial, t = clock; stop(); return finish(e, t);
        }
        if (clock > trial.medals[0] * 1.6 + 8) { stop(); return { text: "TIME TRIAL OVER", more: "Drive onto the pad to try again", secs: 2, tone: 220 }; }
        return null;                                        // no drift zones in the middle of a trial
      }
      // Drift zones: points for how far sideways and how fast, until the end of the zone. Linking slides from side to side is the whole idea here,
      // so unlike on the tracks (P.worth) every slide counts in full. Swinging too hastily still ends the drift (P.weary, main.js).
      const r = Math.hypot(P.x, P.z), a = (Math.atan2(P.x, P.z) + TURN * 2) % TURN;
      const inside = events.find(e => e.kind === "drift" && Math.abs(r - e.r) < half + 6 && ((a - e.from) % TURN + TURN) % TURN < e.to - e.from) || null;
      if (inside && !zone) { zone = inside; score = 0; return { text: "DRIFT ZONE", more: "Swing left and right to stay sideways", secs: 1, tone: 880 }; }
      if (zone && inside === zone) { if (P.drifting && !P.air) score += Math.abs(Math.sin(clamp(P.lead, -.72, .72))) * Math.hypot(P.vx, P.vz) * dt * 10; }
      else if (zone) { const e = zone, v = score; zone = null; if (v > 20) return finish(e, v); }
      return null;
    }
  };
}
