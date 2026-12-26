#!/usr/bin/env python3
# İstanbul haritasındaki (istanbul3d-v2) güncel yapıları oyunun haritasına işler. lmfix'ten sonra, wallfit'ten önce çalışır.
#   python3 tools/harita.py [veri klasörü]            -> tools/data/harita/yapilar.bin.gz paketinden uygular
#   python3 tools/harita.py [veri klasörü] --dok DIR  -> haritanın çalışırken kurduğu yapıların dökümünden paketi yeniden üretir, sonra uygular
#   … --dok DIR --yalniz ad1,ad2                      -> paketteki yalnız bu yapıları yeniler (öbürleri olduğu gibi kalır, yenileri sona eklenir)
# Ne yapar:
#   1) Fotoğraftan modellenen anıtlar (haritanın lm_960_* karoları: Sultanahmet, Süleymaniye, Yeni Cami, Ayasofya, Galata Kulesi, Ortaköy, Dolmabahçe Camii,
#      Nusretiye, Aya Triada, Sent Antuan, Sveti Stefan, İstiklal cepheleri, Kız Kulesi, Dolmabahçe Saat Kulesi) oyundaki eski modelin yerine konur.
#   2) Haritada olup oyunda hiç olmayan yapılar eklenir (kuzeydekiler dahil: Rumeli Hisarı, Levent kuleleri, Cevahir, Akmerkez, Adalet Sarayı, Kuleli…);
#      Dolmabahçe, Topkapı, Haydarpaşa, Sirkeci Garı, Selimiye Kışlası, Haseki Hürrem Hamamı ve Çırağan haritadaki modelle değişir (Doğancan'ın 26 Aralık seçimi).
#   3) Yeni modelin oturduğu yerdeki sıradan binalar gizlenir, ağaç ve sokak eşyası kalkar.
# Yeni karolar: 960_N (anıtlar), 970_N (yapılar). Çarpışma kenarları: node tools/haritaduvar.mjs (lm/harita.json'daki kutulardan).
import sys, os, json, struct, gzip, glob, collections
import numpy as np, cv2
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

BURA = os.path.dirname(os.path.abspath(__file__))
ARG = [a for i, a in enumerate(sys.argv[1:]) if not a.startswith('--') and sys.argv[i] not in ('--dok', '--yalniz')]
D = ARG[0].rstrip('/') if ARG else os.path.normpath(BURA + '/../../istanbul3d-drive/data')
DOK = sys.argv[sys.argv.index('--dok') + 1] if '--dok' in sys.argv else None; YALNIZ = sys.argv[sys.argv.index('--yalniz') + 1].split(',') if '--yalniz' in sys.argv else None
V2 = os.path.normpath(BURA + '/../../istanbul3d-v2/data')
PAKET = BURA + '/data/harita/yapilar.bin.gz'
ADIM = 0.05
ANIT = {0: 'Sultanahmet Camii', 1: 'Süleymaniye', 2: 'Yeni Cami', 3: 'Ayasofya', 4: 'Galata Kulesi', 5: 'Ortaköy Camii', 6: 'Dolmabahçe Camii', 7: 'Nusretiye', 8: 'Aya Triada', 9: 'Sent Antuan',
        10: 'Sveti Stefan', 11: 'İstiklal 1', 12: 'İstiklal 2', 13: 'İstiklal 3', 14: 'Kız Kulesi', 15: 'Dolmabahçe Saat Kulesi', 16: 'Perili Köşk'}   # 17 (Haliç metro köprüsü): tools/kopru.mjs
ATLA = ('sky', 'trees', 'bosphorus-bridge', 'galata-bridge', 'ataturk-bridge', 'sur', 'sur-d', 'rihtim', 'ust')   # sur ve kıyı oyunun kendisinin; köprüler tools/kopru.mjs ile gelir
ZORLA = ('y-dolmabahce', 'y-topkapi', 'y-haydarpasa', 'y-hurrem', 'selimiye', 'sirkeci', 'ciragan')   # oyundaki eski model silinir, haritadaki konur
# haritanın kenarındaki kıyı şeridi Rumeli Hisarı modelinin içinde (toprak, iki yeşil, yol, rıhtım): oyunun kendi zemini ve yolu olduğundan alınmaz
ATILAN = {'y-hisar': [(79, 74, 56), (35, 49, 16), (56, 60, 30), (40, 40, 43), (116, 107, 91)]}
CERCEVE = 1 - 0.000568   # oyunun doğu-batı ölçeği (prep.mjs, roadnet.mjs: frameShift); haritadan gelen her şey buna getirilir

M = json.load(open(f'{D}/meta.json')); g = M['grid']; NX, NZ = g['nx'], g['nz']
Hh = np.frombuffer(open(f'{D}/ground.bin', 'rb').read(), '<i2', NX * NZ).reshape(NZ, NX) / 100
def yer(x, z):
    fx = np.clip((np.asarray(x, float) - g['x0']) / g['step'], 0, NX - 1.001); fz = np.clip((np.asarray(z, float) - g['z0']) / g['step'], 0, NZ - 1.001); i = fx.astype(int); j = fz.astype(int); u = fx - i; v = fz - j
    return Hh[j, i] * (1 - u) * (1 - v) + Hh[j, i + 1] * u * (1 - v) + Hh[j + 1, i] * (1 - u) * v + Hh[j + 1, i + 1] * u * v
VM = json.load(open(f'{V2}/meta.json')); KU = VM['north']; VTZ0 = KU['z0']; VTNZ = KU['nz'] + VM['nz']      # arazi: kuzey şeridi + asıl alan
VT = np.vstack([np.frombuffer(open(f'{V2}/{f}', 'rb').read(), '<i2').reshape(-1, VM['nx']) for f in ('terrain_n.bin', 'terrain.bin')]) / 10
def v2yer(x, z):
    fx = np.clip((np.asarray(x, float) / CERCEVE - VM['x0']) / VM['step'], 0, VM['nx'] - 1.001); fz = np.clip((np.asarray(z, float) - VTZ0) / VM['step'], 0, VTNZ - 1.001); i = fx.astype(int); j = fz.astype(int); u = fx - i; v = fz - j
    return VT[j, i] * (1 - u) * (1 - v) + VT[j, i + 1] * u * (1 - v) + VT[j + 1, i] * (1 - u) * v + VT[j + 1, i + 1] * u * v
ICTE = lambda x0, z0, x1, z1: x1 > g['x0'] + 20 and x0 < g['x0'] + (NX - 1) * g['step'] - 20 and z1 > g['z0'] + 20 and z0 < g['z0'] + (NZ - 1) * g['step'] - 20 and z0 > VTZ0 and x0 > VM['x0']

# ---------- karo okuma / yazma ----------
def karo_oku(f, adim=ADIM):
    b = open(f, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', b, 0); o = 16
    q = np.frombuffer(b, '<u2', nv * 3, o).reshape(nv, 3); o += nv * 6; col = np.frombuffer(b, 'u1', nv * 3, o).reshape(nv, 3); o += nv * 3; o += (4 - o % 4) % 4
    idx = np.frombuffer(b, '<u2' if nv < 65536 else '<u4', ni, o).reshape(-1, 3).astype(np.int64); idx = idx[(idx[:, 0] != idx[:, 1]) & (idx[:, 1] != idx[:, 2]) & (idx[:, 0] != idx[:, 2])]
    return dict(ox=ox, oz=oz, q=q, col=col, idx=idx, pos=q * adim + np.array([ox, -60, oz]))
def karo_yaz(f, P, C):
    """P: (n,3,3) dünya konumu, C: (n,3,3) renk. Aynı köşe bir kez yazılır."""
    ox = float(np.floor(P[:, :, 0].min()) - 1); oz = float(np.floor(P[:, :, 2].min()) - 1); q = np.round((P.reshape(-1, 3) - np.array([ox, -60, oz])) / ADIM); assert q.min() >= 0 and q.max() < 65536, (f, q.min(), q.max())
    key = np.concatenate([q.astype(np.int64), C.reshape(-1, 3).astype(np.int64)], 1); u, inv = np.unique(key, axis=0, return_inverse=True); idx = inv.reshape(-1, 3)
    idx = idx[(idx[:, 0] != idx[:, 1]) & (idx[:, 1] != idx[:, 2]) & (idx[:, 0] != idx[:, 2])]; n = len(u); w16 = n < 65536; s = 16 + n * 9; s += (4 - s % 4) % 4
    b = bytearray(s + idx.size * (2 if w16 else 4)); struct.pack_into('<IIff', b, 0, n, idx.size, ox, oz); b[16:16 + n * 6] = u[:, :3].astype('<u2').tobytes(); b[16 + n * 6:16 + n * 9] = u[:, 3:].astype('u1').tobytes(); b[s:] = idx.astype('<u2' if w16 else '<u4').tobytes()
    open(f, 'wb').write(b); return n, ox, oz

class Maske:
    def __init__(s, T, a=1.0, pay=6):
        s.a = a; s.x0 = np.floor(T[:, :, 0].min()) - pay; s.z0 = np.floor(T[:, :, 2].min()) - pay; s.w = int((T[:, :, 0].max() - s.x0) / a) + pay + 2; s.h = int((T[:, :, 2].max() - s.z0) / a) + pay + 2; s.m = np.zeros((s.h, s.w), np.uint8)
        q = np.round((T[:, :, [0, 2]] - np.array([s.x0, s.z0])) / a * 16).astype(np.int32)
        for t in q: cv2.fillConvexPoly(s.m, t, 1, cv2.LINE_8, 4)
    def sis(s, r): k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1)); o = Maske.__new__(Maske); o.__dict__.update(s.__dict__); o.m = cv2.dilate(s.m, k); return o
    def ic(s, x, z):
        i = np.floor((np.asarray(x) - s.x0) / s.a).astype(int); j = np.floor((np.asarray(z) - s.z0) / s.a).astype(int); ok = (i >= 0) & (j >= 0) & (i < s.w) & (j < s.h); r = np.zeros(len(i), np.int32); r[ok] = s.m[j[ok], i[ok]]; return r
    def kutu(s): return [float(s.x0), float(s.z0), float(s.x0 + s.w * s.a), float(s.z0 + s.h * s.a)]

# ---------- oyunun verisi ----------
IX = json.load(open(f'{D}/lm/index.json'))
for t in [t for t in IX['tiles'] if t[0] in (960, 970)]: os.remove(f'{D}/lm/lm_{t[0]}_{t[1]}.bin')      # yeniden çalıştırılabilir
IX['tiles'] = [t for t in IX['tiles'] if t[0] not in (960, 970)]
AILE = lambda i: 0 if i < 20 else 4 if i < 600 else 7 if i < 780 else 8 if i < 900 else 9
KARO = {}
for t in IX['tiles']:
    K = karo_oku(f'{D}/lm/lm_{t[0]}_{t[1]}.bin'); K['t'] = t; K['c'] = K['pos'][K['idx']].mean(1); K['sil'] = np.zeros(len(K['idx']), bool); K['aile'] = AILE(t[0]); KARO[(t[0], t[1])] = K
bb = bytearray(open(f'{D}/buildings.bin', 'rb').read()); CH = M['chunk']; BIN = []
for ch in M['chunks']:
    cx, cz, off, ln = ch[:4]; ox, oz = (cx + .5) * CH, (cz + .5) * CH; p = off
    def halka(p):
        n = bb[p]; p += 1; o = []
        for _ in range(n):
            nr = bb[p]; p += 1; pol = []
            for _ in range(nr): k = struct.unpack_from('<H', bb, p)[0]; p += 2; pol.append(np.frombuffer(bytes(bb[p:p + k * 4]), '<i2').reshape(k, 2) / 10 + np.array([ox, oz])); p += k * 4
            o.append(pol)
        return o, p
    while p < off + ln:
        at = p; fl = bb[p + 3]; p += 12
        if fl & 1: p += 24
        P, p = halka(p)
        if fl & 2: _, p = halka(p)
        BIN.append((at, P))
BC = np.array([b[1][0][0].mean(0) for b in BIN])
def bina_orani(b, mk):      # binanın taban alanının maskenin içinde kalan payı
    r = np.concatenate([p[0] for p in b[1]]); x0, z0 = np.floor(r.min(0)) - 1; x1, z1 = np.ceil(r.max(0)) + 1; w, h = int(x1 - x0), int(z1 - z0); m = np.zeros((h, w), np.uint8)
    for pol in b[1]: cv2.fillPoly(m, [np.round((q - np.array([x0, z0])) * 16).astype(np.int32) for q in pol], 1, cv2.LINE_8, 4)
    jj, ii = np.nonzero(m)
    return 0.0 if not len(ii) else float((mk.ic(x0 + ii + .5, z0 + jj + .5) > 0).mean())
tb = open(f'{D}/trees.bin', 'rb').read(); AG = np.frombuffer(tb, np.dtype([('x', '<f4'), ('z', '<f4'), ('k', 'u1', 2)])); ag_sil = np.zeros(len(AG), bool)
FU = json.load(open(f'{D}/furniture.json')); ES = np.array(FU['items']).reshape(-1, 5); es_sil = np.zeros(len(ES), bool)
yol = None
def yol_maskesi():
    global yol
    if yol is None:
        yol = np.zeros((NZ * 10, NX * 10), np.uint8); R = json.load(open(f'{D}/roads.json'))
        for w in R['ways']:
            if w[0] > 7 or w[4]: continue
            cv2.polylines(yol, [np.round((np.array(w[5]).reshape(-1, 2) - np.array([g['x0'], g['z0']])) * 16).astype(np.int32)], False, 1, max(1, int(round(w[1]))), cv2.LINE_8, 4)
    return yol

# ---------- kaynak: anıtlar ve paket ----------
def paket_ham():
    b = gzip.open(PAKET, 'rb').read(); o = 4; r = []
    for _ in range(struct.unpack_from('<I', b, 0)[0]): l = b[o]; nt = struct.unpack_from('<I', b, o + 2 + l)[0]; e = o + 18 + l + nt * 27; r.append((b[o + 1:o + 1 + l].decode(), b[o:e])); o = e
    assert o == len(b); return r
def paket_uret():
    L = json.load(open(f'{DOK}/liste.json')); G = collections.defaultdict(list); out = []
    for m in L:
        if m['name'] not in ATLA and (not YALNIZ or m['name'] in YALNIZ): G[m['name']].append(m)
    TC = np.concatenate([K['c'] for K in KARO.values() if K['aile'] != 9]); gor = np.array([not (bb[b[0] + 3] & 128) for b in BIN])
    for ad, ms in sorted(G.items()):
        P = []; C = []
        for m in ms:
            b = open(f"{DOK}/{m['f']}", 'rb').read(); n, ni = struct.unpack_from('<II', b, 0); pos = np.frombuffer(b, '<f4', n * 3, 8).reshape(n, 3); col = np.frombuffer(b, 'u1', n * 3, 8 + n * 12).reshape(n, 3); idx = np.frombuffer(b[8 + n * 15:8 + n * 15 + ni * 4], '<u4').reshape(-1, 3); P.append(pos[idx]); C.append(col[idx])
        P = np.concatenate(P).astype(np.float64); C = np.concatenate(C); P[:, :, 0] *= CERCEVE
        if ad in ATILAN: kal = ~np.any([(C[:, 0] == np.array(r)).all(1) for r in ATILAN[ad]], 0); P = P[kal]; C = C[kal]
        if not ICTE(P[:, :, 0].min(), P[:, :, 2].min(), P[:, :, 0].max(), P[:, :, 2].max()): continue
        mk = Maske(P); n, lab = cv2.connectedComponents(cv2.dilate(mk.m, np.ones((5, 5), np.uint8))); mk.m = lab.astype(np.int32); c = P.mean(1); tl = mk.ic(c[:, 0], c[:, 2]); gl = mk.ic(TC[:, 0], TC[:, 2]); gs = np.bincount(gl, minlength=n); ts = np.bincount(tl, minlength=n)
        for k in range(1, n):
            if ts[k] < 12: continue
            s = tl == k; x0, z0, x1, z1 = P[s][:, :, 0].min(), P[s][:, :, 2].min(), P[s][:, :, 0].max(), P[s][:, :, 2].max()
            if not ICTE(x0, z0, x1, z1): continue
            zor = ad in ZORLA
            if not zor and gs[k] > max(40, 0.12 * ts[k]):      # oyunda bu yapının modeli var
                if YALNIZ: print('  oyunda var:', ad, round((x0 + x1) / 2), round((z0 + z1) / 2), ts[k], gs[k])
                continue
            jj, ii = np.nonzero(lab == k); yo = yol_maskesi()[np.clip(((mk.z0 + jj + .5 - g['z0'])).astype(int), 0, NZ * 10 - 1), np.clip(((mk.x0 + ii + .5 - g['x0'])).astype(int), 0, NX * 10 - 1)].mean()
            if not zor and yo > 0.22: print('  atlandı (yolun üstünde):', ad, round((x0 + x1) / 2), round((z0 + z1) / 2), f'%{yo * 100:.0f}'); continue
            out.append((ad, zor, P[s], C[s]))
    os.makedirs(os.path.dirname(PAKET), exist_ok=True); ham = [h for ad, h in paket_ham() if ad not in YALNIZ] if YALNIZ else []
    with gzip.open(PAKET, 'wb', 9) as f:
        f.write(struct.pack('<I', len(ham) + len(out)) + b''.join(ham))
        for ad, zor, P, C in out:
            o = np.floor(P.reshape(-1, 3).min(0)) - 1; q = np.round((P.reshape(-1, 3) - o) / ADIM).astype('<u2'); a = ad.encode(); f.write(struct.pack('<B', len(a)) + a + struct.pack('<BIfff', int(zor), len(P), *o) + q.tobytes() + C.astype('u1').tobytes())
    print(f'paket: {len(out)} yapı parçası, {sum(len(o[2]) for o in out)} üçgen, {os.path.getsize(PAKET) / 1e6:.1f} MB')
def paket_oku():
    b = gzip.open(PAKET, 'rb').read(); n = struct.unpack_from('<I', b, 0)[0]; o = 4; out = []
    for _ in range(n):
        l = b[o]; ad = b[o + 1:o + 1 + l].decode(); o += 1 + l; zor, nt, x, y, z = struct.unpack_from('<BIfff', b, o); o += 17
        q = np.frombuffer(b, '<u2', nt * 9, o).reshape(nt, 3, 3) * ADIM + np.array([x, y, z]); o += nt * 18; C = np.frombuffer(b, 'u1', nt * 9, o).reshape(nt, 3, 3); o += nt * 9; out.append((ad, bool(zor), q, C))
    return out
if DOK: paket_uret()

# ---------- uygulama ----------
KUTU = []; say = collections.Counter(); yeni = collections.defaultdict(lambda: ([], []))
def isle(ad, zor, P, C, karo, kaydir=True):
    mk = Maske(P); jj, ii = np.nonzero(mk.m); xs = mk.x0 + ii + .5; zs = mk.z0 + jj + .5
    if kaydir:      # haritanın arazisi ile oyunun zemini arasındaki fark kadar kaydır
        dy = float(np.median(np.maximum(yer(xs, zs), 0) - np.maximum(v2yer(xs, zs), 0)))      # denizin üstünde fark aranmaz
        if abs(dy) > 0.12: P = P + np.array([0, dy, 0]); say['kaydırılan'] += 1
    genis = mk.sis(3); kut = genis.kutu()
    if zor:         # oyundaki eski model: çoğu bu taban alanında kalan bağlı parçalar bütün olarak, kalanlardan içeride olan üçgenler tek tek silinir
        for K in KARO.values():
            if K['aile'] == 9 or K['pos'][:, 0].max() < kut[0] or K['pos'][:, 0].min() > kut[2] or K['pos'][:, 2].max() < kut[1] or K['pos'][:, 2].min() > kut[3]: continue
            ic = genis.ic(K['c'][:, 0], K['c'][:, 2]) > 0
            if not ic.any(): continue
            u, inv = np.unique(K['q'], axis=0, return_inverse=True); e = inv[K['idx']]; n, lab = connected_components(coo_matrix((np.ones(len(e) * 2), (np.concatenate([e[:, 0], e[:, 1]]), np.concatenate([e[:, 1], e[:, 2]]))), shape=(len(u), len(u))), directed=False)
            tl = lab[e[:, 0]]; tot = np.bincount(tl, minlength=n); icn = np.bincount(tl, weights=ic, minlength=n); hep = (icn / np.maximum(tot, 1) > 0.5)[tl]
            dar = mk.sis(1).ic(K['c'][:, 0], K['c'][:, 2]) > 0; s = (hep | dar) & ~K['sil']; K['sil'] |= s; say['silinen eski model üçgeni'] += int(s.sum())
    c = P.mean(1); yuk = P[:, :, 1].max(1) - yer(c[:, 0], c[:, 2]) > 2.2      # ağaç, eşya ve bina yalnız modelin yükselen yerinden kalkar (avlu taşının üstündeki ağaç kalır)
    if not yuk.any(): yuk[:] = True
    my = Maske(P[yuk]); yak = np.nonzero((BC[:, 0] > kut[0]) & (BC[:, 0] < kut[2]) & (BC[:, 1] > kut[1]) & (BC[:, 1] < kut[3]))[0]; m1 = my.sis(1)
    for k in yak:
        at = BIN[k][0]
        if not (bb[at + 3] & 128) and bina_orani(BIN[k], m1) > 0.35: bb[at + 3] |= 128; say['gizlenen bina'] += 1
    s = (m1.ic(AG['x'], AG['z']) > 0) & ~ag_sil; ag_sil[s] = True; say['kalkan ağaç'] += int(s.sum())
    s = (m1.ic(ES[:, 1] / 10, ES[:, 2] / 10) > 0) & ~es_sil; es_sil[s] = True; say['kalkan sokak eşyası'] += int(s.sum())
    n, lab, st, _ = cv2.connectedComponentsWithStats(mk.sis(2).m)      # çarpışma kenarları parça parça yeniden çıkarılır
    for k in range(1, n): KUTU.append([float(mk.x0 + st[k, 0] - 2), float(mk.z0 + st[k, 1] - 2), float(mk.x0 + st[k, 0] + st[k, 2] + 2), float(mk.z0 + st[k, 1] + st[k, 3] + 2)])
    yeni[karo][0].append(P); yeni[karo][1].append(C); say['eklenen üçgen'] += len(P)

for n, ad in ANIT.items():
    K = karo_oku(f'{V2}/lm/lm_960_{n}.bin', 0.02); isle(ad, True, K['pos'][K['idx']] * np.array([CERCEVE, 1, 1]), K['col'][K['idx']], (960, n)); say['anıt'] += 1
sira = {}
for ad, zor, P, C in paket_oku():
    c = P.reshape(-1, 3).mean(0); k = (ad, int(c[0] // 900), int(c[2] // 900))      # aynı yapı kümesi, 900 m'lik gözlerde ayrı karo
    if k not in sira: sira[k] = len(sira)
    isle(ad, zor, P, C, (970, sira[k])); say['yapı parçası'] += 1

for K in KARO.values():
    if not K['sil'].any(): continue
    t = K['t']; kal = K['idx'][~K['sil']]; f = f"{D}/lm/lm_{t[0]}_{t[1]}.bin"
    if not len(kal): os.remove(f); IX['tiles'].remove(t); continue
    t[4] = karo_yaz(f, K['pos'][kal], K['col'][kal])[0]
for (i, j), (P, C) in sorted(yeni.items()):
    P = np.concatenate(P); C = np.concatenate(C); n, ox, oz = karo_yaz(f'{D}/lm/lm_{i}_{j}.bin', P, C); IX['tiles'].append([i, j, round(float(P[:, :, 0].min() + P[:, :, 0].max()) / 2, 1), round(float(P[:, :, 2].min() + P[:, :, 2].max()) / 2, 1), n])
IX['harita'] = 'tools/harita.py: 960_N fotoğraftan anıtlar, 970_N İstanbul haritasından yapılar'
json.dump(IX, open(f'{D}/lm/index.json', 'w'), separators=(',', ':'), ensure_ascii=False)
json.dump({'kutular': KUTU}, open(f'{D}/lm/harita.json', 'w'), separators=(',', ':'))
open(f'{D}/buildings.bin', 'wb').write(bb); open(f'{D}/trees.bin', 'wb').write(AG[~ag_sil].tobytes()); FU['items'] = ES[~es_sil].reshape(-1).tolist(); json.dump(FU, open(f'{D}/furniture.json', 'w'), separators=(',', ':'), ensure_ascii=False)
print('haritadan işlenenler:', ', '.join(f'{k} {v}' for k, v in say.items()), f'; yeni karo {len(yeni)}')
