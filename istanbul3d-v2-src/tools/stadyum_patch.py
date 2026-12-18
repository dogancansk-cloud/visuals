# Beşiktaş Stadyumu elle modellendi (istanbul3d-v2/src/stadyum.js). Bu araç veriyi ona göre düzeltir (yinelenebilir):
#   1) sıradan bina olarak duran dolu silindir (b_3_1 içinde, 36 köşeli, 40 m) çıkarılır
#   2) arazi: stadyumun içinde zemin saha kotunun altına (5,0 m) indirilir; yalnız indirir, yamaç dışarıda aynı kalır
#   3) ağaçlar: taban alanının içindekiler çıkarılır; zemini değişenler yeni zemine oturtulur; komşu binaların tabanı güncellenir
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); NX, NZ, STEP, X0, Z0, REG = meta['nx'], meta['nz'], meta['step'], meta['x0'], meta['z0'], meta['reg']
O = np.array([1295.1, -1762.9]); U = np.array([0.6157, 0.788]); V = np.array([-U[1], U[0]]); A, B, N, FLOOR = 107.0, 81.0, 2.7, 5.0
def inside(x, z, grow=0.0):
    dx, dz = np.asarray(x) - O[0], np.asarray(z) - O[1]; u, v = dx * U[0] + dz * U[1], dx * V[0] + dz * V[1]
    return np.abs(u / (A + grow)) ** N + np.abs(v / (B + grow)) ** N <= 1
T = np.frombuffer(open(D + '/terrain.bin', 'rb').read(), dtype=np.int16).reshape(NZ, NX).copy(); T_old = T.copy()
def ground(G, x, z):
    fx = (np.asarray(x) - X0) / STEP; fz = (np.asarray(z) - Z0) / STEP
    i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NZ - 2); a = np.clip(fx - i, 0, 1); b = np.clip(fz - j, 0, 1)
    p, q, r, s = G[j, i] / 10, G[j, i + 1] / 10, G[j + 1, i] / 10, G[j + 1, i + 1] / 10
    return np.where(a + b <= 1, p + (q - p) * a + (r - p) * b, s + (r - s) * (1 - a) + (q - s) * (1 - b))
xs, zs = np.meshgrid(X0 + np.arange(NX) * STEP, Z0 + np.arange(NZ) * STEP); m = inside(xs, zs, -6) & (T > FLOOR * 10)
T[m] = int(FLOOR * 10); open(D + '/terrain.bin', 'wb').write(T.tobytes()); print('arazi: indirilen düğüm', int(m.sum()))
nb = nd = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if abs(ox + 200 + REG / 2 - O[0]) > REG / 2 + 400 or abs(oz + 200 + REG / 2 - O[1]) > REG / 2 + 400: continue
    fn = D + '/b_%s.bin' % key; dd = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; ch = False; recs = []
    for _ in range(cnt):
        nv, flags, wall, roof, h, base = struct.unpack_from('<BBBBHh', dd, o); rec = bytearray(dd[o:o + 8 + nv * 4]); o += 8 + nv * 4
        q = np.frombuffer(rec, '<u2', nv * 2, 8).reshape(-1, 2); bx, bz = ox + q[:, 0] * 0.04, oz + q[:, 1] * 0.04
        if nv > 30 and np.hypot(bx.mean() - O[0], bz.mean() - O[1]) < 12: ch = True; nd += 1; continue
        g0, g1 = ground(T_old, bx, bz), ground(T, bx, bz)
        if np.abs(g0 - g1).max() > 0.05:
            body = h / 10 - (g0.max() - g0.min()); nh = body + (g1.max() - g1.min())
            struct.pack_into('<Hh', rec, 4, int(round(max(3, nh) * 10)), int(round(g1.min() * 10))); ch = True; nb += 1
        recs.append(bytes(rec))
    if ch: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('binalar: çıkarılan', nd, 'tabanı güncellenen', nb)
tr = np.frombuffer(open(D + '/trees.bin', 'rb').read(), dtype=np.float32).reshape(-1, 4).copy(); drop = inside(tr[:, 0], tr[:, 2], 3); tr = tr[~drop]
g_old, g_new = ground(T_old, tr[:, 0], tr[:, 2]), ground(T, tr[:, 0], tr[:, 2]); mv = np.abs(g_old - g_new) > 0.02; tr[mv, 1] = g_new[mv].astype(np.float32)
open(D + '/trees.bin', 'wb').write(tr.astype(np.float32).tobytes()); print('ağaçlar: çıkarılan', int(drop.sum()), 'yeniden oturtulan', int(mv.sum()))
