"""Eşya ve arayüz resimleri: sandık yüzü, turbo pedi, ahşap pano, düğme plakaları."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
import facade_lib as F
OUT = sys.argv[1]
def run_cell(f, name, amp=.6, out=256, seed=7, alpha=False):
    c = F.Cell(seed); f(c); img = light(c.col, c.H, amp, 1.1, .9, 2.2); img = down(brush(img, 5), 1024 // out); 
    if alpha: a = down(c.T, 1024 // out); im = (np.clip(np.dstack([img[..., ::-1], a]), 0, 1) * 255 + .5).astype(np.uint8); cv2.imwrite(f'{OUT}/{name}.webp', im, [cv2.IMWRITE_WEBP_QUALITY, 90])
    else: save(img, f'{OUT}/{name}.webp', 90)
def qmark(c, s=1., h=60, col='#ffe04a'):
    import PIL.ImageFont as IF, PIL.ImageDraw as ID, PIL.Image as I
    fnt = IF.truetype('/tmp/bd.ttf', int(760 * s)); im = I.new('L', (1024, 1024), 0); d = ID.Draw(im); b = d.textbbox((0, 0), '?', font=fnt); d.text((512 - (b[0] + b[2]) / 2, 512 - (b[1] + b[3]) / 2), '?', 255, font=fnt); m = np.array(im)
    o = (cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (67, 67))) > 127).astype(np.uint8) * 255; c.put(o, '#3a1408', h - 14, 12, wob=0); c.put(m, col, h, 30, dome=46, amt=.08, wob=0)
def crate(c):
    c.put(c.rect(0, 0, 1, 1), '#7a4022', 0, 10)
    for k in range(5): c.put(c.rect(.0, k * .2 + .006, 1, k * .2 + .194), ['#d08a48', '#c27a3c', '#dc9a56'][k % 3], 10, 14, 'h', .3)
    c.put(c.poly([(.0, .12), (.12, .0), (1., .88), (.88, 1.)]), '#b5642e', 40, 16, None, .2)
    for a in ((.0, .0, 1., .165), (.0, .835, 1., 1.), ): c.put(c.rect(*a), '#e0a05a', 60, 18, 'h', .28)
    for a in ((.0, .0, .165, 1.), (.835, .0, 1., 1.)): c.put(c.rect(*a), '#d89450', 66, 18, 'v', .28)
    for x in (0, 1):
        for y in (0, 1):
            sx, sy = (1 if x == 0 else -1), (1 if y == 0 else -1); X = lambda t: x + sx * t; Y = lambda t: y + sy * t; c.put(c.poly([(X(0), Y(0)), (X(.27), Y(0)), (X(.27), Y(.10)), (X(.10), Y(.27)), (X(0), Y(.27))]), '#1f8fb8', 92, 14); [c.put(c.disc(X(a), Y(b), .022), '#ffd04a', 112, 14, amt=0, wob=0) for a, b in ((.055, .055), (.215, .05), (.05, .215))]
    qmark(c, .92, 110)
def pad(c):
    c.put(c.rect(0, 0, 1, 1), '#3a3658', 0, 10); c.put(c.rect(.0, .0, .09, 1), '#ffb01e', 44, 16, 'v'); c.put(c.rect(.91, .0, 1, 1), '#ffb01e', 44, 16, 'v'); c.put(c.rect(.10, .0, .90, 1), '#1c4fae', 10, 10, 'v', .2)
    for y in (.02, .27, .52, .77): c.put(c.poly([(.16, y), (.5, y + .16), (.84, y), (.84, y + .085), (.5, y + .245), (.16, y + .085)]), '#46e6ff', 40, 16, None, .1)
def board(c): # 9 dilim ahşap pano
    c.put(c.rect(.0, .0, 1., 1., .05), '#5a2f1c', 0, 20)
    for k in range(6): c.put(c.rect(.045, .045 + k * .1517, .955, .045 + (k + 1) * .1517 - .008), ['#c98646', '#bd7a3e', '#d4924f'][k % 3], 14, 11, 'h', .26)
    for a in ((.0, .0, 1., .085), (.0, .915, 1., 1.)): c.put(c.rect(*a, .03), '#8f5026', 60, 18, 'h', .25)
    for a in ((.0, .0, .085, 1.), (.915, .0, 1., 1.)): c.put(c.rect(*a, .03), '#9a582a', 64, 18, 'v', .25)
    for x in (0, 1):
        for y in (0, 1): sx, sy = (1 if x == 0 else -1), (1 if y == 0 else -1); X = lambda t: x + sx * t; Y = lambda t: y + sy * t; c.put(c.poly([(X(0), Y(0)), (X(.20), Y(0)), (X(.17), Y(.085)), (X(.085), Y(.17)), (X(0), Y(.20))]), '#ffb01e', 90, 14); c.put(c.disc(X(.055), Y(.055), .022), '#c8412e', 112, 14, amt=0, wob=0)
def paper(c): c.put(c.rect(0, 0, 1, 1), '#fbe9c4', 0, 4, amt=.06); c.H += fbm(1024, 1024, 5, 5, 4, 3) * 9
def ptile(c): # kâğıt dokusu döşenir
    c.T[:] = 1; n = fbm(1024, 1024, 5, 5, 5, 3); c.col = vary(np.ones((1024, 1024, 3), np.float32) * hexc('#f9e6c0'), n, .04, .08); c.H = n * 14
run_cell(crate, 'crate'); run_cell(pad, 'pad'); run_cell(board, 'ui_board', out=512, alpha=True); run_cell(ptile, 'ui_paper', out=256)
