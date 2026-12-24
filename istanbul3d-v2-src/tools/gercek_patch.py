#!/usr/bin/env python3
# Gerçekçi görünümün veri tarafı — yinelenebilir (ikinci çalıştırmada dosyalar değişmez).
#   1) Zemin sınıfları: zemin_sinif.png / zemin_sinif_n.png (0 kara, 1 deniz, 2 park, 3 çim, 4 orman, 5 mezarlık, 6 meydan, 7 kum, 8 saha).
#      İlk çalıştırmada eski (canlı renkli) zemin dokusunun renklerinden çıkarılır ve depoda saklanır; sonra hep bu dosyalar okunur.
#      north_build.py yeniden çalıştırılırsa ground_n.jpg eski renklerle yeniden üretilir:  python3 gercek_patch.py --sinif-kuzey  ile kuzey sınıfları yenilenir.
#   2) Zemin dokuları (ground.jpg, ground_s.jpg, ground_n.jpg, ground_n_s.jpg): doğal renkler; kara, binaların sık olduğu yerde gri (kaldırım, avlu),
#      boş yerde toprak / kuru ot, kullanımı bilinen yerde ona göre (raw-altyapi/zemin.json.xz: otopark, liman, demiryolu, askerî alan, bahçeli konut, okul …),
#      kıyıya 28–62 m kala taş / beton kaplama; ince doku ve leke; binaların dibinde hafif koyuluk (ortam gölgesi). Kıyı kiyi_patch.py'nin tam çizgisinden alınır.
#   3) Deniz dokusu (sea_d.png): her deniz pikseli için kıyıya uzaklık (0–255 m; 6,25 m/piksel) — kıyıda açık renk ve köpük için.
#   4) Bina paleti (meta.json): çatı ve duvar renkleri doğal tonlara çekilir.
import json, struct, os, sys, lzma, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); X0, Z0, REG, W, DEP = meta['x0'], meta['z0'], meta['reg'], meta['w'], meta['d']; ZN, DN = meta['north']['z0'], meta['north']['d']
PARTS = [('ground.jpg', 'ground_s.jpg', 'zemin_sinif.png', Z0, DEP), ('ground_n.jpg', 'ground_n_s.jpg', 'zemin_sinif_n.png', ZN, DN)]
OLD = np.array([(205, 180, 142), (150, 182, 170), (176, 190, 84), (190, 192, 104), (150, 170, 78), (170, 180, 110), (214, 198, 168), (222, 206, 160), (160, 186, 96)], np.float32)   # eski doku renkleri
def classify(f):
    a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32); lab = np.empty(a.shape[:2], np.uint8)
    for r in range(0, a.shape[0], 256): lab[r:r + 256] = ((a[r:r + 256, :, None, :] - OLD) ** 2).sum(-1).argmin(-1)
    p = ndi.binary_opening(lab == 8, iterations=2); lab[(lab == 8) & ~p] = 2                     # bulanık sınırlarda saha rengine kayan ince şeritler
    best = np.zeros(lab.shape, np.float32); out = lab.copy()                                     # 3×3 çoğunluk: tek piksellik sınır şeritleri temizlenir
    for c in range(9):
        n = ndi.uniform_filter((lab == c).astype(np.float32), 3); m = n > best + 1e-6; out[m] = c; best[m] = n[m]
    return out
for tex, small, cf, z0, dep in PARTS:
    p = os.path.join(HERE, cf)
    if not os.path.exists(p) or (cf.endswith('_n.png') and '--sinif-kuzey' in sys.argv):
        im = Image.fromarray(classify(D + '/' + tex), 'P'); im.putpalette([int(v) for c in OLD for v in c] + [0] * (768 - 27)); im.save(p, optimize=True); print('sınıf dosyası üretildi:', cf, os.path.getsize(p) // 1024, 'KB')

# ---------- binalar (ortam gölgesi ve "şehir içi mi" ölçüsü için) ----------
bl = []
for rk in meta['regions']:
    rx, rz = map(int, rk.split('_')); bx, bz = X0 + rx * REG - 200, Z0 + rz * REG - 200; dd = open(D + '/b_%s.bin' % rk, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4
    for _ in range(cnt): n = dd[o]; q = np.frombuffer(dd, '<u2', n * 2, o + 8).reshape(-1, 2) * 0.04; o += 8 + n * 4; bl.append(np.column_stack([bx + q[:, 0], bz + q[:, 1]]))
def cover(z0, dep, w, h, ss=2):                                  # bina örtüsü: piksel başına 0–1
    im = Image.new('L', (w * ss, h * ss), 0); d = ImageDraw.Draw(im); kx, kz = w * ss / W, h * ss / dep
    for p in bl:
        if p[:, 1].max() < z0 or p[:, 1].min() > z0 + dep: continue
        d.polygon([((x - X0) * kx, (z - z0) * kz) for x, z in p], fill=255)
    return np.asarray(im.resize((w, h), Image.BOX), np.float32) / 255
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

# ---------- zemin dokuları ----------
PAL = np.array([(150, 146, 140), (58, 96, 104), (102, 126, 74), (124, 140, 84), (72, 100, 58), (100, 118, 84), (179, 174, 165), (206, 193, 158), (90, 138, 72)], np.float32)   # doğal renkler (sınıf sırasıyla); 0 = şehir içi kara
OPEN = np.array((143, 139, 110), np.float32)                     # boş kara: toprak, kuru ot
KIYI = np.array((163, 160, 153), np.float32)                     # rıhtım ve kıyı boyu: taş / beton kaplama
VEG = np.array([0, 0, 1, 1, 1, 1, 0, 0, 1], bool); ch = 0
# "kara" sınıfının içindeki kullanımlar (raw-altyapi/zemin.json.xz: OSM / Overture alanları). Sıra önemli: sonraki öncekinin üstüne yazar. (renk, bitki payı, anahtarlar)
ALAN = [((128, 131, 98), .55, ('residential/residential',)), ((130, 136, 96), .8, ('military/military', 'military/military_school', 'agriculture/meadow', 'agriculture/farmland', 'entertainment/theme_park')),
        ((156, 153, 146), 0, ('developed/commercial', 'developed/retail', 'education/school', 'education/university', 'education/college', 'education/education', 'education/kindergarten', 'education/schoolyard', 'medical/hospital', 'religious/religious', 'developed/institutional', 'recreation/stadium')),
        ((150, 147, 141), 0, ('developed/industrial', 'developed/works', 'recreation/marina', 'power/substation')), ((160, 145, 120), .1, ('construction/construction', 'construction/greenfield', 'developed/brownfield')),
        ((124, 117, 109), 0, ('transportation/railway',)), ((134, 134, 135), 0, ('transit/parking', 'transit/bus_station', 'airport/helipad')), ((168, 164, 156), 0, ('transit/platform', 'pier/pier')), ((140, 136, 127), 0, ('rock/bare_rock', 'water/breakwater'))]
DOGAL = [[(-3560, -3200), (-3380, -3480), (-3120, -3620), (-3000, -3560), (-3060, -3400), (-3400, -3080)]]      # doğal kıyı (Haliç'teki Bahariye adaları): kaplama yok, çim
RAW = json.loads(lzma.open(os.path.join(HERE, '..', 'raw-altyapi', 'zemin.json.xz')).read()); DENIZ0 = json.loads(lzma.open(os.path.join(HERE, '..', 'raw-altyapi', 'deniz0.json.xz')).read())
ELLE = [(4, [(2330, 1740), (2700, 1560), (2790, 1700), (2800, 1840), (2980, 2000), (3110, 2230), (3330, 2560), (3500, 2800), (3420, 2900), (3000, 2540), (2560, 2540), (2380, 2100)]),      # Haydarpaşa Limanı: OSM'de alan olarak çizilmemiş
        (4, [(2480, 1290), (2760, 1290), (2760, 1560), (2560, 1560)]), (7, [(3215, 3640), (3290, 3600), (3350, 3640), (3480, 3700), (3560, 3730), (3500, 3870), (3300, 3840), (3225, 3720)])]                                          # Harem; Kadıköy otobüs / otopark alanı
def ac(r): q = np.array(r, float).reshape(-1, 2); return np.cumsum(q, 0)      # fark kodlaması: ilk nokta mutlak, ötekiler bir öncekine göre
def alanlar(z0, dep, w, h):                                      # piksel başına kullanım no (0 = belirsiz)
    im = Image.new('L', (w, h), 0); d = ImageDraw.Draw(im); kx, kz = w / W, h / dep
    elle = lambda f: [d.polygon([((x - X0) * kx, (z - z0) * kz) for x, z in P], fill=no) for no, P in ELLE if f(no)]; elle(lambda no: no != 7)      # otopark (7) en sona: OSM'de inşaat alanı görünüyor
    for no, (_, _, L) in enumerate(ALAN, 1):
        for k in L:
            for rings in RAW.get(k, []):
                P = [ac(r) for r in rings]
                if P[0][:, 1].max() < z0 or P[0][:, 1].min() > z0 + dep: continue
                if len(P) == 1: d.polygon([((x - X0) * kx, (z - z0) * kz) for x, z in P[0]], fill=no); continue
                m = Image.new('L', (w, h), 0); dm = ImageDraw.Draw(m); [dm.polygon([((x - X0) * kx, (z - z0) * kz) for x, z in p], fill=0 if q else 1) for q, p in enumerate(P)]; im.paste(no, mask=m.point(lambda v: 255 * v))
    d = ImageDraw.Draw(im); elle(lambda no: no == 7); return np.asarray(im)
def su(z0, dep, w, h, deniz=meta['sea']):                        # tam kıyı çizgisinden deniz pikselleri
    im = Image.new('L', (w, h), 0); d = ImageDraw.Draw(im); kx, kz = w / W, h / dep
    for poly in deniz:
        for q, r in enumerate(poly): d.polygon([((r[i] - X0) * kx, (r[i + 1] - z0) * kz) for i in range(0, len(r), 2)], fill=0 if q else 1)
    return np.asarray(im) > 0
def save(im, path, q):
    tmp = path + '.tmp'; im.save(tmp, 'JPEG', quality=q, optimize=True); new = open(tmp, 'rb').read(); os.remove(tmp)
    if not os.path.exists(path) or open(path, 'rb').read() != new: open(path, 'wb').write(new); return 1
    return 0
PAY = 320                                                        # iki doku ortak denizi görsün diye kıyı uzaklığı şeridin 320 m dışından başlanarak ölçülür
for k, (tex, small, cf, z0, dep) in enumerate(PARTS):
    cls = np.asarray(Image.open(os.path.join(HERE, cf))).copy(); h, w = cls.shape; c = cover(z0, dep, w, h); mpp = W / w
    py = int(round(PAY / mpp)); S = su(z0 - PAY, dep + 2 * PAY, w, h + 2 * py); ds = ndi.distance_transform_edt(~S)[py:py + h] * mpp; S = S[py:py + h]       # ds: kara pikselinin denize uzaklığı (m)
    ek = (cls == 1) & ~S; i = ndi.distance_transform_edt((cls == 1) | S, return_distances=False, return_indices=True); cls[ek] = cls[i[0][ek], i[1][ek]]; cls[su(z0, dep, w, h, DENIZ0) & ~S] = 0           # eski ızgara kıyısında "deniz" kalan kara pikselleri; sonradan eklenen iskele ve mendirekler beton
    dg = Image.new('L', (w, h), 0); dd_ = ImageDraw.Draw(dg); [dd_.polygon([((x - X0) * w / W, (z - z0) * h / dep) for x, z in P], fill=1) for P in DOGAL]; dg = (np.asarray(dg) > 0) & ~S & np.isin(cls, [0, 7]); cls[dg] = 3
    al = alanlar(z0, dep, w, h); col = PAL[cls]; u = sm(0.02, 0.2, ndi.gaussian_filter(c, 26 / mpp))[..., None]; land = cls == 0
    bos = np.broadcast_to(OPEN, col.shape).copy(); veg = VEG[cls].astype(np.float32); veg[S] = 0
    for no, (r, v, _) in enumerate(ALAN, 1): m = (al == no) & land; bos[m] = r; veg[m] = v * (1 - u[m][:, 0])
    sert = np.isin(al, [3, 4, 6, 7, 8, 9])[..., None]             # kaplama alanlar: bina sıklığı rengi yalnız yarım etkiler
    kara = bos * (1 - u * np.where(sert, 0.5, 1)) + PAL[0] * u * np.where(sert, 0.5, 1); ky = (1 - sm(28, 62, ds))[..., None] * np.where(np.isin(al, [6, 7, 9]), 0.25, 1)[..., None]
    kara = kara * (1 - ky) + KIYI * ky; col = np.where(land[..., None], kara, col); veg = np.where(land, veg * (1 - ky[..., 0]), veg)
    i = ndi.distance_transform_edt(S, return_distances=False, return_indices=True); dd = np.hypot(i[0] - np.arange(h)[:, None], i[1] - np.arange(w)[None]) * mpp; kt = col[i[0], i[1]]; g = sm(20, 60, dd)[..., None]; col = np.where(S[..., None], kt * (1 - g) + KIYI * g, col)      # deniz pikselleri en yakın karanın rengini alır: kıyı çizgisine deniz rengi sızmaz
    for i in range(3): col[..., i] = ndi.gaussian_filter(col[..., i], 0.7)
    rng = np.random.default_rng(20261223 + k); wn = rng.standard_normal((h, w)).astype(np.float32)
    lo = ndi.gaussian_filter(wn, 11); lo /= lo.std(); lo[S] = 0; veg = ndi.gaussian_filter(veg, 0.8)
    f = 1 + (0.05 + 0.05 * veg) * lo                          # yalnız iri lekeler; ince doku dosyayı büyüttüğü için haritada gölgelendiricide eklenir (main.js: zemin ayrıntısı)
    col = col * f[..., None] + (veg * lo)[..., None] * np.array((7, 3, -5), np.float32)                 # bitki örtüsünde sarımsı / koyu lekeler
    # küçük doku (telefon): bina diplerindeki ortam gölgesi yok — yarım çözünürlükte seçilmez, dosyayı üç kat büyütür
    ch += save(Image.fromarray(np.clip(col + 0.5, 0, 255).astype(np.uint8)).resize((w // 2, h // 2), Image.LANCZOS), D + '/' + small, 84)
    col *= (1 - 0.26 * sm(0.05, 0.6, ndi.gaussian_filter(c, 6.5 / mpp)))[..., None]                     # bina diplerinde ortam gölgesi
    ch += save(Image.fromarray(np.clip(col + 0.5, 0, 255).astype(np.uint8)), D + '/' + tex, 84)

# ---------- deniz: kıyıya uzaklık ----------
XE = max(X0 + W, *[p[0] for p in meta.get('ek', [])]) if meta.get('ek') else X0 + W; k = 2048 / W; SW = int(round((XE - X0) * k)); SH = int(round((Z0 + DEP - ZN) * k))      # doğudaki deniz çıkıntısı (meta.ek) dokunun içinde
def ciz(deniz):
    sea = Image.new('L', (SW, SH), 0); d = ImageDraw.Draw(sea)
    for poly in deniz:
        for q, r in enumerate(poly): d.polygon([((r[i] - X0) * k, (r[i + 1] - ZN) * k) for i in range(0, len(r), 2)], fill=0 if q else 1)
    return np.asarray(sea) > 0
# uzaklık anakaranın kıyısından ölçülür; dubalar ve küçük iskeleler suyu değiştirmez, mendirek ve ada gibi büyük eklerin çevresinde sığ su halkası dar tutulur (Boğaz'da ve açıkta su derindir)
ana, simdi = ciz(DENIZ0), ciz(meta['sea']); dist = ndi.distance_transform_edt(ana) / k; L_, nl = ndi.label(ana & ~simdi, np.ones((3, 3))); buyuk = np.isin(L_, 1 + np.flatnonzero(ndi.sum(L_ > 0, L_, range(1, nl + 1)) / k / k > 2500)) & (L_ > 0)
d2 = ndi.distance_transform_edt(~buyuk) / k if buyuk.any() else np.full_like(dist, 1e4); dist = np.minimum(dist, np.where(d2 < 10, d2, 10 + (d2 - 10) * 3.5)); dist = ndi.gaussian_filter(dist, 0.8); tmp = D + '/sea_d.png.tmp'; Image.fromarray(np.clip(dist + 0.5, 0, 255).astype(np.uint8)).save(tmp, 'PNG', optimize=True); new = open(tmp, 'rb').read(); os.remove(tmp)
if not os.path.exists(D + '/sea_d.png') or open(D + '/sea_d.png', 'rb').read() != new: open(D + '/sea_d.png', 'wb').write(new); ch += 1

# ---------- bina paleti ----------
ROOFS = {0: '#ab6b55', 1: '#9a5f4e', 2: '#b27b60', 3: '#8d5a4b', 4: '#b98e72', 5: '#a2685a', 15: '#86635a', 16: '#906c5e', 17: '#7a5e55', 18: '#9f7566'}       # kiremit: hava yemiş, az doygun
m2 = json.loads(json.dumps(meta)); pal = m2['palette']
for i, v in ROOFS.items():
    if i < len(pal['roofs']): pal['roofs'][i] = v
m2['sea_d'] = [SW, SH]; m2['seaRect'] = [X0, ZN, round(SW / k, 2), round(SH / k, 2)]
if m2 != meta: json.dump(m2, open(D + '/meta.json', 'w'), ensure_ascii=False, separators=(',', ':')); ch += 1
print('zemin dokuları, deniz dokusu, palet: değişen dosya', ch)
