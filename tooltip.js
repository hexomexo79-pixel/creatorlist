// The little popup that lists levels when you hover (or tap, on phones)
// a number, a column header, or a gauntlet / map pack chip.

const tip = document.createElement("div");
tip.id = "tip";
document.body.appendChild(tip);

let tipCell = null;
const canHover = window.matchMedia("(hover: hover)").matches;

function hideTip() {
  tip.style.display = "none";
  tipCell = null;
}

// keep the popup on screen
function placeTip(x, y) {
  const w = tip.offsetWidth, h = tip.offsetHeight;
  let left = x + 16, top = y + 16;
  if (left + w > window.innerWidth - 8) left = x - w - 16;
  if (top + h > window.innerHeight - 8) top = y - h - 16;
  left = Math.max(8, left);
  top = Math.max(8, top);
  tip.style.left = (left + window.scrollX) + "px";
  tip.style.top = (top + window.scrollY) + "px";
}

function headerTip(key) {
  if (key === "levels") {
    const total = all.reduce((sum, c) => sum + c.levels, 0);
    return `<b style="background:#e6e6e6">Levels</b><div>Total on the server: ${total}</div>`;
  }
  const t = TYPES.find(x => x.key === key);
  const total = all.reduce((sum, c) => sum + c[t.key], 0);
  const most = Math.max(0, ...all.map(c => c[t.key]));
  const names = all.filter(c => c[t.key] === most).map(c => c.name);
  return `<b style="background:var(--${t.key})">${t.name}</b><div>Total on the server: ${total}</div>` +
    (most > 0 ? `<div>Most: ${names.map(esc).join(", ")} (${most})</div>` : `<div>Most: nobody yet</div>`);
}

function packTip(packName, creatorName) {
  const pack = MAPPACKS.concat(GAUNTLETS).find(p => p.name === packName);
  const c = all.find(x => x.name === creatorName);
  const levels = (c && ((c.packs && c.packs[pack.name]) || (c.gauntlets && c.gauntlets[pack.name]))) || [];
  return `<b style="background:${pack.bg};color:${pack.dark ? "#111" : "#fff"}">${esc(pack.name)} (${levels.length})</b>` +
    levels.map(n => `<div>${esc(n)}</div>`).join("");
}

function creatorTip(creatorName, key) {
  if (key === "all") {
    const list = allLevelsOf[creatorName] || [];
    return `<b style="background:#e6e6e6">Levels (${list.length})</b>` +
      list.map(([name, tier]) => `<div><span class="sw" style="background:var(--${tier})"></span>${esc(name)}</div>`).join("");
  }
  const names = (levelsOf[creatorName] || {})[key] || [];
  const t = TYPES.find(x => x.key === key);
  return `<b style="background:var(--${t.key})">${t.name} (${names.length})</b>` +
    names.map(n => `<div>${esc(n)}</div>`).join("");
}

function showTip(el, e) {
  const d = el.dataset;
  if (d.h) tip.innerHTML = headerTip(d.h);
  else if (d.p) tip.innerHTML = packTip(d.p, d.c);
  else tip.innerHTML = creatorTip(d.c, d.t);

  tip.style.display = "block";
  tipCell = el;
  if (canHover && e) {
    placeTip(e.clientX, e.clientY);
  } else {
    const r = el.getBoundingClientRect();
    placeTip(r.left - 16, r.bottom - 12);
  }
}

document.addEventListener("click", e => {
  const el = e.target.closest(".tip");
  if (el) {
    if (canHover) return;
    if (tipCell === el) hideTip();
    else showTip(el, e);
  } else if (!e.target.closest("#tip")) {
    hideTip();
  }
});

if (canHover) {
  document.addEventListener("mouseover", e => {
    const el = e.target.closest(".tip");
    if (el) {
      if (el !== tipCell) showTip(el, e);
    } else if (!e.target.closest("#tip")) {
      hideTip();
    }
  });
  document.addEventListener("mousemove", e => {
    if (tipCell) placeTip(e.clientX, e.clientY);
  });
}
