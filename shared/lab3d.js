/* Small shared helper for the 3D toy demos in the Study Hub (Immersive 3D Efficiency Lab and others).
   A toy is a small scene that isolates ONE idea. It is not the project it explains and its numbers are not measurements
   of anything but the toy on this device.

     import { THREE, createStage } from '../../../shared/lab3d.js';
     const stage = createStage(hostEl, { antialias:true, maxPixelRatio:2, label:'Toy: instancing' });
     stage.scene.add(...); stage.camera.position.set(0,2,6);
     stage.onFrame((dt, t) => { ... });          // called before each render; dt in seconds
     stage.start();                               // runs while the toy is on screen and the tab is visible
     stage.requestRender();                       // draw one frame now (for toys that only redraw on change)
     stage.setPixelRatio(1);  stage.setAnimating(false);  stage.stats();  stage.dispose();

   The stage draws a small readout (draw calls, triangles, drawing-buffer pixels, this-device frames per second) from the
   renderer's own counters. Those are counts for the toy. Frames per second is for this computer right now, never a phone.
   Respects prefers-reduced-motion (starts not animating; the toy can still redraw on request). Needs a host element
   whose size is set by CSS (the canvas fills it). Vendored Three.js lives in shared/vendor/three/ (see its README). */
import * as THREE from './vendor/three/three.module.min.js';
export { THREE };

const REDUCE = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function webglAvailable() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}

export function createStage(host, opts) {
  opts = opts || {};
  const testid = opts.testid || 'lab-stage';
  host.setAttribute('data-testid', testid);
  host.style.position = host.style.position || 'relative';
  const label = document.createElement('div');
  label.className = 'lab3d-label'; label.textContent = opts.label || 'Toy';
  label.setAttribute('data-testid', testid + '-label');
  const hud = document.createElement('div');
  hud.className = 'lab3d-hud'; hud.setAttribute('data-testid', testid + '-readout'); hud.setAttribute('aria-live', 'off');
  const style = document.createElement('style');
  style.textContent = '.lab3d-label,.lab3d-hud{position:absolute;z-index:2;font:600 11px/1.3 ui-monospace,Menlo,Consolas,monospace;padding:3px 7px;border-radius:5px;background:rgba(10,12,22,.78);color:#e8ecff;pointer-events:none;letter-spacing:.02em}' +
    '.lab3d-label{left:8px;top:8px}.lab3d-hud{left:8px;bottom:8px;white-space:pre}' +
    '.lab3d-msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:18px;font:600 13px/1.4 system-ui,sans-serif;background:rgba(10,12,22,.9);color:#e8ecff}' +
    '.lab3d-canvas{display:block;width:100%;height:100%}';
  if (!document.getElementById('lab3d-style')) { style.id = 'lab3d-style'; document.head.appendChild(style); }

  if (!webglAvailable()) {
    const m = document.createElement('div'); m.className = 'lab3d-msg'; m.textContent = 'This toy needs WebGL, which this browser is not offering.';
    host.appendChild(m);
    return { available: false, THREE, onFrame() {}, start() {}, stop() {}, requestRender() {}, setPixelRatio() {}, setAnimating() {}, stats() { return {}; }, dispose() {}, host };
  }

  const canvas = document.createElement('canvas'); canvas.className = 'lab3d-canvas';
  host.appendChild(canvas); host.appendChild(label); host.appendChild(hud);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !!opts.antialias, alpha: false, powerPreference: 'low-power', stencil: false });
  renderer.setClearColor(opts.background != null ? opts.background : 0x141826, 1);
  renderer.info.autoReset = true;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(opts.fov || 50, 1, 0.1, opts.far || 200);
  let maxDpr = opts.maxPixelRatio || 2, dprOverride = null, animating = !REDUCE && opts.animate !== false;
  const frameFns = []; let running = false, visible = true, raf = 0, last = 0, tStart = 0, needsDraw = true;
  let fpsAvg = 0, lastHud = 0, disposed = false;

  function dpr() { return dprOverride != null ? dprOverride : Math.min(window.devicePixelRatio || 1, maxDpr); }
  function resize() {
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    renderer.setPixelRatio(dpr()); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix(); needsDraw = true;
  }
  const ro = new ResizeObserver(resize); ro.observe(host);
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { threshold: 0.01 }); io.observe(host);
  const onVis = () => { if (!document.hidden) kick(); }; document.addEventListener('visibilitychange', onVis);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); const m = document.createElement('div'); m.className = 'lab3d-msg'; m.textContent = 'The graphics context was lost. Reload the page to restart this toy.'; host.appendChild(m); running = false; }, false);

  function readout() {
    const i = renderer.info, s = renderer.getDrawingBufferSize(new THREE.Vector2());
    const px = Math.round(s.x * s.y);
    hud.textContent = 'draw calls ' + i.render.calls + '   triangles ' + i.render.triangles.toLocaleString() + '\n' +
      'pixels ' + px.toLocaleString() + ' (' + s.x + 'x' + s.y + ')' + (animating && fpsAvg ? '   this device ' + Math.round(fpsAvg) + ' fps' : '');
    if (opts.onReadout) opts.onReadout({ calls: i.render.calls, triangles: i.render.triangles, pixels: px, width: s.x, height: s.y, fps: fpsAvg, geometries: i.memory.geometries, textures: i.memory.textures });
  }
  function frame(now) {
    raf = 0; if (disposed) return;
    const dt = Math.min((now - last) / 1000 || 0.016, 0.1); last = now;
    if (!tStart) tStart = now; const t = (now - tStart) / 1000;
    if (animating) fpsAvg = fpsAvg ? fpsAvg * 0.9 + (1 / Math.max(dt, 0.001)) * 0.1 : 1 / Math.max(dt, 0.001);
    if (animating || needsDraw) { for (const f of frameFns) f(animating ? dt : 0, t); renderer.render(scene, camera); needsDraw = false; if (now - lastHud > 250) { lastHud = now; readout(); } }
    if (running && visible && !document.hidden && animating) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && !disposed && visible && !document.hidden) raf = requestAnimationFrame(frame); }
  resize();
  const api = {
    available: true, THREE, renderer, scene, camera, canvas, host,
    onFrame(fn) { frameFns.push(fn); },
    start() { running = true; kick(); },
    stop() { running = false; },
    setAnimating(v) { animating = !!v; if (animating) { last = performance.now(); kick(); } else { needsDraw = true; kick(); } },
    isAnimating() { return animating; },
    requestRender() { needsDraw = true; lastHud = 0; kick(); },
    setPixelRatio(r) { dprOverride = r == null ? null : r; resize(); lastHud = 0; kick(); },
    setMaxPixelRatio(r) { maxDpr = r; resize(); },
    stats() { const i = renderer.info, s = renderer.getDrawingBufferSize(new THREE.Vector2()); return { calls: i.render.calls, triangles: i.render.triangles, pixels: Math.round(s.x * s.y), width: s.x, height: s.y, geometries: i.memory.geometries, textures: i.memory.textures, fps: fpsAvg }; },
    dispose() { disposed = true; running = false; if (raf) cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis);
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; ms.forEach(m => { for (const k in m) { const v = m[k]; if (v && v.isTexture) v.dispose(); } m.dispose(); }); });
      renderer.dispose(); canvas.remove(); label.remove(); hud.remove(); }
  };
  return api;
}
