// Haliç Metro Köprüsü (2014): eksen, uçlar ve istasyon ölçüsü OSM taban çizgisinden (917 m; istasyon 188 × 25 m), tabliye denizden 13 m, kuleler 65 m.
// Ana açıklık 180 m, yan açıklıklar 90 m; her kulede iki yanda dokuzar çift halat. Güneyde açılır kapanır 120 m'lik kol, iki uçta tünel ağzı.
import { makeKit } from '../../istanbul3d-v2/src/kit.js';
import { usta } from '../../istanbul3d-v2/src/usta.js';
export function halicMetro() {
  const ox = -766, oz = -278.5, L = 917.5, F = { ox, oz, ux: -0.5913, uz: 0.8065, y0: 0 }, T = makeKit(F), U = usta(T, 4), { K, quad, box } = T, Y = 13.4, D = 3.4, P1 = 355, P2 = 535;
  const S = K(222, 224, 224), S2 = K(196, 199, 201), ALT = K(150, 154, 158), YOL = K(120, 120, 122), RAY = K(176, 178, 182), PER = K(206, 202, 194), KOR = K(150, 158, 164), CAM = K(150, 172, 184), CATI = K(238, 239, 238), BET = K(176, 172, 164), KARA = K(24, 24, 27), HAL = K(236, 238, 238);
  const cubuk = (p, q, r, k) => { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], m = Math.hypot(...d), a = d.map((x) => x / m); let s = [a[2], 0, -a[0]]; const w = Math.hypot(...s) || 1; s = s.map((x) => (x / w) * r); const t = [a[1] * s[2] - a[2] * s[1], a[2] * s[0] - a[0] * s[2], a[0] * s[1] - a[1] * s[0]]; for (let i = 0; i < 3; i++) { const g = (j) => { const c = Math.cos((2 * Math.PI * j) / 3), e = Math.sin((2 * Math.PI * j) / 3); return [s[0] * c + t[0] * e, s[1] * c + t[1] * e, s[2] * c + t[2] * e]; }, o = g(i), n = g(i + 1); quad([p[0] + o[0], p[1] + o[1], p[2] + o[2]], [q[0] + o[0], q[1] + o[1], q[2] + o[2]], [q[0] + n[0], q[1] + n[1], q[2] + n[2]], [p[0] + n[0], p[1] + n[1], p[2] + n[2]], k, [o[0] + n[0], o[1] + n[1], o[2] + n[2]]); } };
  const tabliye = (a, b, W) => {              // kutu kesit + ray yatağı + iki hat
    const B = W * 0.62; quad([a, Y, -W], [b, Y, -W], [b, Y, W], [a, Y, W], YOL, [0, 1, 0]); quad([a, Y - D, -B], [b, Y - D, -B], [b, Y - D, B], [a, Y - D, B], ALT, [0, -1, 0]);
    for (const g of [-1, 1]) { quad([a, Y, g * W], [b, Y, g * W], [b, Y - 1.1, g * W], [a, Y - 1.1, g * W], S, [0, 0, g]); quad([a, Y - 1.1, g * W], [b, Y - 1.1, g * W], [b, Y - D, g * B], [a, Y - D, g * B], S2, [0, -1, g]); for (const r of [1.38, 2.82]) box(a, b, Y, Y + 0.16, g * r - 0.08, g * r + 0.08, RAY, 'bnswe'); }
  };
  const parcala = (a, b, n, fn) => { for (let i = 0; i < n; i++) fn(a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n); };
  parcala(-6, 345, 9, (a, b) => tabliye(a, b, 6.3)); parcala(345, 545, 5, (a, b) => tabliye(a, b, 12.5)); parcala(545, 924, 10, (a, b) => tabliye(a, b, 6.3));
  for (const [a, b] of [[-6, 345], [545, 924]]) for (const g of [-1, 1]) box(a, b, Y, Y + 1.1, g * 6.3 - 0.12, g * 6.3 + 0.12, S, 'b');
  for (const x of [345, 545]) { const n = x === 345 ? -1 : 1; for (const g of [-1, 1]) quad([x, Y, g * 6.3], [x, Y, g * 12.5], [x, Y - D, g * 7.7], [x, Y - D, g * 3.9], S2, [n, 0, 0]); }
  // yürüme yolları: iki kıyıdan istasyona (tabliyenin iki yanında)
  for (const [a, b] of [[262, 346], [544, 742]]) for (const g of [-1, 1]) { const v0 = g > 0 ? 6.5 : -9.3, v1 = v0 + 2.8; box(a, b, Y - 0.35, Y + 0.15, v0, v1, PER, ''); box(a, b, Y + 0.15, Y + 1.25, g * 9.3 - 0.06, g * 9.3 + 0.06, KOR, 'b'); }
  for (const g of [-1, 1]) for (const [x, s] of [[262, -1], [742, 1]]) { const v0 = g > 0 ? 6.5 : -9.3; for (let i = 0; i < 12; i++) box(x + (s < 0 ? -(i + 1) * 1.7 : i * 1.7), x + (s < 0 ? -i * 1.7 : (i + 1) * 1.7), Y - 1.5 - i * 0.95, Y - i * 0.95, v0, v0 + 2.8, BET, 'b'); }      // kıyıya inen merdivenler
  // istasyon: iki yan peron, camlı rüzgârlık, ortası yüksek ince çatı
  for (const g of [-1, 1]) {
    const v = (a, b) => (g > 0 ? [a, b] : [-b, -a]); box(351, 539, Y, Y + 1.05, ...v(4.3, 12.2), PER, 'b'); box(351, 539, Y + 1.05, Y + 3.2, ...v(12.0, 12.2), CAM, 'b');
    for (let s = 360; s < 535; s += 14) { box(s - 0.2, s + 0.2, Y + 1.05, Y + 7.1, ...v(10.2, 10.6), S2, 'bt'); }
    quad([349, Y + 6.9, g * 13], [541, Y + 6.9, g * 13], [541, Y + 8.6, 0], [349, Y + 8.6, 0], CATI, [0, 1, g * 0.2]); quad([349, Y + 6.75, g * 13], [541, Y + 6.75, g * 13], [541, Y + 8.4, 0], [349, Y + 8.4, 0], S2, [0, -1, 0]); box(349, 541, Y + 6.6, Y + 7.1, ...v(12.9, 13.2), S, '');
  }
  for (const s of [349, 541]) { const n = s === 349 ? -1 : 1; for (const g of [-1, 1]) quad([s, Y + 6.8, g * 13], [s, Y + 8.6, 0], [s, Y + 8.1, 0], [s, Y + 6.3, g * 13], S, [n, 0, 0]); }
  // kuleler: tabliyenin iki yanında ince, yukarı doğru sivrilen çift direk
  for (const s of [P1, P2]) for (const g of [-1, 1]) {
    const R = [[-5, 2.4, 15.6], [10, 2.1, 15.3], [28, 1.7, 14.7], [46, 1.3, 14.2], [60, 0.95, 14.0], [66, 0.6, 14.0]];
    for (let i = 1; i < R.length; i++) { const [a, ra, va] = R[i - 1], [b, rb, vb] = R[i], A = [[-1.25, -1], [1.25, -1], [1.25, 1], [-1.25, 1]]; for (let j = 0; j < 4; j++) { const p = A[j], q = A[(j + 1) % 4]; quad([s + p[0] * ra, a, g * va + p[1] * ra], [s + q[0] * ra, a, g * va + q[1] * ra], [s + q[0] * rb, b, g * vb + q[1] * rb], [s + p[0] * rb, b, g * vb + p[1] * rb], S, [p[0] + q[0], 0, p[1] + q[1]]); } } box(s - 0.8, s + 0.8, 65.9, 66.1, g * 14 - 0.6, g * 14 + 0.6, S, 'b');
    for (const d of [-1, 1]) for (let i = 0; i < 9; i++) { const x = 12 + i * 9.4, y = 34 + i * 3.1, u = s + d * x, ic = u > 345 && u < 545; cubuk([s, y, g * (14.4 - (y - 34) * 0.014)], [u, Y + 0.3, g * (ic ? 12.4 : 6.2)], 0.13, HAL); }
    box(s - 5.5, s + 5.5, -4, 2.2, g * 15.6 - 4, g * 15.6 + 4, BET, 'b');
  }
  for (const s of [P1, P2]) box(s - 1.6, s + 1.6, Y - D - 2.2, Y - D, -15, 15, S2, '');
  // ayaklar; güneydeki döner kolun ortasında yuvarlak ayak
  for (const s of [36, 74, 112, 150, 188, 226, 264, 446, 618, 640, 762, 800, 838, 876]) { box(s - 1.1, s + 1.1, -4, Y - D - 1.2, -2.6, 2.6, BET, 'bt'); box(s - 1.3, s + 1.3, Y - D - 1.4, Y - D, -4, 4, BET, 'b'); }
  U.torna(700, 0, [[7.5, -4], [7.5, 2.4], [4.2, 2.6], [4.2, Y - D]], BET, 18);
  // tünel ağızları
  for (const [s, n] of [[-6, -1], [924, 1]]) { const a = n < 0 ? s - 9 : s, b = n < 0 ? s : s + 9; box(a, b, Y - 6, Y + 7.6, -9.2, 9.2, BET, 'b'); const x = n < 0 ? b + 0.05 : a - 0.05; quad([x, Y, -5.9], [x, Y, 5.9], [x, Y + 5.8, 5.9], [x, Y + 5.8, -5.9], KARA, [-n, 0, 0]); box(n < 0 ? b - 0.1 : a - 0.5, n < 0 ? b + 0.5 : a + 0.1, Y + 5.8, Y + 7.6, -9.6, 9.6, S2, 'b'); }
  return { T, F, sil: [[-30, 860, -45, 45]], bina: [[-16, 930, -9, 9]] };
}
