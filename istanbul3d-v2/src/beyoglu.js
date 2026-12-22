// Beyoğlu'nda elle modellenen yapılar (19 Aralık notları): Galatasaray Lisesi + İstiklal kapısı, Odakule, Pera Palas,
// Osmanlı Bankası (SALT Galata), İngiliz Konsolosluğu (Pera House), Alman Konsolosluğu, Galata Mevlevihanesi, Taksim Maksemi ve su haznesi.
// Yer, yön ve ölçüler verideki bina taban alanlarından (en küçük çevreleyen dikdörtgen); cepheler sadeleştirilmiş. Veri düzeltmesi: tools/beyoglu_lm_patch.py
import { makeKit, mergeKits } from './kit.js?v=20261222b';
export const BEY1 = { ox: -150, oz: -1000 }, BEY2 = { ox: -440, oz: -450 }, BEY3 = { ox: 700, oz: -1510 };
const GLASS = [54, 66, 86];

function lise() {                                  // u = İstiklal'den içeri (güneydoğu); ön cephe -u; avlu İstiklal'e açık U
  const T = makeKit({ ox: -18.9, oz: -1023.0, ux: 0.7102, uz: 0.704, y0: 66.2 }), { K, box, wq, band, pediment, block, archFill, faces } = T;
  const C = { WALL: K(240, 218, 166, 1.08), BASE: K(214, 204, 184), TRIM: K(252, 248, 238, 1.18), GLASS: K(...GLASS), ROOF: K(134, 144, 158), STEP: K(228, 224, 214), IRON: K(40, 44, 50), STONE: K(226, 220, 206) };
  const H = 17.5, R3 = [[1.8, 5.0], [6.8, 10.2], [12.0, 15.4]], o = { rows: R3, sp: 3.9, ww: 1.7, sk: -9 };
  block(-45, -19, 23.7, 44.9, H, C, { ...o, draw: [0, 1, 3] }); block(-45, -19, -31.7, -8, H, C, { ...o, draw: [0, 1, 3] });      // İstiklal'e uzanan iki kanat
  block(-19, 5, -31.7, 44.9, H, C, { ...o, draw: [0, 1, 2, 3] });                                                                   // orta gövde
  // orta giriş: öne taşan bölüm, sütunlar, alınlık
  const vc = 7.85; box(-22.5, -19, -9, H + 1.5, vc - 6.5, vc + 6.5, C.WALL, 'be'); wq({ o: [-22.5, vc - 6.5], d: [0, 1], n: [-1, 0] }, 4.6, 8.4, 0.8, 5.2, 0.06, C.GLASS);
  box(-26, -22.5, -9, 1.2, vc - 6, vc + 6, C.STEP, 'be'); for (const dv of [-4.6, -1.6, 1.6, 4.6]) box(-25.2, -24.4, 1.2, 12.8, vc + dv - 0.4, vc + dv + 0.4, C.TRIM, 'bt');
  box(-25.8, -22.5, 12.8, 14.2, vc - 5.8, vc + 5.8, C.TRIM, ''); pediment({ o: [-25.8, vc - 5.8], d: [0, 1], n: [-1, 0] }, 0, 11.6, 14.2, 2.8, 3.3, C.TRIM, C.ROOF);
  // arka yapılar (yatakhane / derslik blokları), daha alçak
  const Ca = { ...C, WALL: K(232, 214, 176) };
  block(5, 45, 18, 44.9, 13.5, Ca, { rows: [[1.8, 5.0], [7.2, 10.6]], sp: 4.2, sk: -9, draw: [0, 1, 2] }); block(5, 45, -31.7, -5, 13.5, Ca, { rows: [[1.8, 5.0], [7.2, 10.6]], sp: 4.2, sk: -9, draw: [0, 1, 2] });
  block(35, 45, -49.8, -31.7, 10, Ca, { rows: [[1.8, 5.0], [6.4, 8.8]], sp: 4.2, sk: -9, draw: [1, 2, 3] });
  // İstiklal kapısı (u = -136): iki taş ayak arasında kemerli demir kapı, üstte saçaklık; iki yanda parmaklıklı bahçe duvarı
  const GU = -136, y = 3.6, f1 = { o: [GU, vc - 7], d: [0, 1], n: [-1, 0] }, f2 = { o: [GU + 2.4, vc + 7], d: [0, -1], n: [1, 0] };
  for (const f of [f1, f2]) { wq(f, 0, 4.2, -4, y + 8.2, 0, C.STONE); wq(f, 9.8, 14, -4, y + 8.2, 0, C.STONE); archFill(f, 7, 2.8, y + 2.6, y + 8.2, C.STONE, 0, 8); wq(f, 4.2, 9.8, y - 0.2, y + 2.6, 0.5 * (f === f1 ? -1 : -1), C.IRON); }
  wq({ o: [GU, vc - 7], d: [1, 0], n: [0, -1] }, 0, 2.4, -4, y + 8.2, 0, C.STONE); wq({ o: [GU + 2.4, vc + 7], d: [-1, 0], n: [0, 1] }, 0, 2.4, -4, y + 8.2, 0, C.STONE);
  box(GU - 0.4, GU + 2.8, y + 8.2, y + 9.4, vc - 7.5, vc + 7.5, C.TRIM, '');
  for (const [a, b] of [[vc - 50, vc - 7], [vc + 7, vc + 50]]) { box(GU + 0.8, GU + 1.6, -4, y + 1.1, a, b, C.STONE, 'b'); box(GU + 1.1, GU + 1.3, y + 1.1, y + 3.2, a, b, C.IRON, 'b'); }
  return T;
}
function odakule() {                               // kule: u 6…27.4, v ±8.2; alçak kol: u -27.4…6
  const T = makeKit({ ox: -282.2, oz: -894.0, ux: 0.9351, uz: 0.3543, y0: 71.0 }), { K, quad, box, wq, block, faces } = T;
  const C = { ALU: K(188, 194, 202), GLASS: K(78, 100, 132), DARK: K(70, 78, 92), WALL: K(206, 206, 204), BASE: K(170, 170, 172), TRIM: K(224, 226, 230), ROOF: K(118, 124, 134) };
  const H = 78, NF = 21, fh = (H - 6) / NF;
  for (const f of faces(6, 27.4, -8.2, 8.3)) {
    wq(f, 0, f.L, -6, 0.4, 0, C.BASE); wq(f, 0, f.L, 0.4, 5.2, 0, C.GLASS); wq(f, 0, f.L, 5.2, 6, 0, C.ALU);
    for (let i = 0; i < NF; i++) { const y = 6 + i * fh; wq(f, 0.7, f.L - 0.7, y, y + fh * 0.62, 0, C.GLASS); wq(f, 0.7, f.L - 0.7, y + fh * 0.62, y + fh, 0, C.ALU); }
    wq(f, 0, 0.7, 6, H, 0, C.ALU); wq(f, f.L - 0.7, f.L, 6, H, 0, C.ALU);
  }
  quad([6, H, -8.2], [27.4, H, -8.2], [27.4, H, 8.3], [6, H, 8.3], C.ROOF, [0, 1, 0]); box(10, 23, H, H + 3.2, -4.5, 4.5, C.DARK, 'b');
  block(-27.4, 6, -2.7, 8.3, 11.5, C, { rows: [[0.6, 4.4], [6.2, 9.8]], sp: 3.4, ww: 2.6, roof: 'flat', pil: 0, draw: [0, 1, 3] });
  return T;
}
function peraPalas() {                             // 25,9 x 44,5 m; altı kat + çatı katı
  const T = makeKit({ ox: -464.7, oz: -834.0, ux: 0.8526, uz: 0.5225, y0: 49.5 }), { K, box, wq, band, block, faces } = T;
  const C = { WALL: K(244, 236, 216, 1.12), BASE: K(210, 202, 186), TRIM: K(254, 250, 240, 1.2), GLASS: K(...GLASS), ROOF: K(96, 104, 120), ROOF2: K(128, 134, 146) };
  const H = 24.5; block(-12.9, 12.9, -22.2, 22.2, H, C, { rows: [[1.2, 4.8], [6.6, 9.4], [10.8, 13.6], [15.0, 17.8], [19.2, 22.0], [23.0, 24.0]], sp: 3.3, ww: 1.5, roof: 'mansard', rise: 3.6, sk: -8 });
  for (const f of faces(-12.9, 12.9, -22.2, 22.2)) { wq(f, 0.6, f.L - 0.6, 5.5, 5.95, 0.08, C.TRIM); wq(f, 0.6, f.L - 0.6, 18.3, 18.7, 0.08, C.TRIM); band(f, f.L / 2 - 4, f.L / 2 + 4, 0.8, 5.5, 0.3, C.BASE); }
  return T;
}
function osmanliBankasi() {                        // Bankalar Caddesi'nde iki bitişik blok tek cephe: 57,5 x 28,5 m; cadde cephesi -v (kuzey), arka cephe Haliç'e bakar
  const T = makeKit({ ox: -478.9, oz: -39.5, ux: 0.913, uz: 0.407, y0: 24.8 }), { K, box, hip, wq, band, block, archPane, faces } = T;
  const C = { WALL: K(226, 218, 202), BASE: K(196, 188, 172), TRIM: K(244, 240, 230, 1.12), GLASS: K(...GLASS), ROOF: K(128, 136, 148), SKY: K(120, 160, 180) };
  const H = 19.5, HU = 28.8, HV = 14.2;
  block(-HU, HU, -HV, HV, H, C, { rows: [[6.6, 9.6], [11.2, 14.2], [15.6, 18.4]], sp: 3.6, ww: 1.6, roof: 'hip', rise: 1.2, sk: -9, base: 5.6 });
  for (const f of faces(-HU, HU, -HV, HV)) { const n = Math.round(f.L / 3.6); for (let i = 0; i < n; i++) archPane(f, (f.L * (i + 0.5)) / n, 1.1, 0.9, 3.6, C.GLASS, 0.07, 6); wq(f, 0, f.L, 5.2, 5.75, 0.1, C.TRIM); }
  wq({ o: [-HU, HV], d: [1, 0], n: [0, 1] }, 0, 2 * HU, -9, 0, 0.02, C.BASE);
  box(-8, 8, H + 1.5, H + 2.1, -6, 6, C.TRIM, 'b'); hip(-7.6, 7.6, -5.6, 5.6, H + 2.1, 2.2, C.SKY);      // cam tavanlı orta avlu
  return T;
}
function peraHouse() {                             // İngiliz Konsolosluğu: 49,3 x 36,7 m İtalyan Rönesans sarayı, ortada cam örtülü avlu
  const T = makeKit({ ox: -272.9, oz: -1195.3, ux: 0.4772, uz: 0.8788, y0: 63.5 }), { K, box, hip, wq, block, faces } = T;
  const C = { WALL: K(238, 226, 196, 1.08), BASE: K(206, 196, 174), TRIM: K(250, 246, 234, 1.16), GLASS: K(...GLASS), ROOF: K(132, 140, 152), SKY: K(120, 160, 180) };
  const H = 18.5; block(-24.5, 24.5, -18.3, 18.3, H, C, { rows: [[2.2, 5.6], [7.8, 11.4], [13.4, 16.6]], sp: 4.4, ww: 1.8, roof: 'hip', rise: 1.3, sk: -7, base: 1.2, cor: 0.9 });
  for (const f of faces(-24.5, 24.5, -18.3, 18.3)) { wq(f, 0.6, f.L - 0.6, 6.5, 6.95, 0.1, C.TRIM); wq(f, 0.6, f.L - 0.6, 12.2, 12.6, 0.1, C.TRIM); }
  box(-9, 9, H + 1.5, H + 2.0, -6.5, 6.5, C.TRIM, 'b'); hip(-8.6, 8.6, -6.1, 6.1, H + 2.0, 2.4, C.SKY);
  return T;
}
function almanKonsoloslugu() {                     // 102 m'lik uzun gövde (Boğaz tarafı -u) + iki uçta arkaya uzanan kanat
  const T = makeKit({ ox: 939.3, oz: -1539.8, ux: -0.9045, uz: 0.4266, y0: 65.0 }), { K, wq, block, faces } = T;
  const C = { WALL: K(232, 214, 178, 1.06), BASE: K(204, 192, 168), TRIM: K(248, 242, 226, 1.14), GLASS: K(...GLASS), ROOF: K(130, 138, 150) };
  const H = 19.5, o = { rows: [[2.0, 5.4], [7.4, 10.8], [12.6, 15.8], [16.8, 18.6]], sp: 4.0, ww: 1.7, sk: -9, base: 1.2 };
  block(-31.3, -17.4, -51.2, 49.2, H, C, { ...o, draw: [0, 1, 2, 3] });
  block(-17.4, 31.2, -51, -29, H, C, { ...o, draw: [0, 1, 2] }); block(-17.4, 31.3, 28.7, 50, H, C, { ...o, draw: [0, 1, 2] });
  block(-17.4, 12.3, -36.4, -29, H - 5, C, { ...o, rows: [[2.0, 5.4], [7.4, 10.8]], draw: [0, 2] }); block(-17.4, 12, 28.7, 35.3, H - 5, C, { ...o, rows: [[2.0, 5.4], [7.4, 10.8]], draw: [1, 2] });
  for (const f of [faces(-31.3, -17.4, -51.2, 49.2)[3]]) { wq(f, 0.6, f.L - 0.6, 6.3, 6.7, 0.1, C.TRIM); wq(f, 0.6, f.L - 0.6, 11.6, 12.0, 0.1, C.TRIM); }
  return T;
}
function mevlevihane() {                           // semahane: iki katlı ahşap görünümlü yapı, geniş saçaklı kiremit çatı
  const T = makeKit({ ox: -326.6, oz: -499.2, ux: 0.9382, uz: 0.3461, y0: 65.0 }), { K, box, hip, wq, winWall, faces } = T;
  const C = { WALL: K(240, 232, 214, 1.1), BASE: K(206, 198, 182), TRIM: K(150, 112, 78), GLASS: K(...GLASS), TILE: K(178, 86, 58), DOOR: K(96, 66, 44), STONE: K(224, 216, 200) };
  const HU = 10.1, HV = 14.6, H = 9.6;
  for (const f of faces(-HU, HU, -HV, HV)) { wq(f, 0, f.L, -5, 0.9, 0, C.BASE); winWall(f, 0, f.L, 0.9, H, [[2.0, 4.2], [5.8, 8.2]], 2.9, 1.3, C.WALL, C.GLASS); wq(f, 0, f.L, 4.8, 5.1, 0.07, C.TRIM); }
  box(-HU - 1.5, HU + 1.5, H, H + 0.3, -HV - 1.5, HV + 1.5, C.TRIM, ''); hip(-HU - 1.5, HU + 1.5, -HV - 1.5, HV + 1.5, H + 0.3, 3.4, C.TILE);
  box(-2.4, 2.4, -5, 0.9, HV, HV + 2.6, C.STONE, 'bn'); box(-2.6, 2.6, 4.4, 4.7, HV, HV + 2.8, C.TRIM, ''); for (const du of [-2.2, 2.2]) box(du - 0.15, du + 0.15, 0.9, 4.4, HV + 2.3, HV + 2.6, C.TRIM, 'bt');
  box(-1, 1, 0.9, 3.6, HV, HV + 0.08, C.DOOR, 'bn');
  return T;
}
function maksem() {                                // u = güneye; meydan -v tarafında (doğu). Kuzeyde uzun su haznesi, güney ucunda sekizgen maksem
  const T = makeKit({ ox: 454.7, oz: -1482.5, ux: -0.0654, uz: 0.9979, y0: 76.0 }), { K, tri, quad, box, wq, archPane, cyl, faces } = T;
  const C = { STONE: K(232, 220, 196, 1.06), BASE: K(204, 194, 172), TRIM: K(248, 244, 232, 1.14), NICHE: K(96, 104, 112), LEAD: K(124, 138, 160), GOLD: K(220, 176, 60) };
  const U0 = -47.3, U1 = 31, HV = 9, H = 7.6;
  for (const f of faces(U0, U1, -HV, HV)) { wq(f, 0, f.L, -4, H, 0, C.STONE); wq(f, 0, f.L, H - 0.9, H - 0.4, 0.12, C.TRIM); if (f.L > 30) { const n = Math.round(f.L / 6.5); for (let i = 0; i < n; i++) archPane(f, (f.L * (i + 0.5)) / n, 1.5, 0.6, 3.6, C.NICHE, 0.08, 6, 1); } }
  quad([U0, H, -HV], [U1, H, -HV], [U1, H, HV], [U0, H, HV], C.BASE, [0, 1, 0]);
  const cu = 39.4, R = 8.4, HM = 9.2; cyl(cu, 0, R, -4, HM, C.STONE, 8); cyl(cu, 0, R + 0.4, HM, HM + 0.6, C.TRIM, 8, C.TRIM);
  for (let i = 0; i < 8; i++) { const a = (2 * Math.PI * i) / 8, b = (2 * Math.PI * (i + 1)) / 8, m = (a + b) / 2; tri([cu, HM + 5.6, 0], [cu + (R + 0.4) * Math.cos(a), HM + 0.6, (R + 0.4) * Math.sin(a)], [cu + (R + 0.4) * Math.cos(b), HM + 0.6, (R + 0.4) * Math.sin(b)], C.LEAD, [Math.cos(m), 1, Math.sin(m)]); }
  box(cu - 0.15, cu + 0.15, HM + 5.6, HM + 7, -0.15, 0.15, C.GOLD, 'b');
  return T;
}
export const buildBeyoglu1 = (THREE) => mergeKits(THREE, [lise(), odakule(), peraHouse()]);
export const buildBeyoglu2 = (THREE) => mergeKits(THREE, [peraPalas(), osmanliBankasi(), mevlevihane()]);
export const buildBeyoglu3 = (THREE) => mergeKits(THREE, [almanKonsoloslugu(), maksem()]);
