# v2 dökümünü (tools/v2_dump.mjs çıktısı) yükler ve yapı birimlerine ayırır.
# Birim: 'lm' ağlarında 2 m ızgarada birbirine değen üçgen kümesi; elle kurulmuş adlı ağlarda aynı ağ içindeki bağlı parça.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import *
import cv2
DUMP = os.environ.get('ZDUMP', '/home/claude/work/dump')
def load_all():
    cache = GEN + '/dump_all.npz'
    if os.path.exists(cache):
        z = np.load(cache, allow_pickle=True); return z['P'], z['C'], z['I'], z['N'], list(z['names'])
    idx = json.load(open(DUMP + '/index.json')); P = []; C = []; I = []; N = []; off = 0; names = []
    for m in idx:
        p = np.fromfile(f"{DUMP}/{m['f']}.pos", '<f4').reshape(-1, 3); c = np.fromfile(f"{DUMP}/{m['f']}.col", 'u1').reshape(-1, 3); i = np.fromfile(f"{DUMP}/{m['f']}.ind", '<u4').reshape(-1, 3)
        P.append(p); C.append(c); I.append(i + off); N.append(np.full(len(i), len(names), np.int32)); names.append(m['name']); off += len(p)
    P = np.vstack(P); C = np.vstack(C); I = np.vstack(I); N = np.concatenate(N); np.savez(cache, P=P, C=C, I=I, N=N, names=np.array(names, object)); return P, C, I, N, names
def units(P, I, N, names):
    """her üçgen için birim numarası (0 = yok) ve birim tablosu"""
    T = P[I]; cen = T.mean(1); U = np.zeros(len(I), np.int32); tab = [None]; S = 0.5; x0, z0, x1, z1 = -6400, -8000, 8400, 5900; W = int((x1 - x0) * S); H = int((z1 - z0) * S)
    grp = np.array([0 if n == 'lm' else k + 1 for k, n in enumerate(names)])[N]              # lm ağları tek grup; adlı ağların her biri ayrı (aynı adlı parçalar tek grup)
    first = {}; 
    for k, n in enumerate(names):
        if n != 'lm': first.setdefault(n, k + 1)
    grp = np.array([0 if n == 'lm' else first[n] for n in names])[N]
    for g in np.unique(grp):
        ii = np.flatnonzero(grp == g); img = np.zeros((H, W), np.uint8); px = np.round((T[ii][:, :, [0, 2]] - [x0, z0]) * S).astype(np.int32)
        for t in px: cv2.fillConvexPoly(img, t, 1)
        img = cv2.dilate(img, np.ones((3, 3), np.uint8)); n, lab = cv2.connectedComponents(img, connectivity=8)
        ci = np.clip(((cen[ii][:, [0, 2]] - [x0, z0]) * S).astype(int), 0, [W - 1, H - 1]); L = lab[ci[:, 1], ci[:, 0]]
        o = np.argsort(L, kind='stable'); Ls = L[o]; b = np.flatnonzero(np.diff(np.r_[-1, Ls, 1 << 30]))
        for a, e in zip(b[:-1], b[1:]):
            if Ls[a] == 0: continue
            jj = ii[o[a:e]]; pts = T[jj].reshape(-1, 3); U[jj] = len(tab)
            tab.append(dict(u=len(tab), ag=names[N[jj[0]]], n=len(jj), x=float((pts[:, 0].min() + pts[:, 0].max()) / 2), z=float((pts[:, 2].min() + pts[:, 2].max()) / 2), x0=float(pts[:, 0].min()), x1=float(pts[:, 0].max()), z0=float(pts[:, 2].min()), z1=float(pts[:, 2].max()), y0=float(pts[:, 1].min()), y1=float(pts[:, 1].max())))
    return U, tab
if __name__ == '__main__':
    P, C, I, N, names = load_all(); U, tab = units(P, I, N, names); print('üçgen', len(I), 'birim', len(tab) - 1)
    Y = json.load(open(ROOT + '/istanbul3d-v2/data/yapi.json'))
    for t in tab[1:]:
        if t['ag'] == 'lm': continue
        k = sorted((np.hypot(v['ox'] - t['x'], v['oz'] - t['z']), kk) for kk, v in Y.items() if t['x0'] - 25 <= v['ox'] <= t['x1'] + 25 and t['z0'] - 25 <= v['oz'] <= t['z1'] + 25)
        print(t['u'], t['ag'], t['n'], round(t['x']), round(t['z']), f"{round(t['x1']-t['x0'])}x{round(t['z1']-t['z0'])}x{round(t['y1']-t['y0'])}", '|', ' '.join(f"{kk}" for d, kk in k[:3]))
