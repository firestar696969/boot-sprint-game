// A sunset sky with heavy clouds, painted once and then used twice: on the inside of the sky ball, and by the water
// (water.js), which looks up the same picture to mirror it.
//
// The clouds are "noise": random hills laid over each other in five sizes. They lie on a flat ceiling, so they shrink and
// close up towards the horizon like real ones. Where a cloud faces the sun, its edge catches fire.
import * as THREE from "three";
import { clamp, rng, hash } from "./util.js";
import { SUN } from "./look.js";

const WIDE = 1024, HIGH = 256;                             // the size of the picture: once around, and from the horizon to the top
const mix = (a, b, t) => a + (b - a) * t, step = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// Smooth random hills between 0 and 1, the same ones every time.
const GRID = 256, hills = (() => { const R = rng(hash("clouds")), h = new Float32Array(GRID * GRID); for (let i = 0; i < h.length; i++) h[i] = R(); return h; })();
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
  // The height at a crossing of the grid, going round again at the edges.
  const at = (p, q) => hills[(p & GRID - 1) + (q & GRID - 1) * GRID];
  return mix(mix(at(i, j), at(i + 1, j), u), mix(at(i, j + 1), at(i + 1, j + 1), u), v);
}
// Hills in several sizes on top of each other, which looks like a cloud.
const cloud = (x, y, sizes = 5) => { let sum = 0, part = .5, k = 1; for (let i = 0; i < sizes; i++) { sum += noise(x * k + i * 17, y * k + i * 9) * part; part *= .52; k *= 2.07; } return sum; };

// look = the colours: gap (the sky behind the clouds, high and low), dark (the clouds), fire (their lit edges, high and low) and hot (the strip along the horizon).
const kept = new Map();                                    // painting takes a moment, so each picture is kept
export function paintSky(look) {
  const key = JSON.stringify(look); if (kept.has(key)) return kept.get(key);
  const c = v => { const k = new THREE.Color().setHex(v, THREE.LinearSRGBColorSpace); return [k.r * 255, k.g * 255, k.b * 255]; };      // mixed as painted, not as light
  const [gapHigh, gapLow] = look.gap.map(c), [darkHigh, darkLow] = look.dark.map(c), [fireHigh, fireLow] = look.fire.map(c), hot = c(look.hot);
  const sunAt = Math.atan2(SUN.x, SUN.z), sx = Math.sin(sunAt), sz = Math.cos(sunAt), px = new Uint8Array(WIDE * HIGH * 4);
  for (let j = 0; j < HIGH; j++) {
    const y = (j / (HIGH - 1)) ** 2, flat = Math.sqrt(1 - y * y), low = Math.exp(-y * 5), cut = mix(.5, .31, step(.03, .26, y)), reach = 1.5 / (y + .11);
    for (let i = 0; i < WIDE; i++) {
      const way = (i / WIDE - .5) * Math.PI * 2, x = Math.sin(way) * flat * reach, z = Math.cos(way) * flat * reach, sunny = Math.max(0, Math.cos(way - sunAt)), near = .3 + .7 * sunny * sunny;
      const bend = noise(x * .6 + 40, z * .6) * 1.1, thick = cloud(x + bend, z * 1.25 - bend), there = step(cut, cut + .24, thick);
      // The same cloud a little nearer to the sun: if it is thinner there, this side of it is lit.
      const lit = clamp((thick - cloud(x + bend + sx * .32, z * 1.25 - bend + sz * .32, 4)) * 5 + .12, 0, 1) * near, burn = low * near, strip = Math.exp(-y * 21) * (.3 + .7 * sunny ** 1.5);
      for (let k = 0; k < 3; k++) {
        const gap = mix(mix(gapHigh[k], gapLow[k], low * near), hot[k], strip), dark = mix(darkHigh[k], darkLow[k], clamp(low * 1.15 - .1, 0, 1) * (.35 + .65 * near)), fire = mix(fireHigh[k], fireLow[k], burn);
        px[(j * WIDE + i) * 4 + k] = clamp(mix(gap, mix(dark, fire, clamp(lit * (.4 + 1.1 * low), 0, 1)), there * (1 - strip * .75)), 0, 255);
      }
      px[(j * WIDE + i) * 4 + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(px, WIDE, HIGH, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  kept.set(key, t); return t;
}

// Where the picture is looked up for a direction. The water uses the same line.
export const LOOKUP = "vec2( atan( way.x, way.z ) * 0.1591549 + 0.5, sqrt( clamp( way.y, 0.0, 1.0 ) ) )";
// The inside of the sky ball, covered with the picture.
export function cloudy(picture) {
  const m = new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false });
  m.onBeforeCompile = shader => {
    shader.uniforms.uSky = { value: picture };
    shader.vertexShader = "varying vec3 vWay;\n" + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n\tvWay = position;");
    shader.fragmentShader = "varying vec3 vWay; uniform sampler2D uSky;\n" + shader.fragmentShader.replace("#include <map_fragment>", `vec3 way = normalize( vWay ); diffuseColor.rgb = texture2D( uSky, ${LOOKUP} ).rgb * 1.12;`);
  };
  m.customProgramCacheKey = () => "cloudy";
  return m;
}
