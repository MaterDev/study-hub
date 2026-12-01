/* Study data merge: the one place that decides how two copies of Key's study data become one.
   Pure and dependency free. Used by server.js, the sync scripts and the git merge driver (Node), and by the DATA panel (browser).

   A bundle (schema "study-hub-data/2"; "study-hub-data/1" files are still read and migrated):
     { schema, exportedAt,
       progress:    { <lesson id>: { read, readChanged, readAt, firstOpened, lastOpened, opens } },
       annotations: { "<docKey>": [ { id, color, note, quote, prefix, suffix, created, updated, ... } ] },
       tombstones:  { <annotation id>: { doc, deletedAt } },
       settings:    { <key>: { value, updated } } }

   Merge rules (every one is commutative, associative and idempotent, so machines converge in any order):
     progress.read        : the side with the later readChanged wins, with readAt travelling with it. A tie goes to "read".
                            readChanged is the time of the last mark or un-mark, so un-marking a lesson on one machine is respected.
     progress.firstOpened : the earliest.   progress.lastOpened : the latest.
     progress.opens       : the larger of the two. Adding would count the same visits again every time the same file is merged
                            (breaking "merging twice changes nothing"); the cost is that visits made on both machines in parallel count once.
     annotations          : matched by id. The copy with the later "updated" wins as a whole; an exact tie goes to the larger canonical text,
                            so both machines pick the same one. With a common ancestor (the git merge driver) a note edited differently on both
                            sides keeps the loser's text under the winner's instead of dropping it.
     deletions            : removing a highlight leaves a tombstone { doc, deletedAt }. An annotation survives a tombstone only if it was edited
                            after the deletion; otherwise the deletion wins. Tombstones are kept (a year by default) so an old copy cannot bring one back.
     settings             : last writer per key. (Machine settings such as "sync on push" are not part of the bundle at all.)
   Highlights moved by shared/path-remap.json are re-keyed before merging (opts.remap), so an old key and a new key meet in one list. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.StudyMerge = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var SCHEMA = "study-hub-data/2", EPOCH = "1970-01-01T00:00:00.000Z", ID_OK = /^[\w.\-]{1,120}$/;
  var ANN_ORDER = ["id", "color", "note", "quote", "prefix", "suffix", "page", "title", "display", "created", "updated"];
  var PRG_ORDER = ["read", "readChanged", "readAt", "firstOpened", "lastOpened", "opens"];

  function isObj(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  function str(x) { return typeof x === "string" && x ? x : null; }
  function later(a, b) { return (a || "") >= (b || "") ? a : b; }
  function minStr(a, b) { return !a ? b : !b ? a : (a <= b ? a : b); }
  function maxStr(a, b) { return !a ? b : !b ? a : (a >= b ? a : b); }
  function ordered(o, order) {
    var out = {}; order.forEach(function (k) { if (o[k] !== undefined) out[k] = o[k]; });
    Object.keys(o).sort().forEach(function (k) { if (out[k] === undefined && o[k] !== undefined) out[k] = o[k]; });
    return out;
  }
  function canonAnn(a, withoutStamp) {
    var c = Object.assign({}, a); if (withoutStamp) { delete c.updated; delete c.display; }
    return JSON.stringify(ordered(c, ANN_ORDER));
  }

  function emptyBundle() { return { schema: SCHEMA, exportedAt: EPOCH, progress: {}, annotations: {}, tombstones: {}, settings: {} }; }

  /* Throws an Error with a plain explanation when the input is not a usable bundle. Never touches the input. */
  function validate(b) {
    if (!isObj(b)) throw new Error("Not a Study Hub data file (expected a JSON object).");
    if (typeof b.schema !== "string" || !/^study-hub-data\/\d+$/.test(b.schema)) throw new Error("Not a Study Hub data file (no schema field).");
    if (+b.schema.split("/")[1] > 2) throw new Error("This file is from a newer version of the hub (" + b.schema + "). Update this copy first.");
    if (b.progress != null && !isObj(b.progress)) throw new Error("The progress section is not an object.");
    Object.keys(b.progress || {}).forEach(function (k) { if (!isObj(b.progress[k])) throw new Error("Progress entry \"" + k + "\" is not an object."); });
    if (b.annotations != null && !isObj(b.annotations)) throw new Error("The annotations section is not an object.");
    Object.keys(b.annotations || {}).forEach(function (d) {
      if (!Array.isArray(b.annotations[d])) throw new Error("Annotations for \"" + d + "\" are not a list.");
      b.annotations[d].forEach(function (a) {
        if (!isObj(a) || !str(a.id)) throw new Error("A highlight under \"" + d + "\" has no id.");
        if (a.quote != null && typeof a.quote !== "string") throw new Error("Highlight " + a.id + " has a quote that is not text.");
      });
    });
    if (b.tombstones != null && !isObj(b.tombstones)) throw new Error("The tombstones section is not an object.");
    Object.keys(b.tombstones || {}).forEach(function (k) { var t = b.tombstones[k]; if (!isObj(t) || !str(t.deletedAt)) throw new Error("Deletion record \"" + k + "\" has no deletedAt."); });
    if (b.settings != null && !isObj(b.settings)) throw new Error("The settings section is not an object.");
    return true;
  }

  function remapKey(key, rules) {
    var m = /^([a-z]+:)(.*)$/.exec(key); if (!m) return key;
    for (var i = 0; i < (rules || []).length; i++) if (m[2].indexOf(rules[i].from) === 0) return m[1] + rules[i].to + m[2].slice(rules[i].from.length);
    return key;
  }

  function normProgress(it) {
    var readAt = str(it.readAt), read = !!it.read;
    return { read: read, readChanged: str(it.readChanged) || readAt || null, readAt: read ? readAt : null,
      firstOpened: str(it.firstOpened), lastOpened: str(it.lastOpened), opens: Math.max(0, parseInt(it.opens, 10) || 0) };
  }
  function normAnn(a) { var c = Object.assign({}, a); c.updated = str(a.updated) || str(a.created) || EPOCH; return c; }

  /* Any accepted input (v1 or v2) becomes a fresh, normalised v2 bundle. */
  function migrate(b, opts) {
    validate(b); opts = opts || {};
    var out = { schema: SCHEMA, exportedAt: str(b.exportedAt) || EPOCH, progress: {}, annotations: {}, tombstones: {}, settings: {} };
    Object.keys(b.progress || {}).forEach(function (id) { if (ID_OK.test(id)) out.progress[id] = normProgress(b.progress[id]); });
    Object.keys(b.annotations || {}).forEach(function (raw) {
      if (raw.length > 300) return;
      var doc = remapKey(raw, opts.remap), by = {};
      (out.annotations[doc] || []).forEach(function (a) { by[a.id] = a; });
      b.annotations[raw].forEach(function (a) { var n = normAnn(a); by[n.id] = by[n.id] ? mergeAnn(by[n.id], n) : n; });
      out.annotations[doc] = Object.keys(by).map(function (k) { return by[k]; });
    });
    Object.keys(b.tombstones || {}).forEach(function (id) { var t = b.tombstones[id];
      out.tombstones[id] = { doc: remapKey(str(t.doc) || "", opts.remap), deletedAt: t.deletedAt }; });
    Object.keys(b.settings || {}).forEach(function (k) { var s = b.settings[k]; if (isObj(s) && "value" in s) out.settings[k] = { value: s.value, updated: str(s.updated) || EPOCH }; });
    return out;
  }

  function mergeProgress(a, b) {
    if (!a) return b; if (!b) return a;
    var ca = a.readChanged || "", cb = b.readChanged || "", w = ca > cb ? a : cb > ca ? b : (a.read !== b.read ? (a.read ? a : b) : a);
    var tie = ca === cb && a.read === b.read;
    return { read: w.read, readChanged: later(a.readChanged, b.readChanged), readAt: w.read ? (tie ? minStr(a.readAt, b.readAt) : w.readAt) : null,
      firstOpened: minStr(a.firstOpened, b.firstOpened), lastOpened: maxStr(a.lastOpened, b.lastOpened), opens: Math.max(a.opens, b.opens) };
  }

  function mergeAnn(a, b, base) {
    var w, l;
    if (a.updated > b.updated) { w = a; l = b; } else if (b.updated > a.updated) { w = b; l = a; }
    else { var ca = canonAnn(a), cb = canonAnn(b); if (ca === cb) return a; if (ca > cb) { w = a; l = b; } else { w = b; l = a; } }
    var out = Object.assign({}, w);
    if (base && canonAnn(a, true) !== canonAnn(base, true) && canonAnn(b, true) !== canonAnn(base, true)) {
      var wn = w.note || "", ln = l.note || "";
      if (ln && ln !== wn && wn.indexOf(ln) === -1) out.note = wn ? wn + "<p><i>Other copy of this note:</i></p>" + ln : ln;
    }
    return out;
  }

  /* Merge two bundles (either schema) into a new v2 bundle. opts: { remap: [{from,to}], base: bundle (common ancestor, optional), pruneBefore: ISO string }. */
  function mergeBundles(a, b, opts) {
    opts = opts || {};
    var A = migrate(a, opts), B = migrate(b, opts), Base = opts.base ? migrate(opts.base, opts) : null, baseById = {};
    if (Base) Object.keys(Base.annotations).forEach(function (d) { Base.annotations[d].forEach(function (x) { baseById[x.id] = x; }); });
    var out = { schema: SCHEMA, exportedAt: later(A.exportedAt, B.exportedAt), progress: {}, annotations: {}, tombstones: {}, settings: {} };
    Object.keys(A.progress).concat(Object.keys(B.progress)).forEach(function (id) { if (!out.progress[id]) out.progress[id] = mergeProgress(A.progress[id], B.progress[id]); });
    [A.tombstones, B.tombstones].forEach(function (ts) { Object.keys(ts).forEach(function (id) {
      var cur = out.tombstones[id], t = ts[id];
      if (!cur || t.deletedAt > cur.deletedAt || (t.deletedAt === cur.deletedAt && t.doc > cur.doc)) out.tombstones[id] = { doc: t.doc, deletedAt: t.deletedAt }; }); });
    Object.keys(A.annotations).concat(Object.keys(B.annotations)).forEach(function (doc) {
      if (out.annotations[doc]) return;
      var by = {}, order = [];
      (A.annotations[doc] || []).concat(B.annotations[doc] || []).forEach(function (x) {
        by[x.id] = by[x.id] ? mergeAnn(by[x.id], x, baseById[x.id]) : x; });
      var list = Object.keys(by).map(function (k) { return by[k]; }).filter(function (x) { var t = out.tombstones[x.id]; return !t || x.updated > t.deletedAt; });
      list.sort(function (p, q) { var cp = p.created || "", cq = q.created || ""; return cp < cq ? -1 : cp > cq ? 1 : p.id < q.id ? -1 : p.id > q.id ? 1 : 0; });
      if (list.length) out.annotations[doc] = list;
    });
    if (opts.pruneBefore) Object.keys(out.tombstones).forEach(function (id) { if (out.tombstones[id].deletedAt < opts.pruneBefore) delete out.tombstones[id]; });
    [A.settings, B.settings].forEach(function (ss) { Object.keys(ss).forEach(function (k) { var cur = out.settings[k], s = ss[k];
      if (!cur || s.updated > cur.updated || (s.updated === cur.updated && JSON.stringify(s.value) > JSON.stringify(cur.value))) out.settings[k] = s; }); });
    return out;
  }

  /* A version-1 file records deletions only by leaving things out. When we hold the common ancestor, turn those omissions into
     tombstones (and un-marks into a readChanged stamp), dated when that copy was exported. Call on a side that has no "tombstones" field. */
  function inferDeletions(base, side) {
    var Bs = migrate(base), S = migrate(side), when = S.exportedAt, present = {};
    Object.keys(S.annotations).forEach(function (d) { S.annotations[d].forEach(function (x) { present[x.id] = 1; }); });
    Object.keys(Bs.annotations).forEach(function (d) { Bs.annotations[d].forEach(function (x) { if (!present[x.id] && !S.tombstones[x.id]) S.tombstones[x.id] = { doc: d, deletedAt: when }; }); });
    Object.keys(Bs.progress).forEach(function (id) { var bp = Bs.progress[id], sp = S.progress[id];
      if (bp.read && sp && !sp.read && !sp.readChanged) sp.readChanged = when; });
    return S;
  }

  /* What changed going from one bundle to another. */
  function summarize(before, after) {
    var B = migrate(before), A = migrate(after), s = { highlightsAdded: 0, highlightsRemoved: 0, highlightsChanged: 0, markedRead: 0, markedUnread: 0, progressUpdated: 0, deletionsRecorded: 0 };
    function flat(x) { var m = {}; Object.keys(x.annotations).forEach(function (d) { x.annotations[d].forEach(function (a) { m[a.id] = a; }); }); return m; }
    var fb = flat(B), fa = flat(A);
    Object.keys(fa).forEach(function (id) { if (!fb[id]) s.highlightsAdded++; else if (canonAnn(fa[id], true) !== canonAnn(fb[id], true)) s.highlightsChanged++; });
    Object.keys(fb).forEach(function (id) { if (!fa[id]) s.highlightsRemoved++; });
    Object.keys(A.progress).forEach(function (id) { var p = A.progress[id], q = B.progress[id] || { read: false };
      if (p.read && !q.read) s.markedRead++; else if (!p.read && q.read) s.markedUnread++;
      else if (JSON.stringify(ordered(p, PRG_ORDER)) !== JSON.stringify(ordered(q.opens === undefined ? normProgress(q) : q, PRG_ORDER))) s.progressUpdated++; });
    Object.keys(A.tombstones).forEach(function (id) { if (!B.tombstones[id]) s.deletionsRecorded++; });
    s.changed = canonical(A) !== canonical(B);
    return s;
  }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }
  /* "From the file: +3 highlights, 2 lessons marked read, 1 deletion applied" */
  function describe(s, from) {
    var p = [];
    if (s.highlightsAdded) p.push("+" + plural(s.highlightsAdded, "highlight", "highlights"));
    if (s.highlightsChanged) p.push(plural(s.highlightsChanged, "highlight", "highlights") + " updated");
    if (s.markedRead) p.push(plural(s.markedRead, "lesson", "lessons") + " marked read");
    if (s.markedUnread) p.push(plural(s.markedUnread, "lesson", "lessons") + " marked unread");
    if (s.progressUpdated) p.push(plural(s.progressUpdated, "lesson", "lessons") + " with newer visit history");
    if (s.highlightsRemoved) p.push(plural(s.highlightsRemoved, "deletion", "deletions") + " applied");
    var body = p.length ? p.join(", ") : (s.changed ? "housekeeping only" : "nothing new");
    return (from ? from + ": " : "") + body;
  }

  /* Stable text: sorted keys, fixed field order, one lesson or highlight per line, so line-based git merges stay small. */
  function format(b) {
    var x = migrate(b), L = [];
    function block(name, entries, last) {
      if (!entries.length) { L.push('  "' + name + '": {}' + (last ? "" : ",")); return; }
      L.push('  "' + name + '": {'); entries.forEach(function (e, i) { var lines = e.slice(); lines[lines.length - 1] += i < entries.length - 1 ? "," : ""; Array.prototype.push.apply(L, lines); }); L.push("  }" + (last ? "" : ","));
    }
    L.push("{", '  "schema": ' + JSON.stringify(x.schema) + ",", '  "exportedAt": ' + JSON.stringify(x.exportedAt) + ",");
    block("settings", Object.keys(x.settings).sort().map(function (k) { return ["    " + JSON.stringify(k) + ": " + JSON.stringify(x.settings[k])]; }), false);
    block("progress", Object.keys(x.progress).sort().map(function (id) { return ["    " + JSON.stringify(id) + ": " + JSON.stringify(ordered(x.progress[id], PRG_ORDER))]; }), false);
    block("annotations", Object.keys(x.annotations).sort().map(function (d) {
      var lines = ["    " + JSON.stringify(d) + ": ["]; x.annotations[d].forEach(function (a, i) { lines.push("      " + canonAnn(a) + (i < x.annotations[d].length - 1 ? "," : "")); }); lines.push("    ]"); return lines; }), false);
    block("tombstones", Object.keys(x.tombstones).sort().map(function (id) { return ["    " + JSON.stringify(id) + ": " + JSON.stringify({ doc: x.tombstones[id].doc, deletedAt: x.tombstones[id].deletedAt })]; }), true);
    L.push("}"); return L.join("\n") + "\n";
  }
  /* Equality ignoring the export time */
  function canonical(b) { var x = migrate(b); x.exportedAt = EPOCH; return format(x); }
  function counts(b) {
    var x = migrate(b), h = 0, r = 0; Object.keys(x.annotations).forEach(function (d) { h += x.annotations[d].length; });
    Object.keys(x.progress).forEach(function (k) { if (x.progress[k].read) r++; });
    return { read: r, highlights: h, deletions: Object.keys(x.tombstones).length };
  }

  return { SCHEMA: SCHEMA, EPOCH: EPOCH, validate: validate, migrate: migrate, mergeBundles: mergeBundles, inferDeletions: inferDeletions,
    summarize: summarize, describe: describe, annSig: function (a) { return canonAnn(a, true); }, format: format, canonical: canonical, counts: counts, remapKey: remapKey, emptyBundle: emptyBundle, normProgress: normProgress };
});
