// Sultanahmet Camii modeli için geometri yardımcıları (Topkapı sayfasındaki kitten uyarlandı).
// Koordinat (metre): başlangıç ana kubbenin merkezi; u = kıbleye bakınca sağ (güneybatı), v = kıblenin tersi (avlu yönü, kuzeybatı), y = harim döşemesinden yükseklik.
// Dünya haritasında merkez (-176,3; 2019,3), dönüklük 133,95°. Her yüzeyin bir malzemesi vardır (malzeme.js); K = [malzeme, r, g, b].
export const MZ = { SIVA: 0, KESME: 1, KURSUN: 2, MERMER: 3, DOSEME: 4, CIM: 5, TOPRAK: 6, KALDIRIM: 7, ALTIN: 8, AHSAP: 9, CAM: 10, PETEK: 11, VITRAY1: 12, VITRAY2: 13, VITRAY3: 14, VITRAY4: 15, KUBBE: 16, KASNAK: 17, YARIM: 18, KUBBECIK: 19, KEMER: 20, PANDANTIF: 21, KORNIS: 22, MUKARNAS: 23, AYAKUST: 24, AYAKYAZI: 25, CINI_A: 26, CINI_B: 27, KALEM: 28, HATKUSAK: 29, LEVHA: 30, HALI: 31, KAFES: 32, HATYESIL: 33, KORKULUK: 34, ISIK: 35, DUZ: 36, DEMIR: 37, KEMERTAS: 38, KIREMIT: 39, MOLOZ: 40, CAMIC: 41, SAHAN: 42, KUMAS: 43, KENT: 44, SU: 45, YAPRAK: 46, KALEM2: 47, BORDUR: 48, EKSP: 49, TEPELIK: 50, ARAZI: 51 };
const PI = Math.PI, TAU = 2 * PI;
export class Kit {
  constructor(THREE, q = 2) { this.T = THREE; this.q = q; this.P = []; this.N = []; this.C = []; this.U = []; this.I = []; this.f = [0, 0, 0, 1, 0]; }      // q: ayrıntı (2 sayfa, 1 harita)
  // yerel çerçeve: (u, v) noktasına taşı, a derece döndür, y kadar yükselt
  at(u, v, a, y, fn) { const f = this.f, r = (a * PI) / 180, c = Math.cos(r), s = Math.sin(r); this.f = [f[0] + u * f[3] - v * f[4], f[1] + y, f[2] + u * f[4] + v * f[3], f[3] * c - f[4] * s, f[4] * c + f[3] * s]; fn(this); this.f = f; return this; }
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
  prizma(P, y0, y1, K, Kt = K, H = []) { if (Kt) this.alan(P, y1, Kt, H); const o = alan2(P) > 0 ? P : [...P].reverse(); for (let i = 0; i < o.length; i++) this.duvar(o[i], o[(i + 1) % o.length], y0, y1, K); for (const h of H) { const r = alan2(h) > 0 ? [...h].reverse() : h; for (let i = 0; i < r.length; i++) this.duvar(r[i], r[(i + 1) % r.length], y0, y1, K); } }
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
  // dörtgen yapı: dört duvar. yuz: { n, e, s, w: açıklıklar }
  kutle(u0, u1, v0, v1, y0, y1, K, yuz = {}, skip = '') { const F = { n: [[u0, v0], [u1, v0]], e: [[u1, v0], [u1, v1]], s: [[u1, v1], [u0, v1]], w: [[u0, v1], [u0, v0]] }; for (const k of 'nesw') if (!skip.includes(k)) this.duvar(...F[k], y0, y1, K, yuz[k] || []); return F; }
  // döner yüzey: prof = [[r, y], ...] alttan üste; sm: yumuşak gölge
  torna(u, v, prof, K, n = 12, o = {}) {
    const { sm = true, a0 = 0, a1 = TAU, sv = 1, ice = false } = o, m = Math.round((n * (a1 - a0)) / TAU), sg = ice ? -1 : 1; let y = 0;
    for (let j = 0; j + 1 < prof.length; j++) {
      const [r0, y0] = prof[j], [r1, y1] = prof[j + 1], dl = Math.hypot(r1 - r0, y1 - y0); if (dl < 1e-5) continue; const nr = (y1 - y0) / dl, ny = -(r1 - r0) / dl, K1 = Array.isArray(K[0]) ? K[Math.min(j, K.length - 1)] : K;
      const pn = j > 0 ? nk(prof[j - 1], prof[j]) : null, nn = j + 2 < prof.length ? nk(prof[j + 1], prof[j + 2]) : null, mix = (q) => (q && q[0] * nr + q[1] * ny > 0.75 ? [(q[0] + nr) / 2, (q[1] + ny) / 2] : [nr, ny]), nA = sm ? mix(pn) : [nr, ny], nB = sm ? mix(nn) : [nr, ny], rr = Math.max(r0, r1, 0.01);
      for (let i = 0; i < m; i++) {
        const a = a0 + ((a1 - a0) * i) / m, b = a0 + ((a1 - a0) * (i + 1)) / m, g = (r, yy, t) => [u + r * Math.cos(t), yy, v + r * sv * Math.sin(t)];
        if (sm) { const w = (t, q) => { const l = Math.hypot(q[0], q[1]); return [(sg * q[0] * Math.cos(t)) / l, (sg * q[1]) / l, (sg * q[0] * Math.sin(t)) / l]; }, s = [this._v(g(r0, y0, a), w(a, nA), K1, a * rr, y), this._v(g(r0, y0, b), w(b, nA), K1, b * rr, y), this._v(g(r1, y1, b), w(b, nB), K1, b * rr, y + dl), this._v(g(r1, y1, a), w(a, nB), K1, a * rr, y + dl)]; ice ? this.I.push(s[0], s[1], s[2], s[0], s[2], s[3]) : this.I.push(s[0], s[2], s[1], s[0], s[3], s[2]); }
        else { const c = (a + b) / 2; this.quad(g(r0, y0, a), g(r0, y0, b), g(r1, y1, b), g(r1, y1, a), K1, [sg * nr * Math.cos(c), sg * ny, sg * nr * Math.sin(c)], [[a * rr, y], [b * rr, y], [b * rr, y + dl], [a * rr, y + dl]]); }
      }
      y += dl;
    }
  }
  // kubbe: kasnak (n köşeli) + yarım küre + alem
  kubbe(u, v, r, y, o = {}) { const { h = 1, n = this.q > 1 ? 24 : 14, sy = 0.86, K, Kk = K, kn = 8, alem = 1, sv = 1, kr = r * 1.06, a0 = PI / 8, pen = 0 } = o, R = this.q > 1 ? 7 : 4, P = []; if (h > 0) { this.torna(u, v, [[kr, y], [kr, y + h]], Kk, kn, { sm: false, a0, a1: a0 + TAU, sv }); this.torna(u, v, [[kr + 0.12, y + h], [kr + 0.12, y + h + 0.16], [r, y + h + 0.3]], K, kn, { sm: false, a0, a1: a0 + TAU, sv }); if (pen) for (let i = 0; i < kn; i++) { const a = a0 + (TAU * (i + 0.5)) / kn, c = kr * Math.cos(PI / kn) + 0.03; this.at(u + c * Math.cos(a), v + sv * c * Math.sin(a), (a * 180) / PI + 90, 0, (k) => k.pano([pen / 2, 0], [-pen / 2, 0], 0, pen, y + h * 0.18, y + h * 0.88, 0, [MZ.CAM, 70, 80, 92], [0, 0, 2, 2])); } } for (let i = 0; i <= R; i++) { const a = ((PI / 2) * i) / R; P.push([r * Math.cos(a) + (i === R ? 0.02 : 0), y + h + 0.1 + r * sy * Math.sin(a)]); } this.torna(u, v, P, K, n, { sv }); if (alem) this.alem(u, v, y + h + r * sy + 0.05, alem); }
  alem(u, v, y, s = 1) { const g = [MZ.ALTIN, 238, 190, 84]; this.torna(u, v, [[0.16, 0], [0.1, 0.1], [0.2, 0.28], [0.2, 0.36], [0.07, 0.5], [0.15, 0.66], [0.15, 0.74], [0.05, 0.88], [0.1, 1.0], [0.04, 1.12], [0.03, 1.5], [0.01, 1.7]].map(([r, h]) => [r * s, y + h * s]), g, this.q > 1 ? 8 : 5); }
  // sütun: kare kürsü + kaide + gövde + bilezikler + başlık; y1: başlığın üstü
  sutun(u, v, y0, y1, r, K, o = {}) {
    const { Kb = [MZ.MERMER, 236, 234, 226], bas = r * 2.6, bh = r * 2.1, kur = 0, bil = 1, n = this.q > 1 ? 14 : 8 } = o; let y = y0; if (kur) { this.box(u - r * 1.75, u + r * 1.75, y, y + kur, v - r * 1.75, v + r * 1.75, Kb); y += kur; }
    if (this.q > 1) this.torna(u, v, [[r * 1.6, y], [r * 1.6, y + r * 0.45], [r * 1.25, y + r * 0.7], [r * 1.35, y + r * 1.0], [r * 1.05, y + r * 1.25]], Kb, n); const yb = y1 - bh; this.torna(u, v, [[r * 1.03, y + (this.q > 1 ? r * 1.2 : 0)], [r * 0.9, yb]], K, n);
    if (bil && this.q > 1) { const g = [MZ.ALTIN, 214, 170, 84]; this.torna(u, v, [[r * 1.02, yb - 0.02], [r * 1.12, yb + 0.04], [r * 1.02, yb + 0.12]], g, n); this.torna(u, v, [[r * 1.1, y + r * 1.25], [r * 1.16, y + r * 1.4], [r * 1.06, y + r * 1.6]], g, n); }
    const c = r * 1.02, w = bas / 2, t = y1 - bh * 0.24, k = PI / 4, E = []; for (let i = 0; i < 8; i++) { const a = k * i + k / 2; E.push([c * Math.cos(a), c * Math.sin(a)]); } const Q = [[w, w * 0.5], [w * 0.5, w], [-w * 0.5, w], [-w, w * 0.5], [-w, -w * 0.5], [-w * 0.5, -w], [w * 0.5, -w], [w, -w * 0.5]];
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; this.quad([u + E[i][0], yb + 0.1, v + E[i][1]], [u + E[j][0], yb + 0.1, v + E[j][1]], [u + Q[j][0], t, v + Q[j][1]], [u + Q[i][0], t, v + Q[i][1]], Kb, [E[i][0] + E[j][0], -0.4, E[i][1] + E[j][1]]); } this.box(u - w * 1.04, u + w * 1.04, t, y1, v - w * 1.04, v + w * 1.04, Kb, '');
  }
  // revak: a → b boyunca n gözlü kemer dizisi (iki yüzlü). y0 zemin, us: üzengi (sütun başlığı üstü), y1 duvar üstü
  revak(a, b, n, y0, us, y1, K, o = {}) {
    const { th = 0.6, r = 0.24, k = 's', K2 = null, Kc = () => [MZ.MERMER, 222, 220, 212], uc = [1, 1], kur = 0.25, dem = 1, Ka = K, Kb, bas, fw = 0.42 } = o, L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, g = L / n, nn = [dv, -du], w = g - Math.max(th * 0.8, r * 2.2), off = (p, t) => [p[0] + nn[0] * t, p[1] + nn[1] * t];
    const O = []; for (let i = 0; i < n; i++) O.push({ s: (i + 0.5) * g, w, a: us, b: us + 0.02, k, p: null, d: th, kr: Ka, esiksiz: 1 }); this.duvar(off(a, th / 2), off(b, th / 2), us, y1, K, O); this.duvar(off(b, -th / 2), off(a, -th / 2), us, y1, K, O.map((x) => ({ ...x, s: L - x.s, d: 0 })));
    if (K2 && this.q > 1) { const h = kemer(k, w / 2), N = 13; for (const [A, B, sg] of [[off(a, th / 2 + 0.02), off(b, th / 2 + 0.02), 1], [off(b, -th / 2 - 0.02), off(a, -th / 2 - 0.02), 1]]) for (let i = 0; i < n; i++) for (let j = 0; j < N; j++) { const c = (t) => [(-Math.cos(PI * t) * w) / 2], p = c(j / N)[0], q = c((j + 1) / N)[0], s = (i + 0.5) * g, e = (w / 2 + fw) / (w / 2), S = (x, y) => [A[0] + ((B[0] - A[0]) / L) * x, y, A[1] + ((B[1] - A[1]) / L) * x], ex = [(B[1] - A[1]) / L, 0, -(B[0] - A[0]) / L]; this.quad(S(s + p, us + h(p)), S(s + q, us + h(q)), S(s + Math.max(-g / 2, Math.min(g / 2, q * e)), us + h(q) * e), S(s + Math.max(-g / 2, Math.min(g / 2, p * e)), us + h(p) * e), j % 2 ? K2[0] : K2[1], ex); } }
    for (let i = 0; i <= n; i++) { if ((i === 0 && !uc[0]) || (i === n && !uc[1])) continue; this.sutun(a[0] + du * g * i, a[1] + dv * g * i, y0, us, r, Kc(i), { kur, bas: bas || Math.max(th, r * 2.4), ...(Kb ? { Kb } : {}) }); }
    if (dem && this.q > 1) this.cubuk([a[0], us + 0.12, a[1]], [b[0], us + 0.12, b[1]], 0.035, [MZ.DEMIR, 52, 60, 58]);
  }
  cubuk(p, q, r, K) { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1e-6, a = [-d[2] / h, 0, d[0] / h], b = [(-d[0] * d[1]) / (h * L), h / L, (-d[2] * d[1]) / (h * L)], g = (o, i, j) => [o[0] + (a[0] * i + b[0] * j) * r, o[1] + (a[1] * i + b[1] * j) * r, o[2] + (a[2] * i + b[2] * j) * r]; for (const [i, j, k, l] of [[1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1], [-1, 1, 1, 1]]) this.quad(g(p, i, j), g(p, k, l), g(q, k, l), g(q, i, j), K, [a[0] * (i + k) + b[0] * (j + l), a[1] * (i + k) + b[1] * (j + l), a[2] * (i + k) + b[2] * (j + l)]); }
  // kırma çatı: saçak ov kadar dışarı; Ks: saçak altı, düz tepe için tepe > 0
  kirma(u0, u1, v0, v1, y, h, K, o = {}) {
    const { ov = 0.5, Ks = [MZ.AHSAP, 150, 132, 108], al = 0.18, tepe = 0, Kf = [MZ.AHSAP, 118, 112, 100], sar = 0 } = o, a = u0 - ov, b = u1 + ov, c = v0 - ov, d = v1 + ov, w = Math.min(b - a, d - c) / 2 - tepe, y1 = y + al, yt = y1 + h, A = [a, y1, c], B = [b, y1, c], C = [b, y1, d], D = [a, y1, d], e = [a + w, yt, c + w], f = [b - w, yt, c + w], g = [b - w, yt, d - w], i = [a + w, yt, d - w];
    this.quad(A, B, f, e, K, [0, 1, -1]); this.quad(B, C, g, f, K, [1, 1, 0]); this.quad(C, D, i, g, K, [0, 1, 1]); this.quad(D, A, e, i, K, [-1, 1, 0]); if (tepe) this.quad(e, f, g, i, K, [0, 1, 0]);
    this.box(a, b, y, y1, c, d, Kf, 'tb'); const ys = y - sar; for (const [p, q, r, s] of [[[a, y, c], [b, y, c], [u1, ys, v0], [u0, ys, v0]], [[b, y, c], [b, y, d], [u1, ys, v1], [u1, ys, v0]], [[b, y, d], [a, y, d], [u0, ys, v1], [u1, ys, v1]], [[a, y, d], [a, y, c], [u0, ys, v0], [u0, ys, v1]]]) this.quad(p, q, r, s, Ks, [0, -1, 0]);
  }
  // tek eğimli çatı: a → b saçak çizgisi (dış yüz solda), içeri doğru der kadar yükselir
  sundurma(a, b, der, y0, y1, K, o = {}) { const { ov = 0.6, Ks = [MZ.AHSAP, 176, 168, 150], al = 0.16, uc = 0.3, yan = 1 } = o, L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, n = [dv, -du], S = (s, t, y) => [a[0] + du * s + n[0] * t, y, a[1] + dv * s + n[1] * t], e = (y1 - y0) / der, yo = y0 - e * ov; this.quad(S(-uc, ov, yo + al), S(L + uc, ov, yo + al), S(L + uc, -der, y1 + al), S(-uc, -der, y1 + al), K, [n[0] * e, 1, n[1] * e]); this.quad(S(-uc, ov, yo), S(L + uc, ov, yo), S(L + uc, ov, yo + al), S(-uc, ov, yo + al), [MZ.AHSAP, 120, 114, 104], [n[0], 0, n[1]]); this.quad(S(-uc, ov, yo), S(L + uc, ov, yo), S(L + uc, -der, y1), S(-uc, -der, y1), Ks, [0, -1, 0]); if (yan) for (const [s, g] of [[-uc, -1], [L + uc, 1]]) this.quad(S(s, ov, yo), S(s, ov, yo + al), S(s, -der, y1 + al), S(s, -der, y1), [MZ.AHSAP, 120, 114, 104], [du * g, 0, dv * g]); }
  // beşik çatı: u boyunca mahya
  besik(u0, u1, v0, v1, y, h, K, Kd, o = {}) { const { ov = 0.5, uc = 0.4 } = o, m = (v0 + v1) / 2, e = h / ((v1 - v0) / 2), yo = y - e * ov; for (const [v, s] of [[v0 - ov, -1], [v1 + ov, 1]]) { this.quad([u0 - uc, yo + 0.15, v], [u1 + uc, yo + 0.15, v], [u1 + uc, y + h + 0.15, m], [u0 - uc, y + h + 0.15, m], K, [0, 1, s]); this.quad([u0 - uc, yo, v], [u1 + uc, yo, v], [u1 + uc, y + h, m], [u0 - uc, y + h, m], [MZ.AHSAP, 150, 132, 108], [0, -1, 0]); this.quad([u0 - uc, yo, v], [u1 + uc, yo, v], [u1 + uc, yo + 0.15, v], [u0 - uc, yo + 0.15, v], [MZ.AHSAP, 118, 110, 98], [0, 0, s]); } for (const [u, s] of [[u0, -1], [u1, 1]]) this.face([[u, y, v0], [u, y, v1], [u, y + h, m]], Kd, [s, 0, 0]); }
  kulah(u, v, R, y, h, n, K, o = {}) { const { a0 = PI / n, ov = 0.25, dip = 0.35 } = o; this.torna(u, v, [[R, y], [R + ov, y - 0.02], [R + ov, y + 0.12], [R * 0.93, y + h * 0.13], [0.05, y + h]], [[MZ.AHSAP, 110, 108, 104], [MZ.AHSAP, 92, 94, 96], K, K], n, { sm: false, a0, a1: a0 + TAU }); }
  // kagir baca: gövde + başlık
  baca(u, v, y0, y1, r, K, Kt) { this.box(u - r, u + r, y0, y1, v - r, v + r, K); this.box(u - r * 1.2, u + r * 1.2, y1, y1 + 0.2, v - r * 1.2, v + r * 1.2, K, ''); this.torna(u, v, [[r * 1.1, y1 + 0.2], [0.02, y1 + 0.2 + r * 1.1]], Kt || K, 4, { sm: false, a0: PI / 4, a1: PI / 4 + TAU }); }
  // mermer korkuluk: babalar + delikli levha
  korkuluk(a, b, y, o = {}) { const { h = 0.95, K = [MZ.MERMER, 236, 234, 226], Kp = [MZ.KORKULUK, 232, 230, 222], ar = 2.4, baba = 1 } = o, L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / ar)), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, ang = (Math.atan2(dv, du) * 180) / PI; this.at(a[0], a[1], ang, 0, (k) => { k.box(0, L, y + h - 0.13, y + h, -0.1, 0.1, K, ''); k.box(0, L, y, y + 0.12, -0.09, 0.09, K); for (const s of [-1, 1]) k.quad([0, y + 0.12, 0.045 * s], [L, y + 0.12, 0.045 * s], [L, y + h - 0.13, 0.045 * s], [0, y + h - 0.13, 0.045 * s], Kp, [0, 0, s], [[0, 0], [L / 1.15, 0], [L / 1.15, 1], [0, 1]]); if (baba) for (let i = 0; i <= n; i++) { const s = (L * i) / n; k.box(s - 0.12, s + 0.12, y, y + h + 0.1, -0.13, 0.13, K); if (k.q > 1) k.torna(s, 0, [[0.09, y + h + 0.1], [0.1, y + h + 0.18], [0.02, y + h + 0.32]], K, 6); } }); }
  dendan(a, b, y, h, w, g, th, K, uclu = 0) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round((L + g) / (w + g))), p = (L + g) / n, ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / PI; this.at(a[0], a[1], ang, 0, (k) => { for (let i = 0; i < n; i++) { const s = i * p; k.box(s, s + p - g, y, y + h, 0, th, K, uclu ? 'bt' : 'b'); if (uclu) { const m = s + (p - g) / 2; for (const [u, z] of [[s, 0], [s + p - g, 1]]) k.quad([u, y + h, 0], [u, y + h, th], [m, y + h + uclu, th], [m, y + h + uclu, 0], K, [z ? 1 : -1, 1, 0]); k.face([[s, y + h, 0], [s + p - g, y + h, 0], [m, y + h + uclu, 0]], K, [0, 0, -1]); k.face([[s, y + h, th], [s + p - g, y + h, th], [m, y + h + uclu, th]], K, [0, 0, 1]); } } }); }
  basamak(u0, u1, v0, v1, y0, y1, n, yon, K) { for (let i = 0; i < n; i++) { const a = i / n, y = y0 + ((y1 - y0) * (i + 1)) / n; if (yon === 'n') this.box(u0, u1, y0 - 0.3, y, v0, v1 - (v1 - v0) * a, K, 'bn'); else if (yon === 's') this.box(u0, u1, y0 - 0.3, y, v0 + (v1 - v0) * a, v1, K, 'bs'); else if (yon === 'w') this.box(u0, u1 - (u1 - u0) * a, y0 - 0.3, y, v0, v1, K, 'bw'); else this.box(u0 + (u1 - u0) * a, u1, y0 - 0.3, y, v0, v1, K, 'be'); } }
  geometri() { const T = this.T, g = new T.BufferGeometry(), n = this.P.length / 3, N = new Int8Array(n * 4); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) N[i * 4 + j] = Math.round(this.N[i * 3 + j] * 127); g.setAttribute('position', new T.BufferAttribute(new Float32Array(this.P), 3)); g.setAttribute('normal', new T.InterleavedBufferAttribute(new T.InterleavedBuffer(N, 4), 3, 0, true)); g.setAttribute('aC', new T.BufferAttribute(new Uint8Array(this.C), 4, false)); g.setAttribute('aU', new T.BufferAttribute(new Float32Array(this.U), 2)); g.setIndex(n > 65535 ? new T.BufferAttribute(new Uint32Array(this.I), 1) : new T.BufferAttribute(new Uint16Array(this.I), 1)); g.computeBoundingSphere(); g.computeBoundingBox(); return g; }
}
const nk = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
export const alan2 = (P) => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
// kemer eğrisi: x (ortadan uzaklık) → üzengiden yükseklik
export function kemer(k, r) { if (typeof k === 'number') return (x) => k * r * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(x) / r), 1.75)), 0.6); if (k === 'y') return (x) => Math.sqrt(Math.max(0, r * r - x * x)); if (k === 'b') return (x) => 0.42 * Math.sqrt(Math.max(0, r * r - x * x)); if (k === 's') { const e = r * 0.42, R = r + e; return (x) => Math.sqrt(Math.max(0, R * R - (Math.abs(x) + e) ** 2)); } return () => 0; }
// aralıklı açıklık dizisi: L boyunca n adet
export const dizi = (L, n, o, s0 = 0) => Array.from({ length: n }, (_, i) => ({ ...o, s: s0 + ((i + 0.5) * (L - s0 * 2)) / n }));
// ---- bu sayfaya eklenenler ----
// bol: büyük yüzler bu uzunluğa bölünür (köşelere pişen ışık için); 0: bölme yok
const orta = (a, b, t = 0.5) => a.map((x, i) => x + (b[i] - x) * t);
export class Kit2 extends Kit {
  constructor(T, q = 2, bol = 0) { super(T, q); this.bol = bol; }
  face(Q, K, h, uv) {
    if (this.bol && Q.length === 3) { const L = [0, 1, 2].map((i) => Math.hypot(...Q[i].map((x, j) => x - Q[(i + 1) % 3][j]))), m = L.indexOf(Math.max(...L)); if (L[m] > this.bol * 1.5) { const a = Q[m], b = Q[(m + 1) % 3], c = Q[(m + 2) % 3], o = orta(a, b), t = uv && [uv[m], uv[(m + 1) % 3], uv[(m + 2) % 3]], to = uv && orta(t[0], t[1]); this.face([a, o, c], K, h, uv && [t[0], to, t[2]]); this.face([o, b, c], K, h, uv && [to, t[1], t[2]]); return; } }
    super.face(Q, K, h, uv);
  }
  quad(a, b, c, d, K, h, uv) {
    if (this.bol) { const l = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), n = Math.ceil(Math.max(l(a, b), l(d, c)) / this.bol - 0.2), m = Math.ceil(Math.max(l(b, c), l(a, d)) / this.bol - 0.2); if (n > 1 || m > 1) { const P = (s, t) => orta(orta(a, b, s), orta(d, c, s), t), U = uv && ((s, t) => orta(orta(uv[0], uv[1], s), orta(uv[3], uv[2], s), t)); for (let j = 0; j < Math.max(1, m); j++) for (let i = 0; i < Math.max(1, n); i++) { const S = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([x, y]) => [x / Math.max(1, n), y / Math.max(1, m)]); super.face(S.map((q) => P(...q)), K, h, uv && S.map((q) => U(...q))); } return; } }
    super.face([a, b, c, d], K, h, uv);
  }
  torna(u, v, prof, K, n = 12, o = {}) { if (this.bol && !Array.isArray(K[0])) { const Q = [prof[0]]; for (let i = 1; i < prof.length; i++) { const [a, b] = prof[i - 1], [c, d] = prof[i], m = Math.max(1, Math.ceil(Math.hypot(c - a, d - b) / this.bol - 0.2)); for (let j = 1; j <= m; j++) Q.push([a + ((c - a) * j) / m, b + ((d - b) * j) / m]); } prof = Q; } super.torna(u, v, prof, K, n, o); }
  // parametrik yüzey: f(s, t) → [u, y, v]; bak(p) → yüzün bakacağı yön; g(s, t) → doku
  yuz(f, ns, nt, K, bak, g, o = {}) {
    const e = 1e-3, I = []; for (let j = 0; j <= nt; j++) for (let i = 0; i <= ns; i++) {
      const s = i / ns, t = j / nt, p = f(s, t), a = f(Math.max(0, s - e), t), b = f(Math.min(1, s + e), t), c = f(s, Math.max(0, t - e)), d = f(s, Math.min(1, t + e)); let x = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], y = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = Math.hypot(...n); const w = bak(p, s, t); if (l < 1e-9) { n = w; l = Math.hypot(...n) || 1; } n = n.map((q) => q / l); const z = n[0] * w[0] + n[1] * w[1] + n[2] * w[2] < 0; if (z) n = n.map((q) => -q); const uv = g(s, t, p); I.push(this._v(p, n, K, uv[0], uv[1])); }
    for (let j = 0; j < nt; j++) for (let i = 0; i < ns; i++) { const a = I[j * (ns + 1) + i], b = I[j * (ns + 1) + i + 1], c = I[(j + 1) * (ns + 1) + i + 1], d = I[(j + 1) * (ns + 1) + i]; const P = this.P, N = this.N, u = (q, r) => [P[r * 3] - P[q * 3], P[r * 3 + 1] - P[q * 3 + 1], P[r * 3 + 2] - P[q * 3 + 2]], A = u(a, c), B = u(b, d), n = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]], k = (N[a * 3] + N[c * 3]) * n[0] + (N[a * 3 + 1] + N[c * 3 + 1]) * n[1] + (N[a * 3 + 2] + N[c * 3 + 2]) * n[2]; k > 0 ? this.I.push(a, b, c, a, c, d) : this.I.push(a, c, b, a, d, c); }
  }
  // iki eğri arasında gergi yüzey: A(s), B(s) → [u, y, v]
  ara(A, B, n, m, K, bak, g) { this.yuz((s, t) => orta(A(s), B(s), t), n, m, K, bak, g); }
  // yatay çokgen (bol'a göre bölünmüş)
  levha(P, y, K, yon = 1) { this.alan(P, y, K, [], yon); }
}
