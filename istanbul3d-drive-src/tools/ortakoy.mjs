// Ortaköy (Büyük Mecidiye) Camii — kendi planıyla.
// v2 haritasında cami 404 m batıda (3610, −2556; Feriye yapılarının arasında) genel kalıpla duruyordu; gerçek yerinde hiçbir şey yoktu.
// Taban alanı OpenStreetMap'ten (yol 498861735): 21 m'lik kare harim (kıble 141°), kara tarafında U biçimli iki katlı hünkâr kasrı,
// ikisinin birleştiği yerde iki ince minare. Yükseklikler fotoğraflardan yaklaşık.
// grand.mjs içindeki çizim araçlarıyla kurulur (buildGrand'ın `custom` kancası).

export const ORTAKOY = { x: 4024.8, z: -2623.1, ux: 0.63, uz: 0.776, old: [3610, -2556] };

export function buildOrtakoy(T) {
  const { useTile, tri, quad, tube, disc, shell, capDome, minaret, alem, circ, sh, sampleF, zones, rings, names, ROUND } = T;
  const { x: CX, z: CZ, ux, uz } = ORTAKOY, vx = -uz, vz = ux;
  const STONE = [238, 231, 220], TRIM = [250, 246, 238], GLASS = [26, 34, 50], LEAD = [150, 157, 168], PAVE = [204, 197, 183], DOOR = [84, 58, 38];
  const XZ = (u, v) => [CX + ux * u + vx * v, CZ + uz * u + vz * v], P = (u, v, y) => { const [x, z] = XZ(u, v); return [x, y, z]; };
  useTile(CX, CZ); const n0 = T.count();
  let gMax = -1e9, gMin = 1e9; for (let u = -33; u <= 14; u += 3) for (let v = -21; v <= 21; v += 3) { const h = sampleF(...XZ(u, v)); gMax = Math.max(gMax, h); gMin = Math.min(gMin, h); }
  const y0 = gMax + 0.3, yLo = Math.min(gMin, 0) - 1.5;

  /** duvar: a→b ([u, v]), dış normal n; rows: [alt, üst, genişlik, kemerli mi, aralık] pencere sıraları; door: ortada kapı */
  const wall = (a, b, n, yBot, yTop, rows, col = STONE, door = false) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = (b[0] - a[0]) / L, dv = (b[1] - a[1]) / L, W = (t, off, y) => P(a[0] + du * t + n[0] * off, a[1] + dv * t + n[1] * off, y);
    quad(W(0, 0, yBot), W(L, 0, yBot), W(L, 0, y0 + 0.9), W(0, 0, y0 + 0.9), sh(col, 0.88)); quad(W(0, 0, y0 + 0.9), W(L, 0, y0 + 0.9), W(L, 0, yTop - 0.55), W(0, 0, yTop - 0.55), col);
    quad(W(0, 0.22, yTop - 0.55), W(L, 0.22, yTop - 0.55), W(L, 0.22, yTop), W(0, 0.22, yTop), TRIM); quad(W(0, 0, yTop - 0.55), W(L, 0, yTop - 0.55), W(L, 0.22, yTop - 0.55), W(0, 0.22, yTop - 0.55), sh(TRIM, 0.86)); // saçak silmesi
    const opening = (t, w, ya, yb, arch, glass) => {
      const fr = 0.2; quad(W(t - w / 2 - fr, 0.08, ya - fr), W(t + w / 2 + fr, 0.08, ya - fr), W(t + w / 2 + fr, 0.08, yb), W(t - w / 2 - fr, 0.08, yb), TRIM); quad(W(t - w / 2, 0.16, ya), W(t + w / 2, 0.16, ya), W(t + w / 2, 0.16, yb), W(t - w / 2, 0.16, yb), glass);
      if (arch) for (let k = 0; k + 1 < ROUND.length; k++) { const r1 = w / 2 + fr, r2 = w / 2; tri(W(t, 0.08, yb), W(t + ROUND[k][0] * r1, 0.08, yb + ROUND[k][1] * r1), W(t + ROUND[k + 1][0] * r1, 0.08, yb + ROUND[k + 1][1] * r1), TRIM); tri(W(t, 0.16, yb), W(t + ROUND[k][0] * r2, 0.16, yb + ROUND[k][1] * r2), W(t + ROUND[k + 1][0] * r2, 0.16, yb + ROUND[k + 1][1] * r2), glass); }
      else { quad(W(t - 0.05, 0.2, ya), W(t + 0.05, 0.2, ya), W(t + 0.05, 0.2, yb), W(t - 0.05, 0.2, yb), TRIM); } // orta kayıt
    };
    for (const [ya, yb, w, arch, every] of rows) { const k = Math.max(1, Math.floor((L - 1.2) / every)), st = L / k; for (let i = 0; i < k; i++) { const t = st * (i + 0.5); if (door && k % 2 === 1 && i === (k - 1) / 2 && ya < y0 + 4) continue; opening(t, w, y0 + ya, y0 + yb, arch, GLASS); } }
    if (door) opening(L / 2, 2.4, 0.05, 3.4, true, DOOR);
  };
  /** dikdörtgen gövde: dört duvar + düz çatı */
  const block = (u0, u1, v0, v1, h, rows, doorSide = '') => {
    const yT = y0 + h; wall([u0, v1], [u1, v1], [0, 1], yLo, yT, rows); wall([u1, v0], [u0, v0], [0, -1], yLo, yT, rows); wall([u1, v1], [u1, v0], [1, 0], yLo, yT, rows); wall([u0, v0], [u0, v1], [-1, 0], yLo, yT, rows, STONE, doorSide === 'nw');
    quad(P(u0 - 0.22, v0 - 0.22, yT), P(u1 + 0.22, v0 - 0.22, yT), P(u1 + 0.22, v1 + 0.22, yT), P(u0 - 0.22, v1 + 0.22, yT), sh(LEAD, 1.12));
  };

  // rıhtım düzlüğü (cami suyun kıyısında taş bir sahanlıkta durur)
  { const a = [-34, 15, -22, 22]; quad(P(a[0], a[2], y0 - 0.02), P(a[1], a[2], y0 - 0.02), P(a[1], a[3], y0 - 0.02), P(a[0], a[3], y0 - 0.02), PAVE);
    const c = [[a[0], a[2]], [a[1], a[2]], [a[1], a[3]], [a[0], a[3]]]; for (let i = 0; i < 4; i++) { const p = c[i], q = c[(i + 1) % 4]; quad(P(p[0], p[1], yLo), P(q[0], q[1], yLo), P(q[0], q[1], y0 - 0.02), P(p[0], p[1], y0 - 0.02), sh(PAVE, 0.82)); } }

  // hünkâr kasrı: U biçimli, iki katlı (kara tarafında, iki kanadın arasında giriş avlusu)
  const LODGE = [[1.3, 3.9, 1.25, true, 2.7], [5.6, 8.1, 1.25, true, 2.7]];
  block(-29.9, -19.8, 7.4, 17.6, 10, LODGE); block(-29.9, -19.8, -17.6, -7.4, 10, LODGE); block(-19.8, -16.5, -17.6, 17.6, 10, LODGE, 'nw');
  block(-16.5, -10.5, -15, 15, 11.6, [[1.3, 4.2, 1.3, true, 2.9], [6.2, 9.4, 1.3, true, 2.9]]);
  // giriş merdiveni
  for (let s = 0; s < 3; s++) { const r = 3.6 - s * 0.7, [sx, sz] = XZ(-19.8, 0); tube(sx, sz, yLo, r, y0 + 0.1 + s * 0.16, r, 14, sh(PAVE, 1.05 + s * 0.03), 0, 0.05); disc(sx, sz, y0 + 0.1 + s * 0.16, r, 14, sh(PAVE, 1.1)); }

  // harim: 21 m'lik kare, her yüzde iki sıra çok yüksek kemerli pencere (barok); köşelerde kuleler
  const HW = 15.6, yW = y0 + HW;
  block(-10.5, 10.5, -10.6, 10.6, HW, [[2.0, 7.6, 2.5, true, 6.4], [10.0, 12.6, 2.5, true, 6.4]]);
  for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const [tx, tz] = XZ(su * 10.4, sv * 10.5); tube(tx, tz, yLo, 1.55, yW + 2.6, 1.55, 8, sh(STONE, 0.98), Math.PI / 8, 0.14); tube(tx, tz, yW + 2.6, 1.75, yW + 2.95, 1.75, 8, TRIM, Math.PI / 8, 0.08); disc(tx, tz, yW + 2.95, 1.75, 8, sh(LEAD, 0.95), Math.PI / 8); capDome(tx, tz, yW + 3.0, 1.4, STONE, true, 0.5); }
  // kubbe: kare kaide, pencereli kasnak, tek kubbe
  { const [dx, dz] = XZ(0, 0), yK = yW + 1.9, R = 7.6, n = 24, ph = Math.PI / n;
    const c = [[-8.6, -8.6], [8.6, -8.6], [8.6, 8.6], [-8.6, 8.6]]; for (let i = 0; i < 4; i++) { const p = c[i], q = c[(i + 1) % 4]; quad(P(p[0], p[1], yW), P(q[0], q[1], yW), P(q[0], q[1], yK), P(p[0], p[1], yK), sh(STONE, i % 2 ? 0.94 : 1.0)); } quad(P(-8.6, -8.6, yK), P(8.6, -8.6, yK), P(8.6, 8.6, yK), P(-8.6, 8.6, yK), sh(LEAD, 1.08));
    tube(dx, dz, yK, R * 1.05, yK + 2.5, R * 1.05, n, STONE, ph, 0.12);
    { const A = circ(dx, dz, R * 1.05 * Math.cos(Math.PI / n) + 0.07, n, 0); for (let i = 0; i < n; i += 2) { const [px, pz] = A[i], tx = -(pz - dz), tz = px - dx, l = Math.hypot(tx, tz) || 1, ax = (tx / l) * 0.5, az = (tz / l) * 0.5; quad([px - ax, yK + 0.5, pz - az], [px + ax, yK + 0.5, pz + az], [px + ax, yK + 1.8, pz + az], [px - ax, yK + 1.8, pz - az], GLASS); for (let k = 0; k + 1 < ROUND.length; k++) tri([px, yK + 1.8, pz], [px + ax * ROUND[k][0], yK + 1.8 + 0.5 * ROUND[k][1], pz + az * ROUND[k][0]], [px + ax * ROUND[k + 1][0], yK + 1.8 + 0.5 * ROUND[k + 1][1], pz + az * ROUND[k + 1][0]], GLASS); } }
    tube(dx, dz, yK + 2.5, R * 1.1, yK + 2.75, R * 1.1, n, TRIM, ph, 0.06); disc(dx, dz, yK + 2.75, R * 1.1, n, sh(LEAD, 0.92), ph); shell(dx, dz, yK + 2.75, R, R * 0.82, n, 6, LEAD, ph); alem(dx, dz, yK + 2.75 + R * 0.82 - 0.1, 1.5); }
  // iki ince minare: harim ile kasrın birleştiği yerde
  for (const sv of [-1, 1]) { const [mx, mz] = XZ(-13.5, sv * 13.1); minaret(mx, mz, yLo, y0, 36, 1.05, sh(STONE, 1.02)); }

  // taban alanındaki sıradan binalar çizilmez; eski yerdeki yanlış model haritadan çıkarılır
  rings.push([XZ(-31.5, -19.5), XZ(12.5, -19.5), XZ(12.5, 19.5), XZ(-31.5, 19.5)].flat());
  { const [ox, oz] = ORTAKOY.old, r = 42; zones.push({ ring: [ox - r, oz - r, ox + r, oz - r, ox + r, oz + r, ox - r, oz + r], pts: [], extra: [], c: [ox, oz], rad: 75 }); }
  names.push(['Ortaköy Camii', Math.round(CX), Math.round(CZ)]);
  return T.count() - n0;
}
