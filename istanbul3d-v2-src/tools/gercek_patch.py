#!/usr/bin/env python3
# Gerçekçi görünümün veri tarafı — yinelenebilir (ikinci çalıştırmada dosyalar değişmez).
#   1) Zemin sınıfları: zemin_sinif.png / zemin_sinif_n.png (0 kara, 1 deniz, 2 park, 3 çim, 4 orman, 5 mezarlık, 6 meydan, 7 kum, 8 saha).
#      İlk çalıştırmada eski (canlı renkli) zemin dokusunun renklerinden çıkarılır ve depoda saklanır; sonra hep bu dosyalar okunur.
#      north_build.py yeniden çalıştırılırsa ground_n.jpg eski renklerle yeniden üretilir:  python3 gercek_patch.py --sinif-kuzey  ile kuzey sınıfları yenilenir.
#   2) Zemin dokuları (ground.jpg, ground_s.jpg, ground_n.jpg, ground_n_s.jpg): doğal renkler; kara, binaların sık olduğu yerde gri (kaldırım, avlu),
#      boş yerde toprak / kuru ot; ince doku ve leke; binaların dibinde hafif koyuluk (ortam gölgesi).
#   3) Deniz dokusu (sea_d.png): her deniz pikseli için kıyıya uzaklık (0–255 m; 6,25 m/piksel) — kıyıda açık renk ve köpük için.
#   4) Bina paleti (meta.json): çatı ve duvar renkleri doğal tonlara çekilir.
import json, struct, os, sys, numpy as np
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
PAL = np.array([(150, 146, 140), (58, 96, 104), (102, 126, 74), (124, 140, 84), (72, 100, 58), (100, 118, 84), (186, 179, 166), (206, 193, 158), (90, 138, 72)], np.float32)   # doğal renkler (sınıf sırasıyla); 0 = şehir içi kara
OPEN = np.array((154, 146, 116), np.float32)                     # boş kara: toprak, kuru ot
VEG = np.array([0, 0, 1, 1, 1, 1, 0, 0, 1], bool); ch = 0
def save(im, path, q):
    tmp = path + '.tmp'; im.save(tmp, 'JPEG', quality=q, optimize=True); new = open(tmp, 'rb').read(); os.remove(tmp)
    if not os.path.exists(path) or open(path, 'rb').read() != new: open(path, 'wb').write(new); return 1
    return 0
for k, (tex, small, cf, z0, dep) in enumerate(PARTS):
    cls = np.asarray(Image.open(os.path.join(HERE, cf))); h, w = cls.shape; c = cover(z0, dep, w, h); mpp = W / w
    col = PAL[cls]; u = sm(0.02, 0.2, ndi.gaussian_filter(c, 26 / mpp))[..., None]; land = (cls == 0)[..., None]; col = np.where(land, OPEN * (1 - u) + PAL[0] * u, col)
    for i in range(3): col[..., i] = ndi.gaussian_filter(col[..., i], 0.7)
    rng = np.random.default_rng(20261223 + k); wn = rng.standard_normal((h, w)).astype(np.float32)
    lo = ndi.gaussian_filter(wn, 11); lo /= lo.std(); veg = ndi.gaussian_filter(VEG[cls].astype(np.float32), 0.8)
    f = 1 + (0.05 + 0.05 * veg) * lo                          # yalnız iri lekeler; ince doku dosyayı büyüttüğü için haritada gölgelendiricide eklenir (main.js: zemin ayrıntısı)
    col = col * f[..., None] + (veg * lo)[..., None] * np.array((7, 3, -5), np.float32)                 # bitki örtüsünde sarımsı / koyu lekeler
    # küçük doku (telefon): bina diplerindeki ortam gölgesi yok — yarım çözünürlükte seçilmez, dosyayı üç kat büyütür
    ch += save(Image.fromarray(np.clip(col + 0.5, 0, 255).astype(np.uint8)).resize((w // 2, h // 2), Image.LANCZOS), D + '/' + small, 84)
    col *= (1 - 0.26 * sm(0.05, 0.6, ndi.gaussian_filter(c, 6.5 / mpp)))[..., None]                     # bina diplerinde ortam gölgesi
    ch += save(Image.fromarray(np.clip(col + 0.5, 0, 255).astype(np.uint8)), D + '/' + tex, 84)

# ---------- deniz: kıyıya uzaklık ----------
SW = 2048; SH = int(round(SW * (Z0 + DEP - ZN) / W)); sea = Image.new('L', (SW, SH), 0); d = ImageDraw.Draw(sea); k = SW / W
for poly in meta['sea']:
    r = poly[0]; d.polygon([((r[i] - X0) * k, (r[i + 1] - ZN) * k) for i in range(0, len(r), 2)], fill=255)
    for r in poly[1:]: d.polygon([((r[i] - X0) * k, (r[i + 1] - ZN) * k) for i in range(0, len(r), 2)], fill=0)
dist = ndi.distance_transform_edt(np.asarray(sea) > 0) / k; dist = ndi.gaussian_filter(dist, 0.8); tmp = D + '/sea_d.png.tmp'; Image.fromarray(np.clip(dist + 0.5, 0, 255).astype(np.uint8)).save(tmp, 'PNG', optimize=True); new = open(tmp, 'rb').read(); os.remove(tmp)
if not os.path.exists(D + '/sea_d.png') or open(D + '/sea_d.png', 'rb').read() != new: open(D + '/sea_d.png', 'wb').write(new); ch += 1

# ---------- bina paleti ----------
ROOFS = {0: '#b06046', 1: '#a05440', 2: '#b9704e', 3: '#964e3e', 4: '#c08460', 5: '#a85c48', 15: '#8a5a4a', 16: '#966452', 17: '#7c5548', 18: '#a66e5a'}       # kiremit: daha az doygun, biraz koyu
m2 = json.loads(json.dumps(meta)); pal = m2['palette']
for i, v in ROOFS.items():
    if i < len(pal['roofs']): pal['roofs'][i] = v
m2['sea_d'] = [SW, SH]
if m2 != meta: json.dump(m2, open(D + '/meta.json', 'w'), ensure_ascii=False, separators=(',', ':')); ch += 1
print('zemin dokuları, deniz dokusu, palet: değişen dosya', ch)
