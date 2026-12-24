// Üsküdar'ın simge yapıları (tools/lmextra.mjs kullanır). Eski haritadan hazır gelenler kalıp gibiydi: beş büyük caminin pencereleri soluk
// dikdörtgenlerdi. Selimiye Kışlası yanlış yöne dönük dört düz kutuydu: güneybatı köşesi yerden 13 m yukarıda, kuzeydoğu köşesi toprağın içindeydi, içinden sokak geçiyordu.
//  · Camiler: yeri, yönü, gövde ölçüsü ve minareleri aynı kalır; öbür büyük camilerin kalıbıyla kurulur (tools/grand.mjs, STYLE'da aynı adlarla).
//  · Kışla: OpenStreetMap'teki gerçek yeri, yönü ve ölçüsü (258 × 190 m; way 324885622). Kanatlar eğim boyunca basamak basamak iner, pencere sıraları yamacın aşağısında çoğalır;
//    dört köşede külahlı kuleler, kuzey cephesinin ortasında (yolun geldiği yerde) nizamiye kapısı.

/** x, z gövdenin ortası; q kıble yönü; D derinlik, W en; min: [x, z, boy] */
export const MOSQUES = [
  { n: 'Mihrimah Sultan Camii (Üsküdar)', x: 3108, z: -360, qx: 0.6479, qz: 0.7617, D: 22, W: 22, court: 12, clear: 18, courtW: 30, wallH: 11, coreH: 15.6, drumH: 1.9, domeR: 5.8, domeH: 5.2, min: [[3110.9, -377.2, 42], [3090.5, -359.8, 42]] },
  { n: 'Yeni Valide Camii', x: 3024, z: -145.2, qx: 0.4711, qz: 0.8821, D: 26, W: 26, court: 24, courtW: 34, wallH: 11.6, coreH: 17, drumH: 2.1, domeR: 6.6, domeH: 5.9, min: [[3031, -162.6, 50], [3003.8, -148.1, 50]] },
  { n: 'Şemsi Paşa Camii', x: 2719, z: -267.9, qx: 0.7071, qz: 0.7071, D: 12.5, W: 12.5, court: 8, courtW: 16, wallH: 6.8, coreH: 9, drumH: 1.7, domeR: 4.1, domeH: 3.7, min: [[2708.3, -266.4, 25]] },
  { n: 'Selimiye Camii', x: 3141, z: 1530.2, qx: 0.7434, qz: 0.6689, D: 24, W: 24, court: 10, courtW: 46, wallH: 14, coreH: 21, drumH: 2.2, domeR: 7.4, domeH: 6.7, min: [[3141.6, 1511.1, 48], [3122.3, 1532.5, 48]] },
  { n: 'Çinili Camii', x: 4215.4, z: 399.9, qx: 0.762, qz: 0.6475, D: 14, W: 14, court: 8, courtW: 18, wallH: 7.6, coreH: 10.4, drumH: 1.8, domeR: 4.6, domeH: 4.1, min: [[4216.2, 388.2, 30]] },
];

/** Selimiye Kışlası: kendi ekseninde (a boyuna, b enine) dış kenarları, dünya ekseni, eski modelin silineceği kutu ve çarpışma kenarlarının yeniden çıkarılacağı kutu */
export const KISLA = { a0: 3410.8, a1: 3668.4, b0: -123.3, b1: 67, rot: 29.15 * Math.PI / 180, wing: 18, clear: [2972, 1580, 3224, 1893], walls: [2930, 1536, 3282, 1896] };
const CR = Math.cos(KISLA.rot), SR = Math.sin(KISLA.rot);
/** dünya (x, z) → kışlanın ekseni; bina parçasının içinde mi (avlu dışarıda sayılır) */
export const inKisla = (x, z, m = 0) => { const a = CR * x + SR * z, b = -SR * x + CR * z, K = KISLA, w = K.wing + m; return a > K.a0 - m && a < K.a1 + m && b > K.b0 - m && b < K.b1 + m && !(a > K.a0 + w && a < K.a1 - w && b > K.b0 + w && b < K.b1 - w); };
/** H0 zemin; emit(noktalar, renk): dışbükey çokgen (ikisi de dünya ekseninde) */
export function buildKisla({ H: H0, out: emit }) {
  const { a0: x0, a1: x1, b0: z0, b1: z1, wing: WING } = KISLA, BLOCK = 21, FL = 4.4, STONE = [224, 209, 176], TRIM = [244, 238, 224], BASE = [188, 172, 142], TILE = [168, 104, 78], GLASS = [62, 74, 92], LEAD = [128, 137, 149], DOOR = [74, 54, 40], GOLD = [204, 160, 56];
  const H = (a, b) => H0(CR * a - SR * b, SR * a + CR * b), out = (P, c) => emit(P.map(([a, y, b]) => [CR * a - SR * b, y, SR * a + CR * b]), c); // aşağıda x, z = a, b
  const sh = (c, k) => c.map((v) => Math.min(255, v * k)), ARC = Array.from({ length: 9 }, (_, i) => [Math.cos((Math.PI * i) / 8), Math.sin((Math.PI * i) / 8)]);
  /** A→B duvarı, dışarısı solda; E saçak yüksekliği. win: pencere aralığı (0: düz duvar) */
  const facade = (ax, az, bx, bz, E, win = 3.95) => { const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, W = (t, y, o = 0) => [ax + ux * t + uz * o, y, az + uz * t - ux * o], g = (t) => H(ax + ux * t, az + uz * t), quad = (t0, t1, y0a, y0b, y1, o, c) => out([W(t0, y0a, o), W(t1, y0b, o), W(t1, y1, o), W(t0, y1, o)], c);
    const n = Math.max(1, Math.ceil(L / 6)); for (let i = 0; i < n; i++) { const a = (L * i) / n, b = (L * (i + 1)) / n, ga = g(a), gb = g(b); quad(a, b, ga - 1.2, gb - 1.2, E, 0, STONE); out([W(a, ga - 1, 0.07), W(b, gb - 1, 0.07), W(b, gb + 0.9, 0.07), W(a, ga + 0.9, 0.07)], BASE); for (let y = E - FL - 0.2; y > Math.max(ga, gb) + 2.2; y -= FL) quad(a, b, y, y, y + 0.24, 0.08, TRIM); } // duvar, kaide, kat silmeleri
    quad(-0.2, L + 0.2, E - 0.5, E - 0.5, E, 0.28, TRIM); out([W(-0.2, E - 0.5), W(L + 0.2, E - 0.5), W(L + 0.2, E - 0.5, 0.28), W(-0.2, E - 0.5, 0.28)], sh(TRIM, 0.72)); // korniş
    if (win) { const m = Math.max(1, Math.round(L / win)); for (let i = 0; i < m; i++) { const t = (L * (i + 0.5)) / m, gt = Math.max(g(t - 0.8), g(t + 0.8)); for (let y = E - 3.5; y > gt + 0.9; y -= FL) { quad(t - 0.85, t + 0.85, y - 0.18, y - 0.18, y + 2.42, 0.1, TRIM); quad(t - 0.65, t + 0.65, y, y, y + 2.24, 0.15, GLASS); quad(t - 0.05, t + 0.05, y, y, y + 2.24, 0.18, TRIM); } } }
    return { L, W, g, quad, arch: (t, r, y0, ys, o, c) => { quad(t - r, t + r, y0, y0, ys, o, c); out(ARC.map(([a, b]) => W(t + a * r, ys + b * r, o)), c); } }; };
  /** kanat: ortadaki eksen boyunca n göz; her göz kendi saçağında, beşik çatılı */
  const eave = (g) => Math.ceil((g + 3 * FL) / (FL / 2)) * (FL / 2), ends = {};
  const wing = (key, horiz, c, a0, a1, sideOut) => { const n = Math.round((a1 - a0) / 20), P = (a, b) => (horiz ? [a, c + b] : [c + b, a]), E = []; // b: kanat ekseninden uzaklık (dışarısı sideOut yönü)
    for (let i = 0; i < n; i++) { let m = -1e9; for (let q = 0; q <= 4; q++) for (const b of [-WING / 2, 0, WING / 2]) m = Math.max(m, H(...P(a0 + ((a1 - a0) * (i + q / 4)) / n, b))); E.push(eave(m)); }
    for (let i = 0; i < n; i++) { const s = a0 + ((a1 - a0) * i) / n, e = a0 + ((a1 - a0) * (i + 1)) / n, y = E[i], R = y + 4.4, hw = WING / 2;
      for (const sd of [-1, 1]) { const A = P(s, sd * hw), B = P(e, sd * hw), flip = (horiz ? 1 : -1) * sd > 0; if (flip) facade(...B, ...A, y); else facade(...A, ...B, y); // dış ve avlu cephesi
        const o = sd * (hw + 0.65), p = P(s, o), q = P(e, o), r0 = P(s, 0), r1 = P(e, 0); out([[p[0], y - 0.1, p[1]], [q[0], y - 0.1, q[1]], [r1[0], R, r1[1]], [r0[0], R, r0[1]]], TILE); }
      for (const a of [s, e]) { const p = P(a, -hw), q = P(a, hw), r = P(a, 0), lo = Math.min(y, E[i + (a === s ? -1 : 1)] ?? y) - 0.3; out([[p[0], lo, p[1]], [q[0], lo, q[1]], [q[0], y, q[1]], [r[0], R, r[1]], [p[0], y, p[1]]], sh(STONE, 0.96)); } // basamakta görünen alın
      for (const f of [0.3, 0.72]) { const [cx, cz] = P(s + (e - s) * f, sideOut * 4.6), b = R - 2.6, h = 0.55; for (const [ax, az, bx, bz] of [[-h, -h, h, -h], [h, -h, h, h], [h, h, -h, h], [-h, h, -h, -h]]) out([[cx + ax, b, cz + az], [cx + bx, b, cz + bz], [cx + bx, R + 0.9, cz + bz], [cx + ax, R + 0.9, cz + az]], sh(STONE, 0.86)); out([[cx - h, R + 0.9, cz - h], [cx + h, R + 0.9, cz - h], [cx + h, R + 0.9, cz + h], [cx - h, R + 0.9, cz + h]], sh(STONE, 0.5)); } } // bacalar
    ends[key] = [E[0], E[n - 1]]; return E; };
  const hw = WING / 2, EN = wing('N', true, z0 + hw, x0 + BLOCK, x1 - BLOCK, -1); wing('S', true, z1 - hw, x0 + BLOCK, x1 - BLOCK, 1); wing('W', false, x0 + hw, z0 + BLOCK, z1 - BLOCK, -1); wing('E', false, x1 - hw, z0 + BLOCK, z1 - BLOCK, 1);
  // köşeler: kare blok, üstünde iki katlı kule, sekizgen köşk, kurşun külah
  for (const [bx, bz, ea, eb, inX, inZ] of [[x0, z0, ends.N[0], ends.W[0], 1, 1], [x1 - BLOCK, z0, ends.N[1], ends.E[0], 0, 1], [x0, z1 - BLOCK, ends.S[0], ends.W[1], 1, 0], [x1 - BLOCK, z1 - BLOCK, ends.S[1], ends.E[1], 0, 0]]) { const ax = bx + BLOCK, az = bz + BLOCK; let gm = -1e9; for (const x of [bx, ax]) for (const z of [bz, az]) gm = Math.max(gm, H(x, z)); const E = Math.max(ea, eb, eave(gm)) + FL / 2;
    facade(bx, bz, ax, bz, E, inZ ? 3.95 : 0); facade(ax, bz, ax, az, E, inX ? 0 : 3.95); facade(ax, az, bx, az, E, inZ ? 0 : 3.95); facade(bx, az, bx, bz, E, inX ? 3.95 : 0);
    const cx = bx + BLOCK / 2, cz = bz + BLOCK / 2, s = 7, y1 = E + 2.6, y2 = E + 11.6, sq = (r, y) => [[cx - r, y, cz - r], [cx + r, y, cz - r], [cx + r, y, cz + r], [cx - r, y, cz + r]], A = sq(BLOCK / 2 + 0.5, E - 0.05), B = sq(s, y1), C = sq(s, y2), D = sq(s + 0.4, y2 + 0.5);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; out([A[i], A[j], B[j], B[i]], TILE); out([[B[i][0], E, B[i][2]], [B[j][0], E, B[j][2]], C[j], C[i]], sh(STONE, i % 2 ? 0.96 : 1)); out([C[i], C[j], D[j], D[i]], TRIM);
      const dx = (B[j][0] - B[i][0]) / (2 * s), dz = (B[j][2] - B[i][2]) / (2 * s), W = (t, y, o) => [B[i][0] + dx * t + dz * o, y, B[i][2] + dz * t - dx * o]; for (const y of [y1 + 1, y1 + 5]) for (const t of [2.4, 7, 11.6]) for (const [r, h, o, c] of [[0.85, 2.3, 0.1, TRIM], [0.62, 2.2, 0.15, GLASS]]) out([W(t - r, y, o), W(t + r, y, o), ...ARC.map(([p, q]) => W(t + p * r, y + h + q * r, o))], c); }
    out(D, sh(LEAD, 0.9)); const oct = (r, y) => Array.from({ length: 8 }, (_, k) => [cx + r * Math.cos((Math.PI * (k + 0.5)) / 4), y, cz + r * Math.sin((Math.PI * (k + 0.5)) / 4)]), band = (r0, ya, r1, yb, c) => { const P = oct(r0, ya), Q = oct(r1, yb); for (let k = 0; k < 8; k++) out([P[k], P[(k + 1) % 8], Q[(k + 1) % 8], Q[k]], sh(c, 0.92 + 0.12 * Math.abs(((k + 3) % 8) / 4 - 1))); }, yo = y2 + 0.5;
    band(5.4, yo, 5.4, yo + 5.2, STONE); band(5.4, yo + 5.2, 6.1, yo + 5.6, TRIM); band(6.2, yo + 5.6, 3.1, yo + 9.4, LEAD); band(3.1, yo + 9.4, 0.12, yo + 16.5, LEAD); band(0.14, yo + 16.4, 0.05, yo + 18.4, GOLD); // külah ve alem
    for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4, W = (t, y, o) => [cx + Math.cos(a) * (5.4 * 0.924 + o) - Math.sin(a) * t, y, cz + Math.sin(a) * (5.4 * 0.924 + o) + Math.cos(a) * t]; for (const [r, o, c] of [[0.95, 0.08, TRIM], [0.7, 0.14, GLASS]]) out([W(-r, yo + 0.9, o), W(r, yo + 0.9, o), ...ARC.map(([p, q]) => W(p * r, yo + 3 + q * r, o))], c); } }
  // kuzey cephesinin ortasında nizamiye kapısı: öne çıkan üç kemerli blok, üstünde üçgen alınlık; avlu tarafında tek kemer
  { const xc = 3541, bw = 13, dp = 3.2, E = EN[Math.floor((xc - x0 - BLOCK) / ((x1 - x0 - 2 * BLOCK) / EN.length))] + 1.2, z = z0 - dp, F = facade(xc - bw, z, xc + bw, z, E, 0), g = Math.max(F.g(6), F.g(13), F.g(20)); facade(xc - bw, z0, xc - bw, z, E, 0); facade(xc + bw, z, xc + bw, z0, E, 0); // yanlar
    for (const [t, r, ys] of [[13, 2.7, 4.6], [5.2, 1.7, 3.6], [20.8, 1.7, 3.6]]) { F.arch(t, r + 0.55, g - 0.6, g + ys, 0.1, TRIM); F.arch(t, r, g - 0.6, g + ys, 0.16, DOOR); } for (let y = E - 3.6; y > g + 8.2; y -= FL) for (let k = 0; k < 6; k++) { const t = 2.3 + k * 4.28; F.arch(t, 0.9, y - 0.15, y + 1.7, 0.1, TRIM); F.arch(t, 0.66, y, y + 1.7, 0.16, GLASS); }
    out([[xc - bw - 0.5, E, z - 0.3], [xc + bw + 0.5, E, z - 0.3], [xc, E + 4.4, z - 0.3]], TRIM); out([[xc - bw + 1.6, E + 0.6, z - 0.36], [xc + bw - 1.6, E + 0.6, z - 0.36], [xc, E + 3.6, z - 0.36]], STONE); for (const sd of [-1, 1]) out([[xc + sd * (bw + 0.5), E, z - 0.3], [xc + sd * (bw + 0.5), E, z0 + hw], [xc, E + 4.4, z0 + hw], [xc, E + 4.4, z - 0.3]], TILE);
    const zi = z0 + WING, gi = H(xc, zi), W = (t, y, o) => [xc + t, y, zi + o]; for (const [r, o, c] of [[3.1, 0.1, TRIM], [2.5, 0.16, DOOR]]) out([W(-r, gi - 0.6, o), W(r, gi - 0.6, o), ...ARC.map(([p, q]) => W(p * r, gi + 4.2 + q * r, o))], c); }
}
