# Dolmabahçe Sarayı'nın haritadaki yeni modeli (istanbul3d-v2/src/dolmabahce.js ← ../dolmabahce/ sayfası) için veri düzeltmesi:
#   1) arazi: Copernicus DEM cadde boyunda çınarları da saydığı için sarayın kara tarafı 5-20 m yüksekti; saray içi 1,6 m'ye, cadde gerçek kotuna iner
#      (kural, sayfadaki src/cevre.js araziKur ile aynı). Özgün düğümler dolmabahce2_terrain0.json içinde; silinmemeli.
#   2) sıradan binalar: saray sınırı içindeki bütün kutular çıkar (yerine model geldi), zemini değişenlerin tabanı yenilenir
#   3) yaya yolları: bütünüyle saray içinde kalanlar çıkar (yolları model çizer)
#   4) ağaçlar: yapıların, havuzun ve yolların içindekiler çıkar, kalanlar yeni zemine oturur
#   5) data/yapi.json içine 'dolma' (çim, havuz ve müştemilat çizgileri; dolmabahce/data/bahce.json) yazılır
# Yinelenebilir. Sonra main.js içindeki DV artırılır. Kullanım: python3 dolmabahce2_patch.py
import json, os, re, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); KOK = os.path.join(HERE, '..', '..'); D = os.environ.get('DATA') or KOK + '/istanbul3d-v2/data'
meta = json.load(open(D + '/meta.json')); NX, NZ, STEP, X0, Z0, REG = meta['nx'], meta['nz'], meta['step'], meta['x0'], meta['z0'], meta['reg']
OX, OZ, C, S = 1809.6, -1726.5, 0.93598128, -0.35204978
def uv(x, z): dx, dz = np.asarray(x, float) - OX, np.asarray(z, float) - OZ; return dx * C + dz * S, -dx * S + dz * C
# cadde ekseni, kotu ve saray sınırı sayfadan okunur
cevre = open(KOK + '/dolmabahce/src/cevre.js').read(); dizi = lambda ad: np.array(json.loads(re.search(r'\b%s = (\[\[.*?\]\])' % ad, cevre).group(1)), float); YE, YY, DUVAR = dizi('YE'), dizi('YY'), dizi('DUVAR')
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1)); yolV = lambda u: np.interp(u, YE[:, 0], YE[:, 1]); yolY = lambda u: np.interp(u, YY[:, 0], YY[:, 1]); yolC = lambda u: 1 / np.sqrt(1 + ((yolV(u + 4) - yolV(u - 4)) / 8) ** 2)
def icinde(P, u, v, pay=0.0):
    u, v = np.broadcast_arrays(np.asarray(u, float), np.asarray(v, float)); c = np.zeros(u.shape, bool); d = np.full(u.shape, 1e9); n = len(P)
    for i in range(n):
        (a, b), (p, q) = P[i][:2], P[i - 1][:2]
        with np.errstate(divide='ignore', invalid='ignore'): c ^= ((b > v) != (q > v)) & (u < (p - a) * (v - b) / ((q - b) or 1e-12) + a)
        e, f = p - a, q - b; t = np.clip(((u - a) * e + (v - b) * f) / (e * e + f * f or 1), 0, 1); d = np.minimum(d, np.hypot(u - a - e * t, v - b - f * t))
    return c | (d < pay) if pay >= 0 else c & (d > -pay)
def zemin(T, x, z):
    fx = (np.asarray(x) - X0) / STEP; fz = (np.asarray(z) - Z0) / STEP; i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NZ - 2); a = np.clip(fx - i, 0, 1); b = np.clip(fz - j, 0, 1)
    p, q, r, s = T[j, i] / 10, T[j, i + 1] / 10, T[j + 1, i] / 10, T[j + 1, i + 1] / 10; return np.where(a + b <= 1, p + (q - p) * a + (r - p) * b, s + (r - s) * (1 - a) + (q - s) * (1 - b))
SARAY = [p for p in DUVAR if p[0] > -340]; SARAY = [[-340, -62]] + [list(p) for p in SARAY] + [[-340, 62]]; B = json.load(open(KOK + '/dolmabahce/data/bahce.json'))

# 1) arazi
T = np.frombuffer(open(D + '/terrain.bin', 'rb').read(), np.int16).reshape(NZ, NX).copy(); T_old = T.copy(); jj, ii = np.mgrid[0:NZ, 0:NX]; u, v = uv(X0 + ii * STEP, Z0 + jj * STEP); alan = (u > -380) & (u < 425) & (v > -290) & (v < 75); ON = HERE + '/dolmabahce2_terrain0.json'
if not os.path.exists(ON): json.dump({'dugum': [[int(j), int(i), int(T[j, i])] for j, i in zip(*np.nonzero(alan))]}, open(ON, 'w'), separators=(',', ':'))
for j, i, h in json.load(open(ON))['dugum']: T[j, i] = h
n = T / 10; d = (yolV(u) - v) * yolC(u); y = yolY(u); r = np.where(d > 0, y + (n - y) * sm(11, 58, d), 1.6 + (y - 1.6) * sm(-34, -16, d)); ic = icinde(SARAY, u, v); r = np.where(ic, np.minimum(r, 1.6), r); w = sm(-372, -342, u) * (1 - sm(345, 420, u)); yeni = n + (np.minimum(n, r) - n) * w
T = np.where(alan, np.round(yeni * 10), T).astype(np.int16); open(D + '/terrain.bin', 'wb').write(T.tobytes()); print('arazi: değişen düğüm', int((T != T_old).sum()), 'en çok inen', (T_old - T).max() / 10, 'm')

# 2) sıradan binalar
MOD = [b[2] for b in B['bina'] if not re.search('Eski Açık|Saat Kulesi|Security', b[0]) and min(p[0] for p in b[2]) > -330 and max(p[0] for p in b[2]) < 352]; nb = nd = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200; fn = D + '/b_%s.bin' % key; b = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', b, 0)[0]; o = 4; ch = False; recs = []
    if not (ox - 400 < OX < ox + REG + 800 and oz - 400 < OZ < oz + REG + 800): continue
    for _ in range(cnt):
        nv, fl, wl, rf, h, base = struct.unpack_from('<BBBBHh', b, o); rec = bytearray(b[o:o + 8 + nv * 4]); o += 8 + nv * 4; q = np.frombuffer(rec, '<u2', nv * 2, 8).reshape(-1, 2); xs, zs = ox + q[:, 0] * 0.04, oz + q[:, 1] * 0.04; bu, bv = uv(xs, zs); cu, cv = bu.mean(), bv.mean()
        if cu < 345 and icinde(SARAY, cu, cv, 2): nd += 1; ch = True; continue
        g0, g1 = zemin(T_old, xs, zs), zemin(T, xs, zs)
        if np.abs(g0 - g1).max() > 0.05: body = h / 10 - (g0.max() - g0.min()); nh = body + (g1.max() - g1.min()); struct.pack_into('<Hh', rec, 4, int(round(max(3, nh) * 10)), int(round(g1.min() * 10))); ch = True; nb += 1
        recs.append(bytes(rec))
    if ch: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('binalar: tabanı yenilenen', nb, 'çıkan', nd)

# 3) saray içindeki yaya yolları (sınıf 2-3)
ny = 0
for key in meta['roadRegions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 1000, Z0 + rz * REG - 1000; fn = D + '/r_%s.bin' % key; b = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', b, 0)[0]; o = 4; recs = []; ch = False
    for _ in range(cnt):
        cls, ww, m = struct.unpack_from('<BBB', b, o); rec = b[o:o + 3 + m * 4]; o += 3 + m * 4; q = np.frombuffer(rec, '<u2', m * 2, 3).reshape(-1, 2) * 0.08; pu, pv = uv(ox + q[:, 0], oz + q[:, 1])
        if cls >= 1 and icinde(SARAY, pu, pv, 3).mean() > 0.7 and pu.max() < 345: ny += 1; ch = True; continue
        recs.append(rec)
    if ch: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('yollar: çıkan', ny)

# 4) ağaçlar: saray içinde yalnız çimlerin üstündekiler kalır
tr = np.frombuffer(open(D + '/trees.bin', 'rb').read(), np.float32).reshape(-1, 4).copy(); u, v = uv(tr[:, 0], tr[:, 2]); ic = icinde(SARAY, u, v) & (u < 338); cim = np.zeros(len(tr), bool)
for P in B['cim']: cim |= icinde(P, u, v, -1.2)
dol = np.zeros(len(tr), bool)
for P in MOD: dol |= icinde(P, u, v, 2.0)
for P in B['su']: dol |= icinde(P[1], u, v, 1.5)
sinir = icinde(SARAY, u, v, 4) & ~icinde(SARAY, u, v, -4) & (v < 45) & (u > -335) & (u < 338); serbest = (u > -54) & (u < 28) & (v < -34) | (u > 236)      # Kuşluk Bahçesi ve doğu avluları: haritada çim çizgisi yok
at = (ic & (dol | ~(cim | serbest))) | sinir; tr = tr[~at]; u, v = uv(tr[:, 0], tr[:, 2]); g0, g1 = zemin(T_old, tr[:, 0], tr[:, 2]), zemin(T, tr[:, 0], tr[:, 2]); mv = np.abs(g0 - g1) > 0.02; tr[mv, 1] = g1[mv]; ic = icinde(SARAY, u, v); tr[ic, 1] = np.maximum(tr[ic, 1], 1.95)
open(D + '/trees.bin', 'wb').write(tr.astype(np.float32).tobytes()); print('ağaçlar: çıkan', int(at.sum()), 'yeniden oturan', int(mv.sum()), 'saray içinde kalan', int(ic.sum()), 'toplam', len(tr))
if meta.get('trees') != len(tr): m0 = open(D + '/meta.json').read(); open(D + '/meta.json', 'w').write(re.sub(r'("trees": ?)\d+', r'\g<1>%d' % len(tr), m0, count=1))

# 5) model çizgileri
Y = json.load(open(D + '/yapi.json')); yv = lambda P: [[round(a, 1), round(b, 1)] for a, b in P]; Y['dolma'] = {'cim': [yv(P) for P in B['cim']], 'su': [[a, yv(P)] for a, P in B['su']], 'bina': [[b[0], b[1], yv(b[2])] for b in B['bina']]}; json.dump(Y, open(D + '/yapi.json', 'w'), ensure_ascii=False, separators=(',', ':')); print('yapi.json', os.path.getsize(D + '/yapi.json'))
