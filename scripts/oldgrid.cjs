const fs = require('fs');
const raw = fs.readFileSync('blog/index.html', 'utf8');
const seen = new Map();
const re = /<a\b[^>]*href="([^"]+\.html)"[^>]*>[\s\S]*?<\/a>/g;
let m;
while ((m = re.exec(raw))) {
  let href = m[1];
  if (href.startsWith('http') || href.startsWith('../') || href === 'index.html' || href === 'about.html' || href === 'contact.html') continue;
  let base = href.split('/').pop().replace(/\.html$/i, '');
  if (base === 'index' || base === 'about' || base === 'contact' || base === 'post') continue;
  const block = m[0];
  const img = (block.match(/src="([^"]+)"/) || [])[1] || '';
  const title = (block.match(/<h2[^>]*>\s*<a[^>]*rel="bookmark">([^<]+)<\/a>/) || [])[1] || '';
  const key = base;
  if (!seen.has(key)) seen.set(key, { base, img, title });
}
const cards = [...seen.values()];
console.log('UNIQUE OLD-SITE BLOG CARDS:', cards.length);
console.log('');
cards.sort((a, b) => (a.title < b.title ? -1 : 1));
cards.forEach((c, i) => {
  console.log(String(i + 1).padStart(2) + '. slug=' + (c.base || '?').padEnd(30) + ' img=' + (c.img || '(none)').padEnd(28) + ' title=' + c.title);
});
const imgCounts = {};
cards.forEach((c) => { const k = c.img || '(none)'; imgCounts[k] = (imgCounts[k] || 0) + 1; });
console.log('');
console.log('--- duplicate IMG (same picture used twice) ---');
Object.entries(imgCounts).filter(([, n]) => n > 1).forEach(([k, n]) => console.log('  ' + k + '  x' + n));
const titleCounts = {};
cards.forEach((c) => { const k = c.title; titleCounts[k] = (titleCounts[k] || 0) + 1; });
console.log('--- duplicate TITLE (uploaded twice) ---');
Object.entries(titleCounts).filter(([, n]) => n > 1).forEach(([k, n]) => console.log('  ' + k + '  x' + n));
fs.writeFileSync('blog/old-grid-final.txt', cards.map((c) => [c.base, c.img || '', c.title].join('|')).join('\n'));
console.log('(wrote blog/old-grid-final.txt)');
