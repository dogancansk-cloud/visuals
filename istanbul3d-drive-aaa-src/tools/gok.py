# Gökyüzü fotoğrafları (HDRI, Poly Haven, CC0) → oyunun kullandığı sıkışık HDR kubbeler.
# Her kubbe: 2048×512, u = güneşe göre yön (güneş tam ortada), v = yükseklik (üstte tepe, altta ufuk). Ağaç, bina, tepe gibi yer parçaları
# yönüne göre "germe" ile dışarıda bırakılır; güneşin kendisi silinir (oyunun güneşi ayrı ışıktır). Renk, ortalama parlaklığı 1 olacak biçimde
# ölçeklenir ve y = x/(x+K) ile 8 bite sığdırılır. gok.json: ortalama renk, ufuk renginin yöne göre değişimi (Fourier), sis ve ortam ışığı için.
# Kullanım: python3 gok.py <hdr klasörü> <OUT>
import cv2, numpy as np, sys, os, json
from scipy.ndimage import median_filter
SRC, OUT = sys.argv[1:3]; os.makedirs(OUT, exist_ok=True); K = 1.6; W, H = 2048, 512
LUM = np.array([.2126, .7152, .0722], np.float32)
def rd(n): return cv2.imread(f'{SRC}/{n}.hdr', cv2.IMREAD_UNCHANGED)[:, :, ::-1].astype(np.float32)
def smooth1(a, s):  # yön boyunca (sarmal) yumuşatma
    n = len(a); r = int(s * 4); k = np.exp(-.5 * (np.arange(-r, r + 1) / s) ** 2); k /= k.sum(); return np.convolve(np.concatenate([a[-r:], a, a[:r]]), k, 'valid')
def maxf(a, r): n = len(a); return np.max([np.roll(a, i) for i in range(-r, r + 1)], 0)
def bulut_doldur(im):
    """Güneşin tersi yönündeki bulutsuz boşluğu, aynı fotoğrafın bulutlu bölümünden parçalarla kapatır (parlaklık düzeyi ayrı taşınır, ekler geniş geçişlidir)"""
    h, w, _ = im.shape; l = np.maximum(im @ LUM, 1e-6); p = np.concatenate([l[:, -w // 4:], l, l[:, :w // 4]], 1); L = cv2.GaussianBlur(p, (0, 0), w / 26, sigmaY=h / 40)[:, w // 4:-w // 4]; d = im / L[..., None]
    s = (np.arange(w) - w / 2) / w % 1.0; ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
    par = [(0.0, 0.36, 0.5), (0.29, 0.62, 0.545), (0.55, 0.88, 0.545), (0.80, 1.0, 0.30)]; N = np.zeros_like(im); W0 = np.zeros(w)
    for i, (a, b, u0) in enumerate(par):
        g = (ss(a, a + (.08 if i == 3 else .065), s) if i else 1.0) * (1 - ss(b - .065, b, s) if i < 3 else 1.0) * ((s >= a) & (s <= b)); c = ((u0 + (s - a)) % 1.0) * w; q = d[:, np.minimum(c.astype(int), w - 1)]; N += q * np.asarray(g)[None, :, None]; W0 += g
    N /= np.maximum(W0, 1e-6)[None, :, None]; u = np.minimum(s, 1 - s); Lt = L[:, np.minimum(((0.5 + np.minimum(u, .31)) * w).astype(int), w - 1)]; k = ss(.8, .97, s)[None]; Lt = L * k + Lt * (1 - k); return (N * Lt[..., None]).astype(np.float32)
def make(name, src, sun_az=None, emin=None, clamp=14, desat=0, med=0, sigma=0, paint=None, contrast=1.0, warp=None, mirror=False, sat=1.0, wb=(1, 1, 1), doldur=False, ufuk_k=0.0, yatay=None, ton=None):
    im = rd(src); h, w, _ = im.shape; lum = im @ LUM; lim = np.median(lum[:h // 2]) * 90; im *= (np.minimum(lum, lim) / np.maximum(lum, 1e-9))[..., None]  # güneş tekeri: ara değerlemede taşmasın
    if sun_az is None:
        s = cv2.GaussianBlur(lum[:h // 2], (0, 0), 3); y, x = divmod(int(np.argmax(s)), w)
    else: x = int(sun_az / 360 * w)
    im = np.roll(im, w // 2 - x, 1)
    if mirror: im[:, w // 2:] = im[:, :w // 2][:, ::-1]  # yönsüz kapalı hava: temiz yarı, öbür yana aynalanır
    if yatay:  # yönsüz kapalı hava: fotoğrafın binasız dilimi (iki ucu payla verilir) yarım daireye yayılır, iki kez yan yana konur, ekler geniş geçişlidir
        im = np.roll(im, x - w // 2, 1); a, b, bas = yatay; q = np.concatenate([im[:, -8:], im, im[:, :8]], 1); T = .84; f = ((np.arange(w) + .5) / w * 2 + bas) % 1 * T; t = np.clip(f / (1 - T), 0, 1); t = (t * t * (3 - 2 * t))[None, :, None]
        al = lambda g: np.maximum(cv2.remap(q, np.repeat(((a + (b - a) * g) * w + 7.5).astype(np.float32)[None], h, 0), np.repeat(np.arange(h, dtype=np.float32)[:, None], w, 1), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE), 0); im = al(f) * t + al(np.minimum(f + T, 1)) * (1 - t)
    if doldur: im = bulut_doldur(im)
    if med: q = im[:h // 2]; im[:h // 2] = np.stack([median_filter(q[..., c], med, mode='wrap') for c in range(3)], -1)  # yıldızlar silinir (oyun kendi keskin yıldızlarını çizer)
    if paint:  # ince direk gibi parçaları komşu gökyüzüyle doldur
        for (a0, a1, e0, e1) in paint:
            X0, X1 = int((a0 / 360 + .5) * w), int((a1 / 360 + .5) * w); Y0, Y1 = int((90 - e1) / 180 * h), int((90 - e0) / 180 * h); L, R = im[Y0:Y1, X0 - 3:X0].mean(1), im[Y0:Y1, X1:X1 + 3].mean(1); t = np.linspace(0, 1, X1 - X0)[None, :, None]; im[Y0:Y1, X0:X1] = L[:, None] * (1 - t) + R[:, None] * t
    # yöne göre en alçak temiz yükseklik (derece): elle verilen noktalar arasında yumuşak geçiş
    az = np.arange(W) / W * 360 - 180
    if emin is None: e0 = np.full(W, .6)
    else:
        p = sorted(emin); xs = [q[0] for q in p]; ys = [q[1] for q in p]; e0 = np.interp(az, xs, ys, period=360); e0 = smooth1(maxf(e0, 4), 14)
    v = (np.arange(H) + .5) / H; t = 1 - v  # 1 tepe → 0 ufuk
    tw = np.interp(90 * t, [q[0] for q in warp], [q[1] for q in warp]) / 90 if warp else t; tw = cv2.GaussianBlur(tw.astype(np.float32)[:, None], (1, 0), 0, sigmaY=14)[:, 0] if warp else tw  # güneşin yüksekliği oyununkine yaklaşsın
    el = e0[None, :] + (90 - e0[None, :]) * tw[:, None]; X = (np.arange(W) + .5) / W * w - .5; X = np.repeat(X[None], H, 0); Y = (90 - el) / 180 * h - .5
    pad = np.concatenate([im[:, -8:], im, im[:, :8]], 1); o = cv2.remap(pad, (X + 8).astype(np.float32), Y.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); o = np.maximum(o, 0)
    if sigma: o = cv2.GaussianBlur(np.concatenate([o[:, -64:], o, o[:, :64]], 1), (0, 0), sigma)[:, 64:-64]
    if ufuk_k: o *= (1 + ufuk_k * np.exp(-(90 * t) / 14))[:, None, None]  # ufukta ince bulutun ardındaki aydınlık
    ct = np.sin(np.radians(90 * t)); wgt = (np.cos(np.radians(90 * t)) * ct)[:, None] * np.ones((1, W)); wgt /= wgt.sum()  # yatay yüzeye düşen ışığa katkısı
    l = o @ LUM; m0 = float((np.minimum(l, np.percentile(l, 99.5)) * wgt).sum()); o /= m0; l = l / m0
    # güneş tekeri ve taşması: parlaklık yumuşakça sınırlanır
    lc = np.where(l > clamp * .5, clamp * .5 + (clamp * .5) * (1 - np.exp(-(l - clamp * .5) / (clamp * .5))), l); o *= (lc / np.maximum(l, 1e-6))[..., None]; l = lc
    if desat: o = o * (1 - desat) + l[..., None] * desat
    if ton: o *= np.array(ton)
    if sat != 1 or wb != (1, 1, 1): bl = np.clip((o[..., 2] - o[..., 0]) / np.maximum(o[..., 2], 1e-4) * 1.6, 0, 1)[..., None]; g = o * np.array(wb); g = np.maximum(l[..., None] + (g - l[..., None]) * sat, 0); o = o * (1 - bl) + g * bl  # yalnız mavi gökyüzü; bulutların rengine dokunulmaz
    if contrast != 1: ml = cv2.GaussianBlur(np.concatenate([l[:, -200:], l, l[:, :200]], 1), (0, 0), 60)[:, 200:-200]; o *= ((l / np.maximum(ml, 1e-5)) ** (contrast - 1))[..., None]
    m = (o * wgt[..., None]).sum((0, 1)); o /= float(m @ LUM); m = m / float(m @ LUM)
    y = o / (o + K); s = np.where(y <= .0031308, y * 12.92, 1.055 * np.maximum(y, 1e-9) ** (1 / 2.4) - .055); rng = np.random.default_rng(3); q = np.clip(s * 255 + rng.random(s.shape), 0, 255).astype(np.uint8)
    cv2.imwrite(f'{OUT}/gok_{name}.jpg', q[:, :, ::-1], [cv2.IMWRITE_JPEG_QUALITY, 91, cv2.IMWRITE_JPEG_SAMPLING_FACTOR, 0x111111])
    # ufuk (0-7°): yöne göre renk → Fourier (1, cos, sin, cos2, sin2); φ = güneşten sapma, sağa artı
    band = o[(90 * t) < 7].mean(0); ph = np.radians(az); B = np.stack([np.ones(W), np.cos(ph), np.sin(ph), np.cos(2 * ph), np.sin(2 * ph)], 1); C = np.linalg.lstsq(B, band, rcond=None)[0]
    top = o[(90 * t) > 60].mean((0, 1)); r = {'ort': [round(float(a), 4) for a in m], 'ufuk': [[round(float(a), 4) for a in c] for c in C], 'tepe': [round(float(a), 4) for a in top]}
    print(name, src, 'KB', os.path.getsize(f'{OUT}/gok_{name}.jpg') // 1024, 'ufuk ort', r['ufuk'][0], 'tepe', r['tepe'], 'en çok', round(float(l.max()), 1)); return r
R = {}
R['acik'] = make('acik', 'kloppenheim_05', emin=[(-180, 3.4), (-140, 3.4), (-100, 2.6), (20, 2.4), (26, 4.6), (34, 4.2), (60, 3.6), (100, 3.8), (180, 3.4)], warp=[(0, 0), (22, 24), (47, 73.5), (90, 90)], clamp=5, sat=1.25, wb=(.9, 1.0, 1.05))
R['alcak'] = make('alcak', 'wasteland_clouds_puresky', clamp=9, wb=(1.0, .86, 1.0))
R['batim'] = make('batim', 'the_sky_is_on_fire', emin=[(-180, 14), (-168, 17), (-150, 17), (-138, 14), (-120, 12), (-103, 12.5), (-88, 8), (-72, 2.5), (-60, 1), (60, 1), (80, 4), (90, 9), (97, 15), (112, 12), (124, 11), (130, 17), (158, 17), (164, 13), (172, 14)], paint=[(-161, -155, 13, 31.5)], clamp=11)
R['bulut'] = make('bulut', 'aristea_wreck_puresky', clamp=6, desat=.3, doldur=True, contrast=1.12, ufuk_k=.75)
R['yagmur'] = make('yagmur', 'potsdamer_platz', sun_az=150, yatay=(.0, .408, .04), emin=[(-180, 27)], desat=.5, contrast=1.7, ufuk_k=.25, ton=(.95, 1.0, 1.03))
R['gece'] = make('gece', 'dikhololo_night', emin=[(-180, 26)], med=17, sigma=3, clamp=6)
R['gecebulut'] = make('gecebulut', 'st_peters_square_night', emin=[(-180, 47), (-12, 47), (0, 62), (10, 62), (20, 47)], desat=.2, clamp=5, sigma=1.3)
json.dump({'K': K, 'gok': R}, open(f'{OUT}/gok.json', 'w'), separators=(',', ':'))
