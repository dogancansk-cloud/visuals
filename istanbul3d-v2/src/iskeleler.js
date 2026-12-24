// Vapur iskeleleri. Taban çizgileri ve yönler OSM / Overture'dan; veride yükseklik olmadığı için haritada apartman gibi duruyorlardı (tools/bina_liste.json onları kaldırır).
// Biçimler sadeleştirilmiştir: tarihî = kemerli pencereli, geniş saçaklı kiremit kırma çatılı salon; modern = cam salon, taşkın düz çatı.
// Karaköy: 2018'de konan yüzer iskele (81 × 27,6 m; güverteden çatıya 7,5 m). Moda (1917) ve Haydarpaşa (1915–17): Vedat Tek.
// Çerçeve: u uzun eksen, v ona dik; d: denizin olduğu yan (+1 = +v). Yapılar semt semt tek parça kurulur (yapilar.js).
import { makeKit, mergeKits } from './kit.js?v=20261224e';
const R = (K) => ({ DUVAR: K(236, 224, 198), SOVE: K(250, 245, 232), TAS: K(200, 192, 176), TAS2: K(184, 176, 160), CAM: K(54, 66, 86), KIREMIT: K(140, 78, 62), SACAK: K(116, 88, 62), CINI: K(56, 140, 152), BEYAZ: K(234, 236, 236), GRI: K(158, 163, 168), CAM2: K(86, 108, 124), DIREK: K(98, 104, 112), CATI: K(176, 180, 184), DOSEME: K(178, 172, 160) });
const pencere = (T, f, C, { y0 = 1.1, spring = 3.3, hw = 0.95, sp = 3.7, kapi = -1, sivri = 1 } = {}) => {      // kemerli pencere dizisi; kapi: kapı olan göz
  const n = Math.max(1, Math.round((f.L - 1) / sp)); for (let i = 0; i < n; i++) { const s = (f.L * (i + 0.5)) / n, d = i === kapi; T.archPane(f, s, hw + 0.28, d ? 0.15 : y0 - 0.25, spring, C.SOVE, 0.04, 8, sivri); T.archPane(f, s, hw, d ? 0.15 : y0, spring, C.CAM, 0.08, 8, sivri); }
};
function kanopi(T, C, u0, u1, v0, v1, h, ara = 6) {      // direkli sundurma
  T.box(u0, u1, h, h + 0.28, v0, v1, C.BEYAZ, ''); const nu = Math.max(1, Math.round((u1 - u0 - 1) / ara)), nv = v1 - v0 > 5 ? 1 : 0;
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = u0 + 0.5 + ((u1 - u0 - 1) * i) / nu, v = nv ? v0 + 0.5 + (v1 - v0 - 1) * j : (v0 + v1) / 2; T.box(u - 0.11, u + 0.11, 0, h, v - 0.11, v + 0.11, C.DIREK, 'bt'); }
}
export function tarihi(T, { L, W, H = 5.4, kat = 1, d = 1, u = 0, v = 0, cini = true, giris = true, sundurma = 0, sp = 3.7, tas = false }) {
  const C = R(T.K), a = u - L / 2, b = u + L / 2, c = v - W / 2, e = v + W / 2, F = T.faces(a, b, c, e), Y = kat > 1 ? H + 3.9 : H, D = tas ? C.TAS : C.DUVAR;
  T.box(a - 0.25, b + 0.25, -1, 0.55, c - 0.25, e + 0.25, C.TAS2, 'b');
  F.forEach((f, i) => {
    T.wq(f, 0, f.L, 0, Y, 0, D); const uz = i < 2; pencere(T, f, C, { sp, spring: H * 0.6, hw: Math.min(0.95, f.L / 9) }); T.band(f, 0, f.L, H - 0.62, H - 0.32, 0.12, C.SOVE); if (cini) T.wq(f, 0.3, f.L - 0.3, H - 1.15, H - 0.7, 0.03, C.CINI);
    if (kat > 1) { const n = Math.max(1, Math.round((f.L - 1) / sp)); for (let k = 0; k < n; k++) { const s = (f.L * (k + 0.5)) / n; T.wq(f, s - 1, s + 1, H + 0.7, H + 2.9, 0.04, C.SOVE); T.wq(f, s - 0.72, s + 0.72, H + 0.95, H + 2.7, 0.08, C.CAM); } }
    for (const s of [0, f.L - 0.5]) T.band(f, s, s + 0.5, 0.5, Y, 0.1, C.SOVE);
    if (giris && uz) {                     // ortada, iki uzun yüzde çıkmalı giriş
      const m = f.L / 2, g = Math.min(2.6, f.L * 0.14), t = 0.7, y1 = H + 1.3, A = (s, y, q) => T.FP(f, s, y, q);
      if (kat < 2) { T.wq(f, m - g, m + g, 0, y1, t, C.SOVE); for (const s of [-1, 1]) T.quad(A(m + s * g, 0, 0), A(m + s * g, 0, t), A(m + s * g, y1, t), A(m + s * g, y1, 0), C.SOVE, [f.d[0] * s, 0, f.d[1] * s]); T.quad(A(m - g, y1, -1.6), A(m + g, y1, -1.6), A(m + g, y1, t), A(m - g, y1, t), C.SACAK, [0, 1, 0]); T.pediment(f, m - g - 0.25, m + g + 0.25, y1, 1.0, 3.4, C.SOVE, C.KIREMIT, t + 0.15); }
      T.archPane(f, m, g * 0.62, 0.15, H * 0.62, C.CAM, kat < 2 ? t + 0.04 : 0.1, 10, 1); if (cini) T.wq(f, m - g * 0.7, m + g * 0.7, H * 0.62 + g * 0.95, H * 0.62 + g * 0.95 + 0.6, kat < 2 ? t + 0.04 : 0.1, C.CINI);
    }
  });
  T.box(a - 1.15, b + 1.15, Y, Y + 0.26, c - 1.15, e + 1.15, C.SACAK, ''); T.hip(a - 1.15, b + 1.15, c - 1.15, e + 1.15, Y + 0.26, Math.min(L, W) * 0.24, C.KIREMIT);
  if (sundurma) kanopi(T, C, a + 1, b - 1, d > 0 ? e + 0.3 : c - 0.3 - sundurma, d > 0 ? e + 0.3 + sundurma : c - 0.3, 3.4);
}
export function modern(T, { L, W, H = 4.3, u = 0, v = 0, y = 0, tasma = 1.6, taban = true, direk = true, ek = null }) {
  const C = R(T.K), a = u - L / 2, b = u + L / 2, c = v - W / 2, e = v + W / 2;
  if (taban) T.box(a - 0.3, b + 0.3, y - 1, y + 0.18, c - 0.3, e + 0.3, C.TAS2, 'b');
  for (const f of T.faces(a, b, c, e)) { T.wq(f, 0, f.L, y, y + 0.55, 0, C.GRI); T.wq(f, 0, f.L, y + 0.55, y + H - 0.4, 0, C.CAM2); const n = Math.max(1, Math.round(f.L / 2.8)); for (let i = 0; i <= n; i++) { const s = Math.min(f.L - 0.09, Math.max(0.09, (f.L * i) / n)); T.wq(f, s - 0.09, s + 0.09, y + 0.4, y + H - 0.4, 0.05, C.BEYAZ); } T.wq(f, 0, f.L, y + H * 0.62, y + H * 0.62 + 0.12, 0.05, C.BEYAZ); }
  T.box(a - tasma, b + tasma, y + H - 0.4, y + H, c - tasma, e + tasma, C.BEYAZ, 't'); T.box(a - tasma, b + tasma, y + H - 0.01, y + H, c - tasma, e + tasma, C.CATI, 'b');
  if (direk && tasma > 1.2) { const n = Math.max(1, Math.round(L / 6)); for (let i = 0; i <= n; i++) for (const s of [c - tasma + 0.35, e + tasma - 0.35]) { const p = a - tasma + 0.4 + ((L + 2 * tasma - 0.8) * i) / n; T.box(p - 0.1, p + 0.1, y, y + H - 0.4, s - 0.1, s + 0.1, C.DIREK, 'bt'); } }
  if (ek) ek(T, C);
}
const korkuluk = (T, C, u0, u1, v0, v1, y) => { for (const f of T.faces(u0, u1, v0, v1)) for (const [p, q] of [[0.95, 1.05], [0.5, 0.56]]) { T.wq(f, 0, f.L, y + p, y + q, 0, C.DIREK); T.wq({ ...f, n: [-f.n[0], -f.n[1]] }, 0, f.L, y + p, y + q, 0, C.DIREK); } };
function karakoy(T) {      // yüzer gövde üstünde iki kat; üst kat geri çekilmiş, önü teras
  const C = R(T.K); T.box(-39, 39, -1.6, 0.12, -12.8, 12.8, C.GRI, 'b'); modern(T, { L: 62, W: 15, H: 3.9, u: -3, tasma: 3.2, taban: false }); modern(T, { L: 40, W: 11.5, H: 3.5, u: -8, y: 3.9, tasma: 1.5, taban: false, direk: false }); korkuluk(T, C, -37, 31, -10.4, 10.4, 3.9); kanopi(T, C, 31.4, 38, -7, 7, 3.6);
}
function kadikoyUzun(T) {      // Kadıköy: iki yanına vapur yanaşan uzun iskele
  const C = R(T.K); modern(T, { L: 80, W: 13.5, H: 4.4, tasma: 4.2 }); modern(T, { L: 58, W: 10, H: 3.6, u: -4, y: 4.4, tasma: 1.4, taban: false, direk: false }); korkuluk(T, C, -43, 43, -10.6, 10.6, 4.4);
}
function kadikoyTarihi(T) { tarihi(T, { L: 17, W: 15.6, H: 4.7, kat: 2, d: 1 }); for (const s of [-1, 1]) tarihi(T, { L: 9.2, W: 11.5, H: 4.5, u: s * 13.2, giris: false }); }
function moda(T) {      // zemin katın üstü teras; ortada geri çekilmiş üst kat
  const C = R(T.K); T.box(-7.4, 7.4, -1, 0.5, -6.2, 6.2, C.TAS2, 'b'); const H = 4.8;
  for (const f of T.faces(-6.9, 6.9, -5.7, 5.7)) { T.wq(f, 0, f.L, 0, H, 0, C.DUVAR); pencere(T, f, C, { sp: 3.3, spring: 2.9 }); T.band(f, 0, f.L, H - 0.45, H, 0.35, C.SOVE); T.wq(f, 0.3, f.L - 0.3, H - 1.0, H - 0.55, 0.03, C.CINI); T.band(f, 0, f.L, H, H + 0.85, 0.12, C.SOVE); for (const s of [0, f.L - 0.5]) T.band(f, s, s + 0.5, 0.4, H + 1.1, 0.2, C.SOVE); }
  T.box(-6.9, 6.9, H - 0.02, H, -5.7, 5.7, C.DOSEME, 'b'); for (const f of T.faces(-6.7, 6.7, -5.5, 5.5)) T.wq({ ...f, n: [-f.n[0], -f.n[1]] }, 0, f.L, H, H + 0.85, 0, C.SOVE);
  for (const f of T.faces(-4.4, 4.4, -3.6, 3.6)) { T.wq(f, 0, f.L, H, H + 3.7, 0, C.DUVAR); const n = f.L > 8 ? 3 : 2; for (let i = 0; i < n; i++) { const s = (f.L * (i + 0.5)) / n; T.wq(f, s - 0.85, s + 0.85, H + 0.5, H + 2.7, 0.04, C.SOVE); T.wq(f, s - 0.6, s + 0.6, H + 0.6, H + 2.5, 0.08, C.CAM); } T.wq(f, 0.2, f.L - 0.2, H + 2.95, H + 3.4, 0.03, C.CINI); }
  T.box(-5.6, 5.6, H + 3.7, H + 3.94, -4.8, 4.8, C.SACAK, ''); T.hip(-5.6, 5.6, -4.8, 4.8, H + 3.94, 1.9, C.KIREMIT);
}
const kasimpasa = (T) => { modern(T, { L: 12, W: 8, H: 4, u: -8.5 }); kanopi(T, R(T.K), -1, 14, -4, 4, 3.5); };
// semt: [ad, x, z, uzaklık, yapılar]; yapı: [ox, oz, ux, uz, kuran, ölçüler]
const S = [
  ['iskele-eminonu', -420, 640, 5000, [[-418, 622.7, 0.8698, 0.4933, tarihi, { L: 23.6, W: 13.6, H: 6, d: -1 }], [-330.4, 670.3, -0.8787, -0.4773, tarihi, { L: 26.8, W: 13.4, H: 6, d: 1 }], [-233.2, 721.3, -0.8851, -0.4653, tarihi, { L: 30, W: 14, H: 6, d: 1 }], [-205.7, 738.1, -0.8852, -0.4652, modern, { L: 11.6, W: 10.6, H: 4 }], [-517.9, 591.4, -0.9845, 0.1756, modern, { L: 34, W: 7.6, H: 4.2 }], [-726.6, 525.3, -0.8763, -0.4818, modern, { L: 41, W: 5.2, H: 3.8, tasma: 1.3 }]]],
  ['iskele-karakoy', -192, 226, 5000, [[-191.6, 225.8, 0.2244, 0.9745, karakoy, {}]]],
  ['iskele-kabatas', 1274, -1328, 4000, [[1274.1, -1328.1, 0.5945, -0.8041, modern, { L: 13, W: 10, H: 4.2 }]]],
  ['iskele-besiktas', 2232, -1829, 4500, [[2232.3, -1828.6, 0.6985, -0.7156, tarihi, { L: 23, W: 13.5, H: 4.8, kat: 2, v: -3.2, d: 1, sundurma: 6.5 }]]],
  ['iskele-ortakoy', 3917, -2628, 3000, [[3916.6, -2628.5, -0.5351, -0.8448, tarihi, { L: 6.4, W: 6.4, H: 3.8, u: 4.2, giris: false, sp: 2.6 }]]],
  ['iskele-bebek', 5499, -5840, 3500, [[5499.1, -5840.4, -0.9999, 0.011, tarihi, { L: 21, W: 11.5, H: 4.4, d: 1 }]]],
  ['iskele-asya', 5800, -2700, 4500, [[5513.4, -2374.1, -0.4373, -0.8993, tarihi, { L: 13.5, W: 10.5, H: 4.8, u: -1.6, d: 1 }], [6090.9, -3042.9, -0.493, -0.87, tarihi, { L: 13.4, W: 11.4, H: 4.6, d: -1 }]]],
  ['iskele-halic', -1073, -764, 3000, [[-1073.1, -764.1, 0.7433, -0.669, kasimpasa, {}]]],
  ['iskele-fener', -2217, -823, 3000, [[-2216.8, -823.4, -0.7036, -0.7106, tarihi, { L: 8.6, W: 7.6, H: 3.9, giris: false, sp: 3 }]]],
  ['iskele-eyup', -3340, -2590, 3500, [[-3216.8, -2558.6, -0.8846, 0.4663, modern, { L: 14, W: 10, H: 4.4 }], [-3462.6, -2626.6, -0.7625, -0.647, tarihi, { L: 8.4, W: 7.4, H: 3.9, giris: false, sp: 3 }]]],
  ['iskele-kadikoy', 3620, 3440, 5000, [[3697, 3389.5, -0.8397, -0.5431, kadikoyUzun, {}], [3586.5, 3525.5, -0.902, 0.4318, kadikoyTarihi, {}], [3488.6, 3561.4, 0.4457, 0.8952, (T, o) => kanopi(T, R(T.K), -10, 10, -2.4, 2.4, 3.3), {}], [3774.9, 3287.5, 1, 0, (T, o) => { modern(T, { L: 7, W: 5, H: 3.6, u: 8.5, tasma: 0.8 }); kanopi(T, R(T.K), -12, 4, -3.4, 3.4, 3.3); }, {}]]],
  ['iskele-haydarpasa', 3277, 3020, 3500, [[3276.7, 3020.4, 0.6281, 0.7781, tarihi, { L: 10, W: 8.6, H: 5, d: 1, tas: true, sp: 3 }]]],
  ['iskele-moda', 3874, 4922, 4000, [[3874.3, 4921.6, -0.71, 0.7042, moda, {}]]],
];
export const ISKELELER = S.map(([ad, x, z, far, L]) => ({ ad, x, z, far, build: (THREE, D, ground) => mergeKits(THREE, L.map(([ox, oz, ux, uz, fn, o]) => { const T = makeKit({ ox, oz, ux, uz, y0: Math.max(1.1, ground(ox, oz)) + 0.02 }); fn(T, o); return T; })) }));
