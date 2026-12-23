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
meta = dict(x0=X0, z0=Z0, step=STEP, nx=NX, nz=NZ, kiyiYil=K['yil'], kiyiMaske=K['maske'], kiyiN=K['n'], duvar=E['duvar'], cati=E['cati'], kentW=E['kentW'], kentH=E['kentH'], kentAdim=E['kentAdim'], capa=E['capa'], acilisDonem=6, model=mod, hat=hat)
json.dump(meta, open(OUT + '/meta.json', 'w'), separators=(',', ':'), ensure_ascii=False); print('meta.json', os.path.getsize(OUT + '/meta.json'), 'bayt; model', len(mod))
