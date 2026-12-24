#!/usr/bin/env python3
# Ağaçların yerini, sıklığını ve türünü düzeltir — yinelenebilir (ikinci çalıştırmada dosyalar değişmez).
#   Sorunlu ağaç: gövdesi ya da tacının çoğu bir binanın / modelin içinde, gövdesi yolun üstünde ya da kenarına 1 m'den yakın, suda, spor sahasında,
#   ya da başka bir ağaçla iç içe (3 m'den yakın; biri fıstık çamıysa 4,2 m). Önce 18 m içinde en yakın uygun yere taşınır (öbür ağaçlara en az 4,5 m); yer yoksa çıkarılır.
#   Tür: zemine göre (mezarlık → çoğu servi, orman → karışık, park → çoğu yapraklı) ve 55 m'lik kümeler hâlinde atanır.
#   Dosya biçimi aynı (x, y, z, ölçek) × float32; tür ölçeğe eklenir: değer = ölçek + 8 × (tür + 1). Tür: 0 yapraklı, 1 servi, 2 fıstık çamı, 3 çam.
#   8'den küçük değer = türü henüz atanmamış (başka araçların eklediği ağaç); harita onu yapraklı çizer, bu araç bir sonraki çalıştırmada tür verir.
# Engeller: sıradan binalar (b_*.bin), yollar (r_*.bin), pişirilmiş modeller (lm/*.bin) ve kodla kurulan modeller (agac_model_yukseklik.png: 1 m/piksel,
# modelin üst yüzeyinin yüksekliği; değer = (y + 100) × 10, 0 = boş). Zeminden 0,8 m'den yüksek model yüzeyi engeldir. Model zeminine (rıhtım, teras, çim)
# bilerek oturtulmuş ağaçlar (tabanı araziden 0,3 m'den yukarıda) için engel, ağacın kendi tabanına göre ölçülür: üstünde durduğu zemin engel sayılmaz.
# Yükseklik dosyası, haritadan dökülen üçgenlerden üretilir:  node agac_modeller.mjs modeller.bin   →   python3 trees_patch.py --modeller modeller.bin
# Sıra: north_build.py → yapi_patch.py → (öteki yamalar) → trees_patch.py. Yeni model eklendiyse maske yenilenir.
import json, struct, math, os, sys, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data'); MASKE = os.path.join(HERE, 'agac_model_yukseklik.png')
meta = json.load(open(D + '/meta.json')); X0, Z0, REG, STEP, NX, NZ, W = meta['x0'], meta['z0'], meta['reg'], meta['step'], meta['nx'], meta['nz'], meta['w']; NN, ZN = meta['north']['nz'], meta['north']['z0']; DEP = Z0 + meta['d'] - ZN
T = np.vstack([np.fromfile(D + '/terrain_n.bin', '<i2').reshape(NN, NX), np.fromfile(D + '/terrain.bin', '<i2').reshape(NZ, NX)]).astype(np.float32); T = np.where(T == -29, 11, T) / 10      # -29: kıyı hücresinin deniz düğümü, haritada 1,1 m okunur (kiyi_patch.py)
def ground(x, z):
    fx = (np.asarray(x, float) - X0) / STEP; fz = (np.asarray(z, float) - ZN) / STEP; i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NN + NZ - 2); u = np.clip(fx - i, 0, 1); v = np.clip(fz - j, 0, 1)
    a, b, c, d = T[j, i], T[j, i + 1], T[j + 1, i], T[j + 1, i + 1]
    return np.where(u + v <= 1, a + (b - a) * u + (c - a) * v, d + (c - d) * (1 - u) + (b - d) * (1 - v))
PX, TILE, MARG = 0.5, 2000, 40            # piksel (m), karo (m), karo payı (m)
SEARCH, SPACE, CLOSE, CLOSE2, ROADC, UP = 18.0, 4.5, 3.0, 4.2, 1.0, 0.8   # taşıma yarıçapı, taşınan ağacın öbürlerine uzaklığı, üst üste sayılan uzaklık (biri fıstık çamıysa CLOSE2: tacı geniş), yol kenarı payı, engel sayılan model yüksekliği
CROWN = [3.5, 1.5, 4.0, 3.0]              # türe göre taç yarıçapı (ölçek 1 iken, m) — src/agaclar.js ile uyumlu

# ---------- kodla kurulan modellerin maskesi ----------
def model_mask(dump):
    d = open(dump, 'rb').read(); n = struct.unpack_from('<I', d, 0)[0]; head = json.loads(d[4:4 + n]); o = 4 + n; parts = []
    for name, ln in head: parts.append(np.frombuffer(d, '<f4', ln // 4, o).reshape(-1, 9)); o += ln
    tris = np.vstack(parts); t = tris.reshape(-1, 3, 3); ty = t[:, :, 1].max(1); bb = np.column_stack([t[:, :, 0].min(1), t[:, :, 2].min(1), t[:, :, 0].max(1), t[:, :, 2].max(1)]); order = np.argsort(ty, kind='stable')
    out = np.zeros((int(DEP), int(W)), np.uint16); S = 2000
    for z0 in range(0, int(DEP), S):
        for x0 in range(0, int(W), S):
            wx, wz = X0 + x0, ZN + z0; h = set(np.nonzero((bb[:, 0] < wx + S) & (bb[:, 2] > wx) & (bb[:, 1] < wz + S) & (bb[:, 3] > wz))[0].tolist())
            if not h: continue
            Z = Image.new('F', (S, S), -999.0); dr = ImageDraw.Draw(Z)
            for i in order:
                if i in h: q = tris[i]; dr.polygon([(q[0] - wx, q[2] - wz), (q[3] - wx, q[5] - wz), (q[6] - wx, q[8] - wz)], fill=float(ty[i]), outline=float(ty[i]))
            gx, gz = np.meshgrid(wx + np.arange(S) + 0.5, wz + np.arange(S) + 0.5); Za = np.array(Z); m = np.where(Za - ground(gx, gz) > 0.3, np.clip(np.round((Za + 100) * 10), 1, 65535), 0).astype(np.uint16); hh, ww = out[z0:z0 + S, x0:x0 + S].shape; out[z0:z0 + S, x0:x0 + S] = m[:hh, :ww]
    Image.fromarray(out).save(MASKE, optimize=True); print('model yükseklikleri: %d üçgen, dolu %.2f km², %d KB' % (len(tris), (out > 0).sum() / 1e6, os.path.getsize(MASKE) // 1024))
if '--modeller' in sys.argv: model_mask(sys.argv[sys.argv.index('--modeller') + 1])
MM = np.array(Image.open(MASKE)).astype(np.uint16)

# ---------- engeller ----------
bl = []
for rk in meta['regions']:
    rx, rz = map(int, rk.split('_')); bx, bz = X0 + rx * REG - 200, Z0 + rz * REG - 200; dd = open(D + '/b_%s.bin' % rk, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4
    for _ in range(cnt): n = dd[o]; q = np.frombuffer(dd, '<u2', n * 2, o + 8).reshape(-1, 2) * 0.04; o += 8 + n * 4; bl.append(np.column_stack([bx + q[:, 0], bz + q[:, 1]]))
rd = []
for rk in meta['roadRegions']:
    rx, rz = map(int, rk.split('_')); ox, oz = X0 + rx * REG - 1000, Z0 + rz * REG - 1000; dd = open(D + '/r_%s.bin' % rk, 'rb').read(); n = struct.unpack_from('<I', dd, 0)[0]; o = 4
    for _ in range(n): c, w, k = struct.unpack_from('<BBB', dd, o); o += 3; q = np.frombuffer(dd, '<u2', k * 2, o).reshape(-1, 2) * 0.08; o += k * 4; rd.append((w / 20, np.column_stack([ox + q[:, 0], oz + q[:, 1]])))   # w: yarı genişlik
ix = json.load(open(D + '/lm/index.json')); lm = []
for t in ix['tiles'] + ix.get('extra', []):
    d = open(D + '/lm/lm_%d_%d.bin' % (t[0], t[1]), 'rb').read(); nv, ni = struct.unpack_from('<II', d, 0); ox, oz = struct.unpack_from('<ff', d, 8); V = np.frombuffer(d, '<u2', nv * 3, 16).reshape(-1, 3) * (0.02 if t[0] == 960 else 0.05); o = 16 + nv * 9; o += (-o) % 4
    I = np.frombuffer(d, '<u2' if nv < 65536 else '<u4', ni, o).reshape(-1, 3); lm.append(np.column_stack([ox + V[:, 0], V[:, 1] - 60, oz + V[:, 2]]).astype(np.float32)[I].reshape(-1, 9))
lm = np.vstack(lm); lt = lm.reshape(-1, 3, 3); lty = lt[:, :, 1].max(1); lbb = np.column_stack([lt[:, :, 0].min(1), lt[:, :, 2].min(1), lt[:, :, 0].max(1), lt[:, :, 2].max(1)]); lorder = np.argsort(lty, kind='stable')
bbb = np.array([[p[:, 0].min(), p[:, 1].min(), p[:, 0].max(), p[:, 1].max()] for p in bl]); rbb = np.array([[p[:, 0].min() - w, p[:, 1].min() - w, p[:, 0].max() + w, p[:, 1].max() + w] for w, p in rd])
# zemin türü: 0 kara, 1 deniz, 2 park, 3 çim, 4 orman, 5 mezarlık, 6 meydan, 7 kum, 8 saha — gercek_patch.py'nin sakladığı sınıf dosyalarından
# (zemin dokusunun kendisi artık doğal renkli ve dokulu olduğu için renkten sınıf çıkarılamaz)
LAB = [np.array(Image.open(os.path.join(HERE, f))) for f in ('zemin_sinif_n.png', 'zemin_sinif.png')]
def label(x, z):
    x = np.asarray(x, float); z = np.asarray(z, float); out = np.zeros(x.shape, np.uint8); n = z < Z0
    for m, lab, zz, dz in ((n, LAB[0], ZN, Z0 - ZN), (~n, LAB[1], Z0, meta['d'])):
        h, w = lab.shape; out[m] = lab[np.clip(((z[m] - zz) / dz * h).astype(int), 0, h - 1), np.clip(((x[m] - X0) / W * w).astype(int), 0, w - 1)]
    return out
def tile(tx, tz):
    x0, z0 = X0 + tx * TILE - MARG, ZN + tz * TILE - MARG; n = int((TILE + 2 * MARG) / PX); x1, z1 = x0 + n * PX, z0 + n * PX; q = lambda P: [((x - x0) / PX, (z - z0) / PX) for x, z in P]
    hit = lambda b: np.nonzero((b[:, 0] < x1) & (b[:, 2] > x0) & (b[:, 1] < z1) & (b[:, 3] > z0))[0]
    B = Image.new('L', (n, n), 0); d = ImageDraw.Draw(B)
    for i in hit(bbb): d.polygon(q(bl[i]), fill=1, outline=1)
    DZ = Image.new('L', (n, n), 0); d = ImageDraw.Draw(DZ)                # deniz: tam kıyı çizgisinden (meta.sea)
    for poly in meta['sea']:
        for k_, r_ in enumerate(poly): d.polygon([((r_[i] - x0) / PX, (r_[i + 1] - z0) / PX) for i in range(0, len(r_), 2)], fill=0 if k_ else 1)
    R = Image.new('L', (n, n), 0); d = ImageDraw.Draw(R)
    for i in hit(rbb):
        w, p = rd[i]; ww = max(1, int(math.ceil(2 * (w + 0.3) / PX))); pts = q(p); d.line(pts, fill=1, width=ww)      # 0,3 m pay: piksel yuvarlaması yüzünden gövde yol kenarına değmesin
        for a in pts: d.ellipse([a[0] - ww / 2, a[1] - ww / 2, a[0] + ww / 2, a[1] + ww / 2], fill=1)
    Z = Image.new('F', (n, n), -999.0); d = ImageDraw.Draw(Z); h = set(hit(lbb).tolist())
    for i in lorder:
        if i in h: t = lm[i]; d.polygon([((t[0] - x0) / PX, (t[2] - z0) / PX), ((t[3] - x0) / PX, (t[5] - z0) / PX), ((t[6] - x0) / PX, (t[8] - z0) / PX)], fill=float(lty[i]), outline=float(lty[i]))
    m2 = n // 2; gx, gz = np.meshgrid(x0 + np.arange(m2) + 0.5, z0 + np.arange(m2) + 0.5); g = ground(gx, gz); lab = label(gx, gz)       # 1 m'lik örnekleme
    mi = np.clip((gz - ZN).astype(int), 0, MM.shape[0] - 1); mj = np.clip((gx - X0).astype(int), 0, MM.shape[1] - 1); out = (gx < X0 + 2) | (gx > X0 + W - 2) | (gz < ZN + 2) | (gz > ZN + DEP - 2)
    up = lambda a: np.repeat(np.repeat(a, 2, 0), 2, 1)
    mz = MM[mi, mj]; Zc = np.maximum(np.array(Z), up(np.where(mz > 0, mz / 10.0 - 100, -999.0).astype(np.float32))); Bm = np.array(B, bool) | np.array(DZ, bool) | up((lab == 8) | out)      # Zc: modellerin üst yüzeyi
    return x0, z0, n, Bm, Zc, up(g.astype(np.float32)), np.array(R, bool)

# ---------- ağaçlar ----------
frac = lambda v: v - np.floor(v); h2 = lambda a, b: frac(np.sin(a * 127.1 + b * 311.7) * 43758.5453)
def noise(x, z, sc):                                            # yumuşak değer gürültüsü, 0–1
    u, v = x / sc, z / sc; i, j = np.floor(u), np.floor(v); fu, fv = u - i, v - j; fu = fu * fu * (3 - 2 * fu); fv = fv * fv * (3 - 2 * fv)
    return (h2(i, j) * (1 - fu) + h2(i + 1, j) * fu) * (1 - fv) + (h2(i, j + 1) * (1 - fu) + h2(i + 1, j + 1) * fu) * fv
CUM = {5: [(0.68, 1), (0.88, 0), (0.95, 2), (1.01, 3)], 4: [(0.40, 0), (0.68, 3), (0.88, 2), (1.01, 1)], 2: [(0.60, 0), (0.76, 2), (0.90, 1), (1.01, 3)]}; CUM0 = [(0.72, 0), (0.88, 1), (1.01, 2)]
def species(x, z):
    lab = label(x, z); u = np.clip(0.5 + (noise(x, z, 55.0) - 0.5) * 2.2, 0, 1) * 0.75 + frac(np.sin(x * 12.9898 + z * 78.233) * 43758.5453) * 0.25; out = np.zeros(len(x), int)
    for k in range(len(x)):
        for lim, t in CUM.get(int(lab[k]), CUM0):
            if u[k] < lim: out[k] = t; break
    return out
FILES = ['trees.bin', 'trees_n.bin']; raw = [np.fromfile(D + '/' + f, '<f4').reshape(-1, 4) for f in FILES]; tr = np.vstack(raw).astype(np.float64); src = np.concatenate([np.full(len(a), i) for i, a in enumerate(raw)]); N = len(tr)
code = np.floor(tr[:, 3] / 8).astype(int); sc = tr[:, 3] - 8 * code; typ = code - 1; new = np.nonzero(code == 0)[0]
if len(new): typ[new] = species(tr[new, 0], tr[new, 2])
x, y, z = tr[:, 0].copy(), tr[:, 1].copy(), tr[:, 2].copy(); g_ = ground(x, z); alt = y < g_ - 0.25; y[alt] = g_[alt]; print('zemini yükselen ağaç', int(alt.sum())); keep = np.ones(N, bool); cS = np.maximum(1.6, 0.8 * np.array(CROWN)[typ] * sc); why = {}
cell = lambda a, b: (int(math.floor(a / 5)), int(math.floor(b / 5))); grid = {}                                 # işlenen ağaçlar (üst üste denetimi)
def near(a, b, t):
    ci, cj = cell(a, b)
    for i in (ci - 1, ci, ci + 1):
        for j in (cj - 1, cj, cj + 1):
            for (p, q, t2) in grid.get((i, j), ()):
                r = CLOSE2 if t == 2 or t2 == 2 else CLOSE
                if (p - a) ** 2 + (q - b) ** 2 < r * r: return True
    return False
txi = np.floor((x - X0) / TILE).astype(int); tzi = np.floor((z - ZN) / TILE).astype(int); moved = 0; raised = 0; rs = int(SEARCH / PX); oy, ox_ = np.mgrid[-rs:rs + 1, -rs:rs + 1]; od = np.hypot(oy, ox_) * PX
for a in range(int(math.ceil(W / TILE))):
    for b in range(int(math.ceil(DEP / TILE))):
        m = np.nonzero((txi == a) & (tzi == b))[0]
        if not len(m): continue
        x0, z0, n, Bm, Zc, G2, R = tile(a, b); S = Bm | (Zc - G2 > UP); i0 = max(0, int((x[m].min() - x0 - 45) / PX)); i1 = min(n, int((x[m].max() - x0 + 45) / PX) + 1); j0 = max(0, int((z[m].min() - z0 - 45) / PX)); j1 = min(n, int((z[m].max() - z0 + 45) / PX) + 1)
        dS = ndi.distance_transform_edt(~S[j0:j1, i0:i1]).astype(np.float32) * PX; dR = ndi.distance_transform_edt(~R[j0:j1, i0:i1]).astype(np.float32) * PX; hh, ww = dS.shape; xo, zo = x0 + i0 * PX, z0 + j0 * PX
        # öbür ağaçlara yakınlık: karodaki ve payındaki bütün ağaçların çevresi (taşınanlar buraya konmaz)
        blk = Image.new('L', (ww, hh), 0); dr = ImageDraw.Draw(blk); nb = np.nonzero(keep & (x > xo - 5) & (x < xo + ww * PX + 5) & (z > zo - 5) & (z < zo + hh * PX + 5))[0]; rr = SPACE / PX
        for k in nb: dr.ellipse([(x[k] - xo) / PX - rr, (z[k] - zo) / PX - rr, (x[k] - xo) / PX + rr, (z[k] - zo) / PX + rr], fill=1)
        blk = np.array(blk, bool)
        for k in m:
            i = min(ww - 1, max(0, int((x[k] - xo) / PX))); j = min(hh - 1, max(0, int((z[k] - zo) / PX))); dSk = dS; jo = io = 0
            if y[k] - G2[j0 + j, i0 + i] > 0.3:                    # model zeminine oturtulmuş ağaç: engel kendi tabanına göre
                pad = rs + 16; jo, io = max(0, j - pad), max(0, i - pad); sl = (slice(j0 + jo, j0 + min(hh, j + pad + 1)), slice(i0 + io, i0 + min(ww, i + pad + 1))); dSk = ndi.distance_transform_edt(~(Bm[sl] | (Zc[sl] - y[k] > UP))).astype(np.float32) * PX; raised += 1
            dS_at = lambda jj, ii: dSk[jj - jo, ii - io]
            r = 'bina' if dS_at(j, i) < cS[k] else 'yol' if dR[j, i] < ROADC else 'ust uste' if near(x[k], z[k], typ[k]) else None
            if r is None: grid.setdefault(cell(x[k], z[k]), []).append((x[k], z[k], typ[k])); continue
            why[r] = why.get(r, 0) + 1; a0, a1, b0, b1 = max(0, j - rs), min(hh, j + rs + 1), max(0, i - rs), min(ww, i + rs + 1); dd = od[a0 - j + rs:a1 - j + rs, b0 - i + rs:b1 - i + rs]
            ok = (dSk[a0 - jo:a1 - jo, b0 - io:b1 - io] >= cS[k] + 0.25) & (dR[a0:a1, b0:b1] >= ROADC + 0.25) & ~blk[a0:a1, b0:b1] & (dd <= SEARCH)
            if not ok.any(): keep[k] = False; continue
            jj, ii = np.nonzero(ok); nx_, nz_ = xo + (b0 + ii + 0.5) * PX, zo + (a0 + jj + 0.5) * PX; cost = dd[jj, ii] * np.where(np.isin(label(nx_, nz_), (2, 3, 4, 5)), 1.0, 1.6); q = int(np.argmin(cost))      # yeşil alanda kalmak yeğlenir
            g0 = float(ground(x[k], z[k])); x[k], z[k] = np.float32(nx_[q]), np.float32(nz_[q]); y[k] = float(ground(x[k], z[k])) + min(2.0, max(0.0, y[k] - g0)); moved += 1
            grid.setdefault(cell(x[k], z[k]), []).append((x[k], z[k], typ[k])); pi, pj = b0 + ii[q], a0 + jj[q]; c0, c1, e0, e1 = max(0, pj - 10), min(hh, pj + 11), max(0, pi - 10), min(ww, pi + 11); blk[c0:c1, e0:e1] |= np.hypot(*np.mgrid[c0 - pj:c1 - pj, e0 - pi:e1 - pi]) * PX < SPACE
out = np.column_stack([x, y, z, sc + 8 * (typ + 1)]).astype('<f4'); ch = 0
for i, f in enumerate(FILES):
    o = out[(src == i) & keep]
    if not np.array_equal(o, raw[i]): o.tofile(D + '/' + f); ch += 1
m2 = dict(meta); m2['trees'] = int(((src == 0) & keep).sum()); m2['north'] = dict(meta['north'], trees=[int(((src == 1) & keep).sum())])
if m2 != meta: json.dump(m2, open(D + '/meta.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('ağaç: %d → %d | sorunlu %s | taşınan %d, çıkarılan %d | model zemininde duran %d | türü atanan %d | tür dağılımı (yapraklı, servi, fıstık çamı, çam) %s | değişen dosya %d' % (N, keep.sum(), why, moved, (~keep).sum(), raised, len(new), np.bincount(typ[keep], minlength=4).tolist(), ch))
