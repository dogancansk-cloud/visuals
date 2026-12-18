# Topkapı Sarayı düzeltmeleri (yinelenebilir):
#   1) renk: saray gri bir kütle gibi okunuyordu (kurşun çatı ile gölgedeki duvar aynı tonda). Simge yapı karolarında (lm_6_4, lm_6_5)
#      saray alanındaki çatı rengi mavimsi kurşuna, duvar rengi sıcak kreme çevrilir; dış surlar ve külahlar aynı kalır.
#   2) Bâbüsselâm'ın (Orta Kapı) hemen önündeki sıradan binalar: yükseklik verisi kapı kulelerinden etkilenmiş, 3 katlı ev gibi
#      duruyorlardı. Gerçekte tek katlı gişe / güvenlik yapıları; kapının 60 m yakınındakiler 4,6 m'ye indirilir.
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
BOX = (230, 600, 990, 1420)                                   # saray alanı (x0, x1, z0, z1); Ayasofya ve surlar dışarıda kalır
MAP = {(86, 100, 117): (104, 128, 164), (106, 113, 126): (120, 140, 170),          # kurşun çatılar
       (246, 237, 214): (252, 232, 190), (226, 212, 182): (242, 220, 176), (235, 225, 204): (248, 228, 186)}   # duvarlar
LM = D + '/lm'; n = 0
for i, j in [(6, 4), (6, 5)]:
    fn = LM + '/lm_%d_%d.bin' % (i, j); dd = bytearray(open(fn, 'rb').read()); nv, ni, ox, oz = struct.unpack_from('<IIff', dd, 0)
    pos = np.frombuffer(dd, '<u2', nv * 3, 16).reshape(-1, 3); co = 16 + nv * 6; col = np.frombuffer(dd, np.uint8, nv * 3, co).reshape(-1, 3).copy()
    x = pos[:, 0] * 0.05 + ox; z = pos[:, 2] * 0.05 + oz; inb = (x > BOX[0]) & (x < BOX[1]) & (z > BOX[2]) & (z < BOX[3])
    for a, b in MAP.items():
        m = inb & (col == a).all(1); n += int(m.sum()); col[m] = b
    dd[co:co + nv * 3] = col.tobytes(); open(fn, 'wb').write(bytes(dd))
print('renk: değişen köşe', n)

meta = json.load(open(D + '/meta.json')); X0, Z0, REG = meta['x0'], meta['z0'], meta['reg']; G = (349.0, 1349.0); nb = 0
for key in meta['regions']:
    rx, rz = map(int, key.split('_')); ox, oz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if not (ox - 100 < G[0] < ox + REG + 500 and oz - 100 < G[1] < oz + REG + 500): continue
    fn = D + '/b_%s.bin' % key; dd = bytearray(open(fn, 'rb').read()); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; ch = False
    for _ in range(cnt):
        nv, flags, wall, roof, h, base = struct.unpack_from('<BBBBHh', dd, o); q = np.frombuffer(dd, '<u2', nv * 2, o + 8).reshape(-1, 2)
        cx, cz = ox + q[:, 0].mean() * 0.04, oz + q[:, 1].mean() * 0.04
        if np.hypot(cx - G[0], cz - G[1]) < 60 and cz > G[1] + 8 and h > 46: struct.pack_into('<H', dd, o + 4, 46); ch = True; nb += 1
        o += 8 + nv * 4
    if ch: open(fn, 'wb').write(bytes(dd))
print('Orta Kapı önü: alçaltılan bina', nb)
