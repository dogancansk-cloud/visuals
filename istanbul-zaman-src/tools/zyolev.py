# Evleri yollardan çeker: ev kutuları (gerçek tabanların dikdörtgen yaklaşığı ya da 1453 / 1786 haritalarının evleri) hiçbir dönemde yolun ortasında kalmaz.
#  - Yol evden önce varsa ev, yol tarafından kısaltılır (kutunun yola değmeyen en büyük parçası kalır); kalan parça ev olamayacak kadar küçükse ev kalkar.
#  - Yol evden sonra açılıyorsa ev o yıl yıkılır (küçük bir köşesi değiyorsa yalnız kısaltılır): bulvar açılırken yanındaki evler durur, üstündekiler yıkılır.
# zyol.py'den sonra, zagac.py'den önce çalışır; data/ev_*.bin(z) ve kent.bin(z) üstünde yalnız ilgili evleri değiştirir.
import gzip, json, math, os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import *
YOK, S = 32000, 1.0
DT = [('x', '<u2'), ('z', '<u2'), ('w', '<u2'), ('d', '<u2'), ('h', '<u2'), ('a', 'u1'), ('wl', 'u1'), ('rf', 'u1'), ('_', 'u1'), ('L', '<i2', 6)]
def oku(ad): f = OUT + '/' + ad; return bytearray(open(f, 'rb').read() if os.path.exists(f) else gzip.open(f + 'z').read())
def yaz(ad, b): f = OUT + '/' + ad; open(f, 'wb').write(b) if os.path.exists(f) else open(f + 'z', 'wb').write(gzip.compress(bytes(b), 9, mtime=0))
# ---- yol parçaları ----
Y = np.load(GEN + '/yol.npz'); bas, P = Y['bas'], Y['P'].astype(float); rec = np.repeat(np.arange(len(bas) - 1), np.diff(bas)); i = np.nonzero(rec[:-1] == rec[1:])[0]; r = rec[i]
KAT = ['bug', 'es', 'ana', 'osm', 'biz', 'bana', 'b53', 'ray', 'ust']; tur, kat, hw = Y['tur'][r], Y['kat'][r], Y['hw'][r].astype(float)
ac = np.select([kat == 8, kat == 7, kat >= 3, tur == 0, tur == 1, tur == 2], [hw + 0.7, np.where(tur == 5, 2.4, -9), np.where(kat == 5, hw + 0.2, hw - 0.4), np.maximum(hw - 0.3, 0.8), hw - 0.1, hw + 0.15], hw + 0.7)      # evden boş kalacak yarı genişlik
yumusak = (tur == 0) | ((tur == 1) & (kat == 0) & (hw < 1.75))                    # yaya yolu ve servis yolu: ev yarıdan çok küçülecekse yol evin altından geçer sayılır
m = ac > 0; A, B, ac, yumusak, b0, b1, g0, g1 = P[i][m], P[i + 1][m], ac[m], yumusak[m], Y['b'][i][m].astype(float), Y['b'][i + 1][m].astype(float), Y['g'][i][m].astype(float), Y['g'][i + 1][m].astype(float); AB = B - A; L2 = np.maximum((AB ** 2).sum(1), 1e-6)
HG = 24.0; NW = int((X1 - X0) / HG) + 2; hucre = {}                               # parça → 24 m göz
for k, (a, b, w) in enumerate(zip(A, B, ac)):
    n = max(1, int(math.hypot(*(b - a)) / 10)); s = set()
    for t in np.linspace(0, 1, n + 1): x, z = a + (b - a) * t - [X0, Z0]; s.update((int((z + q * w) // HG) * NW + int((x + p * w) // HG)) for p in (-1, 1) for q in (-1, 1))
    for h in s: hucre.setdefault(h, []).append(k)
print('yol parçası', len(A), 'göz', len(hucre))
ras = np.zeros((int((Z1 - Z0) / S), int((X1 - X0) / S)), np.uint8)
for a, b, w in zip(np.round((A - [X0, Z0]) * 16).astype(int), np.round((B - [X0, Z0]) * 16).astype(int), ac): cv2.line(ras, tuple(a.tolist()), tuple(b.tolist()), 1, max(1, int(round(2 * w + 1.4))), shift=4)
def en_buyuk(M):
    """boş (False) gözlerden oluşan en büyük dikdörtgen: (i0, j0, i1, j1) — i satır, j sütun, sonlar hariç"""
    h = np.zeros(M.shape[1], int); en = (0, 0, 0, 0, 0)
    for i in range(M.shape[0]):
        h = np.where(M[i], 0, h + 1); yg = []; H = h.tolist() + [0]
        for j, v in enumerate(H):
            s = j
            while yg and yg[-1][1] >= v:
                s, q = yg.pop(); al = q * (j - s)
                if al > en[0]: en = (al, i - q + 1, s, i + 1, j)
            yg.append((s, v))
    return en[1:]
def ev(q):
    """→ None (değişmez) ya da (x, z, w, d, L) ; L boşsa ev kalkar"""
    x, z, w, d, a = X0 + q['x'] / 4, Z0 + q['z'] / 4, q['w'] / 10, q['d'] / 10, q['a'] / 255.999 * math.pi; ca, sa = math.cos(a), math.sin(a); R = math.hypot(w, d) / 2
    s = set(); [s.update(hucre.get(int((z + v - Z0) // HG) * NW + int((x + u - X0) // HG), ())) for u in np.arange(-R, R + HG, HG).clip(-R, R) for v in np.arange(-R, R + HG, HG).clip(-R, R)]
    if not s: return None
    k = np.fromiter(s, int); nu, nv = min(48, max(4, int(math.ceil(w / 0.6)))), min(48, max(4, int(math.ceil(d / 0.6)))); u, v = (np.arange(nu) + 0.5) / nu * w - w / 2, (np.arange(nv) + 0.5) / nv * d - d / 2; U, V = np.meshgrid(u, v); X = np.stack([x + ca * U - sa * V, z + sa * U + ca * V], -1).reshape(-1, 1, 2)
    D = X - A[k]; t = np.clip((D * AB[k]).sum(-1) / L2[k], 0, 1); dd = np.hypot(*(D - t[..., None] * AB[k]).transpose(2, 0, 1)) < ac[k]; 
    if not dd.any(): return None
    tb, tg = b0[k] + (b1[k] - b0[k]) * t, g0[k] + (g1[k] - g0[k]) * t; L = [(int(q['L'][j]), int(q['L'][j + 1])) for j in (0, 2, 4) if q['L'][j] < YOK]; sert = ~yumusak[k]; esk = np.zeros(dd.shape, bool); yen = np.zeros(dd.shape, bool)
    for hb, hd in L: esk |= dd & (tb <= hb + 8) & (tg > hb + 3); yen |= dd & (tb > hb + 8) & (tb < hd - 1)
    if not (esk.any() or yen.any()): return None
    f = lambda M: M.any(1).reshape(nv, nu); tam = (0, 0, nv, nu); alan = lambda r: (r[2] - r[0]) * (r[3] - r[1]) / (nu * nv); en_ = lambda r: min((r[3] - r[1]) / nu * w, (r[2] - r[0]) / nv * d); hh = q['h'] / 10; esik = min(0.85 * min(w, d), max(3.5, min(7.0, 0.36 * hh))); olur = lambda r, o: alan(r) >= o and en_(r) >= esik and alan(r) * w * d >= 18
    r1 = tam; Mh = f(esk); Ms = f(esk[:, sert]) if sert.any() else np.zeros_like(Mh)
    if Mh.any():
        r1 = en_buyuk(Mh)
        if not olur(r1, 0.5):                                                      # yumuşak yollar sayılmadan
            r1 = en_buyuk(Ms) if Ms.any() else tam
            if not olur(r1, 0.25): L = [(hb, hd) for hb, hd in L if not (dd[:, sert] & (tb[:, sert] <= hb + 8) & (tg[:, sert] > hb + 3)).any()]; r1 = tam
    ic = np.zeros((nv, nu), bool); ic[r1[0]:r1[2], r1[1]:r1[3]] = True; ic = ic.reshape(-1, 1); y2 = yen & ic
    if L and y2.any():
        M = f(yen) | f(esk & sert[None]); r2 = en_buyuk(M | ~ic.reshape(nv, nu))
        if olur(r2, 0.72 * alan(r1)): r1 = r2
        elif y2[:, sert].any():
            yb = tb[:, sert]; c = y2[:, sert]; L2_ = []
            for hb, hd in L:
                n = c & (yb > hb + 8) & (yb < hd - 1); L2_.append((hb, min(hd, int(math.ceil(yb[n].min()))) if n.any() else hd))
            L = [p for p in L2_ if p[1] > p[0] + 2]
    cu, cv = (r1[1] + r1[3]) / 2 / nu * w - w / 2, (r1[0] + r1[2]) / 2 / nv * d - d / 2
    return x + ca * cu - sa * cv, z + sa * cu + ca * cv, (r1[3] - r1[1]) / nu * w, (r1[2] - r1[0]) / nv * d, L
if __name__ == '__main__':
    H, E0 = {}, {}
    for ad in ('biz', 'osm', 'mod'):
        q = np.frombuffer(oku(f'ev_{ad}.bin'), DT).copy(); E0[ad] = q.copy(); x, z, w, d, a = X0 + q['x'] / 4, Z0 + q['z'] / 4, q['w'] / 10, q['d'] / 10, q['a'] / 255.999 * math.pi; ca, sa = np.cos(a), np.sin(a); aday = np.zeros(len(q), bool)
        for u in np.linspace(-0.5, 0.5, 9):
            for v in np.linspace(-0.5, 0.5, 9): X, Z = x + ca * u * w - sa * v * d, z + sa * u * w + ca * v * d; aday |= ras[np.clip(((Z - Z0) / S).astype(int), 0, ras.shape[0] - 1), np.clip(((X - X0) / S).astype(int), 0, ras.shape[1] - 1)] > 0
        sil = np.zeros(len(q), bool); kis = om = 0
        for n in np.nonzero(aday)[0]:
            o = ev(q[n])
            if o is None: continue
            if not o[4]: sil[n] = True; continue
            y = q[n]; L = [v for p in o[4] for v in p]; L += [YOK] * (6 - len(L)); om += list(y['L']) != L; kis += o[2] < y['w'] / 10 - 0.11 or o[3] < y['d'] / 10 - 0.11
            q['x'][n], q['z'][n], q['w'][n], q['d'][n] = round((o[0] - X0) * 4), round((o[1] - Z0) * 4), round(o[2] * 10), round(o[3] * 10); q['L'][n] = L
        H[ad] = q[~sil]; print(ad, len(q), 'aday', int(aday.sum()), 'kısaltılan', kis, 'yol açılınca yıkılan', om, 'kaldırılan', int(sil.sum()))
    # yerleşim yoğunluğu: yalnız değişen gözler (zev.py ve zduzelt.py'deki hesapla aynı)
    CAPA = json.load(open(HERE + '/capa.json')); G = 50.0; GW, GH = int((X1 - X0) / G) + 1, int((Z1 - Z0) / G) + 1
    def yogun(H, yr):
        den = np.zeros((GH, GW), np.float64)
        for h in H.values():
            L = h['L'].astype(int); al = ((L[:, 0] <= yr) & (L[:, 1] > yr)) | ((L[:, 2] <= yr) & (L[:, 3] > yr)) | ((L[:, 4] <= yr) & (L[:, 5] > yr))
            np.add.at(den, (np.clip((h['z'][al] / 4 / G + 0.5).astype(int), 0, GH - 1), np.clip((h['x'][al] / 4 / G + 0.5).astype(int), 0, GW - 1)), (h['w'][al] / 10.0) * (h['d'][al] / 10.0) / (G * G))
        return np.clip(ndi.gaussian_filter(den, 0.9) * 2.6 * 255, 0, 255)
    K = np.frombuffer(oku('kent.bin'), np.uint8).reshape(len(CAPA), GH, GW).copy()
    for n, yr in enumerate(CAPA):
        a, b = yogun(E0, yr), yogun(H, yr); f = (b - a) < -26                      # yolun açtığı boşluk; küçük oynamalar zemin rengini değiştirmesin
        if f.any(): K[n][f] = np.clip(K[n][f].astype(float) + (b - a)[f] + 26, 0, 255).astype(np.uint8); print('  yoğunluk', yr, int(f.sum()), 'göz')
    yaz('kent.bin', K.tobytes())
    for a in H: yaz(f'ev_{a}.bin', H[a].tobytes())
