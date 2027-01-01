// Night: the headlights of the cars, and the street lamps of the open maps. (How a place looks at night
// is in places.js, and the lamps of the race tracks are in track.js.)
// The lamp posts are there by day as well. They fall over when you hit them, cost almost no speed,
// and are standing again when you come back later, so day and night drive exactly the same.
import * as THREE from "three";
import { shape, cube, cyl } from "./places.js";
import { solid } from "./track.js";
import { softDot } from "./util.js";

const GAP = 52, BESIDE = 2.4;                 // metres between lamps, and from the edge of the road
const REACH = 1.25, AWAY = 130;               // how close counts as a hit, and how far before a post is put back up
const own = m => Object.assign(m, { userData: { own: true } });      // thrown away with the map

const DEEP = new THREE.Color(0x141d3c);
export const nightHaze = colour => colour.lerp(DEEP, .86);           // a region's haze, after dark

// Light lying on the ground. It is added to what is below it, so the road still shows through.
export const pool = (colour, opacity) => own(new THREE.MeshBasicMaterial({ map: softDot(), color: colour, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));

// The player's headlights: one real beam, and two small glows on the front of the car. The beam starts
// higher than the lamps do and fades slowly, so it reaches down the road without dazzling on a car close by.
export function makeHeadlights(world) {
  const beam = new THREE.SpotLight(0xfff1d6, 62, 130, .52, .8, .6); world.add(beam, beam.target);
  const glows = [-.62, .62].map(side => { const g = new THREE.Sprite(own(new THREE.SpriteMaterial({ map: softDot(), color: 0xfff1d6, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))); g.scale.setScalar(.9); g.userData.side = side; g.userData.moving = true; world.add(g); return g; });
  return {
    frame(P) {
      const sin = Math.sin(P.h), cos = Math.cos(P.h);
      beam.position.set(P.x + sin * 2.4, P.y + 5, P.z + cos * 2.4); beam.target.position.set(P.x + sin * 24, P.y - .5, P.z + cos * 24);
      for (const g of glows) g.position.set(P.x + sin * 2.12 + cos * g.userData.side, P.y + .62, P.z + cos * 2.12 - sin * g.userData.side);
    }
  };
}
// Other cars only get a pool of light on the road in front of them. It is made the first time it is needed.
let ahead = null;
// Switch a car's lamps and their pool of light on or off.
export function carLights(car, on) {
  if (on && !car.userData.ahead) {
    ahead ||= { geo: new THREE.PlaneGeometry(6, 17).rotateX(-Math.PI / 2).translate(0, .1, 10), mat: pool(0xfff0cc, .3) };
    car.add(car.userData.ahead = new THREE.Mesh(ahead.geo, ahead.mat));
  }
  if (car.userData.ahead) car.userData.ahead.visible = on;
}

// map = { rings, ring, spokes, half: half a road's width, night, clear(x, z): is there room for a post }.
export function makeLamps(world, map) {
  const posts = [], S = map.spokes, edge = map.half + BESIDE;
  const put = (x, z, ox, oz) => { if (map.clear(x, z)) posts.push({ x, z, face: Math.atan2(-oz, ox), lean: 0, spin: 0, way: 0, down: false }); };   // (ox, oz) points away from the road
  // Along the ring roads, one side and then the other, but not where roads meet.
  for (const r of map.rings) for (let i = 0, n = Math.round(Math.PI * 2 * r / GAP / 2) * 2; i < n; i++) {
    const a = (i + .5) / n * Math.PI * 2, side = i % 2 ? 1 : -1, x = Math.sin(a), z = Math.cos(a);
    if (S.every(s => Math.abs(Math.atan2(Math.sin(a - s), Math.cos(a - s))) * r > 20)) put(x * (r + edge * side), z * (r + edge * side), x * side, z * side);
  }
  // Along the roads out from the middle.
  for (const a of S) for (let far = 44, i = 0; far < map.ring - 20; far += GAP, i++) {
    if (map.rings.some(r => Math.abs(r - far) < 20)) continue;
    const side = i % 2 ? 1 : -1, x = Math.cos(a) * side, z = -Math.sin(a) * side; put(Math.sin(a) * far + x * edge, Math.cos(a) * far + z * edge, x, z);
  }

  // One shape for the post, one for its lamp and, at night, a round pool of light under it.
  const many = (geo, material) => { const m = new THREE.InstancedMesh(geo, material, posts.length); m.frustumCulled = false; world.add(m); return m; };
  const poles = many(shape([[cyl(.09, .15, 6.4, 8), 0x59627a, 0, 3.2], [cube(2.3, .12, .12), 0x59627a, -1.1, 6.3], [cube(1, .16, .4), 0x3c4356, -2.1, 6.27]]), solid); poles.castShadow = true;
  const lamps = many(shape([[cube(.84, .06, .3), 0xffffff, -2.1, 6.17]]), own(new THREE.MeshBasicMaterial({ color: map.night ? new THREE.Color(0xffd08a).multiplyScalar(3) : 0xf3efe2 })));
  const lit = new THREE.PlaneGeometry(26, 26).rotateX(-Math.PI / 2).translate(-3.6, .075, 0);
  const pools = map.night ? many(lit, pool(0xffc67a, .55)) : null;

  const dummy = new THREE.Object3D(), axis = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), turn = new THREE.Quaternion();
  function pose(p, n) {
    dummy.position.set(p.x, 0, p.z); dummy.scale.setScalar(1); turn.setFromAxisAngle(up, p.face);
    dummy.quaternion.setFromAxisAngle(axis.set(Math.cos(p.way), 0, -Math.sin(p.way)), p.lean).multiply(turn); dummy.updateMatrix(); poles.setMatrixAt(n, dummy.matrix); poles.instanceMatrix.needsUpdate = true;
    dummy.scale.setScalar(p.down ? 0 : 1); dummy.updateMatrix(); lamps.setMatrixAt(n, dummy.matrix); lamps.instanceMatrix.needsUpdate = true;       // the lamp goes out as it falls
    if (pools) { pools.setMatrixAt(n, dummy.matrix); pools.instanceMatrix.needsUpdate = true; }
  }
  posts.forEach(pose);

  const lights = map.night ? makeHeadlights(world) : null;
  let fresh = 0;
  return {
    posts,
    count() { const n = fresh; fresh = 0; return n; },           // posts knocked over since the last time this was asked
    // Every physics step.
    update(P, dt) {
      const speed = Math.hypot(P.vx, P.vz), sin = Math.sin(P.h), cos = Math.cos(P.h);
      posts.forEach((p, n) => {
        const dx = p.x - P.x, dz = p.z - P.z, away = Math.abs(dx) + Math.abs(dz);
        if (p.down && p.spin) {                                   // falling: faster and faster, then one small bounce
          p.spin += Math.sin(Math.max(.2, p.lean)) * 9 * dt; p.lean += p.spin * dt;
          if (p.lean > 1.53) { p.lean = 1.53; p.spin = p.spin > 1.2 ? -p.spin * .22 : 0; }
          p.moved = true;
        }
        if (p.down) { if (away > AWAY * 1.4) { p.down = false; p.lean = p.spin = 0; p.moved = true; } return; }
        if (away > 4 || speed < 2 || P.y > 5) return;
        const along = Math.max(-1.2, Math.min(1.2, dx * sin + dz * cos)); if (Math.hypot(dx - sin * along, dz - cos * along) > REACH) return;
        Object.assign(p, { down: true, moved: true, way: Math.atan2(P.vx, P.vz), spin: 1.6 + speed * .07 }); fresh++; P.vx *= .985; P.vz *= .985;
      });
    },
    // Every picture.
    frame(P) {
      posts.forEach((p, n) => { if (p.moved) { pose(p, n); p.moved = false; } });
      lights?.frame(P);
    }
  };
}
