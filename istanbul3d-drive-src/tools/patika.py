# Park yolları: İstanbul 3D v2 haritasının yaya yolları (istanbul3d-v2/data/r_*.bin, sınıf 3, yarı genişliği 1,1 m: park, bahçe ve kıyı patikaları) oyunun zeminine boyanır (src/world/roadpaint.ts).
# Araba yolunun ve kaldırımının içinde kalan kesimler atılır (oyunun kaldırımı zaten var), denizde kalanlar atılır. Yalnız görüntü: çarpma ve trafik yok.
# Çıktı: data/patika.bin: u32 parça sayısı; her parça u8 nokta sayısı, u8 yarı genişlik × 50, sonra i16 x, z (0,25 m adım).  Kullanım: python3 tools/patika.py [data klasörü]
import glob, json, os, struct, sys
import numpy as np, cv2
K = os.path.dirname(os.path.abspath(__file__)); V2 = os.environ.get('HARITA') or f'{K}/../../istanbul3d-v2/data'; D = sys.argv[1] if len(sys.argv) > 1 else f'{K}/../../istanbul3d-drive/data'; CERCEVE = 1 - 0.000568
M = json.load(open(f'{V2}/meta.json')); G = json.load(open(f'{D}/meta.json'))['grid']; W = json.load(open(f'{D}/roads.json'))['ways']; C = 1.0      # maske gözü (m)
nx, nz = int((G['nx'] - 1) * G['step'] / C), int((G['nz'] - 1) * G['step'] / C); yol = np.zeros((nz, nx), np.uint8); SH = 16
def ciz(P, en): cv2.polylines(yol, [np.round((np.array(P, float).reshape(-1, 2) - [G['x0'], G['z0']]) / C * SH).astype(np.int32)], False, 1, max(1, round(en / C)), cv2.LINE_8, 4)
for w in W:
    if w[4] != 1 and w[0] <= 9 and w[0] != 7: ciz(w[5], w[1] + (4.4 if 2 <= w[0] <= 6 else 0.6))
gb = open(f'{D}/ground.bin', 'rb').read(); n = G['nx'] * G['nz']; su = np.frombuffer(gb, np.uint8, n, n * 2).reshape(G['nz'], G['nx']) == 1
def disi(x, z):
    i, j = int((x - G['x0']) / C), int((z - G['z0']) / C)
    if i < 0 or j < 0 or i >= nx or j >= nz or yol[j, i]: return False
    return not su[int(round((z - G['z0']) / G['step'])), int(round((x - G['x0']) / G['step']))]
def sade(P, e=0.25):      # Douglas–Peucker
    if len(P) < 3: return P
    a, b = np.array(P[0]), np.array(P[-1]); d = b - a; L = np.hypot(*d); Q = np.array(P); u = np.abs((Q[:, 0] - a[0]) * d[1] - (Q[:, 1] - a[1]) * d[0]) / L if L > 1e-6 else np.hypot(*(Q - a).T); i = int(u.argmax())
    return sade(P[:i + 1], e)[:-1] + sade(P[i:], e) if u[i] > e else [P[0], P[-1]]
R = []; top = 0
for f in sorted(glob.glob(f'{V2}/r_*.bin')):
    rx, rz = map(int, os.path.basename(f)[2:-4].split('_')); ox, oz = M['x0'] + rx * M['reg'] - 1000, M['z0'] + rz * M['reg'] - 1000; b = open(f, 'rb').read(); o = 4
    for _ in range(struct.unpack_from('<I', b, 0)[0]):
        c, w, k = b[o], b[o + 1] / 20, b[o + 2]; o += 3; P = [((ox + struct.unpack_from('<H', b, o + 4 * i)[0] * 0.08) * CERCEVE, oz + struct.unpack_from('<H', b, o + 4 * i + 2)[0] * 0.08) for i in range(k)]; o += 4 * k
        if c != 3 or w > 1.5: continue
        S = [P[0]]
        for p, q in zip(P, P[1:]): L = np.hypot(q[0] - p[0], q[1] - p[1]); m = max(1, int(np.ceil(L / 2))); S += [(p[0] + (q[0] - p[0]) * t / m, p[1] + (q[1] - p[1]) * t / m) for t in range(1, m + 1)]
        run = []
        for i, p in enumerate(S + [None]):
            if p is not None and disi(*p): run.append(p); continue
            if len(run) >= 4: R.append((w, sade(run))); top += sum(np.hypot(q[0] - r[0], q[1] - r[1]) for r, q in zip(run, run[1:]))
            run = []
out = []
for w, P in R:
    for i in range(0, len(P) - 1, 200): out.append((w, P[i:i + 201]))
with open(f'{D}/patika.bin', 'wb') as h:
    h.write(struct.pack('<I', len(out)))
    for w, P in out: h.write(struct.pack('<BB', len(P), round(w * 50)) + b''.join(struct.pack('<hh', round(x * 4), round(z * 4)) for x, z in P))
print(f'park yolu: {len(out)} parça, {top / 1000:.0f} km, {os.path.getsize(f"{D}/patika.bin") / 1024:.0f} KB')
