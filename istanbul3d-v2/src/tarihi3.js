// Tarihî yapılar, üçüncü grup: Beylerbeyi Sarayı, Özel Fener Rum Lisesi, Büyük Postane, Divanhane (Bahriye Nezareti), İbrahim Paşa Sarayı,
// Çemberlitaş, Alman Çeşmesi, Tekfur Sarayı, Mekteb-i Tıbbiye. Taban çizgileri data/yapi.json'dan; yükseklikler ve cepheler sadeleştirilmiş.
import { makeKit, mergeKits } from './kit.js?v=20261222b';
const G = [54, 66, 86];
const pal = (K, wall, roof, o = {}) => ({ WALL: K(...wall), BASE: K(200, 190, 172), TRIM: K(250, 246, 236, 1.12), GLASS: K(...G), ROOF: K(...roof), LEAD: K(116, 126, 140), ...o });
// kemerli pencere dizisi: n açıklık, her biri hw yarı genişlik
const arcade = (T, f, s0, s1, n, hw, y0, sp, k, t = 0.06, seg = 6) => { for (let i = 0; i < n; i++) T.archPane(f, s0 + ((s1 - s0) * (i + 0.5)) / n, hw, y0, sp, k, t, seg); };
const columns = (T, f, s0, s1, n, t, r, y0, y1, k) => { for (let i = 0; i < n; i++) { const p = T.FP(f, s0 + ((s1 - s0) * i) / Math.max(1, n - 1), 0, t); T.cyl(p[0], p[2], r, y0, y1, k, 8); } };
// çok yüzlü konik / çadır çatı: r0 → 0
const cone = (T, u, v, r, y, h, k, n = 8, k2 = k) => { for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, m = (a + b) / 2; T.tri([u + r * Math.cos(a), y, v + r * Math.sin(a)], [u + r * Math.cos(b), y, v + r * Math.sin(b)], [u, y + h, v], i % 2 ? k2 : k, [Math.cos(m), 0.6, Math.sin(m)]); } };

// ---------- Beylerbeyi Sarayı: +v deniz cephesi; yüksek bodrum üstünde iki kat, korkuluğun ardında alçak çatı ----------
export function buildBeylerbeyi(THREE, D) {
  const T = makeKit(D), { K, poly, band, wq, box, quad } = T, C = pal(K, [244, 238, 224], [146, 152, 158], { BASE: K(222, 212, 192) }), H = 14.6, P = D.P;
  poly(P, H, C, { R: D.R[0], rows: [[1, 2.2], [4, 7.4], [9.2, 13]], sp: 3.5, ww: 1.5, base: 0.6, sk: -5, roof: 'hip', rise: 2.6, cor: 0.6, belts: [[2.8, 3.3, 0.25], [8.1, 8.7, 0.3], [13.6, 14.6, 0.35]], pil: 0.8, each: (f) => {
    wq(f, 0, f.L, H + 0.7, H + 1.9, 0.1, C.TRIM); wq({ o: f.o, d: f.d, n: f.n }, 0, f.L, H + 0.7, H + 1.9, -0.25, C.WALL);
    if (f.L > 8) { const n = Math.round(f.L / 3.5); for (let i = 1; i < n; i++) band(f, (f.L * i) / n - 0.3, (f.L * i) / n + 0.3, 3.3, 13.6, 0.18, C.TRIM); }
  } });
  for (const u of [-12, 12]) { const f = { o: [u - 6, 23.2], d: [1, 0], n: [0, 1] }; columns(T, f, 0.6, 11.4, 6, 0.9, 0.32, 3.3, 8.1, C.TRIM); columns(T, f, 0.6, 11.4, 6, 0.9, 0.28, 8.7, 13.6, C.TRIM); box(u - 6, u + 6, 2.6, 3.3, 23, 24.6, C.TRIM, ''); box(u - 6, u + 6, 8.1, 8.7, 23, 24.6, C.TRIM, ''); box(u - 6.2, u + 6.2, 13.6, 14.6, 23, 24.7, C.TRIM, ''); }
  // iki yandan çıkan merdivenler (deniz ve bahçe kapısı)
  for (const [v, s] of [[20, 1], [-20, -1]]) for (const m of [-1, 1]) for (let i = 0; i < 6; i++) box(Math.min(m * (1 + i), m * (2 + i)), Math.max(m * (1 + i), m * (2 + i)), -2, 3.2 - i * 0.52, Math.min(v, v + 3 * s), Math.max(v, v + 3 * s), C.TRIM, 'b');
  // rıhtım duvarı, iki deniz kapısı, çadır çatılı Deniz Köşkleri
  const q = { o: [-72, 31], d: [1, 0], n: [0, 1] }; for (const [a, b] of [[4, 44], [50, 94], [100, 140]]) { box(a - 72, b - 72, -4, 3.2, 30.4, 31, C.WALL, 'b'); box(a - 72, b - 72, 3.2, 3.6, 30.2, 31.2, C.TRIM, ''); const n = Math.round((b - a) / 4); for (let i = 0; i < n; i++) T.archPane(q, a + ((b - a) * (i + 0.5)) / n, 1.1, 1, 2, C.BASE, 0.05, 6); }
  for (const u of [-25, 25]) { for (const s of [-1, 1]) { box(u + s * 3 - 0.9, u + s * 3 + 0.9, -4, 5.8, 29.8, 31.6, C.TRIM, 'b'); T.frustum(u + s * 3, 30.7, 1.1, 5.8, 0, 7.2, C.TRIM); } box(u - 2.4, u + 2.4, 4.6, 5.6, 30.3, 31.1, C.TRIM, ''); }
  for (const u of [-74, 74]) { const v = 28, r = 4.4, n = 8; T.cyl(u, v, 5.2, -4, 0.9, C.BASE, n, C.TRIM); T.cyl(u, v, r, 0.9, 5.4, C.WALL, n); for (let i = 0; i < n; i++) { const a = (2 * Math.PI * (i + 0.5)) / n, c = Math.cos(a), s = Math.sin(a), R = r * Math.cos(Math.PI / n); T.archPane({ o: [u + c * R + s * 1.1, v + s * R - c * 1.1], d: [-s, c], n: [c, s] }, 1.1, 0.85, 1.4, 3.7, C.GLASS, 0.05, 6); }
    T.cyl(u, v, 5.6, 5.4, 5.9, C.TRIM, n, C.TRIM); const pr = [[5.5, 5.9], [3.4, 7.2], [1.7, 9], [0.5, 11.4], [0, 13]]; for (let j = 0; j + 1 < pr.length; j++) for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, m = (a + b) / 2, p = (R, t, y) => [u + R * Math.cos(t), y, v + R * Math.sin(t)]; quad(p(pr[j][0], a, pr[j][1]), p(pr[j][0], b, pr[j][1]), p(pr[j + 1][0], b, pr[j + 1][1]), p(pr[j + 1][0], a, pr[j + 1][1]), i % 2 ? C.ROOF : C.LEAD, [Math.cos(m), 0.7, Math.sin(m)]); } }
  return T.geometry(THREE);
}

// ---------- Özel Fener Rum Lisesi: kırmızı tuğla, Haliç'e bakan (+v) kubbeli orta kule ----------
export function buildFenerLisesi(THREE, D) {
  const T = makeKit(D), { K, poly, band, wq, box, cyl, faces, dome } = T, C = pal(K, [202, 116, 94], [128, 118, 116], { BASE: K(200, 176, 150), TRIM: K(244, 228, 204) }), DK = K(184, 98, 78), H = 21;
  const cren = (u0, u1, v0, v1, y, w = 1.5) => { for (const f of faces(u0, u1, v0, v1)) { const n = Math.max(2, Math.round(f.L / (w * 1.9))); for (let i = 0; i < n; i++) { const s = (f.L * (i + 0.24)) / n, e = (f.L * (i + 0.76)) / n; band(f, s, e, y, y + 1.4, -0.5, C.WALL); wq(f, s, e, y, y + 1.4, 0, C.WALL); } } };
  poly(D.P, H, C, { rows: [[1.6, 4], [6, 9], [10.8, 13.8], [15.6, 18.6]], sp: 3.1, ww: 1.4, base: 0.8, sk: -6, roof: 'flat', par: 1.2, cor: 0.4, belts: [[4.8, 5.3, 0.2], [9.8, 10.1, 0.15], [14.5, 14.8, 0.15], [19.6, 20.2, 0.3]], pil: 0.7, each: (f) => { if (f.L < 5) return; const n = Math.max(1, Math.round(f.L / 3.1)), b = f.L / n; for (let i = 0; i < n; i++) { T.archPane(f, (i + 0.5) * b, 0.7, 18.6, 18.6, C.GLASS, 0.04, 6); if (i % 2 === 0) band(f, (i + 0.5) * b - 0.75, (i + 0.5) * b + 0.75, H + 1.9, H + 3, -0.4, C.WALL); } for (let i = 1; i < n; i += 2) band(f, i * b - 0.35, i * b + 0.35, 5.3, 19.6, 0.3, DK); } });
  // köşe kulecikleri
  for (const [u, v] of [[23.4, 3.6], [-22.6, 8.6], [31.4, 0.4], [-31.2, 0.6], [29.4, -9.8], [-24.8, -9]]) { cyl(u, v, 1.9, 4, H + 5, C.WALL, 8, C.TRIM); cyl(u, v, 2.3, H + 3.4, H + 4, C.TRIM, 8, C.TRIM); cone(T, u, v, 2.3, H + 5, 3.6, C.LEAD); }
  // orta kule
  const a = 6.3, vc = 7.2, H1 = 32; for (const f of faces(-a - 0.2, a - 0.2, vc - a, vc + a)) { wq(f, 0, f.L, -6, 0.8, 0, C.BASE); wq(f, 0, f.L, 0.8, H1, 0, C.WALL); for (const s of [0.6, f.L - 0.6]) band(f, s - 0.6, s + 0.6, 0.8, H1, 0.25, DK); for (const [y0, y1] of [[4.8, 5.3], [14.5, 14.9], [21.6, 22.4], [30.6, 31.4]]) band(f, 0, f.L, y0, y1, 0.35, C.TRIM); for (const [y0, sp, hw] of [[6, 8.4, 1], [10.8, 13, 1], [16, 19, 1.1], [24, 27.6, 1.15]]) for (const s of [f.L / 2 - 2.9, f.L / 2, f.L / 2 + 2.9]) { T.archPane(f, s, hw + 0.35, y0 - 0.3, sp, C.TRIM, 0.05, 7); T.archPane(f, s, hw, y0, sp, C.GLASS, 0.09, 7); } }
  T.archPane({ o: [-a - 0.2, vc + a], d: [1, 0], n: [0, 1] }, a, 1.6, 0, 3, C.GLASS, 0.1, 8);
  box(-a - 0.7, a + 0.3, H1, H1 + 0.7, vc - a - 0.5, vc + a + 0.5, C.TRIM, ''); cren(-a - 0.2, a - 0.2, vc - a, vc + a, H1 + 0.7);
  for (const su of [-1, 1]) for (const sv of [-1, 1]) { const u = su * (a - 0.4) - 0.2, v = vc + sv * (a - 0.4); cyl(u, v, 1.5, H1 - 6, H1 + 3.6, C.WALL, 8, C.TRIM); cone(T, u, v, 1.8, H1 + 3.6, 3, C.LEAD); }
  const R = 4.9; cyl(-0.2, vc, R, H1 + 0.6, H1 + 5.2, C.WALL, 12); for (let i = 0; i < 12; i++) { const t = (2 * Math.PI * (i + 0.5)) / 12, c = Math.cos(t), s = Math.sin(t), q = R * Math.cos(Math.PI / 12); T.archPane({ o: [-0.2 + c * q + s, vc + s * q - c], d: [-s, c], n: [c, s] }, 1, 0.7, H1 + 1.8, H1 + 3.6, C.GLASS, 0.05, 5); }
  cyl(-0.2, vc, R + 0.4, H1 + 5.2, H1 + 5.8, C.TRIM, 12, C.TRIM); dome(-0.2, vc, R, H1 + 5.8, K(134, 112, 108), 16, 5, 0.95); cyl(-0.2, vc, 0.9, H1 + 10.2, H1 + 12, C.TRIM, 8); cone(T, -0.2, vc, 1.1, H1 + 12, 2, C.LEAD);
  return T.geometry(THREE);
}

// ---------- Büyük Postane: +v (aşağı taraf) Büyük Postane Caddesi cephesi; iki uçta kubbeli kuleler ----------
export function buildPostane(THREE, D) {
  const T = makeKit(D), { K, poly, band, wq, box, faces, dome, cyl } = T, C = pal(K, [230, 214, 184], [150, 150, 148], { BASE: K(206, 194, 170) }), TILE = K(62, 128, 150), H = 20;
  poly(D.P, H, C, { rows: [[5.8, 9.2], [10.6, 14], [15.4, 18]], sp: 4.1, ww: 1.9, base: 0.8, sk: -4, roof: 'flat', par: 1.4, cor: 0.9, belts: [[4.9, 5.4, 0.35], [14.5, 14.8, 0.2], [18.7, 20, 0.5]], pil: 0.9, each: (f) => {
    if (f.L < 6) return; const n = Math.round(f.L / 4.1), b = f.L / n, front = f.n[1] > 0.8;
    for (let i = 0; i < n; i++) { T.archPane(f, (i + 0.5) * b, 1.25, 1, 3.2, C.GLASS, 0.05, 6); T.archPane(f, (i + 0.5) * b, 0.95, 18, 18, C.GLASS, 0.05, 6); wq(f, (i + 0.5) * b - 0.95, (i + 0.5) * b + 0.95, 14.15, 14.45, 0.06, TILE); }
    if (front) for (let i = 1; i < n; i++) band(f, i * b - 0.4, i * b + 0.4, 5.4, 18.7, 0.4, C.TRIM);
  } });
  // çatının ortasındaki cam tonoz (büyük hol)
  { const y = H + 1.2, r = 6.5, n = 8; for (let i = 0; i < n; i++) { const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n, p = (t, u) => [u, y + Math.sin(t) * 4.4, -1 - Math.cos(t) * r]; T.quad(p(a, -24), p(b, -24), p(b, 20), p(a, 20), i % 2 ? K(150, 178, 190) : K(168, 194, 204), [0, Math.sin((a + b) / 2), -Math.cos((a + b) / 2)]); for (const [u, s] of [[-24, -1], [20, 1]]) T.tri([u, y, -1], p(a, u), p(b, u), C.TRIM, [s, 0, 0]); } }
  // ön cephe: kuleler, orta çıkma, merdiven
  for (const [u0, u1, v1] of [[-47.4, -37.4, 21.8], [24, 34.2, 23.4]]) { const v0 = v1 - 10, F = faces(u0, u1, v0, v1), y1 = 26; for (const f of F) { wq(f, 0, f.L, -4, y1, 0.25, C.WALL); for (const s of [0.7, f.L - 0.7]) band(f, s - 0.7, s + 0.7, 0.8, y1, 0.55, C.TRIM); T.archPane(f, f.L / 2, 1.9, 0.6, 3.6, C.GLASS, 0.32, 8); T.archPane(f, f.L / 2, 2, 6.4, 14, C.GLASS, 0.32, 10, 1); wq(f, f.L / 2 - 0.15, f.L / 2 + 0.15, 6.4, 15, 0.4, C.TRIM); wq(f, f.L / 2 - 2, f.L / 2 + 2, 10, 10.7, 0.4, TILE); arcade(T, f, 1.6, f.L - 1.6, 3, 0.7, 20.6, 23, C.GLASS, 0.32); band(f, 0, f.L, 18.7, 20, 0.7, C.TRIM); wq(f, 1.5, f.L - 1.5, 24.1, 24.8, 0.34, TILE); }
    box(u0 - 0.9, u1 + 0.9, y1, y1 + 0.8, v0 - 0.9, v1 + 0.9, C.TRIM, ''); const uc = (u0 + u1) / 2, vc = (v0 + v1) / 2; cyl(uc, vc, 4.5, y1 + 0.8, y1 + 2.4, C.WALL, 12); dome(uc, vc, 4.6, y1 + 2.4, C.LEAD, 14, 5, 0.9); cyl(uc, vc, 0.18, y1 + 6.4, y1 + 9, K(206, 172, 96), 6); for (const su of [u0 + 0.6, u1 - 0.6]) for (const sv of [v0 + 0.6, v1 - 0.6]) { box(su - 0.6, su + 0.6, y1 + 0.8, y1 + 2.6, sv - 0.6, sv + 0.6, C.WALL, 'b'); T.frustum(su, sv, 0.7, y1 + 2.6, 0, y1 + 3.8, C.LEAD); } }
  for (let i = 0; i < 6; i++) box(-32 + i * 0.6, 20 - i * 0.6, -4, 0.35 * (i + 1) - 0.4, 21.6, 25.6 - i * 0.6, C.BASE, 'b');
  const f = { o: [-31, 22], d: [1, 0], n: [0, 1] }; columns(T, f, 1, 49, 13, 0.9, 0.4, 0.4, 4.6, C.TRIM); box(-31, 20, 4.6, 5.4, 21.6, 23.6, C.TRIM, '');
  return T.geometry(THREE);
}

// ---------- Divanhane (Bahriye Nezareti, Kasımpaşa): iki katlı, dört yüzü çıkmalı; +v Haliç cephesi ----------
export function buildDivanhane(THREE, D) {
  const T = makeKit(D), { K, poly, band, wq, box, faces } = T, C = pal(K, [240, 220, 176], [138, 146, 156]), H = 15;
  poly(D.P, H, C, { R: D.R[0], rows: [[2.4, 5.8], [9, 12.8]], sp: 3.6, ww: 1.6, base: 1.2, sk: -5, roof: 'hip', rise: 2.6, cor: 0.8, belts: [[7, 7.6, 0.3], [13.6, 14.4, 0.3]], pil: 0.8, each: (f) => {
    wq(f, 0, f.L, H + 0.7, H + 1.7, 0.1, C.TRIM); wq(f, 0, f.L, H + 0.7, H + 1.7, -0.25, C.WALL); if (f.L < 4) return; const n = Math.max(1, Math.round(f.L / 3.6)), b = f.L / n;
    for (let i = 0; i < n; i++) { T.archPane(f, (i + 0.5) * b, 0.8, 12.8, 12.8, C.GLASS, 0.05, 6); T.archPane(f, (i + 0.5) * b, 0.8, 5.8, 5.8, C.GLASS, 0.05, 6); } for (let i = 1; i < n; i++) band(f, i * b - 0.28, i * b + 0.28, 7.6, 13.6, 0.2, C.TRIM);
  } });
  // orta sofa: yükseltilmiş aydınlık katı
  for (const f of faces(-11, 11, -9, 9)) { wq(f, 0, f.L, H + 1, H + 6.6, 0, C.WALL); const n = Math.round(f.L / 3); arcade(T, f, 0.6, f.L - 0.6, n, 0.85, H + 3.4, H + 5, C.GLASS); } box(-11.7, 11.7, H + 6.6, H + 7.3, -9.7, 9.7, C.TRIM, ''); T.hip(-11.5, 11.5, -9.5, 9.5, H + 7.3, 3.2, C.ROOF);
  // giriş revakları
  for (const [v, s] of [[25, 1], [-26, -1]]) { const f = s > 0 ? { o: [-9, v], d: [1, 0], n: [0, 1] } : { o: [9, v], d: [-1, 0], n: [0, -1] }; columns(T, f, 0.6, 17.4, 6, 2.6, 0.42, 0.6, 6.8, C.TRIM); columns(T, f, 0.6, 17.4, 6, 2.6, 0.34, 7.8, 13.4, C.TRIM); const [a, b] = s > 0 ? [v - 0.5, v + 3.4] : [v - 3.4, v + 0.5]; box(-9.2, 9.2, -4, 0.6, a, b, C.BASE, 'b'); box(-9.4, 9.4, 6.8, 7.8, a, b, C.TRIM, ''); box(-9.4, 9.4, 13.4, 14.6, a, b, C.TRIM, ''); T.pediment(f, -0.6, 18.6, 14.6, 3, 8, C.WALL, C.ROOF, 3.4); }
  return T.geometry(THREE);
}

// ---------- İbrahim Paşa Sarayı (Türk ve İslam Eserleri Müzesi): −v Atmeydanı; alt yapı üstünde yüksek avlu, güneyde Divanhane, arkada kubbeli hücreler ----------
export function buildIbrahimPasa(THREE, D) {
  const T = makeKit(D), { K, band, wq, box, faces, dome, hip, quad } = T, C = pal(K, [214, 196, 164], [138, 146, 156], { BASE: K(188, 172, 146), BR: K(190, 108, 82), WOOD: K(126, 84, 56), COURT: K(214, 204, 182), GRN: K(120, 152, 88) }), Y = 5.6;
  // almaşık duvar: taş üstünde tuğla kuşaklar
  const alm = (f, s0, s1, y0, y1, t = 0.04, st = 1.9) => { for (let y = y0 + 1; y + 0.45 < y1; y += st) wq(f, s0, s1, y, y + 0.45, t, C.BR); };
  // avlu platformu
  for (const f of faces(-24, 64, -28, 23)) { wq(f, 0, f.L, -4, Y, 0, C.WALL); alm(f, 0, f.L, 0, Y); } quad([-24, Y, -28], [64, Y, -28], [64, Y, 23], [-24, Y, 23], C.COURT, [0, 1, 0]);
  const S = { o: [64, -28], d: [-1, 0], n: [0, -1] }; arcade(T, S, 28, 74, 9, 1.6, -0.6, 2, C.GLASS, 0.07, 8); band(S, 26, 88, Y - 0.2, Y + 0.3, 0.3, C.TRIM); box(-24, 38, Y, Y + 1.1, -28, -27.4, C.WALL, 'b'); for (const [u, v, r] of [[0, -8, 7], [20, -8, 7]]) { const n = 4; quad([u - r, Y + 0.08, v - r], [u + r, Y + 0.08, v - r], [u + r, Y + 0.08, v + r], [u - r, Y + 0.08, v + r], C.GRN, [0, 1, 0]); }
  // Divanhane: yüksek salon, meydana bakan ahşap köşk
  const H = 19; for (const f of faces(38, 64, -28, 12)) { wq(f, 0, f.L, Y - 1, H, 0, C.WALL); alm(f, 0, f.L, Y, H); const n = Math.round(f.L / 4.4); arcade(T, f, 1, f.L - 1, n, 0.9, 7.4, 9.4, C.GLASS, 0.07); arcade(T, f, 1, f.L - 1, n, 1, 12, 15, C.GLASS, 0.07); band(f, 0, f.L, H - 0.5, H + 0.2, 0.6, C.TRIM); }
  arcade(T, { o: [64, -28], d: [-1, 0], n: [0, -1] }, 1, 25, 5, 1.3, -0.4, 2.2, C.GLASS, 0.07, 8); hip(37.2, 64.8, -28.8, 12.8, H + 0.2, 4.6, C.ROOF); { const u0 = 45, u1 = 57, v0 = -31, v1 = -28; box(u0, u1, 10.6, 11.2, v0, v1, C.WOOD, ''); box(u0, u1, 16.8, 17.3, v0 - 0.6, v1, C.WOOD, ''); for (let i = 0; i < 6; i++) box(u0 + i * 2.32, u0 + i * 2.32 + 0.4, 11.2, 16.8, v0, v0 + 0.4, C.WOOD, ''); box(u0, u1, 11.2, 12.2, v0 + 0.1, v0 + 0.3, C.WOOD, ''); for (const u of [46, 51, 56]) quad([u - 0.3, 8, -28], [u + 0.3, 8, -28], [u + 0.3, 10.6, v0], [u - 0.3, 10.6, v0], C.WOOD, [0, -1, -1]); }
  // arka ve yan kanat: revak + hücreler, üstünde kubbeler
  for (const [u0, u1, v0, v1, axis] of [[-24, 38, 11, 23, 0], [-24, -11, -28, 11, 1], [38, 64, 12, 23, 0]]) { for (const f of faces(u0, u1, v0, v1)) { wq(f, 0, f.L, Y - 6, Y + 6.4, 0, C.WALL); alm(f, 0, f.L, Y, Y + 6.4); const n = Math.max(1, Math.round(f.L / 5)); arcade(T, f, 0.6, f.L - 0.6, n, 1.6, Y + 0.1, Y + 3, C.GLASS, 0.07, 8); band(f, 0, f.L, Y + 6, Y + 6.6, 0.4, C.TRIM); }
    quad([u0, Y + 6.5, v0], [u1, Y + 6.5, v0], [u1, Y + 6.5, v1], [u0, Y + 6.5, v1], C.ROOF, [0, 1, 0]); const L = axis ? v1 - v0 : u1 - u0, W = axis ? u1 - u0 : v1 - v0, n = Math.round(L / 6), r = 2.5; for (let i = 0; i < n; i++) for (const w of [0.27, 0.75]) { const a = (L * (i + 0.5)) / n, u = axis ? u0 + W * w : u0 + a, v = axis ? v0 + a : v0 + W * w; T.cyl(u, v, r, Y + 6.4, Y + 7, C.WALL, 8); dome(u, v, r, Y + 7, C.LEAD, 10, 3, 0.62); } for (let i = 0; i < n; i += 2) { const a = (L * (i + 1)) / n, u = axis ? u0 + W * 0.95 : u0 + a, v = axis ? v0 + a : v1 - 0.6; box(u - 0.5, u + 0.5, Y + 6.4, Y + 10, v - 0.5, v + 0.5, C.WALL, 'b'); T.frustum(u, v, 0.6, Y + 10, 0, Y + 11.4, C.LEAD); } }
  box(-20, -11, Y - 6, Y + 6.4, 23, 28, C.WALL, 'b'); quad([-20, Y + 6.5, 23], [-11, Y + 6.5, 23], [-11, Y + 6.5, 28], [-20, Y + 6.5, 28], C.ROOF, [0, 1, 0]);
  // kuzeydeki ayrı kanat
  T.block(-64, -27, -28, 1, 10.6, { ...C, WALL: C.WALL, ROOF: K(188, 98, 66) }, { rows: [[1.6, 4.2], [6, 9]], sp: 3.8, ww: 1.6, sk: -5, roof: 'hip', par: 0.1, rise: 3.2, pil: 0.7 }); for (const f of faces(-64, -27, -28, 1)) for (const y of [0.9, 4.7, 5.4, 9.4]) wq(f, 0, f.L, y, y + 0.4, 0.05, C.BR);
  return T.geometry(THREE);
}

// ---------- Çemberlitaş: taş örme kaide, demir çemberli kırmızı porfir tamburlar, örme başlık (yaklaşık 35 m) ----------
export function buildCemberlitas(THREE, D) {
  const T = makeKit({ ...D, y0: D.y0 }), { K, box, cyl, frustum } = T, ST = K(196, 186, 168), ST2 = K(176, 166, 148), P = K(150, 76, 72), P2 = K(134, 66, 64), IR = K(66, 62, 64), M = K(224, 214, 196);
  box(-6.2, 6.2, -2, 0.7, -6.2, 6.2, ST2, 'b'); box(-5, 5, 0.7, 1.4, -5, 5, ST, 'b'); frustum(0, 0, 3.9, 1.4, 3.1, 9.6, ST); box(-3.4, 3.4, 9.6, 10.3, -3.4, 3.4, ST2, ''); cyl(0, 0, 2.5, 10.3, 11.2, ST, 16, ST);
  let y = 11.2; for (let i = 0; i < 6; i++) { const h = 3, r = 1.75 - i * 0.03; cyl(0, 0, r, y, y + h, i % 2 ? P : P2, 16); for (const q of [0.05, 1.45, 2.7]) cyl(0, 0, r + 0.12, y + q, y + q + 0.28, IR, 16, IR); y += h; }
  cyl(0, 0, 1.75, y, y + 4, M, 16, M); cyl(0, 0, 2.1, y + 4, y + 4.6, M, 16, M); cyl(0, 0, 1.6, y + 4.6, y + 5.6, ST, 16, ST);
  return T.geometry(THREE);
}

// ---------- Alman Çeşmesi (1900): sekizgen basamaklar, porfir sütunlar, yeşil bakır kubbe ----------
export function buildAlmanCesmesi(THREE, D) {
  const T = makeKit({ ...D, ux: 1, uz: 0 }), { K, cyl, dome, tri } = T, M = K(240, 232, 214, 1.05), M2 = K(218, 206, 184), P = K(58, 84, 76), GR = K(92, 160, 136), GOLD = K(210, 176, 98), n = 8;
  for (let i = 0; i < 5; i++) cyl(0, 0, 5.8 - i * 0.42, i ? i * 0.28 : -2, (i + 1) * 0.28, i % 2 ? M2 : M, n, i % 2 ? M2 : M); const y0 = 1.4; cyl(0, 0, 1.9, y0, y0 + 1.6, M, n, M2); cyl(0, 0, 0.8, y0 + 1.6, y0 + 3, M, 8, M);
  for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, r = 3.45, A = [r * Math.cos(a), r * Math.sin(a)], B = [r * Math.cos(b), r * Math.sin(b)]; cyl(A[0], A[1], 0.27, y0 + 0.7, y0 + 3.4, P, 8); T.box(A[0] - 0.42, A[0] + 0.42, y0, y0 + 0.7, A[1] - 0.42, A[1] + 0.42, M, 'b'); T.box(A[0] - 0.4, A[0] + 0.4, y0 + 3.4, y0 + 3.8, A[1] - 0.4, A[1] + 0.4, GOLD, ''); const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], m = (a + b) / 2;
    for (const [s, t] of [[1, 0.35], [-1, -0.35]]) { const f = { o: [A[0] + Math.cos(m) * t, A[1] + Math.sin(m) * t], d, n: [s * Math.cos(m), s * Math.sin(m)] }; T.archFill(f, L / 2, L / 2 - 0.3, y0 + 3.8, y0 + 5.5, s > 0 ? M : GOLD, 0, 8); } }
  cyl(0, 0, 4.1, y0 + 5.5, y0 + 6, M, n, M2); cyl(0, 0, 3.7, y0 + 6, y0 + 6.7, M2, n, M); dome(0, 0, 3.55, y0 + 6.7, GR, 16, 5, 0.86); for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n; for (let j = 0; j < 4; j++) { const p = ((Math.PI / 2) * j) / 4, q = ((Math.PI / 2) * (j + 1)) / 4, e = 0.05, pt = (t, w) => [3.62 * Math.cos(t) * Math.cos(a + w), y0 + 6.7 + 3.62 * 0.86 * Math.sin(t), 3.62 * Math.cos(t) * Math.sin(a + w)]; T.quad(pt(p, -e), pt(p, e), pt(q, e), pt(q, -e), GOLD, [Math.cos(a), 0.7, Math.sin(a)]); } } cyl(0, 0, 0.12, y0 + 9.7, y0 + 11, GOLD, 6);
  return T.geometry(THREE);
}

// ---------- Tekfur Sarayı: üç katlı Bizans saray bloğu, tuğla-taş almaşık örgü; −v avluya bakan cephe ----------
export function buildTekfur(THREE) {
  const T = makeKit({ ox: -3237.4, oz: -1128, ux: 0.999, uz: -0.045, y0: 57.6 }), { K, box, wq, band, faces, archPane, quad, hip } = T, BR = K(200, 104, 74), ST = K(236, 220, 192), GL = K(...G), SH = K(120, 86, 70), RF = K(196, 98, 64), WL = K(198, 182, 154), WB = K(190, 112, 84), CT = K(212, 200, 176), U = 11.8, V = 6.3, H = 17;
  for (const f of faces(-U, U, -V, V)) { wq(f, 0, f.L, -6, H, 0, ST); for (let y = 0.4; y < H - 0.6; y += 1.15) wq(f, 0, f.L, y, y + 0.55, 0.03, BR); const m = f.L / 2, court = f.n[1] < -0.9, long = f.L > 15;
    const arch = (s, hw, y0, sp, k) => { archPane(f, s, hw + 0.55, sp - 0.02, sp, ST, 0.07, 8); archPane(f, s, hw + 0.3, y0, sp, BR, 0.1, 8); archPane(f, s, hw, y0, sp, k, 0.13, 8); };
    if (court) { for (const c of [m - 5.6, m + 5.6]) { for (const d of [-2.35, 2.35]) { archPane(f, c + d, 2.35, 0, 2.7, BR, 0.08, 10); archPane(f, c + d, 2, 0, 2.7, SH, 0.13, 10); } for (const t of [0.3, 1]) { const p = T.FP(f, c, 0, t - 0.1); T.cyl(p[0], p[2], 0.24, 0, 2.7, ST, 8); } } for (let i = 0; i < 5; i++) arch((f.L * (i + 0.5)) / 5, 0.95, 6.8, 8.8, GL); for (let i = 0; i < 7; i++) arch((f.L * (i + 0.5)) / 7, 0.85, 12, 14, GL); }
    else if (long) { for (let i = 0; i < 6; i++) arch((f.L * (i + 0.5)) / 6, 0.8, 6.9, 8.6, GL); for (let i = 0; i < 7; i++) arch((f.L * (i + 0.5)) / 7, 0.85, 12, 14, GL); }
    else { for (const s of [m - 2.6, m + 2.6]) arch(s, 0.8, 6.9, 8.6, GL); for (let i = 0; i < 4; i++) arch((f.L * (i + 0.5)) / 4, 0.85, 12, 14, GL); }
    band(f, 0, f.L, 5.5, 5.9, 0.25, ST); band(f, 0, f.L, 10.6, 11, 0.25, ST); band(f, 0, f.L, H - 0.5, H, 0.4, ST); }
  hip(-U - 0.6, U + 0.6, -V - 0.6, V + 0.6, H, 3.4, RF);
  // avlu: taş döşeme, doğu duvarı (gezinti yeri mazgallı), kapı yapısı, kuzeydeki müze kanadı
  const gy = (v) => 0.75 + v * 0.0585; quad([-8, gy(-62) + 0.15, -62], [7.2, gy(-62) + 0.15, -62], [7.2, gy(-V) + 0.15, -V], [-8, gy(-V) + 0.15, -V], CT, [0, 1, 0]);
  const wall = (a, b, w, y1) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [d[1], -d[0]]; for (const s of [1, -1]) { const f = s > 0 ? { o: a, d, n } : { o: [a[0] - n[0] * w, a[1] - n[1] * w], d, n: [-n[0], -n[1]] }; wq(f, 0, L, -7, y1, 0, WL); for (let y = 0; y < y1 - 1; y += 2.6) wq(f, 0, L, y, y + 0.7, 0.04, WB); const m = Math.round(L / 2.6); for (let i = 0; i < m; i++) band(f, (L * (i + 0.2)) / m, (L * (i + 0.75)) / m, y1, y1 + 1.3, -0.6, WL); } const p = (s, t, y) => [a[0] + d[0] * s - n[0] * t, y, a[1] + d[1] * s - n[1] * t]; quad(p(0, 0, y1), p(L, 0, y1), p(L, w, y1), p(0, w, y1), CT, [0, 1, 0]); for (const s of [0, L]) quad(p(s, 0, -7), p(s, w, -7), p(s, w, y1), p(s, 0, y1), WL, [d[0] * (s ? 1 : -1), 0, d[1] * (s ? 1 : -1)]); };
  wall([10.4, -V], [16.4, -62], 3.2, 8.4); wall([16.4, -62.6], [-9, -61], 2, 5);
  T.block(11.6, 22.4, -30, -21, 6.6, { WALL: WL, BASE: WL, TRIM: ST, GLASS: GL, ROOF: RF }, { rows: [[1.6, 4.4]], sp: 3.4, ww: 1.3, sk: -6, par: 0.1, rise: 2.4, pil: 0.5 });
  for (const [a, b, c, d] of [[2, 6.6, -58, -37], [-6, 6.6, -60.6, -57]]) T.block(a, b, c, d, 3.6, { WALL: K(206, 196, 180), BASE: WL, TRIM: K(150, 146, 140), GLASS: GL, ROOF: K(150, 146, 140) }, { rows: [[0.4, 3]], base: 0.2, sp: 3, ww: 2.2, sk: -5, roof: 'flat', par: 0.2, pil: 0, cor: 0.3 });
  return T.geometry(THREE);
}

// ---------- Mekteb-i Tıbbiye (Haydarpaşa, 1903): avlulu dev blok; +v cadde cephesinde iki saat kulesi ----------
export function buildTibbiye(THREE, D) {
  const T = makeKit(D), { K, poly, band, wq, box, faces, cyl, dome } = T, C = pal(K, [238, 222, 188], [186, 94, 62]), RD = K(196, 116, 86), H = 27;
  poly(D.P, H, C, { holes: D.H, R: D.R[0], rows: [[1.4, 3.8], [5.8, 8.4], [10.2, 12.8], [14.6, 17.4], [19.2, 22], [23.2, 25.2]], sp: 5, ww: 2, base: 0.8, sk: -5, roof: 'hip', rise: 4.2, cor: 0.8, belts: [[9.2, 9.7, 0.25], [18.2, 18.7, 0.25], [25.8, 26.8, 0.4]], pil: 1.1, each: (f, i, inner) => { if (inner || f.L < 12) return; for (const y of [13.5, 22.4]) wq(f, 1.1, f.L - 1.1, y, y + 0.4, 0.05, RD); } });
  // orta kapı bloğu ve kuleler (cadde kotu ≈ +13 m)
  const g = 12.4, f = { o: [-18, 71], d: [1, 0], n: [0, 1] }; T.archPane(f, 19.5, 4, g, g + 5.4, C.TRIM, 0.3, 12, 1); T.archPane(f, 19.5, 3, g, g + 5.2, C.GLASS, 0.4, 12, 1); band(f, 11, 28, H - 1, H + 3.4, 0.6, C.WALL); for (let i = 0; i < 5; i++) wq(f, 12.4 + i * 3, 14 + i * 3, H, H + 2.2, 0.66, RD);
  for (const u of [-13.5, 16.5]) { const a = 4.2, v = 68.6, y1 = 40; for (const q of faces(u - a, u + a, v - a, v + a)) { wq(q, 0, q.L, 6, y1, 0, C.WALL); for (const s of [0.6, q.L - 0.6]) band(q, s - 0.6, s + 0.6, g, y1, 0.3, C.TRIM); for (const y of [H, 34.4, y1 - 0.8]) band(q, 0, q.L, y, y + 0.8, 0.5, C.TRIM); arcade(T, q, 1.6, q.L - 1.6, 2, 0.8, 28.8, 31.8, C.GLASS, 0.07, 8); arcade(T, q, 1.6, q.L - 1.6, 2, 0.8, 19.2, 22.6, C.GLASS, 0.07, 8);
      const c = T.FP(q, q.L / 2, 37.2, 0.1), N = 14, r = 1.6; for (let i = 0; i < N; i++) { const t = (2 * Math.PI * i) / N, w = (2 * Math.PI * (i + 1)) / N; T.tri(c, [c[0] + q.d[0] * r * Math.cos(t), c[1] + r * Math.sin(t), c[2] + q.d[1] * r * Math.cos(t)], [c[0] + q.d[0] * r * Math.cos(w), c[1] + r * Math.sin(w), c[2] + q.d[1] * r * Math.cos(w)], C.TRIM, [q.n[0], 0, q.n[1]]); } wq(q, q.L / 2 - 0.1, q.L / 2 + 0.1, 37.2, 38.4, 0.14, C.GLASS); wq(q, q.L / 2, q.L / 2 + 0.9, 37.1, 37.3, 0.14, C.GLASS); }
    box(u - a - 0.7, u + a + 0.7, y1, y1 + 0.7, v - a - 0.7, v + a + 0.7, C.TRIM, ''); cyl(u, v, 3.2, y1 + 0.7, y1 + 5, C.WALL, 8); for (let i = 0; i < 8; i++) { const t = (2 * Math.PI * (i + 0.5)) / 8, c = Math.cos(t), s = Math.sin(t), q = 3.2 * Math.cos(Math.PI / 8); T.archPane({ o: [u + c * q + s, v + s * q - c], d: [-s, c], n: [c, s] }, 1, 0.7, y1 + 1.4, y1 + 3.6, C.GLASS, 0.05, 6); } cyl(u, v, 3.7, y1 + 5, y1 + 5.5, C.TRIM, 8, C.TRIM); dome(u, v, 3.3, y1 + 5.5, C.LEAD, 12, 5, 1.15); cone(T, u, v, 0.5, y1 + 9.2, 2.6, K(206, 172, 96), 6); for (const su of [-1, 1]) for (const sv of [-1, 1]) { cyl(u + su * 3.7, v + sv * 3.7, 0.65, y1 + 0.7, y1 + 2.8, C.WALL, 6); cone(T, u + su * 3.7, v + sv * 3.7, 0.8, y1 + 2.8, 1.8, C.LEAD, 6); } }
  // deniz cephesi ortasındaki çıkmanın alınlığı
  T.pediment({ o: [14, -71], d: [-1, 0], n: [0, -1] }, 1, 23, H + 0.7, 4.4, 12, C.WALL, C.ROOF, 0.3);
  return T.geometry(THREE);
}
