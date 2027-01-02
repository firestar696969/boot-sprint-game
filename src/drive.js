// How a car drives. This file knows nothing about the screen or the race: main.js hands it the car's
// position, the controls and the road under the wheels, and it works out where the car goes next.
//
// It follows the way car simulators do it, with the front and the rear tyres worked out apart:
//   1. Weight. Braking presses the front tyres down and lightens the rear, pulling away does the opposite.
//      It takes a moment for the weight to arrive. A tyre can only push as hard as it is pressed down.
//   2. Tyres. A tyre pushes sideways when it points a little away from where it is going (its slip). It pushes hardest at a
//      few degrees, and past that it slides and pushes less. What it spends on pulling or braking is missing in the bend.
//   3. Turning. The front and rear tyres push the car round like a lever, and its own weight resists that. So a
//      long heavy car answers late and is slow to stop turning, and a small light one darts.
//   4. The engine. It is strong in the middle of its range, runs out of breath at the top, and pulls nothing during a gear change.
// Then some help is laid on top, because keys are only on or off: see "The driver's hands" below.
//
// Real cars corner at about 1 g (10 m/s2). On tracks this quick that would feel like slow motion, so every force here
// is about twice as strong as in real life. G is that stronger "1 g".
//
// The formulas are textbook physics and the code was written for this game.
import { clamp, lerp } from "./util.js";

export const G = 26;                                       // m/s2 that a tyre with a grip of 1 can give
const PEAK = .115;                                         // slip (radians) at which a tyre pushes hardest, about 7 degrees
const SLIDE = .74;                                         // how much push is left when it is sliding far past that
const EASE = .5, AGAINST = 0;                               // share of a drift's cornering that is left with the wheel straight, and when steering against it
const CARRY = 11, GLIDE = 4;                                           // m/s2 that a drift helps you round a bend with, and how much of the lost speed a good one gives back
const SWING = .45, HEAVY = 1.2;                              // seconds the quickest car takes to swing into a drift, and how much a fast swing is held back
// The balance of a drift. Its angle is how far the nose points into the bend, away from where the car is going. There is no fixed angle:
// steering into the bend opens it, steering the other way closes it, and both take a moment because the car is heavy.
//   IN, OUT = how hard steering in opens the angle, and steering against it closes it (radians per second, every second)
//   TIP = how strongly the tail's own weight carries on: past BALANCE it wants to come round, below that it falls back in line
//   DRAG = how much the swing is slowed. PULLED = what the handbrake adds to get it going. LIFT = how much letting go of the gas closes it.
// Too little angle and the tyres grip again, so the car runs wide. Too much (SPUN) and the tail overtakes the nose: main.js then spins the car.
const IN = 1.9, OUT = 5.5, TIP = 3.2, BALANCE = .56, DRAG = 3, PULLED = 3.4, LIFT = 1.3;
export const SPUN = 1.13;                                   // radians, about 65 degrees
const OVER = .3;                                            // radians (17 degrees) over which a drift builds up its sideways pull, so a swing from one side to the other is one smooth movement
// Getting out of a drift: with no steering the angle closes at least this fast (HOME), and on the brakes it closes faster still (STOP), whatever the angle.
const HOME = 2.2, STOP = 5;                                 // radians per second, every second
const LOCK = .6, CATCH = 1;                                // furthest the front wheels turn, in radians, and how far when catching a slide
export const NITRO = 15;                                   // m/s2 of extra push from nitro
export const NITRO_TOP = 16;                               // and how much faster than its normal top speed it can take the car

// How hard a tyre pushes for its slip, from 0 to 1: climbing, then a rounded peak, then letting go.
const bite = slip => { const x = Math.abs(slip) / PEAK; return Math.sign(slip) * (x < 1 ? x * (1.5 - .5 * x * x) : SLIDE + (1 - SLIDE) / (1 + (x - 1) ** 2 * .9)); };
// The engine's pull over its range (0 = idling, 1 = the red line). A long flat middle, and less at both ends.
const torque = rpm => clamp(.62 + 1.25 * rpm - 1.02 * rpm * rpm, .3, 1);

// What a car has besides its place and speed (which are x, z, h, vx and vz). front = share of the weight on the front tyres now,
// wheel = angle of the front wheels, yaw = how fast the car is turning, lead = how far the nose points away from where the car is going, spin and wide = how much the
// driven tyres are spinning and the front ones pushing wide (0 to 1), out and slack = how far a drift has built up (0 = gripping, 1 = fully sliding; slack is the smoother one), hold = the share of their grip the rear tyres still have, load = how hard the road presses back (more in a dip, less over a crest), bend = how fast its path was turning a step ago, gear and rpm = the engine, shift = seconds left of a gear change.
export const newDrive = car => ({ front: car.front, wheel: 0, yaw: 0, steer: 0, lead: 0, spin: 0, wide: 0, out: 0, slack: 0, hold: 1, gear: 1, rpm: .1, shift: 0, load: 1, felt: 0, feltSide: 0, bend: 0 });

// One step of dt seconds.
// p = the car (all of the above). car = its weight, power and so on (garage.js).
// c = the controls: gas, brake (from 0 to 1), hand (the handbrake), steer from -1 to 1, nitro, top (its top speed now, in m/s),
//     push (extra push in m/s2), help (steering help), drift (sliding on purpose),
//     settle (1 while the player is braking to straighten a drift).
// road = what is under it: grip (1 is dry asphalt), drag (loose ground), slope (uphill is positive), bank (sideways pull in m/s2).
export function drive(p, car, c, road, dt) {
  const sin = Math.sin(p.h), cos = Math.cos(p.h);
  let fwd = p.vx * sin + p.vz * cos, lat = p.vx * cos - p.vz * sin;          // speed along the nose, and sideways
  const speed = Math.hypot(fwd, lat), a = car.base * (1 - car.front), b = car.base * car.front;   // from the middle of the weight to the front and rear axles

  /* The engine and the gearbox. */
  const gears = car.gears, last = gears.length;
  if (p.shift > 0) p.shift -= dt;
  else if (p.gear < last && p.rpm > .97 && fwd > gears[p.gear - 1] * .9) { p.gear++; p.shift = car.shift; }
  else if (p.gear > 1 && fwd < gears[p.gear - 2] * (c.gas ? .72 : .8)) { p.gear--; p.shift = car.shift * .5; }
  const turning = Math.max(0, fwd) / gears[p.gear - 1] * (1 + p.spin * .5);                       // engine speed that fits the wheels
  p.rpm += (clamp(p.shift > 0 ? turning * .8 : Math.max(turning, c.gas ? .22 : .1), 0, 1.04) - p.rpm) * (1 - Math.exp(-dt * 16));
  let push = 0;                                             // forward push of the tyres, in m/s2
  if (c.gas && p.shift <= 0 && fwd > -.5) push = car.power / gears[p.gear - 1] * torque(p.rpm) * clamp((c.top + 1.5 - fwd) / 3, 0, 1);
  const coast = c.gas ? 0 : 1.1 + 1.6 * p.rpm;              // the engine holds the car back when you lift off

  /* Weight on each end of the car, as a share of the whole. */
  p.front += (clamp(car.front - p.felt / G * car.tall / car.base, .12, .9) - p.front) * (1 - Math.exp(-dt / car.lag));
  const grip = car.grip * road.grip, loadF = p.front * p.load, loadR = (1 - p.front) * p.load;
  // Twice the load is not quite twice the push, so an end that is pressed down hard slides a little sooner.
  const mostF = grip * G * loadF * (1 - .22 * (loadF / car.front - 1)), mostR = grip * G * loadR * (1 - .22 * (loadR / (1 - car.front) - 1));

  /* Pulling and braking. Each end can only take what its tyres can hold. */
  let longF = 0, longR = 0;
  if (c.gas) {
    if (fwd < -.5) { longF = mostF * .9; longR = mostR * .9; }                                    // rolling backwards: stop first
    else { longF = push * (1 - car.rear); longR = push * car.rear; }
  }
  if (c.brake) {
    if (fwd > 1) { longF -= mostF * .92 * c.brake; longR -= mostR * .8 * c.brake; }
    else if (fwd > -11) { longF -= 4; longR -= 4; }                                               // reversing
  }
  const spinR = Math.max(0, longR / Math.max(.1, mostR) - 1), spinF = Math.max(0, longF / Math.max(.1, mostF) - 1);
  p.spin += (clamp(Math.max(spinR, spinF * .7) * 1.6, 0, 1) - p.spin) * (1 - Math.exp(-dt * 14));
  longF = clamp(longF, -mostF, mostF * .92); longR = clamp(longR, -mostR, mostR * .92);
  const holdF = Math.sqrt(1 - (longF / Math.max(.1, mostF)) ** 2 * .8), holdR = Math.sqrt(1 - (longR / Math.max(.1, mostR)) ** 2 * .8);

  /* Letting go. A drift is a swing, not a switch: the rear tyres lose their hold bit by bit, and the hands and the
     stability control let the tail out at the same pace. A heavy, soft car takes longer. Coming back is a little quicker. */
  p.out = clamp(p.out + (c.drift ? dt / (SWING + car.lag * 1.8) : -dt / .6), 0, 1);
  const slack = p.slack = p.out * p.out * (3 - 2 * p.out);  // the same from 0 to 1, but starting and ending gently
  p.hold += clamp((c.drift ? fwd > 8 ? lerp(car.tail, .42, c.hand) : car.tail : 1) - p.hold, -1.5 * dt, 2.2 * dt);

  /* The driver's hands. A key is only on or off, so it doesn't turn the wheels to a fixed angle. It asks for a push to that side,
     up to the most the front tyres have, on top of wherever the car is already going. That also means the wheels
     turn into a slide by themselves, as they do in a real car when you loosen your grip on the wheel. */
  const quick = Math.sign(c.steer) !== Math.sign(p.steer) || !c.steer ? 7.5 : lerp(7, 3.7, clamp(speed / 55, 0, 1));
  p.steer += clamp(c.steer - p.steer, -quick * dt / car.lazy, quick * dt / car.lazy);
  const pace = Math.max(Math.abs(fwd), 5), going = Math.atan2(lat + a * p.yaw, pace);
  p.lead = Math.abs(fwd) > 5 ? -Math.atan2(lat, Math.abs(fwd)) : 0;                               // how far the nose points into the bend
  let ask = p.steer;
  // The further the tail is out, the less more steering that way does, until the hands turn the other way. So it slides, but it doesn't spin.
  // The hands look a moment ahead: what counts is where the tail will be, not only where it is.
  const growing = p.yaw - p.feltSide / Math.max(8, speed), soon = p.lead + growing * .16;
  const over = clamp((Math.abs(soon) - .13) / .16, 0, 2) * (c.help ? 1 : .6);
  if (fwd > 8 && Math.sign(ask) !== -Math.sign(soon)) ask -= Math.sign(soon) * over * (1 - slack);
  // In a drift the front tyres keep pulling the car round the bend. Steering in tightens it, steering against it opens it up.
  const inside = Math.sin(clamp(p.lead / OVER, -1, 1) * Math.PI / 2); ask = lerp(ask, inside * .5 + p.steer * .5, slack * Math.abs(inside));
  const most = lerp(LOCK * .8, PEAK * 1.12, clamp((Math.abs(fwd) - 3) / 15, 0, 1));
  const want = clamp((fwd > 3 ? going : 0) + clamp(ask, -1, 1) * most, Math.abs(p.lead) > .2 ? -CATCH : -LOCK, Math.abs(p.lead) > .2 ? CATCH : LOCK);
  p.wheel += clamp(want - p.wheel, -7 * dt, 7 * dt);

  /* Sideways push of each end, and what it does to the car. */
  const slipF = p.wheel - going, slipR = -Math.atan2(lat - b * p.yaw, pace);
  const loose = p.hold * lerp(1 - p.spin * .35 * car.rear, 1, slack);                             // a locked, sliding or spinning rear end holds less
  let sideF = mostF * holdF * bite(slipF), sideR = mostR * 1.06 * holdR * loose * bite(slipR * lerp(1, PEAK / OVER, slack));
  p.wide = clamp((Math.abs(slipF) / PEAK - 1) * 2, 0, 1);
  let along = longF * Math.cos(p.wheel) + longR - sideF * Math.sin(p.wheel);
  if (fwd > 8) along -= mostR * .16 * c.hand;
  // Nitro pushes the car itself, not through the tyres, so it never spins the wheels. push = any other help, such as a tow behind another car.
  if (c.gas && fwd > -.5) along += ((c.nitro ? NITRO : 0) + (c.push || 0)) * clamp((c.top - fwd) / 6, 0, 1);
  along -= Math.sign(fwd) * (car.drag * fwd * fwd + (Math.abs(fwd) > .3 ? .35 + coast : 0)) + road.slope * 9 + (c.nitro ? 0 : road.drag * fwd);
  if (fwd > c.top) along -= (fwd - c.top) * 1.4;            // settle back down after a boost
  // Sliding pays: as in the great arcade racers a drift takes you round a bend a little tighter than gripping does.
  // Real tyres do the opposite, so this push towards the inside is a present. It grows and fades with the slide.
  // The wheel also says how much of the slide turns into cornering: steer in and it carries you round, let go and it eases off, steer against it
  // and the path straightens at once, while the heavy body is still swinging back. Without this every drift would end in the inside rail.
  const inwards = p.steer * inside, carve = lerp(1, inwards > 0 ? lerp(EASE, 1.08, inwards) : lerp(EASE, AGAINST, -inwards), slack);
  const across = (sideF * Math.cos(p.wheel) + sideR + slack * CARRY * clamp(p.lead / .3, -1, 1) * clamp(fwd / 25, 0, 1) * road.grip) * carve + road.bank;
  const twist = (a * sideF - b * sideR) / (car.swing * car.base * car.base * .25);
  const slow = p.righting > 0 ? 1 : clamp((Math.abs(fwd) - 2.5) / 4, 0, 1);      // at walking pace it simply rolls where the wheels point (not when a hit has just thrown it sideways)
  // Stability control: it calms the tail when the car turns faster or slower than its path does. The path itself stays the tyres' business.
  const calm = twist - growing * (c.help ? 7 : 4.5);
  // In a drift the balance takes over (see BALANCE above). Each car has its own: a heavy one swings slower, and a front-wheel
  // drive closes its angle on the gas, where a rear-wheel drive keeps it open.
  const angle = Math.abs(p.lead), same = (1 + inside * Math.sign(p.steer)) / 2;      // same = is the steering towards the side it slides to: 1 yes, 0 no, and in between while it swings over
  const steering = p.steer * lerp(OUT, IN * (1 - (c.help ? .35 : 0) * clamp((angle - .55) / .3, 0, 1)), same);      // steering help softens the last push over the edge
  const free = 1 - Math.min(1, Math.abs(p.steer) * 3);      // 1 = hands off the wheel
  let falling = clamp(TIP * (angle - BALANCE - (car.tail - .96) * 1.5), -1.25 * (1 - .7 * same * Math.abs(p.steer) * clamp(1.5 - angle / OVER, 0, 1)), 2.4) + (c.gas ? lerp(-.5, .12, Math.min(1, car.rear * 1.6)) : -LIFT)
    - .6 * free;                                           // hands off the wheel: it straightens out by itself, in its own time
  falling = lerp(falling, Math.min(falling, -HOME), free);  // and it always does: letting go never leaves the tail out or lets it come further round
  falling = lerp(falling, -STOP, c.settle || 0);            // braking pulls the car straight, even with the wheel still turned in
  const swinging = (steering + inside * falling + PULLED * c.hand * Math.sign(c.steer)) / car.swing - growing * (DRAG + Math.abs(growing) * HEAVY);
  const bend = p.feltSide / Math.max(8, speed);
  p.yaw += (lerp(calm, swinging, slack) * dt + (bend - p.bend) * slack) * slow; p.bend = bend;      // (the nose follows the path by itself, the balance only changes the angle between them)
  p.yaw = lerp(fwd * Math.tan(p.wheel) / car.base, p.yaw, slow);
  p.h += p.yaw * dt;

  // Move. Forces act along the car as it stood at the start of the step.
  p.vx += (along * sin + across * cos) * dt; p.vz += (along * cos - across * sin) * dt;
  if (slow < 1) {                                           // walking pace: no sideways slip
    const s2 = Math.sin(p.h), c2 = Math.cos(p.h), f2 = p.vx * s2 + p.vz * c2, l2 = (p.vx * c2 - p.vz * s2) * slow; p.vx = f2 * s2 + l2 * c2; p.vz = f2 * c2 - l2 * s2;
    if (!c.gas && !c.brake && Math.abs(f2) < .25) p.vx = p.vz = 0;
  }
  // A drift gives back part of the speed that the sideways tyres scrub off: most of it at a good angle, hardly any when it is far too wide.
  const now = Math.hypot(p.vx, p.vz);
  if (c.drift && now > 1 && Math.abs(p.lead) > .08) { const scrub = Math.abs(across * Math.sin(p.lead)) * Math.min(.9, car.glide * lerp(GLIDE, .3, clamp((Math.abs(p.lead) - .6) / .3, 0, 1))) * dt; p.vx += p.vx / now * scrub; p.vz += p.vz / now * scrub; }
  p.felt = along; p.feltSide = across;
}
