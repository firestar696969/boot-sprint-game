// Helps you find your friends: a tag with their distance, and a ribbon of colour behind each car.
// A friend who is out of view gets a tag at the edge of the screen, pointing the way.
import * as THREE from "three";
import { clamp } from "./util.js";
import { nearText } from "./units.js";

const POINTS = 40, EVERY = .045;      // a ribbon has this many joints, one added every so many seconds

export function makeMarks(scene, camera, holder) {
  const all = new Map(), at = new THREE.Vector3();

  // The tag is ordinary page text, so it stays sharp at any distance.
  function add(id) {
    const tag = document.createElement("div"), dot = document.createElement("i"), text = document.createElement("span");
    tag.className = "tag"; tag.append(dot, text); holder.append(tag);
    // Each joint has four corners: two across (flat) and two upright, so the ribbon shows from any angle.
    const pos = new Float32Array(POINTS * 12), col = new Float32Array(POINTS * 16), index = [];
    for (let i = 0; i < POINTS - 1; i++) for (const k of [0, 2]) { const a = i * 4 + k; index.push(a, a + 1, a + 5, a, a + 5, a + 4); }
    const geo = new THREE.BufferGeometry(); geo.setIndex(index);
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 4));
    const ribbon = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    ribbon.frustumCulled = false; scene.add(ribbon);
    const m = { tag, dot, text, ribbon, geo, pos, col, trail: [], wait: 0, said: "" };
    all.set(id, m); return m;
  }
  // Take away somebody's tag and ribbon, and free their memory.
  function remove(id) { const m = all.get(id); if (!m) return; m.tag.remove(); scene.remove(m.ribbon); m.geo.dispose(); m.ribbon.material.dispose(); all.delete(id); }

  // Lay the ribbon along the last places the car has been, fading out towards the end.
  function drawRibbon(m, f, dt) {
    const last = m.trail.at(-1);
    if (last && Math.hypot(last.x - f.x, last.z - f.z) > 30) m.trail.length = 0;       // they were put back on the road
    if ((m.wait -= dt) <= 0) { m.wait = EVERY; m.trail.push({ x: f.x, y: f.y, z: f.z, h: f.h }); if (m.trail.length > POINTS - 1) m.trail.shift(); }
    const pts = [...m.trail, f], c = new THREE.Color(f.colour);
    for (let i = 0; i < POINTS; i++) {
      const p = pts[Math.max(0, i - (POINTS - pts.length))], age = clamp((i - (POINTS - pts.length)) / pts.length, 0, 1);
      const back = 2.2, x = p.x - Math.sin(p.h) * back, z = p.z - Math.cos(p.h) * back, w = .3 + age * .55, sx = Math.cos(p.h) * w, sz = -Math.sin(p.h) * w;
      m.pos.set([x - sx, p.y + .75, z - sz, x + sx, p.y + .75, z + sz, x, p.y + .45, z, x, p.y + 1.15, z], i * 12);
      for (let k = 0; k < 4; k++) m.col.set([c.r, c.g, c.b, age * .8], (i * 4 + k) * 4);
    }
    m.geo.attributes.position.needsUpdate = m.geo.attributes.color.needsUpdate = true;
  }

  // friends = [{ id, name, colour, x, y, z, h, hot }] (hot = this one is "it" in a game of tag). me = your position. Call once a frame.
  return {
    update(friends, me, dt) {
      for (const id of all.keys()) if (!friends.some(f => f.id === id)) remove(id);
      if (!friends.length) return;
      camera.updateMatrixWorld();
      const tan = Math.tan(camera.fov * Math.PI / 360), placed = [];
      for (const f of friends) {
        const m = all.get(f.id) || add(f.id); drawRibbon(m, f, dt);
        // Where the friend is as the camera sees it: x right, y up, -z ahead.
        at.set(f.x, f.y + 2.7, f.z).applyMatrix4(camera.matrixWorldInverse);
        const behind = at.z > -1, deep = Math.max(1, Math.abs(at.z));
        let x = at.x / (deep * tan * camera.aspect), y = behind ? -1 : at.y / (deep * tan);
        const way = behind ? "▼ " : x < -.92 ? "◀ " : x > .92 ? "▶ " : "";
        x = clamp(x, -.86, .86); y = clamp(y, innerHeight > innerWidth ? -.42 : -.62, .7);      // on an upright phone, above the buttons
        const far = Math.hypot(f.x - me.x, f.z - me.z), said = `${way}${f.name} ${nearText(far, far < 100 ? 1 : 10)}`;
        if (said !== m.said) { m.said = said; m.text.textContent = said; }
        // half = roughly half the tag's width, so that a long name stays on a narrow screen.
        // Low down on a wide screen it also keeps clear of the speedometer.
        const half = Math.min(innerWidth / 2, said.length * 3.9 + 20), right = innerWidth - (innerHeight > innerWidth || y > -.2 ? 0 : 175), px = clamp((x + 1) / 2 * innerWidth, half, right - half);
        let py = (1 - y) / 2 * innerHeight;
        for (const o of placed) if (Math.abs(o.px - px) < o.half + half && Math.abs(o.py - py) < 26) py = o.py + (y < -.4 ? 27 : -27);       // never on top of each other
        placed.push({ px, py, half });
        m.tag.style.transform = `translate(-50%,-100%) translate(${px.toFixed(1)}px,${py.toFixed(1)}px)`;
        m.dot.style.background = f.colour; m.tag.classList.toggle("hot", !!f.hot);
        m.tag.style.opacity = far < 9 && !way ? .35 : 1;       // out of the way when you are side by side
      }
    }
  };
}
