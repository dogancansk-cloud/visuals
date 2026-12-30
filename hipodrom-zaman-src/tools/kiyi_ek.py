# "Hipodrom yıl yıl" çevre verisi: 1. sürümün cevre.binz dosyasının sonuna 1786 kıyı çizgisini ekler (Kadırga Limanı'nın dolması için).
# Kaynak: "Tarih boyunca İstanbul"un kıyı katmanları. Izgara cevre.py ile aynı.
# Ayrıca taş döşemeli alanlarda (forum, Mese, ilk Ayasofya'nın avlusu) araziyi döşemenin altına oturtur: doseme.json = [ızgara düğümü, metre farkı].
# Büyük yapıların, avluların içine düşen evleri ve ağaçları cevre.json'a "cak" diye yazar (cakisma.json: yapı → sıra numaraları); cevre.js o yapı ayaktayken bunları çizmez.
# Kullanım: python3 hipodrom-zaman-src/tools/kiyi_ek.py
import gzip, json, os, numpy as np
from scipy import ndimage as ndi
R = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../..'); IZ = R + '/istanbul-zaman/data/'
OX, OZ, UX, UZ = -302.5, 1943.05, 0.63041549, -0.77625789
D = json.load(open(IZ + 'meta.json')); X0, Z0, ST, NX, NZ = (D[k] for k in ('x0', 'z0', 'step', 'nx', 'nz'))
J = json.load(open(R + '/hipodrom-sahne/data/cevre.json')); U0, V0, AD, NU, NV = (J[k] for k in ('U0', 'V0', 'AD', 'NU', 'NV'))
KQ = np.cumsum(np.frombuffer(gzip.open(IZ + 'kiyi.binz').read(), np.int8).reshape(D['kiyiN'], NZ, NX).astype(int), 0); qd = lambda q: np.sign(q) * (np.abs(q) / 127) ** 3 * 1200
uu, vv = np.meshgrid(U0 + AD * np.arange(NU), V0 + AD * np.arange(NV)); xx, zz = OX + UX * uu - UZ * vv, OZ + UZ * uu + UX * vv; ij = [(zz - Z0) / ST, (xx - X0) / ST]
k = ndi.gaussian_filter(ndi.map_coordinates(qd(KQ[D['kiyiMaske'][D['kiyiYil'].index(1786)]]).astype(float), ij, order=1, mode='nearest'), 0.8)
ham = gzip.open(R + '/hipodrom-sahne/data/cevre.binz').read(); ek = np.round(k.clip(-1200, 1200) * 10).astype('<i2').tobytes()
yer = np.frombuffer(ham, '<i2', NU * NV).astype(int); d = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/doseme.json'))
for i, m in d: yer[i] += round(m * 100)
ham = yer.astype('<i2').tobytes() + ham[NU * NV * 2:]
gzip.GzipFile(R + '/hipodrom-zaman/data/cevre.binz', 'wb', 9, mtime=0).write(ham + ek); print('eklendi', len(ek), 'bayt; dosya', os.path.getsize(R + '/hipodrom-zaman/data/cevre.binz') // 1024, 'KB')
J['cak'] = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/cakisma.json')); json.dump(J, open(R + '/hipodrom-zaman/data/cevre.json', 'w'), ensure_ascii=False, separators=(',', ':'))
