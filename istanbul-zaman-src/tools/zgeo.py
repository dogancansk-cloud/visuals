# İstanbul zaman haritası: ortak ölçüler ve kaynak haritalardan (1453, 1786, v2) alınan arazi / kıyı maskeleri.
# Koordinat: x doğu, z güney (m); köken 28.979 D, 41.0235 K (v2, 1453 ve 1786 haritalarıyla aynı).
import json, math, os, sys, numpy as np, cv2
from scipy import ndimage as ndi
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(HERE + '/../..')
OUT = ROOT + '/istanbul-zaman/data'; GEN = os.environ.get('ZGEN', '/home/claude/work/gen')
V2 = ROOT + '/istanbul3d-v2/data'; D1453 = ROOT + '/istanbul1453/data'; D1786 = ROOT + '/istanbul1786/data'
LON0, LAT0, KX, KZ = 28.979, 41.0235, 84034.0, 110574.0
X0, Z0, STEP, NX, NZ = -6300.0, -7900.0, 25.0, 585, 549           # x: -6300..8300, z: -7900..5800
X1, Z1 = X0 + (NX - 1) * STEP, Z0 + (NZ - 1) * STEP
FS = 5.0; FW, FH = int((X1 - X0) / FS), int((Z1 - Z0) / FS)      # ince maske: 5 m
def ll(lat, lon): return ((lon - LON0) * KX, (LAT0 - lat) * KZ)
def fpx(P): return np.round((np.asarray(P, float).reshape(-1, 2) - [X0, Z0]) / FS).astype(np.int32)
def fine_poly(P, val=1, img=None):
    if img is None: img = np.zeros((FH, FW), np.uint8)
    cv2.fillPoly(img, [fpx(P)], val); return img
def fine_line(P, width, img=None):
    if img is None: img = np.zeros((FH, FW), np.uint8)
    cv2.polylines(img, [fpx(P)], False, 1, max(1, int(round(width / FS)))); return img
def sea_from_polys(polys):
    """[[dış, delik, ...], ...] (düz x,z listeleri) → deniz maskesi"""
    m = np.zeros((FH, FW), np.uint8)
    for poly in polys:
        for j, r in enumerate(poly): cv2.fillPoly(m, [fpx(r)], 1 if j == 0 else 0)
    return m > 0
def sea_today():
    """Bugünkü deniz: v2 deniz çokgenleri (x <= 6400) + doğu şeridinde Overture kara çokgenleri (1786 haritasının ham verisi)."""
    meta = json.load(open(V2 + '/meta.json')); s = sea_from_polys(meta['sea'])
    land = np.zeros((FH, FW), np.uint8)
    for a, i, r in json.load(open(ROOT + '/istanbul1786-src/raw/land.json')): cv2.fillPoly(land, [fpx(r)], 1)
    xe = int((6400 - X0) / FS); out = s.copy(); out[:, xe:] = land[:, xe:] == 0
    zs = int((5750 - Z0) / FS); out[zs:, :xe] = out[zs - 6, :xe][None, :]          # v2 verisi 5800'de bitiyor: son satırı uzat
    return out
def sea_1786():
    return sea_from_polys(json.load(open(D1786 + '/meta.json'))['sea'])
def sea_1453():
    sys.path.insert(0, ROOT + '/istanbul1453-src/tools'); import geo1453
    T, sea, inside, gal, wat = geo1453.build_terrain(log=lambda *a: None); return sea, inside, gal
def terrain_base(sea_now):
    """Bütün dönemlerde kullanılan çıplak arazi (m): v2 arazisi (x <= 6500) + doğu şeridinde 1453 haritasının DEM'i; bugünkü deniz hücreleri 1,2 m düzlük (kıyıyı yılın maskesi belirler)."""
    m = json.load(open(V2 + '/meta.json')); nn = m['north']['nz']
    Tv = np.concatenate([np.frombuffer(open(V2 + '/terrain_n.bin', 'rb').read(), '<i2').reshape(nn, 513), np.frombuffer(open(V2 + '/terrain.bin', 'rb').read(), '<i2').reshape(m['nz'], 513)]) / 10
    T5 = np.frombuffer(open(D1453 + '/terrain.bin', 'rb').read(), '<i2').reshape(NZ, NX) / 10
    T = T5.copy().astype(np.float32); w = np.clip((6500 - (X0 + np.arange(NX) * STEP)) / 300, 0, 1)[None, :]       # doğu kenarında yumuşak geçiş
    T[:, :513] = Tv * w[:, :513] + T5[:, :513] * (1 - w[:, :513])
    k = int(STEP / FS); wat = sea_now[::k, ::k][:NZ, :NX]; W = np.zeros((NZ, NX), bool); W[:wat.shape[0], :wat.shape[1]] = wat
    low = (T < 1.2) | W
    # bugünkü denizin ve eski koyların altı: düz 1,2 m; kıyıya yakın kara, komşu karadan yumuşakça iner
    T = np.where(low, 1.2, T)
    return T.astype(np.float32)
def grid_fn(T):
    def g(x, z):
        fx = np.clip((np.asarray(x, float) - X0) / STEP, 0, NX - 1.001); fz = np.clip((np.asarray(z, float) - Z0) / STEP, 0, NZ - 1.001)
        i = np.floor(fx).astype(int); j = np.floor(fz).astype(int); u = fx - i; v = fz - j
        return T[j, i] * (1 - u) * (1 - v) + T[j, i + 1] * u * (1 - v) + T[j + 1, i] * (1 - u) * v + T[j + 1, i + 1] * u * v
    return g
