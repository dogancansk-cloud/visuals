# Evlerin elle verilen düzeltmeleri. zev.py'den sonra çalışır, data/ev_*.bin(z) ve kent.bin(z) üstünde yalnız ilgili evleri değiştirir (yinelenebilir; öteki evler bayt bayt aynı kalır).
#  1) Sur-ı Sultani'nin içi: Topkapı Sarayı yapılırken (1460–1478) içeride kalan evler kaldırılır; iç avlular önce boşalır.
#  2) Çamlıca Kulesi: bina verisinde kulenin kendisi 369 m'lik sıradan bir bina olarak da vardı; kule modeli geldiği için o kayıt çıkarılır.
import sys, os, json, gzip, numpy as np
from scipy import ndimage as ndi
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(HERE + '/../..'); OUT = ROOT + '/istanbul-zaman/data'; GEN = os.environ.get('ZGEN', '/home/claude/work/gen')
X0, Z0, X1, Z1, YOK, S = -6300.0, -7900.0, 8300.0, 5800.0, 32000, 4.0
DT = [('x', '<u2'), ('z', '<u2'), ('w', '<u2'), ('d', '<u2'), ('h', '<u2'), ('a', 'u1'), ('wl', 'u1'), ('rf', 'u1'), ('_', 'u1'), ('L', '<i2', 6)]
def oku(ad): f = OUT + '/' + ad; return bytearray(open(f, 'rb').read() if os.path.exists(f) else gzip.open(f + 'z').read())
def yaz(ad, b): f = OUT + '/' + ad; open(f, 'wb').write(b) if os.path.exists(f) else open(f + 'z', 'wb').write(gzip.compress(bytes(b), 9, mtime=0))
Q = {a: np.frombuffer(oku(f'ev_{a}.bin'), DT).copy() for a in ('biz', 'osm', 'mod')}; ESKI = {a: q.copy() for a, q in Q.items()}
EH = np.load(GEN + '/engel_h.npz')
def ic(P, x, z):                                                                          # çokgenin içinde mi
    c = np.zeros(len(x), bool); P = np.array(P, float)
    for (x1, z1), (x2, z2) in zip(P, np.roll(P, -1, 0)): c ^= ((z1 > z) != (z2 > z)) & (x < (x2 - x1) * (z - z1) / (z2 - z1 + 1e-12) + x1)
    return c
# Sur-ı Sultani'nin kara duvarı (modelden okundu) + kıyı; harita metresi
SULTANI = [(70, 600), (66, 945), (-12, 1090), (-55, 1370), (22, 1440), (217, 1648), (226, 1760), (241, 1865), (322, 1985), (430, 2100), (1000, 2100), (1000, 600)]
g = np.zeros(EH['E'].shape, bool); g[EH['m_topkapi_y'], EH['m_topkapi_x']] = True; saray = ndi.binary_dilation(ndi.binary_fill_holes(ndi.binary_closing(g, np.ones((5, 5)))), iterations=2)
duvar = np.zeros_like(g); duvar[EH['m_surisultani_y'], EH['m_surisultani_x']] = True; duvar = ndi.binary_dilation(duvar)
q = Q['biz']; x, z = X0 + q['x'] / 4, Z0 + q['z'] / 4; j, i = ((z - Z0) / S).astype(int).clip(0, g.shape[0] - 1), ((x - X0) / S).astype(int).clip(0, g.shape[1] - 1)
icte = ic(SULTANI, x, z) | (duvar[j, i] & (z > 900) & (x > -120)); r = np.modf(np.abs(np.sin(x * 12.9898 + z * 78.233)) * 43758.5453)[0]
son = np.where(saray[j, i], 1459 + np.floor(r * 6), 1465 + np.floor(r * 12)).astype(int); say = 0
for k in np.nonzero(icte)[0]:
    A = [(b, d) for b, d in q['L'][k].reshape(3, 2).tolist() if b < YOK]; B = [(b, min(d, int(son[k]))) for b, d in A if b < son[k]]
    if A != B: say += 1; L = [v for p in B for v in p]; q['L'][k] = L + [YOK] * (6 - len(L))
m = Q['mod']; kule = (np.hypot(X0 + m['x'] / 4 - 7272.5, Z0 + m['z'] / 4 - 788.0) < 12) & (m['h'] > 3000); Q['mod'] = m[~kule]
print('Sur-ı Sultani içi', int(icte.sum()), 'ev kaydı; ömrü kısaltılan', say, '; çıkarılan kule kutusu', int(kule.sum()))
# yerleşim yoğunluğu: yalnız değişen gözler (zev.py'deki hesapla aynı)
CAPA = json.load(open(HERE + '/capa.json')); G = 50.0; GW, GH = int((X1 - X0) / G) + 1, int((Z1 - Z0) / G) + 1
def yogun(H, yr):
    den = np.zeros((GH, GW), np.float64)
    for h in H.values():
        L = h['L'].astype(int); al = ((L[:, 0] <= yr) & (L[:, 1] > yr)) | ((L[:, 2] <= yr) & (L[:, 3] > yr)) | ((L[:, 4] <= yr) & (L[:, 5] > yr))
        np.add.at(den, (np.clip((h['z'][al] / 4 / G + 0.5).astype(int), 0, GH - 1), np.clip((h['x'][al] / 4 / G + 0.5).astype(int), 0, GW - 1)), (h['w'][al] / 10.0) * (h['d'][al] / 10.0) / (G * G))
    return np.clip(ndi.gaussian_filter(den, 0.9) * 2.6 * 255, 0, 255)
if say or kule.any():
    K = np.frombuffer(oku('kent.bin'), np.uint8).reshape(len(CAPA), GH, GW).copy()
    for n, yr in enumerate(CAPA):
        a, b = yogun(ESKI, yr), yogun(Q, yr); f = np.abs(a - b) > 0.02
        if f.any(): K[n][f] = np.clip(K[n][f].astype(float) + (b - a)[f], 0, 255).astype(np.uint8); print('  yoğunluk', yr, int(f.sum()), 'göz')
    yaz('kent.bin', K.tobytes())
for a in Q:
    if len(Q[a]) != len(ESKI[a]) or (Q[a] != ESKI[a]).any(): yaz(f'ev_{a}.bin', Q[a].tobytes()); print('  yazıldı ev_' + a, len(ESKI[a]), '→', len(Q[a]))
