// Harimin içi. Taşıyıcı düzen (4 fil ayağı, 4 yarım kubbe, eksedralar: kıblede 2, öteki yönlerde 3) TDV İslâm Ansiklopedisi ve OSM; oranlar, renkler ve bezeme Doğancan'ın fotoğraflarından.
// Her yön aynı çerçevede kurulur: x = duvara bakınca sağ, d = merkezden duvara uzaklık. acı 0: kıble, 90: güneybatı, 180: avlu, 270: kuzeydoğu.
import { MZ } from './kit.js?v=20261224b';
import { O, R } from './ortak.js?v=20261224b';
const PI = Math.PI, TAU = 2 * PI, sin = Math.sin, cos = Math.cos, P = (x, y, d) => [x, y, -d], lerp = (a, b, t) => a + (b - a) * t;
const { r, R: RK, YM, d1, P: PA, pr, ys, yk, yt, W, G, J, yg, yb, yy, sb } = O;
export const YON = [0, 90, 180, 270];
const ip = (t, A) => { for (let i = 1; i < A.length; i++) if (t <= A[i][0] || i === A.length - 1) { const [a, b] = A[i - 1], [c, d] = A[i]; return b + ((d - b) * (t - a)) / (c - a); } };
// ---- ana kemer: ayaklı, hafif sivri; açıklık 23,5 m, tepe 31,1 m
const KE = 0.705, KR = r + KE, YA = 18.7, KL = YA - ys, KA = Math.acos(KE / KR), KH = KL + KR * KA;
const KN = 18, KT = KN + 2, yay = (w) => [-KE + KR * cos(KA * w), YA + KR * sin(KA * w)];            // yarım kemer: 2 düz + 18 yay parçası; w: 0 üzengi, 1 tepe
const kemYol = (s) => { const i = s * 2 * KT, sag = i > KT, j = sag ? 2 * KT - i : i, [x, y] = j < 2 ? [r, ys + (KL * j) / 2] : yay((j - 2) / KN), l = j < 2 ? (KL * j) / 2 : KL + (KR * KA * (j - 2)) / KN; return [sag ? x : -x, y, sag ? 2 * KH - l : l]; };
const ENLEM = [0, 8, 16, ...Array.from({ length: 8 }, (_, i) => 16 + (53 * (i + 1)) / 8), ...Array.from({ length: 4 }, (_, i) => 69 + (21 * (i + 1)) / 4)];      // yarım kubbenin enlem halkaları (derece)
const elips = (th) => [r * cos(th), d1 + sb * sin(th)], TJ = Math.acos(J / r), EJ = elips(TJ);
const EKS = [{ A: [-r, d1], B: [-EJ[0], EJ[1]], t: [PI, PI - TJ], dep: 0.9 }, { A: [-EJ[0], EJ[1]], B: [EJ[0], EJ[1]], t: [PI - TJ, TJ], dep: (W - EJ[1]) / EJ[0], orta: 1 }, { A: [EJ[0], EJ[1]], B: [r, d1], t: [TJ, 0], dep: 0.9 }].map((e) => { const L = Math.hypot(e.B[0] - e.A[0], e.B[1] - e.A[1]), T = [(e.B[0] - e.A[0]) / L, (e.B[1] - e.A[1]) / L]; return { ...e, n: e.orta ? 16 : 20, ro: L / 2, T, N: [-T[1], T[0]], M: [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2] }; });
const eksN = (e, s, c, k = 1) => { const a = -e.ro * cos(PI * s) * c * k, b = e.dep * e.ro * sin(PI * s) * c * k; return [e.M[0] + e.T[0] * a + e.N[0] * b, e.M[1] + e.T[1] * a + e.N[1] * b]; };
const BOY = EKS.flatMap((e) => Array.from({ length: e.n }, (_, j) => 1 - lerp(e.t[0], e.t[1], j / e.n) / PI)).concat(1), sira = (L, u) => { const x = u * (L.length - 1), i = Math.min(L.length - 2, Math.floor(x)); return lerp(L[i], L[i + 1], x - i); };      // yarım kubbenin boylamları eksedra eteğiyle bir
const on = (e, s) => { const f = PI * s, x = -e.ro * cos(f); return [e.M[0] + e.T[0] * x, ys + 5 * sin(f), e.M[1] + e.T[1] * x]; };      // eksedranın ön kemeri

export function fayaklar(k) {                                       // dört fil ayağı: çubuklu mermer gövde, hat kuşağı, kalem işli üst bölüm
  for (const a of YON) k.at(0, 0, a, 0, (q) => q.at(PA, -PA, 0, 0, (m) => {
    const n = 30, ns = m.q > 1 ? n * 4 : 40, gv = (s, y) => { const f = (s * n) % 1, d = m.q > 1 ? 1 - 0.05 * (1 - sin(PI * f)) : 1, g = y < 1.1 ? lerp(1.0, d, Math.min(1, Math.max(0, (y - 0.7) / 0.4))) : d; return pr * g; };
    m.yuz((s, t) => { const y = lerp(0.45, 8.25, t), z = gv(s, y); return [z * cos(TAU * s), y, z * sin(TAU * s)]; }, ns, m.q > 1 ? 7 : 1, R.MERMER, (p) => [p[0], 0, p[2]], (s, t) => [s * 15.7, t * 7.8]);
    m.torna(0, 0, [[pr + 0.32, 0], [pr + 0.32, 0.22], [pr + 0.12, 0.32], [pr + 0.12, 0.45], [pr - 0.1, 0.46]], R.MERMERG, 48); m.torna(0, 0, [[pr - 0.18, 8.2], [pr + 0.16, 8.3], [pr + 0.16, 8.42], [pr + 0.06, 8.45]], R.ALTINB, 48);
    const bant = (y0, y1, z, K, nx, ny) => m.yuz((s, t) => [z * cos(TAU * s), lerp(y0, y1, t), z * sin(TAU * s)], 48, Math.max(1, Math.round((y1 - y0) / 1.4)), K, (p) => [p[0], 0, p[2]], (s, t) => [-s * nx, t * ny]);
    bant(8.45, 9.5, pr + 0.05, R.AYAKYAZI, 4, 1); m.torna(0, 0, [[pr + 0.03, 9.5], [pr + 0.2, 9.58], [pr + 0.2, 9.76], [pr, 9.84]], R.KALEM, 48); bant(9.84, yk, pr - 0.02, R.AYAKUST, 5, 1.4);
    // üst silme: yuvarlaktan kareye; köşe kubbesine bakan köşesi pahlı, kubbenin eteğini delmez
    const kose = (s) => (cos(TAU * s) - sin(TAU * s)) / Math.SQRT2, kare = (s, h) => { const a = TAU * s, c = cos(a), z = sin(a), l = Math.min(h / Math.max(Math.abs(c), Math.abs(z), (Math.abs(c) + Math.abs(z)) / 1.62), 3.3 / Math.max(0.1, kose(s))); return [c * l, z * l]; };
    m.yuz((s, t) => { const z = pr - 0.09 * Math.max(0, Math.min(1, kose(s) * 3 - 1.4)), a = kare(s, 3.55), b = [z * cos(TAU * s), z * sin(TAU * s)], w = t * t; return [lerp(b[0], a[0], w), lerp(yk - 1.0, yk + 0.35, t), lerp(b[1], a[1], w)]; }, 48, 3, R.MUKARNAS, (p) => [p[0], -1, p[2]], (s, t) => [s * 7, t]);
    m.yuz((s, t) => { const h = lerp(3.55, 3.85, t), a = kare(s, h); return [a[0], lerp(yk + 0.35, ys, t), a[1]]; }, 48, 1, R.KORNIS, (p) => [p[0], 0, p[2]], (s, t) => [s * 6, t]); m.levha(Array.from({ length: 48 }, (_, i) => kare(i / 48, 3.845)), ys - 0.015, R.SIVA);
  }));
}
// kemer yüzü (d1 düzlemi): yarım kubbenin ön kenarı ile kemer eğrisi arası; iki kırık çizginin bütün köşelerinden geçer, kenarlara 5 mm biner
const YUZ = (() => { const A = ENLEM.map((f) => [r * cos((f * PI) / 180), yb + yy * sin((f * PI) / 180)]), B = Array.from({ length: KN + 1 }, (_, j) => yay(j / KN)), y = (L, x) => { for (let i = 1; i < L.length; i++) if (x >= L[i][0] - 1e-6) { const [a, b] = L[i - 1], [c, d] = L[i]; return d + ((b - d) * (x - c)) / (a - c); } return L[L.length - 1][1]; }; const X = [...new Set([...A, ...B].map((p) => +Math.abs(p[0]).toFixed(5)))].sort((a, b) => b - a), O = []; X.forEach((x, i) => { const f = y(A, x) - y(B, x); if (i) { const g = O[O.length - 1], d = g[1] - g[2]; if (d * f < 0) { const m = g[0] + ((x - g[0]) * d) / (d - f), h = y(A, m); O.push([m, h, h]); } } O.push([x, y(A, x), y(B, x)]); }); return O.map(([x, a, b]) => [x, Math.min(a, b) - 0.005, Math.max(a, b) + 0.005]); })();
export function anaKemerler(k) {                                    // dört büyük kemer ve pandantifler
  const X = YUZ.map((q) => q[0]), Y0 = YUZ.map((q) => q[1]), Y1 = YUZ.map((q) => q[2]);
  for (const a of YON) k.at(0, 0, a, 0, (q) => {
    q.yuz((s, t) => { const [x, y] = kemYol(s); return P(x, y, r + (d1 - r) * t); }, 2 * KT, 3, R.KEMER, (p) => [-p[0], 21 - p[1], 0], (s, t) => [kemYol(s)[2] / 7.1, t]);
    for (const z of [-1, 1]) for (const yon of [1, -1]) q.yuz((s, t) => P(z * sira(X, s), lerp(sira(Y0, s), sira(Y1, s), t), d1), X.length - 1, 1, R.KEMER, () => [0, 0, yon], (s, t) => [(sira(X, s) / r) * 2, t * 0.12]);
    const TT = (58 * PI) / 180, YC = 32.4, rc = 11.72, aci = (s) => { const i = s * 2 * KN, sag = i > KN, j = sag ? 2 * KN - i : i, [x, y] = yay(1 - j / KN), a = Math.atan2(x, r); return [sag ? a : PI / 2 - a, Math.hypot(x, r), y]; };      // yön, kemer ağzına uzaklık, kemer yüksekliği
    q.yuz((s, t) => { const [f, rb, yB] = aci(s), h = TT * (1 - t), l = rc + ((rb - rc) * (cos(h) - cos(TT))) / (1 - cos(TT)); return P(l * cos(f), yB + ((YC - yB) * sin(h)) / sin(TT), l * sin(f)); }, 2 * KN, 12, R.PANDANTIF, (p) => [-p[0], -0.4 * 12, -p[2]],
      (s, t, p) => { const S = 1 - aci(s)[0] / (PI / 2), tt = Math.min(1, (YC - p[1]) / 13.7), xe = -KE + Math.sqrt(Math.max(0, KR * KR - Math.max(0, p[1] - YA) ** 2)), se = Math.atan2(Math.max(0, xe), r) / (PI / 2), E = ip(tt, [[0, 0], [0.22, 0.12], [0.45, 0.225], [0.7, 0.35], [0.95, 0.46], [1, 0.5]]), w = 0.5 - se; return [w > 0.02 ? 0.5 + ((S - 0.5) / w) * (0.5 - E) : 0.5, 0.945 - tt * 0.945]; });
  });
}
// kubbe göbeğindeki madalyonun doku yeri. Fotoğrafta madalyon boyuna uzun çıkmış (0,56) ve sol ucunu komşu kemer örtüyor: yay 168 dereceye sıkıştırılır. s: 0 sol, 1 sağ; t: 0 etek, 1 tepe
const gobek = (s, t) => { const g = PI * 0.933 * (1 - s), u = 1.04 * (1 - t); return [0.5 + 0.56 * u * cos(g), 1 - u * sin(g)]; };
export function yarimKubbeler(k) {                                  // yarım kubbeler: 14'er pencere
  const n = BOY.length - 1, D = PI / 180, b = (u) => sira(BOY, u), F = (u, f) => { const s = b(u); return P(-r * cos(PI * s) * cos(f), yb + yy * sin(f), d1 + sb * sin(PI * s) * cos(f)); }, ic = (p) => [-p[0], 20 - p[1], -d1 - p[2]];
  for (const a of YON) k.at(0, 0, a, 0, (q) => {
    q.yuz((s, t) => F(s, 16 * D * t), n, 2, a === 0 ? R.KASNAK : R.KASNAKK, ic, (s, t) => [b(s) * 14, t]); q.yuz((s, t) => F(s, lerp(16, 64, t) * D), n, 8, R.YARIM, ic, (s, t) => [b(s) * 3.5 + 0.75, lerp(18, 64.2, t) / 56 - 13 / 56]);
    q.yuz((s, t) => F(s, lerp(64, 90, t) * D), n, 4, R.KUBBECIK, ic, (s, t) => gobek(b(s), t));
  });
}
export function eksedralar(k) {
  const D = PI / 180, k0 = 3 / 16;
  for (const a of YON) if (a) k.at(0, 0, a, 0, (q) => { for (const i of [0, 1]) { const b = (e, s) => { const [x, d] = eksN(e, s, 1, 1 - 0.5 / e.ro); return P(x, ys, d); }, A = b(EKS[i], 1), B = b(EKS[i + 1], 0), [x, d] = EKS[i].B; q.face([P(x, yk, d), A, B], R.KORNIS, [0, -0.3, 1], [[0.11, 0], [0, 1], [0.22, 1]]); q.face([P(x, ys, d), A, B], R.SIVA, [0, 1, 0]); } });      // iki eksedranın kornişi arasındaki kama
  for (const a of YON) k.at(0, 0, a, 0, (q) => EKS.forEach((e) => {
    const n = e.n, kible = a === 0 && e.orta, bak = () => [-e.N[0], -0.35, e.N[1]], E = (s) => { const [x, d] = elips(lerp(e.t[0], e.t[1], s)); return P(x, yb, d); }, Q = (s) => { const [x, y, d] = on(e, s); return P(x, y, d); };
    q.ara(Q, E, n, 4, R.KEMER, bak, (s, t) => [s * 1.6, 0.17 + t * 0.66]);
    const c = (s, y, m = 1) => { const [x, d] = eksN(e, s, 1, m); return P(x, y, d); }, U = (s) => (e.orta ? (s < k0 ? P(-J, yt, lerp(EJ[1], W, s / k0)) : s > 1 - k0 ? P(J, yt, lerp(W, EJ[1], (s - 1 + k0) / k0)) : P(lerp(-J, J, (s - k0) / (1 - 2 * k0)), yt, W)) : P(lerp(e.A[0], e.B[0], s), yt, lerp(e.A[1], e.B[1], s)));
    if (kible) {
      q.yuz((s, t) => { const [x, y, d] = on(e, s); return P(x, y, lerp(d, W, t)); }, n, 3, R.KEMER, (p) => [-p[0], 17 - p[1], 0], (s, t) => [s * 2, t]);
      q.yuz((s, t) => P(-J * cos(PI * s), ys + t * 5 * sin(PI * s), W), n, 4, R.KALEM, () => [0, 0, 1], (s, t, p) => [p[0] / 0.9, p[1] / 3]);
      for (const [x, w, y0, y1] of [[0, 1.15, 15.95, 19.6], [-2.5, 0.95, 15.95, 18.7], [2.5, 0.95, 15.95, 18.7]]) cam(q, x, W - 0.05, w, y0, y1, R.V3, 0.16);
      return;
    }
    const F = (s, f, m = 1) => { const [x, d] = eksN(e, s, cos(f) * m); return P(x, ys + 5 * sin(f), d); }, ice = (p) => { const x = p[0] - e.M[0], d = -p[2] - e.M[1]; return [-x, 17 - p[1], d]; };
    q.yuz((s, t) => F(s, 52 * D * t), n, 5, R.ALAN, ice, (s, t) => [s * 12, t * 5]); q.yuz((s, t) => F(s, lerp(52, 90, t) * D), n, 4, R.KUBBECIK2, ice, gobek);
    for (let i = 0; i < 5; i++) { const s0 = (i + 0.5) / 5, ds = 0.86 / (e.ro * PI * (e.orta ? 0.85 : 0.95)); q.yuz((s, t) => F(s0 + (s - 0.5) * 2 * ds, lerp(0.8, 34, t) * D, 0.99), 6, 4, R.EKSP, ice, (s, t) => [s, t]); }
    // eteğindeki silme ve altındaki mukarnaslı geçiş
    q.ara((s) => c(s, yk), (s) => c(s, ys, 1 - 0.5 / e.ro), n, 1, R.KORNIS, bak, (s, t) => [(s * e.ro * PI) / 4.4, t]); q.ara(U, (s) => c(s, yk), n, 4, R.MUKARNAS, e.orta ? (p) => [-p[0], -2, 1] : () => [-e.N[0], 0.6, e.N[1]], (s, t) => [s * e.ro, t * 1.6]);
    q.yuz((s, t) => { const [x, d] = eksN(e, s, 1, lerp(1 - 0.5 / e.ro, 1, t)); return P(x, ys, d); }, n, 1, R.SIVA, () => [0, 1, 0], (s, t) => [s * 14, t]);
  }));
}
// duvara gömülü renkli pencere: alçı çerçeve + cam (düzlem d, odaya bakar)
function cam(q, x, d, w, y0, y1, K, f = 0.16) { q.pano([x + w / 2 + f, -d], [x - w / 2 - f, -d], 0, w + 2 * f, y0 - f, y1 + f * 0.4, 0, [MZ.SIVA, 226, 222, 210]); q.pano([x + w / 2, -d], [x - w / 2, -d], 0, w, y0, y1, 0.03, K); }
export function kubbe(k) {                                          // ana kubbe: kasnakta 28 pencere, lacivert hat kuşağı, 16 dilim
  const D = PI / 180, n = k.q > 1 ? 56 : 28, F = (s, f) => [RK * cos(f) * cos(TAU * s), YM + RK * sin(f), RK * cos(f) * sin(TAU * s)], ic = (p) => [-p[0], 26 - p[1], -p[2]], alt = 24.489;
  k.yuz((s, t) => F(s, lerp(6.7, 23.7, t) * D), n, 3, R.KASNAK, ic, (s, t) => [-s * 28, t]);
  k.yuz((s, t) => F(s, lerp(23.7, 90, t) * D), n, 14, R.KUBBE, ic, (s, t) => { const f = lerp(23.7, 90, t), l = Math.min(0.998, (90 - f) / (90 - alt)); return [0.5 + 0.5 * l * cos(TAU * s), 0.5 - 0.5 * l * sin(TAU * s)]; });
  k.torna(0, 0, [[11.3, 32.35], [11.3, 32.55], [11.72, 32.6]], [MZ.SIVA, 150, 120, 100], n, { ice: true }); k.torna(0, 0, [[11.72, 32.3], [11.3, 32.35]], [MZ.SIVA, 120, 96, 84], n, { ice: true });
}
// çift yüzlü, sivri kemerli taşıyıcı duvar
function kemerli(q, a, b, w, y0, y1, th, o = {}) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, n = [dv, -du], of = (p, t) => [p[0] + n[0] * t, p[1] + n[1] * t], A = { s: o.s || L / 2, w, a: y0, b: y0 + 0.02, k: o.k || 0.82, p: null, d: th, kr: o.kr || R.KALEM2, esiksiz: 1 }; q.duvar(of(a, th / 2), of(b, th / 2), y0, y1, o.K || R.KALEM2, [A]); q.duvar(of(b, -th / 2), of(a, -th / 2), y0, y1, o.K || R.KALEM2, [{ ...A, s: L - A.s, d: 0 }]); const S = (l, t) => [a[0] + du * l + n[0] * t, y0, a[1] + dv * l + n[1] * t]; for (const [l0, l1] of [[0, A.s - w / 2], [A.s + w / 2, L]]) if (l1 - l0 > 0.02) q.quad(S(l0, th / 2), S(l1, th / 2), S(l1, -th / 2), S(l0, -th / 2), o.K || R.KALEM2, [0, -1, 0]); if (o.uc) for (const [l, z] of [[0, -1], [L, 1]]) { const p = S(l, th / 2), s = S(l, -th / 2); q.quad(p, s, [s[0], y1, s[2]], [p[0], y1, p[2]], o.K || R.KALEM2, [du * z, 0, dv * z]); } if (o.ust) q.quad(...[[0, 0], [L, 0], [L, -th / 2], [0, -th / 2]].map(([l, t]) => { const p = S(l, t); p[1] = y1; return p; }), o.K || R.KALEM2, [0, 1, 0]); }
export function yanAcikliklar(k) {                                  // fil ayaklarını duvarlara bağlayan kemerler, yüksek sütunlar, yan tonozlar, köşe kubbeleri
  const D = PI / 180, pv = (x, d) => [x, -d];
  for (const a of YON) k.at(0, 0, a, 0, (q) => {
    const kible = a === 0, h = 8.3;
    for (const z of [-1, 1]) {
      const X = (x) => z * x, ce = (p, s) => (z > 0 ? [p, s] : [s, p]);
      if (kible) { q.kutle(X(J) - 0.55, X(J) + 0.55, -W, -G + 0.35, 0, yk, R.MERMERG, {}, 'n'); q.box(X(J) - 0.6, X(J) + 0.6, 8.9, 9.15, -W, -G + 0.4, R.KALEM, ''); q.kutle(X(J) - 0.56, X(J) + 0.56, -W, -G + 0.36, 9.15, yk, R.KALEM, {}, 'n'); q.box(X(J) - 0.75, X(J) + 0.75, yk, ys - 0.015, -W, -G + 0.55, R.KORNIS, ''); }
      else { q.sutun(X(J), -G, 0, h, 0.56, R.MERMER, { bh: 1.15, bas: 1.45, n: 18 }); q.box(X(J) - 0.52, X(J) + 0.52, h, yt, -G - 0.52, -G + 0.52, R.KALEM2, ''); }
      q.sutun(X(PA), -G, 0, h, 0.56, R.GRANIT, { bh: 1.15, bas: 1.45, n: 18 });
      const T = EKS[2].T, LK = 2 * EKS[2].ro + 0.5; kemerli(q, ...ce(pv(X(J), EJ[1]), pv(X(r + T[0] * 0.5), d1 + T[1] * 0.5)), 8.0, h, yt, 0.9, { s: z > 0 ? 5.55 : LK - 5.55, ust: 1 }); kemerli(q, ...ce(pv(X(J), G), pv(X(PA), G)), 8.0, h, yt, 0.9);
      kemerli(q, ...ce(pv(X(PA), G), pv(X(PA), 16.4)), 5.0, h, yt, 0.9, { s: z > 0 ? G - 19.6 : 19.6 - 16.4 }); for (const x of kible ? [PA] : [J, PA]) kemerli(q, ...ce(pv(X(x), W), pv(X(x), G)), 2.3, h, yt, 0.9, { s: (W - G) / 2 + (z > 0 ? -0.2 : 0.2), k: 1.1 });
      for (const [p, s] of [[[X(J), G], [X(12.05), 14.87]], [[X(J), G], [X(PA), G]], [[X(PA), G], [X(PA), 16.7]], [[X(J), G], [X(J), W]], [[X(PA), G], [X(PA), W]]]) q.cubuk(P(p[0], h + 0.13, p[1]), P(s[0], h + 0.13, s[1]), 0.1, R.KIRIS);
      const tonoz = (A, h1, f) => q.yuz((s, t) => { const x = lerp(lerp(A[0][0], A[1][0], s), lerp(A[3][0], A[2][0], s), t), d = lerp(lerp(A[0][1], A[1][1], s), lerp(A[3][1], A[2][1], s), t); return P(X(x), yt - 0.35 + h1 * f(s) * (1 - (2 * t - 1) ** 2), d); }, 8, 6, R.KALEM2, () => [0, -1, 0], (s, t, p) => [p[0], p[2]]);
      tonoz([[J, G], [PA, G], [PA, 15.6], [12.05, 14.87]], 1.15, (s) => 6.75 * s * s * (1 - s)); tonoz([[J, W], [PA, W], [PA, G], [J, G]], 0.8, (s) => 1 - (2 * s - 1) ** 2);      // eksedra tarafı alçak başlar: mukarnasın önüne çıkmaz
    }
    // sağ köşe kubbesi (dört yönde birer tane)
    const cx = 20.2, hh = 5.95, rr = 4.95, F = (s, f) => P(cx + rr * cos(f) * cos(TAU * s), 15.9 + rr * 0.96 * sin(f), cx + rr * cos(f) * sin(TAU * s)), ic = (p) => [cx - p[0], 15 - p[1], -cx - p[2]];
    q.yuz((s, t) => { const c = cos(TAU * s), z = sin(TAU * s), m = lerp(hh / Math.max(Math.abs(c), Math.abs(z)), rr, 1 - (1 - t) ** 1.6); return P(cx + m * c, lerp(yt - 0.2, 14.9, t), cx + m * z); }, 32, 4, R.KEMER, ic, (s, t) => [s * 6, 0.17 + t * 0.66]);
    q.torna(cx, -cx, [[rr, 14.9], [rr - 0.25, 15.0], [rr - 0.25, 15.2], [rr, 15.3], [rr, 15.9]], R.KALEM, 32, { ice: true }); q.yuz((s, t) => F(s, 50 * D * t), 32, 5, R.ALAN, ic, (s, t) => [s * 20, t * 5]); q.yuz((s, t) => F(s, lerp(50, 90, t) * D), 32, 4, R.KUBBECIK2, ic, (s, t) => gobek(Math.abs(1 - 2 * s), t));
    for (let i = 0; i < 8; i++) { const s0 = (i + 0.5) / 8, w = 0.84 / (rr * TAU); q.yuz((s, t) => { const p = F(s0 + (s - 0.5) * 2 * w, lerp(1, 34, t) * D), m = 0.99; return [cx + (p[0] - cx) * m, p[1], -cx + (p[2] + cx) * m]; }, 4, 3, R.EKSP, ic, (s, t) => [s, t]); }
  });
}
export function duvarlar(k) {
  for (const a of YON) k.at(0, 0, a, 0, (q) => {
    const kible = a === 0, D = (y0, y1, K, ac = [], x0 = -W, x1 = W) => q.duvar([x1, -W], [x0, -W], y0, y1, K, ac.filter((o) => o.x > x0 && o.x < x1).map((o) => ({ ...o, s: x1 - o.x }))), ayna = (L) => [...L, ...L.map((x) => -x)];
    const alt = (x) => ({ x, w: 1.55, a: 0.75, b: 3.7, k: 'd', p: R.CAMIC, n: [3, 6], d: 0.75, kr: R.MERMER, f: R.MERMERG, fw: 0.2 }), vit = (x, w, y0, y1, K) => ({ x, w, a: y0, b: y1 - 0.5 * w * 1.05, k: 1.05, p: K, n: [1, 1], d: 0.3, kr: [MZ.SIVA, 230, 226, 214], f: [MZ.SIVA, 222, 218, 206], fw: 0.13, ft: 0.03 });
    if (kible) {
      for (const [x0, x1] of [[-W, -2.3], [2.3, W]]) { D(0, 4.4, R.MERMER, ayna([3.55, 7.4, 10.8, 17.6, 21.2, 24.2]).map(alt), x0, x1); D(4.4, 4.62, R.ALTINB, [], x0, x1); D(4.62, 5.15, R.MERMERG, [], x0, x1); }      // mihrabın arkası açık: niş duvarın içine girer
      D(5.15, 8.9, R.MERMERG, [...ayna([3.55]).map((x) => vit(x, 1.25, 5.5, 8.5, R.V3)), ...ayna([7.4, 10.8, 18.2, 22.2]).map((x) => vit(x, 1.35, 5.2, 8.5, x > 0 ? R.V1 : R.V3))]);
      D(8.9, yk, R.KALEM, [vit(0, 1.55, 9.65, 13.15, R.V2), ...ayna([3.0]).map((x) => vit(x, 1.3, 9.65, 12.9, R.V1))], -J, J); q.pano([4.2, -W], [-4.2, -W], 0, 8.4, 13.42, 14.1, 0.05, R.HATKUSAK, [0, 0, 2, 1]); q.kusak([J, -W], [-J, -W], 0.2, 2 * J - 0.2, 13.36, 13.42, 0.08, R.ALTINB); q.kusak([J, -W], [-J, -W], 0.6, 2 * J - 0.6, 8.9, 9.15, 0.3, R.KALEM); q.yuz((s, t) => P(lerp(-J, J, s), lerp(yk, ys, t), W - 0.55 * t), 8, 1, R.KORNIS, () => [0, 0, 1], (s, t) => [s * 2.3, t]); q.levha([[0.75 - J, -W], [J - 0.75, -W], [J - 0.75, -W + 0.55], [0.75 - J, -W + 0.55]], ys, R.SIVA);
      for (const [x0, x1] of [[-W, -J], [J, W]]) D(8.9, yt, R.KALEM2, ayna([7.4, 10.8, 18.2, 22.2]).map((x) => vit(x, 1.2, 9.5, 11.9, R.V3)), x0, x1);
    } else {
      const avlu = a === 180, kapi = avlu ? { x: 0, w: 3.0, a: 0, b: 4.3, k: 0.35, p: R.KAPIK, n: [3, 5], d: 0.8, kr: R.MERMER, f: R.MERMER, fw: 0.45, esiksiz: 1 } : { x: a === 90 ? 14.25 + 6 : -20.2, w: 2.1, a: 0, b: 3.3, k: 0.4, p: R.KAPI, n: [2.1, 3.6], d: 0.7, kr: R.MERMER, f: R.MERMER, fw: 0.35, esiksiz: 1 };
      D(0, 0.75, R.MERMER, []); D(0.75, 4.3, R.MERMERG, ayna(avlu ? [4.0, 7.5, 11.0, 17.6, 20.6, 23.8] : [0.001, 3.6, 7.4, 11.0, 17.4, 23.4]).filter((x, i, A) => A.findIndex((y) => Math.abs(y - x) < 0.1) === i && Math.abs(x - kapi.x) > 2.4).map(alt)); q.at(0, 0, 0, 0, (m) => { const L = [[kapi.x + kapi.w / 2 + 0.6, -W + 0.12], [kapi.x - kapi.w / 2 - 0.6, -W + 0.12]]; m.duvar(...L, 0, 5.0, R.MERMER, [{ ...kapi, s: kapi.w / 2 + 0.6, d: 0.1 }]); m.kusak(...L, 0, kapi.w + 1.2, 5.0, 5.2, 0.12, R.MERMERS); m.box(L[1][0], L[0][0], 0, 5.0, -W, -W + 0.12, R.MERMER, 'bnst'); }); D(4.3, yg, R.CINI_A);
      D(yg, 9.55, R.CINI_B, ayna([0.001, 2.75, 7.4, 10.6, 17.8, 22.6]).filter((x, i, A) => A.findIndex((y) => Math.abs(y - x) < 0.1) === i).map((x) => ({ x, w: 1.25, a: yg + 0.55, b: yg + 2.6, k: 'd', p: R.CAMIC, n: [2, 4], d: 0.6, kr: R.MERMER, f: R.MERMER, fw: 0.18 }))); D(9.55, 9.8, R.KALEM); q.kusak([W, -W], [-W, -W], 0, 2 * W, 9.55, 9.72, 0.12, R.KORNIS);
      D(9.8, yt, R.KALEM2, [vit(0, 1.35, 9.95, 12.2, R.V2), ...ayna([2.75]).map((x) => vit(x, 1.15, 9.95, 11.9, R.V3)), ...ayna([7.4, 10.6, 18.0, 22.4]).map((x) => vit(x, 1.15, 9.95, 11.8, Math.abs(x) > 12 ? R.V1 : R.V3))]);
    }
  });
}
export function mahfil(k) {                                         // üç yönde dolanan üst mahfil: mermer sütunlar, iki renkli kemerler, şebeke korkuluk. Kemerler yüksek sütunların arasında üçer göz; köşeyi soldaki kanat örter
  const d = G + 0.05, ic = d - 0.25, al = d - 0.27, kk = d - 0.2;
  for (const [a, x0, x1] of [[90, -PA, d], [180, -d, d], [270, -d, PA]]) k.at(0, 0, a, 0, (q) => {
    const bas = x0 === -d, son = x1 === d, f0 = bas ? -ic : x0, f1 = son ? W : x1, m = Math.round((f1 - f0) / 1.5), S = [-d, -PA, -J, J, PA, d].filter((x) => x >= x0 && x <= x1);
    q.yuz((s, t) => P(lerp(f0, f1, s), yg, lerp(ic, W, t)), m, 3, R.HALI, () => [0, 1, 0], (s, t, p) => [p[0], p[2]]); q.yuz((s, t) => P(lerp(f0, f1, s), 5.5, lerp(ic, W, t)), m, 3, R.TAVAN, () => [0, -1, 0], (s, t, p) => [p[0], p[2]]);
    const g0 = bas ? -al : x0, g1 = son ? al : x1; q.quad(P(g0, 5.42, al), P(g1, 5.42, al), P(g1, yg + 0.04, al), P(g0, yg + 0.04, al), R.MERMER, [0, 0, 1]); q.quad(P(g0, 5.42, al), P(son ? d : g1, 5.42, al), P(son ? d : g1, 5.42, d), P(g0, 5.42, d), R.MERMER, [0, -1, 0]);
    for (let i = 0; i + 1 < S.length; i++) { const k0 = bas && i === 0, k1 = son && i === S.length - 2; q.revak([S[i], -d], [S[i + 1], -d], 3, 0, 3.55, 5.5, R.MERMER, { th: 0.42, r: 0.17, k: 1.15, K2: [[MZ.SIVA, 168, 96, 78], [MZ.MERMER, 222, 218, 206]], fw: 0.3, kur: 0.2, Kc: (j) => [R.GRANIT, R.MERMER, R.MERMERG][(i + j) % 3], dem: 1, uc: [0, k1 ? 1 : 0], ek: [k0 ? -0.21 : 0, k1 ? 0.21 : 0] }); }
    q.korkuluk([bas ? -kk : x0, -kk], [son ? kk : x1, -kk], yg, { h: 1.0, Kp: R.KORKULUK, K: R.MERMER, ar: 3.05, uc: [bas ? 0 : 1, 1] });
    if (a !== 180) { const x = a === 90 ? x0 : x1, z = a === 90 ? -1 : 1; q.korkuluk([x, -kk], [x, -W], yg, { h: 1.0, Kp: R.KORKULUK, K: R.MERMER, ar: 1.8, uc: [0, 0] }); q.quad(P(x, 5.5, al), P(x, 5.5, W), P(x, yg + 0.04, W), P(x, yg + 0.04, al), R.MERMER, [z, 0, 0]); }      // kıble tarafındaki uçlar
  });
}
export function zemin(k) { k.yuz((s, t) => [lerp(-W, W, s), 0, lerp(-W, W, t)], 40, 40, R.HALI, () => [0, 1, 0], (s, t, p) => [p[0], p[2]]); }

// ---- mihrap, minber, mahfiller, avizeler ----
export function mihrap(k) {
  k.at(0, -W, 0, 0, (q) => {
    const n = 14, w = 0.98; q.duvar([2.35, 0.42], [-2.35, 0.42], 0, 7.55, R.MERMER, [{ s: 2.35, w: 2 * w, a: 0, b: 3.7, k: 1.35, p: null, d: 0, esiksiz: 1 }]); q.kutle(-2.35, 2.35, 0, 0.42, 0, 7.55, R.MERMER, {}, 'ns'); q.box(-2.5, 2.5, 7.55, 7.8, 0, 0.62, R.MERMERS, '');
    q.yuz((s, t) => { const a = PI * s, y = lerp(0, 3.7, t); return [-w * cos(a), y, 0.42 - w * 1.05 * sin(a)]; }, n, 4, R.MERMERG, (p) => [-p[0], 0, 0.42 - p[2] + 0.1], (s, t) => [s * 3, t * 3.7]); q.yuz((s, t) => { const a = PI * s, f = (PI / 2) * t, c = cos(f); return [-w * cos(a) * c, 3.7 + 1.33 * sin(f), 0.42 - w * 1.05 * sin(a) * c]; }, n, 7, R.MUKARNAS, (p) => [-p[0], 3 - p[1], 0.52 - p[2]], (s, t) => [s * 2.2, t * 1.6]);
    q.levha(Array.from({ length: n + 1 }, (_, i) => [-w * cos((PI * i) / n), 0.42 - w * 1.05 * sin((PI * i) / n)]), 0.012, R.MERMERG);      // nişin tabanı
    // yaldızlı kitabe levhaları, şemse, tepelik ve iki yandaki alemli sütunçeler
    for (const [y0, y1, g] of [[5.35, 5.95, 1.5], [6.15, 6.75, 1.5]]) { q.pano([g, 0.42], [-g, 0.42], 0, 2 * g, y0, y1, 0.04, R.HATKUSAK); q.kusak([g, 0.42], [-g, 0.42], -0.08, 2 * g + 0.08, y1, y1 + 0.07, 0.09, R.ALTIN); q.kusak([g, 0.42], [-g, 0.42], -0.08, 2 * g + 0.08, y0 - 0.07, y0, 0.09, R.ALTIN); }
    for (const z of [-1, 1]) { q.torna(z * 2.1, 0.62, [[0.2, 0], [0.2, 0.3], [0.12, 0.4], [0.12, 7.6], [0.2, 7.75], [0.2, 7.95], [0.09, 8.05], [0.18, 8.3], [0.18, 8.45], [0.05, 8.65], [0.1, 8.85], [0.02, 9.2]], R.ALTIN, 12); q.kusak([z * 1.45 + 0.05, 0.42], [z * 1.45 - 0.05, 0.42], 0, 0.1, 0.4, 5.1, 0.05, R.ALTIN); }
    q.face([[-2.0, 7.8, 0.4], [2.0, 7.8, 0.4], [0, 9.2, 0.4]], R.TEPELIK, [0, 0, 1], [[0.015, 0.05], [0.985, 0.05], [0.5, 0.985]]);
    for (const z of [-1, 1]) { q.torna(z * 3.3, 1.5, [[0.42, 0], [0.42, 0.16], [0.2, 0.3], [0.16, 0.9], [0.26, 1.05], [0.26, 1.2], [0.1, 1.25]], R.ALTIN, 14); q.torna(z * 3.3, 1.5, [[0.2, 1.2], [0.19, 3.0], [0.02, 3.05]], [MZ.SIVA, 236, 228, 200], 14); }
  });
}
export function minber(k) {                                         // kıble duvarına dik; merdiven avlu tarafından çıkar
  k.at(6.35, -W + 0.15, 0, 0, (q) => {
    const M = R.MERMER, w = 0.72, H = 4.1, L0 = 1.9, L1 = 7.6, y = (v) => H * Math.max(0, Math.min(1, (L1 - v) / (L1 - L0)));
    for (const z of [-1, 1]) { const x = z * w; for (let i = 0; i < 6; i++) { const a = lerp(L0, L1 - 0.5, i / 6), b = lerp(L0, L1 - 0.5, (i + 1) / 6); q.quad([x, 0, a], [x, 0, b], [x, y(b) + 0.15, b], [x, y(a) + 0.15, a], M, [z, 0, 0]); { const i = x - z * 0.08, e = (v) => Math.max(0, y(v) - 0.3); q.quad([i, e(a), a], [i, e(b), b], [i, y(b) + 0.15, b], [i, y(a) + 0.15, a], M, [-z, 0, 0]); } q.quad([x, y(a) + 0.26, a], [x, y(b) + 0.26, b], [x, y(b) + 1.0, b], [x, y(a) + 1.0, a], R.KORKULUK, [z, 0, 0], [[i * 1.6, 0.05], [i * 1.6 + 1.6, 0.05], [i * 1.6 + 1.6, 0.95], [i * 1.6, 0.95]]); q.quad([x - z * 0.08, y(a) + 0.26, a], [x - z * 0.08, y(b) + 0.26, b], [x - z * 0.08, y(b) + 1.0, b], [x - z * 0.08, y(a) + 1.0, a], R.KORKULUK, [-z, 0, 0], [[i * 1.6, 0.05], [i * 1.6 + 1.6, 0.05], [i * 1.6 + 1.6, 0.95], [i * 1.6, 0.95]]); }
      for (const [d0, t] of [[0.15, 0.12], [1.0, 0.13]]) for (const [n, o] of [[[0, 1, 0], 0], [[z, 0, 0], 1], [[-z, 0, 0], 2], [[0, -1, 0], 3]]) { const a = [L0, y(L0) + d0], b = [L1 - 0.4, y(L1 - 0.4) + d0], xa = x + z * 0.05, xb = x - z * 0.12; if (o % 3 === 0) { const e = o ? 0 : t; q.quad([xa, a[1] + e, a[0]], [xa, b[1] + e, b[0]], [xb, b[1] + e, b[0]], [xb, a[1] + e, a[0]], M, n); } else { const u = o === 1 ? xa : xb; q.quad([u, a[1], a[0]], [u, b[1], b[0]], [u, b[1] + t, b[0]], [u, a[1] + t, a[0]], M, n); } }
      const xk = x + z * 0.015; q.quad([xk, 1.4, L0 + 0.25], [xk, 1.4, L0 + 1.6], [xk, 3.0, L0 + 0.7], [xk, 3.4, L0 + 0.25], R.KORKULUK, [z, 0, 0], [[0, 0], [1.4, 0], [0.6, 1], [0, 1]]); }
    q.basamak(-w + 0.08, w - 0.08, L0, L1 - 0.4, 0, H, 16, 'n', M); q.kutle(-w, w, 0, L0, 0, H, M, { e: [{ s: 0.95, w: 1.0, a: 0, b: 1.7, k: 1.2, p: null, d: 0.9, esiksiz: 1 }], w: [{ s: 0.95, w: 1.0, a: 0, b: 1.7, k: 1.2, p: null, d: 0.9, esiksiz: 1 }] }); q.box(-w, w, H - 0.02, H, 0, L0, M);
    // kapı ve taç
    for (const z of [-1, 1]) q.box(z * w - 0.14, z * w + 0.14, 0, 3.5, L1 - 0.45, L1 - 0.05, M); q.duvar([w + 0.14, L1 - 0.05], [-w - 0.14, L1 - 0.05], 2.3, 3.5, M, [{ s: w + 0.14, w: 1.16, a: 2.3, b: 2.32, k: 1.1, p: null, d: 0.4, esiksiz: 1 }]); q.duvar([-w - 0.14, L1 - 0.45], [w + 0.14, L1 - 0.45], 2.3, 3.5, M, [{ s: w + 0.14, w: 1.16, a: 2.3, b: 2.32, k: 1.1, p: null, d: 0, esiksiz: 1 }]); q.box(-w - 0.22, w + 0.22, 3.5, 3.75, L1 - 0.52, L1 + 0.02, R.ALTIN, ''); for (let i = 0; i < 5; i++) { const x = (i - 2) * 0.36, h = [0.3, 0.55, 0.85, 0.55, 0.3][i]; for (const g of [1, -1]) q.quad([x - 0.18, 3.75, L1 - 0.25], [x + 0.18, 3.75, L1 - 0.25], [x + 0.05, 3.75 + h, L1 - 0.25], [x - 0.05, 3.75 + h, L1 - 0.25], R.ALTIN, [0, 0, g]); }
    // köşk: dört sütun, yaldızlı sekizgen külah
    for (const x of [-1, 1]) for (const v of [0.2, L0 - 0.2]) q.sutun(x * (w - 0.12), v, H, H + 2.5, 0.075, R.MERMERG, { n: 10 }); for (const [a, b] of [[[-w - 0.06, L0], [w + 0.06, L0]], [[w + 0.06, 0], [-w - 0.06, 0]], [[-w, 0.06], [-w, L0 - 0.06]], [[w, L0 - 0.06], [w, 0.06]]]) kemerli(q, b, a, Math.hypot(a[0] - b[0], a[1] - b[1]) - 0.3, H + 2.5, H + 3.45, 0.12, { K: M, kr: M, k: 1.0, uc: 1 }); q.box(-w - 0.15, w + 0.15, H + 3.45, H + 3.7, -0.1, L0 + 0.15, R.ALTIN, ''); q.torna(0, L0 / 2, [[0.93, H + 3.7], [0.93, H + 4.3], [1.02, H + 4.35], [0.98, H + 4.45], [0.5, H + 6.4], [0.06, H + 8.0]], R.ALTIN, 8, { sm: false, a0: PI / 8, a1: PI / 8 + TAU }); q.alem(0, L0 / 2, H + 7.95, 0.42);
  });
}
export function muezzin(k) {                                        // müezzin mahfili: on sütun üstünde mermer kat
  k.at(9.9, -10.1, 0, 0, (q) => { const a = 2.7, y = 2.75; q.levha([[-a, -a], [a, -a], [a, a], [-a, a]], y + 0.465, R.HALI); q.levha([[-a, -a], [a, -a], [a, a], [-a, a]], y, R.MERMERG, -1); q.kutle(-a, a, -a, a, y, y + 0.45, R.MERMER); for (const [o, h0, h1] of [[0.12, 0.05, 0.16], [0.22, 0.3, 0.45]]) q.box(-a - o, a + o, y + h0, y + h1, -a - o, a + o, R.MERMER, '');
    const N = [[-a, -a], [0, -a], [a, -a], [a, -a / 3], [a, a / 3], [a, a], [0, a], [-a, a], [-a, a / 3], [-a, -a / 3]]; for (const [u, v] of N) q.torna(u * 0.93, v * 0.93, [[0.24, 0], [0.24, 0.2], [0.16, 0.3], [0.15, y - 0.35], [0.26, y - 0.1], [0.26, y]], R.MERMER, 8, { sm: false, a0: PI / 8, a1: PI / 8 + TAU }); for (const [p, s] of [[[-a, -a], [a, -a]], [[a, -a], [a, a]], [[a, a], [-a, a]], [[-a, a], [-a, -a]]]) q.korkuluk(p, s, y + 0.45, { h: 0.85, Kp: R.KORKULUK, K: R.MERMER, ar: 1.8, uc: [1, 0] }); });
}
export function hunkar(k) {                                         // hünkâr mahfili: kıble – kuzeydoğu köşesinde L biçimli, on sütunlu; altı yayınlardan, fotoğrafı yok
  const y = 4.6, A = [[-W, -W], [-PA - 0.6, -W], [-PA - 0.6, -19.4], [-19.6, -19.4], [-19.6, -PA - 0.4], [-W, -PA - 0.4]]; k.levha(A, y, R.HALI); k.levha(A, y - 0.5, R.TAVAN, -1);
  const e = 0.17, E = [[A[1], A[2], 0, e], [A[2], A[3], -e, e], [A[3], A[4], -e, e], [A[4], A[5], -e, 0]];      // son iki sayı: kenarın iki ucunda duvarın uzaması (köşede biri örter, öteki ona dayanır)
  E.forEach(([a, b, e0, e1], i) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(L / 2.6 + 1e-6)); k.revak(b, a, n, 0, 2.55, y + 0.05, R.MERMER, { th: 0.34, r: 0.15, k: 1.1, kur: 0.2, dem: 0, ust: 1, Kc: (i) => (i % 2 ? R.PORFIR : R.MERMER), uc: [1, 0], ek: [e1, e0] }); k.korkuluk(a, b, y, { h: 0.8, Kp: R.KORKULUK, K: R.MERMER, ar: 2.2, uc: [i ? 0 : 1, 1] });
    for (const [p, s] of [[a, b], [b, a]]) { const w = L / 0.62; k.quad([p[0], y + 0.8, p[1]], [s[0], y + 0.8, s[1]], [s[0], y + 1.42, s[1]], [p[0], y + 1.42, p[1]], [MZ.KAFES, 190, 142, 62], [s[1] - p[1], 0, p[0] - s[0]], [[0, 0], [w, 0], [w, 1], [0, 1]]); } k.at(a[0], a[1], (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / PI, 0, (q) => q.box(0, L, y + 1.42, y + 1.5, -0.05, 0.05, R.ALTIN, '')); });
  k.at(-22.6, -W + 0.02, 0, y, (q) => { q.duvar([0.95, 0.22], [-0.95, 0.22], 0, 3.1, R.CINI_A, [{ s: 0.95, w: 1.0, a: 0, b: 1.6, k: 1.3, p: R.MERMERG, d: 0.2, f: R.ALTIN, fw: 0.1, esiksiz: 1 }]); q.box(-1.05, 1.05, 3.1, 3.3, 0, 0.3, R.ALTIN, ''); });
}
const lamba = (k, u, y, v, s = 1) => { k.torna(u, v, [[0.002, y - 0.245 * s], [0.02, y - 0.24 * s], [0.045 * s, y - 0.18 * s], [0.07 * s, y - 0.06 * s], [0.06 * s, y + 0.05 * s], [0.085 * s, y + 0.12 * s], [0.004, y + 0.1 * s]], R.ISIK, 7); };
export function avizeler(k) {                                       // demir halkalar, cam kandiller; ortada kollu büyük avize. Teller kubbelerin yüzeyine kadar çıkar
  const D = R.DEMIR, halka = (q, u, v, rr, n, y, ns, t = 0.042) => { q.torna(u, v, [[rr - t, y - t], [rr + t, y - t], [rr + t, y + t], [rr - t, y + t], [rr - t, y - t]], D, ns, { sm: false }); for (let i = 0; i < n; i++) { const a = (i / n) * TAU; lamba(q, u + rr * cos(a), y - 0.19, v + rr * sin(a)); } }, tel = (q, a, b, r = 0.011) => q.cubuk(a, b, r, D);
  const tepe = YM + Math.sqrt(RK * RK - 2.2 * 2.2); halka(k, 0, 0, 9.6, 84, 4.5, 67); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; tel(k, [9.6 * cos(a), 4.5, 9.6 * sin(a)], [2.2 * cos(a), tepe, 2.2 * sin(a)]); }
  tel(k, [0, 4.7, 0], [0, YM + RK, 0], 0.03); k.torna(0, 0, [[0.04, 3.75], [0.24, 3.95], [0.32, 4.2], [0.2, 4.5], [0.08, 4.8], [0.14, 7.4], [0.05, 7.8]], R.ALTINB, 10); const n = 24; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, l = i % 2 ? 4.4 : 3.2; tel(k, [0.2 * cos(a), 4.35, 0.2 * sin(a)], [l * cos(a), 4.55, l * sin(a)], 0.02); lamba(k, l * cos(a), 4.42, l * sin(a), 1.2); if (i % 2) lamba(k, 0.55 * l * cos(a), 4.25, 0.55 * l * sin(a), 1.1); else tel(k, [l * cos(a), 4.55, l * sin(a)], [0.12 * cos(a), 7.6, 0.12 * sin(a)]); }
  for (const a of YON) k.at(0, 0, a, 0, (q) => { const h = (u, d, rr, m, y, ust) => { halka(q, u, -d, rr, m, y, 28); for (let i = 0; i < 6; i++) { const b = (i / 6) * TAU, x = 0.6 * cos(b), z = 0.6 * sin(b); tel(q, [u + rr * cos(b), y, -d + rr * sin(b)], [u + x, ust(x, z), -d + z]); } };
    h(0, 17.6, 3.6, 28, 4.5, (x, z) => yb + yy * Math.sqrt(1 - (x / r) ** 2 - ((17.6 - z - d1) / sb) ** 2)); h(20.2, 20.2, ...(a === 270 ? [1.6, 12, 8.4] : [2.4, 18, 4.5]), () => 15.9 + 4.752 * Math.sqrt(1 - (0.6 / 4.95) ** 2)); });      // hünkâr mahfilinin üstündeki halka yukarıda ve küçük
}
export function kandilSirasi(k) {                                   // silme üstündeki demir korkuluk ve küçük ampuller
  for (const a of YON) k.at(0, 0, a, 0, (q) => EKS.forEach((e) => { if (a === 0 && e.orta) return; const f = (s) => { const [x, d] = eksN(e, s, 1, 1 - 0.45 / e.ro); return P(x, ys, d); }, n = 12; for (let i = 0; i < n; i++) { const p = f(i / n), s = f((i + 1) / n); q.cubuk([p[0], ys + 0.55, p[2]], [s[0], ys + 0.55, s[2]], 0.018, R.DEMIR); q.cubuk(p, [p[0], ys + 0.6, p[2]], 0.016, R.DEMIR); q.torna(p[0], p[2], [[0.02, ys + 0.6], [0.06, ys + 0.66], [0.01, ys + 0.73]], R.ISIK, 5); } }));
}
export function esya(k) {                                           // ziyaretçi bölmesi (ahşap kafes), vaaz kürsüsü, büyük levhalar, rahleler
  const h = 1.05, y = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 1.9), g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / PI; k.at(a[0], a[1], g, 0, (q) => { for (const z of [-1, 1]) q.quad([0, 0.16, z * 0.03], [L, 0.16, z * 0.03], [L, h - 0.1, z * 0.03], [0, h - 0.1, z * 0.03], R.KAFES, [0, 0, z], [[0, 0], [L / 0.85, 0], [L / 0.85, 1], [0, 1]]); q.box(0, L, h - 0.1, h, -0.07, 0.07, R.KAPIK, ''); q.box(0, L, 0, 0.16, -0.06, 0.06, R.KAPIK); for (let i = 0; i <= n; i++) q.box((L * i) / n - 0.05, (L * i) / n + 0.05, 0, h + 0.06, -0.08, 0.08, R.KAPIK); }); };
  y([-22.4, 13.0], [-3.2, 13.0]); y([3.2, 13.0], [22.4, 13.0]);
  k.at(-13.3, -10.9, 45, 0, (q) => { const a = 0.75; q.kutle(-a, a, -a, a, 0.9, 1.0, R.KAPI); q.levha([[-a, -a], [a, -a], [a, a], [-a, a]], 1.0, R.KAPI); for (const [u, v] of [[-a, -a], [a, -a], [a, a], [-a, a]]) q.box(u - 0.06, u + 0.06, 0, 1.8, v - 0.06, v + 0.06, R.KAPIK); for (const [p, s] of [[[-a, -a], [a, -a]], [[a, -a], [a, a]], [[-a, a], [-a, -a]]]) { q.duvar(p, s, 1.0, 1.65, R.KAFES); q.duvar(s, p, 1.0, 1.65, R.KAFES); } });
  for (const [a, x] of [[90, 0], [270, 0]]) k.at(0, 0, a, 0, (q) => { q.pano([x + 1.15, -G + 0.42], [x - 1.15, -G + 0.42], 0, 2.3, 5.55, 7.05, 0.03, R.LEVHA); q.box(x - 1.21, x + 1.21, 5.49, 7.11, -G + 0.32, -G + 0.42, R.KAPIK, ''); });
}
export const PARCA = [['zemin', zemin], ['duvar', duvarlar], ['ayak', fayaklar], ['yan', yanAcikliklar], ['mahfil', mahfil], ['kemer', anaKemerler], ['eksedra', eksedralar], ['yarim', yarimKubbeler], ['kubbe', kubbe], ['mihrap', mihrap], ['minber', minber], ['muezzin', muezzin], ['hunkar', hunkar], ['avize', avizeler], ['kandil', kandilSirasi], ['esya', esya]];
