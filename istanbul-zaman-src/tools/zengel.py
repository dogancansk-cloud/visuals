# Evlerin yapılamayacağı yerler: gen/engel.json (parametrik yapıların kutuları) + gen/engel.npz (v2'den alınan yapıların ayak izi ızgarası, 4 m: B0 ilk yıl, B1 son yıl)
# Girdi: gen/engel_h.npz (zmodel.py), gen/engel_t1.json (zkur.mjs: kutular + her yapının ömrü)
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import *
import cv2
T = json.load(open(GEN + '/engel_t1.json')); Hn = np.load(GEN + '/engel_h.npz'); E = Hn['E']; B0 = E.copy(); B1 = np.where(E < 32000, 32000, 32000).astype(np.int16)
ATLA = {'surisultani', 'valens', 'galatakoprusu', 'ataturkkoprusu', 'bogazkoprusu', 'halickoprusu', 'metrokoprusu'}
for k in Hn.files:
    if not k.endswith('_y'): continue
    mid = k[2:-2]; 
    if mid in ATLA or mid not in T['omur']: 
        if mid not in ATLA: print('ömrü yok (yapilar.js içinde kullanılmıyor):', mid)
        continue
    y0, y1 = T['omur'][mid]; ys = Hn[k].astype(int); xs = Hn['m_' + mid + '_x'].astype(int); img = np.zeros(B0.shape, np.uint8); img[ys, xs] = 1; img = cv2.dilate(img, np.ones((3, 3), np.uint8)); m = img > 0
    B0[m] = np.minimum(B0[m], y0)
kutu = [[x, z, hu, hv, math.radians(a), y0, (y1 if y1 < 9000 else 99999)] for x, z, hu, hv, a, y0, y1, _ in T['kutu']]
json.dump(kutu, open(GEN + '/engel.json', 'w')); np.savez_compressed(GEN + '/engel.npz', B0=B0, B1=B1); print('engel.json', len(kutu), 'kutu; ızgarada dolu hücre', int((B0 < 32000).sum()))
