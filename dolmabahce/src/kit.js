// Dolmabahçe modeli için geometri yardımcıları (Topkapı sayfasındaki kitin genişletilmişi). Koordinat: saray çerçevesi (metre): u = kıyı boyunca doğu-kuzeydoğu, v = denize doğru, y = deniz seviyesinden yükseklik.
// Çerçevenin başı haritada (1809,6; −1726,5), dönüklüğü −20,613°. Her yüzeyin bir malzemesi vardır (malzeme.js); K = [malzeme, r, g, b].
export const SARAY = { ox: 1809.6, oz: -1726.5, aci: -20.613 };
export const MZ = { SIVA: 0, KESME: 1, KURSUN: 3, MERMER: 4, MZEMIN: 5, KALDIRIM: 6, ARNAVUT: 7, CIM: 8, ALTIN: 9, AHSAP: 10, CAM: 11, SU: 12, KIREMIT: 14, CIT: 16, TOPRAK: 17, PERDE: 29, SATEN: 31, DUZ: 32, ISIK: 33, CICEK: 34, CAKIL: 35, DEMIR: 37, KUMAS: 40, PARKE: 41, KENT: 42,
  TAS: 43, BOSAJ: 44, PENC: 45, YELPAZE: 46, DENTIL: 47, BABA: 48, YIV: 49, DAMAR: 50, KAFESB: 51, YILDIZ: 52, ASFALT: 53, KRISTAL: 54, SAAT: 55, YER: 56, CAMC: 57, ORGU: 58, CAMT: 59, HASIR: 30, F: 60, FI: 110 };
const PI = Math.PI, TAU = 2 * PI;
export class Kit {
  constructor(THREE, q = 2) { this.T = THREE; this.q = q; this.P = []; this.N = []; this.C = []; this.U = []; this.I = []; this.f = [0, 0, 0, 1, 0]; this.O = {}; this.dolgu = []; this.kapali = []; }      // q: ayrıntı (2 sayfa, 1 harita); O: çok tekrar eden parçaların (vazo, başlık, lamba) yerleri; dolgu: yapıların taban çizgileri; kapali: yürüyüşte girilmeyen havuzlar
  // yerel çerçeve: (u, v) noktasına taşı, a derece döndür, y kadar yükselt
  at(u, v, a, y, fn) { const f = this.f, r = (a * PI) / 180, c = Math.cos(r), s = Math.sin(r); this.f = [f[0] + u * f[3] - v * f[4], f[1] + y, f[2] + u * f[4] + v * f[3], f[3] * c - f[4] * s, f[4] * c + f[3] * s]; fn(this); this.f = f; return this; }
  // yerel (u, v) → saray çerçevesi
  yer(p) { const f = this.f; return [f[0] + p[0] * f[3] - p[1] * f[4], f[2] + p[0] * f[4] + p[1] * f[3]]; }
  _v(p, n, K, a, b) { const f = this.f; this.P.push(f[0] + p[0] * f[3] - p[2] * f[4], f[1] + p[1], f[2] + p[0] * f[4] + p[2] * f[3]); this.N.push(n[0] * f[3] - n[2] * f[4], n[1], n[0] * f[4] + n[2] * f[3]); this.C.push(K[1], K[2], K[3], K[0]); this.U.push(a, b); return this.P.length / 3 - 1; }
  _uv(p, n) { const f = this.f, y = p[1] + f[1]; if (Math.abs(n[1]) > 0.86) return [f[0] + p[0] * f[3] - p[2] * f[4], -(f[2] + p[0] * f[4] + p[2] * f[3])]; const h = Math.hypot(n[0], n[2]), tx = -n[2] / h, tz = n[0] / h; return [p[0] * tx + p[2] * tz, Math.abs(n[1]) < 0.12 ? y : y / Math.max(0.2, h)]; }
  // düz çokgen (dışbükey, 3+ köşe); h: dışa bakan yön ipucu; uv: köşe başına [a, b] (yoksa metre)
  face(Q, K, h, uv) {
    const a = Q[0], b = Q[1], c = Q[2], d = Q[3] || Q[2]; let e1 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], e2 = [d[0] - b[0], d[1] - b[1], d[2] - b[2]]; if (Q.length === 3) { e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; }
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const l = Math.hypot(...n); if (l < 1e-7) return; n = [n[0] / l, n[1] / l, n[2] / l];
    const flip = h && n[0] * h[0] + n[1] * h[1] + n[2] * h[2] < 0; if (flip) n = [-n[0], -n[1], -n[2]];
    const s = Q.map((p, i) => { const t = uv ? uv[i] : this._uv(p, n); return this._v(p, n, K, t[0], t[1]); });
    for (let i = 1; i + 1 < s.length; i++) flip ? this.I.push(s[0], s[i + 1], s[i]) : this.I.push(s[0], s[i], s[i + 1]);
  }
  quad(a, b, c, d, K, h, uv) { this.face([a, b, c, d], K, h, uv); }
  // kutu; skip: çizilmeyecek yüzler (b alt, t üst, n -v, s +v, w -u, e +u)
  box(u0, u1, y0, y1, v0, v1, K, skip = 'b', Kt = K) {
    const a = [u0, y0, v0], b = [u1, y0, v0], c = [u1, y0, v1], d = [u0, y0, v1], e = [u0, y1, v0], f = [u1, y1, v0], g = [u1, y1, v1], h = [u0, y1, v1];
    if (!skip.includes('b')) this.quad(a, b, c, d, K, [0, -1, 0]); if (!skip.includes('t')) this.quad(e, f, g, h, Kt, [0, 1, 0]);
    if (!skip.includes('n')) this.quad(a, b, f, e, K, [0, 0, -1]); if (!skip.includes('s')) this.quad(d, c, g, h, K, [0, 0, 1]); if (!skip.includes('w')) this.quad(a, d, h, e, K, [-1, 0, 0]); if (!skip.includes('e')) this.quad(b, c, g, f, K, [1, 0, 0]);
  }
  // çokgen levha: üst yüz + yan yüzler (delikli olabilir)
  alan(P, y, K, H = [], up = 1) { const V = (q) => q.map((p) => new this.T.Vector2(p[0], p[1])), t = this.T.ShapeUtils.triangulateShape(V(P), H.map(V)), A = [P, ...H].flat(); for (const [i, j, k] of t) this.face([[A[i][0], y, A[i][1]], [A[j][0], y, A[j][1]], [A[k][0], y, A[k][1]]], K, [0, up, 0]); }
  // ---- duvar: a → b (planda soldan dışarı bakar: doğuya giderken dış yüz kuzey). ac: açıklıklar
  // açıklık: { s: orta, w: en, a: alt, b: üzengi/üst, k: 'd' düz | 'y' yuvarlak | 's' sivri | 'b' basık, p: cam/kapı malzemesi (null: açık), d: derinlik, f: söve malzemesi, fw: söve eni, n: [en, boy] bölme }
  duvar(a, b, y0, y1, K, ac = [], o = {}) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.01 || y1 - y0 < 0.01) return; const du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, n = [dv, 0, -du], S = (s, y, t = 0) => [a[0] + du * s + n[0] * t, y, a[1] + dv * s + n[2] * t], top = o.top;
    if (this.q === 1) ac = ac.map((x) => (x.w < 1.7 && x.p ? { ...x, d: 0, f: null } : x));      // harita hâlinde küçük pencereler düz
    const O = ac.map((x) => ({ ...x, l: x.s - x.w / 2, r: x.s + x.w / 2, h: kemer(x.k || 'd', x.w / 2) })), xs = [0, L]; for (const x of O) xs.push(x.l, x.r); xs.sort((p, q) => p - q);
    const say = (x) => (x.k && x.k !== 'd' ? (this.q > 1 ? 10 : 6) : 1), yt = (x, s) => x.b + x.h(s - x.s);
    for (let i = 0; i + 1 < xs.length; i++) {
      const s0 = Math.max(0, xs[i]), s1 = Math.min(L, xs[i + 1]); if (s1 - s0 < 1e-3) continue; const m = (s0 + s1) / 2, C = O.filter((x) => x.l < m && x.r > m).sort((p, q) => p.a - q.a), N = C.reduce((p, x) => Math.max(p, say(x)), 1);
      for (let j = 0; j < N; j++) {
        let p = s0 + ((s1 - s0) * j) / N, q = s0 + ((s1 - s0) * (j + 1)) / N; if (N > 1) { const c = (t) => (1 - Math.cos(PI * t)) / 2; p = s0 + (s1 - s0) * c(j / N); q = s0 + (s1 - s0) * c((j + 1) / N); }
        let l0 = y0, l1 = y0; for (const x of [...C, null]) { const u0 = x ? x.a : y1, u1 = u0; if (u0 - Math.min(l0, l1) > 1e-3) this.quad(S(p, l0), S(q, l1), S(q, u1), S(p, u0), K, n); if (x) { l0 = yt(x, p); l1 = yt(x, q); } }
      }
    }
    for (const x of O) {
      const d = x.d ?? 0.25, Kr = x.kr || K, N = say(x), T = []; for (let j = 0; j <= N; j++) { const c = N > 1 ? (1 - Math.cos((PI * j) / N)) / 2 : j; const s = x.l + x.w * c; T.push([s, yt(x, s)]); }
      if (d > 0) { this.quad(S(x.l, x.a), S(x.l, x.b), S(x.l, x.b, -d), S(x.l, x.a, -d), Kr, [du, 0, dv]); this.quad(S(x.r, x.a), S(x.r, x.b), S(x.r, x.b, -d), S(x.r, x.a, -d), Kr, [-du, 0, -dv]); if (!x.esiksiz) this.quad(S(x.l, x.a), S(x.r, x.a), S(x.r, x.a, -d), S(x.l, x.a, -d), Kr, [0, 1, 0]); for (let j = 0; j < N; j++) this.quad(S(...T[j]), S(...T[j + 1]), S(...T[j + 1], -d), S(...T[j], -d), Kr, [0, -1, 0]); }
      if (x.p) { const H = Math.max(...T.map((t) => t[1])) - x.a, nn = x.n || [Math.max(1, Math.round(x.w / 0.55)), Math.max(1, Math.round(H / 0.55))], uv = (s, y) => [((s - x.l) / x.w) * nn[0], ((y - x.a) / H) * nn[1]], Q = [[x.l, x.a], [x.r, x.a], ...[...T].reverse()]; if (N === 1) this.quad(...[[x.l, x.a], [x.r, x.a], [x.r, x.b], [x.l, x.b]].map((t) => S(t[0], t[1], -d)), x.p, n, [[x.l, x.a], [x.r, x.a], [x.r, x.b], [x.l, x.b]].map((t) => uv(...t))); else this.face(Q.map((t) => S(t[0], t[1], -d)), x.p, n, Q.map((t) => uv(...t))); }
      if (x.f) { const w = x.fw || 0.22, t = x.ft ?? 0.05, G = (p, q, r, z) => this.quad(S(...p, t), S(...q, t), S(...r, t), S(...z, t), x.f, n), oy = (j) => { const c = T[j]; if (N === 1) return [j ? x.r + w : x.l - w, x.b + w]; const k = (x.w / 2 + w) / (x.w / 2); return [x.s + (c[0] - x.s) * k, x.b + (c[1] - x.b) * k + (j === 0 || j === N ? 0 : 0)]; };
        G([x.l - w, x.a], [x.l, x.a], [x.l, x.b], [x.l - w, x.b]); G([x.r, x.a], [x.r + w, x.a], [x.r + w, x.b], [x.r, x.b]); if (N === 1) G([x.l - w, x.b], [x.r + w, x.b], [x.r + w, x.b + w], [x.l - w, x.b + w]); else for (let j = 0; j < N; j++) G(T[j], T[j + 1], oy(j + 1), oy(j)); if (!x.esiksiz && x.a > y0 + 0.3) this.kusak(a, b, x.l - w, x.r + w, x.a - 0.14, x.a, 0.12, x.f); }
    }
  }
  // duvar yüzeyinde çıkıntılı kuşak (silme, plastır, pano)
  kusak(a, b, s0, s1, y0, y1, t, K) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, n = [dv, 0, -du], S = (s, y, q) => [a[0] + du * s + n[0] * q, y, a[1] + dv * s + n[2] * q]; this.quad(S(s0, y0, t), S(s1, y0, t), S(s1, y1, t), S(s0, y1, t), K, n); if (t < 0.03) return; this.quad(S(s0, y1, 0), S(s1, y1, 0), S(s1, y1, t), S(s0, y1, t), K, [0, 1, 0]); this.quad(S(s0, y0, 0), S(s1, y0, 0), S(s1, y0, t), S(s0, y0, t), K, [0, -1, 0]); this.quad(S(s0, y0, 0), S(s0, y0, t), S(s0, y1, t), S(s0, y1, 0), K, [-du, 0, -dv]); this.quad(S(s1, y0, 0), S(s1, y0, t), S(s1, y1, t), S(s1, y1, 0), K, [du, 0, dv]); }
  pano(a, b, s0, s1, y0, y1, t, K, uv) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, n = [dv, 0, -du], S = (s, y) => [a[0] + du * s + n[0] * t, y, a[1] + dv * s + n[2] * t]; const g = uv || [0, 0, 1, 1]; this.quad(S(s0, y0), S(s1, y0), S(s1, y1), S(s0, y1), K, n, [[g[0], g[1]], [g[2], g[1]], [g[2], g[3]], [g[0], g[3]]]); }
  // döner yüzey: prof = [[r, y], ...] alttan üste; sm: yumuşak gölge
  torna(u, v, prof, K, n = 12, o = {}) {
    const { sm = true, a0 = 0, a1 = TAU, sv = 1, ice = false, uvk = 0 } = o, m = Math.round((n * (a1 - a0)) / TAU), sg = ice ? -1 : 1; let y = 0;
    for (let j = 0; j + 1 < prof.length; j++) {
      const [r0, y0] = prof[j], [r1, y1] = prof[j + 1], dl = Math.hypot(r1 - r0, y1 - y0); if (dl < 1e-5) continue; const nr = (y1 - y0) / dl, ny = -(r1 - r0) / dl, K1 = Array.isArray(K[0]) ? K[Math.min(j, K.length - 1)] : K;
      const pn = j > 0 ? nk(prof[j - 1], prof[j]) : null, nn = j + 2 < prof.length ? nk(prof[j + 1], prof[j + 2]) : null, mix = (q) => (q && q[0] * nr + q[1] * ny > 0.75 ? [(q[0] + nr) / 2, (q[1] + ny) / 2] : [nr, ny]), nA = sm ? mix(pn) : [nr, ny], nB = sm ? mix(nn) : [nr, ny], rr = Math.max(r0, r1, 0.01);
      for (let i = 0; i < m; i++) {
        const a = a0 + ((a1 - a0) * i) / m, b = a0 + ((a1 - a0) * (i + 1)) / m, g = (r, yy, t) => [u + r * Math.cos(t), yy, v + r * sv * Math.sin(t)];
        if (sm) { const w = (t, q) => { const l = Math.hypot(q[0], q[1]); return [(sg * q[0] * Math.cos(t)) / l, (sg * q[1]) / l, (sg * q[0] * Math.sin(t)) / l]; }, uk = uvk ? uvk / TAU : rr, s = [this._v(g(r0, y0, a), w(a, nA), K1, a * uk, y), this._v(g(r0, y0, b), w(b, nA), K1, b * uk, y), this._v(g(r1, y1, b), w(b, nB), K1, b * uk, y + dl), this._v(g(r1, y1, a), w(a, nB), K1, a * uk, y + dl)]; ice ? this.I.push(s[0], s[1], s[2], s[0], s[2], s[3]) : this.I.push(s[0], s[2], s[1], s[0], s[3], s[2]); }
        else { const c = (a + b) / 2; this.quad(g(r0, y0, a), g(r0, y0, b), g(r1, y1, b), g(r1, y1, a), K1, [sg * nr * Math.cos(c), sg * ny, sg * nr * Math.sin(c)], [[a * rr, y], [b * rr, y], [b * rr, y + dl], [a * rr, y + dl]]); }
      }
      y += dl;
    }
  }
  alem(u, v, y, s = 1) { const g = [MZ.ALTIN, 238, 190, 84]; this.torna(u, v, [[0.16, 0], [0.1, 0.1], [0.2, 0.28], [0.2, 0.36], [0.07, 0.5], [0.15, 0.66], [0.15, 0.74], [0.05, 0.88], [0.1, 1.0], [0.04, 1.12], [0.03, 1.5], [0.01, 1.7]].map(([r, h]) => [r * s, y + h * s]), g, this.q > 1 ? 8 : 5); }
  cubuk(p, q, r, K) { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], L = Math.hypot(...d), h = Math.hypot(d[0], d[2]), dik = h < 1e-4 * L, a = dik ? [1, 0, 0] : [-d[2] / h, 0, d[0] / h], b = dik ? [0, 0, 1] : [(-d[0] * d[1]) / (h * L), h / L, (-d[2] * d[1]) / (h * L)], g = (o, i, j) => [o[0] + (a[0] * i + b[0] * j) * r, o[1] + (a[1] * i + b[1] * j) * r, o[2] + (a[2] * i + b[2] * j) * r]; for (const [i, j, k, l] of [[1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1], [-1, 1, 1, 1]]) this.quad(g(p, i, j), g(p, k, l), g(q, k, l), g(q, i, j), K, [a[0] * (i + k) + b[0] * (j + l), a[1] * (i + k) + b[1] * (j + l), a[2] * (i + k) + b[2] * (j + l)]); }
  // kırma çatı: saçak ov kadar dışarı; Ks: saçak altı, düz tepe için tepe > 0
  kirma(u0, u1, v0, v1, y, h, K, o = {}) {
    const { ov = 0.5, Ks = [MZ.AHSAP, 150, 132, 108], al = 0.18, tepe = 0, Kf = [MZ.AHSAP, 118, 112, 100], sar = 0 } = o, a = u0 - ov, b = u1 + ov, c = v0 - ov, d = v1 + ov, w = Math.min(b - a, d - c) / 2 - tepe, y1 = y + al, yt = y1 + h, A = [a, y1, c], B = [b, y1, c], C = [b, y1, d], D = [a, y1, d], e = [a + w, yt, c + w], f = [b - w, yt, c + w], g = [b - w, yt, d - w], i = [a + w, yt, d - w];
    this.quad(A, B, f, e, K, [0, 1, -1]); this.quad(B, C, g, f, K, [1, 1, 0]); this.quad(C, D, i, g, K, [0, 1, 1]); this.quad(D, A, e, i, K, [-1, 1, 0]); if (tepe) this.quad(e, f, g, i, K, [0, 1, 0]);
    this.box(a, b, y, y1, c, d, Kf, 'tb'); const ys = y - sar; for (const [p, q, r, s] of [[[a, y, c], [b, y, c], [u1, ys, v0], [u0, ys, v0]], [[b, y, c], [b, y, d], [u1, ys, v1], [u1, ys, v0]], [[b, y, d], [a, y, d], [u0, ys, v1], [u1, ys, v1]], [[a, y, d], [a, y, c], [u0, ys, v0], [u0, ys, v1]]]) this.quad(p, q, r, s, Ks, [0, -1, 0]);
  }
  // beşik çatı: u boyunca mahya
  besik(u0, u1, v0, v1, y, h, K, Kd, o = {}) { const { ov = 0.5, uc = 0.4 } = o, m = (v0 + v1) / 2, e = h / ((v1 - v0) / 2), yo = y - e * ov; for (const [v, s] of [[v0 - ov, -1], [v1 + ov, 1]]) { this.quad([u0 - uc, yo + 0.15, v], [u1 + uc, yo + 0.15, v], [u1 + uc, y + h + 0.15, m], [u0 - uc, y + h + 0.15, m], K, [0, 1, s]); this.quad([u0 - uc, yo, v], [u1 + uc, yo, v], [u1 + uc, y + h, m], [u0 - uc, y + h, m], [MZ.AHSAP, 150, 132, 108], [0, -1, 0]); this.quad([u0 - uc, yo, v], [u1 + uc, yo, v], [u1 + uc, yo + 0.15, v], [u0 - uc, yo + 0.15, v], [MZ.AHSAP, 118, 110, 98], [0, 0, s]); } for (const [u, s] of [[u0, -1], [u1, 1]]) this.face([[u, y, v0], [u, y, v1], [u, y + h, m]], Kd, [s, 0, 0]); }
  // kagir baca: gövde + başlık
  baca(u, v, y0, y1, r, K, Kt) { this.box(u - r, u + r, y0, y1, v - r, v + r, K); this.box(u - r * 1.2, u + r * 1.2, y1, y1 + 0.2, v - r * 1.2, v + r * 1.2, K, ''); this.torna(u, v, [[r * 1.1, y1 + 0.2], [0.02, y1 + 0.2 + r * 1.1]], Kt || K, 4, { sm: false, a0: PI / 4, a1: PI / 4 + TAU }); }
  basamak(u0, u1, v0, v1, y0, y1, n, yon, K) { for (let i = 0; i < n; i++) { const a = i / n, y = y0 + ((y1 - y0) * (i + 1)) / n; if (yon === 'n') this.box(u0, u1, y0 - 0.3, y, v0, v1 - (v1 - v0) * a, K, 'bn'); else if (yon === 's') this.box(u0, u1, y0 - 0.3, y, v0 + (v1 - v0) * a, v1, K, 'bs'); else if (yon === 'w') this.box(u0, u1 - (u1 - u0) * a, y0 - 0.3, y, v0, v1, K, 'bw'); else this.box(u0 + (u1 - u0) * a, u1, y0 - 0.3, y, v0, v1, K, 'be'); } }
  // tekrar eden parça: aynı biçim bir kez üretilir, yerleri buraya yazılır (sayfada InstancedMesh)
  nesne(ad, u, v, y, a = 0, s = 1, sy = s, su = s) { const f = this.f; (this.O[ad] ||= []).push([f[0] + u * f[3] - v * f[4], f[1] + y, f[2] + u * f[4] + v * f[3], (a * PI) / 180 + Math.atan2(f[4], f[3]), s, sy, su]); }
  // köşelerde gönyeli silme: P çizgisi (dış yüz duvar() ile aynı yanda), prof = [[t, y, K?, periyot?], ...] alttan üste; şerit dokuda u = periyot sayısı, v = 0..1
  silme(P, prof, K, kapali = 1) {
    const n = P.length, E = kapali ? n : n - 1, nr = []; for (let i = 0; i < E; i++) { const a = P[i], b = P[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; nr.push([(b[1] - a[1]) / L, -(b[0] - a[0]) / L, L]); }
    const M = P.map((p, i) => { const a = kapali || i > 0 ? nr[(i - 1 + E) % E] : null, b = kapali || i < n - 1 ? nr[i % E] : null; if (!a) return [b[0], b[1]]; if (!b) return [a[0], a[1]]; const d = Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1]); return [(a[0] + b[0]) / d, (a[1] + b[1]) / d]; });
    let h = 0; for (let j = 0; j + 1 < prof.length; j++) {
      const [t0, y0, k0, per] = prof[j], [t1, y1] = prof[j + 1], K1 = k0 || K, dl = Math.hypot(t1 - t0, y1 - y0); if (dl < 1e-4) continue;
      for (let i = 0; i < E; i++) { const p = P[i], q = P[(i + 1) % n], m = M[i], w = M[(i + 1) % n], N = nr[i], g = (r, z, t, y) => [r[0] + z[0] * t, y, r[1] + z[1] * t], rep = per ? Math.max(1, Math.round(N[2] / per)) : 0, uv = per ? [[0, 0], [rep, 0], [rep, 1], [0, 1]] : [[0, h], [N[2], h], [N[2], h + dl], [0, h + dl]]; this.quad(g(p, m, t0, y0), g(q, w, t0, y0), g(q, w, t1, y1), g(p, m, t1, y1), K1, [N[0] * (y1 - y0), t0 - t1, N[1] * (y1 - y0)], uv); }
      h += dl;
    }
  }
  // silmenin üstünü kapatan ince yüzey yerine: çatı ya da teras levhası alan() ile verilir
  // yüzeye dikdörtgen doku: a → b çizgisi boyunca s0..s1, y0..y1, t kadar önde (cepheye bakan için s sağdan sola artar, bu yüzden doku yatay çevrilir)
  levha(a, b, s0, s1, y0, y1, t, K, uv = [1, 0, 0, 1]) { this.pano(a, b, s0, s1, y0, y1, t, K, uv); if (t > 0.04) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, n = [dv, 0, -du], S = (s, y, q) => [a[0] + du * s + n[0] * q, y, a[1] + dv * s + n[2] * q], k = [MZ.TAS, 214, 204, 184]; this.quad(S(s0, y1, 0), S(s1, y1, 0), S(s1, y1, t), S(s0, y1, t), k, [0, 1, 0]); this.quad(S(s0, y0, 0), S(s1, y0, 0), S(s1, y0, t), S(s0, y0, t), k, [0, -1, 0]); this.quad(S(s0, y0, 0), S(s0, y0, t), S(s0, y1, t), S(s0, y1, 0), k, [-du, 0, -dv]); this.quad(S(s1, y0, 0), S(s1, y0, t), S(s1, y1, t), S(s1, y1, 0), k, [du, 0, dv]); } }
  // yuvarlak kemerin çevresi: (s, yb) merkezli r yarıçaplı boşluk ile [s0, s1] × [y0, y1] çerçevesi arasını dokuyla doldurur
  kemerCevre(a, b, s, yb, r, s0, s1, y0, y1, t, K, N = 14) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, n = [dv, 0, -du], S = (x, y) => [a[0] + du * x + n[0] * t, y, a[1] + dv * x + n[2] * t], uv = (x, y) => [(s1 - x) / (s1 - s0), (y - y0) / (y1 - y0)], Q = [], kos = [Math.atan2(y1 - yb, s1 - s), Math.atan2(y1 - yb, s0 - s)], A = [...Array.from({ length: N + 1 }, (_, i) => (PI * i) / N), ...kos].sort((p, q) => p - q);
    for (const w of A) { const c = Math.cos(w), z = Math.sin(w), k = Math.min(c > 1e-6 ? (s1 - s) / c : c < -1e-6 ? (s0 - s) / c : 1e9, z > 1e-6 ? (y1 - yb) / z : 1e9); Q.push([[s + r * c, yb + r * z], [s + k * c, yb + k * z]]); }
    for (let i = 0; i + 1 < Q.length; i++) { const [p, q] = Q[i], [p2, q2] = Q[i + 1]; this.face([p, q, q2, p2].map((c) => S(...c)), K, n, [p, q, q2, p2].map((c) => uv(...c))); }
    if (yb > y0) for (const [x0, x1] of [[s0, s - r], [s + r, s1]]) this.face([[x0, y0], [x1, y0], [x1, yb], [x0, yb]].map((c) => S(...c)), K, n, [[x0, y0], [x1, y0], [x1, yb], [x0, yb]].map((c) => uv(...c)));
  }
  // kemer silmesi: r iç yarıçap, w en, t çıkıntı
  yay(a, b, s, yb, r, w, t, K, o = {}) { const { N = this.q > 1 ? 14 : 8, a0 = 0, a1 = PI, sy = 1 } = o, L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, n = [dv, 0, -du], P = (q, R, z) => [a[0] + du * (s + R * Math.cos(q)) + n[0] * z, yb + R * sy * Math.sin(q), a[1] + dv * (s + R * Math.cos(q)) + n[2] * z]; for (let i = 0; i < N; i++) { const p = a0 + ((a1 - a0) * i) / N, q = a0 + ((a1 - a0) * (i + 1)) / N, m = (p + q) / 2, e = [du * Math.cos(m), Math.sin(m), dv * Math.cos(m)]; this.quad(P(p, r, t), P(q, r, t), P(q, r + w, t), P(p, r + w, t), K, n, [[p * r, 0], [q * r, 0], [q * r, w], [p * r, w]]); if (t > 0.03) { this.quad(P(p, r + w, 0), P(q, r + w, 0), P(q, r + w, t), P(p, r + w, t), K, e); this.quad(P(p, r, 0), P(q, r, 0), P(q, r, t), P(p, r, t), K, [-e[0], -e[1], -e[2]]); } } }
  // üçgen alınlık: taban a → b üzerinde s0..s1, y taban, h yükseklik, t öne çıkma; Kf yüz dokusu, der: arkaya uzanan çatı derinliği
  alinlik(a, b, s0, s1, y, h, t, K, Kf, o = {}) {
    const { sil = 0.6, cik = 0.55, Kc = [MZ.KURSUN, 132, 140, 150], der = 3, uvk = null } = o, L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, n = [dv, 0, -du], S = (s, yy, z) => [a[0] + du * s + n[0] * z, yy, a[1] + dv * s + n[2] * z], m = (s0 + s1) / 2, w = (s1 - s0) / 2, e = Math.hypot(w, h);
    const U = (s, yy) => (uvk ? uvk(s - m, yy - y) : [(s1 - s) / (s1 - s0), (yy - y) / h]), T3 = [[s0, y], [s1, y], [m, y + h]]; this.face(T3.map((p) => S(...p, t)), Kf, n, T3.map((p) => U(...p)));
    const pr = [[0, t], [0, t + cik * 0.4], [sil * 0.4, t + cik * 0.4], [sil * 0.46, t + cik], [sil, t + cik], [sil, t - der]];
    for (const d of [-1, 1]) { const T0 = (q, z, k) => S(m + d * (w * (1 - q) + (k * h) / e), y + h * q + (k * w) / e, z), N = [(du * d * h) / e, w / e, (dv * d * h) / e], tq = (k) => 1 + (k * h) / (e * w); for (let i = 0; i + 1 < pr.length; i++) { const [k0, z0] = pr[i], [k1, z1] = pr[i + 1], ust = i === pr.length - 2; this.quad(T0(0, z0, k0), T0(tq(k0), z0, k0), T0(tq(k1), z1, k1), T0(0, z1, k1), ust ? Kc : i === 2 ? [MZ.DENTIL, K[1], K[2], K[3]] : K, k1 > k0 + 1e-6 ? n : ust ? N : [-N[0], -N[1], -N[2]], i === 2 ? [[0, 0], [e, 0], [e, 1], [0, 1]] : undefined); } }
  }
  // oluklu ya da düz gövdeli sütun; bas: başlık türü (nesne adı), basH: başlık yüksekliği
  sutunD(u, v, y0, y1, r, K, o = {}) {
    const { bas = 'korint', basH = r * 2.5, kur = 0, kurW = r * 1.55, Kb = K, n = this.q > 1 ? 20 : 8, aci = 0, tepe = 1 } = o; let y = y0; if (kur) { this.at(u, v, aci, 0, (k) => { k.box(-kurW, kurW, y, y + kur, -kurW, kurW, Kb); k.box(-kurW * 1.08, kurW * 1.08, y + kur - 0.14, y + kur, -kurW * 1.08, kurW * 1.08, Kb, ''); }); y += kur; }
    const kt = r * 0.95; this.at(u, v, aci, 0, (k) => k.box(-r * 1.38, r * 1.38, y, y + kt * 0.35, -r * 1.38, r * 1.38, Kb)); this.torna(u, v, this.q > 1 ? [[r * 1.36, y + kt * 0.35], [r * 1.4, y + kt * 0.5], [r * 1.34, y + kt * 0.64], [r * 1.16, y + kt * 0.7], [r * 1.12, y + kt * 0.8], [r * 1.22, y + kt * 0.88], [r * 1.16, y + kt * 0.97], [r * 1.02, y + kt]] : [[r * 1.35, y + kt * 0.35], [r * 1.05, y + kt]], Kb, n);
    const yb = y1 - basH, H = yb - y - kt, Kg = K; this.torna(u, v, this.q > 1 ? [[r, y + kt], [r, y + kt + H * 0.33], [r * 0.95, y + kt + H * 0.7], [r * 0.86, yb - 0.02]] : [[r, y + kt], [r * 0.87, yb]], Kg, n, { uvk: 24 }); if (this.q > 1) this.torna(u, v, [[r * 0.87, yb - 0.08], [r * 0.96, yb - 0.03], [r * 0.87, yb + 0.02]], Kb, n);
    if (tepe) this.nesne(bas, u, v, yb, aci, r, basH); if (this.q === 1) this.at(u, v, aci, 0, (k) => k.torna(0, 0, [[r * 0.9, yb], [r * 1.5, y1 - 0.1], [r * 1.5, y1]], Kb, 4, { sm: false, a0: PI / 4, a1: PI / 4 + TAU }));
  }
  // duvara yapışık plastır: gövde + kaide + başlık (yüzde fotoğraf dokulu)
  plastir(a, b, s, w, y0, y1, t, K, o = {}) { const { bas = 'korint', basH = w * 1.15, kai = 1, Kb = K } = o, yb = y1 - (bas ? basH : 0); this.kusak(a, b, s - w / 2, s + w / 2, y0, yb, t, K); if (kai) { this.kusak(a, b, s - w / 2 - 0.09, s + w / 2 + 0.09, y0, y0 + 0.28, t + 0.09, Kb); this.kusak(a, b, s - w / 2 - 0.045, s + w / 2 + 0.045, y0 + 0.28, y0 + 0.42, t + 0.045, Kb); } if (bas) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, n = [dv, 0, -du], S = (x, y, z) => [a[0] + du * (s + x) + n[0] * z, y, a[1] + dv * (s + x) + n[2] * z], f = w * 0.5, g = w * 0.66, K2 = BASK[bas] || Kb, yt = y1 - basH * 0.14, t2 = t + w * 0.14; this.quad(S(-f, yb, t), S(f, yb, t), S(g, yt, t2), S(-g, yt, t2), K2, n, [[0.12, 0], [0.88, 0], [1, 0.88], [0, 0.88]]); for (const d of [-1, 1]) this.quad(S(d * f, yb, 0), S(d * f, yb, t), S(d * g, yt, t2), S(d * g, yt, 0), Kb, [d * du, 0, d * dv]); this.kusak(a, b, s - g - 0.03, s + g + 0.03, yt, y1, t2 + 0.03, Kb); } }
  // balkon/çatı korkuluğu: a → b; yerleri P'de verilen kaidelerin arasında delikli levha
  parapet(P, y, o = {}) { const { h = 1.55, K = [MZ.TAS, 222, 212, 194], ar = 3.2, kw = 0.9, vazo = 1, Kl = [MZ.BABA, 226, 218, 202], kapali = 1, dol = 0.0, t = 0.2, alt = 0.34, ust = 0.24, bw = 0.3, v0 = 1 } = o, n = P.length, E = kapali ? n : n - 1, diseg = (i) => { const p = P[(i - 1 + n) % n], q = P[i % n], r = P[(i + 1) % n]; return (q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0]) > 0; }, koseV = (i, j, m) => (j === 0 && (kapali || i > 0 ? diseg(i) : true)) || (j === m && !kapali && i === E - 1);      // vazo: 'k' → yalnız dışbükey köşeler ve uçlar
    for (let i = 0; i < E; i++) { const a = P[i], b = P[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / PI; this.at(a[0], a[1], g, 0, (k) => {
      k.box(0, L, y, y + alt, -t, t, K, 'b'); k.box(0, L, y + h - ust, y + h, -t - 0.06, t + 0.06, K, ''); const m = Math.max(1, Math.round(L / ar)), p = L / m; for (let j = 0; j <= m; j++) { if (j === m && i < E - 1 + (kapali ? 1 : 0)) continue; const s = p * j; k.box(s - kw / 2, s + kw / 2, y, y + h - 0.12, -t - 0.1, t + 0.1, K, 'b'); k.box(s - kw / 2 - 0.08, s + kw / 2 + 0.08, y + h - 0.12, y + h + 0.06, -t - 0.18, t + 0.18, K, ''); if (vazo && (vazo === 'k' ? koseV(i, j, m) : (j + v0) % vazo === 0)) k.nesne('vazo', s, 0, y + h + 0.06, 0, 1.05); }
      for (let j = 0; j < m; j++) { const s0 = p * j + kw / 2, s1 = p * (j + 1) - kw / 2, w = s1 - s0; if (w < 0.3) continue; if (dol && j % dol === dol - 1) { k.box(s0, s1, y + alt, y + h - ust, -t * 0.7, t * 0.7, K, 'bt'); continue; } const nb = Math.max(1, Math.round(w / bw)); for (const z of k.q > 1 ? [-0.07, 0.07] : [0]) k.quad([s0, y + alt, z], [s1, y + alt, z], [s1, y + h - ust, z], [s0, y + h - ust, z], Kl, [0, 0, z || -1], [[0, 0], [nb, 0], [nb, 1], [0, 1]]); } }); } }
  geometri() { const T = this.T, g = new T.BufferGeometry(), n = this.P.length / 3, N = new Int8Array(n * 4); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) N[i * 4 + j] = Math.round(this.N[i * 3 + j] * 127); g.setAttribute('position', new T.BufferAttribute(new Float32Array(this.P), 3)); g.setAttribute('normal', new T.InterleavedBufferAttribute(new T.InterleavedBuffer(N, 4), 3, 0, true)); g.setAttribute('aC', new T.BufferAttribute(new Uint8Array(this.C), 4, false)); g.setAttribute('aU', new T.BufferAttribute(new Float32Array(this.U), 2)); g.setIndex(n > 65535 ? new T.BufferAttribute(new Uint32Array(this.I), 1) : new T.BufferAttribute(new Uint16Array(this.I), 1)); g.computeBoundingSphere(); g.computeBoundingBox(); return g; }
}
export const BASK = {};      // başlık türü → yüz dokusu (ortak.js doldurur)
const nk = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
export const alan2 = (P) => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
// kemer eğrisi: x (ortadan uzaklık) → üzengiden yükseklik
export function kemer(k, r) { if (k === 'y') return (x) => Math.sqrt(Math.max(0, r * r - x * x)); if (k === 'b') return (x) => 0.42 * Math.sqrt(Math.max(0, r * r - x * x)); if (k === 's') { const e = r * 0.42, R = r + e; return (x) => Math.sqrt(Math.max(0, R * R - (Math.abs(x) + e) ** 2)); } return () => 0; }
