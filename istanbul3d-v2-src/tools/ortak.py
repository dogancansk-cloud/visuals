# Araçların ortak okuyucuları: arazi, sıradan binalar, yollar, deniz, altyapı verisi (raw-altyapi/altyapi.json.xz: köprü / tünel işaretli yollar, raylar, iskeleler).
import json, os, re, glob, struct, lzma, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); X0, Z0, W, REG, ST, NX = meta['x0'], meta['z0'], meta['w'], meta['reg'], meta['step'], meta['nx']
NN, TZ0 = meta['north']['nz'], meta['north']['z0']; NZ = meta['nz'] + NN; Z1 = Z0 + meta['d']; X1 = X0 + W
_T = np.vstack([np.frombuffer(open(D + '/terrain_n.bin', 'rb').read(), '<i2').reshape(-1, NX)[:NN], np.frombuffer(open(D + '/terrain.bin', 'rb').read(), '<i2').reshape(-1, NX)])
H = np.where(_T == -29, 11, _T) / 10.0
def zemin(x, z):                         # istemcideki ground() ile aynı
    fx = (np.asarray(x, float) - X0) / ST; fz = (np.asarray(z, float) - TZ0) / ST; i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NZ - 2); u = np.clip(fx - i, 0, 1); v = np.clip(fz - j, 0, 1)
    a, b, c, d = H[j, i], H[j, i + 1], H[j + 1, i], H[j + 1, i + 1]; return np.where(u + v <= 1, a + (b - a) * u + (c - a) * v, d + (c - d) * (1 - u) + (b - d) * (1 - v))
def cift(p): return [(p[i], p[i + 1]) for i in range(0, len(p), 2)]
def deniz():
    from shapely.geometry import Polygon
    from shapely.ops import unary_union
    return unary_union([Polygon(cift(r[0]), [cift(h) for h in r[1:]]).buffer(0) for r in meta['sea']])
def bolge(k): return map(int, k.split('_'))
def yol_oku(k):
    """bölge dosyası -> [(sınıf, genişlik baytı, n×2 dünya koordinatı)]"""
    rx, rz = bolge(k); d = open(D + f'/r_{k}.bin', 'rb').read(); n = struct.unpack_from('<I', d, 0)[0]; o = 4; bx, bz = X0 + rx * REG - 1000, Z0 + rz * REG - 1000; out = []
    for _ in range(n): c, w, m = struct.unpack_from('<BBB', d, o); o += 3; out.append((c, w, np.frombuffer(d, '<u2', m * 2, o).reshape(-1, 2) * 0.08 + [bx, bz])); o += m * 4
    return out
def yol_yaz(k, L):
    rx, rz = bolge(k); bx, bz = X0 + rx * REG - 1000, Z0 + rz * REG - 1000; b = [struct.pack('<I', len(L))]
    for c, w, P in L: b.append(struct.pack('<BBB', c, w, len(P)) + np.clip(np.round((np.asarray(P) - [bx, bz]) / 0.08), 0, 65535).astype('<u2').tobytes())
    return b''.join(b)
def bina_oku(k):
    rx, rz = bolge(k); d = open(D + f'/b_{k}.bin', 'rb').read(); n = struct.unpack_from('<I', d, 0)[0]; o = 4; bx, bz = X0 + rx * REG - 200, Z0 + rz * REG - 200; out = []
    for _ in range(n):
        nv, fl, w, r, h, b = struct.unpack_from('<BBBBHh', d, o); e = o + 8 + nv * 4; out.append(dict(ham=d[o:e], P=np.frombuffer(d, '<u2', nv * 2, o + 8).reshape(-1, 2) * 0.04 + [bx, bz], fl=fl, w=w, r=r, h=h / 10, b=b / 10)); o = e
    return out
def yaz(f, b):
    p = D + '/' + f
    if os.path.exists(p) and open(p, 'rb').read() == b: return 0
    open(p, 'wb').write(b); return 1
def altyapi(): return json.loads(lzma.open(HERE + '/../raw-altyapi/altyapi.json.xz').read())
