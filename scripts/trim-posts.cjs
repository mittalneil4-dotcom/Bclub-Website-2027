const fs = require('fs');
const p = 'src/data/posts.ts';
const code = fs.readFileSync(p, 'utf8');
const arrOpen = code.indexOf('BlogPost[] = [') + 'BlogPost[] = ['.length - 1;
if (code[arrOpen] !== '[') { console.log('bad arrOpen'); process.exit(1); }
const arrClose = code.lastIndexOf(']');
if (code[arrClose] !== ']' || arrClose <= arrOpen) { console.log('bad arrClose'); process.exit(1); }
let posts;
try {
  posts = JSON.parse(code.slice(arrOpen, arrClose + 1));
} catch (e) {
  console.log('JSON parse fail: ' + e.message);
  process.exit(1);
}
console.log('posts before: ' + posts.length);
const drop = new Set(['nuclear_industry_1', 'recommendersystems', 'zxpwexplainingbusinessone']);
posts = posts.filter((x) => !drop.has(x.slug));
const oldTitle = {
  'private_jets': 'Private Jets: Airlines\u2019 New Frontier',
  'nuclear_industry': 'Nuclear\u2019s Meltdown',
  'economic_implementation': 'Economic Impacts of Arctic Cap melting',
  'oil': 'Oil: Lifeline Of The Middle East',
  'world_bank': 'World Bank and Its Failure',
  'jayalalithaa': 'Jayalalithaa\u2019s Demise: End of an era',
  'savetaxes': 'How to save taxes legally',
  'brexit': 'BREXIT',
  'deep_fake': 'DEEP FAKES',
  'money': 'Money: Hoax or Reality?',
  'subprime_lending': 'Subprime Auto Lending',
  'Intro_to_economics': 'Intro to Basic Economics',
  'intoconsult': 'Peek into a consultant\u2019s life',
  'VALUATIONS 101  DCF Decoded': 'VALUATIONS 101 : DCF Decoded'
};
let changed = 0;
posts.forEach((x) => {
  if (oldTitle[x.slug] && x.title !== oldTitle[x.slug]) { x.title = oldTitle[x.slug]; changed++; }
});
console.log('posts after drop: ' + posts.length + '  | titles changed: ' + changed);
const heroSeen = new Map();
let dupHero = [];
posts.forEach((x) => {
  if (heroSeen.has(x.hero)) dupHero.push(x.hero);
  heroSeen.set(x.hero, true);
});
const titleSeen = new Map();
let dupTitle = [];
posts.forEach((x) => {
  if (titleSeen.has(x.title)) dupTitle.push(x.title);
  titleSeen.set(x.title, true);
});
console.log('duplicate HERO after fix: ' + (dupHero.length ? JSON.stringify(dupHero) : 'NONE'));
console.log('duplicate TITLE after fix: ' + (dupTitle.length ? JSON.stringify(dupTitle) : 'NONE'));
console.log('');
const prefix = code.slice(0, arrOpen);
const suffix = code.slice(arrClose + 1);
const out = prefix + JSON.stringify(posts, null, 2) + suffix;
fs.writeFileSync(p, out, 'utf8');
console.log('WROTE ' + p + '  bytes=' + out.length);
console.log('');
posts.forEach((x, i) => {
  console.log(String(i + 1).padStart(2) + '. ' + x.slug.padEnd(34) + ' | ' + x.title.padEnd(42) + ' | ' + x.hero);
});
