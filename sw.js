// Lets the game open without an internet connection, after it has been opened once with one.
// Fresh files are always tried first, so an update to the game shows up straight away. The copies
// kept here are only used when there is no connection, or a very slow one.
const CACHE = "boot-sprint-1";
const FILES = ["./", "index.html", "style.css", "game.js", "friends.js", "favicon.svg", "manifest.webmanifest", "icon-192.png", "guide.html", "guide.css", "privacy.html", "privacy.css", "THIRD-PARTY-LICENSES.txt"];

self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
// Remove copies left by an older version of this file (and nobody else's).
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(names => Promise.all(names.filter(n => n.startsWith("boot-sprint-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;     // playing with friends goes straight to the internet
  e.respondWith(answer(e.request));
});
async function answer(request) {
  const cache = await caches.open(CACHE), copy = await cache.match(request, { ignoreSearch: true }) || (request.mode === "navigate" ? await cache.match("index.html") : undefined);
  // "no-cache" asks the server if the file changed, so the page and its code always match.
  const fresh = fetch(request.url, { cache: "no-cache" }).then(r => { if (r.ok && copy) cache.put(request.url.split(/[?#]/)[0], r.clone()); return r; });
  if (!copy) return fresh;
  const slow = new Promise(done => setTimeout(done, 5000));
  return (await Promise.race([fresh.catch(() => null), slow])) || copy;
}
