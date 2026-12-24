#!/usr/bin/env python3
# Haritada baştan beri eksik olan yolları bulur -> raw-altyapi/eksik_yol.json.xz (yol_patch.py okur).
# Neden eksikler: ilk harita (build_data.py) içinde kısa bir tünel ya da alt geçit bulunan yolu bütünüyle atlıyordu; yalnız tünel kesimi çıkmalıydı.
# Örnek: 12 m'lik köprü altı yüzünden Çırağan Caddesi'nin 340 m'si, alt geçitler yüzünden Kennedy Caddesi'nin kilometrelerce kesimi yoktu.
# Girdi: tum_yol.json.xz (bütün OSM yolları; Mac'te ist3d_osm/altyapi/tum_yol.py üretir, 547 KB olduğu için depoda durmaz) ve haritanın ilk yol dosyaları (DATA0).
# Kullanım: DATA0=<ilk veri klasörü> python3 yol_eksik.py <tum_yol.json.xz>
import json, lzma, os, sys, glob, re, struct, collections, numpy as np, shapely
from shapely.geometry import LineString, box
from shapely.ops import substring, unary_union
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from ortak import *
D0 = os.environ['DATA0']; T = json.loads(lzma.open(sys.argv[1]).read()); dom = box(X0, TZ0, X1, Z1)
CL = ['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street', 'service', 'pedestrian']; OLC = [(0, 15), (0, 14), (0, 11), (0, 9), (1, 7.5), (1, 5.5), (1, 5.5), (1, 4.5), (2, 3.4), (3, 4.5)]
R = []
for fn in glob.glob(D0 + '/r_*.bin'):
    m = re.match(r'r_(-?\d+)_(-?\d+)\.bin', os.path.basename(fn)); d = open(fn, 'rb').read(); n = struct.unpack_from('<I', d, 0)[0]; o = 4; b = [X0 + int(m[1]) * REG - 1000, Z0 + int(m[2]) * REG - 1000]
    for _ in range(n): k = d[o + 2]; P = np.frombuffer(d, '<u2', k * 2, o + 3).reshape(-1, 2) * 0.08 + b; o += 3 + k * 4; R.append(P)
Y = np.array([LineString(p).buffer(2.0) for p in R if len(p) > 1], dtype=object); tr = shapely.STRtree(Y); out = []; say = collections.Counter()
for c, fl, b in T:
    if c > 9: continue
    P = np.cumsum(np.array(b, float).reshape(-1, 2), 0) / 5; l = LineString(P)
    if l.length < 6 or not l.intersects(dom): continue
    def kes(l, harf):                      # verilen bayraklı aralıklar çıkarılır
        kap = sorted((q[1] or [0, 1]) for q in fl if any(t in q[0] for t in harf)); out = []; t = 0
        for a, e in kap:
            if a > t + 1e-6: out.append(substring(l, t, a, normalized=True))
            t = max(t, e)
        if t < 1 - 1e-6: out.append(substring(l, t, 1, normalized=True) if kap else l)
        return [q for q in out if q.geom_type == 'LineString' and q.length > 1]
    acik = [g for q in kes(l, 'TIUA') for g in getattr(q.intersection(dom), 'geoms', [q.intersection(dom)]) if g.length > 1]; L = sum(q.length for q in acik)
    if L < 8: continue
    e = 0
    for q in acik: k = tr.query(q, predicate='intersects'); e += (q.difference(unary_union(list(Y[k]))) if len(k) else q).length
    if e < 0.6 * L: continue
    for q in kes(l, 'IUA'):                # tünel kesimi de yazılır: uzunsa yol_patch çıkarır, kısa alt geçitse zeminde sürer
        o_, w = OLC[c]; q = np.round(np.array(q.coords) * 10).astype(int); out.append([o_, int(round(w * 10)), [int(v) for v in np.vstack([q[:1], np.diff(q, axis=0)]).ravel()]])
    say[CL[c]] += L
z = lzma.compress(json.dumps(out, separators=(',', ':')).encode(), preset=9); open(HERE + '/../raw-altyapi/eksik_yol.json.xz', 'wb').write(z)
print(len(out), 'yol,', {k: round(v) for k, v in say.items()}, round(sum(say.values()) / 1000, 1), 'km;', len(z) // 1024, 'KB')
