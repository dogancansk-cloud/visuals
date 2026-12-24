// Osmanlı medreseleri, imaretleri, hanları ve hamamları: taban çizgisi, avlu ve kubbe yerleri data/yapi.json'dan (tools/yapi_patch.py: 'kubbe'), duvar ve kubbeler burada kurulur.
// y.t: 'm' medrese / imaret, 'n' han (iki katlı), 'b' bedesten, 'h' hamam; y.N: [[u, v, yarıçap], ...]; y.H: avlu
import { makeKit, mergeKits } from './kit.js?v=20261224e';
// yapılar en yakın merkeze göre gruplanır (her grup tek parça çizilir)
export const MERKEZ = [[-1290, 800], [-1800, 850], [-1450, 1480], [-300, 1700], [-750, 900], [-2450, 700], [-3500, 1800], [-3000, -500], [-3500, -2200], [0, -150], [-930, -1130], [3650, 650], [5622, -2362], [-1890, -315]];
const yakin = (y) => { let b = 0, d = 1e18; MERKEZ.forEach(([x, z], i) => { const q = (y.ox - x) ** 2 + (y.oz - z) ** 2; if (q < d) { d = q; b = i; } }); return b; };
// türbe / sekizgen mescit: y.s 0 klasik, 1 Kanuni (çepeçevre revaklı, büyük), 2 çini kuşaklı küçük mescit
function turbe(T, y, C, BR) {
  const { K, cyl, dome, wq, band, archPane, edges, cap } = T, P = y.P, xs = P.map((p) => p[0]), zs = P.map((p) => p[1]), R0 = Math.min(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs)) / 2, uc = (Math.max(...xs) + Math.min(...xs)) / 2, vc = (Math.max(...zs) + Math.min(...zs)) / 2, a0 = Math.PI / 8, g = Math.max(0, ...y.g) * 0.6, kanuni = y.s === 1, n = 8, R = kanuni ? R0 * 0.74 : R0 * 0.98, H = (kanuni ? 9.6 : 7.6) + g, TILE = K(70, 130, 160), P8 = (r) => Array.from({ length: n }, (_, i) => { const a = a0 + (2 * Math.PI * i) / n; return [uc + r * Math.cos(a), vc + r * Math.sin(a)]; });
  for (const f of edges(P8(R))) { wq(f, 0, f.L, -4, H, 0, C.WALL); wq(f, 0, f.L, -4, 0.6 + g, 0.05, C.BASE); const w = Math.min(0.8, f.L * 0.16); for (const s of f.L > 4.4 ? [f.L * 0.28, f.L * 0.72] : [f.L / 2]) { archPane(f, s, w + 0.2, g + 1.1, g + 3.2, C.TRIM, 0.04, 6, 1); archPane(f, s, w, g + 1.3, g + 3.1, C.GLASS, 0.08, 6, 1); archPane(f, s, w * 0.8, H - 2.6, H - 1.5, C.GLASS, 0.08, 6, 1); } if (y.s === 2) { wq(f, 0, f.L, H - 3.6, H - 3, 0.05, TILE); for (let q = 0.8; q < H - 4; q += 1.4) wq(f, 0, f.L, q, q + 0.5, 0.03, BR); } band(f, -0.2, f.L + 0.2, H - 0.5, H, 0.45, C.TRIM); }
  cap(P8(R), H, C.ROOF); cyl(uc, vc, R * 0.9, H, H + 1.7, C.WALL, 16, C.ROOF); cyl(uc, vc, R * 0.95, H + 1.5, H + 1.8, C.TRIM, 16, C.TRIM); dome(uc, vc, R * 0.86, H + 1.8, C.LEAD, 16, 5, 0.92); cyl(uc, vc, 0.12, H + 1.8 + R * 0.78, H + 3.6 + R * 0.8, K(206, 172, 96), 5);
  if (kanuni) { const Q = P8(R0 * 1.02), y1 = g + 4.6; T.slab(P8(R0 * 1.08), -4, g + 0.6, C.TRIM); for (const f of edges(Q)) for (let i = 0; i < 4; i++) { const p = T.FP(f, (f.L * i) / 4, 0, -0.4); cyl(p[0], p[2], 0.24, g + 0.6, y1, i % 2 ? K(120, 140, 128) : C.TRIM, 6); } T.slab(P8(R0 * 1.06), y1, y1 + 0.7, C.TRIM); const A = P8(R0 * 1.12), B = P8(R * 1.01); for (let i = 0; i < n; i++) { const j = (i + 1) % n, m = a0 + (2 * Math.PI * (i + 0.5)) / n; T.quad([A[i][0], y1 + 0.7, A[i][1]], [A[j][0], y1 + 0.7, A[j][1]], [B[j][0], y1 + 2, B[j][1]], [B[i][0], y1 + 2, B[i][1]], C.LEAD, [Math.cos(m), 1, Math.sin(m)]); } }
}
export function buildOsmanli(THREE, D, m) {
  const kits = []; let no = 0;
  for (const id in D) { const y = D[id]; no++; if (!y.t || yakin(y) !== m) continue;
    const T = makeKit(y), { K, poly, band, wq, cyl, dome, box, frustum } = T, sicak = y.t === 'h', han = y.t === 'n', bed = y.t === 'b', ton = no % 3, C = { WALL: K(...[[222, 208, 180], [210, 194, 166], [228, 216, 192]][ton]), BASE: K(188, 174, 150), TRIM: K(246, 238, 220, 1.06), GLASS: K(54, 66, 86), ROOF: K(140, 148, 158), LEAD: K(...[[120, 130, 144], [128, 138, 150], [112, 124, 140]][ton]) }, BR = K(190, 112, 84);
    if (y.t === 't') { turbe(T, y, C, BR); kits.push(T); continue; }
    const g = Math.max(0, ...y.g), H = (han ? 9.4 : bed ? 11 : sicak ? 6.8 : 6.4) + g * 0.8, holes = y.H.length ? [y.H] : [];
    const rows = sicak ? [[H - 2.7, H - 1.6]] : bed ? [[H - 3.4, H - 1.8]] : han ? [[H - 7.6, H - 5.6], [H - 3.4, H - 1.4]] : [[H - 4.8, H - 3], [H - 1.9, H - 1.1]];
    poly(y.P, H, C, { holes, rows, sp: sicak ? 5.4 : 3.8, ww: sicak ? 0.8 : 1.15, base: 0.6, sk: -5, roof: 'flat', par: 0.25, cor: 0.35, ch: 0.45, minW: 3.4, each: (f, i, inner) => {
      if (inner) { const n = Math.max(1, Math.round(f.L / 3.6)), y0 = Math.max(0.2, H - 6.2), a = f.L / n; for (let j = 0; j < n; j++) { if (han) T.archPane(f, (j + 0.5) * a, a * 0.36, H - 4, H - 2.2, C.GLASS, 0.06, 6, 1); T.archPane(f, (j + 0.5) * a, a * 0.38, y0, (han ? H - 6.4 : H - 2.8), C.GLASS, 0.06, 6, 1); } return; }
      if (ton !== 2 && f.L > 2) for (let q = 1.2; q < H - 0.6; q += 1.7) wq(f, 0, f.L, q, q + 0.36, 0.03, BR); } });
    const c = y.P.reduce((s, p) => [s[0] + p[0] / y.P.length, s[1] + p[1] / y.P.length], [0, 0]), y0 = H + 0.5;
    y.N.forEach(([u, v, r], i) => { const buyuk = r > 3.9 || (sicak && i < 2);
      if (buyuk) { const h = sicak ? 2.2 : 1.6; cyl(u, v, r + 0.55, y0 - 0.4, y0 + h, C.WALL, 8, C.ROOF); cyl(u, v, r + 0.7, y0 + h - 0.3, y0 + h, C.TRIM, 8, C.TRIM); dome(u, v, r, y0 + h, C.LEAD, 14, 4, 0.82); if (sicak) { cyl(u, v, 0.55, y0 + h + r * 0.78, y0 + h + r * 0.82 + 1.2, C.TRIM, 6); dome(u, v, 0.6, y0 + h + r * 0.82 + 1.2, C.LEAD, 6, 2); } else cyl(u, v, 0.1, y0 + h + r * 0.8, y0 + h + r * 0.82 + 1.4, C.TRIM, 4); }
      else { cyl(u, v, r * 1.08, y0 - 0.4, y0 + 0.75, C.WALL, 8); dome(u, v, r * 1.06, y0 + 0.75, C.LEAD, 8, r > 2 ? 3 : 2, 0.72); }
      if (!sicak && !bed && holes.length && i % 2 === 0 && r > 1.8) { const dx = u - c[0], dy = v - c[1], q = Math.hypot(dx, dy) || 1, a = u + (dx / q) * r * 0.98, b = v + (dy / q) * r * 0.98; box(a - 0.42, a + 0.42, y0 - 0.2, y0 + 2.9, b - 0.42, b + 0.42, C.WALL, 'bt'); frustum(a, b, 0.55, y0 + 2.9, 0, y0 + 3.9, C.LEAD); } });
    kits.push(T); }
  return mergeKits(THREE, kits);
}
// ---------- Haseki Hürrem Hamamı (Mimar Sinan, 1556): tek eksende sırt sırta iki hamam, taş-tuğla almaşık duvar; +u (Ayasofya) ucunda revak ----------
export function buildHurrem(THREE, D) {
  const T = makeKit(D), { K, wq, band, faces, archPane, cyl, dome, quad, box } = T, ST = K(240, 226, 198), BR = K(204, 112, 82), TR = K(250, 244, 230, 1.08), GL = K(54, 66, 86), LEAD = K(120, 130, 144), RF = K(142, 150, 160), W = 9.6;
  const blok = (u0, u1, w, H, n) => { for (const f of faces(u0, u1, -w, w)) { wq(f, 0, f.L, -3, H, 0, ST); for (let y = 0.5; y < H - 0.7; y += 1.25) wq(f, 0, f.L, y, y + 0.55, 0.03, BR); const m = Math.max(1, Math.round(f.L / n)); for (let i = 0; i < m; i++) { const s = (f.L * (i + 0.5)) / m; archPane(f, s, 0.95, H - 3.6, H - 2.2, TR, 0.06, 6, 1); archPane(f, s, 0.65, H - 3.5, H - 2.3, GL, 0.1, 6, 1); } band(f, 0, f.L, H - 0.4, H + 0.1, 0.35, TR); } quad([u0, H + 0.1, -w], [u1, H + 0.1, -w], [u1, H + 0.1, w], [u0, H + 0.1, w], RF, [0, 1, 0]); };
  blok(-33.6, 33.2, W, 6.6, 6); for (const s of [-1, 1]) { const c = s > 0 ? 23.4 : -23.6; blok(c - 9.6, c + 9.6, W + 0.4, 10.6, 5); cyl(c, 0, 8.6, 10.6, 12.6, ST, 8, RF); cyl(c, 0, 8.8, 12.2, 12.6, TR, 8, RF); dome(c, 0, 7.9, 12.6, LEAD, 18, 5, 0.84); cyl(c, 0, 1, 19, 20.4, TR, 8); dome(c, 0, 1.1, 20.4, LEAD, 8, 3, 0.9);
    cyl(s * 5.6, 0, 5.4, 6.6, 8.4, ST, 8, RF); dome(s * 5.6, 0, 5, 8.4, LEAD, 14, 4, 0.84); for (const v of [-6.2, 0, 6.2]) { cyl(s * 12.2, v, 2, 6.4, 7.3, ST, 8); dome(s * 12.2, v, 2, 7.3, LEAD, 8, 3, 0.75); } for (const v of [-7.4, 7.4]) for (const u of [s * 2, s * 8.6]) { cyl(u, v, 1.5, 6.4, 7.1, ST, 8); dome(u, v, 1.5, 7.1, LEAD, 8, 2, 0.75); } }
  // revak: beş kubbeli
  box(33.2, 38.6, -2, 0.5, -W - 0.4, W + 0.4, TR, 'b'); const f = { o: [38.4, W + 0.2], d: [0, -1], n: [1, 0] }, L = 2 * W + 0.4, n = 5; for (let i = 0; i <= n; i++) { const v = W + 0.2 - (L * i) / n; cyl(38, v, 0.32, 0.5, 4, TR, 8); } for (let i = 0; i < n; i++) { const s = (L * (i + 0.5)) / n, v = W + 0.2 - s; T.archFill(f, s, L / n / 2 - 0.1, 4, 6.6, i % 2 ? BR : ST, -0.4, 8, 1); cyl(35.9, v, 1.75, 6.9, 7.5, ST, 8); dome(35.9, v, 1.75, 7.5, LEAD, 8, 3, 0.75); } box(33.2, 38.7, 6.5, 7, -W - 0.5, W + 0.5, TR, '');
  return T.geometry(THREE);
}
