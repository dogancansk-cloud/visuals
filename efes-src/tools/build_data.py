#!/usr/bin/env python3
"""Efes haritası verisi: arazi, dönem dönem kıyı çizgisi, surlar, bugünkü Selçuk.
Girdi: ../ham/ (dem.bin + osm_efes.json: Mac'te hazırlanır, bkz. README; arkaik_su.npy, surlar_ham.json: Scherrer 2008 Şek. 2'den sayısallaştırıldı)
Çıktı: ../../efes/data/  (arazi.bin, kiyi.bin, harita.json)        Çalıştırma: python3 build_data.py"""
import json, math, os, sys
import numpy as np, cv2
from scipy import ndimage as ndi
HERE = os.path.dirname(os.path.abspath(__file__)); HAM = os.path.join(HERE, '..', 'ham'); OUT = os.path.join(HERE, '..', '..', 'efes', 'data')
M = json.load(open(os.path.join(HAM, 'osm_efes.json'))); meta = M['meta']; ways, nodes, rels = M['ways'], M['nodes'], M['rels']
LAT0, LON0, KX, KZ = meta['LAT0'], meta['LON0'], meta['KX'], meta['KZ']
dem = np.frombuffer(open(os.path.join(HAM, 'dem.bin'), 'rb').read(), dtype='<i2').reshape(meta['rows'], meta['cols']).astype(np.float32) / 10
X0, Z0, STEP, NX, NZ = -7000.0, -5200.0, 32.0, 426, 320
X1, Z1 = X0 + (NX - 1) * STEP, Z0 + (NZ - 1) * STEP
def demAt(x, z):
    lat = LAT0 - np.asarray(z) / KZ; lon = LON0 + np.asarray(x) / KX
    fi = (meta['lat_top'] - lat) / meta['d']; fj = (lon - meta['lon_left']) / meta['d']
    i = np.clip(np.floor(fi).astype(int), 0, meta['rows'] - 2); j = np.clip(np.floor(fj).astype(int), 0, meta['cols'] - 2); u = np.clip(fi - i, 0, 1); v = np.clip(fj - j, 0, 1)
    return dem[i, j] * (1 - u) * (1 - v) + dem[i + 1, j] * u * (1 - v) + dem[i, j + 1] * (1 - u) * v + dem[i + 1, j + 1] * u * v
# ---------- kıyı maskeleri (16 m ızgara) ----------
G = 16.0; W, H = int(round((X1 - X0) / G)) + 1, int(round((Z1 - Z0) / G)) + 1
xx, zz = np.meshgrid(X0 + np.arange(W) * G, Z0 + np.arange(H) * G); E = demAt(xx, zz)
def P2(P): return np.round(np.array([[(x - X0) / G, (z - Z0) / G] for x, z in P], np.float32)).astype(np.int32)
def poly(P): m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [P2(P)], 1); return m.astype(bool)
def line(P, w): m = np.zeros((H, W), np.uint8); cv2.polylines(m, [P2(P)], False, 1, max(1, int(round(w / G)))); return m.astype(bool)
def west(F): return poly([(X0 - 900, Z0 - 900), (F[0][0], Z0 - 900)] + list(F) + [(F[-1][0], Z1 + 900), (X0 - 900, Z1 + 900)])
rng = np.random.default_rng(7)
def noise(amp, wl):
    n = rng.standard_normal((H // 8 + 3, W // 8 + 3)).astype(np.float32); n = cv2.GaussianBlur(n, (0, 0), wl / G / 8)
    n = cv2.resize(n, (W, H), interpolation=cv2.INTER_CUBIC); return n / (np.abs(n).max() + 1e-9) * amp
def warp(m, amp=170.0, wl=520.0):
    """delta önünü doğal girinti çıkıntılı yapar"""
    dx, dz = noise(amp, wl), noise(amp, wl); jj, ii = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
    return cv2.remap(m.astype(np.float32), jj + dx / G, ii + dz / G, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE) > 0.5
def resize_to(a):
    if a.shape == (H, W): return a
    return cv2.resize(a.astype(np.uint8), (W, H), interpolation=cv2.INTER_NEAREST).astype(bool)
ark = resize_to(np.load(os.path.join(HAM, 'arkaik_su.npy'))); arkok = resize_to(np.load(os.path.join(HAM, 'arkaik_ok.npy')))
HILL = 13.0; plain = E < HILL
coast = np.zeros((H, W), np.uint8)
for w in ways:
    if w['t'].get('natural') == 'coastline': cv2.polylines(coast, [P2(w['g'])], False, 1, 2)
ff = coast.copy(); cv2.floodFill(ff, np.zeros((H + 2, W + 2), np.uint8), (2, H // 2), 2); today_sea = (ff == 2) | ((coast == 1) & (E < 0.3))
lakes = np.zeros((H, W), bool)
for w in ways:
    if w['t'].get('natural') == 'water' and w['c'] and len(w['g']) > 3: lakes |= poly(w['g'])
for r in rels:
    if r['t'].get('natural') == 'water':
        for m in r['m']:
            if m['r'] != 'inner' and len(m['g']) > 3: lakes |= poly(m['g'])
lakes &= (xx > -4200) & (zz < -3800)
# Roma limanı havzası ve kanalı (Kraft vd. 2007 Şek. 13, Kraft vd. 2011 Şek. 5; OSM "Antik Liman" sulak alanı)
BASIN = [(960, 330), (940, 120), (900, -20), (760, -110), (560, -150), (360, -130), (220, -60), (190, 60), (300, 190), (520, 290), (760, 345)]
CANAL5 = [(300, -60), (60, -160), (-250, -300), (-560, -440), (-900, -560)]
CANAL6 = CANAL5 + [(-1300, -620), (-1700, -560), (-2000, -470)]
K = {}
# MÖ 1400 Tunç Çağı: bütün ova deniz (Kraft 2007 Şek. 4'e göre içeri daha da girer)
openNE = poly([(X0 - 900, Z0 - 900), (5200, Z0 - 900), (5200, -5300), (5600, -4600), (6900, -3900), (6900, -3250), (4750, -3250), (4500, -2900), (4250, -2500), (3900, -2000), (3600, -1500), (3560, -1420), (3300, -1420), (3300, Z1 + 900), (X0 - 900, Z1 + 900)])
arkbig = ndi.binary_dilation(ark, iterations=6) & (E < 7.5)
K[-1400] = (warp(openNE) & plain & ~arkok) | (arkok & (ark | arkbig))
# MÖ 650 Arkaik: Scherrer 2008 Şek. 2 (kent çevresi) + Kraft 2007 Şek. 6 (Ayasuluk'un kuzeydoğusu)
F1 = [(3300, -5300), (3600, -4600), (4200, -3900), (4700, -3300), (4500, -2900), (4250, -2500), (3900, -2000), (3600, -1500), (3560, -1420)]
K[-650] = (warp(west(F1 + [(3300, -1420), (3300, 5500)]), 120) & plain & ~arkok) | (arkok & ark)
# MÖ 300 Erken Hellenistik: Kraft 2007 Şek. 12 ("Coastline 300 B.C.", Lysimakhos kıyısı)
F2 = [(2700, -5300), (2700, -4000), (2760, -3300), (3000, -2500), (3250, -1800), (3380, -1250), (3330, -900), (3250, -760)]
bay2 = ndi.binary_erosion(ark, iterations=4) & poly([(1900, -700), (3260, -760), (3300, -420), (3000, 300), (2300, 300), (2000, -200)])
city2 = ark & west([(1760, -5300), (1760, -420), (1650, -250), (1520, 0), (1400, 250), (1290, 560), (1150, 760), (1150, 5500)])
north2 = arkok & ark & west(F2 + [(3250, -700), (1900, -700), (1900, 5500)]) & ~poly([(1150, 900), (1290, 560), (1400, 250), (1520, 0), (1650, -250), (1760, -420), (2100, -420), (2100, 900)])
K[-300] = (warp(west(F2 + [(3250, 5500)]), 120) & plain & ~arkok) | north2 | bay2 | city2
# MÖ 100 Geç Hellenistik: delta Panayırdağ'ın kuzey ucuna dayandı, Kutsal Liman lagüne döndü (Kraft 2007 Şek. 12 "1st c. B.C.")
F3 = [(1700, -5300), (1700, -3600), (1400, -2450), (1600, -1500), (1820, -800), (1900, -520)]
city3 = ark & west([(1700, -5300), (1700, -480), (1500, -330), (1330, -150), (1180, 60), (1080, 300), (1040, 520), (1040, 5500)])
lag3 = ark & (poly([(2180, -560), (2500, -650), (2900, -610), (3130, -480), (3060, -300), (2800, -250), (2500, -370), (2260, -430)]) | line([(2200, -500), (1900, -560), (1650, -560)], 90))
K[-100] = (warp(west(F3 + [(1900, 5500)]), 150) & plain & ~arkok) | (west(F3 + [(1900, 5500)]) & arkok & ark & (zz < -480)) | city3 | lag3
# MS 1 Augustus: Kraft 2007 Şek. 12 "Coastline 0 A.D."; liman batıya açık koy
F4 = [(150, -5300), (250, -3500), (450, -2200), (560, -1200), (620, -700), (560, -420)]
har4 = poly(BASIN) | poly([(560, -420), (760, -110), (360, 180), (-300, 0), (-1200, -200), (-1200, -700), (0, -600)])
K[1] = (warp(west(F4 + [(-600, -420), (-600, 5500)]), 150) & plain & ~poly([(700, -500), (1800, -500), (1800, 700), (700, 700)])) | (har4 & (E < 9))
# MS 200 Roma İmparatorluk: liman havzası + kanal (Kraft 2011 Şek. 5 "c. 200 C.E.")
F5 = [(-1300, -5300), (-1250, -3000), (-1050, -1700), (-900, -900), (-950, -560), (-1150, -380)]
K[200] = (warp(west(F5 + [(-1150, 5500)]), 150) & plain) | poly(BASIN) | line(CANAL5, 70)
# MS 600 Erken Bizans
F6 = [(-2250, -5300), (-2150, -3000), (-1950, -1500), (-1850, -800), (-2000, -470), (-2300, -330)]
BAS6 = [(900, 300), (860, 60), (700, -70), (480, -100), (330, -40), (330, 90), (520, 230), (740, 300)]
K[600] = (warp(west(F6 + [(-2300, 5500)]), 150) & plain) | poly(BAS6) | line(CANAL6, 45)
# MS 1000 Orta Bizans ("High Byzantine coastline"): havza küçük bir göl
F7 = [(-3350, -5300), (-3250, -3200), (-3150, -1700), (-3050, -700), (-3150, -250), (-3300, -150)]
BAS7 = [(760, 240), (720, 60), (560, -30), (420, 20), (470, 150), (620, 240)]
K[1000] = (warp(west(F7 + [(-3300, 5500)]), 150) & plain) | poly(BAS7)
# MS 1350 ilk kıyı setleri; MS 1800; bugün (OSM kıyı çizgisi)
sh = lambda d: [(x + d, z) for x, z in [(-6900, -4700), (-6500, -4000), (-5650, -2800), (-5050, -1500), (-4780, -500), (-4560, 300), (-4400, 1500), (-4350, 2500)]]
K[1350] = (warp(west(sh(1150) + [(-3200, 5500)]), 60) & plain)
K[1800] = (warp(west(sh(420) + [(-3900, 5500)]), 40) & plain)
K[2026] = today_sea.copy()
YEARS = sorted(K)
prev = None
for y in YEARS:
    if y >= 600: K[y] |= lakes & (xx > {600: -2100, 1000: -3200}.get(y, -9000))
    K[y] &= ~(E > HILL)
    if y < 2026: K[y] |= today_sea
    m = cv2.GaussianBlur(K[y].astype(np.float32), (0, 0), 1.6) > 0.5
    lab, n = ndi.label(m)
    for i, s in enumerate(ndi.sum(m, lab, range(1, n + 1))):
        if s < 60: m[lab == i + 1] = False
    lab, n = ndi.label(~m)                                   # denizin içindeki minik kara lekeleri (tepe değilse) kapanır
    for i, s in enumerate(ndi.sum(~m, lab, range(1, n + 1))):
        if s < 25 and E[lab == i + 1].max() < 3: m[lab == i + 1] = True
    K[y] = m
# ---------- arazi ızgarası ----------
gx, gz = np.meshgrid(X0 + np.arange(NX) * STEP, Z0 + np.arange(NZ) * STEP); T = demAt(gx, gz).astype(np.float32)
pm = K[-1400][::2, ::2][:NZ, :NX]                                # bir zamanlar deniz olan ova
inside = ndi.distance_transform_edt(pm) * STEP; wgt = np.clip(inside / 160.0, 0, 1); wgt = wgt * wgt * (3 - 2 * wgt)
flat = cv2.GaussianBlur(np.minimum(T, 5.0), (0, 0), 5.0); flat = np.maximum(flat, 0.9)      # yol / havaalanı setleri ve gürültü silinir
T = T * (1 - wgt) + flat * wgt
T = np.where(~pm, np.maximum(T, 1.2), T)                        # hiç deniz olmamış yerler su seviyesinin üstünde kalsın
os.makedirs(OUT, exist_ok=True)
np.round(T * 10).astype('<i2').tofile(os.path.join(OUT, 'arazi.bin'))
# ---------- SDF (metre; kara +) → int8, sıfıra yakın ince: d = sgn * (q/127)^2 * 1200 ----------
sd = []
for y in YEARS:
    m = K[y]; d = ndi.distance_transform_edt(~m) * G - ndi.distance_transform_edt(m) * G; d = cv2.GaussianBlur(d.astype(np.float32), (0, 0), 1.2)[::2, ::2][:NZ, :NX]
    q = np.sign(d) * np.sqrt(np.minimum(np.abs(d), 1200.0) / 1200.0) * 127; sd.append(np.round(q).astype(np.int8))
np.stack(sd).tofile(os.path.join(OUT, 'kiyi.bin'))
# ---------- çizgi verisi ----------
def R(P): return [[round(float(x), 1), round(float(z), 1)] for x, z in P]
def inmap(P): return any(X0 < x < X1 and Z0 < z < Z1 for x, z in P)
S = json.load(open(os.path.join(HAM, 'surlar_ham.json'))); O = json.load(open(os.path.join(HAM, 'obb.json')))
out = {'meta': {'x0': X0, 'z0': Z0, 'step': STEP, 'nx': NX, 'nz': NZ, 'lat0': LAT0, 'lon0': LON0, 'kx': KX, 'kz': KZ}, 'kiyiYil': YEARS}
out['surHel'] = [l for l in S['yes']]                                                 # Hellenistik sur (Scherrer 2008 Şek. 2)
for w in ways:
    if w['t'].get('historic') == 'citywalls': out['surHelOSM'] = R(w['g'])
out['kaleDis'] = [R(w['g']) for w in ways if w['t'].get('barrier') == 'city_wall']       # Ayasuluk dış suru (OSM)
out['kaleIc'] = O['The Grand Fortress of Selçuk#186411898']['g']
out['kemer'] = [O[k]['c'] for k in O if k.startswith('adsiz') is False and False] 
out['kemerAyak'] = [R([[sum(p[0] for p in w['g']) / len(w['g']), sum(p[1] for p in w['g']) / len(w['g'])]])[0] for w in ways if w['t'].get('name') == 'aquaduct']
# bugün: binalar, yollar, demiryolu, akarsular
B = []
for w in ways:
    t = w['t']
    if 'building' in t and w['c'] and len(w['g']) >= 3 and 'historic' not in t and t['building'] not in ('ruins', 'roof', 'greenhouse') and inmap(w['g']):
        lv = t.get('building:levels'); h = float(lv) * 3.0 if lv and lv.replace('.', '').isdigit() else {'apartments': 13, 'hotel': 12, 'mosque': 9, 'house': 6.2, 'school': 10, 'hangar': 8, 'train_station': 7}.get(t['building'], 6.5)
        area = abs(sum(w['g'][i][0] * w['g'][(i + 1) % len(w['g'])][1] - w['g'][(i + 1) % len(w['g'])][0] * w['g'][i][1] for i in range(len(w['g'])))) / 2
        if area < 12: continue
        if area > 900 and not lv: h = max(h, 8.0)
        B.append([round(h, 1), 1 if t['building'] == 'mosque' or t.get('amenity') == 'place_of_worship' else 0] + [v for p in w['g'] for v in (round(p[0], 1), round(p[1], 1))])
out['bina'] = B
RD = {'trunk': 3, 'trunk_link': 2, 'primary': 3, 'secondary': 2, 'secondary_link': 2, 'tertiary': 2, 'residential': 1, 'living_street': 1, 'unclassified': 1, 'service': 0, 'pedestrian': 0}
out['yol'] = [[RD[w['t']['highway']]] + [v for p in w['g'] for v in (round(p[0]), round(p[1]))] for w in ways if w['t'].get('highway') in RD and RD[w['t']['highway']] > 0 and len(w['g']) > 1]
out['patika'] = [[v for p in w['g'] for v in (round(p[0], 1), round(p[1], 1))] for w in ways if w['t'].get('highway') in ('footway', 'pedestrian', 'path', 'steps') and len(w['g']) > 1 and all(600 < p[0] < 2600 and -700 < p[1] < 1500 for p in w['g'])]
out['ray'] = [[v for p in w['g'] for v in (round(p[0]), round(p[1]))] for w in ways if w['t'].get('railway') == 'rail' and len(w['g']) > 1 and 'tunnel' not in w['t']]
out['pist'] = [R(w['g']) for w in ways if w['t'].get('aeroway') == 'runway']
riv = [R(w['g']) for w in ways if w['t'].get('waterway') in ('river',) and len(w['g']) > 1]
riv += [R(m['g']) for r in rels if r['t'].get('waterway') == 'river' for m in r['m'] if len(m['g']) > 1]
out['nehir'] = riv
out['dere'] = [R(w['g']) for w in ways if w['t'].get('waterway') == 'stream' and len(w['g']) > 1 and sum(math.dist(w['g'][i], w['g'][i + 1]) for i in range(len(w['g']) - 1)) > 500]
out['obb'] = {k.split('#')[0] if not k.startswith('adsiz') else k: {kk: v[kk] for kk in ('c', 'L', 'W', 'a', 'g')} for k, v in O.items() if v['L'] > 5 and v['L'] < 900}
del out['kemer']
json.dump(out, open(os.path.join(OUT, 'harita.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
for f in ('arazi.bin', 'kiyi.bin', 'harita.json'): print(f, os.path.getsize(os.path.join(OUT, f)))
print('bina', len(B), 'yol', len(out['yol']), 'ray', len(out['ray']), 'nehir', len(out['nehir']), 'dere', len(out['dere']), 'kıyı yılları', YEARS)
np.savez_compressed(os.path.join(HAM, 'kiyi_mask.npz'), **{str(y): K[y] for y in YEARS})
