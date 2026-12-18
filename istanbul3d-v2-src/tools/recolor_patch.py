# Simge yapı karolarında küçük renk düzeltmeleri (yinelenebilir):
#   - Haydarpaşa Garı: simsiyah görünen dik çatı (18,18,20) → arduvaz mavisi; kule külahları biraz açıldı
#   - Anadolu yakasındaki eski cami modelleri (Üsküdar Mihrimah, Şemsi Paşa, Yeni Valide, Selimiye Camii, Atik Valide):
#     kubbeleri duvarla aynı açık griydi → kurşun mavisi
#   - Çırağan Sarayı: krem rengi düz çatılar → mavimsi kurşun (gerçekte korkuluk arkasında gri çatı var); duvarlar aynı kalır
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data'); LM = D + '/lm'
def load(i, j):
    dd = open(LM + '/lm_%d_%d.bin' % (i, j), 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', dd, 0)
    o = 16; pos = np.frombuffer(dd, '<u2', nv * 3, o).reshape(-1, 3).copy(); o += nv * 6; col = np.frombuffer(dd, np.uint8, nv * 3, o).reshape(-1, 3).copy(); o += nv * 3; o += (-o) % 4
    idx = np.frombuffer(dd, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3).copy(); return pos, col, idx, ox, oz
def save(i, j, pos, col, idx, ox, oz):
    nv = len(pos); b = struct.pack('<IIff', nv, idx.size, ox, oz) + pos.astype('<u2').tobytes() + col.astype(np.uint8).tobytes(); b += b'\0' * ((-len(b)) % 4)
    open(LM + '/lm_%d_%d.bin' % (i, j), 'wb').write(b + (idx.astype('<u2') if nv < 65536 else idx.astype('<u4')).tobytes())
def world(pos, ox, oz): return np.stack([pos[:, 0] * 0.05 + ox, pos[:, 1] * 0.05 - 60, pos[:, 2] * 0.05 + oz], 1)

# Haydarpaşa: köşe rengine göre
pos, col, idx, ox, oz = load(9, 6); W = world(pos, ox, oz); near = np.hypot(W[:, 0] - 3318, W[:, 2] - 3030) < 130; n = 0
for a, b in {(18, 18, 20): (66, 80, 104), (41, 49, 60): (60, 74, 98)}.items():
    m = near & (col == a).all(1); n += int(m.sum()); col[m] = b
save(9, 6, pos, col, idx, ox, oz); print('Haydarpaşa: değişen köşe', n)

# Çırağan: yukarı bakan, zeminden yüksek düz yüzler (çatılar) → kurşun grisi; köşeler çoğaltılır ki duvar rengi bozulmasın
pos, col, idx, ox, oz = load(9, 1); W = world(pos, ox, oz); tri = W[idx]; c = tri.mean(1); NEW = np.array([110, 132, 168])
nrm = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); ny = nrm[:, 1] / (np.linalg.norm(nrm, axis=1) + 1e-9)
sel = (np.hypot(c[:, 0] - 3050, c[:, 2] + 2208) < 140) & (ny > 0.9) & (c[:, 1] > 12) & ~(col[idx[:, 0]] == NEW).all(1)
if sel.any():
    v = idx[sel].reshape(-1); base = len(pos); pos = np.concatenate([pos, pos[v]]); col = np.concatenate([col, np.tile(NEW, (len(v), 1))]).astype(np.uint8)
    idx[sel] = (base + np.arange(len(v))).reshape(-1, 3); save(9, 1, pos, col, idx, ox, oz)
print('Çırağan: çatı üçgeni', int(sel.sum()))

# Anadolu yakası camileri: açık gri kubbeler → kurşun
n = 0
for i, j in [(9, 3), (9, 5), (10, 4)]:
    pos, col, idx, ox, oz = load(i, j)
    for a, b in {(192, 197, 204): (126, 146, 180), (186, 191, 198): (114, 134, 170)}.items():
        m = (col == a).all(1); n += int(m.sum()); col[m] = b
    save(i, j, pos, col, idx, ox, oz)
print('Anadolu camileri: değişen köşe', n)
