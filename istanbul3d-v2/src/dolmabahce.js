// İstanbul 3D v2 — Dolmabahçe Sarayı: elle kurulan model (eski pişirilmiş kutu modelin yerine).
// Ana yapı (Selamlık + Muayede Salonu + Harem), deniz çiti ve kapıları, ön bahçe ve rıhtım, saat kulesi.
// Taban alanları OpenStreetMap'ten (eski haritadaki dolmabahce_fix.json): saray eksenine çevrilip dikdörtgen
// bloklara ayrıldı. Yükseklikler ve cephe düzeni hava fotoğraflarından ölçüldü (yaklaşık).
// Saray ekseni: u kıyı boyunca (doğu-kuzeydoğuya), v denize doğru, y yukarı; ölçüler metre.
// Zemin: tools/dolmabahce_patch.py arazi ızgarasını saray alanında 1,6 m'ye düzler; saray tabanı y0 = 1,9 m.
export const DOLMA = { ox: 1809.6, oz: -1726.5, ux: 0.93598128, uz: -0.35204978, y0: 1.9 };
export const CLOCK = { ox: 1458.2, oz: -1565.5, ux: 0.8551, uz: -0.5184 };        // saat kulesi (OSM taban alanının ekseni)
export const dolmaW = (u, v) => [DOLMA.ox + DOLMA.ux * u - DOLMA.uz * v, DOLMA.oz + DOLMA.uz * u + DOLMA.ux * v];
export const dolmaUV = (x, z) => { const dx = x - DOLMA.ox, dz = z - DOLMA.oz; return [dx * DOLMA.ux + dz * DOLMA.uz, -dx * DOLMA.uz + dz * DOLMA.ux]; };

const HW = 16.5, HP = 17.2, HH = 33, HB = 15.2;      // kanat, köşk (çıkma), Muayede Salonu, Harem arka kanadı: saçak yükseklikleri
const QV = 56.3, FV = 49.2;                          // rıhtım kenarı ve deniz çitinin v'si
const GATES = [[-215, 0], [-67, 0], [3, 1], [73, 0]]; // deniz kapıları: [u, büyük mü]
const gateHalf = (big) => (big ? 11.6 : 9.1);

// Bloklar: [ad, u0, u1, v0, v1, saçak yüksekliği, seçenekler]. st: cephe düzeni; S/N/E/W: o yüzün düzeni; roof: çatı.
// grp: 'main' dışındakiler kendi zemin yüksekliğine oturur.
export function dolmaPlan() {
  const B = [
    // ---- Selamlık (Mabeyn-i Hümayun) ----
    ['S_Wp', -143.6, -139.8, -6.6, 16.0, 15.2, { st: 'PAV', W: 'PORT', par: 0, ped: { face: 'W', rise: 3.4, depth: 3.8 }, roof: { t: 'flat' } }],
    ['S_W', -139.8, -130.4, -20.6, 27.0, HP, { st: 'PAV', roof: { t: 'hip', rise: 3.2 }, crest: 1 }],
    ['S_b1', -130.4, -108, -12.3, 22.9, HW, { st: 'WING', roof: { t: 'hip', rise: 3.6 }, chim: 2 }],
    ['S_C', -108, -79, -16, 26.5, HP, { st: 'PAV', S: 'GRAND', ped: { face: 'S', rise: 4.4, depth: 11 }, roof: { t: 'deck', rise: 2.4, inset: 6.5 }, vault: [-101.5, -85.5, -7.5, 5.5], crest: 1 }],
    ['S_Cn', -103, -86, -18.1, -16, HP, { st: 'PAV', roof: { t: 'flat' } }],
    ['S_b2', -79, -57, -12.8, 21.3, HW, { st: 'WING', roof: { t: 'hip', rise: 3.6 }, chim: 2 }],
    ['S_E', -57, -46.5, -18.9, 26.0, HP, { st: 'PAV', roof: { t: 'hip', rise: 3.2 }, crest: 1 }],
    // ---- Muayede Salonu ve iki yanındaki bağlantı bölümleri (önde tek kat + teras, arkada üst kat) ----
    ['L_Wf', -46.5, -28.6, 10, 18.4, 9.4, { st: 'LINK', par: 1.0, roof: { t: 'terrace' } }],
    ['L_Wr', -46.5, -28.6, -13, 10, HW, { st: 'LINK', roof: { t: 'hip', rise: 2.8 } }],
    ['H_W', -28.6, -20, -11.4, 22, HH, { st: 'HSIDE', S: 'HALL', par: 2.6, cor: [1.4, 0.9], roof: { t: 'flat' }, crest: 2 }],
    ['HALL', -20, 26, -30.6, 22, HH, { st: 'HSIDE', S: 'HALL', par: 2.6, cor: [1.4, 0.9], roof: { t: 'hall' }, crest: 2 }],
    ['H_E', 26, 34.7, -18.3, 22, HH, { st: 'HSIDE', S: 'HALL', par: 2.6, cor: [1.4, 0.9], roof: { t: 'flat' }, crest: 2 }],
    ['L_Ef', 34.7, 48.3, 10, 17.6, 9.4, { st: 'LINK', par: 1.0, roof: { t: 'terrace' } }],
    ['L_Er', 34.7, 48.3, -18.3, 10, HW, { st: 'LINK', roof: { t: 'hip', rise: 2.8 } }],
    // ---- Harem-i Hümayun: kıyı boyunca kol ----
    ['R_W', 48.3, 58.8, -21.4, 26.2, HP, { st: 'PAV', roof: { t: 'hip', rise: 3.2 }, crest: 1 }],
    ['R_b1', 58.8, 80.3, -14.7, 21.6, HW, { st: 'WING', roof: { t: 'hip', rise: 3.6 }, chim: 2 }],
    ['R_C', 80.3, 110.8, -17.7, 26.0, HP, { st: 'PAV', S: 'GRAND', roof: { t: 'deck', rise: 2.4, inset: 6.5 }, crest: 1, lantern: [[95.5, 4, 5, 3.2]] }],
    ['R_b2', 110.8, 133.1, -17.7, 21.4, HW, { st: 'WING', roof: { t: 'hip', rise: 3.6 }, chim: 2 }],
    ['R_E', 133.1, 141.6, -17.7, 25.7, HP, { st: 'PAV', roof: { t: 'hip', rise: 3.2 }, crest: 1 }],
    ['R_Ee', 141.6, 146.2, 3.9, 14.6, 14.6, { st: 'PAV', par: 1.0, roof: { t: 'flat' } }],
    // ---- Harem: içeri uzanan arka kanat (bahçe cepheleri pembe) ----
    ['R_K', 106.5, 142.3, -113.2, -17.7, HB, { st: 'PINK', k: 'PINK', roof: { t: 'deck', rise: 3.2, inset: 8.5 }, lantern: [[124.4, -38, 6, 4], [124.4, -65, 9, 4], [124.4, -92, 6, 4]], chim: 5 }],
    ['R_Ke1', 142.3, 146, -38.9, -27.5, HB + 0.5, { st: 'PINKP', k: 'PINK', roof: { t: 'flat' } }],
    ['R_Ke2', 142.3, 145.7, -81.6, -70.3, HB + 0.5, { st: 'PINKP', k: 'PINK', roof: { t: 'flat' } }],
    ['R_Ke3', 142.3, 145.5, -112.9, -105, HB + 0.5, { st: 'PINKP', k: 'PINK', roof: { t: 'flat' } }],
    ['R_Kw1', 103.3, 106.5, -24.2, -17.7, HB + 0.5, { st: 'PINKP', k: 'PINK', roof: { t: 'flat' } }],
    ['R_Kw2', 103.5, 106.5, -50.7, -43, HB + 0.5, { st: 'PINKP', k: 'PINK', roof: { t: 'flat' } }],
    ['R_Kw3', 103.7, 106.5, -66.4, -59.1, HB + 0.5, { st: 'PINKP', k: 'PINK', roof: { t: 'flat' } }],
    ['R_Kw4', 104, 106.5, -92.3, -84.3, HB + 0.5, { st: 'PINKP', k: 'PINK', roof: { t: 'flat' } }],
    ['R_Kw5', 104.3, 106.5, -113.2, -105.1, HB + 0.5, { st: 'PINKP', k: 'PINK', roof: { t: 'flat' } }],
    // ---- çevre yapıları: Yeni Daire, İç Hazine Dairesi, bahçe köşkü ----
    ['Y1', 163.5, 179, -127, -117.2, 10, { grp: 'yeni', st: 'AUX', k: 'PINK', par: 0.6, roof: { t: 'hip', rise: 2.6 } }],
    ['Y2', 163.5, 177.8, -117.2, -65.5, 10, { grp: 'yeni', st: 'AUX', k: 'PINK', par: 0.6, roof: { t: 'hip', rise: 3 } }],
    ['IH', 28.7, 62.2, -150, -138.3, 7.6, { grp: 'hazine', st: 'AUX1', par: 0.6, roof: { t: 'hip', rise: 2.4 } }],
    ['KP', 16.2, 27.9, -69.4, -64.9, 4.6, { grp: 'kosk', st: null, par: 0.4, roof: { t: 'hip', rise: 1.6 } }],
  ].map(([id, u0, u1, v0, v1, h, o]) => ({ id, u0, u1, v0, v1, h, grp: 'main', par: 1.5, ...o }));
  // Ağaç dikilmeyecek yerler (u0,u1,v0,v1): yapılar, ön avlu, yollar, havuzlar, rıhtım. tools/dolmabahce_patch.py okur.
  const clear = B.map((b) => [b.u0 - 2.5, b.u1 + 2.5, b.v0 - 2.5, b.v1 + 2.5]);
  clear.push([-33, 39, 20, 50], [-162, 162, 29.2, 36.8], [-360, 168, 47.4, 60], [-56, -37, 37, 47], [43, 62, 37, 47], [-152, -143, -3, 13]);
  for (const [u] of GATES) clear.push([u - 5, u + 5, 30, 50]);
  return { blocks: B, clear, lawn: [-162, 162, 18, FV] };
}

export function buildDolmabahce(THREE, ground) {
  const pos = [], col = [];
  const lin = (v) => Math.pow(v / 255, 2.2), K = (r, g, b) => [lin(r), lin(g), lin(b)];
  // taş renkleri biraz "fazla parlak" verilir (x1,25): güneş alan mermer beyaza yakın, gölgedeki cephe de çok kararmaz
  const HL = (k, f) => k.map((v) => v * f);
  const C = { STONE: HL(K(234, 230, 222), 1.25), SHADE: HL(K(210, 204, 192), 1.12), TRIM: HL(K(248, 246, 240), 1.25), PINK: HL(K(232, 200, 188), 1.18), LEAD: K(160, 169, 178), DECK: K(134, 143, 152), GLASS: K(50, 62, 76),
    DOOR: K(80, 60, 54), VAULT: K(140, 178, 200), GRAVEL: K(224, 206, 168), LAWN: K(112, 166, 62), PARK: K(176, 190, 84), QUAY: K(232, 226, 212), WATER: K(84, 200, 188), IRON: K(188, 194, 198),
    LEAF: K(62, 76, 84), TERR: K(214, 206, 190), CLOCK: K(40, 44, 52), GOLD: K(214, 176, 84) };
  let F = DOLMA;                                         // geçerli çerçeve: {ox, oz, ux, uz, y0}
  const put = (p, k) => { pos.push(F.ox + F.ux * p[0] - F.uz * p[2], F.y0 + p[1], F.oz + F.uz * p[0] + F.ux * p[2]); col.push(k[0], k[1], k[2]); };
  // üçgen: n (dışa bakan yön ipucu) verilirse sarım ona göre çevrilir, böylece her yüz dışarıdan görünür; alansız üçgen atlanır
  const tri = (a, b, c, k, n) => {
    const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2], nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2;
    if (nx * nx + ny * ny + nz * nz < 1e-10) return;
    if (n && nx * n[0] + ny * n[1] + nz * n[2] < 0) { const t = b; b = c; c = t; }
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
  // kırma çatı; top > 0 ise tepesi düz (yarı genişliği top)
  const hip = (u0, u1, v0, v1, y, rise, k, inset = 0, kTop = k) => {
    const w = Math.min(u1 - u0, v1 - v0) / 2, i = inset > 0 ? Math.min(inset, w) : w, y1 = y + rise;
    const a = [u0, y, v0], b = [u1, y, v0], c = [u1, y, v1], d = [u0, y, v1], A = [u0 + i, y1, v0 + i], Bq = [u1 - i, y1, v0 + i], Cq = [u1 - i, y1, v1 - i], Dq = [u0 + i, y1, v1 - i];
    quad(a, b, Bq, A, k, [0, 1, -1]); quad(b, c, Cq, Bq, k, [1, 1, 0]); quad(c, d, Dq, Cq, k, [0, 1, 1]); quad(d, a, A, Dq, k, [-1, 1, 0]);
    if (i < w - 0.01) quad(A, Bq, Cq, Dq, kTop, [0, 1, 0]);
  };
  // camlı tonoz (u boyunca yarım silindir)
  const vault = (u0, u1, v0, v1, y, hgt, k, N = 6) => {
    const vc = (v0 + v1) / 2, r = (v1 - v0) / 2, P = [];
    for (let j = 0; j <= N; j++) { const a = Math.PI * j / N; P.push([vc - r * Math.cos(a), y + hgt * Math.sin(a)]); }
    for (let j = 0; j < N; j++) { const am = Math.PI * (j + 0.5) / N, n = [0, Math.sin(am), -Math.cos(am)];
      quad([u0, P[j][1], P[j][0]], [u1, P[j][1], P[j][0]], [u1, P[j + 1][1], P[j + 1][0]], [u0, P[j + 1][1], P[j + 1][0]], k, n);
      tri([u0, y, vc], [u0, P[j][1], P[j][0]], [u0, P[j + 1][1], P[j + 1][0]], k, [-1, 0, 0]); tri([u1, y, vc], [u1, P[j][1], P[j][0]], [u1, P[j + 1][1], P[j + 1][0]], k, [1, 0, 0]); }
  };
  // ---- duvar düzlemi yardımcıları: f = {o: başlangıç [u,v], d: duvar boyunca, n: dışarı}; s: duvar boyunca, t: dışarı ----
  const FP = (f, s, y, t = 0) => [f.o[0] + f.d[0] * s + f.n[0] * t, y, f.o[1] + f.d[1] * s + f.n[1] * t];
  const FN = (f) => [f.n[0], 0, f.n[1]];
  const wq = (f, s0, s1, y0, y1, t, k) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) quad(FP(f, s0, y0, t), FP(f, s1, y0, t), FP(f, s1, y1, t), FP(f, s0, y1, t), k, FN(f)); };
  // duvardan dışarı taşan şerit (korniş, silme, pilastr): ön yüz + üst + alt (+ iki yan)
  const band = (f, s0, s1, y0, y1, t, k, caps = true) => {
    wq(f, s0, s1, y0, y1, t, k);
    quad(FP(f, s0, y1, 0), FP(f, s1, y1, 0), FP(f, s1, y1, t), FP(f, s0, y1, t), k, [0, 1, 0]);
    quad(FP(f, s0, y0, 0), FP(f, s1, y0, 0), FP(f, s1, y0, t), FP(f, s0, y0, t), k, [0, -1, 0]);
    if (caps) { quad(FP(f, s0, y0, 0), FP(f, s0, y0, t), FP(f, s0, y1, t), FP(f, s0, y1, 0), k, [-f.d[0], 0, -f.d[1]]); quad(FP(f, s1, y0, 0), FP(f, s1, y0, t), FP(f, s1, y1, t), FP(f, s1, y1, 0), k, [f.d[0], 0, f.d[1]]); }
  };
  // çizgi üstünde ince duvar (iki yüzü de görünür): çit kaidesi, korkuluk, kapı kanadı
  const thin = (f, s0, s1, y0, y1, th, k) => {
    wq(f, s0, s1, y0, y1, th / 2, k); wq({ ...f, n: [-f.n[0], -f.n[1]] }, s0, s1, y0, y1, th / 2, k);
    quad(FP(f, s0, y1, -th / 2), FP(f, s1, y1, -th / 2), FP(f, s1, y1, th / 2), FP(f, s0, y1, th / 2), k, [0, 1, 0]);
    quad(FP(f, s0, y0, -th / 2), FP(f, s0, y0, th / 2), FP(f, s0, y1, th / 2), FP(f, s0, y1, -th / 2), k, [-f.d[0], 0, -f.d[1]]);
    quad(FP(f, s1, y0, -th / 2), FP(f, s1, y0, th / 2), FP(f, s1, y1, th / 2), FP(f, s1, y1, -th / 2), k, [f.d[0], 0, f.d[1]]);
  };
  // pencere/kapı boşluğu: içeri çekik cam + yanaklar; arch: kemer parça sayısı (0: düz lento)
  const REC = 0.3;
  const opening = (f, sa, sb, yb, yt, arch, kg, kw) => {
    const n = FN(f), D = [f.d[0], 0, f.d[1]], Dn = [-f.d[0], 0, -f.d[1]], hw = (sb - sa) / 2, sc = (sa + sb) / 2;
    const rv = (s0, y0, s1, y1, hint) => quad(FP(f, s0, y0, 0), FP(f, s1, y1, 0), FP(f, s1, y1, -REC), FP(f, s0, y0, -REC), C.SHADE, hint);
    let ys = yt;
    if (arch) {
      const N = arch, P = []; let top = 0;
      for (let j = 0; j <= N; j++) top = Math.max(top, Math.sin(Math.PI * j / N));
      ys = yt - hw * top;
      for (let j = 0; j <= N; j++) { const a = Math.PI * j / N; P.push([sc - hw * Math.cos(a), ys + hw * Math.sin(a)]); }
      for (let j = 0; j < N; j++) {
        tri(FP(f, sc, ys, -REC), FP(f, P[j][0], P[j][1], -REC), FP(f, P[j + 1][0], P[j + 1][1], -REC), kg, n);                 // cam
        const mx = (P[j][0] + P[j + 1][0]) / 2, my = (P[j][1] + P[j + 1][1]) / 2, left = mx < sc - 1e-6, right = mx > sc + 1e-6;
        if (left) tri(FP(f, sa, yt, 0), FP(f, P[j][0], P[j][1], 0), FP(f, P[j + 1][0], P[j + 1][1], 0), kw, n);                 // köşe dolgusu
        if (right) tri(FP(f, sb, yt, 0), FP(f, P[j][0], P[j][1], 0), FP(f, P[j + 1][0], P[j + 1][1], 0), kw, n);
        rv(P[j][0], P[j][1], P[j + 1][0], P[j + 1][1], [f.d[0] * (sc - mx), ys - my - 0.01, f.d[1] * (sc - mx)]);
      }
    } else rv(sa, yt, sb, yt, [0, -1, 0]);
    wq(f, sa, sb, yb, ys, -REC, kg);
    rv(sa, yb, sa, ys, D); rv(sb, yb, sb, ys, Dn); rv(sa, yb, sb, yb, [0, 1, 0]);
  };
  // ---- cephe düzenleri ----
  const wingFl = [{ b: 0.7, t: 1.7, w: 1.1 }, { b: 3.6, t: 7.9, w: 1.9, arch: 3 }, { b: 10.5, t: 14.5, w: 1.9 }], wingCo = [[2.25, 2.6, 0.22], [9.0, 9.35, 0.2]];
  const pinkFl = [{ b: 0.6, t: 1.5, w: 1.0 }, { b: 3.0, t: 6.9, w: 1.7, arch: 3 }, { b: 9.0, t: 12.9, w: 1.7 }], pinkCo = [[1.9, 2.2, 0.2], [7.8, 8.1, 0.2]];
  const hallDeco = (f, s0, s1, y0, y1, n, bw) => {          // Muayede Salonu deniz cephesi: akslarda çift sütun (iki kat), kaideler
    if (y0 > 0) return;
    for (let i = 0; i <= n; i++) for (const sg of [-1, 1]) { const s = s0 + i * bw + sg * 0.95;
      band(f, s - 0.55, s + 0.55, -1.2, 2.0, 1.15, C.TRIM); band(f, s - 0.4, s + 0.4, 2.0, 14.9, 0.95, C.TRIM, true); band(f, s - 0.4, s + 0.4, 16.3, 29.2, 0.95, C.TRIM, true); }
    for (let i = 0; i <= n; i++) { const s = s0 + i * bw; band(f, s - 1.6, s + 1.6, 14.9, 16.3, 1.15, C.TRIM); band(f, s - 1.6, s + 1.6, 29.2, 31.6, 1.15, C.TRIM); }
    for (let i = 0; i < n; i++) { const s = s0 + (i + 0.5) * bw; band(f, s - 2.6, s + 2.6, 27.3, 27.8, 0.45, C.TRIM); band(f, s - 2.3, s + 2.3, 18.2, 18.7, 0.5, C.TRIM); }   // üst pencerelerin alınlığı ve denizliği
  };
  const grandDeco = (f, s0, s1, y0, y1, n, bw) => { if (y0 > 0) return; for (let i = 0; i <= n; i++) { const s = Math.min(s1 - 0.45, Math.max(s0 + 0.45, s0 + i * bw)); band(f, s - 0.45, s + 0.45, 2.6, y1 - 0.7, 0.7, C.TRIM); band(f, s - 0.6, s + 0.6, -1.2, 2.6, 0.85, C.TRIM); } };
  const portDeco = (f, s0, s1, y0, y1) => {                 // Selamlık girişi: önde dört sütunlu revak
    if (y0 > 0) return; const L = s1 - s0;
    for (const q of [0.14, 0.38, 0.62, 0.86]) { const s = s0 + L * q; band(f, s - 0.55, s + 0.55, 2.4, y1 - 0.9, 1.5, C.TRIM); }
    band(f, s0, s1, y1 - 0.9, y1, 1.7, C.TRIM); band(f, s0, s1, -1.2, 2.4, 1.7, C.TERR);
  };
  const ST = {
    WING: { bay: 4.1, floors: wingFl, courses: wingCo },
    PAV: { bay: 3.3, floors: wingFl, courses: wingCo, pil: 0.55 },
    LINK: { bay: 4.4, floors: wingFl, courses: wingCo },
    GRAND: { bay: 5.8, floors: [{ b: 0.7, t: 1.7, w: 1.4 }, { b: 3.3, t: 8.3, w: 3.0, arch: 4 }, { b: 10.3, t: 15.1, w: 3.2, arch: 4 }], courses: [[9.1, 9.5, 0.25]], deco: grandDeco },
    PORT: { bay: 5.4, floors: [{ b: 2.4, t: 7.6, w: 2.6, arch: 4, k: C.DOOR }, { b: 9.4, t: 13.0, w: 2.2 }], courses: [], deco: portDeco },
    HALL: { bay: 9.1, min: 6, floors: [{ b: 2.0, t: 11.2, w: 3.9, arch: 6, k: C.DOOR }, { b: 19.0, t: 26.6, w: 4.2, arch: 4, twin: 1 }], courses: [[14.9, 16.3, 0.55], [29.2, 31.6, 0.4]], deco: hallDeco },
    HSIDE: { bay: 7.6, min: 5, floors: [{ b: 2.4, t: 10.4, w: 3.0, arch: 4 }, { b: 19.0, t: 26.2, w: 3.0, arch: 4 }], courses: [[14.9, 16.3, 0.45], [29.2, 31.6, 0.3]], pil: 0.9 },
    PINK: { bay: 4.2, floors: pinkFl, courses: pinkCo, pil: 0.5 },
    PINKP: { bay: 3.4, floors: pinkFl, courses: pinkCo, pil: 0.5 },
    AUX: { bay: 3.8, floors: [{ b: 1.3, t: 3.8, w: 1.5 }, { b: 5.6, t: 8.1, w: 1.5 }], courses: [[4.5, 4.75, 0.15]] },
    AUX1: { bay: 4.0, floors: [{ b: 1.6, t: 5.2, w: 1.7, arch: 3 }], courses: [] },
  };
  // duvar parçası: akslara böl, her aksta katların pencerelerini aç; dönen: aks sayısı
  const facade = (f, s0, s1, y0, y1, st, kw) => {
    const L = s1 - s0, fl = st ? st.floors.filter((q) => q.b >= y0 + 0.2 && q.t <= y1 - 0.3) : [];
    if (!st || L < (st.min || 2.6) || !fl.length) { wq(f, s0, s1, y0, y1, 0, kw); return 0; }
    const n = Math.max(1, Math.round(L / st.bay)), bw = L / n, W = Math.min(Math.max(...fl.map((q) => q.w)), bw - 0.9), hw = W / 2;
    let prev = s0;
    for (let i = 0; i < n; i++) {
      const sc = s0 + (i + 0.5) * bw, a = sc - hw, b = sc + hw; let y = y0;
      wq(f, prev, a, y0, y1, 0, kw); prev = b;
      for (const q of fl) {
        const g = (W - Math.min(q.w, W)) / 2, kg = q.k || C.GLASS;
        wq(f, a, b, y, q.b, 0, kw); wq(f, a, a + g, q.b, q.t, 0, kw); wq(f, b - g, b, q.b, q.t, 0, kw);
        if (q.twin) { const m = 0.24; opening(f, a + g, sc - m, q.b, q.t, q.arch, kg, kw); wq(f, sc - m, sc + m, q.b, q.t, 0, kw); opening(f, sc + m, b - g, q.b, q.t, q.arch, kg, kw); }
        else opening(f, a + g, b - g, q.b, q.t, q.arch, kg, kw);
        y = q.t;
      }
      wq(f, a, b, y, y1, 0, kw);
    }
    wq(f, prev, s1, y0, y1, 0, kw);
    for (const c of st.courses || []) if (c[0] > y0 + 0.2 && c[1] < y1 - 0.1) band(f, s0, s1, c[0], c[1], c[2], C.TRIM, false);
    if (st.pil) for (let i = 0; i <= n; i++) { const s = s0 + i * bw, a = Math.max(s0, s - st.pil / 2), b = Math.min(s1, s + st.pil / 2); band(f, a, b, y0, y1 - 0.7, 0.3, C.TRIM); }
    if (st.deco) st.deco(f, s0, s1, y0, y1, n, bw);
    return n;
  };
  // ---- bloklar ----
  const { blocks } = dolmaPlan();
  const gY = (b) => Math.min(ground(...dolmaW(b.u0, b.v0)), ground(...dolmaW(b.u1, b.v0)), ground(...dolmaW(b.u1, b.v1)), ground(...dolmaW(b.u0, b.v1))) + 0.5;
  const grpY = { main: DOLMA.y0 };
  for (const b of blocks) if (!(b.grp in grpY)) grpY[b.grp] = gY(b); else if (b.grp !== 'main') grpY[b.grp] = Math.min(grpY[b.grp], gY(b));
  const faces = (b) => ({
    S: { o: [b.u0, b.v1], d: [1, 0], n: [0, 1], L: b.u1 - b.u0 }, N: { o: [b.u0, b.v0], d: [1, 0], n: [0, -1], L: b.u1 - b.u0 },
    E: { o: [b.u1, b.v0], d: [0, 1], n: [1, 0], L: b.v1 - b.v0 }, W: { o: [b.u0, b.v0], d: [0, 1], n: [-1, 0], L: b.v1 - b.v0 },
  });
  // bir yüzün önünü kapatan komşu bloklar: [s0, s1, komşunun saçak yüksekliği] aralıkları (0: açık)
  const cover = (A, f) => {
    const ax = f.d[0] ? 0 : 1, cn = (ax ? f.o[0] : f.o[1]) + 0.06 * (ax ? f.n[0] : f.n[1]), s0 = ax ? f.o[1] : f.o[0], cuts = [0, f.L], iv = [], out = [];
    for (const b of blocks) {
      if (b === A || b.grp !== A.grp) continue;
      const lo = ax ? b.u0 : b.v0, hi = ax ? b.u1 : b.v1; if (cn < lo || cn > hi) continue;
      const a = Math.max(0, (ax ? b.v0 : b.u0) - s0), e = Math.min(f.L, (ax ? b.v1 : b.u1) - s0); if (e - a < 0.05) continue;
      iv.push([a, e, b.h]); cuts.push(a, e);
    }
    cuts.sort((p, q) => p - q);
    for (let i = 0; i + 1 < cuts.length; i++) {
      const a = cuts[i], e = cuts[i + 1]; if (e - a < 0.05) continue;
      const m = (a + e) / 2; let c = 0; for (const v of iv) if (m > v[0] && m < v[1]) c = Math.max(c, v[2]);
      const last = out[out.length - 1]; if (last && Math.abs(last[2] - c) < 0.01 && Math.abs(last[1] - a) < 0.06) last[1] = e; else out.push([a, e, c]);
    }
    return out;
  };
  const crest = (f, s, y, big) => {                       // korkuluk üstü süs: kaide + tepelik
    if (big) { band({ ...f, o: [f.o[0] - f.n[0] * 0.7, f.o[1] - f.n[1] * 0.7] }, s - 1.5, s + 1.5, y, y + 0.9, 1.0, C.TRIM); band({ ...f, o: [f.o[0] - f.n[0] * 0.55, f.o[1] - f.n[1] * 0.55] }, s - 0.95, s + 0.95, y + 0.9, y + 2.0, 0.7, C.TRIM); band({ ...f, o: [f.o[0] - f.n[0] * 0.45, f.o[1] - f.n[1] * 0.45] }, s - 0.4, s + 0.4, y + 2.0, y + 3.0, 0.5, C.TRIM); }
    else { band({ ...f, o: [f.o[0] - f.n[0] * 0.55, f.o[1] - f.n[1] * 0.55] }, s - 0.5, s + 0.5, y - 0.3, y + 0.45, 0.7, C.TRIM); band({ ...f, o: [f.o[0] - f.n[0] * 0.4, f.o[1] - f.n[1] * 0.4] }, s - 0.25, s + 0.25, y + 0.45, y + 1.1, 0.4, C.TRIM); }
  };
  for (const A of blocks) {
    F = { ...DOLMA, y0: grpY[A.grp] };
    const fs = faces(A), kw = A.k ? C[A.k] : C.STONE, ch = A.cor ? A.cor[0] : 0.7, cd = A.cor ? A.cor[1] : 0.45;
    for (const key of 'SNEW') {
      const f = fs[key], st = key in A ? ST[A[key]] : ST[A.st], ped = A.ped && A.ped.face === key;
      for (const [a, e, c] of cover(A, f)) {
        if (c >= A.h - 0.05) continue;
        const n = facade(f, a, e, c > 0 ? c : -1.2, A.h, st, kw);
        band(f, a - (a < 0.01 ? cd : 0), e + (e > f.L - 0.01 ? cd : 0), A.h - ch, A.h, cd, C.TRIM);                      // saçak kornişi
        if (A.par && !ped) {                                                                                                  // korkuluk
          wq(f, a, e, A.h, A.h + A.par, 0, C.TRIM); wq({ ...f, n: [-f.n[0], -f.n[1]] }, a, e, A.h, A.h + A.par, -0.4, C.TRIM);
          quad(FP(f, a, A.h + A.par, 0), FP(f, e, A.h + A.par, 0), FP(f, e, A.h + A.par, -0.4), FP(f, a, A.h + A.par, -0.4), C.TRIM, [0, 1, 0]);
          if (A.crest && c === 0 && n) for (let i = 0; i <= n; i++) crest(f, a + (e - a) * i / n, A.h + A.par, A.crest === 2);
        }
        if (ped && c === 0) {                                                                                                 // üçgen alınlık + arkasında beşik çatı
          const m = (a + e) / 2, y = A.h, yt = A.h + A.ped.rise, dp = A.ped.depth, o = 0.5;
          tri(FP(f, a - o, y, o), FP(f, e + o, y, o), FP(f, m, yt, o), kw, FN(f));
          quad(FP(f, a - o, y, o), FP(f, m, yt, o), FP(f, m, yt, -dp), FP(f, a - o, y, -dp), C.LEAD, [-f.d[0], 1, -f.d[1]]);
          quad(FP(f, e + o, y, o), FP(f, m, yt, o), FP(f, m, yt, -dp), FP(f, e + o, y, -dp), C.LEAD, [f.d[0], 1, f.d[1]]);
          tri(FP(f, a - o, y, -dp), FP(f, e + o, y, -dp), FP(f, m, yt, -dp), C.LEAD, [-f.n[0], 0, -f.n[1]]);
          band(f, a - o, e + o, y - 0.05, y + 0.45, o + 0.25, C.TRIM);
        }
      }
    }
    // çatı
    const R = A.roof || { t: 'flat' }, y = A.h, i0 = 0.9;
    quad([A.u0, y, A.v0], [A.u1, y, A.v0], [A.u1, y, A.v1], [A.u0, y, A.v1], R.t === 'terrace' ? C.TERR : C.DECK, [0, 1, 0]);
    if (R.t === 'hip') hip(A.u0 + i0, A.u1 - i0, A.v0 + i0, A.v1 - i0, y + 0.25, R.rise, C.LEAD);
    if (R.t === 'deck') hip(A.u0 + i0, A.u1 - i0, A.v0 + i0, A.v1 - i0, y + 0.25, R.rise, C.LEAD, R.inset, C.DECK);
    if (R.t === 'hall') { box(A.u0 + 2.2, A.u1 - 2.2, y, y + 1.5, A.v0 + 2.2, A.v1 - 2.2, C.DECK, 'bt'); hip(A.u0 + 1.7, A.u1 - 1.7, A.v0 + 1.7, A.v1 - 1.7, y + 1.5, 7.6, C.LEAD);
      const uc = (A.u0 + A.u1) / 2, vc = (A.v0 + A.v1) / 2; box(uc - 0.35, uc + 0.35, y + 8.6, y + 11.2, vc - 0.35, vc + 0.35, C.DECK); }
    const top = y + 0.25 + (R.rise || 0);
    if (A.vault) { const [a, b, c, d] = A.vault; box(a - 0.5, b + 0.5, top - 0.2, top + 1.2, c - 0.5, d + 0.5, C.TRIM, 'b'); vault(a, b, c, d, top + 1.2, (d - c) * 0.42, C.VAULT); }
    for (const [lu, lv, hu, hv] of A.lantern || []) { box(lu - hu, lu + hu, top - 0.2, top + 1.3, lv - hv, lv + hv, C.DECK, 'bt'); hip(lu - hu - 0.3, lu + hu + 0.3, lv - hv - 0.3, lv + hv + 0.3, top + 1.3, 1.4, C.VAULT); }
    if (A.chim) {                                                                                                             // bacalar
      const long = A.u1 - A.u0 >= A.v1 - A.v0;
      for (let i = 0; i < A.chim; i++) { const q = (i + 0.5) / A.chim, sg = i % 2 ? 1 : -1, cu = long ? A.u0 + (A.u1 - A.u0) * q : (A.u0 + A.u1) / 2 + sg * (A.u1 - A.u0) * 0.24, cv = long ? (A.v0 + A.v1) / 2 + sg * (A.v1 - A.v0) * 0.22 : A.v0 + (A.v1 - A.v0) * q;
        box(cu - 0.5, cu + 0.5, y, y + (R.rise || 1) + 1.6, cv - 0.5, cv + 0.5, C.SHADE); box(cu - 0.65, cu + 0.65, y + (R.rise || 1) + 1.6, y + (R.rise || 1) + 1.9, cv - 0.65, cv + 0.65, C.TRIM); }
    }
  }
  F = DOLMA;
  // ---- Muayede Salonu önündeki teras ve merdiven ----
  {
    const uc = 3, T = 2.0;
    box(uc - 13.5, uc + 13.5, -0.6, T, 22, 28.6, C.TERR);
    for (let i = 0; i < 6; i++) box(uc - 6.5, uc + 6.5, -0.6, T - (i + 1) * (T / 7), 28.6 + i * 1.05, 28.6 + (i + 1) * 1.05, C.TRIM);
    for (const sg of [-1, 1]) {
      box(uc + sg * 13.5 - 0.25, uc + sg * 13.5 + 0.25, T, T + 1.0, 22, 28.6, C.TRIM);                            // yan korkuluk
      box(Math.min(uc + sg * 6.5, uc + sg * 13.5), Math.max(uc + sg * 6.5, uc + sg * 13.5), T, T + 1.0, 28.35, 28.85, C.TRIM);   // ön korkuluk
      for (const [du, dv, s] of [[7.4, 29.6, 1.0], [7.4, 34.4, 0.9], [13.5, 28.6, 0.9]]) {                           // kaideler ve vazolar
        box(uc + sg * du - 0.9 * s, uc + sg * du + 0.9 * s, -0.6, (dv > 30 ? 1.3 : T + 0.6), dv - 0.9 * s, dv + 0.9 * s, C.TRIM);
        box(uc + sg * du - 0.45, uc + sg * du + 0.45, (dv > 30 ? 1.3 : T + 0.6), (dv > 30 ? 2.3 : T + 1.7), dv - 0.45, dv + 0.45, C.LEAF);
      }
    }
  }
  // ---- Selamlık girişi (batı) önündeki basamaklar ----
  for (let i = 0; i < 6; i++) box(-146.2 - (i + 1) * 0.9, -146.2 - i * 0.9, -0.6, 2.4 - (i + 1) * 0.34, -3.5, 12.9, C.TRIM);
  // ---- zemin: ön bahçe (çakıl), rıhtım, çim tarhlar, havuzlar ----
  const flat = (P, y, k) => { for (let i = 1; i + 1 < P.length; i++) tri([P[0][0], y, P[0][1]], [P[i][0], y, P[i][1]], [P[i + 1][0], y, P[i + 1][1]], k, [0, 1, 0]); };
  const prism = (P, y0, y1, k, kSide = k) => { flat(P, y1, k); for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], cx = P.reduce((s, p) => s + p[0], 0) / P.length, cz = P.reduce((s, p) => s + p[1], 0) / P.length, mx = (a[0] + b[0]) / 2 - cx, mz = (a[1] + b[1]) / 2 - cz; quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], kSide, [mx, 0, mz]); } };
  const oct = (u0, u1, v0, v1, c = 1.6) => [[u0 + c, v0], [u1 - c, v0], [u1, v0 + c], [u1, v1 - c], [u1 - c, v1], [u0 + c, v1], [u0, v1 - c], [u0, v0 + c]];
  const ell = (uc, vc, ru, rv, N = 16) => { const P = []; for (let i = 0; i < N; i++) { const a = 2 * Math.PI * i / N; P.push([uc + ru * Math.cos(a), vc + rv * Math.sin(a)]); } return P; };
  const gnd = (u, v) => Math.min(0, ground(...dolmaW(u, v)) - DOLMA.y0 + 0.08);
  {
    const U0 = -162, U1 = 162, QW = -358, QE = 165;
    flat([[U0, 18], [U1, 18], [U1, FV], [U0, FV]], 0, C.GRAVEL);
    flat([[QW, FV], [QE, FV], [QE, QV], [QW, QV]], 0, C.QUAY);
    box(QW, QE, 0, 0.28, QV - 0.7, QV, C.TRIM, 'b');                                                                // rıhtım kenar taşı
    quad([QW, -3.2, QV], [QE, -3.2, QV], [QE, 0, QV], [QW, 0, QV], C.SHADE, [0, 0, 1]);                              // rıhtım duvarı
    quad([QE, -3.2, FV], [QE, -3.2, QV], [QE, 0, QV], [QE, 0, FV], C.SHADE, [1, 0, 0]); quad([QW, -3.2, 41], [QW, -3.2, QV], [QW, 0, QV], [QW, 0, 41], C.SHADE, [-1, 0, 0]);
    quad([U0, -2.5, 18], [U0, -2.5, FV], [U0, 0, FV], [U0, 0, 18], C.SHADE, [-1, 0, 0]); quad([U1, -2.5, 18], [U1, -2.5, FV], [U1, 0, FV], [U1, 0, 18], C.SHADE, [1, 0, 0]);
    quad([U0, -2.5, 18], [U1, -2.5, 18], [U1, 0, 18], [U0, 0, 18], C.SHADE, [0, 0, -1]);
    // batıdaki bahçe boyunca rıhtım şeridi: içeride araziye yaslanır
    for (let u = QW; u < U0 - 0.01; u += 14) { const b = Math.min(U0, u + 14);
      quad([u, gnd(u, 31), 31], [b, gnd(b, 31), 31], [b, 0, 46], [u, 0, 46], C.PARK, [0, 1, 0]); quad([u, 0, 46], [b, 0, 46], [b, 0, FV], [u, 0, FV], C.PARK, [0, 1, 0]); }
    // çim tarhlar: cephe önü şeritleri ve çit boyunca uzun tarhlar
    const LY = 0.16;
    for (const [a, b, c, d] of [[-129, -109.5, 24.6, 29.2], [-77.5, -58.5, 23, 29.2], [60.3, 78.8, 23.3, 29.2], [112.3, 131.6, 23.1, 29.2], [-45, -31, 20.2, 29.2], [37, 47, 19.4, 29.2]]) prism(oct(a, b, c, d, 1.2), 0, LY, C.LAWN);
    const gl = [-162]; for (const [u, big] of GATES) if (u > -162) { gl.push(u - (big ? 36 : 4.5), u + (big ? 36 : 4.5)); } gl.push(162);
    for (let i = 0; i + 1 < gl.length; i += 2) if (gl[i + 1] - gl[i] > 4) prism(oct(gl[i] + 0.6, gl[i + 1] - 0.6, 36.8, 47.6, 2.4), 0, LY, C.LAWN);
    prism(oct(-160.5, -147, 20, 29.2, 1.6), 0, LY, C.LAWN); prism(oct(148.5, 160.5, 20, 29.2, 1.6), 0, LY, C.LAWN);
    // oval havuzlar (beyaz kenar + turkuaz su)
    for (const [uc, vc] of [[-46.5, 42.2], [52.5, 42.2]]) {
      const O = ell(uc, vc, 7.4, 3.9), I = ell(uc, vc, 6.7, 3.2);
      for (let i = 0; i < O.length; i++) { const j = (i + 1) % O.length; quad([O[i][0], LY, O[i][1]], [O[j][0], LY, O[j][1]], [O[j][0], 0.62, O[j][1]], [O[i][0], 0.62, O[i][1]], C.TRIM, [O[i][0] - uc, 0, O[i][1] - vc]);
        quad([O[i][0], 0.62, O[i][1]], [O[j][0], 0.62, O[j][1]], [I[j][0], 0.62, I[j][1]], [I[i][0], 0.62, I[i][1]], C.TRIM, [0, 1, 0]); }
      flat(I, 0.46, C.WATER); box(uc - 0.5, uc + 0.5, 0.4, 1.5, vc - 0.5, vc + 0.5, C.TRIM); box(uc - 0.9, uc + 0.9, 1.5, 1.7, vc - 0.9, vc + 0.9, C.TRIM);
    }
  }
  // ---- deniz çiti: beyaz taş babalar arasında demir parmaklık; deniz kapıları ----
  const post = (u, v, h = 3.4, r = 0.45) => { box(u - r, u + r, 0, h, v - r, v + r, C.TRIM); box(u - r - 0.15, u + r + 0.15, h, h + 0.25, v - r - 0.15, v + r + 0.15, C.TRIM); hip(u - r, u + r, v - r, v + r, h + 0.25, 0.6, C.TRIM); };
  const fence = (ua, va, ub, vb) => {
    const L = Math.hypot(ub - ua, vb - va), d = [(ub - ua) / L, (vb - va) / L], n = Math.max(1, Math.round(L / 6.2)), sp = L / n, f = { o: [ua, va], d, n: [-d[1], d[0]] };
    thin(f, 0, L, 0, 0.55, 0.5, C.TRIM); thin(f, 0, L, 2.72, 2.88, 0.14, C.IRON); thin(f, 0, L, 0.95, 1.07, 0.12, C.IRON);
    for (let i = 0; i < n; i++) for (const q of [0.2, 0.4, 0.6, 0.8]) { const s = (i + q) * sp; thin(f, s - 0.06, s + 0.06, 0.55, 2.72, 0.1, C.IRON); }
    for (let i = 0; i <= n; i++) post(ua + d[0] * i * sp, va + d[1] * i * sp);
  };
  const gate = (uc, v, big) => {
    const s = big ? 1.3 : 1, ph = 6.2 * s, pw = 0.95 * s, ow = 2.3 * s, f = { o: [uc, v], d: [1, 0], n: [0, 1] }, G = gateHalf(big);
    for (const sg of [-1, 1]) {
      const c = uc + sg * (ow + pw);
      box(c - pw, c + pw, 0, ph, v - pw, v + pw, C.TRIM); box(c - pw - 0.22, c + pw + 0.22, ph, ph + 0.45, v - pw - 0.22, v + pw + 0.22, C.TRIM);
      box(c - 0.55 * s, c + 0.55 * s, ph + 0.45, ph + 1.5 * s, v - 0.55 * s, v + 0.55 * s, C.TRIM); hip(c - 0.75 * s, c + 0.75 * s, v - 0.75 * s, v + 0.75 * s, ph + 1.5 * s, 0.9 * s, C.TRIM);
      box(uc + sg * ow - (sg > 0 ? 0.8 : 0), uc + sg * ow + (sg > 0 ? 0 : 0.8), ph - 2.3, ph - 1.4, v - 0.3, v + 0.3, C.TRIM);                                   // kemer omuzları
      const e = uc + sg * (G - 0.7); post(e, v, 4.4 * s, 0.7);                                                                                                  // yan baba
      thin(f, Math.min(c + sg * pw, e) - uc, Math.max(c + sg * pw, e) - uc, 0, 2.9 * s, 0.5, C.TRIM);                                                           // yan duvar
    }
    box(uc - ow, uc + ow, ph - 1.4, ph - 0.5, v - 0.4, v + 0.4, C.TRIM); box(uc - ow * 0.78, uc + ow * 0.78, ph - 0.5, ph + 0.6, v - 0.35, v + 0.35, C.TRIM);
    box(uc - ow * 0.42, uc + ow * 0.42, ph + 0.6, ph + 1.6, v - 0.3, v + 0.3, C.TRIM); box(uc - 0.35, uc + 0.35, ph + 1.6, ph + 2.6, v - 0.25, v + 0.25, C.GOLD);
    thin(f, -ow, ow, 0, ph - 1.4, 0.14, C.LEAF);                                                                                                                 // kapı kanatları
  };
  {
    let u = -352;
    for (const [gu, big] of GATES) { fence(u, FV, gu - gateHalf(big), FV); gate(gu, FV, big); u = gu + gateHalf(big); }
    fence(u, FV, 161, FV); fence(161, FV, 161, 31); fence(-352, FV, -352, 38);
  }
  // ---- saat kulesi (1895): yukarı doğru daralan dört kat, dört yüzünde saat ----
  {
    const gy = ground(CLOCK.ox, CLOCK.oz); F = { ...CLOCK, y0: gy };
    const tier = (r, y0, y1, fn) => { const b = { u0: -r, u1: r, v0: -r, v1: r }, fs = faces(b);
      for (const key of 'SNEW') { const f = fs[key]; fn ? fn(f, 2 * r) : wq(f, 0, 2 * r, y0, y1, 0, C.STONE); for (const s of [0, 2 * r]) band(f, Math.max(0, s - 0.5), Math.min(2 * r, s + 0.5), y0, y1, 0.22, C.TRIM); band(f, -0.4, 2 * r + 0.4, y1 - 0.5, y1, 0.4, C.TRIM); }
      quad([-r, y1, -r], [r, y1, -r], [r, y1, r], [-r, y1, r], C.TRIM, [0, 1, 0]); };
    box(-4.9, 4.9, -1.5, 1.0, -4.9, 4.9, C.TERR);
    const win = (y0, y1, w, b, t, arch, k = C.GLASS) => (f, L) => { wq(f, 0, L / 2 - w / 2, y0, y1, 0, C.STONE); wq(f, L / 2 + w / 2, L, y0, y1, 0, C.STONE); wq(f, L / 2 - w / 2, L / 2 + w / 2, y0, b, 0, C.STONE); wq(f, L / 2 - w / 2, L / 2 + w / 2, t, y1, 0, C.STONE); opening(f, L / 2 - w / 2, L / 2 + w / 2, b, t, arch, k, C.STONE); };
    tier(3.9, 1.0, 8.6, win(1.0, 8.6, 2.4, 1.0, 6.2, 4, C.DOOR));
    tier(3.2, 8.6, 14.8, win(8.6, 14.8, 1.8, 9.8, 13.4, 4));
    tier(2.6, 14.8, 20.6, (f, L) => { wq(f, 0, L, 14.8, 20.6, 0, C.STONE); const P = []; for (let i = 0; i < 12; i++) { const a = 2 * Math.PI * i / 12; P.push([L / 2 + 1.35 * Math.cos(a), 17.6 + 1.35 * Math.sin(a)]); }
      for (let i = 1; i + 1 < 12; i++) tri(FP(f, P[0][0], P[0][1], 0.12), FP(f, P[i][0], P[i][1], 0.12), FP(f, P[i + 1][0], P[i + 1][1], 0.12), C.TRIM, FN(f));
      for (let i = 1; i + 1 < 12; i++) tri(FP(f, L / 2 + (P[0][0] - L / 2) * 0.8, 17.6 + (P[0][1] - 17.6) * 0.8, 0.2), FP(f, L / 2 + (P[i][0] - L / 2) * 0.8, 17.6 + (P[i][1] - 17.6) * 0.8, 0.2), FP(f, L / 2 + (P[i + 1][0] - L / 2) * 0.8, 17.6 + (P[i + 1][1] - 17.6) * 0.8, 0.2), C.CLOCK, FN(f)); });
    tier(2.0, 20.6, 24.2, win(20.6, 24.2, 1.2, 21.4, 23.4, 3));
    hip(-2.3, 2.3, -2.3, 2.3, 24.2, 2.4, C.LEAD); box(-0.2, 0.2, 26.4, 28.2, -0.2, 0.2, C.GOLD);
    F = DOLMA;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3));
  g.computeBoundingSphere();
  return g;
}
