// Ihlamur Kasrı — elle modellenmiş iki köşk + havuz, ve güneyindeki pazar alanı / açık otopark.
//   Merasim Köşkü: yüksek bodrum üstünde tek ana kat, öne taşan orta bölüm, çift kollu mermer merdiven, dört sütunlu giriş, kurşun çatı.
//   Maiyet Köşkü: daha yalın, iki katlı; yeri ve boyu veri taban alanından (yaklaşık).
//   Pazar alanı: veride 29 m'lik tek bina sanılmıştı; yamaca oturan teraslı açık otopark + pazar tezgâhları olarak kurulur.
// Yerel eksen: u = uzun eksen, v = öne (Merasim'de güney-güneydoğu), y = zeminden yukarı. Veri düzeltmesi: tools/notes2_patch.py
import { makeKit } from './kit.js?v=20261223c';
export const IHL = { ox: 1925.33, oz: -3068.25, ux: 0.976, uz: -0.217, y0: 21.0 };
const MAI = { ox: 1909.1, oz: -3112.7, ux: 0.225, uz: 0.974, y0: 22.7 };
export const PAZAR = { ox: 1760, oz: -2890 };
const merge = (THREE, kits) => {
  const n = kits.reduce((s, k) => s + k.pos.length, 0), p = new Float32Array(n), c = new Float32Array(n); let o = 0;
  for (const k of kits) { p.set(k.pos, o); c.set(k.col, o); o += k.pos.length; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeBoundingSphere(); return g;
};
export function buildIhlamur(THREE) {
  // ---------- Merasim Köşkü ----------
  const T = makeKit(IHL), { K, quad, box, hip, prism, wq, band, winWall, faces } = T;
  const C = { STONE: K(242, 234, 214, 1.16), BASE: K(216, 208, 190), TRIM: K(254, 250, 240, 1.22), GLASS: K(56, 70, 92), ROOF: K(120, 134, 156), DOOR: K(92, 62, 42), MARBLE: K(248, 246, 240, 1.16), WATER: K(86, 164, 186) };
  const HU = 9.2, HV = 5.9, B = 2.4, HM = 8.4, SK = -1.5;
  const wing = (f, s0, s1, sp = 2.9) => {
    wq(f, s0, s1, SK, 0, 0, C.BASE); winWall(f, s0, s1, 0, B, [[0.8, 1.8]], sp, 1.1, C.BASE, C.GLASS); winWall(f, s0, s1, B, HM, [[3.3, 7.3]], sp, 1.5, C.STONE, C.GLASS);
    band(f, s0, s0 + 0.5, B, HM, 0.18, C.TRIM); band(f, s1 - 0.5, s1, B, HM, 0.18, C.TRIM);
  };
  const F = faces(-HU, HU, -HV, HV);
  wing(F[0], 0, HU - 3.4); wing(F[0], HU + 3.4, 2 * HU);            // ön yüz: orta bölümün iki yanı
  wing(F[1], 0, HU - 4.4); wing(F[1], HU + 4.4, 2 * HU);            // arka yüz: çıkmanın iki yanı
  wing(F[2], 0, 2 * HV, 3.9); wing(F[3], 0, 2 * HV, 3.9);
  box(-HU - 0.2, HU + 0.2, B - 0.15, B + 0.15, -HV - 0.2, HV + 0.2, C.TRIM, '');          // kat silmesi
  box(-HU - 0.45, HU + 0.45, HM, HM + 0.6, -HV - 0.45, HV + 0.45, C.TRIM, '');            // saçak
  box(-HU, HU, HM + 0.6, HM + 1.3, -HV, HV, C.STONE, 'b'); hip(-HU + 0.7, HU - 0.7, -HV + 0.7, HV - 0.7, HM + 1.3, 1.4, C.ROOF);
  // arka çıkma
  box(-4.4, 4.4, SK, HM + 1.3, -HV - 1.7, -HV, C.STONE, 'bsn');
  { const f = { o: [4.4, -HV - 1.7], d: [-1, 0], n: [0, -1], L: 8.8 }; wq(f, 0, 8.8, SK, B, 0, C.BASE); winWall(f, 0, 8.8, B, HM, [[3.3, 7.3]], 2.9, 1.5, C.STONE, C.GLASS); wq(f, 0, 8.8, HM, HM + 1.3, 0, C.STONE); band(f, -0.3, 9.1, HM, HM + 0.6, 0.45, C.TRIM); }
  // öne taşan orta bölüm: kapı + iki pencere, yükseltilmiş alınlık
  const VF = HV + 1.4, fc = { o: [-3.4, VF], d: [1, 0], n: [0, 1], L: 6.8 };
  box(-3.4, 3.4, SK, HM + 2.2, HV, VF, C.STONE, 'bns');
  wq(fc, 0, 6.8, SK, B, 0, C.BASE);
  const col = (s0, s1, parts) => { let y = B; for (const [y1, k] of parts) { wq(fc, s0, s1, y, y1, 0, k); y = y1; } };
  col(0, 0.7, [[HM + 2.2, C.STONE]]); col(0.7, 2.0, [[3.3, C.STONE], [7.3, C.GLASS], [HM + 2.2, C.STONE]]); col(2.0, 2.6, [[HM + 2.2, C.STONE]]);
  col(2.6, 4.2, [[6.6, C.DOOR], [7.5, C.GLASS], [HM + 2.2, C.STONE]]);
  col(4.2, 4.8, [[HM + 2.2, C.STONE]]); col(4.8, 6.1, [[3.3, C.STONE], [7.3, C.GLASS], [HM + 2.2, C.STONE]]); col(6.1, 6.8, [[HM + 2.2, C.STONE]]);
  box(-3.85, 3.85, HM, HM + 0.6, HV, VF + 0.45, C.TRIM, ''); box(-3.85, 3.85, HM + 2.2, HM + 2.6, HV - 0.3, VF + 0.45, C.TRIM, '');
  box(-2.3, 2.3, HM + 2.6, HM + 3.3, VF - 0.7, VF + 0.1, C.TRIM, 'b'); box(-1.0, 1.0, HM + 3.3, HM + 3.9, VF - 0.6, VF, C.TRIM, 'b');
  // dört sütunlu giriş + sahanlık + çift kollu merdiven
  for (const u of [-3.05, -1.25, 1.25, 3.05]) box(u - 0.24, u + 0.24, B, 7.5, VF + 0.55, VF + 1.03, C.MARBLE, 'bt');
  box(-3.6, 3.6, 7.5, 8.0, VF, VF + 1.25, C.TRIM, '');
  box(-3.7, 3.7, SK, B, VF, VF + 2.1, C.MARBLE, 'bn');
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const a = 3.7 + i * 0.95, b = a + 0.95; box(Math.min(s * a, s * b), Math.max(s * a, s * b), SK, B - (i + 1) * 0.36, VF + 0.25 + i * 0.3, VF + 2.1 + i * 0.55, C.MARBLE, 'b'); }
  // havuz
  const oval = (cu, cv, ru, rv, n = 14) => { const P = []; for (let i = 0; i < n; i++) { const t = (2 * Math.PI * i) / n; P.push([cu + ru * Math.cos(t), cv + rv * Math.sin(t)]); } return P; };
  prism(oval(0.6, 21.5, 6.2, 4.3), -2.2, -0.5, C.MARBLE); prism(oval(0.6, 21.5, 5.4, 3.5), -1.0, -0.36, C.WATER); box(0.1, 1.1, -1, 0.3, 21, 22, C.MARBLE, 'b');
  // ---------- Maiyet Köşkü ----------
  const T2 = makeKit(MAI), M = T2, C2 = { WALL: M.K(238, 226, 200, 1.14), BASE: M.K(212, 204, 186), TRIM: M.K(252, 246, 234, 1.2), GLASS: M.K(56, 70, 92), ROOF: M.K(120, 134, 156), DOOR: M.K(92, 62, 42), MARBLE: M.K(246, 244, 238, 1.14) };
  const MU = 8.5, MV = 5.0, MB = 1.5, MH = 8.7, G = M.faces(-MU, MU, -MV, MV);
  for (const [f, sp] of [[G[0], 2.8], [G[1], 2.8], [G[2], 3.3], [G[3], 3.3]]) {
    M.wq(f, 0, f.L, -1.5, MB, 0, C2.BASE); M.winWall(f, 0, f.L, MB, MH, [[2.5, 4.5], [5.9, 7.9]], sp, 1.25, C2.WALL, C2.GLASS);
    M.band(f, 0, 0.5, MB, MH, 0.15, C2.TRIM); M.band(f, f.L - 0.5, f.L, MB, MH, 0.15, C2.TRIM);
  }
  M.box(-MU - 0.15, MU + 0.15, 5.05, 5.3, -MV - 0.15, MV + 0.15, C2.TRIM, ''); M.box(-MU - 0.55, MU + 0.55, MH, MH + 0.5, -MV - 0.55, MV + 0.55, C2.TRIM, '');
  M.hip(-MU - 0.3, MU + 0.3, -MV - 0.3, MV + 0.3, MH + 0.5, 1.7, C2.ROOF);
  // doğu (bahçe) yüzünde giriş: sahanlık + iki yana inen basamaklar + kapı çerçevesi
  M.box(-1.9, 1.9, -1.5, MB, -MV - 1.7, -MV, C2.MARBLE, 'bs');
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const a = 1.9 + i * 0.8, b = a + 0.8; M.box(Math.min(s * a, s * b), Math.max(s * a, s * b), -1.5, MB - (i + 1) * 0.34, -MV - 1.7, -MV, C2.MARBLE, 'bs'); }
  M.box(-1.3, 1.3, MB, 4.9, -MV - 0.25, -MV, C2.TRIM, 'bs'); M.box(-0.8, 0.8, MB, 4.4, -MV - 0.32, -MV - 0.25, C2.DOOR, 'bs');
  return merge(THREE, [T, T2]);
}

// ---------- pazar alanı / açık otopark ----------
const PZ = [[1756, -2885], [1764, -2884], [1764, -2881], [1776, -2881], [1776, -2875], [1793, -2874], [1793, -2870], [1798, -2870], [1798, -2863], [1804, -2862], [1804, -2850], [1809, -2850], [1808, -2847], [1820, -2847], [1821, -2861], [1824, -2861], [1825, -2875], [1831, -2875], [1833, -2914], [1767, -2918], [1767, -2922], [1717, -2924], [1667, -2943], [1658, -2919], [1719, -2897], [1733, -2896], [1733, -2891], [1756, -2890]];
export function buildPazar(THREE, ground) {
  const T = makeKit({ ox: 0, oz: 0, ux: 1, uz: 0, y0: 0 }), { K, tri, quad, box } = T;
  const ASPH = K(132, 134, 140), WALL = K(206, 200, 186), LINE = K(236, 236, 230);
  const TENT = [K(250, 248, 240, 1.1), K(214, 62, 48), K(48, 104, 190), K(246, 196, 52), K(60, 150, 90), K(250, 248, 240, 1.1)], CAR = [K(240, 240, 240), K(176, 180, 186), K(70, 74, 82), K(170, 44, 40), K(44, 78, 150), K(28, 30, 34), K(222, 222, 226)];
  const clip = (P, x, keepGE) => { const O = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], ia = keepGE ? a[0] >= x : a[0] <= x, ib = keepGE ? b[0] >= x : b[0] <= x; if (ia) O.push(a); if (ia !== ib) { const t = (x - a[0]) / (b[0] - a[0]); O.push([x, a[1] + (b[1] - a[1]) * t]); } } return O; };
  const area = (P) => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
  const inside = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if (a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const ears = (P0) => {            // kulak kesme: içbükey çokgen → üçgenler
    const P = area(P0) < 0 ? P0.slice().reverse() : P0.slice(), out = []; let guard = 0;
    const cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    while (P.length > 3 && guard++ < 500) {
      let cut = false;
      for (let i = 0; i < P.length; i++) {
        const a = P[(i + P.length - 1) % P.length], b = P[i], c = P[(i + 1) % P.length];
        if (cr(a, b, c) <= 1e-9) continue;
        if (P.some((p) => p !== a && p !== b && p !== c && cr(a, b, p) > 0 && cr(b, c, p) > 0 && cr(c, a, p) > 0)) continue;
        out.push([a, b, c]); P.splice(i, 1); cut = true; break;
      }
      if (!cut) P.splice(0, 1);
    }
    if (P.length === 3) out.push([P[0], P[1], P[2]]); return out;
  };
  const rnd = (i) => { const s = Math.sin(i * 12.9898) * 43758.5453; return s - Math.floor(s); };
  const X0 = 1658, X1 = 1833, NB = 8, W = (X1 - X0) / NB; let k = 0;
  for (let bnd = 0; bnd < NB; bnd++) {
    const xa = X0 + bnd * W, xb = xa + W, P = clip(clip(PZ, xa, true), xb, false); if (P.length < 3) continue;
    let cx = 0, cz = 0; for (const p of P) { cx += p[0]; cz += p[1]; } cx /= P.length; cz /= P.length;
    const top = ground(cx, cz) + 0.9;
    for (const [a, b, c] of ears(P)) tri([a[0], top, a[1]], [b[0], top, b[1]], [c[0], top, c[1]], ASPH, [0, 1, 0]);
    for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; quad([a[0], top - 6, a[1]], [b[0], top - 6, b[1]], [b[0], top + 0.7, b[1]], [a[0], top + 0.7, a[1]], WALL, [(a[0] + b[0]) / 2 - cx, 0, (a[1] + b[1]) / 2 - cz]); quad([a[0], top - 6, a[1]], [b[0], top - 6, b[1]], [b[0], top + 0.7, b[1]], [a[0], top + 0.7, a[1]], WALL, [cx - (a[0] + b[0]) / 2, 0, cz - (a[1] + b[1]) / 2]); }
    const ok = (x, z, m) => inside(P, x - m, z - m) && inside(P, x + m, z - m) && inside(P, x + m, z + m) && inside(P, x - m, z + m);
    if (xa >= 1740) {             // doğu terasları: pazar tezgâhları (renkli tenteler, sıra sıra)
      for (let x = xa + 3.2; x < xb - 2.5; x += 6.4) for (let z = -2945; z < -2845; z += 4.3) { k++; if (!ok(x, z, 2.6) || rnd(k) < 0.12) continue; const c = TENT[Math.floor(rnd(k + 7) * TENT.length)]; box(x - 1.9, x + 1.9, top + 2.25, top + 2.6, z - 1.85, z + 1.85, c, ''); box(x - 1.3, x + 1.3, top, top + 0.9, z - 1.2, z + 1.2, WALL, 'b'); }
    } else {                      // batı terasları: park etmiş arabalar
      for (let x = xa + 3.4; x < xb - 2.6; x += 7.6) for (let z = -2945; z < -2890; z += 2.9) { k++; if (!ok(x, z, 2.6) || rnd(k) < 0.3) continue; const c = CAR[Math.floor(rnd(k + 3) * CAR.length)]; box(x - 2.1, x + 2.1, top, top + 0.85, z - 0.9, z + 0.9, c, 'b'); box(x - 1.1, x + 0.9, top + 0.85, top + 1.4, z - 0.82, z + 0.82, c, 'b'); }
    }
  }
  return T.geometry(THREE);
}
