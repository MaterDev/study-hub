"""Turn raw captures into the kit images and kit-metrics.json.
usage: python3 -I post.py <rawdir> <mediadir> <labdir>"""
import sys, os, json, math, glob, re
sys.path.insert(0, "/Users/key/Library/Python/3.9/lib/python/site-packages")
from PIL import Image, ImageChops, ImageDraw
RAW, MEDIA, LAB = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(MEDIA, exist_ok=True)
written = []

def load(n): return Image.open(os.path.join(RAW, n + '.png')).convert('RGB')

def save(img, name, width=None, q=80, png_ok=False, resample=Image.LANCZOS):
    if width and img.width != width:
        img = img.resize((width, round(img.height * width / img.width)), resample)
    if png_ok:
        f = os.path.join(MEDIA, name + '.png'); img.save(f, optimize=True)
        if os.path.getsize(f) <= 300 * 1024:
            written.append(f); return f
        os.remove(f)
    f = os.path.join(MEDIA, name + '.jpg')
    for qq in (q, 74, 68, 60, 52):
        img.save(f, quality=qq, optimize=True, progressive=True)
        if os.path.getsize(f) <= 300 * 1024: break
    written.append(f); return f

def have(n): return os.path.exists(os.path.join(RAW, n + '.png'))

# ---- A base
save(load('base-desktop-page'), 'kit-base-desktop', 1400)
save(load('base-desktop-buffer'), 'kit-base-desktop-clean', 1400)
save(load('base-phone-page'), 'kit-base-phone', 585)
save(load('base-phone-buffer'), 'kit-base-phone-clean', 780)

# ---- B layers
for n in ['1-shell', '2-paintings', '3-props', '4-models', '5-lights', '6-live']:
    save(load('layer-' + n), 'kit-layers-' + n, 1280)
save(load('base-desktop-page'), 'kit-layers-7-page-overlay', 1280)
for n in ['paintings', 'props', 'models', 'live', 'lights-only-on-shell']:
    save(load('layer-iso-' + n), 'kit-layers-iso-' + n, 1280)

# ---- C cuts (full frames, native buffer resampled to 780 wide = 2x CSS width)
cuts = ['0-baseline', 'single-aa', 'single-shadows', 'single-resolution', 'single-aniso', 'single-lights', 'single-smoke',
        'stack-1-aa', 'stack-2-shadows', 'stack-3-aniso', 'stack-4-smoke', 'stack-5-lights', 'stack-6-resolution', 'true-phone']
for n in cuts:
    save(load('cut-' + n), 'kit-cuts-' + n, 780)

# crops: density
meta_crops = json.load(open(RAW + '/meta-crops.json'))
for k, label in [('dpr1-edge780', 'dpr1-edge780'), ('dpr1.35-edge1440', 'dpr1p35-edge1440'), ('dpr3-uncapped', 'dpr3-uncapped')]:
    im = load('crop-src-density-' + k)
    y0, y1 = round(im.height * 0.27), round(im.height * 0.57)
    save(im.crop((0, y0, im.width, y1)), 'kit-crop-density-' + label, png_ok=True, q=90)
# crops: aa and shadow (1:1 and nearest x4)
def crop_pair(prefix, srcs, box, x4=True, tag=''):
    for tagname, src in srcs:
        im = load(src).crop(box)
        save(im, f'kit-crop-{prefix}-{tagname}', png_ok=True, q=92)
        if x4: save(im.resize((im.width * 4, im.height * 4), Image.NEAREST), f'kit-crop-{prefix}-{tagname}-x4', png_ok=True, q=90)
crop_pair('aa-desktop', [('off', 'crop-src-desk-aa0'), ('on', 'crop-src-desk-aa1')], (700, 280, 900, 450))
crop_pair('aa-phone', [('off', 'crop-src-phone-aa0'), ('on', 'crop-src-phone-aa1')], (255, 290, 385, 400))
crop_pair('shadow-desktop', [('off', 'crop-src-desk-shadow0'), ('on', 'crop-src-desk-shadow1')], (340, 380, 900, 500), x4=False)
a, b = load('crop-src-desk-shadow0'), load('crop-src-desk-shadow1')
d = ImageChops.difference(a, b).crop((0, 300, 1600, 700)).point(lambda v: min(255, v * 16))
save(d, 'kit-crop-shadow-diff-x16', 1400)
shadow_diff = ImageChops.difference(a, b).convert('L')
shadow_stats = {'pixelsDifferentAnyAmount': sum(1 for v in shadow_diff.getdata() if v > 0), 'totalPixels': a.width * a.height,
                'pixelsDifferentOver8of255': sum(1 for v in shadow_diff.getdata() if v > 8)}

# pixel equality checks
def diffstat(x, y):
    dd = ImageChops.difference(load(x), load(y)).convert('L')
    px = list(dd.getdata())
    return {'differentPixels': sum(1 for v in px if v > 0), 'totalPixels': len(px), 'bbox': dd.point(lambda v: 255 if v else 0).getbbox()}
checks = {
    'stack6_vs_true_phone': diffstat('cut-stack-6-resolution', 'cut-true-phone'),
    'single_resolution_vs_dpr_only': diffstat('cut-single-resolution', 'cut-single-dpr-only'),
    'single_resolution_vs_edge_only': diffstat('cut-single-resolution', 'cut-single-edge-only'),
}

# ---- D special renders
def ramp(x):
    st = [(0.04, 0.02, 0.25), (0.10, 0.25, 0.75), (0.05, 0.70, 0.55), (0.95, 0.85, 0.10), (1.0, 0.35, 0.05), (1, 1, 1)]
    f = min(0.9999, max(0, x)) * (len(st) - 1); i = int(f); k = f - i
    return tuple(int(255 * (st[i][j] + (st[i + 1][j] - st[i][j]) * k)) for j in range(3))

special_stats = {}
meta_sp = json.load(open(RAW + '/meta-special.json'))
for vp in ['desktop', 'phone']:
    W = 1280 if vp == 'desktop' else 780
    for src, name in [('wire', 'wireframe'), ('ids', 'drawcalls'), ('tris', 'triangles-per-mesh'), ('depth', 'depth')]:
        save(load(f'special-{vp}-{src}'), f'kit-special-{vp}-{name}', W)
    for src, name in [('overdraw-all', 'overdraw-potential'), ('overdraw-z', 'overdraw-depthtested')]:
        im = load(f'special-{vp}-{src}')
        px = list(im.getdata()); counts = [round(p[0] / 8) for p in px]
        covered = [c for c in counts if c > 0]
        hist = {}
        for c in counts: hist[min(c, 8)] = hist.get(min(c, 8), 0) + 1
        special_stats[f'{vp}-{src}'] = {'pixels': len(px), 'coveredPixels': len(covered), 'meanLayersWhereCovered': round(sum(covered) / max(1, len(covered)), 2),
                                        'maxLayers': max(counts), 'saturatedAt32': sum(1 for c in counts if c >= 31),
                                        'histogram_layers_to_pixels_8plus_merged': {str(k): v for k, v in sorted(hist.items())}}
        heat = Image.new('RGB', im.size)
        heat.putdata([(0, 0, 0) if c == 0 else ramp(c / 12.0) for c in counts])
        # legend
        lg_h = 34; canvas = Image.new('RGB', (heat.width, heat.height + lg_h), (20, 20, 20)); canvas.paste(heat, (0, 0))
        dr = ImageDraw.Draw(canvas); n = 12; bw = max(12, heat.width // 28)
        for i in range(1, n + 1):
            x = 8 + (i - 1) * (bw + 4)
            dr.rectangle([x, heat.height + 5, x + bw, heat.height + 18], fill=ramp(i / 12.0))
            dr.text((x + 1, heat.height + 20), str(i) + ('+' if i == n else ''), fill=(230, 230, 230))
        save(canvas, f'kit-special-{vp}-{name}', W)
    # exact ids: count visible meshes
    im = load(f'special-{vp}-ids-exact'); seen = {}
    for r, g, b in im.getdata():
        if r == 0 and g == 0 and b == 0: continue
        i = round(r / 8) + 32 * round(g / 8) + 1024 * round(b / 8)
        seen[i] = seen.get(i, 0) + 1
    st = meta_sp[vp]['stats']; drawn = st['drawnMeshes'] + st['drawnSprites']
    special_stats[f'{vp}-ids-exact'] = {'objectsInTheScene(meshes+sprites)': drawn, 'distinctIdsWithAtLeastOnePixel': len(seen),
                                        'idsWithFewerThan10Pixels': sum(1 for v in seen.values() if v < 10),
                                        'note': 'ids not seen are culled, off-screen or fully hidden behind others; viewport and default camera only'}

# ---- pan strips and journey frames
for vp in ['desktop', 'phone']:
    fr = [load(f'pan-{vp}-yaw{y}') for y in ['1.2', '0.6', '0', '-0.6', '-1.2'] if have(f'pan-{vp}-yaw{y}')]
    if fr:
        w = 480 if vp == 'desktop' else 240
        fr = [f.resize((w, round(f.height * w / f.width)), Image.LANCZOS) for f in fr]
        strip = Image.new('RGB', (w * len(fr), fr[0].height))
        for i, f in enumerate(fr): strip.paste(f, (i * w, 0))
        save(strip, f'kit-pan-strip-{vp}', None)
for f in sorted(glob.glob(RAW + '/journey-*-t*.png')):
    n = os.path.basename(f)[:-4]
    if re.match(r'journey-(desktop|phone)-t\d', n):
        im = Image.open(f).convert('RGB')
        save(im, 'kit-' + n, 800 if im.width > 800 else 780 if im.width < 780 else None)

# ---- metrics
M = {}
m = json.load(open(RAW + '/meta-metrics.json')); cuts_meta = json.load(open(RAW + '/meta-cuts.json'))
net = json.load(open(RAW + '/net-summary.json'))
M['_readme'] = ('Counts are deterministic; frame timings are from a software renderer (SwiftShader in headless Chromium) and are NOT device speeds. '
                'Draw/triangle counts are per whole frame: scene pass plus the lingam halo mask pass. Texture bytes are estimates: width*height*4*1.33.')
M['tiers'] = {}
for vp in ['desktop', 'phone']:
    d = m[vp]
    M['tiers'][vp] = {
        'tier': d['tier'], 'glRenderer': d['renderer'],
        'scene': {k: v for k, v in d['scene'].items() if k not in ('perModel', 'rendererInfo')},
        'drawingBuffer': d['buffer'], 'pixelsPerFrame': d['buffer']['pixels'],
        'frameSteadyHomePose': d['frameSteady'], 'frameWithShadowPass': d['frameWithShadowPass'], 'frameAfterShadowPass': d['frameAfterShadowPass'],
        'scenePassOnly': d['mainPassOnly'], 'textureAllocationsAfterFirstFrames': d['uploads'], 'rendererInfoMemoryAfterJourney': d['mem'],
        'frameTimingNotRepresentative': dict(d['timing'], warning='software renderer, not a device; do not present as phone speed'),
        'renderCadenceStillScene_rendersPerSimulatedSecond': {k: v['rendersPerSecond'] for k, v in d['cadence'].items()},
        'effectModulesState': d['effectsLoaded'],
    }
M['cutsPhoneViewport'] = {k: {'flags': v['flags'], 'tierDetected': v['tier'], 'drawingBuffer': v['buf'], 'pixels': v['buf']['w'] * v['buf']['h'], 'frameCounts': v['counts']} for k, v in cuts_meta.items()}
M['pixelEqualityChecks'] = checks
M['shadowOnOffDesktop'] = shadow_stats
M['specialRenderStats'] = special_stats
M['network'] = {k: net[k] for k in net if k not in ('desktop', 'phone')}
M['network']['perTier'] = {vp: {k: v for k, v in net[vp].items() if k not in ('perUrlBrowser',)} for vp in ('desktop', 'phone')}
eff = lambda vp: {k: v for k, v in net[vp]['perUrlServer'].items() if '/effects/' in k}
M['effectModulesRequested'] = {'desktop': eff('desktop'), 'phone': eff('phone')}
aud = lambda vp: {k: v for k, v in net[vp]['perUrlServer'].items() if '/audio/' in k}
M['audioRequestedWithoutAnyTap'] = {'desktop': aud('desktop'), 'phone': aud('phone')}
for fn, key in [('meta-hitch.json', 'firstPanHitch'), ('meta-journey.json', 'journey')]:
    p = os.path.join(RAW, fn)
    if os.path.exists(p): M[key] = json.load(open(p))
M['journeyEarlierSamples'] = {vp: m[vp]['journey'] for vp in ('desktop', 'phone')}

# asset table
assets = json.load(open(RAW + '/meta-assets.json'))
models_dir = os.path.join(LAB, 'shiva-shakti-assets')
def fbytes(path):
    f = os.path.join(models_dir, path)
    if path.endswith('.gltf'):
        base = os.path.dirname(f); tot = os.path.getsize(f)
        g = json.load(open(f))
        for b in g.get('buffers', []): tot += os.path.getsize(os.path.join(base, b['uri']))
        for im in g.get('images', []): tot += os.path.getsize(os.path.join(base, im['uri']))
        return tot
    return os.path.getsize(f)
table = []
for path, a in assets.items():
    st = m['desktop']['models'].get(path, {}); stp = m['phone']['models'].get(path, {})
    hits_d = net['desktop']['perUrlServer'].get('shiva-shakti-assets/' + path, {}).get('hits')
    hits_p = net['phone']['perUrlServer'].get('shiva-shakti-assets/' + path, {}).get('hits')
    table.append({'file': path, 'bytes': fbytes(path), 'placedAndParsedTimes': a['instances'], 'wireRequestsDesktop': hits_d, 'wireRequestsPhone': hits_p,
                  'trianglesPerInstance': st.get('trisPerInstance'), 'trianglesIdenticalOnPhone': st.get('trisPerInstance') == stp.get('trisPerInstance'),
                  'meshesPerInstance': st.get('meshesPerInstance'), 'texturesPerInstance': a['texturesPerInstance'], 'largestTextureEdge': a['largest'],
                  'textureSlots': a['slots'], 'textureBytesEstPerInstance': a['texBytesEstPerInstance'], 'textureBytesEstAllInstances': a['texBytesEstPerInstance'] * a['instances'],
                  'trianglesAllInstances': (st.get('trisPerInstance') or 0) * a['instances']})
table.sort(key=lambda r: -r['bytes'])
M['assetWeightTable'] = table
M['assetTotals'] = {'bytesOfDistinctFiles': sum(r['bytes'] for r in table), 'trianglesAllPlaced': sum(r['trianglesAllInstances'] for r in table),
                    'textureBytesEstAllParsedInstances': sum(r['textureBytesEstAllInstances'] for r in table),
                    'textureBytesEstIfEachFileParsedOnce': sum(r['textureBytesEstPerInstance'] for r in table),
                    'glbFileListsIdenticalDesktopVsPhone': net['glbIdentical']}
json.dump(M, open(os.path.join(MEDIA, 'kit-metrics.json'), 'w'), indent=1)
tot = sum(os.path.getsize(f) for f in written) + os.path.getsize(os.path.join(MEDIA, 'kit-metrics.json'))
print('files', len(written), 'total bytes', tot)
for f in written:
    if os.path.getsize(f) > 250 * 1024: print('big', f, os.path.getsize(f))
