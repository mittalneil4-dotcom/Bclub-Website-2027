const fs = require('fs');
const raw = fs.readFileSync('blog/index.html', 'utf8');
const seen = new Map();
const re = /<h2 class="entry-title"><a href="([^"]+)\.html" rel="bookmark">([^<]*)<\/a><\/h2>/g;
let m;
while ((m = re.exec(raw))) {
  const href = m[1];
  const title = m[2].trim();
  const base = href.split('/').pop();
  if (seen.has(base)) continue;
  seen.set(base, title);
}
const oldTitles = [...seen.entries()];
console.log('OLD GRID TITLE COUNT: ' + oldTitles.length);
console.log('');
oldTitles.sort((a, b) => (a[0] < b[0] ? -1 : 1)).forEach(([k, t]) => console.log('  ' + k.padEnd(34) + ' | ' + t));
fs.writeFileSync('blog/old-titles.txt', oldTitles.map(([k, t]) => k + ' | ' + t).join('\n'));
console.log('(wrote blog/old-titles.txt)');
