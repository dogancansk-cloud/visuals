#!/usr/bin/env python3
# Elle modellenen yapıların (src/yapilar.js) veri hazırlığı — yinelenebilir.
#   PICK : id -> [(x, z), ...]  o noktadaki sıradan binaların taban çizgisi data/yapi.json'a yazılır (ilki ana gövde P, ötekiler E), bina b_*.bin'den çıkarılır.
#          Bir kez alınan taban yapi.json'da kalır; araç yeniden çalışınca oradan okunur.
#   DROPX: yalnız çıkarılacak binalar (model bunların yerini de kaplıyor)
#   SETH : (x, z, yeni yükseklik)
#   FLAT : zemin düzeltme: {file düğümleri} ilk çalıştırmada yapi_terrain0.json'a yedeklenir, her çalıştırmada oradan başlanır
#   TREE : modelin tabanı (+3 m) içinde kalan ağaçlar çıkarılır (trees.bin, trees_n.bin); LAB: etiketler
import json, os, struct, math, sys, numpy as np
import shapely
from shapely.geometry import Polygon, Point
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); X0, Z0, REG, STEP, NX, NZ = meta['x0'], meta['z0'], meta['reg'], meta['step'], meta['nx'], meta['nz']; NN, ZN = meta['north']['nz'], meta['north']['z0']
CFG = json.load(open(os.path.join(HERE, 'yapi_liste.json'))); PICK, DROPX, SETH, FLAT, LAB, CLEAR = CFG['pick'], CFG['dropx'], CFG['seth'], CFG['flat'], CFG['lab'], CFG.get('clear', [])

KUB = CFG.get('kubbe', [])                                        # [id, x, z, tür, hücre derinliği]: medrese 'm', han 'n', bedesten 'b', hamam 'h' -> kubbe yerleri ve avlu taban çizgisinden hesaplanır
for q in KUB: PICK[q[0]] = {'p': [[q[1], q[2]]]}

# ---------- arazi ----------
def loadT(): return np.vstack([np.fromfile(D + '/terrain_n.bin', '<i2').reshape(NN, NX), np.fromfile(D + '/terrain.bin', '<i2').reshape(NZ, NX)]).copy()
T = loadT(); BK = os.path.join(HERE, 'yapi_terrain0.json'); bk = json.load(open(BK)) if os.path.exists(BK) else {}
Tb = T.copy()
for k, v in bk.items(): T.flat[int(k)] = v
T00 = T.copy()                                                    # düzeltmesiz arazi
def gr(TT, x, z):
    fx = (np.asarray(x, float) - X0) / STEP; fz = (np.asarray(z, float) - ZN) / STEP; i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NN + NZ - 2); u = np.clip(fx - i, 0, 1); v = np.clip(fz - j, 0, 1)
    a, b, c, d = TT[j, i] / 10, TT[j, i + 1] / 10, TT[j + 1, i] / 10, TT[j + 1, i + 1] / 10
    return np.where(u + v <= 1, a + (b - a) * u + (c - a) * v, d + (c - d) * (1 - u) + (b - d) * (1 - v))
GX, GZ = np.meshgrid(X0 + np.arange(NX) * STEP, ZN + np.arange(NN + NZ) * STEP); nk = 0; zones = []
for F in FLAT:                                                    # {frame:[ox,oz,ux,uz], rect:[u0,u1,v0,v1], y:[y0,yu,yv] (y0 + yu*u + yv*v), pad, lim: en çok değişim}
    ox, oz, ux, uz = F['frame']; u0, u1, v0, v1 = F['rect']; pad = F.get('pad', 40); dx, dz = GX - ox, GZ - oz; U = dx * ux + dz * uz; V = -dx * uz + dz * ux
    du = np.maximum(np.maximum(u0 - U, U - u1), 0); dv = np.maximum(np.maximum(v0 - V, V - v1), 0); d = np.hypot(du, dv); w = np.clip(1 - d / pad, 0, 1); w = w * w * (3 - 2 * w)
    y = F['y'][0] + F['y'][1] * np.clip(U, u0, u1) + F['y'][2] * np.clip(V, v0, v1); m = (w > 0) & (T >= 6); new = T * (1 - w) + y * 10 * w
    if F.get('down'): new = np.minimum(new, T)
    T[m] = np.maximum(6, np.round(new[m])).astype(np.int16); zones.append((ox, oz, max(u1 - u0, v1 - v0) + pad + 60))
ch = np.nonzero((T != T00).ravel())[0]; json.dump({str(int(k)): int(T00.flat[int(k)]) for k in ch}, open(BK, 'w'), separators=(',', ':'))
if not np.array_equal(T, Tb): T[:NN].astype('<i2').tofile(D + '/terrain_n.bin'); T[NN:].astype('<i2').tofile(D + '/terrain.bin')
print('arazi: düzeltilen düğüm', len(ch))

# ---------- binalar ----------
YF = D + '/yapi.json'; Y = json.load(open(YF)) if os.path.exists(YF) else {}
def mrect(xs, zs):
    p = Polygon(list(zip(xs, zs))); r = p.minimum_rotated_rectangle; c = list(r.exterior.coords)[:4]; e0 = (c[1][0] - c[0][0], c[1][1] - c[0][1]); e1 = (c[2][0] - c[1][0], c[2][1] - c[1][1]); L0, L1 = math.hypot(*e0), math.hypot(*e1)
    if L0 < L1: e0, L0, L1 = e1, L1, L0
    return r.centroid.x, r.centroid.y, e0[0] / L0, e0[1] / L0
want = []                                                         # (x, z, id, sıra)
for k, L in PICK.items():
    pts = L['p'] if isinstance(L, dict) else L
    for i, p in enumerate(pts): want.append((p[0], p[1], k, i))
got = {}; nd = 0; ns = 0; nt = 0
foots = {}
for k, y in Y.items():                                            # daha önce alınanlar: çıkarma listesi merkezlerinden
    foots[k] = [(np.array(q)[:, 0], np.array(q)[:, 1]) for q in y['w']]
cent = [(float(xs.mean()), float(zs.mean())) for L in foots.values() for xs, zs in L]
for rk in meta['regions']:
    rx, rz = map(int, rk.split('_')); bx, bz = X0 + rx * REG - 200, Z0 + rz * REG - 200; fn = D + '/b_%s.bin' % rk
    inr = lambda x, z, m=150: bx - m < x < bx + REG + 400 + m and bz - m < z < bz + REG + 400 + m
    if not (any(inr(w[0], w[1]) for w in want) or any(inr(d[0], d[1]) for d in DROPX) or any(inr(s[0], s[1]) for s in SETH) or any(inr(z[0], z[1], z[2]) for z in zones)): continue
    dd = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; recs = []; chg = False
    for _ in range(cnt):
        n = dd[o]; rec = dd[o:o + 8 + n * 4]; o += 8 + n * 4; q = np.frombuffer(rec, '<u2', n * 2, 8).reshape(-1, 2) * 0.04; xs, zs = bx + q[:, 0], bz + q[:, 1]; mx, mz = xs.mean(), zs.mean(); hit = False
        for w in want:
            if w[2] in Y and w[3] < len(Y[w[2]]['w']): continue
            if math.hypot(mx - w[0], mz - w[1]) < 1.6: got[(w[2], w[3])] = (xs, zs); hit = True
        if not hit and any(math.hypot(mx - a, mz - b) < 0.6 for a, b in cent if abs(mx - a) < 1): hit = True
        if not hit and any(math.hypot(mx - d[0], mz - d[1]) < 1.2 for d in DROPX): hit = True
        if hit: nd += 1; chg = True; continue
        nv, fl, wa, ro, h, base = struct.unpack_from('<BBBBHh', rec, 0)
        for s in SETH:
            if math.hypot(mx - s[0], mz - s[1]) < 1.2 and h != round(s[2] * 10): h = round(s[2] * 10); rec = struct.pack('<BBBBHh', nv, fl, wa, ro, h, base) + rec[8:]; ns += 1; chg = True
        if any(math.hypot(mx - z[0], mz - z[1]) < z[2] for z in zones):      # zemini indirilen yerde havada kalan bina: tabanı zemine iner, çatısı yerinde kalır
            g0 = float(gr(T, xs, zs).min())
            if base / 10 > g0 + 0.3 and float(gr(T00, xs, zs).min()) > g0 + 0.2: dh = base - round(g0 * 10); base -= dh; h += dh if dh < 40 else 40; rec = struct.pack('<BBBBHh', nv, fl, wa, ro, h, base) + rec[8:]; nt += 1; chg = True
        recs.append(rec)
    if chg: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
for k, L in PICK.items():
    pts = L['p'] if isinstance(L, dict) else L; miss = [i for i in range(len(pts)) if (k, i) not in got and not (k in Y and i < len(Y[k]['w']))]
    if miss: print('  BULUNAMADI', k, [pts[i] for i in miss]); continue
    W = [Y[k]['w'][i] if k in Y and i < len(Y[k]['w']) else [[round(float(a), 2), round(float(b), 2)] for a, b in zip(*got[(k, i)])] for i in range(len(pts))]
    ox, oz, ux, uz = mrect([p[0] for p in W[0]], [p[1] for p in W[0]]); t = L.get('turn', 0) if isinstance(L, dict) else 0
    for _ in range(t % 4): ux, uz = -uz, ux
    if isinstance(L, dict) and 'u' in L: ux, uz = L['u']
    loc = lambda q: [[round((x - ox) * ux + (z - oz) * uz, 2), round(-(x - ox) * uz + (z - oz) * ux, 2)] for x, z in q]
    a = np.array(W[0]); y0 = L['y'] if isinstance(L, dict) and 'y' in L else round(float(gr(T, a[:, 0], a[:, 1]).min()), 1); P = np.array(loc(W[0]))
    cor = [(P[:, 0].min(), P[:, 1].min()), (P[:, 0].max(), P[:, 1].min()), (P[:, 0].max(), P[:, 1].max()), (P[:, 0].min(), P[:, 1].max())]
    Y[k] = {'ox': round(ox, 2), 'oz': round(oz, 2), 'ux': round(ux, 5), 'uz': round(uz, 5), 'y0': y0, 'g': [round(float(gr(T, ox + ux * u - uz * v, oz + uz * u + ux * v)) - y0, 1) for u, v in cor], 'P': loc(W[0]), 'E': [loc(q) for q in W[1:]], 'w': W}
# ---------- kırma çatılar: taban çizgisinden dört basamaklı içeri kaydırma (köşeleri gönyeli), basamak arası kuşaklar kısıtlı Delaunay ile üçgenlenir ----------
def roofmesh(ring, inset, holes, op=0):                        # op: bundan dar çıkmaların üstü düz kalır (çatı çizgisi sadeleşir)
    A = Polygon(ring, holes).buffer(0); A = A.buffer(-op, join_style=2, mitre_limit=3).buffer(op, join_style=2, mitre_limit=3).intersection(A) if op else A; V = []; vi = {}; I = []; L = [A] + [A.buffer(-inset * f, join_style=2, mitre_limit=3) for f in (0.34, 0.67, 1.0)]
    def tri(g, zo, zi, lo):                                       # lo: alt basamağın sınırı; üstünde olmayan köşe üst basamaktadır
        for q in shapely.constrained_delaunay_triangles(g).geoms:
            c = []
            for x, y in list(q.exterior.coords)[:3]:
                z = zi if lo is None else (zo if lo.distance(Point(x, y)) < 1e-4 else zi); k = (round(x, 1), round(y, 1), round(z, 2))
                if k not in vi: vi[k] = len(V) // 3; V.extend(k)
                c.append(vi[k])
            if len(set(c)) == 3: I.extend(c)
    for a, b, z0, z1 in ((L[0], L[1], 0, .34), (L[1], L[2], .34, .67), (L[2], L[3], .67, 1)):
        if a.is_empty: break
        r = a.difference(b)
        for g in getattr(r, 'geoms', [r]):
            if g.geom_type == 'Polygon' and g.area > 0.05: tri(g, z0, z1, a.boundary)
    if not L[3].is_empty:
        for g in getattr(L[3], 'geoms', [L[3]]): tri(g, 1, 1, None)
    return {'V': V, 'I': I}
for k, L in CFG.get('roof', {}).items():                          # {id: [{"i": pay, "h": [avlular], "s": 0 = P, 1.. = E}, ...]}
    if k not in Y: continue
    Y[k]['R'] = [roofmesh(([Y[k]['P']] + Y[k]['E'])[q.get('s', 0)], q['i'], q.get('h', []), q.get('o', 0)) for q in L]; Y[k]['H'] = L[0].get('h', [])
# ---------- kubbeli yapılar: medrese (avlu çevresinde hücre kubbeleri), hamam (iki büyük kubbe + küçükler) ----------
def big(g): return max(getattr(g, 'geoms', [g]), key=lambda q: q.area) if not g.is_empty else None
def medrese(P, d):                                                # avlu + revak / hücre kubbeleri
    A = Polygon(P).buffer(0); A1 = big(A.buffer(-1.5, join_style=2).buffer(1.5, join_style=2).intersection(A)); h = big(A1.buffer(-d, join_style=2, mitre_limit=2.5)); hole = []
    if h is not None and h.area > 45: h = big(h.buffer(-1.2, join_style=2).buffer(1.2, join_style=2).simplify(0.4)); hole = [[round(x, 2), round(y, 2)] for x, y in list(h.exterior.coords)[:-1]] if h is not None and h.area > 40 else []
    out = []
    if hole:
        ring = list(big(A1.buffer(-d / 2, join_style=2, mitre_limit=2.5)).simplify(0.3).exterior.coords)[:-1]
        for (x0, y0), (x1, y1) in zip(ring, ring[1:] + ring[:1]):
            L = math.hypot(x1 - x0, y1 - y0); n = max(1, round(L / (d * 0.92)))
            for i in range(n):
                x, y = x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n; r = min(d * 0.41, max(1.2, L / n * 0.45))
                if all(math.hypot(x - a, y - b) > r + c for a, b, c in out) and A.buffer(-r * 0.9).contains(Point(x, y)): out.append((x, y, r))
        c = [(q, i) for i, q in enumerate(out)]; m = min(c, key=lambda q: (abs(q[0][0]) if A.bounds[2] - A.bounds[0] > 1.2 * (A.bounds[3] - A.bounds[1]) else abs(q[0][1])) + 0.01 * q[1])[1]; x, y, r = out[m]; R = max(r, min(r * 1.4, A.exterior.distance(Point(x, y)) - 0.15)); out = [q for i, q in enumerate(out) if i != m and math.hypot(q[0] - x, q[1] - y) > R + q[2] * 0.8] + [(x, y, R)]
    else: out = grid(A, min(d * 0.41, 4), [])
    return hole, [[round(v, 2) for v in q] for q in out]
def grid(A, r, out):                                              # boş kalan yerlere düzgün aralıklı küçük kubbeler
    x0, y0, x1, y1 = A.bounds; B = A.buffer(-r - 0.35); s = 2.35 * r; nx, ny = max(1, int((x1 - x0) / s)), max(1, int((y1 - y0) / s))
    for j in range(ny):
        for i in range(nx):
            x, y = (x0 + x1) / 2 + (i - (nx - 1) / 2) * (x1 - x0) / nx, (y0 + y1) / 2 + (j - (ny - 1) / 2) * (y1 - y0) / ny
            if B.contains(Point(x, y)) and all(math.hypot(x - a, y - b) > r + c + 0.3 for a, b, c in out): out.append((x, y, r))
    return out
def hamam(P):
    A = Polygon(P).buffer(0); x0, y0, x1, y1 = A.bounds; W = y1 - y0; out = []
    for sgn, f, cap in ((-1, 0.36, 7.4), (1, 0.27, 5.2)):
        r = min(W * f, cap)
        while r > 1.8:
            B = big(A.buffer(-r - 0.8))
            if B is not None and B.area > 0.5:
                t = max((Point(x, 0) for x in np.linspace(x0, x1, 80) if B.contains(Point(x, 0))), key=lambda p: sgn * p.x, default=None) or B.representative_point()
                if all(math.hypot(t.x - a, t.y - b) > r + c + 0.6 for a, b, c in out): out.append((t.x, t.y, r)); break
            r -= 0.4
    k = len(out); out = grid(A, min(3, max(1.3, W * 0.07)), out); return [], [[round(v, 2) for v in q] for q in (out if len(out) > k + 3 else grid(A, 1.2, out))]
for q in KUB:
    if q[0] not in Y: continue
    y = Y[q[0]]; H, N = hamam(y['P']) if q[3] == 'h' else medrese(y['P'], q[4]) if q[3] in 'mn' else ([], []) if q[3] == 't' else ([], [[round(v, 2) for v in c] for c in grid(Polygon(y['P']).buffer(0), 3.1, [])]); y['t'] = q[3]; y['s'] = q[4]; y['H'] = H; y['N'] = N
for k in list(Y):
    if k not in PICK: print('  listede yok (yapi.json’da kalıyor):', k)
json.dump(Y, open(YF, 'w'), separators=(',', ':')); print('binalar: çıkarılan %d, yüksekliği değişen %d, yeniden oturtulan %d; yapi.json %d yapı, %d KB' % (nd, ns, nt, len(Y), os.path.getsize(YF) // 1024))

# ---------- eski modellerden parça çıkarma: çokgenin içinde kalan üçgenler (köşe listesi korunur) ----------
for Q in CFG.get('lmcut', []):
    i, j = Q['t']; fn = D + '/lm/lm_%d_%d.bin' % (i, j); dd = open(fn, 'rb').read(); nv, ni = struct.unpack_from('<II', dd, 0); ox, oz = struct.unpack_from('<ff', dd, 8); V = np.frombuffer(dd, '<u2', nv * 3, 16).reshape(-1, 3) * 0.05; o = 16 + nv * 9; o += (-o) % 4
    ty = '<u2' if nv < 65536 else '<u4'; I = np.frombuffer(dd, ty, ni, o).reshape(-1, 3); inside = shapely.contains_xy(Polygon(Q['p']).buffer(Q.get('b', 1.2)), ox + V[:, 0], oz + V[:, 2]) & (V[:, 1] - 60 > Q.get('y', -99)); rm = inside[I].all(1)
    if rm.any():
        I = I[~rm]; open(fn, 'wb').write(struct.pack('<II', nv, I.size) + dd[8:o] + I.astype(ty).tobytes()); ix = json.load(open(D + '/lm/index.json'))
        for e in ix['tiles'] + ix.get('extra', []):
            if e[0] == i and e[1] == j: e[4] = I.size // 3
        json.dump(ix, open(D + '/lm/index.json', 'w'), separators=(',', ':'))
    print('lm_%d_%d: çıkarılan üçgen %d' % (i, j, rm.sum()))

# ---------- kule parçaları: üst üste duran parçalar aynı cephe rengini alır ----------
nu = 0
for rk in meta['regions']:
    if '-' not in rk: continue
    rx, rz = map(int, rk.split('_')); bx, bz = X0 + rx * REG - 200, Z0 + rz * REG - 200; fn = D + '/b_%s.bin' % rk; dd = bytearray(open(fn, 'rb').read()); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; C = []
    for _ in range(cnt):
        n = dd[o]; h, base = struct.unpack_from('<Hh', dd, o + 4); q = np.frombuffer(bytes(dd[o + 8:o + 8 + n * 4]), '<u2').reshape(-1, 2) * 0.04; x, z = bx + q[:, 0].mean(), bz + q[:, 1].mean(); up = base / 10 - float(gr(T, x, z))
        if h >= 580 or up > 12: C.append((x, z, o, h, up))
        o += 8 + n * 4
    for x, z, o, h, up in C:
        if up <= 12: continue
        g = [c for c in C if math.hypot(c[0] - x, c[1] - z) < 14 and c[4] <= 12] or [c for c in C if math.hypot(c[0] - x, c[1] - z) < 14]
        w = dd[max(g, key=lambda c: c[3])[2] + 2]
        if dd[o + 2] != w: dd[o + 2] = w; nu += 1
    if nu: open(fn, 'wb').write(dd)
print('kule parçası: rengi eşlenen', nu)

# ---------- ağaçlar ----------
polys = [Polygon(q).buffer(0).buffer(3) for y in Y.values() for q in y['w'] if len(q) > 2] + [Polygon(q) for q in CLEAR]; tree = shapely.STRtree(polys)
for f in ('trees.bin', 'trees_n.bin'):
    tr = np.fromfile(D + '/' + f, '<f4').reshape(-1, 4).copy(); pts = shapely.points(tr[:, 0], tr[:, 2]); ix = tree.query(pts, predicate='within')[0]; keep = np.ones(len(tr), bool); keep[ix] = False; n0 = len(tr); mv = 0; tr = tr[keep]
    if len(ch):
        g1, g0 = gr(T, tr[:, 0], tr[:, 2]), gr(T00, tr[:, 0], tr[:, 2]); m = (np.abs(g1 - g0) > 0.05) & (np.abs(tr[:, 1] - g1) > 0.05); tr[m, 1] = g1[m]; mv = int(m.sum())
    if len(tr) != n0 or mv: tr.astype('<f4').tofile(D + '/' + f)
    print('%s: çıkarılan %d, zemine oturtulan %d, kalan %d' % (f, n0 - len(tr), mv, len(tr)))
if os.path.exists(D + '/trees_n.bin'):
    tr = np.fromfile(D + '/trees_n.bin', '<f4').reshape(-1, 4); meta['north']['trees'] = [len(tr)]; json.dump(meta, open(D + '/meta.json', 'w'), ensure_ascii=False, separators=(',', ':'))

# ---------- dikilen ağaçlar ----------
frac = lambda v: v - math.floor(v)
def rnd(i, k): return frac(math.sin(i * 12.9898 + k * 78.233) * 43758.5453)
for PL in CFG.get('plant', []):                                   # çokgen içinde 6'dan çok ağaç varsa daha önce dikilmiştir
    fn = D + '/' + PL['file']; tr = np.fromfile(fn, '<f4').reshape(-1, 4); pg = Polygon(PL['poly']); st = PL['step']
    if int(shapely.contains_xy(pg, tr[:, 0], tr[:, 2]).sum()) > 6: continue
    x0, z0, x1, z1 = pg.bounds; out = []; i = 0
    for zz in np.arange(z0, z1, st):
        for xx in np.arange(x0, x1, st):
            i += 1; x, z = xx + rnd(i, 1) * st * 0.7, zz + rnd(i, 2) * st * 0.7; pt = Point(x, z)
            if rnd(i, 3) > PL.get('gap', 0.25) and pg.contains(pt) and not len(tree.query(pt, predicate='within')): out.append((x, float(gr(T, x, z)), z, 0.85 + 0.5 * rnd(i, 4)))
    np.vstack([tr, np.array(out, '<f4').reshape(-1, 4)]).astype('<f4').tofile(fn); print('dikilen ağaç', len(out))

# ---------- etiketler ----------
lf = D + '/labels.json'; L = json.load(open(lf)); n = 0
for a in LAB:
    e = [l for l in L if l[0] == a[0]]
    if not e: L.append(a); n += 1
    elif e[0] != a: e[0][:] = a; n += 1                          # aynı adlı etiketin yeri düzeltilir
if n: json.dump(L, open(lf, 'w'), ensure_ascii=False, separators=(',', ':'))
print('etiket: eklenen / düzeltilen', n)
