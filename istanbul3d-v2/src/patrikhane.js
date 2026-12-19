// Fener Rum Patrikhanesi — Aya Yorgi Kilisesi, elle modellenmiş: kubbesiz üç nefli bazilika (beşik kiremit çatı), batıda (girişte)
// neoklasik taş cephe: pilastrlar, kemerli kapı, yuvarlak pencere, üçgen alınlık ve haç; doğuda üç apsis; avluda küçük çan kulesi.
// Yerel eksen: u = nef boyunca apsise doğru (güneydoğu), v = yana; y = zeminden yukarı. Yer, yön ve boyut eski modelin taban alanından.
import { makeKit } from './kit.js?v=20261219a';
export const PATR = { ox: -2276.3, oz: -621.6, ux: 0.6756, uz: 0.7373, y0: 10.0 };
export function buildPatrikhane(THREE) {
  const T = makeKit(PATR), { K, quad, tri, box, prism, frustum, wq, band, winWall, faces } = T;
  const C = { STONE: K(236, 228, 208, 1.18), PLASTER: K(244, 234, 212, 1.16), TRIM: K(254, 250, 240, 1.24), PLINTH: K(200, 192, 176), TILE: K(198, 92, 58), TILE2: K(184, 80, 52), GLASS: K(54, 66, 86), DOOR: K(96, 62, 40), GOLD: K(218, 180, 84), LEAD: K(120, 138, 164) };
  const BASE = -3.5, U0 = -14, U1 = 12, VW = 9, HN = 9.6, RISE = 4.2;
  // nef: yan duvarlarda kemerli pencere sırası
  const F = faces(U0, U1, -VW, VW);
  for (const f of [F[0], F[1]]) { wq(f, 0, f.L, BASE, 0.8, 0, C.PLINTH); winWall(f, 0.8, f.L - 0.8, 0.8, HN, [[3.0, 6.9]], 3.5, 1.3, C.PLASTER, C.GLASS); wq(f, 0, 0.8, 0.8, HN, 0, C.TRIM); wq(f, f.L - 0.8, f.L, 0.8, HN, 0, C.TRIM); band(f, 0, f.L, HN - 0.4, HN + 0.1, 0.35, C.TRIM); }
  wq(F[2], 0, 2 * VW, BASE, HN, 0, C.PLASTER);                                  // doğu duvarı (apsislerin arkası)
  // beşik çatı + doğu alınlığı
  quad([U0, HN + 0.1, -VW - 0.5], [U1 + 0.4, HN + 0.1, -VW - 0.5], [U1 + 0.4, HN + RISE, 0], [U0, HN + RISE, 0], C.TILE, [0, 1, -1]);
  quad([U0, HN + 0.1, VW + 0.5], [U1 + 0.4, HN + 0.1, VW + 0.5], [U1 + 0.4, HN + RISE, 0], [U0, HN + RISE, 0], C.TILE2, [0, 1, 1]);
  tri([U1, HN, -VW], [U1, HN, VW], [U1, HN + RISE - 0.1, 0], C.PLASTER, [1, 0, 0]);
  // apsisler: ortada büyük, iki yanda küçük (çokgen, kiremit örtülü)
  const apse = (vc, r, d, h) => { const P = [[U1, vc - r], [U1 + d * 0.7, vc - r * 0.72], [U1 + d, vc], [U1 + d * 0.7, vc + r * 0.72], [U1, vc + r]]; prism(P, BASE, h, C.TILE, C.STONE);
    for (let i = 0; i + 1 < P.length; i++) tri([P[i][0], h, P[i][1]], [P[i + 1][0], h, P[i + 1][1]], [U1, h + 1.4, vc], C.TILE, [1, 1, 0]); };
  apse(0, 3.4, 3.4, 7.8); apse(-6.1, 1.9, 1.9, 6.0); apse(6.1, 1.9, 1.9, 6.0);
  // batı cephesi: nefin önünde bir kademe öne çıkan taş ön yüz
  const HF = 10.4, W0 = { o: [U0 - 1.3, VW + 0.7], d: [0, -1], n: [-1, 0], L: 2 * VW + 1.4 }, L = W0.L, c = L / 2;
  box(U0 - 1.3, U0, BASE, HF, -VW - 0.7, VW + 0.7, C.STONE, 'bw');
  wq(W0, 0, L, BASE, 0.8, 0, C.PLINTH);
  // şeritler halinde ön yüz: yan kapılar, orta kemerli kapı, üstte yuvarlak pencere
  const strip = (s0, s1, parts) => { let y = 0.8; for (const [y1, k] of parts) { wq(W0, s0, s1, y, y1, 0, k); y = y1; } };
  strip(0, c - 7.2, [[HF, C.STONE]]); strip(c + 7.2, L, [[HF, C.STONE]]);
  strip(c - 7.2, c - 5.4, [[3.6, C.DOOR], [5.2, C.STONE], [7.4, C.GLASS], [HF, C.STONE]]); strip(c + 5.4, c + 7.2, [[3.6, C.DOOR], [5.2, C.STONE], [7.4, C.GLASS], [HF, C.STONE]]);
  strip(c - 5.4, c - 1.5, [[HF, C.STONE]]); strip(c + 1.5, c + 5.4, [[HF, C.STONE]]);
  strip(c - 1.5, c + 1.5, [[4.6, C.DOOR], [6.2, C.STONE], [8.2, C.GLASS], [HF, C.STONE]]);
  for (const s of [0, c - 8.6, c - 4.4, c + 3.5, c + 7.7, L - 0.9]) band(W0, s, s + 0.9, 0.8, HF - 0.5, 0.3, C.TRIM);     // pilastrlar
  band(W0, c - 2.1, c + 2.1, 4.6, 5.0, 0.35, C.TRIM); band(W0, 0, L, HF - 0.5, HF + 0.2, 0.5, C.TRIM);
  // alınlık + haç
  const uf = U0 - 1.3, ya = HF + 0.2, apex = ya + 4.0;
  tri([uf, ya, -VW - 0.7], [uf, ya, VW + 0.7], [uf, apex, 0], C.TRIM, [-1, 0, 0]);
  tri([uf - 0.12, ya + 0.5, -VW + 1.4], [uf - 0.12, ya + 0.5, VW - 1.4], [uf - 0.12, apex - 0.9, 0], C.STONE, [-1, 0, 0]);
  tri([U0, ya, -VW - 0.7], [U0, ya, VW + 0.7], [U0, apex, 0], C.STONE, [1, 0, 0]);
  quad([uf, ya, -VW - 0.7], [U0, ya, -VW - 0.7], [U0, apex, 0], [uf, apex, 0], C.TRIM, [0, 1, -1]); quad([uf, ya, VW + 0.7], [U0, ya, VW + 0.7], [U0, apex, 0], [uf, apex, 0], C.TRIM, [0, 1, 1]);
  box(uf + 0.45, uf + 0.75, apex, apex + 2.2, -0.15, 0.15, C.GOLD); box(uf + 0.45, uf + 0.75, apex + 1.3, apex + 1.6, -0.75, 0.75, C.GOLD);
  // avludaki çan kulesi (kuzeybatı köşesi)
  { const uc = U0 - 7.5, vc = -VW - 4.5, r = 1.7, HT = 11.5;
    for (const f of faces(uc - r, uc + r, vc - r, vc + r)) { wq(f, 0, 2 * r, BASE, 7.6, 0, C.STONE); wq(f, 0, 0.6, 7.6, HT, 0, C.STONE); wq(f, 2 * r - 0.6, 2 * r, 7.6, HT, 0, C.STONE); wq(f, 0.6, 2 * r - 0.6, 7.6, 10.4, 0, C.GLASS); wq(f, 0.6, 2 * r - 0.6, 10.4, HT, 0, C.STONE); band(f, 0, 2 * r, 7.1, 7.5, 0.25, C.TRIM); band(f, 0, 2 * r, HT - 0.3, HT + 0.15, 0.35, C.TRIM); }
    frustum(uc, vc, r + 0.35, HT + 0.15, 0, HT + 3.4, C.LEAD); box(uc - 0.08, uc + 0.08, HT + 3.2, HT + 4.6, vc - 0.08, vc + 0.08, C.GOLD); }
  return T.geometry(THREE);
}
