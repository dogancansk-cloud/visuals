#!/usr/bin/env python3
# İstanbul 1453 veri hattı: arazi (1453 kıyısı) + surlar + evler + tarlalar / zemin dokusu + ağaçlar + kuşatma -> ../../istanbul1453/data/
# Kullanım: python3 build_1453.py            (ham veri: ../raw/dem1453.npz, v2 arazisi: ../../istanbul3d-v2/data)
import heapq, json, math, os, sys, time
import numpy as np
from scipy import ndimage as ndi
from scipy.spatial import cKDTree
from PIL import Image, ImageDraw
from geo1453 import *
import places1453
t0 = time.time(); rng = np.random.default_rng(1453)
log = lambda *a: print('[%5.1f]' % (time.time() - t0), *a, flush=True)
os.makedirs(OUT, exist_ok=True)
PL = places1453.P; PB = {p['id']: p for p in PL}
T, sea, inside, gal, wat = build_terrain(log); G = ground_fn(T)
fi = lambda x, z: (np.clip(((np.asarray(z) - Z0) / FS).astype(int), 0, FH - 1), np.clip(((np.asarray(x) - X0) / FS).astype(int), 0, FW - 1))
dSea = ndi.distance_transform_edt(~sea) * FS
gy, gx_ = np.gradient(T, STEP); SL = np.hypot(gx_, gy)
OUTER = offset(LAND, -17)                              # dış sur (batı yanı)
MOAT = offset(LAND, -44)                               # hendek ekseni
wallF = np.zeros((FH, FW), bool)
for Lw in (LAND, OUTER, BLACH, MARMARA, GH, GAL_LAND, GAL_SEA): wallF |= fine_line(Lw, 6)
dWall = ndi.distance_transform_edt(~wallF) * FS

# ---------- açık sarnıçlar: zemini 6 m çökert ----------
def rect(p, w, d, grow=0):
    a = math.radians(p['r']); c, s = math.cos(a), math.sin(a); hw, hd = w / 2 + grow, d / 2 + grow
    return [(p['x'] + c * u - s * v, p['z'] + s * u + c * v) for u, v in ((-hw, -hd), (hw, -hd), (hw, hd), (-hw, hd))]
gxv = X0 + np.arange(NX) * STEP; gzv = Z0 + np.arange(NZ) * STEP; GXm, GZm = np.meshgrid(gxv, gzv)
for p in PL:
    if p['t'] == 'sarnic':
        a = math.radians(p['r']); c, s = math.cos(a), math.sin(a); u = (GXm - p['x']) * c + (GZm - p['z']) * s; v = -(GXm - p['x']) * s + (GZm - p['z']) * c
        m = (abs(u) < p['p']['w'] / 2 - 6) & (abs(v) < p['p']['d'] / 2 - 6); base = float(T[(abs(u) < p['p']['w'] / 2 + 30) & (abs(v) < p['p']['d'] / 2 + 30)].mean())
        rim = (abs(u) < p['p']['w'] / 2 + 14) & (abs(v) < p['p']['d'] / 2 + 14); T[rim] = base; T[m] = base - 6.5; p['p']['y'] = round(base, 1)
G = ground_fn(T)

# ---------- Lykos deresi ve Pempton (surun en alçak noktası) ----------
seg = [q for q in resample(LAND, 10) if -700 < q[1] < 260 and q[0] > -4460]
hs = G([q[0] for q in seg], [q[1] for q in seg]); k = int(np.argmin(hs)); PB['pempton']['x'], PB['pempton']['z'] = round(seg[k][0], 1), round(seg[k][1], 1)
def route(a, b, cost, win):
    """Izgara üstünde en ucuz yol (Dijkstra). cost(j, i, j2, i2) -> adım bedeli ya da None."""
    ia, ja = int(round((a[0] - X0) / STEP)), int(round((a[1] - Z0) / STEP)); ib, jb = int(round((b[0] - X0) / STEP)), int(round((b[1] - Z0) / STEP))
    i0, i1, j0, j1 = [int(round(v)) for v in ((win[0] - X0) / STEP, (win[1] - X0) / STEP, (win[2] - Z0) / STEP, (win[3] - Z0) / STEP)]
    D = {(ja, ia): 0.0}; prev = {}; H = [(0.0, ja, ia)]
    while H:
        d, j, i = heapq.heappop(H)
        if (j, i) == (jb, ib): break
        if d > D.get((j, i), 1e18): continue
        for dj in (-1, 0, 1):
            for di in (-1, 0, 1):
                if not (dj or di): continue
                j2, i2 = j + dj, i + di
                if not (i0 <= i2 <= i1 and j0 <= j2 <= j1): continue
                c = cost(j, i, j2, i2)
                if c is None: continue
                nd = d + c * math.hypot(dj, di)
                if nd < D.get((j2, i2), 1e18): D[(j2, i2)] = nd; prev[(j2, i2)] = (j, i); heapq.heappush(H, (nd, j2, i2))
    P = [(jb, ib)]
    while P[-1] in prev: P.append(prev[P[-1]])
    P = [(X0 + i * STEP, Z0 + j * STEP) for j, i in P[::-1]]
    for _ in range(3): P = [P[0]] + [((P[k - 1][0] + 2 * P[k][0] + P[k + 1][0]) / 4, (P[k - 1][1] + 2 * P[k][1] + P[k + 1][1]) / 4) for k in range(1, len(P) - 1)] + [P[-1]]
    return P
LYKOS = route((PB['pempton']['x'] + 30, PB['pempton']['z'] + 10), (-2760, 2150), lambda j, i, j2, i2: None if T[j2, i2] < 0 else 1 + 0.35 * T[j2, i2], (-4600, -2200, -500, 2400))
LYKOS_OUT = [(X0 + 40, -520), (-5600, -420), (-5000, -250), (PB['pempton']['x'] - 60, PB['pempton']['z'] - 20)]
log('Lykos', len(LYKOS), 'nokta; Pempton', PB['pempton']['x'], PB['pempton']['z'])
tower = PB['galatakule']
def snap(x, z, ok):
    jj, ii = np.nonzero(ok); k = int(np.argmin((X0 + ii * STEP - x) ** 2 + (Z0 + jj * STEP - z) ** 2)); return (X0 + ii[k] * STEP, Z0 + jj[k] * STEP)
galG = gal[::int(STEP / FS), ::int(STEP / FS)][:NZ, :NX]; okK = np.zeros((NZ, NX), bool); okK[:galG.shape[0], :galG.shape[1]] = ~galG; okK &= (T > 0.7) & (np.hypot(GXm - tower['x'], GZm - tower['z']) > 240)
KA, KB = snap(420, -470, okK & (GXm > 330)), snap(-1080, -840, okK & (GXm < -900))
KIZAK = route(KA, KB, lambda j, i, j2, i2: None if (T[j2, i2] < 0.5 or math.hypot(X0 + i2 * STEP - tower['x'], Z0 + j2 * STEP - tower['z']) < 230 or gal[min(FH - 1, int(j2 * STEP / FS)), min(FW - 1, int(i2 * STEP / FS))]) else 1 + 60 * abs(T[j2, i2] - T[j, i]) / STEP + 0.02 * T[j2, i2], (-1500, 900, -1500, 100))
log('kızak yolu', round(plen(KIZAK)), 'm, en yüksek', round(float(max(G([p[0] for p in KIZAK], [p[1] for p in KIZAK]))), 1), 'm')

# ---------- yollar ----------
PH = PB['apostoloi']
ROADS = [  # (genişlik m, taş döşeli mi, noktalar)
    (9, 1, [(-92, 1714), (-350, 1690), (-648, 1653), (-950, 1560), (-1218, 1493), (-1550, 1400), (-1850, 1350)]),                                   # Mese
    (7, 1, [(-1850, 1350), (-2150, 1000), (-2380, 640), (-2440, 520), (-2900, 100), (-3400, -350), (-3760, -597)]),                               # kuzey kol: Havariyyun – Kharisios
    (7, 1, [(-1850, 1350), (-2269, 1603), (-2650, 1680), (-3020, 1743), (-3500, 2050), (-3820, 2420), (-4300, 2960), (-4700, 3350)]),             # güney kol: Altın Kapı
    (5, 0, [(-3500, 2050), (-4200, 1980), (-4808, 1930)]), (5, 0, [(-2269, 1603), (-2900, 1250), (-3600, 800), (-4100, 400), (-4430, 205)]),
    (5, 0, [(-3020, 1743), (-3900, 1300), (-4790, 1040)]), (5, 0, [(-92, 1714), (-200, 1300), (-350, 950), (-420, 800)]),
    (5, 0, [(-2440, 520), (-2600, 0), (-2800, -500), (-3050, -1000), (-3200, -1400)]), (5, 0, [(-2150, 1000), (-1835, 480), (-1500, 150)]),
    (5, 0, [(-648, 1653), (-800, 1200), (-900, 640)]), (5, 0, [(-1218, 1493), (-1250, 1900), (-1300, 2110)]), (5, 0, [(-4300, 2960), (-4250, 2400), (-4239, 2230)]),
    (5, 0, offset(GH[6:-1], -32)), (5, 0, offset(MARMARA[3:-12], -38)),
    (6, 0, [(-3760, -597), (-4300, -900), (-5300, -1500), (X0, -2100)]), (6, 0, [(-4808, 1930), (-5500, 1950), (X0, 2050)]), (6, 0, [(-4760, 3372), (-5400, 3600), (X0, 3900)]),
    (6, 0, [(-4430, 205), (-5200, 150), (X0, 100)]), (5, 0, [(-3700, -2650), (-3300, -2050), (-3090, -1850)]), (5, 0, [(3200, -250), (4200, 500), (5500, 900), (X1, 1300)]),
]
roadF = np.zeros((FH, FW), bool)
for w, pv, P in ROADS: roadF |= fine_line(P, w + 3)

# ---------- yerleşim: yoğunluk lekeleri (1453: tarlalarla ayrılmış köyler) ----------
# (x, z, yarıçap, yoğunluk, tür)  tür 0 Bizans mahallesi · 1 Latin kıyı mahallesi · 2 Osmanlı köyü / kasabası · 4 sur dışı Bizans köyü
B = [(-400, 745, 220, 1.0, 1), (-650, 655, 230, 1.0, 1), (-900, 560, 220, 1.0, 1), (-1120, 430, 200, .9, 1), (-1330, 270, 200, .8, 1),
     (-1500, 60, 180, .6, 0), (-1650, -150, 180, .6, 0), (-1850, -340, 170, .6, 0), (-2100, -500, 180, .7, 0), (-2300, -660, 200, .8, 0), (-2550, -880, 180, .7, 0), (-2800, -1230, 180, .6, 0),
     (-3020, -1560, 190, .8, 0), (-3190, -1330, 170, .55, 0), (-3400, -850, 220, .5, 0), (-2740, -600, 200, .55, 0),
     (0, 1500, 300, .7, 0), (-250, 1450, 250, .7, 0), (-450, 1600, 200, .6, 0), (-650, 1660, 220, .6, 0), (-950, 1550, 220, .5, 0), (-1200, 1450, 220, .4, 0), (-260, 1150, 220, .45, 0),
     (-1300, 1990, 230, .6, 0), (-850, 2150, 200, .5, 0), (-560, 2200, 140, .5, 0), (-2300, 1930, 230, .5, 0), (-3700, 2400, 280, .6, 0), (-4250, 3050, 250, .5, 0), (-4250, 2200, 180, .35, 0),
     (-4600, 3300, 120, .3, 0), (-2450, 430, 280, .5, 0), (-1830, 400, 200, .5, 0), (-2040, 216, 150, .4, 0), (-2950, 960, 200, .4, 0), (-1600, 1150, 160, .35, 0), (-1960, 1650, 180, .4, 0),
     (-2500, 1550, 150, .3, 0), (-3020, 1750, 200, .35, 0), (-4250, 300, 150, .3, 0), (-3950, -230, 160, .25, 0), (-3550, -260, 150, .25, 0), (350, 1250, 200, .18, 0), (560, 1500, 110, .3, 0),
     (-3700, -2650, 200, .4, 4), (-5320, 1870, 100, .3, 4), (2300, -2000, 150, .3, 4), (3200, -250, 330, .6, 2), (3850, 3700, 230, .4, 2), (-1700, -1500, 130, .3, 4), (-1050, -1000, 100, .2, 4),
     (-2600, -2300, 100, .2, 4), (4700, -1300, 100, .25, 4), (5200, -2150, 100, .25, 4), (4000, -2600, 110, .3, 4), (4700, -4250, 80, .2, 4), (5400, -4850, 120, .3, 4), (5450, -6150, 90, .2, 4),
     (5900, -3300, 100, .25, 2), (6500, -5500, 90, .2, 2), (6330, -6950, 90, .3, 2), (7480, -6380, 150, .4, 2), (600, -650, 90, .2, 4), (2700, 350, 90, .3, 2)]
DR = 10.0; DW, DH = int((X1 - X0) / DR), int((Z1 - Z0) / DR)
dx = X0 + (np.arange(DW) + .5) * DR; dz = Z0 + (np.arange(DH) + .5) * DR; DX, DZ = np.meshgrid(dx, dz); DEN = np.zeros((DH, DW), np.float32)
for x, z, r, d, k in B:
    i0, i1, j0, j1 = [int(v) for v in ((x - 1.3 * r - X0) / DR, (x + 1.3 * r - X0) / DR, (z - 1.3 * r - Z0) / DR, (z + 1.3 * r - Z0) / DR)]; i0, j0, i1, j1 = max(i0, 0), max(j0, 0), min(i1, DW), min(j1, DH)
    q = ((DX[j0:j1, i0:i1] - x) ** 2 + (DZ[j0:j1, i0:i1] - z) ** 2) / (r * r); DEN[j0:j1, i0:i1] = np.maximum(DEN[j0:j1, i0:i1], d * np.clip(1.25 - q, 0, 1))
DEN = np.maximum(DEN, ndi.zoom(gal.astype(np.float32), (DH / FH, DW / FW), order=1)[:DH, :DW])
koF = np.zeros((FH, FW), bool); im = Image.fromarray(koF); dr = ImageDraw.Draw(im)
fp = lambda x, z: ((x - X0) / FS, (z - Z0) / FS)
for p in PL:
    if p['ko'] > 0 and p['t'] != 'hipodrom': dr.ellipse([fp(p['x'] - p['ko'], p['z'] - p['ko']), fp(p['x'] + p['ko'], p['z'] + p['ko'])], fill=1)
    if p['t'] == 'sarnic': dr.polygon([fp(*q) for q in rect(p, p['p']['w'], p['p']['d'], 18)], fill=1)
HIP = PB['hipodrom']; dr.polygon([fp(*q) for q in rect(HIP, 500, 150)], fill=1)
BS = PB['buyuksaray']; dr.polygon([fp(BS['x'] + math.cos(math.radians(BS['r'])) * 240 * math.cos(t) - math.sin(math.radians(BS['r'])) * 155 * math.sin(t), BS['z'] + math.sin(math.radians(BS['r'])) * 240 * math.cos(t) + math.cos(math.radians(BS['r'])) * 155 * math.sin(t)) for t in np.linspace(0, 6.283, 40)], fill=1)      # Büyük Saray yıkıntıları: evler yıkıntı duvarlarının içine düşmesin (kalıntıların arasındaki birkaç çatılı yapı yapi.js'te)
VAL = PB['valens']; dr.line([fp(VAL['x'], VAL['z']), fp(VAL['p']['x2'], VAL['p']['z2'])], fill=1, width=6)
koF = np.array(im) > 0
okF = ~sea & (dSea > 7) & (dWall > 10) & ~koF & ~roadF

# ---------- evler: organik doku ----------
# 1453 için ızgara plan yok. Kazı ve yazılı kanıt (Pergamon, Mystras; Berger, DOP 54) düzensiz, dar, çıkmazlı sokaklara ve sokağa değil avlusuna
# dönük evlere işaret eder. Burada: eğrilen sokaklar araziye uyarak büyür, birbirine bağlanır ya da çıkmaz olarak biter; evler sokak boyunca
# düzensiz aralık, çekme ve açıyla dizilir; bazılarının arkasında avlu ek yapısı vardır. Tek tek yerler temsilîdir.
houses = []; grid = {}
def place(x, z, ang, w, d, h, st, slack=0.72):
    if not (X0 + 30 < x < X1 - 30 and Z0 + 30 < z < Z1 - 30): return False
    j, i = int((z - Z0) / FS), int((x - X0) / FS)
    if not okF[j, i]: return False
    if SL[int((z - Z0) / STEP), int((x - X0) / STEP)] > 0.42: return False
    r = max(w, d) * 0.62; cx, cz = int(x // 12), int(z // 12)
    for a_ in (-1, 0, 1):
        for b_ in (-1, 0, 1):
            for (hx, hz, hr) in grid.get((cx + a_, cz + b_), ()):
                if (hx - x) ** 2 + (hz - z) ** 2 < (r + hr) ** 2 * slack: return False
    grid.setdefault((cx, cz), []).append((x, z, r)); houses.append((x, z, w, d, h, ang, st)); return True
_e = np.random.default_rng(31).random((int((Z1 - Z0) / 300) + 4, int((X1 - X0) / 300) + 4)).astype(np.float32); EDGE = ndi.zoom(_e, 6, order=3)
edge = lambda x, z: 0.7 + 0.65 * float(EDGE[int((z - Z0) / 50), int((x - X0) / 50)])            # leke kenarı düzgün daire olmasın
lanes = []; lhash = {}; LW = []                                                                # sokaklar, mekânsal dizin, sokak yarı genişliği
def lane_reg(P, lid):
    for q in resample(P, 4.5): lhash.setdefault((int(q[0] // 12), int(q[1] // 12)), []).append((q[0], q[1], lid))
def lane_dist(x, z, skip=-1, R=30):
    bd, bq = 1e18, None; cx, cz = int(x // 12), int(z // 12); n = int(R // 12) + 1
    for a_ in range(-n, n + 1):
        for b_ in range(-n, n + 1):
            for (px, pz, lid) in lhash.get((cx + a_, cz + b_), ()):
                if lid == skip: continue
                dd = (px - x) ** 2 + (pz - z) ** 2
                if dd < bd: bd, bq = dd, (px, pz)
    return math.sqrt(bd), bq
def okL(x, z):
    if not (X0 + 40 < x < X1 - 40 and Z0 + 40 < z < Z1 - 40): return False
    j, i = int((z - Z0) / FS), int((x - X0) / FS)
    return (not sea[j, i]) and dSea[j, i] > 9 and dWall[j, i] > 13 and not koF[j, i]
def grow(x, z, h, inside_fn, depth, parent):
    lid = len(lanes); pts = [(x, z)]; turn = 0.0; L = rng.uniform(55, 220) * (0.75 ** depth); kids = []
    for s_ in range(int(L / 6)):
        turn = 0.7 * turn + rng.normal(0, 0.09)
        j, i = int((z - Z0) / STEP), int((x - X0) / STEP)
        if SL[j, i] > 0.07:                                                                    # yamaçta eş yükselti eğrisine yaklaş
            ca = math.atan2(gx_[j, i], -gy[j, i]); h += 0.10 * ((ca - h + math.pi / 2) % math.pi - math.pi / 2)
        h += turn; nx, nz = x + 6 * math.cos(h), z + 6 * math.sin(h)
        if not okL(nx, nz) or not inside_fn(nx, nz): break
        dd, q = lane_dist(nx, nz, skip=lid, R=24)
        if dd < SPC and not (parent is not None and s_ < 5):
            if dd > 5 and rng.random() < .7: pts.append(q)                                     # komşu sokağa bağlan (yoksa çıkmaz)
            break
        pts.append((nx, nz)); x, z = nx, nz
        if depth < 3 and s_ > 2 and rng.random() < 0.09: kids.append((x, z, h + rng.choice([-1, 1]) * rng.uniform(1.05, 1.9), depth + 1))
    if len(pts) < 4: return None
    lanes.append(pts); LW.append(1.7); lane_reg(pts, lid)
    for kx, kz, kh, kd in kids: grow(kx, kz, kh, inside_fn, kd, lid)
    return lid
SPC = 19.0
def settle(x, z, r, dens, poly=None, area=None, spc=19.0):
    global SPC; SPC = spc
    if poly is None: inside_fn = lambda a_, b_: ((a_ - x) ** 2 + (b_ - z) ** 2) / (r * r) < 1.1 * edge(a_, b_)
    else: inside_fn = lambda a_, b_: bool(poly[int((b_ - Z0) / FS), int((a_ - X0) / FS)])
    n = max(2, int((area or math.pi * r * r) * (0.35 + dens) / 11000)); tries = 0
    while n > 0 and tries < 400:
        tries += 1; a_ = rng.uniform(0, 6.283); rr = r * math.sqrt(rng.random()); sx_, sz_ = x + math.cos(a_) * rr, z + math.sin(a_) * rr
        if not okL(sx_, sz_) or not inside_fn(sx_, sz_) or lane_dist(sx_, sz_, R=30)[0] < spc + 4: continue
        n -= 1; h = rng.uniform(0, 6.283); l1 = grow(sx_, sz_, h, inside_fn, 0, None); grow(sx_, sz_, h + math.pi + rng.normal(0, .35), inside_fn, 0, l1 if l1 is not None else -2)
for w_, pv_, P_ in ROADS: lanes.append(P_); LW.append(w_ / 2 + 0.6); lane_reg(P_, len(lanes) - 1)      # ana yollar da sokak ağının parçası
NROAD = len(lanes)
for x, z, r, d, k in B: settle(x, z, r, d, spc=15.5 if k == 1 else 19.0)
settle(-430, -80, 760, 1.0, gal, float(gal.sum()) * FS * FS * 3.2, spc=14.5)       # Galata ve Haliç kıyısındaki Latin mahalleleri sık dokulu
kd_bl = cKDTree(np.array([(b[0], b[1]) for b in B])); kinds = np.array([b[4] for b in B])
def style(kind):
    fl = rng.choice([1, 2, 3], p=[.45, .5, .05]) if kind in (0, 4) else rng.choice([2, 3, 4], p=[.45, .45, .1]) if kind in (1, 3) else rng.choice([1, 2], p=[.6, .4])
    ruin = kind == 0 and rng.random() < 0.07; h = (fl * 3.0 + rng.uniform(0, .7)) * (0.45 if ruin else 1)
    return h, int(rng.integers(0, 6)) | (int(rng.integers(0, 6)) << 3) | ((1 if rng.random() < .3 else 0) << 6) | ((1 if ruin else 0) << 7) | (kind << 8)
for lid, P_ in enumerate(lanes):
    S = resample(P_, 1.0); hw = LW[lid]
    for side in (-1, 1):
        s_ = rng.uniform(1, 9)
        while s_ < len(S) - 3:
            w = rng.uniform(6.5, 12.5); d = rng.uniform(5.5, 9.0)
            if rng.random() < .15: w, d = d, w                                                 # dar yüzü sokağa
            q = S[min(len(S) - 1, int(s_ + w / 2))]; den = float(DEN[min(DH - 1, int((q[1] - Z0) / DR)), min(DW - 1, int((q[0] - X0) / DR))])
            j, i = int((q[1] - Z0) / FS), int((q[0] - X0) / FS); kind = 3 if gal[j, i] else int(kinds[kd_bl.query((q[0], q[1]))[1]]); sik = kind in (1, 3)
            s_ += w + rng.uniform(0.3, 7.0) * (1.7 - den) * (0.4 if sik else 1)
            if den < 0.1 or rng.random() > min(.97, 0.42 + 0.62 * den): continue
            sb = hw + rng.uniform(0.5, 3.8) + d / 2; hx, hz = q[0] - q[3] * side * sb, q[1] + q[2] * side * sb
            if lane_dist(hx, hz, skip=lid, R=20)[0] < max(w, d) / 2 + 1.6: continue
            ang = math.atan2(q[3], q[2]) + rng.normal(0, 0.11); h, st = style(kind)
            if place(hx, hz, ang, w, d, h, st) and rng.random() < (.55 if sik else .24 * (1.3 - 0.5 * den)):   # arkada avlu ek yapısı
                bk = d / 2 + rng.uniform(4.5, 9); w2, d2 = rng.uniform(5, 8), rng.uniform(4.5, 6.5); bx, bz = hx - q[3] * side * bk + q[2] * rng.uniform(-3, 3), hz + q[2] * side * bk + q[3] * rng.uniform(-3, 3)
                if lane_dist(bx, bz, R=16)[0] > max(w2, d2) / 2 + 1.6: h2, st2 = style(kind); place(bx, bz, ang + math.pi / 2 + rng.normal(0, .2), w2, d2, min(h2, 4.2), st2, 0.6)
n0 = len(houses); log('sokak', len(lanes) - NROAD, 'adet', round(sum(plen(P_) for P_ in lanes[NROAD:]) / 1000, 1), 'km · sokak boyu ev', n0)
laneF = np.zeros((FH, FW), bool); im = Image.fromarray(laneF); dr2 = ImageDraw.Draw(im)
for P_ in lanes[NROAD:]: dr2.line([fp(*q) for q in P_], fill=1, width=1)
roadF |= np.array(im) > 0
# dağınık evler: tarlalar arasında tek tek çiftlik evleri ve küçük kümeler
for _ in range(9000):
    x, z = rng.uniform(X0, X1), rng.uniform(Z0, Z1); j, i = int((z - Z0) / FS), int((x - X0) / FS)
    ins = inside[j, i]; nearv = min(math.hypot(x - b[0], z - b[1]) - b[2] for b in B)
    if (ins and rng.random() < .2) or (not ins and nearv < 500 and rng.random() < .1):
        if lane_dist(x, z, R=16)[0] < 9: continue
        a0 = rng.uniform(0, math.pi)
        for c_ in range(int(rng.choice([1, 1, 2, 3]))): h, st = style(0 if ins else 4); place(x + rng.uniform(-11, 11) * (c_ > 0), z + rng.uniform(-11, 11) * (c_ > 0), a0 + rng.normal(0, .5), rng.uniform(7, 10), rng.uniform(6, 8), min(h, 4.5), st)
log('dağınık ev', len(houses) - n0, 'toplam', len(houses))
HA = np.array(houses, np.float64)
np.round(np.c_[HA[:, 0] * 2, HA[:, 1] * 2, HA[:, 2] * 10, HA[:, 3] * 10, HA[:, 4] * 10, np.degrees(HA[:, 5]) % 180 * 10, HA[:, 6]]).astype('<i2').tofile(OUT + '/houses.bin')
Hc, _, _ = np.histogram2d(HA[:, 1], HA[:, 0], bins=[DH, DW], range=[[Z0, Z0 + DH * DR], [X0, X0 + DW * DR]]); DEN = np.clip(ndi.gaussian_filter(Hc.astype(np.float32), 2.2) * 2.6, 0, 1)      # zemin: evlerin gerçekten durduğu yerde toprak rengi

# ---------- arazi kullanımı: parseller ----------
PAS, FGR, FFA, VIN, ORC, GAR, FOR, SCR, RUI, MEA = range(10)
SP = 60.0; sx = np.arange(X0 + SP / 2, X1, SP); sz = np.arange(Z0 + SP / 2, Z1, SP); SX, SZ = np.meshgrid(sx, sz)
SX = (SX + rng.uniform(-27, 27, SX.shape)).ravel(); SZ = (SZ + rng.uniform(-27, 27, SZ.shape)).ravel()
kd_ly = cKDTree(np.array(LYKOS + LYKOS_OUT)); kd_b = cKDTree(np.array([(b[0], b[1]) for b in B])); br = np.array([b[2] for b in B])
ins_s = inside[fi(SX, SZ)]; gal_s = gal[fi(SX, SZ)]; dly, _ = kd_ly.query(np.c_[SX, SZ]); db, ib = kd_b.query(np.c_[SX, SZ]); db = db - br[ib]
sl_s = SL[np.clip(((SZ - Z0) / STEP).astype(int), 0, NZ - 1), np.clip(((SX - X0) / STEP).astype(int), 0, NX - 1)]; u = rng.random(SX.size); CL = np.zeros(SX.size, np.uint8)
par = (np.floor(SX / 270).astype(np.int64) * 7919 + np.floor(SZ / 270).astype(np.int64) * 104729) % 9973; u = np.where(rng.random(SX.size) < .58, np.random.default_rng(7).random(9973)[par], u)      # komşu parseller çoğu kez aynı ürün (büyük bloklar)
dwl = dWall[fi(SX, SZ)]; dgal = np.hypot(SX - tower['x'], SZ - (tower['z'] - 250))
pick = lambda w: np.searchsorted(np.cumsum(w), u)
CL[:] = np.where(u < 0.62 + 0.25 * np.clip(-SZ / 7000, 0, 1) + 0.6 * np.clip(sl_s - .12, 0, .5), FOR, np.where(u < .9, SCR, PAS))                     # varsayılan: orman / çalılık
west = ~ins_s & (dwl < 2300) & (SX < -3000); CL[west] = np.array([FGR, FFA, PAS, VIN, ORC])[pick([.3, .2, .34, .08, .08])][west]
nv = ~ins_s & (db < 520); CL[nv] = np.array([FGR, FFA, ORC, GAR, VIN, PAS])[pick([.25, .15, .22, .13, .15, .1])][nv]
ng = ~ins_s & (dgal < 1300); CL[ng] = np.array([VIN, ORC, FGR, PAS])[pick([.55, .2, .1, .15])][ng]
CL[ins_s] = np.array([FGR, FFA, VIN, ORC, GAR, PAS])[pick([.17, .11, .2, .15, .12, .25])][ins_s]
CL[ins_s & (db < 60)] = np.array([GAR, ORC, VIN, PAS])[pick([.4, .3, .2, .1])][ins_s & (db < 60)]
CL[(dly < 75) & (u < .8)] = MEA; CL[(dly < 75) & (u >= .8)] = GAR
vl = ins_s & (SX > -3250) & (SX < -2250) & (SZ > 1880) & (SZ < 2300); CL[vl] = GAR
gp = ins_s & (np.hypot(SX + 60, SZ - 2090) < 250); CL[gp] = np.where(u[gp] < .6, RUI, PAS)
ak = ins_s & (SX > 180) & (SZ < 1420); CL[ak] = np.where(u[ak] < .55, ORC, np.where(u[ak] < .8, GAR, PAS))
CL[gal_s] = RUI
CL[(sl_s > 0.38) & (CL != FOR)] = SCR
# parsel sınırları dümdüz olmasın: sorgu noktaları alçak frekanslı gürültüyle kaydırılır
WR = 50.0; WW, WH = int((X1 - X0) / WR) + 2, int((Z1 - Z0) / WR) + 2
def _wn(seed): r = np.random.default_rng(seed).random((WH // 5 + 3, WW // 5 + 3)).astype(np.float32); return (ndi.zoom(r, 5, order=3)[:WH, :WW] - .5) * 150
WXn, WZn = _wn(21), _wn(22)
def warp(X, Z):
    j = np.clip(((np.asarray(Z) - Z0) / WR).astype(int), 0, WH - 1); i = np.clip(((np.asarray(X) - X0) / WR).astype(int), 0, WW - 1); return X + WXn[j, i], Z + WZn[j, i]
ANG = rng.uniform(0, math.pi, SX.size); TINT = rng.uniform(.93, 1.06, SX.size); kd_s = cKDTree(np.c_[SX, SZ])
PAL = np.array([(188, 182, 126), (160, 172, 100), (198, 178, 130), (152, 152, 100), (162, 168, 108), (142, 164, 94), (92, 120, 74), (152, 154, 102), (200, 186, 154), (150, 174, 104)], np.float32)

def noise(shape, cell, seed):
    r = np.random.default_rng(seed).random((shape[0] // cell + 3, shape[1] // cell + 3)).astype(np.float32)
    return ndi.zoom(r, cell, order=1)[:shape[0], :shape[1]]
def paint(xa, za, px, W, Hh, name, q=88):
    xs = xa + (np.arange(W) + .5) * px; zs = za + (np.arange(Hh) + .5) * px; img = np.zeros((Hh, W, 3), np.float32)
    for r0 in range(0, Hh, 512):
        X, Z = np.meshgrid(xs, zs[r0:r0 + 512]); Xw, Zw = warp(X, Z); d, idx = kd_s.query(np.c_[Xw.ravel(), Zw.ravel()], k=2, workers=-1); i0 = idx[:, 0].reshape(X.shape); c = CL[i0]
        col = PAL[c] * TINT[i0][..., None]
        a = ANG[i0]; sc = X * np.cos(a) + Z * np.sin(a)
        vin = (c == VIN) & ((sc / 3.4) % 1 < .5); col[vin] *= .8
        gar = (c == GAR) & ((sc / 6.5) % 1 < .45); col[gar] *= .86
        fld = ((c == FGR) | (c == FFA)) & ((sc / 2.2) % 1 < .5); col[fld] *= .965
        if px < 4: col[(d[:, 1] - d[:, 0]).reshape(X.shape) < 1.7] *= .88            # parsel sınırı (çit, hendek)
        img[r0:r0 + 512] = col
    X, Z = np.meshgrid(xs, zs); J, I = fi(X, Z)
    n1 = noise((Hh, W), 9, 1) * .5 + noise((Hh, W), 37, 2) * .5; c0 = CL[kd_s.query(np.c_[[v.ravel() for v in warp(X[::8, ::8], Z[::8, ::8])]].T)[1]].reshape(X[::8, ::8].shape)
    forest = ndi.zoom((c0 == FOR).astype(np.float32), 8, order=1)[:Hh, :W]; n3 = noise((Hh, W), 3, 3)
    img *= (0.9 + 0.2 * n1)[..., None]; img *= (0.93 + 0.14 * noise((Hh, W), max(8, int(300 / px)), 5))[..., None]; img *= (1 - forest * (0.28 * (n3 - .35)))[..., None]
    den = DEN[np.clip(((Z - Z0) / DR).astype(int), 0, DH - 1), np.clip(((X - X0) / DR).astype(int), 0, DW - 1)]; den = ndi.gaussian_filter(den, max(1, 12 / px))
    e = np.clip(den * 1.5, 0, .88)[..., None]; img = img * (1 - e) + np.array([204, 188, 154], np.float32) * (0.94 + 0.1 * n1)[..., None] * e
    ds = dSea[J, I]; b = np.clip(1 - ds / 14, 0, 1)[..., None] * (~sea[J, I])[..., None]; img = img * (1 - b * .8) + np.array([224, 210, 166], np.float32) * b * .8
    img[sea[J, I]] = (196, 200, 170)
    im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(im); P = lambda p: ((p[0] - xa) / px, (p[1] - za) / px); wd = lambda m: max(1, int(round(m / px)))
    d.line([P(p) for p in MOAT], fill=(120, 138, 92), width=wd(19), joint='curve')                                                  # hendek
    for L in (LYKOS, LYKOS_OUT): d.line([P(p) for p in L], fill=(138, 166, 104), width=wd(13), joint='curve'); d.line([P(p) for p in L], fill=(128, 172, 184), width=max(1, int(3.2 / px)), joint='curve')
    if px < 4:
        for Pp in lanes[NROAD:]: d.line([P(p) for p in Pp], fill=(200, 182, 148), width=wd(3.4), joint='curve')
    for w, pv, Pp in ROADS: d.line([P(p) for p in Pp], fill=(214, 204, 184) if pv else (204, 186, 150), width=wd(w), joint='curve')
    for p in PL:
        if p['t'] == 'sarnic':
            d.polygon([P(q) for q in rect(p, p['p']['w'], p['p']['d'])], fill=(128, 164, 86)); a = math.radians(p['r'])
            for kk in range(-int(p['p']['d'] / 12), int(p['p']['d'] / 12) + 1): d.line([P((p['x'] - math.cos(a) * p['p']['w'] / 2 - math.sin(a) * kk * 6, p['z'] - math.sin(a) * p['p']['w'] / 2 + math.cos(a) * kk * 6)), P((p['x'] + math.cos(a) * p['p']['w'] / 2 - math.sin(a) * kk * 6, p['z'] + math.sin(a) * p['p']['w'] / 2 + math.cos(a) * kk * 6))], fill=(108, 146, 76), width=wd(2))
        if p['t'] == 'sutun' and p['p']['kind'] in ('porfir', 'sarmal', 'atli'): r = 34 if p['p']['kind'] != 'atli' else 26; d.ellipse([P((p['x'] - r, p['z'] - r)), P((p['x'] + r, p['z'] + r))], fill=(216, 208, 190))
    d.polygon([P(q) for q in rect(HIP, 440, 118)], fill=(206, 190, 152))
    im.save(OUT + '/' + name, quality=q, optimize=True); log(name, im.size, os.path.getsize(OUT + '/' + name) // 1024, 'KB')
CORE = dict(i0=32, i1=304, j0=216, j1=480)       # 25 m'lik çekirdek ızgara: x -5500..1300, z -2500..4100
if '--notex' not in sys.argv:
    paint(X0, Z0, (X1 - X0) / 2048, 2048, int(2048 * (Z1 - Z0) / (X1 - X0)), 'ground.jpg', 86)
    cx0, cx1, cz0, cz1 = X0 + CORE['i0'] * STEP, X0 + CORE['i1'] * STEP, Z0 + CORE['j0'] * STEP, Z0 + CORE['j1'] * STEP
    paint(cx0, cz0, (cx1 - cx0) / 4096, 4096, int(4096 * (cz1 - cz0) / (cx1 - cx0)), 'ground_c.jpg', 84)

# ---------- ağaçlar ----------
trees = []
def tree(x, z, s, ty):
    if not (X0 + 20 < x < X1 - 20 and Z0 + 20 < z < Z1 - 20): return
    j, i = int((z - Z0) / FS), int((x - X0) / FS)
    if sea[j, i] or dSea[j, i] < 6 or dWall[j, i] < 9 or koF[j, i] or roadF[j, i]: return
    trees.append((x, z, s, ty))
for k in np.nonzero(CL == ORC)[0]:
    a = ANG[k]; c, s = math.cos(a), math.sin(a)
    for uu in range(-4, 5):
        for vv in range(-4, 5):
            x, z = SX[k] + (c * uu - s * vv) * 15, SZ[k] + (s * uu + c * vv) * 15
            if kd_s.query(warp(x, z))[1] == k and DEN[min(DH - 1, int((z - Z0) / DR)), min(DW - 1, int((x - X0) / DR))] < .3: tree(x + rng.uniform(-1, 1), z + rng.uniform(-1, 1), rng.uniform(.8, 1.15), 2)
for k in np.nonzero((CL == FOR))[0]:
    if rng.random() < .32: tree(SX[k] + rng.uniform(-40, 40), SZ[k] + rng.uniform(-40, 40), rng.uniform(2.0, 3.0), 0 if rng.random() < .65 else 1)
for k in np.nonzero((CL == GAR) | (CL == MEA) | (CL == SCR) | (CL == PAS))[0]:
    if rng.random() < (.5 if CL[k] in (GAR, MEA) else .13): tree(SX[k] + rng.uniform(-35, 35), SZ[k] + rng.uniform(-35, 35), rng.uniform(.9, 1.5), 0 if rng.random() < .7 else 1)
for h in houses[::6]: tree(h[0] + rng.uniform(-9, 9), h[1] + rng.uniform(-9, 9), rng.uniform(.8, 1.3), 0 if rng.random() < .6 else 1)
ko2 = koF.copy(); koF[:] = False
for p in PL:
    if p['t'] in ('kilise', 'manastir', 'ayasofya') and not p['p'].get('ruin', 0) > .5:
        for _ in range(7): a = rng.uniform(0, 6.283); r = p['ko'] * rng.uniform(.75, 1.05); tree(p['x'] + math.cos(a) * r, p['z'] + math.sin(a) * r, rng.uniform(1.1, 1.6), 1)
koF = ko2
TA = np.array(trees); np.round(np.c_[TA[:, 0] * 2, TA[:, 1] * 2, TA[:, 2] * 100, TA[:, 3]]).astype('<i2').tofile(OUT + '/trees.bin'); log('ağaç', len(trees))

# ---------- kuşatma: çadırlar ----------
tents = []
def camp(x, z, n, spread, big=0):
    for _ in range(n):
        a = rng.uniform(0, 6.283); r = spread * math.sqrt(rng.random()); tx, tz = x + math.cos(a) * r, z + math.sin(a) * r
        if not (X0 + 20 < tx < X1 - 20 and Z0 + 20 < tz < Z1 - 20): continue
        j, i = int((tz - Z0) / FS), int((tx - X0) / FS)
        if sea[j, i] or dSea[j, i] < 12 or inside[j, i] or gal[j, i] or dWall[j, i] < 300 or roadF[j, i]: continue
        tents.append((tx, tz, rng.uniform(.8, 1.25) * (1.7 if big and rng.random() < .15 else 1), int(rng.choice([0, 0, 0, 0, 1, 2, 3], p=[.3, .25, .2, .1, .07, .05, .03]))))
for q in resample(LAND + BLACH[1:], 62):
    for dd in np.arange(430, 1150, 62):
        if rng.random() < .52: camp(q[0] + q[3] * dd, q[1] - q[2] * dd, int(rng.integers(3, 9)), 17)        # surun dışı (batı) = yönün solu
OT = PB['otag']; camp(OT['x'], OT['z'], 420, 210, 1)
for (x, z, n, sp) in [(-650, -1500, 300, 380), (-1250, -1250, 160, 250), (150, -1350, 120, 260), (-2350, -2350, 120, 220), (2250, -2250, 110, 200)]: camp(x, z, n, sp)
TN = np.array(tents); np.round(np.c_[TN[:, 0] * 2, TN[:, 1] * 2, TN[:, 2] * 100, TN[:, 3]]).astype('<i2').tofile(OUT + '/tents.bin'); log('çadır', len(tents))

# ---------- çıktı ----------
np.round(T * 10).astype('<i2').tofile(OUT + '/terrain.bin')
R1 = lambda P: [[round(x, 1), round(z, 1)] for x, z in P]
simp = lambda P, n: P[::n] + ([P[-1]] if (len(P) - 1) % n else [])
city = dict(v=1, x0=X0, z0=Z0, step=STEP, nx=NX, nz=NZ, core=CORE,
            walls=dict(land=R1(LAND), blach=R1(BLACH), marmara=R1(MARMARA), gh=R1(GH), galL=R1(GAL_LAND), galS=R1(GAL_SEA), moles=[R1(m) for m in MOLES]),
            kizak=R1(simp(KIZAK, 2)), palisade=R1(offset(LAND, -265)), lykos=R1(simp(LYKOS, 2)), places=PL,
            counts=dict(ev=len(houses), agac=len(trees), cadir=len(tents)))
json.dump(city, open(OUT + '/city.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
log('bitti', {f: os.path.getsize(OUT + '/' + f) // 1024 for f in sorted(os.listdir(OUT))})
