#!/usr/bin/env python3
"""Apply the lab-only patch to a COPY of digital-mandir's scene.js.
usage: python3 -I apply_lab_patch.py <path-to-copy>/shiva-shakti-assets/scene.js
Every replacement must match exactly once or the script stops."""
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

def rep(old, new, count=1):
    global s
    n = s.count(old)
    if n != count:
        raise SystemExit('anchor matched %d times (want %d): %r' % (n, count, old[:80]))
    s = s.replace(old, new)

LAB_CONFIG = r"""  window.SHRINE_TIER = tier;

  /* ===== LAB PATCH: query flags that override one tier setting at a time ===== */
  const LABQ = new URLSearchParams(location.search);
  const labBool = (k, d) => (LABQ.has(k) ? LABQ.get(k) === '1' : d);
  const labNum = (k, d) => (LABQ.has(k) ? parseFloat(LABQ.get(k)) : d);
  const isDesk = tier === 'desktop';
  const L = {
    aa: labBool('aa', isDesk),
    shadows: labBool('shadows', isDesk),
    dpr: labNum('dpr', tier === 'phone' ? 1 : tier === 'tablet' ? 1.1 : 1.35),
    edge: labNum('edge', tier === 'phone' ? 780 : tier === 'tablet' ? 1080 : 1440),
    aniso: labNum('aniso', tier === 'phone' ? 1 : tier === 'tablet' ? 2 : 4),
    lights: LABQ.get('lights') || (isDesk ? 'desktop' : 'phone'),
    smoke: labNum('smoke', tier === 'phone' ? 2 : 4),
    fixdt: LABQ.has('fixdt') ? parseFloat(LABQ.get('fixdt')) : null,
    t0: labNum('t0', 1.0),
    manual: LABQ.get('manual') === '1',
    seed: labNum('seed', 12345)
  };
  L.cadence = LABQ.get('cadence') || (L.fixdt !== null || L.manual ? 'off' : 'tier');
  let labCat = 'shell';
  let labStep = false;
  let labDt = L.fixdt;
  let labT = L.t0;
  let labCap = L.cadence;
  let labLive = true;
  let labRenders = 0;
  (function seedRandom() {
    let a = L.seed >>> 0;
    Math.random = function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  })();
  /* ===== end LAB PATCH config ===== */
"""
rep("  window.SHRINE_TIER = tier;\n", LAB_CONFIG)

rep("    antialias: tier === 'desktop',", "    antialias: L.aa,")
rep("  renderer.shadowMap.enabled = tier === 'desktop';", "  renderer.shadowMap.enabled = L.shadows;")
rep("    t.anisotropy = tier === 'phone' ? 1 : tier === 'tablet' ? 2 : 4;", "    t.anisotropy = L.aniso;")
rep("  rugMap.anisotropy = tier === 'phone' ? 1 : tier === 'tablet' ? 2 : 4;", "  rugMap.anisotropy = L.aniso;")

# put(): tag every primitive mesh with a lab category
rep("    m.position.set(x, y, z);\n    m.castShadow = false;\n    m.receiveShadow = false;\n    (parent || scene).add(m);",
    "    m.position.set(x, y, z);\n    m.castShadow = false;\n    m.receiveShadow = false;\n    m.userData.cat = labCat;\n    (parent || scene).add(m);")
# hang(): paintings
rep("  function hang(url, aspect, x, y, z, rotY, outerW, outerH) {\n    const g = new THREE.Group();",
    "  function hang(url, aspect, x, y, z, rotY, outerW, outerH) {\n    const prevCat = labCat; labCat = 'painting';\n    const g = new THREE.Group();")
rep("    g.rotation.y = rotY;\n    scene.add(g);\n  }", "    g.rotation.y = rotY;\n    scene.add(g);\n    labCat = prevCat;\n  }")
# primitive props start after the altar block
rep("  // Lingam on its peetham.", "  labCat = 'props';\n  // Lingam on its peetham.")
rep("    board.castShadow = false;\n    return cx;", "    board.castShadow = false;\n    board.userData.cat = 'shell';\n    return cx;")
rep("  function chowki(x, z, w, d, h) {\n", "  function chowki(x, z, w, d, h) {\n    const prevCat = labCat; labCat = 'shell';\n")
rep("    });\n    return h;\n  }", "    });\n    labCat = prevCat;\n    return h;\n  }")
# GLB roots
rep("    gltfLoader.load(asset(path), (gltf) => {\n      const root = gltf.scene;\n      root.rotation.y = rotY || 0;\n      root.updateMatrixWorld(true);\n      const box",
    "    gltfLoader.load(asset(path), (gltf) => {\n      const root = gltf.scene;\n      root.userData.cat = 'model'; root.userData.path = path;\n      root.rotation.y = rotY || 0;\n      root.updateMatrixWorld(true);\n      const box")
rep("      const root = gltf.scene;\n      root.children.slice().forEach((ch) => {",
    "      const root = gltf.scene;\n      root.userData.cat = 'plants'; root.userData.path = path;\n      root.children.slice().forEach((ch) => {")
# live things
rep("    sprite.userData.phase = Math.random() * 6;", "    sprite.userData.phase = Math.random() * 6;\n    sprite.userData.cat = 'live';")
rep("      s.center.set(0.5, 0.08);\n      s.userData.life", "      s.center.set(0.5, 0.08);\n      s.userData.cat = 'live';\n      s.userData.life")
rep("  lingamGlow.visible = false;\n", "  lingamGlow.visible = false;\n  lingamGlow.userData.cat = 'live';\n")
rep("      rim.renderOrder = 2;", "      rim.renderOrder = 2;\n      rim.userData.cat = 'live';")
# smoke count
rep("    const puffs = tier === 'phone' ? 2 : 4;", "    const puffs = L.smoke;")
# light set
rep("    if (tier === 'desktop') {\n      const light = new THREE.PointLight(0xffb15a", "    if (L.lights === 'desktop') {\n      const light = new THREE.PointLight(0xffb15a")
rep("0x1a100c, tier === 'desktop' ? 0.22 : 0.62);", "0x1a100c, L.lights === 'desktop' ? 0.22 : 0.62);")
rep("  if (tier !== 'desktop') scene.add(new THREE.AmbientLight(0xffd2a8, 0.38));", "  if (L.lights !== 'desktop') scene.add(new THREE.AmbientLight(0xffd2a8, 0.38));")
rep("0xffe2c4, tier === 'desktop' ? 0.42 : 0.82);", "0xffe2c4, L.lights === 'desktop' ? 0.42 : 0.82);")
rep("  day.castShadow = tier === 'desktop';", "  day.castShadow = L.shadows;")
rep("  if (tier === 'desktop') {\n    const niche", "  if (L.lights === 'desktop') {\n    const niche")
rep("const casts = tier === 'desktop' && (path", "const casts = L.shadows && (path")
# resolution caps
rep("    const maxDpr = tier === 'phone' ? 1 : tier === 'tablet' ? 1.1 : 1.35;\n    const maxEdge = tier === 'phone' ? 780 : tier === 'tablet' ? 1080 : 1440;",
    "    const maxDpr = L.dpr;\n    const maxEdge = L.edge;")
rep("  function renderView() {\n", "  function renderView() {\n    labRenders++;\n")

# frame(): time control and cadence
rep("  function frame() {\n    requestAnimationFrame(frame);\n    const dt = Math.min(clock.getDelta(), 0.05);\n    const t = clock.elapsedTime;",
    "  function frame() {\n    if (!labStep) requestAnimationFrame(frame);\n    if (L.manual && !labStep) return;\n    const rawDt = Math.min(clock.getDelta(), 0.05);\n    const dt = labDt !== null ? labDt : rawDt;\n    if (labDt !== null) labT += dt;\n    const t = labDt !== null ? labT : clock.elapsedTime;")
rep("      lingamYellow = journeyRun ? 0 : yellowWave", "      lingamYellow = (journeyRun || !labLive) ? 0 : yellowWave")
rep("      lingamWhite = journeyRun ? 0 : (0.16", "      lingamWhite = (journeyRun || !labLive) ? 0 : (0.16")
rep("      lingamGlow.visible = lingamGlow.intensity > 0.04;", "      lingamGlow.visible = lingamGlow.intensity > 0.04 && labLive;")
rep("    const cap = tier === 'desktop'\n      ? (busy ? 0 : 1 / 30)\n      : (busy ? 1 / 30 : (tier === 'phone' ? 1 / 18 : 1 / 24));",
    "    const capTier = labCap === 'tier' ? tier : labCap;\n    const cap = labCap === 'off' ? 0 : capTier === 'desktop'\n      ? (busy ? 0 : 1 / 30)\n      : (busy ? 1 / 30 : (capTier === 'phone' ? 1 / 18 : 1 / 24));")

HOOKS = r"""
  /* ===== LAB PATCH: window.__lab (capture hooks; the project itself never reads it) ===== */
  (function labHooks() {
    const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));
    let neutral = null;
    let saved = null; // restore info for special render modes
    const drawn = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
    const triCount = (o) => {
      if (o.isSprite) return 2;
      const g = o.geometry; if (!g) return 0;
      const n = g.index ? g.index.count : (g.attributes.position ? g.attributes.position.count : 0);
      return Math.floor(n / 3);
    };
    const ramp = (x) => { // x in 0..1, dark purple -> blue -> green -> yellow -> white
      const st = [[0.15,0.02,0.30],[0.10,0.30,0.65],[0.10,0.65,0.45],[0.95,0.85,0.15],[1,1,1]];
      const f = Math.min(0.9999, Math.max(0, x)) * (st.length - 1); const i = Math.floor(f); const k = f - i;
      return st[i].map((v, j) => v + (st[i + 1][j] - v) * k);
    };
    function restore() {
      if (!saved) return;
      saved.objs.forEach((e) => { e.o.material = e.m; e.o.renderOrder = e.ro; });
      saved.added.forEach((c) => { if (c.parent) c.parent.remove(c); });
      (saved.hidden || []).forEach((o) => { o.visible = true; });
      scene.background = saved.bg; scene.fog = saved.fog; scene.environment = saved.env;
      renderer.toneMapping = saved.tm;
      saved = null;
    }
    function layers(spec) {
      // spec: { show: [cats], lights: 'real'|'neutral'|'none', atmosphere: bool }
      const show = new Set(spec.show || []);
      scene.traverse((o) => {
        if (o === scene) return;
        if (o.userData && o.userData.labNeutral) { o.visible = spec.lights === 'neutral'; return; }
        if (o.isLight) { o.visible = spec.lights === 'real' && !(o === lingamGlow); return; }
        const c = o.userData && o.userData.cat;
        if (c) o.visible = show.has(c);
      });
      labLive = show.has('live');
      if (spec.lights === 'neutral' && !neutral) {
        neutral = new THREE.Group(); neutral.userData.labNeutral = true;
        const a = new THREE.AmbientLight(0xfff4e6, 1.15); a.userData.labNeutral = true;
        const d = new THREE.DirectionalLight(0xffffff, 1.7); d.userData.labNeutral = true;
        d.position.set(1.2, 4, 3); d.target.position.set(0, 0.6, -1.2);
        neutral.add(a, d, d.target);
        scene.add(neutral);
        neutral.traverse((o) => { o.matrixAutoUpdate = true; });
        neutral.updateMatrixWorld(true);
      }
      if (neutral) neutral.visible = spec.lights === 'neutral';
      scene.fog = spec.atmosphere === false ? null : labFog;
      scene.environment = spec.atmosphere === false ? null : labEnv;
      if (lingamGlow) lingamGlow.visible = labLive && lingamGlow.intensity > 0.04;
    }
    const labFog = scene.fog;
    let labEnv = scene.environment;
    function mode(name) {
      restore();
      if (!name || name === 'normal') return;
      saved = { objs: [], added: [], bg: scene.background, fog: scene.fog, env: scene.environment, tm: renderer.toneMapping };
      const targets = [];
      scene.traverse((o) => { if ((o.isMesh || o.isSprite) && o.material && drawn(o)) targets.push(o); });
      renderer.toneMapping = THREE.NoToneMapping;
      scene.fog = null;
      let idx = 0;
      const BM = (props) => new THREE.MeshBasicMaterial(Object.assign({ toneMapped: false, fog: false }, props));
      const SM = (props) => new THREE.SpriteMaterial(Object.assign({ toneMapped: false, fog: false }, props));
      const colSRGB = (c, r, g, b) => c.setRGB(r, g, b, THREE.SRGBColorSpace);
      const setMat = (o, make) => {
        saved.objs.push({ o, m: o.material, ro: o.renderOrder });
        o.material = Array.isArray(o.material) ? o.material.map((m) => make(m, o)) : make(o.material, o);
      };
      if (name === 'wire') {
        scene.background = new THREE.Color(0x0b0907); scene.environment = null;
        targets.forEach((o) => {
          if (o.isSprite) { setMat(o, () => SM({ color: 0xffa040, map: null })); return; }
          setMat(o, () => BM({ color: 0x15110d, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
          if (!o.geometry) return;
          const w = new THREE.Mesh(o.geometry, BM({ color: 0xe9c47c, wireframe: true }));
          w.userData.labWire = true; w.matrixAutoUpdate = false; w.matrix.identity(); w.raycast = function () {};
          o.add(w); saved.added.push(w);
        });
      } else if (name === 'ids' || name === 'ids-exact') {
        scene.background = new THREE.Color(0x000000); scene.environment = null;
        const ids = [];
        const make = () => {
          const i = idx++; let col;
          const c = new THREE.Color();
          if (name === 'ids-exact') { colSRGB(c, ((i + 1) % 32) * 8 / 255, (((i + 1) >> 5) % 32) * 8 / 255, (((i + 1) >> 10) % 32) * 8 / 255); }
          else {
            const hue = (i * 0.61803398875) % 1, sat = 0.55 + (i % 3) * 0.15, lig = 0.38 + ((i >> 2) % 3) * 0.12;
            c.setHSL(hue, sat, lig, THREE.SRGBColorSpace);
          }
          return c;
        };
        targets.forEach((o) => setMat(o, (m, ob) => {
          const c = make();
          return ob.isSprite ? SM({ color: c, map: null, transparent: false, opacity: 1, depthWrite: true }) : BM({ color: c });
        }));
      } else if (name === 'tris') {
        scene.background = new THREE.Color(0x0b0907); scene.environment = null;
        targets.forEach((o) => {
          const n = Math.max(1, triCount(o)); const x = (Math.log10(n) - 0.3) / (4.6 - 0.3);
          const rgb = ramp(x); const c = new THREE.Color(); colSRGB(c, rgb[0], rgb[1], rgb[2]);
          setMat(o, () => (o.isSprite ? SM({ color: c, map: null }) : BM({ color: c })));
        });
      } else if (name === 'overdraw-all' || name === 'overdraw-z') {
        scene.background = new THREE.Color(0x000000); scene.environment = null;
        const step = 8 / 255; // each fragment adds 8/255 to the OUTPUT value (blending happens after sRGB encoding); decode: count = value / 8
        const useDepth = name === 'overdraw-z';
        const byMat = new Map();
        // one additive material per ORIGINAL material, created in original-id order, so three's sort (material id, then depth) matches the real draw order
        const order = targets.slice().sort((a, b) => (Array.isArray(a.material) ? a.material[0].id : a.material.id) - (Array.isArray(b.material) ? b.material[0].id : b.material.id));
        order.forEach((o) => {
          const orig = Array.isArray(o.material) ? o.material : [o.material];
          orig.forEach((m) => {
            if (byMat.has(m)) return;
            const mk = (o.isSprite ? SM : BM)({ blending: THREE.AdditiveBlending, transparent: false, opacity: 1, depthTest: useDepth, depthWrite: useDepth, map: null });
            if (o.isSprite) { mk.transparent = false; mk.sizeAttenuation = true; }
            mk.color.setRGB(step, step, step, THREE.SRGBColorSpace);
            byMat.set(m, mk);
          });
        });
        targets.forEach((o) => setMat(o, (m) => byMat.get(m)));
      } else if (name === 'depth') {
        scene.background = new THREE.Color(0x000000); scene.environment = null;
        const dm = new THREE.ShaderMaterial({
          vertexShader: 'varying float vD; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vD = -mv.z; gl_Position = projectionMatrix*mv; }',
          fragmentShader: 'varying float vD; void main(){ float t = clamp(vD/7.0,0.0,1.0); gl_FragColor = vec4(vec3(1.0-t),1.0); }',
          toneMapped: false
        });
        saved.hidden = [];
        targets.forEach((o) => { if (o.isSprite) { o.visible = false; saved.hidden.push(o); return; } setMat(o, () => dm); });
      }
      scene.updateMatrixWorld(true);
    }
    const ensureDrawing = () => { const v = drawingSize(); return [v.x, v.y]; };
    const lab = {
      THREE, scene, camera, renderer, tier, L, flames, smokes,
      get lingamRoot() { return lingamRoot; },
      get loaded() { return !statusEl || statusEl.classList.contains('gone'); },
      get renders() { return labRenders; },
      layers, mode, restore,
      step(n, dt) { const pd = labDt, ps = labStep; labStep = true; if (dt !== undefined && dt !== null) labDt = dt; else if (labDt === null) labDt = 0; for (let i = 0; i < n; i++) frame(); labDt = pd; labStep = ps; },
      cap(v) { labCap = v; },
      setT(v) { labT = v; },
      setPose(p) { if (p.yaw !== undefined) yaw = p.yaw; if (p.pitch !== undefined) pitch = p.pitch; if (p.fov !== undefined) setFov(p.fov); if (p.x !== undefined) camera.position.x = p.x; if (p.z !== undefined) camera.position.z = p.z; camera.position.y = 1.02; camera.rotation.y = yaw; camera.rotation.x = pitch; camera.updateMatrixWorld(true); },
      getPose() { return { yaw, pitch, fov, x: camera.position.x, y: camera.position.y, z: camera.position.z }; },
      shotReal() { // one real frame (incl. the lingam halo pass), then read the drawing buffer in the same task
        const pd = labDt, ps = labStep, pc = labCap; labStep = true; labDt = 0; labCap = 'off'; frame(); labStep = ps; labDt = pd; labCap = pc;
        return canvas.toDataURL('image/png');
      },
      shotPlain() { // scene render only (no halo pass), used by the special render modes
        camera.updateMatrixWorld(true);
        renderer.setRenderTarget(null); renderer.render(scene, camera);
        return canvas.toDataURL('image/png');
      },
      project(label) {
        const pos = new THREE.Vector3();
        if (label === 'lingam' && lingamRoot) new THREE.Box3().setFromObject(lingamRoot).getCenter(pos);
        else if (label === 'ganesha') { scene.traverse((o) => { if (o.userData && o.userData.path === 'models/ganesha.glb') new THREE.Box3().setFromObject(o).getCenter(pos); }); }
        pos.project(camera);
        return { x: (pos.x * 0.5 + 0.5), y: (-pos.y * 0.5 + 0.5) };
      },
      bufferInfo() { const v = new THREE.Vector2(); renderer.getDrawingBufferSize(v); return { w: v.x, h: v.y, pixelRatio: renderer.getPixelRatio(), css: [window.innerWidth, window.innerHeight] }; },
      startJourney() { window.shrineStartJourney(); },
      journeyState() { return journeyRun ? { t: journeyRun.t } : null; },
      shadowOnce() { renderer.shadowMap.needsUpdate = true; },
      prewarm() { // force shader compiles + texture uploads for every object, without moving the camera
        const maps = new Set();
        scene.traverse((o) => { if (!o.material) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { Object.keys(m).forEach((k) => { const t = m[k]; if (t && t.isTexture) maps.add(t); }); }); });
        maps.forEach((t) => renderer.initTexture(t));
        renderer.compile(scene, camera);
        const culled = []; scene.traverse((o) => { if (o.frustumCulled) { culled.push(o); o.frustumCulled = false; } });
        renderer.setRenderTarget(null); renderer.render(scene, camera);
        culled.forEach((o) => { o.frustumCulled = true; });
        return { textures: maps.size };
      },
      rtSize() { const r = (t) => (t ? [t.width, t.height] : null); return { sceneRT: r(sceneRT), savedRT: r(savedRT), rtA: r(rtA), rtB: r(rtB), drawing: ensureDrawing() }; },
      phase() { return window.shrinePhase ? { t: window.shrinePhase.t, phase: window.shrinePhase.phase } : null; },
      triCount,
      stats() {
        const out = { objects: 0, meshes: 0, sprites: 0, lights: 0, groups: 0, drawnMeshes: 0, drawnSprites: 0, trisAll: 0, trisDrawn: 0, geometries: 0, materials: 0, textureObjects: 0, uniqueImages: 0, textureBytesEst: 0, perModel: {}, perCat: {} };
        const geos = new Set(), mats = new Set(), texs = new Set(), imgs = new Set();
        const addTex = (t) => { if (t && t.isTexture && !texs.has(t.uuid)) { texs.add(t.uuid); const im = t.image; if (im && im.width) { out.textureBytesEst += im.width * im.height * 4 * 1.33; imgs.add(t.source ? t.source.uuid : t.uuid); } } };
        scene.traverse((o) => {
          out.objects++;
          if (o.isGroup || (o.type === 'Object3D')) out.groups++;
          if (o.isLight) out.lights++;
          if (o.isSprite) { out.sprites++; if (drawn(o)) out.drawnSprites++; }
          if (o.isMesh) {
            out.meshes++; const t = triCount(o); out.trisAll += t; const d = drawn(o);
            if (d) { out.drawnMeshes++; out.trisDrawn += t; }
            geos.add(o.geometry.uuid);
            const ms = Array.isArray(o.material) ? o.material : [o.material];
            ms.forEach((m) => { mats.add(m.uuid); ['map','normalMap','roughnessMap','metalnessMap','emissiveMap','aoMap','alphaMap'].forEach((k) => addTex(m[k])); });
            let a = o; let path = null; while (a) { if (a.userData && a.userData.path) { path = a.userData.path; break; } a = a.parent; }
            if (path) { const e = out.perModel[path] || (out.perModel[path] = { tris: 0, meshes: 0 }); e.tris += t; e.meshes++; }
            let c = o.userData.cat; if (!c) { let q = o.parent; while (q && !c) { c = q.userData && q.userData.cat; q = q.parent; } }
            c = c || 'other'; const pc = out.perCat[c] || (out.perCat[c] = { meshes: 0, tris: 0 }); pc.meshes++; pc.tris += t;
          }
        });
        out.geometries = geos.size; out.materials = mats.size; out.textureObjects = texs.size; out.uniqueImages = imgs.size;
        out.textureBytesEst = Math.round(out.textureBytesEst);
        out.rendererInfo = { memory: Object.assign({}, renderer.info.memory), render: Object.assign({}, renderer.info.render), programs: renderer.info.programs ? renderer.info.programs.length : null };
        return out;
      },
      countFrame() { // GL calls for ONE real frame, all passes included
        const c = window.__glc; const a = Object.assign({}, c.t); const r0 = labRenders;
        const pd = labDt, ps = labStep, pc = labCap; labStep = true; labDt = 0; labCap = 'off'; frame(); labStep = ps; labDt = pd; labCap = pc;
        const b = c.t; const d = {}; Object.keys(b).forEach((k) => { d[k] = b[k] - (a[k] || 0); }); d.renderViewCalls = labRenders - r0; return d;
      },
      countMainPassOnly() { // renderer.info for the scene pass alone
        renderer.setRenderTarget(null); renderer.render(scene, camera); return Object.assign({}, renderer.info.render);
      }
    };
    window.__lab = lab;
  })();
  /* ===== end LAB PATCH hooks ===== */

  frame();
})();
"""
rep("\n  frame();\n})();\n", HOOKS)
open(p, 'w', encoding='utf-8').write(s)
print('patched', p)
