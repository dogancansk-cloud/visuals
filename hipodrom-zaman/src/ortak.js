// Ortak ölçüler ve küçük yardımcılar. Yerel eksen: köken Dikilitaş; +x kuzeydoğu (başlangıç kapıları, carceres), +z güneydoğu (saray / Sultanahmet Camii), y = 0 Roma yarış alanının zemini.
export const TAU = Math.PI * 2, PI = Math.PI;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const lin = (v) => Math.pow(v / 255, 2.2), K = (r, g, b, f = 1) => [lin(r) * f, lin(g) * f, lin(b) * f];
export const rnd = (seed) => { let s = (seed * 7919 + 104729) % 2147483647; if (s <= 0) s += 2147483646; const f = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; f.a = (a, b) => a + (b - a) * f(); f.i = (n) => Math.min(n - 1, Math.floor(f() * n)); f.sec = (L) => L[f.i(L.length)]; f(); f(); return f; };
export const hash = (a, b = 0) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const aciFark = (a, b) => { let d = (b - a) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
export const yum = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, yum5 = (t) => { t = clamp(t, 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); };
// Kuzey ve güneş yönleri (yerel eksende): doğu, kuzey birim vektörleri
export const DOGU = [0.63041549, 0.77625789], KUZEY = [0.77625789, -0.63041549], DENIZ = -29;
export const yon = (azimut, yukseklik) => { const a = (azimut * PI) / 180, e = (yukseklik * PI) / 180, k = Math.cos(a), d = Math.sin(a), c = Math.cos(e); return [(KUZEY[0] * k + DOGU[0] * d) * c, Math.sin(e), (KUZEY[1] * k + DOGU[1] * d) * c]; };   // azimut: kuzeyden saat yönünde
// Hipodrom'un ölçüleri (m). Arena eni 79,5 m, bütün yapı ≈ 448 × 124 m; kavisli ucun (sphendone) merkezi ayakta kalan duvardan.
// Divanyolu ve Alemdar Caddesi: bugünkü T1 hattının ekseni (OpenStreetMap). Atlı tramvay 1872, elektrikli 1914, T1 1992
export const RAY = [[569, -165], [569, -111], [563, -96], [530, -74], [389, 23.5], [375, 29.5], [360, 34.5], [345, 38], [329, 38.5], [312, 34.5], [299, 27.5], [287, 16.5], [276, 2.5], [231, -79], [209.5, -117.5], [176, -171.5], [140, -224.5], [119, -257], [96.5, -289.5], [48.5, -364.5], [11, -422], [-9.5, -453], [-28, -481.5], [-89.5, -575.5], [-112, -609.5], [-133.5, -659.5]];
// 1856'dan beri açık duran anıt çukurları: [x, yarım en]
export const CUKUR = [[0, 5.2], [-37.9, 3.4], [-74.4, 4.6]], CUKUR_Y = 1.9;
export const O = { US: -199, UC: 176, UK: 188, AR: 39.75, POD: 2.6, DIS: 62, GAL: 57.9, GY: 13.9, S0: -188, S1: 112, SW: 4.6, KU0: -10, KU1: 18, ORME: -74.4, YILAN: -37.9, DIKILI: 0, DOLGU: 4.4 };
// Marmara surlarının orta çizgisi (modelden ölçüldü), batıdan doğuya; surUzak: noktanın surdan deniz tarafına uzaklığı (m), sur boyunun dışında null
export const MSUR = [[-518, -6], [-511, 3], [-427, 136], [-278, 274], [-231, 344], [-209, 372], [-96, 497], [-60, 528], [-16, 548], [18, 560], [145, 597], [180, 602], [371, 621], [563, 632], [598, 623], [812, 543], [995, 485]];
export function surUzak(x, z) { let m = 1e9, r = null; for (let i = 0; i + 1 < MSUR.length; i++) { const [a, b] = [MSUR[i], MSUR[i + 1]], dx = b[0] - a[0], dz = b[1] - a[1], u = ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz), k = clamp(u, 0, 1), d = Math.hypot(x - a[0] - dx * k, z - a[1] - dz * k); if (d < m) { m = d; r = (i === 0 && u < 0) || (i === MSUR.length - 2 && u > 1) ? null : (dx * (z - a[1]) - dz * (x - a[0]) >= 0 ? d : -d); } } return r; }
