#!/usr/bin/env python3
# Kıyı çizgisi — yinelenebilir (ikinci çalıştırmada dosyalar değişmez).
# Sorun: arazi ızgarası 25 m; kıyıda düğümler deniz tabanına (-3 m) indiği için gerçek kıyı çizgisi ile arazi arasında 25 m'ye varan eğimli bir hendek
# kalıyordu: rıhtımlar kum gibi eriyor, iskeleler yassı bir dil gibi duruyor, kıyı yolları "su üstünde" sayılıp köprü gibi çiziliyordu.
# Yapılan:
#   1) meta.sea haritanın sınırına kesilir ve temizlenir (tam kıyı çizgisi: su mu, kara mı sorusu artık buradan yanıtlanır);
#      meta.seaMesh: denizin çizildiği ağ, karanın altına 6 m taşar (duvar dibinde ince boşluk kalmasın).
#      meta.ek: haritanın doğu kenarından taşan küçük deniz çıkıntısı. Rumeli Hisarı'nın önündeki kıyı şeridi (kuzey.js, SHORE) kenarın 80 m
#      dışına taştığı için önünde deniz olmalı; maketin kenar eteği (main.js) bu çizgiyi izler.
#   2) terrain.bin / terrain_n.bin: karadaki düğümler en az 1,1 m; denizdekiler -3,0 m; kıyı hücrelerine değen deniz düğümleri -2,9 m yazılır
#      (tarayıcı -2,9'u "kıyı kotu 1,1 m" diye okur; öteki araçlar için hâlâ denizdir).
#   3) kiyi.bin: denizle karanın birlikte bulunduğu 25 m'lik hücreler gerçek kıyı çizgisinden kesilip üçgenlenir + rıhtım duvarı kenarları.
#   4) Kıyıdaki sıradan binaların tabanı yeni zemine oturtulur (çatı kotu korunur).
# Sıra: north_build → yapi_patch → … → kiyi_patch → models/pisir.mjs → foto_patch → yol_patch → bina_patch → yol_patch → gercek_patch → agac_modeller.mjs → trees_patch.
import json, os, re, struct, sys, glob, lzma, numpy as np, shapely, shapely.ops
from shapely.geometry import LineString, Polygon, box
from shapely.ops import unary_union
HERE = os.path.dirname(os.path.abspath(__file__))
if os.path.exists(HERE + '/bina_eski.json.xz'): import subprocess; subprocess.check_call([sys.executable, HERE + '/bina_patch.py', '--geri']); print('not: bina_patch.py ve yol_patch.py yeniden çalıştırılmalı')
D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); X0, Z0, W, REG, ST, NX = meta['x0'], meta['z0'], meta['w'], meta['reg'], meta['step'], meta['nx']
N = meta['north']; NN, TZ0 = N['nz'], N['z0']; NZ = meta['nz'] + NN; Z1 = Z0 + meta['d']; dom = box(X0, TZ0, X0 + W, Z1)
KOT, Q = 11, ST / 119                   # kıyı kotu (dm), kiyi.bin koordinat adımı (m): 25 m'nin tam 119'da biri — hücre kenarındaki köşeler ızgara çizgisine tam oturur, komşu karoyla arada ince çatlak kalmaz
polys = lambda g: [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon']
ch = []
def yaz(f, b):
    if not os.path.exists(D + '/' + f) or open(D + '/' + f, 'rb').read() != b: open(D + '/' + f, 'wb').write(b); ch.append(f)
# ---------- 1) deniz çokgenleri ----------
# Her çalışmada ilk çokgenlerden (raw-altyapi/deniz0.json.xz) başlanır; üstüne haritanın kıyı çizgisinde bulunmayan iskeleler, marina dubaları ve mendirekler eklenir.
RAW = HERE + '/../raw-altyapi/'; cift = lambda p: [(p[i], p[i + 1]) for i in range(0, len(p), 2)]; cok = lambda r: Polygon(cift(r[0]), [cift(h) for h in r[1:]]).buffer(0)
S0 = unary_union([cok(r) for r in json.loads(lzma.open(RAW + 'deniz0.json.xz').read())]); S0 = unary_union([p for p in polys(S0.intersection(dom)) if p.area > 5]); kara0 = dom.difference(S0); shapely.prepare(kara0); KARA = []; ns = [0, 0, 0]
for c, t, ad, _, _, tg, R in json.loads(lzma.open(RAW + 'altyapi.json.xz').read())['alt']:
    if c not in ('pier', 'breakwater', 'ferry_terminal') or t == 'Point': continue
    if t == 'Polygon':
        g = cok(R[:1]).buffer(0); suda = g.difference(kara0).area / max(g.area, 1)
        if g.area < 30 or suda < 0.3 or not g.intersects(dom): continue
        KARA.append(g); ns[0 if c != 'breakwater' else 1] += 1; d = g.distance(kara0)
        if c != 'breakwater' and 0.2 < d < 32: KARA.append(LineString(shapely.ops.nearest_points(g, kara0)).buffer(1.6, cap_style='square'))      # kıyıyla arasındaki geçit
    elif c == 'pier':
        g = LineString(cift(R[0]))
        if g.length < 12 or not g.intersects(dom) or g.difference(kara0).length < 0.15 * g.length: continue
        KARA.append(g.buffer(1.4 if tg.get('mooring') or ad else 1.8, cap_style='flat', join_style='mitre')); ns[2] += 1
S = S0.difference(unary_union(KARA).intersection(dom.buffer(-6)))                   # harita kenarına 6 m kala biter: kenar eteğinde toprak sütun oluşmasın
EK = [[X0 + W + 200, TZ0], [X0 + W + 200, -6330], [X0 + W, -6130]]
sh = json.loads(re.search(r'const SHORE = (\[\[.*?\]\]);', open(HERE + '/../../istanbul3d-v2/src/kuzey.js').read()).group(1)); cikinti = Polygon([(X0 + W, TZ0)] + [tuple(p) for p in EK]); dom2 = unary_union([dom, cikinti])
serit = Polygon([(X0 + W - 1, sh[0][0])] + [(x, z) for z, x in sh] + [(X0 + W - 1, sh[-1][0])]).buffer(0)
S = shapely.set_precision(unary_union([S, cikinti.difference(serit)]), 0.1); S = unary_union([p for p in polys(S) if p.area > 5])
S = unary_union([Polygon(p.exterior, [h for h in p.interiors if Polygon(h).area > 60]) for p in polys(S)])            # 60 m²'den küçük kaya parçaları denize katılır
rings = lambda g: [[[round(v, 1) for xz in r.coords[:-1] for v in xz] for r in [p.exterior, *p.interiors]] for p in sorted(polys(g), key=lambda p: -p.area)]
S = unary_union([cok(r) for r in rings(S)]); ag = unary_union(polys(S.buffer(6, join_style='mitre', mitre_limit=2).intersection(dom2))).simplify(0.4)
m2 = dict(meta); m2['sea'] = rings(S); m2['seaMesh'] = rings(ag); m2['ek'] = EK; m2['north'] = {k: v for k, v in N.items() if k != 'sea0'}
print(f'eklenen kara: {ns[0]} iskele alanı, {ns[1]} mendirek, {ns[2]} iskele / duba çizgisi; toplam {sum(p.area for p in polys(S0.intersection(unary_union(KARA)))):.0f} m²')
# ---------- 2) arazi ----------
Tn = np.frombuffer(open(D + '/terrain_n.bin', 'rb').read(), '<i2').reshape(-1, NX); To = np.frombuffer(open(D + '/terrain.bin', 'rb').read(), '<i2').reshape(-1, NX)
T = np.vstack([Tn[:NN], To]).copy(); T0 = T.copy(); gx = X0 + np.arange(NX) * ST; gz = TZ0 + np.arange(NZ) * ST; GX, GZ = np.meshgrid(gx, gz)
shapely.prepare(S); ins = shapely.contains_xy(S, np.clip(GX, X0 + 0.5, X0 + W - 0.5).ravel(), np.clip(GZ, TZ0 + 0.5, Z1 - 0.5).ravel()).reshape(NZ, NX)
bx = shapely.box(GX[:-1, :-1], GZ[:-1, :-1], GX[1:, 1:], GZ[1:, 1:]).ravel(); B = S.boundary; tr = shapely.STRtree(bx); cand = np.unique(tr.query(B, predicate='intersects'))
sa = shapely.area(shapely.intersection(bx[cand], S)); mix = cand[(sa > 0.5) & (sa < ST * ST - 0.5)]; mj, mi = mix // (NX - 1), mix % (NX - 1)
T[~ins] = np.maximum(T[~ins], KOT); T[ins] = -30
kb = cand[sa < ST * ST - 0.5]; kj, ki = kb // (NX - 1), kb % (NX - 1); dok = np.zeros_like(ins); [dok.__setitem__((kj + a, ki + b), True) for a in (0, 1) for b in (0, 1)]; T[ins & dok] = -29      # içinde kara olan her hücrenin deniz düğümleri
yaz('terrain_n.bin', T[:NN].astype('<i2').tobytes() + Tn[NN:].astype('<i2').tobytes()); yaz('terrain.bin', T[NN:].astype('<i2').tobytes())
H = np.where(T == -29, KOT, T) / 10.0; H0 = np.where(T0 == -29, KOT, T0) / 10.0
def zemin(H, x, z):                      # istemcideki üçgenlemeyle aynı
    fx = (np.asarray(x) - X0) / ST; fz = (np.asarray(z) - TZ0) / ST; i = np.clip(np.floor(fx).astype(int), 0, NX - 2); j = np.clip(np.floor(fz).astype(int), 0, NZ - 2); u = np.clip(fx - i, 0, 1); v = np.clip(fz - j, 0, 1)
    a, b, c, d = H[j, i], H[j, i + 1], H[j + 1, i], H[j + 1, i + 1]; return np.where(u + v <= 1, a + (b - a) * u + (c - a) * v, d + (c - d) * (1 - u) + (b - d) * (1 - v))
# ---------- 3) kıyı hücreleri ----------
land = dom.difference(S); shapely.prepare(land); shapely.prepare(B); tri = []; own = []
for j, i in zip(mj, mi):
    x, z = X0 + i * ST, TZ0 + j * ST; a, b, c, d = (x, z), (x + ST, z), (x, z + ST), (x + ST, z + ST); h = {H[j, i], H[j, i + 1], H[j + 1, i], H[j + 1, i + 1]}
    for t in ([[a, b, d, c]] if len(h) == 1 else [[a, b, c], [b, d, c]]): tri.append(Polygon(t)); own.append((i, j))
tri = shapely.intersection(np.array(tri, dtype=object), land); vid = {}; V = []; I = []; E = []; HS = {}
def v(p):
    k = (int(round((p[0] - X0) / Q)), int(round((p[1] - TZ0) / Q)))
    if k not in vid: vid[k] = len(V); V.append(k)
    return vid[k]
for g, hc in zip(tri, own):
    for p in polys(g):
        if p.area < 0.3: continue
        p = shapely.geometry.polygon.orient(p, 1.0)
        for r in [p.exterior, *p.interiors]:
            c = list(r.coords)
            for q, s in zip(c, c[1:]):
                m = shapely.Point((q[0] + s[0]) / 2, (q[1] + s[1]) / 2)
                if B.distance(m) < 1e-3 and v(q) != v(s): E.append((v(q), v(s)))         # kara, q→s yönünün solunda
        for t in shapely.constrained_delaunay_triangles(p).geoms:
            t = [v(q) for q in shapely.geometry.polygon.orient(t, 1.0).exterior.coords[:3]]
            if len(set(t)) == 3: I.append(t); HS[hc] = HS.get(hc, 0) + 1
# haritanın kenarına denk gelen deniz sınırı duvar değildir
E = [(a, b) for a, b in E if not any(abs(V[a][k] - s) <= 1 and abs(V[b][k] - s) <= 1 for k, s in ((0, 0), (0, round(W / Q)), (1, 0), (1, round((Z1 - TZ0) / Q))))]
# kaya tahkimatı: Marmara'ya ve açık denize bakan kıyılar (liman içleri hariç) ile mendirekler — kiyi_kaya.json'daki alanlar
KF = HERE + '/kiyi_kaya.json'; K = json.load(open(KF)) if os.path.exists(KF) else dict(kaya=[], rihtim=[]); kaya = unary_union([Polygon(p['p']) for p in K['kaya']] or [Polygon()]).difference(unary_union([Polygon(p['p']) for p in K['rihtim']] or [Polygon()]))
mid = [((V[a][0] + V[b][0]) / 2 * Q + X0, (V[a][1] + V[b][1]) / 2 * Q + TZ0) for a, b in E]; kd = shapely.contains_xy(kaya, [m[0] for m in mid], [m[1] for m in mid]).astype(np.uint8) if len(E) else np.zeros(0, np.uint8)
assert len(V) < 65536
# dosya: köşe / üçgen / kenar sayısı, adım, hücre sayısı · hücreler (i, j) · hücre başına üçgen sayısı (üçgenler hücre sırasıyla) · köşeler · üçgenler · kenarlar · kenar türü (1 kaya)
hc = list(HS); b = struct.pack('<IIIfI', len(V), len(I), len(E), Q, len(hc)) + np.array(hc, '<u2').tobytes() + np.array(V, '<u2').tobytes() + np.array(I, '<u2').tobytes() + np.array(E, '<u2').tobytes() + np.array([HS[h] for h in hc], np.uint8).tobytes() + kd.tobytes()
yaz('kiyi.bin', b)
# ---------- 4) kıyıdaki sıradan binalar ----------
nb = 0
for fn in sorted(glob.glob(D + '/b_*.bin')):
    m = re.match(r'b_(-?\d+)_(-?\d+)\.bin', os.path.basename(fn)); bx0, bz0 = X0 + int(m[1]) * REG - 200, Z0 + int(m[2]) * REG - 200; d = bytearray(open(fn, 'rb').read()); n = struct.unpack_from('<I', d, 0)[0]; o = 4; dg = 0
    for _ in range(n):
        nv = d[o]; h, b = struct.unpack_from('<Hh', d, o + 4); P = np.frombuffer(bytes(d[o + 8:o + 8 + nv * 4]), '<u2').reshape(-1, 2) * 0.04 + [bx0, bz0]
        g0 = zemin(H0, P[:, 0], P[:, 1]); g1 = zemin(H, P[:, 0], P[:, 1])
        if np.abs(g0 - g1).max() > 0.05 and abs(b / 10 - g0.min()) < 0.4:
            hs = h / 10 - (g0.max() - g0.min()); nb_ = int(round(g1.min() * 10)); nh = int(round((max(2.5, hs) + g1.max() - g1.min()) * 10))
            if (nh, nb_) != (h, b): struct.pack_into('<Hh', d, o + 4, nh, nb_); dg += 1
        o += 8 + nv * 4
    if dg: nb += dg; yaz(os.path.basename(fn), bytes(d))
if m2 != meta: json.dump(m2, open(D + '/meta.json', 'w'), ensure_ascii=False, separators=(',', ':')); ch.append('meta.json')
BO = np.array([np.hypot((V[a][0] - V[b][0]) * Q, (V[a][1] - V[b][1]) * Q) for a, b in E]); L = BO.sum()
print(f'kıyı: {len(mix)} hücre, {len(V)} köşe, {len(I)} üçgen, {len(E)} duvar kenarı ({L/1000:.1f} km, kaya dolgu {BO[kd > 0].sum()/1000:.1f} km); düğüm değişen {(T != T0).sum()}; bina {nb}; kiyi.bin {os.path.getsize(D+"/kiyi.bin")//1024} KB; değişen dosya: {", ".join(ch) or "yok"}')
