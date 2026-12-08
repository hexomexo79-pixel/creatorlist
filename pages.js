// The three pages: home, the list itself, and creator profiles.

const app = document.getElementById("app");

const OWNER_ICON = `<svg viewBox="0 0 24 24" aria-label="Owner"><path fill="currentColor" d="M2 7l5 4 5-7 5 7 5-4-2 12H4z"/></svg>`;
const HELPER_ICON = `<svg viewBox="0 0 24 24" aria-label="Helper"><circle cx="9" cy="7" r="4" fill="currentColor"/><path fill="currentColor" d="M1 21c0-4.4 3.6-8 8-8 1.5 0 2.9.4 4.1 1.1A6 6 0 0 0 12 21z"/><circle cx="18" cy="18" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="M18 12.5v2M18 21.5v2M12.5 18h2M21.5 18h2M14.1 14.1l1.4 1.4M20.5 20.5l1.4 1.4M14.1 21.9l1.4-1.4M20.5 15.5l1.4-1.4"/></svg>`;

function homePage() {
  const tag = r => `<span class="tag" style="margin:0;${tagStyle(r)}">${r.name}</span>`;

  app.innerHTML = `
    <div class="homegrid">
      <div>
        <h1>Goldenfyre Creatorlist</h1>
        <p>The official creator point list for the Goldenfyre GDPS.</p>
        <p style="margin:18px 0"><a class="btn" href="#list">Creatorlist</a></p>

        <h2>List Editors</h2>
        <p class="editor">${OWNER_ICON}Syne_49378</p>
        <p class="editor">${HELPER_ICON}Mesh9596</p>

        <h2>Edit your profile</h2>
        <p>Want to change your description, facts or profile color? Fill out the form.</p>
        <p style="margin:12px 0"><a class="btn" href="${PROFILE_FORM}" target="_blank" rel="noopener">Profile change form</a></p>
      </div>
      <div>
        <h2>Roles</h2>
        <div class="rolebox">
          <div class="rolerow">${Object.values(ACHIEVEMENT_ROLES).map(tag).join("")}</div>
          <div class="rolerow">${RECORDS.map(tag).join("")}</div>
        </div>

        <h2>Special Roles</h2>
        <div class="rolebox special">
          ${SPECIAL_ROLES.map(r => tag(r) + `<p>${r.how}</p>`).join("")}
        </div>
      </div>
    </div>`;
  document.title = "Goldenfyre Creatorlist";
}

// the "Levels" cell and one cell per tier, shared by the list and profiles
function levelsCell(c) {
  if (!c.levels) return `<td class="c">0</td>`;
  return `<td class="c tip" data-c="${esc(c.name)}" data-t="all">${c.levels}</td>`;
}

function tierCell(c, t) {
  const n = c[t.key];
  const extra = n ? ` data-c="${esc(c.name)}" data-t="${t.key}"` : "";
  return `<td class="c${n ? " tip" : " zero"}" style="background:var(--${t.key})"${extra}>${n}</td>`;
}

function nameCell(c) {
  if (!c.hasPage) return `<span class="nolink">${esc(c.name)}</span>`;
  const cls = c.rank === 1 ? "name first" : "name";
  return `<a class="${cls}" style="${accentStyle(c)}" href="#${c.slug}">${esc(c.name)}</a>`;
}

function listPage() {
  const rows = ranked.map(c => `
    <tr data-n="${esc(c.name.toLowerCase())}">
      <td class="rk">#${c.rank}</td>
      <td class="left">${nameCell(c)}</td>
      <td class="pts">${c.points}</td>
      ${levelsCell(c)}
      ${TYPES.map(t => tierCell(c, t)).join("")}
    </tr>`).join("");

  app.innerHTML = `
    <h1>Creatorlist</h1>
    <p class="muted small" style="line-height:1.6">Tap a number to see the creator's levels.<br>Last updated: ${esc(LAST_UPDATED)}</p>
    <div class="tablebox" style="margin-top:14px">
      <table class="list">
        <tr>
          <th>Rank</th>
          <th class="left">Creator</th>
          <th class="pts">Creator Points</th>
          <th class="c tip" data-h="levels">Levels</th>
          ${TYPES.map(t => `<th class="c tip" data-h="${t.key}" style="background:var(--${t.key})">${t.name}</th>`).join("")}
        </tr>
        ${rows}
      </table>
    </div>`;
  document.title = "Creatorlist - GCL";
}

function profileTags(c) {
  const special = SPECIAL_ROLES.filter(r => c[r.flag]);

  const earned = [];
  if (c.rank === 1) earned.push(ACHIEVEMENT_ROLES.top1);
  else if (everTop1.has(c.name)) earned.push(ACHIEVEMENT_ROLES.formerTop1);
  if (c.weekly) earned.push(ACHIEVEMENT_ROLES.weekly);
  if (c.mostLiked) earned.push(ACHIEVEMENT_ROLES.mostLiked);
  earned.push(...RECORDS.filter(r => r.max > 0 && r.get(c) === r.max));

  const tag = r => `<span class="tag" style="${tagStyle(r)}">${r.name}</span>`;
  return (special.length ? `<div>${special.map(tag).join("")}</div>` : "") +
    `<div style="margin-top:${special.length ? "4px" : "0"}">${earned.map(tag).join("")}</div>`;
}

function packChips(c) {
  const chip = (pack) => `<span class="tag tip" data-p="${esc(pack.name)}" data-c="${esc(c.name)}" ` +
    `style="margin:0;font-size:12px;padding:3px 8px;${tagStyle(pack)}">${esc(pack.name)}</span>`;

  const gauntlets = Object.keys(c.gauntlets || {}).map(n => GAUNTLETS.find(g => g.name === n));
  const packs = Object.keys(c.packs || {}).map(n => MAPPACKS.find(p => p.name === n));
  const chips = gauntlets.concat(packs).filter(Boolean).map(chip);

  if (!chips.length) return "";
  return `<h2>Gauntlets &amp; Map Packs</h2><div style="display:flex;flex-wrap:wrap;gap:6px">${chips.join("")}</div>`;
}

function profilePage(c) {
  const facts = [];
  if (c.since) facts.push("Creator since " + c.since);
  if (c.bestLevel) facts.push("Best level: " + c.bestLevel);
  facts.push(...(c.facts || []));

  app.innerHTML = `
    <div class="prof" style="${accentStyle(c)}">
      <p><a class="name plain small" href="#list">&lt; Back to list</a></p>
      <h1><span>${esc(c.name)}</span><span class="rk">#${c.rank}</span></h1>
      <table class="info">
        <tr><td>Creator Points</td><td>${c.points}</td></tr>
      </table>
      ${profileTags(c)}
      ${c.description ? `<p style="margin-top:16px">${esc(c.description)}</p>` : ""}
      ${packChips(c)}

      <h2>Levels</h2>
      <div class="tablebox">
        <table class="list" style="width:auto;min-width:0">
          <tr><th class="c">Levels</th>${TYPES.map(t => `<th class="c" style="background:var(--${t.key})">${t.name}</th>`).join("")}</tr>
          <tr>${levelsCell(c)}${TYPES.map(t => tierCell(c, t)).join("")}</tr>
        </table>
      </div>

      <h2>Facts</h2>
      <div class="facts">
        ${facts.length ? `<ul>${facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : `<p class="muted">No facts yet.</p>`}
      </div>
    </div>`;
  document.title = c.name + " - GCL";
}
