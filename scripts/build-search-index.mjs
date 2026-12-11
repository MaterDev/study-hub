// Builds shared/search-index.json: the readable text of every built lesson and module overview page, chunked by
// paragraph and tagged with the nearest preceding <h2 id>, so the hub's search palette can find words inside lessons
// and deep-link to the section. Zero dependencies. The result is committed (the GitHub Pages site is static).
// Run: npm run index      (also runs before npm start / npm run dev; npm run check fails when the index is stale)
import fs from "node:fs"; import vm from "node:vm"; import path from "node:path"; import crypto from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const INDEX_FILE = path.join(root, "shared/search-index.json");
export const FACTS_FILE = path.join(root, "shared/library-facts.json");
/* bump when the extraction rules change, so every existing index counts as stale */
const BUILDER_VERSION = 1;

const sha = s => crypto.createHash("sha1").update(s).digest("hex");

export function loadSections() {
  const reg = fs.readFileSync(path.join(root, "sections/registry.js"), "utf8");
  const ids = [];
  for (const block of reg.matchAll(/window\.HUB_(?:REGISTRY|EXTRA_SECTIONS)\s*=\s*\[([\s\S]*?)\]/g)) {
    for (const m of block[1].matchAll(/"([a-z0-9-]+)"/g)) ids.push(m[1]);
  }
  const out = [];
  for (const id of ids) {
    const mp = path.join(root, "sections", id, "manifest.js");
    if (!fs.existsSync(mp)) continue;
    const w = { HUB_SECTIONS: [] };
    vm.runInNewContext(fs.readFileSync(mp, "utf8"), { window: w });
    if (w.HUB_SECTIONS[0]) out.push(w.HUB_SECTIONS[0]);
  }
  return out.sort((a, b) => a.order - b.order);
}

/* every page worth indexing: built lessons and module overviews that are real files (not outline.html) */
export function collectDocs() {
  const docs = [];
  const seenFiles = new Set();
  const add = (id, rel) => {
    rel = String(rel || "").split("?")[0].split("#")[0];
    if (!rel || /outline\.html$/.test(rel) || !/\.html?$/.test(rel) || seenFiles.has(rel)) return;
    if (!fs.existsSync(path.join(root, rel))) return;
    seenFiles.add(rel); docs.push({ id, file: rel });
  };
  const walk = nodes => { for (const n of nodes || []) {
    if (n.type === "lesson" && n.status !== "stub") add(n.id, n.file);
    else if (n.type === "group" && n.kind === "module" && n.home) add(n.id, n.home);
    walk(n.children);
  } };
  for (const s of loadSections()) walk(s.children);
  return docs;
}

/* hash of everything the index is derived from: builder version, which page belongs to which id, and each page's bytes */
export function sourceHash(docs = collectDocs()) {
  const h = crypto.createHash("sha1"); h.update("v" + BUILDER_VERSION + "\n");
  for (const d of docs) h.update(d.id + "\0" + d.file + "\0" + sha(fs.readFileSync(path.join(root, d.file))) + "\n");
  return h.digest("hex").slice(0, 16);
}

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—", ndash: "–", hellip: "…", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", times: "×", middot: "·", rarr: "→", larr: "←", bull: "•", copy: "©", eacute: "é", deg: "°", plusmn: "±", minus: "−", approx: "≈", ne: "≠", le: "≤", ge: "≥", laquo: "«", raquo: "»", check: "✓" };
const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === "#") { const c = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); try { return String.fromCodePoint(c); } catch { return " "; } }
  return ENT[e.toLowerCase()] ?? m;
});
const VOID = new Set(["img", "br", "hr", "input", "meta", "link", "wbr", "source", "col", "area", "embed", "track", "base"]);
const SKIP_TAGS = new Set(["script", "style", "noscript", "svg", "nav", "head", "template", "footer", "select", "button", "textarea", "canvas", "iframe", "object", "datalist"]);
const SKIP_CLASS = new Set(["toc", "num", "no-search"]);
const BLOCK = new Set(["p", "li", "div", "section", "article", "tr", "ul", "ol", "table", "details", "summary", "figure", "figcaption", "blockquote", "pre", "dt", "dd", "dl", "header", "main", "aside", "h1", "h2", "h3", "h4", "h5", "h6", "br", "hr", "form", "fieldset", "legend", "caption", "thead", "tbody"]);

/* html -> [{sec, h, text}] where sec is the nearest preceding <h2 id> ("" before the first) and h marks a heading */
export function extract(html) {
  const out = []; let sec = "", buf = "", heading = 0, skipTag = null, skipDepth = 0;
  /* [[pp. 9]] citation markers are drawn as plain page references by the hub, so index them that way */
  const flush = () => { const t = decode(buf).replace(/\[\[([^\[\]\n]{1,80})\]\]/g, "$1").replace(/\s+/g, " ").trim(); buf = ""; if (t.length > 1) { out.push({ sec, h: heading ? 1 : 0, text: t }); heading = 0; } };
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*)>|([^<]+)/g; let m;
  while ((m = re.exec(html))) {
    if (m[4] != null) { if (!skipTag) buf += m[4]; continue; }
    if (!m[2]) continue;               /* comment */
    const close = !!m[1], tag = m[2].toLowerCase(), attrs = m[3] || "";
    if (skipTag) {
      if (tag === skipTag && !VOID.has(tag)) { if (close) { if (--skipDepth === 0) skipTag = null; } else if (!/\/\s*$/.test(attrs)) skipDepth++; }
      continue;
    }
    if (!close && !VOID.has(tag) && !/\/\s*$/.test(attrs)) {
      const cls = ((attrs.match(/\bclass\s*=\s*"([^"]*)"/) || [])[1] || "").split(/\s+/);
      const bare = attrs.replace(/"[^"]*"/g, "");
      if (SKIP_TAGS.has(tag) || cls.some(c => SKIP_CLASS.has(c)) || /\baria-hidden\s*=\s*"true"/.test(attrs) || /\bdata-no-search\b/.test(attrs) || /(^|\s)hidden(\s|$)/.test(bare)) { if (BLOCK.has(tag) || SKIP_TAGS.has(tag)) flush(); skipTag = tag; skipDepth = 1; continue; }
    }
    if (BLOCK.has(tag)) {
      flush(); heading = 0;
      if (!close && /^h[1-6]$/.test(tag)) {
        heading = 1;
        if (tag === "h2") sec = (attrs.match(/\bid\s*=\s*"([^"]+)"/) || [])[1] || sec;
      }
      if (close && /^h[1-6]$/.test(tag)) flush();
    } else if (tag === "img") {
      const alt = (attrs.match(/\balt\s*=\s*"([^"]+)"/) || [])[1]; if (alt && alt.length > 12) buf += " " + alt + " ";
    } else if (!close && !VOID.has(tag)) {
      buf += " ";                      /* inline element: keep words apart without splitting the paragraph */
    }
  }
  flush();
  return out;
}

/* merge small paragraphs of one section into ~chunk-sized pieces; split very long ones at sentence ends */
export function chunk(paras, { target = 420, max = 900 } = {}) {
  const out = []; let cur = null; const seen = new Set();
  const push = () => { if (cur && cur.text.length > 1) out.push(cur); cur = null; };
  for (const p of paras) {
    if (p.h) { push(); const k = p.sec + "|" + p.text; if (!seen.has(k)) { seen.add(k); out.push({ sec: p.sec, h: 1, text: p.text }); } continue; }
    let pieces = [p.text];
    if (p.text.length > max) {
      pieces = []; let rest = p.text;
      while (rest.length > max) { let i = rest.lastIndexOf(". ", max); if (i < max / 2) i = rest.indexOf(" ", max); if (i < 0) break; pieces.push(rest.slice(0, i + 1)); rest = rest.slice(i + 1).trim(); }
      pieces.push(rest);
    }
    for (const t of pieces) {
      if (cur && (cur.sec !== p.sec || cur.text.length + t.length + 1 > max)) push();
      if (!cur) cur = { sec: p.sec, h: 0, text: t }; else cur.text += " " + t;
      if (cur.text.length >= target) push();
    }
  }
  push(); return out;
}

export function buildIndex() {
  const docs = collectDocs();
  const idx = { v: BUILDER_VERSION, hash: sourceHash(docs), docs: docs.map(d => d.id), c: [] };
  const per = docs.map((d, i) => chunk(extract(fs.readFileSync(path.join(root, d.file), "utf8"))).map(c => ({ ...c, d: i })));
  /* text repeated across many pages is boilerplate: keep it out of the body index */
  const dup = new Map();
  for (const list of per) for (const c of list) { if (!dup.has(c.text)) dup.set(c.text, new Set()); dup.get(c.text).add(c.d); }
  for (const list of per) for (const c of list) { if (!c.h && dup.get(c.text).size > 4) continue; idx.c.push([c.d, c.sec, c.h, c.text]); }
  return idx;
}

/* ---- library facts: size on disk and page count of every attached reading, for shared/library.html (static site, no stat there) ---- */
export function collectReadingFiles() {
  const files = new Set();
  const walk = nodes => { for (const n of nodes || []) { for (const r of n.readings || []) if (r.file) files.add(r.file); walk(n.children); } };
  for (const s of loadSections()) { for (const r of s.readings || []) if (r.file) files.add(r.file); walk(s.children); }
  return [...files].sort();
}
export function factsHash(files = collectReadingFiles()) {
  const h = crypto.createHash("sha1"); h.update("facts1\n");
  for (const f of files) { const p = path.join(root, f); h.update(f + ":" + (fs.existsSync(p) ? fs.statSync(p).size : "missing") + "\n"); }
  return h.digest("hex").slice(0, 16);
}
/* page count from the PDF page tree (largest /Type /Pages ... /Count N); null when the tree is inside a compressed object stream */
function pdfPages(file) {
  const b = fs.readFileSync(file).toString("latin1");
  const counts = [...b.matchAll(/\/Type\s*\/Pages\b[^>]*?\/Count\s+(\d+)|\/Count\s+(\d+)[^>]*?\/Type\s*\/Pages\b/g)].map(m => +(m[1] || m[2]));
  return counts.length ? Math.max(...counts) : null;
}
export function buildFacts() {
  const files = collectReadingFiles(), out = { v: 1, hash: factsHash(files), files: {} };
  for (const f of files) {
    const p = path.join(root, f); if (!fs.existsSync(p)) continue;
    const e = { bytes: fs.statSync(p).size };
    if (/\.pdf$/i.test(f)) { const n = pdfPages(p); if (n) e.pages = n; }
    out.files[f] = e;
  }
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const t0 = Date.now();
  const idx = buildIndex();
  const json = JSON.stringify(idx);
  fs.writeFileSync(INDEX_FILE, json + "\n");
  console.log(`Search index: ${idx.docs.length} pages, ${idx.c.length} chunks, ${Math.round(json.length / 1024)} KB (${(json.length / 1048576).toFixed(2)} MB), ${Date.now() - t0} ms -> shared/search-index.json`);
  const facts = buildFacts();
  fs.writeFileSync(FACTS_FILE, JSON.stringify(facts) + "\n");
  console.log(`Library facts: ${Object.keys(facts.files).length} reading files -> shared/library-facts.json`);
}
