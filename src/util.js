// Small helpers used by the other files.
import * as THREE from "three";

export const $ = s => document.querySelector(s);                 // find one element on the page
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));    // keep a number between two limits
export const lerp = (a, b, t) => a + (b - a) * t;                 // blend from a to b (t: 0 to 1)
export const turnTo = (from, to) => Math.atan2(Math.sin(to - from), Math.cos(to - from)); // shortest angle

// Best times and ghosts are saved in this browser only. There are no accounts.
// The try/catch keeps the game working if the browser blocks storage.
// With the admin car (admin.js) nothing that is won may be kept. Then everything except these settings goes into made: a pretend
// store in front of the real one, which is gone when the page is closed or opened again.
const SETTINGS = ["admin", "auto", "autogfx", "big", "brakeDrift", "brakeHelp", "calm", "drive", "fps", "gfx", "help", "keys", "matched", "miles", "mpAge", "music", "muted", "notice", "view", "volume", "weather", "night"];
// The admin car's switch: on or off for this tab only. While it is on (pretending), everything won goes into "made" and is forgotten afterwards.
const SWITCH = "bootsprint.adminOn";
export const pretending = (() => { try { return sessionStorage.getItem(SWITCH) === "1"; } catch { return false; } })();
export const pretend = on => { try { on ? sessionStorage.setItem(SWITCH, "1") : sessionStorage.removeItem(SWITCH); } catch {} };
const made = new Map();
// The browser's storage, with names that begin with "bootsprint.". It never fails: without storage the game just forgets.
export const store = {
  get(k) { try { return JSON.parse(made.has(k) ? made.get(k) : localStorage.getItem("bootsprint." + k)); } catch { return null; } },
  set(k, v) { try { if (pretending && !SETTINGS.includes(k)) made.set(k, JSON.stringify(v)); else localStorage.setItem("bootsprint." + k, JSON.stringify(v)); } catch {} },
  // The names of everything saved.
  names() { try { return [...new Set([...Object.keys(localStorage).filter(k => k.startsWith("bootsprint.")).map(k => k.slice(11)), ...made.keys()])]; } catch { return []; } },
  // Delete every saved item whose name passes the test.
  drop(test) { for (const k of [...made.keys()]) if (test(k)) made.delete(k); try { for (const k of Object.keys(localStorage)) if (k.startsWith("bootsprint.") && test(k.slice(11))) localStorage.removeItem(k); } catch {} }
};

// Ask the browser not to clear what is saved when the device runs low on space. Most browsers decide this by themselves without a word.
// Firefox would interrupt the player with a question, so it isn't asked there.
export function keepSafe() { if (!/Firefox/.test(navigator.userAgent)) try { navigator.storage?.persist?.().catch(() => {}); } catch {} }

// mat() hands out surface colours and reuses them, which keeps the game fast.
const mats = new Map();
export function mat(color, extra) {
  const key = color + JSON.stringify(extra || {});
  if (!mats.has(key)) mats.set(key, new THREE.MeshLambertMaterial({ color, flatShading: true, ...extra }));
  return mats.get(key);
}

// A coloured block, the building piece for a lot of the world.
export function box(w, h, d, color, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
  m.position.set(x, y, z); m.castShadow = true; parent?.add(m); return m;
}

// Paint one sign, 512 wide and "tall" high, with its top left corner at x, y.
function paintSign(g, x, y, tall, text, bg, fg) {
  g.fillStyle = bg; g.fillRect(x, y, 512, tall);
  g.fillStyle = "#3d8bff"; g.fillRect(x, y + tall - 10, 512, 10);
  let size = tall * .5; g.font = `700 ${size}px system-ui, sans-serif`;
  while (g.measureText(text).width > 470) g.font = `700 ${--size}px system-ui, sans-serif`;
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, x + 256, y + tall / 2);
}
// The drawn picture of a sign, as something that can be put on it.
const signFace = c => { const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ map }); };
// The two colours that signs are written in.
const DARK = "#10141c", WHITE = "#ffffff";

// Text drawn onto a flat sign.
export function label(text, w, h, bg = DARK, fg = WHITE) {
  const c = document.createElement("canvas"); c.width = 512; c.height = Math.round(512 * h / w);
  paintSign(c.getContext("2d"), 0, 0, c.height, text, bg, fg);
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), signFace(c));
}

// Make a sign readable from behind too. (Showing the one face from both sides would mirror its words.)
export function bothSides(face) { const back = new THREE.Mesh(face.geometry, face.material); back.rotation.y = Math.PI; back.position.z = -.02; face.add(back); return face; }

// All the signs of one track painted onto a single sheet, so they can be drawn together.
// Call sign() for each one, then paint() once at the end; "surface" is the painted sheet.
export function signSheet() {
  const kinds = new Map(), faces = [];
  return {
    sign(text, w, h, bg = DARK, fg = WHITE) {
      const tall = Math.round(512 * h / w), key = [text, tall, bg, fg].join("|");
      if (!kinds.has(key)) kinds.set(key, { text, tall, bg, fg });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h)); faces.push([mesh, kinds.get(key)]); return mesh;
    },
    paint() {
      // Stack the signs in two columns, always adding to the shorter one.
      const ends = [0, 0];
      for (const k of kinds.values()) { const col = ends[0] <= ends[1] ? 0 : 1; k.x = col * 516; k.y = ends[col]; ends[col] += k.tall + 4; }
      const c = document.createElement("canvas"); c.width = 1028; c.height = Math.max(4, ...ends); const g = c.getContext("2d");
      for (const k of kinds.values()) paintSign(g, k.x, k.y, k.tall, k.text, k.bg, k.fg);
      const material = this.surface = signFace(c);
      for (const [mesh, k] of faces) {
        const uv = mesh.geometry.attributes.uv; mesh.material = material;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, (k.x + uv.getX(i) * 512) / c.width, 1 - (k.y + (1 - uv.getY(i)) * k.tall) / c.height);
      }
    }
  };
}

// rng() gives "random" numbers that repeat exactly for the same seed, and hash() turns text
// (such as today's date) into a seed. That is how everyone gets the same daily track.
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = a + 0x6D2B79F5 >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
// Turns text into a number, always the same one for the same text. The random numbers of a track start from it.
export function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }

// The wide glow round the sun: strongest in the middle and gone long before the edge, so no circle shows in the sky.
let glowTex = null;
export function softGlow() {
  if (glowTex) return glowTex;
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d"), fade = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (let i = 0; i <= 12; i++) { const a = i / 12; fade.addColorStop(a, `rgba(255,255,255,${((1 - a) ** 2.4).toFixed(3)})`); }
  g.fillStyle = fade; g.fillRect(0, 0, 128, 128);
  return glowTex = new THREE.CanvasTexture(c);
}
// A soft round dot, drawn once and shared by smoke, clouds and light halos.
let dotTex = null;
export function softDot() {
  if (dotTex) return dotTex;
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d"), fade = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, "rgba(255,255,255,1)"); fade.addColorStop(.45, "rgba(255,255,255,.65)"); fade.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = fade; g.fillRect(0, 0, 64, 64);
  return dotTex = new THREE.CanvasTexture(c);
}
