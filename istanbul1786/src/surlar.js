// Kara ve deniz surları — veriden (data/walls.json) işlemsel olarak kurulur: taş + tuğla hatıllı gövde, araziyi izleyen üst kot,
// mazgallı korkuluk (dendan), kare burçlar, alçak ön sur ve hendek duvarı. Eski pişirilmiş düz kutuların yerini alır
// (veri düzeltmesi: tools/notes2_patch.py).
//   b = [x, z, uzunluk, yükseklik, kalınlık, açı, tür]   tür: 0 ana sur, 1 ön sur, 2 hendek duvarı, 3 burç, 4 ön sur burcu
//       kutu ekseni: boyunca (cos a, -sin a), kalınlık yönü (sin a, cos a)
//   t = [yükseklik, x0, z0, x1, z1, ...]                  burç çokgenleri
// Çıktı: [{ x, z, base, detail }] — hücre başına iki geometri; "detail" (dendanlar) yalnız yakından çizilir.
export function buildSurlar(THREE, W, ground, CELL = 900) {
  const lin = (v) => Math.pow(v / 255, 2.2), K = (r, g, b) => [lin(r), lin(g), lin(b)];
  const STONE = K(226, 208, 170), BRICK = K(190, 98, 64), WALK = K(188, 176, 150), TOWER = K(234, 216, 178), SCARP = K(202, 188, 158);
  const CXZ = (x, z) => z < -40 && x > -1050 ? [-450, -80] : [-1900, 900];                                     // tarihî yarımadanın ortası: dış yüz bundan uzağa bakar
  const cells = new Map(); let P, Q;                              // P: konum dizisi, Q: renk dizisi (geçerli hedef)
  const cellOf = (x, z) => { const k = Math.floor(x / CELL) + '_' + Math.floor(z / CELL); let c = cells.get(k); if (!c) cells.set(k, (c = { bp: [], bc: [], dp: [], dc: [], sx: 0, sz: 0, n: 0 })); c.sx += x; c.sz += z; c.n++; return c; };
  const tri = (a, b, c, k, n) => {
    const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2], nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2;
    if (nx * nx + ny * ny + nz * nz < 1e-9) return;
    if (nx * n[0] + ny * n[1] + nz * n[2] < 0) { const s = b; b = c; c = s; }
    P.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); Q.push(k[0], k[1], k[2], k[0], k[1], k[2], k[0], k[1], k[2]);
  };
  const quad = (a, b, c, d, k, n) => { tri(a, b, c, k, n); tri(a, c, d, k, n); };
  const sh = (k, f) => [k[0] * f, k[1] * f, k[2] * f], rnd = (i) => { const s = Math.sin(i * 12.9898) * 43758.5453; return s - Math.floor(s); };
  const UP = [0, 1, 0];
  // yatay şeritli dikey yüz: a → b kenarı; her uçta üst kot ve taban; rows = [[üstten derinlik, tuğla mı]]
  const face = (ax, az, at, ab, bx, bz, bt, bb, rows, ks, n) => {
    let pa = 0, pb = 0; const ha = at - ab, hb = bt - bb;
    for (const [off, brick] of rows) {
      const oa = Math.min(off, ha), ob = Math.min(off, hb);
      if (oa - pa > 1e-3 || ob - pb > 1e-3) quad([ax, at - pa, az], [bx, bt - pb, bz], [bx, bt - ob, bz], [ax, at - oa, az], brick ? BRICK : ks, n);
      pa = oa; pb = ob;
    }
  };
  // yönlü kutu: merkez (x, z), d boyunca yarı boy hu, n boyunca yarı en hv; altı yok
  const obox = (x, z, d, n, hu, hv, y0, y1, k) => {
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + d[0] * hu * a + n[0] * hv * b, z + d[1] * hu * a + n[1] * hv * b]);
    quad([c[0][0], y1, c[0][1]], [c[1][0], y1, c[1][1]], [c[2][0], y1, c[2][1]], [c[3][0], y1, c[3][1]], k, UP);
    for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], k, [(a[0] + b[0]) / 2 - x, 0, (a[1] + b[1]) / 2 - z]); }
  };
  const R_MAIN = [[2.7, 0], [3.4, 1], [6.6, 0], [7.3, 1], [1e9, 0]], R_OUT = [[2.6, 0], [3.2, 1], [1e9, 0]], R_TOW = [[3.4, 0], [4.1, 1], [8.8, 0], [9.5, 1], [14.2, 0], [14.9, 1], [1e9, 0]], R_OT = [[2.8, 0], [3.4, 1], [1e9, 0]], R_PLAIN = [[1e9, 0]];
  // çokgen gövde (burç): şeritli yan yüzler + üst + köşe dendanları
  const prism = (pts, H, rows, ks, cell, i, mer) => {
    let cx = 0, cz = 0, gmin = 1e9; for (const p of pts) { cx += p[0]; cz += p[1]; gmin = Math.min(gmin, ground(p[0], p[1])); } cx /= pts.length; cz /= pts.length;
    const top = ground(cx, cz) + H, base = gmin - 1.2, k = sh(ks, 0.95 + 0.1 * rnd(i));
    P = cell.bp; Q = cell.bc;
    for (let j = 0; j < pts.length; j++) { const a = pts[j], b = pts[(j + 1) % pts.length]; face(a[0], a[1], top, base, b[0], b[1], top, base, rows, k, [(a[0] + b[0]) / 2 - cx, 0, (a[1] + b[1]) / 2 - cz]); }
    for (let j = 0; j < pts.length; j++) { const a = pts[j], b = pts[(j + 1) % pts.length]; tri([cx, top, cz], [a[0], top, a[1]], [b[0], top, b[1]], WALK, UP); }
    return top;
  };
  W.b.forEach(([x, z, L, H, T, a, kind], i) => {
    const d = [Math.cos(a), -Math.sin(a)]; let n = [Math.sin(a), Math.cos(a)]; const [CX, CZ] = CXZ(x, z); if (n[0] * (x - CX) + n[1] * (z - CZ) < 0) n = [-n[0], -n[1]];
    const cell = cellOf(x, z), f = 0.94 + 0.1 * rnd(i);
    if (kind === 3 || kind === 4) {                                // burçlar
      const hu = L / 2, hv = T / 2, pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [x + d[0] * hu * s + n[0] * hv * t, z + d[1] * hu * s + n[1] * hv * t]);
      const top = prism(pts, H, kind === 3 ? R_TOW : R_OT, TOWER, cell, i), m = kind === 3 ? 1.15 : 0.7, mh = kind === 3 ? 1.9 : 1.3, k = sh(TOWER, f);
      for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P = kind === 3 ? cell.bp : cell.dp; Q = kind === 3 ? cell.bc : cell.dc; obox(x + d[0] * (hu - m) * s + n[0] * (hv - m) * t, z + d[1] * (hu - m) * s + n[1] * (hv - m) * t, d, n, m, m, top - 0.1, top + mh, k); }
      if (kind === 3) { P = cell.dp; Q = cell.dc; for (const [s, t] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) obox(x + d[0] * (hu - m) * s + n[0] * (hv - m) * t, z + d[1] * (hu - m) * s + n[1] * (hv - m) * t, d, n, s ? m * 0.6 : m, t ? m * 0.6 : m, top - 0.1, top + mh, k); }
      return;
    }
    // duvar: araziyi izleyen parçalar
    const step = kind === 2 ? 20 : 14, np = Math.max(1, Math.ceil(L / step)), rows = kind === 0 ? R_MAIN : kind === 1 ? R_OUT : R_PLAIN, ks = sh(kind === 2 ? SCARP : STONE, f);
    const S = [];
    for (let j = 0; j <= np; j++) {
      const u = -L / 2 + (L * j) / np, mx = x + d[0] * u, mz = z + d[1] * u, ox = mx + n[0] * T / 2, oz = mz + n[1] * T / 2, ix = mx - n[0] * T / 2, iz = mz - n[1] * T / 2, g = ground(mx, mz);
      S.push({ u, ox, oz, ix, iz, top: g + H, base: Math.min(g, ground(ox, oz), ground(ix, iz)) - 1.2 });
    }
    for (let j = 0; j < np; j++) {
      const A = S[j], B = S[j + 1]; P = cell.bp; Q = cell.bc;
      face(A.ox, A.oz, A.top, A.base, B.ox, B.oz, B.top, B.base, rows, ks, [n[0], 0, n[1]]);
      face(A.ix, A.iz, A.top, A.base, B.ix, B.iz, B.top, B.base, rows, ks, [-n[0], 0, -n[1]]);
      quad([A.ox, A.top, A.oz], [B.ox, B.top, B.oz], [B.ix, B.top, B.iz], [A.ix, A.top, A.iz], kind === 2 ? ks : WALK, UP);
      if (kind === 2) continue;
      // dendanlar: dış kenar boyunca
      const len = L / np, mw = kind === 0 ? 1.15 : 0.9, sp = kind === 0 ? 4.6 : 3.6, mh = kind === 0 ? 1.6 : 1.2, cnt = Math.max(1, Math.floor(len / sp)); P = cell.dp; Q = cell.dc;
      for (let q = 0; q < cnt; q++) { const t = (q + 0.5) / cnt, u = A.u + len * t, y = A.top + (B.top - A.top) * t; obox(x + d[0] * u + n[0] * (T / 2 - 0.4), z + d[1] * u + n[1] * (T / 2 - 0.4), d, n, mw, 0.4, y - 0.35, y + mh, ks); }
    }
    P = cell.bp; Q = cell.bc;
    for (const [E, s] of [[S[0], -1], [S[np], 1]]) quad([E.ox, E.top, E.oz], [E.ix, E.top, E.iz], [E.ix, E.base, E.iz], [E.ox, E.base, E.oz], ks, [d[0] * s, 0, d[1] * s]);
  });
  (W.t || []).forEach((t, i) => { const pts = []; for (let j = 1; j + 1 < t.length; j += 2) pts.push([t[j], t[j + 1]]); let cx = 0, cz = 0; for (const p of pts) { cx += p[0]; cz += p[1]; } prism(pts, t[0], R_TOW, TOWER, cellOf(cx / pts.length, cz / pts.length), i + 5000); });
  const geo = (p, c) => { if (!p.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(c), 3)); g.computeBoundingSphere(); return g; };
  return [...cells.values()].map((c) => ({ x: c.sx / c.n, z: c.sz / c.n, base: geo(c.bp, c.bc), detail: geo(c.dp, c.dc) }));
}
