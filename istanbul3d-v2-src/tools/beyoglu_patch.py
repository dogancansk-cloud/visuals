# Beyoğlu çekirdeği (Karaköy – Galata – Tünel – İstiklal – Taksim – Cihangir): sıradan binalar gerçek dokuya yaklaştırılır (yinelenebilir).
# Veride bu bölgedeki 5057 binanın ortanca yüksekliği 13 m (4 kat) ve %97'si turuncu kiremitli kırma / çekme çatılıydı;
# gerçekte bitişik nizam 5–7 katlı apartmanlar, çoğu düz ya da korkuluk arkasında alçak çatılı, cepheler gri – krem – aşı boyası tonlarında.
#   1) renk paletine Pera tonları eklenir (meta.json): duvar 9–17, çatı 11–18
#   2) İstiklal Caddesi veride 4,5 m'lik yaya yolu olarak geçiyordu: 13 m genişliğinde cadde yapılır
#   3) taban alanı 45 m²'den büyük binalar: yükseklik x1,2 + 1,5 m (10,5–30 m arası; 26 m'den yüksekler aynen kalır),
#      İstiklal'e 40 m'den yakın olanlar en az 18,5–23,5 m; çatı %62 düz (gri / teras), %38 çekme (koyu kiremit); cephe %70 Pera tonu
#      İşlenen binanın flags alanında 7. bit işaretlenir; ikinci çalıştırmada atlanır.
import json, os, struct, math, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
mf = D + '/meta.json'; meta = json.load(open(mf)); X0, Z0, REG = meta['x0'], meta['z0'], meta['reg']
WALLS = ['#dcd8d0', '#cfc7b8', '#e6cfa8', '#dfc0ae', '#cdd2d6', '#eadfcd', '#c4b9a8', '#d9c8b0', '#bcae9c']
ROOFS = ['#8a8d90', '#7c7f84', '#9a958c', '#a29a90', '#8f5a48', '#9c6450', '#7e5446', '#b0705a']
pal = meta['palette']
if len(pal['walls']) == 9: pal['walls'] += WALLS
if len(pal['roofs']) == 11: pal['roofs'] += ROOFS
json.dump(meta, open(mf, 'w'), ensure_ascii=False, separators=(',', ':'))
ZONE = [(-820, 150), (-880, -250), (-760, -700), (-560, -1050), (-330, -1330), (120, -1700), (560, -1800), (900, -1620), (980, -1250), (820, -900), (560, -560), (300, -330), (40, -60), (-250, 230), (-600, 300)]
def in_poly(x, z, P):
    c = False; j = len(P) - 1
    for i in range(len(P)):
        xi, zi = P[i]; xj, zj = P[j]
        if (zi > z) != (zj > z) and x < (xj - xi) * (z - zi) / (zj - zi) + xi: c = not c
        j = i
    return c

# ---------- İstiklal Caddesi ----------
axis = None
for key in meta['roadRegions']:
    fn = D + '/r_%s.bin' % key; dd = bytearray(open(fn, 'rb').read()); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; ch = False
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 1000, Z0 + rz * REG - 1000
    for _ in range(cnt):
        cls, hw, npt = dd[o], dd[o + 1], dd[o + 2]; q = np.frombuffer(bytes(dd[o + 3:o + 3 + npt * 4]), '<u2').reshape(-1, 2) * 0.08; xs, zs = ox + q[:, 0], oz + q[:, 1]
        if npt > 20 and abs(xs[0] + 378) < 3 and abs(zs[0] + 553) < 3 and np.hypot(np.diff(xs), np.diff(zs)).sum() > 1000:
            axis = np.c_[xs, zs]
            if cls != 2 or hw != 130: dd[o] = 2; dd[o + 1] = 130; ch = True
        o += 3 + npt * 4
    if ch: open(fn, 'wb').write(dd)
print('İstiklal ekseni:', 'bulundu, %d nokta, %.0f m' % (len(axis), np.hypot(np.diff(axis[:, 0]), np.diff(axis[:, 1])).sum()) if axis is not None else 'BULUNAMADI')
def dist_axis(x, z):
    if axis is None: return 1e9
    a, b = axis[:-1], axis[1:]; d = b - a; t = np.clip(((x - a[:, 0]) * d[:, 0] + (z - a[:, 1]) * d[:, 1]) / ((d ** 2).sum(1) + 1e-9), 0, 1)
    return np.hypot(a[:, 0] + d[:, 0] * t - x, a[:, 1] + d[:, 1] * t - z).min()

# ---------- binalar ----------
frac = lambda v: v - math.floor(v); rnd = lambda x, z, k: frac(math.sin(x * 12.9898 + z * 78.233 + k * 37.719) * 43758.5453)
n = nh = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if ox > 1200 or ox + REG + 400 < -1000 or oz > 500 or oz + REG + 400 < -2000: continue
    fn = D + '/b_%s.bin' % key; dd = bytearray(open(fn, 'rb').read()); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; ch = False
    for _ in range(cnt):
        nv, flags, wall, roof, h, base = struct.unpack_from('<BBBBHh', dd, o); q = np.frombuffer(bytes(dd[o + 8:o + 8 + nv * 4]), '<u2').reshape(-1, 2) * 0.04
        x, z = ox + q[:, 0], oz + q[:, 1]; cx, cz = float(x.mean()), float(z.mean()); area = abs(float((x * np.roll(z, -1) - np.roll(x, -1) * z).sum())) / 2
        if not (flags & 128) and area >= 45 and in_poly(cx, cz, ZONE):
            hm = h / 10; big = (flags & 7) == 0 and (area >= 1100 or hm >= 34)
            if not big:
                if hm < 26:
                    h2 = min(30.0, max(10.5, hm * 1.2 + 1.5))
                    if dist_axis(cx, cz) < 40: h2 = max(h2, 18.5 + 5 * rnd(cx, cz, 1))
                    if h2 > hm + 0.05: nh += 1
                    hm = h2
                r = rnd(cx, cz, 2)
                if r < 0.62: t = 0; roof = (11 + int(rnd(cx, cz, 3) * 4)) if rnd(cx, cz, 4) < 0.78 else (15 + int(rnd(cx, cz, 3) * 4))
                else: t = 2; roof = 15 + int(rnd(cx, cz, 3) * 4)
                if rnd(cx, cz, 5) < 0.7: wall = 9 + int(rnd(cx, cz, 6) * 9)
                flags = (flags & 0x78) | t
                struct.pack_into('<BBBBH', dd, o, nv, flags | 128, wall, roof, int(round(hm * 10)))
            else: dd[o + 1] = flags | 128
            n += 1; ch = True
        o += 8 + nv * 4
    if ch: open(fn, 'wb').write(dd)
print('binalar: işlenen', n, '· yüksekliği artan', nh)
