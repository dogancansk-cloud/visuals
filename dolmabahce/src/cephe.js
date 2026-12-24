// Cephe parçaları. Her yüz kendi yerel çerçevesinde kurulur: s duvar boyunca, −v dışarı, y yukarı (yuzey() çerçeveyi açar).
import { MZ } from './kit.js?v=20261224a';
import { R, KAT1, KAT2, SACAK } from './ortak.js?v=20261224a';
const PI = Math.PI;
export const yuzey = (k, a, b, fn) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.at(a[0], a[1], (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / PI, 0, (q) => fn(q, L)); return L; };
// pencere camı ve ahşap çerçevesi: uv = [tip·2 + x, y], x ve y 0..1. tip 0: 2×4 · 1: 2×6 · 2: 4×6 · 3: iki kanatlı uzun kapı-pencere · 4: ikiz kemerli dar · 5: panjurlu
export function cam(q, s, w, y0, yb, d, tip, kem, K = R.PENC, Ky = R.YELP) {
  const a = s - w / 2, b = s + w / 2, T = tip * 2; q.quad([a, y0, d], [b, y0, d], [b, yb, d], [a, yb, d], K, [0, 0, -1], [[T, 0], [T + 1, 0], [T + 1, 1], [T, 1]]); if (kem === 'd' || !kem) return;
  const N = q.q > 1 ? 12 : 6, r = w / 2, e = kem === 'b' ? 0.42 : 1, P = []; for (let i = 0; i <= N; i++) { const t = (PI * i) / N; P.push([Math.cos(t), Math.sin(t)]); } if (kem === 'b') { q.face([[s, yb, d], ...P.map(([c, z]) => [s + r * c, yb + r * e * z, d])].slice(1), K, [0, 0, -1], P.map(([c, z]) => [T + 0.5 + c / 2, 1 - 0.02 * z])); return; }
  for (let i = 0; i < N; i++) q.face([[s, yb, d], [s + r * P[i][0], yb + r * P[i][1], d], [s + r * P[i + 1][0], yb + r * P[i + 1][1], d]], Ky, [0, 0, -1], [[0, 0], P[i], P[i + 1]]);
}
// kilit taşları: basık kemerin üstünde üç kama
const kilit = (q, s, w, y, h, K) => { for (const d of [-1, 0, 1]) { const x = s + d * w * 0.36, e = d * 0.09; q.quad([x - 0.13, y - (d ? 0.03 : 0), -0.09], [x + 0.13, y - (d ? 0.03 : 0), -0.09], [x + 0.17 + e, y + h, -0.09], [x - 0.17 + e, y + h, -0.09], K, [0, 0, -1]); q.quad([x - 0.17 + e, y + h, -0.09], [x + 0.17 + e, y + h, -0.09], [x + 0.17 + e, y + h, 0], [x - 0.17 + e, y + h, 0], K, [0, 1, 0]); for (const g of [-1, 1]) q.quad([x + g * 0.13, y, 0], [x + g * 0.13, y, -0.09], [x + g * 0.17 + e, y + h, -0.09], [x + g * 0.17 + e, y + h, 0], K, [g, 0, 0]); } };
// bir yüzün öbekleri: g = [['n', c0, c1, adet], ['k', c], ['p', c, en?], ['o', adet]] ; c'ler yüzün s ekseninde
export const TASUS = { al: R.SOKLE, z: R.BOSAJ, u: R.TAS, sv: R.TAS2, pen: R.PENC, yel: R.YELP, b1: 'iyon', b2: 'korint', ps: R.TAS2, kaf: R.KAFESB, sus: 1 };
export const PEMBEUS = { al: R.PEMBE2, z: R.PEMBE, u: R.PEMBE, sv: R.BEYAZ, pen: R.PENCK, yel: R.YELPK, b1: null, b2: null, ps: R.BEYAZ, kaf: R.KAFESB, sus: 0 };
export function yuz(k, a, b, G, U = TASUS, o = {}) {
  yuzey(k, a, b, (q, L) => {
    const alt = [], z1 = [], z2 = [], pan = [], son = q.q > 1, y1 = o.y1 ?? 18.05;
    const n1 = (c, i, w = 1.2) => { if (son) z1.push({ s: c, w, a: 5.4, b: 8.35, k: 'b', p: null, d: 0.26, f: U.sus ? null : U.sv, fw: 0.2, ft: 0.05 }); pan.push(() => { cam(q, c, w, 5.4, 8.35, son ? 0.26 : -0.03, 0, son ? 'b' : 'd', U.pen); if (son) q.box(c - w / 2 - 0.16, c + w / 2 + 0.16, 5.2, 5.4, -0.14, 0, U.sv, 's'); if (son && U.sus) kilit(q, c, w, 8.62, 0.5, U.sv); }); if (o.alt !== 0 && son) alt.push({ s: c, w: w + 0.1, a: 2.3, b: 3.8, k: 'd', p: U.kaf, n: [1, 1], d: 0.22, f: U.sv, fw: 0.12, ft: 0.05 }); };
    const n2 = (c, w = 1.2) => { if (son) z2.push({ s: c, w, a: 12.25, b: 15.5, k: 'd', p: null, d: 0.26, f: U.sv, fw: 0.17, ft: 0.06 }); pan.push(() => { cam(q, c, w, 12.25, 15.5, son ? 0.26 : -0.03, 1, 'd', U.pen); if (son) q.box(c - w / 2 - 0.3, c + w / 2 + 0.3, 15.86, 16.06, -0.24, 0, U.sv, 's'); if (son && U.sus) for (const d of [-1, 1]) q.box(c + d * (w / 2 + 0.17) - 0.08, c + d * (w / 2 + 0.17) + 0.08, 15.45, 15.86, -0.16, 0, U.sv, 's'); }); };
    const K = (c, w = 2.2) => { for (const [L_, y0, yb, t] of [[z1, 5.2, 8.9, 2], [z2, 12.25, 16.15, 2]]) { L_.push({ s: c, w, a: y0, b: yb, k: 'y', p: null, d: 0.34 }); pan.push(() => { cam(q, c, w, y0, yb, 0.34, t, 'y', U.pen, U.yel); q.yay([0, 0], [L, 0], c, yb, w / 2, 0.26, 0.1, U.sv); if (!son) return; q.yay([0, 0], [L, 0], c, yb, w / 2 + 0.26, 0.1, 0.17, U.sv); for (const d of [-1, 1]) { q.box(c + d * (w / 2 + 0.2) - 0.24, c + d * (w / 2 + 0.2) + 0.24, yb - 0.2, yb, -0.18, 0, U.sv, 's'); q.box(c + d * (w / 2 + 0.16) - 0.16, c + d * (w / 2 + 0.16) + 0.16, y0, yb - 0.2, -0.08, 0, U.sv, 'bts'); } if (U.sus) q.box(c - 0.16, c + 0.16, yb + w / 2 - 0.04, yb + w / 2 + 0.62, -0.26, 0, U.sv, 's'); }); } if (o.alt !== 0 && son) alt.push({ s: c, w: 1.4, a: 2.3, b: 3.3, k: 'y', p: U.kaf, n: [1, 1], d: 0.22, f: U.sv, fw: 0.12, ft: 0.05 }); };
    for (const g of G) {
      if (g[0] === 'n') { const [, c0, c1, n] = g; for (let i = 0; i < n; i++) { const c = n > 1 ? c0 + ((c1 - c0) * i) / (n - 1) : c0; n1(c); n2(c); } if (U.sus) { const s0 = Math.min(c0, c1) - 0.85, s1 = Math.max(c0, c1) + 0.85, w = s1 - s0; pan.push(() => { if (w > 3) { q.levha([0, 0], [L, 0], s0, s1, 9.36, 10.12, 0.03, R.AKANTUS); const m = w * 0.3; q.levha([0, 0], [L, 0], s0 + m, s1 - m, 16.62, 17.52, 0.03, R.AKANTUS, [0.8, 0, 0.2, 1]); for (const [p, r] of [[s0, s0 + m - 0.4], [s1 - m + 0.4, s1]]) q.levha([0, 0], [L, 0], (p + r) / 2 - 0.62, (p + r) / 2 + 0.62, 16.55, 17.6, 0.03, R.PANO); } else { const c = (s0 + s1) / 2; q.levha([0, 0], [L, 0], c - 0.62, c + 0.62, 16.55, 17.6, 0.03, R.PANO); } }); } }
      else if (g[0] === 'k') K(g[1], g[2]);
      else if (g[0] === 'p') { const [, c, w = 0.62] = g; pan.push(() => { if (!son) { for (const [y0, y1] of [[4.86, 10.38], [12.12, 18.0]]) q.kusak([0, 0], [L, 0], c - w / 2, c + w / 2, y0, y1, 0.13, U.ps); return; } q.plastir([0, 0], [L, 0], c, w, KAT1 + 0.06, 10.38, 0.13, U.ps, { bas: U.b1, basH: w * 0.62 }); q.plastir([0, 0], [L, 0], c, w * 0.92, 12.12, U.sus ? 18.02 : 18.2, 0.13, U.ps, { bas: U.b2, basH: w * 1.05 }); }); }
      else if (g[0] === 'o') { const n = g[1] || Math.max(0, Math.floor((L - 1.4) / 2.5)); for (let i = 0; i < n; i++) { const c = (L * (i + 0.5)) / n; n1(c); n2(c); if (o.ara && son && i % 2 === 0) { z2.push({ s: c, w: 0.9, a: 16.7, b: 17.4, k: 'd', p: [MZ.PENC, ...U.pen.slice(1)], d: 0.2, n: [1, 1], f: U.sv, fw: 0.1, ft: 0.04 }); } } }
      else if (g[0] === 'd') { const [, c, w = 1.6] = g; z1.push({ s: c, w, a: KAT1, b: 8.2, k: 'y', p: null, d: 0.4 }); pan.push(() => { cam(q, c, w, KAT1, 8.2, 0.4, 3, 'y', R.KAPIB, U.yel); q.yay([0, 0], [L, 0], c, 8.2, w / 2, 0.3, 0.14, U.sv); }); }
    }
    q.duvar([0, 0], [L, 0], o.y0 ?? 1.2, 4.6, U.al, o.alt === 0 ? [] : alt); q.duvar([0, 0], [L, 0], 4.6, 10.4, U.z, z1); q.duvar([0, 0], [L, 0], 10.4, 12.0, U.u); q.duvar([0, 0], [L, 0], 12.0, y1, U.u, z2); for (const f of pan) f();
  });
}
// kat silmeleri, frizler ve ana saçak: P çizgisi boyunca
export function silmeler(k, P, U = TASUS, kapali = 0) {
  const T = R.TAS2;
  if (U.sus) {
    k.silme(P, [[0.0, 4.42], [0.14, 4.5], [0.3, 4.62], [0.3, 4.8], [0.06, 4.9]], T, kapali);
    k.silme(P, [[0, 10.3], [0.12, 10.36], [0.2, 10.46], [0.06, 10.5], [0.06, 10.54, R.GIRLANT, 8.4], [0.06, 11.8], [0.16, 11.84, R.DENTIL, 1], [0.16, 11.98], [0.3, 12.0], [0.3, 12.12], [0, 12.16]], T, kapali);
    k.silme(P, [[0, 17.86], [0.1, 17.92], [0.1, 18.0], [0.06, 18.0, R.SERIT, 4.6], [0.06, 18.6], [0.16, 18.62, R.DENTIL, 1], [0.16, 18.8], [0.5, 18.84], [0.62, 18.92], [0.72, 19.04], [0.72, 19.12], [-0.6, 19.2, R.KURSUN]], T, kapali);
  } else {
    k.silme(P, [[0, 4.4], [0.16, 4.5], [0.16, 4.72], [0, 4.8]], U.sv, kapali); k.silme(P, [[0, 10.5], [0.14, 10.56], [0.2, 10.7], [0.2, 10.86], [0, 10.92]], U.sv, kapali); k.silme(P, [[0, 11.7], [0.14, 11.78], [0.14, 11.98], [0, 12.04]], U.sv, kapali);
    k.silme(P, [[0, 18.0], [0.1, 18.06], [0.1, 18.3], [0.3, 18.5], [0.34, 18.72], [0.62, 18.9], [0.7, 19.08], [0.7, 19.2], [-0.3, 19.3, R.CINKO]], U.sv, kapali);
  }
}
// tek dolu parapet (pembe cepheler)
export const parapetDuz = (k, P, kapali = 0, K = R.BEYAZ) => k.silme(P, [[-0.25, 19.2], [-0.25, 20.0], [-0.14, 20.04], [-0.14, 20.18], [-0.75, 20.24, R.CINKO], [-0.75, 19.3]], K, kapali);
// iki katlı sütunlu revak (loca): duvarda c0..c1 arası açık; arkadaki duvar der kadar içeride. sut: sütun merkezleri, ic: arka duvardaki açıklık merkezleri
export function loca(k, a, b, c0, c1, der, sut, ic, o = {}) {
  yuzey(k, a, b, (q, L) => {
    const { alt = KAT1, U = TASUS, K = R.DAMAR, r1 = 0.33, r2 = 0.27, h = 3.7, tepe = R.ALINLIK, uvk, cik = 0.5, kapi = -1, kor = 1, alinY = 19.15, iw = 2.0 } = o, KD = R.TAS2, w = c1 - c0; void L;
    for (const [y0, y1, top] of [[alt, 10.4, 10.3], [KAT2, 18.05, 17.9]]) {
      const O = ic.map((c, i) => ({ s: c - c0, w: iw, a: y0 + (y0 === alt ? (i === kapi ? 0 : 0.35) : 0.25), b: top - 1.9 - iw / 2 + 0.6, k: 'y', p: null, d: 0.3 })); q.duvar([c0, der], [c1, der], y0, y1, U.u, O); for (const x of O) { cam(q, x.s + c0, x.w, x.a, x.b, der + 0.3, y0 === alt && (x.s + c0 === ic[kapi] || kapi === -2) ? 3 : 2, 'y', U.pen, U.yel); q.at(0, der, 0, 0, (z) => { z.yay([0, 0], [1, 0], x.s + c0, x.b, x.w / 2, 0.24, 0.1, KD); }); }
      q.duvar([c0, 0], [c0, der], y0, y1, U.u); q.duvar([c1, der], [c1, 0], y0, y1, U.u); q.alan([[c0, 0], [c1, 0], [c1, der], [c0, der]], top, R.BEYAZ, [], -1); if (y0 !== alt) q.alan([[c0, -0.1], [c1, -0.1], [c1, der], [c0, der]], y0, R.MZEMIN);
      for (const s of sut) q.sutunD(s, 0.02, y0, y0 === alt ? 10.32 : 17.92, y0 === alt ? r1 : r2, K, { bas: y0 === alt ? (o.b1 || 'iyon') : (o.b2 || 'korint'), basH: (y0 === alt ? r1 : r2) * (y0 === alt ? 1.5 : 2.4), kur: 0, Kb: R.TAS2 });
    }
    q.alan([[c0, -0.3], [c1, -0.3], [c1, der], [c0, der]], alt, R.MZEMIN); q.box(c0, c1, 10.32, 12.0, -0.02, 0.5, U.u, ''); q.box(c0, c1, 17.92, 19.0, -0.02, 0.5, U.u, 't');
    // üst katta yıldız kafesli korkuluk
    if (kor) { const S = [c0, ...sut, c1].sort((p, r) => p - r); for (let i = 0; i + 1 < S.length; i++) { const p = S[i] + 0.22, r = S[i + 1] - 0.22; if (r - p < 0.6) continue; q.box(p, r, 12.0, 12.12, -0.09, 0.09, KD, 'b'); q.box(p, r, 12.84, 12.98, -0.12, 0.12, KD, ''); const n = Math.max(1, Math.round((r - p) / 0.72)); for (const z of [-0.04, 0.04]) q.quad([p, 12.12, z], [r, 12.12, z], [r, 12.84, z], [p, 12.84, z], R.YILDIZ, [0, 0, z], [[0, 0], [n, 0], [n, 1], [0, 1]]); } }
    q.alinlik([0, 0], [1, 0], c0 - 0.35, c1 + 0.35, alinY, h, 0.1, R.TAS2, tepe, { cik, der: o.catid ?? 4, uvk });
  });
}
