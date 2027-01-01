// Starting a race at the same moment for everybody in a room.
//
// Each device needs its own time to load a track, and messages take a while to arrive, so "count down when the message comes" can put
// friends seconds apart. Instead one player leads the start:
//   1. Everyone loads the track, and says "ready" when it is on the screen.
//   2. The leader sends each of them a few pings. Half of the quickest answer is how long a message takes to reach them.
//   3. The leader picks the moment of GO and tells everybody how far away it is, less the time that message takes. No clocks are compared,
//      because two devices' clocks can differ by minutes.
// Somebody who takes too long is not waited for. They start as soon as they can.
//
// send(message) goes to the room, me() is my id, others() the ids of everyone else here. Times are in milliseconds.
const PATIENT = 8000;                                       // how long the leader waits for the last one to load
const ALONE = 13000;                                        // a friend who hears nothing from the leader for this long starts alone
const COUNT = 3000, EXTRA = 450;                            // the countdown, and a bit more for the message about it to arrive
const PINGS = 5;
// send = tell everybody something, me() = our own id, others() = the ids of everyone else in the room.
export function makeStart(send, me, others) {
  // k = the track, from = who leads, at = when it began, loaded = when my own track was ready, go = the moment of GO (null: not known yet),
  // ready = who has loaded, trip = the quickest ping to each and back, sent = when each ping left
  let hold = null, timer = 0;
  // now = the time, stop = forget the start that was being agreed.
  const now = () => performance.now(), stop = () => { hold = null; clearInterval(timer); };
  // Begin agreeing. from = who leads, k = the track.
  const begin = (from, k) => { clearInterval(timer); hold = { k, from, at: now(), loaded: 0, go: null, ready: new Set(), trip: new Map(), sent: new Map(), pings: 0, lastPing: 0, told: 0, lastTold: 0, again: 0 }; timer = setInterval(think, 50); };
  // Tell everybody how long it is until GO, less the time the message itself takes to reach them.
  const tell = () => { const t = now(), left = {}; for (const id of others()) left[id] = Math.round(hold.go - t - (hold.trip.get(id) ?? 160) / 2); send({ t: "set", k: hold.k, left }); hold.told++; hold.lastTold = t; };

  // Runs 20 times a second while a start is being agreed: the leader measures, waits for everybody and then sets the moment.
  function think() {
    if (!hold || !hold.loaded) return; const t = now(), rest = others();
    if (hold.from !== me()) {                               // a friend: say "ready" until the leader answers
      if (hold.go === null && t - hold.lastPing > 700) { hold.lastPing = t; send({ t: "ready", k: hold.k }); }
      if (hold.go === null && (!rest.includes(hold.from) || t - hold.loaded > ALONE)) hold.go = t + COUNT;
      return;
    }
    if (hold.go === null) {
      const waited = t - hold.loaded > PATIENT, here = rest.filter(id => hold.ready.has(id)), all = here.length === rest.length;
      if (here.length && hold.pings < PINGS && (all || waited) && t - hold.lastPing > 120) { hold.pings++; hold.lastPing = t; hold.sent.set(hold.pings, t); send({ t: "ping", n: hold.pings }); }
      if (waited ? hold.pings >= PINGS || !here.length || t - hold.loaded > PATIENT + 1500 : all && (!rest.length || hold.pings >= PINGS && t - hold.lastPing > 250)) hold.go = t + COUNT + EXTRA;
    }
    // Told three times: a message can be held up on the way, and the quickest one is the right one.
    if (hold.go !== null && hold.told < 3 && t - hold.lastTold > 120) tell();
  }

  return {
    stop,
    lead(k) { begin(me(), k); },
    // A friend started a race. If two press before the countdown has begun, everybody goes with the one whose id comes first.
    // Returns false if this one lost. Then the winner says it once more, so that the other one comes along.
    follow(from, k) {
      if (hold && hold.from === from && hold.k === k) return false;                 // heard twice: already loading it
      if (hold && hold.go === null && hold.from < from) { if (hold.from === me()) send({ t: "go", k: hold.k }); return false; }
      begin(from, k); return true;
    },
    loaded() { if (hold && !hold.loaded) { hold.loaded = now(); think(); } },
    hear(from, m) {
      if (!hold) return;
      // Somebody is waiting on another track: they missed that this one won. Say it again.
      if (m.t === "ready" && m.k !== hold.k && hold.from === me() && now() - hold.again > 800) { hold.again = now(); send({ t: "go", k: hold.k }); }
      if (m.t === "ready" && m.k === hold.k && hold.from === me()) { hold.ready.add(from); if (hold.go !== null && hold.told >= 3) tell(); }       // a late one still hears when GO is, or was
      else if (m.t === "ping" && hold.from === from) send({ t: "pong", to: from, n: m.n });
      else if (m.t === "pong" && m.to === me() && hold.sent.has(m.n)) hold.trip.set(from, Math.min(hold.trip.get(from) ?? 1e9, now() - hold.sent.get(m.n)));
      else if (m.t === "set" && m.k === hold.k && hold.from === from && typeof m.left[me()] === "number") hold.go = Math.min(hold.go ?? 1e12, now() + m.left[me()]);
    },
    get track() { return hold?.k; }, get isLoaded() { return !!hold?.loaded; }, get since() { return hold ? now() - hold.at : 0; },
    // Seconds until GO, or null while somebody is still loading.
    get left() { return !hold || hold.go === null ? null : (hold.go - now()) / 1000; }
  };
}
