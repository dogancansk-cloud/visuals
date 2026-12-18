# Kariye (Chora): sitedeki "Kariye · Yapı evreleri" sayfasının (test/kariye_3d.html) dış görünüm modeli haritaya aktarılır.
#   1) node kariye_dump.mjs dump   → kariye_dump.json (sayfa başsız tarayıcıda açılır, son evre "1945–2024" seçilir, sahnedeki ağlar dökülür;
#      yerel sunucu gerekir: depo kökünde  python3 -m http.server 8765)
#   2) python3 kariye_bake.py [kariye_dump.json]   → data/lm/lm_950_0.bin (+ index.json "extra"), eski Kariye modeli lm_496_499 içinden çıkarılır
# Yer ve yön eski modelin taban alanından: merkez (-3354,9; -850,6), apsis yönü doğunun 13,5° güneyi. Model metre ölçeğinde, döndürülüp taşınır.
# Ağır parçalar (kubbeler) 0,4 m'lik köşe kümeleme ile sadeleştirilir. Batıdaki avlu kotu 59,2 m; doğuya düşen arazi için taban alanı
# boyunca aşağı inen taş kaide eklenir. Yinelenebilir.
import json, os, struct, sys, math, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data'); LM = D + '/lm'
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'kariye_dump.json')
TH = math.radians(13.5); UX, UZ = math.cos(TH), math.sin(TH); C = (-3354.9, -850.6); MC = (1.35, 0.1); Y0 = 59.2; TILE = (950, 0)
d = json.load(open(SRC)); P = []; K = []
for m in d['meshes']:
    if m['type'] == 'PlaneGeometry' or m['bb'][3] - m['bb'][0] > 100: continue          # zemin düzlemi
    p = np.array(m['pos'], np.float32).reshape(-1, 3); idx = np.array(m['index'], np.int64).reshape(-1, 3) if m['index'] else np.arange(len(p)).reshape(-1, 3)
    col = m.get('mapcol') if isinstance(m.get('mapcol'), list) else [int(m['col'][i:i + 2], 16) for i in (0, 2, 4)]
    # aynı yükseklikte üst üste binen farklı renkli yatay yüzler (duvar üstü + korniş üstü) haritada titreşiyordu:
    # renge göre küçük bir yükseklik payı verilir (kurşun ve süsleme en üstte, taş korniş ortada, tuğla altta)
    lift = {'8c98a8': 0.10, 'e6c28a': 0.10, 'efe6d4': 0.05}.get(m['col'], 0.0)
    if lift and len(idx) <= 500:
        tr_ = p[idx]; nn = np.cross(tr_[:, 1] - tr_[:, 0], tr_[:, 2] - tr_[:, 0]); upf = nn[:, 1] > 0.97 * (np.linalg.norm(nn, axis=1) + 1e-12)
        if upf.any():
            base = len(p); v = idx[upf].reshape(-1); p = np.concatenate([p, p[v] + np.array([0, lift, 0], np.float32)]); idx = idx.copy(); idx[upf] = (base + np.arange(len(v))).reshape(-1, 3)
    g = 0.4 if len(idx) > 500 else 0.0
    if g:
        q = np.round(p / g).astype(np.int64); u, inv = np.unique(q, axis=0, return_inverse=True); inv = inv.reshape(-1); pc = np.zeros((len(u), 3)); cnt = np.bincount(inv, minlength=len(u))
        for k in range(3): pc[:, k] = np.bincount(inv, weights=p[:, k], minlength=len(u)) / cnt
    else: pc = p.astype(np.float64); inv = np.arange(len(p))
    t = inv[idx]; ok = (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2]); t = t[ok]
    _, first = np.unique(np.sort(t, axis=1), axis=0, return_index=True); t = t[np.sort(first)]
    tri = pc[t]; n = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); t = t[np.linalg.norm(n, axis=1) > 1e-6]
    P.append(pc[t].reshape(-1, 3)); K.append(np.tile(np.array(col, np.uint8), (len(t) * 3, 1)))
P = np.concatenate(P); K = np.concatenate(K)
# taş kaide: zemine yakın köşelerin dışbükey zarfı, aşağı doğru
low = P[P[:, 1] < 1.0][:, [0, 2]]
def hull(pts):
    pts = sorted(set(map(tuple, np.round(pts, 2)))); cr = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); lo = []; up = []
    for p in pts:
        while len(lo) >= 2 and cr(lo[-2], lo[-1], p) <= 0: lo.pop()
        lo.append(p)
    for p in reversed(pts):
        while len(up) >= 2 and cr(up[-2], up[-1], p) <= 0: up.pop()
        up.append(p)
    return lo[:-1] + up[:-1]
H = hull(low); SK = []; yb, yt = -7.0, 0.03; hc = np.mean(H, axis=0)
for i in range(len(H)):
    a, b = H[i], H[(i + 1) % len(H)]; SK += [[a[0], yb, a[1]], [b[0], yb, b[1]], [b[0], yt, b[1]], [a[0], yb, a[1]], [b[0], yt, b[1]], [a[0], yt, a[1]]]
    SK += [[hc[0], yt, hc[1]], [a[0], yt, a[1]], [b[0], yt, b[1]]]
SK = np.array(SK); P = np.concatenate([P, SK]); K = np.concatenate([K, np.tile(np.array([191, 166, 131], np.uint8), (len(SK), 1))])
# dünyaya taşı
mx, my, mz = P[:, 0] - MC[0], P[:, 1], P[:, 2] - MC[1]; X = C[0] + UX * mx - UZ * mz; Z = C[1] + UZ * mx + UX * mz; Y = Y0 + my
ox, oz = math.floor(X.min()) - 1.0, math.floor(Z.min()) - 1.0
pos = np.stack([np.round((X - ox) / 0.05), np.round((Y + 60) / 0.05), np.round((Z - oz) / 0.05)], 1).astype(np.int64); assert pos.min() >= 0 and pos.max() < 65536
key = np.concatenate([pos, K.astype(np.int64)], 1); u, inv = np.unique(key, axis=0, return_inverse=True); inv = inv.reshape(-1); nv = len(u)
b = struct.pack('<IIff', nv, len(inv), ox, oz) + u[:, :3].astype('<u2').tobytes() + u[:, 3:].astype(np.uint8).tobytes(); b += b'\0' * ((-len(b)) % 4) + (inv.astype('<u2') if nv < 65536 else inv.astype('<u4')).tobytes()
open(LM + '/lm_%d_%d.bin' % TILE, 'wb').write(b); ntri = len(inv) // 3; print('Kariye: üçgen', ntri, 'köşe', nv, 'boyut', round(len(b) / 1024), 'KB')
# eski model + dizin
ix = json.load(open(LM + '/index.json')); cut = 0; ex = []
for e in ix.get('extra', []):
    i, j = e[0], e[1]
    if (i, j) == TILE: continue
    if (i, j) != (496, 499): ex.append(e); continue
    fn = LM + '/lm_%d_%d.bin' % (i, j); dd = open(fn, 'rb').read(); n0, ni, o0x, o0z = struct.unpack_from('<IIff', dd, 0)
    o = 16; ps = np.frombuffer(dd, '<u2', n0 * 3, o).reshape(-1, 3); o += n0 * 6; cl = np.frombuffer(dd, np.uint8, n0 * 3, o).reshape(-1, 3); o += n0 * 3; o += (-o) % 4
    idx = np.frombuffer(dd, '<u2' if n0 < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3); x = ps[:, 0] * 0.05 + o0x; z = ps[:, 2] * 0.05 + o0z
    rm = np.hypot(x[idx].mean(1) - C[0], z[idx].mean(1) - C[1]) < 34
    if not rm.any(): ex.append(e); continue
    cut = int(rm.sum()); idx = idx[~rm]
    if not len(idx): os.remove(fn); continue
    used, iv = np.unique(idx.reshape(-1), return_inverse=True); p2 = ps[used]; c2 = cl[used]; n2 = len(used)
    bb = struct.pack('<IIff', n2, len(iv), o0x, o0z) + p2.astype('<u2').tobytes() + c2.tobytes(); bb += b'\0' * ((-len(bb)) % 4) + (iv.astype('<u2') if n2 < 65536 else iv.astype('<u4')).tobytes()
    open(fn, 'wb').write(bb); ex.append([i, j, round(float(x[idx].mean()), 0), round(float(z[idx].mean()), 0), len(idx)])
ex.append([TILE[0], TILE[1], round(C[0]), round(C[1]), ntri]); ix['extra'] = ex; json.dump(ix, open(LM + '/index.json', 'w'), separators=(',', ':'))
print('eski Kariye modeli: çıkarılan üçgen', cut)
# ağaçlar: kilisenin içinde kalanlar
tr = np.frombuffer(open(D + '/trees.bin', 'rb').read(), dtype=np.float32).reshape(-1, 4); dx, dz = tr[:, 0] - C[0], tr[:, 2] - C[1]
u_ = dx * UX + dz * UZ + MC[0]; v_ = -dx * UZ + dz * UX + MC[1]; drop = (u_ > -16.5) & (u_ < 19) & (v_ > -15.5) & (v_ < 15.5)
if drop.any(): open(D + '/trees.bin', 'wb').write(tr[~drop].astype(np.float32).tobytes())
print('ağaçlar: çıkarılan', int(drop.sum()))
