// Selimiye Kışlası — elle modellenmiş (ölçüler: 267 x 200 m'lik dikdörtgen avlulu kışla; yön ve yer OSM yol ağından).
// Yerel eksen: u = uzun kenar boyunca (doğu-güneydoğu), v = denize doğru (güney-güneybatı), y = avlu zemininden yukarı.
// Gövde: üç katlı dört kanat (pencere sıraları, kat silmeleri, kiremit çatı, bacalar), dört köşede yedi katlı kuleler
// (kademeli üst kat + sivri külah), deniz cephesinde alınlıklı anıtsal kapı, diğer üç cephede küçük kapı çıkmaları.
// Araziyi buna göre düzleyen araç: istanbul3d-v2-src/tools/selimiye_patch.py (ölçüler iki dosyada aynı olmalı).
export const SELIM = { ox: 3092.0, oz: 1687.3, ux: 0.87036, uz: 0.49242, y0: 36.0, L2: 133.5, W2: 94, t: 21 };
export const selimW = (u, v) => [SELIM.ox + SELIM.ux * u - SELIM.uz * v, SELIM.oz + SELIM.uz * u + SELIM.ux * v];

export function buildSelimiye(THREE) {
  const pos = [], col = [], F = SELIM, { L2, W2, t } = SELIM;
  const lin = (v) => Math.pow(v / 255, 2.2), K = (r, g, b, f = 1) => [lin(r) * f, lin(g) * f, lin(b) * f];
  const C = { WALL: K(246, 231, 186, 1.18), WALL2: K(240, 222, 174, 1.12), TRIM: K(250, 247, 238, 1.22), PLINTH: K(208, 198, 180), GLASS: K(52, 64, 82), DOOR: K(84, 60, 46),
    TILE: K(198, 92, 58), TILE2: K(184, 80, 52), LEAD: K(150, 160, 172), GOLD: K(214, 176, 84), CAP: K(120, 112, 104) };
  const put = (p, k) => { pos.push(F.ox + F.ux * p[0] - F.uz * p[2], F.y0 + p[1], F.oz + F.uz * p[0] + F.ux * p[2]); col.push(k[0], k[1], k[2]); };
  // üçgen: n (dışa bakan yön ipucu) verilirse sarım ona göre çevrilir; alansız üçgen atlanır
  const tri = (a, b, c, k, n) => {
    const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2], nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2;
    if (nx * nx + ny * ny + nz * nz < 1e-10) return;
    if (n && nx * n[0] + ny * n[1] + nz * n[2] < 0) { const s = b; b = c; c = s; }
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
  const pyr = (uc, vc, r, y, rise, k) => { const A = [uc, y + rise, vc], P = [[uc - r, y, vc - r], [uc + r, y, vc - r], [uc + r, y, vc + r], [uc - r, y, vc + r]], N = [[0, 1, -1], [1, 1, 0], [0, 1, 1], [-1, 1, 0]];
    for (let i = 0; i < 4; i++) tri(P[i], P[(i + 1) % 4], A, k, N[i]); };
  // ---- duvar düzlemi: f = {o: başlangıç [u,v], d: duvar boyunca, n: dışarı}; s: duvar boyunca, tt: dışarı ----
  const FP = (f, s, y, tt = 0) => [f.o[0] + f.d[0] * s + f.n[0] * tt, y, f.o[1] + f.d[1] * s + f.n[1] * tt];
  const FN = (f) => [f.n[0], 0, f.n[1]];
  const wq = (f, s0, s1, y0, y1, tt, k) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) quad(FP(f, s0, y0, tt), FP(f, s1, y0, tt), FP(f, s1, y1, tt), FP(f, s0, y1, tt), k, FN(f)); };
  // duvardan taşan şerit (silme, korniş, pilastr): ön + üst + alt + iki yan
  const band = (f, s0, s1, y0, y1, tt, k) => {
    wq(f, s0, s1, y0, y1, tt, k);
    quad(FP(f, s0, y1, 0), FP(f, s1, y1, 0), FP(f, s1, y1, tt), FP(f, s0, y1, tt), k, [0, 1, 0]);
    quad(FP(f, s0, y0, 0), FP(f, s1, y0, 0), FP(f, s1, y0, tt), FP(f, s0, y0, tt), k, [0, -1, 0]);
    quad(FP(f, s0, y0, 0), FP(f, s0, y0, tt), FP(f, s0, y1, tt), FP(f, s0, y1, 0), k, [-f.d[0], 0, -f.d[1]]);
    quad(FP(f, s1, y0, 0), FP(f, s1, y0, tt), FP(f, s1, y1, tt), FP(f, s1, y1, 0), k, [f.d[0], 0, f.d[1]]);
  };
  // pencereli duvar: pencereler duvarla aynı düzlemde (ek derinlik yok, uzaktan titreşmez). rows: [[denizlik, üst]], sp: aks aralığı, ww: pencere genişliği
  const winWall = (f, s0, s1, yb, yt, rows, sp, ww, kw = C.WALL, tt = 0) => {
    const L = s1 - s0, n = Math.max(1, Math.round(L / sp)), bw = L / n; let y = yb;
    for (const [a, b] of rows) {
      wq(f, s0, s1, y, a, tt, kw); let prev = s0;
      for (let i = 0; i < n; i++) { const wl = s0 + (i + 0.5) * bw - ww / 2; wq(f, prev, wl, a, b, tt, kw); wq(f, wl, wl + ww, a, b, tt, C.GLASS); prev = wl + ww; }
      wq(f, prev, s1, a, b, tt, kw); y = b;
    }
    wq(f, s0, s1, y, yt, tt, kw);
  };
  // kapı: beyaz söve + koyu kanat (duvardan 0,35 m önde)
  const portal = (f, sc, w, h) => {
    band(f, sc - w / 2 - 0.7, sc - w / 2, 0, h + 0.7, 0.35, C.TRIM); band(f, sc + w / 2, sc + w / 2 + 0.7, 0, h + 0.7, 0.35, C.TRIM); band(f, sc - w / 2, sc + w / 2, h, h + 0.7, 0.35, C.TRIM);
    wq(f, sc - w / 2, sc + w / 2, 0, h, 0.2, C.DOOR);
  };

  const HE = 17.4, BASE = -9, RR = 5.0, YR = HE + 0.5;         // saçak, duvarın zemin altına inen payı, çatı yüksekliği, çatı tabanı
  const ROWS = [[1.9, 4.7], [7.4, 10.6], [13.0, 15.8]], SP = 3.7, WW = 1.5;
  const TW = 6.5, TC = 4.5, IN = TC + TW;                      // kule yarı genişliği, kule merkezinin köşeden içeri payı, kanat cephesinin kuleden sonra başladığı yer

  // ---- kanat cepheleri: dış (kuleler arası) ve iç (avlu) ----
  const outer = [{ o: [-(L2 - IN), W2], d: [1, 0], n: [0, 1], L: 2 * (L2 - IN) }, { o: [L2 - IN, -W2], d: [-1, 0], n: [0, -1], L: 2 * (L2 - IN) },
    { o: [L2, W2 - IN], d: [0, -1], n: [1, 0], L: 2 * (W2 - IN) }, { o: [-L2, -(W2 - IN)], d: [0, 1], n: [-1, 0], L: 2 * (W2 - IN) }];
  const inner = [{ o: [L2 - t, W2 - t], d: [-1, 0], n: [0, -1], L: 2 * (L2 - t) }, { o: [-(L2 - t), -(W2 - t)], d: [1, 0], n: [0, 1], L: 2 * (L2 - t) },
    { o: [L2 - t, -(W2 - t)], d: [0, 1], n: [-1, 0], L: 2 * (W2 - t) }, { o: [-(L2 - t), W2 - t], d: [0, -1], n: [1, 0], L: 2 * (W2 - t) }];
  const wingFace = (f, isOuter) => {
    wq(f, 0, f.L, isOuter ? BASE : -1.5, 1.0, 0, C.PLINTH);
    winWall(f, 0, f.L, 1.0, HE, ROWS, SP, WW, isOuter ? C.WALL : C.WALL2);
    band(f, 0, f.L, 1.0, 1.35, 0.22, C.TRIM); band(f, 0, f.L, 6.6, 6.95, 0.22, C.TRIM); band(f, 0, f.L, 12.2, 12.55, 0.22, C.TRIM);
    band(f, 0, f.L, HE - 0.3, YR, 0.55, C.TRIM);                                      // saçak kornişi
  };
  outer.forEach((f) => wingFace(f, true)); inner.forEach((f) => wingFace(f, false));

  // ---- çatı: dört kanadı dolanan kiremit halka (dışta sırt, içte dere köşeleri) ----
  {
    const eo = [L2 + 0.7, W2 + 0.7], rg = [L2 - t / 2, W2 - t / 2], ei = [L2 - t - 0.7, W2 - t - 0.7], y0 = YR, y1 = YR + RR;
    const ring = (a, ya, b, yb, k, up) => {
      quad([-a[0], ya, a[1]], [a[0], ya, a[1]], [b[0], yb, b[1]], [-b[0], yb, b[1]], k, [0, 1, up]);         // deniz kanadı
      quad([-a[0], ya, -a[1]], [a[0], ya, -a[1]], [b[0], yb, -b[1]], [-b[0], yb, -b[1]], k, [0, 1, -up]);    // kara kanadı
      quad([a[0], ya, -a[1]], [a[0], ya, a[1]], [b[0], yb, b[1]], [b[0], yb, -b[1]], k, [up, 1, 0]);
      quad([-a[0], ya, -a[1]], [-a[0], ya, a[1]], [-b[0], yb, b[1]], [-b[0], yb, -b[1]], k, [-up, 1, 0]);
    };
    ring(eo, y0, rg, y1, C.TILE, 1); ring(ei, y0, rg, y1, C.TILE2, -1);
    // bacalar: sırt boyunca
    const chim = (u, v) => { box(u - 0.6, u + 0.6, y1 - 1.0, y1 + 1.5, v - 0.6, v + 0.6, C.TRIM); box(u - 0.75, u + 0.75, y1 + 1.5, y1 + 1.8, v - 0.75, v + 0.75, C.CAP, ''); };
    for (let u = -L2 + 34; u <= L2 - 34 + 0.1; u += (2 * L2 - 68) / 9) { chim(u, rg[1]); chim(u, -rg[1]); }
    for (let v = -W2 + 32; v <= W2 - 32 + 0.1; v += (2 * W2 - 64) / 6) { chim(rg[0], v); chim(-rg[0], v); }
  }

  // ---- köşe kuleleri: yedi katlı gövde, kademeli üst kat, fener, sivri külah ----
  const sq = (uc, vc, r) => [{ o: [uc - r, vc + r], d: [1, 0], n: [0, 1] }, { o: [uc + r, vc - r], d: [-1, 0], n: [0, -1] }, { o: [uc + r, vc + r], d: [0, -1], n: [1, 0] }, { o: [uc - r, vc - r], d: [0, 1], n: [-1, 0] }];
  for (const su of [-1, 1]) for (const sv of [-1, 1]) {
    const uc = su * (L2 - TC), vc = sv * (W2 - TC), TH = 31.0, rows = [];
    for (let k = 0; k < 7; k++) rows.push([1.9 + k * 4.25, 4.3 + k * 4.25]);
    for (const f of sq(uc, vc, TW)) {
      wq(f, 0, 2 * TW, BASE, 1.0, 0, C.PLINTH); winWall(f, 1.1, 2 * TW - 1.1, 1.0, TH, rows, 3.6, 1.35);
      wq(f, 0, 1.1, 1.0, TH, 0, C.TRIM); wq(f, 2 * TW - 1.1, 2 * TW, 1.0, TH, 0, C.TRIM);                 // köşe taşları (beyaz)
      band(f, 0, 2 * TW, HE - 0.3, YR, 0.4, C.TRIM); band(f, 0, 2 * TW, TH - 0.2, TH + 0.8, 0.7, C.TRIM);
    }
    box(uc - TW - 0.7, uc + TW + 0.7, TH + 0.8, TH + 0.81, vc - TW - 0.7, vc + TW + 0.7, C.LEAD, 'bnswe');
    const r2 = 4.6, y2 = TH + 0.8, h2 = 7.0;
    for (const f of sq(uc, vc, r2)) { winWall(f, 0.8, 2 * r2 - 0.8, y2, y2 + h2, [[y2 + 1.6, y2 + 5.2]], 3.7, 1.3); wq(f, 0, 0.8, y2, y2 + h2, 0, C.TRIM); wq(f, 2 * r2 - 0.8, 2 * r2, y2, y2 + h2, 0, C.TRIM); band(f, 0, 2 * r2, y2 + h2 - 0.2, y2 + h2 + 0.7, 0.8, C.TRIM); }
    box(uc - r2 - 0.8, uc + r2 + 0.8, y2 + h2 + 0.7, y2 + h2 + 0.71, vc - r2 - 0.8, vc + r2 + 0.8, C.LEAD, 'bnswe');
    const r3 = 2.9, y3 = y2 + h2 + 0.7, h3 = 4.4;
    for (const f of sq(uc, vc, r3)) { winWall(f, 0, 2 * r3, y3, y3 + h3, [[y3 + 1.0, y3 + 3.5]], 5.8, 1.5); band(f, 0, 2 * r3, y3 + h3 - 0.1, y3 + h3 + 0.4, 0.45, C.TRIM); }
    pyr(uc, vc, r3 + 0.45, y3 + h3 + 0.4, 15.5, C.LEAD);
    box(uc - 0.16, uc + 0.16, y3 + h3 + 15.2, y3 + h3 + 18.2, vc - 0.16, vc + 0.16, C.GOLD);
  }

  // ---- kapı çıkmaları: f kanadın dış cephesi, sc cephe ortası, hw yarı genişlik, pr çıkma, HG saçak, big: deniz cephesindeki anıtsal kapı ----
  const gate = (f, sc, hw, pr, HG, big) => {
    const g = { o: FP(f, sc - hw, 0, pr).filter((_, i) => i !== 1), d: f.d, n: f.n }, L = 2 * hw, rise = big ? 5.6 : 3.6, yE = HG + 0.6;
    const rows = big ? [...ROWS, [HE + 1.6, HG - 1.3]] : ROWS, cw = big ? 9 : 7;           // orta aks genişliği
    wq(g, 0, L, BASE, 1.0, 0, C.PLINTH);
    winWall(g, 0.9, hw - cw / 2, 1.0, HG, rows, 3.3, 1.4); winWall(g, hw + cw / 2, L - 0.9, 1.0, HG, rows, 3.3, 1.4);
    // orta aks: büyük kapı, üstünde yüksek pencere
    const dw = big ? 5.2 : 3.8, dh = big ? 8.6 : 6.2, c0 = hw - cw / 2, c1 = hw + cw / 2;
    wq(g, c0, hw - dw / 2, 1.0, HG, 0, C.WALL); wq(g, hw + dw / 2, c1, 1.0, HG, 0, C.WALL); wq(g, hw - dw / 2, hw + dw / 2, 1.0, dh, 0, C.DOOR);
    wq(g, hw - dw / 2, hw + dw / 2, dh, dh + 1.6, 0, C.WALL); wq(g, hw - dw / 2, hw + dw / 2, dh + 1.6, big ? 15.8 : 13.6, 0, C.GLASS); wq(g, hw - dw / 2, hw + dw / 2, big ? 15.8 : 13.6, HG, 0, C.WALL);
    band(g, hw - dw / 2 - 0.5, hw + dw / 2 + 0.5, dh, dh + 0.5, 0.3, C.TRIM);
    // pilastrlar ve kornişler
    for (const s of [0, c0 - 0.9, c1, L - 0.9]) band(g, s, s + 0.9, 1.0, HG, 0.4, C.TRIM);
    band(g, 0, L, 1.0, 1.35, 0.22, C.TRIM); band(g, 0, L, HG - 0.3, yE, 0.6, C.TRIM);
    // yan yüzler: çıkma kısmı zeminden, kanadın üstünde kalan kısmı saçaktan başlar
    for (const sd of [-1, 1]) {
      const sf = { o: [f.o[0] + f.d[0] * (sc + sd * hw) + f.n[0] * pr, f.o[1] + f.d[1] * (sc + sd * hw) + f.n[1] * pr], d: [-f.n[0], -f.n[1]], n: [sd * f.d[0], sd * f.d[1]] };
      wq(sf, 0, pr, BASE, 1.0, 0, C.PLINTH); wq(sf, 0, pr, 1.0, HG, 0, C.WALL); wq(sf, pr, pr + t / 2, HE, HG, 0, C.WALL);
      band(sf, 0, pr + t / 2, HG - 0.3, yE, 0.6, C.TRIM);
    }
    // beşik çatı (sırt cepheye dik) + alınlık
    const P = (s, y, tt) => FP(f, sc + s, y, tt), e = hw + 0.7, back = -t / 2, front = pr + 0.7, nL = [-f.d[0], 1, -f.d[1]], nR = [f.d[0], 1, f.d[1]];
    quad(P(-e, yE, front), P(0, yE + rise, front), P(0, yE + rise, back), P(-e, yE, back), C.TILE, nL);
    quad(P(e, yE, front), P(0, yE + rise, front), P(0, yE + rise, back), P(e, yE, back), C.TILE, nR);
    tri(P(-hw, yE, pr), P(hw, yE, pr), P(0, yE + rise * hw / e, pr), C.TRIM, FN(f));
    tri(P(-hw + 2.2, yE + 0.55, pr + 0.12), P(hw - 2.2, yE + 0.55, pr + 0.12), P(0, yE + rise * hw / e - 1.0, pr + 0.12), C.WALL, FN(f));
    tri(P(-hw, yE, back), P(hw, yE, back), P(0, yE + rise * hw / e, back), C.WALL, [-f.n[0], 0, -f.n[1]]);
    quad(P(-hw, HE, back), P(hw, HE, back), P(hw, yE, back), P(-hw, yE, back), C.WALL, [-f.n[0], 0, -f.n[1]]);
  };
  gate(outer[0], outer[0].L / 2, 17, 6, 22.6, true);            // deniz cephesi: anıtsal kapı
  gate(outer[1], outer[1].L / 2, 11, 3.5, 19.4, false);         // kara (kuzey) cephesi
  gate(outer[2], outer[2].L / 2, 9, 3, 19.0, false); gate(outer[3], outer[3].L / 2, 9, 3, 19.0, false);
  // avlu tarafındaki kapılar (geçitlerin iç ağzı) ve kuzey kanadındaki doğu geçidi
  portal(inner[0], inner[0].L / 2, 5.2, 7.4); portal(inner[1], inner[1].L / 2, 3.8, 6.0); portal(inner[2], inner[2].L / 2, 3.8, 6.0); portal(inner[3], inner[3].L / 2, 3.8, 6.0);
  portal(outer[1], outer[1].L / 2 - 92, 4.2, 6.0); portal(inner[1], inner[1].L / 2 + 92, 4.2, 6.0);

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3));
  g.computeBoundingSphere();
  return g;
}
