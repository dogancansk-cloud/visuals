# Yapı adları ve 1786 tablosu → gen/names.pkl, gen/mon.pkl (zmodel.py küçük yapıların adını ve yılını buradan bulur)
#  names: İstanbul 3D haritalarının etiket, cami ve kilise listeleri + 1786 tablosu + 1453 yerleri;  mon: istanbul1786-src/tools/montab.py'deki MON (1786'da ayakta olan yapılar, varsa yapım yılı)
import sys, os, re, pickle; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import *
V = ROOT + '/'; N = []
for l in json.load(open(V + 'istanbul3d-v2/data/labels.json')): N.append((l[0], l[1], l[2], 'lab'))
for m in json.load(open(V + 'istanbul3d/data/mosques.json'))['mosques']: N.append((m['n'], m['x'], m['z'], 'cami'))
for m in json.load(open(V + 'istanbul3d/data/churches.json'))['churches']: N.append((m['n'], m['x'], m['z'], 'kilise'))
for m in json.load(open(V + 'istanbul3d/data/wm17_asia.json'))['mosques']: N.append((m['n'], m['x'], m['z'], 'cami-a'))
src = open(V + 'istanbul1786-src/tools/montab.py').read().replace('/tmp/v/', V); g = {}; exec(compile(src, 'montab', 'exec'), g); MON = [tuple(m) for m in g['MON']]
# 1786 haritasında sonradan doğrulanan tarihler (istanbul1786-src/tools/places.py: TD) tablodaki yılın yerine geçer
import ast
ps = open(V + 'istanbul1786-src/tools/places.py').read(); i = ps.find('TD={')
if i >= 0: TD = ast.literal_eval(ps[i + 3:ps.index('}', i) + 1]); MON = [m[:6] + (TD.get(m[0], m[6]),) + m[7:] for m in MON]; print('doğrulanmış tarih', len(TD))
for m in MON: N.append((m[0] + ' [' + (m[6] or '') + ']', m[1], m[2], 'montab'))
for p in json.load(open(V + 'istanbul1453/data/city.json'))['places']: N.append((p['ad'] + ' / ' + p.get('bugun', ''), p['x'], p['z'], '1453'))
pickle.dump(N, open(GEN + '/names.pkl', 'wb')); pickle.dump(MON, open(GEN + '/mon.pkl', 'wb')); print('ad', len(N), '· 1786 tablosu', len(MON), '(yılı olan', sum(1 for m in MON if m[6]), ')')
