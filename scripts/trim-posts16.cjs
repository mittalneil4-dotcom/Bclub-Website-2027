const fs = require('fs');
const p = 'src/data/posts.ts';
const code = fs.readFileSync(p, 'utf8');
const key = "export const items: BlogPost[] = [";
const openIdx = code.indexOf(key);
if (openIdx < 0) { console.log('ARR KEY NOT FOUND'); process.exit(1); }
const arrStart = code.indexOf('[', openIdx) + 1;
const arrEnd = code.lastIndexOf(']');
if (arrEnd <= arrStart) { console.log('BRACKETS BAD'); process.exit(1); }
let posts;
try {
  posts = JSON.parse(code.slice(arrStart, arrEnd));
} catch (e) {
  console.log('PARSE FAIL: ' + e.message);
  process.exit(1);
}
console.log('posts before: ' + posts.length);
const dropSlugs = ['zxpwexplainingbusinessone', 'recommendersystems', 'nuclear_industry_1'];
const before = posts.length;
posts = posts.filter((x) => !dropSlugs.includes(x.slug));
console.log('dropped ' + (before - posts.length) + ' | remaining: ' + posts.length);
const oldTitles = {
  'deep_fake': 'DEEP FAKES',
  'private_jets': 'Private Jets: Airlines\u2019 New Frontier',
  'nuclear_industry': 'Nuclear\u2019s Meltdown',
  'economic_implementation': 'Economic Impacts of Arctic Cap melting',
  'oil': 'Oil: Lifeline Of The Middle East',
  'world_bank': 'World Bank and Its Failure',
  'Intro_to_economics': 'Intro to Basic Economics',
  'jayalalithaa': 'Jayalalithaa\u2019s Demise: End of an era',
  'money': 'Money: Hoax or Reality?',
  'subprime_lending': 'Subprime Auto Lending',
  'brexit': 'BREXIT',
  'savetaxes': 'How to save taxes legally',
  'intoconsult': 'Peek into a consultant\u2019s life',
  'VALUATIONS 101  DCF Decoded': 'VALUATIONS 101 : DCF Decoded'
};
let changedTitles = 0;
posts.forEach((x) => {
  if (oldTitles[x.slug] && x.title !== oldTitles[x.slug]) {
    x.title = oldTitles[x.slug];
    changedTitles++;
  }
});
console.log('titles restored to old: ' + changedTitles);
const heroCounts = {};
posts.forEach((x) => {
  heroCounts[x.hero] = (heroCounts[x.hero] || 0) + 1;
});
const dupHeroes = Object.entries(heroCounts).filter(([, n]) => n > 1).map(([h, n]) => h + ' x' + n);
console.log('duplicate hero (same picture twice) AFTER trim: ' + (dupHeroes.length ? JSON.stringify(dupHeroes) : 'NONE'));
const titleCounts = {};
posts.forEach((x) => { titleCounts[x.title] = (titleCounts[x.title] || 0) + 1; });
const dupTitles = Object.entries(titleCounts).filter(([, n]) => n > 1).map(([t, n]) => t + ' x' + n);
console.log('duplicate title (uploaded twice) AFTER trim: ' + (dupTitles.length ? JSON.stringify(dupTitles) : 'NONE'));
const prefix = code.slice(0, arrStart);
const suffix = code.slice(arrEnd);
const out = prefix + JSON.stringify(posts, null, 2) + suffix;
fs.writeFileSync(p, out);
console.log('WROTE ' + p + '  (' + out.length + ' bytes)');
console.log('');
posts.forEach((x, i) => {
  console.log(String(i + 1).padStart(2) + '  ' + x.slug.padEnd(34) + ' | ' + x.title);
});
