// Graphics settings: the Low / Medium / High presets, the on/off switches, the glow ("bloom")
// effect with its light beams (shafts.js) and the reflections on the cars. Colours and mist are in look.js.
//
// Until the player touches a setting, the game picks one for the device and steps it down if
// the race runs slowly (tuner.js). Once the player chooses, the game never changes it again.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { makeShafts } from "./shafts.js";
import { store } from "./util.js";
import { makeTuner, stepsFor } from "./tuner.js";

// sharp = the most screen pixels drawn per point, shadowSize = shadow detail, lawn = how much of the grass is drawn.
// detail = the extras that cost the most on small devices: the second row of trees, the full
// crowd, the glossy top coat on car paint and the frosted glass behind the speed display.
export const PRESETS = {
  low:    { sharp: 1,    shadowSize: 1024, lawn: 0,  detail: false, shadows: false, glow: false, particles: false },
  medium: { sharp: 1.25, shadowSize: 1024, lawn: .5, detail: true,  shadows: true,  glow: false, particles: true },
  high:   { sharp: 1.75, shadowSize: 2048, lawn: 1,  detail: true,  shadows: true,  glow: true,  particles: true }
};
// The effects that can be switched on and off one by one.
export const SWITCHES = ["shadows", "glow", "shake", "particles"];

// A first guess for this device. Phones and small computers start lower.
function guess() {
  const cores = navigator.hardwareConcurrency || 4, memory = navigator.deviceMemory || 8;
  const phone = matchMedia("(pointer: coarse)").matches;
  if (cores <= 2 || memory <= 2 || (phone && (memory <= 4 || cores <= 4))) return "low";       // a smooth first race matters more than shadows
  if (phone || cores <= 4 || memory <= 4) return "medium";
  return "high";
}

// Everything about how good the picture is: the levels, the single effects and the picture's finishing touches.
export function makeGraphics({ renderer, scene, camera, sun }) {
  // People who ask their device for less motion start with camera shake off.
  const shakeDefault = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  // The settings that belong to a level.
  const preset = level => ({ level, ...PRESETS[level], shake: shakeDefault });
  const saved = store.get("gfx");
  const valid = saved && PRESETS[saved.level] && SWITCHES.every(k => typeof saved[k] === "boolean");
  let chosen = !!valid;                       // true once the player has picked something
  const settings = valid ? { ...preset(saved.level), ...Object.fromEntries(SWITCHES.map(k => [k, saved[k]])) } : preset(guess());
  let watcher = null;

  // The automatic setting remembers what worked on this device for a week, then tries again.
  const today = () => Math.floor(Date.now() / 864e5), KEEP = 7;
  let tuner = null;
  // Lets tuner.js find the best level this device can keep up with. Only until the player picks one.
  function startTuner() {
    const steps = stepsFor(devicePixelRatio || 1), old = store.get("autogfx");
    const kept = old && today() - old.day < KEEP ? steps.findIndex(([level, sharp]) => level === old.level && sharp === old.sharp) : -1;
    const first = kept >= 0 ? kept : steps.findIndex(s => s[0] === guess());
    const use = ([level, sharp]) => Object.assign(settings, preset(level), { sharp });
    use(steps[first]);
    // "settled" means changing the picture did not help last time, so there is nothing to look for.
    tuner = kept >= 0 && old.settled ? null : makeTuner(steps, first, (step, settled) => {
      use(step); store.set("autogfx", { level: step[0], sharp: step[1], settled, day: today() }); apply();
    });
  }
  if (!valid) startTuner();

  let composer = null, env = null, rays = null;
  // The chain of steps the picture goes through after drawing: glow, light shafts, smooth edges and colours.
  function makeComposer() {
    // samples: 4 keeps edges smooth while the picture goes through the glow effect.
    composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
    const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .42, .62, 1.75);     // a soft glow, and no more than that
    // Glow anything with one very bright colour channel. The stock version weighs overall
    // brightness, which would leave red brake lights and blue trim dark.
    const high = bloom.materialHighPassFilter;
    high.fragmentShader = high.fragmentShader.replace("luminance( texel.xyz )", "max( max( texel.r, texel.g ), texel.b )");
    // Cap how bright one spot can glow, or the sun on a shiny bonnet swallows the whole car.
    high.fragmentShader = high.fragmentShader.replace("mix( outputColor, texel, alpha )", "mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )");
    rays = makeShafts(camera);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(rays);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());      // does the colour correction after the glow
  }

  // Put the settings to work, after any of them changed.
  function apply() {
    const ratio = Math.min(devicePixelRatio || 1, settings.sharp);
    renderer.setPixelRatio(ratio); renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    sun.castShadow = settings.shadows;
    if (sun.shadow.mapSize.x !== settings.shadowSize) {
      sun.shadow.mapSize.set(settings.shadowSize, settings.shadowSize);
      sun.shadow.map?.dispose(); sun.shadow.map = null;     // rebuilt at the new size
    }
    if (settings.glow && !composer) makeComposer();
    if (composer) { composer.setPixelRatio(ratio); composer.setSize(innerWidth, innerHeight); }
    document.body.classList.toggle("frosted", settings.detail);
    watcher?.(settings);
  }
  addEventListener("resize", apply);
  apply();

  // Remember what the player picked. From then on nothing changes by itself.
  const save = () => { chosen = true; store.set("gfx", Object.fromEntries(["level", ...SWITCHES].map(k => [k, settings[k]]))); };

  return {
    settings,
    // fn(settings) is called now and every time the settings change.
    watch(fn) { watcher = fn; fn(settings); },
    get chosen() { return chosen; },
    // The preset the switches currently match, or "" if the player has mixed their own.
    get match() { return SWITCHES.every(k => k === "shake" || settings[k] === PRESETS[settings.level][k]) ? settings.level : ""; },
    pick(level) { Object.assign(settings, PRESETS[level], { level }); save(); apply(); },
    toggle(key, on) { settings[key] = on; save(); apply(); },
    automatic() { chosen = false; store.set("gfx", null); store.set("autogfx", null); startTuner(); apply(); },
    // Told the frame rate during a race. Only changes the picture while the setting is automatic.
    report(fps) { return !chosen && !!tuner?.report(fps); },
    // What the shiny parts of the cars reflect: this track's sky, ground and sun.
    // Builds a small imaginary room in the sky's colours and takes a 360 degree picture of it.
    reflections(biome) {
      const room = new THREE.Scene(), [top, mid, low] = biome.sky.map(c => new THREE.Color(c)), ground = new THREE.Color(biome.ground), c = new THREE.Color();
      const geo = new THREE.SphereGeometry(20, 32, 24), p = geo.attributes.position, colors = [];
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i) / 20;
        if (y < 0) c.copy(ground).multiplyScalar(.45); else if (y < .25) c.lerpColors(low, mid, y * 4); else c.lerpColors(mid, top, Math.min(1, (y - .25) * 2));
        colors.push(c.r, c.g, c.b);
      }
      geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
      room.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
      const glow = (color, power) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) });
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 8), glow(biome.sun, 6));
      lamp.position.set(8, 6, 16); room.add(lamp);
      // Two soft strips of light, which show as long highlights along the car's paint.
      for (const x of [-12, 12]) { const bar = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.6, 22), glow(0xffffff, 2)); bar.position.set(x, 9, 0); room.add(bar); }
      const maker = new THREE.PMREMGenerator(renderer), next = maker.fromScene(room, .02);
      maker.dispose(); room.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
      env?.dispose(); env = next;
      return env.texture;
    },
    // How strong the light shafts are now (0 = the sun is hidden) and the colour of the sun.
    shafts(power, colour, sun) { if (rays && settings.glow) rays.aim(power, colour, sun); },
    render() { if (settings.glow) composer.render(); else renderer.render(scene, camera); }
  };
}
