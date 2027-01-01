// The podium shown after a cup: three blocks beside the finish line with the cars on top.
import * as THREE from "three";
import { box, label } from "./util.js";

const BLOCKS = [{ x: 0, h: 1.9 }, { x: 4.1, h: 1.25 }, { x: -4.1, h: .75 }, { x: -6.2, h: 0, z: 6 }];   // 1st, 2nd, 3rd, then 4th on the ground in front
const COLOURS = [0xe0a92e, 0xb9c4d6, 0xb9763f];

// The three steps with cars on them that you see after a cup.
export function makePodium(scene) {
  let group = null, turn = 0; const at = new THREE.Vector3();
  // Built the first time it is needed.
  function build() {
    group = new THREE.Group();
    BLOCKS.slice(0, 3).forEach(({ x, h }, i) => {
      box(3.7, h, 5.6, 0x1b2233, x, h / 2, 0, group); box(3.8, .12, 5.7, COLOURS[i], x, h - .04, 0, group);
      const n = label(String(i + 1), 2.4, Math.min(1.2, h * .8), "#1b2233"); n.position.set(x, h / 2, 2.83); group.add(n);
    });
    scene.add(group);
  }
  // Parked: wheels straight, body level, brake lights and flames off.
  const rest = u => { u.body.rotation.set(0, 0, 0); u.halo.visible = false; u.brake.emissiveIntensity = 2; for (const f of u.flames) f.visible = false; for (const w of u.wheels) w.hub.rotation.y = 0; };
  return {
    // order = first to last, each { me: true } for the player or { car } for a rival.
    // Returns where the player's car belongs.
    show(track, order) {
      if (!group) build();
      const s = track.S[track.start], h = Math.atan2(s.t.x, s.t.z) + Math.PI;            // facing back down the road
      group.position.set(s.pos.x - s.t.x * 14, s.y, s.pos.z - s.t.z * 14); group.rotation.y = h; group.visible = true;
      at.copy(group.position); turn = 0;
      let mine = null;
      order.forEach(({ me, car }, i) => {
        const { x, h: high, z = 0 } = BLOCKS[i], p = new THREE.Vector3(x, high + .02, z).applyAxisAngle(new THREE.Vector3(0, 1, 0), h).add(group.position);
        if (me) mine = { x: p.x, y: p.y, z: p.z, h }; else { car.position.copy(p); car.rotation.set(0, h, 0); car.visible = true; rest(car.userData); }
      });
      return mine;
    },
    hide() { if (group) group.visible = false; },
    // The camera swings slowly from side to side in front of the podium.
    film(camera, dt) {
      turn += dt * .28; const a = group.rotation.y + Math.sin(turn) * .75, far = camera.aspect < 1 ? 22 : 13.5;
      camera.position.set(at.x + Math.sin(a) * far, at.y + 4.3, at.z + Math.cos(a) * far); camera.lookAt(at.x, at.y + (camera.aspect < 1 ? .2 : 1.1), at.z);
    }
  };
}
