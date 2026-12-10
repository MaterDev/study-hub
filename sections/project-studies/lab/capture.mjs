// Capture script for the Digital Mandir lab copy.
// usage: node capture.mjs <section> [<section> ...]     sections: base layers cuts crops special net metrics
// Raw PNGs go to $LAB_RAW (default ./raw); post.py turns them into the kit images.
import fs from 'node:fs';
import path from 'node:path';
import { launch, openPage, closePage, shotReal, shotPlain, hideOverlay, RAW, HERE } from './lib.mjs';

const sections = process.argv.slice(2);
const META = {};
const saveMeta = (name) => fs.writeFileSync(path.join(RAW, `meta-${name}.json`), JSON.stringify(META[name] || {}, null, 1));
const browser = await launch();
const log = (...a) => console.log(...a);

// ---------- A. base ----------
if (sections.includes('base')) {
  META.base = {};
  for (const vp of ['desktop', 'phone']) {
    const p = await openPage(browser, vp, {});
    await p.evaluate(() => window.__lab.step(1));
    await p.screenshot({ path: path.join(RAW, `base-${vp}-page.png`) });
    META.base[vp] = await p.evaluate(() => ({ tier: window.SHRINE_TIER, buf: window.__lab.bufferInfo(), dpr: window.devicePixelRatio, coarse: matchMedia('(pointer: coarse)').matches }));
    await hideOverlay(p);
    await shotReal(p, `base-${vp}-buffer`);
    log('base', vp, JSON.stringify(META.base[vp]));
    await closePage(p);
  }
  saveMeta('base');
}

// ---------- B. layers (desktop view, same camera) ----------
if (sections.includes('layers')) {
  const p = await openPage(browser, 'desktop', {});
  await hideOverlay(p);
  const NEUTRAL = { lights: 'neutral', atmosphere: false };
  const steps = [
    ['1-shell', { show: ['shell'], ...NEUTRAL }],
    ['2-paintings', { show: ['shell', 'painting'], ...NEUTRAL }],
    ['3-props', { show: ['shell', 'painting', 'props'], ...NEUTRAL }],
    ['4-models', { show: ['shell', 'painting', 'props', 'model', 'plants'], ...NEUTRAL }],
    ['5-lights', { show: ['shell', 'painting', 'props', 'model', 'plants'], lights: 'real', atmosphere: true }],
    ['6-live', { show: ['shell', 'painting', 'props', 'model', 'plants', 'live'], lights: 'real', atmosphere: true }]
  ];
  const iso = [
    ['iso-paintings', { show: ['painting'], ...NEUTRAL }],
    ['iso-props', { show: ['props'], ...NEUTRAL }],
    ['iso-models', { show: ['model', 'plants'], ...NEUTRAL }],
    ['iso-live', { show: ['live'], lights: 'none', atmosphere: true }],
    ['iso-lights-only-on-shell', { show: ['shell'], lights: 'real', atmosphere: true }]
  ];
  META.layers = {};
  for (const [name, spec] of [...steps, ...iso]) {
    await p.evaluate((s) => window.__lab.layers(s), spec);
    await shotReal(p, `layer-${name}`);
    META.layers[name] = { spec, stats: await p.evaluate(() => { const s = window.__lab.stats(); return { drawnMeshes: s.drawnMeshes, drawnSprites: s.drawnSprites, trisDrawn: s.trisDrawn }; }) };
    log('layer', name, JSON.stringify(META.layers[name].stats));
  }
  await closePage(p);
  saveMeta('layers');
}

// ---------- C. cuts (phone viewport, one flag at a time, then stacked) ----------
const DESKTOPLIKE = { aa: '1', shadows: '1', dpr: '1.35', edge: '1440', aniso: '4', lights: 'desktop', smoke: '4' };
const PHONEVALS = { aa: '0', shadows: '0', dpr: '1', edge: '780', aniso: '1', lights: 'phone', smoke: '2' };
async function runCut(name, flags, vp = 'phone', pose = null) {
  const p = await openPage(browser, vp, flags);
  if (pose) await p.evaluate((q) => window.__lab.setPose(q), pose);
  await hideOverlay(p);
  await shotReal(p, name);
  const info = await p.evaluate(() => ({ tier: window.SHRINE_TIER, buf: window.__lab.bufferInfo(), L: window.__lab.L }));
  const counts = await p.evaluate(() => { window.__lab.step(1); return window.__lab.countFrame(); });
  const proj = await p.evaluate(() => ({ lingam: window.__lab.project('lingam'), ganesha: window.__lab.project('ganesha') }));
  await closePage(p);
  return { flags, ...info, counts, proj };
}
if (sections.includes('cuts')) {
  META.cuts = {};
  const single = {
    'single-aa': { aa: '0' }, 'single-shadows': { shadows: '0' }, 'single-resolution': { dpr: '1', edge: '780' },
    'single-dpr-only': { dpr: '1' }, 'single-edge-only': { edge: '780' },
    'single-aniso': { aniso: '1' }, 'single-lights': { lights: 'phone' }, 'single-smoke': { smoke: '2' }
  };
  META.cuts['0-baseline'] = await runCut('cut-0-baseline', DESKTOPLIKE);
  log('cut baseline', JSON.stringify(META.cuts['0-baseline'].counts), JSON.stringify(META.cuts['0-baseline'].buf));
  for (const [k, v] of Object.entries(single)) {
    META.cuts[k] = await runCut(`cut-${k}`, { ...DESKTOPLIKE, ...v });
    log('cut', k, JSON.stringify(META.cuts[k].counts), JSON.stringify(META.cuts[k].buf));
  }
  const order = [['1-aa', { aa: '0' }], ['2-shadows', { shadows: '0' }], ['3-aniso', { aniso: '1' }], ['4-smoke', { smoke: '2' }], ['5-lights', { lights: 'phone' }], ['6-resolution', { dpr: '1', edge: '780' }]];
  let acc = { ...DESKTOPLIKE };
  for (const [k, v] of order) {
    acc = { ...acc, ...v };
    META.cuts['stack-' + k] = await runCut(`cut-stack-${k}`, { ...acc });
    log('cut stack', k, JSON.stringify(META.cuts['stack-' + k].counts), JSON.stringify(META.cuts['stack-' + k].buf));
  }
  META.cuts['true-phone'] = await runCut('cut-true-phone', {});
  log('cut true phone', META.cuts['true-phone'].tier, JSON.stringify(META.cuts['true-phone'].counts));
  saveMeta('cuts');
}

// ---------- C2. crops source frames ----------
if (sections.includes('crops')) {
  META.crops = {};
  const POSE = { yaw: 0.19, pitch: -0.2 };
  const base = { aa: '0', shadows: '0', aniso: '1', lights: 'phone', smoke: '2' };
  META.crops.phonePose = POSE;
  for (const [k, v] of Object.entries({ 'dpr1-edge780': { dpr: '1', edge: '780' }, 'dpr1.35-edge1440': { dpr: '1.35', edge: '1440' }, 'dpr3-uncapped': { dpr: '3', edge: '99999' } })) {
    META.crops['density-' + k] = await runCut(`crop-src-density-${k}`, { ...base, ...v }, 'phone', POSE);
    log('crop density', k, JSON.stringify(META.crops['density-' + k].buf), JSON.stringify(META.crops['density-' + k].proj));
  }
  // phone aa on/off at the phone's real caps
  for (const aa of ['0', '1']) {
    META.crops['phone-aa' + aa] = await runCut(`crop-src-phone-aa${aa}`, { ...base, dpr: '1', edge: '780', aa }, 'phone', POSE);
  }
  // desktop viewport: aa on/off and shadows on/off, everything else desktop
  for (const aa of ['0', '1']) META.crops['desk-aa' + aa] = await runCut(`crop-src-desk-aa${aa}`, { aa }, 'desktop');
  for (const sh of ['0', '1']) META.crops['desk-sh' + sh] = await runCut(`crop-src-desk-shadow${sh}`, { shadows: sh }, 'desktop');
  for (const sh of ['0', '1']) META.crops['phone-sh' + sh] = await runCut(`crop-src-phone-shadow${sh}`, { ...base, dpr: '1', edge: '780', shadows: sh, lights: 'desktop' }, 'phone', POSE);
  saveMeta('crops');
}

// ---------- D. special renders ----------
if (sections.includes('special')) {
  META.special = {};
  for (const vp of ['desktop', 'phone']) {
    const p = await openPage(browser, vp, { aa: '0' });
    await hideOverlay(p);
    await p.evaluate(() => window.__lab.step(1));
    META.special[vp] = { stats: await p.evaluate(() => { const s = window.__lab.stats(); return { drawnMeshes: s.drawnMeshes, drawnSprites: s.drawnSprites, trisDrawn: s.trisDrawn, perCat: s.perCat }; }), buf: await p.evaluate(() => window.__lab.bufferInfo()) };
    for (const m of ['wire', 'ids', 'ids-exact', 'overdraw-all', 'overdraw-z', 'tris', 'depth']) {
      await p.evaluate((mm) => window.__lab.mode(mm), m);
      await shotPlain(p, `special-${vp}-${m}`);
      await p.evaluate(() => window.__lab.mode('normal'));
      log('special', vp, m);
    }
    await shotReal(p, `special-${vp}-normal-aa0`);
    await closePage(p);
  }
  saveMeta('special');
}

// ---------- E. network (same files?) ----------
if (sections.includes('net')) {
  META.net = {};
  for (const vp of ['desktop', 'phone']) {
    const p = await openPage(browser, vp, { manual: '0' }, { net: true });
    await fetch(`http://127.0.0.1:${process.env.LAB_PORT || '4791'}/__lab/reset`);
    p.__reqs.length = 0;
    await p.reload({ waitUntil: 'load' });
    await p.waitForFunction(() => window.__lab && window.__lab.loaded, null, { timeout: 180000 });
    await p.waitForTimeout(11000); // past the 8 s effect-module window
    const server = await (await fetch(`http://127.0.0.1:${process.env.LAB_PORT || '4791'}/__lab/log`)).json();
    META.net[vp] = { tier: await p.evaluate(() => window.SHRINE_TIER), browser: p.__reqs.slice(), server };
    log('net', vp, 'browser requests', p.__reqs.length, 'server hits', server.length);
    await closePage(p);
  }
  saveMeta('net');
}

// ---------- F. metrics ----------
if (sections.includes('metrics')) {
  META.metrics = {};
  for (const vp of ['desktop', 'phone']) {
    const p = await openPage(browser, vp, {});
    const out = {};
    out.tier = await p.evaluate(() => window.SHRINE_TIER);
    out.renderer = await p.evaluate(() => { const g = window.__lab.renderer.getContext(); const e = g.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER); });
    out.scene = await p.evaluate(() => window.__lab.stats());
    await p.evaluate(() => window.__lab.step(3));
    out.buffer = await p.evaluate(() => window.__lab.bufferInfo());
    out.buffer.pixels = out.buffer.w * out.buffer.h;
    out.frameSteady = await p.evaluate(() => { window.__lab.step(1); return window.__lab.countFrame(); });
    out.frameSteady2 = await p.evaluate(() => window.__lab.countFrame());
    out.frameWithShadowPass = await p.evaluate(() => { window.__lab.shadowOnce(); return window.__lab.countFrame(); });
    out.frameAfterShadowPass = await p.evaluate(() => window.__lab.countFrame());
    out.mainPassOnly = await p.evaluate(() => { const c = window.__glc.t; const a = { ...c }; const info = window.__lab.countMainPassOnly(); const d = {}; Object.keys(c).forEach((k) => { d[k] = c[k] - a[k]; }); return { glDelta: d, rendererInfoRender: info }; });
    out.uploads = await p.evaluate(() => {
      const up = window.__glc.uploads; const bytes = (u) => (u.w || 0) * (u.h || 0) * 4 * 1.33;
      const sum = (arr) => Math.round(arr.reduce((s, u) => s + bytes(u), 0));
      const storage = up.filter((u) => u.kind === 'texStorage2D'); const imgData = up.filter((u) => u.kind === 'texImage2D' && u.hasData); const imgNull = up.filter((u) => u.kind === 'texImage2D' && !u.hasData);
      const hist = {}; storage.concat(imgData).forEach((u) => { const k = u.w + 'x' + u.h; hist[k] = (hist[k] || 0) + 1; });
      return { count: up.length, texStorage2D: { n: storage.length, bytesEst: sum(storage) }, texImage2DWithData: { n: imgData.length, bytesEst: sum(imgData) }, texImage2DNoData: { n: imgNull.length, bytesEst: sum(imgNull) }, sizeHistogram: hist };
    });
    out.timing = await p.evaluate(() => { const L = window.__lab; const gl = L.renderer.getContext(); const n = 8; gl.finish(); const t0 = performance.now(); L.step(n); gl.finish(); return { frames: n, msPerFrame: (performance.now() - t0) / n, label: 'software renderer (SwiftShader), not a device' }; });
    out.models = await p.evaluate(() => {
      const per = {};
      window.__lab.scene.traverse((o) => { if (o.userData && o.userData.path && (o.userData.cat === 'model' || o.userData.cat === 'plants')) {
        const e = per[o.userData.path] || (per[o.userData.path] = { instances: 0, trisPerInstance: 0, meshesPerInstance: 0, verts: 0 });
        let t = 0, m = 0, v = 0; o.traverse((c) => { if (c.isMesh && !(c.userData && c.userData.cat === 'live')) { t += window.__lab.triCount(c); m++; v += c.geometry.attributes.position.count; } });
        e.instances++; e.trisPerInstance = t; e.meshesPerInstance = m; e.verts = v; } });
      return per;
    });
    // cadence (still scene): run the real frame() with simulated 60 Hz time and count renders
    out.cadence = {};
    for (const capTier of ['phone', 'tablet', 'desktop']) {
      out.cadence[capTier] = await p.evaluate((c) => { const L = window.__lab; L.cap(c); const r0 = L.renders; L.step(120, 1 / 60); const n = L.renders - r0; L.cap('off'); return { simulatedSeconds: 2, renders: n, rendersPerSecond: n / 2 }; }, capTier);
    }
    // journey
    await p.waitForTimeout(vp === 'phone' ? 5000 : 9000); // let effect modules load (they poll for 8 s)
    out.effectsLoaded = await p.evaluate(() => JSON.parse(JSON.stringify(window.shrineEffects)));
    out.journey = {};
    try {
      await p.evaluate(() => { window.__lab.startJourney(); });
      await p.waitForTimeout(300);
      for (const [label, frames] of [['t~1.0s', 10], ['t~3.0s', 20], ['t~8.0s', 50]]) {
        await p.evaluate((n) => window.__lab.step(n, 0.1), frames);
        const st = await p.evaluate(() => window.__lab.journeyState());
        const counts = await p.evaluate(() => window.__lab.countFrame());
        const bufinfo = await p.evaluate(() => { const L = window.__lab; return { calls: L.renderer.info.render.calls, tris: L.renderer.info.render.triangles, memory: { ...L.renderer.info.memory } }; });
        out.journey[label] = { state: st, counts, lastPassInfo: bufinfo };
        await shotRealMaybe(p, `journey-${vp}-${label.replace(/[^0-9a-z]/gi, '')}`);
        log('journey', vp, label, JSON.stringify(st), JSON.stringify(counts));
      }
      // render-target size actually used
      out.journey.renderTargetCaps = await p.evaluate(() => ({ phone: 560, tablet: 800, desktop: 1280, note: 'from scene.js drawingSize(); the effect chain runs at the drawing buffer shrunk so its long edge is <= cap' }));
      out.journey.cadenceBusy = await p.evaluate(() => { const L = window.__lab; const res = {}; ['phone', 'tablet', 'desktop'].forEach((c) => { L.cap(c); const r0 = L.renders; L.step(60, 1 / 60); res[c] = { simulatedSeconds: 1, renders: L.renders - r0 }; }); L.cap('off'); return res; });
    } catch (e) { out.journey.error = String(e); }
    out.mem = await p.evaluate(() => ({ ...window.__lab.renderer.info.memory }));
    META.metrics[vp] = out;
    log('metrics', vp, JSON.stringify({ steady: out.frameSteady, shadow: out.frameWithShadowPass, buf: out.buffer }));
    await closePage(p);
  }
  saveMeta('metrics');
}
async function shotRealMaybe(p, name) { try { await hideOverlay(p).catch(() => {}); await shotReal(p, name); } catch (e) { /* journey frames are bonus */ } }

await browser.close();
log('done', sections.join(','));
