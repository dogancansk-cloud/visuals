# Yüzey dokuları: ambientCG (CC0) fotoğraf dokularından oyunun kullandığı katmanları hazırlar.
# Kaynak: github.com/tordanik/OSM2World-default-style (cc0textures) ve github.com/playcanvas/engine (Bricks076A); ikisi de CC0 1.0.
# Çıktı: <OUT>/r_XX.png (renk, sRGB; alfa = oyuk gölgesi) ve <OUT>/n_XX.png (R,G = kabartma, B = pürüz, A = yükseklik), 1024×1024, kenarları birleşir.
# Kullanım: python3 yuzey.py <cc0textures klasörü> <Bricks076A klasörü> <OUT>
import cv2, numpy as np, sys, os, glob, json
SRC, B76, OUT = sys.argv[1:4]; S = 1024; os.makedirs(OUT, exist_ok=True); rng = np.random.default_rng(7)
lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - .055)
LUM = np.array([.2126, .7152, .0722])
def rd(p, gray=False):
    im = cv2.imread(p, 0 if gray else cv2.IMREAD_COLOR).astype(np.float32) / 255
    return im if gray else im[:, :, ::-1]
def rs(a, n=S): return cv2.resize(a, (n, n), interpolation=cv2.INTER_AREA)
def norm(n):
    v = n * 2 - 1; v[..., 2] = np.maximum(v[..., 2], .05); return v / np.linalg.norm(v, axis=-1, keepdims=True)
def load(name, stack=False):
    p = f'{SRC}/{name}/{name}'; c = lin(rd(glob.glob(p + '_Color.*')[0])); n = norm(rd(p + '_Normal.jpg')); o = rd(p + '_ORM.jpg'); h = rd(p + '_Displacement.jpg', True)
    if stack: c, n, o, h = (np.concatenate([a, a], 0) for a in (c, n, o, h))
    n = rs(n); n /= np.linalg.norm(n, axis=-1, keepdims=True); return rs(c), n, rs(o[..., 1]), rs(o[..., 0]), rs(h)
def h2n(h, k):  # yükseklikten kabartma (kenarları birleşir)
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * .5 * k; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * .5 * k
    n = np.stack([-dx, dy, np.ones_like(h)], -1); return n / np.linalg.norm(n, axis=-1, keepdims=True)
def mixn(a, b, k):  # iki kabartmayı topla
    v = np.stack([a[..., 0] + b[..., 0] * k, a[..., 1] + b[..., 1] * k, a[..., 2]], -1); return v / np.linalg.norm(v, axis=-1, keepdims=True)
def noise(f, seed, oct=4):  # kenarları birleşen yumuşak gürültü, 0-1
    r = np.random.default_rng(seed); out = np.zeros((S, S), np.float32); amp = 1; tot = 0
    for o in range(oct):
        g = r.random((f, f)).astype(np.float32); g = np.pad(g, ((2, 2), (2, 2)), 'wrap'); k = S / f
        y = (np.arange(S) / k + 2); X, Y = np.meshgrid(y, y); out += amp * cv2.remap(g, X.astype(np.float32), Y.astype(np.float32), cv2.INTER_CUBIC); tot += amp; amp *= .5; f *= 2
    out /= tot; return np.clip((out - out.min()) / (out.max() - out.min()), 0, 1)
def sat(c, k): l = (c @ LUM)[..., None]; return np.maximum(l + (c - l) * k, 0)
L = []
def put(name, c, n, r, ao, h, mean=None):
    c = np.maximum(c, 0)
    if mean is not None: c = c * (np.array(mean) / c.mean((0, 1)))
    i = len(L); m = [round(float(v), 4) for v in np.clip(c, 0, 1).mean((0, 1))]
    a = np.dstack([srgb(np.clip(c, 0, 1))[..., ::-1], np.clip(ao, 0, 1)]); cv2.imwrite(f'{OUT}/r_{i:02d}.png', (a * 255 + .5).astype(np.uint8))
    h = (h - np.percentile(h, .5)) / max(1e-4, np.percentile(h, 99.5) - np.percentile(h, .5))
    b = np.dstack([r, n[..., 1] * .5 + .5, n[..., 0] * .5 + .5, h]); cv2.imwrite(f'{OUT}/n_{i:02d}.png', (np.clip(b, 0, 1) * 255 + .5).astype(np.uint8))
    L.append({'ad': name, 'renk': m, 'puruz': round(float(np.clip(r, 0, 1).mean()), 3)}); print(i, name, m, L[-1]['puruz'])

# 0 asfalt: 010'un tonu + 003'ün mıcırı
c, n, r, ao, h = load('Asphalt010'); c3, n3, r3, ao3, h3 = load('Asphalt003')
g = (c3 @ LUM); g = g / g.mean(); ag = np.clip((h3 - h3.mean()) / h3.std(), -2.5, 2.5)
c = sat(c, .35) * (1 + .55 * (g - 1))[..., None] * (1 + .13 * ag)[..., None]; put('asfalt', c, mixn(n, n3, .75), np.clip(r + .05 - .05 * ag, 0, 1), ao3 * .5 + .5, h3, (.088, .087, .086))
# 1 kilit parke (kaldırım)
c, n, r, ao, h = load('PavingStones072'); put('parke', sat(c, .5), n, np.clip(r + .1, 0, 1), ao, h, (.27, .262, .245))
# 2 arnavut kaldırımı
c, n, r, ao, h = load('PavingStones033'); put('arnavut', sat(c, .75) * np.array([1.05, 1, .93]), n, np.clip(r + .14, 0, 1), ao, h, (.2, .19, .175))
# 3 meydan plakaları: 60×40 cm granit, şaşırtmalı; doku 2,4 m
cb, nb, rb, _, hb = load('Concrete034', True); cg, ng, rg, _, hg = load('Gravel020'); gl = cg @ LUM; gl = gl / gl.mean()
fine = noise(256, 3, 2); c = np.zeros((S, S, 3)); n = np.zeros((S, S, 3)); r = np.zeros((S, S)); ao = np.ones((S, S)); h = np.zeros((S, S)); rows, cols = 6, 4
yy, xx = np.mgrid[0:S, 0:S]; row = (yy * rows) // S
for j in range(rows):
    for i in range(cols):
        x0 = int(((i + .5 * (j % 2)) * S / cols)) % S; y0 = j * S // rows; y1 = (j + 1) * S // rows; w = S // cols; xs = (np.arange(w) + x0) % S; ox, oy = rng.integers(0, S, 2); X = (np.arange(w) + ox) % S; Y = (np.arange(y1 - y0) + oy) % S
        t = rng.uniform(.84, 1.13); warm = rng.uniform(-.03, .05); b = cb[np.ix_(Y, X)]; b = b / b.mean() * t; b = b * np.array([1 + warm, 1, 1 - warm]); b = b * (1 + .22 * (fine[np.ix_(Y, X)] - .5) + .1 * (np.clip(gl[np.ix_(Y, X)], .4, 1.8) - 1))[..., None]
        tilt = rng.normal(0, .012, 2); nn = nb[np.ix_(Y, X)].copy(); nn[..., 0] = nn[..., 0] * .7 + tilt[0]; nn[..., 1] = nn[..., 1] * .7 + tilt[1]
        c[np.ix_(range(y0, y1), xs)] = b; n[np.ix_(range(y0, y1), xs)] = nn; r[np.ix_(range(y0, y1), xs)] = .62 + rng.uniform(-.08, .08); hh = np.full((y1 - y0, w), .8 + rng.uniform(-.06, .06)); h[np.ix_(range(y0, y1), xs)] = hh
u = ((xx + (row % 2) * S / cols * -.5) % (S / cols)); v = yy % (S / rows); d = np.minimum(np.minimum(u, S / cols - u), np.minimum(v, S / rows - v)) + (noise(48, 9, 3) - .5) * 1.6
j = np.clip((2.6 - d) / 1.5, 0, 1); bev = np.clip((6 - d) / 4, 0, 1); h = h * (1 - j * .75) - bev * .05; n = mixn(n / np.linalg.norm(n, axis=-1, keepdims=True), h2n(cv2.GaussianBlur(h.astype(np.float32), (0, 0), 1.0), 7), 1.0)
c = c * (1 - .1 * bev)[..., None] * (1 - j[..., None]) + np.array([.3, .27, .23]) * j[..., None] * .8; r = r + j * .25; ao = 1 - .55 * j - .1 * bev; put('plaka', c, n, r, ao, h, (.315, .295, .262))
# 4 çim, 5 yapraklı toprak
c, n, r, ao, h = load('Ground003'); put('cim', c * np.array([.8, 1.02, .8]), n, np.clip(r + .15, 0, 1), .75 + .25 * h, h, (.105, .128, .042))
c, n, r, ao, h = load('Ground042'); k = np.clip((c[..., 0] - c[..., 1] * 1.6) * 6, 0, 1)[..., None]; put('toprak', sat(c, .8) * np.array([.95, 1.12, 1.0]) * (1 - .25 * k), n, np.clip(r + .3, 0, 1), ao, h, (.15, .117, .083))
# 6 sıva, 7 beton
c, n, r, ao, h = load('Plaster002'); put('siva', sat(c, .8), n, np.clip(r + .3, 0, 1), ao, h, (.66, .65, .625))
c, n, r, ao, h = load('Concrete034', True); put('beton', c, n, np.clip(r + .28, 0, 1), ao, h, (.43, .425, .41))
# 8 kesme taş, 9 bosajlı taş, 10 tuğla
c, n, r, ao, h = load('Bricks008'); put('kesmetas', sat(c, .9) * np.array([1.07, 1, .9]), n, np.clip(r + .27, 0, 1), ao, h, (.40, .355, .275))
c = lin(rd(f'{B76}/color.webp')); nb = norm(rd(f'{B76}/normal.webp')); rb = rd(f'{B76}/roughness.webp', True); a = rd(f'{B76}/ao.webp', True); hb = rd(f'{B76}/height.webp', True)
put('bosaj', sat(rs(c), .8) * np.array([1.04, 1, .94]), rs(nb), np.clip(rs(rb) + .1, 0, 1), rs(a), rs(hb), (.36, .315, .25))
c, n, r, ao, h = load('Bricks029'); l = c @ LUM; mo = np.clip((c[..., 1] / np.maximum(c[..., 0], 1e-3) - .72) * 7, 0, 1); mo = cv2.GaussianBlur(mo.astype(np.float32), (0, 0), .8)[..., None]
br = sat(c, .72) * np.array([.8, .72, .82]); mt = (l / l.mean())[..., None] * np.array([.40, .365, .31]); put('tugla', br * (1 - mo) + mt * mo, n, np.clip(r + .2, 0, 1), .8 + .2 * h, h, (.29, .165, .115))
# 11 kiremit: alaturka oluklu kiremit; doku 1,6 m eninde 8 sıra oluk, 1,44 m boyunda 4 sıra
def kiremit():
    nc, nr = 8, 4; X = xx / S * nc; Y = yy / S * nr; ci = np.floor(X).astype(int) % nc; ri = np.floor(Y).astype(int) % nr
    jx = rng.normal(0, .035, (nr, nc)); jy = rng.normal(0, .05, (nr, nc)); tl = rng.normal(0, .03, (nr, nc)); tone = rng.uniform(.72, 1.22, (nr, nc)); hue = rng.uniform(-1, 1, (nr, nc))
    fx = X - np.floor(X) - .5 + jx[ri, ci]; fy = (Y - np.floor(Y) + jy[ri, ci]); wr = np.floor(fy).astype(int); fy = fy - wr; ri2 = (ri + wr) % nr
    t = fy  # 0 üst (öbür kiremidin altı) → 1 alt uç (dışarıda)
    w = .33 + .035 * t; k = np.clip(1 - (np.abs(fx) / w) ** 2, 0, None); cov = np.sqrt(k); up = cov > .02  # üst kiremit (kubbeli)
    lowf = np.abs(np.abs(fx) - .5) / .24; low = .32 - .3 * np.sqrt(np.clip(1 - np.clip(lowf, 0, 1) ** 2, 0, 1))  # alt kiremit (oluk)
    H = np.where(up, .42 + .5 * cov, low) + .13 * t + tl[ri2, ci] * (fx * 2); lip = np.clip((t - .965) / .035, 0, 1); H = H - lip * .16
    H = cv2.GaussianBlur(np.pad(H.astype(np.float32), 8, 'wrap'), (0, 0), .9)[8:-8, 8:-8]; H = H + (noise(128, 21, 3) - .5) * .03
    blur = cv2.GaussianBlur(np.pad(H, 40, 'wrap'), (0, 0), 9)[40:-40, 40:-40]; occ = np.clip(1 - np.clip((blur - H) * 2.6, 0, .8), .2, 1); under = np.exp(-(t / .07)) * .55; occ = occ * (1 - under)
    ls = noise(20, 33, 5); fn = noise(180, 41, 3); tn = tone[ri2, ci]; hu = hue[ri2, ci]
    base = np.stack([.40 + .05 * hu, .165 + .02 * hu, .09 - .012 * hu], -1) * tn[..., None]; base = base * (.78 + .44 * fn)[..., None]
    dirt = np.clip((ls - .48) * 2.4, 0, 1) * (.55 + .45 * (1 - np.clip(H, 0, 1))); base = base * (1 - dirt[..., None] * .5) + np.array([.10, .088, .068]) * dirt[..., None] * .5
    li = np.clip((noise(70, 55, 4) - .64) * 6, 0, 1) * np.clip((ls - .3) * 2, 0, 1); base = base * (1 - li[..., None] * .55) + np.array([.30, .28, .20]) * li[..., None] * .55  # liken
    base = base * (.45 + .55 * occ)[..., None]; return base, h2n(H, 30), np.clip(.86 - .08 * fn + .06 * dirt, 0, 1), occ, H
c, n, r, ao, h = kiremit(); put('kiremit', c, n, r, ao, h, (.26, .128, .084))
# 12 kurşun levha: 0,72 m panel, dikey kenetler; doku 2,16 m
c, n, r, ao, h = load('Metal002'); g = c @ LUM; g = g / g.mean(); st = noise(6, 61, 6); ver = cv2.GaussianBlur(np.pad(rng.random((S, S)).astype(np.float32), ((200, 200), (0, 0)), 'wrap'), (0, 0), sigmaX=2.2, sigmaY=70)[200:-200]; ver = (ver - ver.min()) / (ver.max() - ver.min())
pw = S / 3; u = (xx % pw); seam = np.exp(-((u - pw / 2) / 9) ** 2); col = (xx // pw).astype(int); lap = ((yy + col * S * .37) % (S / 2)); lp = np.exp(-(lap / 5) ** 2); H = seam * 1.0 + np.clip(1 - lap / 60, 0, 1) * .12 + (noise(10, 71, 4) - .5) * .35
c = (.62 + .3 * g + .5 * (st - .5) + .5 * (ver - .5))[..., None] * np.array([.95, 1.0, 1.06]); ao = 1 - .35 * np.clip(np.exp(-((np.abs(u - pw / 2) - 14) / 7) ** 2) + lp, 0, 1); put('kursun', c * ao[..., None], h2n(cv2.GaussianBlur(H.astype(np.float32), (0, 0), 1.5), 9), np.clip(.5 + .22 * st - .12 * ver, 0, 1), ao, H, (.27, .285, .30))
# 13 kaya, 14 ahşap kaplama, 15 mermer
c, n, r, ao, h = load('Rocks008'); put('kaya', c, n, np.clip(r + .05, 0, 1), ao, h, (.19, .175, .15))
c, n, r, ao, h = load('WoodSiding008'); put('ahsap', sat(c, .6), n, np.clip(r + .12, 0, 1), ao, h, (.35, .33, .30))
c, n, r, ao, h = load('Marble001'); put('mermer', c, n, np.clip(r + .25, 0, 1), ao, h, (.62, .6, .56))
# 16 rögar kapağı (tek parça; alfa = kapağın içi)
c, n, r, ao, h = load('ManholeCover004'); d = np.hypot(xx - 507 * S / 1024, yy - 512 * S / 1024) / S; put('rogar', sat(c, .7), n, np.clip(r + .02, 0, 1), ao, h, None)
json.dump(L, open(f'{OUT}/katman.json', 'w'), ensure_ascii=False, indent=1)
