# İstanbul 3D v2 haritasının verisinden Dolmabahçe sayfası için üç şey keser (saray çerçevesinde: u kıyı boyunca doğu-kuzeydoğu, v denize doğru):
#   data/arazi.json : yakın (12,5 m) ve uzak (80 m) yükseklik ızgarası (Copernicus DEM)
#   data/sehir.bin  : çevredeki sıradan binalar (Overture/OSM taban çizgisi, GlobalBuildingAtlas yüksekliği) ve ağaç noktaları
#   doku/yer.jpg    : haritanın zemin renginden yakın çevre
import json, math, os, struct, sys, numpy as np
from PIL import Image
K = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); D = K + '/istanbul3d-v2/data'; C_ = K + '/dolmabahce'
m = json.load(open(D + '/meta.json')); NX, ST, X0, Z0 = m['nx'], m['step'], m['x0'], m['z0']; N = m['north']; NN = N['nz']; TZ0 = N['z0']
T = np.concatenate([np.frombuffer(open(D + '/terrain_n.bin', 'rb').read(), np.int16).reshape(NN, NX), np.frombuffer(open(D + '/terrain.bin', 'rb').read(), np.int16).reshape(m['nz'], NX)]) / 10; NZ = len(T)
def g(x, z):
    fx = (x - X0) / ST; fz = (z - TZ0) / ST; i = int(min(max(fx, 0), NX - 2)); j = int(min(max(fz, 0), NZ - 2)); a = min(max(fx - i, 0), 1); b = min(max(fz - j, 0), 1); p, q, r, s = T[j, i], T[j, i + 1], T[j + 1, i], T[j + 1, i + 1]
    return p + (q - p) * a + (r - p) * b if a + b <= 1 else s + (r - s) * (1 - a) + (q - s) * (1 - b)
OX, OZ, A = 1809.6, -1726.5, math.radians(-20.613); c, s = math.cos(A), math.sin(A); w = lambda u, v: (OX + u * c - v * s, OZ + u * s + v * c); ters = lambda x, z: ((x - OX) * c + (z - OZ) * s, -(x - OX) * s + (z - OZ) * c)
def izgara(u0, v0, st, nu, nv, k): return dict(u0=u0, v0=v0, st=st, nu=nu, nv=nv, k=k, h=[int(round(g(*w(u0 + i * st, v0 + j * st)) * k)) for j in range(nv) for i in range(nu)])
o = dict(yakin=izgara(-900, -900, 12.5, 145, 81, 5), uzak=izgara(-3600, -3600, 80, 91, 91, 1)); json.dump(o, open(C_ + '/data/arazi.json', 'w'), separators=(',', ':')); print('arazi', os.path.getsize(C_ + '/data/arazi.json'))
# binalar
def bolge(key):
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * m['reg'] - 200, Z0 + rz * m['reg'] - 200; b = open(f'{D}/b_{key}.bin', 'rb').read(); n = struct.unpack_from('<I', b, 0)[0]; o = 4; L = []
    for _ in range(n):
        nv, fl, wl, rf, h, base = struct.unpack_from('<BBBBHh', b, o); o += 8; q = np.frombuffer(b, np.uint16, nv * 2, o).reshape(-1, 2) * .04; o += nv * 4; L.append((fl, wl, rf, h / 10, base / 10, q + [ox, oz]))
    return L
icinde = lambda u, v: (-428 < u < 332 and -158 < v < 62) or (-600 < u < -415 and 20 < v < 125)      # saray, müştemilat, cami ve saat kulesi: elle modellenir
R = float(sys.argv[1]) if len(sys.argv) > 1 else 1500; S = []; at = 0
for rx in range(2, 7):
    for rz in range(-1, 3):
        k = f'{rx}_{rz}'
        if not os.path.exists(f'{D}/b_{k}.bin'): continue
        for fl, wl, rf, h, base, P in bolge(k):
            U = np.array([ters(*p) for p in P]); cu, cv = U.mean(0); d = math.hypot(cu, cv)
            if d > R or icinde(cu, cv): at += icinde(cu, cv); continue
            a = abs(np.dot(U[:, 0], np.roll(U[:, 1], -1)) - np.dot(U[:, 1], np.roll(U[:, 0], -1))) / 2
            if a < 30 or (d > 900 and a < 60): continue
            if -574 < cu < -354 and -386 < cv < -47: continue      # stadyum: haritadaki elle model
            S.append((fl, wl, rf, h, base, U))
b = struct.pack('<I', len(S)); nk = 0
for fl, wl, rf, h, base, U in S:
    b += struct.pack('<BBBBHh', len(U), fl, wl, rf, int(round(h * 10)), int(round(base * 10))) + np.round(U * 8).astype(np.int16).tobytes(); nk += len(U)
print('bina', len(S), 'köşe', nk, 'saray içinde atlanan', at)
# ağaçlar (harita): [x, z, tür?]
t = open(D + '/trees.bin', 'rb').read(); print('ağaç dosyası', len(t), m['trees'], len(t) / m['trees'])
open(C_ + '/data/sehir.bin', 'wb').write(b); print('sehir', len(b))
print('duvar', m['palette'].keys(), [len(v) for v in m['palette'].values()])
# ağaçlar: saray dışında kalanlar (yakın çevre)
t = np.frombuffer(t, np.float32).reshape(-1, 4); q = b''; na = 0
for x, y, z, sc in t:
    u, v = ters(x, z)
    if math.hypot(u, v) > 1150 or (-428 < u < 332 and -158 < v < 62): continue
    tur = 0 if sc < 8 else int(sc // 8) - 1; q += struct.pack('<hhhBB', int(round(u * 8)), int(round(v * 8)), int(round(y * 10)), min(255, int((sc % 8) * 30)), tur); na += 1
open(C_ + '/data/sehir.bin', 'ab').write(struct.pack('<I', na) + q); print('ağaç', na, 'dosya', os.path.getsize(C_ + '/data/sehir.bin'))
# zemin rengi: haritanın yer dokusundan u -1400..1400, v -1400..200
W, H, U0, U1, V0, V1 = 1120, 640, -1400, 1400, -1400, 200
im = np.asarray(Image.open(D + '/ground.jpg').convert('RGB')); sx = im.shape[1] / m['w']; O = np.zeros((H, W, 3), np.uint8); uu, vv = np.meshgrid(U0 + (np.arange(W) + .5) * (U1 - U0) / W, V0 + (np.arange(H) + .5) * (V1 - V0) / H); x = OX + uu * c - vv * s; z = OZ + uu * s + vv * c
px = np.clip(((x - X0) * sx).astype(int), 0, im.shape[1] - 1); py = np.clip(((z - Z0) * sx).astype(int), 0, im.shape[0] - 1); O = im[py, px]
im2 = np.asarray(Image.open(D + '/ground_n.jpg').convert('RGB')); pyn = ((z - N['z0']) * im2.shape[0] / N['d']).astype(int); kn = z < Z0; O[kn] = im2[np.clip(pyn, 0, im2.shape[0] - 1), px][kn]
Image.fromarray(O).save(C_ + '/doku/yer.jpg', quality=72); print('yer', os.path.getsize(C_ + '/doku/yer.jpg'))
