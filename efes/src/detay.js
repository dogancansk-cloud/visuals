// Yakın plan ayrıntı: sütun düzenleri, saçaklık, alınlık, heykel, kapı ve pencere çerçevesi, delikli duvar, tezgâh.
// DT ayrıntı düzeyidir: 0 uzak (sade kalıp), 1 telefon yakını, 2 bilgisayar yakını. main.js yapıyı kurmadan önce detayAyar(n) çağırır.
// Yüzey işareti (k.mod): 0 kesme taş örgü, 1 düz mermer (derzsiz), 2 tuğla, 3 moloz taş, 4 ahşap / maden, 5 karanlık açıklık. Deseni gorunum.js çizer.
import { egikKutu } from './harabe.js?v=4';
export let DT = 0;
export const detayAyar = (n) => { DT = n; };
export const koy = (c, f) => [c[0] * f, c[1] * f, c[2] * f];
const TAU = Math.PI * 2;
// yıkıntı kitinde (harabe.js): yukarıdaki ince parça yalnız altı sağlamsa çizilir; asil() çizilecek kiti ya da null verir
export const asil = (k, u, v, y) => (!k.hb ? k : k.hb.sag && k.hb.kes(u, v) >= y * 0.92 ? k.hb.kit : null);
const isle = (k, m, f) => { const o = k.mod ? k.mod(m) : 0; f(); if (k.mod) k.mod(o); };
export { isle };

// Döner yüzey: prof = [[yarıçap, y], ...] alttan üste; c2 verilirse dilimler iki ton (yiv etkisi)
export function doner(k, u, v, prof, seg, c, c2 = null, a0 = 0) {
  const cs = []; for (let i = 0; i <= seg; i++) { const a = a0 + (TAU * i) / seg; cs.push([Math.cos(a), Math.sin(a)]); }
  for (let j = 0; j + 1 < prof.length; j++) { const [r0, y0] = prof[j], [r1, y1] = prof[j + 1], e = Math.abs(y1 - y0) < 1e-4 ? (r1 < r0 ? 1 : -1) : (r0 - r1) / (y1 - y0);
    for (let i = 0; i < seg; i++) { const p = cs[i], q = cs[i + 1], n = [p[0] + q[0], 2 * e, p[1] + q[1]], cc = c2 && i & 1 ? c2 : c;
      if (r0 < 1e-3) k.tri([u, y0, v], [u + p[0] * r1, y1, v + p[1] * r1], [u + q[0] * r1, y1, v + q[1] * r1], cc, n);
      else if (r1 < 1e-3) k.tri([u + p[0] * r0, y0, v + p[1] * r0], [u + q[0] * r0, y0, v + q[1] * r0], [u, y1, v], cc, n);
      else k.quad([u + p[0] * r0, y0, v + p[1] * r0], [u + q[0] * r0, y0, v + q[1] * r0], [u + q[0] * r1, y1, v + q[1] * r1], [u + p[0] * r1, y1, v + p[1] * r1], cc, n); } }
}

// Sütun. duzen: kor | ion | dor | tos. t: gövdenin duracağı yükseklik (kırık sütun için), yoksa tam boy başlığıyla.
export function kolon(k, u, v, y0, h, r, c, o = {}) {
  const { duzen = 'kor', t = null, seg = DT > 1 ? (r > 0.6 ? 18 : r > 0.3 ? 14 : 10) : 7, kaide = duzen !== 'dor', yiv = 1, cB = c } = o; if (k.hb) { k.hb.duzen = duzen; k.cyl(u, v, r, y0, y0 + h, c, 6); return; }
  const y1 = y0 + h, d = koy(c, 0.8), kr = t !== null, ust = kr ? t : y1;
  isle(k, 1, () => {
    const hb = kaide ? r * 1.0 : 0, hk = duzen === 'kor' ? r * 2.1 : duzen === 'ion' ? r * 1.0 : r * 0.95, gA = y0 + hb, gU = y1 - hk, inc = duzen === 'dor' ? 0.8 : 0.85;
    if (kaide) { k.box(u - r * 1.42, u + r * 1.42, y0 - 0.05, y0 + r * 0.34, v - r * 1.42, v + r * 1.42, cB, 'b'); if (DT > 1) doner(k, u, v, [[r * 1.36, y0 + r * 0.34], [r * 1.4, y0 + r * 0.5], [r * 1.16, y0 + r * 0.62], [r * 1.12, y0 + r * 0.76], [r * 1.24, y0 + r * 0.86], [r * 1.02, y0 + hb]], seg, cB); else doner(k, u, v, [[r * 1.34, y0 + r * 0.34], [r * 1.05, y0 + hb]], seg, cB); }
    const rr = (y) => { const q = Math.min(1, Math.max(0, (y - gA) / (gU - gA || 1))); return r * (1 - (1 - inc) * Math.pow(q, 1.5)); }, gs = Math.min(gU, ust), ara = DT > 1 ? [0, 0.4, 0.75, 1] : [0, 1];
    if (gs > gA) { doner(k, u, v, ara.map((q) => [rr(gA + (gs - gA) * q), gA + (gs - gA) * q]), seg, c, yiv ? d : null); if (kr) for (let i = 1; i + 1 < seg; i++) { const R = rr(gs), P = (j) => [u + R * Math.cos((TAU * j) / seg), gs, v + R * Math.sin((TAU * j) / seg)]; k.tri(P(0), P(i), P(i + 1), c, [0, 1, 0]); } }
    if (kr) return; const R = rr(gU);
    if (duzen === 'kor') { doner(k, u, v, [[R * 1.12, gU], [R * 1.02, gU + r * 0.12], [R * 1.1, gU + hk * 0.45], [R * 1.42, gU + hk * 0.84]], DT > 1 ? 8 : 6, d);
      if (DT > 1) for (let s = 0; s < 2; s++) for (let i = 0; i < 8; i++) { const a = (TAU * (i + s * 0.5)) / 8, w = 0.32, ya = gU + hk * (0.06 + s * 0.02), yb = gU + hk * (0.4 + s * 0.28), ro = R * (1.12 + s * 0.02), rd = R * (1.42 + s * 0.12), P = (aa, q, y) => [u + q * Math.cos(aa), y, v + q * Math.sin(aa)], n = [Math.cos(a), 0.2, Math.sin(a)]; k.quad(P(a - w, ro, ya), P(a + w, ro, ya), P(a + w * 0.6, rd, yb), P(a - w * 0.6, rd, yb), c, n); k.tri(P(a - w * 0.6, rd, yb), P(a + w * 0.6, rd, yb), P(a, rd * 1.12, yb - hk * 0.1), d, [n[0], 1, n[2]]); }
      if (DT > 1) for (const a of [0.785, 2.356, 3.927, 5.498]) k.cyl(u + Math.cos(a) * R * 1.62, v + Math.sin(a) * R * 1.62, r * 0.2, gU + hk * 0.62, gU + hk * 0.86, c, 5);
      k.box(u - r * 1.32, u + r * 1.32, gU + hk * 0.86, y1, v - r * 1.32, v + r * 1.32, c, ''); }
    else if (duzen === 'ion') { doner(k, u, v, [[R, gU], [R * 1.22, gU + hk * 0.45]], seg, d); const w = r * 1.45, e = r * 0.95; k.box(u - w * 0.8, u + w * 0.8, gU + hk * 0.42, gU + hk * 0.8, v - e, v + e, c, '');
      for (const s of [-1, 1]) { const q = r * 0.46; if (DT > 1) for (let i = 0; i < 8; i++) { const a = (TAU * i) / 8, b = (TAU * (i + 1)) / 8, m = (a + b) / 2, yc = gU + hk * 0.32, uc = u + s * w * 0.86; k.quad([uc + Math.cos(a) * q, yc + Math.sin(a) * q, v - e], [uc + Math.cos(b) * q, yc + Math.sin(b) * q, v - e], [uc + Math.cos(b) * q, yc + Math.sin(b) * q, v + e], [uc + Math.cos(a) * q, yc + Math.sin(a) * q, v + e], c, [Math.cos(m), Math.sin(m), 0]); for (const g of [-1, 1]) k.tri([uc, yc, v + g * e * 1.04], [uc + Math.cos(a) * q, yc + Math.sin(a) * q, v + g * e], [uc + Math.cos(b) * q, yc + Math.sin(b) * q, v + g * e], i & 1 ? d : c, [0, 0, g]); } else k.box(u + s * w * 0.86 - q * 0.8, u + s * w * 0.86 + q * 0.8, gU, gU + hk * 0.72, v - e, v + e, c, ''); }
      k.box(u - w * 0.92, u + w * 0.92, gU + hk * 0.8, y1, v - e * 1.12, v + e * 1.12, c, ''); }
    else { doner(k, u, v, [[R, gU], [R * 1.04, gU + hk * 0.18], [r * 1.24, gU + hk * 0.55]], seg, c); k.box(u - r * 1.28, u + r * 1.28, gU + hk * 0.55, y1, v - r * 1.28, v + r * 1.28, c, ''); }
  });
}

// Saçaklık: kutu yerine üç bantlı arşitrav, friz, diş sırası ve taşkın korniş. yuz: taşmanın olacağı yanlar ('nsew')
export function sacaklik(k, u0, u1, y0, y1, v0, v1, c, o = {}) {
  if (k.hb) return k.hb.parcali(u0, u1, y0, y1, v0, v1, (a, b, p, q) => sacaklik(k.hb.kit, a, b, y0, y1, p, q, k.hb.ton(c, (a + b) / 2, (p + q) / 2), o));
  const H = y1 - y0, { friz = null, dis = DT > 1, tas = Math.min(0.55, H * 0.45), yuz = 'nsew', trig = false } = o, d = koy(c, 0.86), E = (q) => [u0 - (yuz.includes('w') ? q : 0), u1 + (yuz.includes('e') ? q : 0), v0 - (yuz.includes('n') ? q : 0), v1 + (yuz.includes('s') ? q : 0)], B = (q, a, b, cc, atla = '') => { const [p, r, s, t] = E(q); k.box(p, r, y0 + H * a, y0 + H * b, s, t, cc, atla); };
  isle(k, 1, () => {
    if (DT > 1) { B(0, 0, 0.14, c, 't'); B(0.025, 0.14, 0.29, c, 't'); B(0.05, 0.29, 0.42, c, ''); } else B(0.02, 0, 0.42, c, '');
    B(0.0, 0.42, 0.68, friz || d, 't'); B(tas * 0.3, 0.68, 0.76, c, ''); B(tas, 0.82, 1, c, ''); B(tas * 0.34, 0.76, 0.82, d, 'bt');
    const [a, b, p, q] = E(tas * 0.3), adim = (L, w) => Math.max(1, Math.round(L / w));
    if (dis && H > 0.45) { const w = Math.max(0.26, H * 0.22), y = [y0 + H * 0.745, y0 + H * 0.825], e = tas * 0.32; for (const [yan, v] of [['n', p], ['s', q]]) if (yuz.includes(yan)) { const n = Math.min(260, adim(b - a, w * 2)), s = yan === 'n' ? -1 : 1; for (let i = 0; i < n; i++) { const m = a + ((b - a) * (i + 0.5)) / n; k.box(m - w / 2, m + w / 2, y[0], y[1], Math.min(v, v + s * e), Math.max(v, v + s * e), c, 'bt'); } }
      for (const [yan, u] of [['w', a], ['e', b]]) if (yuz.includes(yan)) { const n = Math.min(120, adim(q - p, w * 2)), s = yan === 'w' ? -1 : 1; for (let i = 0; i < n; i++) { const m = p + ((q - p) * (i + 0.5)) / n; k.box(Math.min(u, u + s * e), Math.max(u, u + s * e), y[0], y[1], m - w / 2, m + w / 2, c, 'bt'); } } }
    if (trig && DT > 1) { const w = H * 0.24; for (const [yan, v] of [['n', v0], ['s', v1]]) if (yuz.includes(yan)) { const n = Math.min(200, adim(u1 - u0, w * 2.5)), s = yan === 'n' ? -0.05 : 0.05; for (let i = 0; i <= n; i++) { const m = u0 + ((u1 - u0) * i) / n; k.box(m - w / 2, m + w / 2, y0 + H * 0.42, y0 + H * 0.68, Math.min(v, v + s), Math.max(v, v + s), c, 'bt'); } }
      for (const [yan, u] of [['w', u0], ['e', u1]]) if (yuz.includes(yan)) { const n = Math.min(80, adim(v1 - v0, w * 2.5)), s = yan === 'w' ? -0.05 : 0.05; for (let i = 0; i <= n; i++) { const m = v0 + ((v1 - v0) * i) / n; k.box(Math.min(u, u + s), Math.max(u, u + s), y0 + H * 0.42, y0 + H * 0.68, m - w / 2, m + w / 2, c, 'bt'); } } }
  });
}

// duvar düzleminde (f) eğik şerit: (s0,y0)–(s1,y1), kalınlık h (yukarı), çıkma t
const seritE = (k, f, s0, y0, s1, y1, h, t, c, D = 0.35) => { const a = [s0, y0], b = [s1, y1], F = (q, dy, tt) => k.FP(f, q[0], q[1] + dy, tt); k.quad(F(a, 0, t), F(b, 0, t), F(b, h, t), F(a, h, t), c, [f.n[0], 0, f.n[1]]); k.quad(F(a, h, t), F(b, h, t), F(b, h, -D), F(a, h, -D), c, [0, 1, 0]); k.quad(F(a, 0, t), F(b, 0, t), F(b, 0, 0), F(a, 0, 0), c, [0, -1, 0]); };
export { seritE };
// Üçgen (ya da yay) alınlık: f yüzünde [s0, s1], y'den başlar. derin: çatının geriye uzunluğu
export function alinlik(k, f, s0, s1, y, rise, derin, c, o = {}) {
  const { yay = false, akroter = true, kabartma = 0, cati = null, cT = koy(c, 0.84), h = Math.max(0.16, rise * 0.14), t = 0.28, delik = 0, cR = null } = o, sm = (s0 + s1) / 2; { const p = k.FP(f, sm, y, 0); k = asil(k, p[0], p[2], y); if (!k) return; }
  const N = yay ? (DT > 1 ? 9 : 5) : 2, P = [];
  for (let i = 0; i <= N; i++) { const q = i / N; P.push(yay ? [s0 + (s1 - s0) * q, y + rise * Math.sqrt(Math.max(0, 1 - (2 * q - 1) ** 2)) * 0.98 + 0.02] : [[s0, y], [sm, y + rise], [s1, y]][i]); }
  isle(k, 1, () => {
    for (let i = 0; i < N; i++) { const a = P[i], b = P[i + 1]; k.tri(k.FP(f, sm, y, 0), k.FP(f, a[0], a[1], 0), k.FP(f, b[0], b[1], 0), cT, [f.n[0], 0, f.n[1]]); seritE(k, f, a[0], a[1] - h * 0.2, b[0], b[1] - h * 0.2, h, t, c);
      if (derin > 0) k.quad(k.FP(f, a[0], a[1] + h * 0.8, t), k.FP(f, b[0], b[1] + h * 0.8, t), k.FP(f, b[0], b[1] + h * 0.8, -derin), k.FP(f, a[0], a[1] + h * 0.8, -derin), cati || c, [f.d[0] * (a[0] < sm ? -0.5 : 0.5), 1, f.d[1] * (a[0] < sm ? -0.5 : 0.5)]); }
    if (kabartma && DT > 1) { const n = kabartma; for (let i = 0; i < n; i++) { const q = (i + 0.5) / n, s = s0 + (s1 - s0) * (0.1 + 0.8 * q), yuk = (1 - Math.abs(2 * (0.1 + 0.8 * q) - 1)) * rise * 0.72; if (yuk < 0.25) continue; const p = k.FP(f, s, y, 0.1); heykel(k, p[0], p[2], y + 0.02, yuk, cR || c, 0); } }
    if (delik) for (const [d, w, hh] of [[0, delik, delik * 1.3], [-(s1 - s0) * 0.2, delik * 0.62, delik * 0.8], [(s1 - s0) * 0.2, delik * 0.62, delik * 0.8]]) { isle(k, 5, () => k.wq(f, sm + d - w / 2, sm + d + w / 2, y + rise * 0.1, y + rise * 0.1 + hh, 0.03, k.K(58, 48, 44))); for (const [a, b, e, g] of [[-w / 2 - 0.2, -w / 2, 0, hh], [w / 2, w / 2 + 0.2, 0, hh], [-w / 2 - 0.35, w / 2 + 0.35, hh, hh + 0.28]]) k.band(f, sm + d + a, sm + d + b, y + rise * 0.1 + e, y + rise * 0.1 + g, 0.14, c); }
    if (akroter) for (const [s, yy, b] of [[s0 + 0.2, y + h, 0.55], [sm, y + rise + h * 0.8, 1], [s1 - 0.2, y + h, 0.55]]) { const p = k.FP(f, s, yy, 0.05), w = Math.max(0.16, rise * 0.13) * b; k.box(p[0] - w * 0.7, p[0] + w * 0.7, yy - 0.1, yy + w * 0.6, p[2] - w * 0.7, p[2] + w * 0.7, c, 'b'); k.frustum(p[0], p[2], w * 0.5, yy + w * 0.6, w * 0.95, yy + w * 1.6, c); k.frustum(p[0], p[2], w * 0.95, yy + w * 1.6, 0, yy + w * 2.5, c); }
  });
}

// Giyimli heykel; y: ayak hizası, h: boy, yon: baktığı yön (derece)
export function heykel(k, u, v, y, h, c, yon = 0, o = {}) {
  k = asil(k, u, v, y + h * 0.5); if (!k) return; const S = DT > 1 ? 10 : 6, a = (yon * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a), d = koy(c, 0.84), at = (p, q) => [u + p * ca - q * sa, v + p * sa + q * ca];
  isle(k, o.mod ?? 1, () => { doner(k, u, v, [[h * 0.135, y], [h * 0.105, y + h * 0.28], [h * 0.115, y + h * 0.5], [h * 0.1, y + h * 0.6], [h * 0.135, y + h * 0.76], [h * 0.05, y + h * 0.84]], S, c, d, a); const b = at(0.01 * h, 0); doner(k, b[0], b[1], [[h * 0.03, y + h * 0.83], [h * 0.062, y + h * 0.89], [h * 0.066, y + h * 0.94], [0, y + h]], S, c, null, a);
    if (DT > 1) for (const s of [-1, 1]) { const p = at(h * 0.02, s * h * 0.15), q = at(h * (s > 0 ? 0.15 : 0.05), s * h * 0.13), w = h * 0.03; k.box(p[0] - w, p[0] + w, y + h * 0.52, y + h * 0.78, p[1] - w, p[1] + w, d, ''); if (s > 0) k.box(Math.min(p[0], q[0]) - w * 0.8, Math.max(p[0], q[0]) + w * 0.8, y + h * 0.5, y + h * 0.56, Math.min(p[1], q[1]) - w * 0.8, Math.max(p[1], q[1]) + w * 0.8, c, ''); } });
}
// Yazıtlı kaidesiyle heykel (cadde boylarında, meydanlarda)
export function kaideli(k, u, v, y, c, o = {}) { const { h = 2, kh = 1.3, w = 0.42, yon = 0, cH = c, bos = false } = o, yb = k.hb; if (yb && yb.yolda(u, v)) return; if (yb) k = yb.kit; isle(k, 1, () => { k.box(u - w * 1.2, u + w * 1.2, y - 0.4, y + 0.16, v - w * 1.2, v + w * 1.2, c, 'b'); k.box(u - w, u + w, y + 0.16, y + kh - 0.14, v - w, v + w, c, 'b'); k.box(u - w * 1.2, u + w * 1.2, y + kh - 0.14, y + kh, v - w * 1.2, v + w * 1.2, c, ''); }); if (!bos && !(yb && !yb.sag && yb.hs(u, v, 91) > 0.12)) heykel(k, u, v, y + kh, h, cH, yon, { mod: o.mod }); }

// Kapı: söve, lento, korniş; içi karanlık ya da kanatlı. s: orta, w × h: açıklık
// pencere ve kapı: arkasındaki duvar parçası gerçekten o yükseklikte mi (harabe.js çizdiği parçaları hb.dolu ile bildirir)
const duvarda = (k, f, p, y0, y1) => !k.hb || k.hb.dolu(p[0] - f.n[0] * 0.3, p[2] - f.n[1] * 0.3, y0, y1);
export function kapiCer(k, f, s, w, h, y, c, o = {}) { const { kanat = null, e = Math.max(0.16, w * 0.13), t = 0.14, bosluk = false, ust = true } = o; { const p = k.FP(f, s, y, 0); if (!duvarda(k, f, p, y, y + h)) return; k = asil(k, p[0], p[2], y + h); if (!k) return; }
  isle(k, 1, () => { k.band(f, s - w / 2 - e, s - w / 2, y, y + h, t, c); k.band(f, s + w / 2, s + w / 2 + e, y, y + h, t, c); k.band(f, s - w / 2 - e, s + w / 2 + e, y + h, y + h + e, t, c); if (ust) { k.band(f, s - w / 2 - e * 1.5, s + w / 2 + e * 1.5, y + h + e * 1.4, y + h + e * 2, t * 2.4, c); for (const g of [-1, 1]) k.band(f, s + g * (w / 2 + e * 0.9) - e * 0.25, s + g * (w / 2 + e * 0.9) + e * 0.25, y + h + e * 0.6, y + h + e * 1.4, t * 1.9, c); } });
  if (!bosluk) isle(k, kanat ? 4 : 5, () => { k.wq(f, s - w / 2, s + w / 2, y, y + h, 0.03, kanat || k.K(46, 38, 34)); if (kanat && DT > 1) { const d = koy(kanat, 0.6); k.wq(f, s - 0.03, s + 0.03, y, y + h, 0.05, d); for (const g of [-1, 1]) for (let i = 0; i < 3; i++) k.band(f, s + g * w * 0.25 - w * 0.17, s + g * w * 0.25 + w * 0.17, y + h * (0.06 + i * 0.32), y + h * (0.3 + i * 0.32), 0.07, d); } }); }
// Pencere; kemer: üstü yarım daire
export function pencere(k, f, s, w, h, y, c, o = {}) { const { kemer = false, cer = true, cam = k.K(52, 50, 54), t = 0.1, siv = 0 } = o, hw = w / 2; { const p = k.FP(f, s, y, 0); if (!duvarda(k, f, p, y, y + h)) return; k = asil(k, p[0], p[2], y + h); if (!k) return; }
  isle(k, 5, () => { if (kemer) k.archPane(f, s, hw, y, y + h - hw, cam, 0.03, DT > 1 ? 8 : 5, siv); else k.wq(f, s - hw, s + hw, y, y + h, 0.03, cam); });
  if (cer) isle(k, 1, () => { const e = Math.max(0.1, w * 0.12); if (kemer) { const n = DT > 1 ? 8 : 5, ys = y + h - hw; for (const g of [-1, 1]) k.band(f, s + g * (hw + e / 2) - e / 2, s + g * (hw + e / 2) + e / 2, y, ys, t, c); for (let i = 0; i < n; i++) { const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n, P = (r, q) => k.FP(f, s - Math.cos(q) * r, ys + Math.sin(q) * r * (1 + siv * 0.35), t); k.quad(P(hw, a), P(hw, b), P(hw + e, b), P(hw + e, a), c, [f.n[0], 0, f.n[1]]); } } else { k.band(f, s - hw - e, s - hw, y, y + h, t, c); k.band(f, s + hw, s + hw + e, y, y + h, t, c); k.band(f, s - hw - e, s + hw + e, y + h, y + h + e, t * 1.4, c); } k.band(f, s - hw - e, s + hw + e, y - e * 0.8, y, t * 1.6, c); }); }
// İçinde gerçek boşluklar olan duvar: D kalınlık, bos = [{s0, s1, y0, y1}] dikdörtgen açıklıklar
export function delikli(k, f, L, D, y0, yt, bos, c, cIc = c) {
  if (k.hb) { const hb = k.hb, S = [...new Set([0, L, ...bos.flatMap((b) => [b.s0, b.s1])])].sort((a, b) => a - b); for (let i = 0; i + 1 < S.length; i++) { const n = Math.max(1, Math.round((S[i + 1] - S[i]) / 1.4)); for (let j = 0; j < n; j++) { const a = S[i] + ((S[i + 1] - S[i]) * j) / n, b = S[i] + ((S[i + 1] - S[i]) * (j + 1)) / n, m = (a + b) / 2, p = k.FP(f, m, 0, -D / 2), t = hb.kes(p[0], p[2]), cc = hb.ton(c, p[0], p[2]); let y = y0, dur = false; for (const q of bos.filter((r) => r.s0 <= m && r.s1 >= m).sort((r, s) => r.y0 - s.y0)) { const u = Math.min(q.y0, t); if (u > y + 0.05) egikKutu(hb.kit, f, a, b, y, u, D, cc); if (!hb.sag || t < q.y1 + 0.4) { dur = true; break; } y = q.y1; } if (!dur && Math.min(yt, t) > y + 0.05) egikKutu(hb.kit, f, a, b, y, Math.min(yt, t), D, cc); } } return; }
  const S = [...new Set([0, L, ...bos.flatMap((b) => [b.s0, b.s1])])].sort((a, b) => a - b);
  for (let i = 0; i + 1 < S.length; i++) { const a = S[i], b = S[i + 1], m = (a + b) / 2; let y = y0; for (const q of bos.filter((r) => r.s0 <= m && r.s1 >= m).sort((r, s) => r.y0 - s.y0)) { if (q.y0 > y + 0.01) egikKutu(k, f, a, b, y, q.y0, D, c, cIc); y = q.y1; } if (yt > y + 0.01) egikKutu(k, f, a, b, y, yt, D, c); }
  for (const b of bos) k.quad(k.FP(f, b.s0, b.y1, 0), k.FP(f, b.s1, b.y1, 0), k.FP(f, b.s1, b.y1, -D), k.FP(f, b.s0, b.y1, -D), cIc, [0, -1, 0]); }
// niş: çerçeveli sığ girinti, içinde heykel
export function nis(k, f, s, w, h, y, c, o = {}) { const { hey = true, kemer = true, ic = koy(c, 0.62), yon = 0 } = o; { const p = k.FP(f, s, y, 0); if (!duvarda(k, f, p, y, y + h)) return; k = asil(k, p[0], p[2], y + h); if (!k) return; } isle(k, 1, () => { if (kemer) k.archPane(f, s, w / 2, y, y + h - w / 2, ic, 0.02, DT > 1 ? 8 : 5); else k.wq(f, s - w / 2, s + w / 2, y, y + h, 0.02, ic); }); if (DT > 1) pencere(k, f, s, w, h, y, c, { kemer, cam: ic, t: 0.09 }); if (hey) { const p = k.FP(f, s, y, 0.16); isle(k, 1, () => k.box(p[0] - w * 0.3, p[0] + w * 0.3, y - 0.05, y + 0.22, p[2] - w * 0.3, p[2] + w * 0.3, c, 'b')); heykel(k, p[0], p[2], y + 0.22, h * 0.74, c, yon); } }
// saçak boyunca sıra süsler (antefiks) ve mahya
export function antefiks(k, a, b, y, c, adim = 1.3) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.min(220, Math.round(L / adim)); if (DT < 2 || k.hb) return; isle(k, 4, () => { for (let i = 0; i <= n; i++) { const t = i / n, u = a[0] + (b[0] - a[0]) * t, v = a[1] + (b[1] - a[1]) * t; k.box(u - 0.11, u + 0.11, y, y + 0.3, v - 0.11, v + 0.11, c, 'b'); } }); }
