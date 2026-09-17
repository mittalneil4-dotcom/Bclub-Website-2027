const fs = require("fs");
const g = fs.readFileSync("blog/index.html", "utf8");
const i = g.indexOf("zxpwexplainingbusinessone");
if (i < 0) { console.log("zxpw not in blog/index.html"); process.exit(0); }
const aStart = g.lastIndexOf("<a ", i);
const aEnd = g.indexOf("</a>", i);
const seg = g.slice(aStart, aEnd + 4);
const href = (seg.match(/href="([^"]+)"/) || [])[1];
const imgs = [...new Set([...seg.matchAll(/<img[^>]*src="([^"]+)"/g)].map((m) => m[1]))];
const alt = (seg.match(/alt="([^"]*)"/) || [])[1];
console.log("zxpw card href:", href);
console.log("zxpw card img srcs:", JSON.stringify(imgs));
console.log("zxpw card img alt :", alt);
const h = seg.match(/<h[2-6][^>]*>(.*?)<\/h[2-6]>/);
if (h) console.log("zxpw card title:", h[1].replace(/<[^>]+>/g, "").trim());
