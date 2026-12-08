// Creator profiles. Anyone who shows up in ratings.js but isn't listed
// here still gets ranked, they just won't have a color or description.
//
// Fields (all optional except name):
//   color, description, facts: [..], page: true (profile even outside top 10)
//   gauntlets: { "Gauntlet Name": ["Level"] }, packs: { "Pack Name": ["Level"] }
//   top1Demon, mostLiked, monthly, mappack, since, bestLevel

const LAST_UPDATED = "November 14th, 2026";

const DEFAULT_COLOR = "#e3a63b";

const PROFILE_FORM = "https://docs.google.com/forms/d/1NpXxjZQJBfApNI-GsScqj59VGiW2i7knS7r6YsF9K78/viewform";

const GAUNTLETS = [
  { name: "Prismatic Gauntlet",   bg: "linear-gradient(90deg,#00d9c0,#1f6bff,#b04dff)" },
];
const MAPPACKS = [
  { name: "Arcade Trilogy",       bg: "linear-gradient(90deg,#ff3d9a,#ff8a3d)" },
  { name: "Pizza in the Oven",    bg: "linear-gradient(90deg,#ef4b3a,#f5a03a,#ffd95c)", dark: true },
  { name: "30 Second Challenges", bg: "linear-gradient(90deg,#ffe14d,#ffa62e)", dark: true },
];

const CREATORS = [
  { name: "Beeguy", color: "#ffb6d0", monthly: true,
    description: "Consistently puts out high quality levels, with many in his Commatose-inspired style. Best known for his polished decoration.",
    facts: ["First and only creator to make a mythic"] },
  { name: "Syne", color: "#5ce8b5", gauntlets: { "Prismatic Gauntlet": ["Prismania"] }, monthly: true, mostLiked: true, mappack: true,
    packs: { "Arcade Trilogy": ["Tumba", "Thumper", "Prismania"], "Pizza in the Oven": ["Every End Leashed"] },
    description: "Known for difficult levels with polished gameplay.",
    facts: ["Created Every End Leashed, the longest rated level (7:41)"] },
  { name: "Electrow", color: "#00d9c0", gauntlets: { "Prismatic Gauntlet": ["Reachout"] }, mappack: true,
    packs: { "Pizza in the Oven": ["Save Me"] },
    description: "Known for her long effect layouts.",
    facts: ["Has the most XL-length levels"] },
  { name: "JPCPro", color: "#d1103a",
    description: "An up and coming creator who builds quickly and has improved a lot.",
    facts: ["Created the Caesium Factorial series"] },
  { name: "EpikGuy", top1Demon: true, color: "#e3a63b",
    description: "Known for difficult effect layouts. He rarely releases levels anymore, but when he does, they're worth playing.",
    facts: ["Created the Shining series", "Created EGG NEVER CLEAR RE, a former top 1 demon"] },
  { name: "Xc4pk", color: "#3e7341", gauntlets: { "Prismatic Gauntlet": ["Xc4pk Adventures"] }, mappack: true,
    packs: { "30 Second Challenges": ["Cloudier", "Blank"] },
    description: "Has some of the best decoration on the server. He doesn't release much these days, but when he does, its peak." },
  { name: "Firelia", color: "#a8ff1a",
    description: "Makes well decorated levels quickly, often easy but they'll occasionally release an absurdly difficult level." },
  { name: "Wizard", color: "#8a1fff", gauntlets: { "Prismatic Gauntlet": ["Colorsway"] },
    description: "Makes well polished easy modern levels.",
    facts: ["Created the legendaries Starfall and Colorsway"] },
  { name: "Quacc", mostLiked: true, color: "#ffee00",
    description: "Heavily contributed to the community, both through his levels and through the server.",
    facts: ["Created the Goldenfyre demonlist", "Server admin"] },
  { name: "Absoluteinf1", color: "#ffd60a", page: true,
    description: "An upcoming, improving creator trying to get a legendary or mythic level with minimal decorating experience." },
  { name: "Emmber", color: "#ff8000", page: true,
    description: "Typically a layout creator who, despite the lacking decoration, puts a lot of time into the gameplay so that most people enjoy it." },
  { name: "Nange", top1Demon: true, color: "#ffb04d", page: true, monthly: true,
    description: "Likes making projects featuring iconic parts or themes :) I've made a few popular levels, but they wouldn't be as special without you guys. Thank you :3 rarr rarr! - Nange",
    facts: ["Created Goldenfyre Challenge, a former top 1 demon", "Started the rarr naming scheme for levels"] },
  { name: "Pure" },
  { name: "3Doffisa", color: "#3ddc5a", page: true, monthly: true,
    description: "Contributed heavily to the community, created Miokii Always Clear and Hosted GDPS News..",
    facts: ["Currently hosting the Grarrief megacollab"] },
  { name: "AltifyNeverDies", color: "#2be36b", gauntlets: { "Prismatic Gauntlet": ["Colors"] }, page: true,
    description: "A dedicated creator, despite being new, he's had a big impact on the community." },
  { name: "Alya", color: "#9caf88", page: true,
    description: "A new creator who makes modern effect levels." },
  { name: "[67] Spec", color: "#721D75", page: true,
    description: "A simple layout creator who is very focused on gameplay.",
    facts: ["Has the most creator points of any creator with only 2 levels"] },
  { name: "Luna", color: "#1fa9ff", page: true,
    description: "A skillful creator who has recently started releasing more levels, recently creating her first legendary: Limbo but rarr ig" },
  { name: "Goldenfyre101", color: "#e3a63b", page: true,
    description: "The owner of the server, he doesnt upload often but his levels are always really fun to play.",
    facts: ["Owner of the Goldenfyre GDPS"] },
  { name: "ShinobiAkira", mostLiked: true, mappack: true, page: true,
    packs: { "30 Second Challenges": ["Alessia High"] } },
  { name: "xxLettucex" },
  { name: "AFiVGDUP" },
  { name: "Hortus", page: true,
    facts: ["Created Xenoscape, the first legendary"] },
  { name: "GooeyG" },
  { name: "Gamer862", top1Demon: true, color: "#ff1a1a", page: true,
    facts: ["Created The Abyss, the current top 1 demon"] },
  { name: "Unnatural" },
  { name: "Lemonix", color: "#ffe11a", page: true,
    facts: ["Created Starlit, the second legendary"] },
  { name: "[CLN] Ke2" },
  { name: "Hyperfixation", color: "#b24dff", page: true },
  { name: "qwerty2048", mappack: true, page: true,
    packs: { "Pizza in the Oven": ["Growing On Me"] } },
  { name: "Kimichii", page: true,
    description: "A creator who does her best to make fun and balanced gameplay, and is learning the basics of decoration.",
    facts: ["Created Fast Travel, an epic rated layout"] },
  { name: "Umi" },
  { name: "Willow" },
  { name: "Spaace" },
  { name: "RecorderChannel" },
  { name: "Lumez" },
  { name: "Charlie11111" },
  { name: "nonnagon" },
  { name: "cheese" },
];
