// İstanbul 1453: surlar. Hatlar data/city.json → walls (tools/geo1453.py). Hepsi tam ve ayakta (1453): kara surları üç sıralı
// (iç sur + dış sur + hendek), Blakhernai tek sıra, Marmara ve Haliç deniz surları, Galata (Ceneviz) surları, Kontoskalion mendirekleri.
export function buildSurlar(THREE, C, ground) {
  const lin = (v) => Math.pow(v / 255, 2.2), K = (r, g, b) => [lin(r), lin(g), lin(b)], sh = (k, f) => [k[0] * f, k[1] * f, k[2] * f];
  const STONE = K(218, 206, 180), BRICK = K(178, 100, 74), GAL = K(196, 190, 176), DARK = K(58, 48, 40), WALK = K(190, 180, 158), UP = [0, 1, 0];
  let P = [], Q = [];
  const tri = (a, b, c, k, n) => {
    const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2], nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2;
    if (nx * nx + ny * ny + nz * nz < 1e-9) return;
    if (nx * n[0] + ny * n[1] + nz * n[2] < 0) { const s = b; b = c; c = s; }
    P.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); Q.push(k[0], k[1], k[2], k[0], k[1], k[2], k[0], k[1], k[2]);
  };
  const quad = (a, b, c, d, k, n) => { tri(a, b, c, k, n); tri(a, c, d, k, n); };
  const flush = (name, far, x, z) => { if (!P.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(Q), 3)); g.computeVertexNormals(); g.computeBoundingSphere(); P = []; Q = []; return { g, name, far, x, z }; };
  // yatay şeritli dikey yüz (üstten derinlik, tuğla mı)
  const face = (ax, az, at, ab, bx, bz, bt, bb, rows, ks, n) => {
    let pa = 0, pb = 0; const ha = at - ab, hb = bt - bb;
    for (const [off, brick] of rows) { const oa = Math.min(off, ha), ob = Math.min(off, hb); if (oa - pa > 1e-3 || ob - pb > 1e-3) quad([ax, at - pa, az], [bx, bt - pb, bz], [bx, bt - ob, bz], [ax, at - oa, az], brick ? BRICK : ks, n); pa = oa; pb = ob; }
  };
  const resample = (L, step) => {
    const out = []; let acc = 0, nxt = 0;
    for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < 1e-6) continue; const d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]; while (nxt <= acc + len + 1e-9) { const t = nxt - acc; out.push({ x: a[0] + d[0] * t, z: a[1] + d[1] * t, dx: d[0], dz: d[1], s: nxt }); nxt += step; } acc += len; }
    const e = L[L.length - 1], p = out[out.length - 1]; if (Math.hypot(e[0] - p.x, e[1] - p.z) > 1) out.push({ x: e[0], z: e[1], dx: p.dx, dz: p.dz, s: acc });
    return out;
  };
  const offset = (L, d) => L.map((p, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - ((b[1] - a[1]) / len) * d, p[1] + ((b[0] - a[0]) / len) * d]; });
  const R_IN = [[1.0, 0], [1.5, 1], [4.6, 0], [5.1, 1], [8.2, 0], [8.7, 1], [1e9, 0]], R_OUT = [[0.9, 0], [1.3, 1], [4.2, 0], [4.6, 1], [1e9, 0]], R_SEA = [[1.3, 0], [1.8, 1], [1e9, 0]], R_TOW = [[1.2, 0], [1.7, 1], [5.5, 0], [6.0, 1], [10.5, 0], [11, 1], [1e9, 0]], R_PLAIN = [[1e9, 0]];
  const gates = C.places.filter((p) => p.t === 'kapi' || p.t === 'altinkapi');
  // sur perdesi + burçlar. o: {H, th, rows, out (dışarısı yönün sağı +1 / solu -1), tow: {every, w, dp, H, rows, shift}, ks, mer, gate}
  function wall(L, o, name) {
    const S = resample(L, o.seg || 7), n = S.length, ks = o.ks || STONE, hw = o.th / 2;
    const g = S.map((p) => ground(p.x, p.z)), top = g.map((_, i) => { let s = 0, c = 0; for (let k = Math.max(0, i - 3); k <= Math.min(n - 1, i + 3); k++) { s += Math.max(0.3, g[k]); c++; } return Math.max(s / c, g[i] - 1) + o.H; });
    const side = (p, t) => [p.x + -p.dz * t, p.z + p.dx * t];          // t > 0: yönün sağı
    const mer = [];
    for (let i = 0; i < n - 1; i++) {
      const a = S[i], b = S[i + 1], ba = Math.min(g[i], 0.2) - 2.2, bb = Math.min(g[i + 1], 0.2) - 2.2;
      for (const sgn of [1, -1]) {
        const A = side(a, sgn * hw), B = side(b, sgn * hw), nn = [-a.dz * sgn, 0, a.dx * sgn];
        face(A[0], A[1], top[i], Math.min(ba, ground(A[0], A[1]) - 2), B[0], B[1], top[i + 1], Math.min(bb, ground(B[0], B[1]) - 2), sgn === o.out ? o.rows : R_PLAIN, sgn === o.out ? ks : sh(ks, 0.94), nn);
      }
      const A1 = side(a, hw), A2 = side(a, -hw), B1 = side(b, hw), B2 = side(b, -hw);
      quad([A1[0], top[i], A1[1]], [B1[0], top[i + 1], B1[1]], [B2[0], top[i + 1], B2[1]], [A2[0], top[i], A2[1]], WALK, UP);
      if (o.mer) mer.push([a, b, top[i], top[i + 1]]);
    }
    // burçlar
    const T = o.tow;
    if (T) {
      const tot = S[n - 1].s; let gi = 0;
      for (let s = (T.shift || 0) + T.every / 2; s < tot - 8; s += T.every) {
        let i = Math.min(n - 1, Math.round(s / (o.seg || 7))); const p = S[i];
        if (o.gate && gates.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 30)) continue;
        tower(p, T.w, T.dp, top[i] + (T.H - o.H), o.out, T.rows || R_PLAIN, ks, T.off ?? T.dp / 2 - 0.5);
      }
      if (o.gate) for (const q of gates) {
        let bi = -1, bd = 60; for (let i = 0; i < n; i++) { const d = Math.hypot(S[i].x - q.x, S[i].z - q.z); if (d < bd) { bd = d; bi = i; } }
        if (bi < 0) continue; const p = S[bi];
        for (const sg of [-1, 1]) tower({ x: p.x + p.dx * sg * (T.w / 2 + 3.2), z: p.z + p.dz * sg * (T.w / 2 + 3.2), dx: p.dx, dz: p.dz }, T.w + 1, T.dp + 1, top[bi] + (T.H - o.H) + 2, o.out, T.rows || R_PLAIN, ks, T.dp / 2);
        for (const sgn of [1, -1]) { const c0 = side(p, sgn * (hw + 0.18)), y = ground(p.x, p.z), w2 = 2.6, hh = Math.min(o.H - 2.5, 7.5); quad([c0[0] - p.dx * w2, y - 1, c0[1] - p.dz * w2], [c0[0] + p.dx * w2, y - 1, c0[1] + p.dz * w2], [c0[0] + p.dx * w2, y + hh, c0[1] + p.dz * w2], [c0[0] - p.dx * w2, y + hh, c0[1] - p.dz * w2], DARK, [-p.dz * sgn, 0, p.dx * sgn]); }
      }
    }
    const main = flush(name), res = main ? [main] : [];
    // dendanlar (yalnız yakından): ~1 km'lik parçalar
    if (o.mer) for (let c0 = 0; c0 < mer.length; c0 += 140) {
      const part = mer.slice(c0, c0 + 140); let k = 0;
      for (const [a, b, ta, tb] of part) { if (k++ % 2) continue; const A = side(a, o.out * (hw - 0.35)), len = Math.hypot(b.x - a.x, b.z - a.z) * 0.62; obox(A[0] + a.dx * len / 2, A[1] + a.dz * len / 2, [a.dx, a.dz], len / 2, 0.35, ta, ta + 1.0, ks); }
      const m = part[Math.floor(part.length / 2)][0], f = flush(name + '-dendan', 2300, m.x, m.z); if (f) res.push(f);
    }
    return res;
  }
  const obox = (x, z, d, hu, hv, y0, y1, k) => {
    const nn = [-d[1], d[0]], c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + d[0] * hu * a + nn[0] * hv * b, z + d[1] * hu * a + nn[1] * hv * b]);
    quad([c[0][0], y1, c[0][1]], [c[1][0], y1, c[1][1]], [c[2][0], y1, c[2][1]], [c[3][0], y1, c[3][1]], k, UP);
    for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], i % 2 ? sh(k, 0.93) : k, [(a[0] + b[0]) / 2 - x, 0, (a[1] + b[1]) / 2 - z]); }
  };
  function tower(p, w, dp, yt, out, rows, ks, off) {
    const nn = [-p.dz * out, p.dx * out], cx = p.x + nn[0] * off, cz = p.z + nn[1] * off, d = [p.dx, p.dz];
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [cx + d[0] * (w / 2) * a + nn[0] * (dp / 2) * b, cz + d[1] * (w / 2) * a + nn[1] * (dp / 2) * b]);
    const yb = Math.min(...c.map((q) => ground(q[0], q[1])), 0.2) - 2.2;
    for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; face(a[0], a[1], yt, yb, b[0], b[1], yt, yb, rows, i % 2 ? sh(ks, 0.93) : ks, [(a[0] + b[0]) / 2 - cx, 0, (a[1] + b[1]) / 2 - cz]); }
    quad([c[0][0], yt, c[0][1]], [c[1][0], yt, c[1][1]], [c[2][0], yt, c[2][1]], [c[3][0], yt, c[3][1]], WALK, UP);
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) obox(cx + d[0] * (w / 2 - 0.9) * a + nn[0] * (dp / 2 - 0.9) * b, cz + d[1] * (w / 2 - 0.9) * a + nn[1] * (dp / 2 - 0.9) * b, d, 0.9, 0.9, yt, yt + 1.1, ks);
  }
  const W = C.walls, out = [];
  const push = (r) => { for (const x of r) out.push(x); };
  // kara surları: iç sur (yüksek, kalın, 96 burç), dış sur (alçak), hendek duvarı
  push(wall(W.land, { H: 12, th: 4.8, rows: R_IN, out: -1, mer: 1, gate: 1, tow: { every: 61, w: 10.5, dp: 10, H: 19.5, rows: R_TOW } }, 'kara-ic'));
  push(wall(offset(W.land, -17), { H: 8.2, th: 2.2, rows: R_OUT, out: -1, mer: 1, gate: 1, tow: { every: 61, shift: 30, w: 6.5, dp: 6, H: 11.5, rows: R_OUT } }, 'kara-dis'));
  push(wall(offset(W.land, -35.5), { H: 1.7, th: 1.2, rows: R_PLAIN, out: -1, seg: 14 }, 'hendek-ic'));
  push(wall(offset(W.land, -55), { H: 0.6, th: 1.0, rows: R_PLAIN, out: -1, seg: 14, ks: K(170, 160, 136) }, 'hendek-dis'));
  push(wall(W.blach, { H: 15, th: 4.2, rows: R_IN, out: -1, mer: 1, gate: 1, tow: { every: 44, w: 11, dp: 9.5, H: 21.5, rows: R_TOW } }, 'blakhernai'));
  push(wall(W.marmara, { H: 11.5, th: 3, rows: R_SEA, out: 1, mer: 1, seg: 9, tow: { every: 50, w: 8, dp: 7, H: 15.5, rows: R_SEA } }, 'marmara'));
  push(wall(W.gh, { H: 10, th: 2.8, rows: R_SEA, out: 1, mer: 1, seg: 9, tow: { every: 54, w: 7.5, dp: 6.5, H: 14, rows: R_SEA } }, 'halic'));
  push(wall(W.galL, { H: 10.5, th: 2.4, rows: R_PLAIN, out: -1, mer: 1, seg: 8, ks: GAL, tow: { every: 47, w: 7, dp: 6.5, H: 14.5 } }, 'galata-kara'));
  push(wall(W.galS, { H: 8, th: 2.2, rows: R_PLAIN, out: -1, mer: 1, seg: 8, ks: GAL, tow: { every: 62, w: 6.5, dp: 6, H: 11.5 } }, 'galata-deniz'));
  for (const m of W.moles) { push(wall(m, { H: 3.2, th: 5.5, rows: R_PLAIN, out: 1, seg: 10 }, 'mendirek')); const e = m[m.length - 1], b = m[m.length - 2], len = Math.hypot(e[0] - b[0], e[1] - b[1]); tower({ x: e[0], z: e[1], dx: (e[0] - b[0]) / len, dz: (e[1] - b[1]) / len }, 8, 8, 9.5, 1, R_SEA, STONE, 0); push([flush('mendirek-kule')]); }
  return out.filter(Boolean);
}
