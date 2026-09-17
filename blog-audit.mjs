import { buildSync } from "esbuild";
import fs from "fs";

const src = fs.readFileSync("src/data/posts.ts", "utf8");
const out = buildSync({
  stdin: { contents: src, resolveDir: process.cwd(), sourcefile: "posts.ts", loader: "ts" },
  bundle: false, format: "esm", write: false,
});
const code = out.outputFiles[0].text;
const dataUrl = "data:text/javascript;base64," + Buffer.from(code).toString("base64");
const mod = await import(dataUrl);
const posts = mod.posts;
console.log("total posts:", posts.length);
console.log("");
console.log("=== A) DUPLICATE HEROES (image file used by >1 post) ===");
const byHero = {};
for (const p of posts) (byHero[p.hero] = byHero[p.hero] || []).push(p.slug);
Object.entries(byHero).filter(([,v])=>v.length>1).forEach(([h,v])=>console.log("  "+h+"  ->  "+v.join(", ")));

console.log("");
console.log("=== B) POSTS WITH MISSING HERO (null) ===");
for (const p of posts) if (!p.hero) console.log("  "+p.slug+"  ("+p.title+")");

console.log("");
console.log("=== C) DUPLICATE TITLES (same title twice) ===");
const byT = {};
for (const p of posts) (byT[p.title] = byT[p.title] || []).push(p.slug);
Object.entries(byT).filter(([,v])=>v.length>1).forEach(([t,v])=>console.log("  "+JSON.stringify(t)+"  x"+v.length+"  ->  "+v.join(", ")));

console.log("");
console.log("=== D) FULL MANIFEST: slug | title | hero | blockcounts ===");
const cnt = (p,t)=>p.blocks.filter(b=>b.type===t).length;
for (const p of posts.slice().sort((a,b)=>a.slug.localeCompare(b.slug))) {
  console.log(
    String(p.slug).padEnd(30),
    "| hero=" + String(p.hero||"(NULL)").padEnd(24),
    "| p=" + String(cnt(p,"paragraph")).padStart(3) +
    " i=" + String(cnt(p,"image")).padStart(3) +
    " h=" + String(cnt(p,"heading")).padStart(3) +
    " l=" + String(cnt(p,"list")).padStart(2) +
    " q=" + String(cnt(p,"quote")).padStart(2) +
    " tb=" + String(cnt(p,"table")).padStart(3) +
    " | " + p.title
  );
}
