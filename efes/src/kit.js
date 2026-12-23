// Elle modellenen yapılar için ortak geometri yardımcıları. Çerçeve F = {ox, oz, ux, uz, y0}: yerel (u, y, v) → dünya.
// Renkler K(r,g,b) ile doğrusal uzaya çevrilir; üçgenler tek tek yazılır (düz gölgeleme), yüz yönü n ipucuna göre çevrilir.
export function makeKit(F) {
  const pos = [], col = [], isr = []; let isaret = 0; const mod = (n) => { const o = isaret; isaret = n; return o; };      // isr: yüzey işareti (detay.js: 0 örgü, 1 düz mermer, 2 tuğla, 3 moloz, 4 ahşap / maden, 5 karanlık)
  const lin = (v) => Math.pow(v / 255, 2.2), K = (r, g, b, f = 1) => [lin(r) * f, lin(g) * f, lin(b) * f];
  const put = (p, k) => { pos.push(F.ox + F.ux * p[0] - F.uz * p[2], F.y0 + p[1], F.oz + F.uz * p[0] + F.ux * p[2]); col.push(k[0], k[1], k[2]); isr.push(isaret); };
  const tri = (a, b, c, k, n) => {
    const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2], nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2;
    if (nx * nx + ny * ny + nz * nz < 1e-10) return;
    if (n && nx * n[0] + ny * n[1] + nz * n[2] < 0) { const s = b; b = c; c = s; }
    put(a, k); put(b, k); put(c, k);
  };
  const quad = (a, b, c, d, k, n) => { tri(a, b, c, k, n); tri(a, c, d, k, n); };
  const box = (u0, u1, y0, y1, v0, v1, k, skip = 'b') => {
    const a = [u0, y0, v0], b = [u1, y0, v0], c = [u1, y0, v1], d = [u0, y0, v1], e = [u0, y1, v0], f = [u1, y1, v0], g = [u1, y1, v1], h = [u0, y1, v1];
    if (!skip.includes('b')) quad(a, b, c, d, k, [0, -1, 0]);
    if (!skip.includes('t')) quad(e, f, g, h, k, [0, 1, 0]);
    if (!skip.includes('n')) quad(a, b, f, e, k, [0, 0, -1]);
    if (!skip.includes('s')) quad(d, c, g, h, k, [0, 0, 1]);
    if (!skip.includes('w')) quad(a, d, h, e, k, [-1, 0, 0]);
    if (!skip.includes('e')) quad(b, c, g, f, k, [1, 0, 0]);
  };
  // kesik piramit (kare kesit): r0, y0 → r1, y1; r1 = 0 ise sivri
  const frustum = (uc, vc, r0, y0, r1, y1, k) => {
    const S = [[-1, -1], [1, -1], [1, 1], [-1, 1]], N = [[0, 1, -1], [1, 1, 0], [0, 1, 1], [-1, 1, 0]];
    for (let i = 0; i < 4; i++) { const a = S[i], b = S[(i + 1) % 4]; quad([uc + a[0] * r0, y0, vc + a[1] * r0], [uc + b[0] * r0, y0, vc + b[1] * r0], [uc + b[0] * r1, y1, vc + b[1] * r1], [uc + a[0] * r1, y1, vc + a[1] * r1], k, N[i]); }
  };
  const hip = (u0, u1, v0, v1, y, rise, k) => {
    const w = Math.min(u1 - u0, v1 - v0) / 2, y1 = y + rise, a = [u0, y, v0], b = [u1, y, v0], c = [u1, y, v1], d = [u0, y, v1], A = [u0 + w, y1, v0 + w], B = [u1 - w, y1, v0 + w], Cq = [u1 - w, y1, v1 - w], Dq = [u0 + w, y1, v1 - w];
    quad(a, b, B, A, k, [0, 1, -1]); quad(b, c, Cq, B, k, [1, 1, 0]); quad(c, d, Dq, Cq, k, [0, 1, 1]); quad(d, a, A, Dq, k, [-1, 1, 0]);
  };
  // çokgen prizma: P = [[u,v],...] (dışbükey), üst yüz + yan yüzler
  const prism = (P, y0, y1, k, kSide = k) => {
    const cu = P.reduce((s, p) => s + p[0], 0) / P.length, cv = P.reduce((s, p) => s + p[1], 0) / P.length;
    for (let i = 1; i + 1 < P.length; i++) tri([P[0][0], y1, P[0][1]], [P[i][0], y1, P[i][1]], [P[i + 1][0], y1, P[i + 1][1]], k, [0, 1, 0]);
    for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], kSide, [(a[0] + b[0]) / 2 - cu, 0, (a[1] + b[1]) / 2 - cv]); }
  };
  // duvar düzlemi: f = {o: [u,v], d: duvar boyunca, n: dışarı}
  const FP = (f, s, y, t = 0) => [f.o[0] + f.d[0] * s + f.n[0] * t, y, f.o[1] + f.d[1] * s + f.n[1] * t];
  const wq = (f, s0, s1, y0, y1, t, k) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) quad(FP(f, s0, y0, t), FP(f, s1, y0, t), FP(f, s1, y1, t), FP(f, s0, y1, t), k, [f.n[0], 0, f.n[1]]); };
  const band = (f, s0, s1, y0, y1, t, k) => {
    wq(f, s0, s1, y0, y1, t, k);
    quad(FP(f, s0, y1, 0), FP(f, s1, y1, 0), FP(f, s1, y1, t), FP(f, s0, y1, t), k, [0, 1, 0]); quad(FP(f, s0, y0, 0), FP(f, s1, y0, 0), FP(f, s1, y0, t), FP(f, s0, y0, t), k, [0, -1, 0]);
    quad(FP(f, s0, y0, 0), FP(f, s0, y0, t), FP(f, s0, y1, t), FP(f, s0, y1, 0), k, [-f.d[0], 0, -f.d[1]]); quad(FP(f, s1, y0, 0), FP(f, s1, y0, t), FP(f, s1, y1, t), FP(f, s1, y1, 0), k, [f.d[0], 0, f.d[1]]);
  };
  // pencereli duvar: pencereler duvarla aynı düzlemde. rows: [[alt, üst]], sp: aks aralığı, ww: pencere genişliği
  const winWall = (f, s0, s1, yb, yt, rows, sp, ww, kw, kg, t = 0) => {
    const L = s1 - s0, n = Math.max(1, Math.round(L / sp)), bw = L / n; let y = yb;
    for (const [a, b] of rows) {
      wq(f, s0, s1, y, a, t, kw); let prev = s0;
      for (let i = 0; i < n; i++) { const wl = s0 + (i + 0.5) * bw - ww / 2; wq(f, prev, wl, a, b, t, kw); wq(f, wl, wl + ww, a, b, t, kg); prev = wl + ww; }
      wq(f, prev, s1, a, b, t, kw); y = b;
    }
    wq(f, s0, s1, y, yt, t, kw);
  };
  // kemerli açıklığın üstü: [sc-hw, sc+hw] aralığında kemer eğrisinden yt'ye kadar dolu duvar (pointed > 0: sivri kemer)
  const archFill = (f, sc, hw, spring, yt, k, t = 0, n = 8, pointed = 0) => {
    const P = []; for (let i = 0; i <= n; i++) { const a = (Math.PI * i) / n; P.push([sc - Math.cos(a) * hw, spring + Math.sin(a) * hw * (1 + pointed * 0.35)]); }
    for (let i = 0; i < n; i++) quad(FP(f, P[i][0], P[i][1], t), FP(f, P[i + 1][0], P[i + 1][1], t), FP(f, P[i + 1][0], yt, t), FP(f, P[i][0], yt, t), k, [f.n[0], 0, f.n[1]]);
    return P;
  };
  // kemerli pencere / kapı yüzeyi: dikdörtgen + kemer alınlığı tek renk
  const archPane = (f, sc, hw, y0, spring, k, t = 0, n = 8, pointed = 0) => {
    wq(f, sc - hw, sc + hw, y0, spring, t, k); const c = FP(f, sc, spring, t); let p = FP(f, sc - hw, spring, t);
    for (let i = 1; i <= n; i++) { const a = (Math.PI * i) / n, q = FP(f, sc - Math.cos(a) * hw, spring + Math.sin(a) * hw * (1 + pointed * 0.35), t); tri(c, p, q, k, [f.n[0], 0, f.n[1]]); p = q; }
  };
  // silindir (rv: v yönünde yarıçap; k2 verilirse dilimler iki renk; cap: üst kapak rengi) ve yarım küre kubbe (sy: basıklık)
  const cyl = (uc, vc, r, y0, y1, k, seg = 12, cap = null, k2 = null, rv = r) => {
    for (let i = 0; i < seg; i++) {
      const a = (2 * Math.PI * i) / seg, b = (2 * Math.PI * (i + 1)) / seg, m = (a + b) / 2, A = [uc + r * Math.cos(a), vc + rv * Math.sin(a)], B = [uc + r * Math.cos(b), vc + rv * Math.sin(b)];
      quad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], k2 && i % 2 ? k2 : k, [Math.cos(m), 0, Math.sin(m)]);
      if (cap) tri([uc, y1, vc], [A[0], y1, A[1]], [B[0], y1, B[1]], cap, [0, 1, 0]);
    }
  };
  const dome = (uc, vc, r, y, k, seg = 12, rings = 4, sy = 1, rv = r) => {
    for (let j = 0; j < rings; j++) {
      const p0 = ((Math.PI / 2) * j) / rings, p1 = ((Math.PI / 2) * (j + 1)) / rings, c0 = Math.cos(p0), c1 = Math.cos(p1), y0 = y + r * sy * Math.sin(p0), y1 = y + r * sy * Math.sin(p1);
      for (let i = 0; i < seg; i++) { const a = (2 * Math.PI * i) / seg, b = (2 * Math.PI * (i + 1)) / seg, m = (a + b) / 2;
        quad([uc + r * c0 * Math.cos(a), y0, vc + rv * c0 * Math.sin(a)], [uc + r * c0 * Math.cos(b), y0, vc + rv * c0 * Math.sin(b)], [uc + r * c1 * Math.cos(b), y1, vc + rv * c1 * Math.sin(b)], [uc + r * c1 * Math.cos(a), y1, vc + rv * c1 * Math.sin(a)], k, [Math.cos(m), 0.7, Math.sin(m)]); }
    }
  };
  // üçgen alınlık: f yüzünde [s0, s1] arası, y'den rise kadar yükselen üçgen + arkaya doğru (depth) iki eğimli çatı
  const pediment = (f, s0, s1, y, rise, depth, kFace, kRoof, t = 0) => {
    const sm = (s0 + s1) / 2, a = FP(f, s0, y, t), b = FP(f, s1, y, t), c = FP(f, sm, y + rise, t), a2 = FP(f, s0, y, t - depth), b2 = FP(f, s1, y, t - depth), c2 = FP(f, sm, y + rise, t - depth);
    tri(a, b, c, kFace, [f.n[0], 0, f.n[1]]); quad(a, c, c2, a2, kRoof, [-f.d[0], 1, -f.d[1]]); quad(b, c, c2, b2, kRoof, [f.d[0], 1, f.d[1]]);
  };
  // pencereli blok: C = {WALL, BASE, TRIM, GLASS, ROOF[, ROOF2]}; o.draw: çizilecek yüzler (0:+v 1:-v 2:+u 3:-u), o.rows: pencere sıraları,
  // o.roof: 'hip' (korkuluk + alçak kırma), 'mansard' (eğimli etek + düz tepe), 'flat'
  const block = (u0, u1, v0, v1, H, C, o = {}) => {
    const { draw = [0, 1, 2, 3], rows = [[1.9, 5.6], [8.0, 12.0]], sp = 4.2, ww = 1.9, base = 0.8, sk = -6, roof = 'hip', rise = 1.6, pil = 0.6, par = 0.8, cor = 0.5 } = o, F = faces(u0, u1, v0, v1);
    for (const i of draw) { const f = F[i]; wq(f, 0, f.L, sk, base, 0, C.BASE); winWall(f, 0, f.L, base, H, rows, sp, ww, C.WALL, C.GLASS); if (pil) { band(f, 0, pil, base, H, 0.16, C.TRIM); band(f, f.L - pil, f.L, base, H, 0.16, C.TRIM); } }
    box(u0 - cor, u1 + cor, H, H + 0.7, v0 - cor, v1 + cor, C.TRIM, ''); const y0 = H + 0.7;
    if (roof === 'hip') { box(u0, u1, y0, y0 + par, v0, v1, C.WALL, 'b'); hip(u0 + 1, u1 - 1, v0 + 1, v1 - 1, y0 + par, rise, C.ROOF); }
    else if (roof === 'mansard') {
      const m = Math.min(2.4, (u1 - u0) / 4, (v1 - v0) / 4), y1 = y0 + rise;
      quad([u0, y0, v0], [u1, y0, v0], [u1 - m, y1, v0 + m], [u0 + m, y1, v0 + m], C.ROOF, [0, 1, -1]); quad([u0, y0, v1], [u1, y0, v1], [u1 - m, y1, v1 - m], [u0 + m, y1, v1 - m], C.ROOF, [0, 1, 1]);
      quad([u0, y0, v0], [u0, y0, v1], [u0 + m, y1, v1 - m], [u0 + m, y1, v0 + m], C.ROOF, [-1, 1, 0]); quad([u1, y0, v0], [u1, y0, v1], [u1 - m, y1, v1 - m], [u1 - m, y1, v0 + m], C.ROOF, [1, 1, 0]);
      quad([u0 + m, y1, v0 + m], [u1 - m, y1, v0 + m], [u1 - m, y1, v1 - m], [u0 + m, y1, v1 - m], C.ROOF2 || C.ROOF, [0, 1, 0]);
    } else { box(u0, u1, y0, y0 + par, v0, v1, C.WALL, 'bt'); quad([u0, y0 + par, v0], [u1, y0 + par, v0], [u1, y0 + par, v1], [u0, y0 + par, v1], C.ROOF, [0, 1, 0]); }
  };
  // dikdörtgenin dört dış yüzü (winWall / wq / band için)
  const faces = (u0, u1, v0, v1) => [{ o: [u0, v1], d: [1, 0], n: [0, 1], L: u1 - u0 }, { o: [u1, v0], d: [-1, 0], n: [0, -1], L: u1 - u0 }, { o: [u1, v1], d: [0, -1], n: [1, 0], L: v1 - v0 }, { o: [u0, v0], d: [0, 1], n: [-1, 0], L: v1 - v0 }];
  // ---- çokgen tabanlı yapılar: verideki taban çizgisinden cephe + çatı ----
  const area2 = (P) => { let A = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; A += p[0] * q[1] - q[0] * p[1]; } return A; };
  const ccw = (P) => (area2(P) > 0 ? P : [...P].reverse());
  // kenarları d kadar içeri (d < 0: dışarı) kaydırılmış çokgen
  const offset = (P0, d) => {
    const P = ccw(P0), n = P.length, out = [];
    for (let i = 0; i < n; i++) {
      const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n]; let e1 = [b[0] - a[0], b[1] - a[1]], e2 = [c[0] - b[0], c[1] - b[1]]; const l1 = Math.hypot(...e1) || 1, l2 = Math.hypot(...e2) || 1; e1 = [e1[0] / l1, e1[1] / l1]; e2 = [e2[0] / l2, e2[1] / l2];
      const n1 = [-e1[1], e1[0]], n2 = [-e2[1], e2[0]], k = Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]); out.push([b[0] + ((n1[0] + n2[0]) / k) * d, b[1] + ((n1[1] + n2[1]) / k) * d]);
    }
    return out;
  };
  // çatı için sağlam içeri kaydırma: genişliği 2d'den az olan çıkmalar kaybolur (offset onlarda ters döner)
  const inset2 = (P0, d) => {
    const P = ccw(P0); let E = P.map((a, i) => { const b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9, e = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-e[1], e[0]]; return { a, e, n, c: n[0] * a[0] + n[1] * a[1] + d, L }; }).filter((x) => x.L > 0.05);
    const pj = (q, x) => { const t = x.c - (x.n[0] * q[0] + x.n[1] * q[1]); return [q[0] + x.n[0] * t, q[1] + x.n[1] * t]; };
    for (let g = 0; g < 200 && E.length > 2; g++) {
      const m = E.length, J = []; let bad = -1;                                            // J[i]: E[i-1] ile E[i] birleşimi: [önceki kenarın sonu, bu kenarın başı]
      for (let i = 0; i < m; i++) { const x = E[(i + m - 1) % m], y = E[i], cr = x.e[0] * y.e[1] - x.e[1] * y.e[0], dt = x.e[0] * y.e[0] + x.e[1] * y.e[1]; if (Math.abs(cr) < 0.06) { if (dt < 0) { bad = i; break; } J.push([pj(y.a, x), pj(y.a, y)]); } else { const q = [(x.c * y.n[1] - y.c * x.n[1]) / cr, (x.n[0] * y.c - y.n[0] * x.c) / cr]; J.push([q, q]); } }
      if (bad >= 0) { const i = bad, h = (i + m - 1) % m; E = E.filter((_, k) => k !== i && k !== h); continue; }
      let w = -1e-3, wi = -1; for (let i = 0; i < m; i++) { const q = J[i][1], r = J[(i + 1) % m][0], t = (r[0] - q[0]) * E[i].e[0] + (r[1] - q[1]) * E[i].e[1]; if (t < w) { w = t; wi = i; } }
      if (wi < 0) { const out = []; for (const [q, r] of J) { out.push(q); if (Math.hypot(q[0] - r[0], q[1] - r[1]) > 0.05) out.push(r); } return out; }
      E.splice(wi, 1);
    }
    return null;
  };
  // kulak kesme; H: delikler (avlular) en yakın köşeden dış çizgiye bağlanır
  const triang = (P0, H = []) => {
    let P = ccw(P0).slice();
    for (const h0 of H) { const h = ccw(h0).slice().reverse(); let best = 1e18, bi = 0, bj = 0; P.forEach((p, i) => h.forEach((q, j) => { const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if (d < best) { best = d; bi = i; bj = j; } })); P = [...P.slice(0, bi + 1), ...h.slice(bj), ...h.slice(0, bj + 1), ...P.slice(bi)]; }
    const V = P.map((_, i) => i), out = [], cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); let guard = 0;
    while (V.length > 3 && guard++ < 2000) {
      let cut = false;
      for (let i = 0; i < V.length; i++) {
        const A = P[V[(i + V.length - 1) % V.length]], B = P[V[i]], C = P[V[(i + 1) % V.length]], x = cr(A, B, C); if (x < -1e-9) continue;
        let ok = true; if (x > 1e-9) for (const q of V) { const p = P[q]; if (p === A || p === B || p === C || (p[0] === A[0] && p[1] === A[1]) || (p[0] === B[0] && p[1] === B[1]) || (p[0] === C[0] && p[1] === C[1])) continue; if (cr(A, B, p) >= 0 && cr(B, C, p) >= 0 && cr(C, A, p) >= 0) { ok = false; break; } }
        if (!ok) continue; if (x > 1e-9) out.push([A, B, C]); V.splice(i, 1); cut = true; break;
      }
      if (!cut) break;
    }
    if (V.length === 3) out.push(V.map((i) => P[i])); return out;
  };
  const cap = (P, y, k, H = [], up = 1) => { for (const [a, b, c] of triang(P, H)) tri([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], k, [0, up, 0]); };
  // çokgenin dış duvar yüzleri (inner: avluya bakan yüzler)
  const edges = (P0, inner = false) => { const P = ccw(P0), n = P.length, out = []; for (let i = 0; i < n; i++) { let a = P[i], b = P[(i + 1) % n]; if (inner) [a, b] = [b, a]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.02) continue; const d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; out.push({ o: a, d, n: [d[1], -d[0]], L }); } return out; };
  const slab = (P, y0, y1, k, H = [], kt = k) => { for (const f of edges(P)) wq(f, 0, f.L, y0, y1, 0, k); for (const h of H) for (const f of edges(h, true)) wq(f, 0, f.L, y0, y1, 0, k); cap(P, y1, kt, H); cap(P, y0, k, H, -1); };
  // P tabanlı yapı. o: holes (avlular), rows/sp/ww (pencereler), base, sk (zeminin altına uzama), roof 'flat' | 'hip' (kenardan eğimli, tepesi düz) | 'none',
  // rise, inset (eğimin yatay payı), par (korkuluk), cor (saçak çıkması), ch (saçak kalınlığı), belts [[y0, y1, çıkma]], pil (köşe plastırı), minW (bundan kısa kenara pencere konmaz), each(f, i) ek ayrıntı
  const poly = (P, H, C, o = {}) => {
    const { holes = [], rows = [[1.9, 5.6]], sp = 4.2, ww = 1.9, base = 0.8, sk = -6, roof = 'flat', rise = 3, inset = 4.5, par = 0.9, cor = 0.5, ch = 0.7, belts = [], pil = 0, minW = 2.6, each = null, R = null } = o;
    const F = edges(P), G = holes.flatMap((h) => edges(h, true));
    [...F, ...G].forEach((f, i) => {
      wq(f, 0, f.L, sk, base, 0, C.BASE); if (f.L >= minW && rows.length) winWall(f, 0, f.L, base, H, rows, sp, ww, C.WALL, C.GLASS); else wq(f, 0, f.L, base, H, 0, C.WALL);
      for (const [a, b, t] of belts) band(f, 0, f.L, a, b, t, C.TRIM); if (pil && f.L > 6) { band(f, 0, pil, base, H, 0.16, C.TRIM); band(f, f.L - pil, f.L, base, H, 0.16, C.TRIM); }
      if (each) each(f, i, i >= F.length);
    });
    const Q = offset(P, -cor), QH = holes.map((h) => offset(h, cor)), y = H + ch; slab(Q, H, y, C.TRIM, QH, roof === 'hip' ? C.ROOF : C.TRIM);
    if (roof === 'flat') {
      const P1 = offset(P, 0.45), H1 = holes.map((h) => offset(h, -0.45)), y1 = y + par;
      for (const f of F) wq(f, 0, f.L, y, y1, 0, C.WALL); for (const f of G) wq(f, 0, f.L, y, y1, 0, C.WALL);
      const A = ccw(P); P1.forEach((p, i) => { const j = (i + 1) % P1.length; quad([A[i][0], y1, A[i][1]], [A[j][0], y1, A[j][1]], [P1[j][0], y1, P1[j][1]], [p[0], y1, p[1]], C.TRIM, [0, 1, 0]); }); for (const f of edges(P1, true)) wq(f, 0, f.L, y + 0.1, y1, 0, C.WALL);
      cap(P1, y + 0.1, C.ROOF, H1);
    } else if (roof === 'hip') {
      // eğim: saçak çizgisi ile içeri kaydırılmış çizgi arasındaki kuşak üçgenlenir (dış köşeler y, iç köşeler y + rise); tepesi düz
      const P1 = R ? null : inset2(P, inset), H1 = holes.map((h) => offset(h, -inset)), slope = (A, B, top) => { const up = new Set(top), h = (p) => (up.has(p) ? y + rise : y); for (const [a, b, c] of triang(A, [B])) tri([a[0], h(a), a[1]], [b[0], h(b), b[1]], [c[0], h(c), c[1]], C.ROOF, [0, 1, 0]); };
      if (R) { const q = (i) => [R.V[3 * i], y + rise * R.V[3 * i + 2], R.V[3 * i + 1]]; for (let i = 0; i < R.I.length; i += 3) tri(q(R.I[i]), q(R.I[i + 1]), q(R.I[i + 2]), C.ROOF, [0, 1, 0]); }      // hazır çatı ağı (yapi_patch.py)
      else if (!P1) cap(P, y + 0.05, C.ROOF, holes); else { slope(P, P1, P1); H1.forEach((b, i) => slope(b, holes[i], b)); cap(P1, y + rise, C.ROOF2 || C.ROOF, H1); }
    }
  };
  const geometry = (THREE) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3)); g.computeBoundingSphere(); return g; };
  return { pos, col, isr, mod, K, tri, quad, box, frustum, hip, prism, FP, wq, band, winWall, archFill, archPane, cyl, dome, pediment, block, faces, area2, ccw, offset, triang, cap, edges, slab, poly, geometry };
}
// birden çok çerçevede kurulan parçaları tek geometride birleştirir
export function mergeKits(THREE, kits) {
  const n = kits.reduce((s, k) => s + k.pos.length, 0), p = new Float32Array(n), c = new Float32Array(n), q = new Float32Array(n / 3); let o = 0;
  for (const k of kits) { p.set(k.pos, o); c.set(k.col, o); q.set(k.isr, o / 3); o += k.pos.length; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('aIs', new THREE.BufferAttribute(q, 1)); g.computeBoundingSphere(); return g;
}
