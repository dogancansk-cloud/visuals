# Fotoğraflara bakılarak yeniden kurulan anıtların (../models, karo 960) yerindeki eski modelleri karolardan siler; eski modellerde kalan mavi kurşun rengini griye çevirir.
# Alanlar: ../models/sil.json (pisir.mjs yazar): F çerçevesi içinde [u0, u1, v0, v1(, en alçak y)] dikdörtgenleri. Üçgenin ağırlık merkezi alandaysa silinir.
# Kayıtta 'B' varsa sıradan binalar için o alanlar kullanılır (eski model geniş, taban dar olduğunda).
# Sıra: node ../models/pisir.mjs → python3 foto_patch.py → trees_patch. Yinelenebilir.   DATA=başka klasör ile deneme kopyası
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data'); LM = D + '/lm'
SIL = json.load(open(os.path.join(HERE, '..', 'models', 'sil.json')))
# yerine başka model gelmiş ya da bozuk eski parçalar (karo 960'ta karşılığı olmayanlar)
SIL += [{'ad': 'besiktas batı iskelesi', 'F': {'ox': 2232.3, 'oz': -1828.6, 'ux': 0.6985, 'uz': -0.7156}, 'R': [[-17, 17, -15, 15]], 'B': []}]      # 27 m'lik beyaz kutu; yerine src/iskeleler.js
if os.path.exists(HERE + '/bina_eski.json.xz'): import subprocess, sys; subprocess.check_call([sys.executable, HERE + '/bina_patch.py', '--geri']); print('not: bina_patch.py ve yol_patch.py yeniden çalıştırılmalı')
def load(i, j):
    d = open(LM + '/lm_%d_%d.bin' % (i, j), 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', d, 0); o = 16
    pos = np.frombuffer(d, '<u2', nv * 3, o).reshape(-1, 3); o += nv * 6; col = np.frombuffer(d, np.uint8, nv * 3, o).reshape(-1, 3).copy(); o += nv * 3; o += (-o) % 4
    return pos, col, np.frombuffer(d, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3), ox, oz
def save(i, j, pos, col, idx, ox, oz):
    used, inv = np.unique(idx.reshape(-1), return_inverse=True); n = len(used)
    b = struct.pack('<IIff', n, len(inv), ox, oz) + pos[used].astype('<u2').tobytes() + col[used].astype(np.uint8).tobytes(); b += b'\0' * ((-len(b)) % 4)
    open(LM + '/lm_%d_%d.bin' % (i, j), 'wb').write(b + (inv.astype('<u2') if n < 65536 else inv.astype('<u4')).tobytes())
def gri(col):
    # kurşun tonları (doğrusal renk): maviye çalan orta-açık griler → fotoğraftaki nötr gri. Açık taş ve koyu cam renklerine dokunulmaz.
    c = col.astype(float); r, g, b = c.T; m = (b > r * 1.13) & (r > 40) & (r < 175) & (b < 215) & (g > r) & (g < b); L = 0.3 * r + 0.55 * g + 0.15 * b
    out = col.copy(); T = np.stack([L * 0.955, L * 0.99, L * 1.035], 1) * 0.90; out[m] = np.clip(np.round(T[m]), 0, 255).astype(np.uint8); return out, int(m.sum())
SOMON = {(241, 136, 83): (200, 134, 106), (236, 113, 63): (192, 128, 99), (227, 106, 57): (184, 120, 92), (244, 131, 76): (200, 138, 108), (233, 115, 66): (190, 126, 98), (245, 146, 92): (204, 146, 116), (249, 158, 98): (206, 150, 120)}      # Ayasofya vaftizhanesi: turuncu sıva → soluk gül
ix = json.load(open(LM + '/index.json')); top = 0; boya = 0
for lst in (ix['tiles'], ix['extra']):
    for e in lst:
        if e[0] == 960: continue
        pos, col, idx, ox, oz = load(e[0], e[1]); 
        if not len(idx): continue
        V = pos * 0.05 + np.array([ox, -60, oz]); c = V[idx].mean(1); kes = np.zeros(len(idx), bool)
        for s in SIL:
            F = s['F']; dx, dz = c[:, 0] - F['ox'], c[:, 2] - F['oz']; u = dx * F['ux'] + dz * F['uz']; v = -dx * F['uz'] + dz * F['ux']
            for r in s['R']: kes |= (u > r[0]) & (u < r[1]) & (v > r[2]) & (v < r[3]) & (c[:, 1] > (r[4] if len(r) > 4 else -99))
        col2, nb = gri(col)
        for a, b in SOMON.items():
            m = (col2 == a).all(1) & (np.hypot(V[:, 0] - 82, V[:, 2] - 1680) < 90); col2[m] = b; nb += int(m.sum())
        if kes.any() or nb:
            save(e[0], e[1], pos, col2, idx[~kes], ox, oz); e[4] = int((~kes).sum()); top += int(kes.sum()); boya += nb
json.dump(ix, open(LM + '/index.json', 'w'), separators=(',', ':')); print('silinen üçgen', top, 'boyanan köşe', boya)

# yeni anıtların tabanında kalan sıradan binalar
BINA = [[-204.8, -976.4], [-194.9, -998.2], [-204.3, -999.9], [-186.1, -998.4], [-194.2, -967.9]]      # Sent Antuan'ın cadde binaları (yerlerine models/kiyi.mjs)
import glob, re
meta = json.load(open(D + '/meta.json')); n = 0
for fn in glob.glob(D + '/b_*.bin'):
    q = re.match(r'b_(-?\d+)_(-?\d+)\.bin', os.path.basename(fn)); bx, bz = meta['x0'] + int(q[1]) * meta['reg'] - 200, meta['z0'] + int(q[2]) * meta['reg'] - 200
    d = open(fn, 'rb').read(); cn = struct.unpack_from('<I', d, 0)[0]; o = 4; keep = []
    for k in range(cn):
        nv = d[o]; e = o + 8 + nv * 4; P = np.frombuffer(d, '<u2', nv * 2, o + 8).reshape(-1, 2) * 0.04 + [bx, bz]; c = P.mean(0); kes = any(abs(c[0] - a) < 1.5 and abs(c[1] - b) < 1.5 for a, b in BINA)
        for s in SIL:
            F = s['F']; dx, dz = c - [F['ox'], F['oz']]; u = dx * F['ux'] + dz * F['uz']; v = -dx * F['uz'] + dz * F['ux']; kes |= any(r[0] < u < r[1] and r[2] < v < r[3] for r in s.get('B', s['R']))
            if any(r[0] < u < r[1] and r[2] < v < r[3] for r in s.get('B', s['R'])): print('  taban içi bina', s['ad'], c.round(1), round(u, 1), round(v, 1))
        if not kes: keep.append(d[o:e])
        else: n += 1
        o = e
    if len(keep) != cn: open(fn, 'wb').write(struct.pack('<I', len(keep)) + b''.join(keep))
print('çıkarılan sıradan bina', n)
# yeni etiketler (yer listesinde de çıkar)
L = json.load(open(D + '/labels.json')); ek = [r for r in (['Sveti Stefan', -2463, -915, 0], ['İstiklal Caddesi', -229, -968, 0]) if not any(l[0] == r[0] for l in L)]
if ek: json.dump(L + ek, open(D + '/labels.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('eklenen etiket', len(ek))
