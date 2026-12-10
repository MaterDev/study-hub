// Init script: counts WebGL draw calls / triangles, shader compiles/links, buffer uploads and texture uploads.
// Read via window.__glc.t (running totals; take differences around a phase) and window.__glc.uploads (texture allocations).
(function () {
  const glc = {
    t: {
      draws: 0, tris: 0, lineDraws: 0, pointDraws: 0, instancedDraws: 0,
      compileShader: 0, linkProgram: 0, bufferData: 0, bufferBytes: 0,
      texImage2D: 0, texImageBytes: 0, compressedTexImage2D: 0, texStorage2D: 0, texStorageBytesEst: 0,
      texSubImage2D: 0, texSubBytes: 0, generateMipmap: 0
    },
    uploads: []
  };
  window.__glc = glc;
  const triOf = (mode, n) => (mode === 4 ? n / 3 : mode === 5 || mode === 6 ? Math.max(0, n - 2) : 0);
  const srcDims = (s) => (s ? [s.width || s.videoWidth || 0, s.height || s.videoHeight || 0] : [0, 0]);
  function wrap(proto) {
    ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements'].forEach((nm) => {
      const orig = proto[nm]; if (!orig) return;
      proto[nm] = function () {
        const a = arguments; const mode = a[0];
        const count = nm === 'drawRangeElements' ? a[3] : (nm === 'drawArrays' || nm === 'drawArraysInstanced') ? a[2] : a[1];
        const inst = nm === 'drawElementsInstanced' ? a[4] : nm === 'drawArraysInstanced' ? a[3] : 1;
        glc.t.draws++;
        if (mode === 4 || mode === 5 || mode === 6) glc.t.tris += triOf(mode, count) * inst;
        else if (mode === 1 || mode === 2 || mode === 3) glc.t.lineDraws++;
        else if (mode === 0) glc.t.pointDraws++;
        if (/Instanced/.test(nm)) glc.t.instancedDraws++;
        return orig.apply(this, arguments);
      };
    });
    const w1 = (name, fn) => { const o = proto[name]; if (!o) return; proto[name] = function () { fn.apply(this, arguments); return o.apply(this, arguments); }; };
    w1('compileShader', () => { glc.t.compileShader++; });
    w1('linkProgram', () => { glc.t.linkProgram++; });
    w1('generateMipmap', () => { glc.t.generateMipmap++; });
    w1('bufferData', function (target, a1) { glc.t.bufferData++; glc.t.bufferBytes += typeof a1 === 'number' ? a1 : (a1 && a1.byteLength) || 0; });
    w1('compressedTexImage2D', () => { glc.t.compressedTexImage2D++; });
    w1('texImage2D', function (target, level, ifmt, w, h, border, fmt, type, data) {
      let W, H, hasData;
      if (arguments.length >= 9) { W = w; H = h; hasData = data != null; } else { [W, H] = srcDims(arguments[5]); hasData = arguments[5] != null; }
      if (level === 0) { glc.uploads.push({ target, w: W, h: H, hasData, fmt: ifmt, kind: 'texImage2D' }); if (hasData) { glc.t.texImage2D++; glc.t.texImageBytes += W * H * 4; } }
    });
    w1('texStorage2D', (target, levels, ifmt, w, h) => { glc.uploads.push({ target, w, h, hasData: false, fmt: ifmt, levels, kind: 'texStorage2D' }); glc.t.texStorage2D++; glc.t.texStorageBytesEst += w * h * 4 * 1.33; });
    w1('texSubImage2D', function (target, level) {
      let W, H;
      if (arguments.length >= 9) { W = arguments[4]; H = arguments[5]; } else { [W, H] = srcDims(arguments[6]); }
      if (level === 0) { glc.t.texSubImage2D++; glc.t.texSubBytes += W * H * 4; }
    });
  }
  if (window.WebGL2RenderingContext) wrap(WebGL2RenderingContext.prototype);
  if (window.WebGLRenderingContext) wrap(WebGLRenderingContext.prototype);
})();
