// The speedometer: a round dial with a ring of revs and a needle that climbs through six gears.
// The gears are only for show; the car drives itself through them.
const GEARS = [0, 45, 85, 125, 165, 205];            // km/h where each gear begins
const FROM = Math.PI * .75, TO = Math.PI * 2.25;     // three quarters of a circle, open at the bottom

// Which gear a speed (km/h) is in, and how hard the engine is revving (0 to 1).
// The dial and the engine sound both use this, so they always agree.
export function revs(kmh) {
  let gear = 1; while (gear < GEARS.length && kmh >= GEARS[gear]) gear++;
  const lo = GEARS[gear - 1], hi = GEARS[gear] ?? 250;
  return { gear, rpm: kmh < 1 ? .08 : .3 + .68 * Math.min(1, (kmh - lo) / (hi - lo)) };
}

export function makeTach(canvas) {
  const g = canvas.getContext("2d"), k = 2, W = canvas.width, H = canvas.height;
  canvas.width = W * k; canvas.height = H * k; g.scale(k, k);
  let needle = 0;
  return {
    // kmh = speed, boosting = nitro is on, dt = seconds since the last picture.
    // Draw the dial for this speed. Returns the gear to show ("N" when stopped).
    draw(kmh, boosting, dt) {
      const { gear, rpm } = revs(kmh);
      needle += (rpm - needle) * Math.min(1, dt * 12);
      const cx = W / 2, cy = H / 2, r = Math.min(W, H) / 2 - 9, at = f => FROM + (TO - FROM) * f;
      g.clearRect(0, 0, W, H); g.lineCap = "butt";
      g.beginPath(); g.arc(cx, cy, r + 8, 0, Math.PI * 2);  // dark face with a thin rim
      g.fillStyle = "rgba(9,12,22,.8)"; g.fill(); g.lineWidth = 1.5; g.strokeStyle = boosting ? "#35d6ff" : "rgba(255,255,255,.3)"; g.stroke();
      for (let i = 0; i < 30; i++) {                        // cyan segments, orange towards the top of each gear
        const f = i / 30, lit = f < needle;
        g.beginPath(); g.arc(cx, cy, r, at(f), at(f + .025));
        g.lineWidth = 9; g.strokeStyle = !lit ? "rgba(255,255,255,.15)" : f > .66 ? "#ff9a2e" : "#35d6ff";
        g.shadowColor = g.strokeStyle; g.shadowBlur = lit ? (boosting ? 14 : 6) : 0;
        g.stroke();
      }
      g.shadowBlur = 0;
      const a = at(needle);
      g.beginPath(); g.moveTo(cx + Math.cos(a) * r * .68, cy + Math.sin(a) * r * .68); g.lineTo(cx + Math.cos(a) * (r + 5), cy + Math.sin(a) * (r + 5));
      g.lineWidth = 3; g.strokeStyle = "#ffffff"; g.stroke();
      return kmh < 1 ? "N" : String(gear);
    }
  };
}
