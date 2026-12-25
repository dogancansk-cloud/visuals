#!/usr/bin/env python3
# Gerçek taban alanlarından, cephesi kabartmalı (söve, korniş, balkon, cumba, mansart) yapı modelleri. semt.py'den sonra, haritaduvar.mjs'den önce çalışır.
#   python3 tools/cephe3d.py [veri klasörü]
# Kaynak: tools/data/harita/semt.json (Akaretler evleri), tools/data/harita/galataport.json (Galataport blokları, Paket Postanesi). Biçim ve renkler Doğancan'ın
# kendi fotoğraflarından (yalnız bakılarak; fotoğraf repoda yok): Akaretler boz-bej sıva, beyaz söve ve dişli korniş, birinci katta korkuluklu balkon, zemin kat derzli ve kemerli,
# çinko mansart; Galataport bronz bantlı, camlı zemin kat, saçaklı modern bloklar.
# Çıktı: lm_980_0.bin (Akaretler), lm_980_1.bin (Galataport); oyunda src/world/lm.ts 'yapi' malzemesiyle çizilir (köşe renginden yüzey: sıva, beyaz taş, derzli taş, taş kaplama,
# bronz, çinko, cam). Aynı yerdeki sıradan binalar gizlenir; çarpışma kutuları lm/harita.json'a eklenir.
import sys, os, json, struct, math
import numpy as np
from shapely.geometry import Polygon, Point
from shapely.strtree import STRtree
from scipy.spatial import cKDTree

BURA = os.path.dirname(os.path.abspath(__file__))
D = sys.argv[1].rstrip('/') if len(sys.argv) > 1 else os.path.normpath(BURA + '/../../istanbul3d-drive/data')
M = json.load(open(f'{D}/meta.json')); g = M['grid']; NX, NZ = g['nx'], g['nz']; CH = M['chunk']
Hh = np.frombuffer(open(f'{D}/ground.bin', 'rb').read(), '<i2', NX * NZ).reshape(NZ, NX) / 100
def yer(x, z):
    fx = np.clip((np.asarray(x, float) - g['x0']) / g['step'], 0, NX - 1.001); fz = np.clip((np.asarray(z, float) - g['z0']) / g['step'], 0, NZ - 1.001); i = fx.astype(int); j = fz.astype(int); u = fx - i; v = fz - j
    return Hh[j, i] * (1 - u) * (1 - v) + Hh[j, i + 1] * u * (1 - v) + Hh[j + 1, i] * (1 - u) * v + Hh[j + 1, i + 1] * u * v
R = json.load(open(f'{D}/roads.json')); YP = []
for w in R['ways']:
    if w[0] > 8: continue
    P = np.array(w[5], float).reshape(-1, 2)
    for a, b in zip(P[:-1], P[1:]):
        n = max(1, int(np.hypot(*(b - a)) / 3)); YP.append(a + (b - a) * (np.arange(n)[:, None] / n))
YOL = cKDTree(np.concatenate(YP)); YOLP = YOL.data

# ---------- renkler (bayt; lm.ts 'yapi' malzemesi rengi yüzeye çevirir) ----------
CAM = (20, 26, 36); CINKO = (62, 68, 82); ARDUVAZ = (58, 64, 78); BEYAZ = (200, 193, 178); BRONZ = (46, 33, 26); AHSAP = (52, 34, 24)
STIL = {
    'akaret': dict(tur='neo', duvar=(56, 49, 41), zemin=(52, 54, 47), kat=[4.3, 3.9, 3.6], bw=2.75, pw=1.15, cati=CINKO, mansart=2.5, ev=3),
    'postane': dict(tur='neo', duvar=(168, 146, 110), zemin=(140, 144, 132), kat=[5.2, 4.6, 4.2], bw=3.4, pw=1.5, cati=ARDUVAZ, mansart=4.2, ev=5),
    'modern': dict(tur='modern', duvar=(80, 62, 51), kat0=5.2, kat=4.2, bw=5.0),
}

class Ag:
    def __init__(s): s.P = []; s.C = []
    def dort(s, a, b, c, d, col): s.P += [(a, b, c), (a, c, d)]; s.C += [col, col]
    def uc(s, a, b, c, col): s.P.append((a, b, c)); s.C.append(col)
class Duvar:
    """bir duvar kenarı: s kenar boyunca, h tabandan yukarı, d dışarı doğru (metre)"""
    def __init__(s, ag, A, B, n, base): s.ag = ag; s.A = np.array(A, float); s.L = float(np.hypot(*(np.array(B) - s.A))); s.t = (np.array(B, float) - s.A) / s.L; s.n = n; s.base = base
    def p(s, u, h, d=0.0): q = s.A + s.t * u + s.n * d; return (float(q[0]), s.base + h, float(q[1]))
    def duz(s, u0, u1, h0, h1, d, col): s.ag.dort(s.p(u0, h0, d), s.p(u1, h0, d), s.p(u1, h1, d), s.p(u0, h1, d), col)
    def kutu(s, u0, u1, h0, h1, d0, d1, col):      # arka yüzü yok
        p = s.p; s.duz(u0, u1, h0, h1, d1, col); s.ag.dort(p(u0, h1, d0), p(u1, h1, d0), p(u1, h1, d1), p(u0, h1, d1), col); s.ag.dort(p(u0, h0, d0), p(u1, h0, d0), p(u1, h0, d1), p(u0, h0, d1), col)
        s.ag.dort(p(u0, h0, d0), p(u0, h0, d1), p(u0, h1, d1), p(u0, h1, d0), col); s.ag.dort(p(u1, h0, d0), p(u1, h0, d1), p(u1, h1, d1), p(u1, h1, d0), col)
    def bosluk(s, u0, u1, h0, h1, a, b, y0, y1, col, cam=CAM, ic=0.2, kemer=False):
        """[u0,u1]x[h0,h1] duvar parçası, içinde [a,b]x[y0,y1] pencere boşluğu: çevre duvar, yan yüzler, cam (kemerliyse üstü yarım daire)"""
        s.duz(u0, a, h0, h1, 0, col); s.duz(b, u1, h0, h1, 0, col); s.duz(a, b, h0, y0, 0, col); p = s.p
        if not kemer:
            s.duz(a, b, y1, h1, 0, col); s.duz(a, b, y0, y1, -ic, cam)
            s.ag.dort(p(a, y0, 0), p(a, y0, -ic), p(a, y1, -ic), p(a, y1, 0), col); s.ag.dort(p(b, y0, 0), p(b, y0, -ic), p(b, y1, -ic), p(b, y1, 0), col); s.ag.dort(p(a, y1, 0), p(b, y1, 0), p(b, y1, -ic), p(a, y1, -ic), col); s.ag.dort(p(a, y0, 0), p(b, y0, 0), p(b, y0, -ic), p(a, y0, -ic), col)
        else:
            r = (b - a) / 2; c = (a + b) / 2; ys = y1 - r; N = 8; A = [(c - r * math.cos(math.pi * k / N), ys + r * math.sin(math.pi * k / N)) for k in range(N + 1)]
            s.duz(a, b, y0, ys, -ic, cam); s.ag.dort(p(a, y0, 0), p(a, y0, -ic), p(a, ys, -ic), p(a, ys, 0), col); s.ag.dort(p(b, y0, 0), p(b, y0, -ic), p(b, ys, -ic), p(b, ys, 0), col); s.ag.dort(p(a, y0, 0), p(b, y0, 0), p(b, y0, -ic), p(a, y0, -ic), col)
            for k in range(N):
                (x0, z0), (x1, z1) = A[k], A[k + 1]; s.ag.uc(p(c, ys, -ic), p(x0, z0, -ic), p(x1, z1, -ic), cam); s.ag.dort(p(x0, z0, 0), p(x1, z1, 0), p(x1, z1, -ic), p(x0, z0, -ic), col)      # cam dilimi, kemer içi
                s.ag.dort(p(x0, z0, 0), p(x1, z1, 0), p(x1, h1, 0), p(x0, h1, 0), col)      # kemerin üstündeki duvar
                rr = r + 0.16; q0 = (c + (x0 - c) * rr / r, ys + (z0 - ys) * rr / r); q1 = (c + (x1 - c) * rr / r, ys + (z1 - ys) * rr / r)      # beyaz kemer söve (6 cm dışarıda)
                s.ag.dort(p(x0, z0, 0.06), p(x1, z1, 0.06), p(q1[0], q1[1], 0.06), p(q0[0], q0[1], 0.06), BEYAZ); s.ag.dort(p(q0[0], q0[1], 0), p(q1[0], q1[1], 0), p(q1[0], q1[1], 0.06), p(q0[0], q0[1], 0.06), BEYAZ)
    def korkuluk(s, u0, u1, h, d0, d1, col=BEYAZ, n=None):      # balkon: döşeme + alt ve üst küpeşte + dikmeler
        s.kutu(u0, u1, h - 0.16, h, d0, d1, col); s.kutu(u0, u1, h, h + 0.08, d1 - 0.14, d1, col); s.kutu(u0, u1, h + 0.86, h + 0.98, d1 - 0.16, d1 + 0.02, col); n = n or max(3, int((u1 - u0) / 0.32))
        for k in range(n + 1): u = u0 + 0.06 + (u1 - u0 - 0.2) * k / n; s.kutu(u, u + 0.08, h + 0.08, h + 0.86, d1 - 0.12, d1 - 0.03, col)
        for u in (u0, u1 - 0.12): s.kutu(u, u + 0.12, h, h + 0.98, d0, d1, col) if False else s.kutu(u, u + 0.12, h + 0.08, h + 0.86, d0 + 0.02, d1 - 0.14, col)

def neo(dv, st, on, taban_alt):
    """yeni klasik sıraev / kamu yapısı cephesi; on: sokağa bakan yüz (tam ayrıntı)"""
    L = dv.L; K = st['kat']; top = sum(K); n = max(1, round(L / st['bw'])); bw = L / n; du, ze = st['duvar'], st['zemin']; pw = min(st['pw'], bw - 0.7); ev = st['ev']
    dv.duz(0, L, taban_alt, 0, 0, ze)      # yokuşta toprağa inen etek
    h0 = 0.0
    for k, kh in enumerate(K):
        h1 = h0 + kh; col = ze if k == 0 else du
        for i in range(n):
            u0, u1 = i * bw, (i + 1) * bw; c = (u0 + u1) / 2; a, b = c - pw / 2, c + pw / 2; orta = on and (i % ev) == ev // 2
            if k == 0:
                if orta:      # kemerli kapı: ahşap kanat + üstünde yelpaze cam
                    aw = min(pw + 0.3, bw - 0.6); a, b = c - aw / 2, c + aw / 2; y1 = min(kh - 0.5, 3.5); dv.bosluk(u0, u1, h0, h1, a, b, h0 + 0.15, h0 + y1, col, kemer=True); dv.duz(a + 0.06, b - 0.06, h0 + 0.15, h0 + y1 - aw / 2 - 0.05, -0.14, AHSAP); dv.kutu(a - 0.1, b + 0.1, h0, h0 + 0.15, 0, 0.35, BEYAZ)
                else: dv.bosluk(u0, u1, h0, h1, a, b, h0 + 1.25, h0 + min(kh - 0.55, 3.3), col, kemer=on)
            else:
                y0 = h0 + (0.25 if (orta and k == 1) else 0.95); y1 = h1 - 0.75; dv.bosluk(u0, u1, h0, h1, a, b, y0, y1, col)
                dv.kutu((a + b) / 2 - 0.03, (a + b) / 2 + 0.03, y0, y1, -0.2, -0.13, BEYAZ); dv.kutu(a, b, y0 + (y1 - y0) * 0.68, y0 + (y1 - y0) * 0.68 + 0.05, -0.2, -0.13, BEYAZ)      # doğrama
                if on:
                    dv.kutu(a - 0.15, a, y0, y1, 0, 0.07, BEYAZ); dv.kutu(b, b + 0.15, y0, y1, 0, 0.07, BEYAZ); dv.kutu(a - 0.22, b + 0.22, y1, y1 + 0.2, 0, 0.12, BEYAZ)      # söveler, lento
                    if k == 1: dv.kutu(a - 0.32, b + 0.32, y1 + 0.2, y1 + 0.3, 0, 0.22, BEYAZ)      # birinci katta saçaklı alınlık
                    if not (orta and k == 1): dv.kutu(a - 0.22, b + 0.22, y0 - 0.12, y0, 0, 0.14, BEYAZ)      # denizlik
                    if orta and k == 1:      # korkuluklu balkon + iki konsol
                        dv.korkuluk(a - 0.55, b + 0.55, h0 + 0.2, 0, 0.95)
                        for u in (a - 0.4, b + 0.25): dv.kutu(u, u + 0.15, h0 - 0.25, h0 + 0.04, 0, 0.6, BEYAZ)
        if on and k > 0: dv.kutu(0, L, h0 - 0.12, h0 + 0.14, 0, 0.16 if k > 1 else 0.24, BEYAZ)      # kat silmesi
        h0 = h1
    if on:      # ev sınırlarında köşe taşı, friz, dişli korniş
        for i in range(0, n + 1, ev):
            u = min(max(i * bw - 0.2, 0), L - 0.4); dv.kutu(u, u + 0.4, K[0] + 0.14, top - 0.85, 0, 0.09, BEYAZ)
        dv.kutu(0, L, top - 0.85, top - 0.3, 0, 0.06, BEYAZ); dv.kutu(0, L, top - 0.3, top - 0.12, 0, 0.34, BEYAZ); dv.kutu(0, L, top - 0.12, top, 0, 0.48, BEYAZ)
        for i in range(int(L / 0.44)): u = 0.1 + i * 0.44; dv.kutu(u, u + 0.16, top - 0.5, top - 0.3, 0.06, 0.24, BEYAZ)
    else: dv.kutu(0, L, top - 0.3, top, 0, 0.2, BEYAZ)
    return top

def modern(dv, st, on, taban_alt, top, k0, nk, kh, n):
    """çağdaş blok cephesinin bir dilimi. Kat çizgileri bloğun tamamında ortaktır; dilimin tabanı kendi önündeki zemindir:
    yokuşta vitrin kat kat yukarı çıkar (k0 = bu dilimde vitrinin boyu, nk = üstünde kalan kat sayısı)"""
    L = dv.L; bw = L / n; du = st['duvar']
    dv.duz(0, L, taban_alt, 0.15, 0, du)
    for i in range(n):      # zemin kat: boydan boya vitrin, bronz dikmeler
        u0, u1 = i * bw, (i + 1) * bw; dv.duz(u0 + 0.22, u1 - 0.22, 0.15, k0 - 0.95, -0.3, CAM); dv.kutu(u0 - 0.0, u0 + 0.22, 0.15, k0 - 0.95, -0.3, 0.02, BRONZ); dv.kutu(u1 - 0.22, u1, 0.15, k0 - 0.95, -0.3, 0.02, BRONZ)
        if k0 - 0.95 > 3.5: dv.kutu(u0 + 0.22, u1 - 0.22, 3.1, 3.2, -0.3, -0.22, BRONZ)
    dv.kutu(0, L, k0 - 0.95, k0 - 0.6, -0.3, 0.04, BRONZ); dv.duz(0, L, k0 - 0.6, k0, 0, du)
    if on: dv.kutu(0, L, k0 - 0.75, k0 - 0.6, 0, 1.6, BRONZ)      # saçak
    for k in range(nk):
        h0 = k0 + k * kh; h1 = h0 + kh
        for i in range(n):
            u0, u1 = i * bw, (i + 1) * bw; dv.bosluk(u0, u1, h0, h1, u0 + 0.35, u1 - 0.35, h0 + 0.2, h1 - 0.55, du, ic=0.28); dv.kutu(u0 + (u1 - u0) / 2 - 0.04, u0 + (u1 - u0) / 2 + 0.04, h0 + 0.2, h1 - 0.55, -0.28, -0.2, BRONZ)
            if on:
                for y in (h0 + 1.25, h0 + 2.05, h0 + 2.85):      # yatay bronz güneş kırıcılar
                    if y < h1 - 0.7: dv.kutu(u0 + 0.2, u1 - 0.2, y, y + 0.1, 0, 0.34, BRONZ)
        if on: dv.kutu(0, L, h0 - 0.14, h0, 0, 0.5, du); dv.kutu(0, L, h0 + 1.0, h0 + 1.06, 0.42, 0.48, BRONZ)      # kat döşemesinin ucu + küpeşte
        if on:
            for i in range(n + 1): u = min(i * bw, L - 0.06); dv.kutu(u, u + 0.06, h0, h0 + 1.0, 0.42, 0.48, BRONZ)
    dv.kutu(0, L, top, top + 0.9, -0.35, 0.06, du)      # çatı korkuluğu
    return top

def cati(ag, pol, y, st):
    """mansart: dıştan içe dik çinko yüz, üstü düz; sokak yüzünde çatı pencereleri"""
    mh = st['mansart']; ic = pol.buffer(-min(1.5, mh * 0.55), join_style=2)
    if ic.is_empty or ic.geom_type != 'Polygon' or len(ic.exterior.coords) != len(pol.exterior.coords): ic = None
    O = list(pol.exterior.coords)[:-1]
    if ic is None: c = pol.centroid; ag_tepe = [(c.x, c.y)] * len(O)
    else:
        I = list(ic.exterior.coords)[:-1]; k0 = min(range(len(I)), key=lambda k: math.hypot(I[k][0] - O[0][0], I[k][1] - O[0][1])); I = I[k0:] + I[:k0]
        if sum(math.hypot(I[k][0] - O[k][0], I[k][1] - O[k][1]) for k in range(len(O))) > sum(math.hypot(I[-k][0] - O[k][0], I[-k][1] - O[k][1]) for k in range(len(O))): I = [I[0]] + I[1:][::-1]
        ag_tepe = I
    n = len(O)
    for k in range(n):
        a, b = O[k], O[(k + 1) % n]; c, d = ag_tepe[(k + 1) % n], ag_tepe[k]; ag.dort((a[0], y, a[1]), (b[0], y, b[1]), (c[0], y + mh, c[1]), (d[0], y + mh, d[1]), st['cati'])
    cx = sum(p[0] for p in ag_tepe) / n; cz = sum(p[1] for p in ag_tepe) / n
    for k in range(n): a, b = ag_tepe[k], ag_tepe[(k + 1) % n]; ag.uc((cx, y + mh + 0.05, cz), (a[0], y + mh, a[1]), (b[0], y + mh, b[1]), st['cati'])

def duzcati(ag, pol, y, col):
    O = list(pol.exterior.coords)[:-1]; c = pol.representative_point() if not pol.contains(pol.centroid) else pol.centroid
    from shapely.ops import triangulate
    for t in triangulate(pol):
        if pol.contains(t.representative_point()): q = list(t.exterior.coords)[:3]; ag.uc(*[(p[0], y, p[1]) for p in q], col)

def kur(liste, karo):
    ag = Ag(); pols = [Polygon(b['r']).buffer(0) for b in liste]; agac = STRtree(pols); kutular = []
    for b, pol in zip(liste, pols):
        if pol.geom_type != 'Polygon': continue
        st = STIL[b.get('stil', 'akaret')]; ring = np.array(pol.exterior.coords)[:-1]; gy = yer(ring[:, 0], ring[:, 1]); base = float(gy.min()) - 0.05 if st['tur'] == 'modern' else float(np.median(gy)); alt = float(gy.min()) - base - 0.6
        top = b.get('h', 17)
        if st['tur'] == 'modern': mnk = max(1, round((top - st['kat0']) / st['kat'])); mkh = (top - st['kat0']) / mnk      # blokta ortak kat çizgileri
        for k in range(len(ring)):
            A, B = ring[k], ring[(k + 1) % len(ring)]; L = float(np.hypot(*(B - A)))
            if L < 0.6: continue
            t = (B - A) / L; n = np.array([t[1], -t[0]]); m = (A + B) / 2
            if pol.contains(Point(*(m + n * 0.3))): n = -n
            dis = Point(*(m + n * 0.7))
            if any(pols[j] is not pol and pols[j].contains(dis) for j in agac.query(dis)): continue      # bitişik evin duvarı: çizilmez
            d1, _ = YOL.query(m + n * 6.0); d0, _ = YOL.query(m); on = bool(d1 < d0 and d0 < 26) and L > 2.2
            if st['tur'] == 'neo': top = neo(Duvar(ag, A, B, n, base), st, on, alt)
            else:      # yaya alanı: her cephe tam ayrıntılı. Kenar ikişer açıklıklı dilimlere bölünür, her dilim kendi önündeki zemine oturur
                nb = max(1, round(L / st['bw'])); bw = L / nb
                for i0 in range(0, nb, 2):
                    i1 = min(nb, i0 + 2); P0, P1 = A + t * (i0 * bw), A + t * (i1 * bw); ss = np.linspace(0, 1, 7)[:, None]; gg = yer(*(P0 + (P1 - P0) * ss).T); gl = max(float(np.median(gg)), base)
                    kat = next((i for i in range(1, mnk + 1) if base + st['kat0'] + (i - 1) * mkh - gl >= 3.2), mnk)
                    modern(Duvar(ag, P0, P1, n, gl), st, L > 2.2, float(gg.min()) - gl - 0.6, base + top - gl, base + st['kat0'] + (kat - 1) * mkh - gl, mnk - (kat - 1), mkh, i1 - i0)
        if st['tur'] == 'neo': cati(ag, pol, base + top, st)
        else: duzcati(ag, pol, base + top + 0.02, (150, 150, 146))
        x0, z0, x1, z1 = pol.bounds; kutular.append([x0 - 3, z0 - 3, x1 + 3, z1 + 3])
    P = np.array(ag.P, float); C = np.repeat(np.array(ag.C, np.uint8)[:, None, :], 3, 1); ox = float(np.floor(P[:, :, 0].min()) - 1); oz = float(np.floor(P[:, :, 2].min()) - 1); q = np.round((P.reshape(-1, 3) - np.array([ox, -60, oz])) / 0.05)
    key = np.concatenate([q.astype(np.int64), C.reshape(-1, 3).astype(np.int64)], 1); u, inv = np.unique(key, axis=0, return_inverse=True); idx = inv.reshape(-1, 3); idx = idx[(idx[:, 0] != idx[:, 1]) & (idx[:, 1] != idx[:, 2]) & (idx[:, 0] != idx[:, 2])]; nv = len(u); w16 = nv < 65536; s = 16 + nv * 9; s += (4 - s % 4) % 4
    buf = bytearray(s + idx.size * (2 if w16 else 4)); struct.pack_into('<IIff', buf, 0, nv, idx.size, ox, oz); buf[16:16 + nv * 6] = u[:, :3].astype('<u2').tobytes(); buf[16 + nv * 6:16 + nv * 9] = u[:, 3:].astype('u1').tobytes(); buf[s:] = idx.astype('<u2' if w16 else '<u4').tobytes()
    open(f'{D}/lm/lm_{karo[0]}_{karo[1]}.bin', 'wb').write(buf)
    return [karo[0], karo[1], round(float(P[:, :, 0].min() + P[:, :, 0].max()) / 2, 1), round(float(P[:, :, 2].min() + P[:, :, 2].max()) / 2, 1), nv], kutular, pols, len(idx)

SEMT = json.load(open(BURA + '/data/harita/semt.json')); GP = json.load(open(BURA + '/data/harita/galataport.json'))
IX = json.load(open(f'{D}/lm/index.json')); IX['tiles'] = [t for t in IX['tiles'] if t[0] != 980]; KUTU = []; POL = []; say = {}
for ad, liste, karo in (('Akaretler', [dict(r=r, stil='akaret') for r in SEMT['akaretler']], (980, 0)), ('Galataport', GP['yapilar'], (980, 1))):
    t, kut, pols, nt = kur(liste, karo); IX['tiles'].append(t); KUTU += kut; POL += pols; say[ad] = f'{len(liste)} yapı, {nt} üçgen'
# Galataport: blokların arası ve rıhtım taş döşeli meydan (zemin türü 3); çim ve toprak görünmesin
from shapely.ops import unary_union
gp = unary_union(POL[len(SEMT['akaretler']):]).convex_hull.buffer(22); gbuf = bytearray(open(f'{D}/ground.bin', 'rb').read()); N = NX * NZ; x0, z0, x1, z1 = gp.bounds; nm = 0
for j in range(max(0, int((z0 - g['z0']) / g['step'])), min(NZ, int((z1 - g['z0']) / g['step']) + 2)):
    for i in range(max(0, int((x0 - g['x0']) / g['step'])), min(NX, int((x1 - g['x0']) / g['step']) + 2)):
        k = N * 2 + j * NX + i
        if gbuf[k] in (0, 2) and gp.contains(Point(g['x0'] + i * g['step'], g['z0'] + j * g['step'])): gbuf[k] = 3; nm += 1
open(f'{D}/ground.bin', 'wb').write(gbuf); say['Galataport meydan zemini'] = f'{nm} göz'
IX['cephe3d'] = 'tools/cephe3d.py: 980_0 Akaretler, 980_1 Galataport'; json.dump(IX, open(f'{D}/lm/index.json', 'w'), separators=(',', ':'), ensure_ascii=False)
# aynı yerdeki sıradan binalar gizlenir
bb = bytearray(open(f'{D}/buildings.bin', 'rb').read()); agac = STRtree(POL); n = 0
for ch in M['chunks']:
    cx, cz, off, ln = ch[:4]; ox, oz = (cx + .5) * CH, (cz + .5) * CH; p = off
    while p < off + ln:
        at = p; fl = bb[p + 3]; p += 12
        if fl & 1: p += 24
        ilk = None
        for tekrar in range(2 if fl & 2 else 1):
            npol = bb[p]; p += 1
            for _ in range(npol):
                nr = bb[p]; p += 1
                for _ in range(nr):
                    k = struct.unpack_from('<H', bb, p)[0]; p += 2
                    if ilk is None: ilk = np.frombuffer(bytes(bb[p:p + k * 4]), '<i2').reshape(k, 2) / 10 + np.array([ox, oz])
                    p += k * 4
        if fl & 128: continue
        c = Point(*ilk.mean(0))
        if any(POL[j].buffer(0.5).contains(c) for j in agac.query(c)): bb[at + 3] |= 128; n += 1
open(f'{D}/buildings.bin', 'wb').write(bb)
hf = f'{D}/lm/harita.json'; HJ = json.load(open(hf)) if os.path.exists(hf) else {'kutular': []}; HJ['kutular'] = [k for k in HJ['kutular'] if k not in KUTU] + KUTU; json.dump(HJ, open(hf, 'w'), separators=(',', ':'))
print('kabartmalı cepheler:', ', '.join(f'{k}: {v}' for k, v in say.items()), f'; gizlenen sıradan bina {n}')
