// Things to knock over in the open maps: giant bowling pins, walls of crates, stacks of barrels and
// lines of cones. They fly when you hit them, tumble, and are standing again when you come back later.
//
// Each group of things is a "site". Only sites that somebody has just hit are worked out, so the
// rest cost nothing. Friends in a room each knock over their own; nothing here is sent.
import * as THREE from "three";
import { shape, cube, cyl, cone } from "./places.js";
import { solid } from "./track.js";
import { clamp } from "./util.js";

// h = height, r = how wide it is to hit, flat = how high its middle is when it lies down, spring = how much it bounces.
const KINDS = {
  pins: { h: 2.4, r: .42, flat: .42, spring: .3, make: () => shape([[cyl(.3, .22, .5, 10), 0xf7f8fb, 0, -.95], [cyl(.42, .3, .5, 10), 0xf7f8fb, 0, -.45], [cyl(.2, .42, .8, 10), 0xf7f8fb, 0, .2], [cyl(.22, .2, .22, 10), 0xe0262c, 0, .64], [new THREE.SphereGeometry(.27, 10, 7), 0xf7f8fb, 0, .95]]) },
  crates: { h: 1.3, r: .72, flat: .65, spring: .25, make: () => shape([[cube(1.24, 1.24, 1.24), 0xc98d4a], [cube(1.3, .16, 1.3), 0x9a6530, 0, .57], [cube(1.3, .16, 1.3), 0x9a6530, 0, -.57], [cube(1.3, .16, 1.3), 0xe0b070]]) },
  barrels: { h: 1.3, r: .55, flat: .5, spring: .4, make: () => shape([[cyl(.5, .5, 1.3, 12), 0x2f7cf6], [cyl(.53, .53, .1, 12), 0xf4f6fb, 0, .3], [cyl(.53, .53, .1, 12), 0xf4f6fb, 0, -.3]]) },
  cones: { h: 1.1, r: .4, flat: .3, spring: .35, make: () => shape([[cone(.36, 1.1, 10), 0xff6a1a], [cyl(.17, .24, .2, 10), 0xffffff, 0, .1], [cube(.85, .08, .85), 0xff6a1a, 0, -.51]]) }
};
// Where each thing stands in its site: [to the right, further on, how high]. "Further on" is away from the road.
const rows = (counts, gap, up, deep) => counts.flatMap((n, row) => Array.from({ length: n }, (_, i) => [(i - (n - 1) / 2) * gap, row * deep, row * up]));
const LAYOUT = {
  pins: rows([1, 2, 3, 4], 1.7, 0, 1.5), crates: rows([4, 3, 2], 1.36, 1.3, 0), barrels: rows([3, 2, 1], 1.12, 1.3, 0),
  cones: Array.from({ length: 8 }, (_, i) => [i % 2 ? 1.2 : -1.2, i * 3.4, 0])
};
// What stands in each third of a map.
const PER_REGION = ["pins", "crates", "barrels", "pins", "cones", "crates"];
const GRAVITY = 26, AWAY = 130;                              // metres you must be away before a site is put back up

// map = { spokes, near(x, z): the closest spot of road, free(x, z, room), clear(x, z): not on water or a gold wheel, random }.
export function makeSmash(world, map) {
  const R = map.random, sites = [], all = { pins: [], crates: [], barrels: [], cones: [] };
  // Find a place a little way off the road, with a clear run-up to it.
  map.spokes.forEach(a0 => PER_REGION.forEach(kind => {
    for (let t = 0; t < 400; t++) {
      const a = a0 + (R() - .5) * 2, far = 60 + R() * 300, x = Math.sin(a) * far, z = Math.cos(a) * far, road = map.near(x, z);
      if (road.d < 24 || road.d > 46 || !map.clear(x, z) || sites.some(s => Math.hypot(s.x - x, s.z - z) < 48)) continue;
      const h = Math.atan2(x - road.x, z - road.z), sin = Math.sin(h), cos = Math.cos(h), long = kind === "cones" ? 24 : 5;
      let open = map.free(x, z, 6); for (let d = -road.d + 9; open && d <= long; d += 5) open = map.free(x + sin * d, z + cos * d, 3.4);
      if (!open) continue;
      const site = { kind, x, z, h, items: [], awake: false, down: 0, clock: 0 }; sites.push(site);
      for (const [right, on, up] of LAYOUT[kind]) {
        const home = { x: x + cos * right + sin * on, y: up + KINDS[kind].h / 2, z: z - sin * right + cos * on, face: h };
        const it = { home, n: all[kind].length }; all[kind].push(it); site.items.push(it); stand(it);
      }
      return;
    }
  }));
  // Upright and still, where it started. roll = how far it has tumbled forwards, face = which way it tumbles.
  function stand(it) { Object.assign(it, { ...it.home, vx: 0, vy: 0, vz: 0, roll: 0, spin: 0, hit: false, moving: false, tip: false }); }

  const dummy = new THREE.Object3D(); dummy.rotation.order = "YXZ";
  const meshes = Object.fromEntries(Object.entries(KINDS).map(([kind, k]) => {
    const m = new THREE.InstancedMesh(k.make(), solid, Math.max(1, all[kind].length)); m.castShadow = true; m.frustumCulled = false; world.add(m); all[kind].forEach(it => pose(m, it)); return [kind, m];
  }));
  // Put one thing where it is now, lying or standing.
  function pose(m, it) { dummy.position.set(it.x, it.y, it.z); dummy.rotation.set(it.roll, it.face, 0); dummy.updateMatrix(); m.setMatrixAt(it.n, dummy.matrix); m.instanceMatrix.needsUpdate = true; }

  let fresh = 0;                                             // knocked over since main.js last asked
  // Send one thing flying. (vx, vz) is the push, up is the hop.
  function knock(site, it, vx, vz, up) {
    if (!it.hit) { it.hit = true; site.down++; fresh++; }
    Object.assign(it, { vx, vz, vy: Math.max(it.vy, up), moving: true, tip: false }); const v = Math.hypot(vx, vz);
    if (v > .5) { it.face = Math.atan2(vx, vz); it.spin = Math.min(14, 1.5 + v / KINDS[site.kind].h * .8); }
    site.awake = true;
  }
  // One thing's step through the air and along the ground.
  function fly(site, it, dt) {
    const k = KINDS[site.kind], high = () => k.h / 2 + (k.flat - k.h / 2) * Math.abs(Math.sin(it.roll));    // how high its middle is on the ground
    if (it.tip) {                                            // nearly still: tip over onto a side and stop there
      const quarter = Math.PI / 2, rest = site.kind === "crates" ? Math.round(it.roll / quarter) * quarter : (Math.floor(it.roll / Math.PI) + .5) * Math.PI;
      it.roll += (rest - it.roll) * Math.min(1, dt * 9); if (Math.abs(rest - it.roll) < .02) { it.roll = rest; it.moving = false; } it.y = high(); return;
    }
    it.vy -= GRAVITY * dt; it.x += it.vx * dt; it.y += it.vy * dt; it.z += it.vz * dt; it.roll += it.spin * dt;
    if (it.y < 1.6) { const slow = Math.exp(-dt * 1.3); it.vx *= slow; it.vz *= slow; it.spin *= slow; }      // tumbling along costs speed too
    const floor = high(); if (it.y > floor) return;
    it.y = floor; it.vy = it.vy < -2 ? -it.vy * k.spring : 0;
    const drag = Math.exp(-dt * 2.2); it.vx *= drag; it.vz *= drag; it.spin = Math.min(it.spin, 1 + Math.hypot(it.vx, it.vz) / k.flat * .5);
    if (Math.hypot(it.vx, it.vz) < 1 && it.vy <= 0) { it.vx = it.vz = it.spin = 0; it.tip = true; }
  }

  return {
    sites,
    // How many things fell over since the last time this was asked.
    count() { const n = fresh; fresh = 0; return n; },
    // Every physics step. Returns news for main.js: a word when something is smashed, or how many pins fell.
    update(P, dt) {
      let news = null; const sin = Math.sin(P.h), cos = Math.cos(P.h), speed = Math.hypot(P.vx, P.vz);
      for (const s of sites) {
        const away = Math.hypot(P.x - s.x, P.z - s.z);
        if (away > AWAY) { if (s.down && !s.awake) { for (const it of s.items) { stand(it); pose(meshes[s.kind], it); } s.down = 0; } }
        else if (away < 60 && speed > 1.5 && P.y < 1.6) {
          const { r } = KINDS[s.kind], first = !s.down;
          for (const it of s.items) {
            if (it.y - P.y > 2.1 || it.moving && it.hit && it.vy > 0) continue;
            // The car is as wide as two circles, one at each end.
            const dx = it.x - P.x, dz = it.z - P.z, along = clamp(dx * sin + dz * cos, -1.2, 1.2), nx = dx - sin * along, nz = dz - cos * along, d = Math.hypot(nx, nz); if (d > r + .95) continue;
            const k = .8 + Math.random() * .35, out = (1 + speed * .07) / Math.max(.3, d); knock(s, it, P.vx * k + nx * out, P.vz * k + nz * out, Math.min(7, 1 + speed * .09) * (.6 + Math.random() * .5));
            P.vx *= .994; P.vz *= .994;
          }
          if (first && s.down) {
            s.clock = 0;
            // A stack that is hit comes down altogether.
            if (s.kind === "crates" || s.kind === "barrels") for (const it of s.items) if (!it.hit) { const k = .25 + Math.random() * .45; knock(s, it, P.vx * k + Math.random() * 4 - 2, P.vz * k + Math.random() * 4 - 2, Math.random() * 3); }
            if (s.kind !== "pins") news = { text: "SMASH!", secs: .8, tone: 150, nitro: .3 };
          }
        }
        if (!s.awake) continue;
        s.awake = false;
        for (const it of s.items) {
          if (!it.moving) continue;
          fly(s, it, dt); s.awake = s.awake || it.moving; it.moved = true;
          // Pins knock over other pins.
          if (s.kind === "pins" && Math.hypot(it.vx, it.vz) > 1.2 && it.y < 2.4) for (const o of s.items) if (!o.hit && Math.hypot(o.x - it.x, o.z - it.z) < 1.05) {
            const d = Math.hypot(o.x - it.x, o.z - it.z) || 1; knock(s, o, it.vx * .55 + (o.x - it.x) / d * 1.6, it.vz * .55 + (o.z - it.z) / d * 1.6, 1);
          }
        }
        const was = s.clock; s.clock += dt;
        if (s.kind === "pins" && was < 1.5 && s.clock >= 1.5) news = s.down === 10 ? { text: "STRIKE!", more: "All 10 pins down", secs: 2, tone: 1040, nitro: 1, strike: true } : { text: `${s.down} PIN${s.down === 1 ? "" : "S"}`, more: "Drive away and they stand up again", secs: 1.6, tone: 620, nitro: s.down * .06 };
        // Something may still be rolling after the count, but the count must always come.
        if (s.kind === "pins" && s.clock < 1.5) s.awake = true;
      }
      return news;
    },
    // Every picture: move what is moving. Kinds with nothing close by are not drawn at all.
    frame(P) {
      for (const s of sites) for (const it of s.items) if (it.moved) { pose(meshes[s.kind], it); it.moved = false; }
      for (const kind in meshes) meshes[kind].visible = sites.some(s => s.kind === kind && Math.hypot(s.x - P.x, s.z - P.z) < 260);
    }
  };
}
