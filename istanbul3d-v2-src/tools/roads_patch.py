# Yol verisindeki boşluklar (yinelenebilir). Kaynak veride tünel / alt geçit diye işaretli parçalar haritaya alınmamış; ana yollar ortasından kopuk kalıyordu.
#   - Atatürk Bulvarı, Bozdoğan Kemeri'nin altından geçen 70 m (iki şerit yönü): yol kemerin içinden geçmiyordu
#   - Yenikapı sahil yolu (Kennedy Cd.): alt geçit kesimi, ≈500 m; iki yön + Namık Kemal Cd. bağlantısı
# Kayıt biçimi: sınıf u8, yarı genişlik*20 u8, nokta sayısı u8, noktalar (u16,u16)*0,08 m (bölge kökeni -1000 m)
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); X0, Z0, REG = meta['x0'], meta['z0'], meta['reg']
def bez(p0, d0, p3, d3, k=150, n=16):
    p0 = np.array(p0, float); p3 = np.array(p3, float); p1 = p0 + np.array(d0) * k; p2 = p3 + np.array(d3) * k; t = np.linspace(0, 1, n)[:, None]
    return ((1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3).tolist()
b, d, f, c = (-2370.6, 2407.9), (-1927.7, 2181.8), (-1667.9, 2234.2), (-2129.8, 2168.1)
c1 = bez(b, (0.99, -0.13), d, (-1, 0.08)); c2 = bez(b, (0.99, -0.13), f, (-0.98, -0.2), k=170)
near = min(c1, key=lambda p: abs(p[0] - c[0]))
ADD = [(0, 5.5, [(-1928, 799), (-1943, 830), (-1959, 861)]), (0, 5.5, [(-1946, 787), (-1965, 814), (-1984, 841)]),
       (0, 5.5, c1), (0, 5.5, c2), (1, 2.75, [c, (c[0], (c[1] + near[1]) / 2), tuple(near)])]
n = 0
for cls, w, pts in ADD:
    rx, rz = int((pts[0][0] - X0) // REG), int((pts[0][1] - Z0) // REG); ox, oz = X0 + rx * REG - 1000, Z0 + rz * REG - 1000
    fn = D + '/r_%d_%d.bin' % (rx, rz); dd = open(fn, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; have = False
    q = [(int(round((x - ox) / 0.08)), int(round((z - oz) / 0.08))) for x, z in pts]
    for _ in range(cnt):
        k, ww, npt = struct.unpack_from('<BBB', dd, o); o += 3; a = struct.unpack_from('<HH', dd, o); e = struct.unpack_from('<HH', dd, o + (npt - 1) * 4); o += npt * 4
        if k == cls and npt == len(q) and a == q[0] and e == q[-1]: have = True; break
    if have: continue
    rec = struct.pack('<BBB', cls, int(round(w * 20)), len(q)) + b''.join(struct.pack('<HH', *p) for p in q)
    open(fn, 'wb').write(struct.pack('<I', cnt + 1) + dd[4:] + rec); n += 1
print('yollar: eklenen', n)
