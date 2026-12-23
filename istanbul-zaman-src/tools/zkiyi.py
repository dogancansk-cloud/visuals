# İstanbul zaman haritası — kıyı çizgisi anahtarları ve çıplak arazi.
# Çıktı: data/arazi.bin (int16 dm, NZ×NX), data/kiyi.bin (benzersiz maskeler: kıyıya işaretli uzaklık, int8, bir öncekinden fark olarak), gen/kiyi.npz (5 m maskeler)
# Kaynaklar: bugünkü kıyı (v2 / Overture), 1786 (Kauffer – istanbul1786), 1453 (istanbul1453); eski koylar elle (aşağıdaki çokgenler),
# dayanak: Algan vd. 2011 (Yenikapı: özgün kıyı bugünkünden ~400 m içeride; liman 11. yy'dan sonra doldu; MÖ 7. binyılda deniz ~15 m alçak).
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import *

# ---- eski koylar (x, z) ----
THEO = [(-3060, 2305), (-2930, 2215), (-2790, 2085), (-2700, 1960), (-2580, 1895), (-2390, 1868), (-2225, 1862), (-2125, 1905), (-2078, 2008), (-2015, 2085), (-1900, 2125), (-2165, 2140), (-2517, 2200), (-2742, 2262), (-2900, 2290)]   # Theodosios (Eleutherios) Limanı: Yenikapı – Langa çukuru
LYKOS_AGIZ = (-2730, 1930)                                                                                          # Lykos deresinin koya döküldüğü yer (dolma buradan başlar)
JUL = [(-1085, 2285), (-1065, 2195), (-985, 2152), (-860, 2140), (-760, 2152), (-700, 2200), (-688, 2300), (-900, 2312)]       # Iulianos / Sophia Limanı: Kadırga çukuru
JUL_KUCUK = [(-1000, 2290), (-985, 2215), (-900, 2190), (-800, 2200), (-770, 2300), (-900, 2312)]                               # 1453'te kalan havuz (Kadırga Limanı)
PROS = [(-185, 700), (-185, 812), (-160, 890), (-70, 945), (50, 950), (150, 905), (205, 815), (205, 700)]                                     # Prosphorion: Sirkeci
PROS_YARIM = [(-120, 700), (-120, 812), (-95, 868), (-20, 900), (70, 895), (130, 815), (130, 700)]
NEO = [(-640, 560), (-575, 705), (-540, 800), (-440, 856), (-320, 860), (-255, 812), (-235, 700), (-420, 600)]                               # Neorion: Bahçekapı – Eminönü
NEO_YARIM = [(-600, 580), (-540, 712), (-500, 790), (-420, 826), (-330, 826), (-285, 800), (-260, 700), (-420, 610)]
DOLMA = (1100, 2300, -2150, -1200)                                                                                             # Dolmabahçe koyu (1614'te dolduruldu): x0, x1, z0, z1
YK2014 = (-3500, -2050, 2300, 2960)                                                                                           # Yenikapı miting alanı dolgusu (2013–14)
QUAY = [(-1000, 200, 250, 900), (-900, 700, -500, 420), (2600, 4300, 1700, 3800)]                                             # 1890–1905: Eminönü–Sirkeci rıhtımı, Galata–Tophane rıhtımı, Haydarpaşa limanı ve garı

def build():
    M = np.load(GEN + '/masks0.npz'); now, s86, s53 = M['now'], M['s86'], M['s53']
    fx = X0 + (np.arange(FW) + 0.5) * FS; fz = Z0 + (np.arange(FH) + 0.5) * FS; FX, FZ = np.meshgrid(fx, fz)
    box = lambda b: (FX > b[0]) & (FX < b[1]) & (FZ > b[2]) & (FZ < b[3])
    poly = lambda P: fine_poly(P) > 0
    xe = int((6400 - X0) / FS)
    now = now.copy(); now[:, xe:] = s86[:, xe:]                                   # doğu şeridinde bugünkü kıyı için 1786 maskesi (Overture kara çokgeni burada eksik)
    m86 = s86 | (s53 & now)                                                       # 1453'te ve bugün denizse 1786'da da deniz (Kauffer oturtma hatası)
    b53 = s53 | (s86 & (FX > 1200) & ~box(DOLMA))                                 # Boğaz ve Anadolu yakasında doğal kıyı: Kauffer (1453 haritası orada kurala dayanıyordu)
    b53 |= s53
    theo = poly(THEO)
    nat = b53 | theo | poly(JUL) | poly(PROS) | poly(NEO)
    # MÖ 6500: deniz ~15 m alçak. Derinlik verisi yok; kıyı Marmara'da ~420 m, Boğaz'da ~110 m, Haliç'te ~200 m denize doğru itildi (tahmini)
    dl = ndi.distance_transform_edt(nat) * FS                                    # denizin içinde kıyıya uzaklık
    halic = (FX < 550) & (FZ < 760) & (FX - FZ * 0.35 < 700)
    marm = (FZ > 760 + np.clip(FX, 0, 3000) * 0.0) & ~halic & ((FZ > 1900) | (FX < 700)) | ((FZ > 300) & (FX > 600) & (FX < 2600) & (FZ - 0.6 * FX > -700))
    shift = np.where(halic, 205.0, np.where(marm, 420.0, 110.0)); shift = ndi.gaussian_filter(shift, 40)
    g65 = nat & (dl > shift)
    lab, _ = ndi.label(g65); g65 = lab == lab[int((4500 - Z0) / FS), int((500 - X0) / FS)]
    # Theodosios Limanı'nın dolması: Lykos'un getirdiği toprak batıdan doğuya ilerler (dalgalı bir cephe); 1100'de doğu ucunda küçük bir havuz kalır
    rng = np.random.default_rng(3); nz_ = cv2.resize(ndi.gaussian_filter(rng.standard_normal((FH // 40 + 2, FW // 40 + 2)), 1.2).astype(np.float32), (FW, FH), interpolation=cv2.INTER_CUBIC); nz_ /= nz_.std()
    theo700 = theo & ~(FX + (FZ - 2050) * 0.55 + nz_ * 45 < -2620)
    theo1100 = poly([(-2335, 2160), (-2310, 2020), (-2215, 1935), (-2125, 1932), (-2078, 2008), (-2015, 2085), (-1900, 2125), (-2165, 2140)]) & theo
    k700 = b53 | theo700 | poly(JUL) | poly(PROS_YARIM) | poly(NEO)
    k1100 = b53 | theo1100 | poly(JUL) | poly(NEO)
    k1250 = b53 | poly(JUL) | poly(NEO_YARIM)
    k1453 = (b53 | poly(JUL_KUCUK))
    k1560 = b53
    k1620 = b53 & ~(box(DOLMA) & ~m86)
    k1786 = m86 & ~(box(DOLMA) & ~m86)
    q = np.zeros_like(now)
    for b in QUAY: q |= box(b)
    k1905 = np.where(q, now | (k1786 & now), k1786)                               # rıhtım ve liman dolguları
    yk = box(YK2014) & ~now & (ndi.distance_transform_edt(k1786) * FS > 150)       # 2013–14 dolgusu: 1950'lerin sahil yolunun güneyi
    k1962 = now | yk
    keys = [(-6500, g65), (-5000, nat), (450, nat), (700, k700), (1100, k1100), (1250, k1250), (1453, k1453), (1560, k1560), (1612, k1560), (1620, k1620), (1786, k1786), (1890, k1786), (1905, k1905), (1955, k1905), (1962, k1962), (2012, k1962), (2015, now)]
    return keys, now

def sdf(sea):
    d = np.where(sea, -ndi.distance_transform_edt(sea), ndi.distance_transform_edt(~sea)) * FS
    k = int(STEP / FS); v = d[::k, ::k][:NZ, :NX]; o = np.full((NZ, NX), -1200.0, np.float32); o[:v.shape[0], :v.shape[1]] = v
    o[v.shape[0]:, :] = o[v.shape[0] - 1, :][None, :]; o[:, v.shape[1]:] = o[:, v.shape[1] - 1][:, None]
    return o

if __name__ == '__main__':
    keys, now = build(); os.makedirs(OUT, exist_ok=True)
    uniq = []; idx = []
    for y, m in keys:
        for i, u in enumerate(uniq):
            if np.array_equal(u, m): idx.append(i); break
        else: idx.append(len(uniq)); uniq.append(m)
    S = [sdf(m) for m in uniq]
    Q = [np.round(np.sign(s) * np.sqrt(np.minimum(np.abs(s), 1200) / 1200) * 127).astype(np.int8) for s in S]
    buf = bytearray(); prev = np.zeros(NZ * NX, np.int8)
    for q in Q: f = q.ravel(); buf += (f.astype(np.int16) - prev.astype(np.int16)).astype(np.int8).tobytes(); prev = f     # fark (mod 256)
    open(OUT + '/kiyi.bin', 'wb').write(bytes(buf))
    Tb = terrain_base(now); open(OUT + '/arazi.bin', 'wb').write(np.round(Tb * 10).astype('<i2').tobytes())
    np.savez_compressed(GEN + '/kiyi.npz', **{'m%d' % i: u for i, u in enumerate(uniq)}); np.save(GEN + '/Tb.npy', Tb)
    json.dump(dict(yil=[k[0] for k in keys], maske=idx, n=len(uniq)), open(GEN + '/kiyi.json', 'w'))
    import gzip; print('anahtar', [k[0] for k in keys], 'maske', idx, 'kiyi.bin', len(buf), 'gz', len(gzip.compress(bytes(buf))), 'arazi gz', len(gzip.compress(np.round(Tb * 10).astype('<i2').tobytes())))
    for i, u in enumerate(uniq): print(i, 'deniz oranı', round(float(u.mean()), 4))
