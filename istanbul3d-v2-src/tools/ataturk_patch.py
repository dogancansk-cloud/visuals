# Atatürk (Unkapanı) Köprüsü elle modellendi (istanbul3d-v2/src/main.js). Eski pişirilmiş köprü parçaları (tabliye plakaları, ayaklar)
# simge yapı karolarından çıkarılır: köprü ekseninin 24 m yakınındaki, 12 m'den alçak üçgenler. Yalnız "tiles" listesi; yinelenebilir.
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
A = np.array([-948.5, -210.0]); B = np.array([-1381.5, 55.5]); AB = B - A; LEN = np.hypot(*AB); U = AB / LEN
LM = D + '/lm'; ix = json.load(open(LM + '/index.json')); out = []; cut = 0
for i, j, mx, mz, nt in ix['tiles']:
    fn = LM + '/lm_%d_%d.bin' % (i, j)
    if abs(mx + 1165) > 1400 or abs(mz + 77) > 1400: out.append([i, j, mx, mz, nt]); continue
    dd = open(fn, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', dd, 0)
    o = 16; pos = np.frombuffer(dd, '<u2', nv * 3, o).reshape(-1, 3); o += nv * 6; col = np.frombuffer(dd, np.uint8, nv * 3, o).reshape(-1, 3); o += nv * 3; o += (-o) % 4
    idx = np.frombuffer(dd, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3)
    x = pos[:, 0] * 0.05 + ox; y = pos[:, 1] * 0.05 - 60; z = pos[:, 2] * 0.05 + oz; cx = x[idx].mean(1); cz = z[idx].mean(1); ymax = y[idx].max(1)
    s = (cx - A[0]) * U[0] + (cz - A[1]) * U[1]; t = -(cx - A[0]) * U[1] + (cz - A[1]) * U[0]
    rm = (s > 20) & (s < LEN - 5) & (np.abs(t) < 24) & (ymax < 12)
    if not rm.any(): out.append([i, j, mx, mz, nt]); continue
    cut += int(rm.sum()); idx = idx[~rm]
    if not len(idx): os.remove(fn); continue
    used, inv = np.unique(idx.reshape(-1), return_inverse=True); p2 = pos[used]; c2 = col[used]; n2 = len(used)
    b = struct.pack('<IIff', n2, len(inv), ox, oz) + p2.astype('<u2').tobytes() + c2.tobytes(); b += b'\0' * ((-len(b)) % 4) + (inv.astype('<u2') if n2 < 65536 else inv.astype('<u4')).tobytes()
    open(fn, 'wb').write(b); out.append([i, j, round(float(x[idx].mean()), 0), round(float(z[idx].mean()), 0), len(idx)])
ix['tiles'] = out; json.dump(ix, open(LM + '/index.json', 'w'), separators=(',', ':'))
print('simge yapılar: çıkarılan üçgen', cut)
