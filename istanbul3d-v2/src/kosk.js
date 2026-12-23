// Köşk, saray ve kamu yapıları, son grup: Yıldız (Şale Kasrı, Büyük Mabeyn), Bebek Mısır Başkonsolosluğu, Almanya Başkonsolosluğu, Süreyya Operası, Sepetçiler Kasrı,
// Sultanahmet'teki eski Ticaret Mektebi (Cumhuriyet Müzesi), Sanasaryan Han, Adile Sultan Kasrı, Çırağan'ın yanındaki otel binası. Cepheler sadeleştirilmiş.
import { makeKit, mergeKits } from './kit.js?v=20261223b';
const pal = (K, wall, roof, o = {}) => ({ WALL: K(...wall), BASE: K(200, 190, 172), TRIM: K(250, 246, 236, 1.12), GLASS: K(54, 66, 86), ROOF: K(...roof), LEAD: K(116, 126, 140), ...o });
const columns = (T, f, s0, s1, n, t, r, y0, y1, k) => { for (let i = 0; i < n; i++) { const p = T.FP(f, s0 + ((s1 - s0) * i) / Math.max(1, n - 1), 0, t); T.cyl(p[0], p[2], r, y0, y1, k, 8); } };
const cone = (T, u, v, r, y, h, k, n = 8) => { for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, m = (a + b) / 2; T.tri([u + r * Math.cos(a), y, v + r * Math.sin(a)], [u + r * Math.cos(b), y, v + r * Math.sin(b)], [u, y + h, v], k, [Math.cos(m), 0.6, Math.sin(m)]); } };
const pilasters = (T, f, sp, y0, y1, w, t, k) => { const n = Math.max(1, Math.round(f.L / sp)); for (let i = 1; i < n; i++) T.band(f, (f.L * i) / n - w, (f.L * i) / n + w, y0, y1, t, k); };
const korkuluk = (T, f, y, C) => { T.wq(f, 0, f.L, y, y + 1, 0.1, C.TRIM); T.wq(f, 0, f.L, y, y + 1, -0.25, C.WALL); };
export function buildYildiz(THREE, D) {
  const kits = [];
  { // Şale Kasrı: üç bölüm, dik çatılar, çatı pencereleri
    const d = D.sale, T = makeKit(d), { K, poly, wq, box, frustum } = T, C = pal(K, [246, 232, 200], [172, 98, 72]), WD = K(168, 116, 78), H = 14.5; poly(d.P, H, C, { R: d.R[0], rows: [[2, 4.6], [6.6, 9], [11, 13.6]], sp: 3.4, ww: 1.4, base: 0.8, sk: -5, roof: 'hip', rise: 6, cor: 1.1, ch: 0.4, belts: [[5.4, 5.8, 0.2], [9.8, 10.2, 0.25]], pil: 0.5, each: (f) => { if (f.L > 4) for (let s = 0.9; s < f.L - 0.5; s += 3.4) T.band(f, s, s + 0.22, 10.2, H, 0.12, WD); } });
    for (const [u, v] of [[-62, -8], [-33, -5], [-33, 11], [-62, 13], [20, -8], [48, -8], [23, 14], [54, 13]]) { const s = v > 4 ? 1 : -1; box(u - 1.5, u + 1.5, H + 0.4, H + 4, Math.min(v, v + s * 2), Math.max(v, v + s * 2), C.WALL, 'b'); wq({ o: [u - 0.9 * s, v + s * 2], d: [s, 0], n: [0, s] }, 0, 1.8, H + 1.2, H + 3.2, 0.05, C.GLASS); frustum(u, v + s * 0.9, 2, H + 4, 0, H + 6.2, C.ROOF); } for (const [u, v] of [[-52, 4], [-26, 4], [10, 2], [38, 2], [62, 6]]) box(u - 0.6, u + 0.6, H + 4, H + 9.4, v - 0.6, v + 0.6, C.TRIM, 'b'); kits.push(T); }
  { // Büyük Mabeyn
    const d = D.mabeyn, T = makeKit(d), { K, poly, box } = T, C = pal(K, [244, 236, 216], [140, 148, 158]), H = 17; poly(d.P, H, C, { R: d.R[0], rows: [[1.6, 3.8], [6.4, 9.6], [11.6, 15]], sp: 3.6, ww: 1.6, sk: -5, roof: 'hip', rise: 2.6, cor: 0.8, belts: [[5, 5.5, 0.25], [10.3, 10.9, 0.3], [15.9, 16.6, 0.3]], pil: 0.8, each: (f) => { korkuluk(T, f, H + 0.7, C); if (f.L > 6) pilasters(T, f, 3.6, 5.5, 15.9, 0.28, 0.2, C.TRIM); } });
    for (const s of [-1, 1]) { const f = s > 0 ? { o: [21.8, 5.4], d: [0, -1], n: [1, 0] } : { o: [-21.8, -5.4], d: [0, 1], n: [-1, 0] }; columns(T, f, 0.6, 10.2, 4, 1.8, 0.42, 0, 5, C.TRIM); columns(T, f, 0.6, 10.2, 4, 1.8, 0.36, 5.8, 10.3, C.TRIM); const [a, b] = s > 0 ? [21.6, 24.2] : [-24.2, -21.6]; box(a, b, 5, 5.8, -5.6, 5.6, C.TRIM, ''); box(a, b, 10.3, 11.1, -5.6, 5.6, C.TRIM, ''); } kits.push(T); }
  return mergeKits(THREE, kits);
}
export function buildMisir(THREE, D) {                   // Bebek, Valide Paşa Yalısı: beyaz cephe, dik arduvaz çatı, denize bakan (−v) iki kule
  const T = makeKit(D), { K, poly, band, wq, faces, box, frustum, archPane } = T, C = pal(K, [246, 242, 230], [104, 118, 122]), H = 13.4;
  poly(D.P, H, C, { R: D.R[0], rows: [[1.4, 4.4], [6.2, 9.2], [10.4, 12.4]], sp: 3.3, ww: 1.7, base: 0.7, sk: -5, roof: 'hip', rise: 5.4, cor: 0.7, belts: [[5.1, 5.5, 0.3], [9.7, 10, 0.2], [12.7, 13.4, 0.35]], pil: 0.7, each: (f) => { if (f.L > 6 && f.n[1] < -0.8) pilasters(T, f, 3.3, 5.5, 12.7, 0.2, 0.2, C.TRIM); } });
  for (const u of [-20.5, 19]) { const v = -14.6, a = 4; for (const f of faces(u - a, u + a, v - a + 0.2, v + a)) { wq(f, 0, f.L, -4, 17.6, 0, C.WALL); for (const s of [0.5, f.L - 0.5]) band(f, s - 0.5, s + 0.5, 0.7, 17.6, 0.25, C.TRIM); for (const y of [1.2, 6, 10.6]) archPane(f, f.L / 2, 1.5, y, y + 2.4, C.GLASS, 0.08, 8); archPane(f, f.L / 2, 1, 14.4, 15.6, C.GLASS, 0.08, 8); band(f, -0.3, f.L + 0.3, 17, 17.6, 0.5, C.TRIM); } const Q = [[4.6, 17.6], [3.4, 19.4], [2.6, 22.6], [0, 26.4]]; for (let i = 0; i < 3; i++) frustum(u, v + 0.1, Q[i][0], Q[i][1], Q[i + 1][0], Q[i + 1][1], C.ROOF); box(u - 0.08, u + 0.08, 26, 29, v, v + 0.16, C.TRIM, ''); }
  const f = { o: [-8, -16.4], d: [1, 0], n: [0, -1] }; band(f, 1, 15, H, H + 3, 0.3, C.WALL); T.pediment(f, 0.6, 15.4, H + 3, 3, 6, C.TRIM, C.ROOF, 0.4); archPane(f, 8, 1.6, H + 0.6, H + 2.4, C.GLASS, 0.4, 8);
  return T.geometry(THREE);
}
export function buildAlman(THREE, D) {                   // Almanya Başkonsolosluğu, Ayazpaşa (1877)
  const T = makeKit(D), { K, poly, band, wq, faces, box, hip, pediment } = T, C = pal(K, [222, 164, 126], [112, 120, 132]), g = Math.max(...D.g) * 0.8, H = 19 + g;
  poly(D.P, H, C, { R: D.R[0], rows: [[g + 1, g + 3.6], [g + 5.4, g + 8.6], [g + 10, g + 13], [g + 14.6, g + 17.4]], sp: 3.5, ww: 1.6, base: 0.8, sk: -4, roof: 'hip', rise: 3, cor: 0.9, belts: [[g + 4.4, g + 5, 0.3], [g + 13.6, g + 14.1, 0.25], [H - 0.9, H, 0.4]], pil: 1 });
  for (const su of [-1, 1]) for (const sv of [-1, 1]) { const u = su * 26, v = sv * 11, a = 5.4; for (const f of faces(u - a, u + a, v - a, v + a)) { if (f.n[0] * su + f.n[1] * sv < 0) { wq(f, 0, f.L, H, H + 3.6, 0, C.WALL); continue; } wq(f, 0, f.L, -4, H + 3.6, 0.3, C.WALL); for (const s of [0.5, f.L - 0.5]) band(f, s - 0.5, s + 0.5, 0.8, H + 3.6, 0.5, C.TRIM); for (const [y0, y1] of [[1, 3.6], [5.4, 8.6], [10, 13], [14.6, 17.4]]) for (const s of [f.L / 2 - 1.9, f.L / 2 + 1.9]) wq(f, s - 0.8, s + 0.8, g + y0, g + y1, 0.36, C.GLASS); for (const s of [f.L / 2 - 2.6, f.L / 2, f.L / 2 + 2.6]) wq(f, s - 0.6, s + 0.6, H + 0.8, H + 2.6, 0.36, C.GLASS); } box(u - a - 0.8, u + a + 0.8, H + 3.6, H + 4.3, v - a - 0.8, v + a + 0.8, C.TRIM, ''); hip(u - a, u + a, v - a, v + a, H + 4.3, 2.6, C.ROOF); }
  const f = { o: [-6, 15.9], d: [1, 0], n: [0, 1] }; columns(T, f, 0.5, 11.5, 4, 2.4, 0.4, g - 1, g + 4.4, C.TRIM); box(-6.4, 6.4, g + 4.4, g + 5.2, 15.6, 19, C.TRIM, ''); pediment(f, 0, 12, H + 0.7, 2.6, 6, C.WALL, C.ROOF, 0.6);
  return T.geometry(THREE);
}
export function buildSureyya(THREE, D) {                 // Süreyya Operası, Kadıköy (1927): −u Bahariye Caddesi cephesi
  const T = makeKit(D), { K, poly, band, wq, archPane, box, quad } = T, C = pal(K, [246, 234, 212], [176, 168, 156]), H = 16.4; poly(D.P, H, C, { rows: [[6, 8.6], [10.4, 13.4]], sp: 4.2, ww: 1.6, sk: -4, roof: 'flat', par: 1.1, cor: 0.8, belts: [[8.9, 9.3, 0.2], [15, 16.2, 0.4]], pil: 0.8 });
  const f = { o: [-27.2, -10.2], d: [0, 1], n: [-1, 0], L: 20.4 }, g = 3.4; wq(f, 0, 20.4, 0, H + 2.4, 0.3, C.WALL); for (let i = 0; i < 5; i++) { const s = 2.6 + i * 3.8; archPane(f, s, 1.35, g + 0.1, g + 2.6, C.GLASS, 0.36, 8); archPane(f, s, 1.2, g + 5.6, g + 9, C.GLASS, 0.36, 8); } columns(T, f, 0.7, 19.7, 6, 1, 0.42, g + 4.8, g + 11, C.TRIM); band(f, -0.2, 20.6, g + 4, g + 4.8, 1.6, C.TRIM); band(f, -0.2, 20.6, g + 11, g + 12, 1.6, C.TRIM); T.pediment(f, 4.4, 16, g + 12, 3, 5, C.TRIM, C.ROOF, 1.2); for (const s of [2, 18.4]) { const p = T.FP(f, s, 0, 0.6); box(p[0] - 0.6, p[0] + 0.6, g + 12, g + 14, p[2] - 0.6, p[2] + 0.6, C.TRIM, 'b'); T.dome(p[0], p[2], 0.7, g + 14, C.TRIM, 8, 3); }
  quad([-6, H + 1.9, -9], [15, H + 1.9, -9], [15, H + 5, 0], [-6, H + 5, 0], C.ROOF, [0, 1, -0.4]); quad([-6, H + 1.9, 9], [15, H + 1.9, 9], [15, H + 5, 0], [-6, H + 5, 0], C.ROOF, [0, 1, 0.4]); for (const [u, s] of [[-6, -1], [15, 1]]) T.tri([u, H + 1.9, -9], [u, H + 1.9, 9], [u, H + 5, 0], C.WALL, [s, 0, 0]); box(-6, 15, H + 0.6, H + 1.9, -9, 9, C.WALL, 'bt');
  return T.geometry(THREE);
}
export function buildSepetciler(THREE, D) {              // Sepetçiler Kasrı: −v deniz cephesi; taş kemerler üstünde köşk
  const T = makeKit(D), { K, poly, box, archPane, wq, band, hip, faces } = T, C = pal(K, [226, 212, 182], [150, 156, 164]), H = 8.6; poly(D.P, H, C, { R: D.R[0], rows: [[5, 7.6]], sp: 3.2, ww: 1.4, sk: -4, roof: 'hip', rise: 2.4, cor: 1, ch: 0.4, belts: [[4, 4.4, 0.25]], each: (f) => { if (f.L < 5) return; const n = Math.max(1, Math.round(f.L / 4.6)); for (let i = 0; i < n; i++) archPane(f, (f.L * (i + 0.5)) / n, 1.3, 0.2, 2, C.GLASS, 0.05, 8, 1); } });
  for (const f of faces(2.6, 14, -10.6, 2)) { wq(f, 0, f.L, H, H + 4.6, 0, C.WALL); const n = Math.round(f.L / 2.8); for (let i = 0; i < n; i++) archPane(f, (f.L * (i + 0.5)) / n, 0.9, H + 1.2, H + 3, C.GLASS, 0.05, 6, 1); columns(T, f, 0.2, f.L - 0.2, n + 1, 0.5, 0.18, H, H + 4.4, C.TRIM); } box(1.4, 15.2, H + 4.4, H + 4.9, -11.8, 3.2, C.TRIM, ''); hip(1.6, 15, -11.6, 3, H + 4.9, 3.6, C.ROOF);
  return T.geometry(THREE);
}
export function buildSultanahmetKamu(THREE, D) {         // eski Ticaret Mektebi (Marmara Ü. Cumhuriyet Müzesi) + Sirkeci'de Sanasaryan Han
  const kits = [];
  { const d = D.cumhuriyetm, T = makeKit(d), C = pal(T.K, [236, 212, 180], [182, 92, 60]), H = 22; T.poly(d.P, H, C, { R: d.R[0], rows: [[1.6, 4.4], [6.4, 9.6], [11.6, 14.8], [16.6, 19.8]], sp: 3.9, ww: 1.8, sk: -4, roof: 'hip', rise: 3.6, cor: 1, belts: [[5.2, 5.7, 0.25], [15.4, 15.8, 0.2], [20.8, 21.8, 0.4]], pil: 1, each: (f) => { if (f.L > 9) pilasters(T, f, 11.7, 5.7, 20.8, 0.45, 0.25, C.TRIM); } }); kits.push(T); }
  { const d = D.sanasaryan, T = makeKit(d), C = pal(T.K, [214, 200, 172], [136, 142, 150]), H = 19; T.poly(d.P, H, C, { holes: d.H, R: d.R[0], rows: [[1.2, 4.4], [6.2, 9.2], [10.6, 13.4], [15, 17.4]], sp: 3.4, ww: 1.7, sk: -3, roof: 'hip', rise: 2, cor: 0.9, belts: [[5, 5.5, 0.3], [14, 14.4, 0.25], [18, 18.8, 0.4]], pil: 0.9, each: (f) => { korkuluk(T, f, H + 0.7, C); } }); kits.push(T); }
  return mergeKits(THREE, kits);
}
export function buildAdile(THREE, D) {                   // Adile Sultan Kasrı, Validebağ
  const T = makeKit(D), C = pal(T.K, [240, 214, 178], [178, 92, 62]), H = 13; T.poly(D.P, H, C, { R: D.R[0], rows: [[1.8, 4.8], [7.4, 11]], sp: 3.5, ww: 1.5, sk: -5, roof: 'hip', rise: 3, cor: 0.9, belts: [[5.8, 6.4, 0.3], [11.8, 12.6, 0.3]], pil: 0.7 });
  return T.geometry(THREE);
}
export function buildKempinski(THREE, D) {               // Çırağan Sarayı'nın yanındaki otel binası: denize (−v) uzanan üç kol, balkonlu cepheler
  const T = makeKit(D), { K, poly, band } = T, C = pal(K, [240, 226, 198], [170, 164, 152]), g = 1.4, H = 22, R = [0, 1, 2, 3, 4].map((i) => [g + 1 + i * 4, g + 3.6 + i * 4]);
  poly(D.P, H, C, { rows: R, sp: 4.4, ww: 2.6, sk: -4, roof: 'flat', par: 1, cor: 0.6, belts: [], pil: 0.8, each: (f) => { if (f.L > 9) for (const [y] of R.slice(1)) band(f, 0.9, f.L - 0.9, y - 0.35, y + 0.7, 1.1, C.TRIM); } });
  return T.geometry(THREE);
}
