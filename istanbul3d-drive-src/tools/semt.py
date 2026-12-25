#!/usr/bin/env python3
# Semt düzeltmeleri: gerçek taban alanlarından (OSM / Overture, tools/data/harita/semt.json) yeniden kurulan yerler. harita.py'den sonra, haritaduvar.mjs'den önce çalışır.
#   python3 tools/semt.py [veri klasörü]
# 1) Akaretler Sıraevleri: eski haritadan kalan taş dokulu, siyah lekeli hazır model kalkar; üç sıra, her evin kendi taban alanında sıvalı cepheli, gri çatılı sıradan bina olarak kurulur
#    (pencere ve kapıyı bina gölgelendiricisi çizer, yokuşta ev ev basamaklanır).
# 2) Galataport: rıhtımdaki blokların boyu (5-10 m kayıtlıydı) gerçeğine çekilir, modern iş yeri cephesi alır; Paket Postanesi gri mansart çatılı tarihî yapı, Tophane Saat Kulesi kule boyunda.
# 3) Yolun üstünde duran binalar: taban alanının yarısından çoğu taşıt yolunda kalan bina gizlenir.
import sys, os, json, struct, math
import numpy as np, cv2

BURA = os.path.dirname(os.path.abspath(__file__))
D = sys.argv[1].rstrip('/') if len(sys.argv) > 1 else os.path.normpath(BURA + '/../../istanbul3d-drive/data')
SEMT = json.load(open(BURA + '/data/harita/semt.json'))
M = json.load(open(f'{D}/meta.json')); g = M['grid']; NX, NZ = g['nx'], g['nz']; CH = M['chunk']
Hh = np.frombuffer(open(f'{D}/ground.bin', 'rb').read(), '<i2', NX * NZ).reshape(NZ, NX) / 100
def yer(x, z):
    fx = np.clip((np.asarray(x, float) - g['x0']) / g['step'], 0, NX - 1.001); fz = np.clip((np.asarray(z, float) - g['z0']) / g['step'], 0, NZ - 1.001); i = fx.astype(int); j = fz.astype(int); u = fx - i; v = fz - j
    return Hh[j, i] * (1 - u) * (1 - v) + Hh[j, i + 1] * u * (1 - v) + Hh[j + 1, i] * (1 - u) * v + Hh[j + 1, i + 1] * u * v
R = json.load(open(f'{D}/roads.json'))

# ---------- binalar: parça parça okunur, kayıt kayıt yeniden yazılır ----------
bb = open(f'{D}/buildings.bin', 'rb').read(); PARCA = {}
def oku_halka(p):
    n = bb[p]; p += 1; o = []
    for _ in range(n):
        nr = bb[p]; p += 1; pol = []
        for _ in range(nr): k = struct.unpack_from('<H', bb, p)[0]; p += 2; pol.append(np.frombuffer(bb, '<i2', k * 2, p).reshape(k, 2).copy()); p += k * 4
        o.append(pol)
    return o, p
for ch in M['chunks']:
    cx, cz, off, ln = ch[:4]; p = off; L = []
    while p < off + ln:
        k, w, r, fl = bb[p:p + 4]; base, eave, rh, c = struct.unpack_from('<hhHH', bb, p + 4); p += 12; hip = None
        if fl & 1: hip = list(struct.unpack_from('<6f', bb, p)); p += 24
        P, p = oku_halka(p); inn = None
        if fl & 2: inn, p = oku_halka(p)
        L.append(dict(k=k, w=w, r=r, fl=fl, base=base, eave=eave, rh=rh, c=c, hip=hip, P=P, inn=inn))
    PARCA[(cx, cz)] = L
def yaz_halka(P):
    o = bytearray([len(P)])
    for pol in P:
        o.append(len(pol))
        for r in pol: o += struct.pack('<H', len(r)) + np.asarray(r, '<i2').tobytes()
    return o
def kayit(b):
    fl = (b['fl'] & ~3) | (1 if b['hip'] else 0) | (2 if b['inn'] else 0); o = bytearray([b['k'], b['w'], b['r'], fl]) + struct.pack('<hhHH', int(b['base']), int(b['eave']), int(b['rh']), int(b['c']))
    if b['hip']: o += struct.pack('<6f', *b['hip'])
    o += yaz_halka(b['P'])
    if b['inn']: o += yaz_halka(b['inn'])
    return o
def merkez(key): return (key[0] + .5) * CH, (key[1] + .5) * CH
def dunya(key, b): ox, oz = merkez(key); return b['P'][0][0] / 10 + np.array([ox, oz])
TUM = [(key, b) for key, L in PARCA.items() for b in L]; BC = np.array([dunya(k, b).mean(0) for k, b in TUM])
def yakin_bina(x, z, r=7):
    d = np.hypot(BC[:, 0] - x, BC[:, 1] - z); d[[bool(b['fl'] & 128) for _, b in TUM]] = 1e9; i = int(d.argmin()); return TUM[i][1] if d[i] < r else None
def obb(ring):      # en küçük çevreleyen dikdörtgen: merkez, açı (uzun kenar), uzun, kısa
    (cx, cz), (w, h), a = cv2.minAreaRect(np.asarray(ring, np.float32)); a = math.radians(a)
    if w < h: w, h = h, w; a += math.pi / 2
    return cx, cz, a, w, h
def yol_yonu(x, z):      # en yakın taşıt yolunun doğrultusu
    en = (1e9, 0.0)
    for w in R['ways']:
        if w[0] > 7: continue
        P = np.array(w[5]).reshape(-1, 2)
        if abs(P[:, 0] - x).min() > 80 or abs(P[:, 1] - z).min() > 80: continue
        a = P[:-1]; d = P[1:] - a; l2 = (d * d).sum(1); t = np.clip(((np.array([x, z]) - a) * d).sum(1) / np.maximum(l2, 1e-6), 0, 1); q = a + d * t[:, None]; e = np.hypot(q[:, 0] - x, q[:, 1] - z); i = int(e.argmin())
        if e[i] < en[0]: en = (e[i], math.atan2(d[i, 1], d[i, 0]))
    return en[1]
def yeni_bina(ring, boy, use, kind=2, gri=True, rh=3.0, w=2, yon=None):
    ring = np.asarray(ring, float)
    if np.allclose(ring[0], ring[-1]): ring = ring[:-1]
    c = ring.mean(0); key = (int(math.floor(c[0] / CH)), int(math.floor(c[1] / CH))); ox, oz = merkez(key); base = float(yer(ring[:, 0], ring[:, 1]).min())
    cx, cz, a, L, W = obb(ring)
    if yon is not None and abs(math.cos(a - yon)) < 0.7: a += math.pi / 2; L, W = W, L      # mahya sokağa koşut
    b = dict(k=kind, w=w, r=6, fl=(8 if gri else 0) | (use << 4), base=round(base * 10), eave=round((base + boy) * 10), rh=round(rh * 10), c=0, hip=[cx - ox, cz - oz, a, L, W, rh], P=[[np.round((ring - np.array([ox, oz])) * 10).astype('<i2')]], inn=None)
    PARCA.setdefault(key, []).append(b); return b
say = {}

# ---------- 1) Akaretler ----------
A = SEMT['akaretler']; KUTU = []; alan = np.zeros((NZ * 10 // 8, NX * 10 // 8), np.uint8) if False else None
x0 = min(min(p[0] for p in r) for r in A) - 8; z0 = min(min(p[1] for p in r) for r in A) - 8; x1 = max(max(p[0] for p in r) for r in A) + 8; z1 = max(max(p[1] for p in r) for r in A) + 8
mk = np.zeros((int((z1 - z0) * 2), int((x1 - x0) * 2)), np.uint8)
for r in A: cv2.fillPoly(mk, [np.round((np.array(r) - np.array([x0, z0])) * 2 * 16).astype(np.int32)], 1, cv2.LINE_8, 4)
mk = cv2.dilate(mk, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)))      # 3 m pay: saçak, merdiven, cumba
def icinde(x, z):
    i = ((np.asarray(x) - x0) * 2).astype(int); j = ((np.asarray(z) - z0) * 2).astype(int); ok = (i >= 0) & (j >= 0) & (i < mk.shape[1]) & (j < mk.shape[0]); o = np.zeros(len(i), bool); o[ok] = mk[j[ok], i[ok]] > 0; return o
IX = json.load(open(f'{D}/lm/index.json')); sil = 0
for t in IX['tiles']:
    if t[0] >= 20: continue      # yalnız eski haritanın hazır modelleri
    f = f'{D}/lm/lm_{t[0]}_{t[1]}.bin'; b = open(f, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', b, 0)
    if ox > x1 or ox + 3300 < x0 or oz > z1 or oz + 3300 < z0: continue
    o = 16; q = np.frombuffer(b, '<u2', nv * 3, o).reshape(nv, 3); o += nv * 6; col = np.frombuffer(b, 'u1', nv * 3, o).reshape(nv, 3); o += nv * 3; o += (4 - o % 4) % 4; w16 = nv < 65536
    idx = np.frombuffer(b, '<u2' if w16 else '<u4', ni, o).reshape(-1, 3).copy(); c = (q[idx].mean(1) * 0.05) + np.array([ox, -60, oz]); s = icinde(c[:, 0], c[:, 2]) & (idx[:, 0] != idx[:, 1])
    if not s.any(): continue
    idx[s, 1] = idx[s, 0]; idx[s, 2] = idx[s, 0]; sil += int(s.sum()); nb = bytearray(b); nb[o:] = idx.astype('<u2' if w16 else '<u4').tobytes(); open(f, 'wb').write(nb)      # silinen üçgen: üç köşesi aynı (lmkit'in kuralı)
for r in A:
    r = np.array(r, float); c = r.mean(0)
    if yakin_bina(c[0], c[1], 2.5): continue      # yeniden çalıştırıldıysa ev zaten yerinde
    b = yeni_bina(r, 12.8 if cv2.contourArea(r.astype(np.float32)) < 260 else 14.2, 3, kind=2, gri=True, rh=3.2, w=2, yon=yol_yonu(c[0], c[1]))
KUTU.append([x0, z0, x1, z1]); say['Akaretler evi'] = len(A); TUM = [(key, b) for key, L in PARCA.items() for b in L]; BC = np.array([dunya(k, b).mean(0) for k, b in TUM]); say['silinen eski model üçgeni'] = sil

# ---------- 2) Galataport ----------
n = 0
for q in SEMT['galataport']:
    b = yakin_bina(q['x'], q['z'], q.get('r', 8))
    if not b: print('  bulunamadı:', q); continue
    if 'h' in q: b['eave'] = b['base'] + round(q['h'] * 10)
    if 'use' in q: b['fl'] = (b['fl'] & ~0x70) | (q['use'] << 4)
    if 'k' in q:
        b['k'] = q['k']
        if q['k'] == 3 and not b['hip']:
            key = next(k for k, v in TUM if v is b); ox, oz = merkez(key); cx, cz, a, L, W = obb(dunya(key, b)); b['hip'] = [cx - ox, cz - oz, a, L, W, q.get('rh', 3.5)]; b['rh'] = round(q.get('rh', 3.5) * 10)
    if q.get('gri'): b['fl'] |= 8
    n += 1
say['Galataport binası'] = n

# ---------- 3) yolun üstündeki binalar ----------
X0, Z0 = g['x0'], g['z0']; yol = np.zeros((NZ * 10, NX * 10), np.uint8)
for w in R['ways']:
    if w[0] > 7 or w[4]: continue
    cv2.polylines(yol, [np.round((np.array(w[5]).reshape(-1, 2) - np.array([X0, Z0])) * 16).astype(np.int32)], False, 1, max(1, int(round(w[1] - 1.5))), cv2.LINE_8, 4)      # kenardan 75 cm içerisi: kaldırıma değen bina sayılmaz
n = 0
for key, b in TUM:
    if b['fl'] & 128: continue
    r = dunya(key, b); a0 = np.floor(r.min(0)) - 1; a1 = np.ceil(r.max(0)) + 1; w, h = int(a1[0] - a0[0]), int(a1[1] - a0[1]); j0 = int(a0[1] - Z0); i0 = int(a0[0] - X0)
    if j0 < 0 or i0 < 0 or j0 + h > yol.shape[0] or i0 + w > yol.shape[1]: continue
    m = np.zeros((h, w), np.uint8); ox, oz = merkez(key)
    for pol in b['P']: cv2.fillPoly(m, [np.round((q / 10 + np.array([ox, oz]) - a0) * 16).astype(np.int32) for q in pol], 1, cv2.LINE_8, 4)
    s = m.sum()
    if s and (yol[j0:j0 + h, i0:i0 + w] & m).sum() / s > 0.5: b['fl'] |= 128; n += 1
say['yolun üstünde olduğu için gizlenen bina'] = n

# ---------- yaz ----------
out = bytearray(); chunks = []
for key in sorted(PARCA, key=lambda k: (k[1], k[0])) if False else [tuple(c[:2]) for c in M['chunks']] + [k for k in PARCA if list(k) not in [c[:2] for c in M['chunks']]]:
    off = len(out)
    for b in PARCA[key]: out += kayit(b)
    eski = next((c for c in M['chunks'] if tuple(c[:2]) == key), None); chunks.append([key[0], key[1], off, len(out) - off] + ([len(PARCA[key])] if eski is None or len(eski) > 4 else []))
M['chunks'] = chunks; open(f'{D}/buildings.bin', 'wb').write(out); json.dump(M, open(f'{D}/meta.json', 'w'), separators=(',', ':'), ensure_ascii=False)
hf = f'{D}/lm/harita.json'; HJ = json.load(open(hf)) if os.path.exists(hf) else {'kutular': []}; HJ['kutular'] = [k for k in HJ['kutular'] if k not in KUTU] + KUTU; json.dump(HJ, open(hf, 'w'), separators=(',', ':'))
print('semt düzeltmeleri:', ', '.join(f'{k} {v}' for k, v in say.items()))
