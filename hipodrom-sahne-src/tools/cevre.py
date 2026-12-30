# Hipodrom sayfası: çevre verisi. "Tarih boyunca İstanbul"un arazisinden, evlerinden ve ağaçlarından meydanın çevresini keser,
# Hipodrom'un kendi eksenine çevirir. Çıktı: hipodrom-sahne/data/cevre.binz (gzip'li ikili) + cevre.json (ölçüler, bugünün park / yol / tramvay çizgileri).
# Yerel eksen: köken Dikilitaş; +u kuzeydoğu (başlangıç kapıları), +v güneydoğu (saray / Sultanahmet Camii); y = 0 Roma yarış alanının zemini (deniz −29 m).
# Kullanım: python3 hipodrom-sahne-src/tools/cevre.py [osm_kucuk.json]
import gzip, json, math, os, sys, numpy as np
from scipy import ndimage as ndi
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(H + '/../..'); IZ = R + '/istanbul-zaman/data/'; OUT = R + '/hipodrom-sahne/data/'
OX, OZ, UX, UZ = -302.5, 1943.05, 0.63041549, -0.77625789; DENIZ = 29.0
def yerel(x, z): dx, dz = x - OX, z - OZ; return dx * UX + dz * UZ, -dx * UZ + dz * UX
def dunya(u, v): return OX + UX * u - UZ * v, OZ + UZ * u + UX * v
D = json.load(open(IZ + 'meta.json')); X0, Z0, ST, NX, NZ = (D[k] for k in ('x0', 'z0', 'step', 'nx', 'nz'))
gz = lambda f, t: np.frombuffer(gzip.open(IZ + f).read(), t)
T = gz('arazi.binz', '<i2').reshape(NZ, NX) / 10
KQ = np.cumsum(gz('kiyi.binz', np.int8).reshape(D['kiyiN'], NZ, NX).astype(int), 0); qd = lambda q: np.sign(q) * (np.abs(q) / 127) ** 3 * 1200
# ---- arazi: yüzey modelindeki bina kabarıklığı alınır (açma süzgeci + yumuşatma), meydan ve büyük yapıların altı düzlenir ----
AD, U0, V0, NU, NV = 16.0, -1504.0, -1504.0, 201, 189
uu, vv = np.meshgrid(U0 + AD * np.arange(NU), V0 + AD * np.arange(NV)); xx, zz = dunya(uu, vv); ij = [(zz - Z0) / ST, (xx - X0) / ST]
ornek = lambda A: ndi.map_coordinates(A.astype(float), ij, order=1, mode='nearest')
t = ornek(T); a = ndi.grey_opening(t, size=(7, 7)); a = ndi.gaussian_filter(a, 2.2) - 1.2; y = a - DENIZ
def duzle(y, u0, u1, v0, v1, kot, yum):
    du = np.maximum(np.maximum(u0 - uu, uu - u1), 0); dv = np.maximum(np.maximum(v0 - vv, vv - v1), 0); d = np.hypot(du, dv); k = np.clip(1 - d / yum, 0, 1); k = k * k * (3 - 2 * k); return y * (1 - k) + kot * k
y = duzle(y, 395, 560, 60, 190, 3.4, 90)            # Ayasofya
y = duzle(y, 215, 395, 30, 190, 3.6, 70)            # Augustaion / Sultanahmet parkı
y = duzle(y, -62, 170, 70, 215, 4.6, 60)            # Sultanahmet Camii ve dış avlusu
y = duzle(y, -58, 108, -176, -112, 14.9, 26)          # İbrahim Paşa Sarayı'nın arka avluları / Antiokhos, Lausos
y = duzle(y, 122, 184, -196, -116, 13.7, 24)
y = duzle(y, 190, 214, -98, -72, 7.3, 16)            # Firuz Ağa
y = duzle(y, -150, 205, -72, 72, 4.4, 34)           # meydan (bugünkü zemin; Roma zemini bunun 4,4 m altında)
kiyi = [ornek(qd(KQ[D['kiyiMaske'][i]])) for i in (D['kiyiYil'].index(1453), len(D['kiyiMaske']) - 1)]
kiyi = [ndi.gaussian_filter(k, 0.8) for k in kiyi]
# ---- evler: kendi yapılarımızın yerine düşenlerin ömrü kısaltılır ----
dt = np.dtype([('x', '<u2'), ('z', '<u2'), ('w', '<u2'), ('d', '<u2'), ('h', '<u2'), ('a', 'u1'), ('wall', 'u1'), ('roof', 'u1'), ('p', 'u1'), ('L', '<i2', (6,))])
# [u0, u1, v0, v1, ilk yıl, son yıl]: bu aralıkta alan bizim yapımızla dolu
KAPALI = [(-275, 205, -72, 72, 190, 1609), (-155, 205, -74, 70, 1609, 9999), (-262, -150, -58, 58, 1609, 9999),
          (-70, 175, 62, 262, 190, 1300), (175, 300, 40, 215, 190, 1300), (-215, -60, 62, 330, 330, 1204), (60, 250, 215, 330, 800, 1204),    # Büyük Saray, Zeuksippos
          (300, 420, -5, 120, 190, 9999), (405, 560, 40, 200, 330, 9999), (215, 330, 95, 200, 1540, 9999), (190, 330, 20, 100, 1870, 9999),      # Augustaion, Ayasofya, Haseki, park
          (-66, 114, -180, -66, 1518, 1850), (-62, 90, -112, -66, 1850, 9999), (-62, 110, -166, -100, 1955, 9999), (170, 235, -120, -55, 1485, 9999), (40, 175, -150, -62, 400, 1500),                          # İbrahim Paşa Sarayı, Firuz Ağa, Antiokhos / Lausos
          (-72, 170, 60, 235, 1607, 9999), (170, 235, 60, 130, 1610, 9999), (-28, 28, -478, -428, 320, 9999),                              # Sultanahmet Camii ve külliyesi, Çemberlitaş
          (-470, -420, -45, 12, 527, 9999), (330, 395, -75, -30, 300, 1500), (560, 720, 60, 180, 330, 9999), (-190, -100, -62, 62, 1860, 9999)]        # Küçük Ayasofya, Bazilika, Aya İrini, Sanayi Mektebi
def kes(L, b0, b1):
    out = []
    for s, e in L:
        if e <= b0 or s >= b1: out.append((s, e)); continue
        if s < b0: out.append((s, b0))
        if e > b1: out.append((b1, e))
    return [(s, e) for s, e in out if e - s > 3]
evler = []; rng = np.random.default_rng(5)
for takim, ad in enumerate(('biz', 'osm', 'mod')):
    e = gz(f'ev_{ad}.binz', dt); u, v = yerel(X0 + e['x'] / 4, Z0 + e['z'] / 4); m = (np.abs(u - 60) < 1240) & (v > -1180) & (v < 760); say = 0
    for i in np.where(m)[0]:
        L = [(int(e['L'][i][2 * j]), int(e['L'][i][2 * j + 1])) for j in range(3)]; L = [(s, q) for s, q in L if q > s and q > 190]
        w, d = e['w'][i] / 10, e['d'][i] / 10; r = max(w, d) * 0.4
        for (a0, a1, b0, b1, y0, y1) in KAPALI:
            if a0 - r < u[i] < a1 + r and b0 - r < v[i] < b1 + r: L = kes(L, y0, y1)
        if not L: continue
        # uzak halkada seyrelt (ufka doğru sis içinde)
        L = L[:3] + [(0, 0)] * (3 - len(L[:3])); ac = (e['a'][i] / 255.999 * math.pi) - math.atan2(UZ, UX); say += 1
        evler.append((takim, u[i], v[i], w, d, e['h'][i] / 10, ac % math.pi, e['wall'][i], e['roof'][i], L))
    print(ad, say, 'ev')
# ---- Hipodrom'un çevresindeki boş parsellere dolgu evler: iki dönem (Bizans 335–1204, Osmanlı 1475–1912). Yerleri temsilîdir ----
def dolgu(takim, y0, y1, hedef, tohum, boy, kat):
    global evler
    rg = np.random.default_rng(tohum); A0, B0, A1, B1 = -470, -470, 640, 520; W, H_ = A1 - A0, B1 - B0; dolu = np.zeros((H_, W), bool); U, V = np.meshgrid(np.arange(A0, A1) + .5, np.arange(B0, B1) + .5)
    def bas(cu, cv, w, d, a, pay):
        r = int(math.hypot(w, d) / 2 + pay + 2); i0, i1, j0, j1 = max(0, int(cu - A0) - r), min(W, int(cu - A0) + r), max(0, int(cv - B0) - r), min(H_, int(cv - B0) + r)
        if i0 >= i1 or j0 >= j1: return None
        x, y = U[j0:j1, i0:i1] - cu, V[j0:j1, i0:i1] - cv; c, s_ = math.cos(a), math.sin(a); return (slice(j0, j1), slice(i0, i1)), (np.abs(x * c + y * s_) < w / 2 + pay) & (np.abs(-x * s_ + y * c) < d / 2 + pay)
    yakin = []
    for q in evler:
        if any(s_ < y1 - 40 and e > y0 + 40 for s_, e in q[9] if e > s_) and A0 < q[1] < A1 and B0 < q[2] < B1:
            m = bas(q[1], q[2], q[3], q[4], q[6], 0.8); yakin.append((q[1], q[2], q[6]))
            if m: dolu[m[0]] |= m[1]
    for (a0, a1, b0, b1, k0, k1) in KAPALI:
        if k0 < y1 and k1 > y0: dolu |= (U > a0 - 3) & (U < a1 + 3) & (V > b0 - 3) & (V < b1 + 3)
    dolu |= ((U > -199) & (U < 214) & (np.abs(V) < 78)) | (np.hypot(U + 199, V) < 80)
    ana = [(420, 40), (323, 22), (305, 12), (240, -84), (147, -220), (46, -390), (-20, -520)]
    for (a0, b0), (a1, b1) in zip(ana, ana[1:]): t_ = np.clip(((U - a0) * (a1 - a0) + (V - b0) * (b1 - b0)) / ((a1 - a0) ** 2 + (b1 - b0) ** 2), 0, 1); dolu |= np.hypot(U - a0 - t_ * (a1 - a0), V - b0 - t_ * (b1 - b0)) < (13 if takim == 0 else 8)
    def su(u, v): fx, fz = (u - U0) / AD, (v - V0) / AD; return kiyi[0][int(round(fz)), int(round(fx))] < 14
    # sokak: eğri iki çizgi ailesi
    ph = rg.uniform(0, 6, 4); S1 = U * math.cos(.22) + V * math.sin(.22) + 9 * np.sin(V / 61 + ph[0]) + 5 * np.sin(U / 37 + ph[1]); S2 = -U * math.sin(.22) + V * math.cos(.22) + 9 * np.sin(U / 67 + ph[2]) + 5 * np.sin(V / 41 + ph[3]); dolu |= (np.abs(S1 % 58 - 29) < 1.9) | (np.abs(S2 % 34 - 17) < 1.7)
    N_ = np.array([(q[0], q[1]) for q in yakin]) if yakin else np.zeros((0, 2)); say = 0; bizim = []
    adim = 5.0
    aday = [(u, v) for u in np.arange(A0 + 12, A1 - 12, adim) for v in np.arange(B0 + 12, B1 - 12, adim)]; rg.shuffle(aday)
    for u, v in aday:
        if say >= hedef: break
        u += rg.uniform(-2, 2); v += rg.uniform(-2, 2); uz = max(abs(u - 20) - 300, abs(v) - 120, 0)
        if rg.random() > (0.9 if uz < 60 else 0.6) or su(u, v): continue
        w, d = rg.uniform(*boy[0]), rg.uniform(*boy[1]); a = .22 + rg.normal(0, .05) + (math.pi / 2 if rg.random() < .35 else 0)
        if len(N_):
            k = int(np.argmin((N_[:, 0] - u) ** 2 + (N_[:, 1] - v) ** 2))
            if (N_[k][0] - u) ** 2 + (N_[k][1] - v) ** 2 < 900: a = yakin[k][2] + rg.normal(0, .03) + (math.pi / 2 if rg.random() < .3 else 0)
        m = bas(u, v, w, d, a, 0.5)
        if m is None or (dolu[m[0]] & m[1]).any(): continue
        m2 = bas(u, v, w, d, a, 0.9); dolu[m2[0]] |= m2[1]; h = rg.choice(kat); ls = [int(y0 + rg.integers(0, 25)), int(y1 - rg.integers(0, 14))]; ls = [(203 if takim == 0 and rg.random() < .35 else ls[0], ls[1])]
        L = ls
        if takim == 0 and rg.random() < .16 and v > -60 and u > 120: L = [(ls[0][0], 532), (560, ls[0][1])]        # Nika yangınında yananlar
        o = [q for q in evler if q[0] == takim]; q = o[int(rg.integers(0, len(o)))]; bizim.append((takim, u, v, w, d, float(h) + rg.uniform(-.4, .5), a % math.pi, q[7], q[8], L + [(0, 0)] * (3 - len(L)))); say += 1
    evler += bizim; print('dolgu', takim, say); return dolu, (A0, B0), S1
dB, kB, _ = dolgu(0, 335, 1212, 2300, 11, ((7.5, 13), (6.5, 10.5)), [5.2, 6, 7.8, 8.4, 9.6]); dO, kO, _ = dolgu(1, 1475, 1912, 2300, 12, ((7, 12), (6.5, 10)), [5.4, 6, 7.4, 8, 8.6])
n = len(evler); evler.sort(key=lambda q: (q[0], int((q[1] + 1300) // 320), int((q[2] + 1300) // 320)))
kolon = [np.array([round(q[1] * 10) for q in evler], '<i2'), np.array([round(q[2] * 10) for q in evler], '<i2'), np.array([min(65535, round(q[3] * 10)) for q in evler], '<u2'), np.array([min(65535, round(q[4] * 10)) for q in evler], '<u2'), np.array([round(q[5] * 10) for q in evler], '<u2')]
kolon += [np.array([q[9][j][k] for q in evler], '<i2') for j in range(3) for k in range(2)]
kolon += [np.array([int(q[6] / math.pi * 255.99) for q in evler], 'u1'), np.array([q[0] for q in evler], 'u1'), np.array([q[7] for q in evler], 'u1'), np.array([q[8] for q in evler], 'u1')]
# ---- ağaçlar ----
B = gzip.open(IZ + 'agac.binz').read(); na = len(B) // 14; col = lambda t_, o: np.frombuffer(B, t_, na, o * na)
au, av = yerel(X0 + col('<u2', 0) / 4, Z0 + col('<u2', 2) / 4); aL = [col('<i2', 4 + 2 * j) for j in range(4)]; at, as_ = col('u1', 12), col('u1', 13)
AKAPALI = [(-270, 200, -66, 66, 190, 1470), (-72, 170, 62, 262, 190, 1250), (-66, 98, 62, 200, 1606, 9999), (-72, 130, -140, -62, 1518, 9999), (300, 400, 0, 110, 190, 1400), (415, 540, 60, 180, 330, 9999)]
agac = []
for i in np.where((np.abs(au - 60) < 1000) & (av > -900) & (av < 700) & (at < 8))[0]:
    L = [(int(aL[2 * j][i]), int(aL[2 * j + 1][i])) for j in range(2)]; L = [(s, q) for s, q in L if q > s and q > 190]
    for (a0, a1, b0, b1, y0, y1) in AKAPALI:
        if a0 < au[i] < a1 and b0 < av[i] < b1: L = kes(L, y0, y1)
    if abs(av[i]) < 63 and -190 < au[i] < 200: continue                                   # meydandaki ağaçları sayfa kendi diker
    if L: L = L[:2] + [(0, 0)] * (2 - len(L[:2])); agac.append((au[i], av[i], L, at[i], as_[i]))
# bahçe ağaçları: dolgu evlerin arasında kalan boşluklara
rg = np.random.default_rng(21)
for D_, (A0, B0), y0, y1, hedef, tur in ((dB, kB, 335, 1204, 420, (0, 1, 1, 2, 5)), (dO, kO, 1475, 1912, 900, (0, 0, 1, 1, 5, 4, 5))):
    G_ = ndi.binary_dilation(D_, iterations=2); say = 0
    for _ in range(40000):
        if say >= hedef: break
        i, j = int(rg.integers(0, G_.shape[1])), int(rg.integers(0, G_.shape[0]))
        if G_[j, i]: continue
        G_[max(0, j - 5):j + 6, max(0, i - 5):i + 6] = True; agac.append((A0 + i, B0 + j, [(y0 + int(rg.integers(0, 60)), y1), (0, 0)], int(rg.choice(tur)), int(rg.integers(40, 200)))); say += 1
print(len(agac), 'ağaç'); m = len(agac)
akol = [np.array([round(q[0] * 10) for q in agac], '<i2'), np.array([round(q[1] * 10) for q in agac], '<i2')] + [np.array([q[2][j][k] for q in agac], '<i2') for j in range(2) for k in range(2)] + [np.array([q[3] for q in agac], 'u1'), np.array([q[4] for q in agac], 'u1')]
# ---- yaz ----
parca = [np.round(y * 100).clip(-32000, 32000).astype('<i2').tobytes()] + [np.round(k.clip(-1200, 1200) * 10).astype('<i2').tobytes() for k in kiyi] + [k.tobytes() for k in kolon] + [k.tobytes() for k in akol]
ham = b''.join(parca); gzip.GzipFile(OUT + 'cevre.binz', 'wb', 9, mtime=0).write(ham)
J = {'U0': U0, 'V0': V0, 'AD': AD, 'NU': NU, 'NV': NV, 'ev': n, 'agac': m, 'duvar': D['duvar'], 'cati': D['cati']}
# bugünün meydanı: parklar, yollar, tramvay (OpenStreetMap, ODbL)
osm = sys.argv[1] if len(sys.argv) > 1 else H + '/../ham/osm.json'
if os.path.exists(osm):
    W = json.load(open(osm))['w']; yd = lambda g: [[round(c, 1) for c in yerel(*p)] for p in g]; park, yol, ray = [], [], []
    for i, t_, g in W:
        q = yd(g); cu, cv = np.mean(q, 0)
        if not (-420 < cu < 640 and -330 < cv < 420): continue
        if t_.get('railway') == 'tram': ray.append(q)
        elif t_.get('leisure') in ('park', 'garden') or t_.get('landuse') in ('grass', 'flowerbed', 'cemetery') or t_.get('natural') in ('wood', 'scrub'): park.append(q)
        elif t_.get('highway') and t_.get('area') != 'yes' and not t_.get('tunnel'):
            gen = {'primary': 9, 'secondary': 8, 'tertiary': 7, 'residential': 5, 'unclassified': 5, 'living_street': 5, 'pedestrian': 6, 'service': 4, 'footway': 2.6, 'steps': 3, 'path': 2}.get(t_['highway'], 0)
            if gen: yol.append([gen, 1 if t_['highway'] in ('footway', 'steps', 'path', 'pedestrian') else 0, q])
        elif t_.get('highway') == 'pedestrian' and t_.get('area') == 'yes': yol.append([0, 1, q])
    J['bugun'] = {'park': park, 'yol': yol, 'ray': ray}; print(len(park), 'park', len(yol), 'yol', len(ray), 'ray')
json.dump(J, open(OUT + 'cevre.json', 'w'), separators=(',', ':')); print('cevre.binz', os.path.getsize(OUT + 'cevre.binz') // 1024, 'KB; cevre.json', os.path.getsize(OUT + 'cevre.json') // 1024, 'KB')
