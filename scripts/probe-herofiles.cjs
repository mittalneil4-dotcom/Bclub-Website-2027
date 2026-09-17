const fs = require('fs');
const dir = 'public/blog-img';
const files = fs.existsSync(dir) ? fs.readdirSync(dir).sort() : [];
console.log('public/blog-img files (' + files.length + '):');
const want = [
  'df01.jpg', 'valuation00.jpg', 'plane.jpg', 'nuclear.jpg', 'economy.jpg',
  'oil.jpg', 'bank.png', 'Economics.jpg', 'demise.jpg', 'money.jpg',
  'lending.avif', 'brexit.jpg', 'tax.jpg', 'consult.jpg'
];
want.forEach((f) => console.log('  ' + (files.includes(f) ? 'OK  ' : 'MISS ') + f));
console.log('');
console.log('Case-insensitive search for the 14 old heroes:');
const lower = files.map((f) => f.toLowerCase());
want.forEach((f) => {
  const hit = files.find((x) => x.toLowerCase() === f.toLowerCase());
  console.log('  ' + (hit ? 'OK(exact case ' + hit + ')' : (lower.includes(f) ? 'MISS-case' : 'MISS ')) + '  ' + f);
});
