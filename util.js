// Small helpers used all over the place.

function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}

function slug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// black or white text, whichever reads better on the given color
function onColor(hex) {
  if (hex.toLowerCase() === DEFAULT_COLOR.toLowerCase()) return "#fff";
  const n = parseInt(hex.slice(1), 16);
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? "#111" : "#fff";
}

function accentStyle(creator) {
  const col = creator.color || DEFAULT_COLOR;
  return `--accent:${col};--on:${onColor(col)}`;
}
