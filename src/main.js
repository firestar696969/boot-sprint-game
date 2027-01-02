/*
 * Boot Sprint: a daily 3D racing game. This file runs the race itself.
 *
 * The rest of the game is split up so it is easier to read:
 *   config.js   game name and the play-with-friends address   (start here to change things)
 *   track.js    builds the road and scenery
 *   car.js      the shapes of the cars
 *   places.js   the places, plants, landmarks, road shapes and the list of tracks
 *   cups.js     cups: a run of races with points and a trophy
 *   podium.js   the podium after a cup
 *   replay.js   replays and their cameras
 *   photo.js    saving a photo of the game
 *   drive.js    how a car drives: weight, tyres, engine and gears
 *   garage.js   how each car handles and how to unlock it
 *   admin.js    the secret admin car, for the owner to play alone with
 *   records.js  daily goals, badges and everything that is counted
 *   tach.js     the speedometer dial
 *   rivals.js   the three rival drivers and medal times
 *   racing.js   how those rivals drive: racing line, braking, overtaking, slides, nitro and mistakes
 *   weather.js  rain, snow, sand and ash that come and go in the open maps
 *   night.js    headlights, and the street lamps of the open maps
 *   builder.js  the screen for building a track, and pieces.js: the pieces and their rules
 *   smash.js    pins, crates, barrels and cones to knock over in the open maps
 *   traffic.js  other cars in the open maps, and duels with the rivals
 *   effects.js  smoke, dust, flames, tyre marks, speed lines
 *   look.js     colour grading, mist and wind, for every surface at once
 *   shafts.js   beams of light from the sun, part of the glow on High
 *   water.js    water that mirrors the sky
 *   clouds.js   the painted sunset clouds
 *   graphics.js Low/Medium/High settings, shadows, glow, reflections
 *   tuner.js    finds the best automatic graphics setting for this device
 *   minimap.js  the little map in the corner
 *   audio.js    engine and sound effects
 *   music.js    the music, played live by code
 *   paint.js    patterns for the cars, such as stripes
 *   coach.js    tips for new players
 *   lesson.js   the driving lesson
 *   marathon.js track after track against the clock
 *   knockout.js rounds where the last car goes out at every other checkpoint
 *   driftrun.js any track driven for drift points
 *   turns.js    taking turns on one screen: whose go it is and the points
 *   progress.js daily streak, times per stretch, "race my time" links, the result to share
 *   tag.js      the rules of tag in the open maps, and bots.js: the computer drivers who play it
 *   marks.js    distance tags and colour ribbons for friends
 *   ghostlink.js a run squeezed into a link, so friends can race your ghost
 *   codes.js    room codes and track ids
 *   glide.js    moves friends' cars smoothly between their messages
 *   net.js      private rooms for friends (built into its own file, friends.js)
 *   pad.js      game controllers
 *   keys.js     which key does what
 *   save.js     moving your progress to another device
 *   util.js     small helpers
 *   units.js    kilometres or miles on screen
 *
 * In 3D space x and z are flat on the ground and y is up. Speeds are metres per second.
 */
// The 3D library, then the game's own files (listed above).
import * as THREE from "three";
import { CONFIG } from "./config.js";
import { $, clamp, lerp, turnTo, store, keepSafe } from "./util.js";
import { blades, buildTrack, routeOf, grain, steel, tilt, PAD, ROAD, STEP } from "./track.js";
import { BIOMES, TOUR, describe, lookOf, STORM_AIR } from "./places.js";
import { carLights } from "./night.js";
import { makeTach, revs } from "./tach.js";
import { buildWorld } from "./world.js";
import { OPEN, newCode, readCode, MAX_PLAYERS, LINES } from "./codes.js";
import { makeMarks } from "./marks.js";
import { makeTag, TAG } from "./tag.js";
import { makeBots } from "./bots.js";
import { packGhost, unpackGhost } from "./ghostlink.js";
import { makeCar, paintRims, repaint, pickDetail } from "./car.js";
import { PATTERNS } from "./paint.js";
import { CARS, barge, winMedal, unlocked, howToUnlock, tourMedals, medalName, rankOf, RIMS } from "./garage.js";
import { STYLES } from "./daily.js";
import { makeRivals, planRivals, matchPace, toss, lineUp, rollFrom, driveRivals, body as shapeOf, note as noteOf, readNote, byClock } from "./rivals.js";
import { touching, shove, clip } from "./racing.js";
import { CUPS, LEVELS, YOU, CUP_MEDAL, newCup, cupTrack, cupOver, formOf, scoreRace, standings, trophies, saveTrophy, savedCup, cupCards, cupInfo, WEEK, WEEK_STARS } from "./cups.js";
import { makePodium } from "./podium.js";
import { makeReplay, tapeRow, SHOTS } from "./replay.js";
import { savePhoto } from "./photo.js";
import { ACTIONS, actionOf, bind, resetKeys, readLayout, keyNames } from "./keys.js";
import { packSave, loadSave, freshTimes } from "./save.js";
import { adminOn, adminKnown, isPhrase, setAdmin } from "./admin.js";
import { add, most, rest, save as saveCounts, drop as dropCounts, total, goals, newlyDone, stars, badges, newBadges, tidy } from "./records.js";
import { makeEffects } from "./effects.js";
import { makeMap } from "./minimap.js";
import { audioInit, beep, chime, whoosh, crunch, hit as thump, engineSound, otherEngines, stormSound, sound, setSound } from "./audio.js";
import { music, setMusic, playMusic, makeBand } from "./music.js";
import { makeCoach } from "./coach.js";
import { makeLesson } from "./lesson.js";
import { makeBuilder } from "./builder.js";
import { newKnockout, nextRound, setPace, gateAhead, cutsAt, carsLeft, judge, makeWarnings } from "./knockout.js";
import { newDriftRun, slideOn, bank, lose, times, GAP, DRIFT_MEDALS, driftMedal, driftBests, saveDrift } from "./driftrun.js";
import { newMarathon, nextStage, stretch, addTime, far as gone, AHEAD, CRUISE, PASS } from "./marathon.js";
import { newParty, trackNow, seatNow, ranked, leader, endTurn, partyOver, nextTrack, table } from "./turns.js";
import { fmt, today, streak, countToday, sectors, readChallenge, challengeLink, paces, shareCard, PACE } from "./progress.js";
import { makeStart } from "./together.js";
import { makePad, moveFocus, rumble } from "./pad.js";
import { glide, recall } from "./glide.js";
import { inMiles, useMiles, speedUnit, speedNumber, speedText, farText, nearText, weightText } from "./units.js";
import { sunOf, wind } from "./look.js";
import { makeGraphics, SWITCHES } from "./graphics.js";
import { drive, newDrive, NITRO_TOP, SPUN, G } from "./drive.js";

// The automated play-test opens the game with #test at the end of the address. That skips the notice before the first game and hands the
// test the controls, so it only works on the computer the game itself is served from, never on the public site.
const TESTING = location.hash === "#test" && ["localhost", "127.0.0.1"].includes(location.hostname);

/* ---------- the driving "feel": change these numbers to tune the car ---------- */
// How the car itself moves is in drive.js, and what each car is made of in garage.js. This is what the game adds on top.
const TUNE = {
  top: 57,          // normal top speed (57 m/s is about 205 km/h)
  letGo: [.34, .3],  // a slide nobody asked for becomes a drift only when wider than this (radians) for this long (seconds)
  straight: .15,     // a drift is over once the car is this close to straight (radians)
  runOut: .5,        // how strongly a drift is pulled straight when its bend is over (1 = as hard as braking)
  driftFrom: 20,    // slowest speed a drift can start at (about 70 km/h)
  longDrift: 1,     // drift charge (about seconds) needed to earn a boost on letting go
  fill: .3,         // how much of the nitro tank one second of drifting fills
  fullFill: 1.6,    // a drift fills at that rate for this long (drift charge), then less and less
  // Guardrails work like a real glancing blow. The speed along the rail stays and the speed into it is lost, so the angle decides nearly everything.
  // On top of that, scraping takes this much for every m/s you hit it with, and for every m/s squared:
  railHit: [.14, .008],
  railKeep: .3,     // but you always keep this share of your speed (0.3 = 30%), so a head-on hit never ends the race
  railBounce: .26,  // share of the speed into the rail that throws you back off it
  railTurn: [5, .55],   // how quickly the hit swings the nose round to where the car now goes: this, plus this for every m/s of the hit
  again: 3.6,       // how much dearer each further hit is when they follow each other closely (see knocks in the rail code)
  rally: 8,         // extra push (m/s2) that gets you back up to speed after a knock
  railDrag: 7.5,    // how hard (m/s2) a rail slows you when you keep leaning on it
  railBend: 2.6,    // and how much harder when it is the rail that carries you round a bend you took too fast
  // A drift heading into a rail is caught (see step): from this many metres before it, slowing the approach as gently as catchSoft (m/s2)
  // when there is room, never harder than catchPull, losing catchCost of the speed taken away, and for catchAfter seconds after the drift.
  catchFrom: 6, catchSoft: 4, catchPull: 75, catchCost: .45, catchAfter: 1,
  railIdle: [25, 1.5]  // for somebody who does not even steer away from it: extra drag (m/s2), and how many times dearer each hit gets
};

/* ---------- suspension: the body sits on springs. [stiffness, damping] ---------- */
// A heavy car settles slowly, so these are divided by the car's softness (garage.js).
const SPRING = { roll: [80, 9], pitch: [92, 9.5], heave: [170, 12] };

/* ---------- 3D setup ---------- */
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $("#game"), antialias: true }); }
catch (e) { $("#nogl").hidden = false; throw e; }
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;           // soft-edged shadows
renderer.toneMapping = THREE.CustomToneMapping;        // film-like colour, graded in look.js
renderer.toneMappingExposure = 1;
grain.anisotropy = renderer.capabilities.getMaxAnisotropy();   // keeps the road sharp into the distance
const scene = new THREE.Scene();
// What you see through: 62 degrees wide, from half a metre to 1,600 metres away.
const camera = new THREE.PerspectiveCamera(62, 1, .5, 1600);
const sky = new THREE.HemisphereLight(0xdcecff, 0x55503f, 2.3);      // soft light from the sky and the ground
scene.add(sky);
scene.add(new THREE.AmbientLight(0xffd2a0, .35));       // a little warm fill in the shadows
// The sun follows the car so shadows stay sharp nearby.
const sun = new THREE.DirectionalLight(0xffc890, 3.3); // low, golden evening sun
Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 10, far: 220 });
sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; sun.shadow.radius = 1.5;
scene.add(sun, sun.target);
// Everything about the quality of the picture (graphics.js).
const gfx = makeGraphics({ renderer, scene, camera, sun });
// Calmer effects: a steady camera that doesn't shake, sway or rush in, and no quick cuts. It is a setting, and starts switched on for
// people who ask their device for less motion.
let calm = store.get("calm") ?? matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- what is happening right now ---------- */
const map = makeMap($("#map")), tach = makeTach($("#tach"));
// The car you drive. A car that is not unlocked yet cannot be picked.
let model = adminOn ? "Admin" : CARS[store.get("car")] && unlocked(store.get("car")) ? store.get("car") : "Comet";
let car = makeCar(0xffffff, false, model); car.rotation.order = "YXZ"; const ghost = makeCar(0xffffff, true); scene.add(car, ghost);
// The three rivals, and the smoke, sparks and skid marks.
const rivals = makeRivals(scene), fx = makeEffects(scene, camera);
// The colour of your car. Picked on the title screen and remembered on this device.
const PAINTS = { White: 0xeef1f5, Blue: 0x2f7cf6, Red: 0xe5453b, Green: 0x2fbf71, Black: 0x2a2f38, Orange: 0xff8a1f, Purple: 0x8a4bff, Teal: 0x17c3b2, Gold: 0xe0a92e, Silver: 0x9aa7b8, Pink: 0xff5fa8, Lime: 0xa4de2b, Navy: 0x23357f };
// The same colours for a friend's tag and ribbon, brightened so they show against the road.
const RIBBON = { White: "#f4f7ff", Blue: "#4d9bff", Red: "#ff5f57", Green: "#3fe08a", Black: "#a9b2c8", Orange: "#ff9f45", Purple: "#b088ff", Teal: "#3fe5d4", Gold: "#ffd45e", Silver: "#cfd9e8", Pink: "#ff8cc4", Lime: "#c2f04e" };
// Four of the colours are prizes for winning a cup. null means there is nothing to win.
const cupFor = name => CUPS.find(c => c.prize === name), ownPaint = name => !cupFor(name) || trophies()[cupFor(name).name] === 1;
// The colours and pattern the player picked last, if they may (still) be used.
let paint = PAINTS[store.get("paint")] && ownPaint(store.get("paint")) ? store.get("paint") : "White";
// The pattern painted over it, and that pattern's colour (paint.js). Badges unlock patterns.
const badgeCount = () => badges().filter(b => b.won).length, ownPattern = name => badgeCount() >= PATTERNS[name].need;
let pattern = PATTERNS[store.get("pattern")] && ownPattern(store.get("pattern")) ? store.get("pattern") : "Plain";
let second = PAINTS[store.get("second")] && ownPaint(store.get("second")) ? store.get("second") : "Blue";
// Put them on the car.
const wear = (c = PAINTS[paint], art = pattern, two = PAINTS[second]) => repaint(car, c, art, two);
wear();
// Which controls are held down right now. Keyboard, touch and controller all set these.
// "axis" is steering by how much: 1 is full left, -1 full right (a controller's stick, or a thumb
// sliding on the phone's steering pad). The other switches are simply on or off.
const keys = { gas: false, brake: false, left: false, right: false, drift: false, axis: 0 };
const SHOT = 1 / 3;          // one press of nitro uses a third of the tank
let touch = matchMedia("(pointer: coarse)").matches;      // true while playing by touch (see "useTouch")
const coach = makeCoach(touch);
// A short buzz on phones that can, for crashes and big landings. Off for people who ask for less motion.
const buzz = ms => { if (touch && !calm) navigator.vibrate?.(ms); };
// "Accelerate for me": on by default on phones, where two thumbs are already busy.
let auto = store.get("auto") ?? touch;
// More driving choices: steering help, braking help, and whether the brake starts a drift as well as Space.
let nightOn = !!store.get("night");                      // night time in the open maps (src/night.js)
let fickle = store.get("weather") !== false;            // weather that comes and goes there (src/weather.js)
const stormHere = () => track.roam ? track.weather.kind : track.biome.storm;     // the bad weather around the car, or nothing
let matched = store.get("matched") ?? true;            // rivals drive at about your own pace
// What the rivals think you can do in this race, as a finishing time compared with bronze (0 = they don't look at you), what they thought
// at the start, and how far they may change their minds on the way. In a first race that is a lot, because they only know a guess.
let expected = 0, expectedFirst = 0, leeway = 0; const NEWCOMER = 1.01;
// Choices from the settings screen: bigger buttons, steering help, braking in a bend starts a drift, and braking help.
let big = !!store.get("big"), help = store.get("help") ?? true, brakeDrift = store.get("brakeDrift") ?? false, brakeHelp = store.get("brakeHelp") ?? true;
let challenge = readChallenge(location.hash);   // a friend's time to beat, if the link had one
let track = null;
let state = "menu";          // "menu", "race", "paused" or "done"
// P is the player: position, heading (h), velocity (vx, vz, vy), i = nearest road sample,
// plus drift charge and boost time left.
// rec = this run's path, splits = checkpoint times, best = saved best run, clock = race time,
// count = countdown, cpNext/lastCp = checkpoints, msgT = how long the message stays up.
// run = what the shared result shows: drift boosts earned and barriers hit.
let run = { boosts: 0, crashes: 0 };
// P = everything about your car (see newCar). rec = the path driven so far, splits = times at the checkpoints, best = your best run here.
// clock = the race time, count = the countdown, cpNext and lastCp = checkpoints, gasAt = when the gas was pressed during the countdown.
let P, rec, splits, best, clock = 0, count = 0, cpNext = 0, lastCp = 0, msgT = 0, shake = 0, gasAt = null;
// Where the chase camera is.
const camPos = new THREE.Vector3();
// How the car body and the camera are sitting on their springs right now.
const sus = { roll: 0, rollV: 0, pitch: 0, pitchV: 0, y: 0, yV: 0 };
let camH = 0, camHV = 0, camSide = 0, camSideV = 0, surge = 0;
// lean = camera tilt, gapWait = timer for the gap text, camYaw/camSpin = which way the camera
// faces and how fast it is swinging, roll = road banking, called = last bend called out,
// warned = and whether it said to brake, sharply = or that it is sharp.
let lean = 0, gapWait = 0, camYaw = 0, camSpin = 0, roll = 0, slope = 0, called = 0, warned = false, sharply = false, callT = 0, padOn = false, felt = 0;      // felt = the shake a controller already knows about

/* ---------- friends in a private room (the networking is in net.js) ---------- */
let room = null, shownEnv = null;
const friendCars = new Map();                            // one car on screen for each friend
const marks = makeMarks(scene, camera, $("#tags"));      // the tags and ribbons that show where they are
let lesson = null;                                       // the driving lesson, while it is running
let party = null; const partyCars = new Map();           // taking turns on one screen (turns.js), and everyone's ghost car
let marathon = null;                                     // the marathon being driven (marathon.js), or null
let knock = null; const warnings = makeWarnings(scene);  // the knockout being driven (knockout.js), or null, and its red signs
let slides = null;                                       // the drift run being driven (driftrun.js), or null
const noRivals = () => !!(room || lesson || party || slides);   // computer cars stay home when friends play, in the lesson and in drift runs
const rivalsNow = () => noRivals() ? [] : rivals;
// Friends who are on the same track as you, and whose position has arrived.
// say() puts a big message in the middle of the screen for a moment.
const friendsHere = () => room ? [...room.peers.values()].filter(p => p.p && p.k === track.id) : [];
let splitT = 0;                                          // how long the split time stays on screen
const say = (t, s = 1.4) => { $("#msg").textContent = t; msgT = s; };
// Best times and ghosts are saved under a new name whenever the driving rules change, because
// times set under the old rules would not be a fair race. The old ones are cleared away.
const bestKey = id => "best7." + id;
freshTimes();
const rearWheels = [-1.05, 1.05];   // how far each rear wheel sits to the side of the car

// At night the other cars light the road too. (In the open maps traffic.js does this for the rivals.)
const lightCars = (on = !!track.night) => { for (const r of rivals) carLights(r.car, on && !track.roam); for (const c of friendCars.values()) carLights(c, on); };
// Build a track (a date, a practice code or "roam") unless it is the one already loaded.
function load(id) {
  const dark = id.startsWith("roam") && nightOn; if (track?.id === id && !!track.night === dark) return;
  cutFilm();                                             // first, or the end of a replay would give the rivals the old track's plan back
  track = id.startsWith("roam") ? buildWorld(scene, track, id, name => fx.air(name), rivals, dark) : buildTrack(scene, id, track);
  fx.air(STORM_AIR[track.biome.storm] || track.biome.air); if (track.roam) track.weather.on = fickle;
  if (!track.roam) planRivals(rivals, track);
  for (const r of rivals) { r.car.visible = !track.roam && !room && !party; r.car.scale.setScalar(1); }
  document.body.classList.toggle("roam", !!track.roam);
  map.load(track);
  // Each place has its own evening light.
  sun.color.set(track.biome.light); sky.color.set(track.biome.fill[0]); sky.groundColor.set(track.biome.fill[1]);
  sun.intensity = 3.3 * (track.biome.dim || 1);          // weaker at night, when it is the moon
  // Point the shiny parts of the cars and guardrails at this track's sky.
  const env = shownEnv = gfx.reflections(track.biome);
  for (const c of friendCars.values()) shine(c, env);
  for (const c of [car, ...rivals.map(r => r.car)]) for (const m of c.userData.shiny) { m.envMap = env; m.envMapIntensity = .95; m.needsUpdate = true; }
  steel.envMap = env; steel.needsUpdate = true;
  if (track.wet) { track.wet.envMap = env; track.wet.envMapIntensity = .8; }     // a rainy road mirrors the sky
  dress(gfx.settings); lightCars();
}
// The extras that follow the graphics setting.
function dress({ detail, lawn }) {
  if (track) track.extra.visible = detail;
  track?.extra.traverse(o => { if (o.material === blades) { o.userData.all ??= o.count; o.count = Math.ceil(o.userData.all * lawn); } });     // the grass
  for (const c of [car, ...rivals.map(r => r.car)]) c.userData.skin.clearcoat = detail ? 1 : 0;
}
gfx.watch(dress);

// Put the car on the road at sample i, standing still.
function place(i) {
  const s = track.S[i];
  P = { x: s.pos.x, y: s.y, z: s.pos.z, h: Math.atan2(s.t.x, s.t.z), vx: 0, vz: 0, vy: 0, i, air: false, airTime: 0, boost: 0, hurt: 0, wrong: 0, draft: 0,
    // drifting: nitro = the tank (0 to 1), charge = how long this drift has lasted,
    // latch = which way it goes, loose = time since you stopped steering that way
    nitro: 0, charge: 0, drifting: false, latch: 0, loose: 0, kick: 0, tap: 0, slid: 0, scrape: 0, punch: 0, rub: 0,
    burn: 0, spent: 0, righting: 0, rightBy: 0, turned: 0, idle: 0,           // burn = seconds of nitro still burning, spent = the drift key is still held from the last drift
    // latG / longG = the sideways and forward forces felt; the rest is explained in drive.js
    latG: 0, longG: 0, flair: 0, ease: 0, pride: 0, knocks: 0, weary: 0, rested: true, spun: 0, side: 0, carve: 0, worth: 0, ...newDrive(CARS[model]) };
  for (const k in sus) sus[k] = 0; slope = 0;
  camPos.set(P.x - s.t.x * 9, P.y + 4.2, P.z - s.t.z * 9);
  camYaw = P.h; camSpin = 0; camH = P.y; camHV = camSide = camSideV = surge = 0;
}

// The cup being raced, or null (the rules are in cups.js).
let cup = null;
// The podium after a cup (podium.js).
const podium = makePodium(scene);
// The ghost that came with a friend's link: their car, or null. Links number the cars and colours by
// their place in CARS and PAINTS, so new ones must be added at the end of those lists.
let guest = null;
function inviteGhost() {
  const g = !slides && challenge?.id === track.id ? challenge.ghost : null, kind = Object.keys(CARS)[g?.car], colour = Object.keys(PAINTS)[g?.paint];
  if (guest) { scene.remove(guest.car); guest = null; }
  const path = kind && colour && unpackGhost(g.run, challenge.time, track); if (!path) return;
  guest = { path, colour, car: makeCar(PAINTS[colour], true, kind) }; scene.add(guest.car);
}
// Begin a race: load the track, reset everything and count down from 3.
function start(id) {
  audioInit(); load(id); lightCars();
  if (cup && id !== cupTrack(cup)) cup = null;           // anything else leaves the cup (it is saved)
  if (id.startsWith("made-") && !cup) builder.remember(id);
  if (party && id !== trackNow(party)) endParty();
  if (marathon && id !== marathon.id) marathon = null;
  if (knock && id !== knock.id) knock = null;
  if (slides) slides = id === slides.id ? newDriftRun(id) : null;
  if (id !== tag.map) stopTag();                        // drove off somewhere else
  for (const r of rivals) r.form = cup ? formOf(cup, r) : 1;
  if (!cup && !marathon && !knock && !track.roam && matched) { const usual = store.get("pace"); toss(rivals); expected = matchPace(rivals, usual ?? NEWCOMER, store.get(bestKey(id))?.time); leeway = usual ? .07 : .5; expectedFirst = expected; } else expected = 0;
  podium.hide(); inviteGhost(); cutFilm(); raceNo++; setLesson(id === "lesson");
  best = track.roam || marathon || knock || slides ? null : party ? leader(party) : store.get(bestKey(id)); run = { boosts: 0, crashes: 0 }; $("#split").textContent = ""; rec = []; tape = []; hits = []; splits = []; clock = 0; count = track.roam || lesson || marathon?.stage > 1 ? 0 : 3; cpNext = 0; lastCp = track.start; gasAt = null; shake = 0;
  place(track.roam ? 0 : track.start - 3); fx.clear(); if (!track.roam) lineUp(rivals, track); resetHazards(); confetti = 0;
  for (const r of rivals) { if (!track.roam) r.car.visible = !noRivals(); r.ahead = false; }
  state = "race"; show(null);
  $("#where").textContent = track.roam ? "" : (cup ? `Race ${cup.race + 1} of ${cupInfo(cup).tracks.length}: ` : knock ? `Round ${knock.round}: ` : slides ? "Drift run: " : party ? `${seatNow(party)}'s turn: ` : "") + track.name + extrasOf(track);
  if (track.roam) { track.moved(); say("Find the gold wheels", 2.2); } else if (marathon?.stage > 1) say(`Stage ${marathon.stage}`, 1.6); else if (!lesson) say("3", 1);
  if (marathon) paceMarathon();
  if (knock) { setPace(knock, rivals); warnings.show(track); } else warnings.hide();
  beep(440);
}
// Turn the driving lesson on or off. After its last step the game goes back to the menu.
function setLesson(on) {
  document.body.classList.toggle("lesson", on);
  lesson = on ? makeLesson({
    done: () => { beep(660, .12); beep(880, .25); },
    over: () => { store.set("lesson", true); goMenu(); show("taught"); }
  }) : null;
}
// The end of the lesson's road: carry on from its beginning at the same speed, until every step is done.
function lapLesson() {
  const v = Math.hypot(P.vx, P.vz), { nitro } = P; place(track.start); Object.assign(P, { vx: Math.sin(P.h) * v, vz: Math.cos(P.h) * v, nitro });
  cpNext = 0; lastCp = track.start; rec = []; tape = []; clock = 0; say("Round again", 1);
}
// Free roam: put the car at a spot on the map, standing still.
function putAt(x, z, h) {
  const { nitro } = P; place(0); Object.assign(P, { x, z, h, nitro });
  camYaw = h; camPos.set(x - Math.sin(h) * 9, 4.2, z - Math.cos(h) * 9); track.moved(); fx.clear();
}
// Put the car back after a crash or a wrong turn (the R key). Your nitro is kept.
function respawn() {
  const { nitro, x, z } = P;
  loseChain();
  if (track.roam) {                                        // back to the closest road
    const q = track.nearestRoad(x, z); putAt(q.x, q.z, q.h);
  } else place(lastCp);
  P.nitro = nitro; lesson?.did("reset"); beep(220); say(track.roam ? "Back on the road" : "Back to checkpoint");
}
// Every boost, however it was earned, gets the whoosh and a punch of extra view width.
const boost = (secs, text = "") => { P.boost = Math.max(P.boost, secs); P.punch = 1; if (text) say(text, .9); if (COUNTS[text]) add(COUNTS[text]); whoosh(); };
// The boosts that are counted for the goals and the record book, by the words they show.
const COUNTS = { "NEAR MISS": "near", "SLINGSHOT": "slings", "NITRO": "nitro", "PERFECT START": "starts", "BOOST": "boosts", "SUPER BOOST": "boosts", "MEGA BOOST": "boosts" };
// Nitro on demand (Shift, the Nitro button, or a controller's shoulder buttons).
function fireNitro() {
  if (state !== "race" || count > 0 || knock?.over) return;
  if (P.nitro < SHOT - .001) { say("DRIFT TO FILL NITRO", .7); beep(150, .08); return; }
  P.nitro = Math.max(0, P.nitro - SHOT); coach.learn("nitro"); lesson?.did("nitro");
  boost(Math.min(2.6, Math.max(0, P.boost) + 1.3), "NITRO");   // pressing again adds more time
  P.burn = P.boost;                                        // the tank does not fill while nitro burns (see steerAndPush)
}
// Is a key held that starts a drift? One press is one drift: after it ends, the key has to come up before it works again (P.spent).
// Otherwise you could hold it all lap long and slide from bend to bend without doing anything.
let hinted = 0;                                            // how often that was explained (see steerAndPush)
const driftHeld = () => !!(keys.drift || (keys.brake && brakeDrift));
// A drift is over. A long one pays out a boost, the longer the bigger.
function endDrift(reward) {
  const c = P.charge; P.drifting = false; P.charge = 0; P.latch = 0; P.spent = driftHeld() ? 1 : 0;
  if (!reward || c < TUNE.longDrift) return;
  coach.learn("drift"); lesson?.did("boost"); run.boosts++;
  if (c > 2.4) boost(1.7, "MEGA BOOST"); else if (c > 1.7) boost(1.2, "SUPER BOOST"); else boost(.8, "BOOST");
}
// Put knocked-over barriers back up.
function resetHazards() {
  for (const hz of track.hazards) {
    hz.hit = false; hz.passed = false;
    hz.mesh.position.set(hz.x, hz.y, hz.z); hz.mesh.rotation.set(0, Math.atan2(track.S[hz.i].t.x, track.S[hz.i].t.z), 0);
  }
}
// Seconds of finish-line confetti left, then your place in the race and the word for it (1st, 2nd).
let confetti = 0;
// Your place in the race right now, among friends or rivals, and "1st", "2nd", "3rd" as text.
const position = () => 1 + (party ? party.runs.filter(r => cpNext && r.splits?.[cpNext - 1] < splits[cpNext - 1]).length : room ? friendsHere().filter(f => f.p[6] > P.i).length : rivals.filter(r => r.i > P.i).length);
const ordinal = n => n + (["th", "st", "nd", "rd"][n] || "th");
// The closest rival ahead of you, or if you are leading, the closest one behind.
function gapText() {
  if (room) return "";
  if (slides) return "";
  if (marathon) return farText(gone(marathon, track, P.i));
  if (party) { const top = leader(party); return top ? `${top.seat}: ${fmt(top.time)}` : ""; }
  const ahead = rivals.filter(r => r.i > P.i).sort((a, b) => a.i - b.i)[0];
  const r = ahead || rivals.filter(r => !r.out).sort((a, b) => b.i - a.i)[0];
  const secs = (Math.abs(r.clock - r.times[P.i]) / r.form).toFixed(1);
  return ahead ? `${secs} s behind ${r.name}` : `${secs} s ahead of ${r.name}`;
}

// Move one part of the suspension a step along its spring. "value" and "speed" name it in sus.
// With reduced motion on, it is fully damped, so nothing bounces.
function settle(value, speed, target, [stiff, damp], dt) {
  sus[speed] += ((target - sus[value]) * stiff - sus[speed] * (calm ? 2 * Math.sqrt(stiff) : damp)) * dt;
  sus[value] += sus[speed] * dt;
}

// Gravity: stay on the ground, or fly off a ramp and land. "aim" is the way the car should
// be pointing on landing to earn the clean landing boost.
function fall(dt, ground, aim) {
  // The open maps' ramps have a sloping back. A climbing car leaves the ramp as soon as the ground
  // drops away from it. Otherwise it could follow the back down for a moment and lose its jump.
  const leap = track.roam && P.vy > 2 && P.y + P.vy * dt > ground + .008;
  if (leap || P.y > ground + .25 || (P.air && P.y + P.vy * dt > ground)) {
    P.air = true; P.airTime += dt; P.vy -= (track.biome.gravity || 30) * dt; P.y = Math.max(ground, P.y + P.vy * dt);
    return;
  }
  if (P.air && P.airTime > .25) {
    if (gfx.settings.particles) for (let k = 0; k < 10; k++) fx.spark(P.x, P.y + .2, P.z, P.vx * .6, P.vz * .6);
    thump("landing", clamp(-P.vy / 16, .25, 1)); shake = .35;
    sus.yV -= Math.min(3.4, -P.vy * .22); sus.pitchV += Math.min(.7, -P.vy * .05);     // the springs take the landing
    if (Math.abs(turnTo(P.h, aim)) < .25 && P.airTime > .45) boost(.6, "CLEAN LANDING");
  }
  // Dips press the car onto the road and crests lift it, which gives the tyres more or less to hold on with.
  const vy = clamp((ground - P.y) / dt, -20, 15); P.load += (clamp(1 + (vy - P.vy) / dt / G * .5, .3, 1.8) - P.load) * Math.min(1, dt * 7);
  P.air = false; P.airTime = 0; P.vy = vy; P.y = ground;
}

// Suspension. Each part is a weight on a spring, pushed towards where the forces put it:
// the body rolls out of a corner, squats when launching and dives under braking.
function suspend(dt) {
  const { soft } = CARS[model], stiff = ([a, b]) => [a / soft, b / Math.sqrt(soft)];
  settle("roll", "rollV", clamp(P.latG / G, -1.1, 1.1) * .095 * soft, stiff(SPRING.roll), dt);
  settle("pitch", "pitchV", -clamp(P.longG / G, -1.1, 1.1) * .07 * soft, stiff(SPRING.pitch), dt);
  // Over loose ground the wheels keep knocking against the springs.
  // Kerbs rattle it too.
  const kerb = P.kerb && !P.air ? Math.sin(clock * 95) * .03 * Math.min(1, Math.hypot(P.vx, P.vz) / 25) : 0;
  const rough = kerb + (!P.air && track.S[P.i].patch ? Math.min(1, Math.hypot(P.vx, P.vz) / 30) * (Math.random() - .5) * .05 * soft : 0);
  settle("y", "yV", P.air ? .06 : (1 - P.load) * .09 * soft + rough, stiff(SPRING.heave), dt);
}

// You touch another car. (nx, nz) points from it to you, deep = how far you overlap, glance = the
// sliding rule from roamStep. It is moving too, so what counts is how fast you meet it.
function hitCar(c, nx, nz, deep, glance) {
  const cx = Math.sin(c.h) * c.v, cz = Math.cos(c.h) * c.v, vx = P.vx - cx, vz = P.vz - cz, pace = Math.hypot(vx, vz);
  if (pace > 12 && c.calm > 1.5) return;                   // one crash, one bump: it is already being shoved out of the way
  const square = pace > 8 ? -(vx * nx + vz * nz) / pace : 0; let sx = nx, sz = nz;
  if (square > .7) {
    // Square on: you are turned a little to the nearer side and it is shoved to the other, so you scrape past instead of stopping dead.
    const side = vx * nz - vz * nx > 0 ? 1 : -1, ux = vx / pace, uz = vz / pace; sx = uz * side * 2.2; sz = -ux * side * 2.2;
    nx = -ux * .7 + uz * side * .714; nz = -uz * .7 - ux * side * .714;
  }
  P.vx = vx; P.vz = vz; glance(nx, nz, deep, clamp((1250 / CARS[model].mass) ** .8, .5, 1.5), false); P.vx += cx; P.vz += cz;      // a heavy car hardly notices
  track.traffic.bump(c, sx, sz);
}

// Driving over a blue pad gives a free boost, on the tracks and in the open maps.
const rollPads = () => {
  for (const pad of track.pads) if (!P.air && Math.hypot(pad.x - P.x, pad.z - P.z) < PAD && P.boost < .9) boost(1.1, "BOOST PAD");
};

// A hit of this many m/s starts swinging the nose round.
const shoved = hit => { P.righting = .4; P.rightBy = TUNE.railTurn[0] + hit * TUNE.railTurn[1]; P.yaw *= .5; };

// Free roam's part of each step: bumping into things, the edge of the map, ramps and finds.
function roamStep(dt, gas) {
  // Push the car out of something and glance off it. (nx, nz) points away from the thing.
  // light = how much the bump slows it (1 is normal). solid = it stays where it is, like a post.
  const glance = (nx, nz, over, light = 1, solid = true) => {
    P.x += nx * over; P.z += nz * over;
    const into = P.vx * nx + P.vz * nz; if (into >= 0) return;
    const speed = Math.hypot(P.vx, P.vz);
    P.vx -= nx * into; P.vz -= nz * into;                   // the speed into it is gone, the speed past it stays
    const left = Math.hypot(P.vx, P.vz), keep = speed * (1 - clamp((-into - 3) / 50, 0, .55) * light);
    if (left > 1 && left < keep) { P.vx *= keep / left; P.vz *= keep / left; }
    // Thrown back off it, by as much as you hit it (another car gives way instead). Then swing the nose clear, so the car can never stay pinned.
    if (solid && into < -4) { const away = Math.min(5, -into * TUNE.railBounce); P.vx += nx * away; P.vz += nz * away; if (Math.sin(P.h) * nx + Math.cos(P.h) * nz < 0) shoved(-into); }
    if (gas || speed > 8) P.h += Math.sign(turnTo(P.h, Math.atan2(left > 1 ? P.vx : nz, left > 1 ? P.vz : -nx))) * 3 * dt;
    if (-into > 4 && P.scrape <= 0) { thump("rail", -into / 34); shake = Math.max(shake, Math.min(.5, -into / 40)); P.scrape = .25; }
  };
  for (const s of track.near(P.x, P.z)) {
    const dx = P.x - s.x, dz = P.z - s.z, d = Math.hypot(dx, dz), room = s.r + 1.1;
    if (d < room && d > .01 && P.y < 2.5) {
      if (!s.car) { glance(dx / d, dz / d, room - d); continue; }
      hitCar(s.car, dx / d, dz / d, room - d, glance);
    }
  }
  const far = Math.hypot(P.x, P.z);
  if (far > track.edge) glance(-P.x / far, -P.z / far, far - track.edge);
  fall(dt, track.heightAt(P.x, P.z), Math.atan2(P.vx, P.vz));
  rollPads();
  suspend(dt);
  const news = track.update(P, dt, tag.on), fell = track.fallen();
  if (fell) { add("smash", fell); crunch(fell); shake = Math.max(shake, .12); if (gfx.settings.particles) for (let k = 0; k < 4; k++) fx.spark(P.x + Math.sin(P.h) * 2, P.y + .8, P.z + Math.cos(P.h) * 2, P.vx * .7, P.vz * .7); }
  if (news?.nitro) P.nitro = Math.min(1, P.nitro + news.nitro);
  if (news?.strike) { add("strike"); confetti = 1.2; }
  if (news?.near) boost(.45, "NEAR MISS");
  else if (news) {                                         // an event, a gold wheel, a speed trap or a jump
    if (news.text) say(news.text, news.secs); if (news.more) toast(news.more); if (news.tone) beep(news.tone, .2);
    if (news.medal) add("events"); if (news.won) { add("duels"); confetti = 1.2; boost(1.2); [784, 988, 1175].forEach((n, i) => setTimeout(() => beep(n, .18), 120 + i * 110)); }
    if (news.fresh) { if (news.medal === 3) confetti = 1.2; [784, 988, 1175].forEach((n, i) => setTimeout(() => beep(n, .18), 120 + i * 110)); }
  }
  P.wrong = 0;
}

/* ---------- physics and race rules (runs 120 times a second) ---------- */
// The controls, the drift rules and the road under the wheels, handed to drive.js, which moves the car.
function steerAndPush(dt, gas, fwd) {
  if (CARS[model].boss) P.nitro = 1;                       // the admin car
  const { S, biome, roam } = track, s = S[P.i], mine = CARS[model], boosting = P.boost > 0, towed = P.draft > .3;
  // want = which way the player steers (1 full left, -1 full right), way = just the direction.
  // turned = the same, kept for the guardrails.
  let want = P.turned = clamp((keys.left ? 1 : 0) - (keys.right ? 1 : 0) + (keys.axis || 0), -1, 1); const way = Math.abs(want) > .2 ? Math.sign(want) : 0;
  if (P.air) {                                             // nothing to push against: the car keeps turning a little, and the engine races
    P.steer += (want - P.steer) * Math.min(1, dt * 6); P.yaw += (P.steer * .6 - P.yaw) * Math.min(1, dt * 5); P.h += P.yaw * dt; P.lead = P.spin = P.wide = 0;
    P.rpm += ((gas ? 1 : .3) - P.rpm) * Math.min(1, dt * 4); P.load += (.5 - P.load) * Math.min(1, dt * 12); swagger(dt, 0); return;
  }
  if (P.spun > 0) return spinRound(dt, s, roam);            // the tail has overtaken the nose: nothing to do but wait
  // Drift: tap Space while steering, which pulls the handbrake until the tail is out (PULL seconds at most). The rear lets go bit by bit (drive.js),
  // and from then on the angle is yours to balance: steer in to open it, the other way to close it, lift off the gas to close it faster.
  // Too little and the tyres grip again, too much and the car spins. Holding Space pulls it again each time the tail comes back, to swing from side to side.
  // Swinging from side to side over and over wears the tyres' hold out: after a few quick swings the drift ends, and they need a moment before the next.
  // Linking real bends is slower than that, so it is always allowed.
  P.weary = Math.max(0, P.weary - dt * .5);
  const side = P.drifting && Math.abs(P.lead) > .07 ? Math.sign(P.lead) : 0; if (side && side === -P.side) P.weary += .6; if (side) P.side = side;
  if (P.weary > 1.15) { if (P.drifting) endDrift(true); P.rested = false; } else if (P.weary < .5) P.rested = true;
  // Which way the car has really been going round lately. Weaving cancels itself out, a bend does not. worth = how much a drift earns, 0 to 1.
  P.carve += (P.feltSide / Math.max(10, fwd) - P.carve) * Math.min(1, dt / 1.3); P.worth = clamp((Math.abs(P.carve) - .1) / .14, 0, 1);
  // On a track the road says it at once: is there a bend here, or just before or after, that goes the way you are sliding?
  if (!roam && P.drifting) for (let i = Math.max(0, P.i - 8), to = Math.min(track.n, P.i + 16); i <= to; i += 2) P.worth = Math.max(P.worth, clamp((S[i].curve * Math.sign(P.lead) - .002) / .003, 0, 1));
  if (P.spent && (!driftHeld() || P.tap > 0)) P.spent = 0;
  // Still holding it and steering as if a drift should come: say what to do, a few times at most.
  if (P.spent && !P.drifting && keys.drift && way && fwd > TUNE.driftFrom) { const was = P.spent; P.spent += dt; if (was < 1.6 && P.spent >= 1.6 && hinted++ < 3) say("PRESS DRIFT AGAIN", 1); }
  if (!P.drifting && P.rested && !P.spent && (driftHeld() || P.tap > 0) && way && fwd > TUNE.driftFrom) startDrift(way, PULL);
  // The rear can also let go by itself, from too much gas, or from lifting off or braking in a bend. That only becomes a drift
  // when it is a real slide (TUNE.letGo: this wide, for this long). A small wobble is just caught, so you are not put into a drift you never asked for.
  P.sliding = Math.abs(P.lead) > TUNE.letGo[0] && fwd > TUNE.driftFrom ? (P.sliding || 0) + dt : 0;
  if (!P.drifting && P.rested && P.sliding > TUNE.letGo[1]) startDrift(Math.sign(P.lead), 0);
  let hand = 0;                                             // how hard the handbrake is pulled, 0 to 1
  if (keys.brake && fwd > 20 && !(brakeDrift && way)) coach.learn("brake");
  if (P.drifting) {
    P.kick -= dt; if (P.kick > 0 && (P.lead * P.latch > .2 || !way)) P.kick = 0;
    if (P.kick > 0) P.yaw += P.latch * 2 * clamp((PULL - P.kick) / .3, 0, 1) * dt;      // and a push that comes in gently, so one tap always works
    hand = P.kick > 0 ? 1 : keys.drift && way ? clamp((.3 - P.lead * way) / .3, 0, 1) : 0;      // (it lets go little by little as the tail comes round)
    if (keys.drift && way) P.latch = way;
    // It is over once the car runs straight again. A swing from one side to the other passes through straight, so give that a moment.
    P.loose = Math.abs(P.lead) < TUNE.straight && P.kick < -.1 && Math.abs(P.yaw - P.feltSide / fwd) < .9 ? P.loose + dt : 0;
    if (fwd < 12) endDrift(false); else if (P.loose > (keys.drift ? .35 : .08)) endDrift(true);
  }
  if (P.drifting && Math.abs(P.lead) > .1) {                // only real sliding counts, and only when it takes you round something
    const rate = dt * slideWorth(Math.abs(P.lead)) * P.worth, was = P.charge;
    P.charge += rate;
    // The tank fills by drifting, but not while nitro is burning, and one endless drift fills it slower and slower.
    // Without these two rules a drift paid for its own nitro, and you could hold Drift, hammer Nitro and never slow down.
    if (P.burn <= 0) P.nitro = Math.min(1, P.nitro + rate * TUNE.fill * mine.fill * (1 - clamp((P.charge - TUNE.fullFill) / TUNE.fullFill, 0, .85)));
    if (was < TUNE.longDrift && P.charge >= TUNE.longDrift) { beep(990, .09, .05); coach.learn("balance"); }   // boost is ready
  }
  // Steering help (a setting): stops you turning across the road by accident. The further the nose
  // already points off the road ahead, the less more steering that way does. It never steers for you.
  if (!roam) {
    const ahead = S[Math.min(track.n, P.i + 5 + Math.round(fwd * .06))].t, cross = turnTo(Math.atan2(ahead.x, ahead.z), P.h - (P.drifting ? P.lead : 0));
    if (help && Math.sign(cross) === way && Math.abs(cross) < 1.5) want *= clamp(1 - (Math.abs(cross) - .26) / .34, 0, 1);
  }
  // Loose ground grips less, and drags at the wheels. A storm makes the whole road slippery.
  const loose = s.patch ? Math.min(1, Math.sqrt(biome.grip / 7.5) * mine.loose) : 1;
  // Braking help (a setting): when you are going faster than anybody could take the next bend, it lifts off the gas and brakes for you,
  // the harder the further you are over. It leaves you a little too fast, so braking yourself is still quicker.
  P.ease = 0;
  if (!roam && brakeHelp && !keys.brake && fwd > 15) {
    const safe = track.safe[Math.min(track.n, P.i + 2 + Math.round(fwd * .05))] * Math.sqrt(mine.grip); P.ease = clamp((fwd - safe * (P.drifting ? 1.14 : 1.05)) / 6, 0, .85);
  }
  // After a knock you get back up to speed quickly. pride = the speed you had before it.
  P.pride = Math.max(0, P.pride - dt * 9); const back = P.pride - fwd > 6 && gas && P.knocks < .9 ? TUNE.rally : 0;
  // A drift belongs to a bend. Once the road ahead has no more bend going that way, and Drift is not held, the car pulls itself straight.
  let over = 0;
  if (!roam && P.drifting && !keys.drift && P.kick <= 0) {
    let bend = 0; for (let i = P.i, to = Math.min(track.n, P.i + 6 + Math.round(fwd * .3)); i <= to; i += 2) bend = Math.max(bend, S[i].curve * Math.sign(P.lead));
    over = clamp((.006 - bend) / .003, 0, 1) * TUNE.runOut;
  }
  P.hand = hand; swagger(dt, P.lead * .15 * P.slack);
  drive(P, mine, {
    gas: gas && P.ease < .2, brake: keys.brake ? 1 : P.ease, hand, steer: want, nitro: boosting, settle: keys.brake && !(brakeDrift && way) && P.kick <= 0 ? 1 : over, push: (towed ? 5 : 0) + back, help, drift: P.drifting,
    top: TUNE.top + mine.top + (boosting ? NITRO_TOP : 0) + (towed ? 6 : 0) + hunt
  }, {
    grip: loose * (1 - (1 - (biome.slick || 1)) * mine.wet), drag: s.patch && biome.patchName !== "ice" && !boosting ? .09 : 0,
    slope: roam ? 0 : (S[Math.min(track.n, P.i + 2)].pos.y - s.pos.y) / 4 * Math.sign(s.t.x * Math.sin(P.h) + s.t.z * Math.cos(P.h)), bank: roam ? 0 : -(s.bank || 0) * 20
  }, dt);
  if (P.drifting && Math.abs(P.lead) > SPUN) mine.boss ? endDrift(false) : spinOut();
}
// What a drift angle earns (radians). A shallow slide earns little, GOOD is the best part, and a far too wide one less again. The gauge on screen shows the same.
const GOOD = [.28, .72];
const slideWorth = angle => angle < GOOD[0] ? lerp(.3, 1.3, clamp((angle - .1) / (GOOD[0] - .1), 0, 1)) : lerp(1.3, .4, clamp((angle - GOOD[1]) / .25, 0, 1));
// Too much angle: the car goes round once, loses a good part of its speed, and ends up facing the way it is moving, so you can drive on.
const SPIN_TIME = 1.15;
function spinOut() {
  const from = P.lead; endDrift(false); P.boost = 0; P.spun = SPIN_TIME; P.spinFrom = from; P.rested = false; P.weary = 1;
  loseChain(); say("SPUN OUT", 1.2); shake = Math.max(shake, .3); thump("crash", .35); buzz([40, 30, 60]);
}
// While it goes round. spinFrom = the angle it began with (its sign says which way round).
function spinRound(dt, s, roam) {
  P.spun = Math.max(0, P.spun - dt); const speed = Math.hypot(P.vx, P.vz), keep = speed > 12 ? Math.exp(-dt * .75) : 1; let course = Math.atan2(P.vx, P.vz);
  if (!roam) course += clamp(turnTo(course, Math.atan2(s.t.x, s.t.z)), -1.1 * dt, 1.1 * dt);      // it slides on along the road, not straight into the rail
  P.vx = Math.sin(course) * speed * keep; P.vz = Math.cos(course) * speed * keep;
  const done = 1 - P.spun / SPIN_TIME, ease = Math.sin(done * Math.PI / 2), way = Math.sign(P.spinFrom);
  P.h = course + way * lerp(Math.abs(P.spinFrom), Math.PI * 2, ease); if (!P.spun) P.h = course;
  Object.assign(P, { yaw: 0, steer: 0, wheel: 0, lead: 0, out: 0, slack: 0, felt: -speed * .75, feltSide: 0, bend: 0, spin: P.spun ? 1 : 0, rpm: .5 }); swagger(dt, 0);
}
// The car is drawn a little further round than it really is in a drift. flair = that extra angle. It always moves smoothly, so the picture never jumps.
const swagger = (dt, to) => { P.flair += (to - P.flair) * Math.min(1, dt * 12); };
const PULL = .9;                                           // the longest the handbrake is pulled for you to start a drift, in seconds
function startDrift(way, pull) { P.drifting = true; P.latch = way; P.kick = pull; P.loose = 0; P.charge = 0; }

// Counting down: nothing moves yet.
function step(dt) {
  if (count > 0) {
    // Pressing the gas just before "GO" gives a flying start.
    // With "Accelerate for me" on a phone there is no Gas button, so Drift does it.
    const rev = keys.gas || (auto && touch && keys.drift);
    if (rev && gasAt === null) gasAt = count; if (!rev) gasAt = null;
    const b = Math.ceil(count); count -= dt;
    if (Math.ceil(count) < b) {
      say(count > 0 ? String(Math.ceil(count)) : "GO", .8); beep(count > 0 ? 440 : 880, .25);
      if (count <= 0 && gasAt !== null && gasAt < .7) { boost(1.1, "PERFECT START"); coach.learn("start"); }
    }
    return;
  }
  // Run the timers down and read the controls.
  clock += dt; P.hurt -= dt; P.boost -= dt; P.burn -= dt; P.scrape -= dt; P.tap -= dt; P.punch = Math.max(0, P.punch - dt * 2.5);
  if (marathon && ((marathon.left -= dt) <= 0)) {          // the clock is empty: roll on, and hope for the next checkpoint
    if (!marathon.out) { say("TIME'S UP", 2); beep(196, .5, .1); P.boost = 0; }
    marathon.out += dt; if (marathon.out > 7 || (marathon.out > 1 && Math.hypot(P.vx, P.vz) < 4)) return endMarathon();
  } else if (marathon && marathon.left < 5 && Math.ceil(marathon.left) !== Math.ceil(marathon.left + dt)) beep(620, .08);
  if (knock?.over && (knock.over -= dt) <= 0) return endKnockout();
  const gas = !(marathon?.left <= 0) && !knock?.over && (keys.gas || (auto && !keys.brake));
  if (track.roam) track.surface(P);
  const { S, roam } = track, sin = Math.sin(P.h), cos = Math.cos(P.h), fwd = P.vx * sin + P.vz * cos;
  const speedWas = Math.hypot(P.vx, P.vz), courseWas = Math.atan2(P.vx, P.vz);
  steerAndPush(dt, gas, fwd);
  P.x += P.vx * dt; P.z += P.vz * dt;
  // The forces the body feels: forward = change in speed, sideways = speed x how fast the
  // direction of travel is turning (so it is only large when the tyres are really gripping).
  // Measured here, before walls and crashes, and nothing is felt in the air.
  const speedNow = Math.hypot(P.vx, P.vz);
  const long = P.air || count > 0 ? 0 : clamp((speedNow - speedWas) / dt, -45, 45);
  const side = P.air || speedWas < 3 ? 0 : clamp(speedNow * turnTo(courseWas, Math.atan2(P.vx, P.vz)) / dt, -45, 45);
  P.longG += (long - P.longG) * Math.min(1, dt * 14); P.latG += (side - P.latG) * Math.min(1, dt * 14);

  // The last hit against a rail, post or car swings the nose round, towards where the car is going now, as a shove on the front corner does.
  // righting = how much longer, rightBy = how quickly (a hard hit does it at once, a light one gently).
  if (P.righting > 0) { P.righting -= dt; if (speedNow > 5) P.h += turnTo(P.h, Math.atan2(P.vx, P.vz)) * Math.min(1, dt * P.rightBy); }

  if (roam) return roamStep(dt, gas);

  // Find the road sample closest to the car (only searching near the last one).
  let bi = P.i, bd = Infinity;
  for (let i = Math.max(0, P.i - 8); i <= Math.min(track.n, P.i + 12); i++) {
    const d = (S[i].pos.x - P.x) ** 2 + (S[i].pos.z - P.z) ** 2; if (d < bd) { bd = d; bi = i; }
  }
  P.i = bi;
  const q = S[bi], roadAngle = Math.atan2(q.t.x, q.t.z);
  let off = (P.x - q.pos.x) * q.r.x + (P.z - q.pos.z) * q.r.z;
  const along = (P.x - q.pos.x) * q.t.x + (P.z - q.pos.z) * q.t.z;

  // Guardrails: glance off and slide along. A hit costs some speed but never stops the car.
  // rub = how long you have been leaning on the rail. The longer, the more it holds you back,
  // so a quick brush is cheap but steering is always faster than riding the wall.
  const limit = ROAD - .55;
  P.kerb = !P.air && Math.abs(off) > ROAD - 1;               // two wheels on the red and white kerb
  P.rub = Math.max(0, P.rub - dt * .6); P.knocks = Math.max(0, P.knocks - dt * .12);
  // idle = for how long the car has been touching the rail while the player did nothing about it (no steering away from it). A slip that you
  // correct is never charged for this, but the rail must not drive the track for somebody who only holds the gas.
  const helpless = P.scrape > -1 && P.turned * Math.sign(off) > -.2;
  P.idle = helpless ? Math.min(1.5, P.idle + dt) : Math.max(0, P.idle - dt * 2); const idle = clamp((P.idle - .5) / .6, 0, 1);
  // A drift that is running wide is caught before the rail, also just after it ends, on the way out (P.slid): in the last few metres the whole car is bent back along the road,
  // nose and all, so the angle of the drift stays as you set it. It costs a little speed. It can only do so much, so a car
  // that is thrown hard at the rail still hits it.
  if (P.drifting) P.slid = TUNE.catchAfter; else P.slid -= dt;
  if (P.slid > 0 && !P.air) {
    const way = Math.sign(off), vn = (P.vx * q.r.x + P.vz * q.r.z) * way, vt = P.vx * q.t.x + P.vz * q.t.z;      // towards the rail, and along it
    // The fastest the car may be closing on the rail from here and still be stopped short of it.
    const may = Math.sqrt(2 * TUNE.catchSoft * Math.max(0, limit - .3 - Math.abs(off)));
    if (Math.abs(off) > limit - TUNE.catchFrom && vn > may && vt > 10) {
      const take = Math.min(vn - may, TUNE.catchPull * dt), left = vn - take, was = Math.atan2(P.vx, P.vz), speed = Math.hypot(P.vx, P.vz) - take * TUNE.catchCost;
      const k = speed / Math.hypot(vt, left);
      P.vx = (q.t.x * vt + q.r.x * way * left) * k; P.vz = (q.t.z * vt + q.r.z * way * left) * k;
      P.h += turnTo(was, Math.atan2(P.vx, P.vz));
    }
  }
  if (Math.abs(off) > limit) {
    const side = Math.sign(off), over = off - side * limit; P.x -= q.r.x * over; P.z -= q.r.z * over;
    const vn = P.vx * q.r.x + P.vz * q.r.z;                 // speed straight into the rail
    if (vn * side > 0) {
      const speed = Math.hypot(P.vx, P.vz), hit = Math.abs(vn);
      let vt = P.vx * q.t.x + P.vz * q.t.z;                 // speed along the rail
      const way = Math.sign(vt) || (Math.cos(turnTo(P.h, roadAngle)) < 0 ? -1 : 1);
      // carried = how much the rail is turning the car beyond what its tyres could do (m/s2): more than 0 is a bend taken too fast.
      // knocks = hits in the last while. Each makes the next one dearer, and far more so when the rail carried you round, so that bouncing
      // round every bend never pays, while two honest slips in a row stay cheap. A heavy car gives less way.
      const carried = Math.max(0, vt * vt * -q.curve * side - 19);
      const dear = (1 + P.knocks * TUNE.again) * (1 + idle * TUNE.railIdle[1]) * clamp((1250 / CARS[model].mass) ** .4, .75, 1.25);
      if (hit > 3) P.knocks = Math.min(3, P.knocks + Math.min(1, hit / 5) * clamp(carried / 8, .2, 1));
      vt = way * Math.max(Math.abs(vt) - (Math.max(0, hit - 1) * TUNE.railHit[0] + hit * hit * TUNE.railHit[1]) * dear, speed * TUNE.railKeep);
      // Leaning on it: first hardly anything, then more and more. In a bend the rail must not do the work of your tyres for free, or nobody would brake.
      P.rub = Math.min(1, P.rub + dt * 3);
      vt -= way * Math.min(Math.max(0, Math.abs(vt) - 12), (TUNE.railDrag * P.rub ** 1.5 + carried * TUNE.railBend + idle * TUNE.railIdle[0]) * dt);
      // Thrown back off it, by a little or by a lot.
      const away = hit > 2.5 ? Math.min(5, hit * TUNE.railBounce) : 0;
      P.vx = q.t.x * vt - q.r.x * side * away; P.vz = q.t.z * vt - q.r.z * side * away;
      // The nose follows. A hit swings it round over the next moments (see righting above), a brush eases it along the rail. A slow car is turned to
      // face the right way, so it can never get stuck crawling against the rail after reversing.
      const aim = roadAngle + (way < 0 && speed > 12 ? Math.PI : 0), diff = turnTo(P.h, aim);
      const noseIn = side * (Math.sin(P.h) * q.r.x + Math.cos(P.h) * q.r.z) > .05;
      if (hit > 4 && noseIn) shoved(hit);
      else if ((noseIn || speed < 8) && (gas || speed > 8)) P.h += Math.sign(diff) * Math.min(Math.abs(diff), 2.8 * dt);
      if (hit > 4) P.pride = Math.max(P.pride, speed * .95);
      if (hit > 7 && slides) saveChain();
      if (hit > 4 && P.scrape <= 0) {                          // heard and felt as hard as it was
        thump("rail", hit / 34); shake = Math.max(shake, Math.min(.5, hit / 40)); if (hit > 12) buzz(Math.min(70, hit * 2));
        if (gfx.settings.particles) for (let k = 0; k < Math.min(12, hit / 2); k++) fx.spark(P.x + q.r.x * side * .9, P.y + .3 + Math.random() * .5, P.z + q.r.z * side * .9, P.vx * (.3 + Math.random() * .5), P.vz * (.3 + Math.random() * .5));
      }
      if (hit > 16 && P.drifting) endDrift(false);
    }
    if (Math.hypot(P.vx, P.vz) > 8) {                       // sparks while scraping
      P.scrape = .12;
      if (gfx.settings.particles && Math.random() < dt * 90) fx.spark(P.x + q.r.x * side * .9, P.y + .5, P.z + q.r.z * side * .9, P.vx * .5, P.vz * .5);
    }
    off = side * limit;
  }
  // The start line has a wall behind it. Holding the gas against it turns the car back round.
  if (bi === 0 && along < 0) {
    P.x -= q.t.x * along; P.z -= q.t.z * along; P.vx = P.vz = 0;
    const diff = turnTo(P.h, roadAngle);
    if (gas) P.h += Math.sign(diff) * Math.min(Math.abs(diff), 2.8 * dt);
  }

  // Height: follow the road, or fall with gravity after leaving a ramp.
  const o = S[clamp(bi + (along >= 0 ? 1 : -1), 0, track.n)], f = clamp(Math.abs(along) / STEP, 0, 1);
  const ground = (Math.abs(o.lift - q.lift) > 1 ? q.y : q.y + (o.y - q.y) * f) + tilt({ bank: q.bank + (o.bank - q.bank) * f }, off);
  fall(dt, ground, roadAngle);
  suspend(dt);

  // Boost pads, obstacles and rival cars.
  rollPads();
  for (const hz of track.hazards) {
    for (const r of rivalsNow()) if (!hz.hit && Math.abs(r.i - hz.i) < 3 && r.y - hz.y < 1.6 && Math.hypot(hz.x - r.x, hz.z - r.z) < 2) {       // a rival gets one wrong too
      const h = r.car.rotation.y; hz.hit = true; hz.fly = { x: Math.sin(h) * r.v * .7, y: 9, z: Math.cos(h) * r.v * .7 }; hits.push({ at: clock, hz, fly: { ...hz.fly } }); clip(r, barge(CARS[r.body])); if (Math.abs(r.i - P.i) < 45) crunch(2);
    }
    const d = Math.hypot(hz.x - P.x, hz.z - P.z), level = P.y - hz.y < 1.6;
    if (!hz.hit && level && d < 2.3) {                       // a crash costs speed, but not the race
      hz.hit = true; hz.fly = { x: P.vx * .7, y: 9, z: P.vz * .7 }; hits.push({ at: clock, hz, fly: { ...hz.fly } });
      if (CARS[model].boss) { crunch(3); continue; }          // the admin car just knocks it away
      const keep = barge(CARS[model]); P.pride = Math.hypot(P.vx, P.vz); P.vx *= keep; P.vz *= keep; P.hurt = 1; P.boost = 0; endDrift(false); shake = .6; run.crashes++; say("CRASH!"); thump("barrier", .9); buzz(60); loseChain();
    } else if (!hz.hit && !hz.passed && P.i > hz.i) {
      hz.passed = true;
      if (level && d < 4.2 && Math.hypot(P.vx, P.vz) > 30) {
        boost(.45, "NEAR MISS");
        if (gfx.settings.particles) for (let k = 0; k < 9; k++) fx.spark((P.x + hz.x) / 2, P.y + .5 + Math.random(), (P.z + hz.z) / 2, P.vx * .7, P.vz * .7);
      }
    }
  }
  // Move the computer cars, and cheer when you overtake one.
  driveRivals(rivals, track, dt, room || noRivals() ? null : { at: bi + along / STEP, off, v: P.vx * q.t.x + P.vz * q.t.z, side: P.vx * q.r.x + P.vz * q.r.z });
  for (const r of rivalsNow()) {
    if (r.i > P.i + 2) r.ahead = true;
    else if (r.ahead && P.i > r.i + 2) { r.ahead = false; add("passed"); if (marathon) addTime(marathon, PASS); say(marathon ? `Passed ${r.name}  +${PASS} s` : `Passed ${r.name}!`, .9); beep(600, .12); }
  }
  // Slipstream: tuck in behind a rival to be pulled along, then slingshot past.
  let tucked = false;
  for (const r of rivalsNow()) {
    const ahead = (r.x - P.x) * sin + (r.z - P.z) * cos, beside = Math.abs((r.x - P.x) * cos - (r.z - P.z) * sin);
    if (ahead > 3 && ahead < 18 && beside < 2.2 && fwd > 30) tucked = true;
  }
  const before = P.draft;
  P.draft = tucked ? P.draft + dt : Math.max(0, P.draft - dt * 2);
  if (before <= .3 && P.draft > .3) say("SLIPSTREAM", .8);
  if (P.draft > 1.6) { boost(.9, "SLINGSHOT"); P.draft = 0; }
  // Rubbing against a rival. Both cars are pushed, the lighter one the most, so a big pickup can lean on a small car.
  for (const r of rivalsNow()) {
    const hit = Math.abs(P.y - r.y) < 1.6 && touching(P, shapeOf(r)); if (!hit) continue;
    const { nx, nz, deep } = hit, m = CARS[model].mass, mine = r.mass / (m + r.mass), h = r.car.rotation.y - r.slip, meet = (P.vx - Math.sin(h) * r.v) * nx + (P.vz - Math.cos(h) * r.v) * nz;
    P.x += nx * deep * mine; P.z += nz * deep * mine; let jolt = 0;
    if (meet < 0) { jolt = -meet * 1.15; P.vx += nx * jolt * mine * .8; P.vz += nz * jolt * mine * .8; }                          // you keep a little more speed than you should: being shoved about is no fun
    shove(r, track, -nx * jolt * (1 - mine), -nz * jolt * (1 - mine), -nx * deep * (1 - mine), -nz * deep * (1 - mine));
    shake = Math.max(shake, Math.min(.4, .08 + jolt * .02)); if (jolt > 2.5 && P.scrape <= 0) { P.scrape = .2; thump("car", jolt / 12); if (gfx.settings.particles) for (let k = 0; k < 5; k++) fx.spark((P.x + r.x) / 2, P.y + .6, (P.z + r.z) / 2, P.vx * .8, P.vz * .8); }
  }

  if (knock && !knock.over && knockStep(dt)) return;       // over the line first
  if (slides) { slideOn(slides, P, dt); if (slides.gap > GAP) saveChain(); }
  // Checkpoints, with the time difference against your best.
  if (lesson) {
    if (bi >= track.cps[cpNext]) lastCp = track.cps[cpNext++];
    lesson.update(dt, { speed: Math.hypot(P.vx, P.vz), steer: P.steer, drifting: P.drifting, green: P.drifting && Math.abs(P.lead) > GOOD[0] && Math.abs(P.lead) < GOOD[1], braking: keys.brake && Math.hypot(P.vx, P.vz) > 6 }, P, { touch, auto, pad: padOn });
    if (state !== "race") return;                          // that was the last step
  } else if (cpNext < track.cps.length && bi >= track.cps[cpNext]) {
    if (slides) { lastCp = track.cps[cpNext++]; splits.push(clock); chime(); return; }
    if (knock) {
      lastCp = track.cps[cpNext++]; splits.push(clock); chime(); if (!knock.over && knock.told !== clock) say(cutsAt(cpNext - 1) ? "You are through!" : "LAST CAR OUT NEXT", 1.6); return;
    }
    if (marathon) {
      lastCp = track.cps[cpNext++]; splits.push(clock); const more = stretch(marathon, track, rivals[0], cpNext); addTime(marathon, more);
      say(`Checkpoint  +${more.toFixed(0)} s`); chime(); return;
    }
    lastCp = track.cps[cpNext]; const g = best?.splits?.[cpNext]; splits.push(clock); cpNext++;
    say(`Checkpoint ${cpNext} · ${ordinal(position())}`);
    // The rivals see how you are doing today, and push harder or take it easier for the rest of the race.
    if (expected) { expected = clamp(lerp(expected, clock / rivals[2].times[lastCp], leeway > .1 ? .8 : .4), expectedFirst * (1 - leeway), expectedFirst * (1 + leeway)); matchPace(rivals, expected); }
    // Ahead or behind: against your own best, or the gold time on your first run.
    const gap = clock - (g || rivals[0].times[lastCp]), ahead = gap < 0;
    $("#split").textContent = `${ahead ? "−" : "+"}${Math.abs(gap).toFixed(2)}`;
    if (!g) { const to = document.createElement("span"); to.textContent = " to gold"; $("#split").append(to); }   // left out on narrow phones
    $("#split").className = ahead ? "gain" : "loss"; splitT = 3; chime(ahead);
  }
  // Tell the player if they are heading the wrong way.
  P.wrong = Math.abs(turnTo(P.h, roadAngle)) > 2 && Math.hypot(P.vx, P.vz) > 3 ? P.wrong + dt : 0;
  if (P.wrong > 1) { say(touch ? "WRONG WAY" : `WRONG WAY  (${keyNames("reset")[0]} to reset)`, .3); }

  // Record the car 20 times a second so it can be replayed as the ghost.
  const k = Math.floor(clock * 20); while (rec.length <= k) { rec.push([+P.x.toFixed(2), +P.y.toFixed(2), +P.z.toFixed(2), +heading().toFixed(3)]); tape.push(tapeRow(P, sus, rivals)); }
  if (bi >= track.finish) lesson ? lapLesson() : knock ? endKnockout() : slides ? endSlides() : finish();
}

// What makes this version of the track special, for after its name: ", mirrored, rain" or nothing.
const extrasOf = t => (t.mirror ? ", mirrored" : "") + (t.biome.storm ? `, ${t.biome.weather} ${t.biome.emoji}` : t.biome.night ? ", night 🌙" : "");
// Show the result and save it if it is your best.
let lastShare = "", ghostLink = "";
// The race is over: work out place and medal, save the run and fill in the results screen.
function finish() {
  if (party) return turnOver(clock);
  if (marathon) return passStage();
  state = "done"; filmWait = 1.5;
  const record = !best || clock < best.time, pl = 1 + (room ? friendsHere().filter(f => f.time && f.timeOn === track.id && f.time < clock).length : rivals.filter(r => r.i >= track.finish).length);
  if (record) store.set(bestKey(track.id), { time: clock, splits, path: rec });
  const medal = rivals.find(r => clock <= r.finishTime)?.medal;
  // How this player usually compares with the bronze time: mostly the last few races.
  const ratio = clamp(clock / rivals[2].finishTime, .6, 1.6), usual = store.get("pace"); store.set("pace", +(usual ? lerp(usual, ratio, .4) : ratio).toFixed(3));
  winMedal(medal, track.id); keepSafe();
  add("races"); add("in-" + track.biomeName); if (pl === 1) add("wins"); if (medal) add("medals"); if (medal === "Gold") add("golds"); if (!run.crashes) add("clean");
  if (track.biome.storm) add("storm"); if (track.mirror) add("mirror"); if (track.id === today()) { add("daily"); if (store.get("streak")?.day !== today()) add("days"); }
  const next = [...rivals].reverse().find(r => r.finishTime < clock);   // the next medal to chase
  confetti = 1.6;
  $("#resTitle").textContent = medal && !cup ? `${medal} medal, ${ordinal(pl)} place` : `${ordinal(pl)} place`;
  $("#resTime").textContent = fmt(clock);
  const same = best && Math.abs(clock - best.time) < .005;
  $("#resNote").textContent = same ? `Exactly your best (${fmt(best.time)})` : record ? (best ? `New best, ${(best.time - clock).toFixed(2)} s faster` : "First finish on this track") : `+${(clock - best.time).toFixed(2)} s off your best (${fmt(best.time)})`;
  $("#resGoal").textContent = next ? `Only ${(clock - next.finishTime).toFixed(2)} s off the ${next.medal.toLowerCase()} time` : "You beat the gold time";
  $("#resMedals").replaceChildren(...rivals.map(r => medalBox(r, clock <= r.finishTime, `${r.medal}\n${fmt(r.finishTime)}`)));
  // How each part of the run went, as the medal pace it matched.
  const pace = paces(splits, clock, rivals, [...track.cps, track.finish]);
  $("#resPace").textContent = pace.map(p => PACE[p]).join(" ");
  $("#resPace").ariaLabel = "Pace, part by part: " + pace.map(p => p.toLowerCase() || "slower than bronze").join(", ");
  $("#resWhere").textContent = `${BIOMES[track.biomeName].emoji} ${track.name}${extrasOf(track)}`;
  // In a cup: everyone's points so far. Rivals still driving are placed by when they will arrive.
  if (cup) scoreRace(cup, [{ name: YOU, at: clock }, ...rivals.map(r => ({ name: r.name, at: clock + (r.finishTime - r.clock) / r.form }))].sort((a, b) => a.at - b.at).map(r => r.name));
  cupTable(); reward();
  // Time won or lost on each stretch, against your best.
  const diff = sectors(splits, clock, best);
  $("#resSplits").replaceChildren(...diff.map((d, i) => {
    const li = document.createElement("li");
    const even = Math.abs(d) < .005;
    li.className = even ? "" : d < 0 ? "gain" : "loss";
    li.textContent = `Part ${i + 1}\n${even ? "even" : (d < 0 ? "−" : "+") + Math.abs(d).toFixed(2)}`;
    return li;
  }));
  $("#resSplits").hidden = !diff.length;
  // Daily streak, the challenge result and the text that "Share result" copies.
  const built = track.id.startsWith("made-") && !cup; $("#rebuild").hidden = !built; if (built) add("built");
  const days = track.id === today() ? countToday() : 0;
  $("#resStreak").textContent = days > 1 ? `${days} days in a row on the daily track` : "";
  const theirs = challenge?.id === track.id ? clock - challenge.time : null;
  $("#resChallenge").textContent = theirs === null ? "" : theirs < 0 ? `You beat their time by ${(-theirs).toFixed(2)} s. Send it back!` : `${theirs.toFixed(2)} s behind the time you were sent`;
  const link = challengeLink(track.id, clock);
  lastShare = shareCard({ game: CONFIG.gameName, id: track.id, name: track.name, emoji: track.biome.emoji, time: clock, medal, place: ordinal(pl), pace, ...run, days, link });
  const digit = (list, name) => Object.keys(list).indexOf(name).toString(36);    // one letter or number: 0 to 9, then a to z
  ghostLink = track.id && challengeLink(track.id, clock, `${digit(CARS, model)}${digit(PAINTS, paint)}${packGhost(rec, clock, track)}`);
  $("#shareGhost").textContent = "Send my ghost"; $("#shareGhost").hidden = !ghostLink;
  $("#share").textContent = "Share result"; if (room) room.done(track.id, +clock.toFixed(2));
  friendTimes(); show("results"); [523, 659, 784].forEach((n, i) => setTimeout(() => beep(n, .2), i * 130));
}

/* ---------- counting things, goals and badges (records.js) ---------- */
let slide = 0, aired = 0, checkIn = 0;
// After every physics step: how far, how fast, how sideways and how high.
function tally(dt) {
  if (state !== "race" || count > 0) return;
  const speed = Math.hypot(P.vx, P.vz), km = speed * dt / 1000;
  add("km", km); add("secs", dt); if (track.roam) add("roamKm", km); most("top", speed * 3.6);
  if (P.drifting && !P.air) { slide += dt; add("drift", dt); most("longDrift", slide); } else if (!P.drifting) slide = 0;
  if (P.air) { aired += dt; if (aired > .25) add("air", dt); most("longAir", aired); } else aired = 0;
  if ((checkIn -= dt) < 0) { checkIn = 1; for (const g of newlyDone()) toast(`⭐ Goal done: ${g.text}`, true); }
}
// A small message near the top of the screen, for good news that should not cover the road.
let toastT = 0;
const toast = (text, ding = false) => { $("#toast").textContent = text; toastT = 4; if (ding) beep(1040, .18, .05); };
// After a race: goals and badges that were just finished, on the results screen.
function reward(list = "#resNews") {
  const news = [...newlyDone().map(g => `⭐ Goal done: ${g.text}`), ...newBadges().map(b => `${b.icon} New badge: ${b.name}`)];
  $(list).replaceChildren(...news.map(t => { const li = document.createElement("li"); li.textContent = t; return li; })); $(list).hidden = !news.length;
  saveCounts();
}

/* ---------- replays and photos ---------- */
// film = what the camera is filming: "" (nothing, the game is as normal), "back" (the replay behind
// the results), "watch" (the replay on its own), "photo" (a frozen race, from the pause screen) or "live"
// (watching a friend who is still racing, after your own finish).
// tape and hits are the notes a replay needs besides the path; see replay.js. parked = where the
// car and the rivals really are while a replay moves them about.
let film = "", tape = [], hits = [], parked = null, filmWait = 0;
const reel = makeReplay(camera); if (calm) reel.shot = "Chase";     // no quick cuts
function setCalm(on) { calm = on; store.set("calm", on); $("#calm").checked = $("#firstCalm").checked = on; if (on) reel.shot = "Chase"; }
// race = whose replay: the race just driven, unless another one is given. seconds = its time.
let seconds = 0;
function rollFilm(how, race = { path: rec, tape, hits, time: clock }) {
  if (how !== "photo" && !parked) {
    if (race.path.length < 40) return;
    seconds = race.time;
    parked = { car: { ...P }, rivals: rivals.map(r => ({ ...r })) };
    reel.load({ track, ...race }); fx.clear(); resetHazards(); confetti = 0;
  }
  film = how;
}
// Back to normal: everything returns to where it was.
function cutFilm() {
  if (parked) { Object.assign(P, parked.car); rivals.forEach((r, k) => { Object.assign(r, parked.rivals[k]); if (!track.roam) readNote(r, track, noteOf(r)); }); fx.clear(); }
  film = ""; parked = null; reel.paused = false; watched = ""; car.visible = true;
}
// Watching friends. Your own car steps aside, and everything that follows your car (the camera, the scenery, the sun, the sound) follows
// theirs instead. watched = the friend's id, over = seconds left to look at a car that has just finished.
let watched = "", over = 0, liveT = 0;
// The friends who can be watched: still racing on this track.
const toWatch = () => room && !track.roam ? friendsHere().filter(racing) : [];
// Begin watching this friend, or switch to them.
function spectate(id) {
  if (!parked) { parked = { car: { ...P, vx: 0, vz: 0 }, rivals: rivals.map(r => ({ ...r })) }; fx.clear(); confetti = 0; }
  film = "live"; watched = id; over = 2.5; liveT = 0; car.visible = false; fx.lift();
  Object.assign(P, { boost: 0, drifting: false, air: false, steer: 0, lead: 0, flair: 0, slack: 0, charge: 0, spin: 0, spun: 0, wide: 0, hand: false, scrape: 0, ease: 0, slid: 0 });
  follow(); reel.follow(track, P);
  $("#film").dataset.how = "live"; $("#filmTitle").textContent = `Watching ${nameOf(room.peers.get(id))}`; $("#filmNote").textContent = "Drag the picture to look around"; filmLabels();
  if (!$("#film").classList.contains("on")) show("film");
}
// The road sample closest to a friend's car, looking around the one they told us last.
function sampleNear(at, told) {
  let best = clamp(told, 0, track.n), near = Infinity;
  for (let k = Math.max(0, best - 14), to = Math.min(track.n, best + 14); k <= to; k++) { const q = track.S[k].pos, d = (q.x - at.x) ** 2 + (q.z - at.z) ** 2; if (d < near) { near = d; best = k; } }
  return best;
}
// Put P where the watched friend's car is drawn (placeFriends moves that one smoothly).
function follow() {
  const f = room.peers.get(watched), c = friendCars.get(watched); if (!c) return;
  const [vx, vz] = c.userData.going || [0, 0], slip = turnTo(c.rotation.y, Math.atan2(vx, vz)), pace = Math.hypot(vx, vz), i = sampleNear(c.position, f.p[6]);
  Object.assign(P, { x: c.position.x, y: c.position.y, z: c.position.z, h: c.rotation.y, vx, vz, i, drifting: pace > 14 && Math.abs(slip) > .14, lead: pace > 14 ? -slip : 0 });
}
// Every picture while watching: move the cars, follow the one being watched, and go on when they are done.
function liveStep(dt) {
  placeFriends(dt, performance.now());
  const f = room?.peers.get(watched), left = toWatch();
  if (!f || f.k !== track.id || !friendCars.has(watched)) { const to = left[0]; return to ? spectate(to.id) : closeFilm(); }      // they left: on to the next, or back to the results
  follow();
  if (through(f) && (over -= dt) < 0) { const to = left[0]; return to ? spectate(to.id) : closeFilm(); }
  if ((liveT -= dt) > 0) return; liveT = .25;
  const far = Math.round(clamp((P.i - track.start) / (track.finish - track.start), 0, .99) * 100), pace = Math.round(speedNumber(Math.hypot(P.vx, P.vz) * 3.6));
  $("#filmLive").textContent = through(f) ? `Finished in ${fmt(f.time)}` : `${far}% of the way, ${pace} ${speedUnit()}`;
  $("#filmNext").hidden = left.filter(o => o.id !== watched).length === 0;
}
// The button on the results screen: "Watch Red Comet", or "Watch friends" when more than one is still out there.
function watchButton() { const list = toWatch(); $("#watch").hidden = !!room && !list.length; $("#watch").textContent = !room ? "Watch replay" : list.length === 1 ? `Watch ${nameOf(list[0])}` : "Watch friends"; }
// Move the replay on by dt seconds.
function filmStep(dt) {
  if (reel.play(dt)) { fx.clear(); resetHazards(); }
  const notes = reel.pose(P, sus);
  rivals.forEach((r, k) => notes ? readNote(r, track, notes[k]) : byClock(r, track, reel.time));
  for (const { hz, fly } of reel.hitsSoFar()) if (!hz.hit) { hz.hit = true; hz.fly = { ...fly }; }
  if (film === "watch" && document.activeElement !== $("#filmAt")) $("#filmAt").value = reel.time;
  $("#filmTime").textContent = fmt(reel.time);
}
// The film screen has the replay's controls, or just the camera's in photo mode.
function openFilm(how, race) {
  rollFilm(how, race); if (film !== how) return;
  $("#film").dataset.how = how; $("#filmTitle").textContent = how === "photo" ? "Photo mode" : "Replay";
  $("#filmAt").max = reel.length; $("#filmNote").textContent = "Drag the picture to look around"; filmLabels(); show("film");
}
// Leave the film screen, to wherever it was opened from.
function closeFilm() {
  if (film === "photo") { film = ""; return show("pause"); }
  if (film === "live") { cutFilm(); friendTimes(); return show("results"); }
  if (state === "menu") { goMenu(); showRecords(); return show("records"); }      // a best run, watched from the record book
  if (calm || room || party) cutFilm(); else film = "back";       // the replay carries on behind the results
  show("results");
}
// The words on the film screen's buttons.
function filmLabels() {
  $("#filmPlay").textContent = reel.paused ? "Play" : "Pause"; $("#filmSpeed").textContent = `Speed: ${{ 1: "full", .5: "half", .25: "quarter" }[reel.speed]}`; $("#filmShot").textContent = `Camera: ${reel.shot}`;
}
// As soon as the player drags the picture, the camera is theirs (freeCam). look() turns, tilts and zooms it.
const freeCam = () => { if ((film === "watch" || film === "live") && reel.shot !== "Free") { reel.shot = "Free"; reel.free.yaw = Math.atan2(camera.position.x - P.x, camera.position.z - P.z); filmLabels(); } };
const look = (turn, up, zoom = 1) => { freeCam(); const f = reel.free; f.yaw += turn; f.up = clamp(f.up + up, .02, 1.45); f.far = clamp(f.far * zoom, 3.6, 40); };

/* ---------- cups ---------- */
// The points table on the results screen, and what the main button does next.
function cupTable() {
  $("#resCup").hidden = !cup; $("#again").textContent = !cup ? "Race again" : cupOver(cup) ? "To the podium" : "Next race";
  if (!cup) return;
  $("#resCupName").textContent = `${cupInfo(cup).name}, ${cupOver(cup) ? "final points" : `after race ${cup.race} of ${cupInfo(cup).tracks.length}`}`;
  $("#resCupList").replaceChildren(...standings(cup).map(s => {
    const li = document.createElement("li"), pts = document.createElement("b");
    if (s.name === YOU) li.className = "you";
    pts.textContent = s.points; li.append(`${s.name} (+${s.got}) `, pts); return li;
  }));
}
// Start a cup, or carry on with the one that was left half way.
function startCup(k) {
  const old = savedCup();
  if (room) { $("#cupNote").textContent = "Leave your friends' room first. Cups are raced against the computer drivers."; return; }
  cup = old?.k === k ? old : newCup(k, $("#cupLevel").value); start(cupTrack(cup));
}
// After the last race: the cars on the podium, with the camera circling them.
function toPodium() {
  const table = standings(cup), place = 1 + table.findIndex(s => s.name === YOU), { name, prize } = cupInfo(cup), had = trophies()[name] === 1, week = cup.k === WEEK;
  cutFilm(); const first = saveTrophy(cup, place); if (first) add("stars", WEEK_STARS); store.set("cupLevel", cup.level);
  lightCars(false); state = "podium"; const spot = podium.show(track, table.map(s => s.name === YOU ? { me: true } : { car: rivals.find(r => r.name === s.name).car }));
  Object.assign(P, { x: spot.x, y: spot.y, z: spot.z, h: spot.h, i: track.start, vx: 0, vz: 0, steer: 0, boost: 0, drifting: false, air: false }); roll = 0;
  for (const s in sus) sus[s] = 0;
  fx.clear(); confetti = place < 4 ? 6 : 0;
  $("#podTitle").textContent = `${CUP_MEDAL[place] || "🏁"} ${ordinal(place)} in the ${name}`;
  $("#podText").textContent = week ? (first ? `You won this week's cup and earned ${WEEK_STARS} stars for wheel colours. New tracks come on Monday.` : place === 1 ? `You won it again, on ${cup.level}.` : `Win it to earn ${WEEK_STARS} stars. ${table[0].name} took it this time. The tracks stay until Monday.`) : place === 1 ? (had ? `You won it again, on ${cup.level}.` : `You won! ${prize} paint is now in your garage.`) : `Win the cup to earn ${prize} paint. ${table[0].name} took it this time.`;
  $("#podList").replaceChildren(...table.map(s => { const li = document.createElement("li"), pts = document.createElement("b"); if (s.name === YOU) li.className = "you"; pts.textContent = s.points; li.append(s.name + " ", pts); return li; }));
  $("#podAgain").onclick = (k => () => startCup(k))(cup.k); cup = null; showPaints(); show("podium");
  (place < 4 ? [523, 659, 784, 1047] : [440, 392]).forEach((n, i) => setTimeout(() => beep(n, .3), i * 170));
}
// The list of cups with their prizes and your best place in each.
function showCups() {
  $("#cupList").replaceChildren(...cupCards(startCup)); $("#cupLevel").value = LEVELS[store.get("cupLevel")] ? store.get("cupLevel") : "Normal";
  $("#cupNote").textContent = savedCup() ? "You can carry on with the cup you started. Starting another one replaces it." : "";
}

/* ---------- the marathon (marathon.js) ---------- */
function startMarathon() {
  if (room) leaveRoom();
  marathon = newMarathon(); start(marathon.id);
}
// Called by start() for every stage: spread the other cars along the road ahead, and add the time for the first stretch.
function paceMarathon() {
  rivals.forEach((r, k) => { r.form = CRUISE; rollFrom(r, track, Math.min(track.finish, track.start + AHEAD[k])); r.ahead = true; });
  addTime(marathon, stretch(marathon, track, rivals[0], 0));
}
// Over the line: on to the next track at the same speed.
function passStage() {
  const v = Math.hypot(P.vx, P.vz), { nitro } = P; marathon.metres = gone(marathon, track, track.finish) * 1000; nextStage(marathon);
  start(marathon.id); place(track.start); Object.assign(P, { vx: Math.sin(P.h) * v, vz: Math.cos(P.h) * v, nitro });
  add("races"); beep(660, .12); setTimeout(() => beep(880, .2), 120);
}
// The clock ran out and the car has rolled to a stop.
function endMarathon() {
  const km = gone(marathon, track, P.i), was = total("marathonKm"), better = km > was; most("marathonKm", km); most("marathonStage", marathon.stage);
  if (better) confetti = 1.6;
  overScreen("Time's up", farText(km, 2), `You reached stage ${marathon.stage}, ${track.name}.`,
    better ? (was ? `New best, ${farText(km - was, 2)} further` : "Your first marathon. Now try to beat it.") : `Your best is ${farText(was, 2)}, on stage ${total("marathonStage")}.`);
  lastShare = `${CONFIG.gameName} marathon: ${farText(km, 2)}, stage ${marathon.stage}\nHow far can you get?\n${challengeLink("", 0).split("#")[0]}`;
  [523, 440, 392].forEach((n, i) => setTimeout(() => beep(n, .25), i * 150));
}

/* ---------- knockout (knockout.js) ---------- */
function startKnockout() {
  if (room) leaveRoom();
  knock = newKnockout(rivals, store.get("pace")); start(knock.id);
}
// After every physics step: has somebody gone out? Returns true when you have won the round.
function knockStep(dt) {
  if (P.i >= track.finish) { wonRound(); return true; }
  const out = judge(knock, track, P.i, rivals), far = (gateAhead(track, P.i) - P.i) * STEP;
  // Last, with the gate coming closer: a heartbeat.
  if (position() === carsLeft(knock) && far < 320 && (beat -= dt) <= 0) { beat = clamp(far / 260, .3, 1); beep(150, .08, .06); }
  if (!out) return false;
  knock.told = clock;                                    // so the checkpoint's own message doesn't cover this one
  if (out === "you") { knock.over = 2; P.boost = 0; say("KNOCKED OUT", 2); beep(196, .5, .1); return false; }
  say(`${out.name} is out!`, 1.6); beep(660, .12); setTimeout(() => beep(880, .2), 120); return false;
}
// The screen after a marathon, a knockout round or a drift run: a heading, the result, and two lines about it.
function overScreen(title, big, note, best) {
  state = "done"; filmWait = 1e9; warnings.hide();
  $("#overTitle").textContent = title; $("#overKm").textContent = big; $("#overStage").textContent = note; $("#overBest").textContent = best;
  $("#overAgain").textContent = knock?.won ? "Next round" : "Go again"; $("#overShare").hidden = !!knock?.won; $("#overShare").textContent = "Share result";
  $("#overMedals").replaceChildren(); $("#overTracks").hidden = !slides; reward("#overNews"); show("over");
}
// A knockout round was won: offer the next, harder one.
function wonRound() {
  const was = total("knockRounds"); knock.won = true; add("races"); add("wins"); add("knockWins"); most("knockRounds", knock.round); confetti = 1.6;
  overScreen(`Round ${knock.round} won`, fmt(clock), `The last car running on ${track.name}. The next round is a little faster.`, knock.round > was ? (was ? "That is your best knockout so far." : "") : `Your best is ${was} ${was === 1 ? "round" : "rounds"}.`);
  [523, 659, 784].forEach((n, i) => setTimeout(() => beep(n, .2), i * 130));
}
// Knocked out: show how far you came.
function endKnockout() {
  const wins = knock.round - 1, best = total("knockRounds"), rounds = n => `${n} ${n === 1 ? "round" : "rounds"}`; add("races");
  lastShare = `${CONFIG.gameName} knockout: ${rounds(wins)} won\nHow long can you stay in?\n${challengeLink("", 0).split("#")[0]}`;
  overScreen("Knocked out", `${rounds(wins)} won`, `You went out ${ordinal(carsLeft(knock))} in round ${knock.round}, on ${track.name}.`, best > wins ? `Your best is ${rounds(best)}.` : best ? "That equals your best." : "Win a round and the next one is a little faster.");
  [523, 440, 392].forEach((n, i) => setTimeout(() => beep(n, .25), i * 150));
}

/* ---------- drift runs (driftrun.js) ---------- */
function startSlides(id) { slides = newDriftRun(id); start(id); }
// The chain is over, after a rail or too long without a slide: its points are safe.
function saveChain() {
  const got = bank(slides); if (got) { say(`+${got.toLocaleString("en")}`, .9); beep(880, .1); }
}
// Hit a barrier, or went back to a checkpoint: whatever wasn't safe yet is gone.
function loseChain() {
  if (!slides || state !== "race") return;
  const gone = lose(slides); if (gone) { say(`CHAIN LOST  −${gone.toLocaleString("en")}`, 1.2); beep(150, .25); }
}
// The end of a drift run: points, medal and your best.
function endSlides() {
  saveChain(); const was = driftBests()[slides.id] || 0, { score } = slides, medal = driftMedal(score), next = [...DRIFT_MEDALS].reverse().find(([, n]) => n > score), n = v => v.toLocaleString("en");
  saveDrift(slides); most("driftScore", score); most("driftChain", slides.top); add("races");
  state = "done"; filmWait = 1e9; if (medal && score > was) confetti = 1.6;
  overScreen(medal ? `${medal} drift medal` : "Drift run", n(score), `points on ${track.name}${extrasOf(track)}. ${slides.top ? `Your best chain was ${n(slides.top)}.` : "Drift through the bends to score."}`,
    [score > was ? (was ? `New best, ${n(score - was)} more.` : "") : `Your best here is ${n(was)}.`, next && `${n(next[1] - score)} more for ${next[0].toLowerCase()}.`].filter(Boolean).join(" "));
  $("#overMedals").replaceChildren(...DRIFT_MEDALS.map(([name, pts]) => medalBox({ medal: name }, score >= pts, `${name}
${n(pts)}`)));
  lastShare = `${CONFIG.gameName} drift run: ${n(score)} points on ${track.name}${medal ? `, ${medal.toLowerCase()} medal` : ""}
Can you slide further?
${challengeLink("", 0).split("#")[0]}`;
  (medal ? [523, 659, 784] : [523, 440]).forEach((f, i) => setTimeout(() => beep(f, .2), i * 130));
}

/* ---------- taking turns on one screen (turns.js) ---------- */
// Begin: everyone gets a ghost car in their own colour, and the first player is asked to get ready.
function startParty(players, races) {
  endParty(); goMenu(); party = newParty(players, races); rest(true);
  for (const seat of party.seats) { const c = makeCar(PAINTS[seat], true, model); c.visible = false; scene.add(c); partyCars.set(seat, c); }
  $("#restart").textContent = "Skip this turn"; askNext("Get ready");
}
// Leave it: the ghosts go away and your own colours come back.
function endParty() {
  if (!party) return;
  party = null; rest(false); for (const c of partyCars.values()) scene.remove(c); partyCars.clear();
  $("#restart").textContent = "Restart"; $("#podDone").hidden = false; wear();
}
// The screen between two goes. It loads the next track, so it can be seen behind the text.
function askNext(news) {
  const seat = seatNow(party); wear(PAINTS[seat], "Plain");
  if (track.id !== trackNow(party)) { load(trackNow(party)); place(track.start - 3); clock = 0; fx.clear(); state = "menu"; for (const r of rivals) r.car.visible = false; }
  $("#turnTitle").textContent = `${seat}, it's your turn`; $("#turnNews").textContent = news;
  $("#turnTrack").textContent = `${track.biome.emoji || BIOMES[track.biomeName].emoji} ${track.name}, track ${party.race + 1} of ${party.tracks.length}`;
  turnLists(); $("#turnGo").textContent = `Start ${seat}'s turn`; show("turns");
}
// Times on this track, and the points so far.
function turnLists() {
  // One line: a name, and a value in bold.
  const row = (name, value, extra = "") => { const li = document.createElement("li"), b = document.createElement("b"); b.textContent = value; li.append(name + extra + " ", b); return li; };
  $("#turnTimes").replaceChildren(...ranked(party).map(r => row(r.seat, r.time === null ? "skipped" : fmt(r.time), r.got === undefined ? "" : ` (+${r.got})`))); $("#turnTimes").hidden = !party.runs.length;
  const scored = party.tracks.length > 1 && (party.race > 0 || party.turn >= party.order.length); $("#turnPoints").hidden = $("#turnPointsName").hidden = !scored;
  $("#turnPoints").replaceChildren(...table(party).map(s => row(s.seat, s.points)));
}
// A go is over. time is null when it was skipped.
function turnOver(time) {
  const seat = seatNow(party), was = leader(party), last = endTurn(party, time === null ? { time } : { time, splits, path: rec });
  state = "done"; filmWait = 1e9; const now = leader(party);
  if (time !== null) { confetti = 1.6; [523, 659, 784].forEach((n, i) => setTimeout(() => beep(n, .2), i * 130)); }
  const news = time === null ? `${seat} skipped a turn.` : !was ? `${seat} finished in ${fmt(time)}.` : now.seat === seat ? `${seat} takes the lead by ${(was.time - time).toFixed(2)} s.` : `${seat} finished ${(time - was.time).toFixed(2)} s behind ${was.seat}.`;
  if (!last) return askNext(news);
  $("#turnTitle").textContent = now ? `${now.seat} wins ${track.name}` : "Nobody finished"; $("#turnNews").textContent = news;
  $("#turnTrack").textContent = `Track ${party.race + 1} of ${party.tracks.length} is done.`;
  turnLists(); $("#turnGo").textContent = partyOver(party) ? "To the podium" : "Next track"; show("turns");
}
// The big button on that screen: the next go, the next track or the podium.
function partyGo() {
  if (state === "podium") return;
  if (party.turn < party.order.length) return start(trackNow(party));
  if (!partyOver(party)) { nextTrack(party); return askNext("The player in front drives first."); }
  const list = table(party), top = list[0]; wear(PAINTS[top.seat], "Plain");
  for (const [seat, c] of partyCars) { scene.remove(c); const solid = makeCar(PAINTS[seat], false, model); scene.add(solid); if (shownEnv) shine(solid, shownEnv); solid.visible = false; partyCars.set(seat, solid); }
  cutFilm(); state = "podium"; const spot = podium.show(track, list.map((s, i) => i ? { car: partyCars.get(s.seat) } : { me: true }));
  Object.assign(P, { x: spot.x, y: spot.y, z: spot.z, h: spot.h, i: track.start, vx: 0, vz: 0, steer: 0, boost: 0, drifting: false, air: false }); roll = 0;
  for (const s in sus) sus[s] = 0;
  fx.clear(); confetti = 6; $("#podTitle").textContent = top.points ? `${top.seat} wins!` : "No winner this time"; $("#podText").textContent = "";
  $("#podList").replaceChildren(...list.map(s => { const li = document.createElement("li"), b = document.createElement("b"); b.textContent = s.points; li.append(s.seat + " ", b); return li; }));
  $("#podDone").hidden = true; $("#podAgain").onclick = ((n, races) => () => startParty(n, races))(party.seats.length, party.tracks.length); show("podium");
  [523, 659, 784, 1047].forEach((n, i) => setTimeout(() => beep(n, .3), i * 170));
}

// One gold, silver or bronze box. It lights up, with a tick, once you have beaten that time.
function medalBox(r, won, text) {
  const li = document.createElement("li");
  li.className = won ? "won " + r.medal.toLowerCase() : "";
  li.textContent = (won ? "✓ " : "") + text;
  return li;
}

// Where the car's nose is drawn: a touch further round than it is really heading when drifting.
const heading = (q = P) => q.h + (q.flair || 0);

/* ---------- friends ---------- */
// Cars made after a track has loaded still need its sky reflected in their paint.
function shine(c, env) { for (const mat of c.userData.shiny) { mat.envMap = env; mat.envMapIntensity = .95; mat.needsUpdate = true; } c.userData.skin.clearcoat = gfx.settings.detail ? 1 : 0; }
// Move friends' cars smoothly, guessing a little ahead to cover the delay through the relay.
const inFilm = () => film && film !== "photo" && film !== "live";        // a replay is only your own race
function placeFriends(dt, now) {
  for (const f of inFilm() ? [] : friendsHere()) {
    let c = friendCars.get(f.id);
    const look = f.paint + f.pattern + f.second + f.rims;
    if (c && c.userData.kind !== f.car) { scene.remove(c); c = null; }   // they swapped cars
    if (!c) { c = makeCar(PAINTS[f.paint], false, f.car); c.userData.kind = f.car; scene.add(c); friendCars.set(f.id, c); carLights(c, !!track.night); if (shownEnv) shine(c, shownEnv); c.position.set(f.p[0], f.p[1], f.p[2]); c.userData.h = f.p[3]; }
    if (c.userData.look !== look) { c.userData.look = look; repaint(c, PAINTS[f.paint], f.pattern, PAINTS[f.second]); if (f.rims !== "Chrome" || c.userData.rimSkin) paintRims(c, RIMS[f.rims][0]); }
    const u = c.userData; (film === "live" ? recall : glide)(u, f.p, f.seen, f.sent, c.position, dt, now);      // (src/glide.js)
    c.rotation.y = u.h;
    // It lies on the road like yours: nose up a hill, tilted in a banked bend, and the body leaning on its springs.
    const pace = Math.hypot(...u.going), soft = 1 - Math.exp(-8 * dt), at = track.roam ? 0 : sampleNear(c.position, f.p[6]);
    c.rotation.x = lerp(c.rotation.x, -steep(c.position.x, c.position.z, Math.sin(c.rotation.y), Math.cos(c.rotation.y), at), soft);
    c.rotation.z = lerp(c.rotation.z, track.roam ? 0 : Math.atan(track.S[at].bank), soft);
    u.body.rotation.z = lerp(u.body.rotation.z, clamp(-pace * u.trail.at(-1).turning / G * .06, -.1, .1), soft);
    for (const w of c.userData.wheels) w.spin.rotation.x += pace * dt / .52;
  }
}
// Every picture: the friends' cars, and the tags over them.
function drawFriends(dt, now) {
  if (film !== "live") placeFriends(dt, now);              // (watching a friend has done that already)
  const here = new Set(inFilm() ? [] : friendsHere().map(f => f.id));
  // Tags and ribbons over the cars that are here.
  const show = state === "race" || state === "paused" || state === "done";
  // The ghost from a friend's link gets one as well.
  const theirs = guest?.car.visible ? [{ id: "ghost", name: "Their ghost", colour: RIBBON[guest.colour], x: guest.car.position.x, y: guest.car.position.y, z: guest.car.position.z, h: guest.car.rotation.y }] : [];
  // So do the ghosts of the others when taking turns.
  if (bots) for (const b of bots.all) theirs.push({ id: b.id, hot: tag.it === b.id, name: (tag.it === b.id ? "IT: " : "") + b.name, colour: "#" + b.rival.paint.toString(16).padStart(6, "0"), x: b.x, y: b.y, z: b.z, h: b.h });
  if (party) for (const [seat, c] of partyCars) if (c.visible) theirs.push({ id: seat, name: seat, colour: RIBBON[seat], x: c.position.x, y: c.position.y, z: c.position.z, h: c.rotation.y });
  // The next gate of a time trial in an open map.
  const aim = track.roam && state === "race" && (track.events.target || track.traffic.target), gate = aim ? [{ id: "gate", name: aim.name, colour: "#35d6ff", x: aim.x, y: 6, z: aim.z, h: 0 }] : [];
  marks.update(show && !inFilm() ? friendsHere().filter(f => f.id !== watched).map(f => { const c = friendCars.get(f.id); return { id: f.id, hot: tag.it === f.id, name: (tag.it === f.id ? "IT: " : "") + nameOf(f), colour: RIBBON[f.paint], x: c.position.x, y: c.position.y, z: c.position.z, h: c.rotation.y }; }).concat(theirs, gate) : [], P, dt);
  for (const [key, c] of friendCars) { c.visible = here.has(key) && state !== "menu"; if (room && !room.peers.has(key) || !room) { scene.remove(c); friendCars.delete(key); } }
}
// What a player is called: their colour and car, such as "Red Comet". If two in the room would be
// called the same, they get numbers, and everyone in the room sees the same ones.
function nameOf(f) {
  const plain = p => `${p.paint} ${p.car}`, same = room ? [{ id: room.id, paint, car: model }, ...room.peers.values()].filter(p => plain(p) === plain(f)).map(p => p.id).sort() : [];
  return plain(f) + (same.length > 1 ? ` ${same.indexOf(f.id) + 1}` : "");
}
// What a track or open map is called, with its picture, such as "🌋 Magma Rush, night".
const MAP_NAMES = { roam: "🌲 Three Lands", "roam-isles": "🌋 Ember Isles", "roam-frontier": "🛸 Far Frontier", "roam-lake": "🌅 Sunset Lake" };
const labelOf = id => { if (MAP_NAMES[id]) return MAP_NAMES[id]; const d = describe(id); return `${BIOMES[d.place].emoji} ${d.name}${extrasOf({ mirror: d.mirror, biome: lookOf(d) })}`; };
// Has this friend finished the track they are on? And who is still racing (friends, and perhaps you)?
const through = f => f.time && f.timeOn === f.k, racing = f => f.k && !f.k.startsWith("roam") && !through(f);
const stillRacing = () => !room ? [] : [...(!track.roam && (state === "race" || state === "paused") ? ["you"] : []), ...[...room.peers.values()].filter(racing).map(nameOf)];
// The list of who is in the room, and what each of them is doing.
let removing = "";                                         // the friend whose Remove button was pressed once
// The lock on the room. Only the host can turn it, the others see whether it is on.
function roomLock() { if (!room) return; $("#mpLock").checked = room.locked; $("#mpLock").disabled = !room.host; $("#mpLockText").textContent = room.host ? "Lock the room, so nobody else can join" : room.locked ? "The room is locked" : "The room is open to anyone with the code"; }
function listFriends() {
  // One line: a dot in their colour, their name, and what they are doing.
  const row = (name, colour, doing) => { const li = document.createElement("li"), dot = document.createElement("i"), small = document.createElement("small"); dot.style.background = RIBBON[colour]; small.textContent = doing; li.append(dot, name + " ", small); return li; };
  const all = room ? [...room.peers.values()] : [], busy = all.find(f => f.k); $("#mpFollow").hidden = !busy; $("#mpWins").textContent = winLine();
  if (busy) $("#mpFollow").textContent = `Join ${nameOf(busy)} on ${labelOf(busy.k)}`;
  $("#mpList").replaceChildren(row(nameOf({ id: room?.id, paint, car: model }), paint, "That's you"), ...all.map(f => row(nameOf(f), f.paint, !f.k ? "Here" : f.k.startsWith("roam") ? `Exploring ${labelOf(f.k)}` : `${through(f) ? "Finished" : "Racing"} ${labelOf(f.k)}`)));
  // Whoever has been here longest can remove somebody, with one press to ask and one to do it.
  if (room?.host) all.forEach((f, i) => { const b = document.createElement("button"); b.className = "small"; b.textContent = "Remove"; b.ariaLabel = `Remove ${nameOf(f)}`; if (removing === f.id) b.textContent = "Sure?"; b.onclick = () => { if (removing === f.id) { removing = ""; room.remove(f.id); } else { removing = f.id; listFriends(); } }; $("#mpList").children[i + 1].append(b); });
  roomLock();
  // The start screen shows the way back to the room, and "Menu" buttons lead there as well.
  const [b, small] = $("#mpOpen").children; b.textContent = room ? "Your room" : "Play with friends"; small.textContent = room ? `${room.code}, ${all.length + 1} ${all.length ? "players" : "player"}` : "One screen or online";
  for (const e of document.querySelectorAll(".home")) e.textContent = room ? "Room" : "Menu";
  showNext();
}
// Everybody in the room races the same thing. Whoever picks it starts it for all, unless somebody is still racing: then
// it waits as "next up", and starts a few seconds after the last one is over the line. nextUp = { id, by }, by = "" for your own pick.
// Nobody can cut a race short at once: "Don't wait" only shows up after PATIENCE, for when a friend has walked away.
let nextUp = null, nextT = 0;
const PATIENCE = 30000;                                     // milliseconds
const forgetNext = () => { nextUp = null; clearTimeout(nextT); nextT = 0; };
const sync = makeStart(m => room?.tell(m), () => room?.id, () => room ? [...room.peers.keys()] : []);       // starting at the same moment (together.js)
let shownFrames = 0;
// Start a track for everyone in the room, now.
function goTogether(id) { forgetNext(); const race = room?.peers.size && !OPEN.test(id); if (race) sync.lead(id); else sync.stop(); room?.go(id); start(id); if (race) waitForAll(); }
// The countdown waits until everybody's game has drawn a few pictures (startTogether, below).
function waitForAll() { shownFrames = 0; say("GET READY", 2); }
// Runs once a frame before a race with friends. It holds the countdown until everybody has loaded, then keeps it on the agreed moment,
// however slowly this device draws. Returns true while it is in charge.
function startTogether() {
  if (!sync.track) return false;
  if (state === "menu" || track.id !== sync.track || count <= 0) { sync.stop(); return false; }
  if (++shownFrames > 2) sync.loaded();                     // the first pictures of a new track are the slow ones
  const left = sync.left;
  if (left === null) { count = 3; if (sync.isLoaded && sync.since > 1500 && state === "race") say("WAITING FOR FRIENDS", .5); return true; }
  if (state !== "race" || left >= 3) return true;
  if (count === 3 && left > 2) { say("3", 1); beep(440); count = 2.999; }
  if (left < count) step(Math.min(count, count - left));
  if (count > 0) return true;
  sync.stop(); acc = Math.min(.1, Math.max(0, -left)); return false;      // GO
}
// Start a track for everyone, or note it as the next one while somebody is still racing.
function together(id) {
  if (!stillRacing().length) return goTogether(id);
  clearTimeout(nextT); nextT = 0; nextUp = { id, by: "", at: performance.now() }; room.next(id); showNext(); setTimeout(showNext, PATIENCE + 100); toast(`Next up: ${labelOf(id)}`); backFrom();
}
// Say on the room and results screens which track is next and who it is waiting for.
function showNext() {
  const wait = stillRacing(), ready = nextUp && !wait.length;
  for (const e of [$("#mpNext"), $("#resNext")]) {
    e.hidden = !nextUp; if (!nextUp) continue;
    const go = document.createElement("button"); go.type = "button"; go.textContent = ready ? "Start now" : "Don't wait"; go.hidden = !ready && performance.now() - nextUp.at < PATIENCE; go.onclick = () => goTogether(nextUp.id);
    e.replaceChildren(`${nextUp.by ? `${nextUp.by} picked` : "Next up:"} ${labelOf(nextUp.id)}. ${ready ? "Starting in a moment." : `It starts when ${wait.join(" and ")} ${wait.length > 1 || wait[0] === "you" ? "finish" : "finishes"}.`} `, go);
  }
  // Only the one who picked sends the start, so it can't happen twice.
  if (ready && !nextUp.by && !nextT) nextT = setTimeout(() => { nextT = 0; if (nextUp && !nextUp.by && !stillRacing().length) goTogether(nextUp.id); }, 5000);
}
// Where "Back" and "Menu" lead when you are in a room: the results or pause screen you came from, or the room itself.
function backFrom(home = false) {
  if (!home && (state === "done" || state === "paused")) return show(state === "done" ? "results" : "pause");
  if (state !== "menu") goMenu(); show("mp"); roomScreen();
}
// Wins in this room so far, such as "Wins: you 2, Red Comet 1". Kept only until you leave.
let wins = {}, scored = 0, raceNo = 0, played = 0;            // played = races that counted in this room
const winLine = () => room && Object.keys(wins).length ? `${played ? `After ${played} ${played === 1 ? "race" : "races"}, wins` : "Wins"}: you: ${wins.me || 0}${[...room.peers.values()].map(f => `, ${nameOf(f)}: ${wins[f.id] || 0}`).join("")}` : "";
// Everyone's times on the results screen, the quickest first, then whoever is still driving.
function friendTimes() {
  const here = room && !track.roam && state === "done" ? [...room.peers.values()].filter(f => f.k === track.id || f.timeOn === track.id) : [], list = here.filter(f => f.time && f.timeOn === track.id);
  // One win for whoever was fastest, once everyone still on this track has finished.
  const still = here.length ? friendsHere().some(f => !(f.time && f.timeOn === track.id)) : true, mine = +clock.toFixed(2);
  if (!still && list.length && scored !== raceNo && !list.some(f => f.counted)) {     // (an old time is not counted twice)
    scored = raceNo; played++; for (const f of list) f.counted = true; const first = [...list].sort((a, b) => a.time - b.time)[0], who = first.time < mine ? first.id : "me"; wins[who] = (wins[who] || 0) + 1;
  }
  if (here.length) {                                       // the place among friends can still change, and a medal is only about your time
    const medal = rivals.find(r => mine <= r.finishTime)?.medal;
    $("#resTitle").textContent = `${ordinal(1 + list.filter(f => f.time < mine).length)} place${still ? " so far" : ""}`; $("#resMedal").textContent = medal ? `${medal} medal for your time` : "";
  }
  $("#resMedal").hidden = !here.length;
  $("#resWins").textContent = winLine(); for (const e of document.querySelectorAll("#results .lines")) e.hidden = !room;
  $("#nextPick").hidden = !room; watchButton(); $("#again").classList.toggle("primary", !room);
  // One line: a name and a time. you = your own, highlighted.
  const row = (name, time, you) => { const li = document.createElement("li"), b = document.createElement("b"); b.textContent = time; if (you) li.className = "you"; li.append(name + " ", b); return li; };
  $("#resFriends").hidden = !here.length;
  $("#resFriends").replaceChildren(...[["You", mine, true], ...list.map(f => [nameOf(f), f.time])].sort((a, b) => a[1] - b[1]).map(([name, time, you]) => row(name, fmt(time), you)),
    ...here.filter(f => !list.includes(f)).map(f => row(nameOf(f), f.p ? `still racing, ${Math.round(clamp((f.p[6] - track.start) / (track.finish - track.start), 0, .99) * 100)}%` : "still racing")));
  showNext();
}
setInterval(() => { if (room && state === "done" && stillRacing().length) friendTimes(); }, 1000);      // how far they are, while you wait
// What friends are told about your car.
// (A car that has finished or is paused stands still, whatever speed it had.)
const myState = (q = parked?.car || P, go = +(state === "race" && count <= 0)) => ({ k: state === "menu" || !q ? "" : track.id, p: q ? [q.x, q.y, q.z, heading(q), q.vx * go, q.vz * go, q.i].map(v => +v.toFixed(2)) : [0, 0, 0, 0, 0, 0, 0] });

// Show the right parts of the friends screen: age question, create or join, or the room.
// "note" replaces the message at the bottom.
function roomScreen(note) {
  const ready = !!(CONFIG.multiplayer.url && CONFIG.multiplayer.key), old = store.get("mpAge");   // true, false or not asked
  $("#mpTitle").textContent = room ? "Your room" : "Play with friends"; $("#mpBack").textContent = room ? "Start screen (stay in the room)" : "Back"; $("#mpCount").textContent = room ? `Players: ${room.peers.size + 1} of ${MAX_PLAYERS}` : ""; $("#mpStart").hidden = !!room; $("#mpIn").hidden = !room;
  $("#mpWho").hidden = !ready || old === false; $("#mpAge").hidden = !ready || old !== null; $("#mpOut").hidden = !ready || old !== true;
  $("#mpRoom").textContent = room ? room.code : "";
  if (note !== undefined) $("#mpNote").textContent = note;
  else if (!ready) $("#mpNote").textContent = "Playing with friends isn't switched on yet.";
  else if (room) { if (online) $("#mpNote").textContent = room.peers.size ? "" : "Send your friends the code or the link. They show up here."; }
  else if (old === false) $("#mpNote").textContent = "Online play isn't available on this device. You can still take turns on one screen, race and free roam.";
  listFriends();
}
// Two cars that look the same can't be told apart. Whoever came later gets a free colour, only while in this room.
let recoloured = false;
function standOut() {
  const all = room ? [...room.peers.values()] : [], twin = all.some(f => f.paint === paint && (f.since < room.since || f.since === room.since && f.id < room.id));
  if (!twin || recoloured) return;
  const free = Object.keys(PAINTS).find(name => !cupFor(name) && !all.some(f => f.paint === name)); if (!free) return;
  recoloured = true; paint = free; wear(); showPaints(); room.change({ paint }); toast(`You are ${free.toLowerCase()} in this room, so everyone looks different`);
}
// Back in your own colour after leaving.
const ownColours = () => { if (!recoloured) return; recoloured = false; const own = store.get("paint"); paint = PAINTS[own] && ownPaint(own) ? own : "White"; wear(); showPaints(); };
// Join a room, and say what to do when friends arrive, start a race or finish.
// The networking is a separate file (friends.js), fetched the first time it is needed.
let netFile = null, asked = 0, online = null;     // online = are we in touch with the room? null until the first time
const loadNet = () => netFile ||= new Promise((done, fail) => {
  const s = document.createElement("script"); s.src = "friends.js";
  s.onload = () => done(window.BootFriends); s.onerror = () => { netFile = null; s.remove(); fail(); };
  document.head.append(s);
});
// Shown when somebody with the admin car tries to play with friends.
const ALONE = "The admin car is for playing alone. Switch it off in Settings first.";
// Join the room with this code. The networking is fetched first, and everything that can happen in a room is answered here.
async function enterRoom(code) {
  if (store.get("mpAge") !== true) return;               // the age question comes first
  if (adminOn) return roomScreen(ALONE);
  leaveRoom(); roomScreen("Joining…");
  const mine = ++asked; let net;
  try { net = await loadNet(); } catch { return roomScreen("Can't load the friends part of the game. Check your connection and try again."); }
  if (mine !== asked || room) return;                    // another room was picked, or they left
  room = net.joinRoom(CONFIG.multiplayer, code, { paint, car: model, pattern, second, rims }, { paint: Object.keys(PAINTS), car: Object.keys(CARS), pattern: Object.keys(PATTERNS), second: Object.keys(PAINTS), rims: Object.keys(RIMS) }, myState, {
    players() { standOut(); if ($("#mp").classList.contains("on")) roomScreen(); else listFriends(); if (state === "done") friendTimes(); },
    // Somebody started something for everyone.
    go(f, id) { if (OPEN.test(id)) { sync.stop(); forgetNext(); start(id); } else if (sync.follow(f.id, id)) { forgetNext(); start(id); waitForAll(); } },
    sync(f, m) { sync.hear(f.id, m); },
    next(f, id) { clearTimeout(nextT); nextT = 0; nextUp = { id, by: nameOf(f), at: performance.now() }; setTimeout(showNext, PATIENCE + 100); toast(`${nameOf(f)} picked what's next: ${labelOf(id)}`); beep(740, .1, .05); listFriends(); },
    done() { listFriends(); if (state === "done") friendTimes(); },
    tag(f, m) { tag.hear(m, f.id, track.roam && state !== "menu" ? track.id : ""); },
    tagged(f, m) { tag.heard(m, f.id); },
    lock() { roomLock(); },
    // Someone came, went or sent one of the ready-made messages.
    news(f, what) { toast(`${nameOf(f)} ${what === "in" ? "joined" : what === "out" ? "left" : what === "gone" ? "was removed. The room is locked now" : `says: ${LINES[what]}`}`); beep(what === "out" || what === "gone" ? 330 : 740, .1, .05); if (state === "done") friendTimes(); },
    status(word) {
      const was = online; if (word === "in") online = true; else if (online) online = false;
      if (word === "locked" || word === "removed") { if (state !== "menu") goMenu(); leaveRoom(); show("mp"); roomScreen(word === "locked" ? "That room is locked. Ask your friend to open it." : "You were removed from that room."); return; }
      if (word === "full") { room = null; roomScreen(`That room is full (${MAX_PLAYERS} players).`); }
      else roomScreen(word === "in" ? undefined : "Can't reach the room. Check your connection. It keeps trying by itself.");
      if (word === "error" && was) toast("Connection to your friends lost. Trying again…"); else if (word === "in" && was === false) toast("Back with your friends");
    }
  });
  roomScreen("Joining…");
}
// Leave, and forget everything about the room.
function leaveRoom() { sync.stop(); stopTag(); forgetNext(); asked++; online = null; wins = {}; scored = played = 0; const old = room; room = null; old?.leave(); ownColours(); roomScreen(""); }

/* ---------- tag, in the open maps (tag.js), with friends or with the computer drivers (bots.js) ---------- */
let hunt = 0, beat = 0, bots = null;                     // hunt = the extra top speed of whoever is "it", beat = seconds until the next heartbeat
const tag = makeTag(m => room?.tell(m), tagNews);
// End the game of tag, if there is one.
const stopTag = () => { tag.stop(); hunt = 0; bots?.stop(); bots = null; };
// My own id, what a player is called, and everyone who takes part.
const myId = () => room ? room.id : "me";
// What to call a player in the game of tag, and the ids of everyone who plays.
const callThem = id => id === myId() ? "You" : bots ? bots.all.find(b => b.id === id)?.name : room?.peers.has(id) ? nameOf(room.peers.get(id)) : "Someone who left";
const everyone = () => room ? [room.id, ...room.peers.keys()] : ["me", ...rivals.map((r, k) => "bot" + k)];
// Everyone on this map and where they are now, guessing a little ahead to cover the delay. Friends
// who have not been heard from for two seconds do not count.
const playersHere = now => [...(track.roam && state !== "menu" ? [{ id: myId(), x: P.x, y: P.y, z: P.z, vx: P.vx, vz: P.vz }] : []),
  ...(bots ? bots.all.map(b => ({ id: b.id, x: b.x, y: b.y, z: b.z, vx: Math.sin(b.h) * b.v, vz: Math.cos(b.h) * b.v })) : []),
  ...friendsHere().filter(f => now - f.seen < 2000).map(f => { const age = Math.min(.4, (now - f.seen) / 1000); return { id: f.id, x: f.p[0] + f.p[4] * age, y: f.p[1], z: f.p[2] + f.p[5] * age, vx: f.p[4], vz: f.p[5] }; })];
// The line at the top of the screen during tag.
const tagLine = () => { const s = Math.ceil(tag.left), time = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; return tag.it === myId() ? `You're it! Touch another car  ${time}` : `${callThem(tag.it)} is it. Keep away!  ${time}`; };
// Start a game for the whole room, or against the computer: on this map, or else on the one you are in.
function startTag(where) {
  const alone = "Nobody else is in your room yet. Tag needs at least one friend, or leave the room to play the rivals.";
  if (room && !room.peers.size) { $("#mpNote").textContent = $("#mapNote").textContent = alone; if (state !== "menu") toast(alone); return; }
  const busy = stillRacing(); if (room && busy.length) { toast(`Wait until ${busy.join(" and ")} finished racing`); return; }
  audioInit(); tag.begin(typeof where === "string" ? where : track.roam && state !== "menu" ? track.id : "roam", everyone());
}
// What the game of tag has to say.
function tagNews(word, data) {
  if (word === "go") {                                     // everyone starts near the middle, facing outwards, and "it" has to count to five
    start(data.k); const spot = id => everyone().sort().indexOf(id) * Math.PI / 2, place = spot(myId());
    putAt(Math.sin(place) * 14, Math.cos(place) * 14, place);
    if (!room) { bots = makeBots(rivals, track); for (const b of bots.all) bots.line(b, spot(b.id)); }
    count = data.it === myId() ? TAG.head : 0; say(count ? "YOU'RE IT!" : "DRIVE AWAY!", 2); toast(count ? "Count to five, then touch another car" : `${callThem(data.it)} is it`); buzz([60, 40, 60]);
  } else if (word === "it") {
    const me = data.id === myId();
    if (data.joined) toast(`A game of tag is on. ${me ? "You are" : `${callThem(data.id)} is`} it`);
    else if (data.by === myId()) { say("GOT THEM!", 1.4); boost(.8); add("tagged"); [784, 1047].forEach((n, i) => setTimeout(() => beep(n, .15), i * 90)); }
    else if (me) { say("YOU'RE IT!", 2); shake = Math.max(shake, .35); beep(180, .4, .1); buzz([80, 40, 80]); }
    else { toast(`${callThem(data.id)} is it now`); beep(520, .1, .05); }
  } else if (word === "time") { say("TIME'S UP", 2); beep(196, .5, .1); }
  else if (word === "off") toast("Nobody else is here, so the game of tag is over");
  else if (word === "end") {
    const who = id => id === myId() ? "me" : id; if (room) for (const r of data) if (r.won) wins[who(r.id)] = (wins[who(r.id)] || 0) + 1;
    const mine = data.find(r => r.id === myId())?.won, first = data.filter(r => r.won).map(r => callThem(r.id)); if (mine) add("tagWins");
    if (state === "menu" || !track.roam) return;
    if (state === "race") pause();
    $("#tagTitle").textContent = mine && first.length === 1 ? "You win!" : first.length ? `${first.join(" and ")} ${first.length > 1 ? "win" : "wins"}` : "Time's up";
    $("#tagRows").replaceChildren(...data.map(r => { const li = document.createElement("li"), name = document.createElement("span"), secs = document.createElement("b"); name.textContent = (r.won ? "🏆 " : "") + callThem(r.id); secs.textContent = r.late ? "joined late" : `${r.secs.toFixed(1)} s`; li.append(name, secs); return li; }));
    $("#tagWins").textContent = winLine(); cutFilm(); show("tagDone"); if (mine) { confetti = 1.5; [523, 659, 784, 1047].forEach((n, i) => setTimeout(() => beep(n, .25), i * 130)); }
    bots?.stop(); bots = null;
  }
}
// Every frame, and with friends also while paused, because the others keep playing. real = seconds since the last one.
function tagFrame(real, now) {
  hunt = 0; if (!tag.map || (bots && state !== "race")) return;
  const dt = bots ? Math.min(.1, real) : real, all = playersHere(now); tag.step(dt, myId(), all, !!bots);
  if (bots) for (const p of all) p.secs = tag.timeOf(p.id);
  bots?.step(dt, all, tag.it, tag.ready, id => tag.chase(id, all)); if (!tag.on) return;
  if (tag.it === myId()) { hunt = tag.ready ? tag.chase(myId(), all) : 0; if (state === "race" && count <= 0) P.nitro = Math.min(1, P.nitro + dt * .05); return; }
  // A heartbeat that gets quicker as they come closer.
  const it = all.find(p => p.id === tag.it), far = it ? Math.hypot(it.x - P.x, it.z - P.z) : 999;
  if (far < 70 && state === "race" && (beat -= dt) <= 0) { beat = clamp(far / 60, .3, 1); beep(150, .08, .06); }
}
for (const b of ["#mpTag", "#tagGo", "#tagAgain"]) $(b).onclick = startTag;
$("#tagRoam").onclick = () => resume();

/* ---------- drawing each frame ---------- */
// Put a ghost car where its run was at this moment, blended smoothly between the saved points.
function haunt(c, path) {
  const at = Math.max(0, clock - late) * 20, k = Math.floor(at), a = path?.[k], b = path?.[k + 1], f = at - k;
  c.visible = (state === "race" || state === "paused") && count <= 0 && !!b;
  if (!c.visible) return;
  c.position.set(lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f));
  c.rotation.y = a[3] + turnTo(a[3], b[3]) * f;
}
// How steep the ground is under the car, in the direction it points (as an angle, up is positive).
function steep(x, z, sin, cos, i = P.i) {
  if (track.roam) return Math.atan((track.heightAt(x + sin * 1.4, z + cos * 1.4) - track.heightAt(x - sin * 1.4, z - cos * 1.4)) / 2.8);
  const a = track.S[Math.max(0, i - 1)], b = track.S[Math.min(track.n, i + 1)];
  return a.lift > b.lift + 1 ? (i === P.i ? slope : 0) : Math.atan((b.y - a.y) / (2 * STEP)) * (a.t.x * sin + a.t.z * cos);
}
// Rivals' smoke in fast bends, and flames when one is working hard to catch you.
function rivalEffects(dt, live) {
  for (const r of track.roam ? rivals.filter(r => r.car.visible) : rivalsNow()) {
    const near = track.roam ? Math.hypot(r.x - P.x, r.z - P.z) < 120 : Math.abs(r.i - P.i) < 70, u = r.car.userData, hot = near && r.chasing && live && state === "race";
    if (!track.roam) for (const f of u.flames) { f.visible = hot; if (hot) f.scale.set(.85 + Math.random() * .3, .85 + Math.random() * .3, calm ? .8 : .6 + Math.random() * .5); }
    if (!live || !near || r.air || Math.abs(r.slip) < .12 || r.v < 20 || !gfx.settings.particles) continue;
    const h = r.car.rotation.y, s = Math.sin(h), c = Math.cos(h), y = r.car.position.y + .3;
    for (const side of rearWheels) if (Math.random() < dt * 26) fx.puff(r.x - s * 1.32 + c * side, y, r.z - c * 1.32 - s * side, !track.roam && track.S[r.i].patch ? track.biome.dust : 0xf0f2f6, s * r.v * .08, 1.2, c * r.v * .08, .6, 2.3, .6, .36);
  }
}
// Move everything on screen to match the physics. dt = seconds since the last picture.
function draw(dt, now) {
  const speed = Math.hypot(P.vx, P.vz), live = state === "race" || !!film, boosting = P.boost > 0 && live;      // live = the car is on the move
  const sin = Math.sin(P.h), cos = Math.cos(P.h), ud = car.userData;
  car.position.set(P.x, P.y, P.z); car.rotation.y = heading();
  // The body sits on its springs; the wheels stay on the road.
  const soft = calm ? .5 : 1;
  ud.body.rotation.z = clamp(sus.roll, -.15, .15) * soft;
  ud.body.rotation.x = clamp(sus.pitch + (P.air ? -.06 : 0), -.12, .12) * soft;
  ud.body.position.y = clamp(sus.y, -.22, .1) * soft;
  // Barriers you hit tumble away.
  for (const hz of track.hazards) if (hz.fly && hz.hit && state !== "paused") {
    hz.mesh.position.x += hz.fly.x * dt; hz.mesh.position.y += hz.fly.y * dt; hz.mesh.position.z += hz.fly.z * dt;
    hz.fly.y -= 24 * dt; hz.mesh.rotation.x += 9 * dt;
    if (hz.mesh.position.y < -60) hz.fly = null;
  }
  const braking = (keys.brake || P.ease > .25) && state === "race";
  // The tail light brightens under braking.
  ud.brake.emissiveIntensity = braking ? 3.4 : 2; ud.halo.material.opacity = .75; ud.halo.visible = braking;
  // Tilt with the banked road (level while in the air).
  roll = lerp(roll, P.air ? 0 : Math.atan(track.S[P.i].bank), Math.min(1, dt * 10));
  car.rotation.z = roll;
  // Nose up on the way uphill or up a ramp, down on the way back.
  slope = lerp(slope, P.air ? Math.atan(P.vy / Math.max(20, speed)) * .6 : steep(P.x, P.z, sin, cos), Math.min(1, dt * 14)); car.rotation.x = -slope;
  // Flames from the twin exhausts while boosting, flickering.
  for (const f of ud.flames) { f.visible = boosting; if (boosting) f.scale.set(.85 + Math.random() * .3, .85 + Math.random() * .3, calm ? 1 : .75 + Math.random() * .6); }
  // Effects the player switched on, and the wheels turning and steering.
  const { particles, shake: shakes } = gfx.settings, biomeSpray = !!stormHere();
  const indoors = !track.roam && !!track.S[P.i].tunnel;
  // A replay doesn't know the angle of the wheels, so there it is worked out from the steering.
  if (film && film !== "photo") P.wheel = clamp(P.steer * .15 - (P.drifting ? P.lead * .9 : 0), -.6, .6);
  // The handbrake locks the rear wheels, and too much gas spins them.
  for (const w of ud.wheels) { w.spin.rotation.x += speed * dt / .52 * (w.front ? 1 : live && P.hand ? 0 : 1 + (P.spin || 0) * 1.5); if (w.front) w.hub.rotation.y = clamp(P.wheel || 0, -.6, .6); }

  // Skid marks, smoke and sparks while drifting (smoke turns blue, then orange, then pink as
  // the boost charges), dust on loose ground and a thin haze from the exhausts.
  if (live && !P.air && count <= 0) {
    const pushing = !P.drifting && P.wide > .4 && speed > 14, lit = !P.drifting && P.spin > .3 || P.spun > 0;      // the front tyres sliding wide, or the driven ones spinning
    const locked = !P.drifting && keys.brake && speed > 14 && P.longG < -G * .7;                   // hard on the brakes
    const angle = Math.abs(turnTo(P.h, Math.atan2(P.vx, P.vz)));                                    // how far sideways the car is: smoke and marks build up with it
    rearWheels.forEach((side, wheel) => {
      const wx = P.x - sin * 1.32 + cos * side, wz = P.z - cos * 1.32 - sin * side, wy = P.y + Math.sin(roll) * side;
      if ((P.drifting && (P.hand || angle > .06)) || lit || locked) fx.mark(wheel, wx, wy, wz);
      if (!particles) return;
      if (P.drifting) {
        if (Math.random() < dt * 44 * clamp(angle / .3, .1, 1)) fx.puff(wx, wy + .35, wz, P.charge > 2.4 ? 0xff7ab4 : P.charge > 1.7 ? 0xffac55 : P.charge >= TUNE.longDrift ? 0x86d8ff : 0xf4f5f8, -P.vx * .1, 1.4, -P.vz * .1, .7, 2.5, .7, .42);
        if (P.charge >= TUNE.longDrift && Math.random() < dt * 14) fx.spark(wx, wy + .1, wz, P.vx * .55, P.vz * .55);
      } else if (biomeSpray && speed > 16 && !track.S[P.i].tunnel) {        // spray (or snow and dust) thrown up in a storm
        if (Math.random() < dt * speed * .5) fx.puff(wx, wy + .25, wz, track.roam ? track.weather.dust : track.biome.dust, P.vx * .35, 1.6, P.vz * .35, .5, 3, .4, .3);
      } else if (track.S[P.i].patch && speed > 10) {
        if (Math.random() < dt * 25) fx.puff(wx, wy + .3, wz, track.biome.dust, -P.vx * .08, 1, -P.vz * .08);
      } else if ((pushing || lit || locked) && Math.random() < dt * (lit ? 50 : 26)) fx.puff(wx, wy + .25, wz, 0xdfe3ea, P.vx * (lit ? .2 : .6), .7, P.vz * (lit ? .2 : .6), .4, 2.6, lit ? .4 : .26, .34);
    });
    if (particles && !boosting && (keys.gas || auto) && !keys.brake) for (const side of [-.55, .55]) if (Math.random() < dt * 10)
      fx.puff(P.x - sin * 2.45 + cos * side, P.y + .47, P.z - cos * 2.45 - sin * side, 0xaeb5c0, P.vx * .86, .4, P.vz * .86, .24, 1.2, .2, .3);
  }
  if (!P.drifting || P.air || !live) fx.lift();
  // Confetti after a finish.
  if (confetti > 0 && !calm && particles) {
    confetti -= dt;
    for (let i = 0; i < 3; i++) fx.puff(P.x + sin * 12 + (Math.random() - .5) * 14, P.y + 6 + Math.random() * 3, P.z + cos * 12 + (Math.random() - .5) * 14,
      [0xe5453b, 0x3d8bff, 0xf2b824, 0x2fbf71][Math.floor(Math.random() * 4)], (Math.random() - .5) * 4, -3, (Math.random() - .5) * 4, 1.6, -.2);
  }
  fx.update(dt); fx.drift(dt, camera.position, !indoors && !calm && (particles || !!stormHere()), !particles);
  const heard = state === "race" || (film === "watch" && !reel.paused) || film === "live";      // engines and weather can be heard
  stormSound(heard || state === "menu" ? stormHere() : "", indoors);
  if (biomeSpray && !track.roam && particles && live && count <= 0) for (const r of rivalsNow()) if (Math.abs(r.i - P.i) < 45 && Math.random() < dt * 14) {
    const t = track.S[r.i].t; fx.puff(r.x - t.x * 1.6, r.car.position.y + .4, r.z - t.z * 1.6, track.biome.dust, t.x * 14, 1.8, t.z * 14, .55, 3.4, .5, .3);
  }

  if (state !== "paused") rivalEffects(dt, live && count <= 0);

  // Ghosts: your best run on this track, and a friend's if you came from their link.
  haunt(ghost, party ? null : best?.path); if (guest) haunt(guest.car, guest.path);
  if (party) for (const [seat, c] of partyCars) if (state !== "podium") haunt(c, party.runs.find(r => r.seat === seat)?.path);

  // Chase camera: swings round bends a moment after the car does (a spring), widens its view
  // with speed, and shakes on hits.
  const tall = camera.aspect < 1 ? 1.3 : 1, far = view === "Far" ? 1.6 : 1, rush = calm ? 0 : clamp(speed / TUNE.top, 0, 1.2) ** 1.5;
  // Speed is shown by the camera alone: as you go faster it sinks towards the road and closes in while its view widens. The car stays
  // about the same size, and everything beside the road rushes past.
  const dist = (8.4 - rush * 1.5 + (boosting && !calm ? 1 : 0)) * tall * far, rise = 3.35 - rush * .6;
  // In a drift the camera looks halfway between where the nose and the movement point.
  const look = P.spun > 0 ? Math.atan2(P.vx, P.vz) : P.h + (speed > 5 ? turnTo(P.h, Math.atan2(P.vx, P.vz)) * .55 * (P.slack || 0) : 0);
  // Your head has weight too: the car runs away from the camera when you floor it, and the camera catches up when you brake.
  surge = lerp(surge, calm || state !== "race" || P.air ? 0 : clamp(P.longG / G, -1, .8), Math.min(1, dt * 5));
  if (calm || state !== "race") { camYaw = look; camSpin = 0; }
  else for (let left = dt; left > 0; left -= .01) {          // small steps keep the spring steady
    const t = Math.min(.01, left);
    camSpin += (turnTo(camYaw, look) * 200 - camSpin * 24) * t; camYaw += camSpin * t;
  }
  const target = new THREE.Vector3(P.x - Math.sin(camYaw) * (dist + surge * 1.1), P.y + rise * tall * far, P.z - Math.cos(camYaw) * (dist + surge * 1.1));
  camPos.lerp(target, 1 - Math.exp(-11 * dt)); camera.position.copy(camPos);
  // Weighted camera: on springs, it trails behind a slide and follows bumps and landings late.
  const lat = P.vx * cos - P.vz * sin, moving = !calm && state === "race";
  for (let left = dt; left > 0; left -= .01) {
    const t = Math.min(.01, left);
    camSideV += (((moving ? clamp(-lat * .09, -1.7, 1.7) : 0) - camSide) * 55 - camSideV * 11) * t; camSide += camSideV * t;
    // Off a ramp the camera follows lazily, so the car is seen to leave the road and come down again.
    const air = moving && P.air;
    camHV += ((P.y + (moving ? sus.y * 2.2 : 0) - camH) * (air ? 28 : 110) - camHV * (air ? 8 : 15)) * t; camH += camHV * t;
  }
  if (!moving) { camH = P.y; camHV = 0; }
  camera.position.x += Math.cos(camYaw) * camSide; camera.position.z -= Math.sin(camYaw) * camSide;
  camera.position.y = camH + rise * tall * far;
  if (padOn && shakes && shake > felt + .04) rumble(shake * 1.5, 90 + shake * 350);
  felt = shake = Math.max(0, shake - dt * 1.6);
  // Shake: bumps and crashes, boosting, and a rumble that builds near top speed.
  const jitter = shakes ? shake + (boosting ? .06 : 0) + clamp((speed - 42) / 12, 0, 1) * .03 : 0;
  camera.position.x += (Math.random() - .5) * jitter; camera.position.y += (Math.random() - .5) * jitter;
  camera.lookAt(P.x + sin * 6, lerp(P.y, camH, .5) + 1.5, P.z + cos * 6);
  if (view === "Bonnet" && state !== "menu") {             // sit just ahead of the windscreen
    const fx = Math.sin(look), fz = Math.cos(look);
    camera.position.set(P.x + fx * .8, P.y + 1.62, P.z + fz * .8);
    camera.position.x += (Math.random() - .5) * jitter * .4; camera.position.y += (Math.random() - .5) * jitter * .4;
    camera.lookAt(P.x + fx * 14, P.y + 1.1, P.z + fz * 14);
  }
  // The podium and the garage have their own slow circling camera.
  if (state === "podium") podium.film(camera, dt);
  else if (garage) {
    spin += calm ? 0 : dt * .35; const tall = CARS[model].tall > .7 ? 1 : 0, far = (camera.aspect < 1 ? 9.5 : 7.4) + tall * 1.6;      // a bit further back for a tall car
    camera.position.set(P.x + Math.sin(P.h + spin) * far, P.y + 2.3, P.z + Math.cos(P.h + spin) * far); camera.lookAt(P.x, P.y + .75 + tall * .35, P.z);
  }
  // The start screen looks back at the cars waiting on the grid, swaying gently from side to side.
  else if (state === "menu") {
    spin += calm ? 0 : dt * .13; const a = P.h + Math.sin(spin) * .55 - .35, far = camera.aspect < 1 ? 17 : 13;
    camera.position.set(P.x + sin * 3 + Math.sin(a) * far, P.y + 2.6, P.z + cos * 3 + Math.cos(a) * far); camera.lookAt(P.x + sin * 3, P.y + 1.1, P.z + cos * 3);
  }
  beside(film !== "watch" && film !== "live" && ["podium", "menu", "done"].includes(state));
  // Lean a touch into corners, which makes them feel faster.
  lean = lerp(lean, calm || state !== "race" ? 0 : clamp(sus.roll, -.1, .1) * .45, Math.min(1, dt * 6));
  camera.rotateZ(-lean);
  // The view widens as you speed up, which makes it feel faster.
  const fov = calm ? 64 : 62 + rush * 19 + (boosting ? 7 + P.punch * 9 : 0);
  camera.fov = lerp(camera.fov, fov, Math.min(1, dt * (boosting && P.punch > .5 ? 10 : 5))); camera.updateProjectionMatrix();

  if (film) reel.film(P, dt);

  drawFriends(dt, performance.now());
  track.sky.position.set(camera.position.x, 0, camera.position.z); if (!calm && state !== "paused") wind.value += dt;
  gfx.shafts(track.biome.storm || (!track.roam && track.S[P.i].tunnel) || (track.roam && track.weather.kind) ? 0 : track.biome.night ? .35 : track.biome.stars ? .3 : 1, track.biome.sun, sunOf(track.biome));
  if (track.roam) track.frame(P, state === "paused" ? 0 : dt, !!room || !!bots, gfx.settings.level === "low", () => { beep(392, .35, .05); beep(494, .35, .05); }); else track.lights?.frame(P);
  if (track.roam) {                                        // clouds take some of the sun away
    sun.intensity = 3.3 * (track.biome.dim || 1) * track.weather.light;
    const word = track.weather.word(); if (word && state === "race") toast(word);
  }
  for (const r of rivals) if (r.car.visible) pickDetail(r.car, camera);
  for (const c of friendCars.values()) if (c.visible) pickDetail(c, camera);
  // Only draw nearby scenery, and keep the sun (and its shadows) over the car.
  // Scenery far behind, or lost in the haze ahead, is not drawn.
  for (const s of track.slices) s.visible = s.userData.z - P.z > -350 && s.userData.z - P.z < 750;
  // The light comes from behind the camera, so what you look at is lit. At sunset it comes from ahead: dark shapes, long shadows.
  if (track.biome.low) sun.position.set(P.x + 15, P.y + 27, P.z + 46); else sun.position.set(P.x - 38, P.y + 44, P.z - 28);
  sun.target.position.set(P.x, P.y, P.z);

  // Numbers on screen.
  // Time, speed, gear, place and the progress bar.
  $("#time").textContent = marathon ? Math.max(0, marathon.left).toFixed(1) : fmt(clock); $("#clockChip").classList.toggle("hurry", !!marathon && marathon.left < 6);
  const line = tag.on ? tagLine() : track.roam ? track.events.line || track.traffic.line : ""; $("#event").classList.toggle("hot", tag.on && tag.it === myId()); if ($("#event").textContent !== line) $("#event").textContent = line;
  if (splitT > 0 && (splitT -= dt) <= 0) $("#split").textContent = "";
  // The start lights: one more comes on each second, and all turn green at GO. The frame lights
  // up for the moment when pressing the gas gives a flying start.
  const lights = $("#lights"), n = state === "race" && !track.roam && !(marathon?.stage > 1) && clock < .8 ? (count > 0 ? String(3 - Math.ceil(count) + 1) : "go") : "";
  if (lights.dataset.n !== n) lights.dataset.n = n;
  lights.classList.toggle("now", count > 0 && count < .7);
  const kmh = Math.round(speed * 3.6);
  $("#speed").textContent = Math.round(speedNumber(speed * 3.6));
  // The engine as it is now. A replay only knows the speed, so there it is guessed from that.
  const driven = film === "live" ? room?.peers.get(watched)?.car || model : model;
  const motor = film && film !== "photo" ? { ...revs(kmh, CARS[driven].gears), pull: .8, body: driven } : { body: model, gear: P.gear, rpm: P.rpm, pull: P.shift > 0 ? 0 : keys.gas || (auto && !keys.brake) ? 1 : .15 };
  if (count > 0 && state === "race") motor.rpm = keys.gas || (auto && touch && keys.drift) ? .8 + Math.sin(now * .03) * .06 : .12;      // revving on the start line
  motor.mass = CARS[driven].mass;
  $("#gear").textContent = tach.draw(kmh, motor, boosting, dt);
  $("#place").textContent = track.roam ? track.count() : slides ? `${slides.score.toLocaleString("en")} points` : marathon ? `Stage ${marathon.stage}` : knock ? `${ordinal(position())} of ${carsLeft(knock)}` : ordinal(position());
  const last = !!knock && state === "race" && count <= 0 && position() === carsLeft(knock); $("#partsChip").classList.toggle("last", last);
  if (knock && state === "race" && !knock.over) { $("#split").textContent = `${gateAhead(track, P.i) < track.finish ? "Cut" : "Finish"} in ${nearText(Math.max(0, gateAhead(track, P.i) - P.i) * STEP, 10)}`; $("#split").className = last ? "loss" : "gain"; }
  // The chain of a drift run, near the car. It fades while you are not sliding, to show how soon it ends.
  const chain = slides && state === "race" && slides.chain >= 1; $("#chain").hidden = !chain;
  if (chain) { $("#chainPoints").textContent = Math.round(slides.chain).toLocaleString("en"); $("#chainTimes").textContent = `×${times(slides)}`; $("#chain").dataset.n = times(slides); $("#chain").style.opacity = clamp(1.15 - slides.gap / GAP, .25, 1); }
  if (slides && state === "race") { const to = [...DRIFT_MEDALS].reverse().find(([, n]) => n > slides.score); $("#split").textContent = to ? `${to[0]} ${to[1].toLocaleString("en")}` : "Gold!"; $("#split").className = to ? "" : "gain"; }
  if ((gapWait -= dt) <= 0) { gapWait = .2; $("#gap").textContent = state === "race" && count <= 0 && !track.roam ? gapText() : ""; }
  $("#progress").style.width = clamp((P.i - track.start) / (track.finish - track.start), 0, 1) * 100 + "%";
  // The drift gauge: too little angle on the left, good in the middle, about to spin on the right.
  const gauge = P.drifting && live && state === "race"; $("#slant").classList.toggle("on", gauge);
  if (gauge) { const angle = Math.abs(P.lead); $("#slantAt").style.left = clamp(angle / SPUN, 0, 1) * 100 + "%"; $("#slant").dataset.now = angle < GOOD[0] ? "little" : angle < GOOD[1] ? "good" : "much"; }
  // The NITRO tank, and how to use it once there is enough for a press.
  const ready = P.nitro >= SHOT - .001 && state === "race" && count <= 0;
  $("#charge").style.width = P.nitro * 100 + "%";
  $("#meter").classList.toggle("ready", ready); $("#tNitro").classList.toggle("ready", ready);
  const hint = ready ? (touch ? "NITRO READY" : padOn ? "NITRO · PRESS RB" : `NITRO · PRESS ${keyNames("nitro")[0].toUpperCase()}`) : "NITRO";
  if ($("#meterName").textContent !== hint) $("#meterName").textContent = hint;
  $("#rush").classList.toggle("on", boosting && !calm);
  // Pace notes: read the bends coming up (further ahead the faster you go) and call them out.
  let bend = 0, sharp = false;
  const reach = clamp(Math.round(speed * 1.8 / STEP), 25, 70);
  for (let i = P.i + 8; i < Math.min(track.n, P.i + reach); i++) {
    // Every sharp bend is called, and a wider one only when you are nearly too fast for it.
    const c = Math.abs(track.S[i].curve); if (c > .016 || (!track.roam && c > .011 && speed > (called ? .8 : .92) * Math.sqrt(G * (track.biome.slick || 1) / c))) { bend = Math.sign(track.S[i].curve); break; }
  }
  if (bend) for (let i = P.i + 8; i < Math.min(track.n, P.i + reach + 12) && !sharp; i++) { const c = track.S[i].curve * bend; if (c < -.008) break; sharp = c > .016; }
  if (state !== "race" || count > 0) bend = 0;
  // Coming in too fast for it? Then the call also says to brake.
  let fast = false;
  if (bend && !track.roam) for (let i = P.i + 3; i < Math.min(track.n - 6, P.i + reach) && !fast; i += 2) {
    const tight = Math.abs(track.S[i].curve + track.S[i + 2].curve + track.S[i + 4].curve) / 3, safe = Math.sqrt(G * 1.05 * (track.biome.slick || 1) / Math.max(tight, 1e-4));
    fast = speed > (warned ? .98 : 1.06) * Math.sqrt(safe * safe + 2 * 17 * (i - P.i) * STEP);
  }
  // A call stays for a moment, so the words never flicker. Only a harder call may cut in.
  callT -= dt; const harder = (fast && !warned) || (sharp && !sharply) || (bend && !called); if (callT > 0 && !harder && state === "race") { bend = called; fast = warned; sharp = sharply; }
  if (bend !== called || fast !== warned || sharp !== sharply) {
    callT = .6;
    if (bend && bend !== called) beep(bend > 0 ? 700 : 760, .07, .045); else if (fast) beep(520, .12, .06);
    warned = fast; $("#turn").classList.toggle("brake", fast);
    called = bend; sharply = sharp; const way = (sharp ? "SHARP " : "") + (bend > 0 ? "LEFT" : "RIGHT"); $("#turn").textContent = bend ? (fast ? "BRAKE! " : "") + (bend > 0 ? "◀ " + way : way + " ▶") : "";
  }
  if (state === "race" && !lesson) coach.update({ counting: count > 0, bend, fast, speed, drifting: P.drifting, wide: Math.abs(P.lead) > GOOD[1] + .05, ready: P.charge >= TUNE.longDrift, nitro: ready }); else coach.hide();
  map.draw(P, room ? friendsHere().map(f => ({ x: f.p[0], z: f.p[2], hot: tag.it === f.id, paint: parseInt(RIBBON[f.paint].slice(1), 16) })) : party ? [...partyCars].filter(([, c]) => c.visible).map(([seat, c]) => ({ x: c.position.x, z: c.position.z, paint: parseInt(RIBBON[seat].slice(1), 16) })) : bots ? bots.all.map(b => ({ x: b.x, z: b.z, paint: b.rival.paint, hot: tag.it === b.id })) : track.roam ? track.traffic.dots : rivals, PAINTS[party ? seatNow(party) || paint : paint]);
  // How loud the tyres squeal: more the further sideways the car is.
  // Before they let go they already sing a little: when they spin, push wide or brake at their limit.
  const singing = Math.max(P.spin * .6, speed > 12 ? P.wide * .45 : 0, keys.brake && speed > 10 && P.longG < -G * .7 ? .3 : 0, clamp((Math.abs(P.latG) / G - .82) * 1.6, 0, .28));
  const slide = P.air || (state !== "race" && !film) ? 0 : P.drifting ? clamp(.12 + Math.abs(turnTo(P.h, Math.atan2(P.vx, P.vz))) * 1.8, 0, 1) : film ? 0 : singing * (track.S[P.i].patch ? .3 : 1);
  engineSound(heard, speed, slide, boosting, state === "race" && P.scrape > 0, motor, { loose: !!track.S?.[P.i]?.patch && !track.roam, wet: stormHere() === "rain" || !!track.wet, air: P.air });
  hearOthers(heard && count <= 0, dt, sin, cos);
  score();
}
// The engines of the three closest rivals or friends, louder as they come near and from the side they are on.
function hearOthers(on, dt, sin, cos) {
  if (!on) return otherEngines([]);
  const others = room ? [...friendCars].filter(([id, c]) => c.visible && id !== watched).map(([, c]) => c).map(c => ({ who: c, x: c.position.x, z: c.position.z, v: Math.hypot(P.vx, P.vz) })) : bots ? bots.all : track.roam ? track.traffic.heard : rivals.filter(r => r.car.visible);
  const near = []; for (const c of others) { const far = Math.hypot(c.x - P.x, c.z - P.z); if (far < 50) near.push({ c, far }); }
  // side = their left or right as you see it from behind your car (your right is towards -cos, +sin).
  otherEngines(near.sort((a, b) => a.far - b.far).slice(0, 3).map(({ c, far }) => ({ who: c.who || c, far, side: ((c.z - P.z) * sin - (c.x - P.x) * cos) / Math.max(4, far), speed: c.v || 0, body: c.body || c.rival?.body })), dt);
}
// How exciting the music should be: calm in menus, building up through a race, and loudest on
// nitro, in a long drift and on the way to the finish.
let heat = 0;
function score() {
  const far = track.roam ? .3 : clamp((P.i - track.start) / (track.finish - track.start), 0, 1);
  const want = state === "podium" ? .9 : state === "paused" ? heat : state !== "race" ? 0 : count > 0 ? .2 : P.boost > 0 || P.charge > 1 ? 1 : far > .8 ? .9 : .4 + far * .4;
  heat += (want - heat) * (want > heat ? .05 : .01);
  playMusic(track.roam ? track.placeAt(P) : track.biomeName, track.id, heat, state === "paused");
}

/* ---------- menus and buttons ---------- */
// Open one menu screen (or none, for driving).
function show(id) {
  document.querySelectorAll(".screen").forEach(e => e.classList.toggle("on", e.id === id));
  // Move keyboard and screen-reader focus to the screen that just opened.
  const heading = id && $(`#${id} h1, #${id} h2`);
  if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  document.body.classList.toggle("racing", id === null);
  if ((id === "garage") !== garage) openGarage(id === "garage");
  if (id === "title" && track) titleLines();
}
// The title screen's best time, medals, streak and challenge message.
function titleLines() {
  const b = store.get(bestKey(track.id)), theirs = challenge?.id === track.id;
  const medal = b && rivals.find(r => b.time <= r.finishTime)?.medal;
  const place = BIOMES[track.biomeName];
  $("#trackName").textContent = `${place.emoji} ${track.id === today() ? "Today: " : ""}${track.name}, ${place.label}${extrasOf(track)}${STYLES[track.layout] ? `, ${STYLES[track.layout].label}` : ""}`;
  $("#bestLine").textContent = b ? `Your best on this track: ${fmt(b.time)}${medal ? `, ${medal.toLowerCase()} medal` : ""}` : "Beat these times to win a medal.";
  $("#titleMedals").replaceChildren(...rivals.map(r => medalBox(r, b && b.time <= r.finishTime, `${r.medal}\n${fmt(r.finishTime)}`)));
  const days = streak();
  $("#streakLine").textContent = days > 1 ? `${days} days in a row on the daily track` : "";
  $("#challenge").hidden = !theirs;
  if (theirs) $("#challenge").textContent = `You've been challenged: beat ${fmt(challenge.time)} on this track.${challenge.ghost ? " Their ghost will race you." : ""}`;
  $("#daily").textContent = theirs ? "Race the challenge" : "Race today's track";
  $("#lessonOpen").hidden = theirs || total("races") > 0 || !!store.get("lesson");       // only for people who have not raced yet
  $("#toToday").hidden = !theirs || track.id === today();
  // On a first visit the medal times would only be in the way of "race" and "lesson".
  $("#titleMedals").hidden = $("#bestLine").hidden = !$("#lessonOpen").hidden;
}
// Back to the title screen, with the track sitting behind the menu. Pause and resume below.
function goMenu() { stopTag(); cutFilm(); saveCounts(); state = "menu"; cup = null; marathon = knock = slides = null; warnings.hide(); endParty(); setLesson(false); podium.hide(); load(challenge?.id || today()); place(track.start - 3); clock = 0; fx.clear(); lineUp(rivals, track); resetHazards(); confetti = 0; show("title"); }
const pause = () => { if (state !== "race") return; saveCounts(); state = "paused"; for (const k in keys) keys[k] = false; $("#tagGo").hidden = !track.roam || (tag.on && !!room); $("#pausePick").hidden = !room; $("#tagGo").textContent = tag.on ? "New game of tag" : "Play tag"; $("#restart").hidden = tag.on; $("#events").classList.toggle("off", tag.on); show("pause"); };   // (false counts as 0 for "axis")
const resume = () => { if (state === "paused") { state = "race"; show(null); } };

// Put the game's name in the browser tab and on screen.
document.title = `${CONFIG.gameName}: Free Daily 3D Racing Game`;
document.querySelectorAll("[data-name]").forEach(e => e.textContent = CONFIG.gameName);
// Car colour buttons on the title screen. Prize colours can be pressed before they are won, to say how.
const showPaints = () => $("#paints").replaceChildren(...Object.entries(PAINTS).map(([name, colour]) => {
  const b = document.createElement("button"), own = ownPaint(name);
  b.type = "button"; b.className = "swatch" + (own ? "" : " locked"); b.ariaLabel = `${name} car${own ? "" : ` (locked)`}`; b.title = name;
  b.ariaPressed = String(name === paint); b.style.background = "#" + colour.toString(16).padStart(6, "0");
  b.onclick = () => {
    wear(colour);                                     // a locked colour is only shown until the garage closes
    $("#paintNote").textContent = own ? "" : `Win the ${cupFor(name).name} to unlock ${name} paint.`; if (!own) return;
    paint = name; store.set("paint", name); room?.change({ paint: name });
    for (const s of $("#paints").children) s.ariaPressed = String(s === b);
  };
  return b;
}));
showPaints();
// The patterns, and the colour each one is painted in. Locked ones can be looked at too.
const showPatterns = () => {
  const won = badgeCount();
  $("#patterns").replaceChildren(...Object.entries(PATTERNS).map(([name, { need }]) => {
    const b = document.createElement("button"), own = won >= need;
    b.type = "button"; b.className = "carpick" + (own ? "" : " locked"); b.textContent = own ? name : `🔒 ${name}`; b.ariaPressed = String(name === pattern);
    b.onclick = () => {
      wear(undefined, name); $("#patternNote").textContent = own ? "" : `${name} needs ${need} badges. You have ${won}. The record book lists them.`; if (!own) return;
      pattern = name; store.set("pattern", name); room?.change({ pattern }); $("#seconds").hidden = name === "Plain";
      for (const s of $("#patterns").children) s.ariaPressed = String(s === b);
    };
    return b;
  }));
  $("#seconds").hidden = pattern === "Plain";
  $("#seconds").replaceChildren(...Object.entries(PAINTS).filter(([name]) => ownPaint(name)).map(([name, colour]) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "swatch"; b.ariaLabel = `${name} pattern`; b.title = name; b.ariaPressed = String(name === second); b.style.background = "#" + colour.toString(16).padStart(6, "0");
    b.onclick = () => { second = name; store.set("second", name); wear(); room?.change({ second }); for (const s of $("#seconds").children) s.ariaPressed = String(s === b); };
    return b;
  }));
};
// Wheel colours, bought with the stars from daily goals (nothing is spent: enough stars is enough).
let rims = RIMS[store.get("rims")] && stars() >= RIMS[store.get("rims")][1] ? store.get("rims") : "Chrome";
// Put a wheel colour on your car.
const wearRims = name => { if (name !== "Chrome" || car.userData.rimSkin) paintRims(car, RIMS[name][0]); };
// The buttons for wheel colours. Those that cost stars you don't have yet are locked.
const showRims = () => $("#rims").replaceChildren(...Object.entries(RIMS).map(([name, [colour, need]]) => {
  const b = document.createElement("button"), own = stars() >= need;
  b.type = "button"; b.className = "swatch rim" + (own ? "" : " locked"); b.ariaLabel = `${name} wheels${own ? "" : ` (locked, ${need} stars)`}`; b.title = name;
  b.ariaPressed = String(name === rims); b.style.background = "#" + colour.toString(16).padStart(6, "0");
  b.onclick = () => {
    wearRims(name); $("#rimNote").textContent = own ? "" : `${name} wheels need ${need} stars. You have ${stars()}. Daily goals and the Cup of the Week earn them.`; if (!own) return;
    rims = name; store.set("rims", name); room?.change({ rims }); for (const s of $("#rims").children) s.ariaPressed = String(s === b);
  };
  return b;
}));
wearRims(rims);
// The car buttons. Locked ones can still be pressed, to say how to get them.
function showCars() {
  $("#cars").replaceChildren(...Object.entries(CARS).map(([name, spec]) => {
    const b = document.createElement("button"), open = unlocked(name);
    b.type = "button"; b.className = "carpick" + (open ? "" : " locked");
    b.textContent = open ? name : `🔒 ${name}`; b.ariaPressed = String(name === model);
    b.onclick = () => {
      if (!open) { body(name); stats(name); $("#carNote").textContent = howToUnlock(name); return; }
      useCar(name); showCars(); $("#cars [aria-pressed=true]").focus();
    };
    return b;
  }));
  stats(model);
}
// What the car on show is like: a line about it, and bars from 0 to 10.
function stats(name) {
  const c = CARS[name]; $("#carNote").textContent = c.about;
  $("#carStats").replaceChildren(...[[`Weight: ${weightText(c.mass)}`, c.mass / 270], ["Speed", 6 + c.top], ["Pull", (c.power - 330) / 13], ["Grip", 5 + (c.grip - 1) * 40], ["Quick to turn", 10 - (c.lazy - .75) * 13], ["Dirt, sand, ice", 5 + (c.loose - 1) * 11]].map(([word, v]) => {
    const row = document.createElement("label"), bar = document.createElement("meter");
    bar.min = 0; bar.max = 10; bar.value = v; row.append(word, bar); return row;
  }));
}
// The garage: rivals step aside and the camera circles your car. A locked car can be looked at,
// and your own comes back when the garage closes.
let garage = false, spin = 0;
// Go into or out of the garage: the rivals leave and the camera circles your car.
function openGarage(on) {
  garage = on; spin = .6;
  for (const r of rivals) r.car.visible = !on && !track?.roam && !room && !party;
  if (on) { showCars(); showRims(); showPatterns(); $("#paintNote").textContent = $("#rimNote").textContent = $("#patternNote").textContent = ""; } else { body(model); wear(); wearRims(rims); }
}
// The camera walks round a spot, and the picture slides over so the menu panel does not cover it.
function beside(on) {
  if (!on) { if (camera.view?.enabled) camera.clearViewOffset(); return; }
  const w = innerWidth, h = innerHeight, p = $(".screen.side.on .panel")?.getBoundingClientRect(); if (!p || (w <= h && p.top < h * .25)) return beside(false);
  if (w > h) camera.setViewOffset(w, h, w / 2 - (p.right + w) / 2, 0, w, h); else camera.setViewOffset(w, h, 0, h / 2 - p.top / 2, w, h);
}
// Pick a car to drive, and tell friends about it.
function useCar(name) {
  body(name); if (name === model) return;
  model = name; store.set("car", name); room?.change({ car: name });
}
// Swap the car on screen for another body, keeping its place and colour.
let shownBody = model;
// Show another car in the garage. (It is only yours to race if it is unlocked.)
function body(name) {
  if (name === shownBody) return;
  shownBody = name; const old = car;
  car = makeCar(PAINTS[paint], false, name); car.position.copy(old.position); car.rotation.copy(old.rotation);   // (the order the turns are made in is copied too)
  wear(); wearRims(rims);
  scene.remove(old); scene.add(car); if (shownEnv) shine(car, shownEnv);
  old.userData.skin.dispose(); old.userData.brake.dispose(); old.userData.rimSkin?.dispose();
}
// Camera views: behind the car, further back, or from the bonnet.
const VIEWS = ["Chase", "Far", "Bonnet"];
// The camera you drive with, its button, and switching to the next one.
let view = VIEWS.includes(store.get("view")) ? store.get("view") : "Chase";
const viewLabel = () => { $("#view").textContent = `Camera: ${view}`; };
function nextView() { view = VIEWS[(VIEWS.indexOf(view) + 1) % VIEWS.length]; store.set("view", view); viewLabel(); if (state === "race") say(`${view} camera`, .8); }
$("#view").onclick = nextView; viewLabel();
// What each menu button does.
$("#daily").onclick = () => start(challenge?.id || today());
// Day or night for the open maps.
const showTime = () => { $("#byDay").ariaPressed = String(!nightOn); $("#byNight").ariaPressed = String(nightOn); };
for (const [button, dark] of [["#byDay", false], ["#byNight", true]]) $(button).onclick = () => { nightOn = dark; store.set("night", dark); showTime(); };
$("#fickle").checked = fickle; $("#fickle").onchange = e => { fickle = e.target.checked; store.set("weather", fickle); };
showTime();
// Both maps can be explored, or used for a game of tag (against the computer, or with the room you are in).
let tagNext = false;
const MAP_NOTES = [$("#mapNote").textContent, 'One car is "it" and has to touch another. After two minutes, whoever was it for the shortest time wins. Alone you play the three rivals, in a private room you play your friends.'];
// The screen for choosing an open map is used for exploring and for tag. This switches between the two.
const mapsFor = yes => { tagNext = yes; $("#toExplore").ariaPressed = String(!yes); $("#toTag").ariaPressed = String(yes); $("#mapNote").textContent = MAP_NOTES[+yes]; };
for (const [button, yes] of [["#toExplore", false], ["#toTag", true], ["#mpRoam", false], ["#mpTag", true]]) $(button).onclick = () => { mapsFor(yes); if (button.startsWith("#mp")) show("maps"); };
for (const [button, id] of [["#roam", "roam"], ["#isles", "roam-isles"], ["#frontier", "roam-frontier"], ["#lakeside", "roam-lake"]]) $(button).onclick = () => tagNext ? startTag(id) : together(id);
for (const b of ["#tourOpen", "#mpRace", "#nextPick", "#pausePick"]) $(b).onclick = () => { showTour(); show("tour"); };
$("#quickAny").onclick = () => { let id; do id = `tour-${1 + Math.floor(Math.random() * TOUR.length)}${version()}`; while (id === track.id); together(id); };
$("#quickToday").onclick = () => together(today());
$("#podDone").onclick = () => { goMenu(); showCups(); show("cups"); };
$("#garageOpen").onclick = () => show("garage");
$("#endlessOpen").onclick = () => {
  const km = total("marathonKm"), won = total("knockRounds"); show("endless");
  $("#endlessBest").textContent = [km && `Your longest marathon is ${farText(km, 2)}.`, won && `Your best knockout is ${won} ${won === 1 ? "round" : "rounds"}.`].filter(Boolean).join(" ");
};
$("#cupsOpen").onclick = () => { showCups(); show("cups"); };
$("#cupLevel").append(...Object.keys(LEVELS).map(l => new Option(l, l))); $("#cupLevel").onchange = e => store.set("cupLevel", e.target.value);
// The record book: today's goals, totals, badges and your best run on every track.
$("#recordsOpen").onclick = () => { showRecords(); show("records"); };
// Fill the Goals screen: today's goals, badges, totals and your best runs.
function showRecords() {
  // Small helpers: an element with text in it, a bar that fills up, and a time in words.
  const el = (tag, text, cls = "") => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
  const bar = (have, n, name) => { const m = document.createElement("progress"); m.max = n; m.value = have; m.ariaLabel = name; return m; };
  $("#starCount").textContent = `You have ${stars()} star${stars() === 1 ? "" : "s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`;
  $("#goalList").replaceChildren(...goals().map(g => { const li = el("li", `${g.done ? "⭐" : "☆"} ${g.text} `); li.append(el("small", g.done ? "Done" : g.far), bar(g.have, g.n, g.text)); return li; }));
  // Seconds as "40 s", "12 min" or "1.5 h".
  const mins = t => t < 60 ? `${t.toFixed(0)} s` : t < 3600 ? `${Math.floor(t / 60)} min` : `${(t / 3600).toFixed(1)} h`;
  $("#totals").replaceChildren(...[["Races", total("races")], ["First places", total("wins")], ["Distance", farText(total("km"), total("km") < 10 ? 1 : 0)], ["Time driving", mins(total("secs"))], ["Top speed", speedText(total("top"))],
    ["Longest drift", `${total("longDrift").toFixed(1)} s`], ["Longest jump", `${total("longAir").toFixed(1)} s`], ["Near misses", total("near")], ["Rivals passed", total("passed")], ["Things knocked over", total("smash")], ["Strikes", total("strike")], ["Longest marathon", farText(total("marathonKm"))], ["Best knockout", total("knockRounds")], ["Best drift run", total("driftScore").toLocaleString("en")]].map(([k, v]) => { const li = el("li", ""); li.append(el("b", v), el("small", k)); return li; }));
  const got = badges(); $("#badgeCount").textContent = `Badges: ${got.filter(b => b.won).length} of ${got.length}`;
  $("#badges").replaceChildren(...got.map(b => { const li = el("li", "", b.won ? "won" : ""); li.append(el("i", b.icon), el("b", b.name), el("small", b.how + (b.won ? "" : b.far)), el("small", b.won ? "Earned" : "Not yet", "sr")); return li; }));
  // Best runs: the permanent tracks in order, then the daily ones, newest first.
  const ids = store.names().filter(k => /^best7\.(tour-|\d{4}-)/.test(k)).map(k => k.slice(6)), won = tourMedals();
  const order = [...ids.filter(id => id[0] === "t").sort((a, b) => parseInt(a.slice(5)) - parseInt(b.slice(5)) || a.length - b.length), ...ids.filter(id => id[0] !== "t").sort().reverse().slice(0, 14)];
  $("#bestNone").hidden = !!order.length;
  $("#bestRuns").replaceChildren(...order.map(id => {
    const b = store.get(bestKey(id)), d = describe(id), li = el("li", ""), name = `${d.name}${extrasOf({ mirror: d.mirror, biome: lookOf(d) })}`;
    li.append(el("span", `${BIOMES[d.place].emoji} ${name}${id[0] === "t" ? "" : ` (${id})`}`), el("b", `${won[id] ? PACE[medalName(won[id])] + " " : ""}${fmt(b.time)}`));
    const race = el("button", "Race"); race.ariaLabel = `Race ${name}`; race.onclick = () => start(id); li.append(race);
    if (b.path) { const w = el("button", "Watch"); w.ariaLabel = `Watch ${name}`; w.onclick = () => { load(id); place(track.start); openFilm("watch", { path: b.path, time: b.time }); }; li.append(w); }
    return li;
  }));
}
// The Tracks screen: a card for each permanent track, with its shape, your medal and your time.
// The two switches at the top change every track to its mirrored or stormy version, each with its own times.
let mirrored = false, weather = "", sliding = false;     // weather: "s" for storms, "n" for night. sliding = drive them for drift points
const version = () => (mirrored ? "m" : "") + weather;
$("#tourMirror").onclick = () => { mirrored = !mirrored; showTour(); };
$("#tourDrift").onclick = () => { sliding = !sliding; showTour(); };
$("#slideGo").onclick = $("#overTracks").onclick = () => { if (room) leaveRoom(); sliding = true; showTour(); show("tour"); };
for (const [button, s] of [["#tourNight", "n"], ["#tourStorm", "s"]]) $(button).onclick = () => { weather = weather === s ? "" : s; showTour(); };
// Fill the list of the 20 tracks, with medals and little maps, in the chosen weather.
function showTour() {
  if (room) sliding = false;
  $("#tourTitle").textContent = room ? "Pick a track for everyone" : "All tracks"; $("#tourQuick").hidden = !room;
  $("#tourDrift").hidden = !!room; $("#tourDrift").ariaPressed = String(sliding);
  const scores = driftBests(), all = sliding ? Object.fromEntries(Object.entries(scores).map(([id, s]) => [id, rankOf(driftMedal(s))])) : tourMedals(), won = Object.fromEntries(TOUR.map((_, k) => `tour-${k + 1}${version()}`).filter(id => all[id]).map(id => [id, all[id]]));
  $("#tourMirror").ariaPressed = String(mirrored); $("#tourNight").ariaPressed = String(weather === "n"); $("#tourStorm").ariaPressed = String(weather === "s");
  $("#tourCount").textContent = `Medals on ${Object.keys(won).length} of ${TOUR.length} tracks, ${Object.values(won).filter(r => r === 3).length} of them gold.${sliding ? ` Drive alone and slide for points: ${[...DRIFT_MEDALS].reverse().map(([name, n]) => `${name.toLowerCase()} ${n.toLocaleString("en")}`).join(", ")}.` : ""}`;
  if (room) $("#tourCount").textContent = stillRacing().length ? "It starts when everyone has finished this race." : "Press a track and everyone starts together.";
  // With friends, the tracks you built are in the list too.
  const built = room ? builder.made().map(id => { const d = describe(id); return [`${d.name}, built by you`, d.place, id]; }) : [];
  $("#tourList").replaceChildren(...[...TOUR.map(([name, place], k) => [name, place, `tour-${k + 1}${version()}`]), ...built].map(([name, place, id], k) => {
    const b = document.createElement("button"), best = store.get(bestKey(id)), medal = medalName(won[id]);
    const pic = document.createElement("canvas"), text = document.createElement("span"), info = document.createElement("small");
    pic.width = pic.height = 96; pic.ariaHidden = "true"; setTimeout(() => pic.isConnected && sketch(pic, id), 12 * (k >> 1));      // two at a time, so the list opens at once
    text.textContent = `${lookOf({ place, storm: weather === "s" }).emoji} ${name}`; info.textContent = sliding ? (scores[id] ? `${medal ? PACE[medal] + " " : ""}${scores[id].toLocaleString("en")}` : "No score yet") : best ? `${medal ? PACE[medal] + " " : ""}${fmt(best.time)}` : "Not raced yet";
    b.type = "button"; b.className = "trackpick"; b.append(pic, text, " ", info);
    b.ariaLabel = `${text.textContent} ${info.textContent}, ${BIOMES[place].label}${medal ? `, ${medal.toLowerCase()} medal` : ""}`;   // starts with the words on the button, for voice control
    b.onclick = () => { if (sliding) return startSlides(id); slides = null; together(id); };
    return b;
  }));
}
// Draw the shape of a road, start at the bottom, fitted to a small picture.
function sketch(pic, id) {
  const pts = routeOf(id), g = pic.getContext("2d"), xs = pts.map(p => p.x), zs = pts.map(p => p.z), W = pic.width, pad = 9;
  const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)], k = (W - pad * 2) / Math.max(x1 - x0, z1 - z0);
  // From a place in the world to a place on the little map.
  const X = p => W / 2 - (p.x - (x0 + x1) / 2) * k, Y = p => W / 2 - (p.z - (z0 + z1) / 2) * k;
  g.lineJoin = g.lineCap = "round";
  for (const [w, c] of [[9, "rgba(8,11,20,.75)"], [4, "#ffffff"]]) {
    g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(X(pts[0]), Y(pts[0]));
    for (let i = 1; i < pts.length - 1; i++) g.quadraticCurveTo(X(pts[i]), Y(pts[i]), (X(pts[i]) + X(pts[i + 1])) / 2, (Y(pts[i]) + Y(pts[i + 1])) / 2);
    g.stroke();
  }
  g.fillStyle = "#ffd21f"; g.fillRect(X(pts.at(-1)) - 5, Y(pts.at(-1)) - 5, 10, 10);     // finish
}
// Building a track (src/builder.js).
const builder = makeBuilder({ race: id => together(id), best: id => { const b = store.get(bestKey(id)); return b ? fmt(b.time) : ""; } });
$("#buildOpen").onclick = () => { builder.refresh(); show("build"); };
$("#rebuild").onclick = () => { const { id } = track; goMenu(); builder.edit(id); show("build"); };
$("#mpOpen").onclick = () => { if (adminOn) return toast(ALONE); show("mp"); roomScreen(""); roomScreen(); };
$("#mpLock").onchange = e => room?.lock(e.target.checked);
$("#mpCar").onclick = () => show("garage");
// The age question for playing with friends.
$("#ageMonth").append(...["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map((name, i) => new Option(name, i + 1)));
$("#ageGo").onclick = () => {
  const month = +$("#ageMonth").value, year = +$("#ageYear").value, now = new Date();
  if (!month || !Number.isInteger(year) || year < 1900 || year > now.getFullYear()) { $("#mpNote").textContent = "Choose a month and type a four-digit year."; return; }
  // Whole years old, counting a birthday as reached only once its month is over (the careful way).
  const age = now.getFullYear() - year - (now.getMonth() + 1 > month ? 0 : 1);
  store.set("mpAge", age >= 13);                          // the date itself is not kept or sent
  $("#ageYear").value = ""; $("#ageMonth").value = "";
  $("#mpNote").textContent = ""; roomScreen();
  $("#mp h2").focus();
};
// Room buttons: create, join, leave, copy the invite, and start for everyone.
$("#mpCreate").onclick = () => enterRoom(newCode());
// Join with what was typed: a code, or a whole link.
const joinTyped = () => { const code = readCode($("#mpCode").value); if (code) enterRoom(code); else $("#mpNote").textContent = "That code doesn't look right. It has 6 letters and numbers."; };
$("#mpJoin").onclick = joinTyped;
$("#mpCode").onkeydown = e => { if (e.key === "Enter") joinTyped(); };
$("#mpLeave").onclick = leaveRoom;
$("#mpFollow").onclick = () => { const f = room && [...room.peers.values()].find(f => f.k); if (f) start(f.k); };
// The ready-made messages, on the room screen and after a race. A short wait stops a flood of them.
const LOBBY = [0, 5, 6, 7], AFTER = [1, 2, 3, 4, 6];          // which lines are offered in the room, and after a race
for (const row of document.querySelectorAll(".lines")) row.append(...(row.closest("#mp") ? LOBBY : AFTER).map(n => {
  const text = LINES[n];
  const b = document.createElement("button"); b.type = "button"; b.textContent = text;
  b.onclick = () => { if (!room) return; room.say(n); toast(`You said: ${text}`); for (const o of document.querySelectorAll(".lines button")) o.disabled = true; setTimeout(() => { for (const o of document.querySelectorAll(".lines button")) o.disabled = false; b.focus(); }, 1200); };
  return b;
}));
$("#mpCopy").onclick = async () => {
  // Opened from a folder on your computer there is no web address to share, and the file's
  // path could give away your user name, so only the code is copied.
  const web = location.protocol.startsWith("http"), link = web ? `${location.origin}${location.pathname}#room=${room.code}` : room.code;
  try { await navigator.clipboard.writeText(link); $("#mpNote").textContent = web ? "Invite link copied." : "Room code copied."; } catch { $("#mpNote").textContent = link; }
};
addEventListener("pagehide", () => { saveCounts(); room?.leave(); });
// Race buttons: today's track, a random practice track, again, resume and share.
$("#toToday").onclick = () => { challenge = null; goMenu(); };
for (const b of document.querySelectorAll("[data-lesson]")) b.onclick = () => start("lesson");
$("#taughtRace").onclick = () => start(today());
$("#random").onclick = () => start("practice-" + Math.random().toString(36).slice(2, 10));
// "Race again" (for everyone, when playing with friends), or in a cup the next race and then the podium.
const goOn = () => marathon ? startMarathon() : knock ? (knock.won ? start(nextRound(knock).id) : startKnockout()) : party ? partyGo() : !cup ? together(track.id) : cupOver(cup) ? toPodium() : start(cupTrack(cup));
$("#again").onclick = goOn;
$("#marathonGo").onclick = () => startMarathon(); $("#knockGo").onclick = () => startKnockout(); $("#overAgain").onclick = goOn;
$("#overShare").onclick = e => send(e.currentTarget, lastShare);
$("#turnGo").onclick = () => partyGo();
$("#partyGo").onclick = () => startParty(+$("#partySize").value, +$("#partyRaces").value);
$("#restart").onclick = () => party ? turnOver(null) : marathon ? startMarathon() : knock ? startKnockout() : start(track.id);
$("#resume").onclick = resume;
// Share a text with the device's own menu, or copy it. The button says how it went.
async function send(btn, text) {
  // Phones have their own share menu; elsewhere the text is copied.
  if (touch && navigator.share) { try { await navigator.share({ text }); } catch { /* closed without sharing */ } return; }
  try { await navigator.clipboard.writeText(text); btn.textContent = "Copied"; }
  catch { $("#resNote").textContent = text; }
}
// The replay and photo buttons.
$("#watch").onclick = () => {
  if (room) { const first = toWatch().sort((a, b) => b.p[6] - a.p[6])[0]; if (first) spectate(first.id); return; }      // the one in front
  reel.paused = false; openFilm("watch");
};
$("#filmNext").onclick = () => { const all = toWatch(), to = all[(all.findIndex(f => f.id === watched) + 1) % all.length]; if (to) spectate(to.id); };
// The list of events in this open map. "Go" puts you a short drive away from the start of one.
$("#events").onclick = () => { showEvents(); show("eventList"); };
$("#eventsBack").onclick = () => show("pause");
// Fill the list of events in this open map, with your best in each.
function showEvents() {
  $("#eventRows").replaceChildren(...track.events.table().map(e => {
    const li = document.createElement("li"), text = document.createElement("span"), best = document.createElement("b"), small = document.createElement("small"), go = document.createElement("button");
    text.textContent = `${e.icon} ${e.name}`; small.textContent = `${e.word}. ${e.want}`; text.append(small); best.textContent = e.best ? `${["", "🥉", "🥈", "🥇"][e.medal]} ${e.best}` : "";
    go.textContent = "Go"; go.ariaLabel = `Go to ${e.name}`; go.onclick = () => { putAt(e.x, e.z, e.h); resume(); say(e.name, 1.6); };
    li.append(text, best, go); return li;
  }));
}
$("#photo").onclick = () => { reel.shot = "Free"; reel.free.yaw = P.h + 2.6; openFilm("photo"); };
$("#filmBack").onclick = closeFilm;
$("#filmPlay").onclick = () => { reel.paused = !reel.paused; filmLabels(); };
$("#filmSpeed").onclick = () => { reel.speed = { 1: .5, .5: .25, .25: 1 }[reel.speed]; filmLabels(); };
$("#filmShot").onclick = () => { reel.shot = SHOTS[(SHOTS.indexOf(reel.shot) + 1) % SHOTS.length]; filmLabels(); };
$("#filmAt").oninput = e => { reel.seek(+e.target.value); fx.clear(); resetHazards(); };
$("#filmSnap").onclick = async () => {
  gfx.render();                                          // the picture can only be read right after it is drawn
  const words = [CONFIG.gameName, track.name + (track.mirror ? " (mirrored)" : ""), film === "watch" && fmt(seconds)].filter(Boolean).join(", ");
  $("#filmNote").textContent = await savePhoto(renderer.domElement, words, `boot-sprint-${track.id}.png`, touch);
};
// Dragging moves the free camera, two fingers or the mouse wheel bring it closer.
{
  const fingers = new Map(), el = $("#film");
  // How far apart two fingers are.
  const apart = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  el.addEventListener("pointerdown", e => { if (e.target !== el) return; fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); el.setPointerCapture?.(e.pointerId); });
  el.addEventListener("pointermove", e => {
    const f = fingers.get(e.pointerId); if (!f) return;
    const dx = e.clientX - f.x, dy = e.clientY - f.y, was = fingers.size === 2 ? apart() : 0; f.x = e.clientX; f.y = e.clientY;
    if (fingers.size === 1) look(-dx * .008, dy * .006); else if (fingers.size === 2) look(0, 0, was / Math.max(20, apart()));
  });
  for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) el.addEventListener(t, e => fingers.delete(e.pointerId));
  el.addEventListener("wheel", e => look(0, 0, Math.exp(clamp(e.deltaY, -120, 120) * .002)), { passive: true });
}
$("#share").onclick = e => send(e.currentTarget, lastShare);
$("#shareGhost").onclick = e => send(e.currentTarget, ghostLink);
// Any button with data-go opens that screen.
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { const to = b.dataset.go; if (room && to === "title" && !b.closest("#mp")) return backFrom(b.dataset.back === undefined); if (to === "title" || (to === "more" && state !== "menu")) goMenu(); if (to !== "title") show(to); });
// Sound: the mute button, the volume sliders and the auto-accelerate choice are all remembered.
$("#mute").textContent = sound.muted ? "Sound off" : "Sound on";
$("#mute").onclick = e => { setSound({ muted: !sound.muted }); e.currentTarget.textContent = sound.muted ? "Sound off" : "Sound on"; e.currentTarget.blur(); };
// The volume slider exists on two screens, and both always show the same.
const sliders = document.querySelectorAll("input.vol");
for (const v of sliders) {
  v.value = Math.round(sound.volume * 100);
  v.oninput = () => { setSound({ volume: v.value / 100 }); for (const o of sliders) o.value = v.value; };
  v.onchange = () => beep(660, .12);
}
for (const v of document.querySelectorAll("input.music")) { v.value = Math.round(music.volume * 100); v.oninput = () => { setMusic(v.value / 100); for (const o of document.querySelectorAll("input.music")) o.value = v.value; }; }
// Browsers block sound until the player does something, so switch it on at the first press.
for (const type of ["pointerdown", "keydown", "touchend"]) addEventListener(type, audioInit, { capture: true });
$("#auto").checked = auto; $("#matched").checked = matched; $("#miles").checked = inMiles(); $("#steerHelp").checked = help; $("#brakeHelp").checked = brakeHelp; $("#brakeDrift").checked = brakeDrift;
$("#auto").onchange = e => { setAuto(e.target.checked); store.set("auto", auto); };
// Kilometres or miles (src/units.js).
const showUnit = () => { $("#unit").textContent = speedUnit(); };
$("#miles").onchange = e => { useMiles(e.target.checked); showUnit(); }; showUnit();
$("#matched").onchange = e => { matched = e.target.checked; store.set("matched", matched); };
const setBig = on => { big = on; $("#big").checked = on; document.body.classList.toggle("wide-buttons", on); }; setBig(big);      // bigger buttons on a phone
$("#big").onchange = e => { setBig(e.target.checked); store.set("big", big); };
$("#brakeHelp").onchange = e => { brakeHelp = e.target.checked; store.set("brakeHelp", brakeHelp); };
$("#steerHelp").onchange = e => { help = e.target.checked; store.set("help", help); };
$("#brakeDrift").onchange = e => { brakeDrift = e.target.checked; store.set("brakeDrift", brakeDrift); coach.words(touch, auto, brakeDrift); };
// Accelerating by itself: the Gas button has nothing to do then, so it makes room.
function setAuto(on) { auto = on; $("#auto").checked = on; document.body.classList.toggle("auto", on); coach.words(touch, auto, brakeDrift); }
setAuto(auto);
$("#pauseBtn").onclick = e => { e.currentTarget.blur(); pause(); };

/* ---------- graphics settings screen (reached from the title screen and the pause menu) ---------- */
function gfxShow() {
  for (const b of document.querySelectorAll("[data-preset]")) b.ariaPressed = String(b.dataset.preset === gfx.match);
  for (const k of SWITCHES) $("#gfx-" + k).checked = gfx.settings[k];
  $("#gfxAuto").hidden = !gfx.chosen;
  $("#gfxNote").textContent = gfx.chosen ? "Your choice. It's saved on this device." : `Picked for this device: ${gfx.settings.level[0].toUpperCase() + gfx.settings.level.slice(1)}. It steps down if the race runs slowly.`;
}
$("#calm").onchange = $("#firstCalm").onchange = e => setCalm(e.target.checked); $("#calm").checked = $("#firstCalm").checked = calm;
// Open and close the settings. Closing leads back to where you were.
const gfxOpen = () => { gfxShow(); show("gfx"); };
const gfxClose = () => show(state === "paused" ? "pause" : "title");
for (const b of document.querySelectorAll("[data-gfx]")) b.onclick = gfxOpen;
$("#gfxBack").onclick = gfxClose;
for (const b of document.querySelectorAll("[data-preset]")) b.onclick = () => { gfx.pick(b.dataset.preset); gfxShow(); };
for (const k of SWITCHES) $("#gfx-" + k).onchange = e => { gfx.toggle(k, e.target.checked); gfxShow(); };
$("#gfxAuto").onclick = () => { gfx.automatic(); gfxShow(); $("#gfxBack").focus(); };

/* ---------- changing the keys, and moving or deleting saved progress ---------- */
// waiting = the action whose new key is being asked for.
let waiting = null;
// Fill the "Change keys" screen. note = what to say at the bottom.
function showKeys(note = "") {
  $("#keyRows").replaceChildren(...Object.entries(ACTIONS).map(([k, [words]]) => {
    const li = document.createElement("li"), name = document.createElement("span"), key = document.createElement("b"), b = document.createElement("button");
    name.textContent = words; key.textContent = keyNames(k).join(" or "); b.textContent = waiting === k ? "Press a key" : "Change"; b.ariaLabel = `${b.textContent}: ${words}`; b.dataset.action = k;
    b.onclick = () => { waiting = k; showKeys(`Press the new key for "${words}". Esc cancels.`); $(`#keyRows [data-action=${k}]`).focus(); };
    li.append(name, key, b); return li;
  }));
  $("#keyNote").textContent = note;
  for (const e of document.querySelectorAll("[data-key]")) e.textContent = keyNames(e.dataset.key).join(" or ");   // the Controls screen
  coach.words(touch, auto, brakeDrift);
}
// The next key pressed while that screen is listening becomes the new one.
function takeKey(e) {
  e.preventDefault(); if (e.repeat) return;
  addEventListener("keyup", up => up.preventDefault(), { once: true, capture: true });     // letting go of it must not press a button
  const k = waiting, words = ACTIONS[k][0]; waiting = null;
  if (e.code === "Escape") showKeys("Nothing changed."); else showKeys(bind(k, e.code) ? `"${words}" is now ${keyNames(k)[0]}.` : "That key can't be used. Try a letter, number, arrow, Space or Shift.");
  $(`#keyRows [data-action=${k}]`).focus();
}
$("#keysOpen").onclick = () => { showKeys(); show("keys"); };
$("#keysReset").onclick = () => { waiting = null; resetKeys(); showKeys("The keys are back to how they started."); };
$("#keysBack").onclick = $("#savesBack").onclick = () => { waiting = null; gfxOpen(); };
showKeys(); readLayout().then(() => showKeys());

// Saved progress: copy it as text, load that text, or delete everything (pressed twice, to be sure).
let sure = false;
// The switch for the admin car. It is only put on the page in a browser where the phrase has been typed (admin.js).
document.body.classList.toggle("admin", adminOn);
if (adminKnown()) {
  const row = document.createElement("label"), tick = document.createElement("input");
  row.className = "check"; row.id = "adminRow"; tick.type = "checkbox"; tick.id = "admin"; tick.checked = adminOn;
  row.append(tick, " Admin car: for playing alone, and nothing you win is saved"); $("#bigRow").after(row);
  tick.onchange = () => { saveCounts(); setAdmin(tick.checked); location.reload(); };
}
if (adminOn) { const note = document.createElement("p"); note.id = "adminNote"; note.className = "callout"; note.textContent = "👑 Admin car: nothing you win is saved."; $("#intro").after(note); }
$("#savesOpen").onclick = () => { sure = false; $("#wipe").textContent = "Delete everything saved"; $("#saveNote").textContent = ""; $("#saveText").value = ""; show("saves"); };
$("#saveCopy").onclick = async () => {
  saveCounts(); const text = await packSave(); $("#saveText").value = text;
  try { await navigator.clipboard.writeText(text); $("#saveNote").textContent = "Copied. Open the game on your other device, paste it here and press Load."; } catch { $("#saveText").select(); $("#saveNote").textContent = "Copy the text in the box, then paste it into the game on your other device."; }
};
$("#saveLoad").onclick = async () => {
  if (await isPhrase($("#saveText").value)) { saveCounts(); setAdmin(true); location.reload(); return; }        // the secret phrase (admin.js)
  if (adminOn) return void ($("#saveNote").textContent = ALONE);
  const n = await loadSave($("#saveText").value); if (n < 0) return void ($("#saveNote").textContent = "That doesn't look like saved progress. Copy all of the text and paste it here.");
  $("#saveNote").textContent = `Loaded. ${n ? `${n} best time${n === 1 ? "" : "s"} improved. ` : ""}Opening the game again…`; dropCounts(); setTimeout(() => location.reload(), 1400);
};
$("#wipe").onclick = () => {
  if (!sure) { sure = true; $("#wipe").textContent = "Press again to delete it all"; $("#saveNote").textContent = "This removes every time, medal, badge and setting from this browser. Only your answer to the age question stays. It can't be undone."; return; }
  dropCounts(); store.drop(k => k !== "mpAge"); location.reload();      // the age question is only asked once, so its answer stays
};

/* ---------- controls: keyboard and touch both just flip the switches in "keys" ---------- */
// Which key does what is in keys.js. These are held down; the other actions happen once per press.
const HELD = ["gas", "brake", "left", "right", "drift"];
addEventListener("keydown", e => {
  if ($("#first").open) return;                            // the notice before the first game takes the keys
  // The film screen has its own keys: arrows look around, + and - move closer or away.
  if ($("#film").classList.contains("on")) {
    const turn = { ArrowLeft: [-.08, 0], ArrowRight: [.08, 0], ArrowUp: [0, .05], ArrowDown: [0, -.05], Equal: [0, 0, .9], NumpadAdd: [0, 0, .9], Minus: [0, 0, 1.1], NumpadSubtract: [0, 0, 1.1] }[e.code];
    if (e.code === "Escape") closeFilm();
    else if (turn && e.target !== $("#filmAt")) { e.preventDefault(); look(...turn); }
    else if (e.code === "Space" && film === "watch" && !e.target.closest?.("button, input")) { e.preventDefault(); $("#filmPlay").click(); }
    return;
  }
  if (waiting) return void takeKey(e);                    // the "Change keys" screen is listening
  if (e.code === "Escape") {
    if ($("#gfx").classList.contains("on")) return gfxClose();
    return void (state === "paused" ? resume() : pause());
  }
  // Enter starts a race from the title or results screen (unless a button or link has focus).
  if (e.code === "Enter" && !e.repeat && !e.target.closest?.("button, a, input, summary")) {
    if (state === "done") return goOn();
    if (state === "menu" && $("#title").classList.contains("on")) return start(challenge?.id || today());
    if ($("#turns").classList.contains("on")) return partyGo();
  }
  if (state !== "race" && state !== "done") return;
  const what = actionOf(e.code);
  if (e.target.closest?.("textarea, select, input[type=text]")) return;
  if (what === "restart" && !party && !(cup && state === "done")) return marathon ? startMarathon() : knock ? startKnockout() : start(track.id);     // a finished cup race counts, and turns are one go each
  if (state !== "race") return;
  if (what === "camera") return nextView();
  if (what === "reset" && count <= 0) return respawn();
  if (what === "nitro") { e.preventDefault(); if (!e.repeat) fireNitro(); return; }
  if (HELD.includes(what)) {
    keys[what] = true; e.preventDefault(); if (touch) useTouch(false);
    if (!e.repeat && (what === "drift" || (what === "brake" && brakeDrift))) P.tap = .2;   // a quick tap counts
  }
});
addEventListener("keyup", e => { const what = actionOf(e.code); if (HELD.includes(what)) keys[what] = false; });
addEventListener("blur", pause);
// No right-click menu while driving. The menu eats the "key let go" message, so a steering
// key that was held when it opened stayed on and the car kept turning.
addEventListener("contextmenu", e => { if (state === "race") e.preventDefault(); });
// Phones: show the on-screen buttons. A computer with a touch screen can switch at any time:
// touching the screen brings the buttons up, pressing a driving key puts them away.
function useTouch(on) {
  if (on === touch && document.body.classList.contains("touch") === on) return;
  touch = on; document.body.classList.toggle("touch", on);
  setAuto(store.get("auto") ?? on);
}
if (touch) document.body.classList.add("touch");
addEventListener("pointerdown", e => { if (e.pointerType === "touch") useTouch(true); }, { capture: true });
// The controller (pad.js). It works the same keys as the keyboard, and these are its extra buttons.
const pollPad = makePad(keys, name => {
  if ($("#film").classList.contains("on")) { if (name === "ok" || name === "pause") closeFilm(); return; }
  if (name === "pause") { if ($("#gfx").classList.contains("on")) gfxClose(); else state === "paused" ? resume() : pause(); }
  else if (name === "reset" && state === "race" && count <= 0) respawn();
  else if (name === "nitro") fireNitro();
  const screen = $("#first").open ? $("#first") : document.querySelector(".screen.on"); if (!screen) return;
  document.body.classList.add("pad");                      // shows clearly which button is chosen
  if (["up", "down", "left", "right"].includes(name)) return moveFocus(screen, name);
  // A presses the chosen button. With nothing chosen yet, it does what the screen is for.
  const chosen = screen.contains(document.activeElement) && document.activeElement.matches("button, a, input") && document.activeElement;
  if (name === "ok") chosen ? chosen.click() : state === "done" ? goOn() : screen.id === "title" ? start(challenge?.id || today()) : screen.querySelector(".primary")?.click();
  // B goes back, except from the results and the podium, where it may still be held down as the brake.
  if (name === "back" && !["title", "results", "podium", "turns", "over"].includes(screen.id)) screen.id === "pause" ? resume() : screen.id === "gfx" ? gfxClose() : [...screen.querySelectorAll("[data-go], #keysBack, #savesBack, #help [data-gfx], #eventsBack, #tagRoam")].at(-1)?.click();
});
addEventListener("pointerdown", () => document.body.classList.remove("pad"));
// On-screen buttons: held down while a finger is on them.
document.querySelectorAll("#touch button[data-k]").forEach(b => {
  // A touch button pressed (v = true) or let go.
  const set = v => e => { e.preventDefault(); keys[b.dataset.k] = v; if (v && P && (b.dataset.k === "drift" || (b.dataset.k === "brake" && brakeDrift))) P.tap = .2; };
  b.addEventListener("pointerdown", set(true));
  for (const t of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(t, set(false));
  b.addEventListener("contextmenu", e => e.preventDefault());
});
// The steering pad. A thumb can slide from one arrow to the other without lifting, and the
// further out it is, the harder the car turns.
const pad = $("#steer"), arrows = pad.querySelectorAll("b");
let thumb = null;                                         // which finger is steering
const steerTo = e => {
  const r = pad.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, far = Math.abs(x);     // -1 left edge, 1 right edge
  keys.axis = far < .07 ? 0 : -Math.sign(x) * Math.min(1, .45 + (far - .07) / .5 * .55);
  arrows[0].classList.toggle("on", keys.axis > 0); arrows[1].classList.toggle("on", keys.axis < 0);
};
// The thumb left the steering pad: wheels straight.
const letGo = e => { if (e.pointerId !== thumb) return; thumb = null; keys.axis = 0; for (const a of arrows) a.classList.remove("on"); };
pad.addEventListener("pointerdown", e => { e.preventDefault(); thumb = e.pointerId; pad.setPointerCapture?.(thumb); steerTo(e); });
pad.addEventListener("pointermove", e => { if (e.pointerId === thumb) steerTo(e); });
for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) pad.addEventListener(t, letGo);
pad.addEventListener("contextmenu", e => e.preventDefault());
$("#tNitro").addEventListener("pointerdown", e => { e.preventDefault(); fireNitro(); });
$("#tNitro").addEventListener("contextmenu", e => e.preventDefault());
$("#tNitro").onclick = e => { if (e.detail === 0) fireNitro(); };     // keyboard and screen readers
$("#tReset").onclick = () => { if (state === "race" && count <= 0) respawn(); };

/* ---------- slower computers and phones ---------- */
// Report the frame rate every 120 frames while racing, or every 3 seconds if that comes first.
// If it stays low, graphics.js makes the picture simpler, unless the player has chosen their own
// settings. After a change, the first 30 frames do not count, while the new picture gets ready.
let frames = 0, spent = 0;
// Watches how quickly pictures are drawn and lets the automatic tuning lower or raise the quality.
function keepSmooth(dt) {
  if (state !== "race") return;
  if (++frames <= 0) return;
  spent += Math.min(1, dt);
  if (frames < 120 && spent < 3) return;
  frames = gfx.report(frames / spent) ? -30 : 0; spent = 0;
}

/* ---------- optional frame rate readout (switched on in the Graphics screen) ---------- */
let showFps = !!store.get("fps"), shown = 0, since = performance.now();
$("#fps").hidden = !showFps; $("#gfx-fps").checked = showFps;
$("#gfx-fps").onchange = e => { showFps = e.target.checked; store.set("fps", showFps); $("#fps").hidden = !showFps; };
// The pictures-per-second counter, if it is switched on.
function countFrames(now) {
  shown++;
  if (now - since < 500) return;
  if (showFps) $("#fps").textContent = `${Math.round(shown * 1000 / (now - since))} fps`;
  shown = 0; since = now;
}

/* ---------- main loop: physics in fixed steps, then draw the picture ---------- */
// The physics always moves in steps of 1/120 of a second, however fast or slowly the pictures
// come. So a 60 Hz phone, a 144 Hz monitor and a struggling laptop all get exactly the same
// steering, drift charge and race time. "late" is how far the picture is behind the newest step.
const TICK = 1 / 120;
let last = performance.now(), acc = 0, late = 0, pauseT = 0;
// Where you and the rivals were one step ago, so the picture can be drawn part-way between steps.
let was = null;
const spots = rivals.map(r => ({ from: r.car.position.clone(), to: r.car.position.clone() }));
// One step of the physics.
function tick() {
  was = { P, x: P.x, y: P.y, z: P.z, h: P.h };
  rivals.forEach((r, k) => spots[k].from.copy(spots[k].to));
  step(TICK); tally(TICK);
  rivals.forEach((r, k) => { spots[k].to.copy(r.car.position); if (spots[k].from.distanceToSquared(spots[k].to) > 16) spots[k].from.copy(spots[k].to); });
}
// Draw the car between its last two positions. The real position is put straight back, so this
// only changes the picture, never the driving.
function drawSmooth(dt, now) {
  if (state !== "race" || was?.P !== P || Math.hypot(P.x - was.x, P.z - was.z) > 4) { late = 0; return draw(dt, now); }
  const f = acc / TICK, { x, y, z, h } = P; late = TICK - acc;
  P.x = lerp(was.x, x, f); P.y = lerp(was.y, y, f); P.z = lerp(was.z, z, f); P.h = was.h + turnTo(was.h, h) * f;
  if (!track.roam) rivals.forEach((r, k) => r.car.position.lerpVectors(spots[k].from, spots[k].to, f));
  draw(dt, now);
  Object.assign(P, { x, y, z, h });
}
// One trip round the loop: read the controller, run the physics, draw, then ask for the next frame.
function frame(now) {
  // A very long frame (over a tenth of a second) slows the whole race for a moment instead of
  // making the car jump ahead.
  const real = (now - last) / 1000, dt = Math.min(.1, real); last = now; acc += dt;
  padOn = pollPad(); keepSmooth(real); countFrames(now); tagFrame(real, now);
  if (startTogether()) acc = 0;
  while (acc >= TICK) { if (state === "race") tick(); acc -= TICK; }
  // A replay starts behind the results a moment after the finish (not with reduced motion on).
  if (state === "done" && !film && !room && !calm && (filmWait -= dt) < 0) rollFilm("back");
  if (film === "photo") { draw(0, now); engineSound(false, 0); }
  else if (film === "live") { liveStep(dt); draw(dt, now); }
  else if (film) { filmStep(dt); draw(reel.paused ? 0 : dt * reel.speed, now); }
  else if (state !== "paused") drawSmooth(dt, now); else { engineSound(false, 0); score(); }
  if (msgT > 0 && (msgT -= dt) <= 0) $("#msg").textContent = "";
  if (toastT > 0 && (toastT -= dt) <= 0) $("#toast").textContent = "";
  // Nothing moves on the pause screen, so drawing it six times a second is enough. That keeps a
  // phone cool and saves its battery.
  if (state !== "paused" || film || (pauseT -= dt) <= 0) { gfx.render(); pauseT = 1 / 6; }
  requestAnimationFrame(frame);
}
tidy(); newBadges();            // badges already earned by an older save are not news
goMenu();                       // start on the title screen with today's track behind it
// Opened from an invite link: show the room screen with the code filled in. Joining still takes a press.
// A link pasted into a tab where the game is already open: load it like any other link.
addEventListener("hashchange", () => { if (readChallenge(location.hash) || location.hash.startsWith("#room=")) location.reload(); });
// The room code from an invite link, if that is how the game was opened.
const invited = location.hash.startsWith("#room=") && readCode(location.hash);
if (invited) { $("#mpCode").value = invited; show("mp"); roomScreen(CONFIG.multiplayer.url ? "You've been invited. Press Join." : undefined); }
// The first time, the health warning and the terms come before everything else. Only the Play button closes them. (The automated play-test skips them.)
const NOTICE = 1;
if ((store.get("notice") || 0) < NOTICE && !TESTING) {
  let agreed = false;
  $("#first").onclose = () => { if (!agreed) $("#first").showModal(); };       // Escape, or "back" on a phone, just brings it up again
  $("#firstGo").onclick = () => { agreed = true; store.set("notice", NOTICE); $("#first").close(); $(".screen.on h1, .screen.on h2")?.focus({ preventScroll: true }); };
  $("#first").showModal();
}
requestAnimationFrame(frame);
// Keep a copy of the game for playing without a connection (sw.js). Only on a real web address.
if (/^https?:$/.test(location.protocol) && !TESTING) navigator.serviceWorker?.register("sw.js").catch(() => { /* not allowed here: the game still works online */ });

// Used by the automated play-test (see TESTING).
if (TESTING) window.__bs = {  get slides() { return slides; }, startSlides, times, keys, step: dt => { step(dt); tally(dt); }, start, rivals, nitro: fireNitro, get P() { return P; }, get track() { return track; }, get state() { return state; }, get clock() { return clock; }, gfx, skip: () => { count = 0; }, together: goTogether, respawn, get share() { return lastShare; }, get ghostLink() { return ghostLink; }, get guest() { return guest; }, get rec() { return rec; }, packGhost, unpackGhost, makeBand, get cup() { return cup; }, add, most, goals, badges, total, stars, reel, get film() { return film; }, get late() { return late; }, camera, renderer, scene, draw, moveFocus, tag: { get it() { return tag.it; }, get on() { return tag.on; }, get left() { return tag.left; }, players: () => playersHere(performance.now()), frame: dt => tagFrame(dt, performance.now()) } };
