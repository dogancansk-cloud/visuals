"""Döşenen yüzey dokuları."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = sys.argv[1]; only = set(sys.argv[2:]); os.makedirs(OUT, exist_ok=True)
def want(n): return not only or n in only
def rows(nr, nc, seed, jx=.22, jy=.12, half=True):
    r = np.random.default_rng(seed); P = []
    for j in range(nr):
        for i in range(nc): P.append([(i + (.5 * (j % 2) if half else 0) + r.uniform(-jx, jx)) / nc, (j + .5 + r.uniform(-jy, jy)) / nr])
    return np.array(P) % 1.
def stones(w, h, pts, sx, sy, gap, bev, seed, wob=10):
    """yuvarlatılmış taşlar: no, yükseklik (0..1), kenar uzaklığı px"""
    id, d = cells(w, h, pts, sx, sy); d = d * (h / sy)
    n = fbm(w, h, 10, 10, 3, seed + 5); id = id.astype(np.float32)
    dx, dy = fbm(w, h, 7, 7, 3, seed + 1) * wob, fbm(w, h, 7, 7, 3, seed + 2) * wob
    d = warp(d, dx, dy); X, Y = np.meshgrid(np.arange(w), np.arange(h))
    idw = id[((Y + dy).round().astype(int)) % h, ((X + dx).round().astype(int)) % w].astype(int)
    d = d - gap - n * gap * .5; t = np.clip(d / bev, 0, 1); hgt = np.sqrt(np.clip(1 - (1 - t) ** 2, 0, 1)); t2 = np.clip(d / (bev * 3.2), 0, 1); hgt = .55 * hgt + .45 * np.sqrt(np.clip(1 - (1 - t2) ** 2, 0, 1))
    return idw, hgt, d
def rnd(n, seed): return np.random.default_rng(seed).uniform(-1, 1, n).astype(np.float32)

# ---------------------------------------------------------------- yol: iri Arnavut kaldırımı (14 m x 12 m)
def setts(W, H, nr, nc, seed, gap, bev, wob, jw=.2, sway=.010):
    """sıra sıra dizilmiş, eni değişen taşlar (her sırada yaklaşık nc taş)"""
    r = np.random.default_rng(seed); X, Y = grid(W, H); v = (Y + fbm(W, H, 4, 4, 2, seed) * sway) * nr; j = np.floor(v).astype(int) % nr; f = v - np.floor(v)
    u = (X + fbm(W, H, 6, 6, 2, seed + 1) * sway) % 1; id = np.zeros((H, W), int); dx = np.full((H, W), 1e9)
    for k in range(nr):
        n = nc + r.integers(-1, 2); w = 1 + r.uniform(-jw * 1.6, jw * 1.6, n); e = np.cumsum(w) / w.sum(); e = (e + r.random()) % 1; e.sort(); m = j == k; uu = u[m]; q = np.searchsorted(e, uu) % n
        hi = e[q]; lo = e[q - 1]; d = np.minimum((hi - uu) % 1, (uu - lo) % 1) * W; id[m] = k * (nc + 2) + q; dx[m] = d
    dy = np.minimum(f, 1 - f) * H / nr; rc = bev * 1.1; q1, q2 = np.maximum(rc - dx, 0), np.maximum(rc - dy, 0); d = np.where((dx < rc) & (dy < rc), rc - np.hypot(q1, q2), np.minimum(dx, dy)); d = d - gap - fbm(W, H, 26, 26, 3, seed + 3) * wob
    t = np.clip(d / bev, 0, 1); hg = np.sqrt(np.clip(1 - (1 - t) ** 2, 0, 1)); t2 = np.clip(d / (bev * 3), 0, 1); return id, .5 * hg + .5 * np.sqrt(np.clip(1 - (1 - t2) ** 2, 0, 1)), d, nr * (nc + 2)
def road():
    W = H = 2048; id, hg, d, N = setts(W, H, 18, 15, 3, 5, 22, 7)
    a, b = rnd(N, 1)[id], rnd(N, 2)[id]; X, Y = grid(W, H)
    col = np.ones((H, W, 3), np.float32) * hexc('#9c92a6'); col = tone(col, smooth(.0, .8, a), '#b8a8a2'); col = tone(col, smooth(.25, .9, -a) * .85, '#827da2'); col = tone(col, smooth(.6, .9, b) * .75, '#c9ae8e')
    tr = np.exp(-((X - .33) / .075) ** 2) + np.exp(-((X - .67) / .075) ** 2); st = fbm(W, H, 40, 3, 3, 61); col = tone(col, tr * (.30 + .25 * st), '#c9bcb4')
    e = np.minimum(X, 1 - X); band = smooth(.030, .034, e) * (1 - smooth(.062, .066, e)); chip = smooth(-.15, .12, fbm(W, H, 18, 18, 4, 71) + .22); col = tone(col, band * chip * .92, '#fbf0d2')
    n = fbm(W, H, 24, 24, 4, 21); col = vary(col, n, .05, .16); hgt = hg * (42 - 14 * np.clip(tr, 0, 1)) + a * 7 * (hg > .3) + n * 6 * hg
    cr = np.abs(fbm(W, H, 9, 9, 4, 33)); hgt -= (cr < .010) * smooth(.75, .9, rnd(N, 7)[id]) * 9 * hg; img = light(col, hgt, .62, 1.0, .9, 2)
    gapc = (1 - smooth(0, .24, hg))[..., None]; moss = smooth(.05, .4, fbm(W, H, 5, 5, 3, 81) + .5 * smooth(.1, 0, e))[..., None]; g = hexc('#4d4160') * (1 - moss) + hexc('#64843c') * moss; img = img * (1 - gapc * .72) + g * gapc * .72
    dirt = smooth(.09, 0., e + fbm(W, H, 12, 12, 3, 91) * .03)[..., None]; img = img * (1 - dirt * .45) + img * hexc('#b98a5a') * 1.1 * dirt * .45; save(sharpen(down(brush(img, 5)), .45), f'{OUT}/road.webp', 86)
# ---------------------------------------------------------------- ahşap güverte: köprü ve sarmal (12 m x 6 m)
def planks_tex(W, H, nr, seed, base, alt, gap=5, joints=(.5,), nails=True, across=True):
    """yatay (x boyunca) tahtalar"""
    X, Y = grid(W, H); r = np.random.default_rng(seed); wob = fbm(W, H, 4, nr, 2, seed) * .16
    v = Y * nr + wob * .5; k = np.floor(v).astype(int) % nr; f = v - np.floor(v); ph = H / nr
    a, b = rnd(nr, seed + 1)[k], rnd(nr, seed + 2)[k]; d = np.minimum(f, 1 - f) * ph
    seg = np.zeros_like(k)
    if joints:
        jx = r.uniform(.12, .88, nr)[k]; dj = np.abs(X - jx) * W; d = np.minimum(d, dj + 0); seg = (X > jx).astype(int)
    c = rnd(nr * 2, seed + 3)[k * 2 + seg]
    d = d - gap - fbm(W, H, 30, 12, 3, seed + 4) * 4; hg = np.sqrt(np.clip(1 - (1 - np.clip(d / 16, 0, 1)) ** 2, 0, 1))
    # damar: uzun, tahtaya göre kaymış dalgalar ve budaklar
    gr = warp(fbm(W, H, 5, 90, 4, seed + 6), (k * 377) % W, fbm(W, H, 5, 7, 3, seed + 8) * 30 + ((k * 131) % H))
    col = np.ones((H, W, 3), np.float32) * hexc(base); col = tone(col, .5 + .5 * c, alt); col = vary(col, gr * 1.6, .06, .34); col = vary(col, fbm(W, H, 8, 8, 3, seed + 9), .06, .14)
    hgt = hg * 14 + gr * 7 * hg + c * 4 * (hg > .3)
    if nails:
        ex = [.045, .955]
        for e in ex:
            for s in (.28, .72):
                cx, cy = e * W, None; dd = np.sqrt(((X - e) * W) ** 2 + ((f - s) * ph) ** 2); m = 1 - smooth(6, 8.5, dd); hgt += m * 6 * np.sqrt(np.clip(1 - (dd / 9) ** 2, 0, 1)); col = tone(col, m, '#5b5670')
    return col, hgt, hg
def planks():
    W, H = 2048, 1024; col, hgt, hg = planks_tex(W, H, 9, 5, '#a8693a', '#d39a5c'); X, Y = grid(W, H); e = np.minimum(X, 1 - X)
    band = smooth(.075, .079, e) * (1 - smooth(.112, .116, e)); chip = smooth(-.1, .12, fbm(W, H, 24, 12, 4, 72) + .16); col = tone(col, band * chip * .9, '#fbf0d2')
    img = light(col, hgt, .6, 1, 1, 2); g = (1 - smooth(0, .3, hg))[..., None]; img = img * (1 - g * .85) + hexc('#2c1a30') * g * .85
    save(sharpen(down(brush(img, 6)), .45), f'{OUT}/planks.webp', 86)
def wood():
    W = H = 1024; col, hgt, hg = planks_tex(W, H, 4, 25, '#b87a45', '#dba569', 4, (), False); img = light(col, hgt, .55, 1, 1, 2); g = (1 - smooth(0, .3, hg))[..., None]; img = img * (1 - g * .8) + hexc('#3a2030') * g * .8
    save(sharpen(down(brush(img, 6)), .4), f'{OUT}/wood.webp', 86)
# ---------------------------------------------------------------- bordür: kırmızı beyaz taş bloklar (u: 1,1 m, v: 6 m)
def curb():
    W, H = 512, 2048; X, Y = grid(W, H); nr = 4; v = Y * nr + fbm(W, H, 3, 8, 2, 4) * .02; k = np.floor(v).astype(int) % nr; f = v - np.floor(v)
    d = np.minimum(np.minimum(f, 1 - f) * H / nr, np.minimum(X, 1 - X) * W * 1.1) - 7 - fbm(W, H, 10, 40, 3, 9) * 7; hg = np.sqrt(np.clip(1 - (1 - np.clip(d / 34, 0, 1)) ** 2, 0, 1))
    red = (k % 2 == 0)[..., None]; col = np.where(red, hexc('#e8352b'), hexc('#fff4dc')).astype(np.float32); chip = smooth(.30, .36, fbm(W, H, 9, 36, 4, 14) + .22 * (1 - np.clip(d / 90, 0, 1))); col = tone(col, chip * .85, '#b7a7a0')
    n = fbm(W, H, 8, 32, 4, 17); col = vary(col, n, .03, .10); dm = np.sqrt(np.clip(1 - (1 - np.clip(d / 150, 0, 1)) ** 2, 0, 1)); hgt = hg * 22 + dm * 34 - chip * 3 + n * 5; img = light(col, hgt, .55, 1, 1, 2)
    g = (1 - smooth(0, .3, hg))[..., None]; img = img * (1 - g * .8) + hexc('#43304a') * g * .8; save(sharpen(down(brush(img, 6)), .4), f'{OUT}/curb.webp', 86)
# ---------------------------------------------------------------- bariyer: mavi beyaz boyalı tahta, sarı üst kiriş (u: 3 m, v: yükseklik; v=1 üst)
def wall():
    W, H = 1536, 512; X, Y = grid(W, H); V = 1 - Y; n = fbm(W, H, 24, 8, 4, 3); gr = fbm(W, H, 6, 60, 4, 5)
    beam = V > .80; nr = 3; v = np.clip(V / .80, 0, .999) * nr; k = np.floor(v).astype(int); f = v - np.floor(v); pan = (X * 2).astype(int) % 2
    dv = np.where(beam, np.minimum(V - .80, 1.02 - V) * H, np.minimum(f, 1 - f) * H * .8 / nr); fx = (X * 2) % 1; dx = np.minimum(fx, 1 - fx) * W / 2
    d = np.minimum(dv, np.where(beam, 999, dx)) - 4 - n * 4; hg = np.sqrt(np.clip(1 - (1 - np.clip(d / 14, 0, 1)) ** 2, 0, 1))
    col = np.where((pan == 0)[..., None], hexc('#1f62d8'), hexc('#fff6e2')).astype(np.float32); col = np.where(beam[..., None], hexc('#ffb91e'), col).astype(np.float32)
    chip = smooth(.33, .39, fbm(W, H, 18, 9, 4, 24) + gr * .12 + .16 * (1 - np.clip(d / 26, 0, 1))); col = tone(col, chip * .9, '#a56b3c'); col = vary(col, gr, .04, .22); hgt = hg * 12 + gr * 5 * hg - chip * 3 + beam * 10 + rnd(16, 4)[(k * 2 + pan + 8 * beam) % 16] * 3
    for cx in (.03, .47, .53, .97):
        for cy in (.13, .40, .66):
            dd = np.hypot((X - cx) * W, (V - cy) * H); m = 1 - smooth(8, 10.5, dd); hgt += m * 8 * np.sqrt(np.clip(1 - (dd / 12) ** 2, 0, 1)); col = tone(col, m, '#6a6880')
    img = light(col, hgt, .6, 1, 1, 2); g = (1 - smooth(0, .3, hg))[..., None]; img = img * (1 - g * .8) + hexc('#2a2348') * g * .8; img *= (.62 + .38 * smooth(0, .35, V))[..., None]
    save(sharpen(down(brush(img, 5)), .4), f'{OUT}/wall.webp', 88)
# ---------------------------------------------------------------- taş duvar, kesme taş (4 m x 4 m)
def stone():
    W = H = 2048; r = np.random.default_rng(6); nr = 7; X, Y = grid(W, H); wv = fbm(W, H, 5, 5, 2, 8) * .012; v = (Y + wv) * nr; j = np.floor(v).astype(int) % nr; f = v - np.floor(v); nc = 4
    off = (j % 2) * .5 / nc + r.uniform(-.03, .03, nr)[j]; u = (X + off + fbm(W, H, 5, 5, 2, 9) * .012) * nc; i = np.floor(u).astype(int) % nc; g = u - np.floor(u); jit = r.uniform(-.16, .16, (nr, nc)); jl = jit[j, i]; jr = jit[j, (i + 1) % nc]
    d = np.minimum(np.minimum(f, 1 - f) * H / nr, np.minimum(g, 1 - g) * W / nc); d = d - 8 - fbm(W, H, 16, 16, 4, 10) * 9; hg = np.sqrt(np.clip(1 - (1 - np.clip(d / 34, 0, 1)) ** 2, 0, 1)); id = j * nc + i
    a = rnd(nr * nc, 5)[id]; b = rnd(nr * nc, 8)[id]; col = np.ones((H, W, 3), np.float32) * hexc('#d8c6a4'); col = tone(col, smooth(.1, .9, a) * .8, '#e9d9b4'); col = tone(col, smooth(.2, .9, -a) * .8, '#b9a48e'); col = tone(col, smooth(.6, .9, b) * .6, '#c9a27c')
    n = fbm(W, H, 14, 14, 5, 12); pit = smooth(.25, .4, fbm(W, H, 40, 40, 3, 13)); col = vary(col, n, .06, .2); dm = np.sqrt(np.clip(1 - (1 - np.clip(d / 120, 0, 1)) ** 2, 0, 1)); hgt = hg * 30 + dm * 34 + n * 14 * hg - pit * 5 * hg + a * 7 * (hg > .3); img = light(col, hgt, .42, 1, 1, 2.4)
    g = (1 - smooth(0, .3, hg))[..., None]; img = img * (1 - g * .75) + hexc('#5b4358') * g * .75; save(sharpen(down(brush(img, 6), 4), .45), f'{OUT}/stone.webp', 88)
# ---------------------------------------------------------------- kaldırım (4 m)
def pave():
    W = H = 2048; id, hg, d, N = setts(W, H, 7, 5, 13, 7, 30, 10, .22, .02); a, b = rnd(N, 3)[id], rnd(N, 4)[id]
    col = np.ones((H, W, 3), np.float32) * hexc('#e4d0a8'); col = tone(col, smooth(.1, .9, a) * .8, '#f3e4c4'); col = tone(col, smooth(.2, .9, -a) * .8, '#c9ad8c'); col = tone(col, smooth(.6, .9, b) * .5, '#d8a98a'); n = fbm(W, H, 12, 12, 5, 22); col = vary(col, n, .05, .16)
    hgt = hg * 52 + n * 14 * hg + a * 9 * (hg > .3); cr = np.abs(fbm(W, H, 6, 6, 4, 34)); hgt -= (cr < .008) * smooth(.75, .9, rnd(N, 9)[id]) * 9; img = light(col, hgt, .5, 1, 1, 2.2)
    g = (1 - smooth(0, .24, hg))[..., None]; m = smooth(.1, .4, fbm(W, H, 4, 4, 3, 44))[..., None]; gc = hexc('#7a5a60') * (1 - m) + hexc('#76963f') * m; img = img * (1 - g * .72) + gc * g * .72; save(sharpen(down(brush(img, 6), 4), .45), f'{OUT}/pave.webp', 88)
# ---------------------------------------------------------------- kiremit: tonlanabilir (gri), alaturka oluklar (2,4 m)
def tiles():
    W = H = 1024; X, Y = grid(W, H); nr, nc = 6, 9; r = np.random.default_rng(3); wv = fbm(W, H, 4, 4, 2, 6) * .018; v = (Y + wv) * nr; j = np.floor(v).astype(int) % nr; f = v - np.floor(v)  # f=0 üst (gizli), f=1 alt uç
    u = (X + r.uniform(-.012, .012, nr)[j] + fbm(W, H, 5, 5, 2, 7) * .008) * nc; i = np.floor(u).astype(int) % nc; g = u - np.floor(u); id = j * nc + i; a, b = rnd(nr * nc, 5)[id], rnd(nr * nc, 6)[id]
    c = (g - .5) / .5; arch = np.sqrt(np.clip(1 - c * c, 0, 1)); end = f - .90 - .07 * arch + a * .02  # uç: yay biçimli dudak
    L = .40 + .62 * arch + .20 * np.exp(-((c + .32) / .26) ** 2) * smooth(.1, .5, f); L = L * (1 + a * .16) * (.80 + .28 * f); L *= 1 - .62 * smooth(.30, .0, f) * (.55 + .45 * (1 - arch)); L = L + .20 * np.exp(-((end + .035) / .022) ** 2) * arch
    L *= 1 - .72 * smooth(-.006, .010, end); L *= 1 + fbm(W, H, 14, 14, 4, 9) * .28; col = np.clip(L, 0, 1.3)[..., None] * np.ones(3, np.float32) * .80; col = col * lerp(np.array([.80, .70, 1.0]), np.array([1.06, 1.0, .90]), smooth(.25, .85, L)[..., None]); col = tone(col.astype(np.float32), smooth(.72, .95, b) * .30 * arch, '#fff0d0')
    save(sharpen(down(brush(np.clip(col, 0, 1).astype(np.float32), 5)), .45), f'{OUT}/tiles.webp', 88)
# ---------------------------------------------------------------- sıva: RGB tonlanabilir, yer yer dökülmüş tuğla (6 m)
def plaster():
    W = H = 2048; X, Y = grid(W, H); n = fbm(W, H, 6, 6, 5, 2); st = fbm(W, H, 30, 7, 4, 3); hole = fbm(W, H, 3, 3, 5, 23, .55); m = smooth(.33, .345, hole)
    nr, nc = 26, 11; v = Y * nr; j = np.floor(v).astype(int); f = v - j; u = X * nc + .5 * (j % 2); i = np.floor(u).astype(int) % nc; g = u - np.floor(u); d = np.minimum(np.minimum(f, 1 - f) * H / nr, np.minimum(g, 1 - g) * W / nc) - 5 - fbm(W, H, 40, 40, 2, 7) * 4
    hb = np.sqrt(np.clip(1 - (1 - np.clip(d / 12, 0, 1)) ** 2, 0, 1)); a = rnd(nr * nc, 5)[j * nc + i]
    wall = np.ones((H, W, 3), np.float32) * .84; wall = vary(wall, n, .07, .16); wall = vary(wall, st, .03, .12); brick = vary(np.ones((H, W, 3), np.float32) * hexc('#d06f4a'), a, .06, .22); brick = brick * hb[..., None] + hexc('#e3c9a4') * .78 * (1 - hb[..., None])
    col = wall * (1 - m[..., None]) + brick * m[..., None]; hgt = (1 - m) * 26 + n * 9 + st * 5 + m * hb * 10; img = light(col, hgt, .42, 1, 1.0, 2.2); save(sharpen(down(brush(img, 6), 4), .4), f'{OUT}/plaster.webp', 88); save(down(m, 4), f'{OUT}/plaster_m.webp', 80)
# ---------------------------------------------------------------- çimen (4 m)
def grass():
    W = H = 1024; rng = np.random.default_rng(4); col = np.ones((H, W, 3), np.float32) * hexc('#3f8f3a'); hg = np.zeros((H, W), np.float32); n = fbm(W, H, 4, 4, 4, 5)
    cs = [hexc(c) for c in ('#2f7d3a', '#4aa33a', '#6fc043', '#9bd84e', '#57ad3c')]; ys = np.sort(rng.uniform(0, H, 5200))
    big = np.zeros((H * 3, W * 3, 3), np.float32); 
    img = np.tile(col, (1, 1, 1)); lay = (img * 255).astype(np.uint8)
    for y in ys:
        x = rng.uniform(0, W); L = rng.uniform(26, 60); a = rng.normal(0, .5); w = rng.uniform(4, 8); q = n[int(y) % H, int(x) % W]; c = cs[int(np.clip(2 + q * 3.4 + rng.normal(0, 1), 0, 4))] * rng.uniform(.88, 1.1)
        for ox in (-W, 0, W):
            for oy in (-H, 0, H):
                if not (-80 < x + ox < W + 80 and -80 < y + oy < H + 80): continue
                bx, by = x + ox, y + oy; tx, ty = bx + np.sin(a) * L, by - np.cos(a) * L; mx, my = (bx + tx) / 2 + np.cos(a) * L * .12, (by + ty) / 2
                P = np.array([[bx - w / 2, by], [mx - w * .42, my], [tx, ty], [mx + w * .42, my], [bx + w / 2, by]], np.float32); cv2.fillPoly(lay, [np.round(P * 8).astype(np.int32)], tuple(float(v) for v in np.clip(c * .72, 0, 1) * 255), cv2.LINE_AA, 3)
                Q = np.array([[bx, by], [mx, my], [tx, ty], [mx + w * .4, my], [bx + w * .4, by]], np.float32); cv2.fillPoly(lay, [np.round(Q * 8).astype(np.int32)], tuple(float(v) for v in np.clip(c * 1.12, 0, 1) * 255), cv2.LINE_AA, 3)
    img = lay.astype(np.float32) / 255; img = vary(img, fbm(W, H, 3, 3, 3, 15), .12, .2); save(sharpen(down(brush(img, 3)), .3), f'{OUT}/grass.webp', 86)
# ---------------------------------------------------------------- toprak yol (4 m)
def dirt():
    W = H = 1024; n = fbm(W, H, 5, 5, 5, 6); col = np.ones((H, W, 3), np.float32) * hexc('#d9b27c'); col = vary(col, n, .07, .24); pts = np.random.default_rng(8).random((420, 2)); id, d = cells(W, H, pts); d = warp(d, fbm(W, H, 20, 20, 2, 2) * 6, fbm(W, H, 20, 20, 2, 3) * 6); m = np.sqrt(np.clip(1 - (1 - np.clip((d * H - 5) / 12, 0, 1)) ** 2, 0, 1)) * (rnd(420, 3)[id] > .62); col = tone(col, smooth(.0, .3, m), '#cbbba6'); hgt = n * 16 + m * 12; img = light(col, hgt, .5, 1, 1, 1.6); save(sharpen(down(brush(img, 5)), .35), f'{OUT}/dirt.webp', 86)
# ---------------------------------------------------------------- yaprak kümesi: tonlanabilir
def leaves():
    W = H = 1024; rng = np.random.default_rng(14); lay = np.full((H, W, 3), 60, np.uint8)
    for t in range(3):
        for _ in range(900 - t * 230):
            x, y = rng.uniform(0, W), rng.uniform(0, H); a = rng.uniform(0, 2 * np.pi); L = rng.uniform(46, 74); w = L * .36; v = (.36 + .22 * t) * rng.uniform(.85, 1.15); tint = np.array([1.0 + .10 * t, 1.04, .82]) if rng.random() < .8 else np.array([1.25, 1.02, .7]); th = np.linspace(0, 1, 9)
            for ox in (-W, 0, W):
                for oy in (-H, 0, H):
                    cx, cy = x + ox, y + oy
                    if not (-80 < cx < W + 80 and -80 < cy < H + 80): continue
                    pr = np.sin(th * np.pi) ** .8 * w; ax = np.array([np.cos(a), np.sin(a)]); pe = np.array([-ax[1], ax[0]]); base = np.array([cx, cy]); up = base + ax * (th * L)[:, None] + pe * pr[:, None] * .5; lo = base + ax * (th * L)[:, None] - pe * pr[:, None] * .5; mid = base + ax * (th * L)[:, None]
                    f = lambda P, c: cv2.fillPoly(lay, [np.round(P * 8).astype(np.int32)], tuple(float(q) for q in np.clip(c, 0, 1) * 255), cv2.LINE_AA, 3)
                    f(np.vstack([up, lo[::-1]]) + 5, tint * v * .45); s = 1 if pe[1] < 0 else -1; hi = up if s > 0 else lo; dk = lo if s > 0 else up
                    f(np.vstack([hi, mid[::-1]]), tint * v * 1.35); f(np.vstack([dk, mid[::-1]]), tint * v * .95)
    img = lay.astype(np.float32) / 255; save(sharpen(down(brush(img, 3)), .3), f'{OUT}/leaves.webp', 86)
def bark():
    W = H = 512; n = fbm(W, H, 9, 3, 4, 3); r = 1 - np.abs(fbm(W, H, 10, 3, 3, 9)) * 3; col = vary(np.ones((H, W, 3), np.float32) * hexc('#9a6a4c'), n, .08, .3); img = light(col, r * 14 + n * 8, .5, 1, 1, 1.4); save(down(brush(img, 4)), f'{OUT}/bark.webp', 84)
# ---------------------------------------------------------------- su: boyalı dalga kırıkları (tek kanal x2: köpük, ton)
def water():
    W = H = 1024; pts = np.random.default_rng(5).random((60, 2)); id, d = cells(W, H, pts); dx, dy = fbm(W, H, 5, 5, 3, 1) * 40, fbm(W, H, 5, 5, 3, 2) * 40; d = warp(d, dx, dy); wd = .006 + .008 * fbm(W, H, 6, 6, 3, 7); foam = smooth(wd + .006, wd - .004, d) * smooth(-.25, .2, fbm(W, H, 4, 4, 3, 8)); t = .5 + .5 * fbm(W, H, 5, 9, 4, 11) * 1.4; g = rnd(60, 4)[id] * .5 + .5
    img = np.stack([foam, np.clip(t, 0, 1), blur(g.astype(np.float32), 4)], -1).astype(np.float32); save(down(img), f'{OUT}/water.webp', 86)
# ---------------------------------------------------------------- kumaş, kürk, boya ayrıntıları: gri çarpan
def fur():
    W = H = 512; rng = np.random.default_rng(3); a = np.full((H, W), .5, np.float32)
    for _ in range(3800):
        x, y = rng.uniform(0, W), rng.uniform(0, H); L = rng.uniform(16, 34); an = np.pi / 2 + rng.normal(0, .35); v = rng.uniform(.34, .70); 
        for ox in (-W, 0, W):
            for oy in (-H, 0, H):
                p, q = (x + ox, y + oy), (x + ox + np.cos(an) * L, y + oy + np.sin(an) * L)
                if -40 < p[0] < W + 40 and -40 < p[1] < H + 40: cv2.line(a, tuple(int(c * 8) for c in p), tuple(int(c * 8) for c in q), float(v), 2, cv2.LINE_AA, 3)
    save(down(blur(a, .8)), f'{OUT}/fur.webp', 84)
def noise():
    W = H = 512; img = np.stack([.5 + .5 * fbm(W, H, 4, 4, 5, 1) * 1.5, .5 + .5 * fbm(W, H, 16, 16, 3, 2) * 1.5, smooth(.18, .24, fbm(W, H, 8, 8, 4, 3))], -1); save(down(brush(np.clip(img, 0, 1).astype(np.float32), 3)), f'{OUT}/noise.webp', 88)
for f in (road, planks, wood, curb, wall, stone, pave, tiles, plaster, grass, dirt, leaves, bark, water, fur, noise):
    if want(f.__name__): f(); print(f.__name__, flush=True)
