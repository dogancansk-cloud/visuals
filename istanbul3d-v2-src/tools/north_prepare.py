#!/usr/bin/env python3
# İstanbul 3D v2 — kuzey şeridi (Levent'e kadar): ham Overture / Copernicus / GlobalBuildingAtlas verisini
# küçük, yerel koordinatlı dosyalara çevirir. Ham verinin durduğu bilgisayarda çalışır; north_build.py bunun çıktısını işler.
#
#   klasör düzeni (ham veri klasörü = bu dosyanın bir üstü):
#     north/north_prepare.py            (bu dosya)
#     north/*.geojsonl                  overturemaps download --bbox=28.9035,41.0570,29.0570,41.0965 -r 2026-11-18.0
#                                       (building, building_part, segment, land, land_use, division)
#     ../buildings.geojsonl, ../segments.geojsonl   eski indirme (41.058'e kadar) — tekrarları ayıklamak için
#     ../Copernicus_DSM_COG_10_N4x_00_E02x_00_DEM.tif, ../gba/lod1.json, <eski dem30.npz>
#   çıktı: north/out/north_raw.json.xz, north/out/dem_north.npz
import json, lzma, re, math, os, sys, collections
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); OLD = os.path.dirname(HERE); OUT = HERE + '/out'; os.makedirs(OUT, exist_ok=True)
OLDDEM = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser('~/istanbul3d_osm/dem30.npz')
LON0, LAT0, KX, KZ = 28.979, 41.0235, 84034.0, 110574.0
X0, X1, ZN, ZS = -6300.0, 6500.0, -7900.0, -3900.0          # yeni şerit: z = -7900 … -3900
def loc(lon, lat): return (lon - LON0) * KX, -(lat - LAT0) * KZ
def flat(c):
    r = c[:-1] if len(c) > 1 and c[0] == c[-1] else c; o = []
    for p in r: x, z = loc(p[0], p[1]); o += [round(x, 1), round(z, 1)]
    return o
def cen(c):
    r = c[:-1] if len(c) > 1 and c[0] == c[-1] else c
    return loc(sum(p[0] for p in r) / len(r), sum(p[1] for p in r) / len(r))
def polys(g):
    return [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates'] if g['type'] == 'MultiPolygon' else []
info = {}

# ---------- eski indirme: kimlikler + dikiş bandındaki bina merkezleri ----------
old_b = set(); oldc = collections.defaultdict(list)
for l in open(OLD + '/buildings.geojsonl'):
    d = json.loads(l); old_b.add(d['id'])
    for P in polys(d['geometry']):
        x, z = cen(P[0])
        if z < -3500: oldc[(int(x // 10), int(z // 10))].append((x, z))
old_s = set()
for l in open(OLD + '/segments.geojsonl'):
    m = re.match(r'\{"id": ?"([^"]+)"', l)
    if m: old_s.add(m.group(1))
print('eski: bina', len(old_b), 'yol', len(old_s), flush=True)
def near_old(x, z):
    for dx in (-1, 0, 1):
        for dz in (-1, 0, 1):
            for ox, oz in oldc.get((int(x // 10) + dx, int(z // 10) + dz), ()):
                if (ox - x) ** 2 + (oz - z) ** 2 < 2.25: return True
    return False

# ---------- binalar ----------
B = []; bidx = {}; osmk = {}; st = collections.Counter()
for l in open(HERE + '/building.geojsonl'):
    d = json.loads(l); p = d['properties']
    if p.get('is_underground'): st['yeralti'] += 1; continue
    rid = next((s.get('record_id') for s in (p.get('sources') or []) if s.get('dataset') == 'OpenStreetMap' and s.get('record_id')), None)
    m = re.match(r'([wr])(\d+)', rid) if rid else None
    for P in polys(d['geometry']):
        if len(P[0]) < 4: continue
        x, z = cen(P[0])
        if not (X0 - 60 < x < X1 + 60 and ZN - 60 < z < -3450): st['disarida'] += 1; continue
        dup = 1 if d['id'] in old_b else 2 if near_old(x, z) else 0
        i = len(B); bidx.setdefault(d['id'], i)
        if m: osmk.setdefault('osm' + m.group(2), []).append(i)
        B.append([flat(P[0]), p.get('height'), p.get('num_floors'), 1 if m else 0, p.get('class') or '', (p.get('names') or {}).get('primary') or '', dup, 1 if p.get('has_parts') else 0, None, p.get('min_height')])
        st['dup%d' % dup] += 1
print('bina', len(B), dict(st), flush=True)
PARTS = []
for l in open(HERE + '/building_part.geojsonl'):
    d = json.loads(l); p = d['properties']
    for P in polys(d['geometry']):
        if len(P[0]) < 4: continue
        PARTS.append([flat(P[0]), p.get('height'), p.get('min_height'), p.get('num_floors'), p.get('min_floor'), bidx.get(p.get('building_id'), -1), p.get('roof_shape') or '', p.get('roof_height')])
print('parça', len(PARTS), 'sahipsiz', sum(1 for q in PARTS if q[5] < 0), flush=True)

# ---------- GlobalBuildingAtlas LoD1 yükseklikleri (OSM kimliğiyle) ----------
pat = re.compile(r'"([A-Za-z0-9_\-]+?)TUR": \{"height": ([^,]+), "var": ([^}]+)\}'); carry = ''; tot = hit = 0
with open(OLD + '/gba/lod1.json') as f:
    while True:
        ch = f.read(1 << 24)
        if not ch: break
        s = carry + ch; last = 0
        for m in pat.finditer(s):
            last = m.end(); tot += 1; L = osmk.get(m.group(1))
            if L:
                try: h = round(float(m.group(2)), 1)
                except Exception: continue
                for i in L: B[i][8] = h
                hit += 1
        carry = s[max(last, len(s) - 400):]
info['gba'] = [tot, hit]; print('GBA kayıt', tot, 'eşleşen', hit, 'yüksekliği olan bina', sum(1 for b in B if b[8]), flush=True)

# ---------- yollar ----------
R = []; st = collections.Counter()
for l in open(HERE + '/segment.geojsonl'):
    if '"subtype":"road"' not in l and '"subtype": "road"' not in l: continue
    d = json.loads(l); p = d['properties']; c = d['geometry']['coordinates']
    if d['geometry']['type'] != 'LineString' or len(c) < 2: continue
    pts = [loc(q[0], q[1]) for q in c]
    cx = sum(q[0] for q in pts) / len(pts); cz = sum(q[1] for q in pts) / len(pts)
    if not (X0 - 400 < cx < X1 + 400 and ZN - 400 < cz < -3300): st['disarida'] += 1; continue
    fl = {}
    for rf in (p.get('road_flags') or []):
        for v in rf.get('values') or []:
            k = {'is_tunnel': 't', 'is_bridge': 'b', 'is_under_construction': 'x', 'is_abandoned': 'x', 'is_indoor': 'i', 'is_covered': 'c'}.get(v)
            if k: fl.setdefault(k, []).append(rf.get('between') or [0, 1])
    lv = [[r.get('value'), r.get('between') or [0, 1]] for r in (p.get('level_rules') or []) if r.get('value')]
    if lv: fl['l'] = lv
    R.append([p.get('class') or 'unknown', [round(v, 1) for q in pts for v in q], 1 if d['id'] in old_s else 0, fl, (p.get('names') or {}).get('primary') or ''])
    st[R[-1][0]] += 1
print('yol', len(R), 'eski indirmede de olan', sum(r[2] for r in R), dict(st), flush=True)

# ---------- kara / yeşil alan çokgenleri (alana kırpılmış) ----------
from shapely.geometry import Polygon, box
from shapely.validation import make_valid
CLIP = box(X0 - 400, ZN - 400, X1 + 400, -3400)
def conv(path):
    out = []; n = 0
    for l in open(path):
        d = json.loads(l); p = d['properties']; kind = '%s/%s' % (p.get('subtype'), p.get('class'))
        for P in polys(d['geometry']):
            n += 1
            try:
                rr = [[loc(q[0], q[1]) for q in r] for r in P]
                g = Polygon(rr[0], [h for h in rr[1:] if len(h) >= 4])
                if not g.is_valid: g = make_valid(g)
                g = g.intersection(CLIP)
            except Exception as e: print('atlandı', kind, e); continue
            for q in (g.geoms if hasattr(g, 'geoms') else [g]):
                if q.geom_type != 'Polygon' or q.is_empty or q.area < 20: continue
                out.append([kind, [[round(v, 1) for xy in list(q.exterior.coords)[:-1] for v in xy]] + [[round(v, 1) for xy in list(i.coords)[:-1] for v in xy] for i in q.interiors if Polygon(i).area > 20]])
    print(os.path.basename(path), 'çokgen', n, '->', len(out), collections.Counter(o[0] for o in out).most_common(12), flush=True)
    return out
base = {'land': conv(HERE + '/land.geojsonl'), 'land_use': conv(HERE + '/land_use.geojsonl')}

# ---------- semt adları ----------
DIV = []
for l in open(HERE + '/division.geojsonl'):
    d = json.loads(l); p = d['properties']
    if d['geometry']['type'] != 'Point': continue
    x, z = loc(*d['geometry']['coordinates'][:2])
    DIV.append([(p.get('names') or {}).get('primary') or '', p.get('subtype') or '', round(x), round(z), p.get('population')])
print('semt', len(DIV), flush=True)

raw = json.dumps({'buildings': B, 'parts': PARTS, 'roads': R, 'base': base, 'div': DIV, 'info': info}, ensure_ascii=False, separators=(',', ':')).encode()
open(OUT + '/north_raw.json.xz', 'wb').write(lzma.compress(raw, preset=9))
print('north_raw.json.xz', len(raw), '->', os.path.getsize(OUT + '/north_raw.json.xz'), flush=True)

# ---------- yükseklik modeli: eski dem30.npz ile aynı ızgara, kuzeye uzatılmış ----------
import tifffile
def tile(lat, lon):
    a = tifffile.imread(OLD + '/Copernicus_DSM_COG_10_N%02d_00_E%03d_00_DEM.tif' % (lat, lon)); assert a.shape == (3600, 3600), a.shape; return a
MOS = np.vstack([np.hstack([tile(41, 28), tile(41, 29)]), np.hstack([tile(40, 28), tile(40, 29)])])     # satır 0 = 42° K, sütun 0 = 28° D
old = np.load(OLDDEM); H = old['h']; lt, ll, dd = float(old['lat_top']), float(old['lon_left']), float(old['d'])
r_est = (42 - lt) / dd; c_est = (ll - 28) / dd; best = None
for r0 in range(int(r_est) - 3, int(r_est) + 4):
    for c0 in range(int(c_est) - 3, int(c_est) + 4):
        W = MOS[r0:r0 + H.shape[0], c0:c0 + H.shape[1]]
        for nm, f in (('round', np.round), ('floor', np.floor), ('trunc', np.trunc)):
            e = float(np.abs(f(W * 10).astype(np.int32) - H).mean())
            if best is None or e < best[0]: best = (e, r0, c0, nm, f)
e, r0, c0, nm, f = best; print('DEM hizası: satır', r0, 'sütun', c0, nm, 'ortalama fark (dm)', e, '(beklenen', round(r_est, 2), round(c_est, 2), ')', flush=True)
UP, DOWN = 150, 110            # eski üst kenarın 150 satır kuzeyi … 110 satır güneyi (dikişte süzgeç payı)
N = f(MOS[r0 - UP:r0 + DOWN, c0:c0 + H.shape[1]] * 10).astype(np.int16)
assert np.array_equal(N[UP:UP + DOWN], H[:DOWN]) or e > 0, 'örtüşen satırlar eskiyle aynı değil'
np.savez_compressed(OUT + '/dem_north.npz', h=N, lat_top=lt + UP * dd, lon_left=ll, d=dd)
print('dem_north.npz', N.shape, 'lat_top', lt + UP * dd, 'örtüşme farkı', float(np.abs(N[UP:UP + DOWN].astype(np.int32) - H[:DOWN]).max()), os.path.getsize(OUT + '/dem_north.npz'), flush=True)
print('BİTTİ')
