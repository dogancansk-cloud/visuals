// Kız Kulesi — elle modellenmiş: kayalık adacık ve rıhtım, iki katlı beyaz gövde (kurşun çatı), kare kule, ahşap balkon,
// üst kat, soğan biçimli kurşun külah ve bayrak direği. Yerel eksen: u doğu-batı, v kuzey-güney; y deniz seviyesinden.
import { makeKit } from './kit.js?v=20261220a';
export const KIZ = { ox: 2108, oz: 265, ux: 0.9553, uz: 0.2955, y0: 0 };
export function buildKizKulesi(THREE) {
  const T = makeKit(KIZ), { K, box, frustum, hip, prism, wq, band, winWall, faces, quad } = T;
  const C = { WHITE: K(246, 242, 232, 1.22), STONE: K(206, 196, 176), QUAY: K(222, 214, 196), ROCK: K(150, 142, 128), LEAD: K(142, 154, 168), WOOD: K(128, 88, 58), GLASS: K(52, 64, 82), DOOR: K(84, 60, 46), RED: K(214, 38, 38), POLE: K(236, 236, 236) };
  const ell = (ru, rv, n, ph = 0) => { const P = []; for (let i = 0; i < n; i++) { const a = ph + 2 * Math.PI * i / n; P.push([ru * Math.cos(a), rv * Math.sin(a)]); } return P; };
  prism(ell(25, 18, 10, 0.2), -3, 0.5, C.ROCK);                              // kayalık
  prism(ell(21, 14.5, 8, Math.PI / 8), -3, 1.3, C.QUAY, C.STONE);            // rıhtım
  box(18, 34, -3, 0.9, -1.6, 1.6, C.QUAY);                                    // iskele
  // gövde: iki katlı, beyaz
  const B = [-10, 8, -6.5, 6.5], HB = 9.0;
  for (const f of faces(...B)) { wq(f, 0, f.L, 1.3, 2.1, 0, C.STONE); winWall(f, 0, f.L, 2.1, HB, [[2.9, 4.7], [6.0, 7.9]], 3.1, 1.2, C.WHITE, C.GLASS); band(f, 0, f.L, HB - 0.25, HB + 0.2, 0.45, C.WHITE); }
  hip(B[0] - 0.5, B[1] + 0.5, B[2] - 0.5, B[3] + 0.5, HB + 0.2, 2.4, C.LEAD);
  box(8, 13, 1.3, 5.2, -4, 4, C.WHITE); hip(7.6, 13.4, -4.4, 4.4, 5.2, 1.5, C.LEAD);          // doğudaki alçak ek
  wq(faces(8, 13, -4, 4)[2], 3, 5, 1.3, 3.9, 0.06, C.DOOR);
  // kule
  const uc = -3, r = 3.3, HT = 18.2;
  for (const f of faces(uc - r, uc + r, -r, r)) { winWall(f, 0, 2 * r, HB, HT, [[12.2, 13.9], [15.2, 16.8]], 6.6, 1.1, C.WHITE, C.GLASS); wq(f, 0, 2 * r, 1.3, HB, 0, C.WHITE); }
  box(uc - r - 1.5, uc + r + 1.5, HT, HT + 0.35, -r - 1.5, r + 1.5, C.WOOD, '');                 // balkon döşemesi
  for (const f of faces(uc - r - 1.4, uc + r + 1.4, -r - 1.4, r + 1.4)) { wq(f, 0, f.L, HT + 0.35, HT + 1.35, 0, C.WOOD); wq({ ...f, n: [-f.n[0], -f.n[1]] }, 0, f.L, HT + 0.35, HT + 1.35, 0.12, C.WOOD); }
  const r2 = 2.7, H2 = HT + 4.0;
  for (const f of faces(uc - r2, uc + r2, -r2, r2)) { winWall(f, 0, 2 * r2, HT + 0.35, H2, [[HT + 1.2, HT + 3.2]], 2.7, 1.0, C.WHITE, C.GLASS); band(f, 0, 2 * r2, H2 - 0.2, H2 + 0.3, 0.6, C.WHITE); }
  frustum(uc, 0, r2 + 0.7, H2 + 0.3, r2 - 0.3, H2 + 2.0, C.LEAD); frustum(uc, 0, r2 - 0.3, H2 + 2.0, 0.9, H2 + 4.4, C.LEAD); frustum(uc, 0, 0.9, H2 + 4.4, 0.18, H2 + 6.6, C.LEAD);
  box(uc - 0.09, uc + 0.09, H2 + 6.6, H2 + 13.5, -0.09, 0.09, C.POLE);
  for (const n of [[0, 0, 1], [0, 0, -1]]) quad([uc + 0.09, H2 + 11.2, 0], [uc + 3.6, H2 + 11.2, 0], [uc + 3.6, H2 + 13.4, 0], [uc + 0.09, H2 + 13.4, 0], C.RED, n);
  return T.geometry(THREE);
}
