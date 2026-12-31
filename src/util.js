// Small helpers used by the other files.
import * as THREE from "three";

export const $ = s => document.querySelector(s);                 // find one element on the page
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));    // keep a number between two limits
export const lerp = (a, b, t) => a + (b - a) * t;                 // blend from a to b (t: 0 to 1)
export const turnTo = (from, to) => Math.atan2(Math.sin(to - from), Math.cos(to - from)); // shortest angle

// Best times and ghosts are saved in this browser only. There are no accounts.
// The try/catch keeps the game working if the browser blocks storage.
export const store = {
  get(k) { try { return JSON.parse(localStorage.getItem("bootsprint." + k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem("bootsprint." + k, JSON.stringify(v)); } catch {} },
  // The names of everything saved.
  names() { try { return Object.keys(localStorage).filter(k => k.startsWith("bootsprint.")).map(k => k.slice(11)); } catch { return []; } },
  // Delete every saved item whose name passes the test.
  drop(test) { try { for (const k of Object.keys(localStorage)) if (k.startsWith("bootsprint.") && test(k.slice(11))) localStorage.removeItem(k); } catch {} }
};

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

// Text drawn onto a flat sign.
export function label(text, w, h, bg = "#10141c", fg = "#ffffff") {
  const c = document.createElement("canvas"); c.width = 512; c.height = Math.round(512 * h / w);
  const g = c.getContext("2d"); g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = "#3d8bff"; g.fillRect(0, c.height - 10, c.width, 10);
  let size = c.height * .5; g.font = `700 ${size}px system-ui, sans-serif`;
  while (g.measureText(text).width > 470) g.font = `700 ${--size}px system-ui, sans-serif`;
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 256, c.height / 2);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
}

// rng() gives "random" numbers that repeat exactly for the same seed, and hash() turns text
// (such as today's date) into a seed. That is how everyone gets the same daily track.
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = a + 0x6D2B79F5 >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }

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
