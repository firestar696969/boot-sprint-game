// The three rivals playing tag with you in an open map, when you play alone. They drive anywhere,
// not just on roads: whoever is "it" cuts off the nearest car, and the rest get out of its way.
// The rules of the game itself are in tag.js.
import { clamp, turnTo } from "./util.js";
import { pose } from "./traffic.js";

// How fast each rival drives in metres a second, running away and as "it" (which gets a little extra
// from tag.js on top). You do about 55.
const PACE = { "Apex Annie": [50, 53.5], "Dusty Miles": [47.5, 52.5], "Backfire Bob": [45, 51.5] };
const PATIENCE = 13;              // seconds after one car before trying another
const FEAR = 130;                 // they start to run when "it" is this close, in metres

export function makeBots(rivals, track) {
  // The rivals stop cruising the roads for as long as the game lasts.
  track.traffic.lend(true);
  const bots = rivals.map((rival, k) => ({ id: "bot" + k, rival, name: rival.name, x: 0, y: 0, z: 0, h: 0, v: 0, vy: 0, turn: 0, push: 0, size: 1, mood: k * 2.1, scare: 0, bend: 0, after: "", tired: "", effort: 0, ground: 0 }));

  // Which way to go and how fast. all = every player as { id, x, z, vx, vz, secs }, it = who is "it".
  function think(c, all, it, ready, extra, dt) {
    const hunter = all.find(p => p.id === it); let way = c.h, pace = PACE[c.name][it === c.id ? 1 : 0];
    if (it === c.id) {
      // Aim for where the nearest car is about to be. After a touch, wait before going after anyone.
      // The nearest one, but rather somebody who has hardly been it (secs). After too long behind the
      // same one, try somebody else for a while.
      const dist = p => Math.hypot(p.x - c.x, p.z - c.z) + p.secs * 4 + (p.id === c.tired ? 400 : 0), prey = all.filter(p => p.id !== c.id).map(p => ({ p, d: dist(p) })).sort((a, b) => a.d - b.d)[0];
      if (prey && ready) { if (prey.p.id !== c.after) { c.after = prey.p.id; c.effort = 0; } else if ((c.effort += dt) > PATIENCE) { c.tired = c.after; c.after = ""; } }
      if (prey) { const t = Math.min(1.1, Math.hypot(prey.p.x - c.x, prey.p.z - c.z) / 60); way = Math.atan2(prey.p.x + prey.p.vx * t - c.x, prey.p.z + prey.p.vz * t - c.z); }
      pace = ready ? pace + extra : 12;
    } else if (hunter && Math.hypot(hunter.x - c.x, hunter.z - c.z) < FEAR) {
      // Run, not quite straight, and change your mind now and then.
      const d = Math.hypot(hunter.x - c.x, hunter.z - c.z);
      if ((c.scare -= dt) <= 0) { c.scare = 1.2 + Math.random() * 1.6; c.bend = (Math.random() - .5) * 1.1; }
      way = Math.atan2(c.x - hunter.x, c.z - hunter.z) + (c.bend || 0);
    } else {                                               // nobody near: stroll about, and back towards the middle of the map
      c.mood += dt * .35; pace = 30;
      way = Math.hypot(c.x, c.z) > 220 ? Math.atan2(-c.x, -c.z) + Math.sin(c.mood) * .7 : c.h + Math.sin(c.mood) * .5;
    }
    // Stay on the map: near the edge, head back along the wall and inwards.
    const far = Math.hypot(c.x, c.z);
    if (far > track.edge - 90) {
      const out = Math.atan2(c.x, c.z), off = turnTo(out, way);        // 0 = straight at the wall
      if (Math.abs(off) < 1.9) way = out + (off < 0 ? -1 : 1) * (1.45 + clamp((far - track.edge + 90) / 90, 0, 1) * .8);
    }
    return { way, pace, hunts: it === c.id };
  }

  // Move one car a step towards what it wants: wish = { way: where to point, pace: how fast }.
  function drive(c, dt, wish) {
    const sin = Math.sin(c.h), cos = Math.cos(c.h); let { way, pace } = wish;
    // Trees, rocks and lamp posts: look one and a half seconds ahead and pass on the freer side.
    const look = Math.max(12, c.v * .8), things = [...track.near(c.x + sin * 18, c.z + cos * 18), ...track.near(c.x, c.z)];
    let block = null;
    for (const s of things) {
      const dx = s.x - c.x, dz = s.z - c.z, ahead = dx * sin + dz * cos, aside = dx * cos - dz * sin, need = s.r + 2;
      if (ahead > 0 && ahead < look && Math.abs(aside) < need && (!block || ahead < block.ahead)) block = { ahead, aside, need };
      // Touching it: slide round.
      const d = Math.hypot(dx, dz), room = s.r + 1.1; if (d < room && d > .01 && c.y < 2.5) { c.x -= dx / d * (room - d); c.z -= dz / d * (room - d); c.v *= Math.exp(-dt * 2.5); }
    }
    let want = turnTo(c.h, way);
    if (block) want = (block.aside > 0 ? -1 : 1) * Math.max(.35, Math.atan2(block.need - Math.abs(block.aside), block.ahead) * 2.2);
    // Like your car they need more room to turn the faster they go: their tyres hold about as much sideways (m/s2) as yours do.
    const most = Math.min((wish.hunts ? 2.2 : 1.7) * Math.min(1, c.v / 12 + .3), (wish.hunts ? 29 : 25) / Math.max(5, c.v)), rate = clamp(want * 4, -most, most);
    c.turn += (rate - c.turn) * Math.min(1, dt * 7); if (c.y <= c.ground + .1) c.h += c.turn * dt;
    const target = pace * (1 - Math.min(.5, Math.max(0, Math.abs(want) - (wish.hunts ? .4 : .6)) * .45)); c.push = clamp((target - c.v) * 3, -22, 15 * Math.max(.15, 1 - (c.v / 62) ** 1.5)); c.v = Math.max(0, c.v + c.push * dt);
    c.x += Math.sin(c.h) * c.v * dt; c.z += Math.cos(c.h) * c.v * dt;
    const far = Math.hypot(c.x, c.z); if (far > track.edge - 1) { c.x *= (track.edge - 1) / far; c.z *= (track.edge - 1) / far; }
    // Up hills and ramps, and through the air after them.
    const was = c.ground; c.ground = track.heightAt(c.x, c.z);
    if (c.y > c.ground + .05) { c.vy -= 24 * dt; c.y = Math.max(c.ground, c.y + c.vy * dt); } else { c.vy = clamp((c.ground - was) / dt, 0, 14); c.y = c.ground; if (c.ground < was - .3) c.y = was + c.vy * dt; }
  }

  return {
    all: bots,
    // Put one on its mark near the middle of the map, facing outwards. place = the direction.
    line(c, place) { Object.assign(c, { x: Math.sin(place) * 14, z: Math.cos(place) * 14, h: place, v: 0, y: 0, vy: 0, turn: 0, ground: 0 }); },
    // Move everybody. all = all the players, it = who is "it", ready = may they touch someone yet,
    // extra(id) = how much faster "it" may go.
    step(dt, all, it, ready, extra) {
      for (let left = Math.min(dt, .1); left > 1e-4; left -= 1 / 40) {
        const part = Math.min(left, 1 / 40);
        for (const c of bots) drive(c, part, think(c, all, it, ready, it === c.id ? extra(c.id) : 0, part));
      }
      bots.forEach((c, k) => { pose(c.rival, c, dt, it === c.id && ready && c.push > 5); c.rival.car.position.y = c.y; track.traffic.beam(k, c); });
    },
    stop() { track.traffic.lend(false); }
  };
}
