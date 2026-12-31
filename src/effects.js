// Smoke, dust, sparks, skid marks and speed lines. Every kind has a fixed number of pieces that
// are reused forever, so effects never slow the game down or eat memory.
import * as THREE from "three";
import { softDot } from "./util.js";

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

  return {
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
