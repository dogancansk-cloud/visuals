// Elle modellenen yapılar için ortak geometri yardımcıları. Çerçeve F = {ox, oz, ux, uz, y0}: yerel (u, y, v) → dünya.
// Renkler K(r,g,b) ile doğrusal uzaya çevrilir; üçgenler tek tek yazılır (düz gölgeleme), yüz yönü n ipucuna göre çevrilir.
export function makeKit(F) {
  const pos = [], col = [];
  const lin = (v) => Math.pow(v / 255, 2.2), K = (r, g, b, f = 1) => [lin(r) * f, lin(g) * f, lin(b) * f];
  const put = (p, k) => { pos.push(F.ox + F.ux * p[0] - F.uz * p[2], F.y0 + p[1], F.oz + F.uz * p[0] + F.ux * p[2]); col.push(k[0], k[1], k[2]); };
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
  const geometry = (THREE) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3)); g.computeBoundingSphere(); return g; };
  return { pos, col, K, tri, quad, box, frustum, hip, prism, FP, wq, band, winWall, archFill, archPane, cyl, dome, pediment, block, faces, geometry };
}
// birden çok çerçevede kurulan parçaları tek geometride birleştirir
export function mergeKits(THREE, kits) {
  const n = kits.reduce((s, k) => s + k.pos.length, 0), p = new Float32Array(n), c = new Float32Array(n); let o = 0;
  for (const k of kits) { p.set(k.pos, o); c.set(k.col, o); o += k.pos.length; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeBoundingSphere(); return g;
}
