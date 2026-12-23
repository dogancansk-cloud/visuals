# İstanbul zaman haritası — sıradan evler: üç takım (Bizans havuzu, Osmanlı / Kauffer 1786, bugünkü binalar) ve her evin ömrü.
# Çıktı: data/ev_biz.bin, ev_osm.bin, ev_mod.bin (kayıt: x, z u16 [0,25 m]; w, d, h u16 [dm]; açı u8; duvar u8; çatı u8 [bit7: düz çatı]; boş u8; 3 × [doğum, ölüm] i16)
#        data/kent.bin (dönem çapalarında 50 m ızgarada yerleşim yoğunluğu, u8), data/agac.bin
# Evlerin YERİ kaynak haritalardan gelir (1453 haritası, Kauffer 1786, Overture / OSM bugünkü binalar); ÖMÜRLERİ modeldir:
# semtlerin kuruluş ve dolma yılları, nüfus eğrisi ve yangın alanları aşağıdaki tablolardan hesaplanır (tek tek evler temsilîdir).
import gzip, sys, os, struct, lzma, glob; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import *
rng = np.random.default_rng(1453)
YOK = 32000                                    # "hiç ölmez"

# ---------- yardımcılar ----------
_NZ = {}
def noise(x, z, s, seed=0):
    """0..1 arası yumuşak gürültü (ölçek s metre)"""
    k = (s, seed)
    if k not in _NZ: r = np.random.default_rng(1000 + seed * 7 + int(s)); _NZ[k] = r.random((int((Z1 - Z0) / s) + 4, int((X1 - X0) / s) + 4)).astype(np.float32)
    G = _NZ[k]; fx = (np.asarray(x) - X0) / s + 1; fz = (np.asarray(z) - Z0) / s + 1; i = np.clip(np.floor(fx).astype(int), 0, G.shape[1] - 2); j = np.clip(np.floor(fz).astype(int), 0, G.shape[0] - 2)
    u = np.clip(fx - i, 0, 1); v = np.clip(fz - j, 0, 1); u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v)
    return G[j, i] * (1 - u) * (1 - v) + G[j, i + 1] * u * (1 - v) + G[j + 1, i] * (1 - u) * v + G[j + 1, i + 1] * u * v
def inpoly(P, x, z):
    P = np.asarray(P, float); c = np.zeros(len(x), bool); j = len(P) - 1
    for i in range(len(P)):
        a, b = P[i], P[j]
        with np.errstate(divide='ignore', invalid='ignore'): c ^= ((a[1] > z) != (b[1] > z)) & (x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0])
        j = i
    return c
def growth(x, z, C, default):
    """Semt merkezleri: (cx, cz, yarıçap, ilk yıl, dolma yılı). Her ev için en erken yıl."""
    t = np.full(len(x), float(default))
    for cx, cz, r, t0, t1 in C:
        d = np.hypot(x - cx, z - cz) / r; t = np.minimum(t, np.where(d < 1, t0 + (t1 - t0) * d ** 1.3, 1e9))
    return t
def corners(H, f=0.5):
    """evlerin 5 örnek noktası (merkez + dört yarı köşe)"""
    ca, sa = np.cos(H['a']), np.sin(H['a']); out = [(H['x'], H['z'])]
    for s, t in ((-f, -f), (f, -f), (f, f), (-f, f)): out.append((H['x'] + ca * H['w'] * s * 0.5 - sa * H['d'] * t * 0.5, H['z'] + sa * H['w'] * s * 0.5 + ca * H['d'] * t * 0.5))
    return out
RS = 2.0; RW, RH = int((X1 - X0) / RS), int((Z1 - Z0) / RS)
def raster_min(H, val):
    """ayak izlerini 2 m ızgaraya 'en küçük değer' olarak basar (int16; boş = 32767)"""
    img = np.full((RH, RW), 32767, np.int16); o = np.argsort(-val)                    # büyük değer önce, küçük üstüne yazar
    ca, sa = np.cos(H['a']), np.sin(H['a'])
    for i in o:
        hw, hd = H['w'][i] / 2, H['d'][i] / 2; cx, cz = H['x'][i], H['z'][i]; c, s = ca[i], sa[i]
        P = np.array([[cx + c * a - s * b, cz + s * a + c * b] for a, b in ((-hw, -hd), (hw, -hd), (hw, hd), (-hw, hd))]); cv2.fillConvexPoly(img, np.round((P - [X0, Z0]) / RS).astype(np.int32), int(val[i]))
    return img
def sample_min(img, H, need=2):
    """her ev için örnek noktalarındaki en küçük değer; en az 'need' nokta doluysa"""
    V = []
    for px, pz in corners(H): V.append(img[np.clip(((pz - Z0) / RS).astype(int), 0, RH - 1), np.clip(((px - X0) / RS).astype(int), 0, RW - 1)])
    V = np.array(V); n = (V < 32767).sum(0); m = V.min(0); return np.where(n >= need, m, 32767)

# ---------- kaynak takımlar ----------
def load1453():
    a = np.fromfile(D1453 + '/houses.bin', '<i2').reshape(-1, 7).astype(np.float64)
    return dict(x=a[:, 0] / 2, z=a[:, 1] / 2, w=a[:, 2] / 10, d=a[:, 3] / 10, h=a[:, 4] / 10, a=np.radians(a[:, 5] / 10), st=a[:, 6].astype(int))
def load1786():
    m = json.load(open(D1786 + '/meta.json')); R = []
    for f in sorted(glob.glob(D1786 + '/h_*.bin')):
        rx, rz = [int(v) for v in os.path.basename(f)[2:-4].split('_')]; r = np.fromfile(f, dtype=[('x', '<u2'), ('z', '<u2'), ('a', '<u2'), ('y', '<i2'), ('w', 'u1'), ('d', 'u1'), ('h', 'u1'), ('f', 'u1')])
        R.append(np.c_[m['x0'] + rx * m['reg'] + r['x'] * 0.04, m['z0'] + rz * m['reg'] + r['z'] * 0.04, r['w'] / 10, r['d'] / 10, r['h'] / 10, r['a'] / 65535 * 2 * math.pi, r['f']])
    a = np.vstack(R); ok = (a[:, 0] > X0 + 10) & (a[:, 0] < X1 - 10) & (a[:, 1] > Z0 + 10) & (a[:, 1] < Z1 - 10); a = a[ok]
    return dict(x=a[:, 0], z=a[:, 1], w=a[:, 2], d=a[:, 3], h=a[:, 4], a=a[:, 5], st=a[:, 6].astype(int))
def loadv2():
    m = json.load(open(V2 + '/meta.json')); out = []
    for f in sorted(glob.glob(V2 + '/b_*.bin')):
        rx, rz = [int(v) for v in os.path.basename(f)[2:-4].split('_')]; ox, oz = m['x0'] + rx * m['reg'] - 200, m['z0'] + rz * m['reg'] - 200
        b = open(f, 'rb').read(); n = struct.unpack_from('<I', b, 0)[0]; o = 4
        for _ in range(n):
            nv, fl, wall, rc, h, by = struct.unpack_from('<BBBBHh', b, o); o += 8; P = (np.frombuffer(b, '<u2', nv * 2, o).reshape(-1, 2) * 0.04 + [ox, oz]).astype(np.float32); o += nv * 4
            (cx, cz), (w, d), an = cv2.minAreaRect(P); A = abs(cv2.contourArea(P))
            if A < 14: continue
            if d > w: w, d, an = d, w, an + 90
            if w * d > A * 1.45 and A > 250: k = math.sqrt(A * 1.2 / (w * d)); w *= k; d *= k              # L / U biçimli büyük yapılar: dikdörtgeni alana göre küçült
            out.append((cx, cz, w, d, h / 10, math.radians(an % 180), wall, rc, fl & 7, A))
    a = np.array(out); return dict(x=a[:, 0], z=a[:, 1], w=a[:, 2], d=a[:, 3], h=a[:, 4], a=a[:, 5], wall=a[:, 6].astype(int), rc=a[:, 7].astype(int), roof=a[:, 8].astype(int), A=a[:, 9])
def loadeast(v2):
    r = np.frombuffer(lzma.decompress(open(HERE + '/../ham/dogu.bin', 'rb').read()), dtype=[('x', '<u2'), ('z', '<u2'), ('w', '<u2'), ('d', '<u2'), ('a', 'u1'), ('h', '<u2'), ('f', 'u1'), ('n', 'u1')])
    x = r['x'] / 2 - 6400.; z = r['z'] / 2 - 8000.; w = r['w'] / 10.; d = r['d'] / 10.; A = w * d * r['f'] / 255.
    # v2 verisinin kapsamadığı yer: x > 6500 (ya da v2'de yakınında bina olmayanlar)
    occ = np.zeros((RH, RW), bool); occ[np.clip(((v2['z'] - Z0) / RS).astype(int), 0, RH - 1), np.clip(((v2['x'] - X0) / RS).astype(int), 0, RW - 1)] = 1; occ = cv2.dilate(occ.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
    ok = (x > X0 + 10) & (x < X1 - 10) & (z > Z0 + 10) & (z < Z1 - 10) & ~occ[np.clip(((z - Z0) / RS).astype(int), 0, RH - 1), np.clip(((x - X0) / RS).astype(int), 0, RW - 1)] & (x > 6460) & (A > 14)
    x, z, w, d, A, r = x[ok], z[ok], w[ok], d[ok], A[ok], r[ok]; k = np.where((w * d > A * 1.45) & (A > 250), np.sqrt(A * 1.2 / (w * d)), 1.0); w = w * k; d = d * k
    n = len(x); u = rng.random(n); h = r['h'] / 10.
    hm = np.where(A < 60, 4 + u * 3, np.where(A < 180, 7 + u * 7 + noise(x, z, 400, 5) * 5, np.where(A < 700, 9 + u * 9 + noise(x, z, 400, 5) * 8, 8 + u * 10)))        # yüksekliği bilinmeyenler: alan + semte göre
    h = np.where(h > 0, h, hm); flat = (A > 500) | ((h > 16) & (u < 0.6)) | ((h > 11) & (u < 0.25))
    return dict(x=x, z=z, w=w, d=d, h=h, a=r['a'] / 255.999 * math.pi, wall=rng.integers(0, 9, n), rc=np.where(flat, 7 + rng.integers(0, 4, n), rng.integers(0, 6, n)), roof=np.where(flat, 0, 1), A=A)

# ---------- palet (main.js ile aynı sıra) ----------
DUVAR = [(206, 158, 126), (214, 176, 150), (222, 212, 192), (198, 170, 140), (188, 176, 156), (176, 150, 120),                                  # 0-5 Bizans: tuğla / taş
         (236, 230, 216), (214, 178, 110), (176, 96, 72), (226, 204, 150), (170, 150, 128), (220, 170, 150), (170, 180, 186), (240, 228, 200),    # 6-13 Osmanlı ahşap ev: beyaz, aşı sarısı, aşı kırmızısı, …
         (196, 168, 128), (184, 150, 110)]                                                                                                     # 14-15 kerpiç / çit (tarih öncesi, köy)
CATI = [(178, 92, 62), (168, 98, 70), (190, 110, 78), (124, 134, 148), (176, 160, 110), (170, 148, 112)]                                          # 0-2 kiremit, 3 kurşun, 4 saz, 5 toprak dam
V2PAL = json.load(open(V2 + '/meta.json'))['palette']; hx = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))
DUVAR += [hx(c) for c in V2PAL['walls']]; CATI += [hx(c) for c in V2PAL['roofs']]                                                                  # bugünkü binalar: 16.. ve 6..
V2W0, V2R0 = 16, 6

# ---------- semt tabloları ----------
OSM_C = [  # Osmanlı yerleşimi: (x, z, yarıçap, ilk yıl, dolma yılı)
    (-900, 1390, 900, 1456, 1500), (150, 1500, 700, 1456, 1485), (-2456, 415, 900, 1463, 1520), (-600, 700, 520, 1456, 1500), (-1400, 150, 480, 1456, 1510), (-1700, -190, 450, 1457, 1510),
    (-2420, -720, 480, 1456, 1510), (-2720, -1080, 480, 1457, 1510), (-3050, -1650, 420, 1460, 1530), (-3950, 2380, 700, 1458, 1520), (-1250, 2180, 520, 1458, 1520), (-2600, 2050, 620, 1500, 1580),
    (-2350, 1400, 620, 1459, 1530), (-1400, 800, 620, 1460, 1560), (-1826, 1078, 520, 1470, 1550), (-3400, -500, 720, 1480, 1580), (-4300, 300, 700, 1500, 1610), (-4226, 2227, 700, 1490, 1600),
    (-4650, 3200, 620, 1460, 1600), (-4600, 1500, 620, 1520, 1650), (-3300, 700, 820, 1550, 1700), (-3300, -1300, 420, 1480, 1560), (-190, 2007, 520, 1470, 1540), (-580, 2100, 420, 1470, 1550),
    (-3000, 1700, 620, 1500, 1600), (-2326, -343, 520, 1480, 1560), (-1850, 500, 500, 1470, 1540),
    (-450, -100, 520, 1455, 1500), (250, -450, 470, 1500, 1580), (-780, -1150, 720, 1520, 1600), (-120, -880, 720, 1600, 1750), (900, -1000, 470, 1560, 1650), (1400, -1400, 420, 1650, 1750),
    (2250, -2150, 620, 1500, 1650), (3950, -2750, 470, 1560, 1700), (4680, -4200, 420, 1600, 1720), (5330, -4850, 470, 1560, 1700), (5400, -6000, 470, 1650, 1750), (6400, -6900, 470, 1455, 1600),
    (-2200, -1980, 620, 1480, 1600), (-2900, -2700, 520, 1550, 1680), (-3750, -2600, 820, 1459, 1560), (-4300, -2300, 520, 1600, 1750), (-1100, -2300, 420, 1573, 1680),
    (3200, -100, 1100, 1470, 1600), (4000, -1150, 420, 1600, 1720), (5300, -2150, 520, 1640, 1760), (6450, -3400, 470, 1600, 1740), (6650, -5500, 470, 1640, 1750), (6330, -4420, 320, 1665, 1750),
    (7400, -6500, 520, 1400, 1600), (4000, 3600, 720, 1500, 1700), (3100, 1500, 620, 1700, 1780)]
MOD_C = [  # bugünkü binalar: semtin kâgir / betonarme yapıyla dolduğu yıllar
    (-250, -700, 800, 1850, 1912), (-450, -150, 500, 1860, 1915), (300, -1250, 650, 1870, 1925), (700, -1900, 600, 1885, 1935), (800, -2900, 800, 1885, 1945), (1350, -2900, 500, 1880, 1940),
    (600, -3900, 800, 1900, 1955), (1420, -4900, 900, 1950, 1978), (2285, -4282, 800, 1955, 1982), (2760, -4900, 700, 1960, 1988), (2950, -6250, 1100, 1950, 1992), (4500, -6500, 1200, 1962, 1995),
    (4040, -4552, 700, 1962, 1988), (2250, -2200, 700, 1860, 1945), (2000, -3050, 600, 1900, 1965), (3950, -2750, 500, 1860, 1955), (4680, -4250, 400, 1890, 1965), (5350, -4850, 500, 1880, 1960), (5420, -6050, 500, 1880, 1965),
    (6300, -7100, 500, 1890, 1970), (-503, -6381, 1300, 1952, 1980), (83, -5653, 900, 1955, 1982), (1337, -6358, 900, 1955, 1985), (-763, -4299, 900, 1950, 1978), (-900, -1500, 800, 1890, 1955),
    (-2200, -2000, 700, 1890, 1960), (-2900, -2800, 700, 1920, 1970), (-2697, -5946, 1100, 1955, 1985), (-5500, -4300, 1600, 1952, 1980), (-3800, -2600, 900, 1900, 1965), (-4700, -2600, 800, 1935, 1975),
    (-5300, -900, 1300, 1930, 1978), (-5600, 1500, 1300, 1947, 1975), (-5500, 3300, 900, 1950, 1978), (-500, 950, 750, 1880, 1935), (-900, 1500, 600, 1890, 1950), (-2100, 1450, 650, 1922, 1970),
    (-2456, 300, 900, 1925, 1962), (-3300, 700, 900, 1955, 1978), (-100, 2100, 500, 1915, 1955), (-1200, 2150, 500, 1930, 1975), (-3900, 2350, 700, 1930, 1978), (-4300, 300, 800, 1940, 1980),
    (-2500, -800, 700, 1945, 1985), (-1500, 600, 700, 1925, 1970), (-3400, -600, 700, 1940, 1980),
    (3200, -100, 900, 1880, 1960), (4000, -1150, 400, 1870, 1950), (5300, -2150, 500, 1870, 1960), (6450, -3400, 500, 1880, 1965), (6700, -5500, 500, 1880, 1970), (7400, -6500, 600, 1880, 1975),
    (4000, 3650, 800, 1870, 1935), (3950, 4500, 600, 1880, 1940), (3500, 2700, 500, 1890, 1945), (4700, 2300, 900, 1900, 1972), (4600, 1100, 900, 1951, 1978), (5600, 300, 800, 1900, 1975),
    (5800, 3400, 900, 1955, 1980), (5300, 4500, 900, 1900, 1975), (6900, 4800, 1100, 1900, 1978), (7300, 2500, 1200, 1962, 1990), (7600, 400, 1100, 1965, 1992), (7300, -1800, 1100, 1975, 2000),
    (3300, 1200, 700, 1900, 1965), (4300, 300, 700, 1900, 1968), (6000, -1500, 900, 1960, 1990), (5200, -900, 800, 1950, 1985)]
# yangınlar ve yıkımlar: (yıl, çokgen, yanan ev oranı, yeniden yapım süresi [en az, en çok] yıl; None = ahşap doku geri gelmez)
el = lambda cx, cz, rx, rz, rot=0, n=14: [(cx + rx * math.cos(t) * math.cos(rot) - rz * math.sin(t) * math.sin(rot), cz + rx * math.cos(t) * math.sin(rot) + rz * math.sin(t) * math.cos(rot)) for t in np.linspace(0, 2 * math.pi, n, endpoint=False)]
YANGIN_OSM = [
    (1660, [(-1250, 250), (-500, 640), (-100, 1150), (-250, 1800), (-700, 2250), (-1500, 2200), (-2200, 1900), (-2500, 1300), (-2100, 700), (-1700, 300)], 0.72, (2, 14)),     # 1660 büyük yangını: Unkapanı – Eminönü'nden Kumkapı'ya
    (1756, [(-1750, -260), (-1350, 60), (-1500, 700), (-1900, 1250), (-2600, 1500), (-2900, 1000), (-2500, 300), (-2100, -150)], 0.7, (2, 12)),                             # 1756 Cibali yangını
    (1782, [(-2100, -350), (-2000, 250), (-2500, 800), (-3300, 1300), (-3900, 1000), (-3700, 200), (-3100, -500), (-2600, -700)], 0.72, (1, 10)),                            # 1782 büyük yangını: Cibali – Fatih – Aksaray yönü
    (1865, [(-250, 820), (150, 1000), (-100, 1500), (-400, 1900), (-900, 2200), (-1200, 2000), (-900, 1500), (-600, 1100)], 0.75, (2, 16)),                                  # 1865 Hocapaşa yangını
    (1870, [(-100, -1250), (350, -1500), (650, -1250), (500, -800), (150, -650), (-150, -900)], 0.8, None),                                                                  # 1870 Beyoğlu yangını (yerine kâgir yapı)
    (1912, el(40, 2080, 330, 210, 0.5), 0.8, None),                                                                                                                         # 1912 İshakpaşa yangını (Sultanahmet – Cankurtaran)
    (1918, [(-1750, -250), (-1500, 150), (-1900, 700), (-2500, 1100), (-3200, 1500), (-3700, 1700), (-3900, 1300), (-3200, 800), (-2700, 300), (-2300, -200)], 0.8, None),   # 1918 büyük Fatih yangını (Cibali – Altımermer)
    (1957, [(-2200, 1420), (-2700, 900), (-3400, 450), (-4300, 60), (-4350, 150), (-3450, 560), (-2760, 1000), (-2250, 1520)], 1.0, None),                                   # Vatan Caddesi açılışı
    (1957, [(-2200, 1480), (-2900, 1250), (-3700, 800), (-4400, 300), (-4440, 380), (-3750, 900), (-2950, 1350), (-2220, 1560)], 1.0, None),                                 # Millet Caddesi
    (1942, [(-1250, 230), (-1650, 700), (-2050, 1150), (-2350, 1600), (-2250, 1650), (-1950, 1200), (-1550, 760), (-1150, 290)], 1.0, None)]                                  # Atatürk Bulvarı
YANGIN_BIZ = [
    (465, [(-500, 720), (-150, 900), (-450, 1500), (-800, 2200), (-1500, 2150), (-1600, 1500), (-1300, 900), (-900, 650)], 0.6, (2, 15)),                                    # 465 büyük yangını: Haliç kıyısından Marmara'ya
    (532, el(-250, 1680, 520, 260, -0.1), 0.8, (2, 10)),                                                                                                                     # Nika ayaklanması
    (1203, [(-1700, 150), (-300, 800), (-250, 1600), (-600, 2300), (-1700, 2200), (-2000, 1400), (-1900, 600)], 0.82, None),                                                  # Ağustos 1203 yangını: Perama'dan Marmara'ya
    (1204, [(-1500, 0), (-1750, -330), (-2500, -900), (-3100, -1750), (-2750, -1750), (-2500, -1200), (-2050, -350), (-1750, 250), (-1400, 350)], 0.8, None)]                              # 1203 / 1204: Haliç kıyı şeridi
# Bizans nüfus eğrisi (sur içi havuzun doluluk oranı): yıl → oran
OCC = [(330, 0.0), (360, 0.25), (413, 0.55), (450, 0.85), (540, 1.0), (545, 0.86), (620, 0.6), (700, 0.36), (750, 0.25), (850, 0.4), (1000, 0.6), (1100, 0.72), (1180, 0.8), (1203, 0.8), (1206, 0.5), (1261, 0.3), (1350, 0.2), (1440, 0.02)]
# eski sur çizgileri (tahmini): Byzantion, Severus, Konstantinos
BYZ_SUR = [(-175, 800), (-250, 1050), (-230, 1380), (-148, 1689), (92, 1879), (400, 1900), (585, 1850)]
SEV_SUR = [(-560, 700), (-640, 1050), (-615, 1640), (-560, 2000), (-470, 2345)]
KON_SUR = [(-3320, 2470), (-3470, 2280), (-3553, 2068), (-3560, 1800), (-3440, 1400), (-3230, 1000), (-3040, 620), (-2840, 270), (-2600, 20), (-2320, -140), (-2110, -320), (-1990, -440)]

def zones(x, z):
    """Bizans kuşağı: 0 Byzantion, 1 Severus, 2 Konstantinos, 3 Theodosios (iki sur arası), 4 Blakhernai, 5 sur dışı"""
    sys.path.insert(0, ROOT + '/istanbul1453-src/tools'); import geo1453 as G
    city = inpoly(G.CITY, x, z)
    side = lambda L, far: inpoly(list(L) + far, x, z)
    b = side(BYZ_SUR, [(1500, 1850), (1500, 500), (-175, 500)])                      # Byzantion surunun doğusu
    s = side(SEV_SUR, [(1500, 2345), (1500, 400), (-560, 400)])
    k = side(KON_SUR, [(-1990, -2500), (1500, -2500), (1500, 3500), (-3320, 3500)])
    zn = np.full(len(x), 5); zn[city] = 3; zn[city & k] = 2; zn[city & s] = 1; zn[city & b] = 0
    zn[city & (z < -1100) & (x < -2900)] = 4
    return zn, city

def main():
    os.makedirs(OUT, exist_ok=True)
    KI = np.load(GEN + '/kiyi.npz'); KJ = json.load(open(GEN + '/kiyi.json'))
    seaAt = lambda yr: KI['m%d' % KJ['maske'][max(i for i, y in enumerate(KJ['yil']) if y <= yr)]]
    fidx = lambda x, z: (np.clip(((z - Z0) / FS).astype(int), 0, FH - 1), np.clip(((x - X0) / FS).astype(int), 0, FW - 1))
    def landFrom(x, z):
        """konumun karaya dönüştüğü ilk anahtar yıl (hep karaysa -9999)"""
        t = np.full(len(x), 9999.0); i = fidx(x, z)
        for yr, mi in list(zip(KJ['yil'], KJ['maske']))[::-1]:
            s = KI['m%d' % mi][i]; t = np.where(s, t, yr)
        t[t == KJ['yil'][0]] = -9999; return t
    _q = np.frombuffer(gzip.open(OUT + '/kiyi.binz').read() if os.path.exists(OUT + '/kiyi.binz') else open(OUT + '/kiyi.bin', 'rb').read(), np.int8).reshape(-1, NZ, NX); KQ = np.cumsum(_q.astype(np.int16), 0).astype(np.int8).astype(np.float32) / 127; KQ = KQ ** 3 * 1200
    def karaYili(H, pay=7.0):
        """evin (dört köşesiyle) haritada görünen kıyıdan en az `pay` m içeride kaldığı ilk anahtar yıl; tarayıcıdaki 25 m'lik kıyı ızgarasıyla aynı hesap"""
        t = np.full(len(H['x']), -9999.0); P = [(H['x'], H['z'])] + list(corners(H, 1.0)[1:] if len(corners(H, 1.0)) > 4 else corners(H, 1.0))
        for px, pz in P:
            fx = np.clip((px - X0) / STEP, 0, NX - 1.001); fz = np.clip((pz - Z0) / STEP, 0, NZ - 1.001); i = fx.astype(int); j = fz.astype(int); u = fx - i; v = fz - j; tt = np.full(len(px), -9999.0)
            for yr, onc, mi in zip(KJ['yil'][1:], KJ['yil'][:-1], KJ['maske'][:-1]):                           # bu anahtara kadar su altında (ya da kıyıda) kalan → en erken sonraki anahtar
                q = KQ[mi]; d = q[j, i] * (1 - u) * (1 - v) + q[j, i + 1] * u * (1 - v) + q[j + 1, i] * (1 - u) * v + q[j + 1, i + 1] * u * v; tt = np.where(d < pay, yr, tt)
            q = KQ[KJ['maske'][-1]]; d = q[j, i] * (1 - u) * (1 - v) + q[j, i + 1] * u * (1 - v) + q[j + 1, i] * (1 - u) * v + q[j + 1, i + 1] * u * v; tt = np.where(d < 1.5, 9999.0, tt); t = np.maximum(t, tt)
        return t
    def kiyiKirp(H, life, ad):
        """yeri henüz deniz (ya da kıyının dibi) olan yıllarda ev olmaz"""
        t = karaYili(H); n = 0
        for k in range(0, life.shape[1], 2):
            m = (life[:, k] < t) & (life[:, k] != YOK); n += int(m.sum()); life[m, k] = np.minimum(t[m] + 1, YOK).astype(life.dtype)
        for k in range(0, life.shape[1], 2): life[life[:, k + 1] <= life[:, k], k:k + 2] = YOK
        for _ in range(2):                                                                                     # boş kalan aralıkları sona at
            for k in (0, 2): m = (life[:, k] == YOK) & (life[:, k + 2] != YOK); life[m, k:k + 2] = life[m, k + 2:k + 4]; life[m, k + 2:k + 4] = YOK
        print('  kıyı kırpması', ad, n); return life
    ENG = json.load(open(GEN + '/engel.json')) if os.path.exists(GEN + '/engel.json') else []          # anıtların kapladığı alanlar: [x, z, yarı boy u, yarı boy v, açı, ilk yıl, son yıl]
    ER0 = ER1 = None
    if os.path.exists(GEN + '/engel.npz'): _e = np.load(GEN + '/engel.npz'); ER0, ER1 = _e['B0'], _e['B1']
    def engel(H, life):
        """anıtın yapımıyla çakışan evler: anıt varken ev olmaz (ömür aralığı kırpılır)"""
        n = 0
        for ex, ez, hu, hv, ea, y0, y1 in ENG:
            m = np.abs(H['x'] - ex) < hu + hv + 8
            if not m.any(): continue
            dx = H['x'] - ex; dz = H['z'] - ez; c, s = math.cos(ea), math.sin(ea); u = dx * c + dz * s; v = -dx * s + dz * c; r = 0.35 * np.hypot(H['w'], H['d'])
            ins = m & (np.abs(u) < hu + r) & (np.abs(v) < hv + r)
            for k in range(0, life.shape[1], 2):
                b, g = life[:, k], life[:, k + 1]; ov = ins & (b < y1) & (g > y0)
                # anıttan önce doğmuşsa yapım yılında ölür; anıt varken doğacaksa anıt kalkana kadar bekler (kalkmıyorsa hiç doğmaz)
                g[ov & (b < y0)] = y0; late = ov & (b >= y0); b[late] = y1 if y1 < 9000 else YOK; n += int(ov.sum())
        if ER0 is not None:                                                    # v2'den alınan yapıların ayak izi ızgarası (4 m): hücrede yapı bulunan yıl aralığı
            for px, pz in corners(H, 0.6)[:1] + corners(H, 0.45)[1:]:
                jj = np.clip(((pz - Z0) / 4).astype(int), 0, ER0.shape[0] - 1); ii = np.clip(((px - X0) / 4).astype(int), 0, ER0.shape[1] - 1); e0 = ER0[jj, ii].astype(np.int32); e1 = ER1[jj, ii].astype(np.int32); ins = e0 < 32000
                for k in range(0, life.shape[1], 2):
                    b, g = life[:, k], life[:, k + 1]; ov = ins & (b < e1) & (g > e0); m1 = ov & (b < e0); g[m1] = e0[m1]; late = ov & (b >= e0); b[late] = np.where(e1[late] < 9000, e1[late], YOK); n += int(ov.sum())
        life[life[:, 1] <= life[:, 0], 0:2] = YOK; life[life[:, 3] <= life[:, 2], 2:4] = YOK; life[life[:, 5] <= life[:, 4], 4:6] = YOK
        return life

    # ===== bugünkü binalar =====
    sys.path.insert(0, ROOT + '/istanbul1453-src/tools'); import geo1453 as G1
    SP = np.concatenate([np.array([[a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] for a, b in zip(L, L[1:]) for t in np.linspace(0, 1, max(2, int(np.hypot(b[0] - a[0], b[1] - a[1]) // 5)))]) for L in (G1.GH, G1.MARMARA, G1.LAND, G1.BLACH, G1.GAL_LAND, G1.GAL_SEA)])
    surdan = lambda x, z: float(np.hypot(SP[:, 0] - x, SP[:, 1] - z).min())
    if os.path.exists(OUT + '/kucuk.json'):                                                                    # küçük cami ve kiliseler: yeri henüz denizken görünmez
        KU = json.load(open(OUT + '/kucuk.json')); t = karaYili(dict(x=np.array([k[1] for k in KU], float), z=np.array([k[2] for k in KU], float), w=np.array([k[4] for k in KU], float), d=np.array([k[4] for k in KU], float), a=np.zeros(len(KU))), 3.0); Y = []
        for k, tt in zip(KU, t):
            if tt > k[5] or (k[5] < 1870 and surdan(float(k[1]), float(k[2])) < k[4] * 0.8 + 3):                 # kıyıda ya da surun üstünde duran yapı: o yılın kıyısından ve surdan içeri en çok 130 m kaydırılır
                q = KQ[[m for y, m in zip(KJ['yil'], KJ['maske']) if y <= k[5]][-1]]
                def uz(x, z): fx = (x - X0) / STEP; fz = (z - Z0) / STEP; i = int(fx); j = int(fz); u = fx - i; v = fz - j; return q[j, i] * (1 - u) * (1 - v) + q[j, i + 1] * u * (1 - v) + q[j + 1, i] * (1 - u) * v + q[j + 1, i + 1] * u * v
                x, z = float(k[1]), float(k[2]); ay = k[4] * 0.7 + 4; oldu = False
                for rr in range(0, 131, 5):                                                                    # en yakın uygun kara noktası
                    c = [(uz(px, pz), px, pz) for px, pz in ((x + rr * math.cos(a), z + rr * math.sin(a)) for a in np.linspace(0, 2 * math.pi, max(1, rr // 2), endpoint=False)) if k[5] >= 1870 or surdan(px, pz) >= k[4] * 0.8 + 3]
                    if c and max(c)[0] >= ay * (1 if rr < 90 else 0.6): _, x, z = max(c); oldu = True; break
                if oldu: print('  kıyıdan içeri alındı', k[7], round(float(np.hypot(x - k[1], z - k[2]))), 'm'); k[1], k[2] = round(x), round(z); ENG.append([k[1], k[2], round(k[4] * 0.8), round(k[4] * 0.8), 0, k[5], 32000]); Y.append(k); continue
            if tt >= 9999: print('  suda kalan küçük yapı atıldı', k[:8]); continue
            if tt > k[5]: print('  küçük yapı ötelendi', k[7], k[5], '→', int(tt) + 1); k[5] = int(tt) + 1
            Y.append(k)
        json.dump(Y, open(OUT + '/kucuk.json', 'w'), separators=(',', ':'), ensure_ascii=False)
    V = loadv2(); E = loadeast(V); print('v2 bina', len(V['x']), 'doğu şeridi', len(E['x']))
    M = {k: np.concatenate([V[k], E[k]]) for k in V}; n = len(M['x'])
    ok = ~((np.hypot(M['x'] - 7691, M['z'] + 1176) < 170) & (M['h'] > 80)) & (M['x'] > X0 + 5) & (M['x'] < X1 - 5) & (M['z'] > Z0 + 5) & (M['z'] < Z1 - 5); M = {k: v[ok] for k, v in M.items()}; n = len(M['x'])
    b = growth(M['x'], M['z'], MOD_C, 1988) + (noise(M['x'], M['z'], 180, 1) - 0.5) * 34 + (rng.random(n) - 0.5) * 16
    b = np.where(M['h'] > 150, np.maximum(b, 2000 + rng.random(n) * 14), np.where(M['h'] > 80, np.maximum(b, 1988 + rng.random(n) * 22), np.where(M['h'] > 42, np.maximum(b, 1972 + rng.random(n) * 30), np.where(M['h'] > 26, np.maximum(b, 1955 + rng.random(n) * 30), b))))
    for yr, P, frac, re in YANGIN_OSM:                                                 # yangın / yıkım alanında yeni yapı o yıldan sonra
        if re is None: ins = inpoly(P, M['x'], M['z']); b = np.where(ins, np.maximum(b, yr + 3 + rng.random(n) * (30 if yr < 1950 else 14)), b)
    b = np.maximum(b, landFrom(M['x'], M['z']) + 2 + rng.random(n) * 10); b = np.clip(b, 1845, 2024)
    R2 = np.random.default_rng(77); alan = M['w'] * M['d']                                    # büyük düz bloklar 20. yy ortasından önce olmaz; eski kâgir evlerin çoğu kiremit çatılı
    buyuk = (b < 1952) & ((alan > 620) | ((M['roof'] == 0) & (alan > 380))); b = np.where(buyuk, 1952 + R2.random(n) * 34, b); eskiC = (b < 1938) & (M['roof'] == 0) & (R2.random(n) < 0.72); M['roof'] = np.where(eskiC, 1, M['roof']); M['rc'] = np.where(eskiC, R2.integers(0, 6, n), M['rc'])
    print('  büyük blok ötelendi', int(buyuk.sum()), 'eski kâgir kiremit çatı', int(eskiC.sum()))
    Mlife = np.full((n, 6), YOK, np.int16); Mlife[:, 0] = np.round(b); Mlife[:, 1] = YOK; Mlife[:, 2:] = YOK
    Mlife = kiyiKirp(M, engel(M, Mlife.astype(np.int32)), 'bugünkü').astype(np.int16)
    imgM = raster_min(M, Mlife[:, 0].astype(np.int32)); print('bugünkü', n, 'doğum yılı %5/50/95', np.percentile(b, [5, 50, 95]).round())

    # ===== Osmanlı (Kauffer 1786) =====
    O = load1786(); n = len(O['x']); zn, city = zones(O['x'], O['z'])
    b = growth(O['x'], O['z'], OSM_C, 1740) + (noise(O['x'], O['z'], 150, 2) - 0.5) * 40 + (rng.random(n) - 0.5) * 20
    b = np.where(city, np.minimum(b, 1690 + rng.random(n) * 60), b); b = np.clip(b, 1455, 1783)
    b = np.maximum(b, landFrom(O['x'], O['z']) + 3)
    g = sample_min(imgM, O).astype(np.float64); none = g >= 32767
    gd = 1930 + noise(O['x'], O['z'], 260, 3) * 55 + rng.random(n) * 12                 # yerine bina gelmeyenler (sokak, meydan, park): semtin yenilenme dönemi
    g = np.where(none, gd, g - rng.random(n) * 4); g = np.clip(g, 1790, 1995)
    L = np.full((n, 6), YOK, np.int32); L[:, 0] = np.round(b); L[:, 1] = np.round(g)
    nfire = np.zeros(n, int)
    for yr, P, frac, re in YANGIN_OSM:
        ins = inpoly(P, O['x'], O['z']) & (rng.random(n) < frac * (0.75 + 0.5 * noise(O['x'], O['z'], 120, yr)))
        cur_b = np.where(nfire == 0, L[:, 0], np.where(nfire == 1, L[:, 2], L[:, 4])); cur_g = np.where(nfire == 0, L[:, 1], np.where(nfire == 1, L[:, 3], L[:, 5]))
        hit = ins & (cur_b < yr) & (cur_g > yr)
        if re is None:
            for k in range(3): L[hit & (nfire == k), 2 * k + 1] = yr
        else:
            nb = yr + re[0] + rng.random(n) * (re[1] - re[0]); can = hit & (nfire < 2) & (nb < cur_g - 5)
            for k in range(2): q = can & (nfire == k); L[q, 2 * k + 3] = L[q, 2 * k + 1]; L[q, 2 * k + 1] = yr; L[q, 2 * k + 2] = np.round(nb[q])
            nfire[can] += 1
        print('  yangın', yr, 'etkilenen ev', int(hit.sum()))
    L = kiyiKirp(O, engel(O, L), 'osmanlı'); Olife = L.astype(np.int16)
    imgO = raster_min(O, Olife[:, 0].astype(np.int32)); print('osmanlı', n, 'doğum %5/50/95', np.percentile(b, [5, 50, 95]).round(), 'ölüm', np.percentile(g, [5, 50, 95]).round())

    # ===== Bizans havuzu =====
    B = load1453(); nb_ = len(B['x'])
    # ek konumlar: sur içindeki, Galata'daki ve karşı yakadaki Kauffer evlerinin yerleri (Bizans kenti en kalabalık dönemindeyken dolu sayılan parseller)
    occ53 = raster_min(B, np.zeros(nb_, np.int32)) < 32767; occ53 = cv2.dilate(occ53.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
    zo, co = zones(O['x'], O['z']); free = sample_min(np.where(occ53, 0, 32767).astype(np.int16), O, 1) >= 32767
    nat = KI['m1'][fidx(O['x'], O['z'])]                                                 # doğal kıyıda deniz olan yerler (eski limanlar) alınmaz
    dK = np.hypot(O['x'] - 3900, O['z'] - 3650); dU = np.hypot(O['x'] - 3150, O['z'] + 150); dG = np.hypot(O['x'] + 450, O['z'] + 60); dE = np.hypot(O['x'] + 3700, O['z'] + 2650); dD = np.hypot(O['x'] - 2300, O['z'] + 2100)
    u = rng.random(n)
    take = free & ~nat & ((co & ((zo < 3) | (u < 0.8))) | (dK < 430) | (dU < 330) | ((dG < 330) & (u < 0.8)) | ((dE < 200) & (u < 0.6)) | ((dD < 160) & (u < 0.5)))
    X = {k: np.concatenate([B[k], O[k][take]]) for k in ('x', 'z', 'w', 'd', 'h', 'a')}; N = len(X['x']); is53 = np.arange(N) < nb_
    zn, city = zones(X['x'], X['z'])
    # kuşağa göre en erken yerleşim yılı
    nzA = noise(X['x'], X['z'], 140, 4); rr = rng.random(N)
    dAkr = np.hypot(X['x'] - 250, X['z'] - 1250)
    t0 = np.select([zn == 0, zn == 1, zn == 2, zn == 3, zn == 4], [-668 + np.clip(dAkr / 900, 0, 1) * 250 + nzA * 40, 203 + nzA * 55, 328 + nzA * 80 + np.clip(np.hypot(X['x'] + 1200, X['z'] - 1400) / 2500, 0, 1) * 40, 418 + nzA * 110, 440 + nzA * 150], 9999.)
    out = zn == 5; dK = np.hypot(X['x'] - 3900, X['z'] - 3650); dU = np.hypot(X['x'] - 3150, X['z'] + 150); dG = np.hypot(X['x'] + 450, X['z'] + 60)
    t0 = np.where(out & (dK < 700), -680 + dK / 700 * 500 + nzA * 80, t0); t0 = np.where(out & (dU < 600) & (dK >= 700), -420 + dU / 600 * 500 + nzA * 80, t0)
    t0 = np.where(out & (dG < 520) & ~is53, 390 + nzA * 90, t0); t0 = np.where(out & (dG < 620) & is53, 1268 + np.clip(dG / 520, 0, 1) * 110 + nzA * 40, t0)
    t0 = np.where(t0 > 9000, np.where(is53, 900 + nzA * 400, 500 + nzA * 300), t0)        # öteki sur dışı köyler (Kosmidion, Diplokionion, Boğaz köyleri)
    # sıra (0 = en kalıcı çekirdek): 1453 evleri hep en kalıcı; ek evlerde kuşak + Mese / Haliç kıyısına yakınlık + gürültü
    core = np.minimum.reduce([np.hypot(X['x'] + 650, X['z'] - 1650), np.hypot(X['x'] + 1185, X['z'] - 1470), np.hypot(X['x'] + 900, X['z'] - 650), np.hypot(X['x'] - 80, X['z'] - 1650), np.hypot(X['x'] + 2456, X['z'] - 415) + 500])
    rank = np.clip(0.08 + np.clip(core / 2600, 0, 1) * 0.5 + (zn == 3) * 0.18 + (nzA - 0.5) * 0.5 + (rr - 0.5) * 0.25, 0.03, 0.999)
    rank = np.where(zn <= 1, rank * 0.45, rank); rank[is53] = np.where(city[is53], np.clip(rr[is53] * 0.42 - 0.04, 0, 1) * (0.6 + 0.8 * nzA[is53]), 0.0)       # 1453 çekirdeği: çoğu hep var, üçte biri karanlık yüzyıllarda boş
    oy = np.array([o[0] for o in OCC], float); ov = np.array([o[1] for o in OCC])
    L = np.full((N, 6), YOK, np.int32)
    yrs = np.arange(-700, 1461); occy = np.interp(yrs, oy, ov, left=1.0, right=0.0)       # 330 öncesi (eski Byzantion) hep dolu sayılır; aşağıda t0 ile sınırlanır
    occE = np.where(yrs < 540, 1.0, occy)                                                 # eski kent (Byzantion + Severus kuşağı) Konstantinos'un kuruluşunda boşalmaz
    for i in range(N):
        if is53[i] and (out[i] or rank[i] < 0.2): L[i, 0] = round(t0[i]); L[i, 1] = 1465 + int(rr[i] * 45); continue
        if out[i]:                                                                        # sur dışı Bizans yerleşimleri: 7. yy'da söner (Sykai, Khalkedon, Khrysopolis)
            end = 620 + rr[i] * 120 if dG[i] < 520 else (800 + rr[i] * 500 if rank[i] < 0.5 else 616 + rr[i] * 100); L[i, 0] = round(t0[i]); L[i, 1] = round(end); continue
        al = ((occE if zn[i] <= 1 else occy) > rank[i]) & (yrs >= t0[i]); d = np.diff(al.astype(np.int8)); st = list(yrs[1:][d == 1]); en = list(yrs[1:][d == -1])
        if al[0]: st = [int(yrs[0])] + st
        if al[-1]: en = en + [1455]
        if is53[i]:                                                                       # 1453'te ayakta: son aralık fetihten sonraya uzar
            if st and en and en[-1] >= 1200: en[-1] = 1465 + int(rr[i] * 45)
            else: st.append(int(1262 + rr[i] * 150)); en.append(1465 + int(rr[i] * 45))
            st, en = st[-3:], en[-3:]
            for k, (s_, e_) in enumerate(zip(st, en)): L[i, 2 * k] = s_; L[i, 2 * k + 1] = e_
            continue
        for k, (s_, e_) in enumerate(list(zip(st, en))[:3]): L[i, 2 * k] = s_ + int((rr[i] - 0.5) * 16); L[i, 2 * k + 1] = e_ + int((rr[i] - 0.5) * 16)
    # 196: Septimius Severus kenti yıkar (eski Byzantion evleri birkaç yıl yok)
    q = (zn == 0) & (L[:, 0] < 196) & (L[:, 1] > 215) & (L[:, 4] == YOK)
    L[q, 4] = L[q, 2]; L[q, 5] = L[q, 3]; L[q, 2] = 198 + (rr[q] * 10).astype(int); L[q, 3] = L[q, 1]; L[q, 1] = 196
    def cur(L, yr):                                                                       # o yıl yaşayan aralığın sırası (yoksa -1)
        k = np.full(len(L), -1)
        for j in range(3): k = np.where((L[:, 2 * j] < yr) & (L[:, 2 * j + 1] > yr), j, k)
        return k
    for yr, P, frac, re in YANGIN_BIZ:
        ins = inpoly(P, X['x'], X['z']) & (rng.random(N) < frac * (0.75 + 0.5 * noise(X['x'], X['z'], 120, yr))); k = cur(L, yr); hit = ins & (k >= 0)
        if re is None:
            keep = is53 & (rng.random(N) < 0.5)                                            # 1453'te ayakta olan çekirdeğin yarısı yeniden yapılmış sayılır
            for j in range(3):
                qq = hit & (k == j) & ~keep; L[qq, 2 * j + 1] = yr
                qk = hit & (k == j) & keep & (j < 2)
                if j < 2: L[qk, 2 * j + 3] = L[qk, 2 * j + 1]; L[qk, 2 * j + 1] = yr; L[qk, 2 * j + 2] = yr + 8 + (rng.random(qk.sum()) * 70).astype(int)
        else:
            nb = yr + re[0] + rng.random(N) * (re[1] - re[0])
            for j in range(2):
                qq = hit & (k == j) & (L[:, 2 * j + 3] == YOK if j == 1 else L[:, 5] == YOK) & (nb < L[:, 2 * j + 1] - 5)
                if j == 0: L[qq, 4] = L[qq, 2]; L[qq, 5] = L[qq, 3]
                L[qq, 2 * j + 3] = L[qq, 2 * j + 1]; L[qq, 2 * j + 1] = yr; L[qq, 2 * j + 2] = np.round(nb[qq])
        print('  bizans yangını', yr, int(hit.sum()))
    # 1453 çekirdeği: yerine Osmanlı evi gelince ölür
    g53 = sample_min(imgO, {k: X[k][:nb_] for k in X}).astype(np.float64); has = g53 < 32767
    last = np.where(L[:nb_, 4] != YOK, 5, np.where(L[:nb_, 2] != YOK, 3, 1)); cur_g = L[np.arange(nb_), last]
    newg = np.where(has, np.maximum(g53 - 1, 1455), cur_g); newg = np.where(cur_g > 1454, newg, cur_g); L[np.arange(nb_), last] = np.round(newg)
    L = kiyiKirp(X, engel(X, L), 'bizans')
    dead = L[:, 0] >= L[:, 1]; print('bizans havuzu', N, '(1453 evi', nb_, ') hiç doğmayan', int(dead.sum()))
    for yr in (-600, -340, 200, 330, 450, 565, 750, 1000, 1150, 1205, 1350, 1453): print('   ', yr, 'yaşayan ev', int(((L[:, 0] <= yr) & (L[:, 1] > yr) | (L[:, 2] <= yr) & (L[:, 3] > yr) | (L[:, 4] <= yr) & (L[:, 5] > yr)).sum()))
    Blife = L.astype(np.int16)

    # ===== yaz =====
    def write(name, H, life, wall, roof):
        n = len(H['x']); r = np.zeros(n, dtype=[('x', '<u2'), ('z', '<u2'), ('w', '<u2'), ('d', '<u2'), ('h', '<u2'), ('a', 'u1'), ('wall', 'u1'), ('roof', 'u1'), ('p', 'u1'), ('l', '<i2', 6)])
        r['x'] = np.round((H['x'] - X0) * 4); r['z'] = np.round((H['z'] - Z0) * 4); r['w'] = np.clip(np.round(H['w'] * 10), 20, 65535); r['d'] = np.clip(np.round(H['d'] * 10), 20, 65535); r['h'] = np.clip(np.round(H['h'] * 10), 18, 65535)
        r['a'] = np.round((H['a'] % math.pi) / math.pi * 255.999).astype(int) % 256; r['wall'] = wall; r['roof'] = roof; r['l'] = life
        keep = life[:, 0] < life[:, 1]; r = r[keep]
        ti = (r['z'] // 5480).astype(int) * 16 + (r['x'] // 5840).astype(int); r = r[np.argsort(ti, kind='stable')]         # karo sırası (1460 × 1370 m)
        open(OUT + '/' + name, 'wb').write(r.tobytes()); print(name, len(r), 'kayıt', r.nbytes, 'bayt, gz', len(gzip.compress(r.tobytes(), 6)))
        return keep
    n = len(M['x']); flat = M['roof'] == 0
    write('ev_mod.bin', M, Mlife, V2W0 + M['wall'], (V2R0 + np.clip(M['rc'], 0, len(V2PAL['roofs']) - 1)) | (flat * 128))
    n = len(O['x']); u = rng.random(n); f = O['st'] >> 2
    wall = np.select([u < 0.3, u < 0.5, u < 0.66, u < 0.8, u < 0.9, u < 0.95], [6, 7, 8, 9, 13, 11], 10); write('ev_osm.bin', O, Olife, wall, (f % 3))
    u = rng.random(N); zn, _ = zones(X['x'], X['z']); anc = L[:, 0] < 150
    wall = np.where(anc, np.select([u < 0.4, u < 0.7], [2, 4], 3), np.select([u < 0.35, u < 0.6, u < 0.8], [0, 1, 3], 5)); roof = np.where(u < 0.5, 0, np.where(u < 0.85, 1, 2))
    write('ev_biz.bin', X, Blife, wall, roof)

    # ===== yerleşim yoğunluğu (zemin rengi için): çapa yıllarında 50 m ızgarada =====
    CAPA = json.load(open(HERE + '/capa.json')); G = 50.0; GW, GH = int((X1 - X0) / G) + 1, int((Z1 - Z0) / G) + 1; buf = bytearray()
    sets = [(X, Blife.astype(np.int32)), (O, Olife.astype(np.int32)), (M, Mlife.astype(np.int32))]
    for yr in CAPA:
        den = np.zeros((GH, GW), np.float32)
        for H, lf in sets:
            al = ((lf[:, 0] <= yr) & (lf[:, 1] > yr)) | ((lf[:, 2] <= yr) & (lf[:, 3] > yr)) | ((lf[:, 4] <= yr) & (lf[:, 5] > yr))
            np.add.at(den, (np.clip(((H['z'][al] - Z0) / G + 0.5).astype(int), 0, GH - 1), np.clip(((H['x'][al] - X0) / G + 0.5).astype(int), 0, GW - 1)), (H['w'][al] * H['d'][al]) / (G * G))
        den = ndi.gaussian_filter(den, 0.9); buf += np.clip(den * 2.6 * 255, 0, 255).astype(np.uint8).tobytes()
    open(OUT + '/kent.bin', 'wb').write(bytes(buf)); print('kent.bin', len(buf), 'gz', len(gzip.compress(bytes(buf))), 'ızgara', GW, GH)
    json.dump(dict(duvar=DUVAR, cati=CATI, kentW=GW, kentH=GH, kentAdim=G, capa=CAPA), open(GEN + '/ev_meta.json', 'w'))
    np.savez_compressed(GEN + '/ev.npz', bx=X['x'], bz=X['z'], bl=Blife, ox=O['x'], oz=O['z'], ol=Olife, ow=O['w'], od=O['d'], oa=O['a'], mx=M['x'], mz=M['z'], ml=Mlife, mw=M['w'], md=M['d'], ma=M['a'], bw=X['w'], bd=X['d'], ba=X['a'])

if __name__ == '__main__': main()
