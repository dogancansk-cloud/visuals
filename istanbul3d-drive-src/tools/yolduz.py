#!/usr/bin/env python3
# Yolların boyuna kesiti: arka arkaya gelen tümsek ve çukurlar, düz olması gereken yerdeki dalgalanma.
#   python3 tools/yolduz.py [veri klasörü]          -> düzeltir (ground.bin, buildings.bin)
#   python3 tools/yolduz.py [veri klasörü] --olc    -> yalnız ölçer
# Neden: arazi verisi (Copernicus DSM) binaların tepesini de görür; sokak aralarında birkaç metrelik sahte tepe ve çukur bırakır. groundfit.mjs en sert yerleri tek tek düzeltiyordu
# (en çok 0,9 m, yalnız caddeler); araba yine de zıplıyordu. Burada bütün yol ağının kesiti birlikte yumuşatılır:
#   1) Her zemin yolunda 4 m aralıklı noktalar; kavşakta buluşan yollar aynı noktayı paylaşır (kesitler kavşakta tutar).
#   2) Kesit yol ağı boyunca yumuşatılır (yaklaşık 33 m'lik süzgeç): 80 m'den kısa dalgalar gider, yokuşlar ve tepeler kalır. Yakın geçen yollar birlikte yumuşar. Deniz kıyısında, rayda, köprü ucunda,
#      simge yapıların dibinde ve havuz kenarında yol yerinden oynamaz; hiçbir nokta 2,5 m'den çok kaymaz.
#   3) Fark zemine yayılır: yolun altındaki ağ noktaları tam, 28 m'ye kadar azalarak; ağın verebildiği kesit birkaç tur yeniden yumuşatılır.
#   4) Kabul denetimi: bir yer öncekinden sertleştiyse orada zemin eski hâline döner. Binaların taban yüksekliği yeni zemine göre yeniden hesaplanır.
# Ölçü: sarsıntı = 16 m'lik eğrilik x o sınıf yolda çıkılan hızın karesi (yer çekimi katı); kısa dalga = kesitin 80 m'lik yumuşağından sapması.
import sys, os, json, struct, math
import numpy as np, cv2
from scipy.sparse import coo_matrix
from scipy.spatial import cKDTree

BURA = os.path.dirname(os.path.abspath(__file__))
ARG = [a for a in sys.argv[1:] if not a.startswith('--')]; OLC = '--olc' in sys.argv
D = ARG[0].rstrip('/') if ARG else os.path.normpath(BURA + '/../../istanbul3d-drive/data')
M = json.load(open(f'{D}/meta.json')); g = M['grid']; NX, NZ, ST = g['nx'], g['nz'], g['step']; N = NX * NZ
gb = bytearray(open(f'{D}/ground.bin', 'rb').read()); h = np.frombuffer(bytes(gb[:N * 2]), '<i2').astype(np.float64) / 100; kind = np.frombuffer(bytes(gb[N * 2:N * 3]), 'u1')
def ucgen(x, z):      # src/world/ground.ts ile aynı üçgenleme: üç ağ noktası ve ağırlıkları
    fx = np.clip((x - g['x0']) / ST, 0, NX - 1.001); fz = np.clip((z - g['z0']) / ST, 0, NZ - 1.001); i = fx.astype(int); j = fz.astype(int); u = fx - i; v = fz - j; k = j * NX + i; a = u + v <= 1
    return np.stack([np.where(a, k, k + NX + 1), np.where(a, k + 1, k + NX), np.where(a, k + NX, k + 1)], 1), np.stack([np.where(a, 1 - u - v, u + v - 1), np.where(a, u, 1 - u), np.where(a, v, 1 - v)], 1)
def H(hh, x, z): K, W = ucgen(np.asarray(x, float), np.asarray(z, float)); return (hh[K] * W).sum(1)
R = json.load(open(f'{D}/roads.json')); HIZ = {1: 27, 2: 22, 3: 19, 4: 16, 5: 14, 6: 12, 7: 10, 8: 8, 9: 14}      # oyuncunun o sınıf yolda rahatça çıktığı hız (m/sn)

# ---------- 1) örnek noktaları ve yol ağı ----------
AD = 4.0; X = []; Z = []; YOL = []; kom_a = []; kom_b = []; dugum = {}; SINIF = []; pin = []
for wi, w in enumerate(R['ways']):
    if w[0] not in HIZ: continue
    P = np.array(w[5], float).reshape(-1, 2); sabit = w[4] == 1 or (len(w) > 8 and w[8] == 1) or w[0] == 9      # köprü, dolgu yol ve ray yerinde kalır
    seg = np.hypot(*(P[1:] - P[:-1]).T); s = np.concatenate([[0], np.cumsum(seg)]); L = s[-1]
    if L < 1: continue
    n = max(1, int(round(L / AD))); t = np.linspace(0, L, n + 1); x = np.interp(t, s, P[:, 0]); z = np.interp(t, s, P[:, 1]); ids = []
    for k in range(n + 1):
        if k in (0, n):      # uçlar: aynı yerde biten yollar tek nokta
            key = (round(x[k], 1), round(z[k], 1)); i = dugum.get(key)
            if i is None: i = len(X); dugum[key] = i; X.append(x[k]); Z.append(z[k]); YOL.append(wi); SINIF.append(w[0]); pin.append(sabit)
            elif sabit: pin[i] = True
        else: i = len(X); X.append(x[k]); Z.append(z[k]); YOL.append(wi); SINIF.append(w[0]); pin.append(sabit)
        ids.append(i)
    kom_a += ids[:-1]; kom_b += ids[1:]
X = np.array(X); Z = np.array(Z); YOL = np.array(YOL); SINIF = np.array(SINIF); pin = np.array(pin); n = len(X); kom_a = np.array(kom_a); kom_b = np.array(kom_b)
A0 = coo_matrix((np.ones(len(kom_a) * 2), (np.concatenate([kom_a, kom_b]), np.concatenate([kom_b, kom_a]))), shape=(n, n)).tocsr(); der0 = np.asarray(A0.sum(1)).ravel()
# birbirine değmeden yakın geçen yollar (yan yana şeritler, kavşaksız kesişmeler) aynı zemini paylaşır: kesitleri birlikte yumuşar, yoksa ağ ikisine birden uyamaz
cift = cKDTree(np.c_[X, Z]).query_pairs(7.0, output_type='ndarray'); cift = cift[np.asarray(A0[cift[:, 0], cift[:, 1]]).ravel() == 0]
A = (A0 + coo_matrix((np.ones(len(cift) * 2), (np.concatenate([cift[:, 0], cift[:, 1]]), np.concatenate([cift[:, 1], cift[:, 0]]))), shape=(n, n)).tocsr()); der = np.asarray(A.sum(1)).ravel()
h0 = H(h, X, Z); VV = np.array([HIZ[c] for c in SINIF]); IC = (der0 == 2) & (np.asarray(A0 @ (der0 == 2).astype(float)).ravel() == 2)      # iki yanında ikişer komşusu olan yol içi nokta
def egri(y):      # 8 m ileri ve geri noktayla eğrilik (arabanın dingil açıklığından kısa kırıklar sayılmaz) x hız^2, yer çekimi katı
    c = np.zeros(n); c[IC] = np.abs((A0 @ (A0 @ y))[IC] - 4 * y[IC]) / (2 * AD) ** 2 * VV[IC] ** 2 / 9.81; return c

def olc(hh, ad):
    """sarsıntı: 10 m'lik eğrilik x hız^2 (yer çekimi katı); dalga: 60 m'den kısa dalgaların boyu"""
    y = H(hh, X, Z)
    y2 = y.copy()
    for _ in range(40): y2 = np.where(der0 > 0, 0.5 * y2 + 0.5 * (A0 @ y2) / np.maximum(der0, 1), y2)
    a = np.where(pin, 0.0, egri(y)); km = AD / 1000
    print(f'{ad}: yol {n * km:.0f} km · sert sarsıntı (>0,5 g) {(a > 0.5).sum() * km:.1f} km · zıplatan (>1 g) {(a > 1).sum() * km:.1f} km · kısa dalganın ortalaması {np.abs(y - y2)[~pin].mean() * 100:.1f} cm, en kötü %1: {np.percentile(np.abs(y - y2)[~pin], 99) * 100:.0f} cm')
    return a
a0 = olc(h, 'önce')
if OLC: sys.exit()
if M.get('yolduz') and '--yine' not in sys.argv: print('bu veri zaten düzeltilmiş (meta.json: yolduz); yeniden yumuşatmak için --yine'); sys.exit()

# ---------- 2) yerinden oynamayan yerler ----------
sabit = np.zeros((NZ, NX), np.uint8)      # 10 m'lik ağda: 1 = zemin oynamaz
suk = np.frombuffer(bytes(gb[:N * 2]), '<i2').reshape(NZ, NX) <= 5      # deniz düzeyi ve altı
sabit |= cv2.dilate(suk.astype(np.uint8), np.ones((3, 3), np.uint8))      # kıyı: 10 m
IX = json.load(open(f'{D}/lm/index.json'))
for t in IX['tiles']:
    b = open(f"{D}/lm/lm_{t[0]}_{t[1]}.bin", 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', b, 0); q = np.frombuffer(b, '<u2', nv * 3, 16).reshape(nv, 3)[::3]
    i = np.clip(((q[:, 0] * 0.05 + ox - g['x0']) / ST + 0.5).astype(int), 0, NX - 1); j = np.clip(((q[:, 2] * 0.05 + oz - g['z0']) / ST + 0.5).astype(int), 0, NZ - 1); sabit[j, i] = 1
sabit = cv2.dilate(sabit, np.ones((3, 3), np.uint8))      # simge yapıların dibi: bir göz pay
for f in ('ponds.json',):
    if os.path.exists(f'{D}/{f}'):
        for p in json.load(open(f'{D}/{f}')).get('ponds', []):
            r = np.array(p.get('p', []), float).reshape(-1, 2)
            if len(r): cv2.fillPoly(sabit, [np.round((r - np.array([g['x0'], g['z0']])) / ST).astype(np.int32)], 1); cv2.polylines(sabit, [np.round((r - np.array([g['x0'], g['z0']])) / ST).astype(np.int32)], True, 1, 3)
for w in R['ways']:      # köprü, dolgu yol, ray: çevresi
    if w[4] == 1 or (len(w) > 8 and w[8] == 1) or w[0] == 9: cv2.polylines(sabit, [np.round((np.array(w[5], float).reshape(-1, 2) - np.array([g['x0'], g['z0']])) / ST).astype(np.int32)], False, 1, 3)
KU, _ = ucgen(X, Z); oynamaz = (sabit.ravel() > 0) | (h <= 0.05); pin |= oynamaz[KU].any(1)      # altındaki üç ağ noktasından biri oynamıyorsa nokta da oynamaz (sınırda basamak kalmasın)

# ---------- 3) kesiti yumuşat ----------
t = h0.copy(); ser = (~pin) & (der > 0); KAY = 2.5
for tur in range(2):
    for _ in range(70): t = np.where(ser, 0.5 * t + 0.5 * (A @ t) / np.maximum(der, 1), t)
    t = np.clip(t, h0 - KAY, h0 + KAY)
for tur in range(5):      # hâlâ sert kalan yerler: yalnız orada, 40 m çevresiyle birlikte biraz daha
    m = (egri(t) > 0.3).astype(float)
    for _ in range(10): m = np.maximum(m, (A @ m > 0).astype(float))
    m = (m > 0) & ser
    for _ in range(60): t = np.where(m, 0.5 * t + 0.5 * (A @ t) / np.maximum(der, 1), t)
    t = np.clip(t, h0 - KAY, h0 + KAY)
d = t - h0; print(f'oynayan nokta %{(np.abs(d) > 0.05).mean() * 100:.0f}, ortalama {np.abs(d).mean() * 100:.0f} cm, en çok {np.abs(d).max():.2f} m, sabit tutulan %{pin.mean() * 100:.0f}')

# ---------- 4) farkı zemine yay ----------
gx = g['x0'] + (np.arange(N) % NX) * ST; gz = g['z0'] + (np.arange(N) // NX) * ST; tr = cKDTree(np.c_[X, Z]); dd, ii = tr.query(np.c_[gx, gz], k=6, distance_upper_bound=28.0)
ok = np.isfinite(dd); w = np.where(ok, 1.0 / (dd + 2.0) ** 2, 0.0); dv = np.where(ok, d[np.minimum(ii, n - 1)], 0.0); ws = w.sum(1); delta = np.where(ws > 0, (w * dv).sum(1) / np.maximum(ws, 1e-9), 0.0)
dmin = np.where(ok[:, 0], dd[:, 0], 99.0); delta *= np.clip((28.0 - dmin) / 16.0, 0, 1)      # 12 m'ye kadar tam, 28 m'de sıfır
delta[sabit.ravel() > 0] = 0; delta[h <= 0.05] = 0
# ağ 10 m: yolun kesiti ağ noktalarından geçmez; kalan farkı birkaç turda kapat
hn = h + delta; K, W = ucgen(X, Z)
def oturt(hn, t, tur=12):
    for _ in range(tur):
        kalan = np.where(pin, 0.0, t - H(hn, X, Z)); pay = np.zeros(N); agir = np.zeros(N)
        for c in range(3): np.add.at(pay, K[:, c], W[:, c] * kalan); np.add.at(agir, K[:, c], W[:, c])
        duz = np.where(agir > 0, pay / np.maximum(agir, 1e-9), 0.0); duz[oynamaz] = 0; hn = hn + 0.8 * duz
    return hn
hn = oturt(hn, t)
for tur in range(6):      # ağın verebildiği kesit yeniden yumuşatılır, zemin ona oturtulur: yakın geçen yollar birbirine uyana kadar
    y = H(hn, X, Z); t = y.copy()
    for _ in range(25): t = np.where(ser, 0.5 * t + 0.5 * (A @ t) / np.maximum(der, 1), t)
    t = np.clip(t, h0 - KAY, h0 + KAY); hn = oturt(hn, t, 8)
hn = h + np.clip(hn - h, -3.0, 3.0); hn = np.maximum(hn, np.where(h > 0.05, 0.06, h))
sars = lambda hh: np.where(pin, 0.0, egri(H(hh, X, Z)))
geri = 0
for tur in range(6):      # bir yer öncekinden sertleştiyse (ağ kesite uyamadı) orada zemin eski hâline döner, çevresi yumuşak geçer
    kotu = (sars(hn) > np.maximum(0.3, a0 + 0.08))
    if not kotu.any(): break
    if tur == 0 and os.environ.get('LISTE'):
        yp = pin.astype(float)
        for _ in range(4): yp = np.maximum(yp, (A0 @ yp > 0).astype(float))
        sv = sars(hn); print('  ilk turda kötüleşen', int(kotu.sum()), '· sabit noktaya 16 m içinde', int((kotu & (yp > 0)).sum()), '· sınıra dayanan', int((kotu & (np.abs(H(hn, X, Z) - h0) > KAY - 0.05)).sum()), '· yakın yolla bağlı', int((kotu & (der > der0)).sum()), '· 0,3-0,5 g arası', int((kotu & (sv < 0.5)).sum()), '· sınıflar', sorted(__import__('collections').Counter(SINIF[kotu].tolist()).items()))
    geri += int(kotu.sum()); dk, _ = cKDTree(np.c_[X[kotu], Z[kotu]]).query(np.c_[gx, gz], distance_upper_bound=50.0); wgt = np.clip((dk - 20.0) / 30.0, 0, 1); wgt[~np.isfinite(dk)] = 1.0; hn = h + (hn - h) * wgt
print(f'kabul denetimi: {geri} noktada zemin eski hâline döndü')
print(f'kesite uyum: ortalama sapma {np.abs(H(hn, X, Z) - t)[~pin].mean() * 100:.1f} cm, en kötü %1: {np.percentile(np.abs(H(hn, X, Z) - t)[~pin], 99) * 100:.0f} cm'); a1 = olc(hn, 'sonra'); print(f'kalan sert sarsıntının {(a1 > 0.5)[pin].sum() * AD / 1000:.1f} km\'si yerinden oynatılmayan yerlerde (ray, köprü ucu, kıyı, simge yapı dibi)')

if os.environ.get('LISTE'):      # kalan en sert yerler
    uy = np.abs(H(hn, X, Z) - t); import collections
    print('  sert kalanların sınıfı', sorted(collections.Counter(SINIF[a1 > 0.5].tolist()).items()), '· kaydırma sınırına dayanan', int(((a1 > 0.5) & (np.abs(d) > KAY - 0.01)).sum()), '· kesite uymayan (>8 cm)', int(((a1 > 0.5) & (uy > 0.08)).sum()), '· önce de sertti', int(((a1 > 0.5) & (a0 > 0.5)).sum()))
    for i in np.argsort(-a1)[:12]: print(f'  {X[i]:.0f},{Z[i]:.0f} sınıf {SINIF[i]} sarsıntı {a1[i]:.2f} g (önce {a0[i]:.2f}) kayma {d[i]:+.2f} m uyum {uy[i] * 100:.0f} cm')
# ---------- 5) yaz: zemin ve bina tabanları ----------
gb[:N * 2] = np.round(hn * 100).astype('<i2').tobytes(); bb = bytearray(open(f'{D}/buildings.bin', 'rb').read()); CH = M['chunk']; nb = 0
for ch in M['chunks']:
    cx, cz, off, ln = ch[:4]; ox, oz = (cx + .5) * CH, (cz + .5) * CH; p = off
    while p < off + ln:
        at = p; fl = bb[p + 3]; p += 12
        if fl & 1: p += 24
        ilk = None
        for tekrar in range(2 if fl & 2 else 1):
            npol = bb[p]; p += 1
            for _ in range(npol):
                nr = bb[p]; p += 1
                for _ in range(nr):
                    k = struct.unpack_from('<H', bb, p)[0]; p += 2
                    if ilk is None: ilk = np.frombuffer(bytes(bb[p:p + k * 4]), '<i2').reshape(k, 2) / 10 + np.array([ox, oz])
                    p += k * 4
        fark = float(H(hn, ilk[:, 0], ilk[:, 1]).min() - H(h, ilk[:, 0], ilk[:, 1]).min())
        if abs(fark) >= 0.05:
            base, eave = struct.unpack_from('<hh', bb, at + 4); kk = int(round(fark * 10)); struct.pack_into('<hh', bb, at + 4, base + kk, eave + kk); nb += 1
open(f'{D}/ground.bin', 'wb').write(gb); open(f'{D}/buildings.bin', 'wb').write(bb); M['yolduz'] = 1; json.dump(M, open(f'{D}/meta.json', 'w'), separators=(',', ':'), ensure_ascii=False)
print(f'zemin yazıldı: {(np.abs(hn - h) > 0.05).sum()} ağ noktası oynadı (en çok {np.abs(hn - h).max():.2f} m), {nb} binanın tabanı yeni zemine oturdu')
