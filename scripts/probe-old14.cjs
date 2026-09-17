const fs = require('fs');
const raw = fs.readFileSync('blog/index.html', 'utf8');
const cards = [];
const seen = new Set();
const re = /<a\b[^>]*href="([^"]+\.html)"\s*class="attachment[^"]*wp-post-image"[^>]*>\s*<\/a>[\s\S]*?<h2[^>]*>\s*<a href="([^"]+)"[^>]*rel="bookmark"[^>]*>([\s\S]*?)<\/a>/g;
let m;
while ((m = re.exec(raw))) {
  const href = m[1];
  const link = m[2];
  const title = m[3].replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
  const slug = link.replace(/\.html$/, '').replace(/\.html$/, '');
  const key = href + '|' + slug;
  if (seen.has(key)) continue;
  seen.add(key);
  cards.push({ href, slug, title });
}
console.log('UNIQUE OLD-SITE BLOG CARDS: ' + cards.length);
console.log('');
cards.forEach((c, i) => {
  console.log(String(i + 1).padStart(2) + '. ' + c.slug.padEnd(32) + ' href=' + c.href.padEnd(40) + ' title=' + c.title);
});
fs.writeFileSync('blog/old-14.txt', cards.map((c) => [c.href, c.slug, c.title].join('|')).join('\n'));
console.log('');
console.log('(wrote blog/old-14.txt)');
