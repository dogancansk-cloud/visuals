#!/usr/bin/env python3
# Sıradan binaların temizliği — yinelenebilir (ikinci çalıştırmada dosyalar değişmez). Sıra: kiyi_patch → foto_patch → yol_patch → bina_patch → yol_patch.
#   1) bina_liste.json: elle bakılıp yanlış olduğu görülen yapılar (yolun üstündeki istasyon örtüleri, 30 m'lik "iskele"ler, su deposu sanılan apartmanlar …) kaldırılır ya da boyu düzeltilir.
#   2) Tek başına duran küçük kulübeler (büfe, bekçi kulübesi, trafo): yükseklik verisi güvenilmez; iki üç katlı kule gibi durmasın diye boyları taban alanına göre sınırlanır.
#   3) İnce uzun, komşusu olmayan küçük kutular aynı ölçüyle alçaltılır.
#   4) Ana yol ve cadde ekseninin içinden geçtiği ya da ana yol şeridine beşte birden çok taşan binaların yolu kapatan kısmı kesilir (yolda kalan küçük yapılar kalkar).
#   5) Yükseltilmiş yolların (ust.bin) tabliyesini delen binalar: tabliye altına sığıyorsa alçaltılır, yoksa yolun geçtiği kısım kesilir.
# Değişen kayıtların aslı bina_eski.json.xz içinde durur; araç her çalışmada önce onları geri koyar. Önceki araçlar (kiyi_patch, foto_patch) yeniden çalışacaksa önce:  python3 bina_patch.py --geri
import base64, collections, json, lzma, math, os, struct, sys, numpy as np, shapely
from shapely.geometry import LineString, Polygon, Point
from shapely.ops import unary_union
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
ESKI = HERE + '/bina_eski.json.xz'
def geri():                                # kayıtların aslını geri koyar; dönen: bölge -> kayıt listesi
    old = json.loads(lzma.open(ESKI).read()) if os.path.exists(ESKI) else {}; R = {}
    for k in meta['regions']:
        L = [b['ham'] for b in bina_oku(k)]
        if k in old:
            c = collections.Counter(base64.b64decode(b) for b in old[k]['yeni']); o = []
            for b in reversed(L):
                if c[b] > 0: c[b] -= 1
                else: o.append(b)
            if +c: raise SystemExit(f'{k}: bina_patch çıktısı sonradan değişmiş ({sum((+c).values())} kayıt); önce --geri çalıştırılmalıydı')
            L = o[::-1] + [base64.b64decode(b) for b in old[k]['eski']]
        R[k] = L
    return R
def dosya(L): return struct.pack('<I', len(L)) + b''.join(L)
R = geri()
if '--geri' in sys.argv:
    n = sum(yaz(f'b_{k}.bin', dosya(L)) for k, L in R.items())
    if os.path.exists(ESKI): os.remove(ESKI)
    print('asılları geri kondu, değişen dosya', n); raise SystemExit
# ---------- kayıtlar ----------
REC = []                                   # [bölge, ham bayt, çokgen, yükseklik, taban, bayrak, duvar, çatı]
for k, L in R.items():
    rx, rz = bolge(k); bx, bz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    for b in L:
        nv, fl, w, r, h, y = struct.unpack_from('<BBBBHh', b, 0); P = np.frombuffer(b, '<u2', nv * 2, 8).reshape(-1, 2) * 0.04 + [bx, bz]; REC.append([k, b, Polygon(P), h / 10, y / 10, fl, w, r])
PG = np.array([r[2] if r[2].is_valid else r[2].buffer(0) for r in REC], dtype=object); A = shapely.area(PG); H = np.array([r[3] for r in REC]); B0 = np.array([r[4] for r in REC]); C = shapely.centroid(PG); CX, CZ = shapely.get_x(C), shapely.get_y(C); tr = shapely.STRtree(PG)
yeni = {}; say = collections.Counter()      # yeni: sıra -> [(çokgen, yükseklik, {alan: değer})] ; boş liste = kaldırıldı
# ---------- 1) elle liste ----------
LI = json.load(open(HERE + '/bina_liste.json')); elle = set()
def bul(x, z, r=3.0):
    d = np.hypot(CX - x, CZ - z); i = int(d.argmin())
    if d[i] > r: print('   listede olup bulunamayan bina:', x, z, 'en yakın %.1f m' % d[i]); return None
    return i
for e in LI['sil']:
    i = bul(*e[:2])
    if i is not None: yeni[i] = []; elle.add(i); say['elle kaldirilan'] += 1
for e in LI['kot']:
    i = bul(*e[:2])
    if i is not None: yeni[i] = [(PG[i], float(e[2]), e[4] if len(e) > 4 else {})]; elle.add(i); say['elle boyu duzeltilen'] += 1
for e in LI.get('koru', []):
    i = bul(*e[:2])
    if i is not None: elle.add(i)
# ---------- 2-3) kulübeler, ince uzun kutular ----------
q = tr.query(PG, predicate='dwithin', distance=1.5); q = q[:, q[0] != q[1]]; kom = np.zeros(len(PG), bool); kom[q[0]] = True; es = np.zeros(len(PG)); np.maximum.at(es, q[0], (H + B0)[q[1]])       # es: komşularının en yüksek çatı kotu
sinir = np.interp(A, [0, 15, 25, 36, 45, 60], [2.8, 3.1, 3.4, 4.6, 6.4, 9.5])
for i in np.flatnonzero(~kom & (A < 60) & (H > sinir + 0.3)):
    if i not in elle: yeni[int(i)] = [(PG[i], round(float(sinir[i]), 1), {})]; say['kulube'] += 1
for i in np.flatnonzero((A < 70) & (H > 14) & (H > 3.0 * np.sqrt(np.maximum(A, 1))) & (es < B0 + 0.6 * H)):
    if i not in elle and i not in yeni: yeni[int(i)] = [(PG[i], round(float(2.0 * math.sqrt(A[i])), 1), {})]; say['ince uzun'] += 1
# ---------- 4) yol üstündeki binalar ----------
YOL = [(c, w / 20, LineString(P)) for k in meta['roadRegions'] for c, w, P in yol_oku(k) if c < 2 and len(P) > 1]; YL = np.array([l for _, _, l in YOL], dtype=object); kes = collections.defaultdict(list)
q = tr.query(YL, predicate='intersects')
for a, i in zip(*q):
    c, w, l = YOL[a]
    if c == 1 and w < 2.4: continue          # yaya sokağı / geçit: bina değil yol kesilir (yol_patch)
    if l.intersection(PG[i]).length > 2: kes[int(i)].append(l.buffer(w + (0.8 if c == 0 else 0.4), cap_style='flat', join_style='mitre', mitre_limit=2))
ana = collections.defaultdict(list); SR = np.array([l.buffer(w, cap_style='flat', join_style='mitre', mitre_limit=2) for c, w, l in YOL if c == 0], dtype=object); q = tr.query(SR, predicate='intersects'); [ana[int(i)].append(SR[a]) for a, i in zip(*q)]
for i, G in ana.items():
    if shapely.area(PG[i].intersection(unary_union(G))) > 0.2 * A[i]: kes[i] += G
def kirp(i, G, h):
    g = PG[i].difference(unary_union(G)).buffer(-0.6, join_style='mitre').buffer(0.6, join_style='mitre').simplify(0.25); P = [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon' and p.area > 24]
    if sum(p.area for p in P) < 0.35 * A[i]: return []
    return [(Polygon(p.exterior), h, {}) for p in P]
for i, G in kes.items():
    if i in elle: continue
    h = yeni[i][0][1] if yeni.get(i) else H[i]; yeni[i] = kirp(i, G, h); say['yol icin kirpilan' if yeni[i] else 'yolda kaldirilan'] += 1
# ---------- 5) yükseltilmiş yollar ----------
d = open(D + '/ust.bin', 'rb').read(); n = struct.unpack_from('<I', d, 0)[0]; o = 16; UG = []; UY = []
for _ in range(n):
    c, w, m = struct.unpack_from('<BBB', d, o); o += 3; Q = np.frombuffer(d, '<u2', m * 3, o).reshape(-1, 3).astype(float); o += m * 6; fl = d[o:o + m - 1]; o += m - 1; X = np.column_stack([X0 + Q[:, 0] * 0.2, TZ0 + Q[:, 1] * 0.21, Q[:, 2] * 0.02 - 10])
    for t in range(m - 1):
        if np.hypot(*(X[t + 1, :2] - X[t, :2])) > 0.2: UG.append(LineString([X[t, :2], X[t + 1, :2]]).buffer(w / 20 + 0.5, cap_style='flat')); UY.append((min(X[t, 2], X[t + 1, 2]), fl[t] & 4))
UG = np.array(UG, dtype=object); q = tr.query(UG, predicate='intersects'); T = collections.defaultdict(list); [T[int(i)].append(int(a)) for a, i in zip(*q)]
for i, L in T.items():
    if i in elle or yeni.get(i) == []: continue
    h = yeni[i][0][1] if i in yeni else H[i]; top = B0[i] + h; Z = [a for a in L if UY[a][0] - 1.3 < top and PG[i].intersection(UG[a]).area > 0.8]
    if not Z: continue
    alt = min(UY[a][0] for a in Z) - 1.9 - B0[i]; pay = PG[i].intersection(unary_union(list(UG[Z]))).area / A[i]; pay_acik = all(UY[a][1] for a in Z)
    if pay > 0.45 and pay_acik and alt >= 3.2: yeni[i] = [(p, round(alt, 1), e) for p, _, e in (yeni.get(i) or [(PG[i], h, {})])]; say['tabliye altina alcaltilan'] += 1
    elif pay > 0.03:
        yeni[i] = kirp(i, list(UG[Z]) + kes.get(i, []), h); say['tabliye icin kirpilan' if yeni[i] else 'tabliye altinda kaldirilan'] += 1
# ---------- çıktı ----------
es_ = collections.defaultdict(lambda: dict(eski=[], yeni=[])); N = 0; at = collections.defaultdict(set)
for i in sorted(yeni, key=lambda i: REC[i][1]):
    k, b, _, _, y, fl, w, r = REC[i]; rx, rz = bolge(k); org = [X0 + rx * REG - 200, Z0 + rz * REG - 200]; at[k].add(i); es_[k]['eski'].append(b)
    for p, h, e in yeni[i]:
        if p is PG[i] and len(b) == 8 + (len(p.exterior.coords) - 1) * 4: q_ = b[8:]
        else: c = np.array(p.exterior.coords)[:-1]; q_ = np.clip(np.round((c - org) / 0.04), 0, 65535).astype('<u2').tobytes()
        f2 = (e.get('tip', fl & 7)) | (fl & 0x70) | (8 if p.area < 70 else 0) | (fl & 0x80); es_[k]['yeni'].append(struct.pack('<BBBBHh', len(q_) // 4, f2, e.get('duvar', w), e.get('cati', r), int(round(h * 10)), int(round(y * 10))) + q_)
dg = 0; t = 0
for k, L in R.items():
    if k in es_: c = collections.Counter(es_[k]['eski']); o = []
    else: c = None; o = L
    if c is not None:
        for b in L:
            if c[b] > 0: c[b] -= 1
            else: o.append(b)
        o = o + es_[k]['yeni']
    dg += yaz(f'b_{k}.bin', dosya(o)); t += len(o)
js = json.dumps({k: {a: [base64.b64encode(b).decode() for b in v[a]] for a in ('eski', 'yeni')} for k, v in sorted(es_.items())}, separators=(',', ':')).encode()
if not os.path.exists(ESKI) or lzma.open(ESKI).read() != js: open(ESKI, 'wb').write(lzma.compress(js, preset=9)); dg += 1
print('bina', t, dict(say), 'değişen kayıt', sum(len(v['eski']) for v in es_.values()), 'değişen dosya', dg, 'bina_eski %d KB' % (os.path.getsize(ESKI) // 1024))
