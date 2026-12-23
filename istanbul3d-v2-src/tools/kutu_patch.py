#!/usr/bin/env python3
# Eski haritadan kalan penceresiz düz kutuları ve kopuk duvar üçgenlerini kaldırır — yinelenebilir. yapi_patch.py'den sonra çalışır.
#   KUTU  : [x, z, kat yüksekliği toplamı]: data/lm karolarındaki düz kutu (en çok 30 üçgen) çıkarılır, yerine aynı tabanda sıradan bina (b_*.bin) konur
#   KOPUK : başka üçgene bağlı olmayan, 60 m²'den büyük dik duvar parçaları (eskiden silinmiş kutulardan kalma) bütün eski karolardan çıkarılır
import json, os, struct, numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from shapely.geometry import MultiPoint, Polygon
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); X0, Z0, REG, STEP, NX, NZ = meta['x0'], meta['z0'], meta['reg'], meta['step'], meta['nx'], meta['nz']; NN, ZN = meta['north']['nz'], meta['north']['z0']
T = np.vstack([np.fromfile(D + '/terrain_n.bin', '<i2').reshape(NN, NX), np.fromfile(D + '/terrain.bin', '<i2').reshape(NZ, NX)]) / 10
gr = lambda x, z: float(T[min(NN + NZ - 1, max(0, round((z - ZN) / STEP))), min(NX - 1, max(0, round((x - X0) / STEP)))])
KUTU = [(2188.2, -2204.3, 15.4), (2198.8, -2201.8, 12.4), (2206.9, -2217.7, 9.3), (2207.0, -2197.7, 15.4), (2227.1, -2201.2, 15.4), (2461.7, -2542.0, 18.6), (2472.9, -2492.4, 18.6)]
# PARCA: silinmiş kutulardan arta kalan, 2–7 üçgenlik duvar ve çatı levhaları (merkezleri; gözle denetlendi)
PARCA = [(-1527, 313), (-412, -224), (-396, -219), (-878, 669), (-665, 834), (-1007, 1521), (-958, 1274), (-955, 1321), (-921, 1308), (-157, -941), (446, -1485), (-2, 1451), (122, 1484), (226, 1696), (234, 1757), (704, 1437),
         (1761, -2230), (2231, -1973), (2259, -2334), (2282, -2359), (3264, -2458), (2946, 1719), (2180, -2205), (2188, -2204), (2208, -2197), (2225, -2217), (2462, -2542), (2473, -2492)]
ix = json.load(open(D + '/lm/index.json')); ALAN = []; n1 = n2 = 0
for t in ix['tiles']:
    fn = f"{D}/lm/lm_{t[0]}_{t[1]}.bin"; d = open(fn, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', d, 0); o = 16
    pos = np.frombuffer(d, '<u2', nv * 3, o).reshape(-1, 3); o += nv * 6; col = np.frombuffer(d, np.uint8, nv * 3, o); o += nv * 3; o += (-o) % 4
    it = '<u2' if nv < 65536 else '<u4'; idx = np.frombuffer(d, it, ni, o).reshape(-1, 3).astype(np.int64)
    V = pos * 0.05 + np.array([ox, -60, oz]); u, inv = np.unique(np.round(V / 0.06).astype(np.int64), axis=0, return_inverse=True); f = inv.reshape(-1)[idx]; n = len(u)
    k, l = connected_components(coo_matrix((np.ones(len(f) * 2), (np.r_[f[:, 0], f[:, 1]], np.r_[f[:, 1], f[:, 2]])), shape=(n, n)), directed=False); lf = l[f[:, 0]]; cnt = np.bincount(lf, minlength=k)
    F = V[idx]; N = np.cross(F[:, 1] - F[:, 0], F[:, 2] - F[:, 0]); A = np.linalg.norm(N, axis=1) / 2; dik = np.abs(N[:, 1]) < 0.05 * (2 * A + 1e-9)
    kop = (cnt[lf] == 1) & (A > 60) & dik & (t[:2] != [1, 7]); sil = kop.copy()          # 1_7: Yedikule surları (parçaları ayrı ayrı durur)
    A2 = np.bincount(lf, weights=A, minlength=k)
    for c in np.where((cnt >= 2) & (cnt <= 7) & (A2 > 90))[0]:
        m = lf == c; q = F[m].reshape(-1, 3); ct = q.mean(0)
        if any(abs(ct[0] - a) < 1.2 and abs(ct[2] - b) < 1.2 for a, b in PARCA) and (np.ptp(q[:, 1]) > 7 and dik[m].all() or np.ptp(q[:, 1]) < 1): sil |= m
    for c in np.where((cnt >= 8) & (cnt <= 30))[0]:
        if not any(abs(F[lf == c][:, :, 0].mean() - b[0]) < 14 and abs(F[lf == c][:, :, 2].mean() - b[1]) < 14 for b in KUTU): continue
        m = lf == c; h = MultiPoint(F[m].reshape(-1, 3)[:, [0, 2]]).convex_hull
        for b in KUTU:
            r = h.minimum_rotated_rectangle
            if np.hypot(h.centroid.x - b[0], h.centroid.y - b[1]) < 5 and h.area > 70 and np.ptp(F[m][:, :, 1]) > 8: sil |= m; ALAN.append((b, r)); break
    if not sil.any(): continue
    n1 += int(kop.sum()); n2 += int((sil & ~kop).sum())
    if os.environ.get('KURU'):
        for i in np.where(kop)[0]: print(t[:2], round(A[i]), np.round(F[i].mean(0)).tolist())
        continue
    kal = idx[~sil]; use, ri = np.unique(kal, return_inverse=True); nv2 = len(use); P2, C2 = pos[use], col.reshape(-1, 3)[use]
    b = struct.pack('<IIff', nv2, ri.size, ox, oz) + P2.astype('<u2').tobytes() + C2.tobytes(); b += b'\0' * ((-len(b)) % 4) + ri.reshape(-1).astype('<u2' if nv2 < 65536 else '<u4').tobytes(); open(fn, 'wb').write(b)
print('kopuk üçgen', n1, '| kutu üçgeni', n2, '| kutu', len(ALAN))
# sıradan bina ekle: kutunun tabanı kadar dikdörtgen; komşuya binen köşe kırpılmaz (komşular bitişik düzende)
ek = 0
for (x, z, h), r in ALAN if not os.environ.get('KURU') else []:
    c = np.array(r.exterior.coords)[:4]; rx, rz = int((x - X0) // REG), int((z - Z0) // REG); fn = f'{D}/b_{rx}_{rz}.bin'; bx, bz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    d = open(fn, 'rb').read(); cn = struct.unpack_from('<I', d, 0)[0]; q = np.round((c - [bx, bz]) / 0.04).astype('<u2'); s = int(x * 7 + z * 3)
    base = min(gr(*p) for p in c); rec = struct.pack('<BBBBHh', 4, (0 if h > 14 else 1) | ((s % 8) << 4), s % 12, [2, 4, 11, 13][s % 4] if h > 14 else s % 6, round((h + max(0, gr(x, z) - base)) * 10), round(base * 10)) + q.tobytes()
    open(fn, 'wb').write(struct.pack('<I', cn + 1) + d[4:] + rec); ek += 1
print('eklenen sıradan bina', ek)
