// Tarihî yapılar, ikinci grup: Haydarpaşa Garı, İstanbul Üniversitesi kapısı, Dolmabahçe'nin kara kapıları ve bahçe duvarı, padişah / vezir türbeleri,
// kara suru kapıları (Mevlanakapı, Silivrikapı, Belgradkapı), Topkapı'nın güneydoğusundaki üç büyük yapı, Deniz Müzesi'nin yeni salonu.
// Taban çizgileri data/yapi.json'dan; yükseklikler ve cepheler sadeleştirilmiş.
import { makeKit, mergeKits } from './kit.js?v=20261224a';
const G = [54, 66, 86];
const pal = (K, wall, roof, o = {}) => ({ WALL: K(...wall), BASE: K(200, 190, 172), TRIM: K(250, 246, 236, 1.12), GLASS: K(...G), ROOF: K(...roof), LEAD: K(116, 126, 140), ...o });

// ---------- Haydarpaşa Garı: +v deniz cephesi ----------
export function buildHaydarpasa(THREE) {
  const T = makeKit({ ox: 3320, oz: 3028, ux: 0.588, uz: 0.809, y0: 1.4 }), { K, tri, quad, box, cyl, hip, wq, band, faces, archPane, winWall, pediment, block } = T;
  const C = pal(K, [226, 203, 160], [70, 74, 84], { BASE: K(198, 176, 138), ROOF2: K(82, 86, 96), CLK: K(252, 252, 248, 1.2) }), H = 20, R = [[5.8, 8.8], [10.2, 13.2], [14.6, 17.6]];
  // ön blok: rıhtım katında kemerler, üstünde üç kat pencere, dik arduvaz çatı
  for (const f of faces(-26, 26, -13.5, 6.5)) { wq(f, 0, f.L, -6, 0.4, 0, C.BASE); winWall(f, 0, f.L, 0.4, H, R, 3.7, 1.8, C.WALL, C.GLASS); const n = Math.round(f.L / 4.6); for (let i = 0; i < n; i++) archPane(f, (f.L * (i + 0.5)) / n, 1.5, 0.5, 3, C.GLASS, 0.07, 6); band(f, 0, f.L, 5, 5.5, 0.35, C.TRIM); band(f, 0, f.L, H - 1, H, 0.5, C.TRIM); }
  hip(-26.8, 26.8, -14.2, 7.2, H, 8.5, C.ROOF); for (let i = 0; i < 6; i++) { const u = [-20, -15, 15, 20, -20, 20][i], v = i < 4 ? 4.6 : -11.6, d = i < 4 ? 1 : -1; box(u - 1.1, u + 1.1, H + 0.6, H + 3.6, Math.min(v, v + d * 1.6), Math.max(v, v + d * 1.6), C.WALL, 'b'); wq({ o: [u - 0.7 * d, v + d * 1.6], d: [d, 0], n: [0, d] }, 0, 1.4, H + 1.3, H + 3.1, 0.05, C.GLASS); T.frustum(u, v + d * 0.8, 1.4, H + 3.6, 0, H + 5.4, C.ROOF2); }
  // orta çıkma: basamaklı alınlık ve saat
  const f = { o: [-10, 9.6], d: [1, 0], n: [0, 1], L: 20 }; box(-10, 10, -6, H + 2.4, 5, 9.6, C.WALL, 'b'); for (let i = 0; i < 5; i++) { archPane(f, 2 + i * 4, 1.4, 0.5, 3.1, C.GLASS, 0.06, 6); for (const [a, b] of R) wq(f, 1.1 + i * 4, 2.9 + i * 4, a, b, 0.06, C.GLASS); } for (let i = 0; i <= 5; i++) band(f, Math.max(0, i * 4 - 0.4), Math.min(20, i * 4 + 0.4), 5.2, H + 1.6, 0.35, C.TRIM); band(f, -0.4, 20.4, 5, 5.6, 0.6, C.TRIM); band(f, -0.4, 20.4, H + 1.6, H + 2.6, 0.7, C.TRIM);
  box(-6.4, 6.4, H + 2.4, H + 7.6, 5.6, 9.4, C.WALL, 'b'); pediment({ o: [-7, 9.4], d: [1, 0], n: [0, 1] }, 0, 14, H + 7.6, 3.6, 9, C.TRIM, C.ROOF, 0.4); for (const u of [-8.6, 8.6]) { box(u - 1, u + 1, H + 2.4, H + 5.4, 7.4, 9.4, C.TRIM, 'b'); T.frustum(u, 8.4, 1.1, H + 5.4, 0, H + 7.8, C.ROOF); }
  { const N = 16, cy = H + 5; for (const [r, k, t] of [[2.4, C.TRIM, 0.1], [2, C.CLK, 0.16]]) for (let i = 0; i < N; i++) { const a = (2 * Math.PI * i) / N, b = (2 * Math.PI * (i + 1)) / N; tri([0, cy, 9.4 + t], [r * Math.cos(a), cy + r * Math.sin(a), 9.4 + t], [r * Math.cos(b), cy + r * Math.sin(b), 9.4 + t], k, [0, 0, 1]); } box(-0.12, 0.12, cy, cy + 1.6, 9.5, 9.7, C.GLASS, ''); box(0, 1.2, cy - 0.12, cy + 0.12, 9.5, 9.7, C.GLASS, ''); }
  // köşe kuleleri: silindir gövde, külah
  for (const [u, v] of [[-30.6, 6.6], [30.6, 5.2]]) { const r = 6, n = 16; cyl(u, v, r, -6, 24, C.WALL, n); for (let i = 0; i < n; i++) { const a = (2 * Math.PI * (i + 0.5)) / n, c = Math.cos(a), s = Math.sin(a), q = r * Math.cos(Math.PI / n) + 0.05; if (c * Math.sign(u) < -0.3) continue; for (const [y0, y1] of [[1, 3.8], ...R, [19.4, 22]]) quad([u + c * q + s * 0.6, y0, v + s * q - c * 0.6], [u + c * q - s * 0.6, y0, v + s * q + c * 0.6], [u + c * q - s * 0.6, y1, v + s * q + c * 0.6], [u + c * q + s * 0.6, y1, v + s * q - c * 0.6], C.GLASS, [c, 0, s]); }
    for (const [a, b, d] of [[4.9, 5.5, 0.4], [18.2, 18.8, 0.35], [23.2, 24.4, 0.7]]) cyl(u, v, r + d, a, b, C.TRIM, n, C.TRIM); for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, p = (r1, t, y) => [u + r1 * Math.cos(t), y, v + r1 * Math.sin(t)], m = [Math.cos((a + b) / 2), 0.6, Math.sin((a + b) / 2)]; quad(p(6.9, a, 24.4), p(6.9, b, 24.4), p(5.6, b, 27.4), p(5.6, a, 27.4), C.ROOF, m); quad(p(5.6, a, 27.4), p(5.6, b, 27.4), p(1.7, b, 35), p(1.7, a, 35), i % 2 ? C.ROOF : C.ROOF2, m); } cyl(u, v, 2, 35, 35.5, C.TRIM, 12, C.TRIM); for (let i = 0; i < 6; i++) cyl(u + 1.35 * Math.cos(i * 1.0472), v + 1.35 * Math.sin(i * 1.0472), 0.24, 35.5, 38.4, C.WALL, 6); cyl(u, v, 1.8, 38.4, 39, C.TRIM, 12, C.TRIM); T.dome(u, v, 1.6, 39, C.ROOF, 12, 4, 1.1); cyl(u, v, 0.08, 40.6, 44, C.ROOF2, 4); }
  // peronlara uzanan iki kanat (güneydeki uzun)
  for (const [u0, u1, v0, v1] of [[-35.6, -19.4, -40.4, -4], [17.7, 36, -70, -6]]) { block(u0, u1, v0, v1, 17.6, C, { rows: [[1.2, 4], ...R.slice(0, 2), [14.2, 16.4]], sp: 3.8, ww: 1.8, sk: -6, roof: 'hip', par: 0.1, rise: 7, pil: 0.7, cor: 0.6 }); }
  return T.geometry(THREE);
}

// ---------- kapılar ----------
// kemerli geçit açılmış duvar: f1 ve f2 iki yüz (karşılıklı), geçit sc ± hw
const gateWall = (T, u0, u1, v0, v1, H, hw, spring, k, kIn, n = 10, uc = (u0 + u1) / 2) => { const { wq, archFill, quad, faces } = T, F = faces(u0, u1, v0, v1); for (const [f, s] of [[F[0], uc - u0], [F[1], u1 - uc]]) { wq(f, 0, s - hw, -5, H, 0, k); wq(f, s + hw, f.L, -5, H, 0, k); archFill(f, s, hw, spring, H, k, 0, n); } for (const f of [F[2], F[3]]) wq(f, 0, f.L, -5, H, 0, k); quad([u0, H, v0], [u1, H, v0], [u1, H, v1], [u0, H, v1], k, [0, 1, 0]);
  quad([uc - hw, -3, v0], [uc - hw, -3, v1], [uc - hw, spring, v1], [uc - hw, spring, v0], kIn, [1, 0, 0]); quad([uc + hw, -3, v0], [uc + hw, -3, v1], [uc + hw, spring, v1], [uc + hw, spring, v0], kIn, [-1, 0, 0]); for (let i = 0; i < n; i++) { const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n, p = (t, v) => [uc - Math.cos(t) * hw, spring + Math.sin(t) * hw, v]; quad(p(a, v0), p(b, v0), p(b, v1), p(a, v1), kIn, [Math.cos((a + b) / 2), -Math.sin((a + b) / 2), 0]); } };
export function buildUniversite(THREE, D) {            // eski Seraskerlik (Harbiye Nezareti) kapısı, Beyazıt Meydanı
  const T = makeKit(D), { K, box, wq, band, cyl, archPane, faces, frustum } = T, W = K(238, 228, 206, 1.06), W2 = K(214, 200, 172), TR = K(252, 248, 238, 1.14), DK = K(...G), IN = K(176, 164, 140), GOLD = K(198, 166, 96), v0 = -4.8, v1 = 6.4, H = 15;
  gateWall(T, -7.8, 7.8, v0, v1, H, 3.6, 6.6, W, IN, 14, 0);
  for (const f of faces(-7.8, 7.8, v0, v1).slice(0, 2)) { band(f, 0, f.L, 11.4, 13.6, 0.25, W2); wq(f, 3, f.L - 3, 11.8, 13.2, 0.3, GOLD); for (const s of [1.1, f.L - 1.1]) { band(f, s - 0.5, s + 0.5, 0, 11.2, 0.35, TR); archPane(f, s + (s < 5 ? 1.7 : -1.7), 0.55, 2, 6.4, W2, 0.06, 6); } for (let i = 0; i < 6; i++) archPane(f, 2.2 + i * 2.24, 0.5, 0.01, 0.01, W, 0); band(f, -0.3, f.L + 0.3, H - 0.9, H, 0.5, TR); }
  const cren = (u0, u1, a, b, y) => { for (const f of faces(u0, u1, a, b)) { const n = Math.max(2, Math.round(f.L / 1.7)); for (let i = 0; i < n; i++) { const s = (f.L * (i + 0.2)) / n, e = (f.L * (i + 0.8)) / n; band(f, s, e, y, y + 1.3, -0.5, W); wq(f, s, e, y, y + 1.3, 0, W); } } }; cren(-7.8, 7.8, v0, v1, H);
  for (const u of [-11.7, 11.7]) { cyl(u, 0, 5, -5, 13.6, W, 8, null, W2, 8); cyl(u, 0, 5.3, 12.6, 13.6, TR, 8, TR, null, 8.3); for (let i = 0; i < 8; i++) { const a = (2 * Math.PI * (i + 0.5)) / 8, c = Math.cos(a), s = Math.sin(a), R = 4.62; if (c * Math.sign(u) < -0.5) continue; const rv = 7.4; for (const [y0, y1] of [[1.6, 5], [7, 10.4]]) T.quad([u + c * R + s * 0.7, y0, s * rv - c * 0.7], [u + c * R - s * 0.7, y0, s * rv + c * 0.7], [u + c * R - s * 0.7, y1, s * rv + c * 0.7], [u + c * R + s * 0.7, y1, s * rv - c * 0.7], DK, [c, 0, s]); }
    for (const v of [-4, 0, 4]) { cyl(u, v, 1.3, 13.6, 15.6, W, 8, TR); T.dome(u, v, 1.3, 15.6, K(116, 126, 140), 8, 3, 0.8); } }
  return T.geometry(THREE);
}
export function buildDolmaKapilar(THREE, D, ground) {
  const kits = [];
  const kapi = (d, hv, W, H, hw, spring, tall) => { // zengin bezemeli saltanat kapısı: çift sütunlar, saçak, yuvarlak alınlık, iki yanda kuleli köşeler
    const T = makeKit(d), { K, box, band, wq, archPane, faces, cyl, tri, quad } = T, M = K(246, 236, 210, 1.06), TR = K(254, 250, 240, 1.16), IN = K(190, 176, 150), DK = K(170, 158, 134), GOLD = K(206, 172, 96), c = W * 0.27;
    gateWall(T, -c, c, -hv, hv, H, hw, spring, M, IN, 12, 0); for (const s of [-1, 1]) box(s < 0 ? -W / 2 : c, s < 0 ? -c : W / 2, -5, H * 0.72, -hv * 0.8, hv * 0.8, M, 'b');
    for (const f of faces(-c, c, -hv, hv).slice(0, 2)) { for (const s of [0.55, 1.75, f.L - 1.75, f.L - 0.55]) { const p = T.FP(f, s, 0, 0.55); cyl(p[0], p[2], 0.42, -1, spring + hw * 0.8, TR, 8); } band(f, -0.2, f.L + 0.2, spring + hw * 0.8, spring + hw * 0.8 + 0.9, 1.1, TR); band(f, 0.6, f.L - 0.6, H - 2.6, H - 1.2, 0.3, GOLD); band(f, -0.4, f.L + 0.4, H - 0.8, H, 0.8, TR);
      const N = 12, m = f.L / 2, r = f.L * 0.34; for (let i = 0; i < N; i++) { const a = (Math.PI * i) / N, b = (Math.PI * (i + 1)) / N; tri(T.FP(f, m, H, 0.2), T.FP(f, m - r * Math.cos(a), H + r * 0.62 * Math.sin(a), 0.2), T.FP(f, m - r * Math.cos(b), H + r * 0.62 * Math.sin(b), 0.2), TR, [f.n[0], 0, f.n[1]]); quad(T.FP(f, m - r * Math.cos(a), H + r * 0.62 * Math.sin(a), 0.2), T.FP(f, m - r * Math.cos(b), H + r * 0.62 * Math.sin(b), 0.2), T.FP(f, m - r * Math.cos(b), H + r * 0.62 * Math.sin(b), -hv), T.FP(f, m - r * Math.cos(a), H + r * 0.62 * Math.sin(a), -hv), M, [f.d[0] * -Math.cos((a + b) / 2), Math.sin((a + b) / 2), f.d[1] * -Math.cos((a + b) / 2)]); } tri(T.FP(f, m - 0.9, H + 0.4, 0.26), T.FP(f, m + 0.9, H + 0.4, 0.26), T.FP(f, m, H + 1.9, 0.26), GOLD, [f.n[0], 0, f.n[1]]); }
    for (const s of [-1, 1]) for (const f of faces(s < 0 ? -W / 2 : c, s < 0 ? -c : W / 2, -hv * 0.8, hv * 0.8).slice(0, 2)) { archPane(f, f.L / 2, f.L * 0.24, 0.6, H * 0.4, DK, 0.06, 8); for (const t of [0.35, f.L - 0.35]) band(f, t - 0.35, t + 0.35, 0, H * 0.68, 0.25, TR); band(f, -0.2, f.L + 0.2, H * 0.68, H * 0.72, 0.5, TR); }
    if (tall) for (const s of [-1, 1]) { const u = s * (W / 2 - 1.3); cyl(u, 0, 1.5, H * 0.72, H * 0.72 + 3, TR, 8, null, M); T.dome(u, 0, 1.6, H * 0.72 + 3, TR, 8, 3, 1); T.frustum(u, 0, 0.25, H * 0.72 + 4.4, 0, H * 0.72 + 6.4, GOLD); } kits.push(T); };
  kapi(D.hazine, 4.3, 19.3, 11.5, 2.5, 4.6, 0); kapi(D.saltanat, 2.9, 19.4, 13.5, 2.6, 5.2, 1);
  { // cadde boyunca bahçe duvarı (yaklaşık 6 m), her 9 m'de plastır ve vazo
    const OX = 1636.4, OZ = -1722.7, T = makeKit({ ox: OX, oz: OZ, ux: 0.9435, uz: -0.3313, y0: 0 }), { K, box } = T, M = K(240, 230, 204), TR = K(252, 248, 236, 1.12); const g = (u) => ground(OX + 0.9435 * u, OZ - 0.3313 * u);
    for (const [a, b] of [[-94, -9.6], [9.6, 90]]) { const n = Math.round((b - a) / 9); for (let i = 0; i < n; i++) { const u0 = a + ((b - a) * i) / n, u1 = a + ((b - a) * (i + 1)) / n, y = Math.max(g(u0), g(u1)); box(u0, u1, y - 9, y + 5.6, -0.5, 0.5, M, 'b'); box(u0, u1, y + 5.6, y + 6.1, -0.8, 0.8, TR, ''); box(u0 - 0.7, u0 + 0.7, y - 9, y + 6.6, -0.95, 0.95, TR, 'b'); T.frustum(u0, 0, 0.5, y + 6.6, 0.2, y + 7.8, TR); } } kits.push(T); }
  return mergeKits(THREE, kits);
}

// ---------- türbeler ----------
const TURBE = [['fatih', 7.6, 1], ['naksidil', 8, 1], ['mahmut2', 11, 2], ['hamid1', 7.6, 1], ['yhafsa', 6.6, 0], ['ysehzade', 6.6, 0], ['mecid', 6.8, 0], ['sinanpasa', 6.6, 0], ['mahmutpasa', 6.6, 3], ['fuadpasa', 5.6, 1], ['kilicali', 6.4, 0], ['ferhat', 7, 0], ['siyavus', 7.4, 0], ['resad', 8.4, 2], ['hacipasa', 5.4, 0], ['gahmet', 6, 0], ['merkez', 6, 0], ['sumbul', 6.6, 0], ['husnu', 6.4, 0]];
const turbe = (T, u, v, r, H, st, n = 8) => { // st: 0 klasik kesme taş, 1 barok mermer, 2 ampir (büyük), 3 çini kuşaklı
  const { K, cyl, dome, quad, box } = T, W = st === 1 || st === 2 ? K(242, 236, 222, 1.08) : K(226, 214, 190), TR = K(252, 248, 238, 1.14), LEAD = K(116, 126, 142), DK = K(...G), TILE = K(70, 132, 158), rot = Math.PI / n;
  const P = Array.from({ length: n }, (_, i) => [u + r * Math.cos(rot + (2 * Math.PI * i) / n), v + r * Math.sin(rot + (2 * Math.PI * i) / n)]); T.prism(P, -4, H, LEAD, W); const L = 2 * r * Math.sin(rot);
  for (const f of T.edges(P)) { const hw = f.L * (st ? 0.26 : 0.18), y1 = H * 0.44; if (st === 1 || st === 2) T.archPane(f, f.L / 2, hw, H * 0.16, H * 0.62, DK, 0.06, 8); else { T.wq(f, f.L / 2 - hw, f.L / 2 + hw, H * 0.12, y1, 0.06, DK); T.archPane(f, f.L / 2, hw * 0.8, H * 0.56, H * 0.72, DK, 0.06, 6, 1); } if (st === 3) T.wq(f, 0.2, f.L - 0.2, H * 0.47, H * 0.53, 0.06, TILE); T.band(f, -0.1, f.L + 0.1, H - 0.7, H, 0.35, TR); if (st) for (const s of [0, f.L - 0.5]) T.band(f, s, s + 0.5, 0, H - 0.7, 0.2, TR); }
  cyl(u, v, r * 0.84, H, H + r * 0.28, W, 16, null, st === 2 ? DK : null); cyl(u, v, r * 0.88, H + r * 0.24, H + r * 0.3, TR, 16, TR); dome(u, v, r * 0.84, H + r * 0.3, LEAD, 16, 5, 0.82); T.frustum(u, v, 0.18, H + r * 0.98, 0, H + r * 0.98 + 1.6, K(214, 178, 90)); return L; };
export function buildTurbeler(THREE, D, inside) {        // inside(x, z): bu gruba giren türbeler
  const kits = [];
  for (const [id, H, st] of TURBE) { const d = D[id]; if (!d || !inside(d.ox, d.oz)) continue; const T = makeKit(d), P = d.P, x = P.map((p) => p[0]), y = P.map((p) => p[1]), L = Math.max(...x) - Math.min(...x), W = Math.max(...y) - Math.min(...y), r = Math.min(L, W) / 2; const long = L - W > 3, uc = long ? L / 2 - r : 0; turbe(T, uc, 0, r, H, st); if (long) { const C = { WALL: T.K(226, 214, 190), BASE: T.K(200, 190, 172), TRIM: T.K(252, 248, 238, 1.12), GLASS: T.K(...G), ROOF: T.K(116, 126, 142) }; T.block(-L / 2, uc - r * 0.7, -W / 2 + 0.6, W / 2 - 0.6, H * 0.66, C, { rows: [[1, 3]], sp: 3, ww: 1.4, sk: -4, roof: 'hip', par: 0.2, rise: 1.6, pil: 0 }); } kits.push(T); }
  if (inside(-2431, 474)) { const T = makeKit({ ox: -2431, oz: 474.5, ux: 0.9357, uz: 0.3528, y0: 63 }); turbe(T, 0, 0, 6.2, 7, 0); kits.push(T); }      // Gülbahar Hatun Türbesi
  if (inside(D.ahmet.ox, D.ahmet.oz)) { // Sultan I. Ahmed Türbesi ve bitişiğindeki medrese hücreleri
    const T = makeKit(D.ahmet), { K } = T, C = { WALL: K(222, 212, 192), BASE: K(196, 186, 168), TRIM: K(250, 246, 236, 1.1), GLASS: K(...G), ROOF: K(150, 152, 156) }; T.poly(D.ahmet.P, 5.6, C, { rows: [[1, 3.2]], sp: 3.6, ww: 1.3, sk: -4, roof: 'flat', par: 0.4 }); for (let i = 0; i < 6; i++) T.dome(-31 + i * 6.4, 5, 2.6, 6.4, K(116, 126, 142), 10, 3, 0.8); turbe(T, 23, -1.6, 10.4, 10.5, 1, 4); T.dome(23, 9, 2.4, 6.4, K(116, 126, 142), 10, 3, 0.8); kits.push(T); }
  if (inside(D.sokullu.ox, D.sokullu.oz)) { // Sokullu Mehmed Paşa Türbesi (Eyüp) ve medresesi
    const T = makeKit(D.sokullu), { K } = T, C = { WALL: K(224, 212, 188), BASE: K(196, 186, 168), TRIM: K(250, 246, 236, 1.1), GLASS: K(...G), ROOF: K(150, 152, 156) }; T.poly(D.sokullu.P, 4.6, C, { rows: [[1, 2.8]], sp: 3.4, ww: 1.2, sk: -4, roof: 'flat', par: 0.4 }); turbe(T, 6.5, 1, 7, 8, 0); for (const [u, v] of [[-3, -5.4], [-8.5, -6.4], [13, 7.6], [13, -5.6]]) T.dome(u, v, 2.3, 5.3, K(116, 126, 142), 10, 3, 0.8); kits.push(T); }
  return mergeKits(THREE, kits);
}

// ---------- kara suru kapıları ----------
export function buildSurKapilari(THREE, D, ground) {
  const kits = [];
  for (const [x, z, ux, uz, W, dep, H, hw, spring, tow] of [[-4781.4, 1042, 0.081, -0.9967, 34.5, 7, 13, 2.4, 4.4, 6.4], [-4803.4, 1931, 0.032, -0.9995, 39.5, 7, 13, 2.2, 4.2, 5.6], [-4919.8, 2616.6, 0.045, -0.999, 11.6, 6, 13, 2.2, 4.4, 0]]) {
    const y = Math.min(ground(x - 7, z), ground(x + 7, z), ground(x, z)) + 0.2, T = makeKit({ ox: x, oz: z, ux, uz, y0: y }), { K, box, band, faces, wq } = T, S = K(226, 208, 170), B = K(190, 98, 64), S2 = K(234, 216, 178), IN = K(150, 134, 104), w = W / 2, m = tow ? 5.4 : w;
    const cren = (u0, u1, v0, v1, yy) => { for (const f of faces(u0, u1, v0, v1)) { const n = Math.max(2, Math.round(f.L / 2.4)); for (let i = 0; i < n; i++) { const s = (f.L * (i + 0.2)) / n, e = (f.L * (i + 0.78)) / n; wq(f, s, e, yy, yy + 1.6, 0, S); band(f, s, e, yy, yy + 1.6, -0.6, S); } } };
    const strip = (u0, u1, v0, v1, h) => { for (const f of faces(u0, u1, v0, v1)) for (let yy = 3; yy < h - 1; yy += 3.4) wq(f, 0, f.L, yy, yy + 0.7, 0.05, B); };
    gateWall(T, -m, m, -dep / 2, dep / 2, H, hw, spring, S, IN, 10, 0); for (const f of faces(-m, m, -dep / 2, dep / 2).slice(0, 2)) { for (const yy of [H - 5, H - 2.2]) wq(f, 0, f.L, yy, yy + 0.7, 0.05, B); T.archFill(f, f.L / 2, hw + 0.7, spring, spring + 0.001, B, 0.04, 10); wq(f, f.L / 2 - 1.6, f.L / 2 + 1.6, spring + hw + 0.9, spring + hw + 2, 0.08, K(240, 234, 218)); } cren(-m, m, -dep / 2, dep / 2, H);
    if (tow) for (const s of [-1, 1]) { const a = s < 0 ? -m - tow * 1.5 : m, b = s < 0 ? -m : m + tow * 1.5; box(a, b, -6, 18, -dep / 2 - 3, dep / 2 + 1, S2, 'b'); strip(a, b, -dep / 2 - 3, dep / 2 + 1, 18); cren(a, b, -dep / 2 - 3, dep / 2 + 1, 18); const c = s < 0 ? -w : b, d = s < 0 ? a : w; if (d - c > 0.5) { box(c, d, -6, 12, -2.4, 2.4, S, 'b'); strip(c, d, -2.4, 2.4, 12); cren(c, d, -2.4, 2.4, 12); } }
    kits.push(T);
  }
  return mergeKits(THREE, kits);
}

// ---------- Topkapı'nın güneydoğusundaki üç yapı (eski Gülhane hastanesi çevresi): kiremit çatılı, iki-üç katlı ----------
export function buildGulhane(THREE, D) {
  const kits = []; for (const [id, H, rows, wall] of [['gulhane1', 11.4, [[1.4, 4.2], [6.6, 9.6]], [238, 226, 196]], ['gulhane2', 13.4, [[1.4, 4], [5.6, 8.2], [9.8, 12.2]], [234, 214, 180]], ['gulhane3', 9.6, [[1.4, 3.8], [5.6, 8.2]], [230, 222, 204]]]) { const T = makeKit(D[id]), C = pal(T.K, wall, [184, 92, 58]); T.poly(D[id].P, H, C, { R: D[id].R[0], rows, sp: 3.8, ww: 1.7, sk: -9, roof: 'hip', rise: 3.4, belts: [[5, 5.4, 0.18]] }); kits.push(T); } return mergeKits(THREE, kits);
}

// ---------- Deniz Müzesi, tarihî kayıklar salonu (2013): denize bakan camlı ağızlarıyla yan yana dizilmiş metal kaplı kutular ----------
const DM = [[2185.4, -1977.1], [2212.4, -1990.2], [2231.5, -1950.5], [2282.6, -1979.4], [2295.3, -1953.4], [2286.4, -1945.8], [2285.1, -1948.5], [2281, -1940.5], [2279.9, -1942.7], [2278.3, -1935], [2276.6, -1938.4], [2273.6, -1929.7], [2272.4, -1932.2], [2263.4, -1921.4], [2262.1, -1924.1], [2255.2, -1910.8], [2252.5, -1916.1], [2246.5, -1901.7], [2244.5, -1905.6], [2234.7, -1896.0], [2231.5, -1902.7], [2223.8, -1898.9]];
export function buildDenizMuzesi(THREE, D, ground) {
  const T = makeKit({ ox: 2235, oz: -1940, ux: 1, uz: 0, y0: 2 }), { K, poly, wq, band, quad } = T, C = { WALL: K(196, 170, 144), BASE: K(120, 116, 112), TRIM: K(214, 194, 170), GLASS: K(110, 140, 158), ROOF: K(176, 170, 162) }, W2 = K(178, 152, 128);
  poly(DM.map(([x, z]) => [x - 2235, z + 1940]), 14, C, { rows: [], sk: -5, roof: 'flat', par: 0.4, cor: 0.15, ch: 0.5, base: 0.6, minW: 999, each: (f) => { const sea = f.n[0] + f.n[1] > 0.4; if (sea && f.L > 3.4) { wq(f, 0.8, f.L - 0.8, 0.8, 11.6, 0.06, C.GLASS); const n = Math.round(f.L / 2.2); for (let i = 1; i < n; i++) wq(f, (f.L * i) / n - 0.08, (f.L * i) / n + 0.08, 0.8, 11.6, 0.1, W2); band(f, 0.3, f.L - 0.3, 11.6, 12.6, 0.7, C.TRIM); } else if (f.L > 8) { const n = Math.round(f.L / 3.4); for (let i = 0; i < n; i++) if (i % 2) wq(f, (f.L * i) / n, (f.L * (i + 1)) / n, 0.6, 14, 0.04, W2); wq(f, 2, f.L - 2, 1, 3.4, 0.07, C.GLASS); } } });
  return T.geometry(THREE);
}
