# İstanbul 1453: ortak ölçüler, sur hatları ve arazi (1453 kıyısı). build_1453.py bunu kullanır.
import json, math, os, numpy as np
from scipy import ndimage as ndi
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); RAW = HERE + '/../raw'; OUT = HERE + '/../../istanbul1453/data'; V2 = HERE + '/../../istanbul3d-v2/data'
LON0, LAT0, KX, KZ = 28.979, 41.0235, 84034.0, 110574.0            # v2 haritasıyla aynı köken: x doğu, z güney (metre)
X0, Z0, STEP, NX, NZ = -6300.0, -7900.0, 25.0, 585, 549              # x: -6300..8300, z: -7900..5800
X1, Z1 = X0 + (NX - 1) * STEP, Z0 + (NZ - 1) * STEP
FS = 5.0; FW, FH = int((X1 - X0) / FS), int((Z1 - Z0) / FS)         # ince maske (5 m)
def ll(lat, lon): return ((lon - LON0) * KX, (LAT0 - lat) * KZ)
def plen(P): return sum(math.dist(P[i], P[i + 1]) for i in range(len(P) - 1))
def resample(P, step):
    """Çizgiyi eşit aralıklı noktalara böler: [(x, z, dx, dz)] (dx,dz birim yön)."""
    out = []; acc = 0.0; nxt = 0.0
    for i in range(len(P) - 1):
        a, b = P[i], P[i + 1]; L = math.dist(a, b)
        if L < 1e-6: continue
        d = ((b[0] - a[0]) / L, (b[1] - a[1]) / L)
        while nxt <= acc + L + 1e-9:
            t = nxt - acc; out.append((a[0] + d[0] * t, a[1] + d[1] * t, d[0], d[1])); nxt += step
        acc += L
    return out
def offset(P, d):
    """Çizgiyi sağ tarafa d kadar kaydırır (yön (dx,dz) için sağ = (-dz, dx))."""
    out = []
    for i, p in enumerate(P):
        a = P[max(0, i - 1)]; b = P[min(len(P) - 1, i + 1)]; L = math.dist(a, b) or 1
        out.append((p[0] - (b[1] - a[1]) / L * d, p[1] + (b[0] - a[0]) / L * d))
    return out
def fine_line(P, width):
    im = Image.new('L', (FW, FH), 0); ImageDraw.Draw(im).line([((x - X0) / FS, (z - Z0) / FS) for x, z in P], fill=255, width=max(1, int(width / FS)))
    return np.array(im) > 0
def fine_poly(P):
    im = Image.new('L', (FW, FH), 0); ImageDraw.Draw(im).polygon([((x - X0) / FS, (z - Z0) / FS) for x, z in P], fill=255)
    return np.array(im) > 0

# ---------- sur hatları (ayakta kalan parçalar: OSM + v2 sur verisi; boşluklar kıyı demiryolu / kıyı yolundan türetildi) ----------
LAND = [(-4945, 3813), (-4943, 3768), (-4902, 3650), (-4859, 3603), (-4801, 3535), (-4746, 3469), (-4735, 3382), (-4749, 3337), (-4764, 3287), (-4784, 3239), (-4843, 2989), (-4862, 2871),
        (-4881, 2808), (-4901, 2694), (-4920, 2607), (-4905, 2530), (-4898, 2447), (-4876, 2348), (-4851, 2236), (-4827, 2120), (-4815, 2002), (-4808, 1930), (-4799, 1860), (-4772, 1769),
        (-4730, 1646), (-4741, 1409), (-4790, 1040), (-4751, 855), (-4717, 782), (-4434, 217), (-4346, 98), (-4136, -143), (-4061, -243), (-3960, -374), (-3832, -514), (-3760, -597),
        (-3706, -663), (-3677, -720), (-3647, -782), (-3606, -868), (-3554, -909), (-3498, -951), (-3411, -994), (-3331, -1054), (-3279, -1076), (-3248, -1134)]        # güney → kuzey (Mermerkule → Tekfur Sarayı)
BLACH = [(-3248, -1134), (-3248, -1184), (-3321, -1244), (-3358, -1262), (-3348, -1303), (-3337, -1360), (-3330, -1401), (-3331, -1438), (-3343, -1487), (-3342, -1507), (-3326, -1593),
         (-3297, -1607), (-3266, -1622), (-3238, -1630), (-3207, -1666), (-3165, -1722), (-3154, -1753), (-3141, -1790), (-3103, -1806), (-3075, -1805), (-3058, -1832)]                 # Manuel Komnenos suru + Herakleios / Leon surları
MARMARA = [(-4945, 3813), (-4887, 3862), (-4700, 3745), (-4513, 3616), (-4480, 3534), (-4396, 3476), (-4316, 3399), (-4225, 3248), (-4162, 3176), (-4076, 3132), (-3974, 2993), (-3920, 2846), (-3912, 2736),
           (-3880, 2650), (-3780, 2540), (-3640, 2475), (-3545, 2460), (-3450, 2450), (-3400, 2389), (-3300, 2350), (-3100, 2290), (-2900, 2250), (-2742, 2225), (-2517, 2165), (-2365, 2125),
           (-2165, 2095), (-1958, 2112), (-1801, 2147), (-1688, 2185), (-1521, 2235), (-1440, 2244), (-1432, 2135), (-1175, 2125), (-1168, 2272), (-1140, 2276), (-903, 2298), (-630, 2340), (-462, 2360), (-272, 2330), (-170, 2340),
           (-60, 2335), (61, 2327), (133, 2289), (260, 2200), (400, 2060), (550, 1895), (629, 1657), (656, 1589), (705, 1467), (725, 1236), (711, 1176), (691, 1130), (683, 1089), (695, 1042),
           (675, 987), (655, 900), (600, 830)]                                                                                                                              # Mermerkule → Sarayburnu
_TRAM = [(-714, 583), (-755, 576), (-816, 569), (-987, 533), (-1079, 498), (-1180, 435), (-1348, 247), (-1434, 61), (-1527, -14), (-1550, -46), (-1686, -338), (-1717, -367), (-1882, -518),
         (-1924, -538), (-2061, -568), (-2161, -596), (-2322, -798), (-2405, -925), (-2457, -983), (-2577, -1131), (-2631, -1201), (-2725, -1342), (-2808, -1518)]                     # Haliç kıyı yolu (T5 hattı)
GH = [(600, 830), (450, 790), (250, 790), (60, 810), (-84, 829), (-300, 800), (-462, 760), (-574, 705)] + [(x - 34, z + 36) for x, z in _TRAM] + [(-2950, -1650), (-3058, -1832)]          # Sarayburnu → Blakhernai
_G = [(41.02300, 28.96640), (41.02440, 28.96680), (41.02600, 28.96900), (41.02690, 28.97130), (41.02640, 28.97300), (41.02580, 28.97420), (41.02560, 28.97620), (41.02610, 28.97850),
      (41.02580, 28.98020), (41.02480, 28.98060)]
GAL_LAND = [ll(a, b) for a, b in _G]                                                                                                                                     # Azapkapı kıyısı → kule → Tophane kıyısı
GAL_SEA = [GAL_LAND[-1]] + [ll(a, b) for a, b in [(41.02330, 28.97800), (41.02240, 28.97610), (41.02200, 28.97350), (41.02225, 28.97000)]] + [GAL_LAND[0]]                 # Tophane → Karaköy → Azapkapı
MOLES = [[(-1440, 2250), (-1400, 2310), (-1340, 2325)], [(-1168, 2278), (-1215, 2318), (-1265, 2328)]]      # Kontoskalion limanı mendirekleri (Kumkapı)
CITY = MARMARA + GH[1:] + BLACH[::-1][1:] + LAND[::-1][1:]        # sur içi (kapalı çokgen)
GALATA = GAL_LAND + GAL_SEA[1:-1]

def build_terrain(log=print):
    dem = np.load(RAW + '/dem1453.npz'); H = dem['h'].astype(np.float32) / 10; lt, lf, dd = float(dem['lat_top']), float(dem['lon_left']), float(dem['d'])
    Hs = ndi.gaussian_filter(ndi.minimum_filter(H, size=3), 1.6)                 # DSM'deki bina kabarıklığını bastır (v2 ile aynı)
    gx = X0 + np.arange(NX) * STEP; gz = Z0 + np.arange(NZ) * STEP; GX, GZ = np.meshgrid(gx, gz)
    co = [(lt - (LAT0 - GZ / KZ)) / dd - 0.5, ((LON0 + GX / KX) - lf) / dd - 0.5]
    T = ndi.map_coordinates(Hs, co, order=1, mode='nearest'); R = ndi.map_coordinates(H, co, order=1, mode='nearest')
    # bugünkü su: v2 arazisi (x <= 6500), doğu şeridinde ham DEM = 0
    m = json.load(open(V2 + '/meta.json')); nn = m['north']['nz']
    Tv = np.concatenate([np.frombuffer(open(V2 + '/terrain_n.bin', 'rb').read(), '<i2').reshape(nn, 513), np.frombuffer(open(V2 + '/terrain.bin', 'rb').read(), '<i2').reshape(m['nz'], 513)]) / 10
    wat = np.zeros((NZ, NX), bool); wat[:, :513] = Tv <= -2.9; wat[:, 513:] = R[:, 513:] <= 0.25
    lab, _ = ndi.label(wat); wat = lab == lab[int((4500 - Z0) / STEP), int((0 - X0) / STEP)]          # denize bağlı olan
    # ince maske
    watF = ndi.zoom(wat.astype(np.float32), (FH / NZ, FW / NX), order=1) > 0.5
    inside = fine_poly(CITY); gal = fine_poly(GALATA)
    dist = lambda P: ndi.distance_transform_edt(~fine_line(P, FS)) * FS
    dM, dG, dL, dB, dGS, dGL = dist(MARMARA), dist(GH), dist(LAND), dist(BLACH), dist(GAL_SEA), dist(GAL_LAND)
    out = ~inside; nearM = out & (dM < np.minimum(np.minimum(dG, dL), dB)); nearG = out & (dG < np.minimum(np.minimum(dM, dL), dB))
    sea = watF.copy()
    sea |= nearM & (dM > 10) & (dM < 1100)                      # Marmara: surun önü deniz (Yenikapı dolgusu, sahil yolu yok)
    sea |= nearG & (dG > 42) & (dG < 190)                       # Haliç: surun önünde ~40 m kıyı şeridi (iskeleler), ötesi su
    sea |= ~gal & (dGS < dGL) & (dGS > 18) & (dGS < 150)        # Galata kıyısı
    # öteki kıyılar: alçak dolgu alanları (kıyıdan belli mesafeye kadar, belli kottan alçak)
    Tf = ndi.zoom(T, (FH / NZ, FW / NX), order=1); dW = ndi.distance_transform_edt(~watF) * FS
    fx = X0 + np.arange(FW) * FS; fz = Z0 + np.arange(FH) * FS; FX, FZ = np.meshgrid(fx, fz)
    prot = inside | gal | (nearM & (dM < 1100)) | (nearG & (dG < 190)) | (dGS < 150)
    reach = np.full(Tf.shape, 90.0); lim = np.full(Tf.shape, 2.6)
    for (xa, xb, za, zb, r, h) in [(1150, 2250, -2100, -1250, 380, 5.0),      # Dolmabahçe koyu (17. yy'da dolduruldu)
                                   (-1500, -700, -1100, -450, 330, 3.4),      # Kasımpaşa deresi ağzı
                                   (2700, 4300, 1300, 3700, 520, 4.0),        # Harem – Haydarpaşa (liman dolgusu)
                                   (2700, 3400, -700, 300, 170, 3.2),         # Üsküdar meydanı
                                   (-200, 1300, -1300, -200, 150, 3.2),       # Tophane – Kabataş
                                   (3600, 4600, 3300, 4600, 260, 3.2)]:       # Kadıköy
        b = (FX > xa) & (FX < xb) & (FZ > za) & (FZ < zb); reach[b] = r; lim[b] = h
    sea |= ~prot & ~watF & (dW < reach) & (Tf < lim)
    sea &= ~(inside & ~watF) ; sea &= ~gal
    lab, _ = ndi.label(sea); sea = lab == lab[int((4500 - Z0) / FS), int((0 - X0) / FS)]
    sea = ndi.binary_opening(sea, iterations=1) | watF & sea
    # Kontoskalion limanı: Kumkapı'da mendirekli havuz (sur içinde küçük iç liman)
    # düğümlerde kara oranı → yumuşak kıyı
    k = int(STEP / FS); landF = (~sea).astype(np.float32)
    frac = ndi.uniform_filter(landF, size=k)[::k, ::k][:NZ, :NX]
    f2 = np.ones((NZ, NX), np.float32); f2[:frac.shape[0], :frac.shape[1]] = frac; frac = f2
    dS = ndi.distance_transform_edt(~sea) * FS; vd = dS[::k, ::k][:NZ, :NX]; v2_ = np.full((NZ, NX), 500.0, np.float32); v2_[:vd.shape[0], :vd.shape[1]] = vd; vd = v2_
    T = np.maximum(T, 1.2); T = np.minimum(T, 0.6 + vd * 0.16 + np.maximum(0, T - 0.6) * np.clip(vd / 220, 0, 1))
    T = np.where(frac > 0.97, T, -3.0 + (0.6 + 3.0) * frac)
    log('arazi', T.shape, 'deniz oranı', round(float((T < 0).mean()), 3), 'en yüksek', round(float(T.max()), 1))
    return T.astype(np.float32), sea, inside, gal, wat

def ground_fn(T):
    def g(x, z):
        fx = (np.asarray(x, float) - X0) / STEP; fz = (np.asarray(z, float) - Z0) / STEP
        i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NZ - 2); u = np.clip(fx - i, 0, 1); v = np.clip(fz - j, 0, 1)
        a = T[j, i]; b = T[j, i + 1]; c = T[j + 1, i]; d = T[j + 1, i + 1]
        return np.where(u + v <= 1, a + (b - a) * u + (c - a) * v, d + (c - d) * (1 - u) + (b - d) * (1 - v))
    return g
