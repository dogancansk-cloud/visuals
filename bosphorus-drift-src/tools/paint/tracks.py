"""Kapalıçarşı, Boğaz ve Sultanahmet'e özel boyalı dokular. Yazı tipi: /tmp/bd.ttf ve /tmp/bdx.ttf (assets/font/bd-latin.woff2 ve bd-ext.woff2, TTF)."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
import PIL.Image as I, PIL.ImageDraw as ID, PIL.ImageFont as IF
OUT = sys.argv[1]; only = set(sys.argv[2:]); os.makedirs(OUT, exist_ok=True)
def want(n): return not only or n in only
def rnd(n, seed): return np.random.default_rng(seed).uniform(-1, 1, n).astype(np.float32)
exec(open(os.path.join(os.path.dirname(__file__), 'tiles.py')).read().split('def setts')[1].join(['def setts', '']).split('def road')[0])

# ---------------------------------------------------------------- çizim yüzeyi: maske + renk + kabartma
class Cv:
    """renk ve yükseklik tuvali; wrap: döşenebilir çizim"""
    def __init__(s, W, H, base, wrap=False):
        s.W, s.H, s.wrap = W, H, wrap; s.col = np.ones((H, W, 3), np.float32) * hexc(base); s.h = np.zeros((H, W), np.float32); s.X, s.Y = np.meshgrid(np.arange(W, dtype=np.float32) + .5, np.arange(H, dtype=np.float32) + .5)
    def _off(s): return [(a * s.W, b * s.H) for a in (-1, 0, 1) for b in (-1, 0, 1)] if s.wrap else [(0, 0)]
    def poly(s, P):
        m = np.zeros((s.H, s.W), np.uint8)
        for ox, oy in s._off(): cv2.fillPoly(m, [np.round((np.array(P, np.float32) + (ox, oy)) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4)
        return m.astype(np.float32) / 255
    def rect(s, x, y, w, h, r=0):
        m = np.zeros((s.H, s.W), np.float32)
        for ox, oy in s._off():
            qx = np.abs(s.X - (x + w / 2 + ox)) - w / 2 + r; qy = np.abs(s.Y - (y + h / 2 + oy)) - h / 2 + r; d = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r; m = np.maximum(m, np.clip(.5 - d, 0, 1))
        return m
    def ell(s, cx, cy, rx, ry=None, a=0):
        ry = ry or rx; m = np.zeros((s.H, s.W), np.float32); c, sn = np.cos(a), np.sin(a)
        for ox, oy in s._off():
            dx, dy = s.X - cx - ox, s.Y - cy - oy; u, v = (dx * c + dy * sn) / rx, (-dx * sn + dy * c) / ry; m = np.maximum(m, np.clip((1 - np.hypot(u, v)) * min(rx, ry) + .5, 0, 1))
        return m
    def line(s, P, w):
        m = np.zeros((s.H, s.W), np.uint8)
        for ox, oy in s._off(): cv2.polylines(m, [np.round((np.array(P, np.float32) + (ox, oy)) * 16).astype(np.int32)], False, 255, max(1, int(round(w))), cv2.LINE_AA, 4)
        return m.astype(np.float32) / 255
    def rose(s, cx, cy, R, n, k=.45, p=1., rot=0.):
        """n yapraklı gül: k girinti derinliği"""
        m = np.zeros((s.H, s.W), np.float32)
        for ox, oy in s._off():
            dx, dy = s.X - cx - ox, s.Y - cy - oy; r = np.hypot(dx, dy); t = np.arctan2(dy, dx) + rot; q = R * (1 - k + k * np.abs(np.cos(t * n / 2)) ** p); m = np.maximum(m, np.clip(q - r + .5, 0, 1))
        return m
    def star(s, cx, cy, R, r2, n, rot=0.): return s.poly([(cx + np.cos(rot + k * np.pi / n) * (R if k % 2 == 0 else r2), cy + np.sin(rot + k * np.pi / n) * (R if k % 2 == 0 else r2)) for k in range(2 * n)])
    def put(s, m, c, up=0., dome=0., r=10., a=1.):
        """maskeyi boya; up: düz kabartı, dome: kubbeleşen kabartı"""
        c = hexc(c) if isinstance(c, str) else np.array(c, np.float32); k = (m * a)[..., None]; s.col = s.col * (1 - k) + c * k
        if dome: d = cv2.distanceTransform((m > .5).astype(np.uint8), cv2.DIST_L2, 5); t = np.clip(d / r, 0, 1); s.h += dome * np.sqrt(np.clip(1 - (1 - t) ** 2, 0, 1))
        if up: s.h += up * m
        return s
    def glow(s, cx, cy, r, c, a): g = np.exp(-(((s.X - cx) ** 2 + (s.Y - cy) ** 2) / (r * r)))[..., None] * a; s.col = s.col * (1 - g) + hexc(c) * g; return s
    def shadow(s, m, dx, dy, b, a): k = np.roll(np.roll(blur(m, b), int(dy), 0), int(dx), 1) * a; s.col = s.col * (1 - k[..., None] * np.array([.8, .9, .6])); return s
    def lit(s, amp=.6, ao=1., edge=1., sc=2.): return light(s.col, s.h, amp, ao, edge, sc)
def leaf(cv, x, y, a, L, w, c, up=6):
    t = np.linspace(0, 1, 9); ax = np.array([np.cos(a), np.sin(a)]); pe = np.array([-ax[1], ax[0]]); pr = np.sin(t * np.pi) ** .8 * w; B = np.array([x, y]); P = np.vstack([B + ax * (t * L)[:, None] + pe * pr[:, None] * .5, (B + ax * (t * L)[:, None] - pe * pr[:, None] * .5)[::-1]]); cv.put(cv.poly(P), c, up)
def tulip(cv, x, y, s, a, c, c2, st='#2f8a4a'):
    """çini lalesi: sap, iki yaprak, üç dilimli çiçek"""
    ca, sa = np.cos(a), np.sin(a); R = lambda u, v: (x + (u * ca - v * sa) * s, y + (u * sa + v * ca) * s)
    cv.put(cv.line([R(0, 0), R(.05, -.5), R(0, -1.0)], s * .09), st, 3); leaf(cv, *R(0, -.1), a - np.pi / 2 - .75, s * .8, s * .2, st, 3); leaf(cv, *R(0, -.1), a - np.pi / 2 + .75, s * .8, s * .2, st, 3)
    cv.put(cv.poly([R(-.05, -.95), R(-.30, -1.15), R(-.34, -1.75), R(-.14, -1.45), R(0, -1.95), R(.14, -1.45), R(.34, -1.75), R(.30, -1.15), R(.05, -.95)]), c, 8); cv.put(cv.poly([R(0, -1.0), R(-.13, -1.3), R(0, -1.72), R(.13, -1.3)]), c2, 3)
def finish(img, n, r=5, f=2, sh=.45, q=88): save(sharpen(down(brush(img, r), f), sh), f'{OUT}/{n}.webp', q)
NAVY, COB, TURQ, CORAL, CREAM, GOLD, LEAF = '#17336e', '#1f58b8', '#19a7a4', '#e2482f', '#fdf1d6', '#f2b02a', '#3f9a4e'

# ================================================================= KAPALIÇARŞI
def kc_road():
    """iri mermer döşeme, iki kenarda mozaik şerit (14 x 12 m)"""
    W = H = 2048; id, hg, d, N = setts(W, H, 10, 8, 31, 5, 20, 5, .16, .006); a, b = rnd(N, 1)[id], rnd(N, 2)[id]; X, Y = grid(W, H)
    col = np.ones((H, W, 3), np.float32) * hexc('#d8bb92'); col = tone(col, smooth(.0, .8, a) * .9, '#ecd6ae'); col = tone(col, smooth(.2, .9, -a) * .85, '#bf9a80'); col = tone(col, smooth(.55, .85, b) * .8, '#c9a5a8'); col = tone(col, smooth(.55, .85, -b) * .6, '#e8c08a')
    ve = np.abs(warp(fbm(W, H, 5, 5, 4, 33), (id * 377) % W, (id * 131) % H)); col = tone(col, smooth(.03, .0, ve) * .35, '#fff0d8'); col = tone(col, smooth(.012, .0, np.abs(ve - .16)) * .30, '#8a6a70')
    tr = np.exp(-((X - .33) / .085) ** 2) + np.exp(-((X - .67) / .085) ** 2); st = fbm(W, H, 40, 3, 3, 61); col = tone(col, tr * (.22 + .25 * st), '#f3e2c4')
    n = fbm(W, H, 20, 20, 4, 21); col = vary(col, n, .05, .13); hgt = hg * (34 - 10 * np.clip(tr, 0, 1)) + a * 6 * (hg > .3) + n * 4 * hg
    e = np.minimum(X, 1 - X); band = smooth(.024, .0255, e) * (1 - smooth(.0725, .074, e)); inner = smooth(.029, .030, e) * (1 - smooth(.068, .0695, e)); w = (e - .049) / .0195; k = Y * 32; f = k - np.floor(k); dia = np.abs(w) + np.abs(f - .5) * 2
    odd = (np.floor(k).astype(int) % 2 == 0)
    for m, c in ((band, GOLD), (inner, NAVY)): col = tone(col, m, c)
    m = inner * (1 - smooth(.86, .92, dia)); col = np.where((m > .5)[..., None], np.where(odd[..., None], hexc(CREAM), hexc(TURQ)), col); m2 = inner * (1 - smooth(.40, .46, dia)); col = np.where((m2 > .5)[..., None], np.where(odd[..., None], hexc(CORAL), hexc(CREAM)), col).astype(np.float32)
    grout = np.minimum(np.abs(dia - .89) * .0195 * W, np.minimum(f, 1 - f) * H / 32 + 99 * (dia < .8)); chip = smooth(.36, .42, fbm(W, H, 22, 22, 4, 71)); col = tone(col, band * chip * .7, '#cdb79a')
    hgt = hgt * (1 - band) + band * (30 + 5 * smooth(1, 4, grout) - 6 * chip); img = light(col, hgt, .55, 1.0, .9, 2); g = ((1 - smooth(0, .24, hg)) * (1 - band))[..., None]; img = img * (1 - g * .7) + hexc('#6a4048') * g * .7
    img *= (1 - .16 * smooth(.03, 0, e))[..., None]; finish(img, 'kc_road', 5, q=86)
def kc_curb():
    """kilim şerit (1,1 x 6 m)"""
    W, H = 512, 2048; X, Y = grid(W, H); K = 32; qx = (np.floor(X * K) + .5) / K; qy = (np.floor(Y * K * 4) + .5) / (K * 4); ux = np.abs(qx - .5); per = 4; fy = (qy * per) % 1; kk = np.floor(qy * per).astype(int) % 2; uy = np.abs(fy - .5)
    col = np.ones((H, W, 3), np.float32) * hexc('#c8281f'); d = ux * 1.55 + uy * 1.25; A = np.where((kk == 0)[..., None], hexc(NAVY), hexc('#167a74')); 
    for lim, c in ((.62, hexc(CREAM)), (.56, A), (.40, hexc(GOLD)), (.34, hexc('#c8281f')), (.20, hexc(CREAM)), (.13, A)): col = np.where((d < lim)[..., None], c, col)
    d2 = ux * 1.55 + np.minimum(fy, 1 - fy) * 1.25; 
    for lim, c in ((.24, hexc(GOLD)), (.17, hexc(NAVY)), (.08, hexc(CREAM))): col = np.where((d2 < lim)[..., None], c, col)
    e = np.minimum(qx, 1 - qx); z = ((qy * K * 2) % 1 < .5); col = np.where((e < .13)[..., None], np.where(z[..., None], hexc(CREAM), hexc(NAVY)), col); col = np.where((e < .07)[..., None], hexc(GOLD), col).astype(np.float32); col = np.where((np.abs(e - .14) < .012)[..., None], hexc(GOLD), col).astype(np.float32)
    n = fbm(W, H, 6, 24, 4, 7); rib = np.sin(Y * H * np.pi / 8 + fbm(W, H, 6, 24, 2, 8) * 4); th = np.sin(X * W * np.pi / 9 + (np.floor(Y * H / 16) % 2) * np.pi); col = vary(col, n, .05, .16); col = vary(col, th * rib, .0, .09); col = tone(col, smooth(.42, .52, fbm(W, H, 10, 40, 4, 12)) * .35, '#e8cfa8')
    hgt = rib * 2.4 + th * 1.6 + n * 8 + 22 * np.sqrt(np.clip(1 - (1 - np.clip(np.minimum(X, 1 - X) * W / 40, 0, 1)) ** 2, 0, 1)); finish(light(col, hgt, .5, 1, .7, 2), 'kc_curb', 4, q=86)
def kc_wall():
    """oyma ceviz tezgâh, çini panolar, sarı pirinç üst kiriş (3 m; v=1 üst)"""
    W, H = 1536, 512; c = Cv(W, H, '#8a4a26', True); T = H * .20
    for k in range(2):  # iki pano
        x0 = k * W / 2; c.put(c.rect(x0 + 10, T + 14, W / 2 - 20, H - T - 34, 8), '#a55f30', 12); c.put(c.rect(x0 + 40, T + 42, W / 2 - 80, H - T - 92, 6), GOLD, 5); c.put(c.rect(x0 + 50, T + 52, W / 2 - 100, H - T - 112, 4), '#fff6e2' if k else '#1f62c8', -16); cx, cy = x0 + W / 4, T + (H - T) / 2 - 2
        A, B, D = (COB, CORAL, TURQ) if k else (CREAM, '#ffd23a', '#7fe0ea')
        c.put(c.rose(cx, cy, 118, 8, .30, .8), A, 5); c.put(c.rose(cx, cy, 92, 8, .30, .8), D, 3); c.put(c.rose(cx, cy, 62, 8, .42, .8, np.pi / 8), B, 4); c.put(c.ell(cx, cy, 20), CREAM if k else COB, 4)
        for sx in (-1, 1):
            tulip(c, cx + sx * 205, cy + 92, 92, 0, B, CREAM if not k else GOLD, '#1f8a5a' if k else '#9ff0c8'); c.put(c.rose(cx + sx * 292, cy, 34, 6, .35), A, 4); c.put(c.ell(cx + sx * 292, cy, 11), B, 3)
            for u in (-1, 1): leaf(c, cx + sx * 134, cy + u * 26, (0 if sx > 0 else np.pi) + u * .7 * sx, 62, 22, D if k else '#9ff0c8', 3)
    c.put(c.rect(-20, 0, W + 40, T - 2), '#ffb91e', 26); n = fbm(W, H, 24, 8, 4, 3); gr = fbm(W, H, 6, 60, 4, 5)
    for i in range(16): c.put(c.ell((i + .5) * W / 16, T * .52, 17), '#e08a10' if i % 2 else '#fff0c0', 7)
    c.put(c.rect(-20, H - 22, W + 40, 30), '#5a2c1a', 6); wood = (np.abs(c.col - hexc('#8a4a26')).sum(-1) < .02) | (np.abs(c.col - hexc('#a55f30')).sum(-1) < .02); c.col = vary(c.col, gr * np.where(wood, 1.6, .35), .05, .24); c.col = vary(c.col, n, .04, .12); chip = smooth(.40, .46, fbm(W, H, 18, 9, 4, 24)); c.col = tone(c.col, chip * .6, '#b0743f'); c.h += gr * 4 * wood - chip * 3
    img = c.lit(.55); V = 1 - (c.Y / H); img *= (.60 + .40 * smooth(0, .35, V))[..., None]; finish(img, 'kc_wall', 5)
def kc_vault():
    """tonoz kalem işi (10 m yay x 5 m); v kenarları kemere değer"""
    W, H = 2048, 1024; c = Cv(W, H, '#f7e6c0', True); n = fbm(W, H, 8, 4, 5, 2); st = fbm(W, H, 30, 7, 4, 3)
    for y0, s in ((0, 1), (H, -1)):  # kemer boyunca kuşak
        c.put(c.rect(-10, min(y0, y0 + s * 92), W + 20, 92), '#cf3d2b', 0); c.put(c.rect(-10, min(y0 + s * 80, y0 + s * 92), W + 20, 12), GOLD, 4); c.put(c.rect(-10, min(y0 + s * 104, y0 + s * 112), W + 20, 8), COB, 0)
        for k in range(16): x = (k + .5) * W / 16; c.put(c.rose(x, y0 + s * 42, 30, 6, .4), CREAM, 2); c.put(c.ell(x, y0 + s * 42, 10), GOLD, 2); [leaf(c, x + q * 34, y0 + s * 42, 0 if q > 0 else np.pi, 28, 16, '#8fd0c0', 0) for q in (-1, 1)]
        t = np.linspace(0, 1, 161); vy = y0 + s * (170 + 26 * np.sin(t * np.pi * 16)); c.put(c.line(np.stack([t * W, vy], 1), 8), LEAF, 0)
        for k in range(32): x = (k + .5) * W / 32; yy = y0 + s * (170 + 26 * np.sin((k + .5) / 32 * np.pi * 16)); leaf(c, x, yy, s * (np.pi / 2 if k % 2 else -np.pi / 2) + .5, 50, 24, '#5fb060' if k % 3 else TURQ, 0); (k % 4 == 1) and (c.put(c.rose(x + 22, yy, 26, 5, .4), CORAL), c.put(c.ell(x + 22, yy, 9), GOLD))
    for k in range(2):  # göbek gülleri ve aralarında küçük yıldızlar
        cx, cy = (k + .5) * W / 2, H / 2
        for R, nn, dp, col, rot in ((258, 16, .10, COB, 0), (244, 16, .10, '#f7e6c0', 0), (226, 12, .26, TURQ, 0), (196, 12, .30, '#f7e6c0', 0), (176, 12, .30, COB, np.pi / 12), (128, 8, .34, GOLD, 0), (112, 8, .36, CORAL, 0), (62, 8, .35, CREAM, np.pi / 8), (26, 1, 0, COB, 0)): c.put(c.rose(cx, cy, R, nn, dp, .9, rot), col, 0)
        for q in range(12): a = q * np.pi / 6 + np.pi / 12; c.put(c.ell(cx + np.cos(a) * 212, cy + np.sin(a) * 212, 13), CORAL); leaf(c, cx + np.cos(a) * 268, cy + np.sin(a) * 268, a, 46, 22, '#5fb060')
        x2 = k * W / 2
        for R, nn, dp, col, rot in ((96, 8, .4, CORAL, 0), (76, 8, .42, '#f7e6c0', 0), (58, 8, .4, COB, np.pi / 8), (24, 1, 0, GOLD, 0)): c.put(c.rose(x2, cy, R, nn, dp, .9, rot), col, 0)
        for u in (-1, 1): c.put(c.line([(x2, cy + u * 98), (x2, cy + u * 170)], 7), LEAF); [leaf(c, x2, cy + u * 130, u * np.pi / 2 + q, 60, 26, TURQ) for q in (-.8, .8)]; c.put(c.rose(x2, cy + u * 184, 28, 5, .4), CORAL)
    wear = smooth(.18, .5, fbm(W, H, 12, 6, 5, 40)); c.col = tone(c.col, wear * .42, '#f3dfb6'); c.col = vary(c.col, n, .07, .13); c.col = vary(c.col, st, .03, .08); c.h += n * 16 + st * 6; finish(c.lit(.42, sc=2.2), 'kc_vault', 5, q=84)
def kc_dome():
    """kubbe göbeği: aşağıdan bakış"""
    W = H = 1024; c = Cv(W, H, '#f7e6c0'); cx = cy = W / 2
    for R, n, dp, col, rot in ((512, 1, 0, COB, 0), (490, 1, 0, GOLD, 0), (474, 1, 0, '#f7e6c0', 0), (456, 24, .16, TURQ, 0), (410, 24, .18, '#f7e6c0', 0), (384, 24, .10, CORAL, 0), (352, 1, 0, '#f7e6c0', 0), (338, 1, 0, COB, 0), (318, 16, .34, '#cfe8f0', 0), (250, 16, .40, COB, np.pi / 16), (214, 16, .36, GOLD, 0), (176, 1, 0, CORAL, 0), (160, 1, 0, CREAM, 0)): c.put(c.rose(cx, cy, R, n, dp, .9, rot), col)
    for q in range(24): a = q * np.pi / 12 + np.pi / 24; c.put(c.ell(cx + np.cos(a) * 440, cy + np.sin(a) * 440, 15), CORAL); q % 3 == 1 and leaf(c, cx + np.cos(a) * 262, cy + np.sin(a) * 262, a, 70, 30, LEAF)
    n = fbm(W, H, 6, 6, 5, 2); c.col = tone(c.col, smooth(.2, .5, fbm(W, H, 9, 9, 5, 40)) * .35, '#f3dfb6'); c.col = vary(c.col, n, .07, .13); c.h += n * 10; img = c.lit(.4); r = np.hypot(c.X - cx, c.Y - cy) / cx; img *= (1.06 - .42 * smooth(.45, 1.0, r))[..., None]; finish(np.clip(img, 0, 1), 'kc_dome', 4)
RUG = [('#b92a22', NAVY, GOLD, CREAM), ('#1f3f8a', CORAL, CREAM, GOLD), ('#d08a24', '#7a1f2a', CREAM, NAVY), ('#6a2458', GOLD, '#e8a8c0', CREAM), ('#17705e', CREAM, CORAL, GOLD), ('#d2502e', '#2a2a5a', '#f6d38a', TURQ)]
def rugpaint(W, H, k, fringe=True):
    """tek halı: bordür, göbek, köşebent, saçak"""
    A, B, C_, D = RUG[k]; c = Cv(W, H, A); w, h = W, H; s = W / 256
    def fr(i, col): c.put(c.rect(i * s, (i + 8) * s, w - 2 * i * s, h - 2 * (i + 8) * s), col, 1)
    fr(4, A); fr(14, C_); fr(18, B); fr(50, C_); fr(54, A)
    nb = 9; 
    for q in range(nb):
        y = (38 + (h / s - 76) * (q + .5) / nb) * s
        for x in (34, 256 - 34): c.put(c.rose(x * s, y, 13 * s, 6, .35), C_ if q % 2 else D); c.put(c.ell(x * s, y, 4.5 * s), A)
    for q in range(4):
        for y in (42, h / s - 42): c.put(c.rose((62 + q * 44) * s, y * s, 12 * s, 6, .35), D if q % 2 else C_); c.put(c.ell((62 + q * 44) * s, y * s, 4 * s), A)
    cx, cy = w / 2, h / 2; q = np.abs(c.X - cx) / (62 * s) + np.abs(c.Y - cy) / (140 * s)
    for lim, col in ((1.0, C_), (.93, B), (.72, D), (.66, A), (.40, C_), (.32, B)): c.put(np.clip((lim - q) * 40 + .5, 0, 1), col)
    c.put(c.rose(cx, cy, 20 * s, 8, .4), D); c.put(c.ell(cx, cy, 6 * s), A)
    for u in (-1, 1):
        for v in (-1, 1): X0, Y0 = cx + u * 72 * s, cy + v * (h / 2 - 66 * s); c.put(c.rose(X0 - u * 14 * s, Y0 - v * 14 * s, 26 * s, 4, .3), B); c.put(c.rose(X0 - u * 14 * s, Y0 - v * 14 * s, 14 * s, 6, .35), C_)
        c.put(c.rose(cx, cy + u * 160 * s, 17 * s, 6, .4), D)
    n = fbm(W, H, 4, 8, 4, 7 + k); rib = np.sin(c.Y * np.pi / (4.2 * s / 2)); c.col = vary(c.col, n, .05, .18); c.col = vary(c.col, rib, 0, .05); fold = np.sin(c.X / W * np.pi * 5 + k + n * .8); c.h += n * 6 + rib * 1.2 + fold * 5; img = c.lit(.5, sc=1.4 * s)
    if fringe:
        e = np.minimum(c.Y, H - c.Y) / s; m = (e < 10) ; img[m] = (hexc('#f7ead0') * (.72 + .28 * np.sin(c.X * np.pi / (3.2 * s / 2)))[..., None])[m]
    return img
def kc_rug():
    w, h = 384, 768; o = np.zeros((h * 2, w * 3, 3), np.float32)
    for k in range(6): o[(k // 3) * h:(k // 3 + 1) * h, (k % 3) * w:(k % 3 + 1) * w] = rugpaint(w, h, k)
    finish(np.clip(o, 0, 1), 'kc_rug', 3, sh=.5)

# ---------------------------------------------------------------- dükkân içleri: 12 dükkân (4 x 3), her biri raflı ve ışıklı
def shop_base(W, H, wall='#6a3a24', shelves=(.36, .68), seed=1):
    c = Cv(W, H, wall); pl = fbm(W, H, 14, 2, 3, seed); c.col = vary(c.col, pl, .06, .3); g = np.exp(-(((c.X / W - .5) / .55) ** 2 + ((c.Y / H - .05) / .75) ** 2))[..., None]; c.col = c.col * (.62 + .9 * g) + hexc('#ffb45a') * g * .20
    for y in shelves: c.shadow(c.rect(0, H * y, W, 14), 0, 26, 9, .75); c.put(c.rect(0, H * y, W, 17), '#c07a40', 14); c.put(c.rect(0, H * y, W, 5), '#eeb06a', 3)
    return c
def ball(c, x, y, rx, ry, col, hi=.5, r=None): c.shadow(c.ell(x, y, rx, ry), rx * .10, ry * .22, 5, .45); c.put(c.ell(x, y, rx, ry), col, 0, min(rx, ry) * .62, min(rx, ry)); c.put(c.ell(x - rx * .32, y - ry * .38, rx * .20, ry * .16), '#ffffff', a=hi)
def shop0(W, H):  # halı
    c = shop_base(W, H, shelves=(), seed=3); img = c.lit(.5)
    for k, x in enumerate((.03, .275, .52, .765)):
        w, h = int(W * .215), int(H * .74); r = cv2.resize(rugpaint(256, 400, (k * 2 + 1) % 6), (w, h), interpolation=cv2.INTER_AREA); X0, Y0 = int(x * W), int(H * .02); img[Y0 + 10:Y0 + h + 14, X0 + 8:X0 + w + 12] *= .45; img[Y0:Y0 + h, X0:X0 + w] = r
    c2 = Cv(W, H, '#000000'); cols = ['#c8322c', '#2456b8', '#e0962c', '#8a2c7a', '#1f9a6a', '#e8553a', '#c8322c', '#2456b8']; m = np.zeros((H, W), np.float32)
    for k in range(8):
        x, y = (k + .5) * W / 8, H * .885; e = c2.ell(x, y, W * .058, W * .058); m = np.maximum(m, e); c2.put(e, cols[k], 0, 22, 40)
        for q, cc in ((.045, CREAM), (.036, cols[k]), (.026, CREAM), (.017, cols[k]), (.008, CREAM)): c2.put(c2.ell(x, y, W * q), cc)
    i2 = c2.lit(.6); sh = np.roll(blur(m, 8), 10, 1)[..., None]; img = img * (1 - sh * .6); return img * (1 - m[..., None]) + i2 * m[..., None]
def shop1(W, H):  # kuyumcu
    c = shop_base(W, H, '#3a1f4a', (.40, .72), 5); c.put(c.rect(0, H * .42, W, H * .29), '#7a1f3a', a=.55); c.put(c.rect(0, H * .745, W, H * .26), '#1f2f6a', a=.6)
    for k in range(4):
        x = (k + .5) * W / 4; c.put(c.poly([(x - 34, H * .40), (x - 62, H * .30), (x - 30, H * .17), (x - 18, H * .06), (x + 18, H * .06), (x + 30, H * .17), (x + 62, H * .30), (x + 34, H * .40)]), '#241830', 0, 24, 40)
        for R, n in ((44, 9), (30, 7)):
            for q in range(n): a = np.pi * (q + .5) / n; c.put(c.ell(x + np.cos(a) * R, H * .17 + np.sin(a) * R * 1.05, 7), '#ffd23a', 0, 6, 7)
        c.put(c.star(x, H * .17 + 56, 15, 7, 6), '#ff4a5a', 0, 6, 8)
    for k in range(11): x = (k + .5) * W / 11; R = 26; m = c.ell(x, H * .60, R) - c.ell(x, H * .60, R - 11); c.put(np.clip(m, 0, 1), '#ffcf2a', 0, 9, 6); k % 2 and c.put(c.ell(x, H * .60 - R + 4, 9), ['#2ad0c0', '#ff4a6a', '#6a8aff'][k % 3], 0, 7, 8)
    for k in range(9): x = (k + .5) * W / 9; ball(c, x, H * .86, 24, 20, '#ffd84a', .7); c.put(c.ell(x, H * .86, 9), ['#e8304a', '#1fb0a0', '#3a6aff'][k % 3], 0, 6, 8)
    img = c.lit(.7); [None for _ in ()]; return np.clip(img * 1.08, 0, 1)
def shop2(W, H):  # fener
    c = shop_base(W, H, '#4a2444', (), 7); r = np.random.default_rng(4); P = ['#ff4a3a', '#2a9aff', '#ffc21a', '#2fd08a', '#c06bff', '#ff8a1f', '#23d0d0']
    L = [((k + .5 + .25 * (j % 2)) * W / 7, H * (.20 + .28 * j) + r.uniform(-14, 14), r.uniform(36, 48), k + j * 3) for j in range(3) for k in range(7)]
    for x, y, s, q in L:
        c.put(c.line([(x, 0), (x, y - s)], 4), '#e8b85a'); c.glow(x, y, s * 1.7, P[q % 7], .55)
    for x, y, s, q in L:
        m = c.ell(x, y, s * .82, s); c.put(m, P[q % 7], 0, s * .5, s * .8); a = np.arctan2(c.Y - y, c.X - x); rr = np.hypot((c.X - x) / .82, c.Y - y) / s; pat = (np.floor(a / (np.pi / 6)) + np.floor(rr * 4)) % 2; c.col = tone(c.col, m * pat * .75, ['#fff6c0', '#e8f8ff', '#ff7a3a', '#fff0a0'][q % 4]); c.put(c.ell(x, y, s * .25), '#fffbe0', a=.9); c.put(c.rect(x - s * .3, y - s - 8, s * .6, 14, 4), '#d89a2a', 0, 7, 6); c.put(c.ell(x, y + s + 5, 7), '#d89a2a', 0, 5, 6)
    return np.clip(c.lit(.45, .6) * 1.12, 0, 1)
def shop3(W, H):  # baharat
    c = shop_base(W, H, '#5a3a24', (.33,), 9); S = ['#e23a18', '#ffb21a', '#8a4a1c', '#e0c81c', '#b8281c', '#5aa02c', '#f07a1c', '#6a2a4a']
    for k in range(9): x = (k + .5) * W / 9; c.shadow(c.rect(x - 27, H * .33 - 88, 54, 88, 12), 4, 6, 5, .5); c.put(c.rect(x - 27, H * .33 - 88, 54, 88, 12), '#d8f0f0', 0, 14, 20); c.put(c.rect(x - 22, H * .33 - 62, 44, 56, 8), S[(k * 3) % 8], 3); c.put(c.rect(x - 24, H * .33 - 98, 48, 16, 5), '#c8862a', 0, 8, 8)
    for j, (y, n) in enumerate(((.74, 7), (.98, 6))):
        for k in range(n):
            x = (k + .5) * W / n; w = W / n * .47; col = S[(k * 3 + j * 2) % 8]; P = [(x - w, H * y)] + [(x + (t - .5) * 2 * w, H * y - 92 * (1 - abs((t - .5) * 2) ** 1.5) ** 1.0) for t in np.linspace(0, 1, 15)] + [(x + w, H * y)]
            m = c.poly(P); c.shadow(m, 4, 4, 6, .5); c.put(m, col, 0, 40, 60); c.put(c.rect(x - w - 4, H * y - 14, w * 2 + 8, 60, 10), '#d8b484', 0, 16, 16); c.put(c.rect(x - w - 4, H * y - 14, w * 2 + 8, 12, 5), '#f3dcb0', 6)
    for sx in (.02, .98):
        for q in range(9): ball(c, W * sx + (12 if q % 2 else -8), H * .06 + q * 20, 11, 18, '#e02a1c' if q % 3 else '#ffb21a', .5)
    c.col = vary(c.col, fbm(W, H, 60, 40, 2, 3), .03, .16); return c.lit(.6)
def plate(c, x, y, R, k):
    a = [(COB, TURQ, CORAL), (TURQ, COB, GOLD), (CORAL, COB, TURQ), (COB, CORAL, LEAF)][k % 4]; c.shadow(c.ell(x, y, R), 5, 9, 6, .55); c.put(c.ell(x, y, R), '#ffffff', 0, 12, 18); c.put(c.ell(x, y, R * .90), a[0]); c.put(c.ell(x, y, R * .78), '#fdf8ea', -3); n = [8, 6, 10, 8][k % 4]; c.put(c.rose(x, y, R * .72, n, .5, .9), a[1]); c.put(c.rose(x, y, R * .52, n, .45, .9, np.pi / n), '#fdf8ea'); c.put(c.rose(x, y, R * .42, n, .4), a[2]); c.put(c.ell(x, y, R * .15), GOLD)
def shop4(W, H):  # çini
    c = shop_base(W, H, '#1f4a6a', (.345, .675), 11)
    for j in range(3):
        for k in range(6): plate(c, (k + .5) * W / 6, H * (.345 * j + .175) - (0 if j else 2), 56, k * 3 + j) if (k + j) % 3 != 2 else (c.put(c.poly([((k + .5) * W / 6 + u * (18 if t < .25 else 40 * np.sin(min(1, (t - .15) * 1.15) * np.pi) ** .6 + 12), H * (.345 * j + .30) - (1 - t) * 128) for u, T in ((-1, np.linspace(0, 1, 12)), (1, np.linspace(1, 0, 12))) for t in T]), ['#1f7ad8', '#19a7a4', '#ffffff'][(k + j) % 3], 0, 28, 34), c.put(c.rose((k + .5) * W / 6, H * (.345 * j + .30) - 52, 20, 6, .4), CORAL if (k + j) % 3 == 2 else CREAM))
    return c.lit(.65)
def shop5(W, H):  # lokum
    c = shop_base(W, H, '#a8486a', (.34, .67), 13); S = ['#ff7aa0', '#ffe07a', '#8fe6c0', '#fff6f0', '#d09aff', '#ff9a4a', '#ff4a6a']
    for k in range(7): x = (k + .5) * W / 7; c.put(c.rect(x - 38, H * .34 - 108, 76, 108, 16), '#e8fbff', 0, 16, 24, .6); [ball(c, x - 24 + (q % 4) * 16 + (q // 4 % 2) * 6, H * .34 - 14 - (q // 4) * 17, 11, 11, S[(q * 3 + k) % 7], .7) for q in range(18)]; c.put(c.rect(x - 34, H * .34 - 122, 68, 20, 8), '#e8b23a', 0, 9, 9)
    for j, y in enumerate((.67, 1.0)):
        for k in range(5):
            x = (k + .5) * W / 5; c.put(c.rect(x - 70, H * y - 16, 140, 18, 5), '#ffd86a', 6)
            for r in range(4):
                for q in range(5 - r): cx = x + (q - (4 - r) / 2) * 27; cy = H * y - 30 - r * 25; c.put(c.rect(cx - 13, cy - 12, 26, 25, 6), S[(k * 2 + j * 3) % 7] if (q + r) % 2 else S[(k * 2 + j * 3 + 1) % 7], 0, 11, 9); c.put(c.rect(cx - 10, cy - 10, 14, 5, 2), '#ffffff', a=.6)
    return np.clip(c.lit(.6) * 1.05, 0, 1)
def shop6(W, H):  # şal
    c = shop_base(W, H, '#3a2a5a', (), 15); S = ['#e8405a', '#2a8aff', '#ffc22a', '#2fc48a', '#a85aff', '#ff8a3a', '#fff2e0', '#1fa8a8', '#c8283a', '#ff7ab8', '#5ac83a']; n = 11
    for k in range(n):
        x0 = k * W / n + 3; w = W / n - 6; L = H * (.80 + .14 * np.sin(k * 2.3)); m = c.rect(x0, H * .05, w, L, 6); c.shadow(m, 6, 6, 5, .5); c.put(m, S[k], 0); u = (c.X - x0) / w; c.h += m * (11 * np.sin(u * np.pi * 3.0 + np.sin(c.Y / 70 + k) * .5) + 8); c.col = tone(c.col, m * (((c.Y + k * 31) // 46) % 3 == 0) * .55, S[(k * 5 + 3) % 11]); f = m * (c.Y > H * .05 + L - 26); c.col = tone(c.col, f * (.5 + .5 * np.sin(c.X * 1.1)), '#fff0c8')
    c.put(c.rect(0, H * .02, W, 16, 8), '#c8862a', 0, 12, 8); return c.lit(.6)
def shop7(W, H):  # antika
    c = shop_base(W, H, '#4a3424', (.36, .70), 17)
    for k, x in enumerate((.10, .30)): x *= W; ball(c, x, H * .19, 62, 62, '#c8862a', 0); c.put(c.ell(x, H * .19, 48), '#fff4dc', -4); [c.put(c.line([(x + np.cos(a) * 38, H * .19 + np.sin(a) * 38), (x + np.cos(a) * 45, H * .19 + np.sin(a) * 45)], 5), '#3a2418') for a in np.arange(12) * np.pi / 6]; c.put(c.line([(x, H * .19), (x + 14, H * .19 - 26)], 6), '#2a1a18'); c.put(c.line([(x, H * .19), (x + 30, H * .19 + 8)], 5), '#2a1a18')
    for x, col in ((.52, '#7a2a3a'), (.70, '#1f5a6a'), (.88, '#6a5a2a')): x *= W; c.put(c.rect(x - 58, H * .05, 116, 126, 4), '#d8a03a', 0, 12, 12); c.put(c.rect(x - 42, H * .05 + 16, 84, 94), col, -6); c.put(c.ell(x, H * .05 + 78, 22, 30), '#e8c090', 2); c.put(c.ell(x, H * .05 + 48, 15), '#e8b88a', 2); c.put(c.ell(x, H * .05 + 34, 22, 12), '#f8f0e0', 3)
    for k in range(6):
        x = (k + .5) * W / 6; y = H * .70; col = ['#c87533', '#b8c4cc', '#e0a82a'][k % 3]; c.put(c.rect(x - 8, y - 104, 16, 30, 4), col, 0, 7, 7); ball(c, x, y - 40, 34, 40, col, .6); c.put(c.line([(x + 26, y - 46), (x + 56, y - 66), (x + 60, y - 90)], 11), col, 0, 7, 6); c.put(np.clip(c.ell(x - 40, y - 48, 24, 30) - c.ell(x - 40, y - 48, 15, 21), 0, 1), col, 0, 5, 5); c.put(c.ell(x, y - 108, 9), '#ffd84a', 0, 6, 7)
    for k in range(7): x = (k + .5) * W / 7; c.put(c.rect(x - 34, H * .80, 68, H * .19, 5), ['#7a3a24', '#3a5a4a', '#8a6a2a'][k % 3], 0, 14, 16); c.put(c.rect(x - 24, H * .84, 48, 10, 3), GOLD, 3); c.put(c.rose(x, H * .92, 18, 6, .4), GOLD, 3)
    return c.lit(.65)
def shop8(W, H):  # bakır
    c = shop_base(W, H, '#3a2a30', (.40, .74), 19); K = ['#e8833a', '#d06a28', '#ffab5a', '#c85a24']
    for k in range(6): x = (k + .5) * W / 6; R = 58 if k % 2 else 48; c.shadow(c.ell(x, H * .18, R), 5, 9, 6, .5); c.put(c.ell(x, H * .18, R), K[k % 4], 0, 10, 12); c.put(c.ell(x, H * .18, R * .78), K[(k + 2) % 4], -7); c.put(c.rose(x, H * .18, R * .62, 10, .4), K[(k + 1) % 4], 3); c.put(c.ell(x, H * .18, R * .16), '#ffd8a0', 4)
    for k in range(5): x = (k + .5) * W / 5; y = H * .74; ball(c, x, y - 48, 52, 46, K[k % 4], .7); c.put(c.rect(x - 50, y - 98, 100, 15, 7), K[(k + 2) % 4], 0, 8, 7); c.put(np.clip(c.ell(x, y - 104, 40, 32) - c.ell(x, y - 104, 31, 23), 0, 1) * (c.Y < y - 98), '#5a4a4a', 0, 5, 4)
    for k in range(8): x = (k + .5) * W / 8; y = H * .995; c.put(c.poly([(x - 28, y), (x - 20, y - 42), (x - 26, y - 62), (x + 26, y - 62), (x + 20, y - 42), (x + 28, y)]), K[(k * 3) % 4], 0, 20, 24); c.put(c.line([(x + 22, y - 54), (x + 58, y - 78)], 9), '#6a3a20', 0, 5, 4); c.put(c.ell(x, y - 62, 26, 7), '#ffd0a0', 2)
    return c.lit(.8)
def shop9(W, H):  # deri
    c = shop_base(W, H, '#6a5038', (.52,), 21); K = ['#8a4420', '#c87a3a', '#3a2418', '#a85a24', '#5a2a1c', '#d89a5a']
    def bag(x, y, s, col): c.put(np.clip(c.ell(x, y - s * .62, s * .42, s * .55) - c.ell(x, y - s * .62, s * .32, s * .45), 0, 1) * (c.Y < y - s * .4), col, 0, 5, 4); m = c.rect(x - s * .62, y - s * .55, s * 1.24, s * .95, s * .2); c.shadow(m, 5, 8, 6, .5); c.put(m, col, 0, 22, 30); c.put(c.rect(x - s * .62, y - s * .55, s * 1.24, s * .42, s * .16), [v * .82 for v in hexc(col)], 5); c.put(c.rect(x - 11, y - s * .20, 22, 18, 4), '#ffd24a', 0, 7, 6)
    for k in range(6): bag((k + .5) * W / 6, H * .37, 74, K[k])
    for k in range(5):
        x = (k + .5) * W / 5; y = H * .60; col = K[(k * 2 + 1) % 6]; m = c.poly([(x - 50, y), (x - 18, y - 12), (x + 18, y - 12), (x + 50, y), (x + 72, y + 104), (x + 48, y + 112), (x + 42, y + 60), (x + 44, y + 176), (x - 44, y + 176), (x - 42, y + 60), (x - 48, y + 112), (x - 72, y + 104)]); c.shadow(m, 6, 6, 6, .5); c.put(m, col, 0, 18, 24); c.put(c.line([(x, y - 6), (x, y + 174)], 5), '#ffe0a0', -2); [c.put(c.ell(x + 10, y + 40 + q * 34, 5), '#ffd24a', 0, 4, 5) for q in range(4)]
    return c.lit(.6)
def shop10(W, H):  # tespih
    c = shop_base(W, H, '#1f4a4a', (), 23); S = ['#ff8a2a', '#2ac0b0', '#c8283a', '#fff0d0', '#3a6ae8', '#6a3a20', '#ffc83a', '#a04ae0']; n = 9
    for j in range(2):
        for k in range(n):
            x = (k + .5) * W / n; y0 = H * (.06 + .48 * j); col = S[(k * 3 + j * 5) % 8]; N = 19; c.put(c.ell(x, y0, 6), GOLD, 0, 5, 6)
            for q in range(N): a = 2 * np.pi * q / N; px, py = x + np.sin(a) * 28 * (1 + .1 * np.cos(a)), y0 + 72 - np.cos(a) * 72; c.put(c.ell(px, py, 9.5), col, 0, 8, 9); c.put(c.ell(px - 3, py - 3, 2.6), '#ffffff', a=.8)
            c.put(c.rect(x - 5, y0 + 146, 10, 22, 3), GOLD, 0, 5, 5); [c.put(c.line([(x + q * 3, y0 + 166), (x + q * 6, y0 + 206)], 4), col, 2) for q in (-1, 0, 1)]
    return np.clip(c.lit(.7) * 1.04, 0, 1)
def shop11(W, H):  # çay
    c = shop_base(W, H, '#7a3a24', (.35, .69), 25); T_ = ['#2f9a4a', '#d8402a', '#ffb82a', '#2a6ac8', '#8a3a8a']
    for k in range(9): x = (k + .5) * W / 9; c.shadow(c.rect(x - 32, H * .35 - 102, 64, 102, 6), 5, 5, 5, .5); c.put(c.rect(x - 32, H * .35 - 102, 64, 102, 6), T_[k % 5], 0, 12, 12); c.put(c.rect(x - 32, H * .35 - 102, 64, 20, 6), GOLD, 5); c.put(c.ell(x, H * .35 - 42, 21), '#fff2d0', 2); leaf(c, x - 14, H * .35 - 34, -.5, 32, 16, '#2f8a3a', 2)
    for k in range(3): x = (k * 2 + 1) * W / 6; y = H * .69; c.put(c.rect(x - 34, y - 22, 68, 22, 4), '#d89a2a', 0, 9, 9); ball(c, x, y - 66, 42, 48, '#ffc23a', .8); c.put(c.rect(x - 34, y - 122, 68, 16, 6), '#e8a82a', 0, 8, 7); ball(c, x, y - 138, 25, 19, '#ffffff', .6); c.put(c.rect(x - 7, y - 60, 14, 26, 4), '#8a5a1a', 5); [c.put(np.clip(c.ell(x + s * 48, y - 70, 15, 20) - c.ell(x + s * 48, y - 70, 8, 13), 0, 1), '#5a2a1a', 4) for s in (-1, 1)]
    def glass(x, y): m = c.poly([(x - 16, y - 50), (x - 11, y - 28), (x - 17, y - 8), (x - 11, y), (x + 11, y), (x + 17, y - 8), (x + 11, y - 28), (x + 16, y - 50)]); c.put(c.ell(x, y + 2, 27, 8), '#ffffff', 5); c.put(m, '#d8401a', 0, 14, 14); c.put(c.rect(x - 16, y - 52, 32, 11, 3), '#ffe8d0', 2); c.put(c.rect(x - 9, y - 40, 5, 30, 2), '#ffb080')
    for k in range(3): [glass((k * 2 + 1) * W / 6 + s * 92, H * .68) for s in (-1, 1)]
    for k in range(11): glass((k + .5) * W / 11, H * .955)
    return c.lit(.65)
def kc_goods():
    w, h = 768, 480; o = np.zeros((h * 3, w * 4, 3), np.float32)
    for k in range(12):
        im = globals()[f'shop{k}'](w, h); X, Y = np.meshgrid(np.arange(w), np.arange(h)); e = np.minimum(np.minimum(X, w - X) / 46, np.minimum(Y / 40, (h - Y) / 60 + .5)); im = im * (.42 + .58 * smooth(0, 1, e))[..., None]; o[(k // 4) * h:(k // 4 + 1) * h, (k % 4) * w:(k % 4 + 1) * w] = np.clip(im, 0, 1)
    finish(o, 'kc_goods', 3, sh=.5, q=86)
SIGN = [('HALICI', '#a3261f', '#ffdf8a'), ('KUYUMCU', '#1c4a92', '#ffdc5a'), ('FENERCİ', '#1f6a4a', '#ffeaa0'), ('BAHARATÇI', '#b85a14', '#fff3d8'), ('ÇİNİCİ', '#17407e', '#ffffff'), ('LOKUMCU', '#c0326a', '#fff3f8'), ('ŞALCI', '#52388a', '#ffeaa0'), ('ANTİKACI', '#6a4a2a', '#ffdf8a'), ('BAKIRCI', '#8a3a14', '#ffdcae'), ('DERİCİ', '#43291a', '#ffe0a0'), ('TESPİHÇİ', '#1a6a6a', '#ffffff'), ('ÇAYCI', '#d05a1c', '#ffffff')]
def kc_sign():
    w, h = 1024, 170; o = np.zeros((h * 6, w * 2, 3), np.float32)
    for k, (t, bg, fg) in enumerate(SIGN):
        c = Cv(w, h, bg); gr = fbm(w, h, 5, 14, 4, k + 3); c.put(c.rect(8, 8, w - 16, h - 16, 14), GOLD, 7); c.put(c.rect(17, 17, w - 34, h - 34, 10), bg, -7); fs = 128
        while True:
            f = IF.truetype('/tmp/bd.ttf', fs); b = f.getbbox(t); 
            if b[2] - b[0] < w - 300: break
            fs -= 4
        im = I.new('L', (w, h), 0); dr = ID.Draw(im); fx = IF.truetype('/tmp/bdx.ttf', fs); fo = lambda q: fx if q in 'ŞĞşğ' else f; tw = sum(fo(q).getlength(q) for q in t); px = w / 2 - tw / 2; b = f.getbbox('H'); by = h / 2 - (b[1] + b[3]) / 2  # Ş ve Ğ ek yazı dosyasından
        for q in t: dr.text((px, by), q, 255, font=fo(q)); px += fo(q).getlength(q)
        m = np.array(im).astype(np.float32) / 255; ol = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (17, 17)))
        for s in (0, 1): x = 82 if s == 0 else w - 82; c.put(c.rose(x, h / 2, 46, 8, .36), GOLD, 4); c.put(c.rose(x, h / 2, 33, 8, .36, 1, np.pi / 8), fg, 3); c.put(c.ell(x, h / 2, 10), bg, 2)
        c.put(ol, [v * .32 for v in hexc(bg)], 0); c.put(np.roll(m, 5, 0), [v * .45 for v in hexc(fg)]); c.put(m, fg, 0, 9, 10); c.col = vary(c.col, gr, .04, .18); c.h += gr * 4; o[(k // 2) * h:(k // 2 + 1) * h, (k % 2) * w:(k % 2 + 1) * w] = c.lit(.6)
    finish(o, 'kc_sign', 3, sh=.6, q=90)
def iznik():
    """çini pano (2 x 2 m): 4 x 4 karo, lale ve gül bezeme"""
    W = H = 1024; c = Cv(W, H, '#f4f7f2', True); q = W / 2
    for i in range(2):
        for j in range(2):
            cx, cy = (i + .5) * q, (j + .5) * q; c.put(c.rose(cx, cy, 128, 8, .28, .8), COB, 3); c.put(c.rose(cx, cy, 108, 8, .28, .8), '#f4f7f2', 0); c.put(c.rose(cx, cy, 88, 8, .34, .8), TURQ, 2); c.put(c.rose(cx, cy, 58, 8, .4, .8, np.pi / 8), CORAL, 4); c.put(c.ell(cx, cy, 20), GOLD, 3)
            for a in range(4): t = a * np.pi / 2 + np.pi / 4; tulip(c, cx + np.cos(t) * 142, cy + np.sin(t) * 142, 62, t + np.pi / 2, CORAL if (a + i + j) % 2 else COB, GOLD)
            X0, Y0 = i * q, j * q; c.put(c.star(X0, Y0, 62, 30, 8), COB, 3); c.put(c.ell(X0, Y0, 22), '#f4f7f2', 2); c.put(c.ell(X0, Y0, 10), CORAL, 2)
            for a in range(4): t = a * np.pi / 2; leaf(c, cx + np.cos(t) * 140, cy + np.sin(t) * 140, t, 92, 40, TURQ, 3); c.put(c.ell(cx + np.cos(t) * 256, cy + np.sin(t) * 256, 16), COB, 3)
    e = np.minimum((c.X % (W / 4)), W / 4 - (c.X % (W / 4))); f = np.minimum((c.Y % (H / 4)), H / 4 - (c.Y % (H / 4))); d = np.minimum(e, f); id = (np.floor(c.X / (W / 4)) + 4 * np.floor(c.Y / (H / 4))).astype(int); a = rnd(16, 4)[id]; n = fbm(W, H, 8, 8, 4, 2); c.col = vary(c.col, a, .04, .06); c.col = vary(c.col, n, .04, .10); c.h += 14 * np.sqrt(np.clip(1 - (1 - np.clip((d - 3) / 9, 0, 1)) ** 2, 0, 1)) + n * 4; img = c.lit(.5); g = (1 - smooth(1.5, 5, d))[..., None]; img = img * (1 - g * .75) + hexc('#5a6a80') * g * .75; finish(img, 'iznik', 3, q=86)
def brick():
    """ince Bizans tuğlası (3 m), tonlanabilir sıcak renk"""
    W = H = 1024; nr, nc = 18, 7; X, Y = grid(W, H); r = np.random.default_rng(3); v = (Y + fbm(W, H, 5, 5, 2, 8) * .010) * nr; j = np.floor(v).astype(int) % nr; f = v - np.floor(v); u = (X + (j % 2) * .5 / nc + r.uniform(-.02, .02, nr)[j] + fbm(W, H, 5, 5, 2, 9) * .010) * nc; i = np.floor(u).astype(int) % nc; g = u - np.floor(u)
    d = np.minimum(np.minimum(f, 1 - f) * H / nr, np.minimum(g, 1 - g) * W / nc) - 6 - fbm(W, H, 24, 24, 3, 10) * 6; hg = np.sqrt(np.clip(1 - (1 - np.clip(d / 12, 0, 1)) ** 2, 0, 1)); a, b = rnd(nr * nc, 5)[j * nc + i], rnd(nr * nc, 6)[j * nc + i]
    col = np.ones((H, W, 3), np.float32) * hexc('#c4683f'); col = tone(col, smooth(0, .9, a) * .8, '#e08a54'); col = tone(col, smooth(.1, .9, -a) * .8, '#9a4a38'); col = tone(col, smooth(.6, .9, b) * .6, '#d8a070'); n = fbm(W, H, 12, 12, 5, 12); col = vary(col, n, .05, .2); img = light(col, hg * 18 + n * 9 * hg + a * 5 * (hg > .3), .5, 1, 1, 1.6); gg = (1 - smooth(0, .4, hg))[..., None]; img = img * (1 - gg * .8) + hexc('#c9b094') * .82 * (1 + n[..., None] * .3) * gg * .8; finish(np.clip(img, 0, 1), 'brick', 4, q=86)

# ================================================================= BOĞAZ
def bg_road():
    """sahil asfaltı: geniş fırça vuruşlu mavi-mor zift, birkaç yama, kesik orta çizgiler, kumlu kenar (14 x 12 m)"""
    W = H = 2048; X, Y = grid(W, H); n = fbm(W, H, 6, 6, 4, 3); st = fbm(W, H, 34, 4, 4, 5); col = np.ones((H, W, 3), np.float32) * hexc('#8a86a6'); col = tone(col, smooth(-.3, .5, n) * .55, '#a29cb6'); col = tone(col, smooth(.1, .6, -n) * .55, '#726e98')
    tr = np.exp(-((X - .33) / .07) ** 2) + np.exp(-((X - .67) / .07) ** 2); col = tone(col, tr * (.30 + .4 * st), '#b8b0c2'); hgt = n * 14 + st * 5
    pts = np.random.default_rng(8).random((420, 2)); id, d = cells(W, H, pts); d = warp(d, fbm(W, H, 14, 14, 3, 2) * 14, fbm(W, H, 14, 14, 3, 4) * 14); g = np.clip((d * H - 2) / 26, 0, 1); a = rnd(420, 3)[id]; col = vary(col, a, .02, .05); hgt += 7 * np.sqrt(np.clip(1 - (1 - g) ** 2, 0, 1)) + a * 3
    for (x0, y0, w, h, c) in ((.12, .10, .20, .14, '#6c688e'), (.56, .44, .28, .11, '#9a94b2'), (.24, .70, .17, .18, '#767298')):
        m = smooth(.007, .0, np.maximum(np.abs(X - x0 - w / 2) - w / 2, np.abs(Y - y0 - h / 2) - h / 2) + fbm(W, H, 14, 14, 3, 9) * .010); col = tone(col, m * .7, c); hgt += m * 9
    e = np.minimum(X, 1 - X); chip = smooth(-.15, .12, fbm(W, H, 18, 18, 4, 71) + .26); band = smooth(.030, .034, e) * (1 - smooth(.060, .064, e)); dash = sum(smooth(.0125, .0095, np.abs(X - u)) for u in (1 / 3, 2 / 3)) * smooth(.0, .008, (Y * 2) % 1) * smooth(.47, .462, (Y * 2) % 1); pm = np.clip(band + dash, 0, 1) * chip; col = tone(col, pm * .95, '#fff3d4'); hgt += pm * 6
    sand = smooth(.05, 0, e + fbm(W, H, 10, 10, 4, 91) * .035); col = tone(col, sand * .85, '#e8c890'); col = vary(col, st, .02, .10); finish(light(col, hgt, .42, .9, .8, 2), 'bg_road', 7, q=86)

# ================================================================= SULTANAHMET
def sa_road():
    """yelpaze parke: balık pulu gibi iç içe yaylar hâlinde iri küp taş (14 x 12 m)"""
    W = H = 2048; X, Y = grid(W, H); U, V = (X + fbm(W, H, 6, 6, 2, 1) * .004) * 14, (Y + fbm(W, H, 6, 6, 2, 2) * .004) * 12; cw, nr, NR = 3.5, 8, 4; rh = 12 / nr; row0 = np.floor(V / rh).astype(int)
    ID_ = np.zeros((H, W), int); dist = np.zeros((H, W), np.float32); done = np.zeros((H, W), bool)
    for dr in range(3, -3, -1):  # alttaki pul üstte durur
        r = row0 + dr; cy = r * rh; off = np.where(r % 2 == 0, 0, cw / 2); cxi = np.floor((U - off) / cw + .5); cx = cxi * cw + off; rr = np.hypot(U - cx, V - cy); m = (~done) & (rr < cw / 2 + .02)
        q = rr / (cw / 2 + .02) * NR; ring = np.floor(q); fr = q - ring; ang = np.arctan2(-(V - cy), U - cx) + np.pi; ns = np.maximum(4, np.round((ring + .5) * 2 * np.pi / 1.25)); sa = ang / (2 * np.pi) * ns + (ring % 2) * .5; sg = np.floor(sa); fs = sa - sg; w = (ring + .5) / NR * cw / 2 * 2 * np.pi / ns; dd = np.minimum(np.minimum(fr, 1 - fr) * cw / 2 / NR, np.minimum(fs, 1 - fs) * w)
        dist = np.where(m, dd, dist); ID_ = np.where(m, ((r % nr) * 97 + (cxi.astype(int) % 4) * 31 + ring.astype(int) * 7 + (sg.astype(int) % 60) * 3) % 997, ID_); done |= m
    d = dist / 12 * H - 5 - fbm(W, H, 30, 30, 3, 5) * 6; hg = np.sqrt(np.clip(1 - (1 - np.clip(d / 20, 0, 1)) ** 2, 0, 1)); hg = .55 * hg + .45 * np.sqrt(np.clip(1 - (1 - np.clip(d / 60, 0, 1)) ** 2, 0, 1)); a, b = rnd(997, 1)[ID_], rnd(997, 2)[ID_]
    col = np.ones((H, W, 3), np.float32) * hexc('#b39a88'); col = tone(col, smooth(0, .9, a) * .85, '#d6bb98'); col = tone(col, smooth(.1, .9, -a) * .85, '#94808a'); col = tone(col, smooth(.5, .9, b) * .8, '#c4826a'); col = tone(col, smooth(.6, .95, -b) * .7, '#878ca6')
    tr = np.exp(-((X - .33) / .08) ** 2) + np.exp(-((X - .67) / .08) ** 2); col = tone(col, tr * (.22 + .25 * fbm(W, H, 40, 3, 3, 61)), '#dcc8ac'); e = np.minimum(X, 1 - X); band = smooth(.030, .034, e) * (1 - smooth(.062, .066, e)); chip = smooth(-.15, .12, fbm(W, H, 18, 18, 4, 71) + .22); col = tone(col, band * chip * .92, '#fff1d2')
    n = fbm(W, H, 24, 24, 4, 21); col = vary(col, n, .05, .15); hgt = hg * (25 - 9 * np.clip(tr, 0, 1)) + a * 5 * (hg > .3) + n * 5 * hg; img = light(col, hgt, .5, 1, .9, 2); g = (1 - smooth(0, .24, hg))[..., None]; moss = smooth(.1, .4, fbm(W, H, 5, 5, 3, 81) + .5 * smooth(.1, 0, e))[..., None]; img = img * (1 - g * .56) + (hexc('#7d6168') * (1 - moss) + hexc('#8a9a58') * moss) * g * .56; finish(img, 'sa_road', 5, q=84)
def sa_wall():
    """kesme taş korkuluk, çini yıldız panolar, kiremit rengi üst taş (3 m; v=1 üst)"""
    W, H = 1536, 512; c = Cv(W, H, '#e8d6b4', True); T = H * .20
    for k in range(2):
        x0 = k * W / 2; c.put(c.rect(x0 + 6, T + 8, 150, H - T - 20, 10), '#f4e6c8', 14); c.put(c.rect(x0 + W / 2 - 156, T + 8, 150, H - T - 20, 10), '#dcc4a0', 14); c.put(c.rect(x0 + 166, T + 14, W / 2 - 332, H - T - 34, 8), '#c9a878', 6); c.put(c.rect(x0 + 180, T + 28, W / 2 - 360, H - T - 62, 5), '#f6fbff' if k else '#1498a8', -8); cx, cy = x0 + W / 4, T + (H - T) / 2 - 3
        A, B, D = (COB, CORAL, GOLD) if k else ('#f6fbff', '#ffd23a', COB)
        c.put(c.star(cx, cy, 128, 92, 8), A, 5); c.put(c.star(cx, cy, 104, 74, 8), '#f6fbff' if k else '#1498a8', 2); c.put(c.rose(cx, cy, 72, 8, .34, .8), B, 5); c.put(c.rose(cx, cy, 40, 8, .4, .8, np.pi / 8), D, 3); c.put(c.ell(cx, cy, 13), '#f6fbff', 3)
        for u in (-1, 1):
            for v in (-1, 1): c.put(c.star(cx + u * 158, cy + v * 104, 34, 17, 8), A, 4)
            c.put(c.rose(cx + u * 158, cy, 30, 6, .4), B, 4)
            for v in (.30, .62): c.put(c.rect(x0 + (6 if u < 0 else W / 2 - 156), T + 8 + (H - T - 20) * v, 150, 6), '#a88a72', -10)
    c.put(c.rect(-20, 0, W + 40, T - 2), '#d9472f', 26); n = fbm(W, H, 24, 8, 4, 3); gr = fbm(W, H, 9, 30, 4, 5)
    for i in range(12): c.put(c.rect(i * W / 12 - 3, 0, 6, T - 2), '#8a2a24', -8); c.put(c.rose((i + .5) * W / 12, T * .5, 24, 6, .4), '#ffd88a', 6)
    c.col = vary(c.col, n, .05, .14); c.col = vary(c.col, gr, .03, .10); chip = smooth(.42, .48, fbm(W, H, 18, 9, 4, 24)); c.col = tone(c.col, chip * .5, '#cbb598'); c.h += n * 7 - chip * 3
    img = c.lit(.55); V = 1 - (c.Y / H); img *= (.62 + .38 * smooth(0, .35, V))[..., None]; finish(img, 'sa_wall', 5)
def flowers():
    """çiçek tarhı (4 m): renkli küçük lale başları, tonlanamaz"""
    W = H = 1024; c = Cv(W, H, '#2f7a34', True); r = np.random.default_rng(7); lay = (c.col * 255).astype(np.uint8)
    for _ in range(1700):
        x, y = r.uniform(0, W), r.uniform(0, H); a = r.normal(0, .5); L = r.uniform(26, 54); g = hexc(r.choice(['#2f7d3a', '#4aa33a', '#6fc043'])) * 255
        for ox in (-W, 0, W):
            for oy in (-H, 0, H): cv2.line(lay, (int(x + ox), int(y + oy)), (int(x + ox + np.sin(a) * L), int(y + oy - np.cos(a) * L)), tuple(float(v) for v in g), 6, cv2.LINE_AA)
    c.col = lay.astype(np.float32) / 255
    P = [((i + .5 + r.uniform(-.3, .3) + .5 * (j % 2)) / 9 * W, (j + .5 + r.uniform(-.25, .25)) / 9 * H, r.integers(0, 4)) for j in range(9) for i in range(9)]
    for x, y, k in P: R = 34; c.shadow(c.ell(x, y, R), 6, 9, 6, .5); c.put(c.rose(x, y, R, 6, .28, .8, x), ['#ff3b4a', '#ffd02a', '#ff7ab8', '#fff4ea'][k], 0, 14, 20); c.put(c.rose(x, y, R * .5, 5, .3), ['#a8182a', '#e88a10', '#c03a80', '#ffd86a'][k], -4); c.put(c.ell(x, y, 5), '#ffe88a', 3)
    finish(c.lit(.6), 'flowers', 3, q=84)
import time
for f in (kc_road, kc_curb, kc_wall, kc_vault, kc_dome, kc_rug, kc_goods, kc_sign, iznik, brick, bg_road, sa_road, sa_wall, flowers):
    if want(f.__name__): t = time.time(); f(); print(f.__name__, round(time.time() - t, 1), flush=True)
