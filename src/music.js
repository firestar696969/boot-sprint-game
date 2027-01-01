// Music, played live by code: there are no recordings and no borrowed tunes. Each place has its
// own speed, key and chords, and the melody is worked out from the track's name, so every track
// has its own tune and always the same one. More instruments join in as the race heats up.
import { rng, hash, clamp, store } from "./util.js";
import { soundOut } from "./audio.js";

// Scales: the steps above the key note that fit together.
const MINOR = [0, 2, 3, 5, 7, 8, 10], MAJOR = [0, 2, 4, 5, 7, 9, 11], DORIAN = [0, 2, 3, 5, 7, 9, 10];
// bpm = beats a minute, key = the bass note (45 is a low A), chords = one for each bar, counted in
// steps of the scale, warm = how bright the synths are (higher is brighter), swing = how much
// every other note is held back.
const MOODS = {
  woods:     { bpm: 124, key: 45, scale: MINOR,  chords: [0, 5, 2, 6], warm: 1,    swing: .04 },
  desert:    { bpm: 118, key: 43, scale: DORIAN, chords: [0, 0, 3, 6], warm: .8,   swing: .1 },
  highlands: { bpm: 128, key: 47, scale: MINOR,  chords: [0, 2, 5, 4], warm: 1.15, swing: 0 },
  coast:     { bpm: 116, key: 48, scale: MAJOR,  chords: [0, 4, 5, 3], warm: 1.2,  swing: .08 },
  city:      { bpm: 126, key: 42, scale: MINOR,  chords: [5, 6, 0, 0], warm: .9,   swing: 0 },
  blossom:   { bpm: 120, key: 50, scale: MAJOR,  chords: [3, 4, 2, 5], warm: 1.1,  swing: .05 },
  volcano:   { bpm: 136, key: 40, scale: MINOR,  chords: [0, 5, 6, 4], warm: .85,  swing: 0 },
  moon:      { bpm: 112, key: 45, scale: DORIAN, chords: [0, 4, 3, 6], warm: 1.3,  swing: 0 },
  jungle:    { bpm: 122, key: 46, scale: MINOR,  chords: [0, 6, 3, 4], warm: 1,    swing: .12 },
  lake:      { bpm: 110, key: 44, scale: DORIAN, chords: [0, 3, 5, 4], warm: .95,  swing: .06 }
};
// From a note's number to its pitch (69 is the A of 440 Hz).
const hertz = note => 440 * 2 ** ((note - 69) / 12);

// The band: a few simple synths and drums. Kept apart from the clock below so it can be tested.
export function makeBand(ac, out, noise) {
  // Volumes start at 0: left at 1 for even one sample, they would click.
  const gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  const mix = gain(1, out), pump = gain(1, mix), drums = gain(.9, mix);
  // An echo, for the plucked notes and the melody.
  const echo = ac.createDelay(1), again = gain(.32, echo), wet = gain(.35, mix); echo.connect(again); echo.connect(wet);
  // Plays one note: shape, pitch, when, how long, how loud, and a filter that moves from cut to to. send = how much echo.
  const wave = (type, f, t, long, vol, cut, to, send = 0, detune = 0, soft = .006) => {
    const o = ac.createOscillator(), filter = ac.createBiquadFilter(), g = gain(0);
    o.type = type; o.frequency.value = f; o.detune.value = detune; filter.type = "lowpass"; filter.Q.value = 1.2; filter.frequency.automationRate = "k-rate";     // cheaper to play
    filter.frequency.setValueAtTime(cut, t); filter.frequency.exponentialRampToValueAtTime(Math.max(90, cut * .35), t + long);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + soft); g.gain.setValueAtTime(vol, t + Math.max(soft, long * .55)); g.gain.exponentialRampToValueAtTime(.0001, t + long);
    o.connect(filter).connect(g).connect(to); if (send) { const s = gain(send, echo); g.connect(s); }
    o.start(t); o.stop(t + long + .02);
  };
  // Plays a puff of noise, for hi-hats and snares.
  const hiss = (t, long, vol, type, f) => {
    const s = ac.createBufferSource(), filter = ac.createBiquadFilter(), g = gain(0);
    s.buffer = noise; filter.type = type; filter.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + long);
    s.connect(filter).connect(g).connect(drums); s.start(t, (t * 7.3) % .5); s.stop(t + long + .02);
  };
  // Plays one beat of the bass drum: a low note that falls quickly.
  const kick = (t, vol) => {
    const o = ac.createOscillator(), g = gain(0); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(46, t + .11);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + .24); o.connect(g).connect(drums); o.start(t); o.stop(t + .26);
    // Everything else dips for a moment on each beat, which gives the music its push.
    pump.gain.setValueAtTime(.5, t); pump.gain.linearRampToValueAtTime(1, t + .2);
  };

  // The melody: two short ideas made once per track, played A A B A over the four chords.
  let tune = null, tuneFor = "";
  // Make up the melody. seed = a text (the track), and the same one always gives the same melody.
  function compose(seed) {
    const R = rng(hash("tune " + seed)), idea = () => {
      let at = 2 + Math.floor(R() * 4);
      return Array.from({ length: 16 }, (_, i) => {
        if (R() > (i % 4 === 0 ? .85 : i % 2 === 0 ? .5 : .14)) return null;        // mostly on the beat
        at = clamp(at + Math.floor(R() * 5) - 2, 0, 9); return at;
      });
    };
    const [a, b] = [idea(), idea()]; tune = [a, a, b, a]; tuneFor = seed;
    tune.picks = Array.from({ length: 16 }, () => Math.floor(R() * 4));             // the order of the plucked notes
  }

  return {
    // Play one step (a sixteenth of a bar). n counts up for ever, t = when, heat = 0 (menu) to 1.
    step(n, t, place, seed, heat) {
      if (seed !== tuneFor) compose(seed);
      const m = MOODS[place] || MOODS.woods, beat = 60 / m.bpm, i = n % 16, bar = Math.floor(n / 16), chord = m.chords[bar % 4];
      echo.delayTime.setValueAtTime(beat * .75, t);
      if (i % 2) t += m.swing * beat / 4;
      const note = (d, up = 0) => hertz(m.key + 12 * up + m.scale[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7)), five = [0, 2, 4, 5, 7, 9, 11];
      // Soft chords all through the bar.
      if (i === 0) for (const d of [0, 2, 4]) for (const off of [-7, 7]) wave("sawtooth", note(chord + d, 1), t, beat * 3.95, .022, 620 * m.warm + heat * 700, pump, 0, off, .12);
      // Plucked notes, running through the chord.
      if (heat > .1 || i % 2 === 0) wave("square", note(chord + [0, 2, 4, 7][tune.picks[i]], 2), t, beat * .3, heat > .1 ? .024 : .016, (900 + heat * 1500) * m.warm, pump, .5);
      if (heat > .1) {
        // Bass on every half beat, jumping up an octave now and then.
        if (i % 2 === 0) wave("sawtooth", note(chord, i % 8 === 6 ? 1 : 0), t, beat * .42, .1, 340 + heat * 260, pump);
        hiss(t, i % 4 === 2 ? .09 : .03, i % 4 === 2 ? .05 : .022, "highpass", 8200);
      }
      if (heat > .3) {
        if (i % 4 === 0) kick(t, .42);
        if (i % 8 === 4) { hiss(t, .15, .12, "bandpass", 1900); hiss(t, .06, .06, "highpass", 4200); }
        if (bar % 4 === 3 && i > 12) hiss(t, .08, .04 + (i - 12) * .02, "bandpass", 1500);     // a small roll into the next round
      }
      // The melody comes in when things get exciting, and takes a rest every other round.
      const sung = tune[bar % 4][i];
      if (heat > .6 && sung !== null && bar % 8 < 4 + (heat > .85 ? 4 : 0)) {
        const f = note(chord + five[sung % 7] % 7 + (sung > 6 ? 7 : 0), 2);
        wave("triangle", f, t, beat * .85, .06, 2600, mix, .45); wave("sawtooth", f, t, beat * .7, .014, 1900 * m.warm, mix, .3, 6);
      }
    },
    beat: place => 60 / (MOODS[place] || MOODS.woods).bpm / 4      // seconds in one step
  };
}

/* ---------- the clock: plays the band a moment ahead, so it never stumbles ---------- */
export const music = { volume: clamp(store.get("music") ?? .5, 0, 1) };
// What is playing now, where it goes, which beat comes next, and what was asked for last.
let band = null, bus = null, soft = null, n = 0, next = 0, now = { place: "woods", seed: "", heat: 0, muffled: false };
// How loud the music is (0 to 1). Remembered.
export function setMusic(volume) { music.volume = clamp(volume, 0, 1); store.set("music", music.volume); if (bus) bus.gain.value = music.volume * 1.1; }
// Called every frame with what is going on. heat: 0 in menus, about .5 while racing, 1 on nitro.
export function playMusic(place, seed, heat, muffled) {
  const { ac, master, noise, silent } = soundOut();
  if (!ac) return;
  if (!band) {
    soft = ac.createBiquadFilter(); soft.type = "lowpass"; soft.frequency.value = 12000; bus = ac.createGain(); soft.connect(bus).connect(master);
    band = makeBand(ac, soft, noise); setMusic(music.volume);
  }
  if (now.muffled !== muffled) soft.frequency.setTargetAtTime(muffled ? 480 : 12000, ac.currentTime, .12);     // the pause screen
  if (now.place !== place) n = Math.ceil(n / 16) * 16;                                // a new place starts on a fresh bar
  now = { place, seed, heat, muffled };
  if (silent || !music.volume || document.hidden || ac.state !== "running") { next = 0; return; }
  if (next < ac.currentTime) next = ac.currentTime + .05;                            // just started, or fell behind
  while (next < ac.currentTime + .2) { band.step(n++, next, place, seed, heat); next += band.beat(place); }
}
