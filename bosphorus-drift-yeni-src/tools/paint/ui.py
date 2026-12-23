"""Arayüz resimleri: logo, içi boş ahşap çerçeve, eşya yuvası, düz parşömen. Yazı tipi: /tmp/bd.ttf (BD Display)."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
import facade_lib as F
import PIL.Image as I, PIL.ImageDraw as ID, PIL.ImageFont as IF
OUT = sys.argv[1]; ONLY = sys.argv[2:]
def saveA(img, a, path, q=90):
    im = (np.clip(np.dstack([img[..., ::-1], a]), 0, 1) * 255 + .5).astype(np.uint8); cv2.imwrite(path, im, [cv2.IMWRITE_WEBP_QUALITY, q])
EL = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))

# ---------------------------------------------------------------- logo
W, H = 1720, 1000
def letter(ch, cx, cy, size, rot=0, shear=0, sx=1.):
    f = IF.truetype('/tmp/bd.ttf', int(size)); S = int(size * 2); im = I.new('L', (S, S), 0); d = ID.Draw(im); b = d.textbbox((0, 0), ch, font=f)
    d.text((S / 2 - (b[0] + b[2]) / 2, S / 2 - (b[1] + b[3]) / 2), ch, 255, font=f); a = np.array(im); t = np.deg2rad(rot); c, s = np.cos(t), np.sin(t)
    M = np.array([[c, -s], [s, c]]) @ np.array([[sx, -shear], [0, 1]]); o = np.array([cx, cy]) - M @ np.array([S / 2, S / 2]); return cv2.warpAffine(a, np.hstack([M, o[:, None]]).astype(np.float32), (W, H), flags=cv2.INTER_AREA)
def width(ch, size): f = IF.truetype('/tmp/bd.ttf', int(size)); b = f.getbbox(ch); return b[2] - b[0]
def dome(m, r, h):
    d = cv2.distanceTransform((m > 127).astype(np.uint8), cv2.DIST_L2, 5); t = np.clip(d / r, 0, 1); return h * np.sqrt(1 - (1 - t) ** 2)
def logo():
    X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32)); col = np.zeros((H, W, 3), np.float32); hh = np.zeros((H, W), np.float32)
    top = 'B*SPH@RUS'; L1 = np.zeros((H, W), np.uint8); items = []
    gap = 7; ws = [170 if c in '*@' else width(c, 236) for c in top]; tot = sum(ws) + gap * (len(ws) - 1); x = W / 2 - tot / 2
    for c, w in zip(top, ws):
        cx = x + w / 2; u = (cx - W / 2) / (tot / 2); cy = 236 + 62 * u * u; rot = u * 9; sz = 236 * (1 + .16 * u * u)
        if c in '*@': items.append((c, cx, cy + 2, 92 * (1 + .1 * u * u)))
        else: L1 = np.maximum(L1, letter(c, cx, cy, sz, rot))
        x += w + gap
    # DRIFT: büyük, öne yatık; İ yerine kule
    big = 'DR|FT'; L2 = np.zeros((H, W), np.uint8); ws = [118 if c == '|' else width(c, 430) for c in big]; tot2 = sum(ws) + 10 * 4; x = W / 2 - tot2 / 2 + 30; tw = None
    for k, (c, w) in enumerate(zip(big, ws)):
        cx = x + w / 2; cy = 640 - (k - 2) * 14
        if c == '|': tw = (cx, cy)
        else: L2 = np.maximum(L2, letter(c, cx, cy, 430, -3, .16))
        x += w + 10
    # arka: lastik izi ve alev kuyruk
    def poly(p): m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.round(np.array(p) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); return m
    tail = np.zeros((H, W), np.uint8)
    for (x0, y0, x1, y1, th) in ((70, 548, 372, 520, 70), (48, 662, 360, 640, 96), (90, 780, 350, 762, 66)):
        t = np.linspace(0, 1, 40); up = [(x0 + (x1 - x0) * a, y0 + (y1 - y0) * a - th * a ** .7 * .5 + np.sin(a * 9 + y0) * 7 * (1 - a)) for a in t]; dn = [(x0 + (x1 - x0) * a, y0 + (y1 - y0) * a + th * a ** .7 * .5 + np.sin(a * 8 + y0 + 1) * 7 * (1 - a)) for a in t][::-1]; tail = np.maximum(tail, poly(up + dn))
    t = np.linspace(0, 1, 80); arc = lambda a: (330 + 1130 * a, 868 - 62 * a - 52 * np.sin(a * np.pi)); wd = lambda a: 34 * np.sin(np.clip(a * 1.08, 0, 1) * np.pi) ** .5 + 3
    sw = poly([(arc(a)[0], arc(a)[1] - wd(a) + 26) for a in t] + [(arc(a)[0], arc(a)[1] + wd(a) + 26) for a in t][::-1])
    # kule (I harfi): gövde, balkon, külah, âlem
    TW = []; cx, cy = tw; sk = lambda px, py: (cx + px - (py) * .16 - 0, cy + py)
    TW.append((poly([sk(-52, 158), sk(52, 158), sk(46, -58), sk(-46, -58)]), '#f3c98a')); TW.append((poly([sk(-66, -52), sk(66, -52), sk(66, -84), sk(-66, -84)]), '#c98646')); TW.append((poly([sk(-48, -84), sk(48, -84), sk(48, -128), sk(-48, -128)]), '#f7d9a0')); TW.append((poly([sk(-72, -124), sk(72, -124), sk(0, -268)]), '#2f7fd8')); 
    ball = np.zeros((H, W), np.uint8); p = sk(0, -276); cv2.circle(ball, (int(p[0]), int(p[1])), 15, 255, -1, cv2.LINE_AA); TW.append((ball, '#ffd23a'))
    tower = np.maximum.reduce([m for m, _ in TW]); disc = np.zeros((H, W), np.uint8)
    for _, a, b, r in items: cv2.circle(disc, (int(a), int(b)), int(r), 255, -1, cv2.LINE_AA)
    front = np.maximum.reduce([L1, L2, tower, disc]); back = np.maximum(tail, sw)
    ext = np.zeros((H, W), np.uint8)
    for k in range(0, 30, 2): ext = np.maximum(ext, cv2.warpAffine(front, np.float32([[1, 0, k * .18], [0, 1, k]]), (W, H)))
    out = cv2.dilate(np.maximum(ext, back), EL(17)); base = out / 255.; col[:] = hexc('#2a0c1c'); hh += base * 16
    def put(m, c, h0): a = (m / 255.)[..., None]; nonlocal col, hh; col = col * (1 - a) + c * a; hh = hh * (1 - a[..., 0]) + h0 * a[..., 0]
    g = lambda y0, y1, *cs: sum(0 for _ in ()) if False else np.stack([np.interp(Y, np.linspace(y0, y1, len(cs)), [hexc(c)[i] for c in cs]) for i in range(3)], -1).astype(np.float32)
    put(tail, np.stack([np.interp(X, [20, 190, 370], [hexc(c)[i] for c in ('#ff3a1a', '#ff9a1a', '#fff06a')]) for i in range(3)], -1).astype(np.float32), 30 + dome(tail, 26, 20)); put(sw, np.stack([np.interp(X, [330, 900, 1460], [hexc(c)[i] for c in ('#1c63e0', '#25b6ff', '#d8fbff')]) for i in range(3)], -1).astype(np.float32), 28 + dome(sw, 26, 18))
    put(ext, g(150, 860, '#c9341a', '#8c1712', '#a01d14', '#5c0d18'), 34 * np.ones((H, W), np.float32))
    put(L1, g(120, 390, '#fff48a', '#ffd21f', '#ff9a12', '#f2600c'), 60 + dome(L1, 30, 30)); 
    put(L2, g(440, 830, '#ffffff', '#c8f6ff', '#3cc4ff', '#1470ea', '#0d47c0'), 60 + dome(L2, 46, 44))
    for m, c in TW: put(m, np.broadcast_to(hexc(c), (H, W, 3)), 62 + dome(m, 40, 38))
    for y0 in range(0, 200, 34): # kule taş sıraları ve pencereler
        for q in range(-2, 3): hh -= poly([sk(-60, 140 - y0), sk(60, 140 - y0), sk(60, 144 - y0), sk(-60, 144 - y0)]) / 255. * (tower / 255.) * 1.6 if q == 0 else 0
    for px, py in ((0, 70), (-20, 0), (22, 0), (-26, -104), (0, -104), (26, -104)): m = poly([sk(px - 8, py + 16), sk(px + 8, py + 16), sk(px + 8, py - 8), sk(px, py - 18), sk(px - 8, py - 8)]); put(m, np.broadcast_to(hexc('#4a2238'), (H, W, 3)), 58 * np.ones((H, W), np.float32))
    rng = np.random.default_rng(4)
    for c, a, b, r in items:
        rr = np.hypot(X - a, Y - b); aa = lambda q: (np.clip(q - rr + .5, 0, 1) * 255).astype(np.uint8)
        if c == '*': # nazar
            for q, cc, e in ((r, '#1237b8', 0), (r * .70, '#ffffff', 4), (r * .50, '#35b9ff', 8), (r * .27, '#0b1030', 12)): put(aa(q), np.broadcast_to(hexc(cc), (H, W, 3)), 60 + e + 34 * np.sqrt(np.clip(1 - (rr / (r + 2)) ** 2, 0, 1)))
            m = aa(0); s = np.exp(-(((X - a + r * .36) / 20) ** 2 + ((Y - b + r * .42) / 12) ** 2) ** 2); col[:] = col + (1 - col) * (s * .95)[..., None]
        else: # simit: burgulu halka, susam
            R = r * .64; tu = r * .37; th = np.arctan2(Y - b, X - a); m = (np.clip(tu - np.abs(rr - R) + .5, 0, 1) * 255).astype(np.uint8); hole = (np.clip(R - tu - rr + 1, 0, 1) * 255).astype(np.uint8)
            put(hole, np.broadcast_to(hexc('#4a1018'), (H, W, 3)), 30 * np.ones((H, W), np.float32)); tz = np.clip(1 - ((rr - R) / tu) ** 2, 0, 1); tw2 = np.sin(th * 9 + (rr - R) / tu * 1.9); base = hexc('#d9781f') * (1 + .2 * tw2[..., None]); put(m, base.astype(np.float32), 60 + 40 * np.sqrt(tz) + 7 * tw2)
            for _ in range(80):
                q = rng.uniform(0, 6.28); rd = R + rng.uniform(-.72, .72) * tu; sx, sy = a + np.cos(q) * rd, b + np.sin(q) * rd; k = np.zeros((H, W), np.uint8); cv2.ellipse(k, (int(sx), int(sy)), (6, 4), rng.uniform(0, 180), 0, 360, 255, -1, cv2.LINE_AA); y0, y1, x0, x1 = int(sy) - 9, int(sy) + 9, int(sx) - 9, int(sx) + 9; aa2 = (k[y0:y1, x0:x1] / 255.)[..., None]; col[y0:y1, x0:x1] = col[y0:y1, x0:x1] * (1 - aa2) + hexc('#fff0c8') * aa2; hh[y0:y1, x0:x1] += aa2[..., 0] * 5
    n = fbm(W, H, 9, 5, 4, 5); col = vary(np.clip(col, 0, 1), n, .05, .10)
    img = light(col.astype(np.float32), hh.astype(np.float32), .42, .75, .8, 2.0, ambient=.07); img = brush(img, 4, 8)
    # harflerde parlak üst çizgi
    gl = np.clip((cv2.GaussianBlur(np.maximum(L1, L2), (0, 0), 3) / 255. - np.roll(cv2.GaussianBlur(np.maximum(L1, L2), (0, 0), 3) / 255., 13, 0)), 0, 1) * (np.maximum(L1, L2) / 255.); gl = np.roll(gl, 9, 0) * (np.maximum(L1, L2) / 255.); img = img + (1 - img) * (np.clip(gl, 0, 1) * .62)[..., None]
    a = out / 255.; sh = cv2.GaussianBlur(np.roll(a, 16, 0), (0, 0), 12) * .42; A = a + (1 - a) * sh; img = img * a[..., None] / np.maximum(A, 1e-3)[..., None] + hexc('#1a0a20') * (1 - a / np.maximum(A, 1e-3))[..., None]
    ys, xs = np.where(A > .02); y0, y1, x0, x1 = max(0, ys.min() - 4), ys.max() + 4, max(0, xs.min() - 4), xs.max() + 4; img, A = img[y0:y1, x0:x1], A[y0:y1, x0:x1]; k = 1100 / img.shape[1]; sz = (1100, int(img.shape[0] * k))
    pm = cv2.resize((img * A[..., None]).astype(np.float32), sz, interpolation=cv2.INTER_AREA); A2 = cv2.resize(A.astype(np.float32), sz, interpolation=cv2.INTER_AREA); saveA(pm / np.maximum(A2, 1e-3)[..., None], A2, f'{OUT}/ui_logo.webp', 88); print('logo', sz)

# ---------------------------------------------------------------- içi boş çerçeve: ui_board'un kenarı, içi saydam, iç kenarda gölge
def frame():
    b = cv2.imread(f'{OUT}/ui_board.webp', cv2.IMREAD_UNCHANGED).astype(np.float32) / 255; h, w = b.shape[:2]; X, Y = np.meshgrid(np.arange(w), np.arange(h)); d = np.minimum(np.minimum(X, w - 1 - X), np.minimum(Y, h - 1 - Y)).astype(np.float32); col = b[..., :3][..., ::-1]
    g = np.zeros((h, w), np.uint8)
    for x in (0, 1):
        for y in (0, 1): sx, sy = (1 if x == 0 else -1), (1 if y == 0 else -1); cv2.fillPoly(g, [np.array([((x + sx * a) * w, (y + sy * b) * h) for a, b in ((0, 0), (.2, 0), (.17, .085), (.085, .17), (0, .2))], np.int32)], 1)
    g = cv2.GaussianBlur(cv2.dilate(g, EL(2)).astype(np.float32), (0, 0), 1.2)
    fr = np.clip(46.5 - d, 0, 1); solid = np.maximum(fr, np.clip(g * 1.6 - .3, 0, 1)); sh = np.clip(1 - (cv2.distanceTransform((solid < .5).astype(np.uint8), cv2.DIST_L2, 5)) / 30, 0, 1) ** 1.6 * .62; A = np.maximum(solid, sh); c = col * solid[..., None] + hexc('#3a1408') * (1 - solid[..., None]); saveA(c, A, f'{OUT}/ui_frame.webp', 90)

# ---------------------------------------------------------------- eşya yuvası: pirinç halkalı ahşap kare, ortası koyu cam
def slot():
    c = F.Cell(9); c.put(c.rect(.02, .02, .98, .98, .20), '#3a1408', 0, 30, wob=0); c.put(c.rect(.045, .045, .955, .955, .18), '#b06a32', 30, 40, 'h', .26); c.put(c.rect(.13, .13, .87, .87, .14), '#ffbe2a', 74, 34, amt=.12, wob=0); c.put(c.rect(.185, .185, .815, .815, .11), '#2a1030', 20, 26, amt=.1, wob=0)
    for x in (.088, .912):
        for y in (.088, .912): c.put(c.disc(x + (.03 if x < .5 else -.03), y + (.03 if y < .5 else -.03), .036), '#e23a2a', 96, 26, amt=0, wob=0)
    X, Y = grid(1024, 1024); inn = (np.maximum(abs(X - .5), abs(Y - .5)) < .30); c.col = np.where(inn[..., None], c.col * 0 + lerp(hexc('#5a3a8c'), hexc('#1c1030'), smooth(0, .42, np.hypot(X - .5, Y - .42))[..., None]), c.col)
    img = light(c.col.astype(np.float32), c.H, .6, 1.1, .9, 2.2); img = down(brush(img, 5), 4); saveA(img, down(c.T, 4), f'{OUT}/ui_slot.webp', 90)
def paper():
    n = fbm(1024, 1024, 3, 3, 5, 3); f = fbm(1024, 1024, 20, 90, 2, 8); col = vary(np.ones((1024, 1024, 3), np.float32) * hexc('#fbe7bd'), n * .9 + f * .25, .05, .06); img = brush(np.clip(col, 0, 1).astype(np.float32), 6); save(down(img, 4), f'{OUT}/ui_paper.webp', 86)
for n, f in (('logo', logo), ('frame', frame), ('slot', slot), ('paper', paper)):
    if not ONLY or n in ONLY: f()
