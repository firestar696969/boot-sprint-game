// Tag, in the open maps: with friends in a private room, or against the three computer drivers
// (bots.js). One player is "it" and has to touch another
// car, which is then it. When the two minutes are up, whoever was it for the shortest time wins.
//
// There is no referee computer. Whoever is it decides when they have touched someone, and tells the
// others. Every such message holds the whole state of the game, and is repeated every two seconds,
// so a lost message does no harm and someone who arrives late can join in.
export const TAG = {
  round: 120,       // how long a game lasts, in seconds
  head: 5,          // whoever is it waits this long at the start, while the rest drive off
  rest: 3,          // after a touch, the new "it" can't touch anyone for this long
  reach: 4.6,       // how close counts as a touch, in metres between the middles of the cars
  tell: 2,          // seconds between reminders
  gone: 4,          // when "it" has been away this long, someone else takes over
  alone: 12         // with nobody else on the map for this long, the game is called off
};
// Rounded to a tenth of a second, so messages stay short.
const tenth = s => Math.round(s * 10) / 10;

// send(message) goes to everyone in the room. news(word, data) tells main.js what happened:
// "go" (a game starts), "it" (somebody else is it), "time" (the time is up), "end" (the results are
// in), "off" (called off).
export function makeTag(send, news) {
  // g = the game: { k: the map, r: a random number for this game, n: how many times "it" has changed,
  // it: the player's id, left: seconds to go, rest, times: seconds as it by id, told: who has
  // reported their final time, late: who joined too late to win, missed: seconds this player missed }
  let g = null;
  // A new game. it = who starts as "it", left = seconds to play, times = how long each has been it.
  const fresh = (m, left = TAG.round) => ({ k: m.k, r: m.r, n: m.n, it: m.it, left, rest: TAG.rest, times: {}, told: {}, late: {}, missed: TAG.round - left, over: 0, lost: 0, alone: 0, wait: TAG.tell });
  // Tell everybody how the game stands.
  const state = go => send({ t: "tag", k: g.k, r: g.r, n: g.n, it: g.it, left: tenth(Math.max(0, g.left)), go });
  // Somebody else is "it" from now on.
  const hand = (id, by) => { g.it = id; g.n++; g.rest = TAG.rest; g.lost = 0; g.wait = TAG.tell; news("it", { id, by }); };

  return {
    // on = a game is running here, map = where. it = who is it.
    get on() { return !!g && !g.over; }, get map() { return g?.k; }, get it() { return g && !g.over ? g.it : null; }, get left() { return g ? Math.max(0, g.left) : 0; },
    timeOf: id => g?.times[id] || 0,                       // seconds as "it" so far
    get ready() { return !!g && g.rest <= 0; },
    // Start a game for everyone in the room: ids = all the players, me included.
    begin(k, ids) {
      g = fresh({ k, r: 1 + Math.floor(Math.random() * 1e9), n: 0, it: ids[Math.floor(Math.random() * ids.length)] }); g.rest = TAG.head + 1;
      state(true); news("go", g);
    },
    stop() { g = null; },

    // A message about a game. from = who sent it, here = the open map this player is driving in, or "".
    hear(m, from, here) {
      if (m.go) {
        // Two friends pressed the button at once: the higher number stands, on every device.
        if (g && !g.over && g.r !== m.r && g.left > TAG.round - 3 && g.r > m.r) return;
        g = fresh(m); g.rest = TAG.head + 1; return news("go", g);
      }
      if (!g || g.r !== m.r) {                             // a game we know nothing about: join in if we are there
        if (here !== m.k || (g && !g.over) || m.left < 3) return;
        g = fresh(m, m.left); return news("it", { id: m.it, joined: true });
      }
      if (g.over) return;
      // The newest change counts. If two came at once, all devices pick the same one.
      if (m.n > g.n || (m.n === g.n && m.it < g.it)) { const by = g.it; g.it = m.it; g.n = m.n; g.rest = TAG.rest; g.lost = 0; g.wait = TAG.tell; news("it", { id: m.it, by }); }
      if (from === g.it && Math.abs(m.left - g.left) > .7) g.left = m.left;      // keep the clocks together
    },
    // Somebody's own count of how long they were it.
    heard({ r, secs, late }, from) { if (g?.r === r) { g.times[from] = secs; g.told[from] = true; if (late) g.late[from] = true; } },

    // Call every frame. me = this player's id. all = everyone on the map, me included if I am
    // there, as { id, x, y, z }. solo = the others are computer drivers, so this game decides for them too.
    step(dt, me, all, solo) {
      if (!g) return;
      if (g.over) {                                        // a moment for the last reports to arrive
        const was = g.over; g.over += dt;
        if (was < 2.5 && (g.over >= 2.5 || (g.over > 1 && (solo || all.every(p => g.told[p.id]))))) { g.over = 3; news("end", this.table()); }
        return;
      }
      g.left -= dt; g.rest -= dt; g.times[g.it] = (g.times[g.it] || 0) + dt;
      const doer = solo ? g.it : me, others = all.filter(p => p.id !== doer), self = all.find(p => p.id === doer);
      if ((g.alone = others.length ? 0 : g.alone + dt) > TAG.alone) { g = null; return news("off"); }
      // "It" has left: the first in the list takes over. Everyone has the same list.
      if ((g.lost = all.some(p => p.id === g.it) ? 0 : g.lost + dt) > TAG.gone + (g.n ? 0 : TAG.head) && all.length) {
        hand(all.map(p => p.id).sort()[0], null); if (g.it === me) state(false);
      }
      if (g.it === doer && self) {
        const near = others.map(p => ({ id: p.id, d: Math.hypot(p.x - self.x, p.z - self.z), up: Math.abs(p.y - self.y) })).filter(p => p.up < 2.6).sort((a, b) => a.d - b.d)[0];
        if (g.rest <= 0 && near?.d < TAG.reach) { hand(near.id, doer); state(false); }
        else if ((g.wait -= dt) <= 0) { g.wait = TAG.tell; state(false); }
      }
      if (g.left <= 0 && g.alone > 3) { g = null; return news("off"); }      // no winning against nobody
      if (g.left <= 0) {
        g.over = .001; g.told[me] = true; const late = g.missed > TAG.round / 3; if (late) g.late[me] = true;
        if (solo) for (const p of all) { g.told[p.id] = true; g.times[p.id] = tenth(g.times[p.id] || 0); }
        g.times[me] = tenth(g.times[me] || 0); send({ t: "tagged", r: g.r, secs: g.times[me], late }); news("time");
      }
    },

    // How much faster than usual "it" may drive, in metres a second. A little when close, so a touch
    // still takes skill, and more when everyone is far away, so nobody can simply drive off.
    chase(me, all) {
      if (!g || g.over || g.it !== me) return 0;
      const self = all.find(p => p.id === me), d = Math.min(...all.filter(p => p.id !== me).map(p => self ? Math.hypot(p.x - self.x, p.z - self.z) : 0));
      return Number.isFinite(d) ? 5 + Math.min(10, Math.max(0, (d - 20) / 14)) : 0;
    },

    // The result: [{ id, secs, late, won }], the winner first.
    table() {
      const rows = Object.keys({ ...g.told, ...g.times }).map(id => ({ id, secs: tenth(g.times[id] || 0), late: !!g.late[id] }));
      const best = Math.min(...rows.filter(r => !r.late).map(r => r.secs));
      return rows.map(r => ({ ...r, won: !r.late && r.secs === best })).sort((a, b) => a.late - b.late || a.secs - b.secs);
    }
  };
}
