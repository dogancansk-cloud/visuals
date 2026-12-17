# Selimiye Kışlası elle modellendi (istanbul3d-v2/src/selimiye.js). Bu araç veriyi ona göre düzeltir:
#   1) arazi: kışlanın oturduğu alan (taban alanı + 15 m) avlu kotuna (36 m) düzlenir, 40 m içinde doğal araziye yumuşakça bağlanır.
#      İlk çalıştırmada bölgenin özgün arazisi selimiye_terrain0.json'a saklanır; sonraki çalıştırmalar hep ondan hesaplar (yinelenebilir).
#   2) sıradan binalar: zemini değişenlerin taban yüksekliği yeniden hesaplanır; kanatların içine düşen varsa çıkarılır
#   3) ağaçlar: kanatların ve kulelerin içindekiler çıkarılır; zemini değişenler yeni zemine oturtulur
#   4) simge yapı karosu (9,5): eski, yanlış yöne bakan kışla modeli çıkarılır
#   5) etiket: "Selimiye Kışlası" yeni merkeze taşınır
# Ölçüler selimiye.js içindeki SELIM ile aynı olmalı.   Kullanım: python3 selimiye_patch.py   (DATA=... ile başka veri klasörü)
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); NX, NZ, STEP, X0, Z0, REG = meta['nx'], meta['nz'], meta['step'], meta['x0'], meta['z0'], meta['reg']
O = np.array([3092.0, 1687.3]); U = np.array([0.87036, 0.49242]); V = np.array([-U[1], U[0]]); Y0 = 36.0; L2, W2, TH = 133.5, 94.0, 21.0
PAD, BLEND = 15.0, 40.0
def uv(x, z): dx, dz = np.asarray(x) - O[0], np.asarray(z) - O[1]; return dx * U[0] + dz * U[1], dx * V[0] + dz * V[1]
def dist_out(u, v, a, b): return np.hypot(np.maximum(np.abs(u) - a, 0), np.maximum(np.abs(v) - b, 0))      # dikdörtgenin dışına uzaklık (içeride 0)

T = np.frombuffer(open(D + '/terrain.bin', 'rb').read(), dtype=np.int16).reshape(NZ, NX).copy(); T_old = T.copy()
def ground(G, x, z):
    fx = (np.asarray(x) - X0) / STEP; fz = (np.asarray(z) - Z0) / STEP
    i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NZ - 2); a = np.clip(fx - i, 0, 1); b = np.clip(fz - j, 0, 1)
    p, q, r, s = G[j, i] / 10, G[j, i + 1] / 10, G[j + 1, i] / 10, G[j + 1, i + 1] / 10
    return np.where(a + b <= 1, p + (q - p) * a + (r - p) * b, s + (r - s) * (1 - a) + (q - s) * (1 - b))

# 1) arazi
R = np.hypot(L2, W2) + PAD + BLEND + 2 * STEP
i0, i1 = int((O[0] - R - X0) // STEP), int((O[0] + R - X0) // STEP) + 1; j0, j1 = int((O[1] - R - Z0) // STEP), int((O[1] + R - Z0) // STEP) + 1
keep = HERE + '/selimiye_terrain0.json'
if os.path.exists(keep):
    k0 = json.load(open(keep)); assert (k0['i0'], k0['j0']) == (i0, j0); nat = np.array(k0['h'], dtype=np.int16)
else:
    nat = T[j0:j1 + 1, i0:i1 + 1].copy(); json.dump({'i0': i0, 'j0': j0, 'h': nat.tolist()}, open(keep, 'w'), separators=(',', ':'))
xs, zs = np.meshgrid(X0 + np.arange(i0, i1 + 1) * STEP, Z0 + np.arange(j0, j1 + 1) * STEP); u, v = uv(xs, zs)
d = dist_out(u, v, L2 + 2, W2 + 2); k = np.clip((d - PAD) / BLEND, 0, 1); w = 1 - k * k * (3 - 2 * k)
new = np.round(nat * (1 - w) + Y0 * 10 * w).astype(np.int16)
ins = dist_out(u, v, L2, W2) == 0
print('arazi: taban alanında doğal zemin %.1f–%.1f m (ort. %.1f), avlu kotu %.1f; değişen düğüm %d, en büyük kazı %.1f m, en büyük dolgu %.1f m' % (
    nat[ins].min() / 10, nat[ins].max() / 10, nat[ins].mean() / 10, Y0, int((new != T[j0:j1 + 1, i0:i1 + 1]).sum()), (nat - new).max() / 10, (new - nat).max() / 10))
T[j0:j1 + 1, i0:i1 + 1] = new; open(D + '/terrain.bin', 'wb').write(T.tobytes())

# 2) sıradan binalar (build_data.py ile aynı kural: taban = köşelerdeki en alçak zemin; yükseklik = gövde + eğim payı)
nb = 0; nd = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if abs(ox + 200 + REG / 2 - O[0]) > REG / 2 + R + 200 or abs(oz + 200 + REG / 2 - O[1]) > REG / 2 + R + 200: continue
    fn = D + '/b_%s.bin' % key; dd = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; ch = False; recs = []
    for _ in range(cnt):
        nv, flags, wall, roof, h, base = struct.unpack_from('<BBBBHh', dd, o); rec = bytearray(dd[o:o + 8 + nv * 4]); o += 8 + nv * 4
        q = np.frombuffer(rec, '<u2', nv * 2, 8).reshape(-1, 2); bx, bz = ox + q[:, 0] * 0.04, oz + q[:, 1] * 0.04
        cu, cv = uv(bx.mean(), bz.mean())
        if dist_out(cu, cv, L2 + 2, W2 + 2) == 0 and dist_out(cu, cv, L2 - TH - 2, W2 - TH - 2) > 0: ch = True; nd += 1; continue
        g0, g1 = ground(T_old, bx, bz), ground(T, bx, bz)
        if np.abs(g0 - g1).max() > 0.05:
            body = h / 10 - (g0.max() - g0.min()); nh = body + (g1.max() - g1.min())
            struct.pack_into('<Hh', rec, 4, int(round(max(3, nh) * 10)), int(round(g1.min() * 10))); ch = True; nb += 1
        recs.append(bytes(rec))
    if ch: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('binalar: tabanı güncellenen', nb, 'çıkarılan', nd)

# 3) ağaçlar
tr = np.frombuffer(open(D + '/trees.bin', 'rb').read(), dtype=np.float32).reshape(-1, 4).copy()
u, v = uv(tr[:, 0], tr[:, 2])
drop = ((dist_out(u, v, L2 + 4, W2 + 4) == 0) & (dist_out(u, v, L2 - TH - 2.5, W2 - TH - 2.5) > 0)) | ((np.abs(u) < 20) & (v > W2) & (v < W2 + 10))
tr = tr[~drop]
g_old, g_new = ground(T_old, tr[:, 0], tr[:, 2]), ground(T, tr[:, 0], tr[:, 2])
mv = np.abs(g_old - g_new) > 0.02; tr[mv, 1] = g_new[mv].astype(np.float32)
open(D + '/trees.bin', 'wb').write(tr.astype(np.float32).tobytes())
print('ağaçlar: çıkarılan', int(drop.sum()), 'yeniden oturtulan', int(mv.sum()), 'kalan', len(tr))

# 4) simge yapı karosu: eski kışla modeli (eksenlere paralel duran dikdörtgen)
LM = D + '/lm'; ix = json.load(open(LM + '/index.json')); out = []; cut = 0
for i, j, mx, mz, nt in ix['tiles']:
    fn = LM + '/lm_%d_%d.bin' % (i, j)
    if (i, j) != (9, 5): out.append([i, j, mx, mz, nt]); continue
    dd = open(fn, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', dd, 0)
    o = 16; pos = np.frombuffer(dd, '<u2', nv * 3, o).reshape(-1, 3); o += nv * 6; col = np.frombuffer(dd, np.uint8, nv * 3, o).reshape(-1, 3); o += nv * 3; o += (-o) % 4
    idx = np.frombuffer(dd, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3)
    x = pos[:, 0] * 0.05 + ox; z = pos[:, 2] * 0.05 + oz; cx = x[idx].mean(1); cz = z[idx].mean(1)
    rm = (cx > 2965) & (cx < 3230) & (cz > 1580) & (cz < 1895)
    if not rm.any(): out.append([i, j, mx, mz, nt]); continue
    cut += int(rm.sum()); idx = idx[~rm]
    if not len(idx): os.remove(fn); continue
    used, inv = np.unique(idx.reshape(-1), return_inverse=True); p2 = pos[used]; c2 = col[used]; n2 = len(used)
    b = struct.pack('<IIff', n2, len(inv), ox, oz) + p2.astype('<u2').tobytes() + c2.tobytes(); b += b'\0' * ((-len(b)) % 4) + (inv.astype('<u2') if n2 < 65536 else inv.astype('<u4')).tobytes()
    open(fn, 'wb').write(b); out.append([i, j, round(float(x[idx].mean()), 0), round(float(z[idx].mean()), 0), len(idx)])
ix['tiles'] = out; json.dump(ix, open(LM + '/index.json', 'w'), separators=(',', ':'))
print('simge yapılar: çıkarılan üçgen', cut)

# 5) etiket
lf = D + '/labels.json'; L = json.load(open(lf)); n = 0
for l in L:
    if l[0] == 'Selimiye Kışlası' and (l[1], l[2]) != (3092, 1687): l[1], l[2] = 3092, 1687; n += 1
if n: json.dump(L, open(lf, 'w'), ensure_ascii=False, separators=(',', ':'))
print('etiket: taşınan', n)
