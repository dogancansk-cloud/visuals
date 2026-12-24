// Otomobiller (kodla üretilir, markasız): sedan, hatchback, şehir arabası, SUV, eski köşeli sedan, hafif ticari, VIP minibüs, spor, pikap.
// Her biri kendi ölçü tablosundan (yan ve üst görünüş eğrileri) örülür; far, stop, ızgara, jant ve ayrıntıları ayrıdır.
import * as THREE from 'three';
import { makeShape, skin, mono, sstep, onContour, LITE, type Spec, type BodyShape, type Mat, type TagOf } from './carmodel';
import { Kit, wheelsAt, seatAt, steerWheel, outline, sub, boxS, splitGlass, rbox, bone, tag, lerp, RGB, PAINT, BLACK, PLASTIC, GREYP, CHROMEC, STEELC, LAMPC, REDC, REDD, AMBC, GLASSC, RUBBER, SEATC, M, type Lod, type Model, type Outline, type Rim } from './carkit';
import type { Dim } from './carmat';
import { figure, type Pick } from './figures';

type Style = {
  S: Spec; d: Dim; track: number; tw: number; rim: Rim; prof?: number;
  /** yan camın arka/ön sınırı, siyah direkler, boyalı (kapalı) bölümler; ön camın üstü, arka camın altındaki z */
  side: [number, number]; pil: number[][]; blind?: [number, number]; ws: number; rg: number; rgY?: number; bow: [number, number]; open: [number, number]; tint?: boolean;
  doors: { seams: number[][]; handles: number[]; sill: number }; mirror: [number, number, number, number?];
  head: Outline; headStyle: 'led' | 'round' | 'rect' | 'multi'; tail: Outline; tailStyle: 'bar' | 'vert' | 'block';
  grille?: { g: number; y: [number, number]; kind: 'slat' | 'mesh' | 'flat'; chrome?: boolean; taper?: number; wide?: number }; intake: [number, number, number, number]; fog?: [number, number, number, number]; plate: [number, number];
  hood: [number, number]; trunk?: [number, number]; clad?: number; seats: { y: number; f: number; r?: number; w?: number; x?: number; third?: number }; dash: [number, number];
  extra?: (K: Kit, S: Style) => void; exhaust?: number; low?: (K: Kit) => TagOf | null; crown?: boolean;
};
const RIBS = (n: number) => Array.from({ length: n }, (_, i) => (i + 0.5) / n);

/** önü: ızgara, hava girişi, sis farı, farlar */
function face(K: Kit, s: Style) {
  const D = K.near, G = s.grille;
  if (K.lod > 0) {
    const [ig, iy0, iy1, tp] = s.intake; K.band(1, (a, t) => [lerp(0, ig - tp * t, a), lerp(iy0, iy1, t)], BLACK, M.dark, 0.006, 16, 4);
    if (D) for (const q of RIBS(3)) K.band(1, (a, t) => [lerp(0, ig - tp * q - 0.02, a), lerp(iy0, iy1, q) + (t - 0.5) * 0.008], GREYP, M.gloss, 0.012, 12, 1);
    if (G) {
      const g = (t: number) => G.g - (G.taper ?? 0.05) * (1 - t), f = (a: number, t: number): number[] => [lerp(0, g(t), a), lerp(G.y[0], G.y[1], t)];
      K.band(1, f, G.kind === 'flat' ? PLASTIC : BLACK, G.kind === 'flat' ? M.gloss : M.dark, 0.005, 12, 3);
      if (D && G.kind === 'slat') { const n = Math.max(2, Math.round((G.y[1] - G.y[0]) / 0.032)); for (const q of RIBS(n)) K.band(1, (a, t) => { const p = f(a, q); return [p[0] * 0.985, p[1] + (t - 0.5) * 0.011]; }, G.chrome ? CHROMEC : GREYP, G.chrome ? M.chrome : M.gloss, 0.013, 12, 1); }
      if (D && G.kind === 'mesh') for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const P = (a: number, t: number) => { const p = f(a, t), o = onContour(K.B.contour(1, p[1]), p[0]); return [sx * (o[0] + o[2] * 0.009), p[1], o[1] + o[3] * 0.009]; }, a0 = i / 3, a1 = (i + 1) / 3; K.decal(sx > 0 ? [P(a0, 0), P(a1, 0), P(a1, 1), P(a0, 1)] : [P(a1, 0), P(a0, 0), P(a0, 1), P(a1, 1)], [0, 0, 1], 'mesh'); }
      if (G.chrome) { const e = 0.012; K.band(1, (a, t) => [lerp(0, g(1) + e, a), G.y[1] + t * e], CHROMEC, M.chrome, 0.012, 12, 1); K.band(1, (a, t) => [lerp(0, g(0) + e, a), G.y[0] - t * e], CHROMEC, M.chrome, 0.012, 12, 1); if (D) K.band(1, (a, t) => [g(a) + t * e, lerp(G.y[0] - e, G.y[1] + e, a)], CHROMEC, M.chrome, 0.012, 6, 1); }
      if (D) { const my = lerp(G.y[0], G.y[1], 0.5); K.disc(1, 0, my, 0.042, CHROMEC, M.chrome, 0.018, 0.008); K.disc(1, 0, my, 0.03, RGB(0.03, 0.04, 0.06), M.gloss, 0.0255, 0.004); }
    }
    if (s.fog) { const [a, b, y0, y1] = s.fog; K.band(1, (u, t) => [lerp(a, b, u), lerp(y0, y1 - 0.02 * u, t)], PLASTIC, M.gloss, 0.006, 6, 3); if (D) { const gm = lerp(a, b, 0.42), ym = (y0 + y1) / 2, r = Math.min(0.036, (y1 - y0) * 0.36); K.disc(1, gm, ym, r * 1.25, CHROMEC, M.chrome, 0.009, 0.002); K.disc(1, gm, ym, r, LAMPC, M.lens, 0.012, 0.006); } }
  }
  // farlar
  const H = outline(s.head), gs = Math.abs(s.head.g[1] - s.head.g[0]), at = (u: number, t: number) => H(u, t);
  if (K.lod === 0) { K.band(1, H, LAMPC, M.head, 0.01, 4, 1); return; }
  if (s.headStyle === 'round') { // eski tip: yuvarlak ikiz farlar, krom çerçeve
    K.band(1, H, PLASTIC, M.gloss, 0.006, 6, 2); const p = at(0.5, 0.5), r = (at(0.5, 1)[1] - at(0.5, 0)[1]) * 0.44; for (const u of gs > r * 3.6 ? [0.27, 0.73] : [0.5]) { const q = at(u, 0.5); K.disc(1, q[0], p[1], r, CHROMEC, M.chrome, 0.012, 0.004); K.disc(1, q[0], p[1], r * 0.84, LAMPC, M.head, 0.02, 0.012); }
  } else if (s.headStyle === 'rect') { K.band(1, H, CHROMEC, M.chrome, 0.006, 8, 2); K.band(1, sub(H, 0.05, 0.7, 0.1, 0.9), LAMPC, M.head, 0.013, 8, 2); K.band(1, sub(H, 0.74, 0.96, 0.1, 0.9), AMBC, M.blink, 0.013, 4, 2); if (D) for (const q of RIBS(6)) K.band(1, sub(H, 0.05 + q * 0.65 - 0.004, 0.05 + q * 0.65 + 0.004, 0.1, 0.9), CHROMEC, M.gloss, 0.0145, 1, 1); }
  else {
    K.band(1, H, RGB(0.02, 0.021, 0.024), M.lens, 0.006, 20, 5); const hh = (u: number) => at(u, 1)[1] - at(u, 0)[1];
    if (D) {
      if (s.headStyle === 'multi') K.band(1, sub(H, 0.06, 0.9, 0.12, 0.88), RGB(0.42, 0.44, 0.47), [0.16, 0.95, 0, 0], 0.008, 14, 3); // parlak yansıtıcılı
      for (const u of s.headStyle === 'multi' ? [0.22, 0.52] : [0.2, 0.42, 0.62]) { const q = at(u, 0.5), r = Math.min(0.045, hh(u) * (s.headStyle === 'multi' ? 0.42 : 0.3)); K.disc(1, q[0], q[1], r * 1.22, s.headStyle === 'multi' ? RGB(0.25, 0.26, 0.28) : CHROMEC, M.chrome, 0.01, 0.002, r * 0.8); K.disc(1, q[0], q[1], r, LAMPC, M.head, 0.012, 0.012); }
    } else K.band(1, sub(H, 0.12, 0.68, 0.22, 0.74), LAMPC, M.head, 0.011, 4, 1);
    // gündüz farı şeridi ve sinyal
    K.band(1, sub(H, 0.04, 0.9, 0.04, 0.17), LAMPC, M.drl, 0.013, 16, 1); if (D && s.headStyle === 'led') K.band(1, sub(H, 0.04, 0.085, 0.17, 0.85), LAMPC, M.drl, 0.013, 2, 3);
    K.band(1, sub(H, 0.72, 0.93, 0.24, 0.7), AMBC, M.blink, 0.012, 6, 1);
  }
}
/** arkası: stoplar, tampon altı, reflektör, egzoz, bagaj çizgisi */
function tail(K: Kit, s: Style) {
  const D = K.near, T = outline(s.tail), S = (a: number, b: number, c: number, d: number, col: THREE.Color, m: Mat, e = 0.012, ns = 8, nt = 2) => K.band(-1, sub(T, a, b, c, d), col, m, e, ns, nt);
  K.band(-1, T, K.lod ? REDD : REDC, K.lod ? M.lens : M.tail, 0.006, 16, 4); if (K.lod === 0) return;
  if (s.tailStyle === 'bar') { S(0.04, 0.93, 0.62, 0.86, REDC, M.tail); S(0.05, 0.3, 0.14, 0.44, RGB(0.5, 0.5, 0.52), M.rev); S(0.36, 0.66, 0.14, 0.44, AMBC, M.blink); if (D) { S(0.7, 0.93, 0.18, 0.5, REDC, M.tail); } }
  else if (s.tailStyle === 'vert') { S(0.12, 0.88, 0.62, 0.95, REDC, M.tail); S(0.12, 0.88, 0.4, 0.56, AMBC, M.blink); S(0.12, 0.88, 0.22, 0.35, RGB(0.5, 0.5, 0.52), M.rev); S(0.12, 0.88, 0.05, 0.17, REDC, M.tail); }
  else { S(0.04, 0.34, 0.1, 0.9, RGB(0.5, 0.5, 0.52), M.rev); S(0.37, 0.68, 0.1, 0.9, REDC, M.tail); S(0.71, 0.97, 0.1, 0.9, AMBC, M.blink); }
  const y0 = K.B.dims(-K.L + 0.3).y0; K.band(-1, (a, t) => [lerp(0, 0.7 - 0.08 * t, a), lerp(y0 + 0.05, y0 + 0.19, t)], PLASTIC, M.trim, 0.006, 14, 3);
  if (D) K.band(-1, boxS(0.6, 0.76, y0 + 0.215, y0 + 0.24), REDC, M.lens, 0.006, 3, 1);
  if (s.trunk) { const [ty, tg] = s.trunk; if (D) { K.band(-1, (a, t) => [lerp(0, tg, a), ty + (t - 0.5) * 0.009], BLACK, M.dark, 0.0035, 12, 1); } }
  if (D && s.exhaust !== undefined) for (const x of s.exhaust > 0 ? [s.exhaust] : [s.exhaust, -s.exhaust]) K.add(tag(new THREE.CylinderGeometry(0.034, 0.034, 0.16, 14, 1, true).rotateX(Math.PI / 2).translate(x, y0 + 0.07, -K.L + 0.09), CHROMEC, M.chrome), tag(new THREE.CircleGeometry(0.031, 12).rotateY(Math.PI).translate(x, y0 + 0.07, -K.L + 0.05), BLACK, M.dark));
}
/** ön ve arka camın üstten görünüşte kavisi: orta hat dışa taşar */
const warp = (s: Style, rows: number[][][], B: BodyShape) => rows.map((r) => r.map((p) => { const c = B.cabDims(p[2]), q = Math.max(0, 1 - (p[0] / Math.max(0.2, c.wr - c.rc * 0.5)) ** 2); return [p[0], p[1], p[2] + s.bow[0] * q * sstep(s.ws - 0.02, s.ws + 0.3, p[2]) - s.bow[1] * q * sstep(s.rg + 0.02, s.rg - 0.25, p[2])]; }));

function build(s: Style, lod: Lod, who: [string, Pick][], hero: boolean): Model {
  const B = makeShape(s.S), K = new Kit(B, lod), D = lod === 2, S = s.S, L = S.L, d = s.d;
  // ---- alt gövde ----
  const nL = D ? [2, 3, 12, 3, 6] : lod ? [1, 1, 5, 2, 3] : [1, 1, 2, 1, 1], NH = nL.reduce((a, b) => a + b, 0), nm = D ? (hero ? 72 : 52) : lod ? 16 : 5, ne = D ? 10 : lod ? 4 : 2, zs: number[] = [], z0 = -(L - S.endR.rs), z1 = L - S.endF.rs;
  for (let j = ne; j >= 1; j--) zs.push(-(L - S.endR.rs + S.endR.rs * Math.sin((j / ne) * Math.PI / 2) * 0.997)); for (let i = 0; i <= nm; i++) zs.push(lerp(z0, z1, i / nm)); for (let j = 1; j <= ne; j++) zs.push(L - S.endF.rs + S.endF.rs * Math.sin((j / ne) * Math.PI / 2) * 0.997);
  const full = (h: number[][], z: number, closed: boolean) => { const r = h.map((p) => [p[0], p[1], z]); for (let k = h.length - 2; k >= (closed ? 1 : 0); k--) r.push([-h[k][0], h[k][1], z]); return r; };
  const rows = zs.map((z) => full(B.lowerRing(z, nL), z, true)), yMid = (z: number) => { const q = B.dims(z); return (q.y0 + q.y1) / 2; }, nSill = nL[0] + nL[1] + (D ? 1 : 0), nDeck = NH - nL[4], lowX = s.low?.(K);
  skin(rows, true, (i, k, x, y, z) => { const kh = k < NH ? k : 2 * NH - 1 - k; if (kh < nSill || (s.clad && y < s.clad)) return [PLASTIC, M.trimCut]; if (kh >= nDeck && zs[i] > s.open[0] && zs[i + 1] < s.open[1]) return null; const q = lowX?.(i, k, x, y, z); return q === undefined || q === null ? (lowX && q === null && y > 1.0 && z < s.open[0] ? null : [PAINT, M.body]) : q; }, K.b, (p) => [0, yMid(p[2]), p[2]]);
  for (const [ri, nz] of [[0, -1], [rows.length - 1, 1]] as [number, number][]) { const r = rows[ri], z = r[0][2], cy = yMid(z); for (let k = 0; k < r.length; k++) { const a = r[k], c = r[(k + 1) % r.length]; for (const q of nz > 0 ? [[0, cy, z], a, c] : [[0, cy, z], c, a]) { K.b.pos.push(q[0], q[1], q[2]); K.b.nor.push(0, 0, nz); K.b.col.push(1, 1, 1); K.b.mat.push(...M.paint); } } }
  // ---- kabin ----
  const nC = D ? 4 : 1, key = [...S.RAIL.map((q) => q[0]), ...S.TOPC.map((q) => q[0]), s.ws, s.rg, ...s.side, ...(s.blind ?? []), ...(lod ? s.pil.flat() : [])].map((v) => Math.round(v * 1000) / 1000), zl = [...new Set(key)].sort((a, b) => a - b).filter((v, i, A) => i === 0 || v - A[i - 1] > 0.004), cz: number[] = [];
  for (let i = 0; i < zl.length - 1; i++) { const n = Math.max(1, Math.ceil((zl[i + 1] - zl[i]) / (D ? 0.075 : lod ? 0.3 : 0.9))); for (let j = 0; j < n; j++) cz.push(lerp(zl[i], zl[i + 1], j / n)); } cz.push(zl[zl.length - 1]);
  const MC = 4 + nC + 5, cab = warp(s, cz.map((z) => full(B.cabRing(z, nC), z, false)), B), GM = s.tint ? M.tint : M.glass, SO = lod < 2;
  const cabTag: TagOf = (i, k, _x, y) => {
    const kh = k < MC ? k : 2 * MC - 1 - k, z = (cz[i] + cz[i + 1]) / 2, c = B.cabDims(z), h = c.yr - c.yb;
    if (kh < 4) {
      if (h < 0.085 || z < s.side[0] || z > s.side[1] || (s.blind && z > s.blind[0] && z < s.blind[1])) return [PAINT, M.paint];
      if (lod && s.pil.some(([a, b]) => z > a && z < b)) return [BLACK, M.gloss]; return kh === 0 || kh === 3 ? [BLACK, M.gloss] : [GLASSC, z < s.pil[0]?.[0] && s.tint === undefined && !SO ? GM : GM];
    }
    if (kh <= 4 + nC - 0 && kh < 4 + nC + 1) return [PAINT, M.paint];
    if (z > s.ws) return [GLASSC, M.glass]; if (z < s.rg && y > (s.rgY ?? 0)) return [GLASSC, GM]; return [PAINT, M.paint];
  };
  const cen = (p: number[]) => [0, S.SH[0][1] - 0.05, p[2] * 0.85]; skin(cab, false, D ? splitGlass(cabTag, false) : cabTag, K.b, cen); if (D) skin(cab, false, splitGlass(cabTag, true), K.g, cen);
  // ---- yüz, arka, kapılar ----
  face(K, s); tail(K, s); K.plate(1, s.plate[0]); K.plate(-1, s.plate[1]);
  const yS = B.dims(0).y0, arcC = s.clad ? PLASTIC : PAINT; K.arch(d, s.clad ? 0.055 : 0.02, s.clad ? 0.016 : 0.005, arcC, s.clad ? M.trim : M.paint, yS + 0.03); K.liners(d, yS + 0.02, d.x - 0.06);
  if (D) {
    for (const [za, ya, zb, yb] of s.doors.seams) K.seam(za, ya, zb, yb); const Z = s.doors.seams.map((q) => q[0]), zf = Math.max(...Z), zr = Math.min(...Z.filter((v) => v > d.z[1] + d.arch * 0.6)); K.side((a, t) => [lerp(zr, zf, a), s.doors.sill + t * 0.009], BLACK, M.dark, 0.0028, 20, 1);
    for (const h of s.doors.handles) K.handle(h, mono(S.SH, h) - 0.12);
    const [hx, hz] = s.hood; K.top((a, t) => [lerp(hx, hx * 0.9, a) + t * 0.008, lerp(s.S.TOPC[S.TOPC.length - 1][0] - 0.04, hz, a)], BLACK, M.dark, 0.003, 16, 1); K.top((a, t) => [lerp(0, hx * 0.9, a), hz + t * 0.01 - 0.07 * (a * a)], BLACK, M.dark, 0.003, 12, 1);
    // ön cam altı ızgarası, silecekler
    const cw = S.TOPC[S.TOPC.length - 1][0]; K.top((a, t) => [lerp(0, hx * 1.02, a), cw + s.bow[0] * (1 - a * a) + 0.0 + t * 0.075], PLASTIC, M.trim, 0.005, 12, 1);
    if (!hero) for (const [x0, x1] of [[0.52, -0.02], [-0.12, -0.62]]) { const zz = (x: number) => cw + s.bow[0] * (1 - (x / 0.8) ** 2), y = B.topY(cw, 0) + 0.02; K.add(bone([x0, y, zz(x0) + 0.02], [lerp(x0, x1, 0.45), y + 0.035, zz(lerp(x0, x1, 0.45)) - 0.012], 0.008, 0.006, PLASTIC, M.trim, 5), rbox(Math.abs(x1 - x0), 0.012, 0.014, 0.004, (x0 + x1) / 2, y + 0.034, zz((x0 + x1) / 2) - 0.018, BLACK, M.trim)); }
    const rx = B.cabDims((s.ws + s.rg) / 2); if (!s.crown) K.roof((a, t) => [rx.wr - rx.rc - 0.02 + t * 0.012, lerp(s.rg + 0.02, s.ws - 0.02, a)], PLASTIC, M.trim, 0.002, 10, 1); // tavan oluğu
  }
  K.mirror(s.mirror[2], s.mirror[1], s.mirror[0], s.mirror[3] ?? 1);
  wheelsAt(K, d, s.track, s.tw, s.rim, s.prof); s.extra?.(K, s);
  // ---- iç mekân ----
  if (lod && !hero && !(LITE.on && lod < 2)) {
    const q = s.seats, w = q.w ?? 0.5, x = q.x ?? 0.36; K.add(...seatAt(x, q.y, q.f, w, D), ...seatAt(-x, q.y, q.f, w, D), tag(new THREE.BoxGeometry(d.hw * 1.7, 0.03, L * 1.15).translate(0, q.y - 0.24, -L * 0.1), RUBBER, M.cloth));
    for (const r of [q.r, q.third]) if (r !== undefined) K.add(tag(new THREE.BoxGeometry(d.hw * 1.45, 0.13, 0.46).translate(0, q.y - 0.02, r), SEATC, M.cloth), rbox(d.hw * 1.45, 0.58, 0.13, 0.05, 0, q.y + 0.28, r - 0.3, SEATC, M.cloth, -0.26));
    K.add(rbox(d.hw * 1.62, 0.2, 0.46, 0.06, 0, s.dash[0], s.dash[1], PLASTIC, M.soft), ...steerWheel(x, s.dash[0] + 0.03, s.dash[1] - 0.34, 0.42, 0.18, D)); if (D) K.add(rbox(0.22, 0.2, 0.75, 0.04, 0, q.y - 0.08, q.f + 0.4, GREYP, M.soft), rbox(0.24, 0.14, 0.02, 0.01, 0, s.dash[0] + 0.12, s.dash[1] - 0.2, BLACK, M.gloss, 0.12), rbox(0.24, 0.065, 0.03, 0.02, 0, (B.cabDims(s.ws).yt) - 0.1, s.ws + 0.12, PLASTIC, M.gloss));
    for (const [id, k] of who) K.add(...figure(id, k > 3 ? -x : x, q.y - 0.05, q.f + 0.02, k));
  }
  return K.done();
}

// ---------- ölçü tabloları ----------
const dimOf = (z: number[], r: number, arch: number, x: number, L: number, hw: number, track: number): Dim => ({ z, r, arch, x, pivot: track, hl: L, hw });
const seams = (S: Spec, a: number, b: number, c: number, sill: number): number[][] => { const y = (z: number) => mono(S.SH, z) - 0.055; return [[a, sill, a - 0.03, y(a)], [b, sill, b - 0.01, y(b)], [c + 0.1, sill + 0.24, c, y(c)]]; };
const SD: Record<string, () => Style> = {
  /** orta boy sedan (4,56 m) — oyuncunun arabası da bu */
  sedan: () => {
    const d = dimOf([1.36, -1.36], 0.33, 0.395, 0.54, 2.28, 0.9, 0.78);
    const S: Spec = { L: 2.28, SH: [[-2.28, 1.045], [-1.8, 1.06], [-1.0, 1.03], [0.2, 0.985], [0.95, 0.955], [1.5, 0.905], [1.95, 0.83], [2.28, 0.755]], FLOOR: [[-2.28, 0.33], [-1.85, 0.21], [1.85, 0.2], [2.28, 0.25]], PLAN: [[-2.28, 0.85], [-1.5, 0.885], [-0.3, 0.892], [0.9, 0.892], [1.7, 0.875], [2.28, 0.845]], CROWN: [[-2.28, 0.015], [-1.7, 0.03], [0.9, 0.045], [1.5, 0.062], [1.95, 0.055], [2.28, 0.03]],
      endF: { rs: 0.2, yn: 0.5, rp: 0.58, pmin: 0.6, ms: 2.9, mp: 2.5 }, endR: { rs: 0.15, yn: 0.68, rp: 0.46, pmin: 0.66, ms: 3.0, mp: 2.7 }, RAIL: [[-1.86, 1.045], [-1.16, 1.385], [-0.55, 1.43], [0.0, 1.415], [0.88, 0.955]], TOPC: [[-1.95, 1.07], [-1.2, 1.415], [-0.55, 1.47], [0.08, 1.45], [1.12, 0.985]],
      bulge: 0.012, lean: 0.42, rc: 0.055, bow: 0.014, gfr: [0, 0.07, 0.52, 0.93, 1], tfr: [0, 0.045, 0.3, 0.54, 0.78, 1], zq: [-0.35, 1.4], inR: 0.035, inS: 0.028, rsx: 0.06, rsy: 0.045, crease: [[0.8, 0.014, 0.22], [0.2, 0.012, 0.25]], fender: { z: d.z, r: d.r, arch: d.arch, f: 0.016 } };
    return { S, d, track: 0.78, tw: 0.225, rim: 'five', side: [-1.5, 0.8], pil: [[-1.13, -1.095], [-0.42, -0.31]], ws: 0.08, rg: -1.2, bow: [0.11, 0.09], open: [-1.55, 1.0], doors: { seams: [...seams(S, 0.82, -0.36, -1.04, 0.32)], handles: [-0.16, -0.86], sill: 0.32 }, mirror: [0.96, 1.03, 0.73],
      head: { g: [0.4, 1.12], top: [[0, 0.71], [0.5, 0.745], [1, 0.795]], bot: [[0, 0.625], [0.55, 0.64], [1, 0.755]] }, headStyle: 'led', tail: { g: [0.24, 1.12], top: [[0, 0.93], [0.5, 0.955], [1, 0.965]], bot: [[0, 0.845], [0.6, 0.84], [1, 0.9]] }, tailStyle: 'bar',
      grille: { g: 0.37, y: [0.55, 0.68], kind: 'slat', chrome: true, taper: 0.06 }, intake: [0.62, 0.29, 0.4, 0.1], fog: [0.66, 0.9, 0.3, 0.42], plate: [0.475, 0.72], hood: [0.7, 2.02], trunk: [0.8, 0.66], seats: { y: 0.5, f: -0.28, r: -1.08 }, dash: [0.86, 0.76], exhaust: 0.55,
      extra: (K) => { if (K.near) { fin(K, -1.02); K.band(-1, boxS(0, 0.24, 0.905, 0.922), REDC, M.tail, 0.01, 4, 1); K.band(-1, boxS(0, 0.13, 0.79, 0.808), CHROMEC, M.chrome, 0.01, 3, 1); } } };
  },
  /** küçük aile arabası, 5 kapılı (4,06 m) */
  hatch: () => {
    const d = dimOf([1.29, -1.27], 0.315, 0.378, 0.52, 2.03, 0.885, 0.755);
    const S: Spec = { L: 2.03, SH: [[-2.03, 1.0], [-1.5, 1.03], [-0.5, 1.005], [0.3, 0.98], [0.95, 0.95], [1.45, 0.9], [1.78, 0.83], [2.03, 0.76]], FLOOR: [[-2.03, 0.34], [-1.65, 0.21], [1.6, 0.2], [2.03, 0.26]], PLAN: [[-2.03, 0.82], [-1.3, 0.875], [0, 0.878], [0.9, 0.875], [1.5, 0.86], [2.03, 0.83]], CROWN: [[-2.03, 0.01], [0.9, 0.04], [1.4, 0.06], [2.03, 0.03]],
      endF: { rs: 0.19, yn: 0.5, rp: 0.55, pmin: 0.6, ms: 2.8, mp: 2.4 }, endR: { rs: 0.12, yn: 0.68, rp: 0.42, pmin: 0.74, ms: 2.8, mp: 2.6 }, RAIL: [[-1.95, 1.01], [-1.72, 1.23], [-1.42, 1.345], [-0.55, 1.415], [0.12, 1.395], [0.94, 0.955]], TOPC: [[-1.98, 1.03], [-1.78, 1.27], [-1.52, 1.39], [-0.55, 1.465], [0.18, 1.437], [1.16, 0.985]],
      bulge: 0.012, lean: 0.4, rc: 0.055, bow: 0.014, gfr: [0, 0.07, 0.52, 0.93, 1], tfr: [0, 0.05, 0.3, 0.54, 0.78, 1], zq: [-0.4, 1.5], inR: 0.035, inS: 0.028, rsx: 0.055, rsy: 0.045, crease: [[0.76, 0.016, 0.24], [0.18, 0.014, 0.24]], fender: { z: d.z, r: d.r, arch: d.arch, f: 0.018 } };
    return { S, d, track: 0.755, tw: 0.205, rim: 'turbine', side: [-1.4, 0.84], pil: [[-1.05, -1.0], [-0.38, -0.27]], ws: 0.18, rg: -1.52, bow: [0.11, 0.06], open: [-1.9, 1.05], doors: { seams: seams(S, 0.84, -0.32, -0.98, 0.33), handles: [-0.13, -0.8], sill: 0.33 }, mirror: [0.94, 1.035, 0.76],
      head: { g: [0.36, 1.02], top: [[0, 0.73], [0.5, 0.79], [1, 0.835]], bot: [[0, 0.655], [0.5, 0.64], [1, 0.76]] }, headStyle: 'multi', tail: { g: [0.42, 1.06], top: [[0, 0.92], [0.45, 0.97], [1, 0.985]], bot: [[0, 0.83], [0.5, 0.8], [1, 0.87]] }, tailStyle: 'bar',
      grille: { g: 0.33, y: [0.64, 0.7], kind: 'flat', chrome: true, taper: 0.02 }, intake: [0.56, 0.29, 0.5, 0.06], fog: [0.62, 0.84, 0.31, 0.43], plate: [0.56, 0.7], hood: [0.68, 1.82], trunk: [0.55, 0.6], seats: { y: 0.52, f: -0.22, r: -0.98 }, dash: [0.87, 0.82], exhaust: 0.5,
      extra: (K) => { spoiler(K, -1.6, 0.54, 0.14); if (K.near) K.add(bone([0.0, 1.43, -1.35], [0, 1.6, -1.55], 0.004, 0.002, PLASTIC, M.trim, 4)); } };
  },
  /** küçük şehir arabası (3,62 m) */
  city: () => {
    const d = dimOf([1.19, -1.18], 0.285, 0.345, 0.47, 1.81, 0.81, 0.69);
    const S: Spec = { L: 1.81, SH: [[-1.81, 0.99], [-1.2, 1.01], [0.2, 0.99], [0.8, 0.965], [1.25, 0.915], [1.58, 0.84], [1.81, 0.75]], FLOOR: [[-1.81, 0.33], [-1.5, 0.21], [1.4, 0.2], [1.81, 0.26]], PLAN: [[-1.81, 0.75], [-1.2, 0.8], [0, 0.805], [0.9, 0.8], [1.81, 0.745]], CROWN: [[-1.81, 0.01], [0.8, 0.04], [1.3, 0.065], [1.81, 0.03]],
      endF: { rs: 0.2, yn: 0.5, rp: 0.5, pmin: 0.58, ms: 2.4, mp: 2.2 }, endR: { rs: 0.12, yn: 0.66, rp: 0.38, pmin: 0.72, ms: 2.6, mp: 2.4 }, RAIL: [[-1.75, 1.0], [-1.62, 1.26], [-1.42, 1.39], [-0.4, 1.455], [0.18, 1.435], [0.92, 0.968]], TOPC: [[-1.78, 1.02], [-1.67, 1.3], [-1.48, 1.44], [-0.4, 1.505], [0.24, 1.48], [1.1, 0.995]],
      bulge: 0.026, lean: 0.36, rc: 0.075, bow: 0.02, gfr: [0, 0.07, 0.52, 0.92, 1], tfr: [0, 0.05, 0.3, 0.54, 0.78, 1], zq: [-0.35, 1.3], inR: 0.035, inS: 0.022, rsx: 0.055, rsy: 0.05, crease: [[0.7, 0.01, 0.3]], fender: { z: d.z, r: d.r, arch: d.arch, f: 0.022 } };
    return { S, d, track: 0.69, tw: 0.18, rim: 'cap', side: [-1.42, 0.82], pil: [[-0.98, -0.88], [-0.32, -0.22]], ws: 0.24, rg: -1.48, bow: [0.1, 0.06], open: [-1.7, 1.0], doors: { seams: seams(S, 0.8, -0.27, -0.86, 0.33), handles: [-0.08, -0.7], sill: 0.33 }, mirror: [0.87, 1.05, 0.74, 0.95],
      head: { g: [0.42, 0.86], top: [[0, 0.77], [0.5, 0.84], [1, 0.81]], bot: [[0, 0.67], [0.5, 0.63], [1, 0.72]] }, headStyle: 'multi', tail: { g: [0.58, 0.9], top: [[0, 0.97], [0.5, 0.985], [1, 0.97]], bot: [[0, 0.72], [0.5, 0.7], [1, 0.74]] }, tailStyle: 'vert',
      intake: [0.5, 0.29, 0.44, 0.04], fog: [0.56, 0.74, 0.31, 0.42], plate: [0.52, 0.66], hood: [0.6, 1.6], seats: { y: 0.55, f: -0.18, r: -0.86, w: 0.46, x: 0.33 }, dash: [0.89, 0.8], exhaust: 0.42, grille: { g: 0.3, y: [0.655, 0.7], kind: 'flat', chrome: true, taper: 0.0 } };
  },
  /** kompakt SUV (4,43 m) */
  suv: () => {
    const d = dimOf([1.35, -1.31], 0.365, 0.445, 0.55, 2.215, 0.935, 0.79);
    const S: Spec = { L: 2.215, SH: [[-2.215, 1.1], [-1.6, 1.15], [-0.5, 1.12], [0.4, 1.09], [1.0, 1.065], [1.55, 1.02], [1.95, 0.95], [2.215, 0.87]], FLOOR: [[-2.215, 0.45], [-1.8, 0.29], [1.75, 0.28], [2.215, 0.38]], PLAN: [[-2.215, 0.88], [-1.4, 0.925], [0, 0.928], [1.0, 0.925], [1.7, 0.915], [2.215, 0.885]], CROWN: [[-2.215, 0.01], [1.0, 0.035], [1.5, 0.05], [2.215, 0.03]],
      endF: { rs: 0.15, yn: 0.62, rp: 0.5, pmin: 0.68, ms: 3.2, mp: 2.8 }, endR: { rs: 0.12, yn: 0.78, rp: 0.42, pmin: 0.76, ms: 3.0, mp: 2.7 }, RAIL: [[-2.12, 1.12], [-1.94, 1.4], [-1.68, 1.55], [-0.6, 1.615], [0.08, 1.595], [0.9, 1.07]], TOPC: [[-2.15, 1.14], [-2.0, 1.44], [-1.76, 1.605], [-0.6, 1.665], [0.14, 1.64], [1.13, 1.095]],
      bulge: 0.01, lean: 0.34, rc: 0.06, bow: 0.014, gfr: [0, 0.07, 0.52, 0.92, 1], tfr: [0, 0.045, 0.3, 0.54, 0.78, 1], zq: [-0.4, 1.6], inR: 0.03, inS: 0.026, rsx: 0.055, rsy: 0.045, crease: [[0.8, 0.018, 0.2], [0.3, 0.016, 0.24]], fender: { z: d.z, r: d.r, arch: d.arch, f: 0.026 } };
    return { S, d, track: 0.79, tw: 0.235, rim: 'multi', prof: 0.66, side: [-1.72, 0.8], pil: [[-1.12, -1.07], [-0.42, -0.3]], ws: 0.14, rg: -1.76, bow: [0.1, 0.06], open: [-2.0, 1.02], clad: 0.45, doors: { seams: seams(S, 0.8, -0.35, -1.02, 0.46), handles: [-0.14, -0.84], sill: 0.46 }, mirror: [1.0, 1.17, 0.72, 1.12],
      head: { g: [0.45, 1.08], top: [[0, 0.87], [0.5, 0.895], [1, 0.915]], bot: [[0, 0.79], [0.5, 0.79], [1, 0.86]] }, headStyle: 'led', tail: { g: [0.5, 1.12], top: [[0, 1.03], [0.5, 1.06], [1, 1.07]], bot: [[0, 0.93], [0.5, 0.9], [1, 0.96]] }, tailStyle: 'bar',
      grille: { g: 0.44, y: [0.66, 0.87], kind: 'mesh', chrome: true, taper: 0.1 }, intake: [0.55, 0.42, 0.54, 0.05], fog: [0.62, 0.86, 0.5, 0.64], plate: [0.6, 0.84], hood: [0.74, 2.0], trunk: [0.68, 0.66], seats: { y: 0.68, f: -0.24, r: -1.06 }, dash: [0.99, 0.78], exhaust: -0.55,
      extra: (K) => { spoiler(K, -1.8, 0.58, 0.16); rails(K, 0.6, 0.0, -1.62); fin(K, -1.45); K.band(1, boxS(0, 0.42, 0.385, 0.42), STEELC, M.steel, 0.014, 8, 1); K.band(-1, boxS(0, 0.42, 0.46, 0.5), STEELC, M.steel, 0.014, 8, 1); } };
  },
  /** 80'lerden kalma köşeli sedan (4,26 m): İstanbul sokaklarının emektarı */
  old: () => {
    const d = dimOf([1.27, -1.22], 0.295, 0.35, 0.48, 2.13, 0.825, 0.69);
    const S: Spec = { L: 2.13, SH: [[-2.13, 0.915], [-1.5, 0.935], [-0.5, 0.945], [0.6, 0.935], [1.4, 0.915], [2.13, 0.875]], FLOOR: [[-2.13, 0.38], [-1.75, 0.24], [1.75, 0.24], [2.13, 0.36]], PLAN: [[-2.13, 0.785], [-1.2, 0.82], [0.4, 0.822], [1.4, 0.815], [2.13, 0.785]], CROWN: [[-2.13, 0.012], [1.3, 0.02], [2.13, 0.012]],
      endF: { rs: 0.05, yn: 0.64, rp: 0.1, pmin: 0.92, ms: 3, mp: 3 }, endR: { rs: 0.05, yn: 0.66, rp: 0.1, pmin: 0.92, ms: 3, mp: 3 }, RAIL: [[-1.42, 0.945], [-1.08, 1.29], [-0.92, 1.33], [-0.35, 1.35], [0.22, 1.335], [0.62, 0.945]], TOPC: [[-1.5, 0.955], [-1.13, 1.32], [-0.95, 1.365], [-0.35, 1.392], [0.26, 1.372], [0.8, 0.96]],
      bulge: 0.006, lean: 0.24, rc: 0.035, bow: 0.006, gfr: [0, 0.07, 0.52, 0.92, 1], tfr: [0, 0.05, 0.3, 0.54, 0.78, 1], zq: [-0.35, 1.2], inR: 0.012, inS: 0.022, rsx: 0.025, rsy: 0.02, crease: [[0.62, 0.012, 0.12]], fender: { z: d.z, r: d.r, arch: d.arch, f: 0.006 } };
    return { S, d, track: 0.69, tw: 0.165, rim: 'steel', prof: 0.62, side: [-1.12, 0.56], pil: [[-0.9, -0.86], [-0.33, -0.24]], ws: 0.25, rg: -1.12, bow: [0.05, 0.04], open: [-1.3, 0.72], crown: true, doors: { seams: seams(S, 0.62, -0.29, -0.86, 0.34), handles: [-0.12, -0.7], sill: 0.34 }, mirror: [0.87, 1.0, 0.5, 0.78],
      head: { g: [0.4, 0.78], top: [[0, 0.78], [1, 0.78]], bot: [[0, 0.63], [1, 0.63]] }, headStyle: 'rect', tail: { g: [0.36, 0.78], top: [[0, 0.8], [1, 0.8]], bot: [[0, 0.64], [1, 0.64]] }, tailStyle: 'block',
      grille: { g: 0.385, y: [0.635, 0.775], kind: 'slat', taper: 0 }, intake: [0.45, 0.38, 0.46, 0], plate: [0.5, 0.72], hood: [0.72, 2.06], trunk: [0.85, 0.72], seats: { y: 0.5, f: -0.2, r: -0.95, w: 0.46, x: 0.33 }, dash: [0.86, 0.58], exhaust: 0.45,
      extra: (K) => { for (const e of [1, -1] as const) { K.band(e, boxS(0, 0.86, 0.46, 0.565), RGB(0.45, 0.46, 0.48), M.chrome, 0.05, 10, 2); K.band(e, boxS(0, 0.88, 0.5, 0.53), PLASTIC, M.trim, 0.062, 10, 1); if (K.near) K.band(e, (a, t) => [lerp(0, 0.86, a), 0.565 - t * 0.0, ], PLASTIC, M.trim, 0.05, 10, 1); } if (K.near) { K.side((a, t) => [lerp(-1.95, 1.95, a), 0.6 + t * 0.022], CHROMEC, M.chrome, 0.006, 26, 1); K.add(bone([0.62, 0.95, 1.3], [0.66, 1.75, 1.05], 0.004, 0.0015, STEELC, M.steel, 4)); } } };
  },
  /** hafif ticari, camlı (4,41 m) */
  combi: () => combi(false), cargo: () => combi(true),
  /** VIP minibüs (5,14 m): siyah, koyu camlı */
  vip: () => {
    const d = dimOf([1.62, -1.56], 0.345, 0.415, 0.6, 2.57, 0.965, 0.83);
    const S: Spec = { L: 2.57, SH: [[-2.57, 1.12], [0.6, 1.12], [1.2, 1.1], [1.75, 1.04], [2.25, 0.93], [2.57, 0.82]], FLOOR: [[-2.57, 0.38], [-2.2, 0.25], [2.15, 0.24], [2.57, 0.33]], PLAN: [[-2.57, 0.94], [-1.8, 0.96], [1.2, 0.96], [2.0, 0.945], [2.57, 0.9]], CROWN: [[-2.57, 0.006], [1.4, 0.03], [2.1, 0.05], [2.57, 0.03]],
      endF: { rs: 0.18, yn: 0.55, rp: 0.5, pmin: 0.68, ms: 3, mp: 2.6 }, endR: { rs: 0.07, yn: 0.74, rp: 0.18, pmin: 0.9, ms: 2.8, mp: 2.6 }, RAIL: [[-2.53, 1.13], [-2.44, 1.62], [-2.28, 1.77], [0.35, 1.81], [0.86, 1.76], [1.62, 1.1]], TOPC: [[-2.55, 1.15], [-2.47, 1.68], [-2.33, 1.85], [0.25, 1.905], [0.92, 1.85], [1.86, 1.115]],
      bulge: 0.012, lean: 0.17, rc: 0.09, bow: 0.02, gfr: [0, 0.06, 0.52, 0.92, 1], tfr: [0, 0.05, 0.3, 0.54, 0.78, 1], zq: [-0.4, 3.2], inR: 0.028, inS: 0.018, rsx: 0.035, rsy: 0.035, crease: [[0.74, 0.012, 0.18], [0.24, 0.012, 0.2]], fender: { z: d.z, r: d.r, arch: d.arch, f: 0.014 } };
    return { S, d, track: 0.83, tw: 0.235, rim: 'multi', side: [-2.3, 1.5], pil: [[-1.42, -1.34], [-0.28, -0.2], [0.55, 0.66]], ws: 0.88, rg: -2.38, rgY: 1.2, bow: [0.14, 0.03], open: [-2.4, 1.72], tint: true, doors: { seams: [[1.5, 0.36, 1.46, 1.05], [0.6, 0.36, 0.6, 1.06], [-0.75, 0.36, -0.75, 1.06]], handles: [0.78, 0.42], sill: 0.36 }, mirror: [1.05, 1.24, 1.38, 1.25, ],
      head: { g: [0.46, 1.06], top: [[0, 0.83], [0.5, 0.885], [1, 0.95]], bot: [[0, 0.74], [0.5, 0.735], [1, 0.85]] }, headStyle: 'led', tail: { g: [0.84, 1.02], top: [[0, 1.3], [1, 1.3]], bot: [[0, 0.78], [1, 0.78]] }, tailStyle: 'vert',
      grille: { g: 0.43, y: [0.62, 0.82], kind: 'slat', chrome: true, taper: 0.07 }, intake: [0.62, 0.34, 0.47, 0.06], fog: [0.68, 0.88, 0.36, 0.48], plate: [0.545, 0.78], hood: [0.76, 2.36], trunk: [0.62, 0.8], seats: { y: 0.8, f: 0.62, r: -0.5, x: 0.42, third: -1.45 }, dash: [1.06, 1.42],
      extra: (K) => { K.side((a, t) => [lerp(-1.1, 1.1, a), 0.42 + t * 0.03], CHROMEC, M.chrome, 0.006, 12, 1); if (K.near) { K.wall((a, t) => [lerp(-2.2, -0.2, a), 1.1 + t * 0.012], CHROMEC, M.chrome, 0.004, 14, 1); K.band(-1, boxS(0, 0.16, 0.9, 0.918), CHROMEC, M.chrome, 0.01, 3, 1); } } };
  },
  /** spor kupe (4,42 m) */
  sport: () => {
    const d = dimOf([1.33, -1.28], 0.345, 0.405, 0.55, 2.21, 0.93, 0.8);
    const S: Spec = { L: 2.21, SH: [[-2.21, 0.94], [-1.6, 0.975], [-0.8, 0.94], [0.2, 0.885], [0.9, 0.855], [1.4, 0.82], [1.85, 0.74], [2.21, 0.64]], FLOOR: [[-2.21, 0.32], [-1.8, 0.16], [1.8, 0.14], [2.21, 0.18]], PLAN: [[-2.21, 0.87], [-1.4, 0.925], [-0.3, 0.9], [0.8, 0.9], [1.5, 0.92], [2.21, 0.87]], CROWN: [[-2.21, 0.015], [0.9, 0.05], [1.5, 0.06], [2.21, 0.03]],
      endF: { rs: 0.26, yn: 0.38, rp: 0.62, pmin: 0.58, ms: 2.6, mp: 2.5 }, endR: { rs: 0.16, yn: 0.6, rp: 0.44, pmin: 0.68, ms: 2.8, mp: 2.7 }, RAIL: [[-1.86, 0.965], [-1.05, 1.2], [-0.4, 1.26], [0.0, 1.245], [0.82, 0.855]], TOPC: [[-2.02, 0.99], [-1.15, 1.235], [-0.4, 1.298], [0.05, 1.28], [1.06, 0.885]],
      bulge: 0.008, lean: 0.5, rc: 0.05, bow: 0.014, gfr: [0, 0.07, 0.52, 0.92, 1], tfr: [0, 0.045, 0.3, 0.54, 0.78, 1], zq: [-0.35, 1.4], inR: 0.045, inS: 0.03, rsx: 0.08, rsy: 0.055, crease: [[0.72, 0.02, 0.28], [0.22, 0.02, 0.22]], fender: { z: d.z, r: d.r, arch: d.arch, f: 0.03 } };
    return { S, d, track: 0.8, tw: 0.255, rim: 'black', prof: 0.74, side: [-1.25, 0.72], pil: [[-0.62, -0.52]], ws: 0.05, rg: -1.15, bow: [0.12, 0.1], open: [-1.5, 0.95], doors: { seams: [[0.78, 0.28, 0.74, 0.8], [-0.58, 0.28, -0.66, 0.86]], handles: [-0.4], sill: 0.28 }, mirror: [0.98, 0.94, 0.66, 0.95],
      head: { g: [0.5, 1.14], top: [[0, 0.62], [0.5, 0.675], [1, 0.72]], bot: [[0, 0.555], [0.5, 0.575], [1, 0.69]] }, headStyle: 'led', tail: { g: [0.12, 1.04], top: [[0, 0.86], [0.5, 0.875], [1, 0.88]], bot: [[0, 0.81], [0.5, 0.8], [1, 0.845]] }, tailStyle: 'bar',
      grille: { g: 0.46, y: [0.34, 0.52], kind: 'mesh', taper: -0.08 }, intake: [0.5, 0.2, 0.28, 0.02], fog: [0.62, 0.92, 0.26, 0.44], plate: [0.31, 0.62], hood: [0.7, 1.9], seats: { y: 0.36, f: -0.3 }, dash: [0.76, 0.7], exhaust: -0.5,
      extra: (K) => { if (K.lod) { K.add(rbox(1.36, 0.02, 0.2, 0.008, 0, 1.06, -2.06, BLACK, M.gloss, -0.08)); for (const s of [-1, 1]) K.add(rbox(0.03, 0.1, 0.12, 0.01, s * 0.5, 1.015, -2.03, BLACK, M.gloss)); } } };
  },
  /** çift kabin pikap (5,33 m) */
  pickup: () => {
    const d = dimOf([1.63, -1.44], 0.385, 0.465, 0.55, 2.665, 0.935, 0.79);
    const S: Spec = { L: 2.665, SH: [[-2.665, 1.16], [-0.8, 1.17], [0.6, 1.16], [1.2, 1.14], [1.9, 1.08], [2.35, 1.01], [2.665, 0.93]], FLOOR: [[-2.665, 0.55], [-2.3, 0.42], [2.2, 0.38], [2.665, 0.48]], PLAN: [[-2.665, 0.9], [-1.5, 0.92], [1.2, 0.922], [2.1, 0.915], [2.665, 0.885]], CROWN: [[-2.665, 0.0], [1.2, 0.03], [2.0, 0.045], [2.665, 0.03]],
      endF: { rs: 0.14, yn: 0.68, rp: 0.46, pmin: 0.7, ms: 3.2, mp: 2.8 }, endR: { rs: 0.05, yn: 0.85, rp: 0.08, pmin: 0.96, ms: 3, mp: 3 }, RAIL: [[-0.83, 1.18], [-0.75, 1.55], [-0.58, 1.71], [0.1, 1.755], [0.62, 1.725], [1.34, 1.15]], TOPC: [[-0.85, 1.19], [-0.78, 1.6], [-0.63, 1.76], [0.1, 1.81], [0.68, 1.775], [1.56, 1.17]],
      bulge: 0.01, lean: 0.27, rc: 0.06, bow: 0.012, gfr: [0, 0.07, 0.52, 0.92, 1], tfr: [0, 0.045, 0.3, 0.54, 0.78, 1], zq: [0.2, 1.4], inR: 0.025, inS: 0.022, rsx: 0.035, rsy: 0.035, crease: [[0.72, 0.014, 0.2], [0.26, 0.014, 0.22]], fender: { z: d.z, r: d.r, arch: d.arch, f: 0.028 } };
    return { S, d, track: 0.79, tw: 0.25, rim: 'five', prof: 0.62, side: [-0.7, 1.24], pil: [[0.16, 0.27]], ws: 0.64, rg: -0.66, rgY: 1.25, bow: [0.1, 0.02], open: [-2.6, 1.44], clad: 0.5, doors: { seams: [[1.2, 0.52, 1.16, 1.1], [0.2, 0.52, 0.2, 1.11], [-0.62, 0.52, -0.66, 1.11], [-0.9, 0.52, -0.9, 1.15]], handles: [0.4, -0.44], sill: 0.52 }, mirror: [1.02, 1.27, 1.14, 1.3],
      head: { g: [0.5, 1.02], top: [[0, 0.94], [0.5, 0.96], [1, 0.97]], bot: [[0, 0.79], [0.5, 0.8], [1, 0.87]] }, headStyle: 'multi', tail: { g: [0.76, 0.92], top: [[0, 1.12], [1, 1.12]], bot: [[0, 0.76], [1, 0.76]] }, tailStyle: 'vert',
      grille: { g: 0.47, y: [0.72, 0.95], kind: 'slat', chrome: true, taper: 0.04 }, intake: [0.6, 0.48, 0.6, 0.03], fog: [0.66, 0.86, 0.5, 0.62], plate: [0.655, 0.66], hood: [0.76, 2.42], seats: { y: 0.8, f: 0.3, r: -0.36 }, dash: [1.08, 1.24],
      extra: (K) => { // kasa: iç yan duvarlar, taban, arka kapak
        const y = 0.8, bz = -1.74, len = 1.74; K.add(tag(new THREE.BoxGeometry(1.5, 0.03, len).translate(0, y, bz), PLASTIC, M.trim)); for (const s of [-1, 1]) K.add(tag(new THREE.BoxGeometry(0.03, 0.38, len).translate(s * 0.76, y + 0.18, bz), PLASTIC, M.trim), rbox(0.14, 0.035, len, 0.012, s * 0.82, 1.17, bz, PLASTIC, M.trim)); K.add(tag(new THREE.BoxGeometry(1.52, 0.38, 0.05).translate(0, y + 0.18, -2.58), PLASTIC, M.trim), tag(new THREE.BoxGeometry(1.52, 0.4, 0.04).translate(0, y + 0.18, -0.88), PAINT, M.paint));
        K.band(-1, boxS(0, 0.88, 0.52, 0.62), STEELC, M.steel, 0.06, 8, 2); if (K.near) { K.band(-1, boxS(0, 0.14, 0.98, 1.03), PLASTIC, M.gloss, 0.012, 3, 1); for (const s of [-1, 1]) K.add(bone([s * 0.62, 1.16, -0.98], [s * 0.6, 1.72, -0.94], 0.03, 0.03, CHROMEC, M.chrome, 8)); K.add(bone([-0.6, 1.72, -0.94], [0.6, 1.72, -0.94], 0.03, 0.03, CHROMEC, M.chrome, 8)); } } };
  },
};
/** arka cam üstü rüzgârlık + üçüncü fren lambası */
function spoiler(K: Kit, z: number, hw: number, l: number) { if (!K.lod) return; const y = K.B.roofY(z + l * 0.2, hw * 0.7) + 0.004; K.add(rbox(hw * 2, 0.034, l * 1.5, 0.014, 0, y, z, PAINT, M.paint, -0.24, K.near ? 2 : 1)); if (K.near) K.add(rbox(0.3, 0.016, 0.02, 0.005, 0, y - 0.03, z - l * 0.62, REDC, M.stop3)); }
/** köpekbalığı yüzgeci anten */
const fin = (K: Kit, z: number) => { if (!K.near) return; const y = K.B.roofY(z, 0), sh = new THREE.Shape(); sh.moveTo(-0.1, -0.01); sh.lineTo(0.09, -0.01); sh.quadraticCurveTo(0.02, 0.05, -0.05, 0.058); sh.quadraticCurveTo(-0.075, 0.03, -0.1, -0.01); K.add(tag(new THREE.ExtrudeGeometry(sh, { depth: 0.018, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.006, bevelSegments: 2, curveSegments: 5 }).translate(0, 0, -0.009).rotateY(-Math.PI / 2).translate(0, y, z), PAINT, M.paint)); };
/** tavan rayı: tavanın kıvrımını izler */
function rails(K: Kit, x: number, z0: number, z1: number) { if (!K.lod) return; const n = K.near ? 7 : 3; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const a = lerp(z0, z1, i / n), b = lerp(z0, z1, (i + 1) / n), h = (t: number) => 0.045 * Math.min(1, Math.sin(Math.max(0.0, t) * Math.PI) * 4); K.add(bone([s * x, K.B.roofY(a, x) + h(i / n) + 0.004, a], [s * x, K.B.roofY(b, x) + h((i + 1) / n) + 0.004, b], 0.016, 0.016, K.near ? STEELC : PLASTIC, M.steel, K.near ? 8 : 4)); } }
function combi(cargo: boolean): Style {
  const d = dimOf([1.37, -1.39], 0.315, 0.38, 0.56, 2.205, 0.92, 0.785);
  const S: Spec = { L: 2.205, SH: [[-2.205, 1.12], [0.3, 1.12], [0.9, 1.095], [1.45, 1.03], [1.9, 0.92], [2.205, 0.8]], FLOOR: [[-2.205, 0.38], [-1.9, 0.24], [1.8, 0.23], [2.205, 0.3]], PLAN: [[-2.205, 0.89], [-1.6, 0.912], [0.9, 0.914], [1.6, 0.9], [2.205, 0.855]], CROWN: [[-2.205, 0.006], [1.0, 0.03], [1.6, 0.055], [2.205, 0.03]],
    endF: { rs: 0.2, yn: 0.52, rp: 0.54, pmin: 0.62, ms: 2.8, mp: 2.4 }, endR: { rs: 0.06, yn: 0.72, rp: 0.16, pmin: 0.92, ms: 2.8, mp: 2.6 }, RAIL: [[-2.18, 1.13], [-2.11, 1.56], [-1.96, 1.7], [-0.2, 1.75], [0.36, 1.71], [1.16, 1.09]], TOPC: [[-2.195, 1.14], [-2.14, 1.62], [-2.0, 1.775], [-0.2, 1.835], [0.42, 1.795], [1.42, 1.105]],
    bulge: 0.012, lean: 0.2, rc: 0.075, bow: 0.018, gfr: [0, 0.06, 0.52, 0.92, 1], tfr: [0, 0.05, 0.3, 0.54, 0.78, 1], zq: [-0.4, 2.4], inR: 0.028, inS: 0.018, rsx: 0.035, rsy: 0.035, crease: [[0.72, 0.012, 0.18], [0.24, 0.012, 0.22]], fender: { z: d.z, r: d.r, arch: d.arch, f: 0.018 } };
  return { S, d, track: 0.785, tw: 0.2, rim: cargo ? 'steel' : 'cap', side: [-1.98, 1.06], pil: [[-0.98, -0.9], [0.0, 0.1]], blind: cargo ? [-1.98, 0.02] : undefined, ws: 0.38, rg: -2.05, rgY: cargo ? 9 : 1.2, bow: [0.13, 0.03], open: [-2.1, 1.28], doors: { seams: [[1.04, 0.36, 1.0, 1.03], [0.04, 0.36, 0.04, 1.06], [-0.94, 0.42, -0.94, 1.06]], handles: [0.22, -0.12], sill: 0.36 }, mirror: [0.99, 1.2, 0.94, 1.15, ],
    head: { g: [0.42, 0.96], top: [[0, 0.8], [0.5, 0.87], [1, 0.95]], bot: [[0, 0.69], [0.5, 0.68], [1, 0.79]] }, headStyle: 'multi', tail: { g: [0.78, 0.93], top: [[0, 1.22], [1, 1.22]], bot: [[0, 0.78], [1, 0.78]] }, tailStyle: 'vert',
    grille: { g: 0.38, y: [0.62, 0.72], kind: 'slat', taper: 0.04 }, intake: [0.58, 0.32, 0.46, 0.04], fog: [0.64, 0.82, 0.33, 0.44], plate: [0.545, 0.68], hood: [0.7, 2.0], trunk: [0.52, 0.76], seats: { y: 0.68, f: 0.18, r: cargo ? undefined : -0.72 }, dash: [1.0, 0.98], exhaust: undefined,
    extra: (K) => { if (!K.near) return; K.wall((s, t) => [lerp(-1.95, -0.05, s), 1.075 + t * 0.02], BLACK, M.dark, 0.003, 12, 1); K.side((s, t) => [lerp(-0.9, 0.95, s), 0.55 + t * 0.045], PLASTIC, M.trim, 0.012, 10, 1); if (cargo) K.band(-1, boxS(0, 0.006, 0.45, 1.7), BLACK, M.dark, 0.0035, 1, 14); K.roof((s, t) => [0.5 + t * 0.02, lerp(-1.8, 0.2, s)], PLASTIC, M.trim, 0.004, 6, 1); } };
}
/** otomobil modellerinin adları (model garajı: tools/garage) */
export const CAR_IDS = Object.keys(SD);
/** otomobilin ölçüleri (kurmadan) */
const cache = new Map<string, Style>();
export const carStyle = (id: string): Style => { let s = cache.get(id); if (!s) cache.set(id, (s = SD[id]())); return s; };
/** ön cam yüzeyi: (x, s, e) → nokta. s: cam altından yukarı yüzey boyunca uzaklık (m), e: yüzeyden dışa taşma */
const wsCache = new Map<string, (x: number, s: number, e?: number) => number[]>();
export function windshield(id: string) {
  let f = wsCache.get(id); if (f) return f; const q = carStyle(id), B = makeShape(q.S), T = q.S.TOPC, zc = T[T.length - 1][0] - 0.03, z1 = q.ws + 0.02, y0 = B.roofY(zc, 0), y1 = B.roofY(z1, 0), len = Math.hypot(zc + q.bow[0] - z1, y1 - y0), ny = (zc + q.bow[0] - z1) / len, nz = (y1 - y0) / len;
  f = (x, s, e = 0) => { const v = Math.max(0, Math.min(1, s / len)), z = zc + (z1 - zc) * v, c = B.cabDims(z), k = Math.max(0, 1 - (x / Math.max(0.2, c.wr - c.rc * 0.5)) ** 2) * sstep(q.ws - 0.02, q.ws + 0.3, z); return [x, B.roofY(z, x) + ny * e, z + q.bow[0] * k + nz * e]; };
  wsCache.set(id, f); return f;
}
/** otomobil kur. add: üstüne eklenen parçalar (taksi tabelası, polis kuşağı…) */
export function buildCar(id: string, lod: Lod, o: { who?: [string, Pick][]; add?: (K: Kit) => void; hero?: boolean } = {}): Model {
  const s = carStyle(id), S2: Style = o.add ? { ...s, extra: (K, q) => { s.extra?.(K, q); o.add!(K); } } : s;
  return build(S2, lod, o.who ?? [['d1', 1], ['d2', 2], ['d3', 3], ['p1', 4], ['p2', 5]], !!o.hero);
}
export { AMBC };
