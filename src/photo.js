// Saving a picture of the game. The picture is made in the player's own browser and goes only
// where they put it: into their downloads, or into their phone's share menu.

// canvas = the 3D picture, words = the line written in the corner, share = use the phone's share menu.
// Returns what happened, to show to the player.
export async function savePhoto(canvas, words, name, share) {
  // Copy the picture and write the line on it.
  const c = document.createElement("canvas"); c.width = canvas.width; c.height = canvas.height;
  const g = c.getContext("2d"); g.drawImage(canvas, 0, 0);
  const size = Math.round(Math.max(14, Math.min(c.width, c.height) * .034)), pad = size, top = c.height - size * 2.1;
  g.font = `italic 800 ${size}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  while (g.measureText(words).width > c.width - pad * 3 && words.includes(",")) words = words.slice(0, words.lastIndexOf(","));   // too long: leave off the end
  const wide = g.measureText(words).width;
  g.fillStyle = "rgba(11,14,22,.72)"; g.beginPath(); g.moveTo(0, top); g.lineTo(wide + pad * 2.6, top); g.lineTo(wide + pad * 2, c.height); g.lineTo(0, c.height); g.fill();
  g.fillStyle = "#ffd21f"; g.fillRect(0, top, size * .3, size * 2.1);
  g.fillStyle = "#fff"; g.fillText(words, pad, c.height - size * .72);
  const blob = await new Promise(done => c.toBlob(done, "image/png")); if (!blob) return "The photo could not be made.";
  const file = new File([blob], name, { type: "image/png" });
  if (share && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return ""; } catch (e) { if (e.name === "AbortError") return ""; /* otherwise download it below */ }
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  return "Photo saved to your downloads.";
}
