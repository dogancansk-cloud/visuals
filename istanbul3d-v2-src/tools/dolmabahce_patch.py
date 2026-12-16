# Dolmabahçe Sarayı elle modellendi (istanbul3d-v2/src/dolmabahce.js). Bu araç veriyi ona göre düzeltir:
#   1) arazi: saray alanı 1,6 m'ye düzlenir (kıyıdaki yapay rampa yerine düz dolgu alanı)
#   2) sıradan binalar: zemini değişenlerin taban yüksekliği yeniden hesaplanır
#   3) ağaçlar: yapıların, yolların, havuzların ve rıhtımın içindekiler çıkarılır; kalanlar yeni zemine oturtulur
#   4) simge yapı karoları: eski pişirilmiş saray, platform çizgisi, Yeni Daire, İç Hazine ve saat kulesi çıkarılır
# Kullanım:  node -e "import('../../istanbul3d-v2/src/dolmabahce.js').then(m=>console.log(JSON.stringify(m.dolmaPlan())))" > dolmabahce_plan.json
#            python3 dolmabahce_patch.py          (yinelenebilir: ikinci kez çalıştırmak bir şey değiştirmez)
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); NX, NZ, STEP, X0, Z0, REG = meta['nx'], meta['nz'], meta['step'], meta['x0'], meta['z0'], meta['reg']
plan = json.load(open(HERE + '/dolmabahce_plan.json'))
O = np.array([1809.6, -1726.5]); U = np.array([0.93598128, -0.35204978]); V = np.array([-U[1], U[0]]); Y0 = 1.9; FLAT = 16
def uv(x, z): dx, dz = np.asarray(x) - O[0], np.asarray(z) - O[1]; return dx * U[0] + dz * U[1], dx * V[0] + dz * V[1]
def inr(u, v, r): return (u >= r[0]) & (u <= r[1]) & (v >= r[2]) & (v <= r[3])
FZ = [[-165, 165, -40, 57], [95, 165, -118, -40], [-60, 95, -100, -40]]          # düzlenecek alan (u0,u1,v0,v1)

T = np.frombuffer(open(D + '/terrain.bin', 'rb').read(), dtype=np.int16).reshape(NZ, NX).copy(); T_old = T.copy()
def ground(G, x, z):
    fx = (np.asarray(x) - X0) / STEP; fz = (np.asarray(z) - Z0) / STEP
    i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NZ - 2); a = np.clip(fx - i, 0, 1); b = np.clip(fz - j, 0, 1)
    p, q, r, s = G[j, i] / 10, G[j, i + 1] / 10, G[j + 1, i] / 10, G[j + 1, i + 1] / 10
    return np.where(a + b <= 1, p + (q - p) * a + (r - p) * b, s + (r - s) * (1 - a) + (q - s) * (1 - b))

# 1) arazi: düzlenecek alana değen her hücrenin dört köşesi en çok 1,6 m
k = np.linspace(0, 1, 7); n = 0
for j in range(NZ - 1):
    for i in range(NX - 1):
        cx, cz = X0 + (i + 0.5) * STEP, Z0 + (j + 0.5) * STEP; cu, cv = uv(cx, cz)
        if not (-230 < cu < 230 and -190 < cv < 120): continue
        xs, zs = np.meshgrid(X0 + (i + k) * STEP, Z0 + (j + k) * STEP); u, v = uv(xs, zs)
        if any(inr(u, v, r).any() for r in FZ):
            blk = T[j:j + 2, i:i + 2]; n += int((blk > FLAT).sum()); blk[blk > FLAT] = FLAT
open(D + '/terrain.bin', 'wb').write(T.tobytes()); print('arazi: alçaltılan düğüm', n)

# 2) sıradan binalar: taban = köşelerdeki en alçak zemin; yükseklik = bina yüksekliği + eğim payı (build_data.py ile aynı kural).
#    Saat kulesinin yerindeki kutu bina çıkarılır (kule elle modellendi).
nb = 0; nd = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    fn = D + '/b_%s.bin' % key; d = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', d, 0)[0]; o = 4; ch = False; recs = []
    for _ in range(cnt):
        nv, flags, wall, roof, h, base = struct.unpack_from('<BBBBHh', d, o); rec = bytearray(d[o:o + 8 + nv * 4]); o += 8 + nv * 4
        q = np.frombuffer(rec, '<u2', nv * 2, 8).reshape(-1, 2); xs, zs = ox + q[:, 0] * 0.04, oz + q[:, 1] * 0.04
        if np.hypot(xs.mean() - 1458.2, zs.mean() + 1565.5) < 9: ch = True; nd += 1; continue
        g0, g1 = ground(T_old, xs, zs), ground(T, xs, zs)
        if np.abs(g0 - g1).max() > 0.05:
            body = h / 10 - (g0.max() - g0.min()); nh = body + (g1.max() - g1.min())
            struct.pack_into('<Hh', rec, 4, int(round(max(3, nh) * 10)), int(round(g1.min() * 10))); ch = True; nb += 1
        recs.append(bytes(rec))
    if ch: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('binalar: tabanı güncellenen', nb, 'çıkarılan', nd)

# 3) ağaçlar
tr = np.frombuffer(open(D + '/trees.bin', 'rb').read(), dtype=np.float32).reshape(-1, 4).copy()
u, v = uv(tr[:, 0], tr[:, 2]); drop = np.zeros(len(tr), bool)
for r in plan['clear']: drop |= inr(u, v, r)
cu, cv = tr[:, 0] - 1458.2, tr[:, 2] + 1565.5; drop |= np.hypot(cu, cv) < 8                                     # saat kulesi
tr = tr[~drop]; u, v = uv(tr[:, 0], tr[:, 2])
g_old, g_new = ground(T_old, tr[:, 0], tr[:, 2]), ground(T, tr[:, 0], tr[:, 2])
mv = np.abs(g_old - g_new) > 0.02; tr[mv, 1] = g_new[mv].astype(np.float32)
on = inr(u, v, plan['lawn']); tr[on, 1] = np.maximum(tr[on, 1], Y0 + 0.1)                                         # ön bahçedeki ağaçlar çimin üstünde
open(D + '/trees.bin', 'wb').write(tr.astype(np.float32).tobytes())
print('ağaçlar: çıkarılan', int(drop.sum()), 'yeniden oturtulan', int(mv.sum()), 'kalan', len(tr))

# 4) simge yapı karoları
LM = D + '/lm'; ix = json.load(open(LM + '/index.json')); out = []; cut = 0
for i, j, mx, mz, nt in ix['tiles']:
    fn = LM + '/lm_%d_%d.bin' % (i, j); d = open(fn, 'rb').read()
    nv, ni, ox, oz = struct.unpack_from('<IIff', d, 0)
    if (i, j) not in ((7, 1), (7, 2), (8, 1), (8, 2)): out.append([i, j, mx, mz, nt]); continue
    o = 16; pos = np.frombuffer(d, '<u2', nv * 3, o).reshape(-1, 3); o += nv * 6; col = np.frombuffer(d, np.uint8, nv * 3, o).reshape(-1, 3); o += nv * 3; o += (-o) % 4
    idx = np.frombuffer(d, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3)
    x = pos[:, 0] * 0.05 + ox; z = pos[:, 2] * 0.05 + oz; cx = x[idx].mean(1); cz = z[idx].mean(1); u, v = uv(cx, cz)
    rm = inr(u, v, [-170, 185, -135, 62]) | inr(u, v, [25, 66, -153, -135]) | (np.hypot(cx - 1458.2, cz + 1565.5) < 9)
    if not rm.any(): out.append([i, j, mx, mz, nt]); continue
    cut += int(rm.sum()); idx = idx[~rm]
    if not len(idx): os.remove(fn); continue
    used, inv = np.unique(idx.reshape(-1), return_inverse=True); p2 = pos[used]; c2 = col[used]; n2 = len(used)
    b = struct.pack('<IIff', n2, len(inv), ox, oz) + p2.astype('<u2').tobytes() + c2.tobytes(); b += b'\0' * ((-len(b)) % 4) + (inv.astype('<u2') if n2 < 65536 else inv.astype('<u4')).tobytes()
    open(fn, 'wb').write(b); out.append([i, j, round(float(x[idx].mean()), 0), round(float(z[idx].mean()), 0), len(idx)])
ix['tiles'] = out; json.dump(ix, open(LM + '/index.json', 'w'), separators=(',', ':'))
print('simge yapılar: çıkarılan üçgen', cut)
