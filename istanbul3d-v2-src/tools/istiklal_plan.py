# İstiklal Caddesi için plan: tramvay hattı (OSM, sürüş oyununun yol verisinden) boyunca caddeye bakan sıradan binaların cephe kenarlarını çıkarır → ../models/istiklal.json
# Sonra node ../models/pisir.mjs (models/istiklal.mjs cepheleri, kaplamayı, rayları çizer). Yinelenebilir.
import json, os, re, glob, struct, numpy as np
from shapely.geometry import LineString, Polygon, Point
from shapely.strtree import STRtree
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
M = json.load(open(D + '/meta.json')); X0, Z0, REG, NX, NZ, STEP = M['x0'], M['z0'], M['reg'], M['nx'], M['nz'], M['step']
T = np.fromfile(D + '/terrain.bin', '<i2').reshape(NZ, NX) / 10
def g(x, z):
    fx, fz = (x - X0) / STEP, (z - Z0) / STEP; i, j = int(fx), int(fz); a, b = fx - i, fz - j; p, q, r, s = T[j, i], T[j, i + 1], T[j + 1, i], T[j + 1, i + 1]
    return float(p + (q - p) * a + (r - p) * b if a + b <= 1 else s + (r - s) * (1 - a) + (q - s) * (1 - b))
Tr = [np.array(t).reshape(-1, 2) for t in json.load(open(os.path.join(HERE, '..', '..', 'istanbul3d-drive-v2', 'data', 'roads.json')))['trams']]
sec = lambda n, x: [t for t in Tr if len(t) == n and abs(t[0][0] - x) < 2][0]
L = LineString(np.vstack([sec(22, 495), sec(3, -91)[1:], sec(34, -143)[1:]]))          # Taksim → Galatasaray → Tünel
SA = [(-204.8, -976.4), (-194.9, -998.2), (-204.3, -999.9), (-186.1, -998.4), (-194.2, -967.9)]      # Sent Antuan'ın cadde binaları: foto_patch.py çıkarır, models/kiyi.mjs kurar
B = []
for fn in sorted(glob.glob(D + '/b_*.bin')):
    m = re.match(r'b_(-?\d+)_(-?\d+)\.bin', os.path.basename(fn)); rx, rz = int(m[1]), int(m[2]); bx, bz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if bx > 700 or bx + REG + 400 < -600 or bz > -400 or bz + REG + 400 < -1600: continue
    d = open(fn, 'rb').read(); n = struct.unpack_from('<I', d, 0)[0]; o = 4
    for k in range(n):
        nv, fl, w, r, h, b = struct.unpack_from('<BBBBHh', d, o); o += 8; P = np.frombuffer(d, '<u2', nv * 2, o).reshape(-1, 2) * 0.04 + [bx, bz]; o += nv * 4
        if L.distance(Point(P.mean(0))) < 60 and not any(np.hypot(*(P.mean(0) - q)) < 1.5 for q in SA): B.append((P, h / 10, b / 10))
G = [Polygon(p).buffer(0) for p, _, _ in B]; tree = STRtree(G); out = []
engel = lambda a, b, i: any(j != i and G[j].intersection(LineString([a, b])).length > 0.25 for j in tree.query(LineString([a, b])))
for i, (P, h, b) in enumerate(B):
    A = P if np.sum(P[:, 0] * np.roll(P[:, 1], -1) - np.roll(P[:, 0], -1) * P[:, 1]) > 0 else P[::-1]; E = []; cad = False
    for k in range(len(A)):
        p, q = A[k], A[(k + 1) % len(A)]; l = np.hypot(*(q - p)); 
        if l < 0.4: continue
        d = (q - p) / l; n = np.array([d[1], -d[0]]); m = (p + q) / 2; s = L.project(Point(m)); c = np.array(L.interpolate(s).coords[0]); u = c - m; dist = np.hypot(*u)
        if dist > 26: continue
        yon = float(u @ n / max(dist, 1e-6)); tip = -1
        if dist < 17 and yon > 0.55 and not engel(m + n * 0.3, c, i): tip = 0; cad = True
        elif dist < 24 and not engel(m + n * 0.3, m + n * 3.0, i): tip = 1
        if tip >= 0: E.append([round(float(v), 2) for v in (*q, *p)] + [tip, round(g(*q), 2), round(g(*p), 2)])      # soldan sağa (dışarıdan bakınca)
    if cad: s = L.project(Point(P.mean(0))); out.append(dict(h=h, b=b, t=round(s), x=round(float(P[:, 0].mean()), 1), z=round(float(P[:, 1].mean()), 1), e=E))
# kaplama: 3,75 m'de bir kesit; iki yandaki en yakın duvara kadar (en çok 8,5 m)
yol = []
for s in np.arange(0, L.length, 3.75):
    c, c2 = np.array(L.interpolate(s).coords[0]), np.array(L.interpolate(min(L.length, s + 1)).coords[0]); c0 = np.array(L.interpolate(max(0, s - 1)).coords[0]); d = (c2 - c0) / np.hypot(*(c2 - c0)); n = np.array([-d[1], d[0]]); w = []
    for e in (-1, 1):
        a = LineString([c, c + n * e * 8.5]); h = [a.intersection(G[j]).distance(Point(c)) for j in tree.query(a) if a.intersects(G[j])]; w.append(round(min(h + [8.5]), 2))
    yol.append([round(float(c[0]), 2), round(float(c[1]), 2), round(float(n[0]), 4), round(float(n[1]), 4), *w, *[round(g(*(c + n * q)), 2) for q in (-8.5, -5, -1.4, 0, 1.4, 5, 8.5)]])
json.dump(dict(uz=round(L.length, 1), bina=out, yol=yol), open(os.path.join(HERE, '..', 'models', 'istiklal.json'), 'w'), separators=(',', ':'))
print('cadde', round(L.length), 'm; cepheli bina', len(out), 'kenar', sum(len(b['e']) for b in out), 'cadde kenarı', sum(e[4] == 0 for b in out for e in b['e']))
# caddenin altındaki asfalt şeritler kaldırılır (yerine models/istiklal.mjs granit kaplaması); kayıt: sınıf u8, yarı genişlik*20 u8, nokta sayısı u8, (u16,u16)*0,08 m (köken bölge − 1000 m)
kes = 0
for fn in glob.glob(D + '/r_*.bin'):
    m = re.match(r'r_(-?\d+)_(-?\d+)\.bin', os.path.basename(fn)); ox, oz = X0 + int(m[1]) * REG - 1000, Z0 + int(m[2]) * REG - 1000; d = open(fn, 'rb').read(); n = struct.unpack_from('<I', d, 0)[0]; o = 4; out = []; deg = False
    for _ in range(n):
        k, w, c = struct.unpack_from('<BBB', d, o); rec = d[o:o + 3 + c * 4]; Q = np.frombuffer(d, '<u2', c * 2, o + 3).reshape(-1, 2); o += 3 + c * 4; P = Q * 0.08 + [ox, oz]
        if P[:, 0].max() < -430 or P[:, 0].min() > 520 or P[:, 1].max() < -1480 or P[:, 1].min() > -520: out.append(rec); continue
        ic = [L.distance(Point(p)) < 4.6 for p in P]; sg = [ic[i] and ic[i + 1] and L.distance(Point((P[i] + P[i + 1]) / 2)) < 4.6 for i in range(c - 1)]
        if not any(sg): out.append(rec); continue
        deg = True; run = [0]
        for i in range(c - 1):
            if sg[i]:
                kes += 1
                if len(run) > 1: out.append(struct.pack('<BBB', k, w, len(run)) + Q[run].astype('<u2').tobytes())
                run = [i + 1]
            else: run.append(i + 1)
        if len(run) > 1: out.append(struct.pack('<BBB', k, w, len(run)) + Q[run].astype('<u2').tobytes())
    if deg: open(fn, 'wb').write(struct.pack('<I', len(out)) + b''.join(out))
print('kaldırılan yol parçası', kes)
