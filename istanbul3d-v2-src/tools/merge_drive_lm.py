# Sürüş v2 oyununda yeniden kurulan yapıları (mahalle camileri, kiliseler, büyük camiler, Bizans kiliseleri, Bozdoğan Kemeri,
# Taksim Anıtı, gerçek yerindeki Ortaköy Camii, Dolmabahçe / Kadırga / Azapkapı camileri) haritaya aktarır.
# Kaynak: ../../istanbul3d-drive-v2/data/lm  (karo biçimi haritanınkiyle aynı; yeni modeller i >= 400 numaralı karolarda).
#   1) yeni karolar haritanın arazisine oturtulur (oyunun zemini yollar için düzleştirilmiş; fark çoğu yerde < 0,7 m) ve kopyalanır
#   2) eski karolardan, oyunda bütünüyle çıkarılmış parçalar silinir (yerine yenisi kurulan kubbe/minare/gövdeler, havada kalan artıklar).
#      Oyunun yol açmak için kestiği parçalar (surlar, köprüler) haritada kesilmeden kalır.
#   3) yeni modellerin altında kalan sıradan binalar ve içlerine düşen ağaçlar çıkarılır
# Yinelenebilir: ikinci kez çalıştırmak bir şey değiştirmez. Sonra dolmabahce_patch.py yeniden çalıştırılır.
# Kullanım: python3 merge_drive_lm.py        (DATA=başka/veri/klasörü ile deneme kopyası üzerinde çalışır)
import json, os, struct, glob, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
HERE = os.path.dirname(os.path.abspath(__file__))
D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data'); LM = D + '/lm'
DRV = os.path.join(HERE, '..', '..', 'istanbul3d-drive-v2', 'data'); DLM = DRV + '/lm'
SKIP_NEW = {(901, 0)}                      # 15 Temmuz Şehitler Köprüsü: haritanın kendi köprüsü var
meta = json.load(open(D + '/meta.json')); NX, NZ, STEP, X0, Z0, REG = meta['nx'], meta['nz'], meta['step'], meta['x0'], meta['z0'], meta['reg']
T = np.frombuffer(open(D + '/terrain.bin', 'rb').read(), dtype=np.int16).reshape(NZ, NX)
def mground(x, z):
    fx = (np.asarray(x, float) - X0) / STEP; fz = (np.asarray(z, float) - Z0) / STEP
    i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NZ - 2); a = np.clip(fx - i, 0, 1); b = np.clip(fz - j, 0, 1)
    p, q, r, s = T[j, i] / 10, T[j, i + 1] / 10, T[j + 1, i] / 10, T[j + 1, i + 1] / 10
    return np.where(a + b <= 1, p + (q - p) * a + (r - p) * b, s + (r - s) * (1 - a) + (q - s) * (1 - b))
G = json.load(open(DRV + '/meta.json'))['grid']; DH = np.frombuffer(open(DRV + '/ground.bin', 'rb').read(), '<i2', G['nx'] * G['nz']).reshape(G['nz'], G['nx']) / 100.0
def dground(x, z):
    fx = np.clip((np.asarray(x, float) - G['x0']) / G['step'], 0, G['nx'] - 1.001); fz = np.clip((np.asarray(z, float) - G['z0']) / G['step'], 0, G['nz'] - 1.001)
    i = np.floor(fx).astype(int); j = np.floor(fz).astype(int); u = fx - i; v = fz - j
    return (DH[j, i] * (1 - u) + DH[j, i + 1] * u) * (1 - v) + (DH[j + 1, i] * (1 - u) + DH[j + 1, i + 1] * u) * v

def load_tile(fn):
    d = open(fn, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', d, 0); o = 16
    pos = np.frombuffer(d, '<u2', nv * 3, o).reshape(-1, 3); o += nv * 6; col = np.frombuffer(d, np.uint8, nv * 3, o).reshape(-1, 3); o += nv * 3; o += (-o) % 4
    return pos, col, np.frombuffer(d, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3), ox, oz
def pack_tile(pos, col, idx, ox, oz):
    used, inv = np.unique(idx.reshape(-1), return_inverse=True); n = len(used)
    b = struct.pack('<IIff', n, len(inv), ox, oz) + pos[used].astype('<u2').tobytes() + col[used].tobytes(); b += b'\0' * ((-len(b)) % 4)
    return b + (inv.astype('<u2') if n < 65536 else inv.astype('<u4')).tobytes()
def tkeys(pos, idx):
    k = pos[idx].astype(np.int64); h = (k[:, :, 0] << 32) | (k[:, :, 1] << 16) | k[:, :, 2]; h.sort(1)
    return h[:, 0] * 1000003 + h[:, 1] * 10007 + h[:, 2]          # üçgen anahtarı (köşe konumları, sıradan bağımsız)

dix = json.load(open(DLM + '/index.json')); dt = {(t[0], t[1]) for t in dix['tiles']}
new = sorted(k for k in dt if k[0] >= 400 and k not in SKIP_NEW)

# ---- 1) yeni karolar: öbek öbek (her yapı ayrı) haritanın zeminine kaydır ----
C4 = 4.0; W4, H4 = int(meta['w'] / C4) + 2, int(meta['d'] / C4) + 2; occ = np.zeros((H4, W4), bool); tiles = {}
for k in new:
    pos, col, idx, ox, oz = load_tile('%s/lm_%d_%d.bin' % (DLM, *k))
    if not len(idx): continue
    x = pos[:, 0] * 0.05 + ox; y = pos[:, 1] * 0.05 - 60; z = pos[:, 2] * 0.05 + oz; tiles[k] = [pos, col, idx, ox, oz, x, y, z]
    occ[np.clip(((z - Z0) / C4).astype(int), 0, H4 - 1), np.clip(((x - X0) / C4).astype(int), 0, W4 - 1)] = True
lab, nlab = ndimage.label(ndimage.binary_dilation(occ, iterations=2), structure=np.ones((3, 3)))
jj, ii = np.nonzero(lab); cx = X0 + (ii + 0.5) * C4; cz = Z0 + (jj + 0.5) * C4; dl = mground(cx, cz) - dground(cx, cz)
shift = np.zeros(nlab + 1); L = lab[jj, ii]
order = np.argsort(L); Ls = L[order]; ds = dl[order]; cut = np.flatnonzero(np.diff(Ls)) + 1
for seg in np.split(np.arange(len(Ls)), cut): shift[Ls[seg[0]]] = np.median(ds[seg])
print('yeni yapı öbeği', nlab, 'kaydırma (m) p5/p50/p95', np.percentile(shift[1:], [5, 50, 95]).round(2), 'en çok', np.abs(shift).max().round(2))
M2 = 2.0; W2, H2 = int(meta['w'] / M2) + 2, int(meta['d'] / M2) + 2; mimg = Image.new('1', (W2, H2), 0); mdr = ImageDraw.Draw(mimg)   # yeni modellerin taban maskesi
out_tiles = []; ntri_new = 0
for k, (pos, col, idx, ox, oz, x, y, z) in tiles.items():
    l = lab[np.clip(((z - Z0) / C4).astype(int), 0, H4 - 1), np.clip(((x - X0) / C4).astype(int), 0, W4 - 1)]; y2 = y + shift[l]
    p2 = pos.astype(np.int64).copy(); p2[:, 1] = np.clip(np.round((y2 + 60) / 0.05), 0, 65535)
    open('%s/lm_%d_%d.bin' % (LM, *k), 'wb').write(pack_tile(p2.astype('<u2'), col, idx, ox, oz))
    tx, tz = x[idx], z[idx]; tall = (y2[idx].max(1) > mground(tx.mean(1), tz.mean(1)) + 2.0)
    for a in np.flatnonzero(tall):
        pts = [((tx[a, q] - X0) / M2, (tz[a, q] - Z0) / M2) for q in range(3)]; mdr.polygon(pts, fill=1, outline=1)
    out_tiles.append([k[0], k[1], round(float(tx.mean())), round(float(tz.mean())), len(idx)]); ntri_new += len(idx)
mask = np.array(mimg, bool); print('yeni karo', len(out_tiles), 'üçgen', ntri_new, 'maske hücresi', int(mask.sum()))

# ---- 2) eski karolar: oyunda bütünüyle çıkarılan parçaları sil ----
ix = json.load(open(LM + '/index.json')); old_out = []; nrm = 0
for t in ix['tiles']:
    i, j = t[0], t[1]
    if i >= 400: continue
    fn = '%s/lm_%d_%d.bin' % (LM, i, j); pos, col, idx, ox, oz = load_tile(fn)
    if (i, j) not in dt or not len(idx): old_out.append(t); continue
    p2, c2, i2, ox2, oz2 = load_tile('%s/lm_%d_%d.bin' % (DLM, i, j)); assert (ox, oz) == (ox2, oz2)
    ka = tkeys(pos, idx); kb = tkeys(p2, i2) if len(i2) else np.zeros(0, np.int64); surv = np.isin(ka, kb)
    # bağlı parçalar (ortak köşeyle)
    nv = len(pos); e = np.concatenate([idx[:, [0, 1]], idx[:, [1, 2]]]); ncomp, cl = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(nv, nv)), directed=False)
    tc = cl[idx[:, 0]]; nsurv = np.bincount(tc, weights=surv, minlength=ncomp)
    # oyunun eklediği (kesip yeniden ördüğü) üçgenlerin kapladığı hücreler: 3 m'lik ızgara
    added = ~np.isin(kb, ka) if len(kb) else np.zeros(0, bool); q = 60                       # 60 birim = 3 m
    acell = set()
    if added.any():
        ap = p2[i2[added]].astype(np.int64); cxy = np.stack([ap[:, :, 0].mean(1) // q, ap[:, :, 2].mean(1) // q], 1).astype(np.int64)
        for dx in (-1, 0, 1):
            for dz in (-1, 0, 1): acell.update(map(tuple, (cxy + [dx, dz]).tolist()))
    tp = pos[idx].astype(np.int64); tcell = np.stack([tp[:, :, 0].mean(1) // q, tp[:, :, 2].mean(1) // q], 1).astype(np.int64)
    near_added = np.fromiter(((a, b) in acell for a, b in tcell.tolist()), bool, len(tcell)) if acell else np.zeros(len(idx), bool)
    comp_cut = np.bincount(tc, weights=near_added, minlength=ncomp) > 0
    drop = (nsurv[tc] == 0) & ~comp_cut[tc]
    if not drop.any(): old_out.append(t); continue
    nrm += int(drop.sum()); idx = idx[~drop]
    if not len(idx): os.remove(fn); continue
    open(fn, 'wb').write(pack_tile(pos, col, idx, ox, oz))
    x = pos[:, 0] * 0.05 + ox; z = pos[:, 2] * 0.05 + oz; old_out.append([i, j, round(float(x[idx].mean())), round(float(z[idx].mean())), len(idx)])
print('eski karolardan silinen üçgen', nrm, '· kalan eski karo', len(old_out))
# Aktarılan karolar ayrı listede ('extra') durur: sürüş oyununun prep.mjs'i yalnız 'tiles' listesini kaynak alır, kendi ürettiğini geri okumaz.
ix['tiles'] = old_out; ix['extra'] = out_tiles; json.dump(ix, open(LM + '/index.json', 'w'), separators=(',', ':'))

# ---- 3) yeni modellerin altındaki sıradan binalar ve ağaçlar ----
nb = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    fn = D + '/b_%s.bin' % key; d = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', d, 0)[0]; o = 4; recs = []; ch = False
    for _ in range(cnt):
        nv = d[o]; rec = d[o:o + 8 + nv * 4]; o += 8 + nv * 4
        qd = np.frombuffer(rec, '<u2', nv * 2, 8).reshape(-1, 2); px = (ox + qd[:, 0] * 0.04 - X0) / M2; pz = (oz + qd[:, 1] * 0.04 - Z0) / M2
        a0, a1, b0, b1 = int(px.min()), int(px.max()) + 1, int(pz.min()), int(pz.max()) + 1
        sub = mask[max(0, b0):b1 + 1, max(0, a0):a1 + 1]
        if sub.size and sub.any():
            im = Image.new('1', (a1 - a0 + 1, b1 - b0 + 1), 0); ImageDraw.Draw(im).polygon([(float(u - a0), float(v - b0)) for u, v in zip(px, pz)], fill=1, outline=1)
            fp = np.array(im, bool)[:sub.shape[0], :sub.shape[1]]
            if fp.sum() and (fp & sub).sum() / fp.sum() >= 0.5: ch = True; nb += 1; continue
        recs.append(rec)
    if ch: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
tr = np.frombuffer(open(D + '/trees.bin', 'rb').read(), dtype=np.float32).reshape(-1, 4)
mi = np.clip(((tr[:, 0] - X0) / M2).astype(int), 0, W2 - 1); mj = np.clip(((tr[:, 2] - Z0) / M2).astype(int), 0, H2 - 1); dm = ndimage.binary_dilation(mask, iterations=1)
keep = ~dm[mj, mi]; open(D + '/trees.bin', 'wb').write(tr[keep].astype(np.float32).tobytes())
print('çıkarılan sıradan bina', nb, '· çıkarılan ağaç', int((~keep).sum()))
