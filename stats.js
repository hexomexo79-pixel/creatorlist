// Turns RATING_LOG into per-creator totals, the ranking, and the
// level lists the tooltips use.

const counts = {};
for (const [, creator, code] of RATING_LOG) {
  const key = RATING_KEYS[code];
  counts[creator] = counts[creator] || {};
  counts[creator][key] = (counts[creator][key] || 0) + 1;
}

// people with rated levels who aren't in creators.js yet
const known = new Set(CREATORS.map(c => c.name));
const missing = Object.keys(counts).filter(name => !known.has(name));
missing.forEach(name => console.warn("not in CREATORS, added automatically:", name));

const weeklyCreators = new Set(WEEKLY_LEVELS.map(l => l[1]));

const all = CREATORS
  .concat(missing.map(name => ({ name })))
  .filter(c => counts[c.name])
  .map((c, i) => {
    const out = { ...c, order: i, levels: 0, points: 0, slug: slug(c.name), weekly: weeklyCreators.has(c.name) };
    for (const t of TYPES) {
      const n = counts[c.name][t.key] || 0;
      out[t.key] = n;
      out.levels += n;
      out.points += n * t.pts;
    }
    out.gauntletCreator = Object.keys(c.gauntlets || {}).length > 0;
    out.mappackCreator = !!c.mappack || Object.keys(c.packs || {}).length > 0;
    out.expert = out.legendary + out.mythic > 0;
    return out;
  });

// ties go to whoever has fewer levels, then to whoever is listed first
const ranked = all.slice().sort((a, b) => b.points - a.points || a.levels - b.levels || a.order - b.order);
ranked.forEach((c, i) => {
  c.rank = i + 1;
  c.hasPage = c.rank <= 10 || c.page === true;
});

RECORDS.forEach(r => r.max = Math.max(...all.map(r.get)));

// newest first, grouped by tier (levelsOf) and all together (allLevelsOf)
const levelsOf = {};
const allLevelsOf = {};
for (const [level, creator, code] of RATING_LOG.slice().reverse()) {
  const key = RATING_KEYS[code];
  levelsOf[creator] = levelsOf[creator] || {};
  levelsOf[creator][key] = levelsOf[creator][key] || [];
  levelsOf[creator][key].push(level);
  allLevelsOf[creator] = allLevelsOf[creator] || [];
  allLevelsOf[creator].push([level, key]);
}

// replay the log day by day and remember everyone who was #1 at some point
const everTop1 = new Set();
{
  const order = {}, pts = {}, lvls = {};
  all.forEach((c, i) => order[c.name] = i);

  const byDate = RATING_LOG
    .map((r, i) => ({ r, i }))
    .sort((a, b) => (a.r[3] || "").localeCompare(b.r[3] || "") || a.i - b.i);

  for (const { r } of byDate) {
    const creator = r[1];
    pts[creator] = (pts[creator] || 0) + pointsFor(r[2]);
    lvls[creator] = (lvls[creator] || 0) + 1;
    const leader = Object.keys(pts).sort((x, y) =>
      pts[y] - pts[x] || lvls[x] - lvls[y] || (order[x] ?? 999) - (order[y] ?? 999))[0];
    everTop1.add(leader);
  }
}
