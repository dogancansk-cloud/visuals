# data/meta.json: ızgara, kıyı anahtarları, paletler, çapa yılları, hazır model dizini
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import *
K = json.load(open(GEN + '/kiyi.json')); E = json.load(open(GEN + '/ev_meta.json'))
mod = json.load(open(GEN + '/model.json')) if os.path.exists(GEN + '/model.json') else {}
# sur çizgileri: 1453 haritasının hatları (istanbul1453-src/tools/geo1453.py) + bu harita için çizilen tahmini eski surlar (zev.py). Yön: kuleler dışa baksın diye bazıları ters çevrilir.
sys.path.insert(0, ROOT + '/istanbul1453-src/tools'); import geo1453 as G1, zev
def otele(L, d):
    L = np.array(L, float); out = []
    for i in range(len(L)):
        a = L[max(0, i - 1)]; b = L[min(len(L) - 1, i + 1)]; t = (b - a) / (np.linalg.norm(b - a) + 1e-9); out.append([L[i][0] - t[1] * d, L[i][1] + t[0] * d])
    return out
yv = lambda L: [[round(float(x), 1), round(float(z), 1)] for x, z in L]
land = list(G1.LAND)[::-1]
hat = dict(land=yv(land), landDis=yv(otele(land, 17)), blach=yv(list(G1.BLACH)[::-1]), marmara=yv(G1.MARMARA), halic=yv(G1.GH), galata=yv(list(G1.GAL_LAND)[::-1]), galataKiyi=yv(list(G1.GAL_SEA)[::-1]), mendirek=[yv(m) for m in G1.MOLES],
           byz=yv(zev.BYZ_SUR), sev=yv(zev.SEV_SUR), kon=yv(zev.KON_SUR[::-1]))
# Haliç surunun ilk hattı (439): 1453 hattının o gün deniz olan yerleri (eski limanlar) kıyının gerisine alınır
def kiyidanIceri(L, yil, pay=9.0):
    import gzip
    f = OUT + '/kiyi.bin'; q = np.frombuffer(open(f, 'rb').read() if os.path.exists(f) else gzip.open(f + 'z').read(), np.int8).reshape(-1, NZ, NX); Q = np.cumsum(q.astype(np.int16), 0).astype(np.int8).astype(np.float32) / 127; Q = (Q ** 3 * 1200)[[m for y, m in zip(K['yil'], K['maske']) if y <= yil][-1]]
    def d(p): fx = (p[0] - X0) / STEP; fz = (p[1] - Z0) / STEP; i = int(fx); j = int(fz); u = fx - i; v = fz - j; return Q[j, i] * (1 - u) * (1 - v) + Q[j, i + 1] * u * (1 - v) + Q[j + 1, i] * (1 - u) * v + Q[j + 1, i + 1] * u * v
    out = []
    for a, b in zip(L, L[1:]):
        n = max(1, int(np.hypot(b[0] - a[0], b[1] - a[1]) // 22))
        for k in range(n):
            p = [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]; sb = d(p) >= 5
            for _ in range(200):
                if d(p) >= (5 if sb else pay): break
                g = np.array([d([p[0] + 14, p[1]]) - d([p[0] - 14, p[1]]), d([p[0], p[1] + 14]) - d([p[0], p[1] - 14])]); g /= np.linalg.norm(g) + 1e-9; p = [p[0] + g[0] * 2, p[1] + g[1] * 2]
            out.append(p)
    out.append(list(L[-1])); o2 = [out[0]]
    for i in range(1, len(out) - 1): o2.append([(out[i - 1][0] + 2 * out[i][0] + out[i + 1][0]) / 4, (out[i - 1][1] + 2 * out[i][1] + out[i + 1][1]) / 4])
    return o2 + [out[-1]]
hat['halic0'] = yv(kiyidanIceri([(600, 830), (450, 790)] + [tuple(p) for p in G1.GH if p[0] < 440 and p[0] > -748], 450) + [tuple(p) for p in G1.GH if p[0] <= -748])
meta = dict(x0=X0, z0=Z0, step=STEP, nx=NX, nz=NZ, kiyiYil=K['yil'], kiyiMaske=K['maske'], kiyiN=K['n'], duvar=E['duvar'], cati=E['cati'], kentW=E['kentW'], kentH=E['kentH'], kentAdim=E['kentAdim'], capa=E['capa'], acilisDonem=6, model=mod, hat=hat)
json.dump(meta, open(OUT + '/meta.json', 'w'), separators=(',', ':'), ensure_ascii=False); print('meta.json', os.path.getsize(OUT + '/meta.json'), 'bayt; model', len(mod))
