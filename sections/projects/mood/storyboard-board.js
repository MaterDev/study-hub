import * as THREE from "../../../shared/vendor/three/three.module.min.js";

/* Named beats, the way the mandir names its clock. Motion reads this object.
   It is not a pile of unnamed tweens. Six beats. Do not add a seventh. */
const BEATS = [
  {
    id: "seat",
    name: "The seat",
    you: "The card has just been opened. A tap, a click, or a small gesture takes the next step. That step does not offer a choice.",
    room: "You are sitting at the near edge. One flame, the rim of a glass. The blue window is only at the corner of the eye. No title slate.",
    cam: { p: [0.52, 1.1, 1.22], l: [0.22, 0.86, 0.12] }
  },
  {
    id: "question",
    name: "The question",
    you: "You take the next step. This is the only question, and the only choice.",
    room: "The room asks what your favorite color is. A few units are the choices. The answer becomes one small unit, and it stays one unit. The winter room is not reskinned.",
    cam: { p: [0.1, 1.07, 1.0], l: [0.0, 0.88, 0.08] }
  },
  {
    id: "another-word",
    name: "Another word",
    you: "You take the next step. You do not choose which way. A tap, a click, or a small gesture are the same step.",
    room: "The room sets the smaller line, What is love?, and as a friend. Then the other ways, in order: mother, father, child, lover, and the ways still unnamed. The way already spoken stays, smaller.",
    cam: { p: [0.04, 1.1, 1.02], l: [0.0, 0.96, -0.02] }
  },
  {
    id: "window",
    name: "The window",
    you: "You take the next step. Your head turns. You are still in the seat.",
    room: "The view turns toward the cool light. Warm light rims the glass. A word in the glass is a reflection. It does not cut the pane.",
    cam: { p: [0.28, 1.14, 1.05], l: [-0.7, 1.46, -1.72] }
  },
  {
    id: "table",
    name: "The table",
    you: "You take the next step. The view settles on both places.",
    room: "Both flames, both places, the linen. The Valentine close is signed here, before the answer. The line on the card is a stand-in. The wording is not locked.",
    cam: { p: [0.0, 1.18, 1.14], l: [0.0, 0.86, 0.02] }
  },
  {
    id: "rest",
    name: "The rest",
    you: "You take the next step. There is nothing further to choose.",
    room: "The question is the smaller line. The ellipsis is a pause you can feel. Then Love is everything, and everything is the large word in the room, not on a title slate.",
    cam: { p: [0.02, 1.2, 1.18], l: [0.22, 1.16, -0.35] }
  }
];

const WAYS = ["as a friend", "as a mother", "as a father", "as a child", "as a lover", "and the ways still unnamed"];

function smooth(t) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

function storyClock(state, reduce) {
  const t = state.t >= 1 || reduce ? 1 : state.t;
  const to = BEATS[state.to];
  let camU = smooth(t);
  let wordU = 1;
  if (to.id === "rest" && !reduce) {
    camU = t < 0.42 ? smooth(t / 0.42) : 1;
    wordU = t < 0.62 ? 0 : smooth((t - 0.62) / 0.38);
  } else if (to.id === "rest" && reduce) {
    camU = 1;
    wordU = 1;
  }
  const wayU = to.id === "another-word" ? (reduce ? 1 : smooth(t)) : 1;
  return {
    names: BEATS.map(b => b.name),
    index: state.to,
    from: state.from,
    t: t,
    camU: camU,
    wordU: wordU,
    wayU: wayU,
    reduce: reduce
  };
}

function lerpArr(a, b, u) {
  return a.map((v, i) => v + (b[i] - v) * u);
}

let styleReady = false;
function ensureStyle() {
  if (styleReady) return;
  styleReady = true;
  const s = document.createElement("style");
  s.textContent = [
    ".wil-board{font:600 .95rem/1.45 var(--font-ui); color:var(--ink);}",
    ".wil-frame{position:relative; background:#1A1416; border:3px solid var(--outline); border-radius:10px; overflow:hidden;}",
    ".wil-frame canvas{display:block; width:100%; height:min(58vh,560px); min-height:240px;}",
    ".wil-cap{position:absolute; left:10px; top:10px; display:flex; gap:8px; align-items:baseline; pointer-events:none;}",
    ".wil-idx,.wil-name{font:800 .78rem var(--font-ui); color:#F3E6D8; background:rgba(26,20,22,.72); border-radius:4px; padding:3px 7px;}",
    ".wil-you,.wil-room{margin:.55rem 0 0; max-width:68ch;}",
    ".wil-you b,.wil-room b{font-weight:800; color:var(--ink);}",
    ".wil-row{display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-top:12px;}",
    ".wil-btn{font:800 .78rem var(--font-ui); color:var(--ink); background:var(--paper); border:3px solid var(--outline); border-radius:5px; height:36px; padding:0 12px; box-shadow:0 3px 0 var(--outline); cursor:pointer;}",
    ".wil-btn[aria-pressed=true],.wil-next{background:var(--ochre); color:#1d2238;}",
    ".wil-btn:disabled{opacity:.45; cursor:default;}",
    ".wil-btn:focus-visible{outline:3px solid var(--ochre); outline-offset:2px;}",
    ".wil-jumps{display:flex; flex-wrap:wrap; gap:6px;}",
    ".wil-note{margin:.7rem 0 0; color:var(--ink-soft); font-size:.88rem;}",
    "html[data-theme=sega] .wil-btn{box-shadow:0 3px 0 #000;}"
  ].join("");
  document.head.appendChild(s);
}

function textTexture(lines, w, h, opt) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  g.clearRect(0, 0, w, h);
  if (opt.bg) {
    g.fillStyle = opt.bg;
    g.fillRect(0, 0, w, h);
  }
  const n = Math.max(1, lines.length);
  lines.forEach((line, i) => {
    const size = line.size || 64;
    g.globalAlpha = line.alpha == null ? 1 : line.alpha;
    g.fillStyle = line.color || opt.color || "#1d2238";
    g.font = (line.weight || "600") + " " + size + "px Palatino, Georgia, serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(line.text, w / 2, (h * (i + 1)) / (n + 1));
  });
  g.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function mountStoryboard(host) {
  ensureStyle();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  host.innerHTML = [
    '<div class="wil-board" data-testid="storyboard-board">',
    '<div class="wil-frame"><canvas data-testid="storyboard-canvas"></canvas>',
    '<div class="wil-cap"><span class="wil-idx" data-testid="storyboard-beat-index">1 / 6</span>',
    '<span class="wil-name" data-testid="storyboard-beat-name">The seat</span></div></div>',
    '<p class="wil-you" data-testid="storyboard-you"></p>',
    '<p class="wil-room" data-testid="storyboard-room"></p>',
    '<div class="wil-row">',
    '<button type="button" class="wil-btn" data-testid="storyboard-prev">Previous</button>',
    '<button type="button" class="wil-btn wil-next" data-testid="storyboard-next">Next</button>',
    '<div class="wil-jumps" data-testid="storyboard-jumps"></div>',
    '</div>',
    '<p class="wil-note">Motion storyboard. Seated view, one frame at a time. The finished room is not started.</p>',
    '</div>'
  ].join("");
  const root = host.querySelector("[data-testid=storyboard-board]");
  const canvas = host.querySelector("[data-testid=storyboard-canvas]");
  const nameEl = host.querySelector("[data-testid=storyboard-beat-name]");
  const idxEl = host.querySelector("[data-testid=storyboard-beat-index]");
  const youEl = host.querySelector("[data-testid=storyboard-you]");
  const roomEl = host.querySelector("[data-testid=storyboard-room]");
  const prevBtn = host.querySelector("[data-testid=storyboard-prev]");
  const nextBtn = host.querySelector("[data-testid=storyboard-next]");
  const jumps = host.querySelector("[data-testid=storyboard-jumps]");
  BEATS.forEach((b, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "wil-btn";
    btn.dataset.testid = "storyboard-jump-" + b.id;
    btn.textContent = b.name;
    btn.addEventListener("click", () => go(i));
    jumps.appendChild(btn);
  });

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false, powerPreference: "low-power", stencil: false });
  } catch (err) {
    renderer = null;
  }
  if (!renderer || !renderer.getContext()) {
    root.insertAdjacentHTML("beforeend", '<p data-testid="storyboard-fallback">The frames could not be drawn in this browser. Step the notes with Next.</p>');
  }

  const bin = { geo: [], mat: [], tex: [] };
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a1416);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.05, 20);
  const clock = { from: 0, to: 0, t: 1, t0: 0, snap: null };
  let raf = 0;
  let stopped = false;
  let textKey = "";
  let letterMesh = null;
  let airMesh = null;
  let glassWord = null;
  const flames = [];
  const candleLights = [];
  const choiceMeshes = [];
  let rose = null;

  function add(mesh) {
    if (mesh.geometry) bin.geo.push(mesh.geometry);
    if (mesh.material) bin.mat.push(mesh.material);
    scene.add(mesh);
    return mesh;
  }
  function solid(w, h, d, color, x, y, z, opt) {
    const mat = new THREE.MeshStandardMaterial(Object.assign({ color: color, roughness: 0.9, metalness: 0 }, opt || {}));
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return add(mesh);
  }
  function tube(rt, rb, h, color, x, y, z, opt) {
    const mat = new THREE.MeshStandardMaterial(Object.assign({ color: color, roughness: 0.78, metalness: 0 }, opt || {}));
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 18), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return add(mesh);
  }

  if (renderer) {
    renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const amb = new THREE.AmbientLight(0x141016, 0.18);
    scene.add(amb);
    const winLight = new THREE.DirectionalLight(0x8eb8dc, 2.1);
    winLight.position.set(-0.35, 2.7, -2.8);
    winLight.target.position.set(0.05, 0.7, 0.25);
    winLight.castShadow = true;
    winLight.shadow.mapSize.set(1024, 1024);
    winLight.shadow.camera.near = 0.4;
    winLight.shadow.camera.far = 8;
    winLight.shadow.camera.left = -2.2;
    winLight.shadow.camera.right = 2.2;
    winLight.shadow.camera.top = 2.2;
    winLight.shadow.camera.bottom = -2.2;
    winLight.shadow.bias = -0.0006;
    scene.add(winLight);
    scene.add(winLight.target);

    for (let i = 0; i < 8; i++) {
      solid(4.05, 0.05, 0.36, 0x2c2428, 0, 0.025, -1.5 + i * 0.4);
    }
    solid(0.1, 2.5, 3.3, 0x241c1f, -2.05, 1.25, -0.15);
    solid(0.1, 2.5, 3.3, 0x241c1f, 2.05, 1.25, -0.15);
    solid(4.2, 0.08, 3.4, 0x1a1416, 0, 2.52, -0.15);
    solid(0.85, 2.5, 0.1, 0x241c1f, -1.68, 1.25, -1.78);
    solid(1.85, 2.5, 0.1, 0x241c1f, 1.12, 1.25, -1.78);
    solid(1.2, 0.48, 0.1, 0x241c1f, -0.65, 2.26, -1.78);
    solid(1.2, 0.72, 0.1, 0x241c1f, -0.65, 0.36, -1.78);
    solid(1.35, 1.35, 0.04, 0x3f6f9a, -0.65, 1.48, -1.9, { emissive: 0x4d86b8, emissiveIntensity: 1.8, roughness: 1 });
    [[-0.95, 1.15], [-0.35, 1.15], [-0.95, 1.8], [-0.35, 1.8]].forEach(xy => {
      solid(0.55, 0.58, 0.02, 0x8eb6d8, xy[0], xy[1], -1.74, { transparent: true, opacity: 0.5, roughness: 0.08, emissive: 0x6aa0cc, emissiveIntensity: 1.1, depthWrite: false });
    });
    solid(0.03, 1.2, 0.04, 0x1a1416, -0.65, 1.48, -1.72);
    solid(1.15, 0.03, 0.04, 0x1a1416, -0.65, 1.48, -1.72);

    [[-0.62, 0.22], [0.62, 0.22], [-0.62, -0.28], [0.62, -0.28]].forEach(p => {
      solid(0.07, 0.7, 0.07, 0x4a1a24, p[0], 0.38, p[1]);
    });
    solid(1.34, 0.06, 0.08, 0x4a1a24, 0, 0.72, 0.22);
    solid(1.34, 0.06, 0.08, 0x4a1a24, 0, 0.72, -0.28);
    solid(0.08, 0.06, 0.42, 0x4a1a24, -0.62, 0.72, -0.03);
    solid(0.08, 0.06, 0.42, 0x4a1a24, 0.62, 0.72, -0.03);
    [-0.42, 0, 0.42].forEach(x => solid(0.4, 0.035, 0.92, 0xf3e6d8, x, 0.765, -0.02));

    [[-0.4, 0.42], [0.38, 0.02]].forEach(p => {
      tube(0.11, 0.11, 0.016, 0xf3e6d8, p[0], 0.786, p[1]);
      const glass = tube(0.026, 0.032, 0.08, 0xc5d8ec, p[0], 0.85, p[1] - 0.14, { transparent: true, opacity: 0.38, roughness: 0.06, depthWrite: false });
      glass.castShadow = false;
    });
    [[0.08, 0.58], [-0.16, -0.18]].forEach((p, i) => {
      tube(0.026, 0.03, 0.012, 0xc4b4a4, p[0], 0.784, p[1]);
      tube(0.012, 0.014, 0.09, 0xf3e6d8, p[0], 0.83, p[1]);
      const flame = new THREE.Mesh(
        new THREE.SphereGeometry(0.02, 12, 10),
        new THREE.MeshBasicMaterial({ color: 0xe8b86a })
      );
      flame.position.set(p[0], 0.9, p[1]);
      flame.castShadow = false;
      add(flame);
      flames.push(flame);
      const light = new THREE.PointLight(0xe8b86a, i === 0 ? 14 : 0, 1.45, 2);
      light.position.set(p[0], 0.94, p[1]);
      scene.add(light);
      candleLights.push(light);
    });

    const chips = [0x8a3a4a, 0x3d5c78, 0x3e5348, 0xc4a574];
    chips.forEach((col, i) => {
      const m = solid(0.045, 0.045, 0.045, col, -0.16 + i * 0.07, 0.81, 0.28, { roughness: 0.72 });
      m.visible = false;
      choiceMeshes.push(m);
    });
    rose = choiceMeshes[0];

    letterMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.42, 0.3),
      new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })
    );
    bin.geo.push(letterMesh.geometry);
    bin.mat.push(letterMesh.material);
    letterMesh.position.set(0.02, 0.96, -0.05);
    letterMesh.rotation.x = -0.55;
    letterMesh.visible = false;
    scene.add(letterMesh);

    airMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 0.62),
      new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })
    );
    bin.geo.push(airMesh.geometry);
    bin.mat.push(airMesh.material);
    airMesh.position.set(0.42, 1.28, -0.42);
    airMesh.visible = false;
    scene.add(airMesh);

    glassWord = new THREE.Mesh(
      new THREE.PlaneGeometry(0.42, 0.16),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.42, depthWrite: false, color: 0xf3e6d8 })
    );
    bin.geo.push(glassWord.geometry);
    bin.mat.push(glassWord.material);
    glassWord.position.set(-0.45, 1.55, -1.66);
    glassWord.visible = false;
    scene.add(glassWord);
  }

  function setMap(mesh, lines, w, h, opt) {
    const prev = mesh.material.map;
    const tex = textTexture(lines, w, h, opt);
    bin.tex.push(tex);
    mesh.material.map = tex;
    mesh.material.needsUpdate = true;
    if (prev) prev.dispose();
  }

  function applyText(c) {
    const beat = BEATS[c.index];
    let lines = null;
    let air = null;
    let key = beat.id;
    if (beat.id === "question") {
      lines = [{ text: "What is your", size: 48 }, { text: "favorite color?", size: 48 }];
    } else if (beat.id === "another-word") {
      const n = Math.max(1, Math.ceil(c.wayU * WAYS.length));
      key += ":" + n;
      lines = [{ text: "What is love?", size: 40, alpha: 0.75, weight: "500" }];
      for (let i = 0; i < n; i++) {
        const last = i === n - 1;
        lines.push({ text: WAYS[i], size: last ? 46 : 26, alpha: last ? 1 : 0.5, weight: last ? "650" : "500" });
      }
    } else if (beat.id === "table") {
      lines = [{ text: "Happy Valentine's Day.", size: 36 }, { text: "Yours truly.", size: 40 }];
    } else if (beat.id === "rest") {
      lines = [{ text: "What is love?", size: 44 }, { text: "…", size: 64, weight: "500" }];
      key += ":" + (c.wordU > 0.05 ? "word" : "pause");
      if (c.wordU > 0.02) {
        air = [
          { text: "Love is", size: 42, alpha: 0.85, color: "#F3E6D8", weight: "500" },
          { text: "everything", size: 92, color: "#F3E6D8", weight: "700" }
        ];
      }
    }
    if (!letterMesh) return;
    const fresh = key !== textKey;
    textKey = key;
    if (fresh) {
      if (!lines) letterMesh.visible = false;
      else {
        letterMesh.visible = true;
        setMap(letterMesh, lines, 1024, 640, { bg: "#F3E6D8", color: "#1d2238" });
      }
      if (air) setMap(airMesh, air, 1280, 720, { color: "#F3E6D8" });
    }
    if (air && airMesh) {
      airMesh.visible = true;
      const s = 0.15 + 0.85 * c.wordU;
      airMesh.scale.set(s, s, s);
    } else if (airMesh) airMesh.visible = false;
    if (glassWord) {
      if (beat.id === "window") {
        glassWord.visible = true;
        if (glassWord.material.map == null) {
          setMap(glassWord, [{ text: "love", size: 120, color: "#F3E6D8", weight: "500" }], 512, 200, {});
        }
      } else glassWord.visible = false;
    }
  }

  function applyScene(c) {
    const beat = BEATS[c.index];
    const warm = beat.id === "seat" ? [1, 0] : beat.id === "question" ? [1, 0.28] : beat.id === "another-word" ? [1, 0.45] : [1, 1];
    candleLights.forEach((light, i) => { light.intensity = 14 * warm[i]; });
    flames.forEach((flame, i) => {
      const on = warm[i];
      flame.visible = on > 0.05;
      const breathe = c.reduce ? 1 : 1 + Math.sin(performance.now() * 0.004 + i) * 0.03;
      flame.scale.set(on * breathe, Math.max(0.2, on) * breathe, on * breathe);
    });
    choiceMeshes.forEach((m, i) => { m.visible = beat.id === "question" || (i === 0 && beat.id !== "seat"); });
    if (rose && beat.id !== "seat") rose.visible = true;
    applyText(c);
    const fromCam = clock.snap || BEATS[c.from].cam;
    const toCam = BEATS[c.index].cam;
    const p = lerpArr(fromCam.p, toCam.p, c.camU);
    const l = lerpArr(fromCam.l, toCam.l, c.camU);
    camera.position.set(p[0], p[1], p[2]);
    camera.lookAt(l[0], l[1], l[2]);
  }

  function paintChrome() {
    const b = BEATS[clock.to];
    idxEl.textContent = (clock.to + 1) + " / 6";
    nameEl.textContent = b.name;
    youEl.innerHTML = "<b>You.</b> " + b.you;
    roomEl.innerHTML = "<b>The room.</b> " + b.room;
    prevBtn.disabled = clock.to === 0;
    nextBtn.disabled = clock.to === BEATS.length - 1;
    jumps.querySelectorAll("button").forEach((btn, i) => btn.setAttribute("aria-pressed", i === clock.to ? "true" : "false"));
  }

  function go(index) {
    if (index < 0 || index > 5) return;
    if (index === clock.to && clock.t >= 1) return;
    const now = storyClock(clock, reduce);
    const fromCam = clock.snap || BEATS[clock.from].cam;
    const toCam = BEATS[clock.to].cam;
    clock.snap = {
      p: lerpArr(fromCam.p, toCam.p, now.camU),
      l: lerpArr(fromCam.l, toCam.l, now.camU)
    };
    clock.from = clock.to;
    clock.to = index;
    clock.t = reduce ? 1 : 0;
    clock.t0 = performance.now();
    textKey = "";
    paintChrome();
  }

  function step(dir) { go(clock.to + dir); }

  function frame() {
    if (stopped) return;
    if (!reduce && clock.t < 1) {
      const dur = BEATS[clock.to].id === "rest" ? 1700 : 1000;
      clock.t = Math.min(1, (performance.now() - clock.t0) / dur);
    }
    const c = storyClock(clock, reduce);
    if (renderer) {
      applyScene(c);
      const w = canvas.clientWidth || 640;
      const h = canvas.clientHeight || 360;
      if (canvas.width !== Math.floor(w * renderer.getPixelRatio()) || canvas.height !== Math.floor(h * renderer.getPixelRatio())) {
        renderer.setSize(w, h, false);
        camera.aspect = w / Math.max(1, h);
        camera.updateProjectionMatrix();
      }
      renderer.render(scene, camera);
    }
    raf = requestAnimationFrame(frame);
  }

  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));
  if (canvas) {
    let px = 0, py = 0, down = false;
    canvas.addEventListener("pointerdown", ev => { down = true; px = ev.clientX; py = ev.clientY; });
    canvas.addEventListener("pointerup", ev => {
      if (!down) return;
      down = false;
      const dx = ev.clientX - px, dy = ev.clientY - py;
      if (Math.hypot(dx, dy) < 28 || Math.abs(dx) > 24 || Math.abs(dy) > 24) step(1);
    });
  }
  root.tabIndex = 0;
  root.addEventListener("keydown", ev => {
    if (ev.key === "ArrowRight" || ev.key === "Enter") { ev.preventDefault(); step(1); }
    else if (ev.key === "ArrowLeft") { ev.preventDefault(); step(-1); }
  });

  paintChrome();
  if (renderer) {
    applyScene(storyClock(clock, reduce));
    raf = requestAnimationFrame(frame);
  }

  return {
    destroy() {
      stopped = true;
      if (raf) cancelAnimationFrame(raf);
      bin.tex.forEach(t => t.dispose());
      bin.geo.forEach(g => g.dispose());
      bin.mat.forEach(m => m.dispose());
      if (renderer) renderer.dispose();
    }
  };
}
