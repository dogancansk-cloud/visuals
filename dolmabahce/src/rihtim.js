// Rıhtım, demir parmaklık (babalar ~9,3 m arayla, yerleri fotoğraflardan), beş deniz kapısı ve bahçe duvarları (çizgiler OpenStreetMap'ten).
import { MZ, alan2 } from './kit.js?v=20261224b';
import { R, Z0 } from './ortak.js?v=20261224b';
import { yuzey } from './cephe.js?v=20261224b';
const PI = Math.PI, VP = 54.1, QY = 1.42, T = [MZ.TAS, 222, 219, 210], B = R.BMTAS;
export const KAPILAR = [[-163, 0.74], [-67, 0.74], [4, 1], [71, 0.74], [155.5, 0.74]];      // [u, ölçek]
// deniz kapısı: iki taş ayak, demir kanatlar, üstte dökme demir kuşak ve taç
export function denizKapisi(k, u, f) {
  k.at(u, VP - 1.6 * f, 0, QY + 0.1, (q) => {
    const a = 2.55 * f, w = 1.75 * f, d = 1.15 * f, H = 8.1 * f; for (const s of [-1, 1]) q.at(s * (a + w / 2), 0, 0, 0, (z) => {
      z.box(-w / 2 - 0.1, w / 2 + 0.1, -0.3, 1.1 * f, -d - 0.1, d + 0.1, B); z.box(-w / 2 - 0.16, w / 2 + 0.16, 1.0 * f, 1.16 * f, -d - 0.16, d + 0.16, T, ''); z.box(-w / 2 + 0.06, w / 2 - 0.06, 1.16 * f, 7.0 * f, -d + 0.1, d - 0.1, B); for (const g of [-1, 1]) for (const e of [-0.28, 0.28]) z.sutunD(e * w, g * (d - 0.08), 1.16 * f, 6.35 * f, 0.21 * f, R.YIVB, { bas: 'kompozitB', n: 10, Kb: T, basH: 0.6 * f }); z.box(-w / 2, w / 2, 6.35 * f, 7.0 * f, -d, d, B, ''); z.box(-w / 2 - 0.14, w / 2 + 0.14, 7.0 * f, 7.2 * f, -d - 0.14, d + 0.14, T, '');
      for (const g of [0, 180]) z.at(0, 0, g, 0, (y) => { y.levha([-w / 2, -d], [w / 2, -d], 0.1 * w, 0.9 * w, 6.4 * f, 6.95 * f, 0.03, R.f('pano', 220, 217, 208)); y.yay([0, -d], [1, -d], 0, 7.2 * f, w * 0.36, w * 0.16, 0.12, T, { N: 10 }); }); z.box(-w / 2 + 0.1, w / 2 - 0.1, 7.2 * f, 8.0 * f, -d + 0.1, d - 0.1, B); z.torna(0, 0, [[w * 0.62, 8.0 * f], [w * 0.42, 8.35 * f], [w * 0.4, 8.6 * f], [w * 0.24, 8.8 * f]], B, 4, { sm: false, a0: PI / 4, a1: PI / 4 + 2 * PI }); z.nesne('vazoB', 0, 0, 8.7 * f, 0, 1.0 * f);
    });
    // demir çerçeve, kuşak, taç
    const K = R.DEMIRB; for (const s of [-1, 1]) q.box(s * a - (s > 0 ? 0.28 * f : 0), s * a + (s > 0 ? 0 : 0.28 * f), 0, H - 1.05 * f, -0.14, 0.14, K); q.box(-a, a, H - 1.12 * f, H - 1.02 * f, -0.14, 0.14, K, ''); q.box(-a, a, H - 0.16 * f, H, -0.24, 0.24, K, ''); for (const g of [0, 180]) q.at(0, 0, g, 0, (z) => z.levha([-a, 0], [a, 0], 0.16 * f, 2 * a - 0.16 * f, H - 0.98 * f, H - 0.22 * f, 0.08, R.f('dbant', 216, 214, 208))); q.nesne('tac', 0, 0, H, 0, 2 * a * 1.02);
    const lw = 1.68 * f, sy = (H - 1.16 * f) / (1 / 0.2526), ac = 62; for (const s of [-1, 1]) q.at(s * (a - 0.3 * f), 0, s > 0 ? 180 - ac : ac, 0, (z) => { z.nesne('kapak', lw / 2, 0, 0.04, 0, 1, sy, lw); z.box(0, 0.1 * f, 0, H - 1.16 * f, -0.05, 0.05, K); z.box(lw - 0.1 * f, lw, 0, H - 1.16 * f, -0.05, 0.05, K); z.box(0, lw, 0, 0.16 * f, -0.05, 0.05, K); });
    // eşik döşemesi ve denize inen basamaklar
    q.box(-a - w - 0.4, a + w + 0.4, -0.5, 0.02, -2.2, 2.6, R.MERMER, 'b'); 
  });
  const w = 4.6 * f; for (let i = 0; i < 4; i++) k.box(u - w - i * 0.35, u + w + i * 0.35, -1.5, QY - i * 0.3, 57.4, 57.9 + i * 0.42, R.RIHTIM, 'bn');
}
export function denizKapisiBuyuk(k) { denizKapisi(k, 4, 1); }
export function denizKapilari(k) { for (const [u, f] of KAPILAR) if (u !== 4) denizKapisi(k, u, f); }
// parmaklık: kapılar arasında babalar ve demir gözler; babaların üstünde sırayla vazo ve cam küre
const BABA = [-119.8, -110.5, -101.2, -91.9, -82.7, -73.2, -61, -54.4, -45.9, -37.2, -28.6, -18.5, -8.9, 16.9, 25.2, 33.8, 42.5, 51, 59, 64.8, 77.2, 85.6, 94.4, 103.2, 112, 120.8, 129.6, 138.4, 146.6];
export const LAMBA = [];      // cam kürelerin yerleri (gece ışığı)
export function parmaklik(k) {
  const bati = [], dogu = []; for (let u = -129.2; u > -152; u -= 9.4) bati.push(u); bati.push(-156.9, -169.1); for (let u = -178.4; u > -271; u -= 9.3) bati.push(u); for (let u = 164.4; u < 240; u += 9.4) dogu.push(u); const L = [...BABA, ...bati, ...dogu, 149.4].sort((a, b) => a - b).filter((u, i, A) => !i || u - A[i - 1] > 2.4); let n = 0;
  L.forEach((u, i) => { k.nesne('baba', u, VP, Z0 - 0.05); if (n++ % 2) { k.nesne('babak', u, VP, Z0 - 0.05); k.nesne('babakI', u, VP, Z0 - 0.05); LAMBA.push([u, Z0 + 6.4, VP, 0]); } else k.nesne('babav', u, VP, Z0 - 0.05); const b = L[i + 1]; if (b === undefined) return; const m = (u + b) / 2, kp = KAPILAR.find(([x]) => x > u && x < b), sp = b - u - 1.0; if (!kp) { k.box(u + 0.5, b - 0.5, 0.9, 2.62, VP - 0.34, VP + 0.34, R.GRI, 'bwe'); k.box(u + 0.5, b - 0.5, 2.62, 2.74, VP - 0.4, VP + 0.4, T, 'bwe'); if (sp > 1) k.nesne('panel', m, VP, 2.7, 0, 1, 1, sp / 8); }
    else { const h = (2.55 + 1.75) * kp[1] + 0.1; for (const [x0, x1] of [[u + 0.5, kp[0] - h], [kp[0] + h, b - 0.5]]) if (x1 - x0 > 0.3) { k.box(x0, x1, 0.9, 2.62, VP - 0.34, VP + 0.34, R.GRI); if (x1 - x0 > 0.8) k.nesne('panel', (x0 + x1) / 2, VP, 2.7, 0, 1, 1, (x1 - x0) / 8); } } });
}
// rıhtım yüzü ve kaldırımı
export function rihtim(k) {
  const P = [[-545.3, 116.9], [-539.8, 116.8], [-533.7, 131.2], [-519.5, 123], [-475.2, 112.8], [-477.6, 104.3], [-464.7, 101.7], [-390.2, 86.1], [-366.2, 60.4], [-358, 57.6], [149.7, 57.6], [242.8, 57.6], [334, 58.2]]; for (let i = 0; i + 1 < P.length; i++) { const [b, a] = [P[i], P[i + 1]]; k.duvar(a, b, -4, QY - 0.24, R.RIHTIMK); k.silme([a, b], [[0, QY - 0.3], [0.14, QY - 0.28], [0.14, QY], [-0.8, QY + 0.005, R.RIHTIM]], R.RIHTIM, 0); }
  k.alan([[-271, 52.4], [240, 52.4], [240, 57.5], [-271, 57.5]], QY, R.RIHTIM); k.alan([[-358, 50], [-271, 50], [-271, 57.5], [-358, 57.5]], QY, R.RIHTIM); k.alan([[240, 40], [334, 40], [334, 58], [240, 57.5]], QY, R.RIHTIM);
}
// yüksek bahçe duvarları: pembe sıva, üstünde silme
export function duvarlar(k, D) {
  const cift = (P, y0, y1, K, kal = 0.5) => { const n = P.length, O = (s) => P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] + ((b[1] - a[1]) / l) * s * kal * 0.5, p[1] - ((b[0] - a[0]) / l) * s * kal * 0.5]; }), S = O(1), N = O(-1).reverse(); for (const Q of [S, N]) { for (let i = 0; i + 1 < n; i++) k.duvar(Q[i], Q[i + 1], y0, y1, K); k.silme(Q, [[0, y0], [0.1, y0], [0.1, y0 + 0.7], [0, y0 + 0.8]], R.GRI, 0); k.silme(Q, [[0, y1 - 0.5], [0.1, y1 - 0.4], [0.24, y1 - 0.16], [0.24, y1], [-kal / 2 - 0.01, y1 + 0.2]], R.BEYAZ, 0); } };
  for (const [P, y1, K] of D) cift(P, 1.2, y1, K || R.DUVARP);
  // doğu ucundaki parmaklık (Veliaht bahçesi)
  for (const [a, b] of [[[151.3, 31.6], [151.4, 53.6]], [[240.4, 34], [239.8, 53.6]]]) yuzey(k, a, b, (q, L) => { q.box(0, L, 1.2, 2.2, -0.2, 0.2, R.GRI); const n = Math.round(L / 7.4); for (let i = 0; i < n; i++) q.nesne('panel', ((i + 0.5) * L) / n, 0, 2.1, 0, 1, 0.8, L / n / 8); });
}
void alan2;
