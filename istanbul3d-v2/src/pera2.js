// Beyoğlu, ikinci grup: Çiçek Pasajı, Mısır Apartmanı, Suriye Pasajı, Narmanlı Han, Metro Han (Tünel), konsolosluk sarayları (Rusya, Fransa, Hollanda, İtalya, İsveç),
// Taksim'deki Fransız Konsolosluğu, Kamondo Merdivenleri, Tophane-i Amire, Tophane Çeşmesi ve Saat Kulesi.
// Taban çizgileri data/yapi.json'dan; kat sayıları ve cephe düzenleri sadeleştirilmiş.
import { makeKit, mergeKits } from './kit.js?v=20261222b';
const G = [54, 66, 86];
const pal = (K, wall, roof, o = {}) => ({ WALL: K(...wall), BASE: K(206, 196, 180), TRIM: K(250, 246, 236, 1.12), GLASS: K(...G), ROOF: K(...roof), LEAD: K(112, 122, 136), SKY: K(132, 172, 192), ...o });
// bir yüzde kemerli kapı + yanlarında kemerli dükkânlar
const arcade = (T, f, C, y1, n, hw, skip = -1) => { for (let i = 0; i < n; i++) if (i !== skip) T.archPane(f, (f.L * (i + 0.5)) / n, hw, 0.3, y1 - hw, C.GLASS, 0.07, 6); };
// sütunlu, alınlıklı giriş: f yüzünde sc merkezli, w genişlik, y0..y1 sütun, d çıkma
const portico = (T, f, sc, w, y0, y1, d, n, C, rise = 2.6) => {
  const { FP, quad, band, pediment, wq } = T, col = (s) => { const r = 0.42, k = C.TRIM; for (let i = 0; i < 6; i++) { const a = (2 * Math.PI * i) / 6, b = (2 * Math.PI * (i + 1)) / 6, p = (t, y) => FP(f, s + r * Math.cos(t), y, d - 0.7 + r * Math.sin(t)); quad(p(a, y0), p(b, y0), p(b, y1), p(a, y1), k, [f.d[0] * Math.cos((a + b) / 2) + f.n[0] * Math.sin((a + b) / 2), 0, f.d[1] * Math.cos((a + b) / 2) + f.n[1] * Math.sin((a + b) / 2)]); } };
  for (let i = 0; i < n; i++) col(sc - w / 2 + 0.7 + ((w - 1.4) * i) / (n - 1));
  band(f, sc - w / 2, sc + w / 2, y1, y1 + 1.1, d, C.TRIM); pediment(f, sc - w / 2, sc + w / 2, y1 + 1.1, rise, d + 1.5, C.TRIM, C.ROOF, d); band(f, sc - w / 2, sc + w / 2, -4, y0, d, C.BASE); wq(f, sc - 1.1, sc + 1.1, y0, y0 + 3.2, 0.06, C.GLASS);
};
const longest = (T, P, dir) => T.edges(P).filter((f) => f.n[0] * dir[0] + f.n[1] * dir[1] > 0.75).sort((a, b) => b.L - a.L)[0];

export function buildPasajlar(THREE, D) {
  const kits = [];
  { // Çiçek Pasajı (Cité de Péra): İstiklal cephesi +u; ortasından cam tonozlu pasaj geçer
    const T = makeKit(D.cicek), { K, poly, quad, box, archPane, band, wq, tri } = T, C = pal(K, [230, 218, 194], [96, 104, 120]), P = D.cicek.P;
    poly(P, 17.5, C, { rows: [[5.8, 8.6], [9.8, 12.4], [13.6, 16.2]], sp: 3.3, ww: 1.4, sk: -5, roof: 'hip', R: D.cicek.R[0], rise: 4.2, inset: 3.2, base: 4.6, belts: [[4.7, 5.2, 0.25], [9.0, 9.3, 0.15]] });
    const f = longest(T, P, [1, 0]), m = f.L / 2; arcade(T, f, C, 4.4, 9, 1.2, 4); band(f, m - 4.2, m + 4.2, 0, 19.6, 0.5, C.TRIM); archPane(f, m, 2.6, 0, 4.6, C.GLASS, 0.56, 10); for (const [a, b] of [[8.6, 11.4], [13, 15.8]]) for (const s of [-2.2, 0, 2.2]) wq(f, m + s - 0.7, m + s + 0.7, a, b, 0.56, C.GLASS); T.pediment(f, m - 4.4, m + 4.4, 19.6, 3, 5, C.TRIM, C.ROOF, 0.5);
    for (let i = 0; i < 10; i++) { const u0 = -19 + i * 3.4, u1 = u0 + 3.4, y = 22.5, k = i % 2 ? C.SKY : K(156, 192, 208); quad([u0, y, -3.6], [u1, y, -3.6], [u1, y + 3, 0], [u0, y + 3, 0], k, [0, 1, -1]); quad([u0, y, 3.6], [u1, y, 3.6], [u1, y + 3, 0], [u0, y + 3, 0], k, [0, 1, 1]); }
    tri([15, 22.5, -3.6], [15, 22.5, 3.6], [15, 25.5, 0], C.SKY, [1, 0, 0]); tri([-19, 22.5, -3.6], [-19, 22.5, 3.6], [-19, 25.5, 0], C.SKY, [-1, 0, 0]); kits.push(T); }
  { // Mısır Apartmanı: İstiklal cephesi -u, köşeleri yuvarlatılmış çıkmalar
    const T = makeKit(D.misir), { K, poly, cyl, dome, band } = T, C = pal(K, [240, 234, 220], [120, 126, 136]), P = D.misir.P; poly(P, 25.5, C, { rows: [[5.6, 8.2], [9.6, 12.2], [13.6, 16.2], [17.6, 20.2], [21.6, 24.2]], sp: 3.2, ww: 1.5, sk: -5, base: 4.4, roof: 'flat', par: 1.4, belts: [[4.5, 5, 0.3], [20.8, 21.2, 0.25]] });
    for (const v of [-7.4, 7.4]) { cyl(-22, v, 2.1, 5.2, 24.6, C.WALL, 10, C.TRIM, C.GLASS); cyl(-22, v, 2.3, 24.6, 25.6, C.TRIM, 10); dome(-22, v, 2.1, 25.6, C.LEAD, 10, 3, 0.9); } arcade(T, longest(T, P, [-1, 0]), C, 4.2, 5, 1.4); kits.push(T); }
  { // Suriye Pasajı: altı katlı, iki sokağa açılan blok
    const T = makeKit(D.suriye), { K, poly } = T, C = pal(K, [226, 214, 192], [128, 132, 140]); poly(D.suriye.P, 25, C, { rows: [[5.8, 8.4], [9.6, 12.2], [13.4, 16], [17.2, 19.8], [21, 23.6]], sp: 3.1, ww: 1.5, sk: -5, base: 4.6, roof: 'flat', par: 1.2, belts: [[4.7, 5.2, 0.3], [16.4, 16.8, 0.2]], each: (f) => { if (f.L > 9) arcade(T, f, C, 4.4, Math.round(f.L / 3.6), 1.15); } }); kits.push(T); }
  { // Narmanlı Han: hardal sarısı cephe, İstiklal yüzünde (+u) kalın Dor sütunları, içeride avlu
    const T = makeKit(D.narmanli), { K, poly, cyl, band } = T, C = pal(K, [236, 208, 146], [168, 100, 72]), P = D.narmanli.P; poly(P, 12.6, C, { rows: [[1.2, 4.4], [6.8, 10.4]], sp: 3.9, ww: 1.7, sk: -5, roof: 'hip', R: D.narmanli.R[0], rise: 2.6, inset: 5.4, belts: [[5.3, 5.8, 0.2]] });
    const f = longest(T, P, [1, 0]); for (let i = 0; i < 9; i++) { const s = 2.4 + ((f.L - 4.8) * i) / 8, p = T.FP(f, s, 0, 0.2); cyl(p[0], p[2], 0.85, 0.4, 11.4, C.TRIM, 8); } band(f, 0, f.L, 11.4, 12.8, 1.1, C.TRIM); band(f, 0, f.L, -3, 0.5, 1.1, C.BASE); kits.push(T); }
  { // Metro Han: Tünel'in Beyoğlu istasyonu
    const T = makeKit(D.metrohan), { K, poly, cyl, dome, frustum } = T, C = pal(K, [222, 212, 194], [98, 106, 122]); poly(D.metrohan.P, 26, C, { rows: [[6, 8.8], [10.2, 13], [14.4, 17.2], [18.6, 21.4], [22.6, 25]], sp: 3.5, ww: 1.9, sk: -6, base: 4.8, roof: 'hip', R: D.metrohan.R[0], rise: 4, inset: 3, pil: 1, belts: [[4.9, 5.5, 0.35], [21.8, 22.2, 0.3]], each: (f) => { if (f.L > 9) arcade(T, f, C, 4.7, Math.round(f.L / 4.4), 1.5); } });
    for (const [u, v] of [[17, 11.5], [17, -11.5]]) { cyl(u, v, 3, 26, 31, C.WALL, 10, null, C.GLASS); cyl(u, v, 3.4, 31, 31.8, C.TRIM, 10, C.TRIM); dome(u, v, 3, 31.8, C.LEAD, 10, 4, 1.1); frustum(u, v, 0.4, 34.8, 0, 37.5, C.LEAD); } kits.push(T); }
  return mergeKits(THREE, kits);
}

export function buildSaraylar(THREE, D) {
  const kits = [];
  { // Rusya Başkonsolosluğu (Fossati): girintili iki kanat, giriş batıda (+v)
    const T = makeKit(D.rus), { K, poly } = T, C = pal(K, [226, 178, 156], [120, 128, 140]); poly(D.rus.P, 15.5, C, { rows: [[1.6, 4.6], [6.2, 9.8], [11.4, 14.2]], sp: 3.6, ww: 1.6, sk: -9, roof: 'hip', R: D.rus.R[0], rise: 2.4, inset: 4.6, pil: 0.7, belts: [[5.2, 5.6, 0.2]] });
    const f = { o: [-13, 12], d: [1, 0], n: [0, 1] }; portico(T, f, 6, 11, 0.4, 9.4, 3, 6, C, 2.4); kits.push(T); }
  { // Fransız Sarayı: bahçe içinde kesme taş
    const T = makeKit(D.fransa), { K, poly } = T, C = pal(K, [236, 226, 204], [112, 120, 134]), P = D.fransa.P; poly(P, 16.5, C, { rows: [[1.4, 4.8], [6.8, 10.4], [12.2, 15]], sp: 3.8, ww: 1.7, sk: -10, roof: 'hip', R: D.fransa.R[0], rise: 3.6, inset: 7, pil: 0.8, belts: [[5.7, 6.1, 0.2], [11.2, 11.5, 0.15]] }); portico(T, longest(T, P, [1, 0]), 8, 9, 0.4, 5, 2.4, 4, C, 1.4); kits.push(T); }
  { // Hollanda Başkonsolosluğu (Palais de Hollande)
    const T = makeKit(D.hollanda), { K, poly } = T, C = pal(K, [240, 232, 210], [118, 126, 138]), P = D.hollanda.P; poly(P, 12, C, { rows: [[1.4, 4.6], [6.8, 10]], sp: 3.8, ww: 1.7, sk: -7, roof: 'hip', R: D.hollanda.R[0], rise: 3, inset: 5, pil: 0.7, belts: [[5.5, 5.9, 0.2]] }); const f = longest(T, P, [0, 1]); portico(T, f, f.L / 2, 9, 0.4, 8, 2.6, 4, C, 2.2); kits.push(T); }
  { // İtalya (Venedik Sarayı)
    const T = makeKit(D.italya), { K, poly } = T, C = pal(K, [242, 230, 202], [190, 98, 62]), P = D.italya.P; poly(P, 13.4, C, { rows: [[1.4, 4.4], [6.2, 9.4], [10.8, 12.6]], sp: 3.7, ww: 1.6, sk: -8, roof: 'hip', R: D.italya.R[0], rise: 3, inset: 5.4, pil: 0.7, belts: [[5.2, 5.6, 0.2]] }); const f = longest(T, P, [0, 1]); portico(T, f, f.L / 2, 10, 0.4, 9.4, 2, 6, C, 2); kits.push(T); }
  { // İsveç Başkonsolosluğu
    const T = makeKit(D.isvec), { K, poly } = T, C = pal(K, [242, 228, 196], [122, 130, 142]), P = D.isvec.P; poly(P, 15, C, { rows: [[1.4, 4.6], [6.4, 9.8], [11.4, 13.8]], sp: 3.4, ww: 1.5, sk: -8, roof: 'hip', R: D.isvec.R[0], rise: 2.6, inset: 4.6, pil: 0.8, belts: [[5.3, 5.7, 0.2]] }); const f = longest(T, P, [0, -1]); if (f) T.pediment(f, f.L / 2 - 4, f.L / 2 + 4, 15.7, 2.2, 4, C.TRIM, C.ROOF, 0.4); kits.push(T); }
  { // Fransa Başkonsolosluğu ve Kültür Merkezi (Taksim, eski veba hastanesi): alçak, avlulu
    const T = makeKit(D.fransiz), { K, poly } = T, C = pal(K, [240, 228, 198], [126, 132, 142]); poly(D.fransiz.P, 7.4, C, { rows: [[1.2, 3.2], [4.4, 6.4]], sp: 3.3, ww: 1.3, sk: -4, roof: 'hip', R: D.fransiz.R[0], rise: 2.4, inset: 3.6, belts: [[3.6, 3.9, 0.12]] }); kits.push(T); }
  return mergeKits(THREE, kits);
}

export function buildTophane(THREE, D) {
  const kits = [];
  { // Tophane-i Amire: taş-tuğla döküm salonu; beş büyük kubbe + ayrı tek kubbeli salon, tepelerinde fenerler
    const T = makeKit(D.tophane), { K, poly, cyl, dome, archPane, band } = T, C = pal(K, [206, 184, 156], [124, 132, 144], { BASE: K(178, 168, 150), TRIM: K(222, 206, 180), LEAD: K(126, 136, 150) });
    poly(D.tophane.P, 11, C, { rows: [], sk: -12, roof: 'flat', par: 0.6, minW: 99, each: (f) => { if (f.L > 7) { const n = Math.round(f.L / 6.5); for (let i = 0; i < n; i++) { archPane(f, (f.L * (i + 0.5)) / n, 1.5, 3.4, 7, C.GLASS, 0.06, 8); } band(f, 0, f.L, 9.2, 9.7, 0.2, K(190, 120, 92)); } } });
    for (const [u, v, r] of [[27, 4, 7.2], [12.4, 0.6, 7.2], [-2.2, -0.6, 7.2], [-16.4, 1.6, 7], [-32, 5.2, 4.6], [41, 7, 4.6]]) { cyl(u, v, r + 0.5, 12.2, 14.4, C.WALL, 16, C.TRIM, null); for (let i = 0; i < 8; i++) { const a = (i + 0.5) * 0.7854, c = Math.cos(a), s = Math.sin(a), R = r + 0.56; T.quad([u + c * R + s * 0.4, 12.6, v + s * R - c * 0.4], [u + c * R - s * 0.4, 12.6, v + s * R + c * 0.4], [u + c * R - s * 0.4, 14, v + s * R + c * 0.4], [u + c * R + s * 0.4, 14, v + s * R - c * 0.4], C.GLASS, [c, 0, s]); } dome(u, v, r, 14.4, C.LEAD, 16, 5, 0.72); const y = 14.4 + r * 0.7; cyl(u, v, 1.1, y, y + 1.6, C.TRIM, 8, null, C.GLASS); dome(u, v, 1.2, y + 1.6, C.LEAD, 8, 2, 0.8); } kits.push(T); }
  { // Tophane Çeşmesi (1732): mermer küp gövde, geniş ahşap saçak, kurşun kubbe
    const T = makeKit(D.cesme), { K, box, hip, cyl, dome, faces, archPane, band } = T, M = K(236, 232, 222, 1.08), LEAD = K(118, 128, 142), GOLD = K(208, 176, 112), WOOD = K(170, 130, 92), DK = K(120, 124, 130); box(-4.6, 4.6, -3, 6.6, -4.6, 4.6, M, 'bt'); for (const f of faces(-4.6, 4.6, -4.6, 4.6)) { archPane(f, 4.6, 1.7, 0.6, 3, DK, 0.06, 8, 1); for (const s of [1.5, 7.7]) archPane(f, s, 0.7, 1.2, 3.2, K(206, 200, 186), 0.06, 6); band(f, 0, 9.2, 5.3, 6.4, 0.12, GOLD); band(f, 0, 9.2, 0, 0.6, 0.5, M); }
    box(-6.9, 6.9, 6.6, 7.1, -6.0, 6.0, WOOD, ''); hip(-6.9, 6.9, -6, 6, 7.1, 1.6, LEAD); cyl(0, 0, 3.1, 7.4, 9.2, M, 12, null, DK); dome(0, 0, 3.3, 9.2, LEAD, 12, 4, 0.8); kits.push(T); }
  { // Tophane (Nusretiye) Saat Kulesi: üç katlı, 15 m
    const T = makeKit(D.saat), { K, box, faces, archPane, cyl, wq, dome, pediment } = T, W = K(240, 230, 206), TR = K(252, 248, 238, 1.12), DK = K(...G), F = K(250, 250, 246, 1.2); let y = -2; for (const [r, h, a] of [[3.3, 7, 1], [2.6, 5, 1], [2.0, 4, 0]]) { box(-r, r, y, y + h, -r, r, W, 'b'); for (const f of faces(-r, r, -r, r)) { if (a) archPane(f, r, r * 0.36, y + (y < 0 ? 2.4 : 0.8), y + h - 2, DK, 0.06, 8); else { const N = 12, cy = y + h / 2; for (let i = 0; i < N; i++) { const p = (2 * Math.PI * i) / N, q = (2 * Math.PI * (i + 1)) / N; T.tri(T.FP(f, r, cy, 0.08), T.FP(f, r + 1.35 * Math.cos(p), cy + 1.35 * Math.sin(p), 0.08), T.FP(f, r + 1.35 * Math.cos(q), cy + 1.35 * Math.sin(q), 0.08), F, [f.n[0], 0, f.n[1]]); } wq(f, r - 0.09, r + 0.09, cy, cy + 1, 0.12, DK); wq(f, r, r + 0.75, cy - 0.09, cy + 0.09, 0.12, DK); } for (const s of [0, 2 * r - 0.5]) wq(f, s, s + 0.5, y, y + h, 0.08, TR); } box(-r - 0.45, r + 0.45, y + h, y + h + 0.6, -r - 0.45, r + 0.45, TR, ''); y += h + 0.6; } T.frustum(0, 0, 1.9, y, 0.3, y + 1.6, K(118, 128, 142)); kits.push(T); }
  { // Kamondo Merdivenleri: Banker Sokağı'ndan (u = -9.5) Bankalar Caddesi'ne (u = 9.5) iki kollu, kıvrılan merdiven
    const T = makeKit({ ox: -438.8, oz: -51.7, ux: -0.4284, uz: 0.9036, y0: 25.7 }), { K, quad, cyl, box } = T, ST = K(222, 214, 198), RS = K(190, 180, 162), PA = K(238, 232, 220, 1.06), N = 26, H = 4.4;
    const y = (t) => H * (1 - t) + 0.2, w = (t) => 1.1 + 1.25 * Math.abs(Math.sin(2 * Math.PI * t)), U = (t) => -8.6 + 17.6 * t;
    for (const s of [-1, 1]) for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, ya = y(a), yb = y(b), ia = s * (w(a) - 0.75), oa = s * (w(a) + 0.75), ib = s * (w(b) - 0.75), ob = s * (w(b) + 0.75), p = (t, v, h) => [U(t), h, v]; quad(p(a, ia, yb), p(a, oa, yb), p(b, ob, yb), p(b, ib, yb), i % 2 ? ST : K(212, 204, 188), [0, 1, 0]); quad(p(a, ia, yb), p(a, oa, yb), p(a, oa, ya), p(a, ia, ya), RS, [1, 0, 0]);
      for (const [va, vb, d] of [[ia, ib, -s], [oa, ob, s]]) { quad(p(a, va, ya - 4), p(b, vb, yb - 4), p(b, vb, yb + 0.95), p(a, va, ya + 0.95), PA, [0, 0, d]); const o = 0.16 * -d; quad(p(a, va + o, ya - 0.2), p(b, vb + o, yb - 0.2), p(b, vb + o, yb + 0.95), p(a, va + o, ya + 0.95), PA, [0, 0, -d]); quad(p(a, va, ya + 0.95), p(b, vb, yb + 0.95), p(b, vb + o, yb + 0.95), p(a, va + o, ya + 0.95), PA, [0, 1, 0]); } }
    for (const t of [0.02, 0.5, 0.98]) for (const v of [-1.9, 1.9]) if (t !== 0.5) { cyl(U(t), v, 0.32, y(t) - 1, y(t) + 1.5, PA, 8, PA); T.dome(U(t), v, 0.34, y(t) + 1.5, PA, 8, 2); } kits.push(T); }
  return mergeKits(THREE, kits);
}
