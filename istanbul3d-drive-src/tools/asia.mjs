// 15 Temmuz Şehitler Köprüsü'nün görünen yapısı (yolu ve güverte yüksekliği roadnet.mjs ile roadheights.mjs'ten gelir)

const DECK_Y = 66; // ana açıklıkta güverte (gerçekte deniz üstünde 64 m)

/** kuleler, ana halatlar, askı halatları, tabliye kirişi, viyadük ayakları */
export function buildBosphorusBridge({ bridge, world, R, LMSRC, sampleF, isWater, log }) {
  if (!bridge) return;
  const V = [], K = [], tri = (a, b, c, col) => { V.push(a, b, c); K.push(col, col, col); }, quad = (a, b, c, d, col) => { tri(a, b, c, col); tri(a, c, d, col); };
  const sh = (c, k) => c.map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  const { A, B } = bridge, len = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / len, uz = (B[1] - A[1]) / len, nx = -uz, nz = ux;
  const at = (t, off = 0) => [A[0] + ux * len * t + nx * off, A[1] + uz * len * t + nz * off];
  /** eksen (ax,az) boyunca yarı uzunluk hl, yana hw, y0..y1 kutu; uçlarda dy kadar eğik (halat parçaları için) */
  const box = (cx, cz, ax, az, hl, hw, y0, y1, col, dy = 0) => { const bx = -az, bz = ax, P = (sl, sw, y) => [cx + ax * hl * sl + bx * hw * sw, y + dy * sl, cz + az * hl * sl + bz * hw * sw];
    quad(P(-1, -1, y0), P(1, -1, y0), P(1, -1, y1), P(-1, -1, y1), sh(col, 0.92)); quad(P(1, 1, y0), P(-1, 1, y0), P(-1, 1, y1), P(1, 1, y1), sh(col, 0.92)); quad(P(-1, 1, y0), P(-1, -1, y0), P(-1, -1, y1), P(-1, 1, y1), sh(col, 0.84)); quad(P(1, -1, y0), P(1, 1, y0), P(1, 1, y1), P(1, -1, y1), sh(col, 0.84)); quad(P(-1, -1, y1), P(1, -1, y1), P(1, 1, y1), P(-1, 1, y1), col); quad(P(-1, -1, y0), P(1, -1, y0), P(1, 1, y0), P(-1, 1, y0), sh(col, 0.7)); };
  // güverte yüksekliği: açıklık yollarının profilinden
  const spanW = new Set(bridge.spanIdx.map((i) => world.ways[i])), spanR = R.filter((r) => spanW.has(r.w) && r.bridge);
  const deckY = (t) => { const [x, z] = at(t); let best = DECK_Y, bd = 1e9; for (const r of spanR) for (let i = 0; i < r.pts.length; i++) { const d = Math.hypot(r.pts[i][0] - x, r.pts[i][1] - z); if (d < bd) { bd = d; best = r.h[i]; } } return best; };
  const STEEL = [176, 182, 190], GIRD = [104, 110, 120], CONC = [196, 194, 188], TOP = 165, t0 = bridge.t0, t1 = bridge.t1, HW = bridge.half + 5.25 + 2.2, CO = HW + 0.9; // halat düzlemi: tabliye kenarının hemen dışı
  // tabliye kirişi (yolun altında) ve yaya kenarları
  const N = Math.ceil(len / 12);
  for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, m = (a + b) / 2, [x, z] = at(m), ya = deckY(a), yb = deckY(b), ym = (ya + yb) / 2; box(x, z, ux, uz, len / N / 2 + 0.05, HW, ym - 3.2, ym - 0.35, GIRD, (yb - ya) / 2);
    for (const o of [-HW + 0.25, HW - 0.25]) { const [rx, rz] = at(m, o); box(rx, rz, ux, uz, len / N / 2 + 0.05, 0.12, ym - 0.35, ym + 1.15, sh(STEEL, 0.9), (yb - ya) / 2); } }
  // kuleler: iki bacak + üç kiriş
  for (const t of [t0, t1]) { const dy = deckY(t);
    for (const o of [-CO, CO]) { const [x, z] = at(t, o), g = isWater(x, z) ? -6 : sampleF(x, z) - 3; box(x, z, ux, uz, 3.4, 2.6, g, TOP, STEEL); box(x, z, ux, uz, 5.5, 4.6, g, Math.max(3, g + 7), CONC); }
    for (const y of [dy - 7, 112, TOP - 5]) { const [x, z] = at(t); box(x, z, nx, nz, CO, 2.4, y - 2.2, y + 2.2, STEEL); } }
  // ana halatlar ve askılar
  // gece ışıkları: ana halatlar boyunca (9 m'de bir), yan halatlarda, kule yüzlerinde
  const lights = [];
  for (const o of [-CO, CO]) { const low = deckY(0.5) + 4, sagL = (t) => { const k = (t - t0) / (t1 - t0); return low + (TOP - low) * (2 * k - 1) * (2 * k - 1); }, nL = Math.round(((t1 - t0) * len) / 9);
    for (let i = 0; i <= nL; i++) { const t = t0 + (t1 - t0) * i / nL, [x, z] = at(t, o); lights.push(x, sagL(t) + 0.6, z); }
    for (const [ta, tb, ya, yb] of [[0, t0, deckY(0) + 1.5, TOP], [t1, 1, TOP, deckY(1) + 1.5]]) { const n2 = Math.max(4, Math.round((Math.abs(tb - ta) * len) / 11)); for (let i = 0; i < n2; i++) { const t = ta + (tb - ta) * (i + 0.5) / n2, [x, z] = at(t, o); lights.push(x, ya + (yb - ya) * (i + 0.5) / n2 + 0.6, z); } }
    for (const t of [t0, t1]) { const [x, z] = at(t, o); for (let y = deckY(t) + 10; y < TOP; y += 9) lights.push(x, y, z); } }
  for (const o of [-CO, CO]) { const low = deckY(0.5) + 4, sag = (t) => { const k = (t - t0) / (t1 - t0); return low + (TOP - low) * (2 * k - 1) * (2 * k - 1); }, M = 56;
    for (let i = 0; i < M; i++) { const a = t0 + (t1 - t0) * i / M, b = t0 + (t1 - t0) * (i + 1) / M, m = (a + b) / 2, [x, z] = at(m, o), y1 = sag(a), y2 = sag(b); box(x, z, ux, uz, (b - a) * len / 2 + 0.1, 0.5, (y1 + y2) / 2 - 0.5, (y1 + y2) / 2 + 0.5, sh(STEEL, 0.95), (y2 - y1) / 2);
      const hy = sag(m), dk = deckY(m); if (hy - dk > 2.5) box(x, z, ux, uz, 0.14, 0.14, dk + 0.8, hy, sh(STEEL, 1.05)); }
    for (const [ta, tb, ya, yb] of [[0, t0, deckY(0) + 1.5, TOP], [t1, 1, TOP, deckY(1) + 1.5]]) { const Kn = 12; for (let i = 0; i < Kn; i++) { const a = ta + (tb - ta) * i / Kn, b = ta + (tb - ta) * (i + 1) / Kn, [x, z] = at((a + b) / 2, o), y1 = ya + (yb - ya) * i / Kn, y2 = ya + (yb - ya) * (i + 1) / Kn; box(x, z, ux, uz, (b - a) * len / 2 + 0.1, 0.5, (y1 + y2) / 2 - 0.5, (y1 + y2) / 2 + 0.5, sh(STEEL, 0.95), (y2 - y1) / 2); } } }
  // viyadük ayakları: köprü işaretli otoyol kesimlerinde 45 m'de bir (su üstünde ve ana açıklıkta yok)
  let piers = 0;
  const onSpan = (x, z) => { const t = ((x - A[0]) * ux + (z - A[1]) * uz) / len, o = Math.abs((x - A[0]) * nx + (z - A[1]) * nz); return t > t0 - 0.03 && t < t1 + 0.03 && o < 40; };
  // ayak alttaki yolun üstüne gelmesin: zemin yollarının 5 m'lik parçaları
  const RC = 30, RG = new Map(); for (const r of R) { if (r.bridge) continue; for (let i = 0; i + 1 < r.pts.length; i++) { const k = Math.floor(r.pts[i][0] / RC) * 100003 + Math.floor(r.pts[i][1] / RC); (RG.get(k) || RG.set(k, []).get(k)).push(r.pts[i][0], r.pts[i][1], r.pts[i + 1][0], r.pts[i + 1][1], r.w[1] / 2); } }
  const onRoad = (x, z) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = RG.get((Math.floor(x / RC) + a) * 100003 + Math.floor(z / RC) + b); if (!l) continue; for (let q = 0; q < l.length; q += 5) { const ax = l[q], az = l[q + 1], dx = l[q + 2] - ax, dz = l[q + 3] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-9))); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < l[q + 4] + 3.5) return true; } } return false; };
  for (const r of R) { if (!r.bridge || r.w[0] !== 1 || !r.fixed) continue; let acc = 22;
    for (let i = 1; i < r.pts.length; i++) { const [x, z] = r.pts[i], d = Math.hypot(x - r.pts[i - 1][0], z - r.pts[i - 1][1]); acc += d; if (acc < 45) continue; if (onRoad(x, z) && acc < 70) continue; acc = 0; if (isWater(x, z) || onSpan(x, z) || onRoad(x, z)) continue; const g = sampleF(x, z), y = r.h[i]; if (y - 1 - Math.max(g, 0) <= 22) continue; // alçak kesimlerin ayağını oyun kendi çizer
      const dx = (r.pts[i][0] - r.pts[i - 1][0]) / (d || 1), dz = (r.pts[i][1] - r.pts[i - 1][1]) / (d || 1); box(x, z, dx, dz, 1.1, 2.6, g - 2, y - 1.2, CONC); box(x, z, dx, dz, 1.5, r.w[1] / 2 + 0.6, y - 1.2, y - 0.35, CONC); piers++; } }
  const n = V.length, col = new Uint8Array(n * 3); for (let q = 0; q < n; q++) { col[3 * q] = K[q][0]; col[3 * q + 1] = K[q][1]; col[3 * q + 2] = K[q][2]; } const idx = new Uint32Array(n); for (let q = 0; q < n; q++) idx[q] = q;
  const [mx, mz] = at(0.5); LMSRC.push({ t: [901, 0, Math.round(mx), Math.round(mz), n], ox: Math.round(mx) - 1600, oz: Math.round(mz) - 1600, pos: { length: n * 3 }, col, idx, ni: n, P: (i) => V[i], nocut: true });
  log(`15 Temmuz Şehitler Köprüsü: açıklık ${Math.round(len)} m, kuleler arası ${Math.round((t1 - t0) * len)} m, güverte ${deckY(0.5).toFixed(0)} m, viyadük ayağı ${piers}; ${n / 3} üçgen`);
  return { x: mx, z: mz, lights };
}
