import { load as cheerioLoad } from "cheerio";
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { join, basename } from "node:path";

const BLOG_DIR = join(process.cwd(), "blog");
const IMG_DIR = join(BLOG_DIR, "img");
const OUT_DIR = join(process.cwd(), "src", "data");
const PUBLIC_IMG = join(process.cwd(), "public", "blog-img");

const POSTS = [
  "brexit",
  "deep_fake",
  "economic_implementation",
  "intoconsult",
  "Intro_to_economics",
  "jayalalithaa",
  "money",
  "nuclear_industry",
  "nuclear_industry_1",
  "oil",
  "private_jets",
  "recommendersystems",
  "savetaxes",
  "subprime_lending",
  "VALUATIONS 101  DCF Decoded",
  "world_bank",
  "zxpwexplainingbusinessone",
];

const CATEGORY_BY_FILE = {
  money: "Finance",
  subprime_lending: "Finance",
  brexit: "Finance",
  savetaxes: "Finance",
  "VALUATIONS 101  DCF Decoded": "Finance",
  jayalalithaa: "Consultancy",
  intoconsult: "Consultancy",
  deep_fake: "Technology",
  recommendersystems: "Analytics",
  private_jets: "Strategy",
  zxpwexplainingbusinessone: "Strategy",
  nuclear_industry: "Energy",
  nuclear_industry_1: "Energy",
  economic_implementation: "Economics",
  oil: "Energy",
  world_bank: "Economics",
  Intro_to_economics: "Economics",
};

const normalize = (src) => {
  if (!src) return null;
  let decoded = decodeURIComponent(src).trim().split("?")[0];
  decoded = decoded.replace(/\\([()])/g, "$1").replace(/\\ /g, " ");
  const file = basename(decoded.replace(/\\/g, "/"));
  if (!file || !file.includes(".")) return null;
  return file;
};

const copyImages = new Set();

const rewriteImg = ($, root) => {
  root.find("img").each((_, img) => {
    const file = normalize($(img).attr("src"));
    if (!file) return;
    if (existsSync(join(IMG_DIR, file))) {
      copyImages.add(file);
      $(img).attr("src", `/blog-img/${encodeURIComponent(file)}`);
    } else {
      $(img).remove();
    }
  });
};

const sanitizeInline = ($, node) => {
  const clone = $(node).clone();
  const ALLOWED = new Set(["B", "STRONG", "I", "EM", "A", "BR", "SUP", "SUB", "U", "SPAN"]);
  clone.find("*").each((_, el) => {
    const $el = $(el);
    if (!ALLOWED.has(el.tagName)) {
      $el.replaceWith($el.text() || "");
      return;
    }
    $el.removeAttr("style").removeAttr("class");
    if (el.tagName === "A") {
      const href = $el.attr("href") || "";
      if (!/^(https?:|\/|mailto:)/i.test(href)) $el.removeAttr("href");
    }
  });
  return clone.html()?.trim() || "";
};

const parseDate = (meta) => {
  const m = meta && meta.match(/([A-Z][a-z]+ \d{1,2}, \d{4})/);
  return m ? m[1] : "";
};

const extractBlocks = ($, article) => {
  const blocks = [];
  let pendingCaption = null;

  const pushImg = ($img) => {
    const file = normalize($img.attr("src"));
    if (!file || !existsSync(join(IMG_DIR, file))) return;
    copyImages.add(file);
    const b = { type: "image", src: `/blog-img/${encodeURIComponent(file)}` };
    if (pendingCaption) {
      b.caption = pendingCaption;
      pendingCaption = null;
    }
    blocks.push(b);
  };

  const walk = (container) => {
    container.contents().each((_, node) => {
      if (node.type === "text") {
        if (node.data.trim()) {
          const p = $("<p></p>").text(node.data);
          blocks.push({ type: "paragraph", html: sanitizeInline($, p) });
        }
        return;
      }
      if (node.type !== "tag") return;

      const el = $(node);
      const tag = node.tagName.toUpperCase();

      if (["SCRIPT", "STYLE", "IFRAME", "FORM", "INPUT"].includes(tag)) return;

      if (tag === "DIV" && /(fb-comments|fb-like|fb-root)/i.test(el.attr("class") || "")) return;

      if (tag === "CENTER") {
        walk(el);
        return;
      }

      if (tag === "IMG") {
        pushImg(el);
        return;
      }

      if (tag === "CAPTION" || (tag === "SPAN" && /caption/i.test(el.attr("class") || ""))) {
        pendingCaption = el.text().trim();
        return;
      }

      if (tag === "P" || tag === "DIV") {
        const imgs = el.children("img");
        const isPureImg = imgs.length > 0 && el.text().trim().length === 0;
        if (isPureImg) {
          imgs.each((_, img) => pushImg($(img)));
          return;
        }
        const blockChildren = el.children("p,div,h1,h2,h3,h4,h5,h6,ul,ol,table,blockquote,center,hr");
        if (tag === "DIV" && blockChildren.length > 0) {
          walk(el);
          return;
        }
        const text = el.text().trim();
        if (!text) return;
        rewriteImg($, el);
        blocks.push({ type: "paragraph", html: sanitizeInline($, el) });
        return;
      }

      if (["H1", "H2", "H3", "H4"].includes(tag)) {
        const text = el.text().trim();
        if (text) blocks.push({ type: "heading", level: parseInt(tag[1], 10), text });
        return;
      }

      if (tag === "BLOCKQUOTE") {
        const div = $("<div></div>").append(el.html());
        rewriteImg($, div);
        blocks.push({ type: "blockquote", html: sanitizeInline($, div) });
        return;
      }

      if (tag === "UL" || tag === "OL") {
        const items = el
          .find("> li")
          .map((_, li) => {
            const div = $("<div></div>").append($(li).html());
            rewriteImg($, div);
            return sanitizeInline($, div);
          })
          .get()
          .filter(Boolean);
        blocks.push({ type: "list", ordered: tag === "OL", items });
        return;
      }

      if (tag === "TABLE") {
        const rows = [];
        el.find("tr").each((_, tr) => {
          const cells = $(tr)
            .find("th,td")
            .map((_, td) => $(td).text().trim())
            .get();
          if (cells.some(Boolean)) rows.push(cells);
        });
        if (rows.length) blocks.push({ type: "table", rows });
        return;
      }

      if (tag === "HR") {
        blocks.push({ type: "divider" });
        return;
      }

      walk(el);
    });
  };

  rewriteImg($, article);
  walk(article);
  return blocks;
};

const main = () => {
  mkdirSync(OUT_DIR, { recursive: true });
  mkdirSync(PUBLIC_IMG, { recursive: true });

  const posts = POSTS.map((name) => {
    const html = readFileSync(join(BLOG_DIR, `${name}.html`), "utf8");
    const $ = cheerioLoad(html);

    const metaText = ($(".meta").text() || "").replace(/\s+/g, " ").trim();
    const date = parseDate(metaText + " " + ($("title").text() || ""));

    const h1 = $(".post-heading h1").first().length
      ? $(".post-heading h1").first()
      : $(".MsoTitle").first().length
        ? $(".MsoTitle").first()
        : $("h1").first();
    let title = (h1.text() || $("title").text() || name).replace(/\s+/g, " ").trim();
    title = title.replace(/[\s:]+ADD A NEW LINE$/i, "").trim();
    const subtitle = ($(".post-heading h2").first().text() || "").replace(/\s+/g, " ").trim();

let hero = null;
    const style = $(".intro-header").attr("style") || "";
    const urlMatch = style.match(/url\(\s*(?:'([^']+)'|"([^"]+)"|([^)'" ]+)\))/);
    let inner = urlMatch ? urlMatch[1] || urlMatch[2] || urlMatch[3] : "";
    if (!inner && style.includes("url(")) {
      inner = style
        .slice(style.indexOf("url(") + 4)
        .replace(/^['"\s]+/, "")
        .replace(/['"]?\)?[\s;]*$/, "");
    }
    if (inner) hero = normalize(inner);
    if (!hero) {
      const ogImage = $('meta[property="og:image"], meta[name="og:image"]').first();
      if (ogImage.length) hero = normalize(ogImage.attr("content"));
    }
    if (hero && existsSync(join(IMG_DIR, hero))) {
      copyImages.add(hero);
      hero = `/blog-img/${encodeURIComponent(hero)}`;
    } else {
      hero = null;
    }

    const article = $("article").first().length
      ? $("article").first()
      : $(".post-content").first().length
        ? $(".post-content").first()
        : $("body");
    const blocks = extractBlocks($, article);

    let excerpt = ($('meta[name="og:description"], meta[name="description"]').attr("content") || "").trim();
    if (!excerpt) {
      const firstP = blocks.find((b) => b.type === "paragraph");
      excerpt = (firstP ? firstP.html.replace(/<[^>]+>/g, "") : "").slice(0, 180);
    }

    return {
      slug: name,
      title,
      subtitle,
      category: CATEGORY_BY_FILE[name] || "General",
      date,
      hero,
      excerpt,
      blocks,
    };
  });

  const typeDef = `export type BlogBlock =
  | { type: "paragraph"; html: string }
  | { type: "heading"; level: number; text: string }
  | { type: "blockquote"; html: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "image"; src: string; caption?: string }
  | { type: "table"; rows: string[][] }
  | { type: "divider" };

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  hero: string | null;
  excerpt: string;
  blocks: BlogBlock[];
}

`;

  writeFileSync(join(OUT_DIR, "posts.ts"), typeDef + `export const posts: BlogPost[] = ${JSON.stringify(posts, null, 2)};\n`);

  let copied = 0;
  copyImages.forEach((f) => {
    const src = join(IMG_DIR, f);
    const dst = join(PUBLIC_IMG, f);
    if (existsSync(src) && !existsSync(dst)) {
      copyFileSync(src, dst);
      copied++;
    }
  });

  console.log(`Posts: ${posts.length}`);
  console.log(`Images copied: ${copied} (total referenced: ${copyImages.size})`);
  const skip = posts.filter((p) => !p.title || p.blocks.length === 0);
  if (skip.length) console.log("WARN low-content:", skip.map((p) => p.slug).join(", "));
};

main();