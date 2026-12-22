/* Hub annotations: select text on a lesson page or in a reading (PDF) to highlight it and attach a note.
   Highlights are stored by quoted text plus surrounding context (not by position), so they survive small edits.
   Storage: server .hub-data/annotations.json through /__hub/api/annotations, mirrored in localStorage.
   Lesson pages are annotated from the hub shell through the same-origin iframe; lessons need no code.
   API: hubNotes.registerRoot(doc, rootEl, page) · list(doc) · remove(id) · jump(id) · onChange(fn) · currentDoc() */
(function(){
  var LS = "hub-notes-v1";
  var COLORS = {yellow:"rgba(255,214,10,.45)", green:"rgba(70,200,110,.40)", blue:"rgba(90,160,255,.40)", pink:"rgba(255,110,170,.40)"};
  var LS_T = "hub-tombstones-v1", lastSig = {};
  var store = {items:{}}, roots = [], listeners = [], docsSeen = [], frameDoc = null, bar, pop, pending = null, popAnn = null;

  /* ---------- storage ---------- */
  function mirror(){ try{ localStorage.setItem(LS, JSON.stringify(store.items)); }catch(e){} }
  /* every change to a highlight is stamped "updated", so two machines can tell which copy is newer (shared/study-merge.js) */
  function sig(a){ var c = {}; Object.keys(a).forEach(function(k){ if(k !== "updated" && k !== "display") c[k] = a[k]; }); return JSON.stringify(c); }
  function stamp(doc){ var now = new Date().toISOString(); (store.items[doc]||[]).forEach(function(a){ var s = sig(a); if(lastSig[a.id] !== s){ a.updated = now; lastSig[a.id] = s; } }); }
  function tombstone(id, doc){ try{ var t = JSON.parse(localStorage.getItem(LS_T)) || {}; t[id] = {doc:doc, deletedAt:new Date().toISOString()}; localStorage.setItem(LS_T, JSON.stringify(t)); }catch(e){} }
  function persist(doc){
    stamp(doc); mirror();
    try{ fetch("/__hub/api/annotations", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({doc:doc, items:store.items[doc]||[]})}).catch(function(){}); }catch(e){}
    emit();
  }
  /* keys of lessons that moved are rewritten through shared/path-remap.json, so a stale browser mirror cannot bring an old key back */
  var remapRules = fetch("/shared/path-remap.json").then(function(r){ return r.json(); }).then(function(j){ return j.paths || []; }).catch(function(){ return []; });
  function remapStore(items, rules){
    var out = {}, changed = false;
    Object.keys(items || {}).forEach(function(k){
      var nk = k, m = /^([a-z]+:)(.*)$/.exec(k);
      if(m) rules.some(function(r){ if(m[2].indexOf(r.from)===0){ nk = m[1] + r.to + m[2].slice(r.from.length); return true; } return false; });
      if(nk !== k) changed = true;
      var seen = {}; (out[nk] || []).forEach(function(a){ seen[a.id] = a; }); items[k].forEach(function(a){ seen[a.id] = a; });
      out[nk] = Object.keys(seen).map(function(id){ return seen[id]; });
    });
    return changed ? out : items;
  }
  var ready = Promise.all([fetch("/__hub/api/annotations").then(function(r){ return r.json(); }).then(function(j){ return j.items || {}; }).catch(function(){ try{ return JSON.parse(localStorage.getItem(LS)) || {}; }catch(e){ return {}; } }), remapRules])
    .then(function(v){ store.items = remapStore(v[0], v[1]); Object.keys(store.items).forEach(function(d){ store.items[d].forEach(function(a){ lastSig[a.id] = sig(a); }); }); mirror(); });
  function emit(){ listeners.forEach(function(f){ try{ f(); }catch(e){} }); }
  function list(doc){ return (store.items[doc]||[]).slice(); }
  function find(id){ for(var d in store.items){ var a = store.items[d].filter(function(x){ return x.id===id; })[0]; if(a) return {doc:d, ann:a}; } return null; }

  /* ---------- text anchoring ---------- */
  function fullText(root){ var r = root.ownerDocument.createRange(); r.selectNodeContents(root); return r.toString(); }
  function offsetOf(root, node, off){ var r = root.ownerDocument.createRange(); r.selectNodeContents(root); r.setEnd(node, off); return r.toString().length; }
  function textNodes(root){ var w = root.ownerDocument.createTreeWalker(root, 4), out = [], n; while((n = w.nextNode())) out.push(n); return out; }
  function anchorFrom(root, range){
    if(!root.contains(range.startContainer)) return null;
    var full = fullText(root), s = offsetOf(root, range.startContainer, range.startOffset);
    var e = root.contains(range.endContainer) ? offsetOf(root, range.endContainer, range.endOffset) : full.length;
    while(s < e && /\s/.test(full[s])) s++; while(e > s && /\s/.test(full[e-1])) e--;
    if(e - s < 2) return null;
    return {quote:full.slice(s,e), prefix:full.slice(Math.max(0,s-30),s), suffix:full.slice(e,e+30)};
  }
  function commonTail(a,b){ var n=0; while(n<a.length && n<b.length && a[a.length-1-n]===b[b.length-1-n]) n++; return n; }
  function commonHead(a,b){ var n=0; while(n<a.length && n<b.length && a[n]===b[n]) n++; return n; }
  function locate(full, a){
    var best = -1, score = -1, i = full.indexOf(a.quote);
    while(i !== -1){
      var sc = commonTail(full.slice(Math.max(0,i-a.prefix.length), i), a.prefix) + commonHead(full.slice(i+a.quote.length, i+a.quote.length+a.suffix.length), a.suffix);
      if(sc > score){ score = sc; best = i; }
      i = full.indexOf(a.quote, i+1);
    }
    return best;
  }
  /* Whitespace-only text between block-level elements (or directly inside a grid, flex or table container) is
     not rendered. Wrapping it in a <mark> would create a real element there, which becomes an empty grid or flex
     item and breaks the layout, so such nodes are left alone. The offsets still count them. */
  function layoutSpace(n){
    if(/\S/.test(n.nodeValue)) return false;
    var w = n.ownerDocument.defaultView, p = n.parentNode;
    try{
      if(p && p.nodeType === 1 && /grid|flex|table/.test(w.getComputedStyle(p).display)) return true;
      return [n.previousSibling, n.nextSibling].some(function(x){
        if(!x || x.nodeType !== 1) return false; var d = w.getComputedStyle(x).display;
        return d !== "none" && d.indexOf("inline") !== 0; });
    }catch(e){ return false; }
  }
  function wrap(root, s, e, ann){
    var doc = root.ownerDocument, pos = 0, segs = [];
    textNodes(root).forEach(function(n){ var len = n.nodeValue.length, a = Math.max(s,pos), b = Math.min(e,pos+len);
      if(a < b && !layoutSpace(n)) segs.push({n:n, a:a-pos, b:b-pos}); pos += len; });
    segs.forEach(function(g){
      var r = doc.createRange(); r.setStart(g.n, g.a); r.setEnd(g.n, g.b);
      var m = doc.createElement("mark"); m.className = "hub-hl"; m.setAttribute("data-hl", ann.id); m.setAttribute("data-c", ann.color || "yellow");
      if(ann.note) m.setAttribute("data-note","1");
      r.surroundContents(m);
    });
  }
  var dirty = false, BLOCK = "p,li,div,button,summary,h1,h2,h3,h4,h5,h6,td,th,section,article,blockquote,pre,dd,dt,figcaption";
  /* the saved quote joins text from neighbouring elements without a space; build a readable version for display */
  function displayOf(root, id){
    var ms = root.querySelectorAll('mark[data-hl="'+id+'"]'); if(!ms.length) return "";
    var out = "", prev = null;
    ms.forEach(function(m){ var b = m.closest(BLOCK); if(prev && b !== prev && out && !/\s$/.test(out) && !/^\s/.test(m.textContent)) out += " "; out += m.textContent; prev = b; });
    return out.replace(/\s+/g, " ").trim();
  }
  function applyTo(entry){
    var root = entry.root; if(!root.isConnected) return;
    ensureStyle(root.ownerDocument);
    var anns = (store.items[entry.doc]||[]).filter(function(a){ return entry.page==null || a.page===entry.page; });
    var full = null;
    anns.forEach(function(a){
      if(root.querySelector('mark[data-hl="'+a.id+'"]')) return;
      full = fullText(root); var i = locate(full, a); if(i < 0) return;
      try{ wrap(root, i, i+a.quote.length, a); }catch(e){}
    });
    if(entry.page == null) anns.forEach(function(a){ var d = displayOf(root, a.id); if(d && d !== (a.display || a.quote)){ a.display = d; dirty = true; } });
    if(dirty){ dirty = false; mirror(); try{ fetch("/__hub/api/annotations", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({doc:entry.doc, items:store.items[entry.doc]||[]})}).catch(function(){}); }catch(e){} emit(); }
  }
  function unwrap(id){
    roots.forEach(function(e){ if(!e.root.isConnected) return;
      e.root.querySelectorAll('mark[data-hl="'+id+'"]').forEach(function(m){ var p = m.parentNode; while(m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); }); });
  }
  function restyle(ann){ roots.forEach(function(e){ if(!e.root.isConnected) return;
    e.root.querySelectorAll('mark[data-hl="'+ann.id+'"]').forEach(function(m){ m.setAttribute("data-c", ann.color||"yellow"); if(ann.note) m.setAttribute("data-note","1"); else m.removeAttribute("data-note"); }); }); }

  function ensureStyle(doc){
    if(doc.getElementById("hub-hl-style")) return;
    var st = doc.createElement("style"); st.id = "hub-hl-style";
    var base = {yellow:"--hl-yellow", green:"--hl-green", blue:"--hl-blue"}, out = "mark.hub-hl{color:inherit; border-radius:2px; padding:0; cursor:pointer;}";
    Object.keys(base).forEach(function(k){
      out += 'mark.hub-hl[data-c="'+k+'"]{background:color-mix(in srgb, var('+base[k]+') 82%, transparent);}' +
             'html[data-theme="sega"] mark.hub-hl[data-c="'+k+'"]{background:color-mix(in srgb, var('+base[k]+') 58%, transparent); color:#10182f;}';
    });
    out += 'mark.hub-hl:not([data-c="green"]):not([data-c="blue"]){background:color-mix(in srgb, var(--hl-yellow) 82%, transparent);}' +
           'html[data-theme="sega"] mark.hub-hl:not([data-c="green"]):not([data-c="blue"]){background:color-mix(in srgb, var(--hl-yellow) 58%, transparent); color:#10182f;}' +
      "mark.hub-hl[data-note]{border-bottom:2px dotted var(--ink,#2a3150);} mark.hub-hl[data-note]::after{content:'\\270E'; font-size:.72em; vertical-align:super; margin-left:2px; color:var(--ink,#2a3150);}" +
      "mark.hub-hl.hub-flash{outline:3px solid var(--ink,#2a3150); outline-offset:1px;}";
    /* card-style controls are buttons, whose text browsers will not let you drag-select; allow it so they can be highlighted */
    out += "button:not([disabled]),[role=button],summary,label{-webkit-user-select:text; user-select:text;} button *{-webkit-user-select:text; user-select:text;}";
    st.textContent = out; (doc.head || doc.documentElement).appendChild(st);
  }

  /* ---------- roots ---------- */
  function registerRoot(doc, root, page){
    roots = roots.filter(function(e){ return e.root.isConnected; });
    var entry = {doc:doc, root:root, page:page==null?null:page}; roots.push(entry);
    attachDoc(root.ownerDocument);
    ready.then(function(){ applyTo(entry); });
    /* lessons rebuild parts of their page when you click (tabs, steppers, cards): re-apply highlights to whatever appears */
    if(page == null && window.MutationObserver){
      var t = null, mo = new MutationObserver(function(){
        if(!entry.root.isConnected){ mo.disconnect(); return; }
        clearTimeout(t); t = setTimeout(function(){ mo.disconnect(); applyTo(entry); mo.observe(root, {childList:true, subtree:true, characterData:true}); }, 200);
      });
      mo.observe(root, {childList:true, subtree:true, characterData:true});
    }
    return entry;
  }
  function rootForNode(node){
    for(var i = roots.length-1; i >= 0; i--){ var e = roots[i]; if(e.root.isConnected && e.root.contains(node)) return e; } return null;
  }

  /* ---------- UI (lives in the hub shell) ---------- */
  var VAR = {yellow:"--ochre", green:"--forest", blue:"--cobalt"}, KEYS = ["yellow","green","blue"];
  var pen = {color:"yellow"}, editing = false, confirming = false;
  function swatch(k){ return "var("+VAR[k]+")"; }
  function css(){
    var st = document.createElement("style");
    st.textContent =
      ".hn-pop{position:fixed; z-index:60; width:min(330px,88vw); background:var(--surface); color:var(--ink); border:3px solid var(--outline); border-radius:12px; padding:10px 12px 10px; box-shadow:4px 4px 0 rgba(86,98,138,.3); font-family:var(--font-ui);}" +
      ".hn-pop[hidden]{display:none;} .hn-arrow{position:absolute; width:12px; height:12px; background:var(--surface); border:3px solid var(--outline); transform:rotate(45deg);} .hn-pop.below .hn-arrow{top:-9px; border-right:0; border-bottom:0;} .hn-pop.above .hn-arrow{bottom:-9px; border-left:0; border-top:0;}" +
      ".hn-quote{font-size:.72rem; font-style:italic; margin:0 0 8px; opacity:.75; max-height:3.2em; overflow:hidden;}" +
      ".hn-note{font-size:.86rem; line-height:1.45; max-height:220px; overflow:auto; margin:0 0 8px;} .hn-note ul,.hn-note ol{margin:.3em 0; padding-left:1.3em;}" +
      ".hn-ed{min-height:84px; max-height:200px; overflow:auto; padding:6px 8px; border:3px solid var(--outline); border-radius:8px; background:var(--sunken,var(--surface)); font-size:.86rem; line-height:1.45; outline:0;} .hn-ed:empty::before{content:attr(data-ph); opacity:.55;}" +
      ".hn-tools{display:flex; gap:5px; margin-bottom:6px;} .hn-row{display:flex; gap:6px; margin-top:8px; align-items:center;} .hn-row .grow{flex:1;}" +
      ".hn-btn{font-family:var(--font-ui); font-weight:800; font-size:.76rem; min-width:28px; height:28px; padding:0 9px; border:3px solid var(--outline); border-radius:8px; background:var(--surface); color:var(--ink); cursor:pointer;} .hn-btn:hover{background:var(--ochre,#ffe066); color:#2a3150;}" +
      ".hn-btn.primary{background:var(--cobalt,#4a6fa8); color:#fff;} .hn-btn.warn:hover{background:var(--vermil,#b35c5c); color:#fff;}" +
      ".hn-sw{width:22px; height:22px; border-radius:50%; border:3px solid var(--outline); cursor:pointer; padding:0;} .hn-sw[aria-pressed=true]{box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--outline);}" +
      ".nt-list{padding:10px 12px 40px; text-align:left; background:var(--surface); min-height:100%;} .nt-h{font-family:var(--font-ui); font-weight:800; font-size:.8rem; margin:14px 0 6px; color:var(--ink);}" +
      ".nt-item{border:3px solid var(--outline); border-left-width:10px; border-radius:8px; padding:7px 9px; margin:0 0 8px; background:var(--surface); color:var(--ink); cursor:pointer; font-family:var(--font-ui);} .nt-item:hover{background:var(--sunken,var(--surface));}" +
      ".nt-q{font-size:.78rem; font-style:italic;} .nt-n{font-size:.82rem; margin-top:5px; padding-left:8px; border-left:3px dotted var(--ink);} .nt-n ul,.nt-n ol{margin:.2em 0; padding-left:1.2em;}" +
      ".nt-meta{display:flex; gap:8px; align-items:center; margin-top:4px; font-size:.68rem; opacity:.75;} .nt-meta .grow{flex:1;} .nt-empty{font-family:var(--font-ui); font-size:.84rem; padding:6px 2px; color:var(--ink);}";
    document.head.appendChild(st);
    pop = document.createElement("div"); pop.className = "hn-pop below"; pop.hidden = true; pop.setAttribute("data-testid","note-popover");
    document.body.appendChild(pop); pop.addEventListener("mouseenter", function(){ clearTimeout(hoverT); }); pop.addEventListener("mouseleave", function(){ if(!pinned){ clearTimeout(hoverT); hoverT = setTimeout(function(){ if(!pinned) closePop(); }, 280); } });
    document.addEventListener("mousedown", function(e){ if(!pop.hidden && !pop.contains(e.target)) closePop(); });
    document.addEventListener("keydown", docKey);
    menuInit(); askInit();
  }
  function docKey(e){
    if(e.altKey && e.shiftKey && !e.metaKey && !e.ctrlKey && e.code === "KeyA"){ var td = e.target && e.target.ownerDocument || document; e.preventDefault(); askFromKeyboard(td); return; }
    if(e.key === "Escape" && askEl && !askEl.hidden){ closeAsk(); return; }
    if(e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target; if(t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if(e.key==="Escape"){ if(!pop.hidden) closePop(); return; }
  }
  function shellRect(rect, doc){
    var off = {left:0, top:0};
    if(doc !== document){ var f = document.getElementById("frame"); if(f){ var fr = f.getBoundingClientRect(); off = {left:fr.left, top:fr.top}; } }
    return {left:rect.left+off.left, right:rect.right+off.left, top:rect.top+off.top, bottom:rect.bottom+off.top};
  }
  function makeHighlight(e, range, color){
    var a = anchorFrom(e.root, range); if(!a) return null;
    var ann = {id:uid(), color:color, note:"", quote:a.quote, prefix:a.prefix, suffix:a.suffix, created:new Date().toISOString()};
    if(e.page != null) ann.page = e.page;
    if(e.doc.indexOf("lesson:")===0 && frameDoc) ann.title = frameTitle();
    (store.items[e.doc] = store.items[e.doc] || []).push(ann);
    var sel = e.root.ownerDocument.getSelection(); if(sel) sel.removeAllRanges();
    applyTo(e); persist(e.doc); return ann;
  }
  /* ---------- right-click menu: the usual items plus highlighting ---------- */
  var menu = null, menuCtx = null;
  function isEditable(t){ return !!(t && t.closest && t.closest("input,textarea,[contenteditable=true]")); }
  function openMenu(doc, ev){
    var t = ev.target, e = rootForNode(t); if(!e) return false;
    var r0 = shellRect({left:ev.clientX, right:ev.clientX, top:ev.clientY, bottom:ev.clientY}, doc);
    var sel = doc.getSelection(), has = !!(sel && !sel.isCollapsed && sel.rangeCount), mark = t.closest && t.closest("mark[data-hl]");
    menuCtx = {doc:doc, entry:e, range: has ? sel.getRangeAt(0).cloneRange() : null, text: has ? sel.toString() : "", px:r0.left, py:r0.top, target:t, id: mark ? mark.getAttribute("data-hl") : null, editable:isEditable(t)};
    var ann = menuCtx.id && find(menuCtx.id), h = "";
    function item(a, label, extra){ return '<button type="button" class="cm-i" data-cm="'+a+'" data-testid="ctx-'+a+'">'+label+(extra||"")+'</button>'; }
    function sws(a){ return '<div class="cm-sw">'+KEYS.map(function(k){ return '<button type="button" class="hn-sw" data-cmc="'+k+'" aria-label="Highlight '+k+'" data-testid="ctx-colour-'+k+'" style="background:'+swatch(k)+'"></button>'; }).join("")+'</div>'; }
    if(menuCtx.editable){
      h += item("cut","Cut") + item("copy","Copy") + item("paste","Paste") + item("all","Select all");
    } else {
      if(has){ h += item("copy","Copy") + item("ask","Ask Claude about this",'<kbd>\u2325\u21E7A</kbd>'); } h += item("all","Select all");
      if(has && !ann){ h += '<div class="cm-sep"></div><div class="cm-l">Highlight</div>' + sws() + item("note","Highlight and add note"); }
      if(ann){ h += '<div class="cm-sep"></div>' + item("editnote", ann.ann.note ? "Edit note" : "Add note") + '<div class="cm-l">Colour</div>' + sws() + item("unhl","Remove highlight"); }
    }
    menu.innerHTML = h; menu.hidden = false;
    var r = shellRect({left:ev.clientX, right:ev.clientX, top:ev.clientY, bottom:ev.clientY}, doc), w = menu.offsetWidth, hh = menu.offsetHeight;
    menu.style.left = Math.min(r.left, window.innerWidth - w - 8)+"px"; menu.style.top = Math.min(r.top, window.innerHeight - hh - 8)+"px";
    return true;
  }
  function closeMenu(){ if(menu) menu.hidden = true; }
  function menuInit(){
    menu = document.createElement("div"); menu.className = "cm"; menu.hidden = true; menu.setAttribute("data-testid","ctx-menu"); menu.setAttribute("role","menu");
    document.body.appendChild(menu);
    menu.addEventListener("mousedown", function(e){ e.preventDefault(); });
    menu.addEventListener("click", function(ev){
      var c = ev.target.closest("[data-cmc]"), i = ev.target.closest("[data-cm]"), x = menuCtx; if(!x) return;
      if(c){ var k = c.dataset.cmc; closeMenu();
        if(x.id){ var f = find(x.id); if(f){ f.ann.color = k; restyle(f.ann); persist(f.doc); } }
        else if(x.range){ makeHighlight(x.entry, x.range, k); }
        return; }
      if(!i) return; var a = i.dataset.cm; closeMenu();
      var d = x.doc;
      if(a==="copy" || a==="cut"){ var tx = x.text || (d.getSelection() && d.getSelection().toString()) || "";
        try{ navigator.clipboard.writeText(tx); }catch(e){ try{ d.execCommand("copy"); }catch(_){} }
        if(a==="cut"){ try{ d.execCommand("delete"); }catch(e){} } }
      else if(a==="ask"){ openAsk(x); }
      else if(a==="paste"){ navigator.clipboard.readText().then(function(t){ try{ x.target.focus(); d.execCommand("insertText", false, t); }catch(e){} }).catch(function(){}); }
      else if(a==="all"){ try{ if(x.editable) d.execCommand("selectAll"); else d.getSelection().selectAllChildren(x.entry.page!=null ? x.entry.root : d.body); }catch(e){} }
      else if(a==="note"){ var an = x.range && makeHighlight(x.entry, x.range, pen.color); if(an){ setTimeout(function(){ var m = x.entry.root.querySelector('mark[data-hl="'+an.id+'"]'); if(m){ pinned = true; openPop(an.id, shellRect(m.getBoundingClientRect(), d)); editing = true; renderPop(); } }, 60); } }
      else if(a==="editnote"){ var mk = x.entry.root.querySelector('mark[data-hl="'+x.id+'"]'); if(mk){ pinned = true; openPop(x.id, shellRect(mk.getBoundingClientRect(), d)); editing = true; renderPop(); } }
      else if(a==="unhl"){ var mu = x.entry.root.querySelector('mark[data-hl="'+x.id+'"]'); askDelete(x.id, mu ? shellRect(mu.getBoundingClientRect(), d) : {left:x.px, right:x.px, top:x.py, bottom:x.py}); }
    });
    document.addEventListener("mousedown", function(e){ if(!menu.contains(e.target)) closeMenu(); });
    document.addEventListener("keydown", function(e){ if(e.key==="Escape") closeMenu(); });
    window.addEventListener("blur", closeMenu);
    var st = document.createElement("style");
    st.textContent = ".cm{position:fixed; z-index:70; min-width:190px; padding:6px; background:var(--surface); color:var(--ink); border:3px solid var(--outline); border-radius:10px; box-shadow:4px 4px 0 rgba(86,98,138,.3); font-family:var(--font-ui);} .cm[hidden]{display:none;}" +
      ".cm-i{display:flex; width:100%; align-items:center; justify-content:space-between; gap:18px; font:inherit; font-size:.82rem; font-weight:700; padding:6px 9px; border:0; border-radius:6px; background:transparent; color:inherit; cursor:pointer; text-align:left;} .cm-i:hover{background:var(--ochre,#ffe066); color:#2a3150;} .cm-i kbd{font-size:.68rem; opacity:.7;}" +
      ".cm-sep{height:3px; margin:5px 2px; background:var(--line,#d3e3f1); border-radius:2px;} .cm-l{font-size:.68rem; font-weight:800; opacity:.7; padding:2px 9px;} .cm-sw{display:flex; gap:8px; padding:4px 9px 6px;}";
    document.head.appendChild(st);
  }
  function attachDoc(doc){
    if(docsSeen.indexOf(doc) !== -1) return; docsSeen.push(doc);
    /* browsers will not drag-select text inside a button (card-style controls), so do it by hand: drag across the text selects it, and the click that follows is swallowed so the card does not toggle */
    if(doc !== document && doc.caretRangeFromPoint){
      var drag = null, swallow = false;
      doc.addEventListener("mousedown", function(ev){
        drag = null; if(ev.button !== 0 || !ev.target.closest || !ev.target.closest("button,[role=button],summary")) return;
        var r = doc.caretRangeFromPoint(ev.clientX, ev.clientY); if(r) drag = {r:r, x:ev.clientX, y:ev.clientY, moved:false};
      });
      doc.addEventListener("mousemove", function(ev){
        if(!drag || !(ev.buttons & 1)) return;
        if(!drag.moved && Math.abs(ev.clientX-drag.x) + Math.abs(ev.clientY-drag.y) < 5) return;
        var e = doc.caretRangeFromPoint(ev.clientX, ev.clientY); if(!e) return; drag.moved = true;
        var rg = doc.createRange();
        if(drag.r.compareBoundaryPoints(Range.START_TO_START, e) > 0){ rg.setStart(e.startContainer, e.startOffset); rg.setEnd(drag.r.startContainer, drag.r.startOffset); }
        else { rg.setStart(drag.r.startContainer, drag.r.startOffset); rg.setEnd(e.startContainer, e.startOffset); }
        var sel = doc.getSelection(); sel.removeAllRanges(); sel.addRange(rg);
      });
      doc.addEventListener("mouseup", function(){ if(drag && drag.moved) swallow = true; drag = null; setTimeout(function(){ swallow = false; }, 0); });
      doc.addEventListener("click", function(ev){ if(swallow){ ev.stopPropagation(); ev.preventDefault(); swallow = false; } }, true);
    }
    doc.addEventListener("contextmenu", function(ev){ if(ev.shiftKey) return; if(openMenu(doc, ev)) ev.preventDefault(); });
    if(doc !== document){
      doc.addEventListener("mousedown", function(){ if(!pop.hidden) closePop(); closeMenu(); closeAsk(); });
      doc.addEventListener("keydown", docKey);
    }
    /* a note shows where it was taken: hovering its text previews it; clicking pins it open */
    doc.addEventListener("mouseover", function(ev){
      var m = ev.target.closest && ev.target.closest("mark[data-note]"); if(!m || pinned || editing || confirming) return;
      clearTimeout(hoverT); var id = m.getAttribute("data-hl"); if(!pop.hidden && popId===id) return;
      hoverT = setTimeout(function(){ if(pinned || editing) return; var f = find(id); if(f) { popId = id; popAnchor = shellRect(m.getBoundingClientRect(), doc); renderPop(); } }, 220);
    });
    doc.addEventListener("mouseout", function(ev){
      var m = ev.target.closest && ev.target.closest("mark[data-note]"); if(!m) return; clearTimeout(hoverT);
      if(!pinned) hoverT = setTimeout(function(){ if(!pinned && !pop.matches(":hover")) closePop(); }, 280);
    });
    doc.addEventListener("click", function(ev){
      var m = ev.target.closest && ev.target.closest("mark[data-hl]"); if(!m) return;
      var s = doc.getSelection(); if(s && !s.isCollapsed) return;
      var f = find(m.getAttribute("data-hl")); if(!f) return;
      pinned = true; openPop(f.ann.id, shellRect(m.getBoundingClientRect(), doc));
    });
  }
  function uid(){ return "n" + Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

  /* ---------- Ask Claude about a selection ----------
     Right-click selected text (or press Alt+Shift+A) to get a small panel with a few intents and an optional question. Choosing one copies a ready-to-paste prompt:
     the passage (trimmed if long), where it comes from (Band > Section > Module > Lesson from the manifests, the lesson file, or for a PDF the reading, page and file),
     what is wanted, and a line asking for plain spoken sentences. If the clipboard is blocked the prompt is shown in a box to copy by hand.
     The panel lives in the hub shell, so it works the same for lesson pages (inside the iframe) and for PDF readings. Esc closes it. */
  var INTENTS = [
    {k:"explain", label:"Explain simply", text:"Explain this passage simply, as if to someone smart who is new to the topic. Define each term the first time you use it, and give a plain example."},
    {k:"example", label:"Give an example", text:"Give me one concrete, everyday example that shows how the idea in this passage works. Then say where the example stops matching the idea."},
    {k:"quiz", label:"Quiz me", text:"Quiz me on this passage. Ask one question at a time and wait for my answer. After each answer, say what I got right and what to fix. Start with an easy question and build up."},
    {k:"connect", label:"Connect to what I know", text:"Connect this passage to what I already know, and to the other ideas in this lesson. If you need it, first ask me one short question about my background with this topic, then link the idea to everyday software work."}
  ];
  var ASK_STYLE = "How to answer: I listen to answers with text to speech, so write for the ear. Use a few short headed sections with plain-word headings, full spoken sentences in short paragraphs, and no tables, arrows, emoji or other symbols. Give the answer first, then explain. Say any code in words unless I ask to see it.";
  var askEl = null, askCtx = null, toastEl = null, toastT = null, ASK_MAX = 1500;
  function escHtml(t){ return String(t).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function trimPassage(t){
    t = String(t || "").replace(/\s+/g, " ").trim();
    if(t.length <= ASK_MAX) return t;
    return t.slice(0, 1000).replace(/\s+\S*$/, "") + " [... " + (t.length - 1300) + " characters left out ...] " + t.slice(-300).replace(/^\S*\s+/, "");
  }
  /* where a repo file sits in the hub: { path:[Band, Section, Module..., Lesson], title } */
  function locateFile(file){
    var secs = window.HUB_SECTIONS || [], found = null; if(!window.hubWalk) return null;
    secs.forEach(function(sec){ if(found) return;
      window.hubWalk(sec.children, function(n, anc){ if(found) return;
        var base = function(f){ return f && String(f).split("?")[0]; };
        if(base(n.file) === file) found = {sec:sec, anc:anc, node:n};
        else (n.examples || []).forEach(function(ex){ if(!found && base(ex.file) === file) found = {sec:sec, anc:anc, node:n, ex:ex}; });
      }); });
    return found && crumbs(found);
  }
  function locateReading(id){
    var out = null; if(!window.hubWalk) return null;
    (window.HUB_SECTIONS || []).forEach(function(sec){ if(out) return;
      (sec.readings || []).forEach(function(r){ if(!out && r.id === id) out = {sec:sec, anc:[], node:null, reading:r}; });
      window.hubWalk(sec.children, function(n, anc){ if(out) return; (n.readings || []).forEach(function(r){ if(!out && r.id === id) out = {sec:sec, anc:anc, node:n, reading:r}; }); }); });
    return out && Object.assign(crumbs(out), {reading:out.reading});
  }
  function crumbs(f){
    var band = (window.HUB_BANDS || []).filter(function(b){ return b.id === f.sec.band; })[0], p = [];
    if(band) p.push(band.title); p.push(f.sec.title);
    f.anc.forEach(function(g){ p.push(g.title); }); if(f.node) p.push(f.node.title); if(f.ex) p.push(f.ex.title);
    return {path:p, title:(f.ex || f.node || {}).title || ""};
  }
  function pageNote(r, pdf){
    var m = (r && r.pageMap) || {}, s = "PDF page " + pdf;
    if(m.offset && pdf - m.offset >= 1) s += " (printed page " + (pdf - m.offset) + ")";
    return s;
  }
  function askPrompt(x, intentKey, question){
    var L = [], doc = x.entry.doc, isReading = doc.indexOf("reading:") === 0, q = String(question || "").replace(/\s+/g, " ").trim();
    var lessonFile = null, lessonTitle = "", lessonPath = null, rd = null;
    if(isReading) rd = locateReading(doc.slice(8));
    if(currentKey) lessonFile = currentKey.slice(7).split("?")[0]; else if(!isReading) lessonFile = doc.slice(7).split("?")[0];
    if(lessonFile){ var lf = locateFile(lessonFile); if(lf){ lessonPath = lf.path; lessonTitle = lf.title; } if(!lessonTitle) lessonTitle = frameTitle(); }
    L.push("I am studying in my Study Hub and I want your help with a passage I selected.", "", "Where it comes from");
    var path = isReading && rd && !lessonPath ? rd.path : lessonPath;
    if(path && path.length) L.push("Section path: " + path.join(" > "));
    if(isReading){
      L.push("Reading: " + ((rd && rd.reading.title) || doc.slice(8)));
      if(x.entry.page != null) L.push("Page: " + pageNote(rd && rd.reading, x.entry.page));
      if(rd && rd.reading.file) L.push("Reading file: " + rd.reading.file);
      if(lessonFile) L.push("Open lesson: " + (lessonTitle || lessonFile) + " (file " + lessonFile + ")");
    } else if(lessonFile){
      if(lessonTitle) L.push("Lesson: " + lessonTitle);
      L.push("Lesson file: " + lessonFile);
    }
    var it = INTENTS.filter(function(i){ return i.k === intentKey; })[0];
    L.push("", "The passage I selected", "“" + trimPassage(x.text) + "”", "", "What I want", it ? it.text : "Answer my question about this passage.");
    if(q) L.push("My question: " + q);
    L.push("", ASK_STYLE);
    return L.join("\n");
  }
  function copyText(text){
    return new Promise(function(res){
      function legacy(){ try{ var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;"; document.body.appendChild(ta); ta.select(); var ok = document.execCommand("copy"); ta.remove(); res(!!ok); }catch(e){ res(false); } }
      try{ if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(function(){ res(true); }, legacy); return; } }catch(e){}
      legacy();
    });
  }
  function toast(msg){
    if(!toastEl){ toastEl = document.createElement("div"); toastEl.className = "ask-toast"; toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite"); toastEl.setAttribute("data-testid", "ask-toast"); toastEl.hidden = true; document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(toastT); toastT = setTimeout(function(){ toastEl.hidden = true; }, 2800);
  }
  function askPlace(){
    var r = askCtx.rect, w = askEl.offsetWidth, h = askEl.offsetHeight;
    var x = Math.min(Math.max(8, (r.left + r.right) / 2 - w / 2), window.innerWidth - w - 8);
    var above = r.top - h - 14 > 8, y = above ? r.top - h - 12 : Math.max(8, Math.min(r.bottom + 12, window.innerHeight - h - 8));
    askEl.className = "hn-pop ask-pop " + (above ? "above" : "below"); askEl.style.left = x + "px"; askEl.style.top = y + "px";
    var ar = askEl.querySelector(".hn-arrow"); if(ar) ar.style.left = Math.min(Math.max(14, (r.left + r.right) / 2 - x - 6), w - 26) + "px";
  }
  function closeAsk(){ if(askEl && !askEl.hidden){ askEl.hidden = true; askCtx = null; } }
  function renderAsk(){
    var x = askCtx, q = trimPassage(x.text), qs = q.length > 140 ? q.slice(0, 140) + "…" : q;
    askEl.innerHTML = '<div class="hn-arrow"></div><div class="ask-head"><b data-testid="ask-title">Ask Claude about this</b><button type="button" class="hn-btn" data-ask="close" aria-label="Close" data-testid="ask-close">✕</button></div>' +
      '<p class="hn-quote" data-testid="ask-quote">“' + escHtml(qs) + '”</p>' +
      '<div class="ask-intents" role="group" aria-label="What do you want from Claude?">' + INTENTS.map(function(i){ return '<button type="button" class="hn-btn ask-int" data-intent="' + i.k + '" data-testid="ask-intent-' + i.k + '">' + i.label + '</button>'; }).join("") + '</div>' +
      '<div class="hn-row"><input type="text" class="ask-q" maxlength="300" placeholder="Or type your own question" aria-label="Your question about this passage (optional)" data-testid="ask-question"><button type="button" class="hn-btn primary" data-ask="send" aria-disabled="true" data-testid="ask-submit">Copy prompt</button></div>' +
      '<p class="ask-hint" data-testid="ask-hint">Copies a prompt with the passage and where it comes from. Paste it into Claude. Esc closes.</p>';
    askEl.hidden = false; askPlace();
  }
  function openAsk(x){
    if(!x || !x.text || !String(x.text).trim()){ toast("Select some text first, then ask."); return; }
    var rect; try{ rect = x.range ? shellRect(x.range.getBoundingClientRect(), x.doc) : null; }catch(e){ rect = null; }
    if(!rect || (!rect.right && !rect.left && !rect.top)) rect = {left:x.px, right:x.px, top:x.py, bottom:x.py};
    askCtx = {doc:x.doc, entry:x.entry, text:x.text, rect:rect}; closePop(); renderAsk();
    var first = askEl.querySelector(".ask-int"); if(first) first.focus({preventScroll:true});
  }
  function askSend(intent, question){
    var x = askCtx; if(!x) return;
    var text = askPrompt(x, intent, question);
    copyText(text).then(function(ok){
      if(!askCtx) return;
      if(ok){ closeAsk(); toast("Prompt copied. Paste it into Claude."); return; }
      askEl.innerHTML = '<div class="hn-arrow"></div><div class="ask-head"><b data-testid="ask-title">Copy this prompt</b><button type="button" class="hn-btn" data-ask="close" aria-label="Close" data-testid="ask-close">✕</button></div>' +
        '<p class="ask-hint" data-testid="ask-fallback-note">This browser blocked copying. Select the text below, copy it, and paste it into Claude.</p>' +
        '<textarea class="ask-fallback" readonly aria-label="Prompt to copy" data-testid="ask-fallback-text"></textarea>' +
        '<div class="hn-row"><span class="grow"></span><button type="button" class="hn-btn" data-ask="select" data-testid="ask-fallback-select">Select all</button><button type="button" class="hn-btn primary" data-ask="close" data-testid="ask-fallback-close">Close</button></div>';
      var ta = askEl.querySelector(".ask-fallback"); ta.value = text; askPlace(); ta.focus(); ta.select();
    });
  }
  function askInit(){
    var st = document.createElement("style");
    st.textContent = ".ask-pop{width:min(360px,92vw); z-index:65;} .ask-head{display:flex; align-items:center; justify-content:space-between; gap:8px; margin:0 0 6px; font-size:.86rem;}" +
      ".ask-intents{display:grid; grid-template-columns:1fr 1fr; gap:6px; margin:6px 0 8px;} .hn-btn.ask-int{height:auto; min-height:32px; padding:5px 8px; line-height:1.2; text-align:left;}" +
      ".ask-q{flex:1; min-width:0; font:inherit; font-size:.82rem; padding:6px 8px; border:3px solid var(--outline); border-radius:8px; background:var(--sunken,var(--surface)); color:var(--ink);}" +
      ".ask-hint{font-size:.7rem; opacity:.8; margin:8px 0 0; line-height:1.35;} .ask-pop .hn-row .grow{flex:1;} .ask-pop .hn-btn[aria-disabled=true]{opacity:.5; cursor:not-allowed;}" +
      ".ask-fallback{width:100%; box-sizing:border-box; min-height:160px; max-height:46vh; margin-top:6px; font:inherit; font-size:.78rem; line-height:1.4; padding:6px 8px; border:3px solid var(--outline); border-radius:8px; background:var(--sunken,var(--surface)); color:var(--ink); resize:vertical;}" +
      ".ask-pop button:focus-visible,.ask-pop input:focus-visible,.ask-pop textarea:focus-visible{outline:3px solid var(--ink); outline-offset:2px;}" +
      ".ask-toast{position:fixed; left:50%; bottom:24px; transform:translateX(-50%); z-index:90; max-width:min(420px,90vw); padding:9px 14px; background:var(--surface); color:var(--ink); border:3px solid var(--outline); border-radius:10px; box-shadow:4px 4px 0 rgba(86,98,138,.3); font-family:var(--font-ui); font-weight:700; font-size:.84rem;} .ask-toast[hidden]{display:none;}";
    document.head.appendChild(st);
    askEl = document.createElement("div"); askEl.className = "hn-pop ask-pop below"; askEl.hidden = true; askEl.setAttribute("role", "dialog"); askEl.setAttribute("aria-label", "Ask Claude about this selection"); askEl.setAttribute("data-testid", "ask-popover");
    document.body.appendChild(askEl);
    askEl.addEventListener("click", function(e){
      var i = e.target.closest("[data-intent]"), b = e.target.closest("[data-ask]"), inp = askEl.querySelector(".ask-q");
      if(i){ askSend(i.dataset.intent, inp ? inp.value : ""); return; }
      if(!b) return;
      if(b.dataset.ask === "close") closeAsk();
      else if(b.dataset.ask === "send"){ var v = inp && inp.value.trim(); if(v) askSend("custom", v); else if(inp) inp.focus(); }
      else if(b.dataset.ask === "select"){ var ta = askEl.querySelector(".ask-fallback"); if(ta){ ta.focus(); ta.select(); } }
    });
    askEl.addEventListener("input", function(e){ if(!e.target.classList.contains("ask-q")) return; var s = askEl.querySelector('[data-ask="send"]'); if(s) s.setAttribute("aria-disabled", e.target.value.trim() ? "false" : "true"); });
    askEl.addEventListener("keydown", function(e){
      if(e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); closeAsk(); }
      else if(e.key === "Enter" && e.target.classList.contains("ask-q")){ e.preventDefault(); var v = e.target.value.trim(); if(v) askSend("custom", v); }
    });
    askEl.addEventListener("mousedown", function(e){ e.stopPropagation(); });
    document.addEventListener("mousedown", function(e){ if(askEl && !askEl.hidden && !askEl.contains(e.target)) closeAsk(); });
  }
  /* keyboard: Alt+Shift+A asks about the current selection, in the hub or inside a lesson */
  function askFromKeyboard(doc){
    var sel = doc.getSelection && doc.getSelection(), e = sel && sel.rangeCount && !sel.isCollapsed ? rootForNode(sel.anchorNode) : null;
    if(!e){ toast("Select some text first, then press Alt+Shift+A."); return; }
    closeMenu(); openAsk({doc:doc, entry:e, range:sel.getRangeAt(0).cloneRange(), text:sel.toString(), px:innerWidth / 2, py:innerHeight / 2});
  }

  /* note text is stored as a small safe subset of HTML */
  var OK = {B:1,STRONG:1,I:1,EM:1,U:1,UL:1,OL:1,LI:1,BR:1,P:1,DIV:1};
  function clean(html){
    var d = new DOMParser().parseFromString("<body>"+html+"</body>", "text/html");
    (function walk(n){ Array.prototype.slice.call(n.childNodes).forEach(function(c){
      if(c.nodeType===3) return; if(c.nodeType!==1){ n.removeChild(c); return; }
      walk(c); if(!OK[c.tagName]){ while(c.firstChild) n.insertBefore(c.firstChild, c); n.removeChild(c); }
      else Array.prototype.slice.call(c.attributes).forEach(function(a){ c.removeAttribute(a.name); }); }); })(d.body);
    var out = d.body.innerHTML.trim();
    return d.body.textContent.trim() ? out : "";
  }

  var popAnchor = null, popId = null, pinned = false, hoverT = null;
  function openPop(id, rect){ popId = id; popAnchor = rect; editing = false; confirming = false; renderPop(); }
  function askDelete(id, rect){ pinned = true; popId = id; popAnchor = rect; editing = false; confirming = true; renderPop(); }
  function renderPop(){
    var f = find(popId); if(!f){ pop.hidden = true; return; } var a = f.ann;
    var qt = a.display || a.quote, q = qt.length>120 ? qt.slice(0,120)+"…" : qt;
    var h = '<div class="hn-arrow"></div><p class="hn-quote" data-testid="note-quote">“'+q.replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c];})+'”</p>';
    if(confirming){
      h += '<p class="hn-note" data-testid="note-confirm-text">Delete this highlight'+(a.note?' and its note':'')+'?</p><div class="hn-row"><span class="grow"></span><button type="button" class="hn-btn" data-a="cancel" data-testid="note-delete-cancel">Cancel</button><button type="button" class="hn-btn warn" data-a="confirmdel" data-testid="note-delete-confirm">Delete</button></div>';
    } else if(editing){
      h += '<div class="hn-tools"><button type="button" class="hn-btn" data-cmd="bold" aria-label="Bold" data-testid="note-bold"><b>B</b></button><button type="button" class="hn-btn" data-cmd="italic" aria-label="Italic" data-testid="note-italic"><i>I</i></button><button type="button" class="hn-btn" data-cmd="insertUnorderedList" aria-label="Bulleted list" data-testid="note-list">&bull;&nbsp;List</button></div>' +
        '<div class="hn-ed" contenteditable="true" data-ph="Write a note…" aria-label="Note" data-testid="note-editor">'+(a.note||"")+'</div>' +
        '<div class="hn-row"><span class="grow"></span><button type="button" class="hn-btn" data-a="cancel" data-testid="note-cancel">Cancel</button><button type="button" class="hn-btn primary" data-a="save" data-testid="note-save">Save</button></div>';
    } else {
      if(a.note) h += '<div class="hn-note" data-testid="note-body">'+a.note+'</div>';
      h += '<div class="hn-row">'+KEYS.map(function(k){ return '<button type="button" class="hn-sw" data-c="'+k+'" aria-pressed="'+(a.color===k)+'" aria-label="Colour '+k+'" data-testid="note-colour-'+k+'" style="background:'+swatch(k)+'"></button>'; }).join("") +
        '<span class="grow"></span><button type="button" class="hn-btn warn" data-a="del" data-testid="note-delete">Delete</button><button type="button" class="hn-btn" data-a="edit" data-testid="note-edit">'+(a.note?"Edit":"Add note")+'</button></div>';
    }
    pop.innerHTML = h; place();
    if(editing){ var ed = pop.querySelector(".hn-ed"); ed.focus(); var r = document.createRange(); r.selectNodeContents(ed); r.collapse(false); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  }
  function place(){
    var r = popAnchor; pop.hidden = false; var w = pop.offsetWidth, h = pop.offsetHeight;
    var x = Math.min(Math.max(8, (r.left+r.right)/2 - w/2), window.innerWidth - w - 8);
    var above = r.top - h - 14 > 8, y = above ? r.top - h - 12 : Math.min(r.bottom + 12, window.innerHeight - h - 8);
    pop.className = "hn-pop " + (above ? "above" : "below"); pop.style.left = x+"px"; pop.style.top = y+"px";
    var ar = pop.querySelector(".hn-arrow"); if(ar) ar.style.left = Math.min(Math.max(14, (r.left+r.right)/2 - x - 6), w - 26)+"px";
  }
  pop_init();
  function hoverOut(){ if(!pinned){ clearTimeout(hoverT); hoverT = setTimeout(function(){ if(!pinned) closePop(); }, 280); } }
  function hoverIn(){ clearTimeout(hoverT); }
  function pop_init(){ document.addEventListener("click", function(e){
    if(!pop || !pop.contains(e.target)) return;
    var cmd = e.target.closest("[data-cmd]"); if(cmd){ document.execCommand(cmd.dataset.cmd); pop.querySelector(".hn-ed").focus(); return; }
    var c = e.target.closest("[data-c]"); if(c){ var f = find(popId); if(f){ f.ann.color = c.dataset.c; restyle(f.ann); persist(f.doc); renderPop(); } return; }
    var b = e.target.closest("[data-a]"); if(!b) return; var a = b.dataset.a;
    if(a==="edit"){ editing = true; renderPop(); }
    else if(a==="cancel"){ editing = false; confirming = false; renderPop(); }
    else if(a==="save"){ var f2 = find(popId); if(f2){ f2.ann.note = clean(pop.querySelector(".hn-ed").innerHTML); f2.ann.updated = new Date().toISOString(); restyle(f2.ann); persist(f2.doc); } editing = false; renderPop(); }
    else if(a==="del"){ pinned = true; confirming = true; renderPop(); }
    else if(a==="confirmdel"){ remove(popId); closePop(); }
  }); document.addEventListener("mousedown", function(e){ if(e.target.closest && e.target.closest("[data-cmd]")) e.preventDefault(); }); }
  function closePop(){ clearTimeout(hoverT); pop.hidden = true; popId = null; editing = false; confirming = false; pinned = false; }
  function remove(id){ var f = find(id); if(!f) return; tombstone(id, f.doc); store.items[f.doc] = store.items[f.doc].filter(function(a){ return a.id!==id; }); unwrap(id); persist(f.doc); }

  function jump(id){
    for(var i=0;i<roots.length;i++){ var m = roots[i].root.isConnected && roots[i].root.querySelector('mark[data-hl="'+id+'"]');
      if(m){ m.scrollIntoView({block:"center"}); m.classList.add("hub-flash"); setTimeout(function(){ m.classList.remove("hub-flash"); }, 1400); return true; } }
    return false;
  }

  /* ---------- the lesson iframe ---------- */
  function frameKey(){ try{ var l = document.getElementById("frame").contentWindow.location; return "lesson:" + l.pathname.replace(/^\//,"") + l.search; }catch(e){ return null; } }
  function frameTitle(){ try{ return frameDoc.title.replace(/\s*[·|–-]\s*Study Hub.*$/,""); }catch(e){ return ""; } }
  function attachFrame(){
    var f = document.getElementById("frame"); if(!f) return;
    f.addEventListener("load", function(){
      var key = frameKey(); try{ frameDoc = f.contentDocument; }catch(e){ frameDoc = null; }
      if(!key || !frameDoc || !frameDoc.body || /\/index\.html/.test(key) || /outline\.html/.test(key)){ currentKey = null; emit(); return; }
      currentKey = key; var entry = registerRoot(key, frameDoc.body, null);
      [700, 2200].forEach(function(t){ setTimeout(function(){ if(entry.root.isConnected) applyTo(entry); }, t); });
      emit();
    });
  }
  var currentKey = null;

  function init(){ css(); attachFrame(); }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  window.hubNotes = {
    registerRoot:registerRoot, list:list, remove:remove, jump:jump, onChange:function(f){ listeners.push(f); }, ready:ready,
    setNote:function(id, html){ var f = find(id); if(!f) return; f.ann.note = clean(html); f.ann.updated = new Date().toISOString(); restyle(f.ann); persist(f.doc); },
    askDelete:askDelete,
    ask:{open:openAsk, send:askSend, prompt:askPrompt, copy:copyText, close:closeAsk},   /* Ask Claude about a selection; also used by scripts/test-ask-prompt.mjs */
    currentDoc:function(){ return currentKey; }, colors:COLORS, all:function(){ return store.items; }
  };
})();
