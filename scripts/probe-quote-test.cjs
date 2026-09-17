const fs = require('fs');
const code = fs.readFileSync('src/data/posts.ts', 'utf8');
const s1 = (code.match(/'slug':\s*'([^']+)'/g) || []).length;
const s2 = (code.match(/"slug":\s*"([^"]+)"/g) || []).length;
console.log('single-quote slug keys: ' + s1);
console.log('double-quote slug keys: ' + s2);
console.log('BRACE OPEN COUNT: ' + (code.match(/{/g) || []).length);
