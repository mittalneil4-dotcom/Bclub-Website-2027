const fs = require('fs');
const raw = fs.readFileSync('blog/index.html', 'utf8');
const cards = [];
const re = /<a\b[^>]*href=['"]([^'"]+\.html)['"][^>]*>([\s\S]*?)<\/a>/g;
let m;
while ((m = re.exec(raw))) {
  const href = m[1];
  const inner = m[2];
  if (!/<img/i.test(inner)) continue;
  const imgs = [...new Set([...inner.matchAll(/<img[^>]*src='([^']+)'/g)].map((x) => x[1]))];
  let title = '';
  const t = inner.match(/<h[3-6][^>]*>([\s\S]*?)<\/h[3-6]>/i);
  if (t) title = t[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  if (!title) {
    const t2 = inner.match(/alt='([^']*)'/i);
    if (t2) title = t2[1].trim();
  }
  const base = href.split('/').pop();
  if (cards.some((c) => c.base === base)) continue;
  cards.push({ base, href, img: imgs[0] || null, title });
}
console.log('OLD GRID TOTAL CARDS:', cards.length);
console.log('');
cards.forEach((c, i) => {
  console.log(String(i + 1).padStart(2) + '. ' + c.base.padEnd(42) + ' | img=' + (c.img || '(none)').padEnd(34) + ' | ' + c.title);
});
fs.writeFileSync('blog/old-grid-probe.txt', cards.map((c) => [c.base, c.img || '', c.title].join(' | ')).join('\n'));
console.log('(wrote blog/old-grid-probe.txt)');
