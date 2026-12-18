# Simge yapı karolarında küçük temizlikler (yinelenebilir; "tiles" ve "extra" listeleri):
#   - Kız Kulesi: eski pişirilmiş model çıkarılır (yenisi istanbul3d-v2/src/kizkulesi.js içinde elle modellendi)
#   - Boğaz Köprüsü: Anadolu kulesinin yerinde duran 60 m'lik pencereli sıradan bina (yükseklik verisi kuleyi bina sanmış) çıkarılır
#   - Çırağan Sarayı: eski pişirilmiş model çıkarılır (yenisi istanbul3d-v2/src/ciragan.js); gövdenin içinde kalan ağaçlar da
#   - Süzer Plaza (Gümüşsuyu, stadyumun batısı): 95 x 89 m'lik taban alanının tamamı 122 m yükseltilmiş dev bir bloktu;
#     alçak kaide (22 m) + ortasında ince kule (58 x 30 m, 122 m) olarak ikiye ayrılır
#   - Fener Rum Patrikhanesi (Aya Yorgi): kubbeli genel kilise modeli çıkarılır (yenisi src/patrikhane.js; gerçek kilise kubbesiz bazilika)
#   - Şemsi Paşa Camii: camiyi içine alan düz kutu (lm_8_3 içinde 21, lm_9_3 içinde 6 üçgen) çıkarılır; cami modeli lm_9_3 içinde kalır
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
BOX = lambda cx, cz, c0, y1: (cx > 2680) & (cx < 2722) & (cz > -284) & (cz < -244) & ((c0 == [246, 206, 170]).all(1) | ((c0 == [232, 225, 211]).all(1) & (y1 > 18)))
def CIR(cx, cz, c0, y1):       # Çırağan: eski model (yenisi src/ciragan.js); saray çerçevesinde |u| < 68, -28 < v < 37
    u = (cx - 3050.0) * 0.9171 + (cz + 2206.3) * -0.3987; v = (cx - 3050.0) * 0.3987 + (cz + 2206.3) * 0.9171; return (np.abs(u) < 68) & (v > -28) & (v < 37)
JOBS = {(497, 499): lambda cx, cz, c0, y1: np.hypot(cx + 2276.3, cz + 621.6) < 27, (9, 1): CIR, (8, 4): lambda cx, cz, c0, y1: np.hypot(cx - 2108, cz - 265) < 32, (8, 3): lambda cx, cz, c0, y1: (cx > 2680) & (cx < 2720) & (cz > -284) & (cz < -244), (9, 3): BOX}
LM = D + '/lm'; ix = json.load(open(LM + '/index.json')); cut = {}
for LIST in ('tiles', 'extra'):
  out = []
  for i, j, mx, mz, nt in ix.get(LIST, []):
      fn = LM + '/lm_%d_%d.bin' % (i, j)
      if (i, j) not in JOBS: out.append([i, j, mx, mz, nt]); continue
      dd = open(fn, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', dd, 0)
      o = 16; pos = np.frombuffer(dd, '<u2', nv * 3, o).reshape(-1, 3); o += nv * 6; col = np.frombuffer(dd, np.uint8, nv * 3, o).reshape(-1, 3); o += nv * 3; o += (-o) % 4
      idx = np.frombuffer(dd, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3)
      x = pos[:, 0] * 0.05 + ox; y = pos[:, 1] * 0.05 - 60; z = pos[:, 2] * 0.05 + oz; rm = JOBS[(i, j)](x[idx].mean(1), z[idx].mean(1), col[idx[:, 0]].astype(int), y[idx].max(1))
      if not rm.any(): out.append([i, j, mx, mz, nt]); continue
      cut[(i, j)] = int(rm.sum()); idx = idx[~rm]
      if not len(idx): os.remove(fn); continue
      used, inv = np.unique(idx.reshape(-1), return_inverse=True); p2 = pos[used]; c2 = col[used]; n2 = len(used)
      b = struct.pack('<IIff', n2, len(inv), ox, oz) + p2.astype('<u2').tobytes() + c2.tobytes(); b += b'\0' * ((-len(b)) % 4) + (inv.astype('<u2') if n2 < 65536 else inv.astype('<u4')).tobytes()
      open(fn, 'wb').write(b); out.append([i, j, round(float(x[idx].mean()), 0), round(float(z[idx].mean()), 0), len(idx)])
  ix[LIST] = out
json.dump(ix, open(LM + '/index.json', 'w'), separators=(',', ':'))
print('çıkarılan üçgen:', cut or 0)

# sıradan binalar: merkezine göre çıkarılacaklar (x, z, yarıçap)
DROP = [(4975, -2024, 10), (-183, 915, 8)]        # köprü kulesindeki sahte bina; Sirkeci Garı'nın düz kutusu (yenisi src/sirkeci.js)
meta = json.load(open(D + '/meta.json')); X0, Z0, REG = meta['x0'], meta['z0'], meta['reg']; nd = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if not any(ox - 50 < x < ox + REG + 450 and oz - 50 < z < oz + REG + 450 for x, z, r in DROP): continue
    fn = D + '/b_%s.bin' % key; dd = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; recs = []; ch = False
    for _ in range(cnt):
        nv = dd[o]; rec = dd[o:o + 8 + nv * 4]; o += 8 + nv * 4; q = np.frombuffer(rec, '<u2', nv * 2, 8).reshape(-1, 2); cx, cz = ox + q[:, 0].mean() * 0.04, oz + q[:, 1].mean() * 0.04
        if any(np.hypot(cx - x, cz - z) < r for x, z, r in DROP): ch = True; nd += 1; continue
        recs.append(rec)
    if ch: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('sıradan binalar: çıkarılan', nd)

# ağaçlar: elle modellenen gövdelerin içinde kalanlar (Çırağan)
tr = np.frombuffer(open(D + '/trees.bin', 'rb').read(), dtype=np.float32).reshape(-1, 4)
u = (tr[:, 0] - 3050.0) * 0.9171 + (tr[:, 2] + 2206.3) * -0.3987; v = (tr[:, 0] - 3050.0) * 0.3987 + (tr[:, 2] + 2206.3) * 0.9171
drop = (np.abs(u) < 63) & (v > -23) & (v < 19)
if drop.any(): open(D + '/trees.bin', 'wb').write(tr[~drop].astype(np.float32).tobytes())
print('ağaçlar: çıkarılan', int(drop.sum()))

# etiketler
lf = D + '/labels.json'; L = json.load(open(lf)); add = [['Sirkeci Garı', -183, 915, 0], ['Kariye', -3355, -851, 0], ['Fener Rum Patrikhanesi', -2276, -622, 0]]; n = 0
for a in add:
    if not any(l[0] == a[0] for l in L): L.append(a); n += 1
if n: json.dump(L, open(lf, 'w'), ensure_ascii=False, separators=(',', ':'))
print('etiket: eklenen', n)

# Süzer Plaza: tek dev blok → kaide + kule
key = '3_1'; rx, rz = 3, 1; ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
fn = D + '/b_%s.bin' % key; dd = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; recs = []; done = 0
for _ in range(cnt):
    nv, flags, wall, roof, h, base = struct.unpack_from('<BBBBHh', dd, o); rec = dd[o:o + 8 + nv * 4]; o += 8 + nv * 4
    q = np.frombuffer(rec, '<u2', nv * 2, 8).reshape(-1, 2).astype(float); x, z = ox + q[:, 0] * 0.04, oz + q[:, 1] * 0.04
    if h > 1000 and nv > 6 and abs(x.mean() - 1115) < 25 and abs(z.mean() + 1845) < 25:
        area = ((x * np.roll(z, -1) - np.roll(x, -1) * z).sum()) / 2; d = np.array([0.628, -0.778]); n = np.array([0.778, 0.628]); c = np.array([1108.0, -1846.0])
        R = [c - d * 29 - n * 15, c + d * 29 - n * 15, c + d * 29 + n * 15, c - d * 29 + n * 15]
        ra = sum(R[i][0] * R[(i + 1) % 4][1] - R[(i + 1) % 4][0] * R[i][1] for i in range(4)) / 2
        if ra * area < 0: R = R[::-1]
        recs.append(struct.pack('<BBBBHh', nv, flags, wall, roof, 220, base) + rec[8:])
        recs.append(struct.pack('<BBBBHh', 4, flags, wall, roof, h, base) + b''.join(struct.pack('<HH', int(round((p[0] - ox) / 0.04)), int(round((p[1] - oz) / 0.04))) for p in R)); done = 1
    else: recs.append(rec)
if done: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('Süzer Plaza: bölünen', done)
