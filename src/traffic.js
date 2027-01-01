// Other cars in the open maps. Everyday traffic keeps to its side of the road, slows down for you
// and gives a near miss when you squeeze past. The three rivals cruise about too: stay close behind
// one for a moment and they will race you along the road, through four golden rings. That is a duel.
//
// Cars follow closed loops made from the map's own roads. Nothing here is saved or sent, and there
// is no traffic while friends are playing, because each player would see different cars.
import * as THREE from "three";
import { shape, cube, cyl } from "./places.js";
import { solid } from "./track.js";
import { clamp, lerp, turnTo } from "./util.js";
import { nearText } from "./units.js";
import { pool } from "./night.js";

const SIDE = 3.4;                 // how far from the middle of the road they drive
const SEE = 26;                   // how far ahead a driver looks, in metres
const PAINT = [0xe8ebf0, 0x3b6fb6, 0xc9483f, 0x4a5262, 0xe0a63a, 0x5d9c6b, 0x8fb7c9, 0xb7b2a6];
const DUEL = { near: 15, wait: 1.4, length: 1200, rings: 4, reach: 12, rest: 16 };       // metres to stay within, seconds to do it for, how long the race is, how many rings, how close counts as through one, seconds before the next duel
const RACE_SPEED = { "Apex Annie": 56, "Dusty Miles": 52, "Backfire Bob": 47.5 };

// Three simple bodies: a hatchback, a van and a pickup. White parts take the colour of the car.
const wheels = (x, z) => [[x, z], [-x, z], [x, -z], [-x, -z]].map(([a, b]) => { const g = cyl(.42, .42, .34, 10); g.rotateZ(Math.PI / 2); return [g, 0x17191f, a, .42, b]; });
// The lamps at the front and back of a car.
const lights = (z, back, y) => [[cube(1.5, .18, .06), 0xfff3c8, 0, y, z], [cube(1.5, .18, .06), 0xff3a30, 0, y, -back]];
// The kinds of cars in the traffic, made of a few blocks each.
const BODIES = [
  () => shape([[cube(1.8, .62, 4), 0xffffff, 0, .72], [cube(1.6, .58, 2.2), 0x1b2230, 0, 1.3, -.35], [cube(1.5, .12, 1.8), 0xffffff, 0, 1.62, -.4], ...lights(2.02, 2.02, .78), ...wheels(.82, 1.25)]),
  () => shape([[cube(1.95, 1.75, 4.6), 0xffffff, 0, 1.4], [cube(1.75, .62, .1), 0x1b2230, 0, 1.75, 2.3], [cube(1.99, .5, 1), 0x1b2230, 0, 1.75, 1.35], ...lights(2.33, 2.33, .8), ...wheels(.86, 1.5)]),
  () => shape([[cube(1.9, .6, 4.9), 0xffffff, 0, .85], [cube(1.7, .75, 1.6), 0x1b2230, 0, 1.45, .45], [cube(1.6, .12, 1.4), 0xffffff, 0, 1.86, .4], [cube(1.5, .1, 1.9), 0x2a2f3a, 0, 1.17, -1.4], ...lights(2.47, 2.47, .9), ...wheels(.86, 1.55)])
];

// Draw a rival's real car where c says it is: wheels, lean, brake lights and flames. Going hard round a bend the tail swings out, on
// the same kind of spring as in the races (racing.js), so it takes a moment to come round and a moment to come back.
export function pose(rival, c, dt, hot) {
  const pull = c.v * c.turn / 26, tail = Math.abs(pull) > .55 && c.v > 18 ? Math.sign(pull) * rival.slide * clamp(Math.abs(pull), 0, 1.1) : 0;
  for (let left = Math.min(dt, .1); left > 0; left -= 1 / 60) { const t = Math.min(left, 1 / 60); c.slipV = (c.slipV || 0) + ((tail - (c.slip || 0)) * 24 - (c.slipV || 0) * 6.4) * t; c.slip = (c.slip || 0) + c.slipV * t; }
  rival.slip = c.slip || 0; rival.x = c.x; rival.z = c.z; rival.air = (c.y || 0) > (c.ground || 0) + .2;
  const { car } = rival, u = car.userData; car.visible = c.size > .02; car.position.set(c.x, 0, c.z); car.scale.setScalar(Math.max(.02, c.size)); car.rotation.set(0, c.h + rival.slip, 0); rival.v = c.v;
  u.body.rotation.z = clamp(c.v * c.turn / 42, -1, 1) * .085; u.body.rotation.x = -clamp(c.push / 36, -1, 1) * .065;
  const braking = c.push < -7; u.halo.visible = braking; u.brake.emissiveIntensity = braking ? 3.4 : 2;
  for (const w of u.wheels) { w.spin.rotation.x += c.v * dt / .52; if (w.front) w.hub.rotation.y = clamp(c.turn * .5 - rival.slip * 1.1, -.5, .5); }
  for (const f of u.flames) { f.visible = hot; if (hot) f.scale.set(1, 1, .7 + Math.random() * .5); }
}

// map = { ring roads, spokes (angles of the roads out), ring = the main ring's radius, random, night: are the lights on }.
export function makeTraffic(world, map, rivals) {
  /* ---------- the loops they drive ---------- */
  const TURN = Math.PI * 2, polar = (a, r) => [Math.sin(a) * r, Math.cos(a) * r];
  // Points for a route: round on a ring road (arc), or along a road that leads outwards (out).
  const arc = (r, from, to) => { const n = Math.ceil(Math.abs(to - from) * r / 3); return Array.from({ length: n }, (_, i) => polar(from + (to - from) * i / n, r)); };
  const out = (a, from, to) => { const n = Math.ceil(Math.abs(to - from) / 3); return Array.from({ length: n }, (_, i) => polar(a, from + (to - from) * i / n)); };
  // Turn a list of points into a loop: move it to the right-hand lane, then round off its corners.
  function loop(points) {
    const N = points.length, at = i => points[(i + N) % N];
    let pts = points.map((p, i) => { const [ax, az] = at(i - 1), [bx, bz] = at(i + 1), d = Math.hypot(bx - ax, bz - az) || 1; return [p[0] - (bz - az) / d * SIDE, p[1] + (bx - ax) / d * SIDE]; });
    for (let k = 0; k < 3; k++) pts = pts.map((_, i) => { const s = [0, 0]; for (let j = -3; j <= 3; j++) { const p = pts[(i + j + N) % N]; s[0] += p[0] / 7; s[1] += p[1] / 7; } return s; });
    const len = pts.map((p, i) => Math.hypot(pts[(i + 1) % N][0] - p[0], pts[(i + 1) % N][1] - p[1]) || .01), h = pts.map((p, i) => Math.atan2(pts[(i + 1) % N][0] - p[0], pts[(i + 1) % N][1] - p[1]));
    const bend = h.map((a, i) => Math.abs(turnTo(h[(i + N - 2) % N], h[(i + 2) % N])) / (len[i] * 4));
    return { pts, len, h, bend, N };
  }
  const S = map.spokes, loops = [];
  for (const r of map.rings) loops.push(loop(arc(r, 0, TURN)), loop(arc(r, TURN, 0)));
  S.forEach((a, k) => { const b = S[k + 1] ?? S[0] + TURN, trip = [...out(a, 0, map.ring), ...arc(map.ring, a, b), ...out(b, map.ring, 0)]; loops.push(loop(trip), loop([...trip].reverse())); });

  /* ---------- the cars ---------- */
  const R = map.random, dummy = new THREE.Object3D(), COUNT = 21;
  const kinds = BODIES.map(b => { const m = new THREE.InstancedMesh(b(), solid, COUNT / 3); m.castShadow = true; m.frustumCulled = false; world.add(m); return m; });
  // After dark their lamps shine and light the road in front. These shapes share the cars' own places.
  const beamGeo = far => new THREE.PlaneGeometry(6, 17).rotateX(-Math.PI / 2).translate(0, .085, far + 8), warm = map.night && pool(0xfff0cc, .3);
  // One shape drawn for every car of the same kind, moving with it.
  const follow = (geo, material, places, count) => { const m = new THREE.InstancedMesh(geo, material, count); m.instanceMatrix = places; m.frustumCulled = false; world.add(m); return m; };
  const cruiserAt = new THREE.InstancedBufferAttribute(new Float32Array(3 * 16), 16);
  if (map.night) {
    const lamp = Object.assign(new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(2.2, 2.2, 2.2) }), { userData: { own: true } });
    [[2.06, .78], [2.37, .8], [2.51, .9]].forEach(([z, y], k) => { follow(shape(lights(z, z, y)), lamp, kinds[k].instanceMatrix, COUNT / 3); follow(beamGeo(z), warm, kinds[k].instanceMatrix, COUNT / 3); });
    follow(beamGeo(2), warm, cruiserAt, 3);
  }
  const cars = Array.from({ length: COUNT }, (_, n) => {
    const kind = n % 3, slot = Math.floor(n / 3), road = loops[n % loops.length]; kinds[kind].setColorAt(slot, new THREE.Color(PAINT[Math.floor(R() * PAINT.length)]));
    return { kind, slot, road, at: R() * road.N, v: 0, top: 15 + R() * 8, x: 0, z: 0, h: 0, size: 1, knock: [0, 0], shove: [0, 0], stuck: 0, side: 9 };
  });
  // The rivals start in different parts of the map.
  const cruisers = rivals.map((r, k) => ({ rival: r, road: loops[(k * 2) % loops.length], at: (k + .5) / 3 * loops[(k * 2) % loops.length].N, v: 0, top: 24 + k * 2, x: 0, z: 0, h: 0, size: 1, knock: [0, 0], shove: [0, 0], stuck: 0, side: 9, calm: 0, near: 0 }));
  const all = [...cars, ...cruisers];

  // Move along a loop by some metres, and say where that is.
  const go = (c, metres) => { while (metres > 0) { const i = Math.floor(c.at) % c.road.N, left = (1 - c.at % 1) * c.road.len[i]; if (metres < left) { c.at += metres / c.road.len[i]; break; } metres -= left; c.at = Math.floor(c.at) + 1; if (c.at >= c.road.N) c.at -= c.road.N; } };
  // Put a car's picture where the car is.
  function sit(c) {
    const { pts, h, N } = c.road, i = Math.floor(c.at) % N, f = c.at % 1, a = pts[i], b = pts[(i + 1) % N];
    c.x = lerp(a[0], b[0], f) + c.knock[0]; c.z = lerp(a[1], b[1], f) + c.knock[1]; c.h = h[i] + turnTo(h[i], h[(i + 1) % N]) * f;
  }
  for (const c of all) sit(c);
  // How fast the road ahead lets a car go: grip is how hard the driver dares to corner.
  const limit = (c, grip) => { const i = Math.floor(c.at); let v = 99; for (let k = 0; k < 14; k++) v = Math.min(v, Math.sqrt(grip / Math.max(1e-4, c.road.bend[(i + k) % c.road.N]) + k * 3 * 14)); return v; };

  /* ---------- duels ---------- */
  // duel = { c: the rival, count: seconds until GO, clock, route: the rings as { x, z, h, after: metres from
  // there to the finish }, next: which ring you need, left: metres they have to go, mine: metres you have }.
  let duel = null, news = null, rest = 4, lent = false;
  const flag = new THREE.Group();
  {
    const glow = (o, k) => Object.assign(new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffc21f).multiplyScalar(k), transparent: o < 1, opacity: o, depthWrite: o >= 1, side: THREE.DoubleSide }), { userData: { own: true } });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(6.4, .26, 8, 40), glow(1, 1.6)), beam = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 70, 8, 1, true), glow(.22, 1.4)); ring.position.y = 1.6; beam.position.y = 35;
    flag.add(ring, beam); flag.visible = false; world.add(flag);
  }
  // Begin a duel with this rival: pick a route and count down.
  function challenge(c) {
    const { road } = c, route = []; let k = Math.floor(c.at), far = 0;
    while (route.length < DUEL.rings) { far += road.len[k % road.N]; k++; if (far >= DUEL.length * (route.length + 1) / DUEL.rings) route.push({ x: road.pts[k % road.N][0], z: road.pts[k % road.N][1], h: road.h[k % road.N], after: far }); }
    for (const g of route) g.after = far - g.after;
    duel = { c, count: 3, clock: 0, route, next: 0, left: far, mine: far }; place();
    news = { text: `DUEL: ${c.rival.name.toUpperCase()}`, more: "First through the four golden rings wins", secs: 1.6, tone: 700 };
  }
  // Move the flag to the next ring of the duel.
  const place = () => { const g = duel.route[duel.next]; flag.position.set(g.x, 0, g.z); flag.rotation.y = g.h; flag.visible = true; };
  // The duel is over. result = what to tell the player.
  function endDuel(result) { duel = null; flag.visible = false; rest = DUEL.rest; news = result || news; }

  // One step of thinking for a car: how fast it wants to go now.
  function wish(c, P, speed) {
    const racing = duel?.c === c && duel.count <= 0, sin = Math.sin(c.h), cos = Math.cos(c.h);
    if (racing) {                                         // a duel: flat out, a touch quicker when behind and slower when ahead
      return Math.min(limit(c, 24), RACE_SPEED[c.rival.name] * (1 - clamp((duel.mine - duel.left) / 1400, -.05, .07)));
    }
    let v = Math.min(c.top, limit(c, 9)); if (duel?.c === c) return Math.min(limit(c, 18), Math.max(v, Math.min(38, speed)));
    let blocked = false;
    for (const o of [...all, { x: P.x, z: P.z, v: speed, h: P.h, me: true }]) {
      if (o === c || o.size < .5) continue;
      const dx = o.x - c.x, dz = o.z - c.z, ahead = dx * sin + dz * cos; if (ahead < 0 || ahead > SEE || Math.abs(dx * cos - dz * sin) > 2.3) continue;
      const same = Math.cos(turnTo(c.h, o.h)); if (!o.me && same < .4) continue;        // crossing or oncoming: see yields()
      // Keep up with the car in front, 8 metres behind it. Closer than that, go slower than it does, or two cars that
      // joined a road at the same moment would stay inside each other.
      v = Math.min(v, Math.max(0, o.v * same) * (o.me ? 1 : clamp(ahead / 8, .25, 1)) + Math.max(0, ahead - 8) * .9); if (o.me && ahead < 12 && speed < 3) blocked = true;
    }
    c.blocked = blocked; return givesWay(c, P, speed) || yields(c) ? 0 : v;
  }
  // Look before crossing: would you and this car meet in the next two seconds? A car that is already
  // in your way keeps going, because stopping there would be worse.
  function givesWay(c, P, speed) {
    if (speed < 8 || c.v < .1 && c.calm || Math.abs(c.x - P.x) > 160 || Math.abs(c.z - P.z) > 160 || Math.abs(Math.cos(turnTo(c.h, Math.atan2(P.vx, P.vz)))) > .75) return false;
    const dx = c.x - P.x, dz = c.z - P.z, aside = Math.abs(dx * P.vz - dz * P.vx) / speed; if (aside < 4.2) return false;
    const pace = Math.max(c.v, 7), sin = Math.sin(c.h) * pace, cos = Math.cos(c.h) * pace;
    for (let t = .1; t < 2.1; t += .1) if (Math.hypot(dx + (sin - P.vx) * t, dz + (cos - P.vz) * t) < 6.5) return true;
    return false;
  }

  // The same between two cars at a crossing. The one later in the list waits, so they never both wait for each other.
  function yields(c) {
    const sin = Math.sin(c.h), cos = Math.cos(c.h), pace = Math.max(c.v, 7);
    for (const o of all) {
      if (o === c) return false;
      const dx = o.x - c.x, dz = o.z - c.z; if (o.size < .5 || o.v < 1 || Math.abs(dx) > 50 || Math.abs(dz) > 50 || dx * sin + dz * cos < 0) continue;
      const same = Math.cos(turnTo(c.h, o.h)); if (same > .75 || same < -.9) continue;                    // same road: handled above, or passing by in the other lane
      const ox = Math.sin(o.h), oz = Math.cos(o.h); if (Math.abs(dx * oz - dz * ox) < 3.4) continue;      // already in its way: get out of there
      for (let t = .2; t < 2; t += .2) if (Math.hypot(dx + (ox * o.v - sin * pace) * t, dz + (oz * o.v - cos * pace) * t) < 4.5) return true;
    }
    return false;
  }

  // At night: the light on the road in front of rival number k, who is where c says.
  function beam(k, c) {
    if (!map.night) return;
    dummy.position.set(c.x, 0, c.z); dummy.rotation.set(0, c.h, 0); dummy.scale.setScalar(Math.max(.001, c.size)); dummy.updateMatrix(); dummy.matrix.toArray(cruiserAt.array, k * 16); cruiserAt.needsUpdate = true;
  }

  return {
    beam,
    // The cars you can bump into, as circles, for world.js. Only the ones close by.
    solids: (x, z) => all.filter(c => c.size > .9 && Math.abs(c.x - x) < 14 && Math.abs(c.z - z) < 14).map(c => ({ x: c.x, z: c.z, r: 1.15, car: c })),
    // You hit one: it is shoved aside and stops for a moment. shove = where it is pushed to, knock = where it is on the way there.
    bump(c, nx, nz) { c.shove[0] = clamp(c.shove[0] - nx * .9, -2, 2); c.shove[1] = clamp(c.shove[1] - nz * .9, -2, 2); if (!c.calm) c.v *= .7; c.calm = 2; },
    get target() { if (!duel) return null; const { x, z } = duel.route[duel.next]; return { x, z, name: duel.next === DUEL.rings - 1 ? "Finish" : `Ring ${duel.next + 1}` }; },
    get line() {
      if (!duel) return ""; if (duel.count > 0) return `🏁 Duel with ${duel.c.rival.name}`;
      const lead = Math.round(duel.left - duel.mine); return `🏁 ${nearText(duel.mine, 5)} to go, ${lead < 0 ? "behind" : "ahead"} by ${nearText(Math.abs(lead))}`;
    },
    // A duel is on, or its result is still being shown.
    get busy() { return !!duel || rest > DUEL.rest - 3; },
    get duel() { return duel; }, cars, cruisers,
    // For the little map.
    get dots() { return rivals[0].car.visible && !lent ? cruisers.map(c => ({ x: c.x, z: c.z, paint: c.rival.paint })) : []; },
    // For the sound of the closest engine.
    get heard() { return all.filter(c => c.size > .5); },
    // The rivals' cars are needed elsewhere (tag, bots.js). Afterwards they come back to the roads.
    lend(away) { lent = away; for (const c of cruisers) { c.size = 0; c.rival.car.visible = false; } },
    stop: () => { if (duel) endDuel({ text: "", more: "Duel called off", tone: 300 }); },
    // Put a rival right in front of the player. Used by the automatic tests.
    summon(k, P) { const c = cruisers[k]; let best = 0, gap = 1e9; c.road.pts.forEach((p, i) => { const d = (p[0] - P.x) ** 2 + (p[1] - P.z) ** 2; if (d < gap) { gap = d; best = i; } }); c.at = best; sit(c); rest = 0; return c; },
    // Every physics step: near misses and the duel's clock. Returns news for main.js, like the events do.
    update(P, dt, free) {
      const speed = Math.hypot(P.vx, P.vz), sin = Math.sin(P.h), cos = Math.cos(P.h); let close = false;
      for (const c of all) {
        const dx = c.x - P.x, dz = c.z - P.z; if (Math.abs(dx) > 20 || Math.abs(dz) > 20 || c.size < .9) { c.side = 9; continue; }
        const ahead = dx * sin + dz * cos, beside = Math.abs(dx * cos - dz * sin);
        if (c.side > 0 && c.side < 9 && ahead <= 0 && beside < 3.5 && beside > 1.9 && !c.calm && speed > 27 && speed - c.v * Math.cos(turnTo(P.h, c.h)) > 14) close = true;
        c.side = ahead > 0 ? Math.min(8, ahead) : 0; if (ahead < 0) c.side = -1;
      }
      if (duel) {
        const d = duel, was = Math.ceil(d.count), gate = d.route[d.next], off = Math.hypot(P.x - gate.x, P.z - gate.z); d.mine = off + gate.after;
        if (d.count > 0) { d.count -= dt; if (d.count <= 0) news = { text: "GO", secs: .8, tone: 990 }; else if (Math.ceil(d.count) < was) news = { text: String(Math.ceil(d.count)), secs: .8, tone: 440 }; }
        else {
          d.clock += dt; const name = d.c.rival.name;
          if (off < DUEL.reach && d.next < DUEL.rings - 1) { d.next++; place(); news = { tone: 700 + d.next * 60 }; }
          else if (off < DUEL.reach) endDuel({ text: "YOU WIN!", more: `You beat ${name} by ${nearText(Math.max(1, d.left))}`, secs: 2.2, tone: 1040, won: true });
          else if (d.left <= 0) endDuel({ text: `${name.toUpperCase()} WINS`, more: `You were ${nearText(d.mine)} away. Catch them again for another go.`, secs: 2.2, tone: 330 });
          else if (off > 700 || d.clock > 90) endDuel({ text: "", more: `${name} drove off`, tone: 300 });
        }
      } else if (free) {
        rest = Math.max(0, rest - dt);
        for (const c of cruisers) {
          const gap = Math.hypot(c.x - P.x, c.z - P.z); c.near = !rest && c.size > .9 && gap < DUEL.near && speed > 9 && Math.abs(turnTo(c.h, P.h)) < 1 ? c.near + dt : 0;
          if (c.near > DUEL.wait) { c.near = 0; challenge(c); break; }
        }
      }
      const said = news; news = null; return said || (close ? { near: true } : null);
    },
    // Every picture: move the cars. show = is there traffic now, calmly = keep cars small and far (Low graphics).
    frame(P, dt, show, few, honk) {
      const speed = Math.hypot(P.vx, P.vz);
      for (const c of all) {
        // They shrink away for time trials and while friends are here, and come back when you are not looking.
        const wanted = show(c) && !(few && c.slot > 3), away = Math.hypot(c.x - P.x, c.z - P.z); if (wanted && c.size < .05 && away < 60 && dt) { /* wait until you have moved on */ } else c.size = clamp(c.size + (wanted ? 1 : -1) * dt * 3, 0, 1);
        const v = wish(c, P, speed), racing = duel?.c === c && duel.count <= 0; c.calm = Math.max(0, (c.calm || 0) - dt);
        const target = c.calm && !racing ? Math.min(v, 3) : v; c.push = clamp((target - c.v) * 3, -22, racing ? 13 * Math.max(.1, 1 - (c.v / 60) ** 1.5) + 1 : 6); c.v = Math.max(0, c.v + c.push * dt);
        go(c, c.v * dt); if (racing) duel.left -= c.v * dt;
        for (const k of [0, 1]) { c.shove[k] *= Math.exp(-dt * .9); c.knock[k] += (c.shove[k] - c.knock[k]) * Math.min(1, dt * 16); } const h = c.h; sit(c); c.turn = dt ? turnTo(h, c.h) / dt : 0;
        if (c.blocked && away < 14) { c.stuck += dt; if (c.stuck > 1.6) { c.stuck = -5; honk(); } } else if (c.stuck > 0) c.stuck = 0; else c.stuck = Math.min(0, c.stuck + dt);
        if (!c.rival) { dummy.position.set(c.x, 0, c.z); dummy.rotation.set(0, c.h, 0); dummy.scale.setScalar(Math.max(.001, c.size)); dummy.updateMatrix(); kinds[c.kind].setMatrixAt(c.slot, dummy.matrix); continue; }
        if (!lent) { beam(cruisers.indexOf(c), c); pose(c.rival, c, dt, racing && c.push > 5); }
      }
      for (const m of kinds) m.instanceMatrix.needsUpdate = true;
      flag.children[0].rotation.y += dt * .8;
    }
  };
}
