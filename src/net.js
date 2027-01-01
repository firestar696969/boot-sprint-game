// Play with friends in a private room.
//
// Players never connect to each other directly, so nobody can see anyone else's internet
// address. Every message goes through Supabase Realtime, a relay service: you send to the room,
// and it passes the message on. Nothing is stored. No names are sent, only a random number for
// this visit, your car and how it looks, and where your car is. Set the service up in config.js.
//
// This file and Supabase's code are built into friends.js, which the game only fetches when
// someone opens "Play with friends". Players who race alone never download it.
import { RealtimeClient } from "@supabase/realtime-js";
import { MAX_PLAYERS, LETTERS, TRACK, OPEN, LINES } from "./codes.js";

// The relay's free plan allows 100 messages a second, so bigger rooms send a bit less often.
// (milliseconds between messages, by how many friends are in the room)
const GAPS = [1000, 125, 170, 200];

// Everything that arrives is checked, because anyone could send anything.
const num = v => typeof v === "number" && Number.isFinite(v) && Math.abs(v) < 1e5;
// A whole number from 0 to most.
const whole = (v, most) => Number.isInteger(v) && v >= 0 && v <= most;

// settings = { url, key }. me() returns { k: track id or "", p: [x, y, z, h, vx, vz, i] }.
// on.players() is called when someone comes or goes, on.go(player, track) when a friend starts a
// race, on.sync(player, message) for the messages that make everybody start at the same moment (together.js), on.next(player, track) when one picks the race after this one, on.done(player) when one finishes, on.news(player, word) with "in", "out" or a line number, and
// on.status(word) with "in", "full" or "error". on.tag(player, m) and on.tagged(player, m) are about a
// game of tag (tag.js).
// on.lock() is called when the room is locked or opened.
//
// Strangers: whoever has been in the room longest is its host, and can lock it or remove somebody (which locks it too). There is no server of
// ours to enforce that, so every player's game does: in a locked room nobody answers a newcomer, and they are told that it is locked.
// mine = { paint, car, pattern, second, rims }: how your car looks. allowed lists what each can be.
export function joinRoom(settings, code, mine, allowed, me, on) {
  const look = { ...mine };
  // A random name for this visit, the connection to Supabase, and the room's channel.
  const id = [...crypto.getRandomValues(new Uint8Array(8))].map(n => LETTERS[n % 32]).join("");
  const since = Date.now(), peers = new Map();
  const client = new RealtimeClient(settings.url.replace(/^http/, "ws").replace(/\/+$/, "") + "/realtime/v1", { params: { apikey: settings.key }, vsn: "1.0.0" });
  const channel = client.channel("boot-" + code, { config: { broadcast: { self: false } } });
  const known = new Set(), barred = new Set(); let locked = false;      // known = everyone who was let in, barred = everyone who was removed
  const older = (a, b) => a.since < b.since || (a.since === b.since && a.id < b.id), hostId = () => [...peers.values()].reduce((h, p) => older(p, h) ? p : h, { id, since }).id;
  let joined = false, last = 0, timer = 0, gone = false, asked = 0;
  // Send a message to the room, and say who we are (reply = this answers somebody else's hello).
  const send = data => { if (joined) channel.send({ type: "broadcast", event: "m", payload: { ...data, id } }); };
  const hello = reply => send({ t: "hi", ...look, since, reply });

  // Somebody was removed: forget them, and don't listen to them again.
  const drop = who => { const p = peers.get(who); if (!p) return; barred.add(who); known.delete(who); peers.delete(who); locked = true; on.players(); on.news(p, "gone"); on.lock(); };

  // Say goodbye, stop sending and disconnect.
  const leave = () => {
    if (gone) return; gone = true;
    send({ t: "bye" }); clearInterval(timer);
    setTimeout(() => { client.removeChannel(channel); client.disconnect(); }, 100);
    peers.clear(); on.players();
  };

  // A message arrived. Ignore anything badly formed.
  channel.on("broadcast", { event: "m" }, ({ payload: m }) => {
    if (gone || !m || typeof m.id !== "string" || !/^[A-Z2-9]{8}$/.test(m.id)) return;
    if (barred.has(m.id)) return;
    let p = peers.get(m.id), fresh = false;
    if (m.t === "shut") { if (m.to === id && !peers.size) { leave(); on.status("locked"); } return; }      // only believed while nobody has let us in
    if (m.t === "bye") { if (peers.delete(m.id)) { on.players(); on.news(p, "out"); } return; }
    if (m.t === "hi" && allowed.paint.includes(m.paint) && allowed.car.includes(m.car) && Number.isFinite(m.since)) {   // since = a time stamp
      if (!p) {
        if (locked && !known.has(m.id)) { if (hostId() === id) send({ t: "shut", to: m.id }); return; }      // a friend whose connection dropped may come back
        if (peers.size >= MAX_PLAYERS - 1) {
          // Full. Whoever arrived last is the one who leaves.
          if (m.since < since) { leave(); on.status("full"); }
          else if (!m.reply) hello(true);                  // say hello anyway, so they see it is full
          return;
        }
        p = { id: m.id, k: "", p: null, time: null }; peers.set(m.id, p); known.add(m.id); fresh = true;
      }
      // The extras are optional. Anything unknown counts as the first in its list (plain, white, chrome).
      const extra = k => allowed[k].includes(m[k]) ? m[k] : allowed[k][0];
      Object.assign(p, { paint: m.paint, car: m.car, pattern: extra("pattern"), second: extra("second"), rims: extra("rims"), since: m.since, at: performance.now() }); on.players(); if (fresh) on.news(p, "in");
      if (!m.reply) hello(true);
      return;
    }
    if (!p) {                                              // unknown sender, such as someone whose connection dropped: ask who they are
      if (performance.now() - asked > 3000) { asked = performance.now(); hello(false); }
      return;
    }
    p.at = performance.now();
    // "s" = where their car is, "go" = they started a race, "next" = they picked what comes after this one, "done" = they finished, "tag" = who is
    // it, "ready", "ping", "pong" and "set" = starting together, "tagged" = how long they were it, "lock" and "out" = the host locked the room or removed somebody.
    if (m.t === "s" && (m.k === "" || TRACK.test(m.k)) && Array.isArray(m.p) && m.p.length === 7 && m.p.every(num)) { const moved = p.k !== m.k; p.k = m.k; p.p = m.p; p.seen = p.at; p.sent = Number.isFinite(m.at) ? m.at : undefined; if (moved) on.players(); }
    else if (m.t === "go" && typeof m.k === "string" && TRACK.test(m.k)) { for (const q of peers.values()) q.time = null; on.go(p, m.k); }
    else if (((m.t === "ready" && typeof m.k === "string" && TRACK.test(m.k)) || ((m.t === "ping" || m.t === "pong") && whole(m.n, 99))
      || (m.t === "set" && typeof m.k === "string" && m.left && typeof m.left === "object" && Object.values(m.left).every(v => num(v) && v < 2e4)))) on.sync(p, m);
    else if (m.t === "next" && typeof m.k === "string" && TRACK.test(m.k)) on.next(p, m.k);
    else if (m.t === "done" && typeof m.k === "string" && TRACK.test(m.k) && num(m.time) && m.time > 5) { p.time = m.time; p.timeOn = m.k; p.counted = false; on.done(p); }
    else if (m.t === "lock" && hostId() === p.id) { locked = m.on === true; on.lock(); }
    else if (m.t === "out" && hostId() === p.id) { if (m.to === id) { leave(); on.status("removed"); } else drop(m.to); }
    else if (m.t === "tag" && OPEN.test(m.k) && whole(m.r, 1e9) && whole(m.n, 9999) && (m.it === id || peers.has(m.it)) && num(m.left) && m.left >= 0 && m.left < 1000) on.tag(p, { k: m.k, r: m.r, n: m.n, it: m.it, left: m.left, go: m.go === true });
    else if (m.t === "tagged" && whole(m.r, 1e9) && num(m.secs) && m.secs >= 0) on.tagged(p, { r: m.r, secs: m.secs, late: m.late === true });
    else if (m.t === "say" && Number.isInteger(m.n) && LINES[m.n] && p.at - (p.said || -9e9) > 1000) { p.said = p.at; on.news(p, m.n); }
  });

  // Join the room and say hello.
  channel.subscribe(status => {
    if (gone) return;
    if (status === "SUBSCRIBED") { joined = true; hello(false); on.status("in"); }
    else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") { joined = false; on.status("error"); }     // it keeps trying by itself
  });

  // Every 40 ms: drop players who have gone quiet, and send your position when it is due.
  timer = setInterval(() => {
    const now = performance.now();
    for (const [key, p] of peers) if (now - p.at > 9000) { peers.delete(key); on.players(); on.news(p, "out"); }
    if (!peers.size) return;                               // alone: send nothing
    const state = me();
    if (now - last < (state.k ? GAPS[peers.size] : 1000) - 10) return;
    last = now; send({ t: "s", ...state, at: Math.round(now) });      // at = our clock, so that friends can draw the car smoothly (glide.js)
  }, 40);

  return {
    code, id, since, peers, leave,
    go(k) { for (const p of peers.values()) p.time = null; send({ t: "go", k }); },
    next(k) { send({ t: "next", k }); },
    say(n) { send({ t: "say", n }); },
    tell(message) { send(message); },                      // a message about a game of tag
    done(k, time) { send({ t: "done", k, time }); },
    get host() { return hostId() === id; }, get locked() { return locked; },
    lock(yes) { if (hostId() !== id) return; locked = yes; send({ t: "lock", on: yes }); on.lock(); },
    remove(who) { if (hostId() !== id || !peers.has(who)) return; send({ t: "out", to: who }); drop(who); },
    change(part) { Object.assign(look, part); hello(true); }
  };
}
