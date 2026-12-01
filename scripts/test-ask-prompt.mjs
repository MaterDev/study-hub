// Tests for "Ask Claude about this selection" (shared/hub-annotate.js): the prompt it builds, trimming, the manifest lookup of the
// Band > Section > Module > Lesson path, the PDF page note, and the clipboard fallback. Runs the real file in a node vm with a very small
// DOM stub, so it needs no browser. Zero dependencies.   node scripts/test-ask-prompt.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import assert from "node:assert/strict"; import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = fs.readFileSync(path.join(root, "shared", "hub-annotate.js"), "utf8");

function loose() { const f = () => p; const p = new Proxy(f, { get: (t, k) => (k === Symbol.toPrimitive ? () => "" : k === "length" ? 0 : p), apply: () => p, set: () => true }); return p; }
class El {
  constructor(tag) { this.tag = tag; this.innerHTML = ""; this.hidden = false; this.style = {}; this.className = ""; this.dataset = {}; this.value = ""; this.offsetWidth = 340; this.offsetHeight = 220; this.textContent = ""; this.attrs = {}; }
  appendChild(c) { return c; } addEventListener() {} setAttribute(k, v) { this.attrs[k] = v; } contains() { return false; } remove() {} focus() {} select() {}
  querySelector() { return loose(); } querySelectorAll() { return []; } getBoundingClientRect() { return { left: 100, right: 200, top: 300, bottom: 320 }; }
}
function load({ clipboard, execCommand }) {
  const doc = { readyState: "complete", head: new El("head"), body: new El("body"), created: [], createElement(t) { const e = new El(t); doc.created.push(e); return e; }, addEventListener() {}, getElementById: () => null, execCommand: () => execCommand };
  const win = { document: doc, innerWidth: 1200, innerHeight: 800, addEventListener() {}, MutationObserver: undefined,
    HUB_BANDS: [{ id: "build", title: "Build" }], HUB_SECTIONS: [{ id: "software-craft", title: "Software craft", band: "build", readings: [], children: [
      { type: "group", kind: "module", id: "aposd", title: "A Philosophy of Software Design", readings: [{ id: "aposd-book", kind: "pdf", title: "A Philosophy of Software Design", file: "sections/software-craft/readings/aposd.pdf", pageMap: { offset: 14 } }], children: [
        { type: "lesson", id: "aposd-1", title: "Deep modules", file: "sections/software-craft/lessons/aposd-deep.html" }] }] }],
    hubWalk(nodes, fn, p) { p = p || []; (nodes || []).forEach(n => { fn(n, p); if (n.children) win.hubWalk(n.children, fn, p.concat([n])); }); } };
  win.window = win; doc.defaultView = win;
  const ctx = vm.createContext({ window: win, document: doc, navigator: { clipboard }, localStorage: { getItem: () => null, setItem() {} }, fetch: () => Promise.reject(new Error("no server")),
    setTimeout, clearTimeout, DOMParser: class {}, console, Promise, Object, Array, JSON, Math, Date, String, RegExp, Error });
  vm.runInContext(src, ctx);
  return { win, doc, N: win.hubNotes };
}
const lessonEntry = { doc: "lesson:sections/software-craft/lessons/aposd-deep.html", page: null };
const tests = [], T = (n, f) => tests.push([n, f]);

T("lesson prompt: quote, section path, lesson title and file, intent, plain-speech line", () => {
  const { N } = load({ clipboard: { writeText: () => Promise.resolve() }, execCommand: true });
  const p = N.ask.prompt({ entry: lessonEntry, text: "A deep   module\nhides a lot." }, "explain", "");
  assert.match(p, /Section path: Build > Software craft > A Philosophy of Software Design > Deep modules/);
  assert.match(p, /Lesson: Deep modules/); assert.match(p, /Lesson file: sections\/software-craft\/lessons\/aposd-deep\.html/);
  assert.match(p, /“A deep module hides a lot\.”/, "whitespace collapsed"); assert.match(p, /Explain this passage simply/);
  assert.match(p, /text to speech/); assert.match(p, /no tables, arrows, emoji/); assert.ok(!/My question/.test(p));
});
T("each intent and a typed question", () => {
  const { N } = load({ clipboard: { writeText: () => Promise.resolve() }, execCommand: true });
  for (const [k, re] of [["example", /concrete, everyday example/], ["quiz", /Quiz me/], ["connect", /Connect this passage to what I already know/], ["custom", /Answer my question about this passage/]]) assert.match(N.ask.prompt({ entry: lessonEntry, text: "x y" }, k, " Why   so? "), re);
  assert.match(N.ask.prompt({ entry: lessonEntry, text: "x y" }, "custom", " Why   so? "), /My question: Why so\?/);
});
T("a long selection is trimmed with a note and stays bounded", () => {
  const { N } = load({ clipboard: {}, execCommand: false }), long = ("word ".repeat(1000)).trim();
  const p = N.ask.prompt({ entry: lessonEntry, text: long }, "explain", ""), m = /“([\s\S]*)”/.exec(p)[1];
  assert.ok(m.length < 1500 && /characters left out/.test(m), m.length); assert.ok(m.startsWith("word word") && m.endsWith("word"));
});
T("PDF reading: reading title, PDF page with printed page, file, and the open lesson", () => {
  const { N } = load({ clipboard: {}, execCommand: false });
  const p = N.ask.prompt({ entry: { doc: "reading:aposd-book", page: 30 }, text: "Complexity is anything that makes software hard to understand." }, "quiz", "");
  assert.match(p, /Section path: Build > Software craft > A Philosophy of Software Design/); assert.match(p, /Reading: A Philosophy of Software Design/);
  assert.match(p, /Page: PDF page 30 \(printed page 16\)/); assert.match(p, /Reading file: sections\/software-craft\/readings\/aposd\.pdf/);
});
T("a page the manifests do not know still gives its file", () => {
  const { N } = load({ clipboard: {}, execCommand: false });
  const p = N.ask.prompt({ entry: { doc: "lesson:sections/x/lessons/unknown.html", page: null }, text: "ab cd" }, "explain", "");
  assert.match(p, /Lesson file: sections\/x\/lessons\/unknown\.html/); assert.ok(!/Section path/.test(p));
});
T("clipboard works: closes the panel; clipboard blocked: the prompt is shown in a box to copy by hand", async () => {
  const ok = load({ clipboard: { writeText: () => Promise.resolve() }, execCommand: true });
  assert.equal(await ok.N.ask.copy("hello"), true);
  const bad = load({ clipboard: { writeText: () => Promise.reject(new Error("blocked")) }, execCommand: false });
  assert.equal(await bad.N.ask.copy("hello"), false);
  const none = load({ clipboard: undefined, execCommand: false }); assert.equal(await none.N.ask.copy("hello"), false);
  bad.N.ask.open({ doc: bad.doc, entry: { doc: lessonEntry.doc, page: null, root: bad.doc.body }, range: null, text: "some chosen words", px: 50, py: 60 });
  bad.N.ask.send("explain", ""); await new Promise(r => setTimeout(r, 20));
  const panel = bad.doc.created.filter(e => e.attrs["data-testid"] === "ask-popover")[0];
  assert.ok(panel && !panel.hidden, "panel open"); assert.match(panel.innerHTML, /data-testid="ask-fallback-text"/); assert.match(panel.innerHTML, /blocked copying/);
  const good = load({ clipboard: { writeText: () => Promise.resolve() }, execCommand: true });
  good.N.ask.open({ doc: good.doc, entry: { doc: lessonEntry.doc, page: null, root: good.doc.body }, range: null, text: "some chosen words", px: 50, py: 60 });
  const gp = good.doc.created.filter(e => e.attrs["data-testid"] === "ask-popover")[0]; assert.match(gp.innerHTML, /data-testid="ask-intent-quiz"/); assert.match(gp.innerHTML, /data-testid="ask-question"/);
  good.N.ask.send("quiz", ""); await new Promise(r => setTimeout(r, 20)); assert.ok(gp.hidden, "panel closes after a successful copy");
  const toast = good.doc.created.filter(e => e.attrs["data-testid"] === "ask-toast")[0]; assert.match(toast.textContent, /Prompt copied/); assert.ok(!toast.hidden);
});

let failed = 0;
for (const [n, f] of tests) { try { await f(); console.log("  ok   " + n); } catch (e) { failed++; console.log("  FAIL " + n + "\n       " + String((e && e.stack) || e).split("\n").slice(0, 5).join("\n       ")); } }
console.log(failed ? `\n${failed} of ${tests.length} failed` : `\nAll ${tests.length} ask-prompt tests passed`);
process.exit(failed ? 1 : 0);
