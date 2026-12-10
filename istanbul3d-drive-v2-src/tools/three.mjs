// Kendi planıyla kurulan üç cami: Sokullu Mehmet Paşa (Kadırga), Azapkapı Sokullu Mehmet Paşa, Dolmabahçe (Bezmiâlem Valide Sultan).
// Taban alanları OpenStreetMap'ten (Nominatim, 2026-12-10): Kadırga ilişki 4567928 (dış halka + avlu), Azapkapı yol 498861887, Dolmabahçe yol 498861874.
// Yerleşim taban alanından; yükseklikler ve cephe düzeni yayımlanmış ölçülerden ve fotoğraflardan yaklaşık:
//  - Kadırga (Sinan, 1571): enine dikdörtgen harim, altıgen kasnaklı tek kubbe (çap 13 m), dört köşede yarım kubbe; yedi gözlü son cemaat revakı;
//    önünde üç yanı medrese hücreleriyle çevrili revaklı avlu, ortada şadırvan, kuzeybatıda girişin üstünde kubbeli dershane; tek minare.
//  - Azapkapı (Sinan, 1577): bodrum kat üstünde (fevkani) harim, sekizgen kasnaklı kubbe (çap 11,8 m) ve çevresinde sekiz yarım kubbe;
//    kapalı son cemaat yeri; minare yapıdan ayrı, kemerli bir geçitle bağlı.
//  - Dolmabahçe (Garabet Balyan, 1855): yüksek küp gövde, her yüzde dev kemer ve tavus kuyruğu pencere, köşelerde ağırlık kuleleri, tek kubbe (çap 15,5 m);
//    kara tarafında iki kanatlı, iki katlı hünkâr kasrı; kasrın iki ucunda çok ince iki minare.
// grand.mjs içindeki çizim araçlarıyla kurulur (buildGrand'ın `custom` kancası). Genel kalıpla kurulmasınlar diye prep.mjs bu üçünü cami listesinden çıkarır (CUSTOM_MOSQUES).

/** genel kalıptan çıkarılacak kayıtlar: mosques.json'daki merkezler */
export const CUSTOM_MOSQUES = [[-584.2, 2064.7], [-939.8, -171.4], [1369.4, -1465.4]];

const POINTED = [[1, 0], [0.95, 0.4], [0.76, 0.8], [0.42, 1.12], [0, 1.34], [-0.42, 1.12], [-0.76, 0.8], [-0.95, 0.4], [-1, 0]];
const GLASS = [26, 34, 50], LEAD = [150, 157, 168], DOOR = [84, 58, 38], MARBLE = [236, 232, 224];

/** yapının kendi eksenlerinde (u = kıble yönü, v = ona dik) çizim takımı */
function kit(T, C, STONE, TRIM) {
  const { tri, quad, tube, disc, shell, capDome, alem, circ, sh, ROUND, sampleF } = T;
  const a = (C.b * Math.PI) / 180, ux = Math.sin(a), uz = -Math.cos(a), vx = -uz, vz = ux;
  const XZ = (u, v) => [C.x + ux * u + vx * v, C.z + uz * u + vz * v], P = (u, v, y) => { const [x, z] = XZ(u, v); return [x, y, z]; };
  /** yerel yön → dünya açısı (tube/shell dilimleri için) */
  const ang = (du, dv) => Math.atan2(uz * du + vz * dv, ux * du + vx * dv);
  const ground = (u0, u1, v0, v1) => { let hi = -1e9, lo = 1e9; for (let u = u0; u <= u1 + 0.01; u += (u1 - u0) / 8) for (let v = v0; v <= v1 + 0.01; v += (v1 - v0) / 8) { const h = sampleF(...XZ(u, v)); hi = Math.max(hi, h); lo = Math.min(lo, h); } return [hi, lo]; };
  /** kemerli/düz pencere ya da kapı: W = duvar üstünde (t, dışarı, y) → nokta */
  const opening = (W, t, w, ya, yb, arch, glass, fr = 0.18) => {
    quad(W(t - w / 2 - fr, 0.07, ya - fr), W(t + w / 2 + fr, 0.07, ya - fr), W(t + w / 2 + fr, 0.07, yb), W(t - w / 2 - fr, 0.07, yb), TRIM); quad(W(t - w / 2, 0.14, ya), W(t + w / 2, 0.14, ya), W(t + w / 2, 0.14, yb), W(t - w / 2, 0.14, yb), glass);
    if (arch) { const PR = arch === 2 ? POINTED : ROUND, r1 = w / 2 + fr, r2 = w / 2; for (let k = 0; k + 1 < PR.length; k++) { tri(W(t, 0.07, yb), W(t + PR[k][0] * r1, 0.07, yb + PR[k][1] * r1), W(t + PR[k + 1][0] * r1, 0.07, yb + PR[k + 1][1] * r1), TRIM); tri(W(t, 0.14, yb), W(t + PR[k][0] * r2, 0.14, yb + PR[k][1] * r2), W(t + PR[k + 1][0] * r2, 0.14, yb + PR[k + 1][1] * r2), glass); } }
  };
  /** duvar p→q ([u, v]), dış normal n; rows: [alt, üst, genişlik, kemer (0 düz, 1 yuvarlak, 2 sivri), aralık] (yRef'e göre); o.door: ortada kapı yüksekliği */
  const wall = (p, q, n, yBot, yTop, rows = [], o = {}) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), du = (q[0] - p[0]) / L, dv = (q[1] - p[1]) / L, W = (t, off, y) => P(p[0] + du * t + n[0] * off, p[1] + dv * t + n[1] * off, y), c = o.col || STONE, yR = o.yRef ?? yBot;
    quad(W(0, 0, yBot), W(L, 0, yBot), W(L, 0, yTop - 0.5), W(0, 0, yTop - 0.5), c);
    if (o.plain) quad(W(0, 0, yTop - 0.5), W(L, 0, yTop - 0.5), W(L, 0, yTop), W(0, 0, yTop), c);
    else { quad(W(0, 0.2, yTop - 0.5), W(L, 0.2, yTop - 0.5), W(L, 0.2, yTop), W(0, 0.2, yTop), TRIM); quad(W(0, 0, yTop - 0.5), W(L, 0, yTop - 0.5), W(L, 0.2, yTop - 0.5), W(0, 0.2, yTop - 0.5), sh(TRIM, 0.85)); }
    for (const [ya, yb, w, arch, every] of rows) { const k = Math.max(1, Math.round((L - 0.6) / every)), st = L / k; for (let i = 0; i < k; i++) { const t = st * (i + 0.5); if (o.door && Math.abs(t - L / 2) < Math.max(st * 0.5, 1.6) && ya < o.door + 0.6) continue; opening(W, t, Math.min(w, st - 0.7), yR + ya, yR + yb, arch, GLASS); } }
    if (o.door) opening(W, L / 2, o.doorW || 2.2, yR + 0.05, yR + o.door, o.doorArch ?? 2, o.doorCol || DOOR, 0.3);
    return W;
  };
  /** dikdörtgen gövde: dört duvar + düz çatı; o.doorSide: 'u0' | 'u1' | 'v0' | 'v1' */
  const box = (u0, u1, v0, v1, yBot, yTop, rows = [], o = {}) => {
    const d = (s) => (o.doorSide === s ? { ...o } : { ...o, door: 0 });
    wall([u0, v0], [u0, v1], [-1, 0], yBot, yTop, rows, d('u0')); wall([u1, v1], [u1, v0], [1, 0], yBot, yTop, rows, d('u1')); wall([u1, v0], [u0, v0], [0, -1], yBot, yTop, rows, d('v0')); wall([u0, v1], [u1, v1], [0, 1], yBot, yTop, rows, d('v1'));
    if (!o.noRoof) quad(P(u0 - 0.2, v0 - 0.2, yTop), P(u1 + 0.2, v0 - 0.2, yTop), P(u1 + 0.2, v1 + 0.2, yTop), P(u0 - 0.2, v1 + 0.2, yTop), o.roof || sh(LEAD, 1.1));
  };
  /** pencereli kasnak + kubbe + alem */
  const dome = (u, v, y, R, n, drumH, k = 0.86, alemS = 1.3) => {
    const [x, z] = XZ(u, v), ph = Math.PI / n; tube(x, z, y, R * 1.05, y + drumH, R * 1.05, n, STONE, ph, 0.12);
    if (drumH > 1.2) { const A = circ(x, z, R * 1.05 * Math.cos(Math.PI / n) + 0.06, n, 0), ww = Math.min(0.5, (Math.PI * R) / n * 0.42); for (let i = 0; i < n; i++) { const [px, pz] = A[i], tx = -(pz - z), tz = px - x, l = Math.hypot(tx, tz) || 1, ax = (tx / l) * ww, az = (tz / l) * ww, ya = y + drumH * 0.22, yb = y + drumH * 0.72; quad([px - ax, ya, pz - az], [px + ax, ya, pz + az], [px + ax, yb, pz + az], [px - ax, yb, pz - az], GLASS); for (let q = 0; q + 1 < ROUND.length; q++) tri([px, yb, pz], [px + ax * ROUND[q][0], yb + ww * ROUND[q][1], pz + az * ROUND[q][0]], [px + ax * ROUND[q + 1][0], yb + ww * ROUND[q + 1][1], pz + az * ROUND[q + 1][0]], GLASS); } }
    tube(x, z, y + drumH, R * 1.1, y + drumH + 0.22, R * 1.1, n, TRIM, ph, 0.06); disc(x, z, y + drumH + 0.22, R * 1.1, n, sh(LEAD, 0.92), ph); shell(x, z, y + drumH + 0.22, R, R * k, n, 6, LEAD, ph); alem(x, z, y + drumH + 0.22 + R * k - 0.1, alemS);
  };
  /** (du, dv) yönüne bakan yarım kubbe */
  const half = (u, v, y, r, du, dv, wallH = 1.1) => { const [x, z] = XZ(u, v), n = 16, ph = ang(du, dv) - Math.PI / 2; tube(x, z, y - wallH, r * 1.04, y, r * 1.04, n, STONE, ph, 0.12, 0, n / 2); tube(x, z, y, r * 1.08, y + 0.16, r * 1.08, n, TRIM, ph, 0.05, 0, n / 2); shell(x, z, y + 0.16, r, r * 0.8, n, 4, LEAD, ph, 0, n / 2); };
  /** ağırlık kulesi: sekizgen gövde + küçük kubbe */
  const turret = (u, v, yB, yT, r) => { const [x, z] = XZ(u, v); tube(x, z, yB, r, yT, r, 8, sh(STONE, 0.98), Math.PI / 8, 0.14); tube(x, z, yT, r * 1.12, yT + 0.2, r * 1.12, 8, TRIM, Math.PI / 8, 0.06); disc(x, z, yT + 0.2, r * 1.12, 8, sh(LEAD, 0.95), Math.PI / 8); capDome(x, z, yT + 0.25, r * 0.9, STONE, true, 0.3); };
  /** revak: p→q arka duvar çizgisi, n açık yana doğru; dep derinlik; yG zemin, hS sütun, hT saçak; her göze küçük kubbe */
  const arcade = (p, q, n, dep, yG, hS, hT, bays, o = {}) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), du = (q[0] - p[0]) / L, dv = (q[1] - p[1]) / L, st = L / bays, F = (t, off, y) => P(p[0] + du * t + n[0] * (dep + off), p[1] + dv * t + n[1] * (dep + off), y), col = sh(STONE, 1.02);
    for (let i = 0; i <= bays; i++) { const [x, z] = XZ(p[0] + du * st * i + n[0] * dep, p[1] + dv * st * i + n[1] * dep); tube(x, z, yG, 0.27, yG + hS, 0.24, 8, MARBLE, 0, 0.14); tube(x, z, yG + hS, 0.24, yG + hS + 0.3, 0.42, 8, sh(MARBLE, 0.92), 0, 0.1); }
    for (let i = 0; i < bays; i++) { const t0 = st * i, tc = t0 + st / 2, hw = st / 2 - 0.34, ySp = yG + hS + 0.3, rise = Math.min(hw * 1.34, hT - hS - 0.9) / 1.34, yTop = yG + hT;
      for (let k = 0; k + 1 < POINTED.length; k++) { const a0 = POINTED[k], a1 = POINTED[k + 1]; quad(F(tc + a0[0] * hw, 0, ySp + a0[1] * rise), F(tc + a1[0] * hw, 0, ySp + a1[1] * rise), F(tc + a1[0] * hw, 0, yTop), F(tc + a0[0] * hw, 0, yTop), col); }
      quad(F(t0, 0, ySp), F(t0 + 0.34, 0, ySp), F(t0 + 0.34, 0, yTop), F(t0, 0, yTop), col); quad(F(t0 + st - 0.34, 0, ySp), F(t0 + st, 0, ySp), F(t0 + st, 0, yTop), F(t0 + st - 0.34, 0, yTop), col);
      const r = Math.min(dep, st) / 2 - 0.32, big = o.bigMid && i === (bays - 1) / 2, [x, z] = XZ(p[0] + du * tc + n[0] * dep / 2, p[1] + dv * tc + n[1] * dep / 2); capDome(x, z, yTop + (big ? 0.7 : 0.05), r * (big ? 1.12 : 1), STONE, false, big ? 0.9 : 0.4); }
    quad(F(0, 0.14, yG + hT - 0.3), F(L, 0.14, yG + hT - 0.3), F(L, 0.14, yG + hT), F(0, 0.14, yG + hT), TRIM); // saçak
    quad(F(0, -dep, yG + hT), F(L, -dep, yG + hT), F(L, 0.25, yG + hT), F(0, 0.25, yG + hT), sh(LEAD, 1.08)); // çatı
  };
  /** taş döşeli düzlük ve yere inen etek duvarı */
  const slab = (u0, u1, v0, v1, y, yLo, col) => { quad(P(u0, v0, y), P(u1, v0, y), P(u1, v1, y), P(u0, v1, y), col); const c = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; for (let i = 0; i < 4; i++) { const p = c[i], q = c[(i + 1) % 4]; quad(P(p[0], p[1], yLo), P(q[0], q[1], yLo), P(q[0], q[1], y), P(p[0], p[1], y), sh(col, 0.84)); } };
  const rect = (u0, u1, v0, v1) => [XZ(u0, v0), XZ(u1, v0), XZ(u1, v1), XZ(u0, v1)].flat();
  return { XZ, P, ang, ground, opening, wall, box, dome, half, turret, arcade, slab, rect };
}

// ---------------- Sokullu Mehmet Paşa Camii (Kadırga) ----------------
const SOK = { x: -568.0, z: 2075.6, b: 129.5 };
/** OpenStreetMap dış halkası (dershane çıkıntısı düzleştirilmiş) */
const SOK_RING = [-616.7, 2068.2, -601.3, 2080.6, -594.7, 2086.6, -589.2, 2080, -585.9, 2082.7, -583.4, 2079.7, -568.4, 2091.9, -552.8, 2073, -567.2, 2061.4, -564.6, 2058.1, -568, 2055.3, -565.5, 2052.3, -588.2, 2033.8, -598.3, 2046.1, -604.9, 2049.6];
export function buildSokullu(T) {
  const { useTile, quad, tube, disc, capDome, minaret, alem, sh, zones, rings, names } = T, STONE = [226, 216, 196], TRIM = [240, 233, 218], PAVE = [201, 193, 178];
  const K = kit(T, SOK, STONE, TRIM), { XZ, P, wall, box, dome, half, turret, arcade, slab, rect } = K;
  useTile(SOK.x, SOK.z); const n0 = T.count();
  const [gMax, gMin] = K.ground(-44, 10, -20, 25.5), y0 = gMax + 0.25, yLo = gMin - 1.5;
  slab(-42.3, -13.5, -19.7, 25.5, y0 - 0.02, yLo, PAVE);
  // harim: enine dikdörtgen; kıble duvarı güneydoğuda
  const HU0 = -9.3, HU1 = 10.1, HV0 = -11.7, HV1 = 12.9, cu = 0.4, cv = 0.6, yW = y0 + 11.5;
  box(HU0, HU1, HV0, HV1, yLo, yW, [[1.2, 3.3, 1.25, 0, 3.1], [4.7, 7.0, 1.15, 2, 3.1], [8.4, 9.9, 0.95, 2, 3.1]], { yRef: y0 });
  // altıgen kasnak, tek kubbe (çap 13 m), dört köşede yarım kubbe, altı ağırlık kulesi
  { const [x, z] = XZ(cu, cv), ph = K.ang(0, 1); tube(x, z, yW, 8.3, yW + 2.6, 8.3, 6, STONE, ph, 0.14); disc(x, z, yW + 2.6, 8.3, 6, sh(LEAD, 1.0), ph);
    for (let i = 0; i < 6; i++) { const t = (Math.PI / 3) * i, du = Math.sin(t) * 8.3, dv = Math.cos(t) * 8.3; turret(cu + du, cv + dv, yW - 0.4, yW + 4.3, 0.95); } }
  for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) half(cu + su * 5.3, cv + sv * 7.9, yW + 1.1, 4.3, su * 0.5, sv * 0.87);
  dome(cu, cv, yW + 2.6, 6.5, 18, 2.2, 0.87, 1.5);
  // giriş cephesi önündeki alçak bölüm ve yedi gözlü son cemaat revakı (orta göz yüksek)
  box(-13.6, HU0, -12.9, 16.9, yLo, y0 + 7.4, [[1.2, 3.3, 1.2, 0, 3.7], [4.4, 6.2, 1.0, 2, 3.7]], { yRef: y0, doorSide: 'u0', door: 3.8, doorW: 2.3 });
  arcade([-13.6, -12.5], [-13.6, 13.7], [-1, 0], 6.5, y0, 4.6, 7.0, 7, { bigMid: true });
  // avlu: üç yanda revak, arkasında kubbeli medrese hücreleri (bacalı)
  const CELL = [[1.1, 2.5, 0.75, 0, 4.4]], yC = y0 + 5.0;
  box(-42.2, -38.2, -19.5, 25.3, yLo, yC, CELL, { yRef: y0 }); box(-38.2, -13.6, 16.1, 25.3, yLo, yC, CELL, { yRef: y0 }); box(-38.2, -12.9, -19.5, -13.0, yLo, yC, CELL, { yRef: y0 });
  const cell = (u, v) => { const [x, z] = XZ(u, v); capDome(x, z, yC + 0.05, 1.65, STONE, false, 0.35); };
  for (let v = -17.2; v <= 23.5; v += 4.5) { if (Math.abs(v - 0.3) < 4) continue; cell(-40.2, v); const [x, z] = XZ(-41.6, v + 2.2); tube(x, z, yC, 0.26, yC + 1.9, 0.22, 6, sh(STONE, 0.95), 0, 0.1); tube(x, z, yC + 1.9, 0.34, yC + 2.3, 0.05, 6, sh(LEAD, 0.9), 0, 0.1); }
  for (let u = -35.8; u <= -16; u += 4.5) { for (const [v, vc] of [[18.6, 24.6], [-16.2, -18.9]]) { cell(u, v); const [x, z] = XZ(u + 2.2, vc); tube(x, z, yC, 0.26, yC + 1.9, 0.22, 6, sh(STONE, 0.95), 0, 0.1); tube(x, z, yC + 1.9, 0.34, yC + 2.3, 0.05, 6, sh(LEAD, 0.9), 0, 0.1); } }
  arcade([-38.2, 16.1], [-38.2, -13.0], [1, 0], 3.5, y0, 3.3, 5.0, 8); arcade([-34.7, 16.1], [-20.3, 16.1], [0, -1], 3.5, y0, 3.3, 5.0, 4); arcade([-20.3, -13.0], [-34.7, -13.0], [0, 1], 3.5, y0, 3.3, 5.0, 4);
  // dershane: girişin üstünde, kuzeybatı kanadının ortasında kubbeli oda
  box(-44.6, -37.4, -3.5, 4.1, yLo, y0 + 7.2, [[4.2, 6.0, 1.0, 2, 3.4]], { yRef: y0, doorSide: 'u0', door: 3.6, doorW: 2.6 }); dome(-41.0, 0.3, y0 + 7.2, 3.2, 12, 1.0, 0.85, 0.9);
  // şadırvan: on iki köşeli havuz, sütunlar, geniş saçaklı külah
  { const [x, z] = XZ(-27.5, 1.5); tube(x, z, y0, 2.1, y0 + 1.15, 2.1, 12, MARBLE, 0, 0.12); disc(x, z, y0 + 1.15, 2.1, 12, [96, 132, 150]); for (let i = 0; i < 12; i++) { const t = (Math.PI / 6) * i; tube(x + Math.cos(t) * 2.5, z + Math.sin(t) * 2.5, y0, 0.11, y0 + 2.9, 0.11, 5, MARBLE, 0, 0.1); }
    tube(x, z, y0 + 2.9, 3.5, y0 + 3.05, 3.5, 12, sh(LEAD, 0.85), 0, 0.05); disc(x, z, y0 + 2.9, 3.5, 12, sh([120, 96, 70], 1)); tube(x, z, y0 + 3.05, 3.5, y0 + 4.7, 0.1, 12, LEAD, 0, 0.18); alem(x, z, y0 + 4.6, 0.7); }
  // minare: harimin batı köşesinde, revakla birleştiği yerde
  { const [x, z] = XZ(-11.4, 15.0); minaret(x, z, yLo, y0, 34, 1.0, sh(STONE, 1.02)); }
  rings.push(SOK_RING); zones.push({ ring: SOK_RING, pts: [], extra: [], c: XZ(-17, 3), rad: 50 });
  names.push(['Sokullu Mehmet Paşa Camii', Math.round(SOK.x), Math.round(SOK.z)]);
  return T.count() - n0;
}

// ---------------- Azapkapı Sokullu Mehmet Paşa Camii ----------------
const AZAP = { x: -940.4, z: -171.5, b: 134.5 };
export function buildAzapkapi(T) {
  const { useTile, quad, tube, disc, minaret, sh, zones, rings, names } = T, STONE = [224, 214, 194], TRIM = [238, 231, 216];
  const K = kit(T, AZAP, STONE, TRIM), { XZ, P, wall, box, dome, half, turret, rect } = K;
  useTile(AZAP.x, AZAP.z); const n0 = T.count();
  const [gMax, gMin] = K.ground(-14, 14, -12, 12), y0 = gMax + 0.1, yLo = gMin - 1.5, yP = y0 + 3.1;
  // bodrum kat (dükkân ve mahzen kemerleri): cami bunun üstünde durur
  box(-14, 14, -12, 12, yLo, yP, [[0.35, 1.9, 1.5, 1, 3.5]], { yRef: y0, plain: true, col: sh(STONE, 0.93), roof: sh(STONE, 0.9), doorSide: 'u0', door: 2.5, doorW: 2.0, doorArch: 1 });
  // harim ve kapalı son cemaat yeri
  const HU0 = -6.5, cu = 3.75, yW = yP + 10.2;
  box(HU0, 14, -12, 12, yP, yW, [[1.1, 3.2, 1.2, 0, 3.0], [4.4, 6.6, 1.1, 2, 3.0], [7.7, 9.0, 0.9, 2, 3.0]], { yRef: yP });
  box(-14, HU0, -12, 12, yP, yP + 6.0, [[1.1, 3.2, 1.2, 0, 2.9], [4.1, 5.2, 1.0, 2, 2.9]], { yRef: yP, noRoof: true });
  quad(P(-14.3, -12.3, yP + 6.0), P(-14.3, 12.3, yP + 6.0), P(HU0, 12.3, yP + 7.6), P(HU0, -12.3, yP + 7.6), sh(LEAD, 1.06)); // sundurma çatı
  for (const sv of [-12, 12]) quad(P(-14, sv, yP + 6.0), P(HU0, sv, yP + 6.0), P(HU0, sv, yP + 7.6), P(-14, sv, yP + 6.0), STONE);
  // sekizgen kasnak, kubbe (çap 11,8 m), sekiz yarım kubbe (dördü eksenlerde, dördü köşelerde), sekiz ağırlık kulesi
  { const [x, z] = XZ(cu, 0), ph = K.ang(1, 0) + Math.PI / 8; tube(x, z, yW, 7.5, yW + 2.4, 7.5, 8, STONE, ph, 0.14); disc(x, z, yW + 2.4, 7.5, 8, sh(LEAD, 1.0), ph);
    for (let i = 0; i < 8; i++) { const t = (Math.PI / 4) * i + Math.PI / 8; turret(cu + Math.cos(t) * 7.5, Math.sin(t) * 7.5, yW - 0.3, yW + 4.0, 0.85); } }
  for (const [du, dv] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) half(cu + du * 7.0, dv * 7.6, yW + 0.9, 3.9, du, dv);
  for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) half(cu + su * 7.3, sv * 8.6, yW + 0.3, 2.7, su * 0.707, sv * 0.707, 0.6);
  dome(cu, 0, yW + 2.4, 5.9, 16, 1.9, 0.9, 1.4);
  // minare: yapının kuzeydoğusunda ayrı kaide üstünde; camiye kemerli bir geçitle bağlı
  { const mu = -10.6, mv = -16.4, [x, z] = XZ(mu, mv); box(mu - 1.7, mu + 1.7, mv - 1.7, mv + 1.7, yLo, yP + 1.2, [], { plain: true }); minaret(x, z, yP + 1.0, y0, 33, 1.0, sh(STONE, 1.02));
    box(mu - 1.2, mu + 1.2, mv + 1.7, -12, yP + 0.3, yP + 3.3, [[0.9, 2.1, 0.8, 2, 2.4]], { yRef: yP + 0.3 }); }
  rings.push(rect(-14.6, 14.6, -18.6, 12.6)); zones.push({ ring: rect(-15.5, 15.5, -19.5, 13.5), pts: [], extra: [], c: XZ(0, -2), rad: 30 });
  names.push(['Azapkapı Sokullu Mehmet Paşa Camii', Math.round(AZAP.x), Math.round(AZAP.z)]);
  return T.count() - n0;
}

// ---------------- Dolmabahçe (Bezmiâlem Valide Sultan) Camii ----------------
const DOLMA = { x: 1366.1, z: -1457.3, b: 147.3 };
const DOLMA_RING = [1331.7, -1460.6, 1336.1, -1453.8, 1349.3, -1462.1, 1363.4, -1440.2, 1382.9, -1452.6, 1368.9, -1474.4, 1382.1, -1482.8, 1377.7, -1489.7, 1370.9, -1485.4, 1366.9, -1491.5, 1357.7, -1485.6, 1361.6, -1479.5, 1347.8, -1470.8, 1343.9, -1476.9, 1334.6, -1471, 1338.5, -1464.9];
export function buildDolmabahceCami(T) {
  const { useTile, tri, quad, tube, disc, shell, minaret, alem, sh, zones, rings, names, ROUND } = T, STONE = [233, 227, 216], TRIM = [247, 243, 235], PAVE = [205, 198, 185];
  const K = kit(T, DOLMA, STONE, TRIM), { XZ, P, wall, box, turret, slab, rect } = K;
  useTile(DOLMA.x, DOLMA.z); const n0 = T.count();
  const [gMax, gMin] = K.ground(-28.5, 13, -27.5, 27.5), y0 = gMax + 0.3, yLo = Math.min(gMin, 0) - 1.5;
  slab(-29.5, -9.5, -28.5, 28.5, y0 - 0.02, yLo, PAVE);
  // harim: yüksek küp; her yüzde iki sıra pencere ve dev kemerin içinde tavus kuyruğu pencere
  const HU0 = -10, HU1 = 13, HV = 11.6, yW = y0 + 17.6, ROWS = [[1.6, 5.4, 1.7, 1, 5.7], [7.2, 10.0, 1.7, 1, 5.7]];
  box(HU0, HU1, -HV, HV, yLo, yW, ROWS, { yRef: y0 });
  const fan = (p, q, n) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), du = (q[0] - p[0]) / L, dv = (q[1] - p[1]) / L, W = (t, off, y) => P(p[0] + du * t + n[0] * off, p[1] + dv * t + n[1] * off, y), r = Math.min(8.4, L / 2 - 2.4), yb = y0 + 11.5, N = 12;
    for (let k = 0; k < N; k++) { const a0 = (Math.PI * k) / N, a1 = (Math.PI * (k + 1)) / N; tri(W(L / 2, 0.07, yb), W(L / 2 + Math.cos(a0) * (r + 0.35), 0.07, yb + Math.sin(a0) * (r + 0.35) * 0.62), W(L / 2 + Math.cos(a1) * (r + 0.35), 0.07, yb + Math.sin(a1) * (r + 0.35) * 0.62), TRIM); tri(W(L / 2, 0.14, yb), W(L / 2 + Math.cos(a0) * r, 0.14, yb + Math.sin(a0) * r * 0.62), W(L / 2 + Math.cos(a1) * r, 0.14, yb + Math.sin(a1) * r * 0.62), GLASS);
      if (k) quad(W(L / 2 + Math.cos(a0) * 0.9 - 0.06, 0.2, yb + Math.sin(a0) * 0.9 * 0.62), W(L / 2 + Math.cos(a0) * 0.9 + 0.06, 0.2, yb + Math.sin(a0) * 0.9 * 0.62), W(L / 2 + Math.cos(a0) * r + 0.06, 0.2, yb + Math.sin(a0) * r * 0.62), W(L / 2 + Math.cos(a0) * r - 0.06, 0.2, yb + Math.sin(a0) * r * 0.62), TRIM); } };
  fan([HU1, HV], [HU1, -HV], [1, 0]); fan([HU1, -HV], [HU0, -HV], [0, -1]); fan([HU0, HV], [HU1, HV], [0, 1]);
  for (const [su, sv] of [[HU0, -HV], [HU1, -HV], [HU1, HV], [HU0, HV]]) turret(su, sv, yLo, yW + 3.4, 1.75);
  // kubbe (çap 15,5 m): alçak kasnak
  { const [x, z] = XZ(1.5, 0), R = 7.75, n = 24, ph = Math.PI / n, yK = yW + 1.1; quad(P(HU0, -HV, yW), P(HU1, -HV, yW), P(HU1, HV, yW), P(HU0, HV, yW), sh(LEAD, 1.08));
    tube(x, z, yW, R * 1.12, yK, R * 1.06, n, STONE, ph, 0.12); tube(x, z, yK, R * 1.1, yK + 0.22, R * 1.1, n, TRIM, ph, 0.06); disc(x, z, yK + 0.22, R * 1.1, n, sh(LEAD, 0.92), ph); shell(x, z, yK + 0.22, R, R * 0.8, n, 6, LEAD, ph); alem(x, z, yK + 0.22 + R * 0.8 - 0.1, 1.6); }
  // hünkâr kasrı: iki katlı uzun gövde, sokağa doğru iki kanat; ortada giriş
  const LODGE = [[1.2, 3.7, 1.15, 1, 2.7], [5.5, 8.2, 1.15, 1, 2.7]], yL = y0 + 10.4;
  box(-13, HU0, -9, 9, yLo, y0 + 12.5, [[1.4, 4.2, 1.2, 1, 3.0], [6.4, 9.6, 1.2, 1, 3.0]], { yRef: y0 });
  box(-21.3, -13, -27.2, 27.2, yLo, yL, LODGE, { yRef: y0, doorSide: 'u0', door: 3.6, doorW: 2.4, doorArch: 1 });
  for (const sv of [-1, 1]) box(-28.4, -21.3, sv > 0 ? 8.1 : -19.1, sv > 0 ? 19.1 : -8.2, yLo, yL, LODGE, { yRef: y0 });
  // iki ince minare: kasrın iki ucunda
  for (const sv of [-1, 1]) { const [x, z] = XZ(-17.2, sv * 28.6); minaret(x, z, yLo, y0, 40, 0.82, sh(STONE, 1.03)); }
  rings.push(DOLMA_RING); zones.push({ ring: DOLMA_RING, pts: [], extra: [], c: XZ(-8, 0), rad: 42 });
  names.push(['Dolmabahçe Camii', Math.round(DOLMA.x), Math.round(DOLMA.z)]);
  return T.count() - n0;
}
