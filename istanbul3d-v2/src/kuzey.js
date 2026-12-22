// Kuzeydeki simge yapılar: Rumeli Hisarı (harita kenarının dışında kalan kıyı şeridiyle birlikte), Kuleli, Cevahir, Akmerkez, Çağlayan Adliyesi,
// 4. Levent kuleleri (Sapphire, Kristal Kule, İstanbul Tower 205, Levent 199). Taban çizgileri data/yapi.json'dan (tools/yapi_patch.py), cepheler sadeleştirilmiş.
import { makeKit, mergeKits } from './kit.js?v=20261222b';
export const G = [54, 66, 86];
const rnd = (i, k = 0) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s); };

// katları yatay şeritlerle ayrılan kule: P çokgeni, H yükseklik; fh kat, gf camın kattaki payı
export function tower(T, P, H, C, { y = 0, sk = -4, fh = 4, gf = 0.68, lobby = 5, crown = 3, fin = 0, finw = 0.5 } = {}) {
  const { wq, edges, slab, cap, offset } = T, n = Math.max(1, Math.round((H - y - lobby - crown) / fh)), h = (H - y - lobby - crown) / n;
  for (const f of edges(P)) {
    wq(f, 0, f.L, y + sk, y + lobby, 0, C.LOBBY || C.GLASS);
    for (let i = 0; i < n; i++) { const a = y + lobby + i * h; wq(f, 0, f.L, a, a + h * (1 - gf), 0, C.ALU); wq(f, 0, f.L, a + h * (1 - gf), a + h, 0, C.GLASS); }
    wq(f, 0, f.L, H - crown, H, 0, C.CROWN || C.ALU);
    if (fin && f.L > fin * 1.5) { const m = Math.round(f.L / fin); for (let i = 0; i <= m; i++) { const s = (f.L * i) / m; wq(f, Math.max(0, s - finw / 2), Math.min(f.L, s + finw / 2), y + lobby, H - crown, 0.12, C.FIN || C.ALU); } }
  }
  cap(P, H, C.ALU); const Q = offset(P, 1.2); cap(Q, H + 0.05, C.ROOF);
}

// ---------- Rumeli Hisarı ----------
// Kıyı çizgisi (z, x): harita 6500'de biter, köyün kıyısı 6516–6579 arasında; aradaki şerit burada kurulur
const SHORE = [[-7524, 6525], [-7490, 6541], [-7442, 6551], [-7391, 6556], [-7348, 6548], [-7293, 6556], [-7246, 6566], [-7199, 6567], [-7165, 6551], [-7135, 6550], [-7020, 6572], [-6959, 6578], [-6915, 6568], [-6844, 6574], [-6660, 6555], [-6641, 6554], [-6574, 6539], [-6543, 6528], [-6516, 6514], [-6500, 6503]];
const shoreX = (z) => { for (let i = 1; i < SHORE.length; i++) if (z <= SHORE[i][0]) { const a = SHORE[i - 1], b = SHORE[i], t = Math.max(0, (z - a[0]) / (b[0] - a[0])); return a[1] + (b[1] - a[1]) * t; } return 6500; };
const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
export function hisarGround(ground) { return (x, z) => { if (x <= 6500) return ground(x, z); const s = shoreX(z), g = Math.max(2, ground(6500, z)), flat = Math.max(6512, s - 38); return Math.min(g, 2 + (g - 2) * (1 - smooth((x - 6500) / (flat - 6500)))); }; }
const TW = [[6529.5, -6785, 11.6, 22, 12], [6450.5, -6902.5, 11.7, 28, 20], [6430, -6680.5, 13.3, 21, 20]];        // [x, z, yarıçap, yükseklik, kenar]: Halil Paşa (kıyı, 12 köşe), Saruca Paşa (kuzey), Zağanos Paşa (güney)
const ST = [[6513, -6803, 5.6], [6498, -6882, 6], [6451, -6856.5, 5], [6447, -6823, 5], [6445, -6791, 5], [6444, -6766, 5], [6446, -6728, 5], [6530, -6677, 5], [6529.5, -6710.5, 5], [6529.5, -6745.8, 5]];
const WALLS = [[[6438, -6690], [6446, -6728], [6444, -6766], [6445, -6791], [6447, -6823], [6451, -6857], [6449, -6893]], [[6461, -6899], [6480, -6896], [6490, -6886], [6498, -6882]], [[6503, -6877], [6503.5, -6866], [6498, -6823], [6509, -6806], [6521, -6794]],
  [[6526, -6774], [6524.5, -6764], [6529.5, -6746], [6529, -6716], [6529.5, -6710], [6528, -6683], [6530, -6677]], [[6526, -6676], [6512, -6679], [6494, -6681], [6474, -6686], [6456, -6690], [6442, -6686]]];
export function buildHisar(THREE, ground) {
  const OX = 6480, OZ = -6780, T = makeKit({ ox: OX, oz: OZ, ux: 1, uz: 0, y0: 0 }), { K, quad, tri, box, cyl, dome, wq, hip, slab, poly } = T, g = hisarGround(ground);
  const S1 = K(196, 186, 166), S2 = K(178, 168, 150), S3 = K(212, 202, 182), DARK = K(70, 64, 56), LEAD = K(120, 130, 142), W = K(240, 232, 214);
  // surlar: 5 m'lik parçalar, üst kot zemini izler; dış yüzde dendanlar
  const TH = 2.4; let q = 0;
  for (const L of WALLS) for (let i = 0; i + 1 < L.length; i++) {
    const a = L[i], b = L[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(len / 5.6)), d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], m = [d[1], -d[0]];
    const top = (t) => { const x = a[0] + d[0] * t, z = a[1] + d[1] * t; return Math.max(g(x, z), g(x + m[0] * 5, z + m[1] * 5) - 2, g(x - m[0] * 5, z - m[1] * 5) - 2) + 9.5; };
    for (let j = 0; j < n; j++) {
      const s0 = (len * j) / n, s1 = (len * (j + 1)) / n, y0 = top(s0), y1 = top(s1), p = (s, o, y) => [a[0] + d[0] * s + m[0] * o - OX, y, a[1] + d[1] * s + m[1] * o - OZ], k = rnd(++q) > 0.5 ? S1 : S2, lo = Math.min(g(a[0] + d[0] * s0, a[1] + d[1] * s0), g(a[0] + d[0] * s1, a[1] + d[1] * s1)) - 9;
      for (const o of [-TH, TH]) quad(p(s0, o, lo), p(s1, o, lo), p(s1, o, y1), p(s0, o, y0), k, [m[0] * o, 0, m[1] * o]);
      quad(p(s0, -TH, y0), p(s1, -TH, y1), p(s1, TH, y1), p(s0, TH, y0), S3, [0, 1, 0]);
      for (const o of [-1, 1]) for (const e of [0.12, 0.62]) {                                   // dendan: iki yüzde de (hisar içeriden de görülür)
        const u0 = s0 + (s1 - s0) * e, u1 = u0 + (s1 - s0) * 0.28, yy = y0 + (y1 - y0) * e, A = TH * o, B = (TH - 0.7) * o; if (o < 0 && e > 0.5) continue;
        quad(p(u0, A, yy - 0.3), p(u1, A, yy - 0.3), p(u1, A, yy + 1.5), p(u0, A, yy + 1.5), k, [m[0] * o, 0, m[1] * o]); quad(p(u0, B, yy - 0.3), p(u1, B, yy - 0.3), p(u1, B, yy + 1.5), p(u0, B, yy + 1.5), k, [-m[0] * o, 0, -m[1] * o]);
        quad(p(u0, A, yy + 1.5), p(u1, A, yy + 1.5), p(u1, B, yy + 1.5), p(u0, B, yy + 1.5), S3, [0, 1, 0]); quad(p(u0, A, yy - 0.3), p(u0, B, yy - 0.3), p(u0, B, yy + 1.5), p(u0, A, yy + 1.5), S2, [-d[0], 0, -d[1]]); quad(p(u1, A, yy - 0.3), p(u1, B, yy - 0.3), p(u1, B, yy + 1.5), p(u1, A, yy + 1.5), S2, [d[0], 0, d[1]]);
      }
    }
  }
  // kuleler: gövde + çıkmasız korkuluk ve dendan; büyük kulelerde içeride ikinci, daha dar kat
  const crenel = (u, v, r, y, n, h) => { for (let i = 0; i < n; i++) { const a = (2 * Math.PI * (i + 0.2)) / n, b = (2 * Math.PI * (i + 0.75)) / n, m = (a + b) / 2, P = (r1, t, yy) => [u + r1 * Math.cos(t), yy, v + r1 * Math.sin(t)], c = [Math.cos(m), 0, Math.sin(m)]; quad(P(r, a, y), P(r, b, y), P(r, b, y + h), P(r, a, y + h), S1, c); quad(P(r - 0.9, a, y), P(r - 0.9, b, y), P(r - 0.9, b, y + h), P(r - 0.9, a, y + h), S2, [-c[0], 0, -c[2]]); quad(P(r, a, y + h), P(r, b, y + h), P(r - 0.9, b, y + h), P(r - 0.9, a, y + h), S3, [0, 1, 0]); quad(P(r, a, y), P(r - 0.9, a, y), P(r - 0.9, a, y + h), P(r, a, y + h), S2, [Math.sin(a), 0, -Math.cos(a)]); quad(P(r, b, y), P(r - 0.9, b, y), P(r - 0.9, b, y + h), P(r, b, y + h), S2, [-Math.sin(b), 0, Math.cos(b)]); } };
  for (const [x, z, r, h, n] of TW) {
    const u = x - OX, v = z - OZ, lo = Math.min(...[0, 1, 2, 3, 4, 5].map((i) => g(x + r * Math.cos(i * 1.047), z + r * Math.sin(i * 1.047)))), b = Math.max(lo, g(x, z) - 5), y = b + h;
    cyl(u, v, r + 0.35, lo - 6, b + 2.5, S2, n); cyl(u, v, r, b + 2.5, y * 0.5 + b * 0.5, S1, n, null, S2); cyl(u, v, r, y * 0.5 + b * 0.5, y, S2, n, S3, S1); crenel(u, v, r, y, n, 1.9);
    cyl(u, v, r * 0.62, y, y + 5.5, S1, n, S3, S2); crenel(u, v, r * 0.62, y + 5.5, 12, 1.4);
    for (let i = 0; i < n; i += 3) for (const t of [0.34, 0.6, 0.84]) { const a = (2 * Math.PI * (i + 0.5)) / n, c = Math.cos(a), s = Math.sin(a), R = r * Math.cos(Math.PI / n) + 0.06, yy = b + h * t; quad([u + c * R + s * 0.45, yy, v + s * R - c * 0.45], [u + c * R - s * 0.45, yy, v + s * R + c * 0.45], [u + c * R - s * 0.45, yy + 1.7, v + s * R + c * 0.45], [u + c * R + s * 0.45, yy + 1.7, v + s * R - c * 0.45], DARK, [c, 0, s]); }
  }
  ST.forEach(([x, z, r], i) => { const u = x - OX, v = z - OZ, lo = Math.min(g(x - r, z), g(x + r, z), g(x, z - r), g(x, z + r)), y = g(x, z) + 12.5, n = i % 3 ? 12 : 8; cyl(u, v, r, lo - 6, y, S1, n, S3, S2); crenel(u, v, r, y, 8, 1.4); });
  // içerideki mescit: küçük kubbeli yapı + minare
  { const u = 6476 - OX, v = -6787 - OZ, y = g(6476, -6787); box(u - 5.4, u + 5.4, y - 3, y + 6.2, v - 5.4, v + 5.4, W, 'b'); cyl(u, v, 5, y + 6.2, y + 7.6, W, 12); dome(u, v, 5.1, y + 7.6, LEAD, 12, 4, 0.75); cyl(u + 6.4, v - 4.6, 0.95, y - 3, y + 19, W, 8); cyl(u + 6.4, v - 4.6, 1.5, y + 14.4, y + 15.2, W, 8, W); T.frustum(u + 6.4, v - 4.6, 1, y + 19, 0, y + 23.5, LEAD); }
  // kıyı şeridi: harita kenarından denize
  const LAND = K(205, 180, 142), GREEN = K(176, 190, 84), ROAD = K(190, 168, 138), QUAY = K(196, 186, 170), Z = []; for (let z = -7524; z < -6500; z += 12) Z.push(z); Z.push(-6503);
  const P = (x, z, dy = 0) => [x - OX, g(x, z) + dy, z - OZ], RX = (z) => { const s = shoreX(z); return s - (z < -6640 ? 25 : 13); };
  for (let i = 0; i + 1 < Z.length; i++) {
    const a = Z[i], b = Z[i + 1], sa = shoreX(a), sb = shoreX(b), N = 5, m = (a + b) / 2, k = (m < -6920 || m > -6660) && rnd(i, 3) > 0.72 ? GREEN : LAND;
    for (let j = 0; j < N; j++) { const x0a = 6499.5 + ((sa - 6499.5) * j) / N, x1a = 6499.5 + ((sa - 6499.5) * (j + 1)) / N, x0b = 6499.5 + ((sb - 6499.5) * j) / N, x1b = 6499.5 + ((sb - 6499.5) * (j + 1)) / N; quad(P(x0a, a), P(x1a, a), P(x1b, b), P(x0b, b), j < 3 ? k : LAND, [0, 1, 0]); }
    quad([sa - OX, g(sa, a), a - OZ], [sb - OX, g(sb, b), b - OZ], [sb - OX, -3, b - OZ], [sa - OX, -3, a - OZ], QUAY, [1, 0, 0]);
    if (sa > 6520 && sb > 6520) { const r0 = Math.max(6503, RX(a)), r1 = Math.max(6503, RX(b)); quad(P(r0 - 5, a, 0.35), P(r0 + 5, a, 0.35), P(r1 + 5, b, 0.35), P(r1 - 5, b, 0.35), ROAD, [0, 1, 0]); }
  }
  // şeritteki köy yapıları [x, z, yarı en, yarı boy, yükseklik, açı]
  const C1 = { BASE: K(200, 190, 172), TRIM: K(250, 246, 236, 1.1), GLASS: K(...G), ROOF: K(196, 82, 44), WALL: W }, WC = [K(244, 236, 220), K(232, 206, 168), K(222, 180, 150), K(236, 226, 190), K(204, 214, 216)];
  const kits = [T]; [[6535, -7326, 8, 9, 11, .1], [6538, -7367, 9, 17, 9, -.06], [6549, -7278, 7, 7, 8, .3], [6532, -7231, 5, 6, 10, .3], [6538, -7218, 5, 5, 9, .5], [6516, -7177, 5, 3, 9, 0], [6528, -7182, 3, 5, 8, 0], [6514.5, -7161, 10, 10, 11, .05], [6516, -7131, 6, 4, 10, .1], [6524, -7123, 4, 5, 10, .1], [6516, -7110, 5, 5, 10, .4], [6529, -7083, 7, 4, 11, .2], [6530, -7072, 4, 5, 10, 0], [6514, -7054, 6, 5, 11, 0], [6530, -7030, 8, 9, 7, .4], [6531, -7004, 4, 3, 8, 0], [6533, -6990, 7, 7, 10, 0], [6516, -7016, 4, 8, 10, .1], [6530, -6858, 5, 5, 6, .05], [6523, -6922, 5, 8, 9, 0], [6512, -6945, 6, 7, 10, 0], [6521, -7440, 8, 9, 11, .1]].forEach(([x, z, a, b, h, t], i) => {
    const B = makeKit({ ox: x, oz: z, ux: Math.cos(t), uz: Math.sin(t), y0: Math.min(g(x + a, z), g(x - a, z)) }); B.block(-a, a, -b, b, h, { ...C1, WALL: WC[i % 5] }, { rows: h > 10 ? [[1.2, 2.8], [4.4, 6.0], [7.6, 9.2]] : [[1.4, 3.2], [4.8, Math.min(6.6, h - 0.6)]], sp: 3.4, ww: 1.3, sk: -8, rise: 2.4, pil: 0, par: 0.1 }); kits.push(B);
  });
  { // Perili Köşk (Yusuf Ziya Paşa Köşkü): tuğla gövde, denize bakan köşede kule
    const B = makeKit({ ox: 6518, oz: -7251, ux: 0.995, uz: 0.1, y0: Math.max(3, g(6526, -7251)) }), C = { BASE: K(196, 186, 170), TRIM: K(236, 226, 206), GLASS: K(...G), ROOF: K(120, 126, 136), WALL: K(182, 118, 96) };
    B.block(-9, 8, -9, 9, 25, C, { rows: [[1.5, 4], [6, 8.4], [10.4, 12.8], [14.8, 17.2], [19.2, 21.6]], sp: 3.6, ww: 1.6, sk: -8, roof: 'mansard', rise: 3 }); B.block(3, 10, 3, 10.5, 34, C, { rows: [[1.5, 4], [6, 8.4], [10.4, 12.8], [14.8, 17.2], [19.2, 21.6], [24, 26.4], [28.6, 31.4]], sp: 3.4, ww: 1.6, sk: -8, roof: 'flat' }); B.frustum(6.5, 6.75, 3.6, 35.6, 0, 42, C.ROOF); kits.push(B); }
  return mergeKits(THREE, kits);
}

// ---------- Kuleli Askerî Lisesi: Boğaz cephesi +u ----------
export function buildKuleli(THREE, D) {
  const T = makeKit(D), { K, poly, block, frustum, cyl, box, pediment, wq, band } = T;
  const C = { WALL: K(250, 246, 236, 1.1), BASE: K(214, 206, 190), TRIM: K(254, 250, 242, 1.15), GLASS: K(...G), ROOF: K(186, 82, 46), ROOF2: K(198, 96, 56), LEAD: K(96, 106, 122) };
  const R3 = [[1.8, 4.6], [6.8, 9.8], [12.0, 14.8]], H = 16.6;
  // dört kanat, ortada avlu
  poly(D.P, H, C, { R: D.R[0], holes: D.H, rows: R3, sp: 4.1, ww: 1.8, roof: 'hip', rise: 4, inset: 7.4, sk: -10, belts: [[5.5, 5.9, 0.12], [10.7, 11.1, 0.12]] });
  // Boğaz cephesinin iki ucunda sivri külahlı kuleler
  for (const v of [-49, 59]) { const s = v < 0 ? 1 : -1, vc = v + s * 4.2; block(69.5, 78.5, vc - 4.8, vc + 4.8, 30, C, { rows: [...R3, [18.4, 21.4], [24.2, 27.6]], sp: 3.1, ww: 1.4, sk: -10, roof: 'flat', par: 0.5 }); cyl(74, vc, 4.3, 31, 32.4, C.TRIM, 8, C.TRIM); const n = 8; for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n; T.tri([74 + 5 * Math.cos(a), 32, vc + 5 * Math.sin(a)], [74 + 5 * Math.cos(b), 32, vc + 5 * Math.sin(b)], [74, 44, vc], C.LEAD, [Math.cos((a + b) / 2), 0.5, Math.sin((a + b) / 2)]); } }
  // orta giriş: öne çıkan bölüm ve alınlık
  const vm = 5, f = { o: [77.6, vm + 9], d: [0, -1], n: [1, 0] }; box(74, 77.6, -10, H + 1.4, vm - 9, vm + 9, C.WALL, 'b'); for (let i = 0; i < 5; i++) for (const [a, b] of R3) wq(f, 2 + i * 3.3, 3.9 + i * 3.3, a, b, 0.05, C.GLASS); for (const s of [0, 4.4, 7.7, 11, 14.3, 17.2]) band(f, s, s + 0.8, 0.5, H + 0.8, 0.3, C.TRIM); pediment(f, 0, 18, H + 1.4, 3.6, 8, C.TRIM, C.ROOF, 0.4);
  const kits = [T];
  { const E = D.E[0], M = makeKit(D); M.poly(E, 11.2, C, { rows: [[1.6, 4.2], [6.4, 9.2]], sp: 3.8, ww: 1.7, roof: 'hip', R: D.R[1], rise: 3, sk: -8 }); kits.push(M); }      // kuzeydeki uzun kanat
  return mergeKits(THREE, kits);
}

// ---------- alışveriş merkezleri ve adliye ----------
export function buildCevahir(THREE, D) {
  const T = makeKit(D), { K, poly, quad, box, cyl, dome } = T, C = { WALL: K(212, 204, 190), BASE: K(150, 146, 142), TRIM: K(236, 230, 218), GLASS: K(110, 134, 156), ROOF: K(140, 144, 150), SKY: K(128, 170, 194), SKY2: K(150, 190, 210), BOX: K(196, 194, 190) };
  poly(D.P, 27, C, { rows: [[1.2, 7.4], [11, 15.5], [18.5, 24]], sp: 9, ww: 6.6, roof: 'flat', par: 1.4, sk: -16, belts: [[8.6, 9.6, 0.3]], minW: 8 });
  // ortadan boydan boya cam tonoz (saatin bulunduğu büyük boşluk) ve iki cam kubbe
  const N = 10, M = 16, U0 = -96, U1 = 112, V = 2, R = 11; for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const a = (Math.PI * j) / N, b = (Math.PI * (j + 1)) / N, u0 = U0 + ((U1 - U0) * i) / M, u1 = U0 + ((U1 - U0) * (i + 1)) / M, p = (u, t) => [u, 28 + 0.62 * R * Math.sin(t), V - R * Math.cos(t)]; quad(p(u0, a), p(u1, a), p(u1, b), p(u0, b), i % 2 ? C.SKY : C.SKY2, [0, Math.sin((a + b) / 2), -Math.cos((a + b) / 2)]); }
  for (const u of [U0, U1]) for (let j = 0; j < N; j++) { const a = (Math.PI * j) / N, b = (Math.PI * (j + 1)) / N; T.tri([u, 28, V], [u, 28 + 0.62 * R * Math.sin(a), V - R * Math.cos(a)], [u, 28 + 0.62 * R * Math.sin(b), V - R * Math.cos(b)], C.SKY2, [Math.sign(u), 0, 0]); }
  for (const [u, v, r] of [[-36, -46, 13], [-38, 48, 13], [84, 30, 9]]) { cyl(u, v, r, 27.7, 30, C.TRIM, 16); dome(u, v, r, 30, C.SKY, 16, 4, 0.5); }
  for (const [u, v, a, b, h] of [[-90, -50, 12, 9, 5], [30, -52, 14, 8, 6], [20, 52, 15, 9, 5], [-92, 52, 9, 11, 6], [70, -8, 0, 0, 0]]) if (a) box(u - a, u + a, 27.7, 27.7 + h, v - b, v + b, C.BOX, 'b');
  return T.geometry(THREE);
}
export function buildAkmerkez(THREE, D) {
  const T = makeKit(D), { K, poly, box } = T, C = { WALL: K(220, 206, 184), BASE: K(176, 166, 152), TRIM: K(238, 230, 214), GLASS: K(104, 132, 146), ROOF: K(150, 148, 146), ALU: K(222, 208, 186), LOBBY: K(60, 84, 100), SKY: K(130, 172, 190) };
  poly(D.P, 17, C, { rows: [[1.0, 4.6], [6.6, 9.4], [11.2, 14.6]], sp: 6, ww: 4, roof: 'flat', sk: -8, belts: [[5.2, 5.8, 0.2]] });
  // üçgen kaidenin köşelerinde üç kule: iki ofis (14 ve 17 kat), bir konut (24 kat)
  const tri = (u, v, r, a) => { const P = []; for (let i = 0; i < 3; i++) { const t = a + (i * 2 * Math.PI) / 3; for (const d of [-0.34, 0.34]) P.push([u + r * Math.cos(t + d), v + r * Math.sin(t + d)]); } return P; };
  for (const [u, v, r, H, a] of [[-66, 48, 21, 66, 2.6], [62, 44, 21, 78, 0.5], [36, -42, 20, 98, -1.4]]) { tower(T, tri(u, v, r, a), H, C, { y: 17, sk: 0, lobby: 1, fh: 3.9, gf: 0.56, crown: 3 }); box(u - 6, u + 6, H, H + 4, v - 5, v + 5, C.TRIM, 'b'); }
  T.hip(-22, 22, 2, 34, 18.6, 5, C.SKY);
  return T.geometry(THREE);
}
export function buildAdliye(THREE, D) {                // Çağlayan: yay planlı dış kütle, içeride girintili avlu
  const T = makeKit(D), { K, poly, box, cyl, offset, cap, edges, wq } = T, C = { WALL: K(232, 226, 214, 1.05), BASE: K(168, 160, 150), TRIM: K(246, 242, 234, 1.1), GLASS: K(92, 108, 128), ROOF: K(160, 160, 162), SKY: K(132, 170, 190) };
  poly(D.P, 43, C, { rows: [[2, 9], [13, 23.5], [26, 36.5], [38.6, 41.4]], sp: 4.6, ww: 2.5, roof: 'flat', par: 1.6, sk: -12, belts: [[10.2, 11.6, 0.5], [24.3, 25.2, 0.25], [37, 38, 0.4]], minW: 3 });
  for (const [u, v, r] of [[-20, -36, 19], [28, -36, 19]]) { cyl(u, v, r, 43.7, 47, C.TRIM, 20); T.dome(u, v, r, 47, C.SKY, 20, 3, 0.35); }
  for (const [u, v] of [[-80, 10], [82, 10], [-62, -40], [66, -36]]) box(u - 7, u + 7, 43.7, 48.5, v - 6, v + 6, C.WALL, 'b');
  // avluya bakan alçak giriş bölümü
  T.block(-40, 36, 12, 36, 14, C, { rows: [[1, 11]], sp: 4.4, ww: 3.4, roof: 'flat', sk: -10, pil: 0 });
  return T.geometry(THREE);
}

// ---------- 4. Levent kuleleri ----------
export function buildLevent(THREE, D) {
  const kits = [];
  { // İstanbul Sapphire: 54 kat, çatı 238 m, direkle 261 m. Verideki açık alana, seyir terası noktasına yerleştirildi; alışveriş merkezi kaidesi yaklaşık.
    const T = makeKit({ ox: 2265, oz: -6797, ux: 0.9993, uz: -0.0374, y0: 125 }), { K, poly, box, cyl } = T, C = { WALL: K(206, 208, 208), BASE: K(150, 152, 156), TRIM: K(232, 234, 234), GLASS: K(124, 158, 172), ALU: K(200, 214, 218), ROOF: K(150, 156, 160), LOBBY: K(70, 100, 116), CROWN: K(150, 184, 194), SKY: K(140, 180, 196) };
    poly([[-34, -24], [74, -24], [74, 26], [-34, 26]], 17, C, { rows: [[1, 5.4], [7.4, 14.6]], sp: 7, ww: 5.4, roof: 'flat', sk: -5 }); T.hip(34, 66, -14, 16, 18.6, 4, C.SKY);
    const P = [[-27, -12], [-20, -16], [20, -16], [27, -12], [27, 12], [20, 16], [-20, 16], [-27, 12]]; tower(T, P, 238, C, { y: 17, sk: 0, fh: 12.3, gf: 0.8, lobby: 3, crown: 9, fin: 13.4, finw: 0.9 });
    box(-9, 9, 238, 243, -6, 6, C.TRIM, 'b'); cyl(0, 0, 0.8, 243, 261, C.TRIM, 6, C.TRIM); kits.push(T); }
  { // Kristal Kule (QNB Finansbank): ≈ 170 m, 35 kat; köşeleri kristal gibi kesilen cam prizma
    const d = D.kristal, T = makeKit(d), { K, quad, cap } = T, G1 = [K(78, 112, 140), K(104, 142, 168), K(64, 94, 122), K(122, 158, 180)], LN = K(182, 200, 212), H = 168, L = 16.6, W = 13.9;
    const c = (y) => { const t = y / H; return t < 0.46 ? 1 + (t / 0.46) * 9.5 : 10.5 - ((t - 0.46) / 0.54) * 8; }, sh = (y) => { const t = y / H; return t < 0.46 ? 0 : (t - 0.46) * 3.2; };
    const ring = (y) => { const k = c(y), s = sh(y), l = L - s, w = W - s * 0.6; return [[l, -w + k], [l, w - k], [l - k, w], [-l + k, w], [-l, w - k], [-l, -w + k], [-l + k, -w], [l - k, -w]]; }, N = 21;
    for (let i = 0; i < N; i++) { const y0 = i ? (H * i) / N : -5, y1 = (H * (i + 1)) / N, a = ring(Math.max(0, y0)), b = ring(y1), ym = y1 - 0.9, m = ring(ym); for (let e = 0; e < 8; e++) { const f = (e + 1) % 8, nx = a[e][0] + a[f][0], nz = a[e][1] + a[f][1], n = e % 2 ? [Math.sign(nx), 0, Math.sign(nz)] : [Math.abs(nx) > Math.abs(nz) * 1.2 ? Math.sign(nx) : 0, 0, Math.abs(nz) > Math.abs(nx) * 0.8 ? Math.sign(nz) : 0]; quad([a[e][0], y0, a[e][1]], [a[f][0], y0, a[f][1]], [m[f][0], ym, m[f][1]], [m[e][0], ym, m[e][1]], G1[(e * 3 + (e % 2 ? 1 : 0)) % 4], n); quad([m[e][0], ym, m[e][1]], [m[f][0], ym, m[f][1]], [b[f][0], y1, b[f][1]], [b[e][0], y1, b[e][1]], LN, n); } }
    cap(ring(H), H, LN); T.cyl(0, 0, 8.6, H, H + 1.6, LN, 14, K(150, 160, 168)); kits.push(T); }
  { // İstanbul Tower 205: 52 kat, 225 m (veride adı ve yüksekliği yok; Levent 199 ile Kristal Kule arasındaki parsel)
    const T = makeKit(D.tower205), { K, offset } = T, C = { ALU: K(150, 170, 188), GLASS: K(104, 132, 158), LOBBY: K(80, 100, 120), CROWN: K(110, 140, 164), ROOF: K(120, 126, 134), FIN: K(206, 214, 222) }, P = D.tower205.P;
    tower(T, P, 214, C, { fh: 8.2, gf: 0.8, lobby: 12, crown: 6, fin: 6.4, finw: 0.45 }); tower(T, offset(P, 5), 225, C, { y: 214, sk: 0, lobby: 0.5, fh: 5, crown: 2, gf: 0.8 }); kits.push(T); }
  { // Levent 199: 40 kat, 170 m
    const T = makeKit(D.levent199), { K, offset } = T, C = { ALU: K(196, 200, 204), GLASS: K(98, 114, 134), LOBBY: K(80, 90, 104), CROWN: K(206, 210, 214), ROOF: K(120, 124, 130), FIN: K(220, 222, 224) };
    tower(T, D.levent199.P, 170, C, { fh: 8.2, gf: 0.76, lobby: 8, crown: 5, fin: 5.2, finw: 0.5 }); kits.push(T); }
  return mergeKits(THREE, kits);
}
