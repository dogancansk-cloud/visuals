#!/usr/bin/env python3
# İstanbul 3D v2 — haritayı kuzeye büyütme: Mecidiyeköy – Levent şeridi (z = -7900 … -3900 m, yani 41,0588° – 41,0949° K).
# north_prepare.py'nin çıktısından (north_raw.json.xz, dem_north.npz) YALNIZ yeni şeridi üretir; eski alanın dosyaları yeniden üretilmez.
#   kullanım: python3 north_build.py <ham_klasör> [veri_klasörü]
#   yazdıkları: terrain_n.bin, ground_n.jpg, ground_n_s.jpg, trees_n.bin, b_X_-1.bin, b_X_-2.bin, r_X_-1.bin, r_X_-2.bin
#               meta.json (north, regions, roadRegions, sea eklenir), labels.json (yeni adlar eklenir)
#               b_X_0.bin: eski kuzey kenarındaki 85 m'lik boş bandın binaları eklenir (aynı bina ikinci kez eklenmez)
# Yeniden çalıştırılabilir: kuzey dosyaları baştan yazılır, eski dosyalara eklenenler merkez noktasından tanınır.
# Bölge adlarında satır numarası eksi olur (b_3_-1.bin): bölge kökeni hâlâ meta.z0 = -3900 olduğu için eski araçların hiçbiri değişmez.
import json, lzma, sys, os, math, struct, collections
import numpy as np
from scipy import ndimage as ndi
from PIL import Image, ImageDraw, ImageFilter
from shapely.geometry import Polygon, box, LineString
from shapely.ops import unary_union, substring
import shapely
RAW = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__))
D = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); X0, Z0, STEP, REG, NX, W = meta['x0'], meta['z0'], meta['step'], meta['reg'], meta['nx'], meta['w']
LON0, LAT0, KX, KZ = 28.979, 41.0235, 84034.0, 110574.0
ZN = Z0 - 4000.0; DN = Z0 - ZN; NR = int(DN / STEP)              # yeni şerit: 160 satır (dikiş satırı eski arazinin 0. satırı)
R = json.loads(lzma.open(RAW + '/north_raw.json.xz').read()); RB, RP, RR, base, DIV = R['buildings'], R['parts'], R['roads'], R['base'], R['div']
Told = np.fromfile(D + '/terrain.bin', '<i2').reshape(meta['nz'], NX)
frac = lambda v: v - math.floor(v)
def rnd(i, k): return frac(math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453)
def poly(rings):
    r = rings[0]
    if len(r) < 6: return None
    try: p = Polygon([(r[i], r[i + 1]) for i in range(0, len(r), 2)], [[(h[i], h[i + 1]) for i in range(0, len(h), 2)] for h in rings[1:] if len(h) >= 6]).buffer(0)
    except Exception: return None
    return None if p.is_empty else p
def in_poly(x, z, P):
    c = False; j = len(P) - 1
    for i in range(len(P)):
        xi, zi = P[i]; xj, zj = P[j]
        if (zi > z) != (zj > z) and x < (xj - xi) * (z - zi) / (zj - zi) + xi: c = not c
        j = i
    return c
area = box(X0, ZN, X0 + W, Z0)

# ---------- binalar 1: yükseklikler (araziden önce; yüksek / büyük yapıların altındaki yükseklik modeli düzeltilecek) ----------
def fl2h(fl):                          # kat -> metre: alçak yapıda 3,1 m/kat, kulelerde (20+ kat) 3,6 m/kat (İstanbul'un bilinen kulelerinin ortalaması)
    lo, hi = fl * 3.1 + 1.0, fl * 3.6 + 3.0; t = min(1.0, max(0.0, (fl - 12) / 8)); return lo * (1 - t) + hi * t
def geom(r):
    xs = np.array(r[0::2], float); zs = np.array(r[1::2], float); a = 0.5 * abs(np.dot(xs, np.roll(zs, -1)) - np.dot(zs, np.roll(xs, -1))); return xs, zs, a
parts_of = collections.defaultdict(list)
for p in RP: parts_of[p[5]].append(p)
SMALL = ('shed', 'garage', 'garages', 'hut', 'kiosk', 'carport', 'roof', 'toilets', 'service', 'bicycle_parking', 'guardhouse')
MANUAL = [(2571, -6373, 225.0)]      # veride yüksekliği olmayan kule: Tower 205 (225 m). Sapphire elle modellendi (src/kuzey.js); bu aracın ardından yapi_patch.py çalıştırılır
NAMED = {'Çiftçi Towers': 194.0, 'Assembly Ferko Signature': 120.0}       # adıyla bilinen yükseklikler (Vikipedi: İstanbul'un en yüksek binaları listesi)
PARTH = {'Trump Alışveriş Merkezi': {39: 155.0, 37: 145.0}, 'TAT Towers': {32: 146.0}, 'ÖzdilekPark İstanbul': {35: 156.0}, '@2635,-6802': {39: 136.0, 34: 118.0}}   # parçalı yapılarda kule yüksekliği (kat sayısına göre); son satır Sabancı Center
DROP = [(6479, -6774)]                                     # Rumeli Hisarı: veride sur çevresi tek "bina" (16 400 m²); blok gibi durmasın diye alınmaz
recs = []; st = collections.Counter(); KH = collections.defaultdict(list)
def own_height(b, a):
    h, fl, g, cls = b[1], b[2], b[8], b[4]; src = 0
    if h and fl and h / fl > 6: h = None                    # ör. 35 kat için 275 m: yükseklik yerine rakım yazılmış
    if h: src = 1
    elif fl: h = fl2h(fl); src = 1
    elif g and g >= 2.5: h = 1.3 * g + 1.0 + max(0.0, g - 25) * 0.4; src = 3      # GBA, OSM yükseklikleriyle karşılaştırılıp ölçeklendi (805 bina: ortanca oran 1,3)
    if cls == 'roof': h = min(h or 5.0, 6.0); src = 1
    elif not src and cls in SMALL: h = 3.5; src = 1
    if src == 3 and a >= 6000: h = min(h, 32.0)             # AVM / hal gibi geniş yapılar: kule yüksekliği ortalamaya karışmış olabilir
    if a >= 15000 and h: h = min(h, 45.0)
    return h, src
for i, b in enumerate(RB):
    xs, zs, a = geom(b[0]); n = len(xs)
    if n < 3: continue
    if a < 14: st['küçük'] += 1; continue
    cx, cz = xs.mean(), zs.mean()
    if not (X0 + 5 < cx < X0 + W - 5 and ZN + 5 < cz): st['dışarıda'] += 1; continue
    if b[6] and cz > Z0 + 5: st['eski haritada var'] += 1; continue
    if any(abs(cx - x) < 30 and abs(cz - z) < 30 for x, z in DROP): st['atılan'] += 1; continue
    h, src = own_height(b, a); P = parts_of.get(i)
    if P:
        pa = sum(geom(p[0])[2] for p in P)
        if pa >= 0.7 * a: st['parçalı (dış çizgi atlandı)'] += 1
        else:
            if not src or b[1]: h = min(h or 15.0, 18.0)   # parçaları yalnız kuleleri gösteren yapı: dış çizgi alçak taban olur
            recs.append(dict(xs=xs, zs=zs, a=a, cx=cx, cz=cz, h=h, src=1, minh=0.0, part=True)); st['parçalı (taban)'] += 1
        pov = PARTH.get(b[5]) or next((v for k, v in PARTH.items() if k[0] == '@' and abs(cx - float(k[1:].split(',')[0])) < 30 and abs(cz - float(k[1:].split(',')[1])) < 30), {})
        Q = []; badh = [p[1] for p in P if p[1] and p[3] and p[1] / p[3] > 6]; sib = max([fl2h(p[3]) for p in P if p[3]] or [0])
        for p in P:
            pxs, pzs, pa1 = geom(p[0])
            if pa1 < 14 or len(pxs) < 3: continue
            ph, pmh, pfl, pmf = p[1], p[2], p[3], p[4]
            if ph and pfl and ph / pfl > 6: ph = None
            if ph and not pfl and badh and ph >= min(badh) - 15: ph = sib + 3.0      # aynı yapının diğer parçalarında yükseklik yerine rakım yazılmış: bu parça (kule tacı) kat hesabına oturtulur
            if not ph and pfl: ph = fl2h(pfl)
            ph = pov.get(pfl, ph)
            if not ph: ph = min(h or 15.0, 18.0)
            if not pmh and pmf: pmh = pmf * (ph / pfl if pfl else 3.4)
            pmh = float(pmh or 0.0)
            if ph - pmh < 2.5: pmh = max(0.0, ph - 3.0)
            Q.append(dict(xs=pxs, zs=pzs, a=pa1, cx=pxs.mean(), cz=pzs.mean(), h=float(ph), src=1, minh=pmh, part=True))
        Q.sort(key=lambda q: q['minh'])
        for k, q in enumerate(Q):       # altında taşıyan parça yoksa havada kalmasın: yere indirilir
            if q['minh'] > 0 and not any(o['minh'] < q['minh'] and o['h'] >= q['minh'] - 1.5 and shapely.contains_xy(Polygon(list(zip(o['xs'], o['zs']))).buffer(1.0), q['cx'], q['cz']) for o in Q[:k]):
                q['minh'] = 0.0
        recs += Q; st['parça'] += len(Q); continue
    if b[5] in NAMED: h, src = NAMED[b[5]], 1; st['elle'] += 1
    for mx, mz, mh in MANUAL:
        if abs(cx - mx) < 9 and abs(cz - mz) < 9 and 600 < a < 3000: h, src = mh, 1; st['elle'] += 1
    if src and h < 70: KH[(int(cx // 300), int(cz // 300))].append(h)
    recs.append(dict(xs=xs, zs=zs, a=a, cx=cx, cz=cz, h=h, src=src, minh=0.0, part=False, cls=b[4])); st['kaynak%d' % src] += 1
def med(v): v = sorted(v); return v[len(v) // 2]
for i, rc in enumerate(recs):
    if not rc['src']:
        loc = []
        for dx in (-1, 0, 1):
            for dz in (-1, 0, 1): loc += KH.get((int(rc['cx'] // 300) + dx, int(rc['cz'] // 300) + dz), [])
        b = med(loc) if len(loc) >= 10 else 11.5
        if rc['a'] < 45: b = min(b, 6.5)
        elif rc['a'] > 1800: b = min(b, 10.5)
        rc['h'] = b * (0.78 + 0.44 * frac(math.sin(i * 12.9898) * 43758.5453))
    rc['h'] = float(max(3.0, min(rc['h'], 270.0)))
print('binalar', len(recs), dict(st)); hs = np.array([r['h'] for r in recs]); print('  yükseklik: ortanca %.1f, %%90 %.1f, 60 m üstü %d, 100 m üstü %d, en yüksek %.0f' % (np.median(hs), np.percentile(hs, 90), (hs > 60).sum(), (hs > 100).sum(), hs.max()))

# ---------- kara / deniz ----------
land = unary_union([p for k, r in base['land'] if k in ('land/land', 'land/islet') for p in [poly(r)] if p is not None]).buffer(0)
land = land.buffer(0.5).buffer(-0.5)
outer = box(X0 - 250, ZN - 250, X0 + W + 250, Z0 - 240); seaN = outer.difference(land)          # eski deniz çokgeni z = -4150'ye kadar geliyor; 10 m bindirilir
# harita kenarının dışında kalan dar kıyı şeridi (ör. Rumelihisarı önü, 60 m): arazi orada çizilmediği için boşluk görünmesin, deniz kenara kadar gelir
seaN = unary_union([seaN, outer.difference(area).intersection(seaN.buffer(120))]).buffer(0).simplify(1.2)
seas = [g for g in (seaN.geoms if seaN.geom_type == 'MultiPolygon' else [seaN]) if g.area > 400]
print('kara km²', round(land.intersection(area).area / 1e6, 2), 'deniz çokgeni', len(seas))
PX = 5.0; ZM = -3400.0; MW, MH = int(W / PX), int((ZM - ZN) / PX)
def raster(geoms, scale, w, h, z0=ZN, val=1, img=None):
    img = img or Image.new('L', (w, h), 0); d = ImageDraw.Draw(img)
    for g in geoms:
        for p in (g.geoms if hasattr(g, 'geoms') else [g]):
            if p.geom_type != 'Polygon': continue
            d.polygon([((x - X0) / scale, (z - z0) / scale) for x, z in p.exterior.coords], fill=val)
            for i in p.interiors: d.polygon([((x - X0) / scale, (z - z0) / scale) for x, z in i.coords], fill=0)
    return img
landm = np.array(raster([land], PX, MW, MH)) > 0

# ---------- arazi ----------
dem = np.load(RAW + '/dem_north.npz'); Hraw = dem['h'].astype(np.float32) / 10; lt, ll, dd = float(dem['lat_top']), float(dem['lon_left']), float(dem['d'])
# Yükseklik modeli yüzey modelidir (binalar dahil): kulelerin ve geniş yapıların altında tepe oluşur. O hücreler çevreden doldurulur.
rr, cc = np.mgrid[0:Hraw.shape[0], 0:Hraw.shape[1]]; PXx = (ll + (cc + 0.5) * dd - LON0) * KX; PXz = -(lt - (rr + 0.5) * dd - LAT0) * KZ
Mk = np.zeros(Hraw.shape, bool); nbig = 0
for rc in recs:
    if (rc['a'] >= 2000 or rc['h'] >= 30) and rc['cz'] < Z0 - 150:
        g = Polygon(list(zip(rc['xs'], rc['zs']))).buffer(38); x0, z0, x1, z1 = g.bounds
        c0, c1 = int((LON0 + x0 / KX - ll) / dd) - 1, int((LON0 + x1 / KX - ll) / dd) + 2; r0, r1 = int((lt - (LAT0 - z0 / KZ)) / dd) - 1, int((lt - (LAT0 - z1 / KZ)) / dd) + 2
        r0, r1 = max(0, min(r0, r1)), min(Hraw.shape[0], max(r0, r1)); c0, c1 = max(0, c0), min(Hraw.shape[1], c1)
        if r1 <= r0 or c1 <= c0: continue
        Mk[r0:r1, c0:c1] |= shapely.contains_xy(g, PXx[r0:r1, c0:c1], PXz[r0:r1, c0:c1]); nbig += 1
def process(Hin, fill):
    H = Hin.copy()
    if fill:
        idx = ndi.distance_transform_edt(Mk, return_distances=False, return_indices=True); H = H[tuple(idx)]
        ring = ndi.binary_dilation(Mk, iterations=2) & ~Mk; lowv = ndi.minimum_filter(np.where(ring, H, 1e9), size=7)      # çevre halkasının alçak değerinden başla
        H[Mk] = np.minimum(H[Mk], np.where(lowv[Mk] < 1e8, lowv[Mk], H[Mk]))
        for _ in range(300):
            B = (np.roll(H, 1, 0) + np.roll(H, -1, 0) + np.roll(H, 1, 1) + np.roll(H, -1, 1)) / 4; H[Mk] = B[Mk]
    H = ndi.gaussian_filter(ndi.minimum_filter(H, size=3), 1.6)        # eski alanla aynı süzgeç
    gx = X0 + np.arange(NX) * STEP; gz = ZN + np.arange(NR + 1) * STEP; GX, GZ = np.meshgrid(gx, gz)
    T = ndi.map_coordinates(H, [(lt - (LAT0 - GZ / KZ)) / dd - 0.5, ((LON0 + GX / KX) - ll) / dd - 0.5], order=1, mode='nearest')
    wat = ~landm; near = ndi.binary_dilation(wat, iterations=int(32 / PX))
    ix = np.clip(((GX - X0) / PX).astype(int), 0, MW - 1); iz = np.clip(((GZ - ZN) / PX).astype(int), 0, MH - 1)
    vw = wat[iz, ix]; vn = near[iz, ix]; vd = (ndi.distance_transform_edt(~near) * PX)[iz, ix]
    T = np.maximum(T, 1.2); T = np.minimum(T, 0.6 + vd * 0.16 + np.maximum(0, T - 0.6) * np.clip(vd / 220, 0, 1))
    T[vn] = 0.6; T[vw] = -3.0
    return np.round(T * 10).astype(np.int32)
Tplain = process(Hraw, False); Tc = process(Hraw, True)
dseam = Tplain[NR] - Told[0]; print('dikiş satırı (z=%d): eski araziyle fark dm — en çok %d, sıfır olmayan %d / %d; doldurulan yapı altı %d (%d hücre), en büyük indirme %.1f m' % (Z0, np.abs(dseam).max(), (dseam != 0).sum(), NX, nbig, Mk.sum(), (Tplain - Tc).max() / 10))
ok = (Told[0] >= 6) & (Tc[NR] >= 6); delta = np.where(ok, Told[0] - Tc[NR], 0).astype(float); BL = 10
for k in range(1, BL + 1):
    j = NR - k; landrow = Tc[j] >= 6; Tc[j] = np.where(landrow, np.maximum(6, np.round(Tc[j] + delta * (1 - k / (BL + 1)))), Tc[j])
Tn = Tc[:NR].astype(np.int16); open(D + '/terrain_n.bin', 'wb').write(Tn.tobytes())
T = np.vstack([Tn, Told]); NZT = T.shape[0]                     # birleşik ızgara: köken ZN
def ground(x, z):
    fx = (np.asarray(x) - X0) / STEP; fz = (np.asarray(z) - ZN) / STEP
    i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NZT - 2); u = np.clip(fx - i, 0, 1); v = np.clip(fz - j, 0, 1)
    a = T[j, i] / 10; b = T[j, i + 1] / 10; c = T[j + 1, i] / 10; d = T[j + 1, i + 1] / 10
    return np.where(u + v <= 1, a + (b - a) * u + (c - a) * v, d + (c - d) * (1 - u) + (b - d) * (1 - v))
print('arazi', Tn.shape, 'en yüksek %.0f m, su hücresi %d' % (Tn.max() / 10, (Tn < 0).sum()))

# ---------- zemin dokusu ----------
TW, TH = 4096, 1280; sx = W / TW
COL = {'land': (205, 180, 142), 'sea': (150, 182, 170), 'park': (176, 190, 84), 'grass': (190, 192, 104), 'forest': (150, 170, 78), 'cem': (170, 180, 110), 'plaza': (214, 198, 168), 'sand': (222, 206, 160), 'pitch': (160, 186, 96)}
img = Image.new('RGB', (TW, TH), COL['sea']); dr = ImageDraw.Draw(img)
def fill(g, c):
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.geom_type != 'Polygon': continue
        dr.polygon([((x - X0) / sx, (z - ZN) / sx) for x, z in p.exterior.coords], fill=c)
        for i in p.interiors: dr.polygon([((x - X0) / sx, (z - ZN) / sx) for x, z in i.coords], fill=COL['land'])
fill(land, COL['land'])
GK = {'park/park': 'park', 'park/dog_park': 'park', 'horticulture/garden': 'park', 'managed/grass': 'grass', 'cemetery/cemetery': 'cem', 'cemetery/grave_yard': 'cem', 'recreation/playground': 'park', 'recreation/pitch': 'pitch',
      'forest/forest': 'forest', 'forest/wood': 'forest', 'grass/grassland': 'grass', 'grass/grass': 'grass', 'shrub/scrub': 'grass', 'shrub/heath': 'grass', 'agriculture/meadow': 'grass', 'sand/sand': 'sand', 'pedestrian/pedestrian': 'plaza', 'pedestrian/plaza': 'plaza'}
greens = []; ext = box(X0, ZN, X0 + W, Z0 + 40)
for src in ('land', 'land_use'):
    for k, r in base[src]:
        if k in GK:
            p = poly(r)
            if p is None or not p.intersects(ext) or p.area < 60: continue
            p = p.intersection(land).intersection(ext)
            if p.is_empty: continue
            fill(p, COL[GK[k]])
            if GK[k] in ('park', 'forest', 'cem'): greens.append((GK[k], p))
img = img.filter(ImageFilter.GaussianBlur(0.8))
img.save(D + '/ground_n.jpg', quality=88); img.resize((TW // 2, TH // 2), Image.LANCZOS).save(D + '/ground_n_s.jpg', quality=86)

# ---------- yollar ----------
CLS = {'motorway': (0, 15), 'trunk': (0, 14), 'primary': (0, 11), 'secondary': (0, 9), 'tertiary': (1, 7.5), 'residential': (1, 5.5), 'unclassified': (1, 5.5), 'living_street': (1, 4.5), 'service': (2, 3.4), 'pedestrian': (3, 4.5), 'footway': (3, 2.2), 'steps': (3, 2.2)}
clipR = box(X0, ZN, X0 + W, 1e6); rreg = collections.defaultdict(list); nr = 0; rst = collections.Counter(); road_lines = []
def keep_intervals(cuts):
    cuts = sorted((max(0.0, float(a)), min(1.0, float(b))) for a, b in cuts); out = []; t = 0.0
    for a, b in cuts:
        if a > t: out.append((t, a))
        t = max(t, b)
    if t < 1: out.append((t, 1.0))
    return out
for cl, fl, dup, flg, name in RR:
    if cl not in CLS: continue
    if 'x' in flg or 'i' in flg: rst['yapım / iç mekân'] += 1; continue
    pts = [(fl[i], fl[i + 1]) for i in range(0, len(fl), 2)]; line = LineString(pts)
    if line.length < 2 or (cl in ('footway', 'steps') and line.length < 25): continue
    cx = sum(p[0] for p in pts) / len(pts); cz = sum(p[1] for p in pts) / len(pts)
    if dup and X0 < cx < X0 + W and cz > Z0: rst['eski haritada var'] += 1; continue
    k, w = CLS[cl]
    for a, b in keep_intervals(flg.get('t', [])):                       # tünel kesimleri çizilmez (eski alandaki kuralla aynı)
        if (b - a) * line.length < 3: continue
        seg = line if (a, b) == (0.0, 1.0) else substring(line, a, b, normalized=True)
        g = seg.intersection(clipR)
        for part in (g.geoms if hasattr(g, 'geoms') else [g]):
            if part.geom_type != 'LineString' or part.length < 2: continue
            c = list(part.coords)
            # uzun çizgiler bölünür: bölge dosyasındaki koordinat aralığına (5 km) ve 255 nokta sınırına sığsın
            chunk = [c[0]]; L = 0.0; pieces = []
            for p, q in zip(c, c[1:]):
                L += math.hypot(q[0] - p[0], q[1] - p[1]); chunk.append(q)
                if L > 1200 or len(chunk) >= 250: pieces.append(chunk); chunk = [q]; L = 0.0
            if len(chunk) > 1: pieces.append(chunk)
            for pc in pieces:
                a2 = np.array(pc); pcx, pcz = a2[:, 0].mean(), a2[:, 1].mean()
                rx = int(min(6, max(0, (pcx - X0) // REG))); rz = int(min(-1, max(-2, (pcz - Z0) // REG))); ox, oz = X0 + rx * REG - 1000, Z0 + rz * REG - 1000
                q = np.clip(np.round((a2 - [ox, oz]) / 0.08), 0, 65535).astype(np.uint16)
                rreg[(rx, rz)].append(struct.pack('<BBB', k, int(w * 10), len(pc)) + q.tobytes()); nr += 1; rst[cl] += 1; road_lines.append((a2, w))
for (rx, rz), L in rreg.items(): open(D + '/r_%d_%d.bin' % (rx, rz), 'wb').write(struct.pack('<I', len(L)) + b''.join(L))
print('yollar', nr, dict(rst))

# ---------- binalar 2: kayıtlar ----------
CBD = [(700, -3900), (2000, -3900), (3400, -4600), (3300, -5600), (3100, -6700), (2700, -7400), (2000, -7300), (2100, -6200), (1900, -5400), (900, -5200), (500, -4600)]     # Şişli – Mecidiyeköy – Zincirlikuyu – Levent iş aksı
GREY = [7, 8, 9, 10, 11, 12, 13, 14]
def qc(v, o): return (o + np.round((v - o) / 0.04) * 0.04).astype(np.float32).astype(np.float64)
regs = collections.defaultdict(list); bst = collections.Counter(); foot = []
for i, rc in enumerate(recs):
    xs, zs, a, h = rc['xs'], rc['zs'], rc['a'], rc['h']
    if len(xs) > 60:
        p = Polygon(list(zip(xs, zs))).simplify(0.8)
        if p.geom_type == 'Polygon' and len(p.exterior.coords) > 3: c = np.array(p.exterior.coords[:-1]); xs, zs = c[:, 0], c[:, 1]
        if len(xs) > 250: bst['çok köşeli (atlandı)'] += 1; continue
    n = len(xs); cx = qc(xs, X0 - 200).mean(); cz = qc(zs, Z0 - 200).mean()     # işçinin hesapladığı merkez: parça (500 m) ve bölge ataması buna göre
    if min(abs(frac((cx - X0) / REG) - 0.5), abs(frac((cz - Z0) / REG) - 0.5)) > 0.49999: bst['sınırda (atlandı)'] += 1; continue
    g = ground(xs, zs); base_y = float(g.min()); top = float(g.max()) - base_y
    big = a >= 1100 or h >= 34; cbd = in_poly(cx, cz, CBD); roof = 0
    if not big and not rc['part']:
        pitched = 1 if n == 4 else (2 if n <= 10 else 0)
        pflat = 0.85 if cbd else 0.6 if h >= 19 else 0.25 if h >= 13 else 0.0      # yüksek apartman ve iş hanları çoğunlukla düz çatılı
        roof = 0 if rnd(i, 11) < pflat else pitched
    if big or rc['part']: wall = int(rnd(i, 3) * 9); rcol = 7 + int(rnd(i, 5) * 4)
    elif roof == 0: wall = 9 + int(rnd(i, 3) * 9) if rnd(i, 13) < 0.45 else int(rnd(i, 3) * 9); rcol = GREY[int(rnd(i, 5) * 8)]
    else: wall = int(rnd(i, 3) * 9); k = rnd(i, 5); rcol = 6 if k > 0.93 else int(k / 0.93 * 6)
    mh = rc['minh']; hh = h + top - mh if mh > 0 else h + top
    rx = int((cx - X0) // REG); rz = int((cz - Z0) // REG); ox = X0 + rx * REG - 200; oz = Z0 + rz * REG - 200
    q = lambda v, o: np.clip(np.round((v - o) / 0.04), 0, 65535).astype(np.uint16)
    flags = roof | (8 if a < 70 else 0) | (int(rnd(i, 9) * 8) << 4)
    regs[(rx, rz)].append((round(float(cx), 1), round(float(cz), 1), struct.pack('<BBBBHh', n, flags, wall, rcol, int(round(hh * 10)), int(round((base_y + mh) * 10))) + np.column_stack([q(xs, ox), q(zs, oz)]).tobytes()))
    bst['düz' if roof == 0 else 'kırma' if roof == 1 else 'çekme'] += 1; foot.append((xs, zs))
tot = 0; nnew = 0; nseam = 0
for (rx, rz), L in sorted(regs.items()):
    fn = D + '/b_%d_%d.bin' % (rx, rz)
    if rz < 0: d = struct.pack('<I', len(L)) + b''.join(r[2] for r in L); open(fn, 'wb').write(d); tot += len(d); nnew += len(L); continue
    # eski bölge (kuzey kenarındaki boş bant): olmayan binalar sona eklenir
    dd0 = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd0, 0)[0]; o = 4; have = set(); ox = X0 + rx * REG - 200; oz = Z0 + rz * REG - 200
    for _ in range(cnt):
        nv = dd0[o]; qq = np.frombuffer(dd0, '<u2', nv * 2, o + 8).reshape(-1, 2) * 0.04; have.add((round(float((ox + qq[:, 0]).astype(np.float32).astype(np.float64).mean()), 1), round(float((oz + qq[:, 1]).astype(np.float32).astype(np.float64).mean()), 1))); o += 8 + nv * 4
    add = [r[2] for r in L if not any((r[0] + dx, r[1] + dz) in have for dx in (0, 0.1, -0.1) for dz in (0, 0.1, -0.1)) and not any((round(r[0] + dx, 1), round(r[1] + dz, 1)) in have for dx in (0, 0.1, -0.1) for dz in (0, 0.1, -0.1))]
    if add: open(fn, 'wb').write(struct.pack('<I', cnt + len(add)) + dd0[4:] + b''.join(add))
    nseam += len(add)
print('bina kayıtları: kuzey %d (%d KB), eski kuzey kenarına eklenen %d' % (nnew, tot // 1024, nseam), dict(bst))

# ---------- ağaçlar ----------
PT = 2.0; MWt, MHt = int(W / PT), int(DN / PT); occ = Image.new('L', (MWt, MHt), 0); od = ImageDraw.Draw(occ)
for xs, zs in foot: od.polygon([((x - X0) / PT, (z - ZN) / PT) for x, z in zip(xs, zs)], fill=1)
for a2, w in road_lines: od.line([((x - X0) / PT, (z - ZN) / PT) for x, z in a2], fill=1, width=max(1, int(round((w + 2) / PT))))
occ = np.array(occ) > 0
rng = np.random.default_rng(11); trees = []
for kind, p in greens:
    p = p.intersection(area)
    if p.is_empty: continue
    n = int(min(400, p.area * {'park': 1 / 380, 'forest': 1 / 140, 'cem': 1 / 260}[kind])); x0, z0, x1, z1 = p.bounds
    if n < 1: continue
    xs = rng.uniform(x0, x1, n * 3); zs = rng.uniform(z0, z1, n * 3); okm = shapely.contains_xy(p, xs, zs)
    trees += list(zip(xs[okm], zs[okm]))[:n]
tr = np.array([t for t in trees if X0 + 2 < t[0] < X0 + W - 2 and ZN + 2 < t[1] < Z0 - 1], np.float64)
tr = tr[~occ[np.clip(((tr[:, 1] - ZN) / PT).astype(int), 0, MHt - 1), np.clip(((tr[:, 0] - X0) / PT).astype(int), 0, MWt - 1)]]
ty = ground(tr[:, 0], tr[:, 1]); tr = tr[ty > 0.5]; ty = ty[ty > 0.5]
grp = (np.floor((tr[:, 0] - X0) / REG).astype(int)) * 10 + np.floor((tr[:, 1] - ZN) / REG).astype(int); order = np.argsort(grp, kind='stable')
tr, ty, grp = tr[order], ty[order], grp[order]
ta = np.column_stack([tr[:, 0], ty, tr[:, 1], rng.uniform(0.8, 1.35, len(tr))]).astype(np.float32); open(D + '/trees_n.bin', 'wb').write(ta.tobytes())
tgroups = [int(c) for c in np.unique(grp, return_counts=True)[1]]
print('ağaçlar', len(ta), 'grup', len(tgroups))

# ---------- adlar ----------
LAB = [['Şişli', 600, -4300, 1], ['Mecidiyeköy', 1420, -4900, 1], ['Gayrettepe', 2285, -4282, 1], ['Zincirlikuyu', 2760, -4900, 1], ['Levent', 2950, -6250, 1], ['Etiler', 4500, -6500, 1], ['Bebek', 5459, -6139, 1],
       ['Arnavutköy', 5399, -4836, 1], ['Kuruçeşme', 4667, -4298, 1], ['Ulus', 4040, -4552, 1], ['Kağıthane', -503, -6381, 1], ['Çağlayan', 83, -5653, 1], ['Gültepe', 1337, -6358, 1], ['Alibeyköy', -2697, -5946, 1],
       ['Gaziosmanpaşa', -5500, -4300, 1], ['Okmeydanı', -763, -4299, 1], ['Rumelihisarı', 6250, -7150, 1],
       ['Zorlu Center', 3183, -4764, 0], ['İstanbul Sapphire', 2265, -6797, 0], ['İş Kuleleri', 2788, -6534, 0], ['Cevahir AVM', 1175, -4343, 0], ['Akmerkez', 4024, -5908, 0], ['İstanbul Adalet Sarayı', 115, -5027, 0],
       ['Trump Towers', 1125, -4936, 0], ['Perpa', -755, -4100, 0], ['santralistanbul', -2760, -4900, 0], ['Boğaziçi Üniversitesi', 5950, -6850, 0], ['Sabancı Center', 2635, -6802, 0], ['Kuleli Askerî Lisesi', 6349, -3860, 0]]
labs = json.load(open(D + '/labels.json')); have = {l[0] for l in labs}; nl = 0
for l in LAB:
    if l[0] not in have: labs.append(l); nl += 1
json.dump(labs, open(D + '/labels.json', 'w'), ensure_ascii=False, separators=(',', ':'))

# ---------- meta ----------
def ring(c): return [round(v, 1) for xy in list(c)[:-1] for v in xy]
# ilk deniz çokgenleri (ilk 2 tanesi güneydeki eski harita) raw-altyapi/deniz0.json.xz'de durur; meta.sea'yı kiyi_patch.py oradan yeniden kurar
sea0 = 2; DZ0 = os.path.join(HERE, '..', 'raw-altyapi', 'deniz0.json.xz'); meta['sea'] = json.loads(lzma.open(DZ0).read())[:sea0] + [[ring(g.exterior.coords)] + [ring(i.coords) for i in g.interiors if Polygon(i).area > 60] for g in seas]
open(DZ0, 'wb').write(lzma.compress(json.dumps(meta['sea'], separators=(',', ':')).encode(), preset=9)); meta.pop('seaMesh', None); meta.pop('ek', None)      # sonra kiyi_patch.py çalıştırılmalı
nk = lambda keys: sorted(k for k in keys if '-' not in k)
meta['regions'] = nk(meta['regions']) + sorted('%d_%d' % k for k in regs if k[1] < 0)
meta['roadRegions'] = nk(meta['roadRegions']) + sorted('%d_%d' % k for k in rreg)
meta['north'] = {'z0': ZN, 'd': DN, 'nz': NR, 'tex': [TW, TH], 'trees': tgroups, 'buildings': nnew}
if 'GlobalBuildingAtlas' in meta.get('credits', '') and 'building_part' not in meta['credits']: pass
json.dump(meta, open(D + '/meta.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('adlar +%d, bölgeler %d, yol bölgeleri %d' % (nl, len(meta['regions']), len(meta['roadRegions'])))
print('boyutlar KB', {f: os.path.getsize(D + '/' + f) // 1024 for f in ['terrain_n.bin', 'ground_n.jpg', 'ground_n_s.jpg', 'trees_n.bin', 'meta.json']})
