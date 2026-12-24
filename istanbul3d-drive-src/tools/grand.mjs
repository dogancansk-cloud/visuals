// Büyük camiler (selatin ve vezir camileri) ve Taksim Cumhuriyet Anıtı.
// v2 haritasında büyük camiler düz beyaz kutu + kubbe olarak pişirilmişti: pencere, kapı, revak yoktu; avlu kanatları dolu duvardı.
// Burada aynı yer, yön ve ölçülerle klasik şemada baştan kurulur:
//   harim (taş kaide, üç sıra pencere, korniş, taç kapı) · orta küp, ağırlık kuleleri, pencereli kasnak, kurşun kubbe ·
//   yarım kubbeler ya da pencereli büyük kemer alınlıkları · yan sahın / köşe kubbeleri · son cemaat revakı ·
//   kemerli, kubbeli revaklarla çevrili avlu (üç kapı, ortada şadırvan) · şerefeli minareler.
// Anıt: haritada hiç yoktu (yalnız keşif noktası vardı); kaide, kemerli taş gövde ve bronz figür gruplarıyla eklenir.

const STONE = [226, 218, 198], PLINTH = [198, 190, 170], FRAME = [240, 235, 222], LEAD = [112, 122, 136], GLASS = [24, 30, 44], GOLD = [204, 160, 56], DOOR = [70, 50, 34];
// yapıya özel ayarlar (veride olmayan ya da yanlış olanlar)
const STYLE = {
  'Beyazıt Camii': { halves: 2, aisle: 4, wings: 1 },
  'Şehzadebaşı Camii': { halves: 4 },
  'Laleli Camii': { halves: 0, tone: [232, 228, 216] },
  'Kılıç Ali Paşa Camii': { halves: 2 },
  'Mihrimah Sultan Camii': { halves: 0, aisle: 3, court: 44, courtW: 56 },
  'Yavuz Sultan Selim Cami': { halves: 0 },
  'Nuruosmaniye Camii': { halves: 0, tone: [232, 228, 216], horseshoe: 1 },
  'Fatih Camii': { halves: 4 },
  'Küçük Ayasofya Camii': { halves: 0, byz: 1, tone: [228, 214, 192] },
  // Üsküdar (ölçüler tools/uskudar.mjs'te)
  'Mihrimah Sultan Camii (Üsküdar)': { halves: 3, outer: 6.4 }, 'Yeni Valide Camii': { halves: 0 }, 'Şemsi Paşa Camii': { halves: 0 }, 'Selimiye Camii': { halves: 0, tone: [232, 228, 216] }, 'Çinili Camii': { halves: 0 },
};
const sh = (c, k) => c.map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
// kemer biçimleri: yarı açıklık 1 için (x, y) noktaları
const ROUND = Array.from({ length: 9 }, (_, i) => [Math.cos((Math.PI * i) / 8), Math.sin((Math.PI * i) / 8)]);
const POINTED = [[1, 0], [0.95, 0.4], [0.76, 0.8], [0.42, 1.12], [0, 1.34], [-0.42, 1.12], [-0.76, 0.8], [-0.95, 0.4], [-1, 0]];

/** kurulan minareler (gece ışıkları için): [x, z, şerefe yüksekliği, tepe, şerefe yarıçapı] */
export const MINARETS = [];
export function buildGrand({ grand, taksim, palaceDome, LMSRC, sampleF, log, custom = [] }) {
  const tiles = new Map(); let V = null, K = null;
  const useTile = (x, z) => { const k = `${Math.floor(x / 1000)},${Math.floor(z / 1000)}`; let T = tiles.get(k); if (!T) tiles.set(k, (T = { V: [], K: [] })); V = T.V; K = T.K; };
  const tri = (a, b, c, col) => { V.push(a, b, c); K.push(col, col, col); }, quad = (a, b, c, d, col) => { tri(a, b, c, col); tri(a, c, d, col); };
  const circ = (cx, cz, r, n, ph = 0) => { const o = []; for (let i = 0; i < n; i++) { const t = ph + (2 * Math.PI * i) / n; o.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]); } return o; };
  const tube = (cx, cz, y0, r0, y1, r1, n, col, ph = 0, vary = 0.1, a0 = 0, a1 = n) => { const A = circ(cx, cz, r0, n, ph), B = circ(cx, cz, r1, n, ph); for (let i = a0; i < a1; i++) { const j = (i + 1) % n, c = sh(col, 1 - vary / 2 + vary * (0.5 + 0.5 * Math.cos((2 * Math.PI * (i + 0.5)) / n + 0.9))); quad([A[i][0], y0, A[i][1]], [A[j][0], y0, A[j][1]], [B[j][0], y1, B[j][1]], [B[i][0], y1, B[i][1]], c); } };
  const disc = (cx, cz, y, r, n, col, ph = 0) => { const A = circ(cx, cz, r, n, ph); for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri([cx, y, cz], [A[i][0], y, A[i][1]], [A[j][0], y, A[j][1]], col); } };
  const alem = (cx, cz, y, s) => { tube(cx, cz, y, 0.16 * s, y + 0.5 * s, 0.05 * s, 4, GOLD, 0, 0); tube(cx, cz, y + 0.5 * s, 0.13 * s, y + 0.75 * s, 0.13 * s, 4, GOLD, 0.6, 0); tube(cx, cz, y + 0.75 * s, 0.13 * s, y + 1.5 * s, 0.01, 4, GOLD, 0.6, 0); };
  /** kubbe kabuğu (a0..a1: dilim aralığı; yarım kubbe için) */
  const shell = (cx, cz, y, r, h, segs, rings, col, ph = 0, a0 = 0, a1 = segs) => { for (let j = 0; j < rings; j++) { const p0 = (Math.PI / 2) * (j / rings), p1 = (Math.PI / 2) * ((j + 1) / rings); tube(cx, cz, y + h * Math.sin(p0), r * Math.cos(p0), y + h * Math.sin(p1), Math.max(0.02, r * Math.cos(p1)), segs, sh(col, 0.9 + 0.16 * (j / rings)), ph, 0.16, a0, a1); } };
  /** küçük kubbe: alçak kasnak + kurşun kabuk (+ alem) */
  const capDome = (cx, cz, y, r, stone, top = false, drum = 0.45) => { const n = r > 3.2 ? 12 : 10, ph = Math.PI / n; tube(cx, cz, y - 0.25, r * 1.06, y + drum, r * 1.06, n, stone, ph, 0.12); tube(cx, cz, y + drum, r * 1.1, y + drum + 0.1, r * 1.1, n, sh(LEAD, 0.82), ph, 0.05); disc(cx, cz, y + drum + 0.1, r * 1.1, n, sh(LEAD, 0.9), ph); shell(cx, cz, y + drum + 0.1, r, r * 0.82, n, 4, LEAD, ph); if (top) alem(cx, cz, y + drum + r * 0.82, Math.max(0.6, Math.min(1.1, r * 0.25))); };
  const minaret = (x, z, yB, g, H, rm, stone) => { const n = 12, two = H > 49, yP = g + Math.min(9, H * 0.2), b1 = g + H * (two ? 0.5 : 0.62), b2 = g + H * 0.68, yU = g + H * 0.84, cream = sh(stone, 1.03);
    for (const yb of two ? [b1, b2] : [b1]) MINARETS.push([x, z, yb + 0.5, g + H, rm * 1.75]);
    tube(x, z, yB, rm * 1.55, yP, rm * 1.55, 8, stone, Math.PI / 8, 0.14); tube(x, z, yP, rm * 1.55, yP + 1.6, rm, 8, sh(stone, 0.9), Math.PI / 8, 0.14);
    tube(x, z, yP + 1.6, rm, yU, rm * 0.86, n, cream, 0, 0.16);
    for (const yb of two ? [b1, b2] : [b1]) { tube(x, z, yb - 1.1, rm * 0.95, yb, rm * 1.75, n, sh(cream, 0.82), 0, 0.12); disc(x, z, yb, rm * 1.75, n, sh(cream, 0.7)); tube(x, z, yb, rm * 1.75, yb + 1.0, rm * 1.75, n, sh(cream, 0.96), 0, 0.14); }
    tube(x, z, yU, rm * 1.02, yU + 0.3, rm * 1.02, n, sh(LEAD, 0.8), 0, 0.1); tube(x, z, yU + 0.3, rm * 1.0, g + H, 0.02, n, LEAD, 0, 0.2); alem(x, z, g + H - 0.1, 1); };

  const rings = [], zones = [], names = []; let nTri = 0;
  for (const g0 of grand) {
    const S = STYLE[g0.n]; if (!S) continue; const g = { ...g0, ...S }; useTile(g.x, g.z); const v0 = V.length;
    const ux = g.qx, uz = g.qz, vx = -uz, vz = ux, hd = g.D / 2, hw = g.W / 2, stone = g.tone || STONE, plinth = sh(stone, 0.87), frame = sh(stone, 1.06);
    const P = (u, v, y) => [g.x + ux * u + vx * v, y, g.z + uz * u + vz * v], XZ = (u, v) => [g.x + ux * u + vx * v, g.z + uz * u + vz * v], G = (u, v) => sampleF(...XZ(u, v));
    const span = (ua, ub, va, vb) => { let a = 1e9, b = -1e9; for (let u = ua; u <= ub + 0.01; u += Math.max(1, (ub - ua) / 8)) for (let v = va; v <= vb + 0.01; v += Math.max(1, (vb - va) / 8)) { const h = G(u, v); a = Math.min(a, h); b = Math.max(b, h); } return [a, b]; };
    const court = g.court > 12 ? g.court : 0, cw = (court ? g.courtW : g.W) / 2, pdep = Math.min(6, Math.max(4.6, hw * 0.26)); // son cemaat revakının derinliği
    const [gA, gB] = span(-hd, hd, -hw, hw), y0 = gB + 0.2, yB = gA - 1.6, yW = y0 + g.wallH, yK = y0 + (g.byz ? g.wallH + 2.4 : g.coreH);
    const R0 = g.domeR, core = Math.min(R0 * (g.halves ? 1.25 : 1.1), Math.min(hd, hw) - 0.6);

    /** cephe: (u0,v0)→(u1,v1), dış normal (nu,nv). tiers: [yükseklik, genişlik, boy, biçim]; gate: [t0, t1, üst] (gerçek açıklık) */
    const facade = (u0, v0, u1, v1, nu, nv, yLo, yBase, yTop, tiers, gate = null, every = 3.7, col = stone) => {
      const L = Math.hypot(u1 - u0, v1 - v0), du = (u1 - u0) / L, dv = (v1 - v0) / L, W = (t, off, y) => P(u0 + du * t + nu * off, v0 + dv * t + nv * off, y);
      const band = (ya, yb, c) => { if (!gate) { quad(W(0, 0, ya), W(L, 0, ya), W(L, 0, yb), W(0, 0, yb), c); return; } const [a, b, gt] = gate; quad(W(0, 0, ya), W(a, 0, ya), W(a, 0, yb), W(0, 0, yb), c); quad(W(b, 0, ya), W(L, 0, ya), W(L, 0, yb), W(b, 0, yb), c); if (yb > gt) { const ym = Math.max(ya, gt); quad(W(a, 0, ym), W(b, 0, ym), W(b, 0, yb), W(a, 0, yb), c); } };
      band(yLo, yBase + 1.0, sh(col, 0.87)); band(yBase + 1.0, yTop - 0.5, col); band(yTop - 0.5, yTop, sh(col, 1.06));
      quad(W(0, 0.18, yTop - 0.18), W(L, 0.18, yTop - 0.18), W(L, 0.18, yTop + 0.12), W(0, 0.18, yTop + 0.12), sh(col, 1.08)); quad(W(0, 0, yTop + 0.12), W(L, 0, yTop + 0.12), W(L, 0.18, yTop + 0.12), W(0, 0.18, yTop + 0.12), sh(col, 0.98)); // saçak silmesi
      const k = Math.max(1, Math.round((L - 1.4) / every));
      for (const [h, w, ht, kind] of tiers) for (let q = 0; q < k; q++) { const t = (L * (q + 0.5)) / k; if (gate && t > gate[0] - w && t < gate[1] + w) continue; win(W, t, yBase + h, w, ht, kind, col); }
      if (gate) { const [a, b, gt] = gate, m = (a + b) / 2, hf = (b - a) / 2; // mermer söve ve sivri alınlık
        for (const sg of [-1, 1]) quad(W(m + sg * hf, 0.1, yLo), W(m + sg * (hf + 0.5), 0.1, yLo), W(m + sg * (hf + 0.5), 0.1, gt + 0.5), W(m + sg * hf, 0.1, gt + 0.5), frame);
        quad(W(a - 0.5, 0.1, gt), W(b + 0.5, 0.1, gt), W(b + 0.5, 0.1, gt + 0.5), W(a - 0.5, 0.1, gt + 0.5), frame); const ya = Math.min(yTop - 0.7, gt + 0.5 + hf * 0.9); tri(W(a - 0.5, 0.1, gt + 0.5), W(b + 0.5, 0.1, gt + 0.5), W(m, 0.1, ya), frame); tri(W(a + 0.1, 0.16, gt + 0.62), W(b - 0.1, 0.16, gt + 0.62), W(m, 0.16, ya - 0.35), sh(col, 0.78)); }
      return W; };
    /** pencere: 0 dikdörtgen + üstünde sivri alınlık, 1 sivri kemerli, 2 yuvarlak kemerli */
    const win = (W, t, y, w, h, kind, col) => { const r = w / 2, r1 = r + 0.2, fr = sh(col, 1.07), sp = kind === 2 ? ROUND : POINTED;
      quad(W(t - r1, 0.05, y - 0.14), W(t + r1, 0.05, y - 0.14), W(t + r1, 0.05, y + h), W(t - r1, 0.05, y + h), fr); quad(W(t - r, 0.1, y), W(t + r, 0.1, y), W(t + r, 0.1, y + h), W(t - r, 0.1, y + h), GLASS);
      for (let q = 0; q + 1 < sp.length; q++) { tri(W(t, 0.05, y + h), W(t + r1 * sp[q][0], 0.05, y + h + r1 * sp[q][1]), W(t + r1 * sp[q + 1][0], 0.05, y + h + r1 * sp[q + 1][1]), fr); tri(W(t, 0.1, y + h), W(t + r * sp[q][0], 0.1, y + h + r * sp[q][1]), W(t + r * sp[q + 1][0], 0.1, y + h + r * sp[q + 1][1]), kind === 0 ? sh(col, 0.9) : GLASS); }
      if (kind === 0) quad(W(t - 0.04, 0.12, y), W(t + 0.04, 0.12, y), W(t + 0.04, 0.12, y + h), W(t - 0.04, 0.12, y + h), sh(GLASS, 2.2)); }; // orta kayıt
    /** düz dam */
    const roof = (ua, ub, va, vb, y, col) => quad(P(ua, va, y), P(ub, va, y), P(ub, vb, y), P(ua, vb, y), col);
    /** revak: (u0,v0)→(u1,v1) hattında kemerler; arkası (bu,bv) yönünde dep kadar; her gözde küçük kubbe */
    const arcade = (u0, v0, u1, v1, bu, bv, dep, yLo, yG, hS, hT, nb, rDome, bigMid = false) => {
      const L = Math.hypot(u1 - u0, v1 - v0), du = (u1 - u0) / L, dv = (v1 - v0) / L, bay = L / nb, F = (t, d, y) => P(u0 + du * t + bu * d, v0 + dv * t + bv * d, y), pw = Math.min(0.34, bay * 0.07), yS = yG + hS, yT = yG + hT, marble = sh(frame, 1.02);
      for (let i = 0; i <= nb; i++) { const t = Math.max(pw, Math.min(L - pw, i * bay)); // sütun + başlık
        for (const [a, b, c, d] of [[-1, 0, 1, 0], [1, 0, 1, 1], [1, 1, -1, 1], [-1, 1, -1, 0]]) quad(F(t + a * pw, b * pw * 2, yLo), F(t + c * pw, d * pw * 2, yLo), F(t + c * pw, d * pw * 2, yS - 0.3), F(t + a * pw, b * pw * 2, yS - 0.3), sh(marble, a === c ? 0.9 : 1));
        for (const [a, b, c, d] of [[-1, 0, 1, 0], [1, 0, 1, 1], [1, 1, -1, 1], [-1, 1, -1, 0]]) quad(F(t + a * pw * 1.5, b * pw * 2.4 - pw * 0.2, yS - 0.3), F(t + c * pw * 1.5, d * pw * 2.4 - pw * 0.2, yS - 0.3), F(t + c * pw * 1.5, d * pw * 2.4 - pw * 0.2, yS), F(t + a * pw * 1.5, b * pw * 2.4 - pw * 0.2, yS), sh(marble, 0.84)); }
      for (let i = 0; i < nb; i++) { const tc = (i + 0.5) * bay, r = bay / 2 - pw * 1.1, k = Math.min(1, (hT - hS - 0.5) / (r * 1.34)), A = POINTED.map(([x, y]) => [tc + x * r, yS + y * r * k]), c = sh(stone, i % 2 ? 1.0 : 0.97);
        quad(F(i * bay, 0, yS), F(tc - r, 0, yS), F(tc - r, 0, yT), F(i * bay, 0, yT), c); quad(F(tc + r, 0, yS), F((i + 1) * bay, 0, yS), F((i + 1) * bay, 0, yT), F(tc + r, 0, yT), c);
        for (let q = 0; q + 1 < A.length; q++) { quad(F(A[q + 1][0], 0, A[q + 1][1]), F(A[q][0], 0, A[q][1]), F(A[q][0], 0, yT), F(A[q + 1][0], 0, yT), c); // kemer üstü dolgu
          quad(F(A[q][0], 0, A[q][1]), F(A[q + 1][0], 0, A[q + 1][1]), F(A[q + 1][0], pw * 2, A[q + 1][1]), F(A[q][0], pw * 2, A[q][1]), sh(stone, q % 2 ? 0.8 : 0.72)); } // kemer içi (taş–tuğla almaşık görünsün diye iki ton)
        const [dx, dz] = (() => { const p = F(tc, dep / 2, 0); return [p[0], p[2]]; })(); capDome(dx, dz, yT + 0.3, bigMid && i === (nb - 1) / 2 ? rDome * 1.25 : rDome, sh(stone, 1.02), false, 0.35); }
      quad(F(0, -0.15, yT), F(L, -0.15, yT), F(L, -0.15, yT + 0.3), F(0, -0.15, yT + 0.3), sh(stone, 1.07)); quad(F(0, -0.15, yT + 0.3), F(L, -0.15, yT + 0.3), F(L, dep, yT + 0.3), F(0, dep, yT + 0.3), sh(LEAD, 1.05)); // saçak ve kurşun dam
    };

    // ---- harim: dört cephe ----
    const h3 = g.wallH >= 11.5, tiers = g.byz ? [[2.2, 1.0, Math.min(2.6, g.wallH * 0.28), 2], [g.wallH * 0.62, 0.9, 1.3, 2]] : [[1.5, 1.25, 2.1, 0], [g.wallH * (h3 ? 0.44 : 0.56), 1.05, 1.7, 1], ...(h3 ? [[g.wallH * 0.72, 0.95, 1.25, 1]] : [])];
    facade(hd, -hw, hd, hw, 1, 0, yB, y0, yW, tiers); facade(-hd, hw, -hd, -hw, -1, 0, yB, y0, yW, tiers.slice(1));
    facade(hd, hw, -hd, hw, 0, 1, yB, y0, yW, tiers); facade(-hd, -hw, hd, -hw, 0, -1, yB, y0, yW, tiers);
    if (g.byz) for (const [a, b, c, d, nu, nv] of [[hd, -hw, hd, hw, 1, 0], [hd, hw, -hd, hw, 0, 1], [-hd, -hw, hd, -hw, 0, -1], [-hd, hw, -hd, -hw, -1, 0]]) for (let y = y0 + 1.6; y < yW - 1; y += 1.5) { const o = 0.03; quad(P(a + nu * o, b + nv * o, y), P(c + nu * o, d + nv * o, y), P(c + nu * o, d + nv * o, y + 0.22), P(a + nu * o, b + nv * o, y + 0.22), [176, 110, 84]); } // tuğla hatıllar
    roof(-hd, hd, -hw, hw, yW, sh(LEAD, 0.96));
    { // taç kapı: giriş cephesinin ortasında yüksek mermer çerçeve, sivri kemerli niş, ahşap kapı
      const W = (t, off, y) => P(-hd - off, t, y), pwid = Math.min(3.4, hw * 0.3), ph = Math.min(g.wallH * 0.62, 8.6);
      quad(W(-pwid, 0.22, y0 - 0.4), W(pwid, 0.22, y0 - 0.4), W(pwid, 0.22, y0 + ph), W(-pwid, 0.22, y0 + ph), frame);
      const r = pwid * 0.62, ya = y0 + ph - 0.7 - r * 1.34; quad(W(-r, 0.3, y0), W(r, 0.3, y0), W(r, 0.3, ya), W(-r, 0.3, ya), sh(stone, 0.8));
      for (let q = 0; q + 1 < POINTED.length; q++) tri(W(0, 0.3, ya), W(r * POINTED[q][0], 0.3, ya + r * POINTED[q][1]), W(r * POINTED[q + 1][0], 0.3, ya + r * POINTED[q + 1][1]), sh(stone, 0.8));
      const dw = r * 0.62, dh = Math.min(3.6, ya - y0 - 0.3); quad(W(-dw, 0.36, y0), W(dw, 0.36, y0), W(dw, 0.36, y0 + dh), W(-dw, 0.36, y0 + dh), DOOR); quad(W(-0.04, 0.38, y0), W(0.04, 0.38, y0), W(0.04, 0.38, y0 + dh), W(-0.04, 0.38, y0 + dh), sh(DOOR, 0.6)); }

    // ---- orta küp, ağırlık kuleleri, kasnak, ana kubbe ----
    const cubeFaces = [[1, 0], [-1, 0], [0, 1], [0, -1]], hasHalf = (a, b) => g.halves >= 4 || (g.halves === 3 ? a !== -1 /* giriş yönü dışında üç yarım kubbe */ : g.halves >= 2 && b === 0);
    for (const [a, b] of cubeFaces) { // yüz: dış normal (a, b)
      const u0 = a ? a * core : -core * (b || 1), v0 = a ? -core * a : b * core, u1 = a ? a * core : core * (b || 1), v1 = a ? core * a : b * core;
      const W = facade(u0, v0, u1, v1, a, b, yW - 0.2, yW - 1.0, yK, []);
      if (!hasHalf(a, b) && !g.byz) { // büyük kemer alınlığı: açık renk kemer kuşağı, içinde sıra sıra pencereler
        const L = 2 * core, r = core * 0.86, yS = yW + Math.max(0.6, (yK - yW) * 0.08), k = Math.min(1, (yK - yS - 0.9) / (r * 1.34)), A = POINTED.map(([x, y]) => [L / 2 + x * r, yS + y * r * k]), A2 = POINTED.map(([x, y]) => [L / 2 + x * (r - 0.55), yS + y * (r - 0.55) * k]);
        for (let q = 0; q + 1 < A.length; q++) { quad(W(A[q][0], 0.12, A[q][1]), W(A[q + 1][0], 0.12, A[q + 1][1]), W(A2[q + 1][0], 0.12, A2[q + 1][1]), W(A2[q][0], 0.12, A2[q][1]), frame); tri(W(L / 2, 0.06, yS), W(A2[q][0], 0.06, A2[q][1]), W(A2[q + 1][0], 0.06, A2[q + 1][1]), sh(stone, 0.93)); }
        const top = yS + (r - 0.55) * 1.34 * k, half = (y) => { for (let q = 0; q + 1 < A2.length; q++) if (A2[q][1] <= y && A2[q + 1][1] > y) return Math.abs(A2[q][0] + ((A2[q + 1][0] - A2[q][0]) * (y - A2[q][1])) / (A2[q + 1][1] - A2[q][1]) - L / 2); return 0; }; // kemerin o yükseklikteki yarı açıklığı
        for (const [fy, n0] of [[0.1, 5], [0.42, 3], [0.7, 1]]) { const y = yS + (top - yS) * fy, hh = Math.min(2.2, (top - yS) * 0.2), w = Math.min(1.1, ((r - 0.55) * 1.5) / n0 * 0.5), room = half(y + hh + w * 0.9) - w / 2 - 0.35; if (hh < 0.8 || room < 0) continue; const n = Math.max(1, Math.min(n0, 1 + 2 * Math.floor(room / (w + 0.5)))); for (let q = 0; q < n; q++) win(W, L / 2 + (n === 1 ? 0 : (q / (n - 1) - 0.5) * 2 * Math.min(room, ((n - 1) / 2) * w * 2.4)), y, w, hh, 1, stone); } } }
    roof(-core, core, -core, core, yK, sh(LEAD, 0.94));
    if (!g.byz) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const [x, z] = XZ(a * core, b * core), rt = Math.max(1.3, Math.min(2.4, R0 * 0.2)); tube(x, z, yW - 0.3, rt, yK + 1.4, rt, 8, sh(stone, 0.99), Math.PI / 8, 0.16); tube(x, z, yK + 1.4, rt * 1.1, yK + 1.55, rt * 1.1, 8, sh(LEAD, 0.85), Math.PI / 8, 0.05); shell(x, z, yK + 1.55, rt, rt * 0.9, 8, 3, LEAD, Math.PI / 8); alem(x, z, yK + 1.5 + rt * 0.9, 0.6); }
    { const [cx, cz] = XZ(0, 0), n = R0 > 9 ? 24 : 20, ph = Math.PI / n, dh = g.byz ? 3.6 : Math.max(2.4, g.drumH + 0.6), rd = R0 * 1.05;
      tube(cx, cz, yK - 0.2, rd, yK + dh, rd, n, sh(stone, 1.0), ph, 0.14);
      const A = circ(cx, cz, rd * Math.cos(Math.PI / n) + 0.06, n, 0), wv = Math.min(0.55, rd * 0.085); // kasnak pencereleri: her yüzde
      for (let i = 0; i < n; i++) { const [px, pz] = A[i], tx = -(pz - cz), tz = px - cx, l = Math.hypot(tx, tz) || 1, ax = (tx / l) * wv, az = (tz / l) * wv, ya = yK + dh * 0.22, yb = yK + dh * 0.7; quad([px - ax, ya, pz - az], [px + ax, ya, pz + az], [px + ax, yb, pz + az], [px - ax, yb, pz - az], GLASS); tri([px - ax, yb, pz - az], [px + ax, yb, pz + az], [px, yb + wv * 1.2, pz], GLASS); }
      for (let i = 0; i < n; i += g.byz ? 2 : 3) { const t = ph + (2 * Math.PI * (i + 0.5)) / n - ph, bx = cx + Math.cos(t) * (rd + 0.35), bz = cz + Math.sin(t) * (rd + 0.35); tube(bx, bz, yK - 0.2, 0.42, yK + dh + 0.25, 0.42, 4, sh(stone, 0.95), t, 0.2); } // payandalar
      tube(cx, cz, yK + dh, rd * 1.05, yK + dh + 0.18, rd * 1.05, n, sh(LEAD, 0.8), ph, 0.05); disc(cx, cz, yK + dh + 0.18, rd * 1.05, n, sh(LEAD, 0.9), ph);
      const dH = g.byz ? R0 * 0.62 : g.domeH; shell(cx, cz, yK + dh + 0.18, R0, dH, n, 7, LEAD, ph); alem(cx, cz, yK + dh + dH + 0.05, Math.max(1.3, Math.min(2.4, R0 * 0.2))); }
    // ---- yarım kubbeler: küpün yüzüne yaslanır; altında pencereli yarım silindir ----
    for (const [a, b] of cubeFaces) { if (!hasHalf(a, b)) continue; const room = (a ? hd : hw) - core - 0.4, rh = Math.min(R0 * 0.86, core * 0.92, room); if (rh < 2.6) continue;
      const [cx, cz] = XZ(a * core, b * core), n = 16, ang = Math.atan2(uz * a + vz * b, ux * a + vx * b), ph = ang - Math.PI / 2, yS = yW + (yK - yW) * 0.42;
      tube(cx, cz, yW - 0.2, rh * 1.03, yS, rh * 1.03, n, sh(stone, 1.0), ph, 0.12, 0, n / 2);
      for (let i = 0; i < n / 2; i++) { const t = ph + (2 * Math.PI * (i + 0.5)) / n, px = cx + Math.cos(t) * (rh * 1.03 * Math.cos(Math.PI / n) + 0.06), pz = cz + Math.sin(t) * (rh * 1.03 * Math.cos(Math.PI / n) + 0.06), ax = -Math.sin(t) * 0.42, az = Math.cos(t) * 0.42, ya = yW + (yS - yW) * 0.3, yb = yW + (yS - yW) * 0.74; if (yb - ya < 0.7) continue; quad([px - ax, ya, pz - az], [px + ax, ya, pz + az], [px + ax, yb, pz + az], [px - ax, yb, pz - az], GLASS); tri([px - ax, yb, pz - az], [px + ax, yb, pz + az], [px, yb + 0.5, pz], GLASS); }
      tube(cx, cz, yS, rh * 1.08, yS + 0.14, rh * 1.08, n, sh(LEAD, 0.82), ph, 0.05, 0, n / 2); shell(cx, cz, yS + 0.14, rh, Math.min(rh * 0.9, yK - yS - 0.4), n, 5, LEAD, ph, 0, n / 2); }
    // ---- çatı kubbeleri: yan sahın dizisi ya da köşe kubbeleri ----
    if (g.aisle) { const gap = hw - core, r = Math.min(gap / 2 - 0.7, (2 * hd) / g.aisle / 2 - 0.5); if (r > 1.6) for (const sg of [-1, 1]) for (let i = 0; i < g.aisle; i++) { const [x, z] = XZ(-hd + ((i + 0.5) * 2 * hd) / g.aisle, sg * (core + gap / 2 + 0.3)); capDome(x, z, yW + 0.25, r, sh(stone, 1.02), true); } }
    else if (!g.byz) { const r = Math.min(R0 * 0.32, (Math.min(hd, hw) - core) * 0.62); if (r > 1.3) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const [x, z] = XZ(a * (hd - r * 1.25), b * (hw - r * 1.25)); capDome(x, z, yW + 0.25, r, sh(stone, 1.02), true); } }
    // ---- Beyazıt'ın tabhane kanatları: giriş cephesinin iki yanında, uçlarında minare ----
    const wingV = g.wings ? Math.max(...g.min.map(([mx, mz]) => Math.abs((mx - g.x) * vx + (mz - g.z) * vz))) - 2.6 : 0;
    if (g.wings && wingV > hw + 6) for (const sg of [-1, 1]) { const va = sg * hw, vb = sg * wingV, ua = -hd, ub = -hd + 15, hWing = g.wallH * 0.6, t2 = [[1.5, 1.2, 1.9, 0], [hWing * 0.6, 1.0, 1.4, 1]];
      const [wa] = span(ua, ub, Math.min(va, vb), Math.max(va, vb)); facade(ua, vb, ua, va, -1, 0, wa - 1.6, y0, y0 + hWing, t2); facade(ub, va, ub, vb, 1, 0, wa - 1.6, y0, y0 + hWing, t2); facade(ub, vb, ua, vb, 0, sg, wa - 1.6, y0, y0 + hWing, t2);
      roof(ua, ub, va, vb, y0 + hWing, sh(LEAD, 0.96)); const nd = Math.max(1, Math.round(Math.abs(vb - va) / 8)); for (let i = 0; i < nd; i++) { const [x, z] = XZ((ua + ub) / 2, va + ((i + 0.5) * (vb - va)) / nd); capDome(x, z, y0 + hWing + 0.25, Math.min(3.4, Math.abs(vb - va) / nd / 2 - 0.5), sh(stone, 1.02), true); } }

    // ---- son cemaat revakı ve avlu ----
    const yCt = court ? span(-hd - court, -hd, -cw, cw) : [gA, gB], yC = Math.max(yCt[1], Math.min(y0, yCt[0] + 2.5)) + 0.05, yCB = yCt[0] - 1.6, pS = Math.min(5.6, g.wallH * 0.42), pT = pS + Math.min(3.4, g.wallH * 0.26);
    const nbP = Math.max(3, Math.round((2 * hw) / 5.4) | 1);
    if (!g.horseshoe) { arcade(-hd - pdep, hw, -hd - pdep, -hw, 1, 0, pdep, yCB, yC, pS, pT, nbP, Math.min(2.6, pdep * 0.42), true);
      facade(-hd - pdep, -hw, -hd, -hw, 0, -1, yCB, yC, yC + pT + 0.3, [[1.5, 1.1, Math.min(2.2, pS - 2), 1]], null, 9); facade(-hd, hw, -hd - pdep, hw, 0, 1, yCB, yC, yC + pT + 0.3, [[1.5, 1.1, Math.min(2.2, pS - 2), 1]], null, 9); } // revakın iki ucu kapalı
    if (g.outer) { // ikinci revak: sütunlar üstünde öne inen geniş kurşun saçak (Mihrimah Sultan, Üsküdar)
      const u1 = -hd - pdep - g.outer, vo = hw + 3.2, yA = yC + pT + 0.35, yF = yC + pS - 0.5, nb = nbP + 2, marble = sh(frame, 1.02); for (let i = 0; i <= nb; i++) { const [x, z] = XZ(u1 + 0.5, -vo + 0.5 + ((2 * vo - 1) * i) / nb); tube(x, z, yCB, 0.36, yF - 0.35, 0.3, 8, marble, 0, 0.14); tube(x, z, yF - 0.35, 0.3, yF, 0.5, 8, sh(marble, 0.86), 0, 0.1); }
      quad(P(u1 - 0.7, -vo, yF + 0.1), P(u1 - 0.7, vo, yF + 0.1), P(-hd - pdep, vo, yA), P(-hd - pdep, -vo, yA), sh(LEAD, 1.02)); quad(P(u1 - 0.7, -vo, yF - 0.25), P(u1 - 0.7, vo, yF - 0.25), P(u1 - 0.7, vo, yF + 0.1), P(u1 - 0.7, -vo, yF + 0.1), sh(stone, 0.92)); quad(P(u1 - 0.7, -vo, yF - 0.25), P(u1 - 0.7, vo, yF - 0.25), P(-hd - pdep, vo, yF - 0.25), P(-hd - pdep, -vo, yF - 0.25), sh(stone, 0.62));
      for (const sg of [-1, 1]) { quad(P(u1 - 0.7, sg * vo, yF - 0.25), P(-hd - pdep, sg * vo, yF - 0.25), P(-hd - pdep, sg * vo, yA), P(u1 - 0.7, sg * vo, yF + 0.1), sh(stone, 0.95)); quad(P(-hd - pdep, sg * hw, yA), P(-hd - pdep, sg * vo, yA), P(-hd - pdep, sg * vo, yF - 0.25), P(-hd - pdep, sg * hw, yF - 0.25), sh(stone, 0.95)); } }
    if (court && !g.horseshoe) { const cS = Math.min(4.4, pS - 0.6), cT = cS + 2.5, dep = Math.min(5, court * 0.14 + 1.2), uF = -hd - court, wallTop = yC + cT + 0.9, cell = [[1.4, 0.95, 1.5, 0]];
      const gateW = 4.6, gateTop = yC + Math.min(4.4, cS + 0.6), at = (tc) => [tc - gateW / 2, tc + gateW / 2, gateTop];
      // dış duvarlar: karşı cephe ve iki yan (ortalarında kapı)
      facade(uF, cw, uF, -cw, -1, 0, yCB, yC, wallTop, cell, at(cw)); const sideL = court - pdep;
      facade(uF, -cw, -hd - pdep, -cw, 0, -1, yCB, yC, wallTop, cell, at((sideL + dep) / 2)); facade(-hd - pdep, cw, uF, cw, 0, 1, yCB, yC, wallTop, cell, at((sideL - dep) / 2));
      if (cw > hw + 0.6) { facade(-hd - pdep, -cw, -hd - pdep, -hw, 1, 0, yCB, yC, wallTop, []); facade(-hd - pdep, hw, -hd - pdep, cw, 1, 0, yCB, yC, wallTop, []); }
      // revaklar: avluya bakar; kapıların önüne göz gelsin diye tek sayıda
      const nF = Math.max(3, Math.round((2 * cw - 2 * dep) / 4.8) | 1), nS = Math.max(3, Math.round((sideL - dep) / 4.8) | 1), rD = Math.min(2.1, dep * 0.42);
      arcade(uF + dep, -cw + dep, uF + dep, cw - dep, -1, 0, dep, yCB, yC, cS, cT, nF, rD, true);
      arcade(-hd - pdep, -cw + dep, uF + dep, -cw + dep, 0, -1, dep, yCB, yC, cS, cT, nS, rD); arcade(uF + dep, cw - dep, -hd - pdep, cw - dep, 0, 1, dep, yCB, yC, cS, cT, nS, rD);
      for (const sg of [-1, 1]) { roof(uF, uF + dep, sg * (cw - dep), sg * cw, yC + cT + 0.3, sh(LEAD, 1.05)); const [x, z] = XZ(uF + dep / 2, sg * (cw - dep / 2)); capDome(x, z, yC + cT + 0.3, rD, sh(stone, 1.02), false, 0.35); } // köşe gözleri
      // şadırvan: sekizgen havuz, sütunlar, geniş saçaklı kurşun külah
      { const [x, z] = XZ(-hd - pdep - (court - pdep - dep) / 2, 0), gy = sampleF(x, z) + 0.05, r = Math.min(3.2, court * 0.075 + 0.9); tube(x, z, gy - 1, r * 0.62, gy + 1.5, r * 0.62, 8, sh(frame, 0.98), Math.PI / 8, 0.14); disc(x, z, gy + 1.5, r * 0.62, 8, [150, 176, 190], Math.PI / 8);
        for (const [px, pz] of circ(x, z, r, 8, Math.PI / 8)) tube(px, pz, gy - 1, 0.16, gy + 3.2, 0.16, 5, frame, 0, 0.2);
        tube(x, z, gy + 3.2, r * 1.3, gy + 3.45, r * 1.3, 8, sh(stone, 1.04), Math.PI / 8, 0.1); tube(x, z, gy + 3.45, r * 1.38, gy + 3.45 + r * 0.55, 0.05, 8, LEAD, Math.PI / 8, 0.2); disc(x, z, gy + 3.2, r * 1.3, 8, sh(stone, 0.8), Math.PI / 8); alem(x, z, gy + 3.4 + r * 0.55, 0.6); } }
    if (g.horseshoe) { // Nuruosmaniye: yarım çokgen (at nalı) avlu; revak içe bakar, dışta pencereli duvar
      const Rc = hw * 0.92, n = 7, dep = 4.2, cS = 4.2, cT = 6.6, wallTop = yC + cT + 0.9, pt = (i, r) => { const t = Math.PI / 2 + (Math.PI * i) / n; return [-hd + Math.cos(t) * 0 - Math.sin(t - Math.PI / 2) * r * 1.15, Math.cos(t - Math.PI / 2) * r]; };
      for (let i = 0; i < n; i++) { const [ua, va] = pt(i, Rc), [ub, vb] = pt(i + 1, Rc), [ia, ja] = pt(i, Rc - dep), [ib, jb] = pt(i + 1, Rc - dep), L = Math.hypot(ub - ua, vb - va), nu = (vb - va) / L, nv = -(ub - ua) / L, mu = (ua + ub) / 2, mv = (va + vb) / 2, out = nu * (mu + hd) + nv * mv > 0 ? 1 : -1;
        const [ca, cb] = span(Math.min(ua, ub), Math.max(ua, ub), Math.min(va, vb), Math.max(va, vb)); void cb;
        facade(ua, va, ub, vb, nu * out, nv * out, ca - 1.6, yC, wallTop, [[1.4, 1.0, 1.6, 2]], i === (n - 1) / 2 ? [L / 2 - 1.9, L / 2 + 1.9, yC + 4.4] : null, 3.2);
        arcade(ia, ja, ib, jb, nu * out, nv * out, dep, ca - 1.6, yC, cS, cT, 2, 1.7); } }

    // ---- minareler: harim–avlu köşesindeyse köşeye oturtulur ----
    for (const [mx, mz, mh] of g.min) { const du = (mx - g.x) * ux + (mz - g.z) * uz, dv = (mx - g.x) * vx + (mz - g.z) * vz; let x = mx, z = mz; const rm = Math.max(1.25, Math.min(1.9, mh * 0.033));
      if (Math.abs(du + hd) < 5 && Math.abs(Math.abs(dv) - hw) < 5) [x, z] = XZ(-hd - (court || g.horseshoe ? -0.2 : 0.4), Math.sign(dv) * (hw + rm * 0.75));
      const gm = sampleF(x, z); minaret(x, z, gm - 1.8, Math.max(gm, y0 - 0.5), g.byz ? Math.max(mh, g.coreH * 1.9) : mh, rm, sh(stone, 0.99)); }

    // ---- eski parçaları çıkarmak ve içindeki sıradan binaları ayıklamak için bölgeler ----
    const uMin = -hd - (g.horseshoe ? hw * 1.1 : court ? court : pdep) - 2.5, vMax = Math.max(hw, cw, g0.courtW / 2) + 2.5, u0lim = -hd - Math.max(g0.court, g0.clear || 0, court, pdep) - 2.5;
    const ring = [XZ(Math.min(uMin, u0lim), -vMax), XZ(hd + 2.5, -vMax), XZ(hd + 2.5, vMax), XZ(Math.min(uMin, u0lim), vMax)].flat();
    const zone = { ring, pts: g.min.map(([mx, mz]) => [mx, mz, 5]), extra: [], c: XZ((Math.min(uMin, u0lim) + hd) / 2, 0), rad: Math.hypot((hd - Math.min(uMin, u0lim)) / 2 + 3, vMax + 3) + (g.wings ? 30 : 8) };
    if (g.wings && wingV > hw) zone.extra.push([XZ(-hd - 3, -wingV - 5), XZ(-hd + 18, -wingV - 5), XZ(-hd + 18, wingV + 5), XZ(-hd - 3, wingV + 5)].flat());
    zones.push(zone); names.push([g.n, Math.round(g.x), Math.round(g.z)]); nTri += (V.length - v0) / 3;
    // yeni taban alanı: içindeki sıradan binalar çizilmez
    const vF = Math.max(hw, cw) + 1; rings.push([XZ(uMin + 1.5, -vF), XZ(hd + 1, -vF), XZ(hd + 1, vF), XZ(uMin + 1.5, vF)].flat(), ...zone.extra);
  }

  // ---- Taksim Cumhuriyet Anıtı (1928): yuvarlak basamaklı kaide, pembe–yeşil mermer kemerli gövde, iki yüzünde bronz figür grupları ----
  if (taksim) { const { x, z } = taksim, gy = sampleF(x, z); useTile(x, z); const v0 = V.length;
    const PINK = [206, 168, 150], GREEN = [150, 164, 150], BRONZE = [74, 62, 44], B = (hx, hz, ya, yb, col, cap = true, ox = 0, oz = 0) => { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + ox + a * hx, z + oz + b * hz]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad([c[i][0], ya, c[i][1]], [c[j][0], ya, c[j][1]], [c[j][0], yb, c[j][1]], [c[i][0], yb, c[i][1]], sh(col, i % 2 ? 0.92 : 1.02)); } if (cap) quad([c[0][0], yb, c[0][1]], [c[1][0], yb, c[1][1]], [c[2][0], yb, c[2][1]], [c[3][0], yb, c[3][1]], sh(col, 1.06)); };
    for (const [r, h0, h1] of [[5.6, -0.8, 0.3], [4.8, 0.3, 0.6], [4.0, 0.6, 0.9]]) { tube(x, z, gy + h0, r, gy + h1, r, 20, [208, 202, 188], 0, 0.08); disc(x, z, gy + h1, r, 20, [220, 214, 200]); }
    B(2.75, 2.2, gy + 0.9, gy + 2.3, GREEN); B(2.25, 1.6, gy + 2.3, gy + 8.6, PINK); B(2.5, 1.85, gy + 8.6, gy + 9.1, [222, 214, 200]); B(1.9, 1.3, gy + 9.1, gy + 9.9, PINK); B(1.2, 0.8, gy + 9.9, gy + 10.6, [222, 214, 200]); tube(x, z, gy + 10.6, 0.5, gy + 11.4, 0.12, 6, GREEN, 0, 0.1);
    for (const sg of [-1, 1]) { // uzun yüzlerde kemerli niş ve figür grubu
      const zf = z + sg * 1.62, A = ROUND.map(([a, b]) => [x + a * 1.45, gy + 6.2 + b * 1.45]); quad([x - 1.45, gy + 2.5, zf], [x + 1.45, gy + 2.5, zf], [x + 1.45, gy + 6.2, zf], [x - 1.45, gy + 6.2, zf], sh(PINK, 0.62));
      for (let q = 0; q + 1 < A.length; q++) tri([x, gy + 6.2, zf], [A[q][0], A[q][1], zf], [A[q + 1][0], A[q + 1][1], zf], sh(PINK, 0.62));
      for (const [ox, hh, s] of [[0, 2.45, 1.1], [-0.85, 2.15, 1], [0.85, 2.15, 1], [-1.55, 1.9, 0.9], [1.55, 1.9, 0.9]]) { const fx = x + ox, fz = z + sg * (1.95 + (ox === 0 ? 0.25 : 0)); tube(fx, fz, gy + 2.3, 0.3 * s, gy + 2.3 + hh * 0.8, 0.22 * s, 6, BRONZE, 0.3, 0.3); tube(fx, fz, gy + 2.3 + hh * 0.8, 0.2 * s, gy + 2.3 + hh, 0.14 * s, 6, sh(BRONZE, 1.15), 0.3, 0.3); disc(fx, fz, gy + 2.3 + hh, 0.14 * s, 6, sh(BRONZE, 1.2)); } }
    for (const sg of [-1, 1]) { // kısa yüzlerde madalyon ve bayrak taşıyan asker
      const xf = x + sg * 2.27; for (let q = 0; q < 10; q++) { const t0 = (2 * Math.PI * q) / 10, t1 = (2 * Math.PI * (q + 1)) / 10; tri([xf, gy + 6.4, z], [xf, gy + 6.4 + Math.sin(t0) * 0.75, z + Math.cos(t0) * 0.75], [xf, gy + 6.4 + Math.sin(t1) * 0.75, z + Math.cos(t1) * 0.75], BRONZE); }
      const fx = x + sg * 2.5; tube(fx, z, gy + 2.3, 0.28, gy + 4.1, 0.2, 6, BRONZE, 0.3, 0.3); tube(fx, z, gy + 4.1, 0.19, gy + 4.5, 0.13, 6, sh(BRONZE, 1.15), 0.3, 0.3); tube(fx, z + 0.3, gy + 2.3, 0.04, gy + 6.3, 0.04, 4, sh(BRONZE, 0.8), 0, 0); quad([fx, gy + 5.2, z + 0.34], [fx, gy + 5.2, z + 1.3], [fx, gy + 6.2, z + 1.2], [fx, gy + 6.2, z + 0.34], sh(BRONZE, 1.1)); }
    names.push(['Taksim Cumhuriyet Anıtı', Math.round(x), Math.round(z)]); nTri += (V.length - v0) / 3; }

  // ---- Dolmabahçe Sarayı, Muayede Salonu kubbesi: haritada üst üste dört silindirdi (basamaklı); sekizgen pencereli kasnak + kurşun kubbe olur ----
  let domeCut = 0;
  if (palaceDome && palaceDome.length) { const q = palaceDome[0], gy = sampleF(q.x, q.z), yR = gy + q.y0 - 0.2, r = q.r * 0.92; useTile(q.x, q.z); const v0 = V.length;
    for (const T of LMSRC) { if (T.nocut || T.worship || Math.hypot(T.t[2] - q.x, T.t[3] - q.z) > 2600) continue; const keep = [];
      for (let k = 0; k < T.ni; k += 3) { const A = T.P(T.idx[k]), B = T.P(T.idx[k + 1]), C = T.P(T.idx[k + 2]), x = (A[0] + B[0] + C[0]) / 3, y = (A[1] + B[1] + C[1]) / 3, z = (A[2] + B[2] + C[2]) / 3; if (Math.hypot(x - q.x, z - q.z) < q.r + 1.5 && y > yR + 0.6) domeCut++; else keep.push(T.idx[k], T.idx[k + 1], T.idx[k + 2]); }
      if (keep.length !== T.ni) { T.idx = Uint32Array.from(keep); T.ni = keep.length; } }
    const st = [236, 230, 216], n = 16, ph = Math.PI / n, dh = 3.4; tube(q.x, q.z, yR, r * 1.08, yR + dh, r * 1.08, n, st, ph, 0.14);
    { const A = circ(q.x, q.z, r * 1.08 * Math.cos(Math.PI / n) + 0.06, n, 0); for (let i = 0; i < n; i++) { const [px, pz] = A[i], tx = -(pz - q.z), tz = px - q.x, l = Math.hypot(tx, tz) || 1, ax = (tx / l) * 0.6, az = (tz / l) * 0.6; quad([px - ax, yR + 0.7, pz - az], [px + ax, yR + 0.7, pz + az], [px + ax, yR + 2.3, pz + az], [px - ax, yR + 2.3, pz - az], GLASS); for (let k = 0; k + 1 < ROUND.length; k++) tri([px, yR + 2.3, pz], [px + ax * ROUND[k][0], yR + 2.3 + 0.6 * ROUND[k][1], pz + az * ROUND[k][0]], [px + ax * ROUND[k + 1][0], yR + 2.3 + 0.6 * ROUND[k + 1][1], pz + az * ROUND[k + 1][0]], GLASS); } }
    tube(q.x, q.z, yR + dh, r * 1.14, yR + dh + 0.25, r * 1.14, n, sh(st, 1.04), ph, 0.05); disc(q.x, q.z, yR + dh + 0.25, r * 1.14, n, sh(LEAD, 0.9), ph); shell(q.x, q.z, yR + dh + 0.25, r, r * 0.6, n, 6, LEAD, ph);
    tube(q.x, q.z, yR + dh + r * 0.6, 1.1, yR + dh + r * 0.6 + 1.6, 1.0, 8, sh(st, 0.98), 0, 0.1); shell(q.x, q.z, yR + dh + r * 0.6 + 1.6, 1.15, 1.0, 8, 3, LEAD); alem(q.x, q.z, yR + dh + r * 0.6 + 2.5, 1.2); nTri += (V.length - v0) / 3; }

  // ---- kendi planıyla kurulan yapılar (ör. tools/ortakoy.mjs): aynı çizim araçlarını kullanır, bölge ve taban alanını kendisi ekler ----
  for (const fn of custom) nTri += fn({ useTile, tri, quad, tube, disc, shell, capDome, minaret, alem, circ, sh, sampleF, zones, rings, names, ROUND, count: () => (V ? V.length / 3 : 0) }) || 0;

  // ---- haritadaki eski parçalar: bölgenin içinde kalan bağlı parçalar çıkarılır ----
  const pip = (r, x, z) => { let c = false; for (let a = 0, b = r.length - 2; a < r.length; b = a, a += 2) if ((r[a + 1] > z) !== (r[b + 1] > z) && x < (r[b] - r[a]) * (z - r[a + 1]) / (r[b + 1] - r[a + 1]) + r[a]) c = !c; return c; };
  const inZone = (x, z) => zones.some((Z) => pip(Z.ring, x, z) || Z.extra.some((e) => pip(e, x, z)) || Z.pts.some(([px, pz, r]) => Math.hypot(px - x, pz - z) < r));
  let removed = 0; const left = [];
  if (zones.length) for (const T of LMSRC) { if (T.nocut || T.worship) continue; const nv = T.pos.length / 3; if (!nv) continue;
    // önce bölgeye yakın üçgen var mı (hızlı eleme)
    if (!zones.some((Z) => Math.hypot(T.t[2] - Z.c[0], T.t[3] - Z.c[1]) < 2600)) continue;
    const hot = []; for (let k = 0; k < T.ni; k += 3) { const A = T.P(T.idx[k]); if (zones.some((Z) => Math.abs(A[0] - Z.c[0]) < Z.rad && Math.abs(A[2] - Z.c[1]) < Z.rad)) hot.push(k); }
    if (!hot.length) continue;
    const w = new Map(), par = []; const find = (i) => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; }, idOf = (vi) => { const k = T.pos[3 * vi] + T.pos[3 * vi + 1] * 65536 + T.pos[3 * vi + 2] * 4294967296; let id = w.get(k); if (id === undefined) { id = par.length; par.push(id); w.set(k, id); } return id; };
    for (const k of hot) { const a = find(idOf(T.idx[k])), b = find(idOf(T.idx[k + 1])); if (a !== b) par[a] = b; const c = find(idOf(T.idx[k + 2])), b2 = find(b); if (c !== b2) par[c] = b2; }
    const comp = new Map(); for (const k of hot) { const rt = find(idOf(T.idx[k])); let C = comp.get(rt); if (!C) comp.set(rt, (C = { tris: [], x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9, y0: 1e9, y1: -1e9 })); C.tris.push(k); for (let q = 0; q < 3; q++) { const p = T.P(T.idx[k + q]); C.x0 = Math.min(C.x0, p[0]); C.x1 = Math.max(C.x1, p[0]); C.z0 = Math.min(C.z0, p[2]); C.z1 = Math.max(C.z1, p[2]); C.y0 = Math.min(C.y0, p[1]); C.y1 = Math.max(C.y1, p[1]); } }
    const kill = new Set(); for (const C of comp.values()) { const cx = (C.x0 + C.x1) / 2, cz = (C.z0 + C.z1) / 2; if (inZone(cx, cz)) { for (const k of C.tris) kill.add(k); removed += C.tris.length; } else if (zones.some((Z) => pip(Z.ring, C.x0, C.z0) || pip(Z.ring, C.x1, C.z1) || pip(Z.ring, C.x0, C.z1) || pip(Z.ring, C.x1, C.z0))) left.push([Math.round(cx), Math.round(cz), C.tris.length, Math.round(C.x1 - C.x0), Math.round(C.z1 - C.z0), Math.round(C.y1 - C.y0)]); }
    if (kill.size) { const keep = []; for (let k = 0; k < T.ni; k += 3) if (!kill.has(k)) keep.push(T.idx[k], T.idx[k + 1], T.idx[k + 2]); T.idx = Uint32Array.from(keep); T.ni = keep.length; } }
  // yeni karolar (1 km): cami karoları 500+, bunlar 700+
  for (const [k, { V: VV, K: KK }] of tiles) { const [i, j] = k.split(',').map(Number), n = VV.length, col = new Uint8Array(n * 3); for (let q = 0; q < n; q++) { col[3 * q] = KK[q][0]; col[3 * q + 1] = KK[q][1]; col[3 * q + 2] = KK[q][2]; }
    const idx = new Uint32Array(n); for (let q = 0; q < n; q++) idx[q] = q;
    LMSRC.push({ t: [700 + i, 700 + j, i * 1000 + 500, j * 1000 + 500, n], ox: i * 1000 - 200, oz: j * 1000 - 200, pos: { length: n * 3 }, col, idx, ni: n, P: (q) => VV[q], worship: true }); }
  log(`büyük camiler: ${names.length - (taksim ? 1 : 0)} cami klasik şemayla yeniden kuruldu${taksim ? ', Taksim Cumhuriyet Anıtı eklendi' : ''} (${nTri} üçgen); haritadaki ${removed} eski üçgen çıkarıldı${domeCut ? `; Dolmabahçe'nin basamaklı kubbesi (${domeCut} üçgen) gerçek kubbeyle değişti` : ''}`);
  if (left.length) log(`  bölgeye taşan ama dokunulmayan parçalar [x, z, üçgen, en, boy, yükseklik]: ${JSON.stringify(left.slice(0, 30))}`);
  return { rings, names };
}
