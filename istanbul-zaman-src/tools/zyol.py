# İstanbul zaman haritası — yollar: 330'dan bugüne sokaklar, caddeler, çevre yolları, demiryolu ve tramvay hatları; her noktanın yapıldığı yıl.
# Girdi : ham/yollar.json.xz    bugünkü bütün yollar ve raylar (Overture / OSM; İstanbul 3D v2 ile aynı sürüm + doğu şeridi)
#         istanbul3d-v2/data/r_*.bin  v2'nin temizlenmiş yolları (tünel, köprü ve viyadük kesimleri çıkarılmış): zemindeki yol buna göre seçilir
#         ham/sokak1786.json.xz Kauffer 1786 haritasından okunan sokaklar + yapı adalarındaki tahmini ara sokaklar (istanbul1786-src/tools/city.py çıktısı)
#         ham/sokak1453.json.xz 1453 haritasının temsilî sokakları ve ana yolları (istanbul1453-src/tools/build_1453.py çıktısı)
#         data/ev_*.binz, kiyi.binz, gen/engel.*  evlerin ömürleri, kıyı, anıtların kapladığı yerler
# Çıktı : data/yol.binz (+ gen/yol.npz: ağaç ve ev araçları için yolların kapladığı yerler ve yılları)
# Büyük caddelerin yılları kaynaktan (TARIH tablosu); ara sokakların yılı MODELDİR: semtin evleriyle birlikte, var olan yoldan dışarı doğru ilerler.
import gzip, heapq, json, lzma, math, os, re, struct, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import *
from zev import growth, noise, inpoly, MOD_C, OSM_C, YANGIN_OSM
from scipy.spatial import cKDTree
HAM = HERE + '/../ham'; YOK = 32000

# ---------- okuyucular ----------
def coz(b):
    q = np.array(b, float).reshape(-1, 2); return np.cumsum(q, 0) / 10
def ham(ad): return json.loads(lzma.open(HAM + '/' + ad + '.json.xz').read())
EVT = np.dtype([('x', '<u2'), ('z', '<u2'), ('w', '<u2'), ('d', '<u2'), ('h', '<u2'), ('a', 'u1'), ('wall', 'u1'), ('roof', 'u1'), ('p', 'u1'), ('l', '<i2', 6)])
def evler(ad):
    f = OUT + '/ev_' + ad; r = np.frombuffer(gzip.open(f + '.binz').read() if os.path.exists(f + '.binz') else open(f + '.bin', 'rb').read(), EVT)
    return r, dict(x=X0 + r['x'] / 4, z=Z0 + r['z'] / 4, w=r['w'] / 10, d=r['d'] / 10, h=r['h'] / 10, a=r['a'] / 255.999 * math.pi, l=r['l'].astype(int))
def orn(P, s):
    """çizgiyi en çok s aralıkla örnekler; (noktalar, kaynak köşe sırası + oran)"""
    o, t = [P[0]], [0.0]
    for i in range(len(P) - 1):
        a, b = P[i], P[i + 1]; n = max(1, int(math.ceil(math.hypot(*(b - a)) / s)))
        for q in range(1, n + 1): o.append(a + (b - a) * q / n); t.append(i + q / n)
    return np.array(o), np.array(t)
def uzunluk(P): return float(np.hypot(*np.diff(P, axis=0).T).sum()) if len(P) > 1 else 0.0

# ---------- 1. bugünkü ağ ----------
GEN_ = {'motorway': 7.5, 'trunk': 7.0, 'primary': 5.5, 'secondary': 4.5, 'tertiary': 3.75, 'residential': 2.75, 'unclassified': 2.75, 'living_street': 2.25, 'service': 1.7, 'pedestrian': 2.25, 'footway': 1.1, 'steps': 1.1}      # yarı genişlik (v2 ile aynı)
TUR = {'motorway': 4, 'trunk': 4, 'primary': 3, 'secondary': 3, 'tertiary': 2, 'residential': 1, 'unclassified': 1, 'living_street': 1, 'service': 1, 'pedestrian': 0, 'footway': 0, 'steps': 0}                                       # 0 yaya, 1 sokak, 2 cadde, 3 ana cadde, 4 otoyol
def bugunku():
    D = ham('yollar'); AD = D['ad']; sys.path.insert(0, ROOT + '/istanbul3d-v2-src/tools'); import ortak
    V = [orn(P, 2.0)[0] for k in ortak.meta['roadRegions'] for c, w, P in ortak.yol_oku(k)]; kd = cKDTree(np.vstack(V)); print('v2 yol örneği', len(kd.data))
    L = []; at = 0
    for cl, sc, a, fl, lv, b in D['yol']:
        if cl not in GEN_ or sc in ('sidewalk', 'crosswalk', 'parking_aisle', 'cycle_crossing'): continue
        P = coz(b); Q, t = orn(P, 4.0); ok = (Q[:, 0] > X0 + 3) & (Q[:, 0] < X1 - 3) & (Q[:, 1] > Z0 + 3) & (Q[:, 1] < Z1 - 3)
        if not ok.any(): continue
        bat = Q[:, 0] < (6398 if a < 0 or AD[a] != 'İstiklal Caddesi' else -9e9)                      # v2 x = 6400'de biter; İstiklal Caddesi v2'de ayrı çizildiğinden yol verisinde yok
        if bat.any(): d = kd.query(Q[bat], distance_upper_bound=3.0)[0]; ok[np.nonzero(bat)[0][d > 1.6]] = False
        if any('C' in f[0] or 'I' in f[0] for f in fl) and cl in ('pedestrian', 'footway', 'residential', 'living_street'): continue          # çarşı içi
        if (~bat).any():
            s = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]; s /= max(s[-1], 1e-6)
            for f in fl:
                if 'T' in f[0]: ok[~bat & (s >= f[1] - 1e-6) & (s <= f[2] + 1e-6)] = False
        i = 0
        while i < len(ok):
            if not ok[i]: i += 1; continue
            j = i
            while j + 1 < len(ok) and ok[j + 1]: j += 1
            if j > i:
                kos = [q for q in range(i, j + 1) if q in (i, j) or abs(t[q] - round(t[q])) < 1e-9]; R = Q[kos]
                if uzunluk(R) > 5: L.append(dict(P=R, cl=cl, sc=sc, ad=AD[a] if a >= 0 else '', tur=TUR[cl], hw=GEN_[cl]))
            else: at += 1
            i = j + 1
    print('bugünkü yol parçası', len(L), 'km', round(sum(uzunluk(y['P']) for y in L) / 1000)); return L

class Ag:
    """düğümlü yol ağı: köşeler 0,1 m'de birleşir; kavşak olmayan düz köşeler atılır"""
    def __init__(s, L, sade=0.3):
        say = {}; an = lambda p: (int(round(p[0] * 10)), int(round(p[1] * 10)))
        for y in L:
            K = [an(p) for p in y['P']]
            for q, k in enumerate(K): say[k] = say.get(k, 0) + (2 if q in (0, len(K) - 1) else 1)
        s.no = {}; N = []; s.L = L; s.kenar = []
        for y in L:
            P = y['P']; K = [an(p) for p in P]; tut = [0]; son = 0
            for q in range(1, len(P)):                                             # kavşaktan kavşağa sadeleştir
                if say[K[q]] > 1 or q == len(P) - 1:
                    if q - son > 1: tut += [son + v for v in sade_(P[son:q + 1], sade)[1:-1]]
                    tut.append(q); son = q
            ids = []
            for q in tut:
                k = K[q]
                if k not in s.no: s.no[k] = len(N); N.append(P[q])
                if not ids or ids[-1] != s.no[k]: ids.append(s.no[k])
            y['i'] = np.array(ids)
        s.N = np.array(N); s.L = [y for y in L if len(y['i']) > 1]
        E = []; W = []; O = []
        for o, y in enumerate(s.L):
            i = y['i']; d = np.hypot(*(s.N[i[1:]] - s.N[i[:-1]]).T); E.append(np.c_[i[:-1], i[1:]]); W.append(d); O.append(np.full(len(d), o))
        s.E = np.vstack(E); s.W = np.concatenate(W); s.O = np.concatenate(O)                                              # kenarlar, boyları, hangi yolun
        n = len(s.N); a = np.r_[s.E[:, 0], s.E[:, 1]]; b = np.r_[s.E[:, 1], s.E[:, 0]]; e = np.r_[np.arange(len(s.E)), np.arange(len(s.E))]; o = np.argsort(a, kind='stable')
        s.kom, s.kk = b[o], e[o]; s.bas = np.r_[0, np.cumsum(np.bincount(a, minlength=n))]
        print('ağ: düğüm', n, 'kenar', len(s.E), 'yol', len(s.L))
def sade_(P, eps):
    """Douglas–Peucker: tutulacak köşe sıraları"""
    tut = [0, len(P) - 1]; yg = [(0, len(P) - 1)]
    while yg:
        a, b = yg.pop()
        if b - a < 2: continue
        d = P[b] - P[a]; L = math.hypot(*d); q = P[a + 1:b] - P[a]
        h = np.abs(q[:, 0] * d[1] - q[:, 1] * d[0]) / L if L > 1e-9 else np.hypot(*q.T); k = int(h.argmax())
        if h[k] > eps: tut.append(a + 1 + k); yg += [(a, a + 1 + k), (a + 1 + k, b)]
    return sorted(tut)

# ---------- 2. semtin yapılaşma yılı (evlerden) ----------
TG = 40.0; TW_, TH_ = int((X1 - X0) / TG) + 1, int((Z1 - Z0) / TG) + 1
def ev_yili(H, sutun, y0, y1, oran=0.25, bulan=2.0, dy=3):
    """40 m ızgarada: çevredeki evlerin doğum yıllarının alt dilimi (evsiz yerde NaN) ve ev sayısı"""
    b = H['l'][:, sutun]; ok = (b < 9000) & (b >= y0 - 200); nb = int((y1 - y0) / dy) + 1
    k = np.clip(((b[ok] - y0) / dy).astype(int), 0, nb - 1); j = np.clip(((H['z'][ok] - Z0) / TG).astype(int), 0, TH_ - 1); i = np.clip(((H['x'][ok] - X0) / TG).astype(int), 0, TW_ - 1)
    h = np.zeros((nb, TH_, TW_), np.float32); np.add.at(h, (k, j, i), 1)
    for q in range(nb): h[q] = ndi.gaussian_filter(h[q], bulan)
    c = np.cumsum(h, 0); top = c[-1]; hed = top * oran; q = (c < hed[None]).sum(0); T = y0 + (q + 0.5) * dy
    return np.where(top > 0.02, T, np.nan).astype(np.float32), top
def doldur(T, yedek):
    """NaN hücreler: en yakın dolu hücreden, uzakta yedek alana döner; sonra yumuşatılır"""
    bos = np.isnan(T); d, (jj, ii) = ndi.distance_transform_edt(bos, return_indices=True); w = np.clip(d * TG / 700, 0, 1); T2 = T[jj, ii] * (1 - w) + yedek * w; return ndi.gaussian_filter(np.where(bos, T2, T), 0.8)
def alan(G, x, z):
    fx = np.clip((np.asarray(x) - X0) / TG - 0.5, 0, TW_ - 1.001); fz = np.clip((np.asarray(z) - Z0) / TG - 0.5, 0, TH_ - 1.001); i = fx.astype(int); j = fz.astype(int); u = fx - i; v = fz - j
    return G[j, i] * (1 - u) * (1 - v) + G[j, i + 1] * u * (1 - v) + G[j + 1, i] * (1 - u) * v + G[j + 1, i + 1] * u * v
GX_, GZ_ = np.meshgrid(X0 + (np.arange(TW_) + 0.5) * TG, Z0 + (np.arange(TH_) + 0.5) * TG)

# ---------- 3. yolun ağ boyunca ilerleyişi ----------
def yuru(ag, T, hiz, sabit=None, en=12.0, kapali=None):
    """A(n) = max(T(n), komşu + yol / hız): yol, var olan yoldan dışarı uzar; T semtin en erken yılı. sabit: {düğüm: yıl}. en: ateşin gelmesi en çok bu kadar yıl gecikebilir.
    kapali: kenarın geçilebileceği en erken yıl (kendi açılış yılı olan caddeler)"""
    n = len(ag.N); A = np.full(n, np.inf); kesin = np.zeros(n, bool); H = []
    bil = T + en                                                                   # kendiliğinden tutuşma
    et = np.zeros(n, int); kum = 0                                                 # bileşenler
    for s0 in range(n):
        if et[s0]: continue
        kum += 1; et[s0] = kum; y = [s0]; uye = [s0]
        while y:
            a = y.pop()
            for b in ag.kom[ag.bas[a]:ag.bas[a + 1]]:
                if not et[b]: et[b] = kum; y.append(b); uye.append(b)
        uye = np.array(uye); m = uye[T[uye].argmin()]; bil[m] = T[m]
    if sabit:
        for k, v in sabit.items(): bil[k] = min(bil[k], v)
    H = [(float(bil[i]), i) for i in range(n)]; A = bil.copy(); heapq.heapify(H)
    while H:
        a, i = heapq.heappop(H)
        if kesin[i] or a > A[i] + 1e-9: continue
        kesin[i] = True
        for q in range(ag.bas[i], ag.bas[i + 1]):
            j = ag.kom[q]; e = ag.kk[q]
            if kesin[j]: continue
            c = a + ag.W[e] / hiz[e]
            if kapali is not None: c = max(c, kapali[e])
            c = max(c, T[j])
            if c < A[j] - 1e-9: A[j] = c; heapq.heappush(H, (float(c), j))
    return A

# ---------- 4. yılı bilinen caddeler ----------
# (ad kalıbı, kutu [x0, z0, x1, z1] ya da None, yıl ya da (ilk, son), başlangıç noktası, tür). tür 'a': o yıl açıldı (öncesinde bu hatta yol yok, eski sokaklar kendi çizgisinde);
# 'e': en geç o yıl vardı (semtin yılı daha erkense o geçer). Kaynaklar README'de; yılı için kaynak bulunamayanlar (~) işaretli.
TARIH = [
    # suriçi
    (r'^Adnan Menderes Vatan', None, 1957, (-2250, 1480), 'a'), (r'^Turgut Özal Millet', None, 1957, (-2193, 1531), 'a'), (r'^Namık Kemal Caddesi', (-3000, 1400, -1500, 2600), 1956, (-2200, 1600), 'a'),
    (r'^Atatürk Bulvarı', (-2400, -100, -1200, 930), 1942, (-1390, 60), 'a'), (r'^Atatürk Bulvarı', (-2400, 930, -1200, 2300), 1944, (-1950, 930), 'a'), (r'^Gazi Mustafa Kemal', (-2400, 1500, -1900, 2400), 1925, (-2170, 1740), 'a'),
    (r'^Saraçhane Kavşağı|^Şehit Vefa Karakurdu|^Unkapanı Köprülü', None, 1966, (-1500, 100), 'a'),                                                                               # alt geçitler 1960'ların ikinci yarısı
    (r'^Kennedy Caddesi', None, (1957, 1959), (-250, 800), 'a'), (r'^Ragıp Gümüşpala', None, 1957, (-560, 650), 'a'), (r'^Reşadiye Caddesi', None, (1868, 1869), (-560, 670), 'e'),
    (r'^Abdülezelpaşa|^Abdülezel|^Mürselpaşa|^Ayvansaray Caddesi|^Balat Vapur|^Kadir Has|^Yavedut|^Demirhisar', (-3700, -2500, -1200, 200), (1985, 1986), (-1500, 60), 'a'),
    (r'^Ordu Caddesi', (-2400, 1300, -700, 1800), 1913, (-1080, 1500), 'a'), (r'^Yeniçeriler|^Divanyolu', None, 1867, (-300, 1700), 'a'),
    (r'^Şehzadebaşı Caddesi|^Vezneciler|^15 Temmuz Şehitleri Caddesi', (-2300, 800, -1000, 1500), 1913, (-1150, 1420), 'e'), (r'^Macar Kardeşler', None, 1921, (-2050, 980), 'a'), (r'^Fevzipaşa Caddesi', None, (1926, 1928), (-2445, 680), 'a'),
    (r'^Ankara Caddesi|^Babıali|^Bab-ı Ali|^Hamidiye Caddesi|^Ebussuud|^Ebusuud|^Hüdavendigar|^Muradiye|^Alemdar Caddesi|^Nuruosmaniye|^Hocapaşa', (-900, 700, 200, 1800), (1866, 1869), (-300, 850), 'a'),    # Hocapaşa yangını sonrası
    (r'^10\. Yıl Caddesi|^Profesör Doktor Necmettin Erbakan|^Mevlevihane Caddesi', (-5300, -300, -4000, 4000), 1933, (-4900, 3500), 'a'), (r'^Beylerbeyi Caddesi', (-4400, -1100, -3400, 0), 1933, (-4270, -40), 'a'), (r'^Savaklar Caddesi|^Ulubatlı Hasan Kavşağı', None, 1957, (-3560, -990), 'a'),
    # Galata, Beyoğlu, Şişli
    (r'^İstiklal Caddesi', None, 1860, (-200, -400), 'e'), (r'^Tarlabaşı Bulvarı', None, 1988, (440, -1550), 'a'), (r'^Refik Saydam', (-1000, -760, 0, 0), 1940, (-940, -215), 'a'), (r'^Refik Saydam', (-1000, -1500, 0, -760), 1988, (-300, -780), 'a'),
    (r'^Meşrutiyet Caddesi|^Bankalar Caddesi|^Voyvoda|^Yüksek Kaldırım|^Okçu Musa|^Tersane Caddesi', (-1200, -1500, 300, 300), (1864, 1883), (-420, 40), 'e'),
    (r'^Cumhuriyet Caddesi|^Halaskargazi', (0, -4200, 1500, -1300), (1869, 1880), (500, -1500), 'e'), (r'^Büyükdere Caddesi|^Büyükdere Yolu', (300, -7900, 3300, -4000), (1880, 1890), (700, -4070), 'e'), (r'^Abide-i Hürriyet', None, 1911, (700, -4100), 'e'),
    (r'^Kemeraltı Caddesi', (-500, -500, 300, 200), 1958, (-360, 120), 'a'), (r'^Necatibey|^Meclis-i Mebusan|^Dolmabahçe Caddesi|^Beşiktaş Caddesi', (-500, -2200, 2700, 200), 1871, (-300, 100), 'e'), (r'^Çırağan Caddesi|^Muallim Naci Caddesi', (2300, -4000, 4900, -2000), 1872, (2500, -2100), 'e'),
    (r'^Arnavutköy Kuruçeşme|^Kuruçeşme Caddesi|^Bebek Arnavutköy|^Cevdetpaşa Caddesi|^Cevdet Paşa', None, (1890, 1905), (4785, -3972), 'e'), (r'^Yahya Kemal Caddesi|^Baltalimanı Hisar', (6000, -7900, 6700, -6300), 1935, (6353, -6393), 'e'),
    (r'^Barbaros Bulvarı', (2300, -5500, 3200, -2000), 1958, (2500, -2110), 'a'), (r'^İnön[üu] Caddesi|^İnonü', (600, -1800, 1300, -1200), 1930, (700, -1430), 'a'), (r'^Mete Caddesi|^Kadırgalar', (600, -2300, 1600, -1300), 1943, (760, -1500), 'a'), (r'^Asker Ocağı|^Dolmabahçe Gazhane', None, 1950, (700, -1900), 'a'),
    (r'^Nisp?betiye Caddesi|^Nisbetiye Caddesi|^Aytar Caddesi', (2900, -6900, 5300, -5300), (1951, 1956), (3118, -5394), 'e'), (r'^Piyalepaşa Bulvarı|^Piyalepaşa Katlı', None, 1980, (-1030, -1650), 'a'), (r'^Bahriye Caddesi', (-1100, -1800, -400, -700), 1925, (-1000, -760), 'e'),
    (r'^Silahtarağa Caddesi', None, (1911, 1914), (-3400, -2500), 'e'), (r'^Rami Kışla|^Edirnekapı Rami', None, 1880, (-3640, -855), 'e'), (r'^Eski Edirne Asfaltı', None, 1933, (-5735, -3155), 'e'), (r'^Eyüp Sultan Bulvarı', None, 1957, (-4700, -1280), 'a'), (r'^Cendere Caddesi', None, 1950, (-700, -5920), 'e'),
    # Anadolu yakası
    (r'^Üsküdar Harem Sahil', None, 1988, (3030, -360), 'a'), (r'^Hakimiyeti Milliye|^Hakimiyet-i Milliye|^Selmani Pak|^Doğancılar|^Tunusbağı|^Halk Caddesi', (2700, -500, 4300, 1500), 1885, (3020, -330), 'e'), (r'^Nuh ?[Kk]uyusu|^Tıbbiye Caddesi|^Gündoğumu|^Bağlarbaşı|^Kısıklı Caddesi|^Gazi Caddesi|^Mahir İz', (3200, -200, 7200, 3100), 1905, (3100, 170), 'e'),
    (r'^Paşa ?[Ll]imanı|^Kuzguncuk Çarşısı|^Abdullahağa|^Yalıboyu|^Beylerbeyi', (3000, -2900, 6400, -400), 1890, (3160, -520), 'e'), (r'^Çengelköy Caddesi|^Kuleli|^Vaniköy Caddesi|^Kandilli Caddesi|^Kandilli Göksu|^Küçüksu Caddesi|^Göksu Caddesi|^Körfez Caddesi', (6000, -7900, 8300, -2700), 1935, (6350, -2890), 'e'),
    (r'^Alemdağ Caddesi|^Eski Kısıklı|^Bulgurlu Caddesi', (6300, -200, 8300, 1500), 1930, (7110, 160), 'e'), (r'^Acıbadem Caddesi', None, 1925, (4530, 3180), 'e'), (r'^Bağdat Caddesi', None, (1885, 1895), (4800, 3690), 'e'), (r'^Söğütlüçeşme|^Rıhtım Caddesi|^Moda Caddesi|^General Asım Gündüz|^Mühürdar', (3400, 2900, 4800, 5400), 1905, (3850, 3500), 'e'),
    (r'^Harem İskele|^Eski D-100|^D-?100 Karayolu|^İsfalt Kavşağı|^Alidede Sokağı|^Köftüncü', (2600, 1500, 8300, 4000), (1956, 1958), (2730, 1680), 'a'), (r'^Fahrettin Kerim Gökay', None, 1957, (4900, 3240), 'a'), (r'^Haydarpaşa Köprüsü', None, 1940, (3813, 3020), 'a'), (r'^Göztepe Köprülü', None, 1986, (7700, 3300), 'a'),
    (r'^Londra Asfaltı|^Topkapı Kavşağı|^D-100 Güney|^Osmaniye Kavşağı|^Mevlana Caddesi', (-6300, 0, -4300, 2000), 1957, (-4560, 280), 'a'),
    # çevre yolları
    (r'^1\. Çevre Yolu|^15 Temmuz Şehitler Köprüsü|^Balmumcu Kavşağı|^Barbaros Kavşağı|^Zincirlikuyu Kavşağı|^Mecidiyeköy Kavşağı|^Çağlayan Kavşağı|^Okmeydanı Kavşağı|^Beylerbeyi Köprülü|^Altunizade Köprülü|^Çamlıca Kavşağı|^Uzunçayır Köprülü|^K-15 Söğütlüçeşme', (-1900, -5300, 7500, 4200), 1973, (4500, -2400), 'a'),
    (r'^1\. Çevre Yolu|^1\. İstanbul Çevre|^Haliç Köprüsü|^Okmeydanı Kavşağı|^Halıcıoğlu Kavşağı|^Ayvansaray Kavşağı|^Edirnekapı Kavşağı|^Vatan Caddesi Kavşağı|^Sağmalcılar', (-6300, -4000, -1700, 1500), 1974, (-1800, -3500), 'a'),
    (r'^2\. Çevre Yolu|^İstanbul 2\. Çevre|^Levent [12] Kavşağı|^Levent Kavşağı|^Hasdal|^Gaziosmanpaşa Kavşağı|^Kemerburgaz Kavşağı|^O-2 Yanyol|^Kağıthane Bağlantı', None, 1988, (5645, -7420), 'a'), (r'^K\. M\. O\.|^Akşemsettin Viyadüğü', None, 2018, (-4300, -7870), 'a'),
    (r'^O-?1-O-?2|^Nurtepe', None, 1990, (6560, 990), 'a'), (r'^Şile Otoyolu|^Libadiye Kavşağı', None, 1998, (5810, 56), 'a')]
def tarihle(ag, A0):
    """adı TARIH'te olan yollar: her köşenin yılı (b), yıl içindeki sırası (r). A0: ağ yürüyüşünün yılları ('e' türünde erken olan geçer)"""
    n = 0; ag.sabit = {}
    for kal, kutu, yil, bas, tur in TARIH:
        re_ = re.compile(kal); S = []
        for o, y in enumerate(ag.L):
            if not re_.search(y['ad']): continue
            P = ag.N[y['i']]; c = P.mean(0)
            if kutu and not (kutu[0] <= c[0] <= kutu[2] and kutu[1] <= c[1] <= kutu[3]): continue
            if 'b' in y and y.get('tt') == 'a': continue
            S.append(o)
        if not S: print('  adı bulunamadı:', kal[:50]); continue
        ids = np.unique(np.concatenate([ag.L[o]['i'] for o in S])); d = np.hypot(*(ag.N[ids] - bas).T); g = {}
        # başlangıçtan uzaklık: önce ağ üstünde (aynı caddenin kenarları), kopuk parçalarda kuş uçuşu
        kd = cKDTree(ag.N[ids]); yer = {k: q for q, k in enumerate(ids)}; D = np.full(len(ids), np.inf); s0 = int(d.argmin()); H = [(0.0, s0)]; D[s0] = 0; kom = [[] for _ in ids]
        for o in S:
            i = ag.L[o]['i']
            for a, b in zip(i[:-1], i[1:]): w = math.hypot(*(ag.N[a] - ag.N[b])); kom[yer[a]].append((yer[b], w)); kom[yer[b]].append((yer[a], w))
        for q, v in enumerate(kd.query_ball_point(ag.N[ids], 60)):
            for w in v:
                if w != q: kom[q].append((w, math.hypot(*(ag.N[ids[q]] - ag.N[ids[w]])) * 1.1))
        while H:
            a, q = heapq.heappop(H)
            if a > D[q]: continue
            for w, l in kom[q]:
                if a + l < D[w]: D[w] = a + l; heapq.heappush(H, (a + l, w))
        D = np.where(np.isfinite(D), D, d); D = D / max(D.max(), 1); y0, y1 = yil if isinstance(yil, tuple) else (yil, yil)
        for o in S:
            y = ag.L[o]; f = D[[yer[k] for k in y['i']]]; b = y0 + (y1 - y0) * f; r = f if y1 == y0 else np.zeros(len(f))
            if tur == 'e': a = A0[y['i']]; r = np.where(a < b, 0, r); b = np.minimum(a, b)
            y['b'], y['r'], y['tt'], y['yil'] = b, r, tur, y0; n += 1
        for q, k in enumerate(ids): v = y0 + (y1 - y0) * D[q]; ag.sabit[k] = min(ag.sabit.get(k, 9999), v)
    print('yılı bilinen yol parçası', n)

ONCU = {4: 0, 3: -9, 2: -6, 1: -2, 0: 2}                                           # caddeler sokaklardan önce gelir (yıl)
HIZ = {4: 900.0, 3: 260.0, 2: 150.0, 1: 48.0, 0: 48.0}                              # yılda kaç metre ilerler
def bugunku_yillar(ag, M):
    T, top = ev_yili(M, 0, 1845, 2025); yed = growth(GX_.ravel(), GZ_.ravel(), MOD_C, 1988).reshape(GX_.shape); TT = doldur(T, yed); n = len(ag.N)
    tur = np.array([y['tur'] for y in ag.L]); et = tur[ag.O]; dt = np.full(n, -99); np.maximum.at(dt, ag.E[:, 0], et); np.maximum.at(dt, ag.E[:, 1], et)
    tn = alan(TT, ag.N[:, 0], ag.N[:, 1]); tn = np.where(dt >= 4, np.maximum(tn, 1957), tn); Tn = np.clip(tn + np.array([ONCU[max(0, k)] for k in dt]) + (noise(ag.N[:, 0], ag.N[:, 1], 90, 11) - 0.5) * 7, 1846, 2023)
    hiz = np.array([HIZ[k] for k in et])
    A0 = yuru(ag, Tn, hiz); tarihle(ag, A0)
    # adsız otoyol, bağlantı kolu ve kavşaklar: ağ üstünde en yakın yılı bilinen yolun yılı (en çok 1,6 km)
    ana = np.array([y['cl'] in ('motorway', 'trunk') or y['sc'] == 'link' for y in ag.L]); H = []; D = np.full(n, np.inf); Yk = np.full(n, np.nan)
    for y in ag.L:
        if y.get('tt') == 'a' or 'b' in y:
            for k, b, r in zip(y['i'], y['b'], y['r']):
                if D[k] > 0: D[k] = 0; Yk[k] = b; H.append((0.0, int(k)))
                elif y['cl'] in ('motorway', 'trunk'): Yk[k] = max(Yk[k], b)
    heapq.heapify(H)
    while H:
        a, i = heapq.heappop(H)
        if a > D[i] or a > 1600: continue
        for q in range(ag.bas[i], ag.bas[i + 1]):
            j, e = ag.kom[q], ag.kk[q]
            if ana[ag.O[e]] and a + ag.W[e] < D[j]: D[j] = a + ag.W[e]; Yk[j] = Yk[i]; heapq.heappush(H, (float(D[j]), int(j)))
    m = 0
    for o, y in enumerate(ag.L):
        if 'b' in y or not ana[o]: continue
        v = Yk[y['i']]; v = v[np.isfinite(v)]
        if len(v) and (y['cl'] in ('motorway', 'trunk') or np.median(v) >= 1950): y['b'] = np.full(len(y['i']), float(np.max(v))); y['r'] = np.clip(D[y['i']] / 900, 0, 1) * 0.6 + 0.2; y['tt'] = 'a'; m += 1
    print('kavşak ve bağlantı kolu', m)
    # açılış yılı belli olanların kenarı o yıldan önce geçilemez; sokaklar yürür
    kap = np.zeros(len(ag.E)); q = 0
    for y in ag.L:
        k = len(y['i']) - 1
        if y.get('tt') == 'a': kap[q:q + k] = np.maximum(y['b'][:-1], y['b'][1:])
        q += k
    A = yuru(ag, Tn, hiz, {k: v for k, v in ag.sabit.items() if v < 1900 or Tn[k] >= v - 1}, kapali=kap)
    for y in ag.L:
        if 'b' not in y: y['b'] = A[y['i']]; y['r'] = np.zeros(len(y['i']))
    ag.A, ag.TT, ag.Tn = A, TT, Tn; return A
TAKSIM = [(467, -1411), (495, -1447), (506, -1500), (556, -1632), (600, -1790), (622, -1881), (636, -1920)]      # Cumhuriyet Caddesi'nin 2013'te yer altına alınan ucu
def altgecitler(ag, HD):
    """bugün alt geçitten giden kısa kesimler: alt geçit yapılana kadar yol aynı çizgide zemindeydi. → [(P, yarı genişlik, tür, b, g)]"""
    bn = np.full(len(ag.N), 9999.0); O = []
    for y in ag.L:
        if y['tur'] >= 1 and y['cl'] != 'service': np.minimum.at(bn, y['i'], y['b'])
    n = np.nonzero(bn < 9000)[0]; kd = cKDTree(ag.N[n])
    for cl, sc, a, fl, lv, b in HD['yol']:
        ad = HD['ad'][a] if a >= 0 else ''
        if TUR.get(cl, 0) not in (1, 2, 3) or cl == 'service' or sc == 'link' or ad.startswith(('Abdullahağa', 'Cumhuriyet Cad')): continue      # Beylerbeyi Sarayı'nın altındaki geçit 1829'dan beri tünel; Taksim ayrıca
        for f in fl:
            if 'T' not in f[0]: continue
            P = coz(b); s = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; L = (f[2] - f[1]) * s[-1]
            if not 10 < L < 345: continue
            t = np.r_[f[1] * s[-1], s[(s > f[1] * s[-1] + 0.5) & (s < f[2] * s[-1] - 0.5)], f[2] * s[-1]]; P = np.column_stack([np.interp(t, s, P[:, k]) for k in (0, 1)]); dd, ii = kd.query(P[[0, -1]])
            if (dd > 30).any() or not (X0 < P[:, 0].min() and P[:, 0].max() < X1 and Z0 < P[:, 1].min() and P[:, 1].max() < Z1): continue
            b0, b1 = bn[n[ii]]
            if max(b0, b1) > 1965: continue
            P = np.vstack([ag.N[n[ii[0]]][None], P, ag.N[n[ii[1]]][None]]); P = P[np.r_[True, np.hypot(*np.diff(P, axis=0).T) > 0.5]]
            if len(P) > 1: c = P.mean(0); O.append((P, GEN_[cl], TUR[cl], boyunca(P, (b0, b1 + 1e-3))[0], 1967.0 + 20 * float(noise(c[:1], c[1:2], 500, 41)[0])))
    print('alt geçit yapılmadan önceki zemin yolu', len(O)); return O
def ayrik(ag, yil=1957):
    """bugün gidiş ve dönüşü ayrı olan eski caddeler (iki koşut çizgi): `yil`a kadar tek yoldu. İki yön o yıl açılır; öncesi için iki yönün ortasından geçen tek yol döner: [(P, yarı genişlik, tür, b, r)]"""
    S, U, W_ = [], [], []; ad = {}
    for o, y in enumerate(ag.L):
        if y['tur'] not in (2, 3) or not y['ad'] or y['b'].min() >= yil - 8 or (y.get('tt') == 'a' and y['b'].min() > 1930): continue
        Q, t = orn(ag.N[y['i']], 8.0); u = np.gradient(Q, axis=0); u /= np.maximum(np.hypot(*u.T), 1e-6)[:, None]; S.append(Q); U.append(u); W_.append(np.full(len(Q), o)); ad.setdefault(y['ad'], len(ad))
    if not S: return []
    S = np.vstack(S); U = np.vstack(U); W_ = np.concatenate(W_); N_ = np.array([ad[ag.L[o]['ad']] for o in W_]); kd = cKDTree(S); es = np.full(len(S), -1); uz = np.zeros(len(S))
    for i, v in enumerate(kd.query_ball_point(S, 34.0)):
        v = np.array(v); v = v[(N_[v] == N_[i]) & ((U[v] * U[i]).sum(1) < -0.8)]
        if not len(v): continue
        d = S[v] - S[i]; boy = np.abs((d * U[i]).sum(1)); yan = np.abs(d[:, 0] * U[i, 1] - d[:, 1] * U[i, 0]); m = (boy < 7) & (yan > 5)
        if m.any(): k = v[m][yan[m].argmin()]; es[i] = k; uz[i] = yan[m].min()
    O = []; var = cKDTree(np.zeros((1, 2)) + 1e9); noktalar = []; say = 0
    for o in np.unique(W_):
        m = np.nonzero(W_ == o)[0]; e = es[m] >= 0
        if e.mean() < 0.6: continue
        y = ag.L[o]; Q, t = orn(ag.N[y['i']], 8.0); b, r = (np.interp(t, np.arange(len(y['b'])), y[k]) for k in ('b', 'r')); orta = np.where(e[:, None], (Q + S[np.maximum(es[m], 0)]) / 2, np.nan); k = np.arange(len(Q)); g = np.nonzero(e)[0]; orta = np.c_[np.interp(k, g, orta[g, 0]), np.interp(k, g, orta[g, 1])]; orta = ndi.gaussian_filter1d(orta, 1.5, axis=0, mode='nearest')
        n = y['i']; X = ag.N[n]; yy = yil + 2.2 * noise(X[:, 0], X[:, 1], 700, 31); y['b'] = np.maximum(y['b'], yy); y['r'] = np.zeros(len(n)); y['tt'] = 'a'; say += 1
        if (var.query(orta)[0] < 5).mean() < 0.7: O.append((orta, float(np.clip(np.median(uz[m][e]) / 2 + 0.6, 4.5, 7.0)), y['tur'], b, r, yil + 2.2 * noise(orta[:, 0], orta[:, 1], 700, 31))); noktalar.append(orta); var = cKDTree(np.vstack(noktalar))
    for y in ag.L:                                                                 # kavşak kolları da o yıllardan
        if y['sc'] == 'link' and y['b'].min() < yil: X = ag.N[y['i']]; y['b'] = np.maximum(y['b'], yil + 2.2 * noise(X[:, 0], X[:, 1], 700, 31)); y['r'] = np.zeros(len(y['i']))
    ag.orta = np.vstack([orn(q[0], 2.0)[0] for q in O]); ag.ortaK = cKDTree(ag.orta); print('gidişi dönüşü ayrı eski cadde parçası', say, '→ 1957 öncesi tek yol', len(O)); return O
def yasla(ag, P, R=17.0):
    """eski ana yolu ve tramvayı, o gün tek olan yolun ortasına çeker (bugünkü iki yönden birinin üstünde kalmasın)"""
    Q = orn(P, 4.0)[0]; d, i = ag.ortaK.query(Q); m = d < R
    if not m.any(): return P
    w = ndi.gaussian_filter1d(m.astype(float), 3.0, mode='nearest')[:, None]; Q = Q * (1 - w) + np.where(m[:, None], ag.orta[i], Q) * w; Q[1:-1] = ndi.gaussian_filter1d(Q, 3.0, axis=0, mode='nearest')[1:-1]; return Q[sade_(Q, 0.25)]
BULVAR = [(r'^Adnan Menderes Vatan', 1958), (r'^Turgut Özal Millet', 1958), (r'^Atatürk Bulvarı', 1943), (r'^Barbaros Bulvarı', 1959), (r'^Dolmabahçe Cad|^Çırağan Cad', 1858), (r'^Bağdat Caddesi', 1935), (r'^Cumhuriyet Cad|^Halaskargazi', 1925), (r'^Kennedy Cad', 1962), (r'^10\. Yıl Cad', 1955)]       # iki yanında ağaç sırası olan caddeler (zagac.py)
def bulvarlar(ag):
    o = []
    for kal, yil in BULVAR:
        r = re.compile(kal)
        for y in ag.L:
            if r.search(y['ad']) and y['tur'] >= 2 and y['sc'] != 'link' and uzunluk(ag.N[y['i']]) > 20: o.append(dict(P=ag.N[y['i']].round(1).tolist(), hw=y['hw'], yil=float(max(yil, y['b'].min() + 1))))
    json.dump(o, open(GEN + '/bulvar.json', 'w')); print('ağaç sıralı cadde parçası', len(o))
def bulusma(P, b, r, hiz, en=0.35):
    """iki ucundan birden gelinen uzun kenarda buluşma noktası eklenir (yoksa kenar bir anda belirirdi)"""
    Q, B, R = [P[0]], [b[0]], [r[0]]
    for a in range(len(P) - 1):
        L = math.hypot(*(P[a + 1] - P[a])); sure = L / hiz; s = (L + (b[a + 1] - b[a]) * hiz) / 2
        if sure > en and 0.12 * L < s < 0.88 * L and r[a] == r[a + 1] == 0: Q.append(P[a] + (P[a + 1] - P[a]) * s / L); B.append(b[a] + s / hiz); R.append(0.0)
        Q.append(P[a + 1]); B.append(b[a + 1]); R.append(r[a + 1])
    return np.array(Q), np.array(B), np.array(R)

# ---------- 5. eski sokaklar (1786 ve 1453 haritalarından) ----------
def bagla(L, en=9.0):
    """uçları komşu sokağa birkaç metre kala biten çizgiler ona bağlanır (komşuya köşe eklenir)"""
    S, O, T_ = [], [], []
    for o, y in enumerate(L): Q, t = orn(y['P'], 1.0); S.append(Q); O.append(np.full(len(Q), o)); T_.append(t)
    S = np.vstack(S); O = np.concatenate(O); T_ = np.concatenate(T_); kd = cKDTree(S); ek = {}; n = 0
    for o, y in enumerate(L):
        for uc in (0, -1):
            p = y['P'][uc]; c = [(math.hypot(*(S[v] - p)), v) for v in kd.query_ball_point(p, en) if O[v] != o]
            if not c: continue
            d, v = min(c); q = S[v]
            if d < 0.15: continue
            ek.setdefault(O[v], []).append((T_[v], q)); y['P'] = np.vstack([[q], y['P']]) if uc == 0 else np.vstack([y['P'], [q]]); n += 1
            if uc == 0 and o in ek: ek[o] = [(t + 1, w) for t, w in ek[o]]
    for o, E in ek.items():
        P = L[o]['P']; E = [(t, q) for t, q in E if 0 < t < len(P) - 1]; X = sorted([(float(i), p) for i, p in enumerate(P)] + [(float(t), q) for t, q in E], key=lambda v: v[0]); R = [X[0][1]]
        for _, q in X[1:]:
            if math.hypot(*(q - R[-1])) > 0.12: R.append(q)
        L[o]['P'] = np.array(R)
    print('  bağlanan uç', n); return L
def en_kisa(ag, bedel, a, b):
    """ağ üstünde a → b en ucuz yol (kenar listesi)"""
    D = {a: 0.0}; G = {}; H = [(0.0, a)]
    while H:
        d, i = heapq.heappop(H)
        if i == b: break
        if d > D[i]: continue
        for q in range(ag.bas[i], ag.bas[i + 1]):
            j, e = int(ag.kom[q]), int(ag.kk[q]); c = d + bedel[e]
            if c < D.get(j, 1e18): D[j] = c; G[j] = (i, e); heapq.heappush(H, (c, j))
    if b not in G: return []
    o = []; i = b
    while i != a: i, e = G[i]; o.append(e)
    return o[::-1]
# 1786 ağında ana yollar: bu noktalar arasındaki en kısa yollar (kapılar, meydanlar, iskeleler)
NOKTA = dict(ayasofya=(-120, 1640), cemberlitas=(-560, 1665), beyazit=(-1090, 1500), sehzade=(-1700, 1240), fatih=(-2420, 640), edirnekapi=(-3600, -860), aksaray=(-2230, 1560), topkapi=(-4400, 240), silivrikapi=(-4780, 1930), yedikule=(-4680, 3330), mevlanakapi=(-4720, 1070), samatya=(-3900, 2380),
    kumkapi=(-1350, 2090), eminonu=(-560, 690), unkapani=(-1390, 110), cibali=(-1800, -330), fener=(-2350, -800), balat=(-2730, -1230), ayvansaray=(-3080, -1760), egrikapi=(-3270, -1130), karakoy=(-330, 140), azapkapi=(-1010, -170), kule=(-410, -270), tophane=(130, -420), taksim=(480, -1500), kasimpasa=(-900, -900), findikli=(720, -960),
    besiktas=(2300, -2060), uskudar=(3010, -330), dogancilar=(2900, 220), karacaahmet=(3600, 1200), kadikoy=(3850, 3560), eyup=(-3740, -2620), uskudar2=(4300, 250))
YOLU = ['ayasofya cemberlitas beyazit sehzade fatih edirnekapi', 'beyazit aksaray topkapi', 'aksaray samatya yedikule', 'aksaray silivrikapi', 'aksaray mevlanakapi', 'eminonu cemberlitas', 'eminonu unkapani cibali fener balat ayvansaray egrikapi', 'unkapani fatih', 'beyazit kumkapi', 'karakoy kule taksim', 'azapkapi karakoy tophane findikli besiktas', 'kasimpasa azapkapi', 'uskudar dogancilar karacaahmet', 'uskudar uskudar2', 'uskudar karacaahmet kadikoy', 'ayvansaray eyup']
def osmanli_agi():
    D = ham('sokak1786'); L = [dict(P=coz(b), w=w, c=c) for w, c, b in D['sokak']]; L = [y for y in L if uzunluk(y['P']) > 6 and (y['P'][:, 0] > X0).any() and (y['P'][:, 0] < X1).any() and (y['P'][:, 1] > Z0).any()]
    for y in L: P = y['P']; y['P'] = np.c_[np.clip(P[:, 0], X0 + 3, X1 - 3), np.clip(P[:, 1], Z0 + 3, Z1 - 3)]; y['tur'] = 1; y['hw'] = 1.7 if y['c'] == 2 else 2.0
    L = [y for y in L if uzunluk(y['P']) > 6]; L = bagla(L); ag = Ag(L, 0.4)
    # ana yollar
    kd = cKDTree(ag.N); w = np.array([1.0 if y['c'] == 0 else 1.5 for y in ag.L]); bd = ag.W * w[ag.O]; ana = np.zeros(len(ag.E), bool)
    kopuk = []
    for s in YOLU:
        n = s.split(); eksik = []
        for a, b in zip(n[:-1], n[1:]):
            e = en_kisa(ag, bd, int(kd.query(NOKTA[a])[1]), int(kd.query(NOKTA[b])[1])); ana[e] = True
            if not e: eksik.append(a + '–' + b)
        kopuk += eksik
    ag.ana = ana; print('1786 ana yol km', round(ag.W[ana].sum() / 1000, 1), '; haritada kopuk olan kesimler (ESKI_ANA ve Divanyolu ile tamamlanır):', len(kopuk)); return ag, D

# yüzyıllarca aynı yerde kalan ana yollar: bugünkü çizgileri üstünde (nokta dizisi bugünkü ağda en kısa yolla birleştirilir), eski genişlikleriyle
TRAMVAY1 = r'^T1 '                                                                  # Divanyolu bugün yalnız tramvay ve yaya yolu olduğundan çizgisi T1 hattından alınır
ESKI_ANA = [  # (ad, noktalar [üçüncü değer 1: önceki noktadan düz çizgi], yarı genişlik, ilk yıl [baştan sona], bitiş: yerini bugünkü geniş yolun aldığı yıl)
    ('Beyazıt–Aksaray', [(-1125, 1579), (-1250, 1551, 1), (-1419, 1533, 1), (-1700, 1538, 1), (-2002, 1549, 1), (-2200, 1547, 1)], 3.2, (1456, 1460), 1913),
    ('Beyazıt–Saraçhane–Fatih–Edirnekapı', [(-1125, 1579), (-1145, 1500, 1), (-1185, 1452, 1), (-1264, 1440, 1), (-1530, 1351), (-1628, 1252), (-1784, 1162), (-1888, 1100), (-2051, 983), (-2147, 912), (-2256, 836), (-2443, 677), (-3000, 30), (-3560, -840)], 3.2, (1456, 1466), 1920),
    ('Aksaray–Topkapı', [(-2200, 1547), (-2365, 1521, 1), (-2563, 1499, 1), (-2728, 1466, 1), (-3136, 1318), (-3700, 970), (-4264, 625), (-4280, 424), (-4264, 291), (-4416, 215)], 3.0, (1460, 1470), 1957),
    ('Aksaray–Cerrahpaşa–Yedikule', [(-2200, 1547), (-2330, 1590, 1), (-2560, 1640, 1), (-2812, 1695, 1), (-2939, 1744, 1), (-3013, 1767, 1), (-3084, 1813, 1), (-3184, 1865, 1), (-3302, 1898, 1), (-3401, 1937), (-3574, 2008), (-3821, 2110), (-3909, 2149), (-4115, 2398), (-4158, 2521), (-4129, 2820), (-4257, 2935), (-4482, 3154), (-4639, 3218), (-4760, 3257)], 3.0, (1460, 1475), None),
    ('Uzunçarşı', [(-560, 690), (-620, 770, 1), (-800, 812, 1), (-985, 842, 1), (-972, 1050), (-966, 1136), (-1000, 1300, 1), (-1040, 1560, 1)], 2.4, (1456, 1462), None), ('Mahmutpaşa', [(-560, 690), (-640, 800, 1), (-735, 977, 1), (-809, 1371), (-800, 1500, 1), (-790, 1622, 1)], 2.4, (1458, 1464), None),
    ('Galata–Pera–Taksim', [(-330, 110), (-330, 60, 1), (-352, -289), (-378, -388), (-396, -551), (-143, -1112), (495, -1447)], 2.6, (1460, 1600), 1862)]
def ana_cizgi(ag, nok):
    kd = cKDTree(ag.N); bed = ag.W * np.array([{4: 3.0, 3: 1.0, 2: 1.05, 1: 1.3, 0: 1.2}[y['tur']] for y in ag.L])[ag.O]; o = [np.array(nok[0][:2], float)]
    for a, b in zip(nok[:-1], nok[1:]):
        if len(b) > 2: o.append(np.array(b[:2], float)); continue
        i, j = int(kd.query(a[:2])[1]), int(kd.query(b[:2])[1]); e = en_kisa(ag, bed, i, j); k = i; o.append(ag.N[k])
        for q in e: u, v = ag.E[q]; k = v if u == k else u; o.append(ag.N[k])
        if not e: o.append(ag.N[j])
    P = np.array(o); Q, _ = orn(P[np.r_[True, np.hypot(*np.diff(P, axis=0).T) > 0.5]], 4.0); Q[1:-1] = ndi.gaussian_filter1d(Q, 2.5, axis=0, mode='nearest')[1:-1]; return duzelt(Q, 1)
def duzelt(P, k=2):
    """sadeleştir + köşeleri yumuşat (Chaikin)"""
    P = P[sade_(P, 1.2)]
    for _ in range(k): P = np.vstack([P[:1], np.vstack([np.c_[P[:-1] * 0.75 + P[1:] * 0.25], np.c_[P[:-1] * 0.25 + P[1:] * 0.75]]).reshape(2, -1, 2).transpose(1, 0, 2).reshape(-1, 2), P[-1:]])
    return P[sade_(P, 0.25)]
def divanyolu(D):
    """T1 hattının Sultanahmet – Beyazıt ve Sirkeci – Gülhane – Sultanahmet kesimleri (iki rayın ortası)"""
    R = [coz(b) for cl, a, fl, lv, b in D['ray'] if a >= 0 and re.match(TRAMVAY1, D['ad'][a]) and len(b) > 200]; A = max(R, key=uzunluk); Q, _ = orn(A, 4.0); B = np.vstack([orn(r, 2.0)[0] for r in R if r is not A] or [Q]); kd = cKDTree(B); d, i = kd.query(Q); M = np.where((d < 9)[:, None], (Q + B[i]) / 2, Q)
    m = (M[:, 0] > -1130) & (M[:, 0] < 260) & (M[:, 1] > 640) & (M[:, 1] < 1760); i = np.nonzero(m)[0]; M = M[i.min():i.max() + 1]; M = ndi.gaussian_filter1d(M, 2.0, axis=0)
    k = int(np.hypot(*(M - [-120, 1705]).T).argmin()); s = M[:k + 1], M[k:]; bey = [q for q in s if (q[:, 0] < -900).any()][0]; sir = [q for q in s if (q[:, 0] < -900).sum() == 0][0]
    if bey[0][0] < bey[-1][0]: bey = bey[::-1]
    if sir[0][1] < sir[-1][1]: sir = sir[::-1]
    return duzelt(bey), duzelt(sir)                                                 # Ayasofya → Beyazıt, Ayasofya → Sirkeci

# Bizans ana yolları (1453 haritası + Mese'nin sütunlu kesimleri, yapilar.js). (noktalar, yarı genişlik, ilk yıl [baştan sona], son yıl, taş döşeme yılı)
MESE = [(-92, 1714), (-380, 1690), (-576, 1662), (-648, 1653), (-722, 1645), (-960, 1560), (-1095, 1500), (-1280, 1455), (-1700, 1400)]
MESE_G = [(-1700, 1400), (-2250, 1650), (-2700, 1700), (-2980, 1740), (-3060, 1760), (-3553, 2068), (-4100, 2700), (-4700, 3340)]; MESE_K = [(-1700, 1400), (-2100, 900), (-2420, 520), (-2900, 100), (-3400, -350), (-3745, -590)]
def bizans_ana():
    D = ham('sokak1453'); R = [coz(b) for w, p, b in D['yol']]; o = []; ek = lambda P, hw, b, g, kap: o.append(dict(P=duzelt(np.array(P, float), 1), hw=hw, bb=b, g=g, kap=kap))
    bati = [(-4700, 3340)] + [tuple(q) for q in R[16]]
    ek(MESE[:4], 2.4, (-640, -620), 203, -120); ek(MESE[3:], 2.4, (-620, -600), 330, -120); ek(MESE_G, 2.2, (-600, -560), 330, -120); ek(bati, 2.2, (-560, -500), 1480, -120)                    # Byzantion'dan batıya giden yol; MÖ 2. yy'dan sonra Via Egnatia
    ek(MESE[:4], 5.5, (203, 206), 1475, 203); ek(MESE[3:], 5.5, (328, 332), 1475, 328); ek(MESE_G[:6], 4.5, (330, 340), 1475, 330); ek(MESE_G[5:], 4.5, (413, 418), 1475, 413); ek(MESE_K[:4], 4.5, (334, 342), 1475, 334); ek(MESE_K[3:], 4.0, (410, 420), 1475, 413)
    for i, b, kap in ((3, (425, 440), 425), (4, (425, 440), 425), (5, (425, 440), 425), (6, (-620, -600), 210), (7, (425, 445), 425), (8, (338, 345), 338), (9, (330, 338), 330), (10, (390, 396), 390), (11, (440, 452), 440), (12, (439, 446), 439), (13, (439, 450), 439), (14, (420, 440), 420), (15, (440, 455), 440), (17, (430, 445), 430), (18, (450, 460), 450)): ek(R[i], 2.4, b, 1485 if i < 14 else 1560, kap)
    ek([(3150, -150), (3450, 500), (3900, 1100), (4250, 1900), (4420, 2650), (4300, 3300), (3980, 3560)], 2.2, (-500, -420), 1500, 150); ek(list(R[19]), 2.2, (-420, -380), 1500, 150); ek([(3980, 3600), (4700, 3750), (5500, 4150), (6600, 4850), (8297, 5650)], 2.2, (-560, -480), 1500, 150)       # Khrysopolis – Khalkedon ve Anadolu'ya giden Roma yolu (çizgileri tahminî)
    return o, [coz(b) for b in D['sokak']]

# ---------- 6. eski sokakların ömrü ----------
def yan_evler(P, kd, R):
    """çizginin R metre yakınındaki evler"""
    Q, _ = orn(P, R * 0.8); s = set()
    for v in kd.query_ball_point(Q, R): s.update(v)
    return np.fromiter(s, int)
YB = np.arange(-700, 1511, 10)
def dolu_yillar(l):
    """evlerin ömründen: her yıl diliminde ayakta olan ev sayısı"""
    n = np.zeros(len(YB) + 1)
    for k in (0, 2, 4):
        b, g = l[:, k], l[:, k + 1]; m = (b < 9000) & (g > b); i = np.clip(np.ceil((b[m] - YB[0]) / 10).astype(int), 0, len(YB)); j = np.clip(np.ceil((g[m] - YB[0]) / 10).astype(int), 0, len(YB)); np.add.at(n, i, 1); np.add.at(n, j, -1)
    return np.cumsum(n)[:-1]
def araliklar(ok, en=40):
    """doğru/yanlış dizisi → [ilk yıl, son yıl] aralıkları; kısa boşluk kapanır, kısa aralık atılır"""
    A = []; i = 0
    while i < len(ok):
        if ok[i]:
            j = i
            while j + 1 < len(ok) and ok[j + 1]: j += 1
            a, b = float(YB[i]), float(YB[j] + 10)
            if A and a - A[-1][1] <= en: A[-1][1] = b
            else: A.append([a, b])
            i = j + 1
        else: i += 1
    return [q for q in A if q[1] - q[0] >= en]
class Engel:
    """anıtların kapladığı yerler ve yılları (gen/engel.json kutuları + gen/engel.npz ızgarası)"""
    def __init__(s):
        s.K = [k for k in json.load(open(GEN + '/engel.json'))]; e = np.load(GEN + '/engel.npz'); s.B0 = e['B0']
    def yillar(s, Q):
        """her nokta için [(y0, y1), …]"""
        o = [[] for _ in Q]
        for ex, ez, hu, hv, a, y0, y1 in s.K:
            dx, dz = Q[:, 0] - ex, Q[:, 1] - ez; m = np.hypot(dx, dz) < hu + hv
            if not m.any(): continue
            c, n = math.cos(a), math.sin(a); u = dx * c + dz * n; v = -dx * n + dz * c
            for i in np.nonzero((np.abs(u) < hu - 1) & (np.abs(v) < hv - 1))[0]: o[i].append((y0, y1))
        j = np.clip(((Q[:, 1] - Z0) / 4).astype(int), 0, s.B0.shape[0] - 1); i = np.clip(((Q[:, 0] - X0) / 4).astype(int), 0, s.B0.shape[1] - 1); b = s.B0[j, i]
        for q in np.nonzero(b < 32000)[0]: o[q].append((int(b[q]), 99999))
        return o
    def yikilan(s):
        """bugün olmayan anıtların kapladığı gözler: (ilk yıl, son yıl) 4 m ızgaraları"""
        G0 = np.full(s.B0.shape, 32000, np.int32); G1 = np.zeros(s.B0.shape, np.int32)
        for ex, ez, hu, hv, a, y0, y1 in s.K:
            if y1 > 9000 or y1 < 1500 or hu < 3 or hv < 3: continue
            m = np.zeros(s.B0.shape, np.uint8); c, n = math.cos(a), math.sin(a); K = [[ex + c * u * hu - n * v * hv, ez + n * u * hu + c * v * hv] for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; cv2.fillConvexPoly(m, np.round((np.array(K) - [X0, Z0]) / 4).astype(np.int32), 1); m = m > 0; G0[m] = np.minimum(G0[m], int(y0)); G1[m] = np.maximum(G1[m], int(y1))
        return G0, G1
def anit_sonrasi(P, b, r, G):
    """yol, o yıl orada duran bir anıtın (Taksim Kışlası, eski stadyum…) içinden geçemez: o kesim anıt kalkınca açılır"""
    Q, t = orn(P, 8.0); j = ((Q[:, 1] - Z0) / 4).astype(int).clip(0, G[0].shape[0] - 1); i = ((Q[:, 0] - X0) / 4).astype(int).clip(0, G[0].shape[1] - 1); n = np.arange(len(b)); bq = np.interp(t, n, b); m = (G[0][j, i] <= bq) & (bq < G[1][j, i])
    if not m.any(): return P, b, r
    return Q, np.where(m, G[1][j, i] + 1.0, bq), np.interp(t, n, r)
def cikar(A, E):
    """[b, g] aralıklarından engel yıllarını çıkarır"""
    for y0, y1 in E:
        B = []
        for b, g in A:
            if y1 <= b or y0 >= g: B.append([b, g]); continue
            if y0 > b: B.append([b, y0])
            if y1 < g: B.append([y1, g])
        A = B
    return A
def raster(L, hw, S=1.0, deger=None):
    """çizgileri 1 m ızgaraya basar; deger verilirse en küçüğü kalır"""
    W, H = int((X1 - X0) / S), int((Z1 - Z0) / S)
    if deger is None:
        m = np.zeros((H, W), np.uint8)
        for P, w in zip(L, hw): cv2.polylines(m, [np.round((P - [X0, Z0]) / S * 16).astype(np.int32)], False, 1, max(1, int(round(2 * w / S))), shift=4)
        return m
    m = np.full((H, W), 32767, np.int16)
    for i in np.argsort(-np.asarray(deger)): cv2.polylines(m, [np.round((L[i] - [X0, Z0]) / S * 16).astype(np.int32)], False, int(deger[i]), max(1, int(round(2 * hw[i] / S))), shift=4)
    return m
def kose(H, i, pay=0.0):
    ca, sa = np.cos(H['a'][i]), np.sin(H['a'][i]); u, v = H['w'][i] / 2 + pay, H['d'][i] / 2 + pay; return np.stack([np.stack([H['x'][i] + ca * u * a - sa * v * b, H['z'][i] + sa * u * a + ca * v * b], -1) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], -2)
def bas(m, x, z, S=1.0):
    return m[np.clip(((z - Z0) / S).astype(int), 0, m.shape[0] - 1), np.clip(((x - X0) / S).astype(int), 0, m.shape[1] - 1)]

# ---------- 7. kayıtlar ----------
def birlestir(ag):
    """ikişer ikişer birleşen, aynı türden parçaları tek çizgi yapar"""
    n = len(ag.N); uc = {}
    for o, y in enumerate(ag.L):
        for k in (y['i'][0], y['i'][-1]): uc.setdefault(int(k), []).append(o)
    der = np.bincount(ag.E.ravel(), minlength=n); an = lambda y: (y['tur'], y['hw'], y.get('tt') == 'a', y['cl'] in ('footway', 'steps', 'pedestrian', 'service'), y['ad'] if y['tur'] >= 2 else '')
    kul = np.zeros(len(ag.L), bool); C = []
    for o in range(len(ag.L)):
        if kul[o]: continue
        kul[o] = True; zi = list(ag.L[o]['i']); zb = list(ag.L[o]['b']); zr = list(ag.L[o]['r']); a0 = an(ag.L[o])
        for yon in (1, 0):
            while True:
                k = int(zi[-1] if yon else zi[0]); c = [q for q in uc.get(k, []) if not kul[q]]
                if der[k] != 2 or len(c) != 1 or an(ag.L[c[0]]) != a0: break
                y = ag.L[c[0]]; i, b, r = list(y['i']), list(y['b']), list(y['r']); ters = (i[0] != k) if yon else (i[-1] != k)
                if ters: i, b, r = i[::-1], b[::-1], r[::-1]
                if yon: zi, zb, zr = zi + i[1:], zb + b[1:], zr + r[1:]
                else: zi, zb, zr = i[:-1] + zi, b[:-1] + zb, r[:-1] + zr
                kul[c[0]] = True
        y = dict(ag.L[o]); y['i'], y['b'], y['r'] = np.array(zi), np.array(zb), np.array(zr); C.append(y)
    print('birleşik yol', len(ag.L), '→', len(C)); return C
def boyunca(P, bb):
    """[ilk, son] yıl baştan sona; tek yılsa yıl içi sıra"""
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; s /= max(s[-1], 1e-6); return (bb[0] + (bb[1] - bb[0]) * s, np.zeros(len(P))) if bb[1] > bb[0] else (np.full(len(P), float(bb[0])), s)
def kayit(R, P, hw, tur, b, r, g, kap, asf, kat): 
    n = len(P); g = np.broadcast_to(np.asarray(g, float), (n,)).copy(); b = np.broadcast_to(np.asarray(b, float), (n,)).copy(); r = np.broadcast_to(np.asarray(r, float), (n,)).copy()
    if n < 2 or (g <= b + 0.5).all(): return
    R.append(dict(P=np.asarray(P, float), hw=float(hw), tur=int(tur), b=b, r=r, g=np.maximum(g, b), kap=float(kap), asf=float(asf), kat=kat))
def bol(P, en):
    """çizgiyi en çok `en` metrelik parçalara böler"""
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; k = max(1, int(math.ceil(s[-1] / en))); o = []
    for q in range(k):
        a, b = s[-1] * q / k, s[-1] * (q + 1) / k; m = (s > a + 0.3) & (s < b - 0.3); al = lambda t: np.array([np.interp(t, s, P[:, 0]), np.interp(t, s, P[:, 1])]); o.append(np.vstack([[al(a)], P[m], [al(b)]]))
    return o
def topla():
    R = []; HD = ham('yollar'); EN = Engel(); _, MO = evler('mod'); _, OS = evler('osm'); _, BI = evler('biz')
    H53 = np.fromfile(D1453 + '/houses.bin', '<i2').reshape(-1, 7); d53, _ = cKDTree(H53[:, :2] / 2).query(np.c_[BI['x'], BI['z']]); is53 = d53 < 0.4; print('1453 evi', int(is53.sum()), 'öteki Bizans evi', int((~is53).sum()))
    # --- bugünkü ağ ---
    ag = Ag(bugunku()); bugunku_yillar(ag, MO); ALT = altgecitler(ag, HD); TEK = ayrik(ag); bulvarlar(ag); C = birlestir(ag); NB = ag.A.copy(); q = 0
    for y in ag.L: NB[y['i']] = np.minimum(NB[y['i']], y['b']) if y.get('tt') != 'a' else NB[y['i']]
    sok = np.zeros(len(ag.N), bool)
    for y in ag.L:
        if 1 <= y['tur'] <= 3 and y['cl'] != 'service': sok[y['i']] = True
    Qm = []; Bm = []
    for y in ag.L:
        if 1 <= y['tur'] <= 3 and y['cl'] != 'service': Q, t = orn(ag.N[y['i']], 15.0); Qm.append(Q); Bm.append(np.interp(t, np.arange(len(y['b'])), y['b']))
    Qm = np.vstack(Qm); Bm = np.concatenate(Bm); kdm = cKDTree(Qm)
    # 1786 evlerinin arasından geçen, o günden kalma sokaklar (eski 1786 sayfasının bugünkü sokak çizgilerine göre kurulan çekirdeği)
    D86 = ham('sokak1786'); cek = np.zeros((int(Z1 - Z0), int(X1 - X0)), np.uint8)
    for b in D86['eski']: cv2.fillPoly(cek, [np.round((coz(b) - [X0, Z0]) * 8).astype(np.int32)], 1, shift=3)
    genis = cv2.dilate(cek, np.ones((25, 25), np.uint8)); evm = np.zeros_like(cek); K = kose(OS, slice(None))
    for k in np.round((K - [X0, Z0]) * 8).astype(np.int32): cv2.fillConvexPoly(evm, k, 1, shift=3)
    TO, _ = ev_yili(OS, 0, 1440, 1790, 0.2); TO = doldur(TO, growth(GX_.ravel(), GZ_.ravel(), OSM_C, 1740).reshape(GX_.shape))
    n_eski = 0; eskiL = []; YG = EN.yikilan(); PARK = park_yillari()
    for y in C:
        P = ag.N[y['i']]; P, b, r = bulusma(P, y['b'], y['r'], HIZ[y['tur']]); P, b, r = anit_sonrasi(P, b, r, YG); c = P.mean(0); nz = float(noise(c[:1], c[1:2], 300, 21)[0]); u = float(noise(c[:1], c[1:2], 37, 22)[0]); t = y['tur']; cl = y['cl']
        if cl == 'footway' or t == 0 and cl != 'pedestrian' or cl == 'service':       # park yolları parkla, öteki patikalar ve servis yolları 1950'lerden sonra
            pk = [q[3] if q[3] is not None else 1890 for q in PARK if math.hypot(c[0] - q[0], c[1] - q[1]) < q[2]]; b = np.maximum(b, min(pk) + 2 + 6 * u) if pk else np.maximum(b, 1950 + 26 * nz + 6 * u) if cl != 'steps' else b
        b0 = float(b.mean())
        if t == 0: kap, asf = b0 - 2, YOK
        elif t == 4: kap, asf = YOK, b0 - 3
        elif t == 3: kap, asf = (b0 - 2 if b0 < 1945 else YOK), max(b0 - 3, 1924 + nz * 26)
        elif t == 2: kap, asf = (b0 - 2 if b0 < 1948 else YOK), max(b0 + 1, 1934 + nz * 30)
        elif cl == 'service': kap, asf = YOK, max(b0 + 1, 1965 + nz * 20)
        else: kap, asf = (b0 - 2 if b0 < 1950 else YOK), max(b0 + 3 + 9 * u, 1952 + nz * 34 + u * 6)
        if y['ad'] == 'İstiklal Caddesi': kayit(R, P, 5.0, 3, b, r, 1990, b0 - 2, 1926, 'bug'); kayit(R, P, 5.0, 0, 1990, 0, YOK, 1980, YOK, 'bug'); continue            # 1990'dan beri yaya caddesi
        kayit(R, P, y['hw'], t, b, r, YOK, kap, asf, 'bug')
        if t <= 3 and cl not in ('service', 'steps') and -2100 < c[0] < 0 and 700 < c[1] < 1900 and b0 < 1990:
            Q, tt = orn(P, 2.0)
            if bas(genis, Q[:, 0], Q[:, 1]).mean() > 0.85 and bas(evm, Q[:, 0], Q[:, 1]).mean() < 0.06 and uzunluk(P) > 14:
                tb = alan(TO, P[:, 0], P[:, 1]) + (noise(P[:, 0], P[:, 1], 80, 23) - 0.5) * 14; kayit(R, P, min(y['hw'], 1.9 if t < 2 else 2.4), 1, np.clip(tb, 1456, 1700), 0, b + 1.5, 1560 + nz * 120, YOK, 'es'); n_eski += 1; eskiL.append(P)
    print('1786 çekirdeğinde bugüne kalan sokak', n_eski)
    for P, w, t, b, g in ALT: kayit(R, P, w, t, b, 0, g, b.min() - 2, max(b.min() + 1, 1940), 'bug')
    P = orn(np.array(TAKSIM, float), 12.0)[0]; P[1:-1] = ndi.gaussian_filter1d(P, 2.0, axis=0, mode='nearest')[1:-1]; b, r = boyunca(P, (1869, 1870)); kayit(R, P, 6.0, 3, b, r, 2013, 1867, 1927, 'bug'); kayit(R, P, 6.0, 0, 2013, 0, YOK, 2000, YOK, 'bug')
    for P, w, t, b, r, g in TEK: c = P.mean(0); kayit(R, P, w, t, b, r, g, b.min() - 2, max(b.min() - 3, 1924 + float(noise(c[:1], c[1:2], 300, 21)[0]) * 26), 'bug')
    # --- yüzyıllardır aynı yerde duran ana yollar ---
    bey, sir = divanyolu(HD); ES = [('Divanyolu', bey, 3.4, (1456, 1458), 1867), ('Ayasofya–Sirkeci', sir, 2.6, (1456, 1466), 1868)] + [(a, yasla(ag, ana_cizgi(ag, n)), hw, bb, g) for a, n, hw, bb, g in ESKI_ANA]
    for a, P, hw, bb, g in ES:
        P = np.vstack([orn(P, 25.0)[0]]); b, r = boyunca(P, bb)
        if g is None: d, i = kdm.query(P); g = ndi.gaussian_filter1d(np.where(d < 12, Bm[i] + 1.5, 1935.0), 3.0, mode='nearest')
        kayit(R, P, hw, 2, b, r, g, bb[0] - 1, YOK, 'ana')
    for a, P, yil, asf in (('Divanyolu', bey, (1867, 1867), 1957), ('Ayasofya–Sirkeci', sir, (1868, 1868), 1930)): P = orn(P, 25.0)[0]; b, r = boyunca(P, yil); kayit(R, P, 5.2 if a == 'Divanyolu' else 4.2, 3, b, r, 1992 if a == 'Divanyolu' else YOK, yil[0] - 1, asf, 'bug'); (kayit(R, P, 5.2, 0, 1992, 0, YOK, 1980, YOK, 'bug') if a == 'Divanyolu' else None)
    # --- 1786 sokakları ---
    A6, _ = osmanli_agi(); n = len(A6.N); c0 = np.array([y['c'] for y in A6.L]); T = alan(TO, A6.N[:, 0], A6.N[:, 1]) - 2 + (noise(A6.N[:, 0], A6.N[:, 1], 80, 23) - 0.5) * 14
    KO = cKDTree(np.c_[OS['x'], OS['z']]); d, _ = KO.query(A6.N); mer = np.array([(-1500, 1200), (-450, -100), (3100, 0), (3950, 3600), (-3750, -2600)], float); uz = np.min([np.hypot(*(A6.N - m).T) for m in mer], 0); T = np.where(d > 140, 1457 + uz / 260, T); T = np.clip(T, 1456, 1784)
    hz = np.where(A6.ana, 200.0, np.where(c0[A6.O] == 0, 110.0, 45.0)); AO = yuru(A6, T, hz, en=16.0)
    imM = raster_ev(MO, MO['l'][:, 0]); say = [0, 0]
    ekm = raster(eskiL, [2.5] * len(eskiL)) if eskiL else np.zeros_like(cek); q = 0
    KB = cKDTree(np.c_[BI['x'], BI['z']]); ev53 = np.zeros_like(cek)
    for k in np.round((kose(BI, np.nonzero(is53)[0]) - [X0, Z0]) * 8).astype(np.int32): cv2.fillConvexPoly(ev53, k, 1, shift=3)
    for y in A6.L:
        i = y['i']; P0 = A6.N[i]; ana = A6.ana[q:q + len(i) - 1].mean() > 0.5; q += len(i) - 1; P, b, r = bulusma(P0, AO[i], np.zeros(len(i)), 110.0 if y['c'] == 0 else 45.0); Q, t = orn(P, 8.0); b = np.interp(t, np.arange(len(b)), b); Q = kivrim(Q, P0, KO)
        if bas(ekm, Q[:, 0], Q[:, 1]).mean() > 0.4: continue
        if y['c'] == 2 and not ana and (KO.query(Q)[0] < 17).mean() < 0.34: continue   # yanında ev olmayan tahminî ara sokak
        dd, ii = kdm.query(Q, k=12); by = np.where(dd < 110, Bm[ii], np.nan); yok = np.isnan(by).all(1); g = np.where(yok, alan(ag.TT, Q[:, 0], Q[:, 1]) + 6, np.nanpercentile(np.where(yok[:, None], 1950.0, by), 40, axis=1) + 1.5)
        h = bas(imM, Q[:, 0], Q[:, 1], 2.0).astype(float); g = np.where(h < 9000, np.minimum(g, h + 1), g); g = ndi.gaussian_filter1d(g, 1.5, mode='nearest'); nz = float(noise(P[:1, 0], P[:1, 1], 300, 21)[0]); c = Q.mean(0)
        kap = 1560 + nz * 130 if y['c'] == 0 else 1862 + nz * 40; W = EN.yillar(Q)
        for k in range(len(Q)):                                                    # sonradan yapılan anıtın altında kalan kesim
            for y0, y1 in W[k]:
                if y0 > b[k]: g[k] = min(g[k], y0)
                elif y1 < g[k]: b[k] = max(b[k], y1 + 1)
                else: g[k] = b[k]
        for u, v in parcalar(g > b + 1): kayit(R, Q[u:v + 1], 2.6 if ana else y['hw'], 2 if ana else 1, b[u:v + 1], 0, g[u:v + 1], kap, YOK, 'osm'); say[0] += 1
        # aynı parseller Bizans kentinin kalabalık yüzyıllarında da dolu sayılır (evler böyle dağıtıldı): sokağın o dönemdeki ömrü yanındaki evlerden
        for S in bol(P, 48.0):
            e = yan_evler(S, KB, 12.0); e = e[~is53[e]] if len(e) else e
            if len(e) < 2: continue
            N_ = dolu_yillar(BI['l'][e]); N_[YB >= 1450] = 0; ok = N_ >= max(1.0, 0.34 * N_.max()); Q2, _ = orn(S, 6.0)
            if bas(ev53, Q2[:, 0], Q2[:, 1]).mean() > 0.12: continue
            W = [w for v in EN.yillar(Q2[1:-1] if len(Q2) > 3 else Q2) for w in v]
            for a, z in cikar(araliklar(ok), W):
                if z - a > 25: kayit(R, S, y['hw'], 1, *boyunca(S, (a, a)), min(z, 1452), a + 60 if y['c'] == 0 else YOK, YOK, 'biz'); say[1] += 1
    print('1786 sokağı kaydı', say[0], 'Bizans dönemi kaydı', say[1])
    # --- 1453 haritasının yolları ---
    B, S53 = bizans_ana()
    for q in B:
        P = orn(q['P'], 25.0)[0]; b, r = boyunca(P, q['bb']); g = np.full(len(P), float(q['g']))
        for u, v in parcalar(np.array([not any(y0 <= max(bb, 300) and y1 > gg - 200 and y1 < 1500 for y0, y1 in w) for w, bb, gg in zip(EN.yillar(P), b, g)])): kayit(R, P[u:v + 1], q['hw'], 2 if q['hw'] < 4 else 3, b[u:v + 1], r[u:v + 1], g[u:v + 1], q['kap'], YOK, 'bana')
    evo = np.zeros_like(cek); n53 = 0
    for k in np.round((kose(BI, np.nonzero(~is53)[0]) - [X0, Z0]) * 8).astype(np.int32): cv2.fillConvexPoly(evo, k, 1, shift=3)
    for P in S53:
        P = P[(P[:, 0] > X0 + 3) & (P[:, 0] < X1 - 3) & (P[:, 1] > Z0 + 3) & (P[:, 1] < Z1 - 3)]
        if len(P) < 2 or uzunluk(P) < 8: continue
        for S in bol(P[sade_(P, 0.35)], 60.0):
            e = yan_evler(S, KB, 12.0); e = e[is53[e]] if len(e) else e
            if len(e) < 1: continue
            N_ = dolu_yillar(BI['l'][e]); ok = N_ >= max(1.0, 0.34 * N_.max()); Q2, _ = orn(S, 6.0); W = [w for v in EN.yillar(Q2) for w in v if w[1] < 1500 or w[0] < 1500]
            for a, z in cikar(araliklar(ok), W):
                if z - a > 25: kayit(R, S, 1.7, 1, *boyunca(S, (a, a)), z, YOK, YOK, 'b53'); n53 += 1
    print('1453 sokağı kaydı', n53); raylar(R, ag, HD, ES); return R, ag, HD, EN
def kivrim(Q, P, KO, en=90.0):
    """1786 haritasında iki nokta arasına cetvelle çizilmiş kır yolları: köşeleri yerinde kalır, `en` metreden uzun ve yanında ev olmayan düz kenarları patika gibi hafifçe kıvrılır"""
    Q = Q.copy(); s = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]; e = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; evli = KO.query(Q)[0] < 24
    for k in range(len(P) - 1):
        L = e[k + 1] - e[k]
        if L < en: continue
        d = (P[k + 1] - P[k]) / L; m = (s > e[k]) & (s < e[k + 1]); u = (s[m] - e[k]) / L
        if evli[m].mean() > 0.15: continue
        f = [math.modf(math.sin(P[k][0] * 12.9898 * q + P[k][1] * 78.233) * 43758.5453)[0] for q in (1, 2)]
        Q[m] += (min(15.0, 0.055 * L) * np.sin(math.pi * u) ** 0.6 * (0.62 * np.sin(2 * math.pi * (u * max(1.0, L / 270) + f[0])) + 0.38 * np.sin(2 * math.pi * (u * max(1.6, L / 115) + f[1]))))[:, None] * [-d[1], d[0]]
    return Q
def parcalar(m):
    o = []; i = 0
    while i < len(m):
        if m[i]:
            j = i
            while j + 1 < len(m) and m[j + 1]: j += 1
            if j > i: o.append((i, j))
            i = j + 1
        else: i += 1
    return o
def raster_ev(H, val, S=2.0):
    m = np.full((int((Z1 - Z0) / S), int((X1 - X0) / S)), 32767, np.int16); o = np.argsort(-val); K = np.round((kose(H, o) - [X0, Z0]) / S).astype(np.int32)
    for k, v in zip(K, val[o]): cv2.fillConvexPoly(m, k, int(min(v, 32767)))
    return m
def seyrelt(q):
    """konumu ve yılı düz giden ara köşeler atılır"""
    X = np.c_[q['P'] / 0.3, q['b'] / 0.6, np.where(q['g'] < 9000, q['g'], 9000) / 1.5, q['r'] / 0.03]; n = len(X); tut = [0, n - 1]; yg = [(0, n - 1)]; s = np.r_[0, np.cumsum(np.hypot(*np.diff(q['P'], axis=0).T))]
    while yg:
        a, b = yg.pop()
        if b - a < 2: continue
        f = ((s[a + 1:b] - s[a]) / max(s[b] - s[a], 1e-9))[:, None]; h = np.abs(X[a + 1:b] - (X[a] + (X[b] - X[a]) * f)); h = np.maximum(np.hypot(h[:, 0], h[:, 1]), h[:, 2:].max(1)); k = int(h.argmax())
        if h[k] > 1: tut.append(a + 1 + k); yg += [(a, a + 1 + k), (a + 1 + k, b)]
    t = sorted(tut)
    for k in ('P', 'b', 'g', 'r'): q[k] = q[k][t]
    return q

def sey(q):
    """kavşak köşeleri korunarak seyreltme (komşu yollar aynı köşede buluşmayı sürdürür)"""
    k = q['kav']; P = q['P']; i = [0] + [j for j in range(1, len(P) - 1) if k[j]] + [len(P) - 1]; o = None
    for a, b in zip(i[:-1], i[1:]):
        s = seyrelt({**q, **{v: q[v][a:b + 1] for v in ('P', 'b', 'g', 'r')}}); s['kav'] = np.zeros(len(s['P']), bool); s['kav'][0] = k[a]; s['kav'][-1] = k[b]
        if o is None: o = s
        else:
            for v in ('P', 'b', 'g', 'r', 'kav'): o[v] = np.concatenate([o[v], s[v][1:]])
    return o

# ---------- 8. dosya ----------
# yol.bin: u32 [kayıt, nokta]; kayıt başına np u8, tür u8, yarı genişlik u8 (0,1 m), boş u8, taş yılı u16, asfalt yılı u16; nokta başına x, z (0,25 m), b, g ((yıl + 700) × 16; 65535 = yok) u16, r u8 (7 bit + kavşak biti).
# Bütün u16 dizileri bir önceki değerden fark olarak (65536'da döner), önce alçak sonra yüksek baytlar hâlinde durur (iyi sıkışır). Kayıtlar 1460 × 1370 m karolara göre sıralı.
YK = lambda y: np.where(np.asarray(y, float) > 3300, 65535, np.clip(np.round((np.asarray(y, float) + 700) * 16), 0, 65534)).astype(np.int64)
def yaz(R, ad='yol.bin'):
    P = []
    for q in R:                                                                    # en çok 250 köşe
        n = len(q['P'])
        for a in range(0, n - 1, 249): P.append({**q, **{k: q[k][a:a + 250] for k in ('P', 'b', 'g', 'r', 'kav')}})
    c = np.array([q['P'].mean(0) for q in P]); gr = np.array([(3 if q['tur'] >= 5 else 0 if q['b'].min() < 1845 and q['kat'] != 'bug' else 1) for q in P]); ti = np.clip(((c[:, 1] - Z0) / 1370).astype(int), 0, 9) * 16 + np.clip(((c[:, 0] - X0) / 1460).astype(int), 0, 9)
    sira = np.lexsort((c[:, 0].round(), c[:, 1].round() // 120, np.array([min(q['tur'], 5) for q in P]) >= 2, ti, gr)); P = [P[i] for i in sira]; f = lambda v, t: np.asarray(v).astype(t)
    np_ = [len(q['P']) for q in P]; X = np.vstack([q['P'] for q in P]); x = np.clip(np.round((X[:, 0] - X0) * 4), 0, 65535).astype(np.int64); z = np.clip(np.round((X[:, 1] - Z0) * 4), 0, 65535).astype(np.int64); b = YK(np.concatenate([q['b'] for q in P])); g = YK(np.concatenate([q['g'] for q in P]))
    r = (np.clip(np.round(np.concatenate([q['r'] for q in P]) * 127), 0, 127).astype(int) << 1) | np.concatenate([q['kav'] for q in P]).astype(int)
    def fark(v): d = np.diff(np.r_[0, v]) % 65536; return (d & 255).astype(np.uint8).tobytes() + (d >> 8).astype(np.uint8).tobytes()
    ba = np.array([[len(q['P']), q['tur'], min(255, round(q['hw'] * 10)), 0] for q in P], np.uint8); o = struct.pack('<II', len(P), len(X)) + ba.T.tobytes() + fark(YK([q['kap'] for q in P])) + fark(YK([q['asf'] for q in P])) + fark(x) + fark(z) + fark(b) + fark(g) + r.astype(np.uint8).tobytes()
    open(OUT + '/' + ad, 'wb').write(o); print(ad, len(P), 'kayıt', len(X), 'nokta', len(o), 'bayt, gz', len(gzip.compress(o, 9)))
def kavsak(R, S=0.5):
    """üç ya da daha çok yol ucunun buluştuğu köşeler (şerit çizgileri orada kesilir)"""
    A = np.vstack([q['P'] for q in R]); s = np.concatenate([np.full(len(q['P']), 2) for q in R]); u = np.cumsum([0] + [len(q['P']) for q in R]); s[u[:-1]] = 1; s[u[1:] - 1] = 1; k = np.round(A * 4).astype(np.int64); k = k[:, 0] * 1000003 + k[:, 1]; v, ters = np.unique(k, return_inverse=True); t = np.bincount(ters, weights=s); m = t[ters] >= 3
    for i, q in enumerate(R): q['kav'] = m[u[i]:u[i + 1]]

# ---------- 9. yüksek yollar (viyadük, köprülü kavşak, rampa; v2 data/ust.bin) ----------
def ust_oku():
    """v2 ust.bin → (yol parçaları [sınıf, yarı genişlik, n×3 (x, z, y), kenar bayrakları], ayaklar [x, z, y, taban, dx, dz, hw])"""
    m = json.load(open(V2 + '/meta.json')); x0, z0 = m['x0'], m['north']['z0']; d = open(V2 + '/ust.bin', 'rb').read(); N = struct.unpack_from('<4I', d, 0); o = 16; Y = []; A = []
    nok = lambda o, n: (np.frombuffer(d, '<u2', n * 3, o).reshape(-1, 3) * [0.2, 0.21, 0.02] + [x0, z0, -10])
    for _ in range(N[0]):
        c, w, n = d[o], d[o + 1] / 20, d[o + 2]; P = nok(o + 3, n); o += 3 + 6 * n; Y.append([c, w, P, np.frombuffer(d, 'u1', n - 1, o)]); o += n - 1
    for _ in range(N[1]):
        P = nok(o, 1)[0]; t, dx, dz, hw = struct.unpack_from('<HbbB', d, o + 6); o += 11; A.append([P[0], P[1], P[2], t * 0.02 - 10, dx / 100, dz / 100, hw / 20])
    return Y, A
HALIC = (-3114.0, -2232.9, 512.0)                                                    # Haliç Köprüsü hazır modeldir (yapilar.js: halickoprusu); üstündeki şeritler burada atlanır
def ust_yillari(Y, ag, HD):
    """her yüksek yol parçası → (yolun yılı, yapının yılı). Yolun yılı: üstünden geçen ham yolun adından (TARIH), yoksa bağlandığı zemindeki yollardan.
    Yapının yılı: otoyolda yolun yılı; ötekilerde altından geçen çevre yolu / bulvarın açıldığı yıl, o da yoksa en erken 1966 (kentte köprülü kavşakların başlangıcı: 1960'ların ikinci yarısı)"""
    AD = HD['ad']; S, O = [], []
    for q, (cl, sc, a, fl, lv, b) in enumerate(HD['yol']):
        if cl not in ('motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street', 'service'): continue
        P = coz(b); Q = orn(P, 5.0)[0]; m = (Q[:, 0] > X0) & (Q[:, 0] < 6600)
        if m.any(): S.append(Q[m]); O.append(np.full(m.sum(), q))
    S = np.vstack(S); O = np.concatenate(O); kd = cKDTree(S); G, GB, GT, GA, GR = [], [], [], [], []
    for y in ag.L:
        if y['tur'] < 1: continue
        Q, t = orn(ag.N[y['i']], 8.0); i = np.arange(len(y['b'])); G.append(Q); GB.append(np.interp(t, i, y['b'])); GR.append(np.interp(t, i, y['r'])); GT.append(np.full(len(Q), y['tur'])); GA.append(np.full(len(Q), y.get('tt') == 'a'))
    G = np.vstack(G); GB, GT, GA, GR = (np.concatenate(v) for v in (GB, GT, GA, GR)); kg = cKDTree(G); o = []; adli = 0
    for c, w, P, F in Y:
        Q = orn(P[:, :2], 6.0)[0]; d, i = kd.query(Q); n = {}
        for dd, ii in zip(d, i):
            if dd < 6: n[O[ii]] = n.get(O[ii], 0) + 1
        v, tt = None, ''; m = P.mean(0)
        for q in sorted(n, key=lambda k: -n[k])[:3]:
            a = HD['yol'][q][2]
            if a < 0: continue
            for kal, kutu, yy, bas, tur in TARIH:
                if re.search(kal, AD[a]) and (not kutu or (kutu[0] <= m[0] <= kutu[2] and kutu[1] <= m[1] <= kutu[3])): v = float(max(yy) if isinstance(yy, tuple) else yy); tt = tur; adli += 1; break
            if v: break
        dd, ii = kg.query(np.array([P[0, :2], P[-1, :2]]), k=6); yk = dd < 45
        if v is None: g = GB[ii][yk]; v = float(np.median(g)) if len(g) else 1985.0
        ic = orn(P[:, :2], 4.0)[0]; ic = ic[(np.hypot(*(ic - P[0, :2]).T) > 14) & (np.hypot(*(ic - P[-1, :2]).T) > 14)]; alt = set()       # altından geçenler
        for u in (kg.query_ball_point(ic, 5.0) if len(ic) else []): alt.update(u)
        alt = np.fromiter(alt, int); alt = alt[(GT[alt] == 4) | GA[alt]] if len(alt) else alt; al = float(np.max(GB[alt])) if len(alt) else 0.0
        if c == 0 or tt == 'a': yap = v if tt == 'a' else max(v, al, 1957.0)
        else: yap = max(v, al, 1966.0)
        # yıl içindeki sıra: uçların bağlandığı zemindeki yoldan
        ru = []
        for k in (0, 1):
            m = yk[k] & (np.abs(GB[ii[k]] - yap) < 1.5); ru.append(float(GR[ii[k]][m][0]) if m.any() else None)
        L = uzunluk(P[:, :2]) / 2600; ru = [0.25, 0.25 + L] if ru[0] is None and ru[1] is None else [ru[0] if ru[0] is not None else max(0, ru[1] - L), ru[1] if ru[1] is not None else min(1, ru[0] + L)]; o.append((v, yap, ru[0], ru[1]))
    print('yüksek yol', len(Y), 'adından yılı bulunan', adli); return o
def ust(R, ag, HD):
    """data/yolust.bin + üst geçit yapılmadan önce aynı yerde zeminden geçen yol (R'ye eklenir)"""
    Y, A = ust_oku(); T = ust_yillari(Y, ag, HD); o = []; say = 0; V, VI = [], []; dis = lambda P: (np.hypot(P[:, 0] - HALIC[0], P[:, 1] - HALIC[1]) < HALIC[2]).all() and np.abs((P[:, 0] - HALIC[0]) * 0.8519 + (P[:, 1] - HALIC[1]) * 0.5236).max() < 70
    for (c, w, P, F), (v, yap, r0, r1) in zip(Y, T):
        if dis(P): continue
        s = np.r_[0, np.cumsum(np.hypot(*np.diff(P[:, :2], axis=0).T))]; f = s / max(s[-1], 1e-6); r = np.clip(r0 + (r1 - r0) * f, 0, 1); k = len(o)
        V.append(P); VI += [(k, q) for q in range(len(P))]; o.append([c, w, P, F, yap, r])
        if c >= 1 and v < yap - 2:                                                 # eski hâli: aynı çizgide zemindeki yol
            tur = {1: 3, 2: 2, 3: 1}.get(c, 1); kayit(R, P[:, :2], w, tur, np.full(len(P), v), 0, np.full(len(P), yap + 0.5), v - 2 if v < 1948 else YOK, max(v + 1, 1945), 'bug'); say += 1
    kd = cKDTree(np.vstack(V)); D = struct.pack('<I', len(o))
    X = lambda P: np.c_[np.round((P[:, 0] - X0) * 4), np.round((P[:, 1] - Z0) * 4), np.round((P[:, 2] + 10) * 50)].clip(0, 65535).astype('<u2')
    for c, w, P, F, yap, r in o: D += struct.pack('<BBBH', c, int(round(w * 20)), len(P), int(round(yap))) + X(P).tobytes() + np.round(r * 255).astype(np.uint8).tobytes() + F.tobytes()
    ay = []
    for a in A:
        if a[6] < 1.2: continue                                                    # yaya üst geçidi ayağı (üst geçitler bu haritada yok)
        if np.hypot(a[0] - HALIC[0], a[1] - HALIC[1]) < HALIC[2] and abs((a[0] - HALIC[0]) * 0.8519 + (a[1] - HALIC[1]) * 0.5236) < 70: continue
        d, i = kd.query(a[:3]); k, q = VI[i]
        if d < 40: ay.append((a, o[k][4], o[k][5][q]))
    D += struct.pack('<I', len(ay))
    for a, yap, r in ay: D += X(np.array([a[:3]])).tobytes() + struct.pack('<HbbBHB', int(round((a[3] + 10) * 50)), int(round(a[4] * 100)), int(round(a[5] * 100)), int(round(a[6] * 20)), int(round(yap)), int(round(r * 255)))
    open(OUT + '/yolust.bin', 'wb').write(D); print('yüksek yol parçası', len(o), 'ayak', len(ay), 'önceki zemin hâli', say, len(D), 'bayt')
    return [dict(P=P[:, :2], hw=w, tur=4, b=np.full(len(P), float(yap)), r=r, g=np.full(len(P), float(YOK)), kap=YOK, asf=yap, kat='ust') for c, w, P, F, yap, r in o]

# ---------- 10. raylar ----------
def otele(P, d):
    a = np.vstack([P[:1], P[:-1]]); b = np.vstack([P[1:], P[-1:]]); t = b - a; t /= np.maximum(np.hypot(*t.T), 1e-6)[:, None]; return P + np.c_[-t[:, 1], t[:, 0]] * d
def icinde(P, T=()):
    """harita içindeki ve tünel olmayan kesimler"""
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; Q, t = orn(P, 20.0); sq = np.interp(t, np.arange(len(P)), s) / max(s[-1], 1e-6); ok = (Q[:, 0] > X0 + 2) & (Q[:, 0] < X1 - 2) & (Q[:, 1] > Z0 + 2) & (Q[:, 1] < Z1 - 2)
    for a, b in T: ok &= ~((sq >= a) & (sq <= b))
    return [Q[u:v + 1] for u, v in parcalar(ok)]
# tarihî tramvay hatları (1871–1966): bugünkü sokak çizgileri üstünde; (geçtiği caddeler, noktalar, ilk yıl, son yıl, çift hat). Tarihler: Büyük İstanbul Tarihi (ulaşım), İETT; ~ işaretliler yaklaşık
TRAM = [                                                                           # noktada üçüncü değer 1: önceki noktadan düz çizgi (bugün kesilmiş yer)
    (r'^Tersane Cad|^Necatibey|^Meclis-i Mebusan|^Dolmabahçe Cad|^Beşiktaş Cad', [(-985, -170), (-330, 105), (-209, 4, 1), (-166, -41, 1), (-89, -134, 1), (-19, -216, 1), (118, -359, 1), (720, -950), (1923, -1943), (2490, -2095)], 1871, 1961, 1),      # Azapkapı – Karaköy – Beşiktaş
    (r'^Çırağan Cad|^Muallim Naci', [(2490, -2095), (3080, -2330), (3830, -2720)], 1872, 1961, 1), (r'^Muallim Naci|Kuruçeşme|^Bebek Arnavutköy|^Cevdet ?[Pp]aşa', [(3830, -2720), (4785, -3972), (5141, -4318), (5652, -5015)], 1914, 1961, 1),   # – Ortaköy; ~ – Bebek
    (r'^Bankalar|^Okçu Musa|^Meşrutiyet|^Hamalbaşı', [(-330, 60), (-452, -63), (-600, -200), (-610, -475), (-535, -500, 1), (-484, -529, 1), (-503, -617, 1), (-458, -796), (-360, -877), (-320, -1076), (-199, -1162), (-143, -1112, 1)], 1883, 1961, 1),              # ~Karaköy – Voyvoda – Tepebaşı – Galatasaray
    ('T2', [(-396, -551), (-143, -1112)], 1914, 1961, 1), ('T2', [(-143, -1112), (495, -1447)], 1883, 1961, 1),                                                                                                                               # İstiklal Caddesi (bugünkü nostaljik hattın çizgisi)
    (r'^Cumhuriyet Cad|^Halaskargazi', [(495, -1447), (506, -1500, 1), (556, -1632, 1), (600, -1790, 1), (622, -1881, 1), (636, -1920, 1), (657, -2521), (681, -3436), (698, -4000)], 1883, 1961, 1),                                                         # Taksim – Şişli
    (r'^Valikonağı|^Teşvikiye Cad|^Maçka Cad', [(715, -2732), (996, -3040), (1250, -2850), (1294, -2659), (1316, -2343)], 1914, 1961, 0), (r'^Ergenekon|^Kurtuluş Cad', [(705, -3070), (459, -3214), (246, -2892), (87, -2640)], 1914, 1961, 0),                     # ~Maçka, ~Kurtuluş
    (r'^Hakimiyeti Mil|^Doktor Fahri Atabey|^Nuh ?[Kk]uyusu|^Gazi Cad|^Shibuya|^Kısıklı Cad', [(3060, -240), (3100, 90), (3237, 309), (4142, 925), (4463, 580), (4724, 262), (4774, 146, 1), (4830, 32, 1), (5036, -13), (5371, 19), (5587, 97), (5697, 104, 1), (5935, 60, 1), (6071, 53, 1), (6316, 43), (6567, 31), (6768, 102), (6908, 160), (7093, 168)], 1928, 1966, 1),      # Üsküdar – Bağlarbaşı – Kısıklı
    (r'^Nuh ?[Kk]uyusu|^Tıbbiye Cad|^Haydarpaşa Köprüsü|^Rıhtım Cad', [(4142, 925), (3760, 1110), (3484, 1168), (3386, 1286), (3444, 1463), (3476, 1677), (3500, 1855), (3565, 2053, 1), (3636, 2256), (3736, 2573), (3746, 2638, 1), (3805, 2972, 1), (3813, 3020, 1), (3839, 3217), (3844, 3380)], 1929, 1966, 1),       # Bağlarbaşı – Karacaahmet – Haydarpaşa – Kadıköy
    (r'^Söğütlüçeşme Cad|^Kuşdili Cad|^Bağdat Cad|^Recep Peker', [(3880, 3530), (4135, 3597), (4260, 3691), (4417, 3747), (4565, 3884), (4807, 4069), (5030, 4169), (5538, 4887), (6900, 5700)], 1934, 1966, 1)]                       # ~Kadıköy – Bostancı
def tramvay_cizgisi(ag, kal, nok, y0, kd, ana, tur, ob, ser, T2):
    """caddelerin üstünden giden en kısa yol; girip çıkılan çıkmazlar atılır, çizgi yumuşatılır"""
    if kal == 'T2':
        P = min(T2, key=lambda q: np.hypot(*(q - nok[0]).T).min() + np.hypot(*(q - nok[1]).T).min()); i, j = (int(np.hypot(*(P - p).T).argmin()) for p in nok); return P[i:j + 1] if i < j else P[j:i + 1][::-1]
    re_ = re.compile(kal); ad = np.array([bool(re_.search(y['ad'])) for y in ag.L]); bed = ag.W * np.array([2.0, 1.6, 1.3, 1.3, 6.0])[tur[ag.O]] * np.where(ad[ag.O], 0.35, 1) * np.where(ser[ag.O], 4.0, 1) * np.where(ob > y0 + 14, 2.0, 1.0)
    iy = np.unique(ag.E[ad[ag.O]].ravel()); ky = cKDTree(ag.N[iy]); par = []; Q = []
    dug = lambda p: (lambda d, i: int(iy[i]) if d < 70 else int(ana[kd.query(p[:2])[1]]))(*ky.query(p[:2]))
    for a, b in zip(nok[:-1], nok[1:]):
        if len(b) > 2:
            if Q: par.append(ag.N[temiz(ag, Q)]); Q = []
            if not par: par.append(np.array([a[:2]], float))
            par.append(np.array([b[:2]], float)); continue
        i, j = Q[-1] if Q else dug(a), dug(b); k = i; e = en_kisa(ag, bed, i, j); Q = Q or [i]
        if not e and i != j: print('  tramvay yolu bulunamadı', ag.N[i].round(), ag.N[j].round())
        for w in e: u, v = ag.E[w]; k = int(v if u == k else u); Q.append(k)
    if Q: par.append(ag.N[temiz(ag, Q)])
    P = np.vstack(par); P = orn(P[np.r_[True, np.hypot(*np.diff(P, axis=0).T) > 0.5]], 4.0)[0]; P[1:-1] = ndi.gaussian_filter1d(P, 6.0, axis=0, mode='nearest')[1:-1]; return P
def temiz(ag, Q):
    while True:                                                                    # a b a → a
        o = []
        for k in Q:
            if len(o) > 1 and o[-2] == k: o.pop()
            elif not o or o[-1] != k: o.append(k)
        if len(o) == len(Q): break
        Q = o
    son = {}; o = []                                                              # küçük halkalar (kavşak kolları)
    for k in Q:
        if k in son and len(o) > son[k]:
            i = son[k]
            if uzunluk(ag.N[o[i:]]) < 500:
                for q in o[i + 1:]: son.pop(q, None)
                o = o[:i + 1]; continue
        son[k] = len(o); o.append(k)
    return o
def raylar(R, ag, HD, ES):
    AD = HD['ad']; n0 = len(R)
    def ek(P, tur, bb, g, cift=0.0, ters=False):
        P = P[::-1] if ters else P; P = P[sade_(P, 0.3)]; b, r = boyunca(P, bb)
        for d in ((-cift, cift) if cift else (0.0,)): kayit(R, otele(P, d) if d else P, 1.9 if tur == 5 else 1.0, tur, b, r, g, b.min() - 1, YOK, 'ray')
    for cl, a, fl, lv, bb in HD['ray']:
        ad = AD[a] if a >= 0 else ''; P = coz(bb); T = [(f[1], f[2]) for f in fl if 'T' in f[0]]; iki = [(f[1], f[2]) for f in fl]
        if cl == 'standard_gauge': T = [t for t in T if (t[1] - t[0]) * uzunluk(P) > 190]      # üstünden yol geçen kısa kesimler: hat sürer
        for Q in icinde(P, T):
            c = Q.mean(0); L = uzunluk(Q)
            if L < 25: continue
            if cl == 'standard_gauge':
                if c[0] < 1500:                                                    # Rumeli hattı: Yedikule'den batıya Ocak 1871, Sirkeci'ye 1872
                    if ad.startswith('Marmaray') and c[0] > -5700: ek(Q, 5, (2013, 2013), YOK); continue
                    dog = Q[0][0] > Q[-1][0]; tek = L > 1500 or ad.startswith('Sirkeci') and L < 600 and c[0] > -300
                    if c[0] < -4600: ek(Q, 5, (1871, 1871), YOK, 0, not dog)
                    else: ek(Q, 5, (1872, 1872), YOK, 2.1 if tek else 0, dog)
                else:
                    if ad.startswith('Marmaray'): ek(Q, 5, (2013, 2013) if c[0] < 5050 and c[1] < 3800 else (2019, 2019), YOK, 0, Q[0][0] > Q[-1][0])
                    else: ek(Q, 5, (1872, 1872), YOK, 2.1 if L > 700 else 0, Q[0][0] > Q[-1][0])      # Haydarpaşa – Pendik
            elif cl == 'subway' and ad.startswith('M1 '): ek(Q, 5, (1989, 1989), YOK, 0, Q[0][0] < Q[-1][0])
            elif cl == 'tram':
                if ad.startswith('T1 '):
                    # kesim kesim: Sirkeci–Aksaray–Topkapı 1992, Zeytinburnu yönü 1994, Eminönü ~1996, Kabataş 2006
                    y = np.where(Q[:, 0] < -4600, 1994, np.where((Q[:, 1] > 640) & ((Q[:, 0] < -150) | (Q[:, 1] > 1000)), 1992, np.where(Q[:, 1] > 500, 1996, 2006)))
                    for u in np.split(np.arange(len(Q)), np.nonzero(np.diff(y))[0] + 1):
                        if len(u) > 1: ek(Q[u[0]:min(len(Q), u[-1] + 2)], 6, (float(y[u[0]]),) * 2, YOK)
                elif ad.startswith('T4 '): ek(Q, 6, (2007, 2007), YOK, 0, Q[0][0] < Q[-1][0])
                elif ad.startswith('T5 '):
                    m = (Q[:, 0] > -1750) & (Q[:, 1] > -400)                       # Cibali'ye kadar 2021, Eminönü 2023
                    for u, v in parcalar(m) + parcalar(~m): ek(Q[max(0, u - 1):v + 1], 6, (2023, 2023) if m[u] else (2021, 2021), YOK)
                elif ad == 'T2': ek(Q, 6, (1990, 1990), YOK)
                elif 3300 < c[0] < 4400 and 3400 < c[1] < 4500: ek(Q, 6, (2003, 2003), YOK); (ek(Q, 6, (1934, 1934), 1966) if L > 400 else None)      # Kadıköy – Moda: nostaljik hat eski hattın yolunu izler
            elif ad.startswith('Kağıthane-Silahtarağa'): ek(Q, 5, (1914, 1914), 1956)     # Karadeniz sahra hattının Haliç ucu (yeri bugünkü nostaljik hattın çizgisi)
    # suriçi atlı ve elektrikli tramvay: eski ana yolların üstünde
    E = {a: P for a, P, *_ in ES}
    ek(np.vstack([E['Ayasofya–Sirkeci'][::-1], E['Divanyolu'][1:], E['Beyazıt–Aksaray'][1:]]), 6, (1871, 1871), 1961, 1.55); ek(E['Aksaray–Cerrahpaşa–Yedikule'], 6, (1872, 1872), 1961); ek(E['Aksaray–Topkapı'], 6, (1873, 1873), 1956)
    F = E['Beyazıt–Saraçhane–Fatih–Edirnekapı']; k = int(np.hypot(*(F - [-2443, 677]).T).argmin()); ek(F[:k + 1], 6, (1914, 1914), 1961, 1.55); ek(F[k:], 6, (1929, 1929), 1961, 1.55)
    tur = np.array([y['tur'] for y in ag.L]); ob = np.concatenate([(y['b'][:-1] + y['b'][1:]) / 2 for y in ag.L]); ser = np.array([y['cl'] in ('service', 'footway', 'steps') for y in ag.L]); an = np.unique(ag.E[(tur[ag.O] >= 2) & (tur[ag.O] <= 3)].ravel()); kd = cKDTree(ag.N[an])
    T2 = [orn(coz(bb), 5.0)[0] for cl, a, fl, lv, bb in HD['ray'] if a >= 0 and AD[a] == 'T2' and uzunluk(coz(bb)) > 300]
    for kal, nok, y0, y1, cift in TRAM: ek(yasla(ag, tramvay_cizgisi(ag, kal, nok, y0, kd, an, tur, ob, ser, T2)), 6, (y0, y0), y1, 1.55 if cift else 0)
    print('ray kaydı', len(R) - n0)

# ---------- 11. kör uçlar ----------
class Parca:
    """bütün yol parçaları (en çok 20 m'lik) ve ömürleri: bir noktaya değen ya da yakın yollar"""
    def __init__(s, V):
        A, C, B, G, W, T, K, n0 = [], [], [], [], [], [], [], 0
        for i, q in enumerate(V):
            P = q['P']; d = np.hypot(*np.diff(P, axis=0).T); k = np.maximum(1, np.ceil(d / 20)).astype(int); j = np.repeat(np.arange(len(d)), k); u = np.concatenate([np.arange(v) for v in k]) / k[j]; w = u + 1 / k[j]; f = lambda v, t: v[j] + (v[j + 1] - v[j]) * t; e = u[:, None], w[:, None]
            A.append(f(P, e[0])); C.append(f(P, e[1])); B.append(np.maximum(f(q['b'], u), f(q['b'], w))); G.append(np.minimum(f(q['g'], u), f(q['g'], w))); W.append(np.full(len(j), q['hw'])); T.append(np.full(len(j), q['tur'])); K.append(np.full(len(j), i))
        s.A, s.C = np.vstack(A), np.vstack(C); s.B, s.G, s.W, s.T, s.K = (np.concatenate(v) for v in (B, G, W, T, K)); s.AB = s.C - s.A; s.L2 = np.maximum((s.AB ** 2).sum(1), 1e-6); s.kd = cKDTree((s.A + s.C) / 2)
    def yakin(s, p, r):
        """→ (parça sıraları, eksene uzaklık, eksendeki en yakın nokta)"""
        j = np.array(s.kd.query_ball_point(p, r + 10.5), int)
        if not len(j): return j, np.zeros(0), np.zeros((0, 2))
        d = p - s.A[j]; t = np.clip((d * s.AB[j]).sum(1) / s.L2[j], 0, 1); q = s.A[j] + t[:, None] * s.AB[j]; u = np.hypot(*(p - q).T); m = u <= r; return j[m], u[m], q[m]
def acikta(p, t0, t1, H, k, tur):
    """bir ucun [t0, t1) içinde hiçbir yola değmediği yıllar"""
    j, d, _ = H.yakin(p, 11.0); m = (d - H.W[j] <= 1.0) & (H.K[j] != k) & (H.T[j] < 5) & ((H.W[j] >= 1.7) | (tur < 2)); A = [[t0, t1]]
    for b, g in {(round(float(H.B[q]), 1), round(float(H.G[q]), 1)) for q in j[m]}: A = cikar(A, [(b, g)])
    return A
def sicrama(R, en=4.0):
    """komşu iki köşesinin yılı arasında sıçrama olan ana yol kaydı orada bölünür: sıçrayan kenar geç açılan parçaya kalır (yoksa yol, kenarın ortasında yıllarca yarım dururdu)"""
    ek = []; n = 0
    for k, q in enumerate(R):
        if q['kat'] != 'bug' or not 2 <= q['tur'] <= 4: continue
        b = q['b']; j = np.nonzero(np.abs(np.diff(b)) > en)[0]
        if not len(j): continue
        N = len(b); kes = sorted({0, N - 1} | {int(i) if b[i + 1] > b[i] else int(i) + 1 for i in j}); S = []
        for a, z in zip(kes[:-1], kes[1:]):
            s = {**q, **{v: q[v][a:z + 1].copy() for v in ('P', 'b', 'g', 'r')}}
            if z - a >= 1:
                if s['b'][0] < s['b'][1] - en: s['b'][0] = s['b'][1]
                if s['b'][-1] < s['b'][-2] - en: s['b'][-1] = s['b'][-2]
            s['g'] = np.maximum(s['g'], s['b']); S.append(s)
        R[k] = S[0]; ek += S[1:]; n += 1
    R += ek; print('  yılı sıçrayan kayıt', n, 'yeni parça', len(ek))
def yalniz(R, U, en=150.0):
    """ağdan kopuk kısa yol parçaları (bağlı bütünü `en` metreden kısa), ağa bağlandıkları yıla ertelenir"""
    V = R + U; H = Parca(V); n = len(V); L = np.array([uzunluk(q['P']) for q in V]); b0 = np.array([float(q['b'].min()) for q in V]); O = [(b0[k], 0, k, k) for k in range(n) if 1 <= V[k]['tur'] < 5]
    for k in range(n):
        if not 1 <= V[k]['tur'] < 5: continue
        P, b = V[k]['P'], V[k]['b']; gor = {}
        for p, y in zip(P, b):
            j, d, _ = H.yakin(p, 10.0); m = (d - H.W[j] <= 0.6) & (H.K[j] != k) & (H.T[j] >= 1) & (H.T[j] < 5) & (H.G[j] > y + 1)
            for i, yy in zip(H.K[j[m]], np.maximum(H.B[j[m]], y)): gor[int(i)] = min(gor.get(int(i), 1e9), float(yy))
        O += [(yy, 1, k, i) for i, yy in gor.items()]
    O.sort(key=lambda q: (q[0], q[1])); kok = list(range(n)); boy = np.zeros(n); uye = [[k] for k in range(n)]; Y = np.full(n, np.nan)
    def bul(a):
        while kok[a] != a: kok[a] = kok[kok[a]]; a = kok[a]
        return a
    def yeter(a, t):
        if boy[a] >= en:
            for k in uye[a]: Y[k] = t
            uye[a] = []
    for t, ne, k, i in O:
        a = bul(k)
        if ne == 0: boy[a] += L[k]; yeter(a, t); continue
        c = bul(i)
        if a == c: continue
        if len(uye[a]) < len(uye[c]): a, c = c, a
        kok[c] = a; boy[a] += boy[c]; uye[a] += uye[c]; uye[c] = []
        if boy[a] >= en: yeter(a, t)
    s = [0, 0]
    for k, q in enumerate(R):
        if q['kat'] != 'bug' or not 1 <= q['tur'] <= 3: continue
        if np.isnan(Y[k]): q['g'] = q['b'].copy(); s[1] += 1
        elif Y[k] > b0[k] + 2: q['b'] = np.maximum(q['b'], Y[k]); q['g'] = np.maximum(q['g'], q['b']); s[0] += 1
    R[:] = [q for q in R if (q['g'] > q['b'] + 0.5).any()]; print('  kopuk kısa parça: ertelenen', s[0], 'çıkan', s[1])
def uclari_bagla(R, ag, U, EN):
    """Caddeler parça parça tarihlendiği için ara yıllarda bir bölümü boşlukta bitiyordu. Boşlukta biten uç o yıl var olan en yakın yola bağlanır: birkaç metre dümdüz, daha uzaksa bugünkü ağın üstünden (en çok 170, uzun süre kör kalacak ana yolda 300 m).
    Bağlanacak yol yoksa kısa çıkıntı, bağlanacağı yıla ertelenir. Bugün de kör olan uçlara (tünel ağzı, çıkmaz) dokunulmaz."""
    izin = np.array([1 <= y['tur'] <= 3 and y['cl'] not in ('service', 'footway', 'steps', 'pedestrian') and y['sc'] != 'link' for y in ag.L])[ag.O]; et = np.array([y['tur'] for y in ag.L])[ag.O]; eb = []
    for y in ag.L: eb.append(np.maximum(y['b'][:-1], y['b'][1:]))
    eb = np.concatenate(eb); kn = cKDTree(ag.N); anit = lambda P, t: any(y0 <= t < y1 for w in EN.yillar(orn(np.asarray(P, float), 5.0)[0]) for y0, y1 in w)
    _, MO = evler('mod'); KE = cKDTree(np.c_[MO['x'], MO['z']])
    def evli(P, T):                                                                # uzun bağ o yıl dolu bir mahallenin içinden geçmesin
        s = {i for v in KE.query_ball_point(orn(np.asarray(P, float), 5.0)[0], 6.0) for i in v}; l = MO['l'][sorted(s)] if s else np.zeros((0, 6)); return int(((l[:, 0] <= T) & (l[:, 1] > T)).sum()) > 2
    sicrama(R)
    for tur_ in range(4):
        H = Parca(R + U); nr = len(R); bag, ert, say = [], {}, dict(uc=0, duz=0, ag=0, ertelenen=0, kalan=0, karsi=0); IZ = {}; KAL = []
        def bagli(p, t):                                                           # bu turda eklenen bağların uçları
            return any(math.hypot(p[0] - q[0], p[1] - q[1]) < 2.5 and b <= t < g for q, b, g in IZ.get((int(p[0] // 10), int(p[1] // 10)), ()))
        for k in range(nr):
            y = R[k]; t = y['tur']
            if y['kat'] != 'bug' or not 1 <= t <= 4 or (t == 1 and (y['hw'] < 2 or tur_ > 0)) or y['b'].min() > 2015: continue
            for e in (0, -1):
                P = y['P'] if e else y['P'][::-1]; p = P[-1]; t0, tg = float(y['b'][e]), float(y['g'][e])
                if not (X0 + 45 < p[0] < X1 - 45 and Z0 + 45 < p[1] < Z1 - 45) or tg - t0 < 4: continue
                s = np.r_[0, np.cumsum(np.hypot(*np.diff(P[::-1], axis=0).T))]; ic = np.array([np.interp(min(8.0, s[-1]), s, P[::-1][:, q]) for q in (0, 1)]); yon = p - ic; yon = yon / max(math.hypot(*yon), 1e-6)
                for a, z in acikta(p, t0, min(tg, 2027.0), H, k, t):
                    kalici = z > 2026                                                 # bugün de kör: yalnız eski yolun birkaç metrelik boşluğu kapanır
                    if z - a < (8 if t == 1 else 3) or (kalici and (a > 1950 or t == 1)) or bagli(p, a + 0.6): continue
                    say['uc'] += 1; an = a
                    for _ in range(5):
                        T = an + 0.6; j, d, q = H.yakin(p, 120.0 if t >= 3 else 55.0); m = (H.B[j] <= T) & (H.G[j] > T + 2) & (H.K[j] != k) & (H.K[j] < nr) & (H.T[j] >= 1) & (H.T[j] < 5) & (H.W[j] >= 1.7); j, d, q = j[m], d[m], q[m]; bul = None
                        if len(j):                                                 # düz bağ
                            v = q - p; l = np.maximum(np.hypot(*v.T), 1e-6); c = (v @ yon) / l; bos = d - H.W[j]; en = np.where(t == 1, 14.0, np.where(H.T[j] >= 2, np.where((H.T[j] >= 3) & (c > 0.85) & (t >= 3) & (z - an > 8), 110.0, 45.0), 26.0)); m = (bos <= en) & ((c > 0.25) | ((l < 9) & (c > -0.3))) if not kalici else (bos <= 12) & (c > 0.5); sk = np.where(m, bos * (1.6 - 0.6 * c) + np.where((H.T[j] == 1) & (t > 1), 6, 0), 1e9); o = int(sk.argmin())
                            if m.any() and not anit([p, q[o]], T) and not (d[o] > 25 and evli([p, q[o]], T)): bul = (float(d[o]), [p, q[o]], j[o], 'duz')
                        if t >= 2 and not kalici and (bul is None or bul[0] > 14):                # bugünkü ağın üstünden
                            u, n0 = kn.query(p)
                            if u < 14:
                                D = {int(n0): 0.0}; G = {}; Q = [(0.0, int(n0))]; son = None; bit = set(); en = (300.0 if t == 3 and z - an > 12 else 170.0) if bul is None else min(170.0, 1.7 * bul[0] + 5)
                                while Q:
                                    a_, i = heapq.heappop(Q)
                                    if i in bit: continue
                                    bit.add(i)
                                    if a_ > 1:
                                        x = ag.N[i]; j2, d2, _ = H.yakin(x, 9.0); m = (H.B[j2] <= T) & (H.G[j2] > T + 2) & (H.K[j2] != k) & (H.K[j2] < nr) & (H.T[j2] >= 1) & (H.T[j2] < 5) & (H.W[j2] >= 1.7) & (d2 - H.W[j2] <= 1.0)
                                        if m.any() and (x - p) @ yon > -0.2 * math.hypot(*(x - p)): son = (i, int(j2[m][np.argmin(d2[m])])); break
                                    for v in range(ag.bas[i], ag.bas[i + 1]):
                                        n1, e1 = int(ag.kom[v]), ag.kk[v]
                                        if izin[e1] and a_ + ag.W[e1] <= en and a_ + ag.W[e1] < D.get(n1, 1e9): D[n1] = a_ + ag.W[e1]; G[n1] = (i, e1); heapq.heappush(Q, (D[n1], n1))
                                if son:
                                    yl = [son[0]]; kn_ = []
                                    while yl[-1] != int(n0): i, e1 = G[yl[-1]]; kn_.append(e1); yl.append(i)
                                    X = np.vstack([p[None], ag.N[yl[::-1]]]); X = X[np.r_[True, np.hypot(*np.diff(X, axis=0).T) > 0.6]]
                                    if len(X) > 1 and not anit(X, T): bul = (D[son[0]], X, son[1], 'ag', float(max(eb[kn_])) + 1.0)
                        if bul is None: break
                        j = bul[2]; g = min(z + 0.8, float(H.G[j]), tg, bul[4] if len(bul) > 4 else 9999.0); hw = min(y['hw'], H.W[j] + 1.2 if H.T[j] >= 2 else 4.0) if t > 1 else y['hw']
                        if g <= an + 1.5: break
                        kayit(bag, np.array(bul[1], float), max(hw, 2.2), min(t, 3) if H.T[j] >= 2 or t == 1 else 2, an, 0, g, y['kap'], y['asf'], 'bug'); say[bul[3]] += 1
                        for x in (bul[1][0], bul[1][-1]):
                            for u in (-1, 0, 1):
                                for v in (-1, 0, 1): IZ.setdefault((int(x[0] // 10) + u, int(x[1] // 10) + v), []).append((x, an, g))
                        an = g
                        if an >= z - 2: break
                    if an >= z - 2 or t == 1 or kalici: continue
                    # bağlanamadı: son kavşaktan sonrası (en çok 130 m) bağlanacağı yıla ertelenir
                    Q, tt = orn(P[::-1], 3.0); s = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]; yer = None; enk = 1e9
                    for i in range(1, len(Q)):
                        if s[i] > 130: break
                        j, d, _ = H.yakin(Q[i], 10.5); m = (d - H.W[j] <= 0.5) & (H.K[j] != k) & (H.T[j] >= 1) & (H.T[j] < 5) & (H.W[j] >= 1.7); j, d = j[m], d[m]; w = [(H.B[j] <= T) & (H.G[j] > T) for T in (an + 0.6, z - 0.6)]
                        if len(j) and w[0].any() and w[1].any() and d[w[0]].min() < enk: enk = float(d[w[0]].min()); yer = (float(tt[i]), z)          # kavşağın içine kadar geri çekilir
                        elif yer: break
                    if yer is None and s[-1] <= 130: yer = (float(len(P) - 1), z)
                    KAL.append((p, yon, an, z, k, e, yer))
        # birbirine bakan iki kör uç (bugün araya kavşak ya da köprü girmiş): o güne kadar arası da yoldu. Ana yolda en çok 260 m, ötekilerde 150 m
        aday = []; dolu = set()
        for i, (p, u, a, z, k, _, _) in enumerate(KAL):
            for j, (q, v, c, w, l, _, _) in enumerate(KAL[:i]):
                d = q - p; D = math.hypot(*d); b, g = max(a, c), min(z, w); t = min(R[k]['tur'], R[l]['tur'])
                if l == k or not 4 < D < (260 if t >= 3 and g - b > 8 else 150) or g - b < 3 or t < 2 or d @ u < 0.5 * D or -d @ v < 0.5 * D: continue
                aday.append((D * (3 - (d @ u - d @ v) / D), i, j, b, g))
        for _, i, j, b, g in sorted(aday, key=lambda q: q[0]):
            if i in dolu or j in dolu: continue
            p, u, _, _, k = KAL[i][:5]; q, v, _, _, l = KAL[j][:5]; D = math.hypot(*(q - p)); t = np.linspace(0, 1, max(3, int(D / 12)))[:, None]; X = (2 * t ** 3 - 3 * t ** 2 + 1) * p + (t ** 3 - 2 * t ** 2 + t) * u * D + (3 * t ** 2 - 2 * t ** 3) * q + (t ** 2 - t ** 3) * v * D
            if anit(X, b + 0.6) or evli(X, b + 0.6): continue
            y = R[k]; kayit(bag, X, min(y['hw'], R[l]['hw']), min(y['tur'], R[l]['tur'], 3), b, 0, g + 0.8, y['kap'], y['asf'], 'bug'); say['karsi'] += 1; dolu |= {i, j}
        for i, (_, _, _, _, k, e, yer) in enumerate(KAL):
            if i in dolu: continue
            if yer: ert.setdefault(k, []).append((e, *yer)); say['ertelenen'] += 1
            else: say['kalan'] += 1
        for k, L in ert.items():
            y = R[k]; n = len(y['P']); X = np.arange(n, dtype=float); kes = sorted({round(n - 1 - f if e else f, 4) for e, f, z in L if 0 < f < n - 1}); X = np.unique(np.r_[X, kes]); y0 = {v: np.interp(X, np.arange(n), y[v]) for v in ('b', 'g', 'r')}; P = np.c_[np.interp(X, np.arange(n), y['P'][:, 0]), np.interp(X, np.arange(n), y['P'][:, 1])]; sn = [0] + [int(np.abs(X - v).argmin()) for v in kes] + [len(X) - 1]; ilk = True
            for a, z in zip(sn[:-1], sn[1:]):
                if z <= a: continue
                b = y0['b'][a:z + 1].copy(); c = (X[a] + X[z]) / 2
                for e, f, T in L:
                    if (c > n - 1 - f) if e else (c < f): b = np.maximum(b, T)
                q = dict(y, P=P[a:z + 1], b=b, r=y0['r'][a:z + 1], g=np.maximum(y0['g'][a:z + 1], b))
                if ilk: R[k] = q; ilk = False
                else: R.append(q)
        R += bag; R[:] = [q for q in R if (q['g'] > q['b'] + 0.5).any()]; print('  kör uç turu', tur_ + 1, say, 'kayıt', len(R))
        if not bag and not ert: break
    yalniz(R, U); duraklar(R, U)
def duraklar(R, U, YL=(1908.0, 1950.0, 1990.0)):
    """yıl çubuğunun durduğu yıllarda yarım kalmış yol olmaz: o yıl uzamakta olan cadde ya bir sonraki kavşağa varmış ya da son kavşaktan sonrasına henüz başlamamış sayılır (en çok birkaç yıl oynar)"""
    for S in [y for y in YL for _ in range(3)]:                                    # bir caddenin geri çekilmesi yanındakini açıkta bırakabilir: üç tur
        H = Parca(R + U); ile = geri = 0
        def degen(p, k, Y=S):
            """p'ye değen (Y yılında var olan) yolun eksenine uzaklık; yoksa sonsuz"""
            j, d, _ = H.yakin(p, 10.5); m = (d - H.W[j] <= 0.6) & (H.K[j] != k) & (H.B[j] <= Y) & (H.G[j] > Y) & (H.T[j] >= 1) & (H.T[j] < 5) & (H.W[j] >= 1.7); return float(d[m].min()) if m.any() else 1e9
        for k in range(len(R)):
            q = R[k]
            if q['kat'] != 'bug' or not 2 <= q['tur'] <= 4 or not (q['b'].min() <= S < q['g'].max()): continue
            Q, t = orn(q['P'], 6.0); n = np.arange(len(q['b'])); b, g, r = (np.interp(t, n, q[v]) for v in ('b', 'g', 'r')); s = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]; var = b <= S; yeni = b.copy(); say = False; N = len(Q)
            uclar = [(i if var[i] else i + 1, 1 if var[i] else -1) for i in np.nonzero(var[:-1] != var[1:])[0]] + [(0, -1)] * bool(var[0]) + [(N - 1, 1)] * bool(var[-1])       # (yolun o yılki ucu, uzadığı yön)
            for u, yon in uclar:
                if degen(Q[u], k) < 1e9: continue
                if u + yon in (-1, N):                                             # kaydın kendi ucu: bugün de kör ise ya da çoktandır körse dokunulmaz
                    if degen(Q[u], k, 2026.0) > 1e8 or degen(Q[u], k, S + 9) > 1e8: continue
                j = u + yon; bul = None
                while 0 <= j < N and abs(s[j] - s[u]) < 170 and b[j] < S + 9 and not var[j]:
                    if degen(Q[j], k) < 1e9: bul = j; break
                    j += yon
                if bul is not None: a, z = sorted((u + yon, bul)); yeni[a:z + 1] = np.minimum(yeni[a:z + 1], S - 0.2); ile += 1; say = True; continue
                j = u - yon; en = 1e9
                while 0 <= j < N and abs(s[j] - s[u]) < 130 and var[j]:
                    d = degen(Q[j], k)
                    if d < en: bul, en = j, d
                    elif bul is not None: break
                    j -= yon
                if bul is not None: a, z = sorted((bul + yon, u)); yeni[a:z + 1] = np.maximum(yeni[a:z + 1], S + 0.4); geri += 1; say = True
            if say: R[k] = dict(q, P=Q, b=yeni, r=r, g=np.maximum(g, yeni))
        print('  durak', int(S), 'kavşağa varan', ile, 'henüz başlamayan', geri)

# ---------- 12. öteki araçlar için: yolların kapladığı yerler ----------
def park_yillari():
    """parkların yeri ve kuruluş yılı: ağaçlarla aynı tablo (zagac.py: PARK)"""
    import ast; z = open(HERE + '/zagac.py', encoding='utf-8').read(); i = z.index('PARK = ['); j = z.index('\nu = rng.random(len(vx))', i); return ast.literal_eval(re.sub(r'#.*', '', z[i + 7:j]).strip())
KAT = ['bug', 'es', 'ana', 'osm', 'biz', 'bana', 'b53', 'ray', 'ust']
def npz(R):
    n = [len(q['P']) for q in R]; f = lambda k, t: np.array([q[k] for q in R], t); np.savez_compressed(GEN + '/yol.npz', bas=np.r_[0, np.cumsum(n)], P=np.vstack([q['P'] for q in R]).astype(np.float32), b=np.concatenate([q['b'] for q in R]).astype(np.float32), g=np.concatenate([q['g'] for q in R]).astype(np.float32), hw=f('hw', np.float32), tur=f('tur', np.uint8), kap=f('kap', np.float32), asf=f('asf', np.float32), kat=np.array([KAT.index(q['kat']) for q in R], np.uint8))
if __name__ == '__main__':
    R, ag, HD, EN = topla(); U = ust(R, ag, HD); uclari_bagla(R, ag, U, EN); npz(R + U); kavsak(R); n = sum(len(q['P']) for q in R); R = [sey(q) for q in R]; print('köşe', n, '→', sum(len(q['P']) for q in R)); yaz(R)
