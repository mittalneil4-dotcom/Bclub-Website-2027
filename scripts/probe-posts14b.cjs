const fs = require('fs');
const code = fs.readFileSync('src/data/posts.ts', 'utf8');
function grab(re) {
  const out = [];
  let m;
  while ((m = re.exec(code))) out.push(m[1]);
  return out;
}
const slugs = grab(/"slug":\s*"([^"]+)"/g);
const titles = grab(/"title":\s*"([^"]+)"/g);
const heroes = grab(/"hero":\s*"([^"]+)"/g);
const dates = grab(/"date":\s*"([^"]+)"/g);
console.log('CURRENT posts.ts POST COUNT:', slugs.length);
console.log('');
slugs.forEach((s, i) => {
  console.log(String(i + 1).padStart(2) + '. ' + s.padEnd(34) + ' | ' + (titles[i] || '').padEnd(40) + ' | ' + ((heroes[i] || '(null)') + '').padEnd(30) + ' | ' + (dates[i] || ''));
});
const hc = {};
heroes.forEach((h) => { hc[h] = (hc[h] || 0) + 1; });
const tc = {};
titles.forEach((t) => { tc[t] = (tc[t] || 0) + 1; });
console.log('');
console.log('--- DUPLICATE HERO (same picture used twice) ---');
Object.entries(hc).filter(([, n]) => n > 1).forEach(([h, n]) => console.log('  ' + h + '  x' + n));
console.log('--- DUPLICATE TITLE (uploaded twice) ---');
Object.entries(tc).filter(([, n]) => n > 1).forEach(([t, n]) => console.log('  ' + t + '  x' + n));
console.log('');
const heroFiles = [];
const hd = 'public/blog-img';
const dir = fs.existsSync(hd) ? fs.readdirSync(hd) : [];
console.log('public/blog-img file count:', dir.length);
const needed = heroes.map((h) => (h || '').replace(/^\/blog-img\//, '')).filter(Boolean);
const miss = needed.filter((f) => !dir.includes(f));
console.log('hero files referenced by posts:', needed.length, '| missing on disk:', miss.length);
miss.forEach((f) => console.log('  MISSING: ' + f));
