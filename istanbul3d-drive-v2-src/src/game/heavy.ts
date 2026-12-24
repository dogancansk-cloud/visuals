// Büyük araçlar (kodla üretilir, markasız): minibüs, dolmuş, okul servisi, panelvan, ambulans; belediye otobüsü, körüklü otobüs, midibüs,
// tur otobüsü, üstü açık gezi otobüsü; kamyonet, kapalı kasa, damperli kamyon, itfaiye, çöp kamyonu.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeShape, skin, one, LITE, type BodyShape, type Mat, type TagOf } from './carmodel';
import { Kit, wheelsAt, steerWheel, splitGlass, outline, sub, boxS, rbox, bone, orb, tag, lerp, RGB, PAINT, BLACK, PLASTIC, GREYP, CHROMEC, STEELC, LAMPC, REDC, REDD, AMBC, GLASSC, RUBBER, M, W, type Lod, type Model } from './carkit';
import type { Dim } from './carmat';
import { figure } from './figures';

export interface Rig extends Model { dim: Dim }
const OFFW = RGB(0.72, 0.72, 0.69), GREYB = RGB(0.24, 0.26, 0.28), REDS = RGB(0.62, 0.02, 0.015), YEL = RGB(0.8, 0.52, 0.01), WHITEC = RGB(0.78, 0.78, 0.76), BLUED = RGB(0.02, 0.05, 0.3), BLUES = RGB(0.02, 0.07, 0.34);
const dimOf = (z: number[], r: number, arch: number, x: number, L: number, hw: number, pivot: number): Dim => ({ z, r, arch, x, pivot, hl: L, hw });
const span = (a: number, b: number, step: number) => { const n = Math.max(1, Math.round((b - a) / step)), o: number[] = []; for (let i = 0; i <= n; i++) o.push(a + (b - a) * i / n); return o; };
const uniq = (z: number[]) => [...new Set(z.map((v) => Math.round(v * 1000) / 1000))].sort((a, b) => a - b).filter((v, i, A) => i === 0 || v - A[i - 1] > 0.003);
type HT = (kh: number, z: number, y: number, x: number) => [THREE.Color, Mat] | null;
const CB = (): [THREE.Color, Mat] => [PAINT, M.paint];
/** alt gövde + kabin örgüsü. cz: kabin kesitleri; side: yan bant (0-3), top: tavan/ön/arka yüz; zx: alt gövdede tam oturması gereken z'ler (kapı kenarları) */
function hull(K: Kit, o: { nL: number[]; nm: number; ne: number; nC: number; cz: number[]; low?: (...a: Parameters<HT>) => ReturnType<HT> | undefined; side: HT; top: HT; corner?: [THREE.Color, Mat]; open: [number, number]; zx?: number[]; bow?: [number, number, number, number] }) {
  const B = K.B, S = B.S, L = S.L, zs: number[] = [], z0 = -(L - S.endR.rs), z1 = L - S.endF.rs, NH = o.nL.reduce((a, b) => a + b, 0), nSill = o.nL[0] + o.nL[1], nDeck = NH - o.nL[4], ne = K.near ? o.ne * 2 : K.lod ? o.ne : 2, D = K.near;
  for (let j = ne; j >= 1; j--) zs.push(-(L - S.endR.rs + S.endR.rs * Math.sin((j / ne) * Math.PI / 2) * 0.997));
  zs.push(...uniq([...span(z0, z1, (z1 - z0) / (D ? o.nm * 2 : K.lod ? o.nm : 3)), ...(o.zx ?? [])]));
  for (let j = 1; j <= ne; j++) zs.push(L - S.endF.rs + S.endF.rs * Math.sin((j / ne) * Math.PI / 2) * 0.997);
  const full = (h: number[][], z: number, closed: boolean) => { const r = h.map((p) => [p[0], p[1], z]); for (let k = h.length - 2; k >= (closed ? 1 : 0); k--) r.push([-h[k][0], h[k][1], z]); return r; };
  const rows = zs.map((z) => full(B.lowerRing(z, o.nL), z, true)), yMid = (z: number) => { const d = B.dims(z); return (d.y0 + d.y1) / 2; };
  skin(rows, true, (i, k, x, y, z) => { const kh = k < NH ? k : 2 * NH - 1 - k; const q = o.low?.(kh, z, y, x); if (q === null) return null; if (kh < nSill) return [PLASTIC, M.trimCut]; if (kh >= nDeck && zs[i] > o.open[0] && zs[i + 1] < o.open[1]) return null; return q ?? [PAINT, M.body]; }, K.b, (p) => [0, yMid(p[2]), p[2]]);
  for (const [ri, nz] of [[0, -1], [rows.length - 1, 1]] as [number, number][]) { const r = rows[ri], z = r[0][2], cy = yMid(z); for (let k = 0; k < r.length; k++) { const a = r[k], c = r[(k + 1) % r.length]; for (const q of nz > 0 ? [[0, cy, z], a, c] : [[0, cy, z], c, a]) { K.b.pos.push(q[0], q[1], q[2]); K.b.nor.push(0, 0, nz); K.b.col.push(1, 1, 1); K.b.mat.push(...M.paint); } } }
  const nC = D ? o.nC + 1 : K.lod ? o.nC : 1, MC = 4 + nC + 5, cz = D ? uniq(o.cz.flatMap((v, i) => (i && v - o.cz[i - 1] > 0.3 ? span(o.cz[i - 1], v, 0.3) : [v]))) : o.cz, bw = o.bow;
  const cab = cz.map((z) => full(B.cabRing(z, nC), z, false)).map((r) => (bw ? r.map((p) => { const c = B.cabDims(p[2]), q = Math.max(0, 1 - (p[0] / Math.max(0.2, c.wr - c.rc * 0.5)) ** 2), t = Math.min(1, Math.max(0, (p[2] - bw[1]) / 0.35)), u = Math.min(1, Math.max(0, (bw[3] - p[2]) / 0.2)); return [p[0], p[1], p[2] + bw[0] * q * t - bw[2] * q * u]; }) : r)), ym = S.SH[0][1];
  const cen = (p: number[]) => [0, ym, p[2] * 0.8], tg: TagOf = (i, k, x, y) => { const kh = k < MC ? k : 2 * MC - 1 - k, z = (cz[i] + cz[i + 1]) / 2; if (kh < 4) return o.side(kh, z, y, x); if (kh <= 4 + nC) return o.corner ?? CB(); return o.top(kh, z, y, x); };
  skin(cab, false, D ? splitGlass(tg, false) : tg, K.b, cen); if (D) skin(cab, false, splitGlass(tg, true), K.g, cen);
}
/** tekerlekler + yuva kaplaması */
function running(K: Kit, d: Dim, xw: number, w: number, twin: number[] = [], prof = 0.6, rim: 'truck' | 'steel' | 'cap' = 'truck') { wheelsAt(K, d, xw, w, rim, prof, twin); K.liners(d, Math.max(0.2, d.r - 0.12), d.x - 0.05); }
const rig = (K: Kit, dim: Dim): Rig => ({ ...K.done(), dim });
const inside = (K: Kit) => K.lod > 0 && !(LITE.on && K.lod < 2);
/** kamyon/otobüs aynası: kollar üstünde uzun kutu */
function mirrors(K: Kit, x: number, y: number, z: number, w = 0.12, h = 0.2, c = PLASTIC) { if (K.lod === 0) return; for (const s of [-1, 1]) K.add(bone([s * (x - 0.14), y + h * 0.45, z - 0.04], [s * x, y + h * 0.45, z], 0.014, 0.014, PLASTIC, M.trim, 5), bone([s * (x - 0.14), y - h * 0.45, z - 0.04], [s * x, y - h * 0.45, z], 0.014, 0.014, PLASTIC, M.trim, 5), rbox(w * 2, h * 1.5, 0.1, 0.04, s * (x + w * 0.4), y, z, c, c === PAINT ? M.paint : M.gloss, 0, K.near ? 2 : 1), tag(new THREE.PlaneGeometry(w * 1.6, h * 1.2).rotateY(Math.PI).translate(s * (x + w * 0.4), y, z - 0.052), RGB(0.55, 0.6, 0.66), M.chrome)); }
const seat = (x: number, y: number, z: number, w: number, c = RGB(0.035, 0.05, 0.075), m: Mat = M.cloth) => [tag(new THREE.BoxGeometry(w, 0.1, 0.42).translate(x, y - 0.05, z), c, m), tag(new THREE.BoxGeometry(w, 0.66, 0.08).rotateX(-0.14).translate(x, y + 0.3, z - 0.24), c, m)];
const who = (id: string, x: number, y: number, z: number, lit = false) => figure(id, x, y, z).map((g) => { if (lit) { const a = g.attributes.aMat; for (let i = 0; i < a.count; i++) a.setZ(i, M.inner[2]); } return g; });
/** arka stop grubu ve plaka (kasalı araçlar) */
function rearLamps(K: Kit, x: number, y: number, z: number, h = 0.13) { for (const s of [-1, 1]) K.add(rbox(0.36, h, 0.05, 0.02, s * x, y, z, PLASTIC, M.gloss), tag(new THREE.BoxGeometry(0.14, h * 0.7, 0.03).translate(s * (x + 0.09), y, z - 0.02), REDC, M.tail), tag(new THREE.BoxGeometry(0.08, h * 0.7, 0.03).translate(s * (x - 0.03), y, z - 0.02), AMBC, M.blink), tag(new THREE.BoxGeometry(0.06, h * 0.7, 0.03).translate(s * (x - 0.115), y, z - 0.02), RGB(0.5, 0.5, 0.52), M.rev)); K.plate(-1, y, 0.52, 0.112, z - 0.015); }
/** arka yüzün (x, y) noktasındaki z'si: kabin kesitlerinin arka eğimi + kavis (bow) */
function rearZ(B: BodyShape, x: number, y: number, bow: number) { const L = B.S.L; let lo = -L + 0.004, hi = -L + 0.6; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (B.roofY(m, x) < y) lo = m; else hi = m; } const c = B.cabDims(lo), q = Math.max(0, 1 - (x / Math.max(0.2, c.wr - c.rc * 0.5)) ** 2); return lo - bow * q; }
/** arka cam: yüzeyi izleyen koyu çerçeve ve cam. xs: cam ortaları */
function rearPane(K: Kit, w: number, h: number, y0: number, xs: number[], bow = 0) {
  if (!K.lod) { for (const x of xs) K.add(tag(new THREE.PlaneGeometry(w, h).rotateY(Math.PI).translate(x, y0 + h / 2, rearZ(K.B, x, y0 + h / 2, bow) - 0.03), BLACK, M.gloss)); return; }
  const nx = K.near ? 10 : 5, ny = K.near ? 5 : 3, put = (x0: number, x1: number, a: number, b: number, e: number, c: THREE.Color, m: Mat) => { const rows: number[][][] = []; for (let i = 0; i <= nx; i++) { const r: number[][] = []; for (let k = 0; k <= ny; k++) { const x = lerp(x0, x1, i / nx), y = lerp(a, b, k / ny); r.push([x, y, rearZ(K.B, x, y, bow) - e]); } rows.push(r); } skin(rows, false, one(c, m), K.b, (p) => [p[0], p[1], 0]); };
  for (const x of xs) { put(x - w / 2 - 0.045, x + w / 2 + 0.045, y0 - 0.045, y0 + h + 0.045, 0.008, BLACK, M.gloss); put(x - w / 2, x + w / 2, y0, y0 + h, 0.014, RGB(0.02, 0.024, 0.028), [0.05, 0.4, 0, 0]); }
}
/** far takımı: muhafaza, mercekler, gündüz farı, sinyal */
function lamp(K: Kit, g0: number, g1: number, y0: number, y1: number, slant = 0) {
  const f = outline({ g: [g0, g1], top: [[0, y1], [1, y1 + slant]], bot: [[0, y0], [1, y0 + slant * 0.7]] }); if (!K.lod) { K.band(1, f, LAMPC, M.head, 0.01, 3, 1); return; } K.band(1, f, RGB(0.02, 0.021, 0.024), M.lens, 0.006, 10, 3);
  if (K.near) { const h = (y1 - y0) * 0.36; for (const u of [0.24, 0.52]) { const q = f(u, 0.55); K.disc(1, q[0], q[1], h * 1.2, CHROMEC, M.chrome, 0.009, 0.002, h * 0.9); K.disc(1, q[0], q[1], h, LAMPC, M.head, 0.012, 0.012); } } else K.band(1, sub(f, 0.1, 0.66, 0.25, 0.85), LAMPC, M.head, 0.012, 4, 1);
  K.band(1, sub(f, 0.05, 0.92, 0.05, 0.16), LAMPC, M.drl, 0.013, 8, 1); K.band(1, sub(f, 0.72, 0.93, 0.26, 0.85), AMBC, M.blink, 0.012, 3, 1);
}

// ---------- panelvan gövdesi: minibüs, dolmuş, okul servisi, kargo, ambulans ----------
const vanShape = (L: number, hw: number, roof: number, d: Dim) => makeShape({
  L, SH: [[-L, 1.14], [0.6, 1.14], [L - 1.4, 1.1], [L - 0.75, 1.01], [L - 0.25, 0.91], [L, 0.84]], FLOOR: [[-L, 0.42], [-L + 0.3, 0.3], [L - 0.4, 0.28], [L, 0.36]], PLAN: [[-L, hw - 0.02], [-L + 0.6, hw], [L - 1.2, hw], [L - 0.5, hw - 0.015], [L, hw - 0.05]], CROWN: [[-L, 0.01], [L - 1.8, 0.02], [L - 1.1, 0.05], [L - 0.5, 0.07], [L, 0.03]],
  endF: { rs: 0.2, yn: 0.56, rp: 0.5, pmin: 0.68, ms: 2.9, mp: 2.6 }, endR: { rs: 0.06, yn: 0.78, rp: 0.13, pmin: 0.94, ms: 2.6, mp: 2.4 },
  RAIL: [[-L + 0.03, 1.15], [-L + 0.09, roof - 0.32], [-L + 0.18, roof - 0.18], [L - 1.95, roof - 0.15], [L - 1.6, roof - 0.27], [L - 0.7, 1.02]], TOPC: [[-L + 0.01, 1.16], [-L + 0.08, roof - 0.24], [-L + 0.2, roof - 0.04], [L - 2.1, roof], [L - 1.7, roof - 0.1], [L - 0.52, 1.035]],
  bulge: 0.02, lean: 0.1, rc: 0.09, bow: 0.02, gfr: [0, 0.05, 0.5, 0.92, 1], zq: [0, 6], inR: 0.03, inS: 0.012, rsx: 0.022, rsy: 0.03, crease: [[0.7, 0.01, 0.16], [0.25, 0.012, 0.2]], fender: { z: d.z, r: d.r, arch: d.arch, f: 0.014 },
});
function vanFace(K: Kit, B: BodyShape, d: Dim) {
  const L = B.S.L; lamp(K, 0.46, 0.98, 0.7, 0.85, 0.07); K.arch(d, 0.02, 0.006, PAINT, M.paint, 0.34);
  if (K.lod) { K.band(1, (s, t) => [lerp(0, 0.42 + 0.03 * t, s), lerp(0.6, 0.79, t)], BLACK, M.dark, 0.006, 8, 2); if (K.near) { for (let i = 0; i < 5; i++) K.band(1, boxS(0, 0.42, 0.615 + i * 0.036, 0.63 + i * 0.036), GREYP, M.gloss, 0.013, 6, 1); K.disc(1, 0, 0.7, 0.05, CHROMEC, M.chrome, 0.02, 0.006); } K.band(1, (s, t) => [lerp(0, 0.66 - 0.05 * t, s), lerp(0.34, 0.47, t)], BLACK, M.dark, 0.006, 8, 2); K.band(-1, boxS(0, 1.18, 0.42, 0.57), PLASTIC, M.trimCut, 0.02, 10, 2); }
  K.plate(1, 0.54); K.plate(-1, 0.72);
  const T = outline({ g: [0.84, 0.98], top: [[0, 1.16], [1, 1.16]], bot: [[0, 0.72], [1, 0.72]] }); if (!K.lod) K.band(-1, T, REDC, M.tail, 0.01, 2, 1); else { K.band(-1, T, REDD, M.lens, 0.007, 3, 4); K.band(-1, sub(T, 0.1, 0.9, 0.62, 0.95), REDC, M.tail, 0.012, 2, 2); K.band(-1, sub(T, 0.1, 0.9, 0.36, 0.56), AMBC, M.blink, 0.012, 2, 1); K.band(-1, sub(T, 0.1, 0.9, 0.08, 0.3), RGB(0.5, 0.5, 0.52), M.rev, 0.012, 2, 1); }
  if (K.near) { K.band(-1, boxS(0, 0.007, 0.6, 1.12), BLACK, M.dark, 0.0035, 1, 3); K.side((s, t) => [lerp(-L + 0.2, L - 0.85, s), 0.6 + t * 0.05], PLASTIC, M.trimCut, 0.012, 20, 1); K.side((s, t) => [lerp(-L + 0.3, L - 2.1, s), 1.02 + t * 0.018], BLACK, M.dark, 0.003, 12, 1); const cw = L - 0.52; K.top((a, t) => [lerp(0, 0.78, a), cw + 0.12 * (1 - a * a) + t * 0.08], PLASTIC, M.trim, 0.005, 10, 1); for (const [x0, x1] of [[0.62, 0.0], [-0.1, -0.72]]) K.add(rbox(Math.abs(x1 - x0), 0.014, 0.016, 0.004, (x0 + x1) / 2, B.topY(cw, 0) + 0.05, cw + 0.07, BLACK, M.trim)); }
}
/** kind: 'mini' minibüs hattı · 'dolmus' sarı dolmuş · 'okul' servis · 'kargo' panelvan · 'amb' ambulans */
export function van(kind: 'mini' | 'dolmus' | 'okul' | 'kargo' | 'amb', lod: Lod): Rig {
  const LEN = { mini: 2.95, dolmus: 2.7, okul: 2.95, kargo: 2.8, amb: 2.8 }[kind], roof = { mini: 2.62, dolmus: 2.3, okul: 2.62, kargo: 2.5, amb: 2.6 }[kind], hw = kind === 'dolmus' ? 0.98 : 1.01, L = LEN, zf = L - 0.98, zr = -L + (kind === 'mini' || kind === 'okul' ? 1.25 : 1.12), d = dimOf([zf, zr], 0.355, 0.435, 0.6, L, hw, hw - 0.14), B = vanShape(L, hw, roof, d), K = new Kit(B, lod), D = K.near;
  const win = kind === 'mini' || kind === 'dolmus' || kind === 'okul', zc = L - 2.08, pil: number[][] = [[zc, zc + 0.1]]; if (win) for (let z = zc - 1.02; z > -L + 0.5; z -= 1.02) pil.push([z, z + 0.07]);
  const cz = uniq([...B.S.TOPC.map((q) => q[0]), ...B.S.RAIL.map((q) => q[0]), ...pil.flat(), -L + 0.14, -L + 0.3, L - 1.5, L - 1.2, L - 0.85, ...span(-L + 0.3, zc, 0.6), ...span(zc + 0.1, L - 0.6, 0.28)]);
  hull(K, { nL: [1, 1, D ? 7 : 4, 2, 2], nm: 16, ne: 4, nC: 2, cz, open: [win ? -L + 0.25 : zc - 0.1, L - 0.85], bow: [0.12, L - 1.68, 0, 0],
    side: (kh, z) => { const c = B.cabDims(z); if (c.yr - c.yb < 0.13 || z < (win ? -L + 0.28 : zc) || z > L - 0.84 || kh === 3) return CB(); if (kh === 0 || pil.some(([a, e]) => z > a && z < e)) return [BLACK, M.gloss]; return [GLASSC, kind === 'okul' ? M.tint : M.glass]; },
    top: (_k, z, y) => (z > L - 1.76 && y < roof - 0.06 ? [GLASSC, M.glass] : CB()) });
  if (kind !== 'kargo') rearPane(K, win ? 1.42 : 0.62, 0.56, 1.36, win ? [0] : [-0.4, 0.4]);
  vanFace(K, B, d); running(K, d, hw - 0.14, 0.225, [], 0.64, kind === 'kargo' ? 'steel' : 'cap'); K.mirror(L - 1.18, 1.3, hw + 0.13, 1.35, PLASTIC, 1.5);
  if (D) { K.seam(L - 0.98, 0.42, L - 1.02, 1.04); K.seam(zc + 0.05, 0.42, zc + 0.05, 1.07); K.handle(zc + 0.22, 1.0, PLASTIC); if (kind !== 'amb') { K.seam(zc - 1.2, 0.42, zc - 1.2, 1.07); K.handle(zc - 0.14, 1.0, PLASTIC); } }
  if (kind === 'mini' || kind === 'dolmus') { // ön camda ışıklı güzergâh, tavanda tabela
    const y = roof - 0.42, z = L - 1.52; K.decal([[-0.46, y - 0.06, z], [0.46, y - 0.06, z], [0.46, y + 0.06, z - 0.02], [-0.46, y + 0.06, z - 0.02]], [0, 0.2, 1], 'dolm', M.litDecal); if (kind === 'dolmus' && lod) { K.add(rbox(0.62, 0.15, 0.2, 0.04, 0, roof + 0.05, 0.35, BLACK, M.gloss)); for (const e of [1, -1]) K.decal(e > 0 ? [[-0.28, roof, 0.455], [0.28, roof, 0.455], [0.28, roof + 0.1, 0.455], [-0.28, roof + 0.1, 0.455]] : [[0.28, roof, 0.245], [-0.28, roof, 0.245], [-0.28, roof + 0.1, 0.245], [0.28, roof + 0.1, 0.245]], [0, 0, e], 'dolm', M.litDecal); K.side((s, t) => [lerp(-L + 0.2, L - 1.1, s), 0.9 + t * 0.05], BLACK, M.gloss, 0.005, 10, 1); }
    else if (lod) K.side((s, t) => [lerp(-L + 0.15, L - 1.1, s), 0.86 + t * 0.12], WHITEC, M.gloss, 0.005, 10, 1);
  }
  if (kind === 'okul') { K.side((s, t) => [lerp(-L + 0.15, L - 0.7, s), 0.8 + t * 0.1], YEL, M.gloss, 0.005, 12, 1); const y = roof - 0.13; K.decal([[0.3, y - 0.42, -L - 0.01], [-0.3, y - 0.42, -L - 0.01], [-0.3, y - 0.27, -L + 0.0], [0.3, y - 0.27, -L + 0.0]], [0, 0, -1], 'okul'); K.decal([[-0.34, 0.95, L - 0.33], [0.34, 0.95, L - 0.33], [0.34, 1.0, L - 0.5], [-0.34, 1.0, L - 0.5]], [0, 1, 0.4], 'okul') }
  if (kind === 'kargo') { for (const s of [1, -1] as const) K.text(s, -1.0, 1.55, 2.0, 0.42, 'kargo', 0.012); K.side((s, t) => [lerp(-L + 0.15, L - 1.0, s), 0.76 + t * 0.09], YEL, M.gloss, 0.005, 12, 1); if (D) K.band(-1, boxS(0, 0.006, 1.1, roof - 0.3), BLACK, M.dark, 0.0035, 1, 4); }
  if (kind === 'amb') {
    K.wall((s, t) => [lerp(-L + 0.12, L - 0.62, s), 0.86 + t * 0.2], REDS, M.gloss, 0.006, 16, 1); K.band(-1, boxS(0, 0.84, 0.86, 1.04), REDS, M.gloss, 0.008, 4, 1); for (const s of [1, -1] as const) { K.text(s, -1.0, 1.96, 1.7, 0.36, 'ambulans', 0.012); K.text(s, -1.95, 1.5, 0.7, 0.3, '112', 0.012); } K.wall((s, t) => [lerp(-0.35, 0.4, s), 1.34 + t * 0.42], BLACK, M.tint, 0.006, 3, 2);
    K.add(rbox(1.5, 0.1, 0.36, 0.04, 0, roof + 0.03, L - 2.12, BLACK, M.gloss)); for (const s of [-1, 1]) { K.add(rbox(0.62, 0.13, 0.3, 0.05, s * 0.42, roof + 0.12, L - 2.12, BLUED, M.blue), rbox(0.05, 0.08, 0.12, 0.02, s * 0.3, 0.68, L - 0.02, BLUED, s > 0 ? M.blue : M.blue)); if (lod) K.add(rbox(0.05, 0.09, 0.2, 0.02, s * (hw - 0.05), roof - 0.2, -L + 0.5, BLUED, M.blue)); }
  }
  if (inside(K)) {
    K.add(tag(new THREE.BoxGeometry(hw * 1.74, 0.03, L * 1.75).translate(0, 0.52, -0.1), RUBBER, M.cloth), rbox(hw * 1.7, 0.22, 0.46, 0.06, 0, 1.06, L - 1.02, PLASTIC, M.soft), ...steerWheel(0.44, 1.12, L - 1.38, 0.55, 0.2, D)); const zs = L - 1.72; K.add(...seat(0.44, 0.84, zs, 0.52), ...seat(-0.44, 0.84, zs, 0.52), ...who(kind === 'amb' || kind === 'kargo' ? 'truck' : 'd3', 0.44, 0.84, zs));
    if (win) { let n = 0; for (let z = zs - 0.95; z > -L + 0.45; z -= 0.84) for (const x of [-0.5, 0.5]) { K.add(...seat(x, 0.84, z, 0.8)); if ((n * 7 + (x > 0 ? 2 : 0)) % 5 < 3) K.add(...who('b' + (1 + ((n * 3 + (x > 0 ? 1 : 0)) % 6)), x + (n % 2 ? 0.16 : -0.12), 0.84, z)); n++; } } else K.add(tag(new THREE.PlaneGeometry(hw * 1.7, 1.2).translate(0, 1.5, zc), GREYP, M.soft));
  }
  return rig(K, d);
}

// ---------- otobüsler ----------
interface BusO { L: number; hw: number; roof: number; belt: number; axles: number[]; r: number; twin: number[]; doors: number[]; pil: number; corner: THREE.Color; flatR?: boolean; flatF?: boolean; tint?: boolean; ad?: string; coach?: boolean; ac?: number[][]; rows: number; sign?: string; signY?: number }
function bus(o: BusO, lod: Lod): Rig {
  const { L, hw, roof, belt } = o, d = dimOf(o.axles, o.r, o.r + 0.115, hw - 0.48, L, hw, hw - 0.19), fl = 0.33, top = roof - 0.06, D = lod === 2, G = o.tint ? M.tint : M.busglass, dw = 0.62, wf = o.flatF ? 0.02 : 0.42;
  const B = makeShape({
    L, SH: [[-L, belt], [L, belt]], FLOOR: [[-L, o.flatR ? fl : 0.46], [-L + 0.4, fl + 0.01], [L - 0.4, fl], [L, o.flatF ? fl : 0.4]], PLAN: [[-L, hw - (o.flatR ? 0 : 0.03)], [-L + 0.5, hw], [L - 0.6, hw], [L, hw - (o.flatF ? 0 : 0.03)]], CROWN: [[-L, 0.01], [L, 0.01]],
    endF: o.flatF ? { rs: 0.01, yn: 0.72, rp: 0.01, pmin: 0.99, ms: 3, mp: 3 } : { rs: 0.14, yn: 0.72, rp: 0.36, pmin: 0.88, ms: 2.6, mp: 2.4 }, endR: o.flatR ? { rs: 0.01, yn: 0.72, rp: 0.01, pmin: 0.99, ms: 3, mp: 3 } : { rs: 0.08, yn: 0.72, rp: 0.22, pmin: 0.93, ms: 2.6, mp: 2.4 },
    RAIL: [[-L + 0.02, belt + 0.01], [-L + (o.flatR ? 0.025 : 0.07), top - 0.5], [-L + (o.flatR ? 0.03 : 0.24), top - 0.12], [L - wf - 0.1, top - 0.1], [L - wf * 0.6, top - 0.46], [L - (o.flatF ? 0.015 : 0.06), belt + 0.01]], TOPC: [[-L + 0.005, belt + 0.02], [-L + (o.flatR ? 0.012 : 0.05), top - 0.4], [-L + (o.flatR ? 0.02 : 0.27), roof - 0.02], [L - wf - 0.24, roof], [L - wf * 0.72, roof - 0.2], [L - wf * 0.36, roof - 0.64], [L - (o.flatF ? 0.005 : 0.02), belt + 0.02]],
    bulge: 0.008, lean: 0.025, rc: 0.15, bow: 0.01, gfr: [0, 0.02, 0.42, o.coach ? 0.86 : 0.82, 1], zq: [0, 24], inR: 0.02, inS: 0.008, rsx: 0.016, rsy: 0.02, fender: { z: d.z, r: d.r, arch: d.arch, f: 0.008 },
  });
  const K = new Kit(B, lod), pil: number[][] = []; for (let z = -L + (o.flatR ? 0.3 : 1.05); z < L - 1.2; z += o.pil) pil.push([z, z + (o.tint ? 0.035 : 0.075)]);
  const ds = o.doors.flatMap((z) => [z - dw, z + dw]), inDoor = (z: number) => o.doors.some((q) => Math.abs(z - q) < dw), G0 = -L + (o.flatR ? 0.1 : 0.55), G1 = L - (o.flatF ? 0.1 : 0.3);
  const cz = uniq([...B.S.TOPC.map((q) => q[0]), ...B.S.RAIL.map((q) => q[0]), ...(lod ? pil.flat() : []), ...ds, G0, G1, -L + 0.17, L - 0.09, L - 0.8]);
  hull(K, { nL: [1, 1, D ? 6 : 3, 1, 1], nm: 22, ne: 3, nC: 3, cz, open: [-L + 0.3, L - 0.3], corner: [o.corner, o.corner === PAINT ? M.paint : M.gloss], zx: ds, bow: o.flatF ? undefined : [0.13, L - 0.5, 0.03, -L + 0.3],
    low: lod ? (_k, z, y, x) => (x < 0 && inDoor(z) && y > fl + 0.03 ? null : undefined) : undefined,
    side: (kh, z, _y, x) => { if (lod && x < 0 && inDoor(z) && kh < 3) return null; if (z < G0 || z > G1) return z > 0 && !o.flatF ? [BLACK, M.gloss] : CB(); if (kh === 3) return o.tint ? [BLACK, M.gloss] : CB(); if (kh === 0 || (lod > 0 && pil.some(([a, e]) => z > a && z < e))) return [BLACK, M.gloss]; return [GLASSC, G]; },
    top: (_k, z, y) => (o.flatF && z > L - 0.03 ? null : z > L - 0.3 && y < roof - 0.34 && !o.flatF ? [GLASSC, M.glass] : z > L - 0.6 && !o.flatF ? [BLACK, M.gloss] : o.flatR && z < -L + 0.03 ? null : z < -L + 0.07 ? CB() : [o.corner, o.corner === PAINT ? M.paint : M.gloss]) });
  if (!o.flatR) rearPane(K, hw * 1.5, o.coach ? 0.85 : 0.68, belt + (o.coach ? 0.55 : 0.5), [0], 0.03);
  running(K, d, hw - 0.19, 0.28, o.twin); K.arch(d, 0.03, 0.006, PLASTIC, M.trim, fl + 0.06);
  // ön ve arka yüz
  if (!o.flatF) {
    if (lod) { K.band(1, boxS(0, 1.24, belt - 0.2, belt + 0.02), BLACK, M.gloss, 0.006, 10, 1); K.band(1, boxS(0, 1.32, 0.4, 0.56), PLASTIC, M.trim, 0.014, 10, 2); if (D) { K.band(1, boxS(0, 0.5, 0.58, 0.74), BLACK, M.dark, 0.006, 5, 2); for (let i = 0; i < 4; i++) K.band(1, boxS(0, 0.49, 0.595 + i * 0.036, 0.61 + i * 0.036), GREYP, M.gloss, 0.013, 4, 1); K.disc(1, 0, belt - 0.09, 0.06, CHROMEC, M.chrome, 0.016, 0.006); } }
    lamp(K, 0.66, 1.18, 0.64, 0.82, 0.05); K.plate(1, 0.48, 0.52, 0.112, L + 0.03); mirrors(K, hw + 0.2, o.coach ? roof - 0.95 : roof - 0.8, L + 0.12, 0.11, 0.28); for (const s of [-1, 1]) if (lod) K.add(bone([s * (hw - 0.12), roof - 0.3, L - 0.42], [s * (hw + 0.2), (o.coach ? roof - 0.95 : roof - 0.8) + 0.2, L + 0.1], 0.028, 0.022, PLASTIC, M.trim, 6));
    if (D) for (const [x0, x1] of [[0.98, 0.06], [-0.06, -0.98]]) K.add(bone([x1 * 0.2, belt + 0.02, L + 0.1], [(x0 + x1) / 2, belt + 0.36, L + 0.07], 0.012, 0.01, BLACK, M.trim, 5), rbox(0.9, 0.018, 0.02, 0.005, (x0 + x1) / 2, belt + 0.3, L + 0.085, BLACK, M.trim));
    if (!o.coach) { const y = o.signY ?? roof - 0.26, z = L - 0.17, h = 0.125; K.add(rbox(2.0, h * 2 + 0.07, 0.22, 0.03, 0, y - 0.05, z - 0.1, BLACK, M.gloss, -0.5)); const P = (x: number, v: number) => [x, y + v * h * 0.88 + 0.014, z - v * h * 0.48 + 0.014]; K.decal([P(-0.92, -1), P(0.92, -1), P(0.92, 1), P(-0.92, 1)], [0, 0.5, 0.86], o.sign ?? 'sign', M.litDecal); }
  }
  if (!o.flatR) {
    if (lod) { K.band(-1, boxS(0, 0.86, 0.72, belt + 0.1), BLACK, M.dark, 0.006, 5, 2); if (D) for (let i = 0; i < 6; i++) K.band(-1, boxS(0, 0.84, 0.75 + i * 0.066, 0.775 + i * 0.066), GREYB, M.trim, 0.012, 4, 1); K.band(-1, boxS(0, 1.3, 0.42, 0.56), PLASTIC, M.trim, 0.014, 8, 1); }
    const T = outline({ g: [1.0, 1.17], top: [[0, belt + 0.12], [1, belt + 0.12]], bot: [[0, 0.62], [1, 0.62]] }); if (!lod) K.band(-1, T, REDC, M.tail, 0.01, 1, 1); else { K.band(-1, T, REDD, M.lens, 0.008, 2, 3); K.band(-1, sub(T, 0.1, 0.9, 0.66, 0.96), REDC, M.tail, 0.013, 2, 2); K.band(-1, sub(T, 0.1, 0.9, 0.36, 0.6), AMBC, M.blink, 0.013, 2, 1); K.band(-1, sub(T, 0.1, 0.9, 0.06, 0.3), RGB(0.5, 0.5, 0.52), M.rev, 0.013, 2, 1); }
    K.plate(-1, 0.63); if (lod && !o.coach) { const y = belt + 1.0, z = rearZ(B, 0, y + 0.07, 0.03) - 0.024; K.decal([[0.5, y, z], [-0.5, y, z], [-0.5, y + 0.126, z + 0.004], [0.5, y + 0.126, z + 0.004]], [0, 0, -1], o.sign ?? 'sign', M.litDecal); }
  }
  // kapılar: iki kanat, durakta yana kayar
  if (lod) for (const z of o.doors) {
    K.add(rbox(0.05, 0.06, dw * 2 + 0.06, 0.012, -hw + 0.01, belt + (B.cabDims(z).yr - belt) * (o.coach ? 0.8 : 0.78), z, BLACK, M.gloss)); const yt = belt + (B.cabDims(z).yr - belt) * 0.8, h = yt - fl - 0.05, cy = fl + 0.03 + h / 2;
    for (const s of [1, -1]) { const m = (q: Mat): Mat => [q[0], q[1], q[2], s > 0 ? W.doorF : W.doorR], zc = z + s * dw / 2, wd = dw - 0.02, x = -hw - 0.004; K.add(tag(new THREE.BoxGeometry(0.03, h, wd).translate(x + 0.02, cy, zc), BLACK, m(M.gloss)), tag(new THREE.BoxGeometry(0.012, h * 0.86, wd - 0.1).translate(x + 0.002, cy + 0.03, zc), RGB(0.05, 0.06, 0.07), m([0.05, 0.4, o.tint ? 0 : M.inner[2], 0]))); if (D) K.add(tag(new THREE.CylinderGeometry(0.014, 0.014, 0.7, 6).translate(x - 0.02, 1.25, z + s * 0.06), YEL, m(M.gloss))); }
  }
  if (D) { for (const [a, b] of [[-L + 0.9, -L + 1.6], [L - 3.6, L - 2.4]]) if (a > -L + 0.4 && !o.flatF) K.side((s, t) => [lerp(a, b, s), fl + 0.12 + t * 0.008], BLACK, M.dark, 0.003, 6, 1); for (let z = -L + 1.2; z < L - 1; z += o.coach ? 1.25 : 1.6) if (!d.z.some((q) => Math.abs(z - q) < d.arch + 0.1)) K.seam(z, fl + 0.14, z, belt - 0.06, 0.012); }
  if (o.ad && lod) for (const s of [1, -1] as const) { const z = s > 0 ? -0.1 : o.doors.length > 1 ? (o.doors[1] + d.z[1]) / 2 + 0.05 : 0; const free = s > 0 ? 3.4 : 1.7; K.text(s, z, (fl + belt) / 2 + 0.1, free, free / 6.2, o.ad, 0.012); }
  for (const [z, len, w, h] of o.ac ?? []) K.add(rbox(w, h, len, 0.07, 0, roof + h / 2 - 0.05, z, OFFW, M.trim, 0, D ? 2 : 1), ...(D ? [rbox(w * 0.7, 0.02, len * 0.7, 0.005, 0, roof + h - 0.045, z, GREYB, M.trim)] : []));
  // içerisi: döşeme, aydınlatılmış tavan, koltuklar, direkler, yolcular
  if (inside(K)) {
    const yf = o.coach ? 1.0 : 0.42, SC = o.coach ? RGB(0.12, 0.02, 0.03) : RGB(0.03, 0.09, 0.2), I = M.inner; K.add(tag(new THREE.BoxGeometry(hw * 1.88, 0.03, L * 1.93).translate(0, yf, 0), RGB(0.05, 0.05, 0.055), I), tag(new THREE.BoxGeometry(0.5, 0.02, L * 1.7).translate(0, roof - 0.17, 0), RGB(0.75, 0.72, 0.62), I));
    if (!o.flatF) { K.add(rbox(hw * 1.7, 0.34, 0.5, 0.08, 0, belt - 0.02, L - 0.48, PLASTIC, M.soft), ...steerWheel(0.68, belt + 0.12, L - 0.86, 0.95, 0.24, D), ...seat(0.68, belt - 0.06, L - 1.2, 0.55), ...who('busd', 0.68, belt - 0.06, L - 1.2, true)); if (!o.coach) K.add(tag(new THREE.BoxGeometry(1.1, 1.0, 0.03).translate(0.62, belt + 0.3, L - 1.62), RGB(0.1, 0.1, 0.11), I)); }
    let n = 0; const zs = L - (o.flatF ? 0.7 : 2.2), ys = yf + 0.5; for (let i = 0; i < o.rows; i++) { const z = zs - i * 0.88; if (z < -L + 0.6) break; for (const x of [-hw * 0.56, hw * 0.56]) { if (x < 0 && o.doors.some((q) => Math.abs(z - q) < 0.95)) continue; K.add(...seat(x, ys, z, 0.86, SC, I)); const k = (n * 7 + 3) % 5; if (k < 3) K.add(...who('b' + (1 + ((n * 5 + 2) % 6)), x + (k - 1) * 0.2, ys, z, true)); n++; } }
    if (!o.coach) for (let z = L - 2.0; z > -L + 0.8; z -= 1.55) K.add(bone([-0.3, yf, z], [-0.3, roof - 0.2, z], 0.018, 0.018, YEL, I, 5)); if (!o.coach && D) for (const x of [-0.42, 0.42]) K.add(bone([x, roof - 0.38, L - 1.8], [x, roof - 0.38, -L + 0.6], 0.016, 0.016, YEL, I, 5));
  }
  return rig(K, d);
}
/** belediye otobüsü (12 m) */
export const cityBus = (lod: Lod) => bus({ L: 5.95, hw: 1.275, roof: 3.02, belt: 1.02, axles: [3.2, -2.75], r: 0.475, twin: [1], doors: [4.95, 0.25], pil: 1.42, corner: OFFW, ad: 'ad1', ac: [[1.6, 2.5, 1.9, 0.24], [-3.4, 1.7, 1.7, 0.2]], rows: 11 }, lod);
/** körüklü otobüs: ön ve arka bölüm ayrı örneklerdir; körük ikisinin arasında döner */
export function articFront(lod: Lod): Rig { const r = bus({ L: 5.15, hw: 1.275, roof: 3.04, belt: 1.02, axles: [2.4, -3.35], r: 0.475, twin: [1], doors: [4.15, -0.55], pil: 1.42, corner: OFFW, ad: 'ad2', flatR: true, ac: [[1.0, 2.5, 1.9, 0.24]], rows: 9 }, lod); return bellows(r, lod, -5.15, -1); }
export function articRear(lod: Lod): Rig { const r = bus({ L: 3.25, hw: 1.275, roof: 3.04, belt: 1.02, axles: [-0.95], r: 0.475, twin: [0], doors: [1.55], pil: 1.42, corner: OFFW, flatF: true, ac: [[-0.6, 2.2, 1.8, 0.22]], rows: 6 }, lod); return bellows(r, lod, 3.25, 1); }
/** dönme merkezi (mafsal) bölümün ucundan bu kadar ötede */
export const HITCH = 0.55;
function bellows(r: Rig, lod: Lod, z: number, dir: number): Rig {
  const p: THREE.BufferGeometry[] = [r.body], C = RGB(0.05, 0.052, 0.056), n = lod === 2 ? 5 : lod ? 3 : 1;
  for (let i = 0; i < n; i++) { const l = (HITCH - 0.05) / n; p.push(rbox(2.5 - (i % 2) * 0.1, 2.46, l * 0.98, 0.1, 0, 1.7, z + dir * (l * (i + 0.5)), C, M.trim)); }
  if (dir < 0) { const g = new THREE.CylinderGeometry(1.19, 1.19, 2.44, lod === 2 ? 28 : 14, 1).translate(0, 1.7, z - HITCH); p.push(tag(g, RGB(0.04, 0.042, 0.046), M.trim)); if (lod === 2) for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; p.push(tag(new THREE.BoxGeometry(0.05, 2.42, 0.05).translate(Math.cos(a) * 1.19, 1.7, z - HITCH + Math.sin(a) * 1.19), C, M.trim)); } }
  return { body: merge(p), glass: r.glass, dim: r.dim };
}
const merge = (p: THREE.BufferGeometry[]) => mergeGeometries(p)!;
/** midibüs (8,4 m) */
export const midiBus = (lod: Lod) => bus({ L: 4.2, hw: 1.15, roof: 2.86, belt: 1.05, axles: [2.35, -1.95], r: 0.42, twin: [1], doors: [3.25, -0.3], pil: 1.3, corner: PAINT, ac: [[0.4, 1.6, 1.5, 0.2]], rows: 7 }, lod);
/** tur otobüsü (12,3 m): yüksek döşeme, boydan boya koyu cam */
export function coach(lod: Lod): Rig {
  const r = bus({ L: 6.15, hw: 1.275, roof: 3.56, belt: 1.5, axles: [3.55, -2.5, -3.75], r: 0.5, twin: [1], doors: [5.1], pil: 1.7, corner: PAINT, tint: true, coach: true, ac: [[-1.2, 2.0, 1.7, 0.18]], rows: 12 }, lod), K = new Kit(makeShape(FLAT), lod);
  if (lod) for (const s of [1, -1] as const) { K.text(s, -0.4, 1.1, 2.7, 0.66, 'turizm', 0, M.decal, 1.293); for (let i = 0; i < 3; i++) { const z = 3.0 - i * 0.34; K.b.pos.push(...[[1.29, 0.45, z], [1.29, 0.45, z - 0.2], [1.29, 1.46, z - 0.75], [1.29, 0.45, z], [1.29, 1.46, z - 0.75], [1.29, 1.46, z - 0.55]].flatMap(([x, y, q]) => [s * (x + 0.002), y, q])); for (let k = 0; k < 6; k++) { const c = [BLUES, RGB(0.02, 0.24, 0.42), RGB(0.55, 0.04, 0.03)][i]; K.b.nor.push(s, 0, 0); K.b.col.push(c.r, c.g, c.b); K.b.mat.push(...M.gloss.slice(0, 3), 1); } } }
  const e = K.done(); return { body: lod ? merge([r.body, e.body]) : r.body, glass: r.glass, dim: r.dim };
}
const FLAT = { L: 1, SH: [[-1, 1], [1, 1]], FLOOR: [[-1, 0.3], [1, 0.3]], PLAN: [[-1, 1], [1, 1]], CROWN: [[-1, 0], [1, 0]], endF: { rs: 0.1, yn: 0.6, rp: 0.1, pmin: 0.9, ms: 3, mp: 3 }, endR: { rs: 0.1, yn: 0.6, rp: 0.1, pmin: 0.9, ms: 3, mp: 3 }, RAIL: [[-1, 1], [1, 1]], TOPC: [[-1, 1], [1, 1]], bulge: 0, lean: 0, rc: 0.05, bow: 0, gfr: [0, 0.1, 0.5, 0.9, 1], zq: [0, 9] as [number, number], inR: 0, inS: 0, rsx: 0.02, rsy: 0.02 };
/** üstü açık iki katlı gezi otobüsü (11,4 m) */
export function openTop(lod: Lod): Rig {
  const L = 5.7, hw = 1.27, r = bus({ L, hw, roof: 2.62, belt: 1.08, axles: [3.15, -2.55], r: 0.475, twin: [1], doors: [4.75], pil: 1.5, corner: PAINT, ac: [], rows: 9, sign: 'tour', signY: 2.44 }, lod), p: THREE.BufferGeometry[] = [], D = lod === 2, y0 = 2.5;
  // üst kat: korkuluk duvarları, ön siper camı, koltuklar, gezginler
  for (const s of [-1, 1]) { p.push(rbox(0.07, 0.95, L * 2 - 0.7, 0.03, s * (hw - 0.05), y0 + 0.42, -0.1, PAINT, M.paint, 0, D ? 2 : 1)); if (lod) p.push(rbox(0.09, 0.05, L * 2 - 0.7, 0.02, s * (hw - 0.05), y0 + 0.92, -0.1, STEELC, M.steel), rbox(0.012, 0.26, L * 2 - 1.2, 0.004, s * (hw - 0.012), y0 + 0.66, -0.1, RGB(0.6, 0.42, 0.02), M.gloss)); }
  p.push(rbox(hw * 2 - 0.1, 0.95, 0.07, 0.03, 0, y0 + 0.42, -L + 0.27, PAINT, M.paint), rbox(hw * 2 - 0.1, 0.72, 0.07, 0.03, 0, y0 + 0.3, L - 0.46, PAINT, M.paint), tag(new THREE.BoxGeometry(hw * 1.9, 0.03, L * 1.86).translate(0, y0 + 0.13, 0), RUBBER, M.cloth));
  const gl: THREE.BufferGeometry[] = [tag(new THREE.BoxGeometry(hw * 1.86, 0.62, 0.02).rotateX(-0.24).translate(0, y0 + 0.92, L - 0.52), GLASSC, M.glass)]; if (lod) p.push(rbox(hw * 1.9, 0.04, 0.05, 0.015, 0, y0 + 1.23, L - 0.6, STEELC, M.steel), rbox(0.95, 1.0, 1.5, 0.08, 0.62, y0 + 0.62, 2.7, PAINT, M.paint));
  if (lod) { let n = 0; for (let z = 3.9; z > -L + 0.9; z -= 0.86) for (const x of [-0.66, 0.66]) { if (x > 0 && z > 1.7 && z < 3.7) continue; p.push(...seat(x, y0 + 0.56, z, 0.88, RGB(0.02, 0.12, 0.25))); if (!(LITE.on && !D) && (n * 11 + 4) % 5 < 3) p.push(...who('b' + (1 + ((n * 5) % 6)), x + (n % 2 ? 0.2 : -0.18), y0 + 0.56, z)); n++; } }
  const K = new Kit(makeShape(FLAT), lod); for (const s of [1, -1] as const) if (lod) K.text(s, -0.3, y0 + 0.28, 3.9, 0.73, 'tour', 0, M.decal, hw - 0.008); const e = K.done();
  return { body: merge([r.body, ...p, ...(D ? [] : gl), ...(lod ? [e.body] : [])]), glass: r.glass ? merge([r.glass, ...gl]) : null, dim: r.dim };
}

// ---------- kamyonlar: öne oturan kabin + kasa ----------
/** kabin uzunluğu, yarı en, kuşak, tavan, taban; */
function cabover(K0: { lod: Lod }, len: number, hw: number, belt: number, roof: number, fl: number, stripe?: THREE.Color): Kit {
  const L = len / 2, B = makeShape({
    L, SH: [[-L, belt], [L - 0.35, belt - 0.02], [L, belt - 0.07]], FLOOR: [[-L, fl + 0.06], [L - 0.2, fl], [L, fl + 0.05]], PLAN: [[-L, hw - 0.01], [L - 0.5, hw], [L, hw - 0.05]], CROWN: [[-L, 0.01], [L, 0.02]],
    endF: { rs: 0.12, yn: (belt + fl) / 2, rp: 0.3, pmin: 0.88, ms: 2.7, mp: 2.4 }, endR: { rs: 0.05, yn: (belt + fl) / 2, rp: 0.07, pmin: 0.97, ms: 2.4, mp: 2.4 },
    RAIL: [[-L + 0.02, belt + 0.01], [-L + 0.06, roof - 0.32], [-L + 0.16, roof - 0.12], [L - 0.75, roof - 0.1], [L - 0.46, roof - 0.26], [L - 0.12, belt - 0.01]], TOPC: [[-L + 0.01, belt + 0.02], [-L + 0.05, roof - 0.22], [-L + 0.18, roof - 0.01], [L - 0.85, roof], [L - 0.5, roof - 0.12], [L - 0.04, belt - 0.03]],
    bulge: 0.014, lean: 0.06, rc: 0.11, bow: 0.015, gfr: [0, 0.05, 0.5, 0.9, 1], zq: [0, 4], inR: 0.02, inS: 0.01, rsx: 0.018, rsy: 0.025,
  }), K = new Kit(B, K0.lod), D = K.near, p0 = -L + 0.42, cz = uniq([...B.S.TOPC.map((q) => q[0]), ...B.S.RAIL.map((q) => q[0]), p0, p0 - 0.07, L - 0.32, L - 0.2, ...span(p0, L - 0.5, 0.35)]);
  hull(K, { nL: [1, 1, D ? 6 : 3, 1, 2], nm: 8, ne: 3, nC: 2, cz, open: [-L + 0.1, L - 0.1], bow: [0.09, L - 0.55, 0, 0],
    side: (kh, z) => { const c = B.cabDims(z); if (c.yr - c.yb < 0.16 || z < p0 || z > L - 0.16 || kh === 3) return CB(); return kh === 0 ? [BLACK, M.gloss] : [GLASSC, M.glass]; }, top: (_k, z) => (z > L - 0.51 ? [GLASSC, M.glass] : CB()) });
  const h = belt - fl, gw = hw * 0.62;
  if (K.lod) { K.band(1, (s, t) => [lerp(0, gw - 0.04 * (1 - t), s), lerp(fl + h * 0.4, fl + h * 0.76, t)], BLACK, M.dark, 0.006, 8, 2); if (D) { for (let i = 0; i < 5; i++) K.band(1, boxS(0, gw - 0.02, fl + h * (0.43 + i * 0.066), fl + h * (0.43 + i * 0.066) + 0.02), i === 2 ? CHROMEC : GREYP, i === 2 ? M.chrome : M.gloss, 0.014, 6, 1); K.disc(1, 0, fl + h * 0.85, 0.055, CHROMEC, M.chrome, 0.012, 0.008); } K.band(1, boxS(0, hw * 1.08, fl + 0.02, fl + h * 0.27), PLASTIC, M.trim, 0.02, 9, 2); }
  lamp(K, gw + 0.04, hw * 1.02, fl + h * 0.34, fl + h * 0.54, 0.02); K.plate(1, fl + h * 0.14, 0.52, 0.112, L + 0.03);
  if (D) { K.seam(p0 - 0.02, fl + 0.16, p0 - 0.02, belt - 0.03); K.seam(L - 0.28, fl + 0.2, L - 0.3, belt - 0.05); K.handle(p0 + 0.14, belt - 0.14, PLASTIC); for (const [x0, x1] of [[0.7, 0.06], [-0.06, -0.7]]) K.add(rbox(Math.abs(x0 - x1), 0.016, 0.018, 0.005, (x0 + x1) / 2, belt + 0.06, L + 0.03, BLACK, M.trim)); for (const s of [-1, 1]) K.add(rbox(0.2, 0.05, 0.3, 0.02, s * (hw - 0.1), fl - 0.12, L - 0.9, STEELC, M.steel)); K.roof((s, t) => [lerp(-0.0, hw * 0.7, s), L - 0.8 + t * 0.1], PLASTIC, M.gloss, 0.03, 6, 1); }
  if (stripe) K.wall((s, t) => [lerp(-L + 0.08, L - 0.2, s), lerp(fl + h * 0.5, fl + h * 0.64, t)], stripe, M.gloss, 0.005, 5, 1);
  if (inside(K)) K.add(tag(new THREE.BoxGeometry(hw * 1.8, 0.03, len * 0.6).translate(0, belt - 0.62, 0.1), RUBBER, M.cloth), rbox(hw * 1.76, 0.26, 0.36, 0.06, 0, belt - 0.08, L - 0.4, PLASTIC, M.soft), ...steerWheel(hw * 0.45, belt + 0.02, L - 0.7, 0.8, 0.22, D), ...seat(hw * 0.45, belt - 0.32, L - 1.08, 0.5), ...seat(-hw * 0.45, belt - 0.32, L - 1.08, 0.5), ...who('truck', hw * 0.45, belt - 0.32, L - 1.08));
  mirrors(K, hw + 0.14, belt + 0.34, L - 0.28, 0.09, 0.22);
  return K;
}
/** kabini yerine koyup kasa parçalarıyla birleştirir. Kabin yüzeyindeki yuva kesimi araç eksenine göre çalışır (köşeler taşınmış olur) */
function truck(lod: Lod, d: Dim, cab: Kit, dz: number, fill: (K: Kit) => void): Rig {
  const c = cab.done(); c.body.translate(0, 0, dz); c.glass?.translate(0, 0, dz); const K = new Kit(makeShape(FLAT), lod); fill(K); const m = K.done(); return { body: merge([c.body, m.body]), glass: c.glass, dim: d };
}
const chassis = (K: Kit, x: number, y: number, l: number, z: number) => { for (const s of [-1, 1]) K.add(rbox(0.12, 0.22, l, 0.02, s * x, y, z, PLASTIC, M.trim)); };
/** kamyonet (5,7 m). body: 'branda' | 'kasa' */
export function lightTruck(kind: 'branda' | 'kasa', lod: Lod): Rig {
  const L = 2.86, d = dimOf([1.86, -1.62], 0.375, 0.455, 0.55, L, 1.0, 0.82), dz = 1.815, cab = cabover({ lod }, 2.05, 0.97, 1.3, 2.2, 0.42), D = lod === 2;
  return truck(lod, d, cab, dz, (K) => {
    running(K, d, 0.82, 0.215, [1], 0.62, 'steel'); chassis(K, 0.38, 0.64, 4.9, -0.2); K.add(rbox(0.36, 0.34, 0.75, 0.08, 0.72, 0.58, 0.1, STEELC, M.steel, 0, D ? 2 : 1), rbox(0.3, 0.26, 0.5, 0.05, -0.72, 0.6, 0.1, PLASTIC, M.trim));
    const bz = -1.05, bl = 3.5; K.add(rbox(2.0, 0.08, bl, 0.02, 0, 0.92, bz, PLASTIC, M.trim)); if (lod) for (const s of [-1, 1]) K.add(rbox(0.05, 0.3, 0.6, 0.02, s * 0.93, 0.5, -2.4, PLASTIC, M.trim), tag(new THREE.BoxGeometry(0.02, 0.1, 1.5).translate(s * 0.96, 0.6, -0.35), STEELC, M.steel), tag(new THREE.BoxGeometry(0.02, 0.1, 1.5).translate(s * 0.96, 0.42, -0.35), STEELC, M.steel));
    if (kind === 'branda') {
      for (const s of [-1, 1]) { K.add(rbox(0.045, 0.44, bl - 0.04, 0.015, s * 0.985, 1.17, bz, PAINT, M.paint)); if (lod) for (let i = 0; i < 5; i++) K.add(rbox(0.05, 0.43, 0.05, 0.012, s * 1.005, 1.17, 0.56 - i * 0.81, STEELC, M.trim)); }
      K.add(rbox(1.98, 0.44, 0.045, 0.015, 0, 1.17, -2.79, PAINT, M.paint), rbox(2.0, 0.95, 0.05, 0.015, 0, 1.42, 0.69, PAINT, M.paint));
      const sh = new THREE.Shape(); sh.moveTo(-0.95, 0); sh.lineTo(-0.95, 0.78); sh.quadraticCurveTo(-0.93, 1.08, -0.52, 1.14); sh.quadraticCurveTo(0, 1.2, 0.52, 1.14); sh.quadraticCurveTo(0.93, 1.08, 0.95, 0.78); sh.lineTo(0.95, 0); sh.closePath(); const E = (dp: number, z: number, bs: number, c: THREE.Color) => K.add(tag(new THREE.ExtrudeGeometry(sh, { depth: dp, bevelEnabled: lod > 0, bevelThickness: 0.02, bevelSize: bs, bevelSegments: 1, curveSegments: D ? 6 : 3 }).translate(0, 1.24, z), c, M.cloth));
      E(bl - 0.16, -2.72, 0.02, RGB(0.09, 0.13, 0.17)); if (lod) for (let i = 0; i < 5; i++) E(0.03, -2.6 + i * 0.8, 0.034, RGB(0.06, 0.09, 0.13));
    } else { // kapalı kasa
      K.add(rbox(2.04, 1.98, bl, 0.03, 0, 1.96, bz, WHITEC, M.gloss, 0, D ? 2 : 1)); if (lod) { for (const s of [-1, 1]) { K.add(rbox(0.03, 0.05, bl, 0.01, s * 1.02, 2.93, bz, STEELC, M.steel), rbox(0.03, 0.06, bl, 0.01, s * 1.02, 1.0, bz, STEELC, M.steel)); K.text(s as 1, bz, 2.05, 2.2, 1.65, 'nakliyat', 0, M.decal, 1.024); } K.add(rbox(0.02, 1.86, 0.02, 0.004, 0, 1.96, -2.805, BLACK, M.dark), ...[-0.5, 0.5].map((x) => bone([x, 1.1, -2.825], [x, 2.85, -2.825], 0.014, 0.014, STEELC, M.steel, 5)), rbox(1.5, 0.5, 0.5, 0.16, 0, 2.42, 1.45, PAINT, M.paint, 0.3, 2)); }
    }
    rearLamps(K, 0.72, 0.76, -2.82); K.add(rbox(1.9, 0.1, 0.08, 0.02, 0, 0.52, -2.78, PLASTIC, M.trim));
  });
}
/** damperli kamyon (7,9 m): üç dingil, moloz yüklü kasa */
export function dumpTruck(lod: Lod): Rig {
  const L = 3.95, d = dimOf([2.75, -1.5, -2.75], 0.51, 0.61, 0.75, L, 1.25, 1.02), dz = 2.82, cab = cabover({ lod }, 2.2, 1.2, 1.66, 2.9, 0.56), D = lod === 2;
  return truck(lod, d, cab, dz, (K) => {
    running(K, d, 1.02, 0.28, [1, 2]); chassis(K, 0.42, 0.86, 6.6, -0.4); K.add(rbox(0.5, 0.48, 1.1, 0.1, 0.95, 0.8, 0.75, STEELC, M.steel, 0, D ? 2 : 1), rbox(0.42, 0.42, 0.7, 0.06, -0.98, 0.82, 0.8, PLASTIC, M.trim));
    const YELL = PAINT, z0 = 1.35, z1 = -3.85, y0 = 1.28; const wall = (pts: number[][], c = YELL, m = M.paint) => { const g = new THREE.BufferGeometry(), v: number[] = []; for (const t of [[0, 1, 2], [0, 2, 3]]) for (const i of t) v.push(...pts[i]); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); K.add(tag(g, c, m)); };
    for (const s of [-1, 1]) { const a = [[s * 1.05, y0, z0], [s * 1.05, y0, z1 + 0.35], [s * 1.24, 2.42, z1 + 0.1], [s * 1.24, 2.42, z0]], b = a.map((p) => [p[0] - s * 0.05, p[1], p[2]]); wall(s > 0 ? [a[1], a[0], a[3], a[2]] : a); wall(s > 0 ? b : [b[1], b[0], b[3], b[2]], GREYB, M.trim); K.add(rbox(0.09, 0.09, 5.1, 0.02, s * 1.235, 2.44, -1.25, YELL, M.paint)); if (lod) for (let i = 0; i < 6; i++) K.add(bone([s * 1.08, y0, 1.1 - i * 0.9], [s * 1.27, 2.4, 1.1 - i * 0.9], 0.04, 0.04, YELL, M.paint, 4)); }
    K.add(rbox(2.2, 0.12, 5.0, 0.03, 0, y0, -1.1, GREYB, M.trim), rbox(2.44, 1.3, 0.08, 0.02, 0, 1.95, z0, YELL, M.paint), rbox(2.4, 0.08, 1.15, 0.03, 0, 2.62, 1.75, YELL, M.paint, 0.08), rbox(2.3, 1.12, 0.08, 0.02, 0, 1.86, z1 + 0.22, YELL, M.paint, -0.2));
    { const g = new THREE.PlaneGeometry(2.3, 4.9, D ? 10 : 4, D ? 20 : 6).rotateX(-Math.PI / 2), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i), n = Math.sin(x * 5.1 + z * 3.3) * 0.06 + Math.sin(x * 11 - z * 7) * 0.035; q.setY(i, 2.22 + 0.34 * (1 - (x / 1.15) ** 2) * (0.7 + 0.3 * Math.sin(z * 2.2)) + n); } g.computeVertexNormals(); K.add(tag(g.translate(0, 0, -1.2), RGB(0.2, 0.15, 0.1), M.dark)); }
    if (lod) for (const s of [-1, 1]) for (const z of [-1.5, -2.75]) K.add(rbox(0.6, 0.03, 1.12, 0.012, s * 0.98, 1.1, z, PLASTIC, M.trim)); rearLamps(K, 0.95, 0.82, -3.86); K.add(rbox(2.3, 0.14, 0.12, 0.03, 0, 0.6, -3.86, STEELC, M.steel));
  });
}
/** itfaiye arazözü (7,7 m) */
export function fireTruck(lod: Lod): Rig {
  const L = 3.85, d = dimOf([2.72, -1.75, -2.9], 0.5, 0.6, 0.78, L, 1.22, 1.04), dz = 2.68, cab = cabover({ lod }, 2.25, 1.2, 1.62, 2.86, 0.5, WHITEC), D = lod === 2;
  return truck(lod, d, cab, dz, (K) => {
    running(K, d, 1.04, 0.28, [1, 2]); K.add(rbox(2.4, 1.92, 5.2, 0.06, 0, 1.92, -1.15, PAINT, M.paint, 0, D ? 2 : 1), rbox(0.9, 0.34, 7.0, 0.04, 0, 0.72, 0, PLASTIC, M.trim)); for (const s of [-1, 1]) K.add(rbox(0.32, 0.42, 1.5, 0.04, s * 1.04, 0.78, 0.55, PAINT, M.paint), rbox(0.3, 0.5, 0.35, 0.04, s * 1.05, 0.72, -3.55, PAINT, M.paint));
    if (lod) for (const s of [-1, 1]) for (const z of [0.5, -1.15, -2.8]) { K.add(rbox(0.03, 1.36, 1.5, 0.01, s * 1.2, 1.95, z, STEELC, M.rim)); if (D) for (let i = 0; i < 12; i++) K.add(tag(new THREE.BoxGeometry(0.012, 0.012, 1.46).translate(s * 1.218, 1.34 + i * 0.112, z), GREYB, M.trim)); K.add(rbox(0.03, 0.03, 0.5, 0.01, s * 1.225, 1.32, z, BLACK, M.gloss)); }
    for (const s of [-1, 1]) { K.add(tag(new THREE.BoxGeometry(0.01, 0.12, 5.1).translate(s * 1.206, 1.14, -1.15), WHITEC, M.gloss)); if (lod) K.add(bone([s * 0.3, 3.06, -3.7], [s * 0.3, 3.06, 2.0], 0.035, 0.035, STEELC, M.rim, 6), bone([s * 1.1, 2.9, -3.6], [s * 1.1, 2.9, 1.3], 0.02, 0.02, STEELC, M.chrome, 5)); } if (lod) for (let i = 0; i < 14; i++) K.add(bone([-0.3, 3.06, -3.5 + i * 0.41], [0.3, 3.06, -3.5 + i * 0.41], 0.018, 0.018, STEELC, M.rim, 5));
    if (lod) for (const s of [1, -1] as const) { K.text(s, 2.55, 1.32, 1.1, 0.27, 'itfaiye', 0, M.decal, 1.226); K.text(s, -1.15, 2.76, 1.5, 0.2, 'itfaiye', 0, M.decal, 1.203); }
    K.add(tag(new THREE.TorusGeometry(0.28, 0.07, 6, 14).rotateX(Math.PI / 2).translate(-0.75, 2.95, -2.6), RGB(0.5, 0.12, 0.06), M.cloth), rbox(1.9, 0.1, 0.36, 0.03, 0, 2.9, 2.5, BLACK, M.gloss), rbox(0.76, 0.15, 0.32, 0.05, -0.5, 3.0, 2.5, BLUED, M.blue), rbox(0.76, 0.15, 0.32, 0.05, 0.5, 3.0, 2.5, RGB(0.3, 0.02, 0.02), M.red)); if (lod) for (const s of [-1, 1]) K.add(rbox(0.12, 0.07, 0.03, 0.015, s * 0.5, 1.12, 3.86, BLUED, M.blue), rbox(0.14, 0.12, 0.1, 0.03, s * 1.05, 2.98, -3.62, BLUED, M.blue));
    if (lod) { K.add(rbox(1.5, 1.35, 0.03, 0.01, 0.2, 1.98, -3.755, STEELC, M.rim)); if (D) for (let i = 0; i < 9; i++) K.add(tag(new THREE.BoxGeometry(1.46, 0.014, 0.012).translate(0.2, 1.4 + i * 0.145, -3.774), GREYB, M.trim)); for (const x of [-1.05, -0.72]) K.add(bone([x, 0.9, -3.82], [x, 2.95, -3.82], 0.018, 0.018, STEELC, M.chrome, 5)); for (let i = 0; i < 6; i++) K.add(bone([-1.05, 1.1 + i * 0.32, -3.82], [-0.72, 1.1 + i * 0.32, -3.82], 0.015, 0.015, STEELC, M.chrome, 5)); K.decal([[1.15, 1.06, -3.762], [-1.15, 1.06, -3.762], [-1.15, 1.22, -3.762], [1.15, 1.22, -3.762]], [0, 0, -1], 'chev'); }
    rearLamps(K, 0.95, 0.92, -3.8); K.add(rbox(2.3, 0.16, 0.12, 0.03, 0, 0.62, -3.78, STEELC, M.rim));
  });
}
/** çöp kamyonu (7,8 m): arkada hazne, basamakta iki görevli */
export function garbageTruck(lod: Lod): Rig {
  const L = 3.9, d = dimOf([2.55, -1.55, -2.7], 0.5, 0.6, 0.78, L, 1.2, 1.02), dz = 2.62, cab = cabover({ lod }, 1.95, 1.18, 1.58, 2.7, 0.5), ORANGE = RGB(0.75, 0.2, 0.02), DARK = RGB(0.12, 0.13, 0.14), D = lod === 2;
  return truck(lod, d, cab, dz, (K) => {
    running(K, d, 1.02, 0.28, [1, 2]); K.add(rbox(2.36, 2.0, 4.45, 0.16, 0, 2.02, -0.75, RGB(0.045, 0.17, 0.1), M.gloss, 0, D ? 3 : 1), rbox(0.9, 0.34, 6.6, 0.04, 0, 0.74, 0, PLASTIC, M.trim)); if (lod) for (const s of [-1, 1]) { K.add(tag(new THREE.BoxGeometry(0.012, 0.2, 4.2).translate(s * 1.184, 1.42, -0.75), WHITEC, M.gloss)); for (const i of [0, 1, 3, 4, 5]) K.add(rbox(0.05, 1.7, 0.07, 0.02, s * 1.19, 2.05, 1.2 - i * 0.78, RGB(0.04, 0.15, 0.09), M.trim)); K.text(s as 1, -0.36, 2.2, 1.36, 0.68, 'belediye', 0, [0.4, 0, 5, 0], 1.187); }
    K.add(rbox(2.34, 1.75, 1.15, 0.12, 0, 1.85, -3.3, DARK, M.gloss, -0.26, D ? 2 : 1), rbox(2.3, 0.62, 0.62, 0.08, 0, 1.05, -3.5, DARK, M.trim), rbox(2.0, 0.7, 0.05, 0.02, 0, 1.45, -3.86, BLACK, M.dark, -0.1));
    if (lod) { for (const s of [-1, 1]) K.add(bone([s * 1.12, 2.7, -2.9], [s * 1.12, 1.2, -3.6], 0.05, 0.035, STEELC, M.chrome, 7), bone([s * 1.05, 1.0, -3.92], [s * 1.05, 2.1, -3.92], 0.018, 0.018, ORANGE, M.gloss, 5)); K.decal([[1.1, 0.74, -3.87], [-1.1, 0.74, -3.87], [-1.1, 0.88, -3.87], [1.1, 0.88, -3.87]], [0, 0, -1], 'chev'); K.add(...who('crew1', 0.72, 0.54, -3.95), ...who('crew2', -0.72, 0.54, -3.95)); }
    K.add(rbox(2.3, 0.06, 0.5, 0.015, 0, 0.5, -3.95, STEELC, M.trim), rbox(0.2, 0.05, 0.2, 0.02, 0, 2.7, 2.4, BLACK, M.gloss), orb(0.085, 0.1, 0.085, 0, 2.79, 2.4, AMBC, M.amber, 8)); if (lod) K.add(orb(0.07, 0.08, 0.07, 0.9, 3.0, -3.3, AMBC, M.amber, 8)); rearLamps(K, 0.92, 0.62, -3.84);
  });
}

