// Rating tiers and all the role tags shown on the home page and profiles.

const TYPES = [
  { key: "rate",      name: "Rates",     pts: 1 },
  { key: "featured",  name: "Features",  pts: 2 },
  { key: "epic",      name: "Epics",     pts: 3 },
  { key: "legendary", name: "Legendary", pts: 4 },
  { key: "mythic",    name: "Mythics",   pts: 5 },
];

// letters used in ratings.js
const RATING_KEYS = { R: "rate", F: "featured", E: "epic", L: "legendary", M: "mythic" };

function pointsFor(code) {
  const type = TYPES.find(t => t.key === RATING_KEYS[code]);
  return type ? type.pts : 0;
}

// handed out automatically based on the rating log
const ACHIEVEMENT_ROLES = {
  top1:       { name: "Top 1 Creator",        bg: "#d9473c" },
  formerTop1: { name: "Former Top 1 Creator", bg: "#f27c1a" },
  weekly:     { name: "Weekly Demon",         bg: "#9b3dff" },
  mostLiked:  { name: "Most Liked Level",     bg: "#22c55e" },
};

// whoever has the most of each tier (max gets filled in by stats.js)
const RECORDS = [
  { name: "Most Rates",       get: c => c.rate,      color: "rate" },
  { name: "Most Features",    get: c => c.featured,  color: "featured" },
  { name: "Most Epics",       get: c => c.epic,      color: "epic" },
  { name: "Most Legendaries", get: c => c.legendary, color: "legendary" },
  { name: "Most Mythics",     get: c => c.mythic,    color: "mythic" },
];

const SPECIAL_ROLES = [
  { name: "Top 1 Level", flag: "top1Demon", bg: "linear-gradient(90deg,#fff3a3,#ffb81f,#f0542b)", dark: true,
    how: "For creators who have made a top 1 level, past and present." },
  { name: "Gauntlet Creator", flag: "gauntletCreator", bg: "linear-gradient(90deg,#0b3d91,#1580d8,#00cfe8)",
    how: "For creators whose level got into a gauntlet." },
  { name: "Mappack Creator", flag: "mappackCreator", bg: "linear-gradient(90deg,#ff2e93,#ff7a1a,#ffd23f)", dark: true,
    how: "For creators who have a level in a map pack." },
  { name: "Monthly Awards", flag: "monthly", bg: "linear-gradient(90deg,#ffd23f,#8fdc4a,#1fbf75)", dark: true,
    how: "For the winners of the monthly awards, hosted by Syne." },
  { name: "Expert Creator", flag: "expert", bg: "linear-gradient(90deg,#8ad7ff,#ff9ad5)", dark: true,
    how: "For creators who have made a legendary or higher level." },
];

// inline style for a role tag (records use the tier colors, the rest have their own bg)
function tagStyle(role) {
  if (role.color) return `background:var(--${role.color});color:#111`;
  return `background:${role.bg}` + (role.dark ? ";color:#111" : "");
}
