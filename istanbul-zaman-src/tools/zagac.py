# Ağaçlar → data/agac.bin: her ağacın yeri, türü, boyu ve yaşadığı yıllar (en çok iki dönem).
# Kural (Doğancan): zamanla üstüne bina gelen ağaç o yıl kesilir; tarih boyunca bina gelmeyen yerdeki ağaç kalır ve büyür.
# Takımlar (öncelik sırasıyla):
#   B bahçe     saray bahçeleri (yapi2.js kalıplarından, gen/bahce.json), büyük camilerin avlu ve hazireleri
#   A bugünkü   İstanbul 3D v2'nin 45 bin ağacı (OSM park / orman / mezarlık alanları); doğum yılı alanın kuruluşundan (PARK, MEZAR tabloları)
#   M mezarlık  tarihî servilikler: bugünkü mezarlık alanlarının içi + yok olmuş olanlar (Tepebaşı, Ayazpaşa, Pangaltı, Karacaahmet'in güney kolu)
#   S cadde     1940–60 bulvarlarının ağaç sıraları
#   O bostan    meyve bahçeleri: sur içi boşlukları, Langa, sur dışı, Boğaz köyleri
#   G kent      ev aralarındaki bahçe ağaçları (yerleşim yoğunluğuna göre)
#   N doğal     meşe ormanı, çam, maki, erguvan; yerleşim çevresinde ve ovada zamanla açılır, dik yamaç ve korularda kalır
# Ağaçların tek tek yeri ve türü temsilîdir; dayanağı olanlar: mezarlık ve koru alanları (OSM), mezarlık tarihleri (aşağıda), Marmara polenleri (MÖ 2850'den sonra açılan meşe ormanı).
# Girdi: ev_*.bin(z), kent.bin(z), kiyi.bin(z), kucuk.json, gen/engel*.{json,npz}, gen/bahce.json, zemin sınıfları (istanbul3d-v2-src/tools/zemin_sinif*.png)
import sys, os, gzip; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import *
from PIL import Image
from scipy.spatial import cKDTree
YOK = 32000
def oku(ad): f = OUT + '/' + ad; return open(f, 'rb').read() if os.path.exists(f) else gzip.open(f + 'z').read()
CAPA = json.load(open(HERE + '/capa.json')); KA = len(CAPA); YA = np.array(CAPA, float)
rng = np.random.default_rng(1453)
Tb = np.load(GEN + '/Tb.npy').astype(np.float32); yer = grid_fn(Tb); gy, gx = np.gradient(Tb, STEP); egim = grid_fn(np.hypot(gx, gy))
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
# ---- kıyı uzaklığı: yıl anahtarları ----
KJ = json.load(open(GEN + '/kiyi.json')); _q = np.frombuffer(oku('kiyi.bin'), np.int8).reshape(-1, NZ, NX); KQ = np.cumsum(_q.astype(np.int16), 0).astype(np.int8).astype(np.float32) / 127; KQ = KQ ** 3 * 1200
def kiyiD(x, z, mi): return grid_fn(KQ[mi])(x, z)
# ---- yerleşim yoğunluğu (dönem × 50 m) ----
GW, GH = int((X1 - X0) / 50) + 1, int((Z1 - Z0) / 50) + 1; KENT = np.frombuffer(oku('kent.bin'), np.uint8).reshape(KA, GH, GW).astype(np.float32) / 255; KENTY = np.stack([ndi.gaussian_filter(k, 5) for k in KENT])
def izg(A, x, z):
    fx = np.clip((x - X0) / 50, 0, GW - 1.001); fz = np.clip((z - Z0) / 50, 0, GH - 1.001); i = fx.astype(int); j = fz.astype(int); u = fx - i; v = fz - j
    return A[..., j, i] * (1 - u) * (1 - v) + A[..., j, i + 1] * u * (1 - v) + A[..., j + 1, i] * (1 - u) * v + A[..., j + 1, i + 1] * u * v
# ---- bugünkü zemin sınıfları: 2 park, 3 çim, 4 orman, 5 mezarlık (4 m; x < 6500) ----
VT = ROOT + '/istanbul3d-v2-src/tools/'; S4 = np.zeros((3425, 3200), np.uint8); Image.MAX_IMAGE_PIXELS = None
S4[:1000] = np.array(Image.open(VT + 'zemin_sinif_n.png').resize((3200, 1000), 0)); S4[1000:] = np.array(Image.open(VT + 'zemin_sinif.png').resize((3200, 2425), 0))
def sinif(x, z): i = ((np.asarray(x) - X0) / 4).astype(int); j = ((np.asarray(z) - Z0) / 4).astype(int); ic = (i >= 0) & (i < 3200) & (j >= 0) & (j < 3425); return np.where(ic, S4[np.clip(j, 0, 3424), np.clip(i, 0, 3199)], 0)
def gurultu(x, z, s, k):
    G = np.random.default_rng(1000 + k).random((257, 257)); G[256] = G[0]; G[:, 256] = G[:, 0]; fx = (np.asarray(x) / s) % 256; fz = (np.asarray(z) / s) % 256; i = fx.astype(int); j = fz.astype(int); u = fx - i; v = fz - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v)
    return G[j, i] * (1 - u) * (1 - v) + G[j, i + 1] * u * (1 - v) + G[j + 1, i] * (1 - u) * v + G[j + 1, i + 1] * u * v
def serp(adim, kayma=0.42, x0=X0 + 8, x1=X1 - 8, z0=Z0 + 8, z1=Z1 - 8):
    """titretilmiş ızgara (satırlar kaydırılmış): cetvelle dizilmiş görünmez"""
    X, Z = np.meshgrid(np.arange(x0, x1, adim), np.arange(z0, z1, adim)); X = X + (np.arange(X.shape[0])[:, None] % 2) * adim / 2; X = X + rng.uniform(-kayma, kayma, X.shape) * adim; Z = Z + rng.uniform(-kayma, kayma, Z.shape) * adim; X = X.ravel(); Z = Z.ravel(); m = (X > x0) & (X < x1) & (Z > z0) & (Z < z1); return X[m], Z[m]
def icinde(P, x, z): return cv2_icinde(np.asarray(P, np.float32), x, z)
def cv2_icinde(P, x, z):
    c = np.zeros(len(x), bool); n = len(P)
    for i in range(n): (x0, z0), (x1, z1) = P[i], P[(i + 1) % n]; c ^= ((z0 > z) != (z1 > z)) & (x < (x1 - x0) * (z - z0) / (z1 - z0 + 1e-9) + x0)
    return c
# türler: 0 çınar / meşe, 1 servi, 2 fıstık çamı, 3 çam, 4 erguvan, 5 meyve (incir, dut, zeytin), 6 çalı (defne, sandal, maki), 7 kavak
YARI = np.array([5.4, 1.5, 4.8, 3.0, 2.7, 2.6, 1.9, 1.9, 8.6, 7.2, 6.4])                                        # taç yarıçapı (m, boy 1)
AG = []                                                                                        # (öncelik, x, z, tür, boy, [[b, d]…] , kendi yapısı)
def ekle(on, x, z, tur, boy, b, d=None, ic=None):
    n = len(x); AG.append(dict(on=np.full(n, on), x=np.asarray(x, float), z=np.asarray(z, float), tur=np.broadcast_to(tur, n).astype(int), boy=np.broadcast_to(boy, n).astype(float), b=np.broadcast_to(b, n).astype(float), d=np.broadcast_to(YOK if d is None else d, n).astype(float), ic=np.broadcast_to(ic if ic is not None else -1, n).astype(int), b2=np.full(n, float(YOK)), d2=np.full(n, float(YOK)), kor=np.zeros(n)))
def secim(p, n): return np.searchsorted(np.cumsum(np.asarray(p) / np.sum(p)), rng.random(n)).clip(0, len(p) - 1)

# ========== B: saray bahçeleri ve cami avluları ==========
BJ = json.load(open(GEN + '/bahce.json')); T1K = json.load(open(GEN + '/engel_t1.json')); KID = {k[7]: i for i, k in enumerate(T1K['kutu'])}
for x, z, tur, b, y, kim in BJ['bahce']: ekle(0, [x], [z], tur, b / (12.5 if tur == 1 else 13.0), y + rng.integers(2, 26), ic=KID.get(kim, -1))
if os.path.exists(GEN + '/agac_model.json'):                                                       # hazır modellere gömülü eski ağaçların yeri (zmodel.py): Mısır Çarşısı bahçesi
    q = np.array(json.load(open(GEN + '/agac_model.json')), float); ekle(0, q[:, 0], q[:, 1], np.where(rng.random(len(q)) < 0.8, 0, 1), rng.uniform(0.62, 0.9, len(q)), 1941 + rng.integers(0, 9, len(q)))
MODEL = json.load(open(OUT + '/meta.json'))['model']
CAMI = {'fatih': (1470, 1.25, 34), 'beyazit': (1506, 1.2, 22), 'suleymaniye': (1557, 1.25, 46), 'sehzade': (1548, 1.35, 40), 'sultanahmet': (1617, 1.3, 44), 'yavuzselim': (1522, 1.3, 22), 'mihrimahe': (1565, 1.2, 14), 'mihrimahu': (1548, 1.3, 8), 'nuruosmaniye': (1755, 1.15, 12), 'laleli': (1764, 1.2, 10), 'karaahmet': (1572, 1.3, 14), 'mahmutpasa': (1463, 1.4, 10),
        'ayasofya': (1490, 1.25, 26), 'ayairini': (1480, 1.6, 16), 'kariye': (1520, 1.5, 7), 'zeyrek': (1480, 1.3, 9), 'fethiye': (1600, 1.4, 8), 'gul': (1500, 1.4, 6), 'kucukayasofya': (1510, 1.4, 14), 'sokolluk': (1575, 1.25, 8), 'ibrahimpasa': (1560, 0.9, 10), 'nusretiye': (1830, 1.6, 10), 'ortakoy': (1858, 1.3, 6), 'dolmabahcecami': (1858, 1.4, 10), 'selimiye': (1835, 0.55, 40), 'tekfur': (1500, 1.3, 6), 'topkapi': (1480, 1.02, 70)}
for m, (y, f, n) in CAMI.items():
    if m not in MODEL: print('cami modeli yok', m); continue
    a = rng.uniform(0, 2 * math.pi, n); r = MODEL[m]['r'] * f * np.sqrt(rng.uniform(0.35, 1.0, n)); t = secim([0.34, 0.42, 0.06, 0, 0.07, 0.11], n); ekle(0, MODEL[m]['cx'] + r * np.cos(a), MODEL[m]['cz'] + r * np.sin(a), t, np.where(t == 0, rng.uniform(0.9, 1.45, n), rng.uniform(0.8, 1.2, n)), y + (rng.random(n) ** 1.6 * 160).astype(int))
for kim, y, n in (('eyup0', 1470, 14), ('atikvalide', 1590, 12), ('piyale', 1580, 14), ('camlicacami', 2019, 60)):
    q = T1K['kutu'][KID[kim]]; a = rng.uniform(0, 2 * math.pi, n); r = np.hypot(q[2], q[3]) * np.sqrt(rng.uniform(0.6, 1.5, n)); t = secim([0.45, 0.4, 0, 0, 0.05, 0.1], n); ekle(0, q[0] + r * np.cos(a), q[1] + r * np.sin(a), t, rng.uniform(0.8, 1.5, n), y + (rng.random(n) ** 1.5 * (120 if y < 2000 else 4)).astype(int))

# ========== A: bugünkü ağaçlar ==========
V = np.concatenate([np.fromfile(V2 + '/' + f, '<f4').reshape(-1, 4) for f in ('trees.bin', 'trees_n.bin')]).astype(float); vx, vz = V[:, 0], V[:, 2]; vk = np.maximum((V[:, 3] // 8).astype(int) - 1, 0); vs = V[:, 3] - 8 * (V[:, 3] // 8); vc = sinif(vx, vz)
MEZAR = [  # (x, z, yarıçap, ilk yıl, dolma yılı): TDV İslâm Ansiklopedisi (Karacaahmet, I. Murad devri), İstanbul Tarihi (Müslüman mezarlıkları), OSM alanları; bilinmeyenler köyün kuruluşuna göre yaklaşık
    (4015, 1480, 900, 1380, 1750), (3309, 999, 420, 1400, 1700), (-3853, -3163, 700, 1459, 1800), (-4039, -866, 620, 1455, 1800), (-3782, -1093, 500, 1455, 1800), (-4537, -127, 520, 1455, 1800), (-4284, -1299, 300, 1480, 1800), (-5017, 1478, 700, 1552, 1850), (-5505, 1773, 330, 1600, 1900),
    (-1636, -1611, 460, 1520, 1750), (-2176, -3000, 330, 1583, 1850), (-2258, -2603, 260, 1583, 1850), (-621, -2851, 640, 1859, 1935), (2468, -5568, 760, 1935, 1980), (6500, -6560, 420, 1455, 1850), (3854, -281, 300, 1690, 1900), (4696, -1567, 330, 1600, 1850), (3436, 2614, 330, 1855, 1900), (5052, -751, 330, 1640, 1900), (965, -4609, 460, 1888, 1960), (3923, -5526, 330, 1700, 1930), (4661, -5304, 300, 1700, 1930), (4092, -5079, 300, 1700, 1930)]
def mezarYil(x, z, u):
    b = np.full(len(x), np.nan)
    for mx, mz, r, y0, y1 in MEZAR[::-1]: m = np.hypot(x - mx, z - mz) < r; b[m] = y0 + (y1 - y0) * u[m] ** 1.3
    d = np.full(len(x), 1e9)
    for q in zev.OSM_C: d = np.minimum(d, np.hypot(x - q[0], z - q[1]) / (q[2] * 1.7))
    return np.where(np.isnan(b), np.where(d < 1, 1660 + 200 * u, 1952 + 40 * u), b)
import zev
PARK = [  # (x, z, yarıçap, ilk yıl, dolma yılı): None = eski koru (hep ağaçlık)
    (3078, -2770, 780, None, 0), (4925, -1388, 560, None, 0), (6162, -6797, 480, None, 0), (5138, -2038, 260, 1829, 1865), (300, 1200, 620, 1466, 1700), (1898, -1808, 460, 1850, 1870), (-1229, 1243, 260, 1458, 1700), (659, -1676, 170, 1941, 1946), (1150, -2300, 620, 1948, 1965), (-2780, 2720, 760, 2014, 2018), (-150, 1830, 330, 1880, 1930), (-4869, 481, 420, 1995, 2005), (4411, 4534, 600, 1984, 1995), (-1830, -4874, 520, 1985, 2000)]
u = rng.random(len(vx)); vb = np.full(len(vx), np.nan)
for mx, mz, r, y0, y1 in PARK[::-1]: m = (np.hypot(vx - mx, vz - mz) < r) & (vc != 5) & (vc != 4); vb[m] = -7000 if y0 is None else (y0 + (y1 - y0) * u[m])
hal = (vx < -900) & (vz < 250) & (kiyiD(vx, vz, KJ['maske'][-1]) < 260) & (vc != 5) & np.isnan(vb); vb[hal] = 1985 + 6 * u[hal]                                 # Haliç kıyı parkları (1984–86 temizliğinden sonra)
mar = (vz > 2150) & (kiyiD(vx, vz, KJ['maske'][-1]) < 260) & (vc != 5) & np.isnan(vb); vb[mar] = 1960 + 28 * u[mar]                                          # Marmara sahil yolu parkları
vb = np.where(vc == 5, mezarYil(vx, vz, u), vb); vb = np.where((vc == 4) & np.isnan(vb), -7000, vb)
L, nl = ndi.label((S4 == 2) | (S4 == 3)); hb = np.random.default_rng(5).random(nl + 1); lb = L[((vz - Z0) / 4).astype(int).clip(0, 3424), ((vx - X0) / 4).astype(int).clip(0, 3199)]; vb = np.where(np.isnan(vb), 1952 + 48 * hb[lb] + 8 * u, vb)
cm = np.zeros(len(vx), bool)                                                                     # tarihî cami bahçelerinde duran bugünkü ağaçlar: külliyeyle birlikte
for m, (y, f, n) in CAMI.items():
    if m in MODEL and m not in ('topkapi', 'selimiye'): q = (np.hypot(vx - MODEL[m]['cx'], vz - MODEL[m]['cz']) < MODEL[m]['r'] * 1.35) & (vb > y); vb[q] = y + (u[q] ** 1.6) * 220; cm |= q
vt = np.array([0, 1, 2, 3])[vk]; bog = (vx > 2300) & (vz < 300); r2 = rng.random(len(vx)); vt = np.where((vt == 0) & bog & (r2 < 0.10), 4, vt); vt = np.where((vt == 0) & (vc == 4) & (r2 > 0.86), 6, vt)
ekle(1, vx, vz, vt, vs * np.where(vt == 0, 0.86, 0.92), vb); AG[-1]['kor'][:] = 1; print('bugünkü ağaç', len(vx), 'sınıfa göre doğum ortancası', {c: int(np.median(vb[vc == c])) for c in (2, 3, 4, 5)})

# ========== M: servilikler ==========
x, z = serp(13.5); c = sinif(x, z); m = (c == 5) & (rng.random(len(x)) < 0.62); x, z = x[m], z[m]; u = rng.random(len(x)); t = secim([0.1, 0.82, 0.03, 0, 0.01, 0.01, 0.03], len(x)); ekle(2, x, z, t, rng.uniform(0.75, 1.25, len(x)), mezarYil(x, z, u))
YOKM = [  # yok olmuş servilikler: çokgen, ilk, dolma, ilk kesim, son yıl
    ([(-430, -780), (-370, -1040), (-640, -1250), (-820, -1060), (-620, -850)], 1500, 1700, 1860, 1914),                 # Tepebaşı – Kasımpaşa (Küçük Mezarlık): son bölümü 1914'te kaldırıldı
    ([(660, -1370), (720, -1560), (1060, -1540), (1270, -1330), (1010, -1070), (760, -1130)], 1560, 1720, 1850, 1938),       # Taksim – Ayazpaşa – Gümüşsuyu
    ([(590, -1800), (880, -1800), (850, -2060), (610, -2060)], 1560, 1720, 1840, 1866),                                  # Frenk mezarlığı (1863'te Feriköy'e taşındı)
    ([(640, -2080), (960, -2080), (1010, -2400), (700, -2430)], 1560, 1720, 1900, 1937),                                 # Pangaltı Ermeni mezarlığı
    ([(3700, 1900), (4250, 1900), (4420, 2600), (4950, 3350), (4800, 3560), (4180, 2820)], 1450, 1700, 1860, 1925)]           # Karacaahmet'in Ayrılık Çeşmesi – Söğütlüçeşme kolu
for P, y0, y1, y2, y3 in YOKM:
    P = np.array(P, float); x, z = serp(13.5, x0=P[:, 0].min(), x1=P[:, 0].max(), z0=P[:, 1].min(), z1=P[:, 1].max()); m = icinde(P, x, z) & (rng.random(len(x)) < 0.6); x, z = x[m], z[m]; u, w = rng.random(len(x)), rng.random(len(x)); ekle(2, x, z, secim([0.07, 0.9, 0.03], len(x)), rng.uniform(0.75, 1.25, len(x)), y0 + (y1 - y0) * u, y2 + (y3 - y2) * w)

# ========== S: bulvar ağaçları ==========
for P, y in (([(-2225, 1470), (-2730, 950), (-3425, 505), (-4325, 105)], 1958), ([(-2210, 1520), (-2925, 1300), (-3725, 850), (-4420, 340)], 1958), ([(-1200, 260), (-1600, 730), (-2000, 1175), (-2300, 1625)], 1943)):
    X = []; 
    for (ax, az), (bx, bz) in zip(P, P[1:]):
        L_ = math.hypot(bx - ax, bz - az); ux, uz = (bx - ax) / L_, (bz - az) / L_
        for s in np.arange(6, L_, 12.5):
            for o in (-19, 19) if y < 1950 else (-24, -3.5, 3.5, 24): X.append((ax + ux * s - uz * o + rng.uniform(-0.8, 0.8), az + uz * s + ux * o + rng.uniform(-0.8, 0.8)))
    X = np.array(X); ekle(3, X[:, 0], X[:, 1], np.where(rng.random(len(X)) < 0.93, 0, 2), rng.uniform(0.6, 0.85, len(X)), y + rng.integers(0, 8, len(X)), 0)      # 24.12.2026'da elle çizilen sıralar: ömürleri boş (yerlerini aşağıda gerçek yol kenarındakiler aldı); yalnız öteki ağaçların rastgele yeri değişmesin diye duruyor

# ========== O: bostan ve meyve bahçeleri ==========
sys.path.insert(0, ROOT + '/istanbul1453-src/tools'); import geo1453 as G1
def zon(x, z): zn, city = zev.zones(np.asarray(x, float), np.asarray(z, float)); return zn, city
HC = 95.0; cx, cz = np.meshgrid(np.arange(X0 + 60, X1 - 60, HC), np.arange(Z0 + 60, Z1 - 60, HC)); cx = (cx + rng.uniform(-22, 22, cx.shape)).ravel(); cz = (cz + rng.uniform(-22, 22, cz.shape)).ravel(); zn, city = zon(cx, cz); r = rng.random(len(cx)); LP = np.array(list(G1.LAND), float)
sd = np.full(len(cx), 1e9)
for a, b in zip(LP, LP[1:]): t = np.clip(((cx - a[0]) * (b[0] - a[0]) + (cz - a[1]) * (b[1] - a[1])) / ((b - a) ** 2).sum(), 0, 1); sd = np.minimum(sd, np.hypot(cx - a[0] - t * (b[0] - a[0]), cz - a[1] - t * (b[1] - a[1])))
koy = np.zeros(len(cx))
for q in zev.OSM_C:
    if q[0] > 1800 or q[1] < -1900: d = np.hypot(cx - q[0], cz - q[1]) / q[2]; koy = np.maximum(koy, np.where((d > 0.55) & (d < 1.9), 1.0, 0))
bol = [(city & (zn == 3) & (r < 0.24), 460, 800, 1955), (city & (zn == 2) & (r < 0.07), 760, 1300, 1900), ((np.hypot(cx + 2350, cz - 1980) < 420) & (r < 0.5), 1210, 1450, 1955), (~city & (sd < 620) & (cx < -3000) & (r < 0.26), 1470, 1700, 1985), (~city & (koy > 0) & (cx > 1800) & (r < 0.13), 1560, 1780, 1970), (~city & (koy > 0) & (cx <= 1800) & (r < 0.1), 1600, 1800, 1965), ((np.hypot(cx + 550, cz - 1500) < 900) & (r < 0.12), -560, -200, 180)]
OX = []
for m, y0, y1, y2 in bol:
    for i in np.nonzero(m & (egim(cx, cz) < 0.24))[0]:
        a = rng.uniform(0, math.pi); s = rng.uniform(8.2, 10.5); nu, nv = rng.integers(3, 7), rng.integers(3, 7); uu, vv = np.meshgrid((np.arange(nu) - (nu - 1) / 2) * s, (np.arange(nv) - (nv - 1) / 2) * s); uu = uu.ravel() + rng.normal(0, 0.7, nu * nv); vv = vv.ravel() + rng.normal(0, 0.7, nu * nv); k = rng.random(nu * nv) > 0.16; yy = y0 + (y1 - y0) * rng.random(); w = rng.random(nu * nv)
        OX.append(np.column_stack([cx[i] + uu * math.cos(a) - vv * math.sin(a), cz[i] + uu * math.sin(a) + vv * math.cos(a), np.full(nu * nv, yy) + rng.integers(0, 12, nu * nv), np.where(w < 0.4, YOK, y2 + rng.integers(-30, 40, nu * nv))])[k])
OX = np.concatenate(OX); ekle(4, OX[:, 0], OX[:, 1], np.where(rng.random(len(OX)) < 0.95, 5, 0), rng.uniform(0.75, 1.15, len(OX)), OX[:, 2], OX[:, 3])

# ========== dönemlere göre yoğunluk alanından ömür: r < W(t) iken yaşar ==========
def omur(W, r, h):
    """W: (dönem, n); doğar: W > r, ölür: W < r·h (küçük h: bir kez tutmuş ağaç kolay kesilmez). Dönem arası yıl doğrusal kestirimle. → ilk iki yaşam aralığı"""
    n = W.shape[1]; o = np.full((n, 4), float(YOK)); c = np.zeros(n, int); al = W[0] > r; o[al, 0] = -7000
    for k in range(1, KA):
        dg = ~al & (W[k] > r); f = np.clip((r - W[k - 1]) / np.maximum(W[k] - W[k - 1], 1e-6), 0.02, 0.98); y = YA[k - 1] + (YA[k] - YA[k - 1]) * f; i = np.nonzero(dg & (c < 2))[0]; o[i, 2 * c[i]] = y[i]
        ol = al & (W[k] < r * h); f = np.clip((W[k - 1] - r * h) / np.maximum(W[k - 1] - W[k], 1e-6), 0.02, 0.98); y = YA[k - 1] + (YA[k] - YA[k - 1]) * f; j = np.nonzero(ol & (c < 2))[0]; o[j, 2 * c[j] + 1] = y[j]; c[j] += 1; al = (al | dg) & ~ol
    return o
def ekleO(on, x, z, t, boy, o): m = o[:, 0] < YOK; ekle(on, x[m], z[m], t[m], boy[m], o[m, 0], o[m, 1]); AG[-1]['b2'] = o[m, 2]; AG[-1]['d2'] = o[m, 3]

# ========== G: ev aralarındaki bahçe ağaçları ==========
x, z = serp(16.0); K = izg(KENT, x, z); m = K.max(0) > 0.05; x, z, K = x[m], z[m], K[:, m]
#            -6500 -600 -340  210  330  450  565  750  1150 1205 1350 1453 1481 1588 1670 1786 1908 1950 1990 2026
ERA_G = np.array([0, .10, .10, .10, .10, .10, .10, .15, .14, .14, .18, .20, .20, .24, .25, .26, .20, .17, .09, .10])
W = ERA_G[:, None] * sst(0.02, 0.22, K) * (1 - 0.5 * sst(0.5, 0.95, K)); r = rng.random(len(x)); o = omur(W, r, 0.25); y = np.where(o[:, 0] < 0, 0, o[:, 0]); t = np.where(y < 1455, secim([0.27, 0.13, 0.06, 0.03, 0.07, 0.42, 0.02], len(x)), np.where(y < 1925, secim([0.22, 0.27, 0.05, 0, 0.08, 0.35, 0.01, 0.02], len(x)), secim([0.5, 0.06, 0.1, 0.14, 0.04, 0.12, 0, 0.04], len(x))))
ekleO(5, x, z, t, rng.uniform(0.6, 1.15, len(x)), o)

# ========== N: doğal örtü ==========
x, z = serp(23.0); m = np.max([kiyiD(x, z, k) for k in range(len(KQ))], 0) > 14; x, z = x[m], z[m]; e = egim(x, z); h = yer(x, z); c = sinif(x, z); dk = kiyiD(x, z, KJ['maske'][6]); KY = izg(KENTY, x, z); K = izg(KENT, x, z)
oba = gurultu(x, z, 640, 1) * 0.5 + gurultu(x, z, 260, 2) * 0.32 + gurultu(x, z, 110, 3) * 0.18; P = 0.07 + 0.85 * sst(0.385, 0.62, oba + 0.10 * sst(0.05, 0.25, e))                                     # orman öbekleri ve açıklıklar
ERA_N = np.array([1.0, .88, .82, .72, .64, .52, .46, .56, .48, .48, .58, .60, .57, .50, .45, .40, .30, .25, .17, .17])
ova = sst(-2900, -4700, x) * sst(-3900, -2400, z); bogaz = sst(1500, 2600, x) * sst(1200, -600, z) * (1 - sst(1300, 2600, np.abs(dk))); koru = np.where(c == 4, 1.0, 0.0); dik = sst(0.16, 0.34, e)
W = P[None] * ERA_N[:, None] * (1 - 0.92 * sst(0.012, 0.16, KY)) * (1 - 0.95 * sst(0.05, 0.3, K)); W[1:] *= (1 - 0.62 * ova)[None]; W[4:18] *= (1 + 0.55 * bogaz)[None]; W = np.maximum(W, 0.34 * dik[None] * P[None] * (ERA_N ** 0.35)[:, None] * (1 - sst(0.1, 0.4, K))); W = np.maximum(W, 0.72 * koru[None]); W[18:] *= np.where((c == 2) | (c == 3) | (c == 5), 0.35, 1.0)[None]
sic = zon(x, z)[1]; TARLA = np.array([1, .8, .62, .4, .22] + [.42] * (KA - 5)); W *= np.where(sic[None], TARLA[:, None], 1.0)                                        # sonradan surla çevrilen yarımada: kentin tarlası ve bağı, orman erken açılır
W *= (0.25 + 0.75 * sst(14, 90, dk))[None]; r = rng.random(len(x)); o = omur(W, r, 0.8)
q = secim([0.60, 0, 0.05, 0.11, 0.03, 0, 0.21], len(x)); q = np.where((bogaz > 0.3) & (dk < 900) & (rng.random(len(x)) < 0.13), 4, q); q = np.where((dk < 500) & (rng.random(len(x)) < 0.14), 2, q); q = np.where((h > 95) & (rng.random(len(x)) < 0.18), 3, q)
for s in BJ['akarsu']:                                                                           # dere boyu: çınar ve kavak
    for a, b in zip(s['g'], s['g'][1:]): t = np.clip(((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2), 0, 1); dd = np.hypot(x - a[0] - t * (b[0] - a[0]), z - a[1] - t * (b[1] - a[1])); q = np.where(dd < 55, np.where(rng.random(len(x)) < 0.45, 7, 0), q)
ob = (rng.random(len(x)) < 0.9 * sst(0.22, 0.6, P)) & (c != 4) & (dk > 25); q = np.where(ob & (q == 0), 8, np.where(ob & (q == 3), 9, np.where(ob & (q == 6), 10, q)))                      # ormanın içi: tek ağaç yerine koruluk öbeği
cam = np.hypot(x - 7546, z + 453) < 420; q = np.where(cam & (rng.random(len(x)) < 0.75), 2, q)                                                                                                       # Çamlıca tepesi
ekleO(6, x, z, q, np.where(q > 7, rng.uniform(0.95, 1.4, len(x)), rng.uniform(0.7, 1.2, len(x))), o)

# ========== S: cadde ağaçları, yolun gerçek kenarında (zyol.py: gen/bulvar.json) ==========
rg2 = np.random.default_rng(1957); X = []
for q in json.load(open(GEN + '/bulvar.json')):
    P = np.array(q['P']); L_ = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; eski = q['yil'] < 1900
    for yan in (-1, 1):
        t = np.arange(rg2.uniform(3, 10), L_[-1] - 3, 12.6); t = t + rg2.uniform(-1.1, 1.1, len(t))
        if not len(t): continue
        a, b = (np.column_stack([np.interp(np.clip(t + e, 0, L_[-1]), L_, P[:, j]) for j in (0, 1)]) for e in (-2.0, 2.0)); u = (b - a) / np.maximum(np.hypot(*(b - a).T), 1e-6)[:, None]; m = (a + b) / 2 + np.column_stack([-u[:, 1], u[:, 0]]) * yan * (q['hw'] + 1.25)
        X.append(np.column_stack([m, np.where(rg2.random(len(t)) < 0.94, 0, 2), rg2.uniform(0.95, 1.25, len(t)) if eski else rg2.uniform(0.62, 0.9, len(t)), q['yil'] + rg2.integers(0, 6, len(t))]))
nS = sum(((a['x'] > X0 + 6) & (a['x'] < X1 - 6) & (a['z'] > Z0 + 6) & (a['z'] < Z1 - 6)).sum() for a in AG); X = np.vstack(X); X = X[(X[:, 0] > X0 + 7) & (X[:, 0] < X1 - 7) & (X[:, 1] > Z0 + 7) & (X[:, 1] < Z1 - 7)]; ekle(3, X[:, 0], X[:, 1], X[:, 2], X[:, 3], X[:, 4]); print('cadde ağacı adayı', len(X))

# ========== birleştir, engelleri çıkar ==========
A = {k: np.concatenate([a[k] for a in AG]) for k in AG[0]}; ic = (A['x'] > X0 + 6) & (A['x'] < X1 - 6) & (A['z'] > Z0 + 6) & (A['z'] < Z1 - 6); A = {k: v[ic] for k, v in A.items()}; n = len(A['x']); print('aday', n, 'takıma göre', np.bincount(A['on'].astype(int)).tolist())
KT = cKDTree(np.column_stack([A['x'], A['z']])); yari = YARI[A['tur']] * A['boy']; EI, EB, ED = [], [], []                                                                                       # engel çiftleri: (ağaç, ilk yıl, son yıl)
def engel(i, b, d): EI.append(np.asarray(i, np.int64)); EB.append(np.broadcast_to(b, len(i)).astype(float)); ED.append(np.broadcast_to(d, len(i)).astype(float))
pay = np.where(A['kor'] > 0, 0.25, np.where(A['tur'] > 7, 0.72 * yari, np.minimum(2.4, 0.5 + 0.38 * yari))); PMAX = 7.5                                                                                                                # gövdenin duvara en az uzaklığı
for ad in ('biz', 'osm', 'mod'):
    q = np.frombuffer(oku(f'ev_{ad}.bin'), dtype=[('x', '<u2'), ('z', '<u2'), ('w', '<u2'), ('d', '<u2'), ('h', '<u2'), ('a', 'u1'), ('wl', 'u1'), ('rf', 'u1'), ('_', 'u1'), ('L', '<i2', 6)]); hx, hz, hw, hd, ha = X0 + q['x'] / 4, Z0 + q['z'] / 4, q['w'] / 10, q['d'] / 10, q['a'] / 255.999 * np.pi; LF = q['L'].astype(float)
    R = np.hypot(hw, hd) / 2 + PMAX; top = 0
    for s in range(0, len(hx), 40000):
        e_ = slice(s, s + 40000); nb = KT.query_ball_point(np.column_stack([hx[e_], hz[e_]]), R[e_], workers=-1); ln = np.array([len(v) for v in nb]); 
        if not ln.sum(): continue
        ti = np.concatenate([np.asarray(v, np.int64) for v in nb if len(v)]); hi = np.repeat(np.arange(s, s + len(nb)), ln); dx = A['x'][ti] - hx[hi]; dz = A['z'][ti] - hz[hi]; ca, sa = np.cos(ha[hi]), np.sin(ha[hi]); U = np.abs(dx * ca + dz * sa); Q = np.abs(-dx * sa + dz * ca); m = (U < hw[hi] / 2 + pay[ti]) & (Q < hd[hi] / 2 + pay[ti]); ti, hi = ti[m], hi[m]; top += len(ti)
        for k in (0, 2, 4): g = LF[hi, k] < YOK; engel(ti[g], LF[hi[g], k], LF[hi[g], k + 1])
    print('  ev engeli', ad, len(hx), 'ev,', top, 'çakışma')
YL = np.load(GEN + '/yol.npz'); rc = np.repeat(np.arange(len(YL['bas']) - 1), np.diff(YL['bas'])); i0 = np.nonzero(rc[:-1] == rc[1:])[0]; ry = rc[i0]                                  # yollar: üstüne yol gelen ağaç o yıl kesilir, kenarındaki kalır
PA, PB, WY, TY, KTY = YL['P'][i0].astype(float), YL['P'][i0 + 1].astype(float), YL['hw'][ry].astype(float), YL['tur'][ry], YL['kat'][ry]; WY = np.where(KTY == 7, np.where(TY == 5, 2.6, 0.0), WY) + np.select([KTY == 8, KTY == 7, TY == 0, TY == 1], [1.0, 0.6, 0.2, 0.35], 0.65); top = 0
payY = np.where(A['tur'] > 7, 0.5 * yari, np.where(A['kor'] > 0, 0.0, 0.1))
for s0 in range(0, len(PA), 40000):
    e_ = slice(s0, s0 + 40000); a, b = PA[e_], PB[e_]; ab = b - a; l2 = np.maximum((ab ** 2).sum(1), 1e-6); nb = KT.query_ball_point((a + b) / 2, np.sqrt(l2) / 2 + WY[e_] + 4.4, workers=-1); ln = np.array([len(v) for v in nb])
    if not ln.sum(): continue
    ti = np.concatenate([np.asarray(v, np.int64) for v in nb if len(v)]); h = np.repeat(np.arange(len(nb)), ln); d = np.column_stack([A['x'][ti], A['z'][ti]]) - a[h]; t = np.clip((d * ab[h]).sum(1) / l2[h], 0, 1); m = np.hypot(*(d - t[:, None] * ab[h]).T) < WY[e_][h] + payY[ti]; ti, h, t = ti[m], h[m], t[m]; k0, k1 = i0[e_][h], i0[e_][h] + 1; top += len(ti)
    engel(ti, np.maximum(-7000, YL['b'][k0] + (YL['b'][k1] - YL['b'][k0]) * t), np.minimum(YOK, YL['g'][k0] + (YL['g'][k1] - YL['g'][k0]) * t))
print('  yol engeli', len(PA), 'yol parçası,', top, 'çakışma')
for i, (ex, ez, hu, hv, ea, y0, y1) in enumerate(json.load(open(GEN + '/engel.json'))): dx, dz = A['x'] - ex, A['z'] - ez; c_, s_ = math.cos(ea), math.sin(ea); m = (np.abs(dx * c_ + dz * s_) < hu + pay) & (np.abs(-dx * s_ + dz * c_) < hv + pay) & (A['ic'] != i); engel(np.nonzero(m)[0], y0, min(y1, YOK))
E_ = np.load(GEN + '/engel.npz'); jj = ((A['z'] - Z0) / 4).astype(int).clip(0, E_['B0'].shape[0] - 1); ii = ((A['x'] - X0) / 4).astype(int).clip(0, E_['B0'].shape[1] - 1); b0 = E_['B0'][jj, ii].astype(int); m = (b0 < YOK) & ~((A['on'] == 0) & (A['b'] > 1940) & (A['b'] < 1950)); engel(np.nonzero(m)[0], b0[m], YOK)      # Mısır Çarşısı bahçesinin ağaçları ızgarada görünür (yerleri modelden): onlar kalır
EH = np.load(GEN + '/engel_h.npz'); EO = json.load(open(GEN + '/engel_t1.json'))['omur']                                             # sur-ı sultani ızgaraya girmez (içinde bahçe var): duvarının oturduğu gözler ayrıca
sg = np.zeros(E_['B0'].shape, bool); sg[EH['m_surisultani_y'], EH['m_surisultani_x']] = True; engel(np.nonzero(sg[jj, ii])[0], *EO['surisultani'][:2])
for k in json.load(open(OUT + '/kucuk.json')): i = np.asarray(KT.query_ball_point([k[1], k[2]], k[4] * 0.72 + 7.5), np.int64); i = i[np.hypot(A['x'][i] - k[1], A['z'][i] - k[2]) < k[4] * 0.72 + np.maximum(2.5, pay[i])]; engel(i, k[5], k[6])
def cizgiD(H):
    d = np.full(n, 1e9)
    for a, b in zip(H, H[1:]):
        L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 + 1e-9; t = np.clip(((A['x'] - a[0]) * (b[0] - a[0]) + (A['z'] - a[1]) * (b[1] - a[1])) / L2, 0, 1); d = np.minimum(d, np.hypot(A['x'] - a[0] - t * (b[0] - a[0]), A['z'] - a[1] - t * (b[1] - a[1])))
    return d
for c_ in BJ['cizgi']:
    if c_['kur'] in ('zincir', 'mendirek'): continue
    ek = {'sur': 5.5, 'yedikule': 6, 'cadde': c_['w'] / 2 + 1.5, 'rihtim': c_['w'], 'kopru': c_['w'] / 2 + 2}[c_['kur']]
    for H in c_['hat'] if isinstance(c_['hat'][0][0], list) else [c_['hat']]: engel(np.nonzero(cizgiD(H) < ek + pay)[0], c_['y0'], c_['y1'])
for s in BJ['akarsu']: engel(np.nonzero(cizgiD(s['g']) < s['w'] / 2 + np.maximum(1.5, pay * 0.8))[0], s['y0'], s['y1'])
YK = [y for y in KJ['yil']] + [2100]; DK = np.stack([kiyiD(A['x'], A['z'], m) for m in KJ['maske']] + [kiyiD(A['x'], A['z'], KJ['maske'][-1])])                                                    # denizdeyken ağaç olmaz
for k in range(len(YK) - 1):                                                                       # kıyı iki anahtar yıl arasında doğrusal ilerler (tarayıcıdaki hesapla aynı): suyun geldiği ya da çekildiği yıl
    a, b = DK[k] - 4.6 - pay, DK[k + 1] - 4.6 - pay; ya, yb = YK[k] - (900 if k == 0 else 0), YK[k + 1]; f = YK[k] + (YK[k + 1] - YK[k]) * np.clip(a / np.where(np.abs(a - b) < 1e-6, 1e-6, a - b), 0, 1)
    m = (a < 0) & (b < 0); engel(np.nonzero(m)[0], ya, yb + 1); m = (a >= 0) & (b < 0); engel(np.nonzero(m)[0], f[m], yb + 1); m = (a < 0) & (b >= 0); engel(np.nonzero(m)[0], ya, f[m] + 1)

EI = np.concatenate(EI); EB = np.concatenate(EB); ED = np.concatenate(ED); s = np.lexsort((EB, EI)); EI, EB, ED = EI[s], EB[s], ED[s]; bas = np.searchsorted(EI, np.arange(n + 1)); rj = np.vstack([rng.random((nS, 3)), rg2.random((n - nS, 3))])
def cikar(L, i):
    """yaşam aralıklarından engel aralıklarını çıkarır; engel kalkınca ağaç 6–60 yıl sonra yeniden çıkar"""
    for j in range(bas[i], bas[i + 1]):
        b, d = EB[j], ED[j]; o = []
        for p, q in L:
            if d <= p or b >= q: o.append((p, q)); continue
            if b > p + 3: o.append((p, b))
            g = d + 6 + 54 * rj[i, j % 3]
            if g < q - 12: o.append((g, q))
        L = o
        if not L: break
    return L
OM = [None] * n; ORT = lambda p, q: sum(1 for y in CAPA if p <= y < q)
for i in range(n):
    L = [(A['b'][i], A['d'][i])] + ([(A['b2'][i], A['d2'][i])] if A['b2'][i] < YOK else []); L = [(p, q) for p, q in L if q - p > 8]; L = cikar(L, i) if L and bas[i] < bas[i + 1] else L; L = [(p, q) for p, q in L if q - p > 12 and (ORT(p, q) or q - p > 40)]
    if len(L) > 2: L = sorted(sorted(L, key=lambda a: -(ORT(*a) + (a[1] - a[0]) / 1e4))[:2])
    OM[i] = L
# ========== aynı yıllarda iç içe duran ağaçlar: önceliği düşük olan çekilir ==========
oncelik = A['on'] * 10 + np.r_[rng.random(nS), rg2.random(n - nS)]; pr = KT.query_pairs(13.0, output_type='ndarray'); dd = np.hypot(A['x'][pr[:, 0]] - A['x'][pr[:, 1]], A['z'][pr[:, 0]] - A['z'][pr[:, 1]]); yk = 0.62 * (yari[pr[:, 0]] + yari[pr[:, 1]]); m = dd < np.maximum(2.2, yk); m &= ~((A['kor'][pr[:, 0]] > 0) & (A['kor'][pr[:, 1]] > 0) & (dd > 2.8)); pr = pr[m]; a_, b_ = pr[:, 0], pr[:, 1]; sw = oncelik[a_] > oncelik[b_]; ust = np.where(sw, b_, a_); alt = np.where(sw, a_, b_); kesis = 0
for k in np.argsort(oncelik[ust]):
    p, q = ust[k], alt[k]
    if not OM[p] or not OM[q]: continue
    L = OM[q]
    for b, d in OM[p]:
        o = []
        for s0, s1 in L:
            if d <= s0 or b >= s1: o.append((s0, s1)); continue
            kesis += 1
            if b > s0 + 12: o.append((s0, b))
            if d + 4 < s1 - 12: o.append((d + 4, s1))
        L = o
    OM[q] = sorted(sorted(L, key=lambda a: -(ORT(*a) + (a[1] - a[0]) / 1e4))[:2])
sag = np.array([i for i in range(n) if OM[i]]); say = [int(sum(1 for i in sag if any(p <= y < q for p, q in OM[i]))) for y in CAPA]; print('iç içe düzeltme', kesis, '; kalan ağaç', len(sag), 'takıma göre', np.bincount(A['on'][sag].astype(int)).tolist()); print('dönemlere göre yaşayan', dict(zip(CAPA, say)))
kal = sum(1 for i in sag if OM[i][0][0] <= -600 and OM[i][-1][1] >= YOK and len(OM[i]) == 1); print('Antik Çağ öncesinden bugüne kesintisiz', kal, '; tür', np.bincount(A['tur'][sag], minlength=8).tolist())
# ========== yaz: ağaç başına 14 bayt, sütun sütun (x, z, b1, d1, b2, d2: 2'şer bayt; tür, boy: 1'er). karo (975 × 914 m) içinde rastgele sıra: telefon her karonun ilk bölümünü çizer ==========
TW_, TD_ = 975, 914; ko = ((A['z'][sag] - Z0) // TD_).astype(int) * 16 + ((A['x'][sag] - X0) // TW_).astype(int); s = np.lexsort((rng.random(len(sag)) - np.isin(A['on'][sag], (0, 3)), ko)); sag = sag[s]; out = np.zeros(len(sag), dtype=[('x', '<u2'), ('z', '<u2'), ('t', 'u1'), ('s', 'u1'), ('L', '<i2', 4)])
out['x'] = np.round((A['x'][sag] - X0) * 4); out['z'] = np.round((A['z'][sag] - Z0) * 4); out['t'] = A['tur'][sag]; out['s'] = np.clip(np.round(A['boy'][sag] * 12.5) * 8, 32, 248); LL = np.full((len(sag), 4), YOK)
for k, i in enumerate(sag):
    for j, (p, q) in enumerate(OM[i]): LL[k, 2 * j] = -7000 if p <= -6500 else int(round(p)); LL[k, 2 * j + 1] = int(min(YOK, round(q)))
out['L'] = LL; B_ = b''.join(np.ascontiguousarray(out[k][:, j] if k == 'L' else out[k]).tobytes() for k, j in [('x', 0), ('z', 0), ('L', 0), ('L', 1), ('L', 2), ('L', 3), ('t', 0), ('s', 0)]); open(OUT + '/agac.bin', 'wb').write(B_); print('agac.bin', len(out), 'ağaç', len(B_), 'bayt, gz', len(gzip.compress(B_, 9)))
np.savez_compressed(GEN + '/agac_son.npz', x=A['x'][sag], z=A['z'][sag], t=A['tur'][sag], s=A['boy'][sag], on=A['on'][sag], L=LL)
