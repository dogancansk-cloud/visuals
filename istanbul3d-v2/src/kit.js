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
  // dikdörtgenin dört dış yüzü (winWall / wq / band için)
  const faces = (u0, u1, v0, v1) => [{ o: [u0, v1], d: [1, 0], n: [0, 1], L: u1 - u0 }, { o: [u1, v0], d: [-1, 0], n: [0, -1], L: u1 - u0 }, { o: [u1, v1], d: [0, -1], n: [1, 0], L: v1 - v0 }, { o: [u0, v0], d: [0, 1], n: [-1, 0], L: v1 - v0 }];
  const geometry = (THREE) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3)); g.computeBoundingSphere(); return g; };
  return { pos, col, K, tri, quad, box, frustum, hip, prism, FP, wq, band, winWall, faces, geometry };
}
