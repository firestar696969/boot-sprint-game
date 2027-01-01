// All sound is made in code with the Web Audio API, so there are no audio files.
//
//   engine   the beat of a real engine: a wave with one push for each cylinder (see VOICES), bent by
//            a soft clipper like a loud exhaust, with a rasp of noise in time with it. It opens up on the gas,
//            closes when you let go, dips at every gear change and pops when you lift off at high revs.
//   tyres    squeal and rub on tarmac, gravel on loose ground, and a rumble of the road that grows with speed
//   air      wind past the car, and a jet of it on nitro
//   others   the three closest cars, each with its own engine, on the side they are on
//   hits     thumps, metal and landings (hit), things knocked over (crunch)
//   tunnels  everything the cars do echoes in them
//
//   All of it runs into one limiter, so a crash on nitro in a tunnel is full, not distorted.
//
// The music has its own file, music.js.
// Browsers only allow sound after a press or tap, so main.js calls audioInit() on the first one.
import { revs } from "./tach.js";
import { store, clamp } from "./util.js";

let ac, master, cars, echo, noise;                      // cars = everything outside in the world, which can echo
let N = {};                                             // the parts that are turned up and down while driving, by name
// Mute and volume are remembered in this browser.
export const sound = { muted: !!store.get("muted"), volume: clamp(store.get("volume") ?? .7, 0, 1) };
// Mute, or set the loudness (0 to 1). Both are remembered.
export function setSound(changes) {
  Object.assign(sound, changes);
  store.set("muted", sound.muted); store.set("volume", sound.volume);
  if (master) master.gain.value = sound.muted ? 0 : sound.volume * 1.4;
}

// How each car (garage.js) sounds. beats = cylinders, lump = how uneven they are (a high number burbles),
// deep = how low it is, raw = how rough, pops = how much it crackles when you lift off.
const VOICES = {
  Comet:   { beats: 6, lump: .22, deep: 1,    raw: .5,  pops: .5 },
  Badger:  { beats: 4, lump: .55, deep: .94,  raw: .75, pops: 1 },
  Arrow:   { beats: 6, lump: .12, deep: 1.22, raw: .45, pops: .7 },
  Thumper: { beats: 8, lump: .8,  deep: .8,   raw: .7,  pops: .6 },
  Wisp:    { beats: 4, lump: .2,  deep: 1.28, raw: .6,  pops: .5 },
  Pebble:  { beats: 3, lump: .4,  deep: 1.12, raw: .35, pops: 0 },
  Mammoth: { beats: 8, lump: .6,  deep: .66,  raw: .9,  pops: .2 },
  Gearloft: { beats: 2, lump: .85, deep: .9,  raw: .35, pops: .15 }
};

// Small helpers: make a volume or filter node, and a sound of looping noise.
const node = (type, props) => {
  const n = type === "gain" ? ac.createGain() : ac.createBiquadFilter();
  if (type !== "gain") n.type = type;
  for (const [k, v] of Object.entries(props)) n[k].value = v;
  return n;
};
// Each loop starts at its own place and runs at its own speed, so no two hisses are the same.
const loop = (rate = 1) => { const s = ac.createBufferSource(); s.buffer = noise; s.loop = true; s.playbackRate.value = rate; s.start(0, Math.random() * 1.5); return s; };
// Noise through some filters into a volume that starts at nothing. Returns that volume.
const hiss = (out, rate, ...filters) => { const g = node("gain", { gain: 0 }); filters.reduce((from, f) => from.connect(f), loop(rate)).connect(g).connect(out); return g; };

// One turn of an engine as a wave. Two turns of the crank fire every cylinder once, so the strong notes are at
// each multiple of "beats", and the weaker ones between them are the unevenness that makes it sound like a machine.
const waves = {};
// Draws one turn of this car's engine as a sound wave, from its voice above. Each is only worked out once.
function wave(body) {
  if (waves[body]) return waves[body];
  const { beats, lump } = VOICES[body], most = 72, re = new Float32Array(most), im = new Float32Array(most);
  let seed = beats * 7919 + lump * 1000; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 1; k < most; k++) {
    const order = k / beats, size = k % beats === 0 ? 1 : k % (beats / 2) === 0 ? lump * .8 : lump * .3 * (.4 + rnd());
    const turn = k % beats === 0 ? k * .35 : rnd() * 6.28; re[k] = Math.cos(turn) * size / Math.max(.7, order) ** .82; im[k] = Math.sin(turn) * size / Math.max(.7, order) ** .82;
  }
  return waves[body] = ac.createPeriodicWave(re, im);
}
// An engine: two copies of the wave a hair apart, so it lives. f = how often a cylinder fires each second.
function makeEngine(out) {
  const a = ac.createOscillator(), b = ac.createOscillator(), soft = node("gain", { gain: .6 }); a.connect(out); b.connect(soft).connect(out); a.start(); b.start(); b.detune.value = 9;
  let now = "";
  return { a, dress(body) { if (body !== now) { now = body; a.setPeriodicWave(wave(body)); b.setPeriodicWave(wave(body)); } }, tune(f, t, ease) { const { beats } = VOICES[now]; a.frequency.setTargetAtTime(f / beats, t, ease); b.frequency.setTargetAtTime(f / beats, t, ease * 1.4); } };
}
// Any car without a voice of its own sounds like the Comet.
const bodyOf = name => VOICES[name] ? name : "Comet";
// How often the cylinders fire: from a slow beat standing still to a howl at the top of a gear.
const beat = (rpm, gear, body) => (36 + rpm * 178 + gear * 5) * VOICES[body].deep;

// Build every sound once. They all stay running and are turned up and down as needed.
export function audioInit() {
  if (ac) return void (ac.state === "suspended" && ac.resume());
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ac = new C();
  // Everything > master (the volume setting) > limiter > speakers.
  master = node("gain", {}); const limit = ac.createDynamicsCompressor();
  for (const [k, v] of Object.entries({ threshold: -13, knee: 9, ratio: 9, attack: .004, release: .16 })) limit[k].value = v;
  const level = node("gain", { gain: .47 }); master.connect(limit).connect(level).connect(ac.destination); setSound({});     // a limiter turns everything up a little by itself: level undoes that
  cars = node("gain", { gain: .8 }); cars.connect(master);

  // Two seconds of random noise, used for tyres, wind, hits and weather.
  noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  // The echo of a tunnel: noise that dies away, different in each ear, and duller than what made it.
  const long = Math.floor(ac.sampleRate * .95), room = ac.createBuffer(2, long, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const d = room.getChannelData(c); let last = 0; for (let i = 0; i < long; i++) { last += (Math.random() * 2 - 1 - last) * .45; d[i] = i < ac.sampleRate * .012 ? 0 : last * (1 - i / long) ** 3.2; } }
  const hall = ac.createConvolver(); hall.buffer = room; echo = node("gain", { gain: 0 }); cars.connect(echo).connect(hall).connect(master);

  // Your engine: wave > clipper > two bumps like a pipe's > the throttle's filter > volume > the dip of a gear change.
  const push = node("gain", { gain: 1 }), bend = ac.createWaveShaper(), curve = new Float32Array(513);
  for (let i = 0; i < 513; i++) { const x = i / 256 - 1; curve[i] = Math.tanh(x * 2.2 + .18) - Math.tanh(.18); } bend.curve = curve;      // not quite even: that adds warmth
  const tone = node("lowpass", { frequency: 500, Q: .8 }), gain = node("gain", { gain: 0 }), dip = node("gain", { gain: 1 });
  push.connect(bend).connect(node("highpass", { frequency: 32 })).connect(node("peaking", { frequency: 118, Q: 1.1, gain: 5 })).connect(node("peaking", { frequency: 460, Q: 1.3, gain: 5 })).connect(tone).connect(gain).connect(dip).connect(cars);
  const motor = makeEngine(push), rasp = node("gain", { gain: 0 }), depth = node("gain", { gain: .5 });      // rasp: noise let through by every beat
  loop(.8).connect(node("bandpass", { frequency: 1150, Q: .5 })).connect(rasp).connect(push); motor.a.connect(depth).connect(rasp.gain);

  // Tyres, road and wind.
  const squeal = node("gain", { gain: 0 }), cry = [[860, 11, 1], [1290, 16, .8], [2140, 18, .35]].map(([frequency, Q, v], i) => { const f = node("bandpass", { frequency, Q }), g = node("gain", { gain: v }); loop(.9 + i * .13).connect(f).connect(g).connect(squeal); return f; });
  squeal.connect(cars); const rub = hiss(cars, .7, node("bandpass", { frequency: 340, Q: .9 }));
  const gravelTone = node("bandpass", { frequency: 900, Q: .7 }), gravel = hiss(cars, .55, gravelTone);
  const road = hiss(cars, .5, node("lowpass", { frequency: 210 }), node("highpass", { frequency: 45 }));
  const scrape = node("gain", { gain: 0 }); for (const [frequency, Q, v] of [[1720, 9, 1.6], [3150, 12, 1.4], [4700, 2, .35]]) { const g = node("gain", { gain: v }); loop(1.1).connect(node("bandpass", { frequency, Q })).connect(g).connect(scrape); } scrape.connect(cars);
  const windTone = node("bandpass", { frequency: 500, Q: .6 }), wind = hiss(cars, 1, windTone), jetTone = node("bandpass", { frequency: 1400, Q: .8 }), jet = hiss(cars, 1.2, jetTone), roar = hiss(cars, .4, node("lowpass", { frequency: 190 }));
  // The weather.
  const stormTone = node("bandpass", { frequency: 2400, Q: .4 }), storm = hiss(master, .95, stormTone);

  // The three closest other cars.
  const others = [0, 1, 2].map(() => {
    const f = node("lowpass", { frequency: 900 }), g = node("gain", { gain: 0 }), side = ac.createStereoPanner?.(), e = makeEngine(f); e.dress("Comet");
    f.connect(g); (side ? g.connect(side) : g).connect(cars); return { e, f, g, side, who: null, was: 0, near: 99 };
  });
  N = { motor, push, tone, gain, dip, depth, squeal, cry, rub, gravel, gravelTone, road, scrape, wind, windTone, jet, jetTone, roar, storm, stormTone, others };
}

// What the music (music.js) needs to play through the same volume and mute button.
export const soundOut = () => ({ ac, master, noise, silent: sound.muted || !sound.volume });

// No sound yet (browsers wait for a first press), or muted.
const silent = () => !ac || sound.muted;
// One note that dies away: a quick but not instant start, so it cannot click, and a quiet octave above it to make it rounder.
function note(f, d, v, type = "sine", out = master, at = ac.currentTime, to = f) {
  const o = ac.createOscillator(), g = node("gain", { gain: 0 }); o.type = type; o.frequency.setValueAtTime(f, at); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, at + d * .7);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .005); g.gain.exponentialRampToValueAtTime(.0008, at + d);
  o.connect(g).connect(out); o.start(at); o.stop(at + d + .02);
}
// A burst of noise that dies away, through one filter whose pitch may slide from f to "to".
function burst(type, f, Q, d, v, { to = f, rate = 1, out = cars, rise = .003, at = ac.currentTime } = {}) {
  const s = ac.createBufferSource(), w = node(type, { Q }), g = node("gain", { gain: 0 }); s.buffer = noise; s.playbackRate.value = rate;
  w.frequency.setValueAtTime(f, at); if (to !== f) w.frequency.exponentialRampToValueAtTime(to, at + d * .6);
  g.gain.setValueAtTime(.0008, at); g.gain.exponentialRampToValueAtTime(v, at + rise); g.gain.exponentialRampToValueAtTime(.0008, at + d);
  s.connect(w).connect(g).connect(out); s.start(at, Math.random()); s.stop(at + d + .02);
}

// A short tone for countdowns, call-outs and pickups.
export function beep(f, d = .15, v = .08) { if (silent()) return; note(f, d, v); note(f * 2, d * .6, v * .22); }
// Two notes for a checkpoint: up when it went well, down when it did not.
export function chime(good = true) { if (silent()) return; const t = ac.currentTime; (good ? [784, 1175] : [523, 415]).forEach((f, i) => { note(f, .26, .075, "sine", master, t + i * .085); note(f * 2.01, .14, .02, "sine", master, t + i * .085); }); }

// The rush when nitro or a boost kicks in: a thump, then noise swept upwards, fading out.
export function whoosh() {
  if (silent()) return;
  burst("bandpass", 260, 1.2, .95, .34, { to: 3400, rise: .07 }); burst("lowpass", 240, .8, .4, .5, { rate: .5 }); note(92, .3, .16, "sine", cars, ac.currentTime, 46);
}

// Things being knocked over: a crack and some rattle. many = how many fell at once.
export function crunch(many = 1) {
  if (silent()) return;
  const t = ac.currentTime, v = Math.min(.5, .16 + many * .05); burst("lowpass", 900 + Math.random() * 900, .8, .2, v, { rate: .6 + Math.random() * .5 });
  for (let i = 0; i < 2 + Math.min(3, many); i++) burst("bandpass", 1100 + Math.random() * 1900, 6, .07, v * .55, { at: t + .03 + Math.random() * .2 });
}

// Something hits the car. force = 0 (a touch) to 1 (a crash). kind = what it was:
//   "rail" and "car" ring like metal, "barrier" cracks and rattles, and a "landing" is the springs and tyres.
export function hit(kind, force = .5) {
  if (silent()) return;
  const t = ac.currentTime, k = clamp(force, 0, 1), v = .2 + k * .6;
  note(kind === "landing" ? 105 : 150, .16 + k * .14, v * .8, "sine", cars, t, kind === "landing" ? 40 : 48);              // the weight of it
  burst("lowpass", 380 + k * 900, .7, .1 + k * .16, v, { rate: .6 });
  if (kind === "landing") { burst("bandpass", 1050, 9, .13, .3 * k, { to: 760, at: t + .015 }); burst("bandpass", 2600, 3, .05, .06, { at: t + .05 }); return; }
  if (kind === "barrier") return crunch(2 + k * 3);
  const size = kind === "rail" ? 1 : .72;                                                                                   // a car is duller than a rail
  for (const f of [412, 987, 1583, 2371]) note(f * size * (.96 + Math.random() * .08), .1 + k * .22, v * .1 * Math.min(1, 900 / f), "triangle", cars, t);
  burst("bandpass", 2300 * size, 1.4, .06 + k * .06, v * .5);
}

// The closest other cars. Each is { who, far, side, speed, body }: which car it is, how many metres away, from -1 (left) to 1 (right),
// and its speed. Its note rises as it comes nearer and falls once it has gone past, and it swishes by when it passes close and fast.
export function otherEngines(list, dt = 0) {
  if (!ac) return;
  const t = ac.currentTime, near = list.slice(0, 3);
  for (const o of N.others) if (!near.some(c => c.who === o.who)) o.who = null;
  for (const c of near) if (!N.others.some(o => o.who === c.who)) { const o = N.others.find(q => !q.who); o.who = c.who; o.was = c.far; o.closing = 0; o.e.dress(bodyOf(c.body)); }
  for (const o of N.others) {
    const c = o.who && near.find(q => q.who === o.who); if (!c) { o.g.gain.setTargetAtTime(0, t, .08); continue; }
    const raw = dt > 0 && Math.abs(o.was - c.far) < 6 ? (o.was - c.far) / dt : 0, closing = o.closing + (raw - o.closing) * Math.min(1, dt * 8), body = bodyOf(c.body), { gear, rpm } = revs(c.speed * 3.6), close = clamp(1 - c.far / 48, 0, 1);
    if (o.closing > 5 && closing <= 5 && c.far < 9 && !sound.muted) { const pan = ac.createStereoPanner?.(); if (pan) { pan.pan.value = clamp(c.side, -1, 1) * .8; pan.connect(cars); } burst("bandpass", 900, .9, .4, clamp(Math.abs(raw) / 60, .05, .2), { to: 380, rise: .08, out: pan || cars }); }
    o.closing = closing; o.was = c.far;
    o.e.tune(beat(rpm, gear, body) * clamp(1 + closing / 150, .8, 1.25), t, .05);
    o.f.frequency.setTargetAtTime(320 + close ** 2 * 2300, t, .06); o.g.gain.setTargetAtTime(.075 * close ** 1.7, t, .06); o.side?.pan.setTargetAtTime(clamp(c.side, -1, 1) * .85, t, .06);
  }
}

// The weather: a hiss for rain, a low rush for wind. indoors = in a tunnel, where it is muffled and the cars echo.
export function stormSound(kind, indoors) {
  if (!ac) return;
  const t = ac.currentTime; echo.gain.setTargetAtTime(indoors ? .42 : 0, t, .12);
  N.stormTone.frequency.setTargetAtTime(kind === "rain" ? (indoors ? 500 : 2600) : 420, t, .1);
  N.storm.gain.setTargetAtTime(!kind ? 0 : (kind === "rain" ? .075 : .12) * (indoors ? .25 : 1), t, .15);
}

// Called every frame. speed is in metres per second. slide = how much the tyres squeal (0 to 1), motor = the engine:
// its gear, rpm (0 to 1), pull (0 to 1: an engine under load is louder and brighter) and body (which car it is).
// ground = what is under the tyres: loose (a patch), wet, air (all four wheels are off it).
let gearWas = 1, pullWas = 0, popping = 0;
// Called every picture with how the car is doing: on = can be heard, speed in m/s, slide = how loud the tyres squeal (0 to 1),
// and how the engine feels (gear, revs, pull). loose, wet and air say what is under the wheels.
export function engineSound(on, speed = 0, slide = 0, boosting = false, scraping = false, { gear, rpm, pull = 1, body } = revs(speed * 3.6), { loose = false, wet = false, air = false } = {}) {
  if (!ac) return;
  if (!on) otherEngines([]);
  const t = ac.currentTime, set = (param, v, ease = .04) => param.setTargetAtTime(v, t, ease), name = bodyOf(body), { raw, pops } = VOICES[name], fast = clamp(speed / 57, 0, 1.3);
  N.motor.dress(name); N.motor.tune(beat(rpm, gear, name) * (boosting ? 1.07 : 1) * (1 + (Math.random() - .5) * .012), t, .022);
  set(N.push.gain, .42 + pull * .5 + rpm * .15); set(N.depth.gain, raw * (.3 + pull * .7));
  set(N.tone.frequency, 340 + rpm * (620 + 2500 * pull) + (boosting ? 700 : 0), .05);
  set(N.gain.gain, on ? .042 + rpm * .024 + pull * .043 : 0, .05);
  if (on) {
    // A gear change: the engine goes quiet for a moment, with a small knock from the gearbox.
    if (gear > gearWas && speed > 4) { N.dip.gain.cancelScheduledValues(t); N.dip.gain.setTargetAtTime(.28, t, .012); N.dip.gain.setTargetAtTime(1, t + .075, .04); if (!sound.muted) burst("lowpass", 300, 1, .07, .14, { rate: .6 }); }
    // Letting go of the gas at high revs: what is left in the exhaust pops for a moment.
    if (pull < .2 && pullWas >= .5 && rpm > .58) popping = .35 + rpm * .45; popping = pull > .4 ? 0 : Math.max(0, popping - .016);
    if (popping > 0 && !sound.muted && Math.random() < popping * pops * .35) burst("bandpass", 260 + Math.random() * 420, 1.1, .05 + Math.random() * .05, .12 + Math.random() * .2, { rate: .7 });
    pullWas = pull;
  }
  gearWas = gear;
  // Tyres: a cry of three notes that wander a little, so it never sounds like a whistle, and lower the harder they slide.
  const grip = air ? 0 : loose ? .15 : wet ? .45 : 1, cry = slide ** 1.25;
  N.cry.forEach((f, i) => set(f.frequency, [900, 1330, 2180][i] * (1 - slide * .16 + (Math.random() - .5) * .07) * (.92 + fast * .12), .05));
  set(N.squeal.gain, on ? cry * grip * 1.15 : 0, .05); set(N.rub.gain, on && !air ? slide * (loose ? .1 : .3) : 0, .05);
  set(N.gravel.gain, on && !air ? (loose ? (.13 + slide * .3) * Math.min(1, speed / 22) : wet ? .08 * Math.min(1, speed / 30) + slide * .07 : 0) * (.65 + Math.random() * .7) : 0, .02); set(N.gravelTone.frequency, wet && !loose ? 3200 : 620 + fast * 700);
  set(N.road.gain, on && !air ? .34 * fast ** 1.4 : 0, .06);
  set(N.scrape.gain, on && scraping ? .1 + fast * .14 : 0, .02);
  // The air: it grows quickly with speed, and gets higher. Nitro adds a jet.
  set(N.windTone.frequency, 380 + fast * 900); set(N.wind.gain, on ? .1 * fast ** 2 * (air ? 1.4 : 1) : 0, .08);
  set(N.jetTone.frequency, 1200 + fast * 900 + Math.random() * 160, .06); set(N.jet.gain, on && boosting ? .17 : 0, boosting ? .05 : .22); set(N.roar.gain, on && boosting ? .42 : 0, boosting ? .04 : .2);
}
