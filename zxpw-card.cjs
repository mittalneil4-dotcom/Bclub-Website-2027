const fs = require("fs");
const g = fs.readFileSync("blog/index.html", "utf8");
const i = g.indexOf("zxpw");
if (i < 0) { console.log("NOT FOUND in blog/index.html"); process.exit(0); }
const s = g.lastIndexOf("<a ", i);
const e = g.indexOf("</a>", i) + 4;
const c = g.slice(s, e);
const href = (c.match(/href="([^"]+)"/) || [])[1];
const srcs = [...new Set([...c.matchAll(/src="([^"]+)"/g)].map((m) => m[1]))];
const alt = (c.match(/alt="([^"]*)"/) || [])[1];
const title = (c.match(/<h[3-6][^>]*>([\s\S]*?)<\/h[3-6]>/) || [])[1];
console.log("href:", href);
console.log("srcs:", JSON.stringify(srcs));
console.log("alt :", alt);
if (title) console.log("title:", title.replace(/<[^>]+>/g, "").trim());
