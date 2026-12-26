// 15 Temmuz Şehitler Köprüsü'ne çıkan otoyol viyadüklerinin ayakları ve köprünün ekseni. Köprünün kendisi (kuleler, halatlar, tabliye) haritadaki modeldir: tools/kopru.mjs.
// Yolu ve güverte yüksekliği roadnet.mjs ile roadheights.mjs'ten gelir.

export function buildBosphorusBridge({ bridge, R, LMSRC, sampleF, isWater, log }) {
  if (!bridge) return;
  const V = [], K = [], tri = (a, b, c, col) => { V.push(a, b, c); K.push(col, col, col); }, quad = (a, b, c, d, col) => { tri(a, b, c, col); tri(a, c, d, col); };
  const sh = (c, k) => c.map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  const { A, B } = bridge, len = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / len, uz = (B[1] - A[1]) / len, nx = -uz, nz = ux;
  const at = (t, off = 0) => [A[0] + ux * len * t + nx * off, A[1] + uz * len * t + nz * off], CONC = [196, 194, 188];
  /** eksen (ax,az) boyunca yarı uzunluk hl, yana hw, y0..y1 kutu */
  const box = (cx, cz, ax, az, hl, hw, y0, y1, col) => { const bx = -az, bz = ax, P = (sl, sw, y) => [cx + ax * hl * sl + bx * hw * sw, y, cz + az * hl * sl + bz * hw * sw];
    quad(P(-1, -1, y0), P(1, -1, y0), P(1, -1, y1), P(-1, -1, y1), sh(col, 0.92)); quad(P(1, 1, y0), P(-1, 1, y0), P(-1, 1, y1), P(1, 1, y1), sh(col, 0.92)); quad(P(-1, 1, y0), P(-1, -1, y0), P(-1, -1, y1), P(-1, 1, y1), sh(col, 0.84)); quad(P(1, -1, y0), P(1, 1, y0), P(1, 1, y1), P(1, -1, y1), sh(col, 0.84)); quad(P(-1, -1, y1), P(1, -1, y1), P(1, 1, y1), P(-1, 1, y1), col); quad(P(-1, -1, y0), P(1, -1, y0), P(1, 1, y0), P(-1, 1, y0), sh(col, 0.7)); };
  // viyadük ayakları: köprü işaretli otoyol kesimlerinde 45 m'de bir (su üstünde ve köprünün kendisinde yok)
  let piers = 0;
  const onSpan = (x, z) => { const t = ((x - A[0]) * ux + (z - A[1]) * uz) / len, o = Math.abs((x - A[0]) * nx + (z - A[1]) * nz); return t > -0.01 && t < 1.01 && o < 40; };
  // ayak alttaki yolun üstüne gelmesin: zemin yollarının 5 m'lik parçaları
  const RC = 30, RG = new Map(); for (const r of R) { if (r.bridge) continue; for (let i = 0; i + 1 < r.pts.length; i++) { const k = Math.floor(r.pts[i][0] / RC) * 100003 + Math.floor(r.pts[i][1] / RC); (RG.get(k) || RG.set(k, []).get(k)).push(r.pts[i][0], r.pts[i][1], r.pts[i + 1][0], r.pts[i + 1][1], r.w[1] / 2); } }
  const onRoad = (x, z) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = RG.get((Math.floor(x / RC) + a) * 100003 + Math.floor(z / RC) + b); if (!l) continue; for (let q = 0; q < l.length; q += 5) { const ax = l[q], az = l[q + 1], dx = l[q + 2] - ax, dz = l[q + 3] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-9))); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < l[q + 4] + 3.5) return true; } } return false; };
  for (const r of R) { if (!r.bridge || r.w[0] !== 1 || !r.fixed) continue; let acc = 22;
    for (let i = 1; i < r.pts.length; i++) { const [x, z] = r.pts[i], d = Math.hypot(x - r.pts[i - 1][0], z - r.pts[i - 1][1]); acc += d; if (acc < 45) continue; if (onRoad(x, z) && acc < 70) continue; acc = 0; if (isWater(x, z) || onSpan(x, z) || onRoad(x, z)) continue; const g = sampleF(x, z), y = r.h[i]; if (y - 1 - Math.max(g, 0) <= 22) continue; // alçak kesimlerin ayağını oyun kendi çizer
      const dx = (r.pts[i][0] - r.pts[i - 1][0]) / (d || 1), dz = (r.pts[i][1] - r.pts[i - 1][1]) / (d || 1); box(x, z, dx, dz, 1.1, 2.6, g - 2, y - 1.2, CONC); box(x, z, dx, dz, 1.5, r.w[1] / 2 + 0.6, y - 1.2, y - 0.35, CONC); piers++; } }
  const n = V.length, col = new Uint8Array(n * 3); for (let q = 0; q < n; q++) { col[3 * q] = K[q][0]; col[3 * q + 1] = K[q][1]; col[3 * q + 2] = K[q][2]; } const idx = new Uint32Array(n); for (let q = 0; q < n; q++) idx[q] = q;
  const [mx, mz] = at(0.5); LMSRC.push({ t: [901, 0, Math.round(mx), Math.round(mz), n], ox: Math.round(mx) - 1600, oz: Math.round(mz) - 1600, pos: { length: n * 3 }, col, idx, ni: n, P: (i) => V[i], nocut: true });
  log(`15 Temmuz Şehitler Köprüsü: açıklık ${Math.round(len)} m, viyadük ayağı ${piers}; ${n / 3} üçgen`);
  return { x: mx, z: mz };
}
