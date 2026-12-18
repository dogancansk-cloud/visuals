# 18 Aralık "harita 2 notları" için veri düzeltmeleri (yinelenebilir):
#   - Surlar: eski pişirilmiş düz bej kutular simge karolarından çıkarılır; sur verisi (ilk haritanın data/walls.json dosyası)
#     data/walls.json olarak yeni haritaya alınır ve çalışma anında src/surlar.js ile yeniden kurulur
#   - Ihlamur: pazar alanı / otopark (175 x 96 m, 29 m'lik bina sanılmış), Merasim ve Maiyet köşklerinin düz kutuları ve
#     Merasim Köşkü'nün önündeki küçük kutu çıkarılır (yenileri src/ihlamur.js); köşklerin içinde kalan ağaçlar da
#   - Fenerbahçe Stadı: 212 x 229 m'lik düz kutu ve kenarındaki ince şerit çıkarılır (yenisi src/fenerbahce.js);
#     batısındaki 25 m'lik ek blok 9 m'ye indirilir
#   - Edirnekapı Mihrimah Sultan Camii: avluyu ve camiyi içine alan 108 x 116 m'lik sıradan bina çıkarılır
#   - etiketler: Ihlamur Kasrı yerine oturtulur; Fenerbahçe Stadyumu eklenir
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
SRC = os.path.join(HERE, '..', '..', 'istanbul3d', 'data', 'walls.json')

# ---------- surlar ----------
wf = D + '/walls.json'
if not os.path.exists(wf):
    w = json.load(open(SRC)); KI = {'wall': 0, 'outer': 1, 'scarp': 2, 'tower': 3, 'otower': 4}
    out = {'b': [[round(b[0], 2), round(b[2], 2), round(b[3], 2), b[4], b[5], round(b[6], 4), KI[b[7]]] for b in w['boxes']],
           't': [[t['h']] + [round(v, 1) for v in t['p']] for t in w['tpolys']]}
    json.dump(out, open(wf, 'w'), separators=(',', ':'))
W = json.load(open(wf)); A = np.array(W['b'], float)
WC = [(198, 173, 123), (187, 162, 113), (176, 144, 91), (163, 140, 96), (195, 170, 118), (182, 155, 106), (204, 173, 115)]     # eski sur renkleri
def in_poly(px, pz, P):
    n = len(P); ins = np.zeros(len(px), bool); j = n - 1
    for i in range(n):
        xi, zi = P[i]; xj, zj = P[j]
        hit = ((zi > pz) != (zj > pz)) & (px < (xj - xi) * (pz - zi) / (zj - zi + 1e-12) + xi); ins ^= hit; j = i
    return ins
def in_walls(cx, cz, pad=1.2):
    out = np.zeros(len(cx), bool)
    for x, z, L, H, T, a, k in A:                    # kutu: u = (cos a, -sin a) boyunca, v = (sin a, cos a) kalınlık
        near = (np.abs(cx - x) < L / 2 + T + 3) & (np.abs(cz - z) < L / 2 + T + 3)
        if not near.any(): continue
        c, s = np.cos(a), np.sin(a); dx = cx[near] - x; dz = cz[near] - z
        out[np.where(near)[0][(np.abs(dx * c - dz * s) < L / 2 + pad) & (np.abs(dx * s + dz * c) < T / 2 + pad)]] = True
    for t in W['t']:
        P = np.array(t[1:]).reshape(-1, 2); c0 = P.mean(0); P2 = c0 + (P - c0) * 1.25; near = (np.abs(cx - c0[0]) < 40) & (np.abs(cz - c0[1]) < 40)
        if near.any(): out[np.where(near)[0][in_poly(cx[near], cz[near], P2)]] = True
    return out
LM = D + '/lm'; ix = json.load(open(LM + '/index.json')); cut = {}
for LIST in ('tiles', 'extra'):
    out = []
    for i, j, mx, mz, nt in ix.get(LIST, []):
        fn = LM + '/lm_%d_%d.bin' % (i, j); dd = open(fn, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', dd, 0)
        o = 16; pos = np.frombuffer(dd, '<u2', nv * 3, o).reshape(-1, 3); o += nv * 6; col = np.frombuffer(dd, np.uint8, nv * 3, o).reshape(-1, 3); o += nv * 3; o += (-o) % 4
        idx = np.frombuffer(dd, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3); c0 = col[idx[:, 0]].astype(int)
        wc = np.zeros(len(idx), bool)
        for k in WC: wc |= (c0 == k).all(1)
        if not wc.any(): out.append([i, j, mx, mz, nt]); continue
        x = pos[:, 0] * 0.05 + ox; z = pos[:, 2] * 0.05 + oz; rm = np.zeros(len(idx), bool); rm[wc] = in_walls(x[idx[wc]].mean(1), z[idx[wc]].mean(1))
        if not rm.any(): out.append([i, j, mx, mz, nt]); continue
        cut[(i, j)] = int(rm.sum()); idx = idx[~rm]
        if not len(idx): os.remove(fn); continue
        used, inv = np.unique(idx.reshape(-1), return_inverse=True); p2 = pos[used]; c2 = col[used]; n2 = len(used)
        b = struct.pack('<IIff', n2, len(inv), ox, oz) + p2.astype('<u2').tobytes() + c2.tobytes(); b += b'\0' * ((-len(b)) % 4) + (inv.astype('<u2') if n2 < 65536 else inv.astype('<u4')).tobytes()
        open(fn, 'wb').write(b); out.append([i, j, round(float(x[idx].mean()), 0), round(float(z[idx].mean()), 0), len(idx)])
    ix[LIST] = out
json.dump(ix, open(LM + '/index.json', 'w'), separators=(',', ':'))
print('surlar: karolardan çıkarılan üçgen', sum(cut.values()), cut)

# ---------- sıradan binalar ----------
# (x, z, yarıçap): köşe ortalamasına göre
DROP = [(1775, -2883, 6),        # Ihlamur pazar alanı / otopark
        (1924.8, -3070.3, 4), (1910.7, -3110.9, 4), (1925.2, -3050.6, 3),      # Merasim Köşkü, Maiyet Köşkü, öndeki küçük kutu
        (4858, 3962, 8), (4781, 3894.6, 5),      # Fenerbahçe Stadı + kuzeybatı kenarındaki ince şerit
        (-3647, -652, 6),        # Edirnekapı Mihrimah Sultan Camii'ni içine alan kutu
        (796.2, -1441.3, 6)]     # Atatürk Kültür Merkezi (yenisi src/taksim.js)
LOWER = [(4746, 3951, 8, 90)]    # (x, z, yarıçap, yeni yükseklik dm): stadın batısındaki ek blok
meta = json.load(open(D + '/meta.json')); X0, Z0, REG = meta['x0'], meta['z0'], meta['reg']; nd = nl = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if not any(ox - 50 < x < ox + REG + 450 and oz - 50 < z < oz + REG + 450 for x, z, *r in DROP + LOWER): continue
    fn = D + '/b_%s.bin' % key; dd = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; recs = []; ch = False
    for _ in range(cnt):
        nv = dd[o]; rec = dd[o:o + 8 + nv * 4]; o += 8 + nv * 4; q = np.frombuffer(rec, '<u2', nv * 2, 8).reshape(-1, 2); cx, cz = ox + q[:, 0].mean() * 0.04, oz + q[:, 1].mean() * 0.04
        if any(np.hypot(cx - x, cz - z) < r for x, z, r in DROP): ch = True; nd += 1; continue
        for x, z, r, h in LOWER:
            if np.hypot(cx - x, cz - z) < r and struct.unpack_from('<H', rec, 4)[0] > h: rec = rec[:4] + struct.pack('<H', h) + rec[6:]; ch = True; nl += 1
        recs.append(rec)
    if ch: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('sıradan binalar: çıkarılan', nd, '· alçaltılan', nl)
# sur ve burç taban alanlarının içinde duran küçük sıradan binalar (bina sanılmış burçlar, sura yapışık kutular; en fazla 25 m)
nw = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if not ((A[:, 0] > ox - 100) & (A[:, 0] < ox + REG + 500) & (A[:, 1] > oz - 100) & (A[:, 1] < oz + REG + 500)).any(): continue
    fn = D + '/b_%s.bin' % key; dd = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; recs = []; cen = []; small = []
    for _ in range(cnt):
        nv = dd[o]; rec = dd[o:o + 8 + nv * 4]; o += 8 + nv * 4; q = np.frombuffer(rec, '<u2', nv * 2, 8).reshape(-1, 2) * 0.04
        recs.append(rec); cen.append((ox + q[:, 0].mean(), oz + q[:, 1].mean())); small.append(max(np.ptp(q[:, 0]), np.ptp(q[:, 1])) <= 25)
    if not recs: continue
    cen = np.array(cen); rm = in_walls(cen[:, 0], cen[:, 1], 0.0) & np.array(small)
    if rm.any(): nw += int(rm.sum()); open(fn, 'wb').write(struct.pack('<I', int((~rm).sum())) + b''.join(r for r, k in zip(recs, rm) if not k))
print('sur üstündeki sıradan binalar: çıkarılan', nw)

# ---------- ağaçlar: yeni gövdelerin içinde kalanlar ----------
tr = np.frombuffer(open(D + '/trees.bin', 'rb').read(), dtype=np.float32).reshape(-1, 4)
def rect(ox, oz, ux, uz, hu, hv): u = (tr[:, 0] - ox) * ux + (tr[:, 2] - oz) * uz; v = -(tr[:, 0] - ox) * uz + (tr[:, 2] - oz) * ux; return (np.abs(u) < hu) & (np.abs(v) < hv)
drop = rect(1925.3, -3068.3, 0.976, -0.217, 12, 13) | rect(1926.6, -3046.5, 0.976, -0.217, 7, 7) | rect(1909.1, -3112.7, 0.225, 0.974, 12, 9) | rect(4869.4, 3966.3, 0.4305, 0.9026, 108, 90)
drop |= in_poly(tr[:, 0], tr[:, 2], [(1756, -2885), (1776, -2881), (1793, -2874), (1804, -2862), (1808, -2847), (1820, -2847), (1825, -2875), (1831, -2875), (1833, -2914), (1767, -2918), (1717, -2924), (1667, -2943), (1658, -2919), (1719, -2897)])
if drop.any(): open(D + '/trees.bin', 'wb').write(tr[~drop].astype(np.float32).tobytes())
print('ağaçlar: çıkarılan', int(drop.sum()))

# ---------- etiketler ----------
lf = D + '/labels.json'; L = json.load(open(lf)); n = 0
for l in L:
    if l[0] == 'Ihlamur Kasrı' and (l[1], l[2]) != (1922, -3084): l[1], l[2] = 1922, -3084; n += 1
for a in [['Fenerbahçe Stadyumu', 4869, 3966, 0]]:
    if not any(l[0] == a[0] for l in L): L.append(a); n += 1
if n: json.dump(L, open(lf, 'w'), ensure_ascii=False, separators=(',', ':'))
print('etiket: değişen', n)

# ---------- Beşiktaş İskelesi: iskeleyi içine alan 27 m'lik düz kutu, yanındaki 21 m'lik uzun kutu ve eski küçük iskele binası çıkarılır ----------
fn = LM + '/lm_8_1.bin'; dd = open(fn, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', dd, 0)
o = 16; pos = np.frombuffer(dd, '<u2', nv * 3, o).reshape(-1, 3); o += nv * 6; col = np.frombuffer(dd, np.uint8, nv * 3, o).reshape(-1, 3); o += nv * 3; o += (-o) % 4
idx = np.frombuffer(dd, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3); c0 = col[idx[:, 0]].astype(int)
x = pos[:, 0] * 0.05 + ox; z = pos[:, 2] * 0.05 + oz; cx = x[idx].mean(1); cz = z[idx].mean(1)
reg = (cx > 2330) & (cx < 2450) & (cz > -1995) & (cz < -1905); rm = np.zeros(len(idx), bool)
for k in [(244, 220, 183), (212, 210, 207), (247, 206, 160), (223, 208, 169), (246, 238, 216), (100, 107, 117)]: rm |= reg & (c0 == k).all(1)
if rm.any():
    idx = idx[~rm]; used, inv = np.unique(idx.reshape(-1), return_inverse=True); p2 = pos[used]; c2 = col[used]; n2 = len(used)
    b = struct.pack('<IIff', n2, len(inv), ox, oz) + p2.astype('<u2').tobytes() + c2.tobytes(); b += b'\0' * ((-len(b)) % 4) + (inv.astype('<u2') if n2 < 65536 else inv.astype('<u4')).tobytes(); open(fn, 'wb').write(b)
    ix = json.load(open(LM + '/index.json'))
    for t in ix['tiles']:
        if t[0] == 8 and t[1] == 1: t[4] = len(idx)
    json.dump(ix, open(LM + '/index.json', 'w'), separators=(',', ':'))
print('Beşiktaş İskelesi: karodan çıkarılan üçgen', int(rm.sum()))

# ---------- The Marmara (Taksim): 33 m'lik tek blok → 14 m kaide + meydana bakan kenarda 80 m'lik ince kule ----------
key = '3_1'; rx, rz = 3, 1; ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
fn = D + '/b_%s.bin' % key; dd = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; recs = []; done = 0
for _ in range(cnt):
    nv, flags, wall, roof, h, base = struct.unpack_from('<BBBBHh', dd, o); rec = dd[o:o + 8 + nv * 4]; o += 8 + nv * 4
    q = np.frombuffer(rec, '<u2', nv * 2, 8).reshape(-1, 2).astype(float); x, z = ox + q[:, 0] * 0.04, oz + q[:, 1] * 0.04
    if h > 250 and nv == 11 and abs(x.mean() - 601) < 6 and abs(z.mean() + 1417) < 6:
        area = ((x * np.roll(z, -1) - np.roll(x, -1) * z).sum()) / 2; a = np.array([620.2, -1442.1]); d = np.array([568.4 - 620.2, -1452.8 + 1442.1]); L = np.hypot(*d); d /= L; n = np.array([-d[1], d[0]])
        if n @ (np.array([601.0, -1417.0]) - a) < 0: n = -n                      # içeri (güneye) bakan yön
        R = [a + d * 1.5 + n * 1.0, a + d * (L - 1.5) + n * 1.0, a + d * (L - 1.5) + n * 21.0, a + d * 1.5 + n * 21.0]
        ra = sum(R[i][0] * R[(i + 1) % 4][1] - R[(i + 1) % 4][0] * R[i][1] for i in range(4)) / 2
        if ra * area < 0: R = R[::-1]
        recs.append(struct.pack('<BBBBHh', nv, flags, wall, roof, 140, base) + rec[8:])
        recs.append(struct.pack('<BBBBHh', 4, flags & 0xF0, wall, roof, 800, base) + b''.join(struct.pack('<HH', int(round((p[0] - ox) / 0.04)), int(round((p[1] - oz) / 0.04))) for p in R)); done = 1
    else: recs.append(rec)
if done: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('The Marmara: ayrıldı' if done else 'The Marmara: değişiklik yok')
