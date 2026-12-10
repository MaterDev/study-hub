import json, sys, collections, re
RAW = sys.argv[1]
net = json.load(open(RAW + '/meta-net.json'))
res = {}
for vp, d in net.items():
    per = collections.OrderedDict()
    for r in d['browser']:
        u = r['url']
        if u.startswith('data:') or u.startswith('blob:'):
            k = u.split(':')[0] + ':(inline)'
        else:
            k = re.sub(r'^http://127\.0\.0\.1:\d+/', '', u)
        e = per.setdefault(k, {'count': 0, 'bytes_each': set(), 'bytes_total': 0})
        e['count'] += 1
        b = r.get('bytes') or 0
        e['bytes_each'].add(b)
        e['bytes_total'] += b
    srv = collections.OrderedDict()
    for r in d['server']:
        e = srv.setdefault(r['url'].lstrip('/'), {'hits': 0, 'bytes': r['bytes']})
        e['hits'] += 1
    res[vp] = {'tier': d['tier'], 'browserRequests': len(d['browser']), 'serverHits': len(d['server']),
               'perUrlBrowser': {k: {'count': v['count'], 'bytes_each': sorted(v['bytes_each']), 'bytes_total': v['bytes_total']} for k, v in per.items()},
               'perUrlServer': dict(srv)}
    res[vp]['totalBytesBrowser'] = sum(v['bytes_total'] for v in per.values())
    res[vp]['totalBytesServerHits'] = sum(v['hits'] * v['bytes'] for v in srv.values())
models = lambda vp: {k: (v['hits'], v['bytes']) for k, v in res[vp]['perUrlServer'].items() if re.search(r'models/.*\.(glb|gltf|bin)$', k)}
mD, mP = models('desktop'), models('phone')
res['glbIdentical'] = mD == mP
res['modelFilesDesktop'] = len(mD)
res['modelFilesPhone'] = len(mP)
res['modelBytesUniqueDesktop'] = sum(b for h, b in mD.values())
res['modelBytesUniquePhone'] = sum(b for h, b in mP.values())
res['modelBytesTransferredDesktop'] = sum(h * b for h, b in mD.values())
allD, allP = set(res['desktop']['perUrlServer']), set(res['phone']['perUrlServer'])
res['onlyDesktop'] = sorted(allD - allP)
res['onlyPhone'] = sorted(allP - allD)
res['repeatedGlb'] = {k: v[0] for k, v in mD.items() if v[0] > 1}
json.dump(res, open(RAW + '/net-summary.json', 'w'), indent=1)
print(json.dumps({k: v for k, v in res.items() if k not in ('desktop', 'phone')}, indent=1))
for vp in ('desktop', 'phone'):
    print(vp, res[vp]['tier'], 'browser', res[vp]['browserRequests'], 'server', res[vp]['serverHits'], res[vp]['totalBytesBrowser'], res[vp]['totalBytesServerHits'])
