#!/usr/bin/env python3
# Topkapı Sarayı'nın eski (pişirilmiş) modelini kaldırır, yerine gelen modele (src/topkapi.js, ../topkapi/ sayfasıyla ortak kod) zemin hazırlar. Yinelenebilir.
#   1) data/lm/lm_6_4 ve lm_6_5: saray dikdörtgenindeki üçgenler çıkarılır (özgün karolar git geçmişinde: 11dc060)
#   2) arazi: sur dışı doğal hâline döner (topkapi_terrain0.json), sur içi avlu döşemelerinin en az 1,2 m altına indirilir; model kendi zeminini taşır
#   3) sıradan binalar yeni araziye oturtulur   4) sur içindeki ağaçlar modelin ağaç listesiyle değişir   5) agac_model_yukseklik.png'ye yeni model işlenir
# topkapi_terrain_patch.py artık çalıştırılmaz (eski modele göredir).   Sıra: node topkapi2_dok.mjs /tmp/t.bin && python3 topkapi2_patch.py /tmp/t.bin
import json, math, os, struct, sys, numpy as np
from PIL import Image, ImageDraw
Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data'); meta = json.load(open(D + '/meta.json')); NX, NZ, STEP, X0, Z0, REG = (meta[k] for k in ('nx', 'nz', 'step', 'x0', 'z0', 'reg'))
dd = open(sys.argv[1], 'rb').read(); n = struct.unpack_from('<I', dd, 0)[0]; head = json.loads(dd[4:4 + n]); TR = np.frombuffer(dd, '<f4', -1, 4 + n).reshape(-1, 3, 3)
A = math.radians(28.2); c, s = math.cos(A), math.sin(A); uv = lambda x, z: ((np.asarray(x) - 400) * c + (np.asarray(z) - 1230) * s, -(np.asarray(x) - 400) * s + (np.asarray(z) - 1230) * c)
SINIR = np.array([[-97, 126], [110, 126.4], [110, -46], [107, -160], [112, -196], [98, -237], [-88, -246], [-126, -12], [-128, 19], [-104, 24]], float)
def icte(x, z, pay=0.0):           # sınır çokgeninin içinde ya da kenarına pay'dan yakın
    u, v = uv(x, z); u, v = np.atleast_1d(u), np.atleast_1d(v); r = np.zeros(len(u), bool); d = np.full(len(u), 1e9)
    for i in range(len(SINIR)):
        a, b = SINIR[i], SINIR[i - 1]; m = (a[1] > v) != (b[1] > v)
        with np.errstate(divide='ignore', invalid='ignore'): r ^= m & (u < (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1]) + a[0])
        e = b - a; t = np.clip(((u - a[0]) * e[0] + (v - a[1]) * e[1]) / (e @ e), 0, 1); d = np.minimum(d, np.hypot(u - a[0] - t * e[0], v - a[1] - t * e[1]))
    return r | (d < pay)
# 1) karolar
ix = json.load(open(D + '/lm/index.json'))
for key in ('6_4', '6_5'):
    fn = D + '/lm/lm_%s.bin' % key; b = open(fn, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', b, 0); o = 16; pos = np.frombuffer(b, '<u2', nv * 3, o).reshape(-1, 3); o += nv * 6; col = np.frombuffer(b, np.uint8, nv * 3, o).reshape(-1, 3); o += nv * 3; o += (-o) % 4
    idx = np.frombuffer(b, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3); m = pos[idx].astype(float).mean(1) * 0.05; U_, V_ = uv(m[:, 0] + ox, m[:, 2] + oz); kal = ~((U_ > -155) & (U_ < 135) & (V_ > -290) & (V_ < 152)); I = idx[kal]; kull, I2 = np.unique(I, return_inverse=True); I2 = I2.reshape(-1); p2, c2 = pos[kull], col[kull]
    out = struct.pack('<IIff', len(p2), len(I2), ox, oz) + p2.astype('<u2').tobytes() + c2.tobytes(); out += b'\0' * (-len(out) % 4) + I2.astype('<u2' if len(p2) < 65536 else '<u4').tobytes(); open(fn, 'wb').write(out); print('karo', key, 'çıkarılan üçgen', int((~kal).sum()), 'kalan', len(I))
    for t in ix['tiles']:
        if '%d_%d' % (t[0], t[1]) == key: t[4] = len(I)
json.dump(ix, open(D + '/lm/index.json', 'w'), separators=(',', ':'))
# 2) arazi
Tr = np.fromfile(D + '/terrain.bin', '<i2').reshape(NZ, NX); eski = Tr.copy(); k0 = json.load(open(HERE + '/topkapi_terrain0.json')); nat = np.array(k0['h'], float) / 10; i0, j0 = k0['i0'], k0['j0']; H, W = nat.shape; xs, zs = np.meshgrid(X0 + (i0 + np.arange(W)) * STEP, Z0 + (j0 + np.arange(H)) * STEP)
def ground(G, x, z):
    fx = (np.asarray(x, float) - X0) / STEP; fz = (np.asarray(z, float) - Z0) / STEP; i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NZ - 2); a = np.clip(fx - i, 0, 1); b = np.clip(fz - j, 0, 1); p, q, r, w = G[j, i] / 10, G[j, i + 1] / 10, G[j + 1, i] / 10, G[j + 1, i + 1] / 10
    return np.where(a + b <= 1, p + (q - p) * a + (r - p) * b, w + (r - w) * (1 - a) + (q - w) * (1 - b))
yeni = nat.copy(); nr = np.cross(TR[:, 1] - TR[:, 0], TR[:, 2] - TR[:, 0]); al = np.linalg.norm(nr, axis=1); yat = (np.abs(nr[:, 1]) > 0.9 * al) & (al > 1) & (TR[:, :, 1].max(1) < 45); Z = TR[yat]      # döşemeler
def ornek(t):
    n = max(1, int(np.ceil(max(np.linalg.norm(t[1] - t[0]), np.linalg.norm(t[2] - t[1]), np.linalg.norm(t[0] - t[2])) / 3))); i, j = np.meshgrid(np.arange(n + 1), np.arange(n + 1)); k = i + j <= n; return t[0] + np.outer(i[k] / n, t[1] - t[0]) + np.outer(j[k] / n, t[2] - t[0])
Q = np.vstack([ornek(t) for t in Z]); G = eski.astype(float); G[j0:j0 + H, i0:i0 + W] = np.round(yeni * 10)
# 1. avlu düzlüğü: kapının önünde zemin 44 m'ye çıkarılır (yolda basamak kalmasın)
U, V = uv(xs, zs); on = (V > 118) & (V < 200) & (np.abs(U - 2) < 75); w = np.clip((200 - V) / 60, 0, 1); yeni = np.where(on, yeni + (np.maximum(yeni, 43.7) - yeni) * w, yeni); G[j0:j0 + H, i0:i0 + W] = np.round(yeni * 10)
for tur in range(60):              # döşemeye 1,2 m'den yakın gelen arazi köşeleri indirilir
    fark = ground(G, Q[:, 0], Q[:, 2]) - (Q[:, 1] - 1.2); ic = icte(Q[:, 0], Q[:, 2], 3); k = (fark > 0.05) & ic
    if not k.any(): break
    ii = np.clip(np.floor((Q[k, 0] - X0) / STEP).astype(int), 0, NX - 2); jj = np.clip(np.floor((Q[k, 2] - Z0) / STEP).astype(int), 0, NZ - 2); d = np.zeros_like(G)
    for a, b in ((0, 0), (0, 1), (1, 0), (1, 1)): np.maximum.at(d, (jj + a, ii + b), fark[k] * 10 * 0.6)
    G = G - d
Tr2 = np.round(G).astype('<i2'); Tr2.tofile(D + '/terrain.bin'); alt = (Tr2 != np.round(eski)); print('arazi: değişen düğüm', int(alt.sum()), 'tur', tur, 'döşemenin üstünde kalan örnek', int(((ground(Tr2, Q[:, 0], Q[:, 2]) > Q[:, 1] - 0.3) & icte(Q[:, 0], Q[:, 2])).sum()), '/', len(Q))
# 3) sıradan binalar
nb = sil = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if not (ox - 300 < 430 < ox + REG + 700 and oz - 300 < 1200 < oz + REG + 700): continue
    fn = D + '/b_%s.bin' % key; b = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', b, 0)[0]; o = 4; rec = []; ch = False
    for _ in range(cnt):
        nv, fl, wall, roof, h, base = struct.unpack_from('<BBBBHh', b, o); r = bytearray(b[o:o + 8 + nv * 4]); o += 8 + nv * 4; q = np.frombuffer(bytes(r), '<u2', nv * 2, 8).reshape(-1, 2); bx, bz = ox + q[:, 0] * 0.04, oz + q[:, 1] * 0.04
        if icte(bx.mean(), bz.mean())[0]: sil += 1; ch = True; continue
        g0, g1 = ground(eski, bx, bz), ground(Tr2, bx, bz)
        if np.abs(g0 - g1).max() > 0.05: body = h / 10 - (g0.max() - g0.min()); struct.pack_into('<Hh', r, 4, int(round(max(3, body + g1.max() - g1.min()) * 10)), int(round(g1.min() * 10))); ch = True; nb += 1
        rec.append(bytes(r))
    if ch: open(fn, 'wb').write(struct.pack('<I', len(rec)) + b''.join(rec))
print('binalar: yeniden oturtulan', nb, 'sur içinde kalıp çıkarılan', sil)
# 4) ağaçlar
t = np.fromfile(D + '/trees.bin', '<f4').reshape(-1, 4).copy(); ic = icte(t[:, 0], t[:, 2], 2); t2 = t[~ic]; a, b = ground(eski, t2[:, 0], t2[:, 2]), ground(Tr2, t2[:, 0], t2[:, 2]); mv = (np.abs(a - b) > 0.02) & (np.abs(t2[:, 1] - a) < 1); t2[mv, 1] = b[mv]; TUR = {0: (0, 1.75), 1: (1, 1.2), 2: (3, 1.2), 4: (0, 0.75)}; ek = [[x, y, z, o * TUR[k][1] + 8 * (TUR[k][0] + 1)] for k, x, y, z, o in head['agac'] if icte(x, z)[0]]
np.vstack([t2, np.array(ek)]).astype('<f4').tofile(D + '/trees.bin'); print('ağaçlar: çıkarılan', int(ic.sum()), 'eklenen', len(ek), 'yeniden oturtulan', int(mv.sum()))
# 5) ağaç aracının model maskesi (1 m/piksel; kuzey genişlemesi dahil)
mf = HERE + '/agac_model_yukseklik.png'; ZN = meta['north']['z0']; im = Image.open(mf); arr = np.array(im); x0, x1, z0, z1 = 200, 660, 960, 1450; F = Image.new('F', (x1 - x0, z1 - z0), -999.0); dr = ImageDraw.Draw(F)
for i in np.argsort(TR[:, :, 1].max(1), kind='stable'): dr.polygon([(p[0] - x0, p[2] - z0) for p in TR[i]], fill=float(TR[i, :, 1].max()), outline=float(TR[i, :, 1].max()))
Y = np.array(F); r0, c0 = int(z0 - ZN), int(x0 - X0); pc = arr[r0:r0 + Y.shape[0], c0:c0 + Y.shape[1]]; pc[:] = np.maximum(pc, np.where(Y > -900, np.round((Y + 100) * 10), 0).astype(arr.dtype)); Image.fromarray(arr).save(mf, optimize=True); print('maske', arr.shape, arr.dtype)
