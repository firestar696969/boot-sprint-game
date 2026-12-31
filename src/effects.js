// Smoke, dust, sparks, skid marks and speed lines. Every kind has a fixed number of pieces that
// are reused forever, so effects never slow the game down or eat memory.
import * as THREE from "three";
import { softDot } from "./util.js";

// What floats about in the air of each place: [colour, size, how fast it falls (minus = rises),
// how much it sways, how many, glows?]. places.js says which place has which.
const AIR = {
  petals: [0xffc4d6, .2, 1.1, 1.5, 170, false], snow: [0xffffff, .16, 1.9, .8, 220, false], embers: [0xff8a3a, .13, -1.6, 1.1, 130, true],
  // The storms, which also have a wind (last number, metres a second) blowing the specks across.
  snowstorm: [0xffffff, .24, 5, .7, 420, false, 11], sandstorm: [0xffe0b0, .2, .8, 1, 420, false, 17], ashfall: [0xb0a4aa, .2, 1.8, 1.2, 320, false, 3],
  stardust: [0xcfe2ff, .09, .04, .5, 70, true], leaves: [0x9ad35a, .2, .9, 1.7, 110, false], meteors: [0xcfe2ff, .1, .3, .6, 120, true, 2],
  fireflies: [0xffe48a, .13, -.05, 1.2, 70, true], sand: [0xf2cfa0, .11, .25, 2.4, 110, false], spray: [0xffffff, .09, .3, 1.4, 80, false]
};
const BOX = [56, 20, 56];                              // the block of air around the camera that is filled

// Things that fall as streaks: how many, the block of air they fill, how high above you its middle is,
// how fast they fall and drift sideways, how long a streak is (x, y, z), and the colour.
const FALLS = {
  rain: { drops: 700, box: [44, 22, 44], up: 3, speed: 25, drift: [4, 1.5], tail: [-.13, .85, -.05], color: 0xd4e4f0, bright: 1 },
  meteors: { drops: 26, box: [420, 150, 420], up: 105, speed: 34, drift: [26, -14], tail: [-9, 11, 5], color: 0xffc48a, bright: 1.8 }
};
const DROPS = FALLS.rain.drops;
const PUFFS = 120, SPARKS = 30, MARKS = 1400;          // at most 150 loose particles at once

export function makeEffects(scene, camera) {
  // Thin white lines that rush past the edges of the screen when you are going fast.
  const COUNT = 70, spots = new Float32Array(COUNT * 3), lines = new Float32Array(COUNT * 6);
  const respawnStreak = (i, z) => { const a = Math.random() * Math.PI * 2, r = 4 + Math.random() * 7; spots.set([Math.cos(a) * r, Math.sin(a) * r * .65, z], i * 3); };
  for (let i = 0; i < COUNT; i++) respawnStreak(i, -5 - Math.random() * 40);
  const streakGeo = new THREE.BufferGeometry(); streakGeo.setAttribute("position", new THREE.BufferAttribute(lines, 3));
  const streakMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false });
  const streaks = new THREE.LineSegments(streakGeo, streakMat); streaks.frustumCulled = false;
  camera.add(streaks); scene.add(camera);

  const puffs = Array.from({ length: PUFFS }, () => {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), transparent: true, depthWrite: false }));
    m.visible = false; scene.add(m); return { m, life: 0, max: 1, v: new THREE.Vector3(), grow: 0, alpha: 1 };
  });

  // Skid marks: short dark strips joined end to end. They stay until the next race.
  const strip = new THREE.PlaneGeometry(.38, 1); strip.rotateX(-Math.PI / 2);
  const marks = new THREE.InstancedMesh(strip, new THREE.MeshBasicMaterial({ color: 0x0c0d10, transparent: true, opacity: .6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), MARKS);
  marks.frustumCulled = false; marks.count = 0; scene.add(marks);
  const last = [null, null], dummy = new THREE.Object3D(), here = new THREE.Vector3();

  // Sparks: short bright streaks that fall.
  const sparkPos = new Float32Array(SPARKS * 6);
  const sparkGeo = new THREE.BufferGeometry(); sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkLines = new THREE.LineSegments(sparkGeo, new THREE.LineBasicMaterial({ color: new THREE.Color(0xffa726).multiplyScalar(3), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  sparkLines.frustumCulled = false; scene.add(sparkLines);
  const sparks = Array.from({ length: SPARKS }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0 }));
  let nextPuff = 0, nextMark = 0, nextSpark = 0;

  // The floating specks. The same few are used over and over: one that leaves the block of air
  // around the camera comes back in on the other side.
  const MOST = 420, seeds = Float32Array.from({ length: MOST * 4 }, () => Math.random()), airPos = new Float32Array(MOST * 3);
  const airGeo = new THREE.BufferGeometry(); airGeo.setAttribute("position", new THREE.BufferAttribute(airPos, 3));
  const airMat = new THREE.PointsMaterial({ map: softDot(), transparent: true, depthWrite: false, opacity: .85 });
  const specks = new THREE.Points(airGeo, airMat); specks.frustumCulled = false; specks.visible = false; scene.add(specks);
  let kind = null, clock = 0;
  // Rain: thin falling lines, reused in the same way.
  const rainPos = new Float32Array(DROPS * 6), rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
  const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0xd4e4f0, transparent: true, opacity: .6, depthWrite: false, fog: false }));
  rain.frustumCulled = false; rain.visible = false; scene.add(rain); let falls = null;
  const wrap = (v, size) => ((v % size) + size) % size;

  return {
    // Choose what floats in the air here ("" for nothing), then drift() moves it every frame.
    air(name) {
      falls = FALLS[name] || null; if (falls) rain.material.color.set(falls.color).multiplyScalar(falls.bright);
      kind = AIR[name] || null; if (!kind) return;
      const [color, size, , , count, glows] = kind;
      airMat.color.set(color).multiplyScalar(glows ? 2 : 1); airMat.size = size * 2; airMat.blending = glows ? THREE.AdditiveBlending : THREE.NormalBlending; airMat.needsUpdate = true;
      airGeo.setDrawRange(0, count);
    },
    // few = draw less of it (the Low setting).
    drift(dt, eye, on, few) {
      rain.visible = !!falls && on; clock += dt;
      if (rain.visible) {
        const { box, up, speed, drift, tail } = falls, drops = Math.floor(falls.drops * (few ? .4 : 1)), mid = [eye.x, eye.y + up, eye.z]; rainGeo.setDrawRange(0, drops * 2);
        for (let i = 0; i < drops; i++) {
          const a = seeds[i * 2 % seeds.length], b = seeds[(i * 2 + 1) % seeds.length], c = seeds[i * 3 % seeds.length], v = speed * (1 + a * .32);
          const at = [a * 97 * box[0] / 44 + clock * drift[0], b * 61 * box[1] / 22 - clock * v, c * 83 * box[2] / 44 + clock * drift[1]];
          for (let k = 0; k < 3; k++) at[k] = mid[k] + wrap(at[k] - mid[k], box[k]) - box[k] / 2;
          rainPos.set([at[0], at[1], at[2], at[0] + tail[0], at[1] + tail[1], at[2] + tail[2]], i * 6);
        }
        rainGeo.attributes.position.needsUpdate = true;
      }
      specks.visible = !!kind && on; if (!specks.visible) return;
      const [, , fall, sway, count, , wind = 0] = kind, middle = [eye.x, eye.y + 2, eye.z];
      for (let i = 0; i < count; i++) {
        const a = seeds[i * 4], b = seeds[i * 4 + 1], c = seeds[i * 4 + 2], speed = .7 + seeds[i * 4 + 3] * .6;
        const at = [a * BOX[0] + clock * wind * speed + Math.sin(clock * speed + a * 40) * sway, b * BOX[1] - clock * fall * speed, c * BOX[2] + Math.cos(clock * speed * .8 + c * 40) * sway];
        for (let k = 0; k < 3; k++) airPos[i * 3 + k] = middle[k] + wrap(at[k] - middle[k], BOX[k]) - BOX[k] / 2;
      }
      airGeo.attributes.position.needsUpdate = true;
    },
    // puff: show one smoke or dust cloud at (x, y, z), drifting and growing until it fades.
    puff(x, y, z, color, vx = 0, vy = 1, vz = 0, life = .7, grow = 2, size = .6, alpha = .65) {
      const p = puffs[nextPuff++ % puffs.length];
      p.m.position.set(x, y, z); p.m.scale.setScalar(size); p.m.material.color.set(color); p.m.visible = true;
      p.v.set(vx, vy, vz); p.life = p.max = life; p.grow = grow; p.alpha = alpha;
    },
    // Call while a rear wheel (0 or 1) is sliding, and lift() when it stops.
    mark(wheel, x, y, z) {
      here.set(x, y + .06, z);
      const from = last[wheel];
      if (!from || from.distanceTo(here) > 6) { last[wheel] = here.clone(); return; }
      const length = from.distanceTo(here);
      if (length < .7) return;
      dummy.position.copy(from).lerp(here, .5); dummy.lookAt(here); dummy.scale.set(1, 1, length * 1.05); dummy.updateMatrix();
      marks.setMatrixAt(nextMark++ % MARKS, dummy.matrix); marks.count = Math.min(nextMark, MARKS); marks.instanceMatrix.needsUpdate = true;
      from.copy(here);
    },
    // The wheel stopped sliding, so the next mark starts fresh.
    lift() { last[0] = last[1] = null; },
    // spark: throw one spark from (x, y, z).
    spark(x, y, z, vx, vz) {
      const p = sparks[nextSpark++ % SPARKS];
      p.p.set(x, y, z); p.v.set(vx + (Math.random() - .5) * 9, 2 + Math.random() * 5, vz + (Math.random() - .5) * 9); p.life = .25 + Math.random() * .3;
    },
    // clear: wipe everything for a new race.
    clear() { puffs.forEach(p => { p.life = 0; p.m.visible = false; }); sparks.forEach(p => p.life = 0); nextMark = marks.count = 0; this.lift(); },
    // speed in metres per second; amount 0 hides the lines.
    streak(dt, speed, amount) {
      streakMat.opacity = amount; streaks.visible = amount > .01;
      if (!streaks.visible) return;
      for (let i = 0; i < COUNT; i++) {
        spots[i * 3 + 2] += speed * dt * 1.4;
        if (spots[i * 3 + 2] > -3) respawnStreak(i, -35 - Math.random() * 10);
        const x = spots[i * 3], y = spots[i * 3 + 1], z = spots[i * 3 + 2];
        lines.set([x, y, z, x, y, z - speed * .06], i * 6);
      }
      streakGeo.attributes.position.needsUpdate = true;
    },
    // Every frame: move and fade the clouds, and let the sparks fall.
    update(dt) {
      for (const p of puffs) {
        if (p.life <= 0) continue;
        p.life -= dt; p.m.position.addScaledVector(p.v, dt); p.m.scale.addScalar(p.grow * dt);
        p.m.material.opacity = Math.max(0, p.life / p.max) * p.alpha; p.m.visible = p.life > 0;
      }
      sparks.forEach((s, i) => {
        if (s.life > 0) { s.life -= dt; s.v.y -= 22 * dt; s.p.addScaledVector(s.v, dt); }
        const tail = s.life > 0 ? .025 : 0;
        sparkPos.set([s.p.x, s.p.y, s.p.z, s.p.x - s.v.x * tail, s.p.y - s.v.y * tail, s.p.z - s.v.z * tail], i * 6);
      });
      sparkGeo.attributes.position.needsUpdate = true;
    }
  };
}
