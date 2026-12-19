# Topkapı Sarayı: arazi saraya göre düzenlenir (19 Aralık notu: "saray havada duruyor, binaların altında ağaç ve boşluk var").
# Saray modeli kendi teraslarında (36–48 m) dururken arazi (25 m'lik DEM) içeride 25–51 m arasında tepe gibi kabarıyordu:
# yapıların bir kısmı 8–20 m havada, bir kısmı zemine gömülüydü; dışarıda duvar doğu ve kuzeyde 15–24 m yüksekliğinde çıplak kalıyordu.
#   1) sur içi: her arazi düğümü, çevresindeki (35 m) yapıların taban kotuna (alçak çeyrek) indirilir/yükseltilir
#   2) sur dışı: duvarın dibinde zemin, duvar üstünün 7 m altına kadar yükseltilir, 1:2,5 eğimle doğal araziye iner (yalnız yükseltir)
#   3) sıradan binalar yeni zemine oturtulur; ağaçlar yeni zemine oturtulur, sur içinde saray yapılarının altına düşenler çıkarılır
# İlk çalıştırmada özgün arazi topkapi_terrain0.json'a saklanır; sonraki çalıştırmalar ondan hesaplar (yinelenebilir).
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); NX, NZ, STEP, X0, Z0, REG = meta['nx'], meta['nz'], meta['step'], meta['x0'], meta['z0'], meta['reg']
CX, CZ = 430.0, 1200.0; WALLC = (200, 179, 136); EXPOSE, SLOPE, REACH = 7.0, 0.4, 90.0

SK0 = json.load(open(HERE + '/topkapi_skirt.json')) if os.path.exists(HERE + '/topkapi_skirt.json') else {}
def load_tile(fn, key):            # eklenen etekler hariç (özgün geometri)
    dd = open(fn, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', dd, 0); o = 16
    pos = np.frombuffer(dd, '<u2', nv * 3, o).reshape(-1, 3).astype(float); o += nv * 6; col = np.frombuffer(dd, np.uint8, nv * 3, o).reshape(-1, 3); o += nv * 3; o += (-o) % 4
    idx = np.frombuffer(dd, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64)
    if key in SK0: idx = idx[:SK0[key][1]]
    idx = idx.reshape(-1, 3)
    V = np.c_[pos[:, 0] * 0.05 + ox, pos[:, 1] * 0.05 - 60, pos[:, 2] * 0.05 + oz]; return V[idx], col[idx[:, 0]].astype(int)
Ts, Cs = zip(*[load_tile(D + '/lm/lm_%s.bin' % k, k) for k in ('6_4', '6_5')]); T = np.vstack(Ts); C = np.vstack(Cs)
c = T.mean(1); box = (c[:, 0] > 200) & (c[:, 0] < 660) & (c[:, 2] > 960) & (c[:, 2] < 1450)
iswall = box & (C == WALLC).all(1)

# sur çizgisi: merkezden her 2°'lik açı diliminde en uzak duvar noktası (yıldız biçimli çokgen) + o dilimin duvar üstü kotu
W = T[iswall].reshape(-1, 3); ang = np.arctan2(W[:, 2] - CZ, W[:, 0] - CX); r = np.hypot(W[:, 0] - CX, W[:, 2] - CZ)
NB = 180; b = ((ang + np.pi) / (2 * np.pi) * NB).astype(int) % NB; R = np.zeros(NB); TOP = np.zeros(NB)
for k in range(NB):
    q = b == k
    if q.any(): R[k] = r[q].max(); TOP[k] = W[q, 1].max()
for arr in (R, TOP):                                  # boş dilimleri komşulardan doldur
    ok = arr > 0; xi = np.arange(NB); arr[~ok] = np.interp(xi[~ok], xi[ok], arr[ok], period=NB)
def polar(x, z):
    a = np.arctan2(np.asarray(z) - CZ, np.asarray(x) - CX); f = (a + np.pi) / (2 * np.pi) * NB - 0.5
    i0 = np.floor(f).astype(int) % NB; i1 = (i0 + 1) % NB; t = f - np.floor(f)
    return np.hypot(np.asarray(x) - CX, np.asarray(z) - CZ), R[i0] * (1 - t) + R[i1] * t, TOP[i0] * (1 - t) + TOP[i1] * t

def samples(t, step):              # üçgen yüzeyinde ~step aralıklı noktalar (x, y, z): büyük üçgenler sınır kutusuyla değil, yüzeyiyle sayılır
    n = max(1, int(np.ceil(max(np.linalg.norm(t[1] - t[0]), np.linalg.norm(t[2] - t[1]), np.linalg.norm(t[0] - t[2])) / step)))
    i, j = np.meshgrid(np.arange(n + 1), np.arange(n + 1)); k = (i + j) <= n; a = i[k] / n; b = j[k] / n
    return t[0] + np.outer(a, t[1] - t[0]) + np.outer(b, t[2] - t[0])
# saray yapılarının taban kotları (10 m hücre; duvar hariç, 34–50 m arası)
bt = box & ~iswall; B = T[bt]; G = 10.0; cells = {}
for t in B:
    for x, y, z in samples(t, 4):
        if 34 <= y <= 50: k = (int(x // G), int(z // G)); cells[k] = min(cells.get(k, 1e9), y)
CP = np.array([(k[0] * G + 5, k[1] * G + 5, v) for k, v in cells.items()])

Tr = np.frombuffer(open(D + '/terrain.bin', 'rb').read(), dtype=np.int16).reshape(NZ, NX).copy(); T_old = Tr.copy()
def ground(Gr, x, z):
    fx = (np.asarray(x) - X0) / STEP; fz = (np.asarray(z) - Z0) / STEP
    i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NZ - 2); a = np.clip(fx - i, 0, 1); bb = np.clip(fz - j, 0, 1)
    p, q, r_, s = Gr[j, i] / 10, Gr[j, i + 1] / 10, Gr[j + 1, i] / 10, Gr[j + 1, i + 1] / 10
    return np.where(a + bb <= 1, p + (q - p) * a + (r_ - p) * bb, s + (r_ - s) * (1 - a) + (q - s) * (1 - bb))
RR = R.max() + REACH + 2 * STEP
i0, i1 = int((CX - RR - X0) // STEP), int((CX + RR - X0) // STEP) + 1; j0, j1 = int((CZ - RR - Z0) // STEP), int((CZ + RR - Z0) // STEP) + 1
keep = HERE + '/topkapi_terrain0.json'
if os.path.exists(keep):
    k0 = json.load(open(keep)); assert (k0['i0'], k0['j0']) == (i0, j0); nat = np.array(k0['h'], dtype=np.int16)
else:
    nat = Tr[j0:j1 + 1, i0:i1 + 1].copy(); json.dump({'i0': i0, 'j0': j0, 'h': nat.tolist()}, open(keep, 'w'), separators=(',', ':'))
xs, zs = np.meshgrid(X0 + np.arange(i0, i1 + 1) * STEP, Z0 + np.arange(j0, j1 + 1) * STEP)
rr, Rw, Tw = polar(xs, zs); new = nat.astype(float) / 10
for (jj, ii), x in np.ndenumerate(xs):
    z = zs[jj, ii]
    if rr[jj, ii] <= Rw[jj, ii] - 4:                  # sur içi: yakındaki yapıların alçak çeyreği
        d = np.hypot(CP[:, 0] - x, CP[:, 1] - z); q = CP[d < 35, 2]
        if len(q) < 3: q = CP[np.argsort(d)[:6], 2]
        new[jj, ii] = np.percentile(q, 25) - 0.3
    else:                                             # sur dışı: duvar dibinde dolgu, eğimle doğala
        out = max(0.0, rr[jj, ii] - Rw[jj, ii])
        if out < REACH: new[jj, ii] = max(new[jj, ii], Tw[jj, ii] - EXPOSE - out * SLOPE)
new = np.round(new * 10).astype(np.int16)
ins = rr <= Rw - 4
print('arazi: sur içi düğüm %d (eski %.1f–%.1f m → yeni %.1f–%.1f m); sur dışı yükseltilen %d düğüm, en çok %.1f m' % (
    int(ins.sum()), nat[ins].min() / 10, nat[ins].max() / 10, new[ins].min() / 10, new[ins].max() / 10, int(((new > nat) & ~ins).sum()), ((new - nat)[~ins]).max() / 10))
Tr[j0:j1 + 1, i0:i1 + 1] = new; open(D + '/terrain.bin', 'wb').write(Tr.tobytes())

# sıradan binalar: zemini değişenler yeniden oturtulur (build_data.py kuralı)
nb = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if not (ox - 300 < CX < ox + REG + 700 and oz - 300 < CZ < oz + REG + 700): continue
    fn = D + '/b_%s.bin' % key; dd = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; ch = False; recs = []
    for _ in range(cnt):
        nv, flags, wall, roof, h, base = struct.unpack_from('<BBBBHh', dd, o); rec = bytearray(dd[o:o + 8 + nv * 4]); o += 8 + nv * 4
        q = np.frombuffer(rec, '<u2', nv * 2, 8).reshape(-1, 2); bx, bz = ox + q[:, 0] * 0.04, oz + q[:, 1] * 0.04
        g0, g1 = ground(T_old, bx, bz), ground(Tr, bx, bz)
        if np.abs(g0 - g1).max() > 0.05:
            body = h / 10 - (g0.max() - g0.min()); nh = body + (g1.max() - g1.min())
            struct.pack_into('<Hh', rec, 4, int(round(max(3, nh) * 10)), int(round(g1.min() * 10))); ch = True; nb += 1
        recs.append(bytes(rec))
    if ch: open(fn, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('binalar: yeniden oturtulan', nb)

# ağaçlar
tr = np.frombuffer(open(D + '/trees.bin', 'rb').read(), dtype=np.float32).reshape(-1, 4).copy()
r_t, R_t, _ = polar(tr[:, 0], tr[:, 2]); inside = r_t <= R_t + 2
# yapı hücreleri (4 m): duvarlar ve yerden yüksek parçalar; avlu döşemesi ve yollar sayılmaz, avlu ağaçları kalır
nB = np.cross(B[:, 1] - B[:, 0], B[:, 2] - B[:, 0]); aB = np.linalg.norm(nB, axis=1) / 2; upB = np.abs(nB[:, 1]) / (2 * aB + 1e-9); occset = set()
cB = B.mean(1); hB = B[:, :, 1].min(1) - ground(Tr, cB[:, 0], cB[:, 2]); spanB = np.ptp(B[:, :, 1], axis=1)
for t in B[((upB < 0.3) & (spanB > 2)) | (hB > 2.5)]:          # duvarlar ve yerden 2,5 m'den yüksek her şey (çatı, saçak); yollar ve döşeme sayılmaz
    for x, y, z in samples(t, 2): occset.add((int(x // 4), int(z // 4)))
occ = np.array([(int(x // 4), int(z // 4)) in occset for x, z in zip(tr[:, 0], tr[:, 2])])
drop = inside & occ; tr = tr[~drop]
g_old, g_new = ground(T_old, tr[:, 0], tr[:, 2]), ground(Tr, tr[:, 0], tr[:, 2]); mv = np.abs(g_old - g_new) > 0.02; tr[mv, 1] = g_new[mv].astype(np.float32)
open(D + '/trees.bin', 'wb').write(tr.astype(np.float32).tobytes())
print('ağaçlar: yapı altından çıkarılan', int(drop.sum()), 'yeniden oturtulan', int(mv.sum()))

# 4) etek: saray yapılarının alt kenarı hâlâ zeminden yüksekte kalan yerlerde (25 m'lik arazi ağı duvar dibinde ince ayar yapamıyor)
#    duvar kendi renginde zemine (1,5 m altına) kadar uzatılır. Karoya eklenen üçgen sayısı topkapi_skirt.json'da tutulur (yinelenebilir).
sk = HERE + '/topkapi_skirt.json'; S = json.load(open(sk)) if os.path.exists(sk) else {}
for key in ('6_4', '6_5'):
    fn = D + '/lm/lm_%s.bin' % key; dd = open(fn, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', dd, 0); o = 16
    pos = np.frombuffer(dd, '<u2', nv * 3, o).reshape(-1, 3).copy(); o += nv * 6; col = np.frombuffer(dd, np.uint8, nv * 3, o).reshape(-1, 3).copy(); o += nv * 3; o += (-o) % 4
    idx = np.frombuffer(dd, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).copy()
    if key in S: nv, ni = S[key]; pos, col, idx = pos[:nv], col[:nv], idx[:ni]
    S[key] = [int(nv), int(ni)]
    V = np.c_[pos[:, 0] * 0.05 + ox, pos[:, 1] * 0.05 - 60, pos[:, 2] * 0.05 + oz]; I = idx.reshape(-1, 3); TT = V[I]; cc = TT.mean(1)
    sel = (cc[:, 0] > 200) & (cc[:, 0] < 660) & (cc[:, 2] > 960) & (cc[:, 2] < 1450)
    # 2 m hücrede en alçak geometri: alt kenarın altında başka parça varsa etek gerekmez
    mn = {}
    for t in TT[sel]:
        for x, y, z in samples(t, 1.5): k = (int(x // 2), int(z // 2)); mn[k] = min(mn.get(k, 1e9), y)
    nrm = np.cross(TT[:, 1] - TT[:, 0], TT[:, 2] - TT[:, 0]); A = np.linalg.norm(nrm, axis=1); up = nrm[:, 1] / (A + 1e-9)
    NP, NC, NI = [], [], []; seen = set(); base = len(pos)
    for i in np.where(sel & (np.abs(up) < 0.1) & (A > 0.5))[0]:
        t = TT[i]; y0 = t[:, 1].min(); bi = [k for k in range(3) if abs(t[k, 1] - y0) < 0.05]
        if len(bi) != 2: continue
        a, b = t[bi[0]], t[bi[1]]; key2 = tuple(sorted([tuple(np.round(a, 1)), tuple(np.round(b, 1))]))
        if key2 in seen: continue
        seen.add(key2); mid = (a + b) / 2
        if mn.get((int(mid[0] // 2), int(mid[2] // 2)), 1e9) < y0 - 0.05: continue
        ga, gb = float(ground(Tr, a[0], a[2])), float(ground(Tr, b[0], b[2]))
        if y0 - min(ga, gb) < 0.4: continue
        k = col[I[i, 0]].astype(float) * 0.86; n0 = base + len(NP)
        for p in (a, b, [b[0], gb - 1.5, b[2]], [a[0], ga - 1.5, a[2]]): NP.append(p); NC.append(k)
        NI += [n0, n0 + 1, n0 + 2, n0, n0 + 2, n0 + 3]
    if NP:
        P = np.array(NP); q = np.c_[np.round((P[:, 0] - ox) / 0.05), np.round((P[:, 1] + 60) / 0.05), np.round((P[:, 2] - oz) / 0.05)].clip(0, 65535).astype('<u2')
        pos = np.vstack([pos, q]); col = np.vstack([col, np.array(NC).clip(0, 255).astype(np.uint8)]); idx = np.concatenate([idx, np.array(NI, dtype=np.int64)])
    n2 = len(pos); b_ = struct.pack('<IIff', n2, len(idx), ox, oz) + pos.astype('<u2').tobytes() + col.astype(np.uint8).tobytes(); b_ += b'\0' * ((-len(b_)) % 4) + (idx.astype('<u2') if n2 < 65536 else idx.astype('<u4')).tobytes()
    open(fn, 'wb').write(b_); print('etek: karo %s, eklenen dörtgen %d' % (key, len(NP) // 4))
json.dump(S, open(sk, 'w'))
ix = json.load(open(D + '/lm/index.json'))
for t in ix['tiles']:
    if (t[0], t[1]) in ((6, 4), (6, 5)):
        dd = open(D + '/lm/lm_%d_%d.bin' % (t[0], t[1]), 'rb').read(); t[4] = struct.unpack_from('<I', dd, 4)[0] // 3
json.dump(ix, open(D + '/lm/index.json', 'w'), separators=(',', ':'))
