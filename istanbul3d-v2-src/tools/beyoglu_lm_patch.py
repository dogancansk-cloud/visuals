# Beyoğlu simge yapıları (src/beyoglu.js) için veri düzeltmeleri (yinelenebilir):
#   - yerine elle model gelen sıradan binalar çıkarılır
#   - yeni gövdelerin içindeki ağaçlar çıkarılır; Galatasaray Lisesi ön bahçesine ve Mevlevihane bahçesine ağaç eklenir
#   - etiketler: Galatasaray Lisesi, Pera Palas, Galata Mevlevihanesi
import json, os, struct, math, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); X0, Z0, REG, STEP, NX, NZ = meta['x0'], meta['z0'], meta['reg'], meta['step'], meta['nx'], meta['nz']
DROP = [(-29.6, -1021.3, 5), (-463.1, -831.8, 4), (-493.3, -42.9, 4), (-465.4, -30.4, 4), (-272.9, -1195.3, 4), (938.7, -1539.0, 5), (-277.6, -894.4, 4), (-326.4, -499.1, 4), (456.8, -1468.4, 5)]
# Galatasaray Lisesi, Pera Palas, Osmanlı Bankası (iki blok), Pera House, Alman Konsolosluğu, Odakule, Mevlevihane semahanesi, Taksim Maksemi + hazne
nd = 0; foot = []
for rk in meta['regions']:
    rx, rz = map(int, rk.split('_')); bx, bz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if not any(bx - 50 < x < bx + REG + 450 and bz - 50 < z < bz + REG + 450 for x, z, r in DROP): continue
    fn = D + '/b_%s.bin' % rk; dd = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; recs = []; ch = False
    for _ in range(cnt):
        n = dd[o]; rec = dd[o:o + 8 + n * 4]; o += 8 + n * 4; q = np.frombuffer(rec, '<u2', n * 2, 8).reshape(-1, 2); mx, mz = bx + q[:, 0].mean() * 0.04, bz + q[:, 1].mean() * 0.04
        if any(math.hypot(mx - x, mz - z) < r for x, z, r in DROP): ch = True; nd += 1; continue
        recs.append(rec); foot.append((bx + q[:, 0] * 0.04, bz + q[:, 1] * 0.04))
    if ch: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('sıradan binalar: çıkarılan', nd)

def in_rect(x, z, ox, oz, ux, uz, u0, u1, v0, v1):
    dx, dz = np.asarray(x) - ox, np.asarray(z) - oz; u = dx * ux + dz * uz; v = -dx * uz + dz * ux; return (u > u0) & (u < u1) & (v > v0) & (v < v1)
tr = np.frombuffer(open(D + '/trees.bin', 'rb').read(), dtype=np.float32).reshape(-1, 4).copy(); X, Z = tr[:, 0], tr[:, 2]
drop = in_rect(X, Z, -18.9, -1023.0, 0.7102, 0.704, -47, 47, -52, 52) | in_rect(X, Z, -18.9, -1023.0, 0.7102, 0.704, -139, -133, -45, 60) | in_rect(X, Z, -282.2, -894.0, 0.9351, 0.3543, -29, 29, -10, 10)
drop |= in_rect(X, Z, -464.7, -834.0, 0.8526, 0.5225, -15, 15, -24, 24) | in_rect(X, Z, -478.9, -39.5, 0.913, 0.407, -31, 31, -16, 16) | in_rect(X, Z, -272.9, -1195.3, 0.4772, 0.8788, -27, 27, -20, 20)
drop |= in_rect(X, Z, 939.3, -1539.8, -0.9045, 0.4266, -33, 33, -53, 52) | in_rect(X, Z, -326.6, -499.2, 0.9382, 0.3461, -13, 13, -17, 19) | in_rect(X, Z, 454.7, -1482.5, -0.0654, 0.9979, -49, 49, -11, 11)
tr = tr[~drop]; print('ağaçlar: çıkarılan', int(drop.sum()))
T = np.frombuffer(open(D + '/terrain.bin', 'rb').read(), dtype=np.int16).reshape(NZ, NX)
def ground(x, z):
    fx = (x - X0) / STEP; fz = (z - Z0) / STEP; i = min(max(int(fx), 0), NX - 2); j = min(max(int(fz), 0), NZ - 2); a = fx - i; b = fz - j
    p, q, r, s = T[j, i] / 10, T[j, i + 1] / 10, T[j + 1, i] / 10, T[j + 1, i + 1] / 10
    return p + (q - p) * a + (r - p) * b if a + b <= 1 else s + (r - s) * (1 - a) + (q - s) * (1 - b)
def in_any(x, z, pad=2.5):
    for xs, zs in foot:
        if xs.min() - pad < x < xs.max() + pad and zs.min() - pad < z < zs.max() + pad: return True
    return False
frac = lambda v: v - math.floor(v); rnd = lambda i, k: frac(math.sin(i * 12.9898 + k * 78.233) * 43758.5453)
def plant(ox, oz, ux, uz, u0, u1, v0, v1, step, skip, tag):
    X, Z = tr[:, 0], tr[:, 2]
    if int(in_rect(X, Z, ox, oz, ux, uz, u0, u1, v0, v1).sum()) >= 8: return []          # daha önce dikilmiş
    out = []; i = 0; u = u0
    while u <= u1:
        v = v0
        while v <= v1:
            i += 1; uu = u + (rnd(i, 1) - 0.5) * step * 0.5; vv = v + (rnd(i, 2) - 0.5) * step * 0.5; x = ox + ux * uu - uz * vv; z = oz + uz * uu + ux * vv
            if not skip(uu, vv) and not in_any(x, z) and rnd(i, 3) > 0.15: out.append((x, ground(x, z), z, 0.85 + 0.5 * rnd(i, 4)))
            v += step
        u += step
    print('ağaçlar: %s bahçesine eklenen %d' % (tag, len(out))); return out
new = plant(-18.9, -1023.0, 0.7102, 0.704, -128, -50, -28, 48, 9.5, lambda u, v: abs(v - 7.85) < 6.5, 'Galatasaray Lisesi')        # ortadaki yol açık kalır
new += plant(-326.6, -499.2, 0.9382, 0.3461, -42, 40, -42, 44, 10, lambda u, v: abs(u) < 14 and -18 < v < 22, 'Mevlevihane')
if new: tr = np.vstack([tr, np.array(new, dtype=np.float32)])
open(D + '/trees.bin', 'wb').write(tr.astype(np.float32).tobytes())

lf = D + '/labels.json'; L = json.load(open(lf)); n = 0
for a in [['Galatasaray Lisesi', -19, -1023, 0], ['Pera Palas', -465, -834, 0], ['Galata Mevlevihanesi', -327, -499, 0]]:
    if not any(l[0] == a[0] for l in L): L.append(a); n += 1
if n: json.dump(L, open(lf, 'w'), ensure_ascii=False, separators=(',', ':'))
print('etiket: eklenen', n)
