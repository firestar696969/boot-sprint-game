// Weather that comes and goes in the open maps: rain over the green places, sand over the desert,
// snow over the highlands and ash over the volcano. It only changes how things look and sound, never
// how the car drives, so an event is as easy in the rain as in the sun.
//
// Nothing is sent to anyone: the weather follows from the clock, so friends in a room see the same.
import * as THREE from "three";
import { STORMS, STORM_OF, BIOMES } from "./places.js";
import { clamp, hash, rng } from "./util.js";

const SPELL = 150;                // the weather in a place can change this often, in seconds
const FADE = 20;                  // how long it takes to come in or clear up
const CHANCE = .36;               // how often there is any

// How strong the bad weather is over region k of a map at a time in seconds: 0 none, 1 full.
export function forecast(map, k, time) {
  const n = Math.floor(time / SPELL), into = time - n * SPELL, bad = n => rng(hash(`${map} weather ${n} ${k}`))() < CHANCE;
  if (!bad(n)) return 0;
  return Math.min(1, bad(n - 1) ? 1 : into / FADE, bad(n + 1) ? 1 : (SPELL - into) / FADE);
}

// sky = the sky to cover, map = the id of the map, names = its three places, night = is it dark,
// most = the heaviest it may get here (1 = a full storm).
export function makeWeather(sky, map, names, night, most = 1) {
  // A second, smaller sky ball in front of the first one, seen through as the weather clears.
  const geo = new THREE.SphereGeometry(545, 24, 24), colours = new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3); geo.setAttribute("color", colours);
  const skin = Object.assign(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, transparent: true, opacity: 0 }), { userData: { own: true } });
  const dome = new THREE.Mesh(geo, skin); dome.visible = false; dome.renderOrder = -1; sky.traverse(o => { o.renderOrder = -2; }); sky.add(dome);
  const shade = night ? .16 : 1, tint = c => new THREE.Color(c).multiplyScalar(shade);

  // kind = the weather over the car now, level = how much of it (0 to 1), forced = used by the tests.
  let kind = "", level = 0, word = "", forced = null, fog = new THREE.Color();
  // Change the sky, the light and the haze to this weather.
  function dress(k) {
    kind = k; const [top, mid, low] = STORMS[k].sky.map(tint), c = new THREE.Color(), p = geo.attributes.position; fog = tint(STORMS[k].fog);
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 80) c.lerpColors(low, mid, clamp(y / 80, 0, 1)); else c.lerpColors(mid, top, clamp((y - 80) / 200, 0, 1)); colours.setXYZ(i, c.r, c.g, c.b); }
    colours.needsUpdate = true;
  }

  return {
    on: true,
    // What it is doing here, once it is strong enough to notice ("" for fair weather).
    get kind() { return level > .3 ? kind : ""; }, get level() { return level; }, get fog() { return fog; }, get dust() { return STORMS[kind].dust; },
    force(want) { forced = want; },
    // Something to tell the player, once.
    word() { const w = word; word = ""; return w; },
    // Each frame: region = which of the three places the car is in.
    frame(region, dt) {
      const next = forced === null ? STORM_OF[names[region]] || "rain" : forced.kind, want = !this.on ? 0 : forced === null ? forecast(map, region, Date.now() / 1000) * most : forced.level;
      // Another kind of weather waits until this one has cleared.
      const goal = kind && next !== kind ? 0 : want;
      if (level < .02 && want > .02 && next !== kind) dress(next);
      const was = level; level += clamp((next === kind ? want : goal) - level, -dt * .4, dt * .4);
      if (was <= .1 && level > .1 && want > .1) word = `${STORMS[kind].emoji} ${{ rain: "Rain", snow: "A snowstorm", sand: "A sandstorm", ash: "Falling ash", meteors: "A meteor shower" }[kind]} over ${BIOMES[names[region]].label}`;
      dome.visible = level > .01; skin.opacity = level * .86;
    },
    // How the light and the haze change: call with what they would be in fair weather.
    haze(colour) { return level > 0 && kind ? colour.lerp(fog, level * .85) : colour; },
    thick: usual => kind ? usual + (STORMS[kind].haze * .8 - usual) * level : usual,
    get light() { return kind ? 1 - (1 - STORMS[kind].dim) * level * .85 : 1; }
  };
}
