# Doğu şeridi binalarını küçük ikili dosyaya çevirir (her bina: en küçük alanlı dikdörtgen + yükseklik). dogu_indir.sh'ten sonra, aynı klasörde çalışır:
#   ../venv/bin/python dogu_hazirla.py   → out/dogu.bin, out/dogu.json  (bu ikisi depoda istanbul-zaman-src/ham/ altında durur)
import json, math, struct, numpy as np, lzma, collections
LON0, LAT0, KX, KZ = 28.979, 41.0235, 84034.0, 110574.0
def obb(P):
    P = np.asarray(P); best = None
    E = np.roll(P, -1, 0) - P; L = np.hypot(E[:, 0], E[:, 1])
    for e, l in zip(E, L):
        if l < 0.3: continue
        c, s = e[0] / l, e[1] / l; u = P[:, 0] * c + P[:, 1] * s; v = -P[:, 0] * s + P[:, 1] * c
        w, d = u.max() - u.min(), v.max() - v.min(); a = w * d
        if best is None or a < best[0]:
            um, vm = (u.max() + u.min()) / 2, (v.max() + v.min()) / 2
            best = (a, um * c - vm * s, um * s + vm * c, w, d, math.atan2(s, c))
    return best
out = bytearray(); n = 0; src = collections.Counter(); hs = []
for ln in open('building.geojsonl'):
    f = json.loads(ln); g = f['geometry']; p = f['properties']
    if p.get('is_underground'): continue
    rings = [g['coordinates'][0]] if g['type'] == 'Polygon' else [q[0] for q in g['coordinates']]
    for r in rings:
        P = [((lo - LON0) * KX, (LAT0 - la) * KZ) for lo, la in r[:-1]]
        if len(P) < 3: continue
        A = 0.5 * abs(sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P))))
        if A < 12: continue
        b = obb(P)
        if not b: continue
        a, cx, cz, w, d, an = b
        if not (6380 < cx < 8350 and -7950 < cz < 5850): continue
        if d > w: w, d, an = d, w, an + math.pi / 2
        an %= math.pi
        h = p.get('height') or 0
        if not h and p.get('num_floors'): h = p['num_floors'] * 3.1 + 0.5; src['floors'] += 1
        elif h: src['height'] += 1
        else: src['none'] += 1
        if h: hs.append(h)
        out += struct.pack('<HHHHBHBB', int(round((cx + 6400) * 2)), int(round((cz + 8000) * 2)), min(65535, int(round(w * 10))), min(65535, int(round(d * 10))), int(an / math.pi * 255.999), min(65535, int(round(h * 10))), min(255, int(round(A / max(a, 1e-6) * 255))), min(255, len(P)))
        n += 1
open('out/dogu.bin', 'wb').write(lzma.compress(bytes(out), preset=9))
json.dump(dict(n=n, rec='<HHHHBHBB x=(v/2-6400) z=(v/2-8000) w,d dm; aci/255.999*pi; h dm (0=bilinmiyor); alan orani/255; kose', src=dict(src), release='Overture 2026-11-18.0', bbox='29.0540,40.9700,29.0795,41.0960'), open('out/dogu.json', 'w'))
print('bina', n, dict(src), 'yükseklik ortanca', (sorted(hs)[len(hs) // 2] if hs else None), 'bayt', len(out), 'sıkıştırılmış', len(lzma.compress(bytes(out), preset=9)))
