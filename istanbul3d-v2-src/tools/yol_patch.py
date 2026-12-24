#!/usr/bin/env python3
# Yolların temizliği ve üst geçitler — yinelenebilir (ikinci çalıştırmada dosyalar değişmez). kiyi_patch.py'den sonra çalışır.
#   0) Haritada baştan beri eksik kalan 39 km ana yol eklenir (raw-altyapi/eksik_yol.json.xz; yol_eksik.py).
#   1) Harita sınırının dışına taşan yollar kesilir (boşlukta asılı duruyordu).
#   2) Tünel olarak işaretli kesimler çıkarılır.
#   3) Elle modellenen köprülerin (Boğaz, FSM, Galata, Atatürk, Haliç metro) üstündeki yol şeritleri çıkarılır.
#   4) Köprü / viyadük / üst geçit işaretli yollar (Overture is_bridge) yerden kaldırılır: altından geçen yolun 6 m üstünden geçecek kota çıkar,
#      iki yanda bağlandığı yollar boyunca %5–7 eğimle zemine iner. Bu parçalar yol dosyalarından çıkar, kotlarıyla data/ust.bin'e yazılır (worker.js: buildUst).
#   5) Yaya üst geçitleri: düz tabliye + iki uçta merdiven.
#   6) Servis yolu, patika ve yaya sokaklarının bina içinden geçen kesimleri çıkarılır (binalar değişince — bina_patch.py — yeniden çalıştırılır).
# Değiştirilen kayıtların aslı yol_eski.json.xz içinde saklanır; araç her çalışmada önce asıllarını geri koyar.
import base64, collections, heapq, json, lzma, math, os, struct, sys, numpy as np, shapely
from shapely.geometry import LineString, Polygon, Point, box
from shapely.ops import unary_union
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
A = altyapi(); dom = box(X0, TZ0, X1, Z1); ESKI = HERE + '/yol_eski.json.xz'; VER = '--ayrinti' in sys.argv
old = json.loads(lzma.open(ESKI).read()) if os.path.exists(ESKI) else {}
# ---------- kayıtlar ----------
def ham(k):
    d = open(D + f'/r_{k}.bin', 'rb').read(); n = struct.unpack_from('<I', d, 0)[0]; o = 4; out = []
    for _ in range(n): e = o + 3 + d[o + 2] * 4; out.append(d[o:e]); o = e
    if k in old:
        c = collections.Counter(base64.b64decode(b) for b in old[k]['yeni']); L = []
        for b in reversed(out):
            if c[b] > 0: c[b] -= 1
            else: L.append(b)
        out = L[::-1] + [base64.b64decode(b) for b in old[k]['eski']]
    return out
REC = []                                 # [bölge, bayt, sınıf, yarı genişlik baytı, noktalar]
for k in meta['roadRegions']:
    rx, rz = bolge(k); bx, bz = X0 + rx * REG - 1000, Z0 + rz * REG - 1000
    for b in ham(k): REC.append([k, b, b[0], b[1], np.frombuffer(b, '<u2', b[2] * 2, 3).reshape(-1, 2) * 0.08 + [bx, bz]])
# ---------- 0) haritada baştan beri eksik yollar (tools/yol_eksik.py: içinde kısa tünel olan yollar bütünüyle atlanmış) ----------
EKS = len(REC); dom_ = box(X0 + 0.5, TZ0 + 0.5, X1 - 0.5, Z1 - 0.5)
for c, w, b in json.loads(lzma.open(HERE + '/../raw-altyapi/eksik_yol.json.xz').read()):
    g = LineString(np.cumsum(np.array(b, float).reshape(-1, 2), 0) / 10).intersection(dom_)
    for l in getattr(g, 'geoms', [g]):
        if l.geom_type != 'LineString' or l.length < 1: continue
        P = [np.array(l.coords[0])]; L_ = 0.0; C_ = np.array(l.coords)
        for q in list(C_[1:]) + [None]:                                      # uzun çizgi bölünür: bölge dosyasındaki koordinat aralığına ve 255 nokta sınırına sığsın
            if q is None or L_ > 900 or len(P) >= 200:
                if len(P) > 1: A_ = np.array(P); m = A_.mean(0); k = min(meta['roadRegions'], key=lambda k: math.hypot(*(np.array([X0 + (int(k.split('_')[0]) + 0.5) * REG, Z0 + (int(k.split('_')[1]) + 0.5) * REG]) - m))); REC.append([k, b'', c, w, A_])
                P = [P[-1]]; L_ = 0.0
            if q is None: break
            L_ += math.hypot(*(q - P[-1])); P.append(q)
hat = lambda P: LineString(P) if len(P) > 1 and np.hypot(*(np.asarray(P)[1:] - np.asarray(P)[:-1]).T).sum() > 0.3 else None
def cizgiler(g, mn=0.0): return [q for q in getattr(g, 'geoms', [g]) if q.geom_type == 'LineString' and q.length > mn]
LS = [hat(r[4]) for r in REC]; simdi = {i: [LS[i]] for i in range(EKS, len(REC)) if LS[i] is not None}
def al(i): return simdi.get(i) if i in simdi else ([LS[i]] if LS[i] is not None else [])
n = collections.Counter(); n['eksik yol'] = sum(LS[i].length for i in simdi)
# elle çizilmiş vekil yollar (tools/roads_patch.py: Yenikapı, Bozdoğan Kemeri altı) kalkar: gerçekleri eksik_yol.json.xz ile geri geldi
for a_, b_, m_ in (((-2370.6, 2407.9), (-1927.7, 2181.8), 16), ((-2370.6, 2407.9), (-1667.9, 2234.2), 16), ((-2129.8, 2168.1), None, 3), ((-1928, 799), (-1959, 861), 3), ((-1946, 787), (-1984, 841), 3)):
    for i in range(EKS):
        P = REC[i][4]
        if len(P) == m_ and math.dist(P[0], a_) < 0.2 and (b_ is None or math.dist(P[-1], b_) < 0.2): simdi[i] = []; n['vekil'] += LS[i].length
# haritada boşta biten viyadük, kendi doğrultusunda harita kenarına uzatılır (ust_ayar.json: uzat = [uç, yeni uç, kat])
SAB = json.load(open(HERE + '/ust_ayar.json')); UZT = []
for a_, b_, kat in SAB.get('uzat', []):
    for i in range(len(REC)):
        if REC[i][2] or not al(i): continue
        for l in al(i):
            C_ = list(l.coords)
            if math.dist(C_[-1], a_) < 1.5: UZT.append((LineString([C_[-1], b_]), kat)); LS[i] = LineString(C_ + [tuple(b_)]); simdi[i] = [LS[i]]
            elif math.dist(C_[0], a_) < 1.5: UZT.append((LineString([C_[0], b_]), kat)); LS[i] = LineString([tuple(b_)] + C_); simdi[i] = [LS[i]]
# ---------- 1) sınır ----------
ic_ = box(X0 + 6, TZ0 + 6, X1 - 6, Z1 - 6)
for i, l in enumerate(LS):
    if l is None: continue
    x0, z0, x1, z1 = l.bounds
    if x0 < X0 + 6 or x1 > X1 - 6 or z0 < TZ0 + 6 or z1 > Z1 - 6:      # kenara 6 m kala biter: eğik kesilen yolun köşesi haritadan taşmasın
        q = cizgiler(l.intersection(ic_), 1.0); n['sinir'] += l.length - sum(p.length for p in q); simdi[i] = q
# ---------- 2) tüneller ----------
CLS = {'motorway': (0, 15), 'trunk': (0, 14), 'primary': (0, 11), 'secondary': (0, 9), 'tertiary': (1, 7.5), 'residential': (1, 5.5), 'unclassified': (1, 5.5), 'living_street': (1, 4.5)}
TT = [(cl, LineString(cift(p))) for f, cl, lv, ad, p in A['seg'] if 'T' in f and 'U' not in f and len(p) >= 4]; TT = [t for t in TT if t[1].length > 1 and t[1].intersects(dom)]
ana = [i for i, t in enumerate(TT) if t[0] in CLS]; par = {i: i for i in ana}
def kok(a):
    while par[a] != a: a = par[a]
    return a
for a in ana:
    for b in ana:
        if b < a and TT[a][1].distance(TT[b][1]) < 1: par[kok(a)] = kok(b)
grup = collections.defaultdict(list); [grup[kok(a)].append(a) for a in ana]; KISA = set(); UZUN = []
for g in grup.values():
    b = unary_union([TT[i][1] for i in g]).bounds
    if max(b[2] - b[0], b[3] - b[1]) < 70: KISA |= set(g)      # kısa alt geçit: yol zeminde kesintisiz sürer (üstteki yolla düz kesişir); çıkarılırsa yol kopuk duruyordu
    else: UZUN.append(g)
# yolu yalnız yol tüneli keser: metro girişlerinin yaya alt geçitleri caddenin altından eğik geçerken caddeyi de kesiyordu
TUM = [(t[0] in CLS or t[0] == 'service', t[1].buffer(1.2), t[1]) for i, t in enumerate(TT) if i not in KISA and t[1].length > 6]; TB = np.array([b for _, b, _ in TUM], dtype=object); TE = [e for _, _, e in TUM]; tt = shapely.STRtree(TB); TBY = np.array([b for y, b, _ in TUM if y], dtype=object); TEY = [e for y, _, e in TUM if y]; tty = shapely.STRtree(TBY); EKLE = []
RT = shapely.STRtree([l if l is not None else Point(1e7, 1e7) for l in LS])
for i in sorted(KISA):
    cl, l = TT[i]; c = [LS[j].buffer(1.2) for j in RT.query(l.buffer(1)) if LS[j] is not None and REC[j][2] < 3]; o = l.difference(unary_union(c)) if c else l
    for q in cizgiler(o, 1.5): EKLE.append((CLS[cl][0], int(round(CLS[cl][1] * 10)), np.array(q.coords))); n['alt gecit'] += q.length
def boyuna(l, tree, G, EK, mn):           # l'nin G alanlarıyla (eksenleri EK) boyuna örtüşen kısmı; yalnız kesişip geçenler sayılmaz
    c = tree.query(l, predicate='intersects')
    if not len(c): return None
    M = [EK[k] for k in c]; p = []
    for q in cizgiler(l.intersection(unary_union(list(G[c])))):
        if q.length <= mn: continue
        # dar açıyla kesişen, boyuna değildir: parçanın çeyrek noktaları eksenden uzaktır (yolun altından eğik geçen tünel yolda çentik açıyordu)
        if max(min(m.distance(q.interpolate(t, normalized=True)) for m in M) for t in (0.25, 0.5, 0.75)) < (0.3 if q.length < 30 else 0.9): p.append(q)
    return unary_union(p) if p else None
for i in range(len(REC)):
    if not al(i): continue
    q = []; d = False
    for l in al(i):
        t = boyuna(l, tt, TB, TE, 6) if REC[i][2] == 3 else boyuna(l, tty, TBY, TEY, 6)
        if t is None: q.append(l)
        else: d = True; n['tunel'] += t.length; q += cizgiler(l.difference(t.buffer(0.05)), 2.0)
    if d: simdi[i] = q
NREC = len(REC)
for c, w, P in EKLE:
    k = '%d_%d' % (math.floor((P[:, 0].mean() - X0) / REG), math.floor((P[:, 1].mean() - Z0) / REG)); REC.append([k, b'', c, w, P]); LS.append(hat(P)); simdi[len(REC) - 1] = [LS[-1]]
SIRA = sorted(range(len(REC)), key=lambda i: (REC[i][1] or REC[i][4].tobytes(), REC[i][0]))
# ---------- 3) elle modellenen köprüler ----------
EL = json.load(open(HERE + '/kopru_el.json')); 
for e in EL:
    g = Polygon(e['p']) if len(e['p']) > 2 else LineString(e['p']).buffer(e['yari'], cap_style='flat'); g = g.buffer(0); shapely.prepare(g)
    for i in range(len(REC)):
        if REC[i][2] not in e['sinif'] or not al(i): continue
        q = []; d = False
        for l in al(i):
            if not g.intersects(l): q.append(l); continue
            t = [p for p in cizgiler(l.intersection(g)) if p.length > e.get('en', 4)]
            if not t: q.append(l); continue
            d = True; n['el'] += sum(p.length for p in t); q += cizgiler(l.difference(unary_union(t).buffer(0.05)), 2.0)
        if d: simdi[i] = q
# ---------- 4) üst yollar: çizge ----------
SBR = [(LineString(cift(p)), cl, max(1, lv), ad) for f, cl, lv, ad, p in A['seg'] if 'B' in f and 'U' not in f and len(p) >= 4]; SBR = [s for s in SBR if s[0].length > 2 and s[0].intersects(dom)] + [(l, 'trunk', kat, None) for l, kat in UZT]
YAYA = ('footway', 'steps', 'pedestrian', 'path', 'cycleway')
BR = [s for s in SBR if s[1] not in YAYA]; BG = [s[0] for s in BR]; bt = shapely.STRtree(BG)
ilgi = unary_union([g.buffer(330) for g in BG]); shapely.prepare(ilgi)
KEY = lambda p: (int(round(p[0] / 0.08)), int(round(p[1] / 0.08)))
NODE = {}; XY = []; EDGE = []            # EDGE: [u, v, boy, sınıf, yarı genişlik, kayıt, köprü kodu]
def dugum(p):
    k = KEY(p)
    for a in (0, -1, 1):
        for b in (0, -1, 1):
            if (k[0] + a, k[1] + b) in NODE: return NODE[(k[0] + a, k[1] + b)]
    NODE[k] = len(XY); XY.append((float(p[0]), float(p[1]))); return NODE[k]
PL = []                                  # (kayıt, noktalar)
for i in SIRA:
    if REC[i][2] == 3: continue
    for l in al(i):
        if ilgi.intersects(l): PL.append((i, np.array(l.coords)))
# T birleşimleri: başkasının ortasına değen uç, o çizgiye köşe olarak eklenir
PLS = [LineString(p) for _, p in PL]; pt = shapely.STRtree(PLS); ek = collections.defaultdict(list); vs = {KEY(q) for _, p in PL for q in p}; vc = collections.Counter(KEY(q) for _, p in PL for q in p)
for a, (i, p) in enumerate(PL):
    for q in (p[0], p[-1]):
        if vc[KEY(q)] > 1: continue
        for b in pt.query(Point(q).buffer(0.8)):
            if b != a and PLS[b].distance(Point(q)) < 0.6: ek[b].append((PLS[b].project(Point(q)), tuple(q)))
ADIM = 8.0
for a, (i, p) in enumerate(PL):
    pts = [(0.0, tuple(p[0]))]; s = 0
    for q, r in zip(p, p[1:]): s += math.hypot(*(r - q)); pts.append((s, tuple(r)))
    for d, q in ek[a]:
        if all(abs(d - e) > 0.4 for e, _ in pts): pts.append((d, q))
    pts.sort(); full = [pts[0][1]]
    for (d0, q), (d1, r) in zip(pts, pts[1:]):
        m = max(1, math.ceil((d1 - d0) / ADIM)); full += [(q[0] + (r[0] - q[0]) * t / m, q[1] + (r[1] - q[1]) * t / m) for t in range(1, m)] + [r]
    ids = [dugum(q) for q in full]
    for u, v in zip(ids, ids[1:]):
        if u == v: continue
        x, z = (XY[u][0] + XY[v][0]) / 2, (XY[u][1] + XY[v][1]) / 2; m = Point(x, z); kod = 0; ux, uz = XY[v][0] - XY[u][0], XY[v][1] - XY[u][1]; L = math.hypot(ux, uz)
        for b in bt.query(m.buffer(1.0)):
            if BG[b].distance(m) < 0.8:
                t = BG[b].project(m); c0, c1 = BG[b].interpolate(max(0, t - 1)), BG[b].interpolate(t + 1); w = math.hypot(c1.x - c0.x, c1.y - c0.y) or 1
                if abs((c1.x - c0.x) * ux + (c1.y - c0.y) * uz) / w / L > 0.9: kod = max(kod, BR[b][2])
        EDGE.append([u, v, L, REC[i][2], REC[i][3] / 20, i, kod])
XY = np.array(XY); G = zemin(XY[:, 0], XY[:, 1]); NE = len(EDGE); U = np.array([e[0] for e in EDGE]); V = np.array([e[1] for e in EDGE]); LEN = np.array([e[2] for e in EDGE]); KL = np.array([e[3] for e in EDGE]); YG = np.array([e[4] for e in EDGE]); LV = np.array([e[6] for e in EDGE])
adj = collections.defaultdict(list)
for e in range(NE): adj[U[e]].append((V[e], e)); adj[V[e]].append((U[e], e))
S = deniz(); shapely.prepare(S); suda = shapely.contains_xy(S, XY[:, 0], XY[:, 1])
print(f'üst yol çizgesi: {len(XY)} düğüm, {NE} kenar, köprü kenarı {(LV > 0).sum()} ({LEN[LV > 0].sum()/1000:.1f} km)')
# köprü bileşenleri ve taban kotu: uç düğümler zeminde; arada uzunluğa göre doğrusal (vadiyi dümdüz geçer)
comp = -np.ones(len(XY), int); nc = 0; COMP = []
for s in range(len(XY)):
    if comp[s] >= 0 or not any(LV[e] > 0 for _, e in adj[s]): continue
    st = [s]; comp[s] = nc; L = [s]
    while st:
        a = st.pop()
        for b, e in adj[a]:
            if LV[e] > 0 and comp[b] < 0: comp[b] = nc; st.append(b); L.append(b)
    COMP.append(L); nc += 1
TAB = G.copy(); UC = [False] * len(XY); sabit = {}
for x, z, y, r in SAB['kot']:             # elle verilen kotlar (elle modellenen köprülerin uçları)
    for q in np.flatnonzero(np.hypot(XY[:, 0] - x, XY[:, 1] - z) < r):
        if any(KL[e] == 0 for _, e in adj[q]): sabit[int(q)] = y      # yalnız ana yol: viyadüğün altından geçen sokak da yukarı çekiliyordu
from scipy.sparse import lil_matrix
from scipy.sparse.linalg import spsolve
for L in COMP:
    uc = [a for a in L if a in sabit or any(LV[e] == 0 for _, e in adj[a])]
    if not uc: uc = [a for a in L if sum(1 for _, e in adj[a] if LV[e] > 0) == 1]
    if not uc: continue
    ix = {a: i for i, a in enumerate(L)}; M_ = lil_matrix((len(L), len(L))); rhs = np.zeros(len(L)); us = set(uc)
    for a in L:
        i = ix[a]
        if a in us: M_[i, i] = 1; rhs[i] = sabit.get(a, G[a]); UC[a] = True; continue
        for b, e in adj[a]:
            if LV[e] > 0: w = 1 / max(LEN[e], 0.1); M_[i, i] += w; M_[i, ix[b]] -= w
    TAB[L] = np.maximum(spsolve(M_.tocsr(), rhs), np.where(suda[L], 2.0, G[L]))
# uçlardan uzaklık (köprü boyunca) — uzun viyadükler arada yere inmesin
UZ = np.full(len(XY), 1e9)
def dijkstra(src, izin):
    d = dict(src); h = [(v, k) for k, v in src.items()]; heapq.heapify(h)
    while h:
        v, a = heapq.heappop(h)
        if v > d[a]: continue
        for b, e in adj[a]:
            if izin(e) and v + LEN[e] < d.get(b, 1e9): d[b] = v + LEN[e]; heapq.heappush(h, (d[b], b))
    return d
for a, v in dijkstra({a: 0.0 for a in range(len(XY)) if UC[a]}, lambda e: LV[e] > 0).items(): UZ[a] = v
BOY = np.zeros(nc)
for c, L in enumerate(COMP): BOY[c] = max((UZ[a] for a in L if UZ[a] < 1e8), default=0) * 2
# ---------- kesişmeler ----------
seg = shapely.linestrings(np.stack([XY[U], XY[V]], 1)); st = shapely.STRtree(seg); be = np.flatnonzero(LV > 0); KES = []
q = st.query(seg[be], predicate='crosses')
for a, f in zip(be[q[0]], q[1]):
    if LV[f] < LV[a] and len({U[a], V[a], U[f], V[f]}) == 4: p = seg[a].intersection(seg[f]); KES.append((int(a), int(f), p.x, p.y))
RAY = []                                 # yüzeydeki raylar (tünel ve köprü kesimleri dışında): üstlerinden 6,8 m'den geçilir
for c, ad, fl, lv, p in A['ray']:
    if c in ('unknown', 'monorail') or not ad and c == 'funicular': continue
    l = LineString(cift(p)); 
    if l.length < 5 or not l.intersects(dom): continue
    kap = [q for v, q in fl if any(t in v for t in ('is_tunnel', 'is_bridge', 'is_abandoned', 'is_under_construction', 'is_disused', 'is_covered'))]
    if any(q is None for q in kap): continue
    c0 = 0.0
    for a, b in sorted(kap) + [[1.0, 1.0]]:
        if a - c0 > 1e-6: RAY.append(shapely.ops.substring(l, c0, a, normalized=True))
        c0 = max(c0, b)
RAY = [r for r in RAY if r.geom_type == 'LineString']; rt = shapely.STRtree(RAY); q = rt.query(seg[be], predicate='crosses'); RK = [(int(a), RAY[r].intersection(seg[a])) for a, r in zip(be[q[0]], q[1])]
RK = [(a, p.x, p.y) for a, g in RK for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Point']
# ---------- kaldırma payı (lift) ----------
EGIM = np.where(KL == 0, 0.055, np.where(KL == 1, 0.075, 0.095)); LIFT = np.zeros(len(XY))
def yay(baslangic):                       # yükseltiyi yol ağında eğimle azaltarak yayar
    d = {}; h = []
    for a, v in baslangic.items():
        if v > 0.05: d[a] = v; h.append((-v, a))
    heapq.heapify(h)
    while h:
        v, a = heapq.heappop(h); v = -v
        if v < d[a] - 1e-9: continue
        for b, e in adj[a]:
            w = v - (EGIM[e] if v < 8 or KL[e] == 0 or LV[e] > 0 else 0.35) * LEN[e] - max(0.0, TAB[b] - TAB[a]) * (LV[e] == 0)
            if w > d.get(b, 0.05) + 1e-9: d[b] = w; heapq.heappush(h, (-w, b))
    return d
def ara(e, x, z, Y): t = math.hypot(x - XY[U[e], 0], z - XY[U[e], 1]) / LEN[e]; return Y[U[e]] * (1 - t) + Y[V[e]] * t
for tur in range(4):
    Y = TAB + LIFT; bas = {}
    def iste(a, v):
        if v > bas.get(a, 0): bas[a] = v
    for a, v in sabit.items(): iste(a, v - G[a] if comp[a] < 0 else v - TAB[a])
    for a, f, x, z in KES:
        gerek = ara(f, x, z, Y) + (6.1 if KL[f] < 2 else 5.0) - ara(a, x, z, TAB); ax, az = XY[V[a]] - XY[U[a]]; bx, bz = XY[V[f]] - XY[U[f]]; sn = abs(ax * bz - az * bx) / LEN[a] / LEN[f]; duz = min(30, (YG[f] + YG[a] * 0.6 + 1.5) / max(sn, 0.25))
        for b, u in dijkstra({U[a]: math.hypot(x - XY[U[a], 0], z - XY[U[a], 1]), V[a]: math.hypot(x - XY[V[a], 0], z - XY[V[a], 1])}, lambda e: False).items(): iste(b, gerek - EGIM[a] * max(0, u - duz))
        for u0, w0 in ((U[a], V[a]), (V[a], U[a])):        # yolun genişliği boyunca düz kal
            d = math.hypot(x - XY[u0, 0], z - XY[u0, 1]); g = w0; c = u0
            while d < duz + 8:
                iste(c, gerek - EGIM[a] * max(0, d - duz)); nx = [(b, e) for b, e in adj[c] if b != g and LV[e] > 0]
                if len(nx) != 1: break
                g, (c, e) = c, nx[0]; d += LEN[e]
    for a, x, z in RK:
        for b in (U[a], V[a]): iste(b, zemin(x, z) + 7.0 - TAB[b])
    for c, L in enumerate(COMP):          # uzun viyadük: uçlardan 90 m sonra en az 5,5 m yukarıda
        if BOY[c] < 150: continue
        for a in L:
            if UZ[a] < 1e8: iste(a, min(5.5, 0.06 * UZ[a]) - (TAB[a] - G[a]))
    for a, v, r in [(a, v, r) for x, z, v, r in SAB.get('kaldir', []) for a in np.flatnonzero(np.hypot(XY[:, 0] - x, XY[:, 1] - z) < r)]: iste(a, v)
    y2 = np.zeros(len(XY)); [y2.__setitem__(a, v) for a, v in yay(bas).items()]
    if np.abs(y2 - LIFT).max() < 0.05: LIFT = y2; break
    LIFT = y2
for a, v in sabit.items(): LIFT[a] = v - (TAB[a] if comp[a] >= 0 else G[a])
# köşeleri yumuşat (kotu düşürmeden en çok 0,25 m)
A0 = LIFT.copy(); P0 = TAB + LIFT
for _ in range(10):
    Y = TAB + LIFT; o = np.zeros(len(XY)); w = np.zeros(len(XY)); k = 1 / np.maximum(LEN, 1); np.add.at(o, U, Y[V] * k); np.add.at(w, U, k); np.add.at(o, V, Y[U] * k); np.add.at(w, V, k)
    m = (LIFT > 0.05) & (w > 0); y = Y.copy(); y[m] = 0.5 * Y[m] + 0.5 * o[m] / w[m]; y = np.maximum(y, P0 - 0.25)
    for a in sabit: y[a] = sabit[a]
    LIFT = np.where(m, np.maximum(0, y - TAB), LIFT)
# boşta biten ara sokak havada kalmasın: son kavşaktan uca doğru zemine iner
DER = np.zeros(len(XY), int); np.add.at(DER, U, 1); np.add.at(DER, V, 1)
for a0_ in np.flatnonzero((DER == 1) & (LIFT > 0.2)):
    if comp[a0_] >= 0 or a0_ in sabit or not (X0 + 12 < XY[a0_, 0] < X1 - 12 and TZ0 + 12 < XY[a0_, 1] < Z1 - 12): continue
    z_ = [(int(a0_), 0.0)]; on = -1; t_ = 0.0
    while True:
        k_ = [(b, e) for b, e in adj[z_[-1][0]] if e != on]
        if len(k_) != 1: break
        b, on = k_[0]; t_ += LEN[on]; z_.append((int(b), t_))
        if DER[b] != 2 or comp[b] >= 0: break
    for a, u in z_[:-1]: LIFT[a] = min(LIFT[a], LIFT[z_[-1][0]] * u / t_)
Y = TAB + LIFT
UST = (LIFT[U] > 0.12) | (LIFT[V] > 0.12) | ((LV > 0) & ((Y[U] - G[U] > 0.6) | (Y[V] - G[V] > 0.6)) ); UST |= (LV > 0) & (suda[U] | suda[V])
print(f'yerden kalkan yol: {LEN[UST].sum()/1000:.1f} km (köprü {LEN[UST & (LV > 0)].sum()/1000:.1f} km), en yüksek {np.max((Y-np.maximum(G,0))[np.unique(np.r_[U[UST],V[UST]])]):.1f} m; kesişme {len(KES)}, ray {len(RK)}')
# ---------- parçalar: kaldırılan yol dizileri ----------
sira = collections.defaultdict(list)     # kayıt -> kenarlar (dosyadaki sırayla)
for e in range(NE): sira[EDGE[e][5]].append(e)
B2 = shapely.STRtree(seg); YOL = []      # YOL: dict(c, w, n: düğümler, b: kenar başına bayrak)
yan = np.stack([-(XY[V, 1] - XY[U, 1]), XY[V, 0] - XY[U, 0]], 1) / LEN[:, None]
alt = collections.defaultdict(list)      # köprünün altından geçen yollar (ayaklar bunların üstüne basmasın)
for a, f, x, z in KES: alt[a].append(f)
def komsu(px, pz, e, y):                 # (px,pz) noktasında aynı kotta başka bir yol yüzeyi var mı
    for f in B2.query(Point(px, pz).buffer(16)):
        if f == e or EDGE[f][5] == EDGE[e][5]: continue
        ux, uz = XY[V[f]] - XY[U[f]]; t = ((px - XY[U[f], 0]) * ux + (pz - XY[U[f], 1]) * uz) / LEN[f] ** 2
        if not -0.05 <= t <= 1.05: continue
        d = abs((px - XY[U[f], 0]) * yan[f, 0] + (pz - XY[U[f], 1]) * yan[f, 1])
        if d < YG[f] - 0.25 and abs((Y[U[f]] if UST[f] else G[U[f]]) * (1 - t) + (Y[V[f]] if UST[f] else G[V[f]]) * t - y) < 1.7: return True
    return False
BAY = np.zeros(NE, int); caprazalt = set(int(a) for a, f, x, z in KES)
q = B2.query(seg[UST], predicate='crosses'); ue = np.flatnonzero(UST)
for a, f in zip(ue[q[0]], q[1]):          # rampa (köprü sayılmayan kaldırılmış yol) altından geçen bağlantısız yol: orası açık bırakılır
    if not UST[f] and len({U[a], V[a], U[f], V[f]}) == 4 and Y[U[a]] - G[U[a]] > 4.2: caprazalt.add(int(a))
for e in ue:
    m = (XY[U[e]] + XY[V[e]]) / 2; y = (Y[U[e]] + Y[V[e]]) / 2; b = 0; ac = y - float(zemin(*m)); 
    if (LV[e] > 0 and ac > 1.6) or ac > 6.8 or int(e) in caprazalt or suda[U[e]] or suda[V[e]]: b |= 4
    for bit, sg in ((1, 1), (2, -1)):
        px, pz = m + yan[e] * sg * (YG[e] + 0.2)
        if y - float(zemin(px, pz)) > 0.7 and not komsu(px, pz, e, y): b |= bit
    BAY[e] = b
AYAK = []
def yol_uzerinde(x, z, dx, dz, hw, y, e0):   # ayağın iki ucu ve ortası alttaki bir yola denk geliyor mu
    for t in (-0.8, -0.4, 0, 0.4, 0.8):
        px, pz = x - dz * hw * t, z + dx * hw * t
        for f in B2.query(Point(px, pz).buffer(13)):
            if EDGE[f][5] == EDGE[e0][5]: continue
            yf = (Y[U[f]] + Y[V[f]]) / 2 if UST[f] else (G[U[f]] + G[V[f]]) / 2
            if yf < y - 2.5 and seg[f].distance(Point(px, pz)) < YG[f] + 1.0: return True
    return False
for i in SIRA:
    if i not in sira: continue
    L = sira[i]; k = 0; cum = 12.0
    while k < len(L):
        if not UST[L[k]]: k += 1; cum = 12.0; continue
        j = k; nd = [U[L[k]]]; by = []
        while j < len(L) and UST[L[j]] and U[L[j]] == nd[-1]:
            e = L[j]; nd.append(V[e]); by.append(int(BAY[e]))
            if BAY[e] & 4:                # ayaklar
                ar = 44 if min(Y[U[e]] - G[U[e]], Y[V[e]] - G[V[e]]) > 15 or suda[U[e]] else 27; cum += LEN[e]
                if cum >= ar:
                    m = (XY[U[e]] + XY[V[e]]) / 2; y = (Y[U[e]] + Y[V[e]]) / 2; dx, dz = (XY[V[e]] - XY[U[e]]) / LEN[e]; tab_ = -3.0 if S.contains(Point(*m)) else float(zemin(*m)) - 1
                    if y - tab_ > 4.0 and not yol_uzerinde(m[0], m[1], dx, dz, YG[e], y, e): AYAK.append((m[0], m[1], y, tab_, dx, dz, YG[e] * 0.72)); cum = 0.0
            else: cum = 12.0
            j += 1
        YOL.append(dict(c=REC[i][2], w=REC[i][3], n=nd, b=by)); k = j
print(f'üst yol dizisi {len(YOL)}, ayak {len(AYAK)}')
# ---------- 5) yaya üst geçitleri ----------
YB = [(s[0], s[1]) for s in SBR if s[1] in YAYA]; par = list(range(len(YB)))
def kk(a):
    while par[a] != a: a = par[a]
    return a
for a in range(len(YB)):
    for b in range(a):
        if YB[a][0].distance(YB[b][0]) < 0.6: par[kk(a)] = kk(b)
g2 = collections.defaultdict(list); [g2[kk(i)].append(i) for i in range(len(YB))]; YAYAK = []; YYOL = []
BB = shapely.STRtree([Polygon(b['P']) for k in meta['regions'] for b in bina_oku(k)]); BP = BB.geometries; ELG = unary_union([Polygon(e['p']) if len(e['p']) > 2 else LineString(e['p']).buffer(e['yari']) for e in EL])
for g in g2.values():
    U_ = unary_union([YB[i][0] for i in g]); U_ = shapely.ops.linemerge(U_) if U_.geom_type == 'MultiLineString' else U_; L = cizgiler(U_)
    if U_.length < 9 or U_.intersection(ELG).length > U_.length * 0.4: continue
    y = -9.0; sayi = 0
    for l in L:
        for f in B2.query(l, predicate='intersects'):
            if KL[f] > 1 and YG[f] < 2: continue
            p = l.intersection(seg[f]); 
            if p.is_empty: continue
            p = p.centroid; t = math.hypot(p.x - XY[U[f], 0], p.y - XY[U[f], 1]) / LEN[f]; yf = (Y[U[f]] * (1 - t) + Y[V[f]] * t) if UST[f] else float(zemin(p.x, p.y))
            y = max(y, yf + 5.6); sayi += 1
        for r in rt.query(l, predicate='crosses'): p = l.intersection(RAY[r]).centroid; y = max(y, float(zemin(p.x, p.y)) + 6.6); sayi += 1
    if sayi == 0: continue                # yol ya da ray geçmiyorsa (park içi küçük köprü) zeminde kalır
    if y - min(float(zemin(*q)) for l in L for q in l.coords) > 14: continue
    YYOL += L
    for l in L: YAYAK.append(dict(p=[(round(x, 1), round(z, 1)) for x, z in l.simplify(0.4).coords], y=round(y, 1)))
    for l in L:                           # ayaklar: uçlarda ve 17 m'de bir; yolun üstüne basmaz
        m_ = max(1, round(l.length / 17))
        for t in range(m_ + 1):
            for kay in (0, 3, -3, 6, -6):
                d_ = min(l.length - 0.6, max(0.6, l.length * t / m_ + kay)); p = l.interpolate(d_); zg = float(zemin(p.x, p.y))
                if y - zg < 2.5: break
                if any(seg[f].distance(p) < YG[f] + 0.6 for f in B2.query(p.buffer(12)) if YG[f] > 2) or any(BP[k].contains(p) for k in BB.query(p)): continue
                r = l.interpolate(min(l.length, d_ + 0.5)); q = l.interpolate(max(0, d_ - 0.5)); w_ = math.hypot(r.x - q.x, r.y - q.y) or 1; AYAK.append((p.x, p.y, y + 0.65, zg - 1, (r.x - q.x) / w_, (r.y - q.y) / w_, 0.75)); break
    # merdivenler: boşta kalan uçlardan dışa doğru, bina / yol yoksa; olmazsa yana kırılır
    uc = collections.Counter((round(q[0], 1), round(q[1], 1)) for l in L for q in (l.coords[0], l.coords[-1]))
    for l in L:
        for q, r in ((l.coords[0], l.coords[1]), (l.coords[-1], l.coords[-2])):
            if uc[(round(q[0], 1), round(q[1], 1))] > 1: continue
            dy = y - float(zemin(*q)); 
            if dy < 1.0: continue
            dx, dz = q[0] - r[0], q[1] - r[1]; m = math.hypot(dx, dz) or 1; dx, dz = dx / m, dz / m; best = None
            for hx, hz, ceza in ((-dz, dx, 0), (dz, -dx, 0), (dx, dz, 2)):
                run = dy / 0.52; a = (q[0] + hx * 1.3, q[1] + hz * 1.3); b = (q[0] + hx * (run + 1.3), q[1] + hz * (run + 1.3)); s_ = LineString([a, b]).buffer(1.2); 
                p_ = ceza + sum(BP[k].intersection(s_).area for k in BB.query(s_)) * 2 + sum(3 for f in B2.query(s_, predicate='intersects') if YG[f] > 2) + (60 if S.intersects(s_) else 0)
                if best is None or p_ < best[0]: best = (p_, a, b)
            if best[0] < 40: YAYAK.append(dict(p=[[round(v, 1) for v in best[1]], [round(v, 1) for v in best[2]]], y=round(y, 1), y1=round(float(zemin(*best[2])) + 0.1, 1)))
YA = np.array([l.buffer(1.4) for l in YYOL], dtype=object) if YYOL else np.array([], dtype=object)
if len(YA):
    yt = shapely.STRtree(YA)
    for i in range(len(REC)):
        if REC[i][2] != 3 or not al(i): continue
        q_ = []; d_ = False
        for l in al(i):
            t = boyuna(l, yt, YA, YYOL, 5)
            if t is None: q_.append(l)
            else: d_ = True; q_ += cizgiler(l.difference(t.buffer(0.05)), 2.0)
        if d_: simdi[i] = q_
print(f'yaya üst geçidi parçası {len(YAYAK)}')
# ---------- 6) bina içinden geçen servis yolu, patika ve yaya sokakları ----------
for i in range(len(REC)):
    if REC[i][2] < 1 or (REC[i][2] == 1 and REC[i][3] > 47) or not al(i): continue
    q_ = []; d_ = False
    for l in al(i):
        c = BB.query(l, predicate='intersects'); ic = [l.intersection(BP[k].buffer(-0.4)) for k in c]; ic = [t for g_ in ic for t in cizgiler(g_, 2.5)]
        if not ic: q_.append(l); continue
        d_ = True; n['bina ici'] += sum(t.length for t in ic); q_ += cizgiler(l.difference(unary_union(ic).buffer(0.05)), 4.0)
    if d_: simdi[i] = q_
# ---------- tünel ağzı rampaları ----------
RANK = {i: r for r, i in enumerate(SIRA)}; RAMPA = []; son = []; AGIZ = collections.defaultdict(list)
for i in SIRA:
    if REC[i][2] > 1: continue
    for l in al(i): u_ = min(6.0, l.length / 2); son += [(i, l.coords[0], l.interpolate(u_).coords[0]), (i, l.coords[-1], l.interpolate(l.length - u_).coords[0])]
st_ = shapely.STRtree([Point(t[1]) for t in son]); YOLC = [l for i in SIRA if REC[i][2] < 3 for l in al(i)]; YOLW = [REC[i][3] / 20 for i in SIRA if REC[i][2] < 3 for l in al(i)]; yct = shapely.STRtree(YOLC)
for g in UZUN:
    ks = collections.Counter(KEY(q) for i in g for q in (TT[i][1].coords[0], TT[i][1].coords[-1]))
    for i in g:
        c = list(TT[i][1].coords)
        for q, r in ((c[0], c[1]), (c[-1], c[-2])):
            if ks[KEY(q)] > 1 or not dom.contains(Point(q)): continue
            y = sorted((round(math.dist(son[t][1], q), 2), RANK[son[t][0]], son[t]) for t in st_.query(Point(q), predicate='dwithin', distance=1.7))
            if not y: continue
            j, e, e2 = y[0][2]; dx, dz = e2[0] - e[0], e2[1] - e[1]; m = math.hypot(dx, dz) or 1; dx /= m; dz /= m; w_ = REC[j][3] / 20; by = sum(bit for bit, sg in ((1, 1), (2, -1)) if not any(YOLC[t].distance(Point(e[0] + dx * u_ - dz * sg * (w_ + 1.2), e[1] + dz * u_ + dx * sg * (w_ + 1.2))) < YOLW[t] for u_ in (6, 16) for t in yct.query(Point(e[0] + dx * u_ - dz * sg * (w_ + 1.2), e[1] + dz * u_ + dx * sg * (w_ + 1.2)), predicate='dwithin', distance=8)))      # yan duvar yalnız bitişikte başka şerit yoksa
            RAMPA.append((round(e[0], 1), round(e[1], 1), round(dx, 3), round(dz, 3), w_, by)); AGIZ[j].append(e)
print(f'tünel ağzı {len(RAMPA)}')
# ---------- çıktı ----------
kes = collections.defaultdict(list)      # kaldırılan kenarlar kaydın zemin parçasından çıkar
for i in SIRA:
    if i not in sira or not any(UST[e] for e in sira[i]): continue
    q_ = []; cur = None
    for e in sira[i]:
        if UST[e]: cur = None; continue
        if cur is None or cur[-1] != U[e]: cur = [U[e]]; q_.append(cur)
        cur.append(V[e])
    simdi[i] = [hat(XY[c]) for c in q_]; simdi[i] = [l for l in simdi[i] if l is not None]
for i, E_ in AGIZ.items():                 # ağızdaki son 24,6 m'yi ağzın kendisi çizer (kararan yüzey); yol şeridi oradan başlar
    q_ = []
    for l in al(i):
        a = 24.6 if any(math.dist(l.coords[0], e) < 0.3 for e in E_) else 0; b = 24.6 if any(math.dist(l.coords[-1], e) < 0.3 for e in E_) else 0
        q_.append(shapely.ops.substring(l, a, l.length - b) if a + b and l.length > a + b + 4 else l)
    simdi[i] = q_
yeni = collections.defaultdict(lambda: dict(eski=[], yeni=[]))
rng = {k: (X0 + int(k.split('_')[0]) * REG - 1000, Z0 + int(k.split('_')[1]) * REG - 1000) for k in meta['roadRegions']}
def bayt(k, c, w, P):
    bx, bz = rng[k]; q = np.clip(np.round((np.asarray(P) - [bx, bz]) / 0.08), 0, 65535).astype('<u2'); q = q[np.r_[True, np.any(np.diff(q.astype(int), axis=0) != 0, axis=1)]]
    if len(q) < 2: return []
    return [struct.pack('<BBB', c, w, len(q[a:a + 200])) + q[a:a + 200].tobytes() for a in range(0, len(q) - 1, 199)]
for i in SIRA:
    if i not in simdi: continue
    k, b, c, w, P = REC[i]
    if b: yeni[k]['eski'].append(b)
    for l in simdi[i]:
        mn = 5 if c == 3 else 1.5
        if l.length < mn: continue
        P = np.array(l.simplify(0.05).coords); x, z = P.mean(0); k2 = k
        yeni[k2]['yeni'] += bayt(k2, c, w, P)
dg = 0; TOP = collections.Counter()
for k in meta['roadRegions']:
    L = [r[1] for r in REC if r[0] == k and r[1]]; c = collections.Counter(yeni[k]['eski']) if k in yeni else {}; o = []
    for b in L:
        if c and c[b] > 0: c[b] -= 1
        else: o.append(b)
    if k in yeni: o += yeni[k]['yeni']
    dg += yaz(f'r_{k}.bin', struct.pack('<I', len(o)) + b''.join(o)); TOP['kayit'] += len(o)
js = json.dumps({k: {a: [base64.b64encode(b).decode() for b in v[a]] for a in ('eski', 'yeni')} for k, v in sorted(yeni.items())}, separators=(',', ':')).encode()
if not os.path.exists(ESKI) or lzma.open(ESKI).read() != js: open(ESKI, 'wb').write(lzma.compress(js, preset=9)); dg += 1
# ust.bin: [dizi, ayak, yaya, rampa sayıları] · dizi: sınıf, genişlik, nokta sayısı, (x, z, y) 0,2 / 0,21 / 0,02 m + kenar bayrakları
q3 = lambda x, z, y: struct.pack('<HHH', int(round((x - X0) / 0.2)), int(round((z - TZ0) / 0.21)), int(round((max(-9, y) + 10) / 0.02)))
o = [struct.pack('<IIII', len(YOL), len(AYAK), len(YAYAK), len(RAMPA))]
for r in YOL:
    # doğrusal giden ara düğümler atılır (bayrağı aynıysa)
    nd, by = [r['n'][0]], []; 
    for t in range(1, len(r['n'])):
        a, b_ = nd[-1], r['n'][t]; son_ = t == len(r['n']) - 1
        if not son_ and r['b'][t] == r['b'][t - 1]:
            c_ = r['n'][t + 1]; Lx = math.hypot(*(XY[c_] - XY[a])); s_ = math.hypot(*(XY[b_] - XY[a])); cr = abs((XY[c_, 0] - XY[a, 0]) * (XY[b_, 1] - XY[a, 1]) - (XY[c_, 1] - XY[a, 1]) * (XY[b_, 0] - XY[a, 0])) / max(Lx, 0.1)
            solid = not r['b'][t] & 4
            if Lx < (26 if not solid else 17) and cr < 0.12 and abs(Y[a] + (Y[c_] - Y[a]) * s_ / max(Lx, 0.1) - Y[b_]) < 0.06: continue
        nd.append(b_); by.append(r['b'][t - 1])
    TOP['nokta'] += len(nd)
    for a in range(0, len(nd) - 1, 250):
        m = nd[a:a + 251]
        if a: o[0] = struct.pack('<IIII', struct.unpack('<IIII', o[0])[0] + 1, *struct.unpack('<IIII', o[0])[1:])
        o.append(struct.pack('<BBB', r['c'], r['w'], len(m)) + b''.join(q3(XY[t, 0], XY[t, 1], Y[t]) for t in m) + bytes(by[a:a + 250][:len(m) - 1]))
for x, z, y, t, dx, dz, hw in AYAK: o.append(q3(x, z, y) + struct.pack('<HbbB', int(round((t + 10) / 0.02)), int(round(dx * 100)), int(round(dz * 100)), int(round(hw * 20))))
for r in YAYAK: o.append(struct.pack('<BB', len(r['p']), 1 if 'y1' in r else 0) + b''.join(q3(x, z, r['y'] if not ('y1' in r and t) else r['y1']) for t, (x, z) in enumerate(r['p'])))
for x, z, dx, dz, w, by in RAMPA: o.append(q3(x, z, by) + struct.pack('<bbB', int(round(dx * 100)), int(round(dz * 100)), int(round(w * 20))))
dg += yaz('ust.bin', b''.join(o))
print('çıkarılan / eklenen (m):', {k: round(v) for k, v in n.items()}, dict(TOP), 'ust.bin %d KB' % (os.path.getsize(D + '/ust.bin') // 1024), 'değişen dosya', dg)
if os.environ.get('UST_PKL'):
    import pickle; pickle.dump(dict(XY=XY, G=G, Y=Y, EDGE=EDGE, UST=UST, LV=LV, KES=KES, comp=comp, TAB=TAB, LIFT=LIFT, suda=suda, YOL=YOL, AYAK=AYAK, YAYAK=YAYAK, RAMPA=RAMPA), open(os.environ['UST_PKL'], 'wb'))
