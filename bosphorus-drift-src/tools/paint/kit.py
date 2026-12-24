"""Elle boyanmış görünümlü doku araç takımı: yükseklik + renk haritası kurulur, tek elden ışıklandırılır, fırça süzgecinden geçer."""
import numpy as np, cv2
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
from numba import njit, prange

def lerp(a, b, t): return a + (b - a) * t
def smooth(a, b, x): t = np.clip((x - a) / (b - a + 1e-9), 0, 1); return t * t * (3 - 2 * t)
def hexc(s): s = s.lstrip('#'); return np.array([int(s[i:i+2], 16) / 255 for i in (0, 2, 4)], np.float32)
def grid(w, h): return np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5) / h)

def pnoise(w, h, px, py, seed=0):
    """döşenebilir gradyan gürültüsü (periyot px,py), yaklaşık -1..1"""
    r = np.random.default_rng(seed); a = r.random((py, px)) * 2 * np.pi; gx, gy = np.cos(a), np.sin(a)
    X, Y = np.meshgrid((np.arange(w) + .5) / w * px, (np.arange(h) + .5) / h * py)
    i, j = np.floor(X).astype(int), np.floor(Y).astype(int); u, v = X - i, Y - j
    f = lambda t: t * t * t * (t * (t * 6 - 15) + 10)
    def g(di, dj): ii, jj = (i + di) % px, (j + dj) % py; return gx[jj, ii] * (u - di) + gy[jj, ii] * (v - dj)
    U, V = f(u), f(v)
    return (lerp(lerp(g(0, 0), g(1, 0), U), lerp(g(0, 1), g(1, 1), U), V) * 1.5).astype(np.float32)
def fbm(w, h, px, py, oct=4, seed=0, gain=.5):
    s = np.zeros((h, w), np.float32); a = 1; t = 0
    for o in range(oct): s += a * pnoise(w, h, px * 2 ** o, py * 2 ** o, seed + o * 17); t += a; a *= gain
    return s / t
def warp(img, dx, dy):
    """döşenebilir kaydırma (piksel)"""
    h, w = img.shape[:2]; X, Y = np.meshgrid(np.arange(w), np.arange(h))
    return cv2.remap(img, ((X + dx) % w).astype(np.float32), ((Y + dy) % h).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)
def blur(a, s): return gaussian_filter(a, (s, s) + (0,) * (a.ndim - 2), mode='wrap')

def cells(w, h, pts, sx=1., sy=1.):
    """periyodik Voronoi: en yakın hücre no, kenara uzaklık (birim: doku yüksekliği)"""
    X, Y = grid(w, h); box = np.array([sx, sy]); q = np.stack([X.ravel() * sx, Y.ravel() * sy], 1)
    P = (pts * box) % box; d, i = cKDTree(P, boxsize=box).query(q, k=3)
    def D(k): v = q - P[i[:, k]]; v -= np.round(v / box) * box; return v
    a = D(0); best = np.full(len(q), 9.)
    for k in (1, 2):
        b = D(k); n = a - b; L = np.linalg.norm(n, axis=1) + 1e-9
        best = np.minimum(best, np.abs((d[:, k] ** 2 - d[:, 0] ** 2) / (2 * L)))
    return i[:, 0].reshape(h, w), best.reshape(h, w).astype(np.float32)

@njit(parallel=True, fastmath=True)
def _kuw(img, r, q):
    h, w, c = img.shape; out = np.empty_like(img); N = 8
    off = []
    for y in range(-r, r + 1):
        for x in range(-r, r + 1):
            if x * x + y * y <= r * r: off.append((y, x))
    oy = np.array([o[0] for o in off]); ox = np.array([o[1] for o in off]); n = len(off)
    W = np.zeros((n, N), np.float32)
    for k in range(n):
        d2 = ox[k] ** 2 + oy[k] ** 2; g = np.exp(-d2 / (2 * (r * .5) ** 2)); a = np.arctan2(oy[k], ox[k])
        for s in range(N):
            da = a - s * 2 * np.pi / N; da = np.arctan2(np.sin(da), np.cos(da))
            W[k, s] = g * (np.exp(-(da / .45) ** 2) if d2 > 0 else .3)
    for y in prange(h):
        m = np.zeros((N, 3), np.float32); v = np.zeros(N, np.float32); ws = np.zeros(N, np.float32)
        for x in range(w):
            m[:] = 0; v[:] = 0; ws[:] = 0
            for k in range(n):
                yy = (y + oy[k]) % h; xx = (x + ox[k]) % w
                a0 = img[yy, xx, 0]; a1 = img[yy, xx, 1]; a2 = img[yy, xx, 2]; e = a0 * a0 + a1 * a1 + a2 * a2
                for s in range(N):
                    g = W[k, s]
                    if g < 1e-3: continue
                    m[s, 0] += g * a0; m[s, 1] += g * a1; m[s, 2] += g * a2; v[s] += g * e; ws[s] += g
            t = 0.; o0 = 0.; o1 = 0.; o2 = 0.
            for s in range(N):
                a0 = m[s, 0] / ws[s]; a1 = m[s, 1] / ws[s]; a2 = m[s, 2] / ws[s]
                sd = max(0., v[s] / ws[s] - (a0 * a0 + a1 * a1 + a2 * a2)); wt = 1. / (1. + (sd * 900.) ** (q * .5))
                o0 += wt * a0; o1 += wt * a1; o2 += wt * a2; t += wt
            out[y, x, 0] = o0 / t; out[y, x, 1] = o1 / t; out[y, x, 2] = o2 / t
    return out
def brush(img, r=5, q=8): return _kuw(np.ascontiguousarray(img, np.float32), r, q)

SH = np.array([.40, .33, .62], np.float32); MID = np.array([.98, .96, .98], np.float32); HI = np.array([1.26, 1.14, .90], np.float32)
def light(col, H, amp=1., ao=1., edge=1., scale=1., ld=(-.55, -.75), ambient=.0):
    """renk + yükseklik -> boyanmış ışık. H piksel biriminde yükseklik. Gölge mora, ışık sarıya kayar; kenarlar parlatılır."""
    gx = (np.roll(H, -1, 1) - np.roll(H, 1, 1)) * .5; gy = (np.roll(H, -1, 0) - np.roll(H, 1, 0)) * .5
    n = np.sqrt((gx * amp) ** 2 + (gy * amp) ** 2 + 1); d = (-(gx * ld[0] + gy * ld[1]) * amp * 1.0) / n
    AO = np.clip((blur(H, 7 * scale) - H) * .09 / scale + (blur(H, 20 * scale) - H) * .035 / scale, 0, 1) * ao
    ED = np.clip((H - blur(H, 2.6 * scale)) * .32 / scale, 0, 1) * edge
    L = np.clip(.5 + d * .62 + ambient - AO * .9, 0, 1)
    t = L[..., None]; ramp = np.where(t < .5, SH + (MID - SH) * smooth(0, .5, t), MID + (HI - MID) * smooth(.5, 1, t))
    out = col * ramp; out = out + (np.array([1., .95, .80]) - out) * (ED * .55)[..., None]
    return np.clip(out, 0, 1).astype(np.float32)
def vary(col, n, hue=.06, val=.12):
    """rastgele n (-1..1) ile sıcak/soğuk ve açık/koyu sapma"""
    return col * (1 + val * n[..., None]) * (1 + hue * n[..., None] * np.array([1, .1, -1.1]))
def tone(col, t, a): return col + (hexc(a) - col) * np.clip(t, 0, 1)[..., None]
def down(img, f=2):
    h, w = img.shape[:2]; return cv2.resize(img, (w // f, h // f), interpolation=cv2.INTER_AREA)
def sharpen(img, a=.5, s=1.): return np.clip(img + (img - blur(img, s)) * a, 0, 1)
def save(img, path, q=88):
    im = (np.clip(img, 0, 1) * 255 + .5).astype(np.uint8)
    if im.ndim == 3: im = im[..., ::-1]
    cv2.imwrite(path, im, [cv2.IMWRITE_WEBP_QUALITY, q] if path.endswith('webp') else [])
