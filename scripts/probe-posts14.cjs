const fs = require('fs');
const code = fs.readFileSync('src/data/posts.ts', 'utf8');
function grab(re) {
  const out = [];
  let m;
  while ((m = re.exec(code))) out.push(m[1]);
  return out;
}
const slugs = grab(/'slug':\s*'([^']+)'/g);
const titles = grab(/'title':\s*'([^']+)'/g);
const heroes = grab(/'hero':\s*'([^']+)'/g);
console.log('CURRENT posts.ts POST COUNT:', slugs.length);
console.log('');
slugs.forEach((s, i) => {
  console.log(String(i + 1).padStart(2) + '. ' + s.padEnd(30) + ' | hero=' + (heroes[i] || '(null)').padEnd(30) + ' | ' + (titles[i] || ''));
});
const hc = {};
heroes.forEach((h) => { hc[h] = (hc[h] || 0) + 1; });
console.log('');
console.log('--- DUPLICATE HERO (same picture used twice) ---');
Object.entries(hc).filter(([, n]) => n > 1).forEach(([h, n]) => { console.log('  ' + h + '  x' + n); });
console.log('');
const dir = 'public/blog-img';
let files = [];
if (fs.existsSync(dir)) files = fs.readdirSync(dir);
console.log('public/blog-img file count:', files.length);
const needed = [...new Set(heroes.map((h) => (h || '').replace(/^\/blog-img\//, '').replace(/^\/blog-img\//, '')))].filter(Boolean);
console.log('hero files referenced by posts:', needed.length);
needed.forEach((f) => {
  const ok = files.includes(f);
  console.log('  ' + (ok ? 'OK  ' : 'MISS') + '  ' + f);
});
