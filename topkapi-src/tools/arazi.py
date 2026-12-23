# İstanbul 3D v2 haritasının arazisinden (Copernicus DEM) saray çerçevesinde iki ızgara keser: yakın (12,5 m) ve uzak (70 m). Çıktı: topkapi/data/arazi.json
import json, math, os, numpy as np
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); D = K + '/istanbul3d-v2/data'
m = json.load(open(D + '/meta.json')); NX, NZ, ST, X0, Z0 = m['nx'], m['nz'], m['step'], m['x0'], m['z0']; T = np.frombuffer(open(D + '/terrain.bin', 'rb').read(), np.int16).reshape(NZ, NX) / 10
def g(x, z):
    fx = (x - X0) / ST; fz = (z - Z0) / ST; i = int(min(max(fx, 0), NX - 2)); j = int(min(max(fz, 0), NZ - 2)); a = min(max(fx - i, 0), 1); b = min(max(fz - j, 0), 1); p, q, r, s = T[j, i], T[j, i + 1], T[j + 1, i], T[j + 1, i + 1]
    return p + (q - p) * a + (r - p) * b if a + b <= 1 else s + (r - s) * (1 - a) + (q - s) * (1 - b)
A = math.radians(28.2); C, S = math.cos(A), math.sin(A); w = lambda u, v: (400 + u * C - v * S, 1230 + u * S + v * C)
def izgara(u0, v0, st, nu, nv, k): return dict(u0=u0, v0=v0, st=st, nu=nu, nv=nv, k=k, h=[int(round(g(*w(u0 + i * st, v0 + j * st)) * k)) for j in range(nv) for i in range(nu)])
o = dict(yakin=izgara(-350, -400, 12.5, 57, 81, 5), uzak=izgara(-2800, -2800, 70, 81, 81, 1)); os.makedirs(K + '/topkapi/data', exist_ok=True); json.dump(o, open(K + '/topkapi/data/arazi.json', 'w'), separators=(',', ':')); print(os.path.getsize(K + '/topkapi/data/arazi.json'))
