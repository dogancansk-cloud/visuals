// Rumeli Hisarı: ana haritadaki kuzey.js'ten yalnız surlar, kuleler ve mescit. Bugünkü rıhtım, yol, yalılar ve Perili Köşk (1910'lar) alınmadı.
import { makeKit, mergeKits } from '/istanbul3d-v2/src/kit.js?v=20261222b';
const rnd = (i, k = 0) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s); };
// ---------- Rumeli Hisarı ----------
// Kıyı çizgisi (z, x): harita 6500'de biter, köyün kıyısı 6516–6579 arasında; aradaki şerit burada kurulur
const SHORE = [[-7524, 6525], [-7490, 6541], [-7442, 6551], [-7391, 6556], [-7348, 6548], [-7293, 6556], [-7246, 6566], [-7199, 6567], [-7165, 6551], [-7135, 6550], [-7020, 6572], [-6959, 6578], [-6915, 6568], [-6844, 6574], [-6660, 6555], [-6641, 6554], [-6574, 6539], [-6543, 6528], [-6516, 6514], [-6500, 6503]];
const shoreX = (z) => { for (let i = 1; i < SHORE.length; i++) if (z <= SHORE[i][0]) { const a = SHORE[i - 1], b = SHORE[i], t = Math.max(0, (z - a[0]) / (b[0] - a[0])); return a[1] + (b[1] - a[1]) * t; } return 6500; };
const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
export function hisarGround(ground) { return (x, z) => { if (x <= 6500) return ground(x, z); const s = shoreX(z), g = Math.max(2, ground(6500, z)), flat = Math.max(6512, s - 38); return Math.min(g, 2 + (g - 2) * (1 - smooth((x - 6500) / (flat - 6500)))); }; }
const TW = [[6529.5, -6785, 11.6, 22, 12], [6450.5, -6902.5, 11.7, 28, 20], [6430, -6680.5, 13.3, 21, 20]];        // [x, z, yarıçap, yükseklik, kenar]: Halil Paşa (kıyı, 12 köşe), Saruca Paşa (kuzey), Zağanos Paşa (güney)
const ST = [[6513, -6803, 5.6], [6498, -6882, 6], [6451, -6856.5, 5], [6447, -6823, 5], [6445, -6791, 5], [6444, -6766, 5], [6446, -6728, 5], [6530, -6677, 5], [6529.5, -6710.5, 5], [6529.5, -6745.8, 5]];
const WALLS = [[[6438, -6690], [6446, -6728], [6444, -6766], [6445, -6791], [6447, -6823], [6451, -6857], [6449, -6893]], [[6461, -6899], [6480, -6896], [6490, -6886], [6498, -6882]], [[6503, -6877], [6503.5, -6866], [6498, -6823], [6509, -6806], [6521, -6794]],
  [[6526, -6774], [6524.5, -6764], [6529.5, -6746], [6529, -6716], [6529.5, -6710], [6528, -6683], [6530, -6677]], [[6526, -6676], [6512, -6679], [6494, -6681], [6474, -6686], [6456, -6690], [6442, -6686]]];
export function buildHisar(THREE, ground) {
  const OX = 6480, OZ = -6780, T = makeKit({ ox: OX, oz: OZ, ux: 1, uz: 0, y0: 0 }), { K, quad, tri, box, cyl, dome, wq, hip, slab, poly } = T, g = hisarGround(ground);
  const S1 = K(196, 186, 166), S2 = K(178, 168, 150), S3 = K(212, 202, 182), DARK = K(70, 64, 56), LEAD = K(120, 130, 142), W = K(240, 232, 214);
  // surlar: 5 m'lik parçalar, üst kot zemini izler; dış yüzde dendanlar
  const TH = 2.4; let q = 0;
  for (const L of WALLS) for (let i = 0; i + 1 < L.length; i++) {
    const a = L[i], b = L[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(len / 5.6)), d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], m = [d[1], -d[0]];
    const top = (t) => { const x = a[0] + d[0] * t, z = a[1] + d[1] * t; return Math.max(g(x, z), g(x + m[0] * 5, z + m[1] * 5) - 2, g(x - m[0] * 5, z - m[1] * 5) - 2) + 9.5; };
    for (let j = 0; j < n; j++) {
      const s0 = (len * j) / n, s1 = (len * (j + 1)) / n, y0 = top(s0), y1 = top(s1), p = (s, o, y) => [a[0] + d[0] * s + m[0] * o - OX, y, a[1] + d[1] * s + m[1] * o - OZ], k = rnd(++q) > 0.5 ? S1 : S2, lo = Math.min(g(a[0] + d[0] * s0, a[1] + d[1] * s0), g(a[0] + d[0] * s1, a[1] + d[1] * s1)) - 9;
      for (const o of [-TH, TH]) quad(p(s0, o, lo), p(s1, o, lo), p(s1, o, y1), p(s0, o, y0), k, [m[0] * o, 0, m[1] * o]);
      quad(p(s0, -TH, y0), p(s1, -TH, y1), p(s1, TH, y1), p(s0, TH, y0), S3, [0, 1, 0]);
      for (const o of [-1, 1]) for (const e of [0.12, 0.62]) {                                   // dendan: iki yüzde de (hisar içeriden de görülür)
        const u0 = s0 + (s1 - s0) * e, u1 = u0 + (s1 - s0) * 0.28, yy = y0 + (y1 - y0) * e, A = TH * o, B = (TH - 0.7) * o; if (o < 0 && e > 0.5) continue;
        quad(p(u0, A, yy - 0.3), p(u1, A, yy - 0.3), p(u1, A, yy + 1.5), p(u0, A, yy + 1.5), k, [m[0] * o, 0, m[1] * o]); quad(p(u0, B, yy - 0.3), p(u1, B, yy - 0.3), p(u1, B, yy + 1.5), p(u0, B, yy + 1.5), k, [-m[0] * o, 0, -m[1] * o]);
        quad(p(u0, A, yy + 1.5), p(u1, A, yy + 1.5), p(u1, B, yy + 1.5), p(u0, B, yy + 1.5), S3, [0, 1, 0]); quad(p(u0, A, yy - 0.3), p(u0, B, yy - 0.3), p(u0, B, yy + 1.5), p(u0, A, yy + 1.5), S2, [-d[0], 0, -d[1]]); quad(p(u1, A, yy - 0.3), p(u1, B, yy - 0.3), p(u1, B, yy + 1.5), p(u1, A, yy + 1.5), S2, [d[0], 0, d[1]]);
      }
    }
  }
  // kuleler: gövde + çıkmasız korkuluk ve dendan; büyük kulelerde içeride ikinci, daha dar kat
  const crenel = (u, v, r, y, n, h) => { for (let i = 0; i < n; i++) { const a = (2 * Math.PI * (i + 0.2)) / n, b = (2 * Math.PI * (i + 0.75)) / n, m = (a + b) / 2, P = (r1, t, yy) => [u + r1 * Math.cos(t), yy, v + r1 * Math.sin(t)], c = [Math.cos(m), 0, Math.sin(m)]; quad(P(r, a, y), P(r, b, y), P(r, b, y + h), P(r, a, y + h), S1, c); quad(P(r - 0.9, a, y), P(r - 0.9, b, y), P(r - 0.9, b, y + h), P(r - 0.9, a, y + h), S2, [-c[0], 0, -c[2]]); quad(P(r, a, y + h), P(r, b, y + h), P(r - 0.9, b, y + h), P(r - 0.9, a, y + h), S3, [0, 1, 0]); quad(P(r, a, y), P(r - 0.9, a, y), P(r - 0.9, a, y + h), P(r, a, y + h), S2, [Math.sin(a), 0, -Math.cos(a)]); quad(P(r, b, y), P(r - 0.9, b, y), P(r - 0.9, b, y + h), P(r, b, y + h), S2, [-Math.sin(b), 0, Math.cos(b)]); } };
  for (const [x, z, r, h, n] of TW) {
    const u = x - OX, v = z - OZ, lo = Math.min(...[0, 1, 2, 3, 4, 5].map((i) => g(x + r * Math.cos(i * 1.047), z + r * Math.sin(i * 1.047)))), b = Math.max(lo, g(x, z) - 5), y = b + h;
    cyl(u, v, r + 0.35, lo - 6, b + 2.5, S2, n); cyl(u, v, r, b + 2.5, y * 0.5 + b * 0.5, S1, n, null, S2); cyl(u, v, r, y * 0.5 + b * 0.5, y, S2, n, S3, S1); crenel(u, v, r, y, n, 1.9);
    cyl(u, v, r * 0.62, y, y + 5.5, S1, n, S3, S2); crenel(u, v, r * 0.62, y + 5.5, 12, 1.4);
    for (let i = 0; i < n; i += 3) for (const t of [0.34, 0.6, 0.84]) { const a = (2 * Math.PI * (i + 0.5)) / n, c = Math.cos(a), s = Math.sin(a), R = r * Math.cos(Math.PI / n) + 0.06, yy = b + h * t; quad([u + c * R + s * 0.45, yy, v + s * R - c * 0.45], [u + c * R - s * 0.45, yy, v + s * R + c * 0.45], [u + c * R - s * 0.45, yy + 1.7, v + s * R + c * 0.45], [u + c * R + s * 0.45, yy + 1.7, v + s * R - c * 0.45], DARK, [c, 0, s]); }
  }
  ST.forEach(([x, z, r], i) => { const u = x - OX, v = z - OZ, lo = Math.min(g(x - r, z), g(x + r, z), g(x, z - r), g(x, z + r)), y = g(x, z) + 12.5, n = i % 3 ? 12 : 8; cyl(u, v, r, lo - 6, y, S1, n, S3, S2); crenel(u, v, r, y, 8, 1.4); });
  // içerideki mescit: küçük kubbeli yapı + minare
  { const u = 6476 - OX, v = -6787 - OZ, y = g(6476, -6787); box(u - 5.4, u + 5.4, y - 3, y + 6.2, v - 5.4, v + 5.4, W, 'b'); cyl(u, v, 5, y + 6.2, y + 7.6, W, 12); dome(u, v, 5.1, y + 7.6, LEAD, 12, 4, 0.75); cyl(u + 6.4, v - 4.6, 0.95, y - 3, y + 19, W, 8); cyl(u + 6.4, v - 4.6, 1.5, y + 14.4, y + 15.2, W, 8, W); T.frustum(u + 6.4, v - 4.6, 1, y + 19, 0, y + 23.5, LEAD); }
  return mergeKits(THREE, [T]);
}
