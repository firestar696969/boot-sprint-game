// All sound is made in code with the Web Audio API, so there are no audio files.
//   engine   two buzzing tones whose pitch follows the revs and gear on the dial
//   screech  narrow bands of noise while the tyres slide
//   scrape   hissy noise while rubbing along a guardrail
//   other    the engine of the closest other car, on the side it is on
//   whoosh   a rising rush of noise when a boost starts
// The music has its own file, music.js.
// Browsers only allow sound after a press or tap, so main.js calls audioInit() on the first one.
import { revs } from "./tach.js";
import { store, clamp } from "./util.js";

let ac, master, noise, engine, engine2, tone, engineGain, screech1, screech2, screechGain, scrapeGain, windGain, windFilter, stormGain, stormFilter, other, otherGain, otherSide;
// Mute and volume are remembered in this browser.
export const sound = { muted: !!store.get("muted"), volume: clamp(store.get("volume") ?? .7, 0, 1) };
export function setSound(changes) {
  Object.assign(sound, changes);
  store.set("muted", sound.muted); store.set("volume", sound.volume);
  if (master) master.gain.value = sound.muted ? 0 : sound.volume * 1.4;
}

// Small helpers: make a volume or filter node, and a sound of looping noise.
const node = (type, props, ...chain) => {
  const n = type === "gain" ? ac.createGain() : ac.createBiquadFilter();
  if (type !== "gain") n.type = type;
  for (const [k, v] of Object.entries(props)) n[k].value = v;
  return n;
};
const loop = () => { const s = ac.createBufferSource(); s.buffer = noise; s.loop = true; s.start(); return s; };

// Build every sound once. They all stay running and are turned up and down as needed.
export function audioInit() {
  if (ac) return void (ac.state === "suspended" && ac.resume());
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ac = new C();
  master = node("gain", {}); master.connect(ac.destination); setSound({});

  // The engine.
  tone = node("lowpass", { frequency: 600 }); engineGain = node("gain", { gain: 0 });
  tone.connect(engineGain).connect(master);
  engine = ac.createOscillator(); engine.type = "sawtooth"; engine.connect(tone); engine.start();
  engine2 = ac.createOscillator(); engine2.type = "square"; const soft = node("gain", { gain: .35 }); engine2.connect(soft).connect(tone); engine2.start();

  // The closest other car: one rougher tone that can sit to the left or right.
  other = ac.createOscillator(); other.type = "sawtooth"; otherGain = node("gain", { gain: 0 }); otherSide = ac.createStereoPanner?.();
  other.connect(node("lowpass", { frequency: 900 })).connect(otherGain); (otherSide ? otherGain.connect(otherSide) : otherGain).connect(master); other.start();

  // A second of random noise, used for screeching, scraping and wind.
  noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  screech1 = node("bandpass", { frequency: 1250, Q: 14 }); screech2 = node("bandpass", { frequency: 2100, Q: 18 }); screechGain = node("gain", { gain: 0 });
  loop().connect(screech1).connect(screechGain); loop().connect(screech2).connect(screechGain); screechGain.connect(master);
  scrapeGain = node("gain", { gain: 0 }); loop().connect(node("highpass", { frequency: 2600 })).connect(scrapeGain).connect(master);
  windFilter = node("bandpass", { frequency: 500, Q: .7 }); windGain = node("gain", { gain: 0 }); loop().connect(windFilter).connect(windGain).connect(master);
  stormFilter = node("bandpass", { frequency: 2400, Q: .4 }); stormGain = node("gain", { gain: 0 }); loop().connect(stormFilter).connect(stormGain).connect(master);
}

// What the music (music.js) needs to play through the same volume and mute button.
export const soundOut = () => ({ ac, master, noise, silent: sound.muted || !sound.volume });

// A short tone for countdowns, call-outs, pickups and bumps.
export function beep(f, d = .15, v = .08) {
  if (!ac || sound.muted) return;
  const o = ac.createOscillator(), g = node("gain", { gain: 0 }); o.frequency.value = f;     // 0, so it cannot click as it starts
  g.gain.setValueAtTime(v, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d);
  o.connect(g).connect(master); o.start(); o.stop(ac.currentTime + d);
}

// The rush when nitro or a boost kicks in: noise swept upwards, fading out.
export function whoosh() {
  if (!ac || sound.muted) return;
  const t = ac.currentTime, s = ac.createBufferSource(), f = node("bandpass", { Q: 1.3 }), g = node("gain", { gain: 0 });
  s.buffer = noise;
  f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(3200, t + .45);
  g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(.3, t + .08); g.gain.exponentialRampToValueAtTime(.001, t + .9);
  s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + .95);
}

// Things being knocked over: a short, dull burst of noise. many = how many fell at once.
export function crunch(many = 1) {
  if (!ac || sound.muted) return;
  const t = ac.currentTime, s = ac.createBufferSource(), f = node("lowpass", { frequency: 700 + Math.random() * 900 }), g = node("gain", { gain: 0 });
  s.buffer = noise; s.playbackRate.value = .6 + Math.random() * .5;
  g.gain.setValueAtTime(Math.min(.5, .16 + many * .05), t); g.gain.exponentialRampToValueAtTime(.001, t + .22);
  s.connect(f).connect(g).connect(master); s.start(t, Math.random() * .5); s.stop(t + .25);
}

// The closest other car. far = metres away, side = -1 (left) to 1 (right), closing = how fast it is
// coming nearer, which raises the note, and lowers it again once it has gone past.
export function otherEngine(on, far = 99, side = 0, speed = 0, closing = 0) {
  if (!ac) return;
  const t = ac.currentTime, { gear, rpm } = revs(speed * 3.6);
  other.frequency.setTargetAtTime((50 + rpm * 128 + gear * 6) * clamp(1 + closing / 160, .75, 1.3), t, .05);
  otherGain.gain.setTargetAtTime(on ? .085 * clamp(1 - far / 38, 0, 1) ** 2 : 0, t, .06); otherSide?.pan.setTargetAtTime(clamp(side, -1, 1) * .8, t, .06);
}

// The weather: a hiss for rain, a low rush for wind. indoors = in a tunnel, where it is muffled.
export function stormSound(kind, indoors) {
  if (!ac) return;
  stormFilter.frequency.setTargetAtTime(kind === "rain" ? (indoors ? 500 : 2600) : 420, ac.currentTime, .1);
  stormGain.gain.setTargetAtTime(!kind ? 0 : (kind === "rain" ? .075 : .12) * (indoors ? .25 : 1), ac.currentTime, .15);
}

// Called every frame. speed is in metres per second. slide = how much the tyres squeal (0 to 1), motor = the engine:
// its gear, rpm (0 to 1), mass (kg: a heavy car sounds deeper) and pull (0 to 1: an engine under load is louder and brighter).
export function engineSound(on, speed = 0, slide = 0, boosting = false, scraping = false, { gear, rpm, mass = 1250, pull = 1 } = revs(speed * 3.6)) {
  if (!ac) return;
  if (!on) otherEngine(false);
  const t = ac.currentTime, set = (param, v, ease = .04) => param.setTargetAtTime(v, t, ease);
  const f = (34 + rpm * 132 + gear * 5 + (boosting ? 16 : 0)) * clamp((1250 / mass) ** .3, .78, 1.22);
  set(engine.frequency, f, .025); set(engine2.frequency, f * .5, .025); set(tone.frequency, 260 + rpm * (420 + 620 * pull));
  set(engineGain.gain, on ? .026 + rpm * .012 + pull * .024 : 0);
  // A little wobble stops the squeal sounding like a whistle.
  set(screech1.frequency, 1150 + slide * 250 + Math.random() * 120); set(screech2.frequency, 2000 + Math.random() * 220);
  set(screechGain.gain, on ? slide * .5 : 0, .05);
  set(scrapeGain.gain, on && scraping ? .07 : 0, .02);
  set(windFilter.frequency, 400 + speed * 10); set(windGain.gain, on ? (boosting ? .09 : speed * .0006) : 0, .08);
}
