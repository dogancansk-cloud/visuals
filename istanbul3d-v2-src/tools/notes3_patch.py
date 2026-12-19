# 19 Aralık notları (Sultanahmet – Topkapı) için veri düzeltmeleri (yinelenebilir). Yeni modeller: src/sultanahmet.js
#   - simge karosu (6,5): Bab-ı Hümayun'un açıklıksız dolu kütlesi ve Aya İrini'nin eski kutu modeli çıkarılır
#     (köşe dizisi yeniden sıralanmaz; topkapi_skirt.json'daki sayaç buna göre güncellenir ki etek aracı yeniden çalışabilsin)
#   - sıradan binalar: Arkeoloji Müzesi ana bina, Çinili Köşk, Eski Şark Eserleri, Ayasofya kuzeydoğusundaki küçük kutu çıkarılır
#   - yeni gövdelerin içinde kalan ağaçlar çıkarılır; etiketler eklenir
import json, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DATA') or os.path.join(HERE, '..', '..', 'istanbul3d-v2', 'data')
meta = json.load(open(D + '/meta.json')); X0, Z0, REG = meta['x0'], meta['z0'], meta['reg']
def in_rect(x, z, ox, oz, ux, uz, u0, u1, v0, v1):
    dx, dz = np.asarray(x) - ox, np.asarray(z) - oz; u = dx * ux + dz * uz; v = -dx * uz + dz * ux; return (u > u0) & (u < u1) & (v > v0) & (v < v1)

# ---------- simge karosu ----------
key = '6_5'; fn = D + '/lm/lm_%s.bin' % key; dd = open(fn, 'rb').read(); nv, ni, ox, oz = struct.unpack_from('<IIff', dd, 0); o = 16
pos = np.frombuffer(dd, '<u2', nv * 3, o).reshape(-1, 3); o += nv * 6; col = np.frombuffer(dd, np.uint8, nv * 3, o).reshape(-1, 3); o += nv * 3; o += (-o) % 4
idx = np.frombuffer(dd, '<u2' if nv < 65536 else '<u4', ni, o).astype(np.int64).reshape(-1, 3)
x = pos[:, 0] * 0.05 + ox; z = pos[:, 2] * 0.05 + oz; cx = x[idx].mean(1); cz = z[idx].mean(1); c0 = col[idx[:, 0]].astype(int)
rm = in_rect(cx, cz, 208.9, 1647.89, 0.7284, 0.6852, -22.6, 22.6, -9.6, 9.6)                       # Bab-ı Hümayun kütlesi (çekirdek + alt kabuk)
old = np.zeros(len(idx), bool)
for k in [(86, 100, 117), (171, 66, 43), (46, 43, 50), (173, 147, 123)]: old |= (c0 == k).all(1)
rm |= old & in_rect(cx, cz, 178.8, 1525.7, 0.7604, 0.6494, -30, 30, -19, 19)                        # eski Aya İrini
if rm.any():
    sk = HERE + '/topkapi_skirt.json'; S = json.load(open(sk)) if os.path.exists(sk) else {}
    if key in S: S[key][1] -= 3 * int(rm[:S[key][1] // 3].sum()); json.dump(S, open(sk, 'w'))
    idx = idx[~rm]; b = struct.pack('<IIff', nv, idx.size, ox, oz) + pos.astype('<u2').tobytes() + col.tobytes(); b += b'\0' * ((-len(b)) % 4) + (idx.astype('<u2') if nv < 65536 else idx.astype('<u4')).tobytes()
    open(fn, 'wb').write(b); ix = json.load(open(D + '/lm/index.json'))
    for t in ix['tiles']:
        if (t[0], t[1]) == (6, 5): t[4] = len(idx)
    json.dump(ix, open(D + '/lm/index.json', 'w'), separators=(',', ':'))
print('karo 6_5: çıkarılan üçgen', int(rm.sum()))

# ---------- sıradan binalar ----------
DROP = [(201.8, 1335.7, 4), (179.3, 1262.9, 4), (119.7, 1335.7, 4), (169.9, 1632.9, 3)]     # Arkeoloji ana bina, Çinili Köşk, Eski Şark, Ayasofya KD kutusu
nd = 0
for rk in meta['regions']:
    rx, rz = map(int, rk.split('_')); bx, bz = X0 + rx * REG - 200, Z0 + rz * REG - 200
    if not any(bx - 50 < x < bx + REG + 450 and bz - 50 < zz < bz + REG + 450 for x, zz, r in DROP): continue
    f2 = D + '/b_%s.bin' % rk; dd = open(f2, 'rb').read(); cnt = struct.unpack_from('<I', dd, 0)[0]; o = 4; recs = []; ch = False
    for _ in range(cnt):
        n = dd[o]; rec = dd[o:o + 8 + n * 4]; o += 8 + n * 4; q = np.frombuffer(rec, '<u2', n * 2, 8).reshape(-1, 2); mx, mz = bx + q[:, 0].mean() * 0.04, bz + q[:, 1].mean() * 0.04
        if any(np.hypot(mx - x, mz - zz) < r for x, zz, r in DROP): ch = True; nd += 1; continue
        recs.append(rec)
    if ch: open(f2, 'wb').write(struct.pack('<I', len(recs)) + b''.join(recs))
print('sıradan binalar: çıkarılan', nd)

# ---------- ağaçlar ----------
tr = np.frombuffer(open(D + '/trees.bin', 'rb').read(), dtype=np.float32).reshape(-1, 4); X, Z = tr[:, 0], tr[:, 2]
E = (0.5646, -0.8254)
drop = in_rect(X, Z, 208.9, 1647.89, 0.7284, 0.6852, -22, 22, -10, 10) | in_rect(X, Z, 178.8, 1525.7, 0.7604, 0.6494, -66, 30, -19, 19) | in_rect(X, Z, 155.5, 1648.5, 0.822, 0.569, -8, 16, -24, 8) | in_rect(X, Z, -3.5, 1433, 0.574, 0.819, -9, 9, -6, 6)
drop |= in_rect(X, Z, 230.4, 1303.8, *E, -112, 70, -23, 27) | in_rect(X, Z, 230.4, 1303.8, *E, 45, 70, -62, 0) | in_rect(X, Z, 230.4, 1303.8, *E, -112, -85, -48, 0) | in_rect(X, Z, 230.4, 1303.8, *E, -13, 23, -78, -34) | in_rect(X, Z, 230.4, 1303.8, *E, -122, -64, -87, -56)
if drop.any(): open(D + '/trees.bin', 'wb').write(tr[~drop].astype(np.float32).tobytes())
print('ağaçlar: çıkarılan', int(drop.sum()))

# ---------- etiketler ----------
lf = D + '/labels.json'; L = json.load(open(lf)); n = 0
for a in [['Aya İrini', 179, 1526, 0], ['Arkeoloji Müzeleri', 205, 1330, 0], ['Bab-ı Hümayun', 209, 1648, 0]]:
    if not any(l[0] == a[0] for l in L): L.append(a); n += 1
if n: json.dump(L, open(lf, 'w'), ensure_ascii=False, separators=(',', ':'))
print('etiket: eklenen', n)
