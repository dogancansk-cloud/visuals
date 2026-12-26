# Şehrin "gökyüzü açıklığı" ve tepe yükseklikleri (4 m'lik ızgara): dar sokakta gökten az ışık gelir, uzaktaki binaların gölgesi de buradan hesaplanır.
# Girdi: özgün oyunun data klasörü (yalnız okunur). Çıktı: <OUT>/sehir_gok.webp (0-1 açıklık), sehir_yuk.webp (deniz seviyesinden tepe, 0,7 m adım), sehir_cat.webp (çevredeki bina boyu, 0,4 m adım), sehir.json
# Kullanım: python3 sehir.py <data klasörü> <OUT>
import numpy as np, cv2, json, sys, struct, glob, os
from PIL import Image
D, OUT = sys.argv[1:3]; M = json.load(open(f'{D}/meta.json')); g = M['grid']; CH = M['chunk']; os.makedirs(OUT, exist_ok=True)
gb = open(f'{D}/ground.bin', 'rb').read(); n = g['nx'] * g['nz']; GH = (np.frombuffer(gb, '<i2', n).reshape(g['nz'], g['nx']) / 100).astype(np.float32)
C = 2.0; W2, H2 = int((g['nx'] - 1) * g['step'] / C), int((g['nz'] - 1) * g['step'] / C); W2 -= W2 % 2; H2 -= H2 % 2; X0, Z0 = g['x0'], g['z0']
yy, xx = np.mgrid[0:H2, 0:W2].astype(np.float32); G2 = cv2.remap(GH, (xx + .5) * C / g['step'], (yy + .5) * C / g['step'], cv2.INTER_LINEAR); del xx, yy; G2 = np.maximum(G2, 0)  # deniz: su yüzeyi
B = np.full((H2, W2), -999, np.float32); SH = 16  # alt piksel
px = lambda a: np.round((a - np.array([X0, Z0])) / C * SH - SH / 2).astype(np.int32)
buf = open(f'{D}/buildings.bin', 'rb').read(); polys = []
for ch in M['chunks']:
    cx, cz, off, ln = ch[:4]
    ox, oz = (cx + .5) * CH, (cz + .5) * CH; p, end = off, off + ln
    def rd():
        global p
        np_ = buf[p]; p += 1; out = []
        for _ in range(np_):
            nr = buf[p]; p += 1; pol = []
            for _ in range(nr): k = struct.unpack_from('<H', buf, p)[0]; p += 2; pol.append(np.frombuffer(buf, '<i2', k * 2, p).reshape(k, 2) / 10 + np.array([ox, oz])); p += k * 4
            out.append(pol)
        return out
    while p < end:
        k, w, r, fl = buf[p:p + 4]; base, eave, rh, c = struct.unpack_from('<hhHH', buf, p + 4); p += 12; hip = None
        if fl & 1: hip = struct.unpack_from('<6f', buf, p); p += 24
        P = rd(); inn = rd() if fl & 2 else []
        polys.append((eave / 10 + (hip[5] * .45 if hip else 0), base / 10, P))
print('bina', len(polys)); polys.sort(key=lambda q: q[0])
for top, base, P in polys:
    for pol in P: cv2.fillPoly(B, [px(r) for r in pol], float(top), cv2.LINE_8, 4)
# simge yapılar (camiler, surlar, kuleler…): üçgenler alçaktan yükseğe boyanır
T = []
for f in glob.glob(f'{D}/lm/lm_*.bin'):
    if os.path.basename(f).split('_')[1] in ('901', '985'): continue      # köprü ve viyadük: altı boş, dolu yapı gibi gölge vermesin
    b = open(f, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', b, 0); o = 16; pos = np.frombuffer(b, '<u2', nv * 3, o).reshape(nv, 3) * .05 + np.array([ox, -60, oz]); o += nv * 9; o += (4 - o % 4) % 4
    ix = np.frombuffer(b, '<u2' if nv < 65536 else '<u4', ni, o).reshape(-1, 3); t = pos[ix]; u, v = t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]; T.append(t[np.abs(u[:, 0] * v[:, 2] - u[:, 2] * v[:, 0]) > .05])
T = np.concatenate(T); h = T[:, :, 1].mean(1); s = np.argsort(h); T = T[s]; h = h[s]; print('simge yapı üçgeni', len(T)); L = np.full_like(B, -999); q = px(T[:, :, [0, 2]])
for i in range(len(T)): cv2.fillConvexPoly(L, q[i], float(h[i]), cv2.LINE_8, 4)
B = np.maximum(B, L); bld = B > G2 + 1.5; A = np.maximum(G2, B)
# 4 m'ye indir: hücrenin en az yarısı binaysa bina sayılır
q = np.stack([A[0::2, 0::2], A[1::2, 0::2], A[0::2, 1::2], A[1::2, 1::2]]); q.sort(0); A4 = q[2]; G4 = cv2.resize(G2, (W2 // 2, H2 // 2), interpolation=cv2.INTER_AREA); b4 = A4 > G4 + 1.5; h4, w4 = A4.shape; C4 = 4.0; print(w4, h4, 'bina payı', b4.mean())
acc = np.zeros_like(A4); ND = 16; st = [4, 7, 11, 16, 23, 33, 48, 70, 105, 160]
org = np.where(b4, G4, A4)
for d in range(ND):
    a = (d + .5) / ND * 2 * np.pi; tm = np.zeros_like(A4)
    for r in st:
        dx, dz = np.cos(a) * r / C4, np.sin(a) * r / C4; S = cv2.warpAffine(A4, np.float32([[1, 0, dx], [0, 1, dz]]), (w4, h4), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE); np.maximum(tm, (S - org) / r, out=tm)
    acc += 1 / (1 + tm * tm)
sv = acc / ND; op = (~b4).astype(np.float32); num = cv2.GaussianBlur(sv * op, (0, 0), 1.1); den = cv2.GaussianBlur(op, (0, 0), 1.1); f1 = num / np.maximum(den, 1e-4); num = cv2.GaussianBlur(sv * op, (0, 0), 5); den2 = cv2.GaussianBlur(op, (0, 0), 5); f2 = num / np.maximum(den2, 1e-4)
F = np.where(b4, np.where(den > .06, f1, f2), sv * .6 + f1 * .4); F = cv2.GaussianBlur(F, (0, 0), .7)
hb = np.where(b4, A4 - G4, 0); w8 = b4.astype(np.float32); hm = cv2.GaussianBlur(hb, (0, 0), 7) / np.maximum(cv2.GaussianBlur(w8, (0, 0), 7), 1e-3); hm = np.where(cv2.GaussianBlur(w8, (0, 0), 7) > .01, hm, 8); hm = np.clip(hm, 6, 100)
sv8 = lambda a, n_, **k: (Image.fromarray(np.clip(a + .5, 0, 255).astype(np.uint8)).save(f'{OUT}/{n_}', 'WEBP', **k), print(n_, os.path.getsize(f'{OUT}/{n_}') // 1024, 'KB'))
sv8(F * 255, 'sehir_gok.webp', quality=72, method=6); sv8(A4 / .7, 'sehir_yuk.webp', quality=78, method=6); sv8(cv2.resize(hm, (w4 // 4, h4 // 4), interpolation=cv2.INTER_AREA) / .4, 'sehir_cat.webp', quality=80, method=6)
json.dump({'x0': X0, 'z0': Z0, 'w': w4 * C4, 'h': h4 * C4, 'hucre': C4, 'yuk': .7, 'cat': .4}, open(f'{OUT}/sehir.json', 'w'))
print('açıklık: yolda ort', F[~b4].mean(), 'en az', np.percentile(F[~b4], 2)); x, z = -560, 670; print('eminönü', F[int((z - Z0) / 4), int((x - X0) / 4)])
