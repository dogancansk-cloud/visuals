// Gökyüzü: olağan gün; büyük yangınlarda duman, 1660'ta gece, 1582 şenliğinin son saatlerinde akşam ve gece. Güneş, zaman akarken ağır ağır yer değiştirir.
import { clamp, TAU } from './ortak.js?v=4';
import { tOf } from './zaman.js?v=4';
// [hava, ilk yıl, son yıl, ağırlık, geçiş (sn)]
const L = [
  ['duman', 404.47, 404.6, 0.7, 1], ['duman', 406.81, 406.87, 0.5, 0.7], ['duman', 465.675, 465.72, 0.8, 0.8], ['duman', 475.02, 475.13, 0.6, 0.8], ['duman', 491.02, 491.11, 0.45, 0.8], ['duman', 497.93, 498.04, 0.5, 0.8], ['duman', 506.94, 507.09, 0.45, 0.8], ['duman', 532.034, 532.07, 0.92, 1.2], ['duman', 603.03, 603.14, 0.6, 0.8],
  ['duman', 1203.634, 1203.66, 0.92, 1], ['duman', 1204.29, 1204.7, 0.5, 1.2], ['aksam', 1453.3, 1460, 0.5, 1.4], ['duman', 1490.505, 1490.53, 0.5, 0.6], ['aksam', 1582.47, 1582.5, 0.8, 0.7], ['gece', 1582.5, 1582.55, 0.8, 0.7], ['geceYangin', 1660.555, 1660.592, 0.84, 1.1], ['duman', 1741.02, 1741.09, 0.4, 0.7], ['duman', 1808.873, 1808.9, 0.8, 0.9], ['duman', 1865.715, 1865.75, 0.8, 0.9], ['duman', 1912.415, 1912.44, 0.85, 1], ['aksam', 1933.915, 1933.94, 0.7, 0.8],
];
export function havaCizelge() { const Q = L.map(([ad, a, b, w, g]) => [ad, tOf(a), Math.max(tOf(b), tOf(a) + 0.4), w, g]); return (t, s) => { const R = [['ogle', 1]]; for (const [ad, a, b, w, g] of Q) { const u = clamp((t - a + g * 0.5) / g, 0, 1) * (1 - clamp((t - b) / g, 0, 1)); if (u > 0.002) { const k = u * u * (3 - 2 * u) * w; for (const q of R) q[1] *= 1 - k; R.push([ad, k]); } } return { L: R, az: 226 + 30 * Math.sin((s * TAU) / 84), yk: 40 + 8 * Math.cos((s * TAU) / 84) }; }; }
