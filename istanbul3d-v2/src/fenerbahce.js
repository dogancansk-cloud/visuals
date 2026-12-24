// Fenerbahçe Şükrü Saracoğlu Stadyumu (Kadıköy) — elle modellenmiş: köşeleri yuvarlatılmış dikdörtgen gövde, lacivert cam + sarı ayaklı
// dış cephe, iki kademeli sarı-lacivert tribün, ortası açık açık renk çatı, çizgili çim saha.
// Taban alanı veriden: 201 x 164 m, uzun eksen (0.4305, 0.9026). Yerel eksen: u = uzun eksen, v = kısa eksen, y = saha kotundan yukarı.
// Veri düzeltmesi: tools/notes2_patch.py (düz kutu çıkarıldı)
import { makeKit } from './kit.js?v=20261224e';
export const FB = { ox: 4869.4, oz: 3966.3, ux: 0.4305, uz: 0.9026, y0: 2.6 };
export function buildFenerbahce(THREE) {
  const T = makeKit(FB), { K, quad, tri, winWall } = T, NS = 72;
  const C = { PIER: K(250, 206, 48, 1.1), ROOF: K(232, 236, 244, 1.1), EDGE: K(30, 46, 110), UNDER: K(120, 126, 140), GLASS: K(26, 40, 92), CONC: K(178, 178, 182), NAVY: K(26, 44, 122), YELLOW: K(252, 210, 46, 1.08), DARK: K(40, 46, 70),
    APRON: K(70, 132, 74), G1: K(62, 156, 66), G2: K(84, 178, 82), LINE: K(240, 240, 236) };
  const ring = (a, b, n, y) => { const P = []; for (let i = 0; i < NS; i++) { const t = 2 * Math.PI * (i + 0.5) / NS, c = Math.cos(t), s = Math.sin(t); P.push([a * Math.sign(c) * Math.abs(c) ** (2 / n), y, b * Math.sign(s) * Math.abs(s) ** (2 / n)]); } return P; };
  const strip = (A, B, kf, hint) => { for (let i = 0; i < NS; i++) { const j = (i + 1) % NS; quad(A[i], A[j], B[j], B[i], typeof kf === 'function' ? kf(i) : kf, typeof hint === 'function' ? hint(A[i], A[j]) : hint); } };
  const UP = [0, 1, 0], DOWN = [0, -1, 0], IN = (a, b) => [-(a[0] + b[0]), 0, -(a[2] + b[2])], OUT = (a, b) => [a[0] + b[0], 0, a[2] + b[2]];
  // dış cephe: sarı ayaklar arasında lacivert cam; üstte lacivert kuşak
  const A0 = 100, B0 = 81.5, NX = 5, W = ring(A0, B0, NX, 0), HW = 29;
  for (let i = 0; i < NS; i++) {
    const a = W[i], b = W[(i + 1) % NS], L = Math.hypot(b[0] - a[0], b[2] - a[2]), d = [(b[0] - a[0]) / L, (b[2] - a[2]) / L], n = [d[1], -d[0]], out = n[0] * (a[0] + b[0]) + n[1] * (a[2] + b[2]) > 0 ? n : [-n[0], -n[1]], nb = Math.max(1, Math.round(L / 4.6));
    winWall({ o: [a[0], a[2]], d, n: out }, 0, L, -4, HW - 3.2, [[1.8, HW - 4.4]], L / nb, (L / nb) * 0.62, C.PIER, C.GLASS);
  }
  strip(ring(A0, B0, NX, HW - 3.2), ring(A0, B0, NX, HW), C.EDGE, OUT);
  // çatı: dış kenar → tepe → iç kenar (ortası açık); altı koyu, kenarı lacivert
  const RO = ring(A0 + 2.5, B0 + 2.5, NX, HW + 0.6), RC = ring(86, 67.5, NX, HW + 5.6), RI = ring(63, 44, 4.2, HW + 3.4);
  strip(RO, RC, C.ROOF, UP); strip(RC, RI, C.ROOF, UP);
  const lower = (R, dy) => R.map((p) => [p[0], p[1] - dy, p[2]]);
  strip(lower(RO, 0.6), lower(RC, 0.6), C.UNDER, DOWN); strip(lower(RC, 0.6), lower(RI, 0.6), C.UNDER, DOWN);
  strip(RI, lower(RI, 0.6), C.EDGE, IN); strip(ring(A0, B0, NX, HW), RO, C.EDGE, UP); strip(RO, lower(RO, 0.6), C.EDGE, OUT);
  // tribünler: bölüm bölüm sarı-lacivert
  const sect = (i) => Math.floor(i / 3) % 2;
  const U1 = ring(93, 74.5, NX, 26), U0 = ring(72, 53, 4.4, 12.4), L1 = ring(70.5, 51.5, 4.4, 10.2), L0 = ring(60.5, 41, 4.2, 1.5);
  strip(ring(A0, B0, NX, HW), U1, C.CONC, UP);
  strip(U1, U0, (i) => (sect(i) ? C.YELLOW : C.NAVY), UP);
  strip(U0, ring(72, 53, 4.4, 10.2), C.DARK, IN); strip(ring(72, 53, 4.4, 10.2), L1, C.CONC, UP);
  strip(L1, L0, (i) => (sect(i) ? C.NAVY : C.YELLOW), UP);
  strip(L0, lower(L0, 0.4), C.YELLOW, IN);
  // saha
  const AP = ring(60.5, 41, 4.2, 1.1); for (let i = 1; i + 1 < NS; i++) tri(AP[0], AP[i], AP[i + 1], C.APRON, UP);
  const PL = 52.5, PW = 34, yp = 1.35, NST = 14;
  for (let i = 0; i < NST; i++) { const u0 = -PL + 2 * PL * i / NST, u1 = -PL + 2 * PL * (i + 1) / NST; quad([u0, yp, -PW], [u1, yp, -PW], [u1, yp, PW], [u0, yp, PW], i % 2 ? C.G1 : C.G2, UP); }
  const yl = yp + 0.25, lw = 0.45;
  for (const v of [-PW, PW - lw]) quad([-PL, yl, v], [PL, yl, v], [PL, yl, v + lw], [-PL, yl, v + lw], C.LINE, UP);
  for (const u of [-PL, -lw / 2, PL - lw]) quad([u, yl, -PW], [u + lw, yl, -PW], [u + lw, yl, PW], [u, yl, PW], C.LINE, UP);
  return T.geometry(THREE);
}
