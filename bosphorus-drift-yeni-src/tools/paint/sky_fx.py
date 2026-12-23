"""Bulut haritası (R: yoğunluk, G: ışık) ve efekt resimleri (duman, kıvılcım, alev, halka, yıldız, yaprak...)."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = sys.argv[1]; r = np.random.default_rng(21)
def clouds():
    W, H = 4096, 1024; D = np.zeros((H, W), np.float32); X, Y = np.meshgrid(np.arange(W), np.arange(H))  # Y aşağı: 0 tepe, H ufuk
    Z = np.zeros((H, W), np.float32)
    def puff(cx, cy, R, z):
        for ox in (-W, 0, W):
            x0, x1 = int(max(0, cx + ox - R)), int(min(W, cx + ox + R)); y0, y1 = int(max(0, cy - R)), int(min(H, cy + R))
            if x1 <= x0 or y1 <= y0: continue
            d2 = ((X[y0:y1, x0:x1] - cx - ox) ** 2 + ((Y[y0:y1, x0:x1] - cy) * 1.0) ** 2) / R ** 2; h = np.sqrt(np.clip(1 - d2, 0, 1)) * R + z; m = d2 < 1; s = Z[y0:y1, x0:x1]; s[m] = np.maximum(s[m], h[m]); D[y0:y1, x0:x1][m] = 1
    for k in range(13):
        cx = (k + r.uniform(-.34, .34)) / 13 * W; big = k % 4 == 0; w = r.uniform(300, 420) if big else r.uniform(90, 200); base = r.uniform(.60, .80) * H if big else r.uniform(.42, .86) * H; ht = w * (r.uniform(.62, .85) if big else r.uniform(.35, .55))
        for q in range(150 if big else 60):
            u = r.uniform(-1, 1); env = (1 - abs(u) ** 1.7); y = r.random() ** 1.4 * env * ht; R = (26 + 58 * r.random()) * (.6 + .5 * env) * (1 if big else .72); puff(cx + u * w, base - y, R, r.uniform(0, 60))
        # düz taban
        for q in range(16): puff(cx + r.uniform(-1, 1) * w * .95, base + r.uniform(0, 12), r.uniform(20, 34), 0)
    n1, n2 = fbm(W, H, 48, 12, 4, 3) * 26, fbm(W, H, 48, 12, 4, 4) * 26; Z = warp(Z, n1, n2); D = warp(D, n1, n2); Z = Z ; Zb = blur(Z, 9); Zm = blur(Z, 34); mx, my = np.gradient(Zm, axis=1), np.gradient(Zm, axis=0); M = np.clip((mx * .5 + my * .86) / np.sqrt(mx ** 2 + my ** 2 + .08) * .5 + .5, 0, 1)
    gx, gy = np.gradient(Zb, axis=1), np.gradient(Zb, axis=0); n = np.sqrt(gx ** 2 + gy ** 2 + .35); L = (-(gx * -.5 + gy * -.86)) / n * .5 + .5; low = blur(D, 60); L = L * .42 + .50 * M + .14 * np.clip(1.2 - low * .9, 0, 1) + .05; L = np.clip(L, 0, 1)
    wis = smooth(.12, .42, fbm(W, H, 6, 14, 5, 9)) * smooth(.75, .25, Y / H) * .30; D2 = np.maximum(smooth(.35, .75, blur(D, 2.2)), wis); L = np.where(D > .4, L, .9)
    img = np.stack([D2, L, D2 * 0], -1).astype(np.float32); img = brush(img, 9); save(down(img), f'{OUT}/clouds.webp', 88)
def fx():
    """4x2 karo, her biri 128: duman, kıvılcım yıldızı, alev, yumuşak nokta / simit susamı, yaprak, halka, su damlası. R: parlaklık, G: saydamlık"""
    S = 512; X, Y = np.meshgrid((np.arange(S) + .5) / S * 2 - 1, (np.arange(S) + .5) / S * 2 - 1); T = []
    # duman topu
    Z = np.zeros((S, S), np.float32)
    for k in range(26): a = r.uniform(0, 6.28); d = .48 * np.sqrt(r.random()); R = r.uniform(.22, .42); q = ((X - np.cos(a) * d) ** 2 + (Y - np.sin(a) * d) ** 2) / R ** 2; Z = np.maximum(Z, np.sqrt(np.clip(1 - q, 0, 1)) * R + .2 * (q < 1))
    gx, gy = np.gradient(blur(Z, 5) * S / 2, axis=1), np.gradient(blur(Z, 5) * S / 2, axis=0); L = np.clip((gx * .45 + gy * .8) / np.sqrt(gx ** 2 + gy ** 2 + 1) * .5 + .62, 0, 1); T.append((L, smooth(.0, .22, blur(Z, 3)) * smooth(1., .75, np.hypot(X, Y))))
    a = np.arctan2(Y, X); R = np.hypot(X, Y); st = R / (.28 + .66 * np.abs(np.cos(a * 2)) ** 7); T.append((smooth(1.0, .1, st) * .5 + .5, smooth(1.05, .75, st)))
    yy = -(Y); fl = np.abs(X + .10 * np.sin(yy * 5)) / np.clip((1 - (yy * .5 + .5)) ** .8 * np.clip((yy * .5 + .5) * 5, 0, 1) ** .5 * .66, 1e-3, 9); T.append((smooth(1, .25, fl), smooth(1.02, .80, fl)))
    T.append((np.ones((S, S)), smooth(1, .0, R) ** 1.6))
    T.append((.75 + .25 * smooth(.6, 0, np.hypot(X + .2, Y + .25)), smooth(.62, .55, np.hypot(X, Y * 1.0))))
    lf = np.abs(Y) / np.clip(np.sin(np.clip((X + .9) / 1.8, 0, 1) * np.pi) ** .8 * .42, 1e-3, 9); T.append((np.where(Y < 0, 1., .66) - .4 * smooth(.05, .02, np.abs(Y)), smooth(1.03, .9, lf)))
    T.append((np.ones((S, S)), smooth(.13, .06, np.abs(R - .78)) + .25 * smooth(.35, .0, np.abs(R - .78)) * (R < .95)))
    dr = np.hypot(X, np.where(Y > 0, Y, Y * .62)) / .55; T.append((.6 + .4 * smooth(.5, 0, np.hypot(X + .18, Y - .1)), smooth(1.02, .9, dr)))
    rows = [np.concatenate([np.stack([t[0], t[1], t[0] * 0], -1) for t in T[k:k + 4]], 1) for k in (0, 4)]; save(down(np.clip(np.concatenate(rows, 0), 0, 1).astype(np.float32), 4), f'{OUT}/fx.webp', 90)

if len(sys.argv) < 3 or 'clouds' in sys.argv: clouds()
if len(sys.argv) < 3 or 'fx' in sys.argv: fx()
