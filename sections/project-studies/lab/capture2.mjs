// Second capture script: first-pan hitch counts, journey cost per phase, per-model asset data.
// usage: node capture2.mjs hitch journey assets
import fs from 'node:fs';
import path from 'node:path';
import { launch, openPage, closePage, shotReal, hideOverlay, RAW } from './lib.mjs';

const sections = process.argv.slice(2);
const OUT = {};
const log = (...a) => console.log(...a);
const browser = await launch();

const SNAP = () => ({ ...window.__glc.t });
const DIFF = (a, b) => { const d = {}; Object.keys(b).forEach((k) => { d[k] = Math.round((b[k] - a[k]) * 100) / 100; }); return d; };

if (sections.includes('hitch')) {
  OUT.hitch = {};
  for (const vp of ['desktop', 'phone']) {
    for (const variant of ['plain', 'prewarm']) {
      const p = await openPage(browser, vp, {});
      const r = await p.evaluate((variant) => {
        const L = window.__lab; const g = () => ({ ...window.__glc.t });
        const diff = (a, b) => { const d = {}; Object.keys(b).forEach((k) => { d[k] = Math.round((b[k] - a[k])); }); return d; };
        const keep = (d) => ({ compileShader: d.compileShader, linkProgram: d.linkProgram, texStorage2D: d.texStorage2D, texStorageMiB: Math.round(d.texStorageBytesEst / 1048576), texImage2D: d.texImage2D, compressedTexImage2D: d.compressedTexImage2D, texSubImage2D: d.texSubImage2D, texSubMiB: Math.round(d.texSubBytes / 1048576), bufferData: d.bufferData, bufferMiB: Math.round(d.bufferBytes / 1048576), generateMipmap: d.generateMipmap, draws: d.draws });
        const out = {};
        const t0 = { compileShader: 0, linkProgram: 0, bufferData: 0, bufferBytes: 0, texImage2D: 0, texImageBytes: 0, compressedTexImage2D: 0, texStorage2D: 0, texStorageBytesEst: 0, texSubImage2D: 0, texSubBytes: 0, generateMipmap: 0, draws: 0, tris: 0, lineDraws: 0, pointDraws: 0, instancedDraws: 0 };
        // (a) page start until stable: everything up to three warm-up frames at the home pose
        let s0 = g(); L.step(3); out.a_load_until_first_frames = keep(diff(t0, g()));
        const s1 = g(); L.step(3); out.a_check_next_3_frames_at_home = keep(diff(s1, g()));
        if (variant === 'prewarm') {
          const s = g(); out.prewarmInfo = L.prewarm(); out.prewarm = keep(diff(s, g()));
          const s2 = g(); L.step(2); out.after_prewarm_2_frames_at_home = keep(diff(s2, g()));
        }
        const pan = () => {
          const ys = []; for (let y = 0; y <= 1.4001; y += 0.1) ys.push(y); const ret = ys.slice().reverse().slice(1);
          const seq = [...ys, ...ret, ...ys.map((y) => -y).slice(1), ...ret.map((y) => -y)];
          const perStep = []; const start = g();
          seq.forEach((y) => { const a = g(); L.setPose({ yaw: y }); L.step(1); const d = diff(a, g()); perStep.push({ yaw: Math.round(y * 100) / 100, compile: d.compileShader, link: d.linkProgram, texStorage: d.texStorage2D, texSubMiB: Math.round(d.texSubBytes / 1048576), bufferData: d.bufferData }); });
          return { total: keep(diff(start, g())), stepsWithAnyWork: perStep.filter((s) => s.compile || s.link || s.texStorage || s.texSubMiB || s.bufferData), steps: seq.length };
        };
        out.b_first_pan_left_then_right = pan();
        out.c_second_identical_pan = pan();
        return out;
      }, variant);
      OUT.hitch[`${vp}-${variant}`] = r;
      log('hitch', vp, variant, JSON.stringify({ a: r.a_load_until_first_frames, b: r.b_first_pan_left_then_right.total, c: r.c_second_identical_pan.total, pre: r.prewarm }));
      await closePage(p);
    }
    // frame strip at first-pan positions (separate run so saving images does not touch the counted runs)
    const p = await openPage(browser, vp, {});
    await hideOverlay(p);
    for (const yaw of [1.2, 0.6, 0, -0.6, -1.2]) {
      await p.evaluate((y) => window.__lab.setPose({ yaw: y }), yaw);
      await shotReal(p, `pan-${vp}-yaw${yaw}`);
    }
    await closePage(p);
  }
  fs.writeFileSync(path.join(RAW, 'meta-hitch.json'), JSON.stringify(OUT.hitch, null, 1));
}

if (sections.includes('journey')) {
  OUT.journey = {};
  for (const vp of ['desktop', 'phone']) {
    const p = await openPage(browser, vp, {});
    await hideOverlay(p);
    await p.waitForTimeout(10000);
    const res = { samples: [] };
    res.effectsLoaded = await p.evaluate(() => JSON.parse(JSON.stringify(window.shrineEffects)));
    await p.evaluate(() => window.__lab.startJourney());
    await p.waitForTimeout(300);
    const times = [1, 3, 4.5, 7, 12, 17, 22, 28, 33, 36];
    const shotAt = new Set([3, 4.5, 28, 33]);
    for (const target of times) {
      const cur = await p.evaluate(() => (window.__lab.journeyState() || { t: -1 }).t);
      if (cur < 0) { res.samples.push({ target, ended: true }); break; }
      const dt = target < 4 ? 0.1 : 0.25;
      const n = Math.max(0, Math.round((target - cur) / dt));
      await p.evaluate(([n, dt]) => window.__lab.step(n, dt), [n, dt]);
      const s = await p.evaluate(() => {
        const L = window.__lab; const ph = L.phase();
        const counts = L.countFrame(); const rt = L.rtSize();
        const px = rt.sceneRT ? rt.sceneRT[0] * rt.sceneRT[1] : 0;
        return { phase: ph, counts, rt, rtPixelsEach: px, rtBytesEst4Targets: px * 4 * 4 + px * 4 * 4, bufferInfo: L.bufferInfo() };
      });
      s.target = target; res.samples.push(s);
      log('journey', vp, target, JSON.stringify(s.phase), JSON.stringify({ d: s.counts.draws, t: s.counts.tris, rt: s.rt.sceneRT }));
      if (shotAt.has(target)) await shotReal(p, `journey-${vp}-t${String(target).replace('.', '_')}`);
    }
    OUT.journey[vp] = res;
    await closePage(p);
  }
  fs.writeFileSync(path.join(RAW, 'meta-journey.json'), JSON.stringify(OUT.journey, null, 1));
}

if (sections.includes('assets')) {
  const p = await openPage(browser, 'desktop', {});
  OUT.assets = await p.evaluate(() => {
    const per = {};
    window.__lab.scene.traverse((o) => {
      if (!(o.userData && o.userData.path && (o.userData.cat === 'model' || o.userData.cat === 'plants'))) return;
      const seen = new Map();
      o.traverse((c) => { if (!c.isMesh) return; (Array.isArray(c.material) ? c.material : [c.material]).forEach((m) => { Object.keys(m).forEach((k) => { const t = m[k]; if (t && t.isTexture && t.image && t.image.width) seen.set(t.uuid, [t.image.width, t.image.height, k]); }); }); });
      const dims = [...seen.values()];
      const e = per[o.userData.path] || (per[o.userData.path] = { instances: 0, texturesPerInstance: 0, largest: 0, texBytesEstPerInstance: 0, slots: [] });
      e.instances++; e.texturesPerInstance = dims.length; e.largest = Math.max(0, ...dims.map((d) => Math.max(d[0], d[1])));
      e.texBytesEstPerInstance = Math.round(dims.reduce((s, d) => s + d[0] * d[1] * 4 * 1.33, 0)); e.slots = dims.map((d) => `${d[2]}:${d[0]}x${d[1]}`);
    });
    return per;
  });
  fs.writeFileSync(path.join(RAW, 'meta-assets.json'), JSON.stringify(OUT.assets, null, 1));
  await closePage(p);
}
await browser.close();
log('done', sections.join(','));
