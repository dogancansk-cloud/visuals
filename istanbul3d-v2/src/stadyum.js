// Beşiktaş Stadyumu (Dolmabahçe) — elle modellenmiş: beyaz sütunlu dış cephe, iki kademeli siyah-beyaz tribün,
// ortası açık beyaz çatı örtüsü, çizgili çim saha. Taban alanı veriden: uzun eksen 52° dönük, 213 x 161 m.
// Yerel eksen: u = uzun eksen, v = kısa eksen, y = saha kotundan yukarı. Veri düzeltmesi: tools/stadyum_patch.py
import { makeKit } from './kit.js?v=20261219a';
export const STAD = { ox: 1295.1, oz: -1762.9, ux: 0.6157, uz: 0.788, y0: 6.0 };
export function buildStadyum(THREE) {
  const T = makeKit(STAD), { K, quad, tri, winWall } = T, NS = 72;
  const C = { WHITE: K(244, 244, 240, 1.15), ROOF: K(238, 240, 244, 1.12), UNDER: K(150, 154, 162), GLASS: K(50, 60, 76), CONC: K(176, 176, 178), BLACK: K(48, 48, 56), SEATW: K(230, 230, 234), DARK: K(64, 64, 70),
    APRON: K(70, 132, 74), G1: K(62, 156, 66), G2: K(84, 178, 82), LINE: K(240, 240, 236) };
  // süper elips halka: a, b yarı eksenler, n köşelerin dolgunluğu, y yükseklik → NS nokta [u, y, v]
  const ring = (a, b, n, y) => { const P = []; for (let i = 0; i < NS; i++) { const t = 2 * Math.PI * (i + 0.5) / NS, c = Math.cos(t), s = Math.sin(t); P.push([a * Math.sign(c) * Math.abs(c) ** (2 / n), y, b * Math.sign(s) * Math.abs(s) ** (2 / n)]); } return P; };
  const strip = (A, B, kf, hint) => { for (let i = 0; i < NS; i++) { const j = (i + 1) % NS; quad(A[i], A[j], B[j], B[i], typeof kf === 'function' ? kf(i) : kf, typeof hint === 'function' ? hint(A[i], A[j]) : hint); } };
  const UP = [0, 1, 0], DOWN = [0, -1, 0], IN = (a, b) => [-(a[0] + b[0]), 0, -(a[2] + b[2])];
  // dış cephe: beyaz ayaklar arasında yüksek koyu açıklıklar
  const W = ring(107, 81, 2.7, 0), HW = 27;
  for (let i = 0; i < NS; i++) {
    const a = W[i], b = W[(i + 1) % NS], L = Math.hypot(b[0] - a[0], b[2] - a[2]), d = [(b[0] - a[0]) / L, (b[2] - a[2]) / L], n = [d[1], -d[0]], out = n[0] * (a[0] + b[0]) + n[1] * (a[2] + b[2]) > 0 ? n : [-n[0], -n[1]];
    winWall({ o: [a[0], a[2]], d, n: out }, 0, L, -6, HW, [[2.6, 22.4]], L / Math.max(1, Math.round(L / 4.4)), L / Math.max(1, Math.round(L / 4.4)) * 0.58, C.WHITE, C.GLASS);
  }
  // çatı örtüsü: dış kenar → tepe halkası → iç kenar (ortası açık); altı koyu
  const RO = ring(109.5, 83.5, 2.7, HW + 0.6), RC = ring(92, 66, 2.9, HW + 6.2), RI = ring(65, 43.5, 3.4, HW + 3.6);
  strip(RO, RC, C.ROOF, UP); strip(RC, RI, C.ROOF, UP);
  const lower = (R, dy) => R.map((p) => [p[0], p[1] - dy, p[2]]);
  strip(lower(RO, 0.5), lower(RC, 0.5), C.UNDER, DOWN); strip(lower(RC, 0.5), lower(RI, 0.5), C.UNDER, DOWN);
  strip(RI, lower(RI, 0.5), C.WHITE, IN); strip(ring(107, 81, 2.7, HW), RO, C.WHITE, UP);
  // tribünler
  const sect = (i) => Math.floor(i / 3) % 2;
  const U1 = ring(99, 73, 2.7, 25), U0 = ring(76, 52, 3.0, 11.6), L1 = ring(74.5, 50.5, 3.05, 9.6), L0 = ring(61.5, 40.5, 4, 1.5);
  strip(ring(107, 81, 2.7, HW), U1, C.CONC, UP);
  strip(U1, U0, (i) => (sect(i) ? C.SEATW : C.BLACK), UP);
  strip(U0, ring(76, 52, 3.0, 9.6), C.DARK, IN); strip(ring(76, 52, 3.0, 9.6), L1, C.CONC, UP);
  strip(L1, L0, (i) => (sect(i) ? C.BLACK : C.SEATW), UP);
  strip(L0, lower(L0, 0.4), C.WHITE, IN);
  // saha: çevre şeridi + çizgili çim
  const AP = ring(61.5, 40.5, 4, 1.1); for (let i = 1; i + 1 < NS; i++) tri(AP[0], AP[i], AP[i + 1], C.APRON, UP);
  const PL = 52.5, PW = 34, yp = 1.35, NST = 14;
  for (let i = 0; i < NST; i++) { const u0 = -PL + 2 * PL * i / NST, u1 = -PL + 2 * PL * (i + 1) / NST; quad([u0, yp, -PW], [u1, yp, -PW], [u1, yp, PW], [u0, yp, PW], i % 2 ? C.G1 : C.G2, UP); }
  const yl = yp + 0.25, lw = 0.45;
  for (const v of [-PW, PW - lw]) quad([-PL, yl, v], [PL, yl, v], [PL, yl, v + lw], [-PL, yl, v + lw], C.LINE, UP);
  for (const u of [-PL, -lw / 2, PL - lw]) quad([u, yl, -PW], [u + lw, yl, -PW], [u + lw, yl, PW], [u, yl, PW], C.LINE, UP);
  return T.geometry(THREE);
}
