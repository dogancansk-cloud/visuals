"""İstanbul cepheleri: pencere ve dükkân hücreleri. Çıktı: renk şeridi (duvar kısmı gri çarpan) + maske şeridi (R: kendi rengi, G: camdan sızan ışık)."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = sys.argv[1]; S = 1024
class Cell:
    def __init__(s, seed):
        s.col = np.full((S, S, 3), .5, np.float32); s.H = np.zeros((S, S), np.float32); s.T = np.zeros((S, S), np.float32); s.G = np.zeros((S, S), np.float32); s.r = np.random.default_rng(seed); s.seed = seed; s.nz = fbm(S, S, 14, 14, 4, seed); s.gr = fbm(S, S, 60, 6, 4, seed + 1); s.gh = fbm(S, S, 6, 60, 4, seed + 2); s.post = []
    def m(s): return np.zeros((S, S), np.uint8)
    # ölçüler 0..1; y yukarı doğru
    def P(s, x, y): return (int(round(x * S)), int(round((1 - y) * S)))
    def rect(s, x0, y0, x1, y1, r=0):
        m = s.m(); a, b = s.P(x0, y1), s.P(x1, y0)
        if r <= 0: cv2.rectangle(m, a, b, 255, -1)
        else:
            q = int(r * S); cv2.rectangle(m, (a[0] + q, a[1]), (b[0] - q, b[1]), 255, -1); cv2.rectangle(m, (a[0], a[1] + q), (b[0], b[1] - q), 255, -1)
            for cx in (a[0] + q, b[0] - q):
                for cy in (a[1] + q, b[1] - q): cv2.circle(m, (cx, cy), q, 255, -1)
        return m
    def arch(s, x0, y0, x1, y1, k=1.):
        """üstü kemerli açıklık; k: kemer yüksekliği oranı"""
        m = s.m(); w = (x1 - x0) / 2; h = w * k; cv2.rectangle(m, s.P(x0, y1 - h), s.P(x1, y0), 255, -1); cv2.ellipse(m, s.P((x0 + x1) / 2, y1 - h), (int(w * S), int(h * S)), 0, 180, 360, 255, -1); return m
    def poly(s, pts): m = s.m(); cv2.fillPoly(m, [np.array([s.P(*p) for p in pts])], 255); return m
    def disc(s, x, y, r, ry=None): m = s.m(); cv2.ellipse(m, s.P(x, y), (int(r * S), int((ry or r) * S)), 0, 0, 360, 255, -1); return m
    def put(s, mask, color, h=0, bev=10, grain=None, amt=.18, dome=0, tint=1., glow=0., wob=2.5):
        """maskeyi boya: h taban yüksekliği (px), kenarları yuvarlat"""
        if wob: mask = warp(mask.astype(np.float32), s.nz * wob * 2, np.roll(s.nz, 99, 1) * wob * 2) > 127
        else: mask = mask > 127
        d = cv2.distanceTransform(mask.astype(np.uint8), cv2.DIST_L2, 5); a = np.clip(d, 0, 1); hg = np.sqrt(np.clip(1 - (1 - np.clip(d / bev, 0, 1)) ** 2, 0, 1)) * bev * .8; 
        if dome: hg = hg + np.sqrt(np.clip(1 - (1 - np.clip(d / dome, 0, 1)) ** 2, 0, 1)) * dome * .5
        c = np.ones((S, S, 3), np.float32) * (hexc(color) if isinstance(color, str) else np.array(color, np.float32)); g = {None: s.nz, 'v': s.gr, 'h': s.gh}[grain]; c = vary(c, g, .05, amt)
        A = a[..., None]; s.col = s.col * (1 - A) + c * A; s.H = np.where(mask, h + hg + g * (3 if grain else 2), s.H); s.T = s.T * (1 - a) + tint * a; s.G = s.G * (1 - a) + glow * a
        return mask
    def glass(s, mask, top='#7fb4d8', bot='#22324e', glow=1.):
        s.put(mask, bot, -16, 3, amt=.05, glow=glow, wob=0); m = mask > 127; Y = 1 - (np.arange(S)[:, None] + .5) / S * np.ones((1, S)); ys = np.where(m.any(1))[0]; y1, y0 = 1 - ys.min() / S, 1 - ys.max() / S; t = smooth(y0, y1, Y); c = lerp(hexc(bot), hexc(top), t[..., None]); X = (np.arange(S)[None] + .5) / S
        dg = (X + Y * .7) * 7 + s.seed * .37; sh = smooth(.80, .84, dg % 1) * (1 - smooth(.93, .97, dg % 1)); c = c + (hexc('#e6f6ff') - c) * (sh * .45)[..., None]; s.col = np.where(m[..., None], c, s.col).astype(np.float32); s.flat = getattr(s, 'flat', np.zeros((S, S), bool)) | m
    def done(s, amp=.55):
        img = light(s.col, s.H, amp, 1.15, .8, 2.2); w = s.T < .5
        # duvar kısmı renksiz çarpan: yalnız gölge ve ışık
        L = img.mean(-1, keepdims=True); tint = img * .35 + L * .65; img = np.where(s.T[..., None] < .02, tint, img); return down(brush(img, 5), 4), down(s.T, 4), down(s.G, 4)
WHITE, CREAM, SIL = '#fff7e6', '#f0dcb4', '#e6d2ac'
def frame(c, x0, y0, x1, y1, col=WHITE, arch=0, bars=(1, 1), sill=True, curtain=None, lintel=True, w=.030, surround=CREAM, glow=1.):
    sh = lambda e, b=0: c.arch(x0 - e, y0 - b, x1 + e, y1 + e, arch) if arch else c.rect(x0 - e, y0 - b, x1 + e, y1 + e)
    if surround: c.put(sh(w * 2.1, 0), surround, 12, 12)
    c.put(sh(w), col, 20, 8, 'v'); c.glass(sh(0), glow=glow)
    if curtain:
        for sd in (0, 1):
            xa, xb = (x0, x0 + (x1 - x0) * .36) if sd == 0 else (x1 - (x1 - x0) * .36, x1); xi = xb if sd == 0 else xa; m = c.poly([(xa, y0), (xa, y1), (xb, y1), (xi + (-.05 if sd == 0 else .05), y0 + (y1 - y0) * .42), (xi + (-.02 if sd == 0 else .02), y0), (xb if sd else xa, y0)]) & sh(0); c.put(m, curtain, -10, 6, 'v', .3, glow=.55, wob=0)
        c.put(c.rect(x0, y1 - .05 if not arch else y1 - .16, x1, y1) & sh(0), curtain, -8, 5, 'v', .3, glow=.55, wob=0)
    nx, ny = bars
    for k in range(1, nx + 1): x = x0 + (x1 - x0) * k / (nx + 1); c.put(c.rect(x - w * .42, y0, x + w * .42, y1) & sh(0), col, 16, 5, 'v')
    for k in range(1, ny + 1): y = y0 + (y1 - y0) * (k / (ny + 1) if ny > 1 else .64); c.put(c.rect(x0, y - w * .40, x1, y + w * .40) & sh(0), col, 17, 5, 'h')
    if sill: c.put(c.rect(x0 - .075, y0 - .062, x1 + .075, y0 - .012, .012), SIL, 34, 14)
    if lintel and not arch: c.put(c.rect(x0 - .085, y1 + .062, x1 + .085, y1 + .105, .012), SIL, 30, 14)
    if lintel and arch: xm = (x0 + x1) / 2; c.put(c.poly([(xm - .028, y1 + .0), (xm - .042, y1 + .095), (xm + .042, y1 + .095), (xm + .028, y1 + .0)]), SIL, 34, 12)
def shutters(c, x0, y0, x1, y1, col, w=.135, closed=False):
    pr = [(x0 - .035 - w, x0 - .035), (x1 + .035, x1 + .035 + w)] if not closed else [(x0, (x0 + x1) / 2 - .004), ((x0 + x1) / 2 + .004, x1)]
    for a, b in pr:
        c.put(c.rect(a, y0 - .01, b, y1 + .01), col, 30, 9, 'v'); n = 8
        for k in range(n): ya = y0 + .025 + (y1 - y0 - .05) * k / n; c.put(c.rect(a + .022, ya + .006, b - .022, ya + (y1 - y0 - .05) / n - .004), np.clip(hexc(col) * 1.12, 0, 1), 26 + 0, 14, 'h', wob=1.5)
def flowers(c, x0, x1, y, cols, n=26, box='#8a4a2a'):
    r = c.r; c.put(c.rect(x0, y - .055, x1, y + .015, .01), box, 46, 12, 'h')
    for k in range(n * 2): x, yy = r.uniform(x0 - .01, x1 + .01), y + r.uniform(.0, .085); c.put(c.disc(x, yy, r.uniform(.016, .026), r.uniform(.010, .018)), ['#3f8f3a', '#5cb03c', '#2f7a36'][k % 3], 50 + k * .3, 8, amt=.1)
    for k in range(n): x, yy = r.uniform(x0, x1), y + r.uniform(.02, .10); c.put(c.disc(x, yy, .017), cols[k % len(cols)], 70 + k * .3, 9, amt=.1)
def ivy(c, pts, R, n, seed=1):
    r = np.random.default_rng(seed)
    for k in range(n):
        x, y = pts[r.integers(len(pts))]; a = r.uniform(0, 6.28); d = R * np.sqrt(r.random()); X, Y = x + np.cos(a) * d, y + np.sin(a) * d; q = r.uniform(.013, .023); c.put(c.disc(X, Y, q, q * .85), ['#2f7a36', '#3f9340', '#66b43e', '#8fce4a'][min(3, int(k / n * 4))], 30 + 34 * k / n, 8, amt=.1, wob=1)
def railing(c, x0, x1, y0, y1, col='#2c2a40'):
    c.put(c.rect(x0 - .02, y0 - .05, x1 + .02, y0 - .005, .008), SIL, 44, 14)
    for k in range(9): x = x0 + (x1 - x0) * k / 8; c.put(c.rect(x - .007, y0, x + .007, y1), col, 54, 5, amt=.05, wob=0)
    for k in range(8): x = x0 + (x1 - x0) * (k + .5) / 8; m = c.disc(x, (y0 + y1) / 2, .024, .036) & ~c.disc(x, (y0 + y1) / 2, .014, .025); c.put(m, col, 56, 4, amt=.05, wob=0)
    c.put(c.rect(x0 - .012, y1 - .008, x1 + .012, y1 + .014, .006), col, 60, 7, amt=.05)
W = dict(x0=.31, y0=.30, x1=.69, y1=.80); wins = []
def win(f): wins.append(f); return f
@win
def w0(c): frame(c, **W, curtain='#ffe9c9')
@win
def w1(c): shutters(c, .32, .30, .68, .80, '#2f8f5a'); frame(c, .32, .30, .68, .80, surround=None)
@win
def w2(c): frame(c, .31, .28, .69, .84, col='#8a4a28', arch=1, bars=(1, 1))
@win
def w3(c): frame(c, **W, col='#fffaf0', curtain='#ff9d8a'); flowers(c, .27, .73, .285, ['#ff3b4e', '#ff6b7e', '#ffd0d8'])
@win
def w4(c): shutters(c, .32, .30, .68, .80, '#2a78c8'); frame(c, .32, .30, .68, .80, surround=None, curtain='#fff1d8'); flowers(c, .30, .70, .285, ['#ffd21a', '#ff8a1f', '#ffffff'])
@win
def w5(c): # kedili pencere
    frame(c, **W, curtain='#d8e8ff'); x, y = .55, .30; F = '#ff9a3c'
    c.put(c.disc(x, y + .055, .055, .062), F, 40, 14, dome=26); c.put(c.disc(x, y + .145, .046, .042), F, 56, 12, dome=22)
    for s in (-1, 1): c.put(c.poly([(x + s * .044, y + .158), (x + s * .034, y + .212), (x + s * .010, y + .180)]), F, 56, 8); c.put(c.disc(x + s * .017, y + .150, .0075, .011), '#1f1a26', 74, 3, amt=0, wob=0)
    c.put(c.disc(x, y + .130, .006), '#ff7a96', 78, 3, amt=0, wob=0)
@win
def w6(c): frame(c, .33, .20, .67, .84, bars=(1, 2), sill=False, col='#3f6a4a'); railing(c, .27, .73, .20, .42)
@win
def w7(c): # sarmaşık
    frame(c, **W); ivy(c, [(.18, y) for y in np.linspace(0, 1, 9)] + [(.26, y) for y in np.linspace(.0, .3, 4)] + [(x, .90) for x in np.linspace(.15, .85, 8)] + [(.84, y) for y in (.8, .9, 1.)], .085, 420, 3)
@win
def w8(c): shutters(c, .31, .30, .69, .80, '#c8502e', closed=True); c.put(c.rect(.235, .238, .765, .288, .012), SIL, 34, 14); c.put(c.rect(.225, .862, .775, .905, .012), SIL, 30, 14)
@win
def w9(c): # ikiz kemer
    for a, b in ((.24, .465), (.535, .76)): frame(c, a, .30, b, .80, arch=1, bars=(0, 1), sill=False, lintel=False, col='#7a3f2a', w=.024)
    c.put(c.rect(.17, .235, .83, .288, .012), SIL, 36, 14)
@win
def w10(c): # çamaşır
    frame(c, .31, .40, .69, .84, curtain='#fff1d8'); c.put(c.rect(.0, .272, 1., .280), '#e8e0d0', 50, 3, wob=0)
    for x, w, h, col in ((.06, .12, .20, '#ff5a4f'), (.22, .13, .17, '#ffffff'), (.39, .10, .22, '#3fa7ff'), (.53, .15, .18, '#ffd21a'), (.72, .11, .21, '#ffffff'), (.86, .10, .16, '#41c98a')): c.put(c.poly([(x, .285), (x + w, .285), (x + w + .008, .285 - h), (x + w * .5, .285 - h - .012), (x - .008, .285 - h)]), col, 54, 9, 'v', .22)
@win
def w11(c): frame(c, **W, col='#2f5f9a', bars=(1, 2), curtain='#ffe0a8'); c.put(c.poly([(.20, .90), (.80, .90), (.84, .80), (.16, .80)]), '#ffffff', 62, 10, 'v');  [c.put(c.poly([(.20 + k * .12, .90), (.26 + k * .12, .90), (.16 + k * .136 + .068, .80), (.16 + k * .136, .80)]), '#ff5a3c', 64, 6, 'v') for k in range(5)]
# ---- dükkânlar (zemin kat, 3,6 m)
shops = []
def shop(f): shops.append(f); return f
def base(c, wood='#a8552a', sign='#1f62b8', door=0, arch=0):
    c.put(c.rect(.0, .0, 1., .13), '#b9a48e', 14, 16); c.put(c.rect(.05, .06, .95, .80), wood, 26, 16, 'v'); c.put(c.rect(.03, .80, .97, .965, .015), sign, 44, 16, 'h'); c.put(c.rect(.03, .955, .97, .985), '#ffd04a', 52, 8, 'h'); c.put(c.rect(.03, .785, .97, .81), '#ffd04a', 52, 8, 'h')
def pane(c, x0, x1, y0=.22, y1=.76, wood='#a8552a'): c.put(c.rect(x0 - .018, y0 - .018, x1 + .018, y1 + .018), np.clip(hexc(wood) * 1.2, 0, 1), 32, 7, 'v'); c.glass(c.rect(x0, y0, x1, y1), '#ffd79a', '#6a3a2a')
def shelf(c, x0, x1, y): c.put(c.rect(x0, y - .014, x1, y), '#c98a4a', 0, 6, 'h', glow=.5)
def door(c, x0, x1, col, y1=.77): 
    c.put(c.rect(x0, .06, x1, y1), col, 30, 9, 'v'); c.glass(c.rect(x0 + .035, .40, x1 - .035, y1 - .04), '#ffd79a', '#5a3428'); c.put(c.rect(x0 + .035, .11, x1 - .035, .34), np.clip(hexc(col) * 1.15, 0, 1), 34, 12, 'v'); c.put(c.disc(x1 - .022, .37, .011), '#ffd04a', 60, 7, amt=0)
def ring(c, x, y, r, h): m = c.disc(x, y, r) & ~c.disc(x, y, r * .40); c.put(m, '#d9822e', h, 14, dome=10, glow=.45); [c.put(c.disc(x + np.cos(a) * r * .7, y + np.sin(a) * r * .7, .0045), '#fff0c8', h + 22, 3, amt=0, wob=0, glow=.4) for a in c.r.uniform(0, 6.28, 9)]
def icon(c, f): f(c, .5, .882)
@shop
def s0(c): # simitçi
    base(c, '#b5602c', '#e0352b'); pane(c, .09, .62, wood='#b5602c'); door(c, .68, .91, '#7a3f22')
    for y in (.30, .46, .62):
        shelf(c, .09, .62, y - .06)
        for x in np.arange(.15, .60, .098): ring(c, x, y, .044, 6)
    for dx in (-.13, 0, .13): ring(c, .5 + dx, .882, .050, 62)
@shop
def s1(c): # çaycı
    base(c, '#8a4628', '#1f8a5a'); pane(c, .38, .91, wood='#8a4628'); door(c, .09, .32, '#2a6a4a')
    for y in (.27, .45, .62):
        shelf(c, .38, .91, y - .02)
        for x in np.arange(.435, .90, .078): c.put(c.poly([(x - .022, y + .09), (x - .013, y + .05), (x - .02, y + .005), (x + .02, y + .005), (x + .013, y + .05), (x + .022, y + .09)]), '#e2541e', 6, 7, glow=.7); c.put(c.rect(x - .023, y + .078, x + .023, y + .10), '#fff3e0', 8, 5, glow=.7)
    for dx in (-.09, .09): c.put(c.poly([(.5 + dx - .034, .945), (.5 + dx - .018, .89), (.5 + dx - .03, .82), (.5 + dx + .03, .82), (.5 + dx + .018, .89), (.5 + dx + .034, .945)]), '#ffb347', 60, 10)
@shop
def s2(c): # manav
    base(c, '#6a8a3a', '#ffb01e'); c.glass(c.rect(.07, .20, .93, .77), '#ffd79a', '#4a2a2a'); FR = ['#ff4a2e', '#ffb01e', '#7ec83a', '#8a3fb8', '#ff7a1e', '#ffe14d']
    for row, y in enumerate((.60, .44, .28)):
        for i in range(3):
            x0 = .08 + i * .285; col = FR[(row * 2 + i) % 6]
            for q in range(3):
                for x in np.arange(x0 + .03, x0 + .26, .052): c.put(c.disc(x + (q % 2) * .024, y + .012 + q * .034, .030), col, 10 + (3 - q) * 9, 14, dome=12, glow=.45, amt=.1)
            c.put(c.rect(x0, y - .075, x0 + .272, y + .008), '#c98a4a', 48, 9, 'h', glow=.2)
    c.put(c.rect(.05, .06, .95, .205), '#8a5a2e', 50, 14, 'h')
@shop
def s3(c): # taş kemerli ahşap kapı
    c.put(c.arch(.14, .0, .86, .93, .8), '#d9c39a', 18, 20); 
    for k in range(11): a = np.pi * (k + .5) / 11; x, y = .5 + np.cos(a) * .325, .63 + np.sin(a) * .265; t = (-np.sin(a), np.cos(a)); n = (np.cos(a), np.sin(a)); c.put(c.poly([(x + n[0] * .05 + t[0] * .043, y + n[1] * .05 + t[1] * .037), (x + n[0] * .05 - t[0] * .043, y + n[1] * .05 - t[1] * .037), (x - n[0] * .045 - t[0] * .035, y - n[1] * .045 - t[1] * .030), (x - n[0] * .045 + t[0] * .035, y - n[1] * .045 + t[1] * .030)]), ['#ecd9ae', '#d2b88c'][k % 2], 30, 12)
    c.put(c.arch(.225, .0, .775, .84, .8), '#7a3f22', 0, 14, 'v')
    for k in range(6): c.put(c.rect(.235 + k * .0895, .02, .318 + k * .0895, .84) & c.arch(.235, .0, .765, .83, .8), ['#a85a2c', '#96502a'][k % 2], 4, 9, 'v', .28)
    for y in (.18, .48): c.put(c.rect(.24, y - .022, .76, y + .022), '#3a344a', 20, 8); [c.put(c.disc(x, y, .012), '#8a86a0', 34, 7, amt=0) for x in np.linspace(.27, .73, 7)]
    m = c.disc(.60, .36, .034) & ~c.disc(.60, .36, .022); c.put(m, '#ffd04a', 40, 6)
@shop
def s4(c): # lokum ve baharat
    base(c, '#5a3a7a', '#e0457a'); pane(c, .09, .64, wood='#5a3a7a'); door(c, .70, .91, '#8a3f6a'); CS = ['#ff8ab0', '#ffd04a', '#8fdc6a', '#ff6a3c', '#fff0d0', '#c86ad8']
    for y in (.25, .43, .60):
        shelf(c, .09, .64, y)
        for i, x in enumerate(np.arange(.15, .62, .108)): c.put(c.poly([(x - .046, y + .012), (x, y + .105), (x + .046, y + .012)]), CS[(i + int(y * 10)) % 6], 6, 16, dome=14, glow=.55); c.put(c.rect(x - .048, y - .002, x + .048, y + .020), '#fff3e0', 20, 6, glow=.4)
    for k, dx in enumerate((-.16, -.08, 0, .08, .16)): c.put(c.rect(.5 + dx - .030, .852, .5 + dx + .030, .912, .008), CS[k], 60, 10)
@shop
def s5(c): # kapalı kepenk, nazar boyalı
    c.put(c.rect(.0, .0, 1., .10), '#b9a48e', 14, 16); c.put(c.rect(.05, .05, .95, .90), '#6a6480', 24, 14); 
    for k in range(17): y = .065 + k * .047; c.put(c.rect(.085, y, .915, y + .043), ['#3fb0a8', '#46bab0'][k % 2], 10, 15, 'h', .14)
    for r, col, h in ((.235, '#1f55c0', 0), (.165, '#ffffff', 0), (.105, '#6fc4ff', 0), (.05, '#16182c', 0)): m = c.disc(.5, .46, r) > 127; m = warp(m.astype(np.float32), c.nz * 8, np.roll(c.nz, 50, 0) * 8) > .5; cc = vary(np.ones((S, S, 3), np.float32) * hexc(col), c.gh, .04, .16); k = m & (fbm(S, S, 20, 20, 3, 5) > -.42); c.col = np.where(k[..., None], cc, c.col).astype(np.float32)
    c.put(c.rect(.03, .885, .97, .965, .015), '#4a4560', 44, 18, 'h')
@shop
def s6(c): # kitapçı / plakçı
    base(c, '#2f5f8a', '#7a3f22'); pane(c, .09, .55, wood='#2f5f8a'); door(c, .61, .91, '#244a70'); BC = ['#e0352b', '#ffb01e', '#2f8f5a', '#3f7fd8', '#fff0d0', '#8a3fb8', '#ff7a3c']
    for y in (.24, .42, .60):
        shelf(c, .09, .55, y); x = .10
        while x < .53: w = c.r.uniform(.018, .034); h = c.r.uniform(.09, .135); c.put(c.rect(x, y, min(x + w, .55), y + h), BC[c.r.integers(7)], 5, 5, 'v', glow=.45, wob=1); x += w + .002
    for sd in (-1, 1): c.put(c.poly([(.5, .855), (.5, .915), (.5 + sd * .10, .93), (.5 + sd * .10, .87)]), '#fff3dc', 60, 9)
@shop
def s7(c): # taş duvar, küçük pencere ve sokak lambası
    r = np.random.default_rng(3)
    for j in range(5):
        x = -r.uniform(0, .12)
        while x < 1.: w = r.uniform(.17, .27); c.put(c.rect(x + .008, j * .15 + .008, x + w - .008, j * .15 + .142, .014), ['#d9c39a', '#c9ae86', '#e6d4ae'][r.integers(3)], 14, 18, dome=20); x += w
    c.put(c.rect(.0, .75, 1., .80), SIL, 30, 14); frame(c, .34, .30, .66, .64, col='#7a3f22', arch=.8, surround='#ecd9ae', bars=(1, 1))
def run():
    C, M = [], []
    for i, f in enumerate(wins + shops): c = Cell(11 + i * 5); f(c); a, t, g = c.done(); C.append(a); M.append(np.stack([t, g, t * 0], -1)); print(f.__name__, flush=True)
    save(np.concatenate(C, 0), f'{OUT}/facade.webp', 88); save(np.concatenate(M, 0), f'{OUT}/facade_m.webp', 84); np.save('/tmp/fac.npy', np.stack(C)); np.save('/tmp/facm.npy', np.stack(M))
run()
