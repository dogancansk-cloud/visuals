// Mimari parça takımı: kubbe, minare, kemerli pencere, cami, saray, saat kulesi. Boğaz ve Sultanahmet ortak kullanır.
// Parçalar malzemeye göre bir sepete (Kit) konur; Batch bunları köşe gölgesiyle birleştirir.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Batch, C, K, S, archFace, archShape, blend, cone, shade, type Part } from './kit';

export type Kit = Record<string, Part[]>;
export const add = (k: Kit, m: string, ...p: Part[]) => { (k[m] ||= []).push(...p); };
/** sepeti bir konuma yerleştirir */
export function emit(b: Batch, k: Kit, m: THREE.Matrix4, o: Record<string, { ground?: number; k?: number; floor?: number }> = {}) {
  const def: Record<string, { ground?: number; k?: number; floor?: number }> = { stone: { ground: 0, k: 0.45 }, soft: { ground: 0, k: 0.45 }, plaster: { ground: 0, k: 0.45 }, noise: { k: 0.3, floor: 0.5 }, glass: { k: 0, floor: 1 }, lamp: { k: 0, floor: 1 }, wood: { ground: 0, k: 0.4 }, tiles: { k: 0.15, floor: 0.6 }, iznik: { k: 0.2, floor: 0.6 }, brick: { ground: 0, k: 0.4 }, leaves: { k: 0.5, floor: 0.4 } };
  for (const [mat, p] of Object.entries(k)) b.put(mat, p, m, o[mat] || def[mat.split('@')[0]] || {});
}
export const LEAD = 0x6488c4, LEAD2 = 0x8aaee6, GOLD = 0xffc02a, LIME = 0xfff0d2, LIME2 = 0xeecfa2, WARM = 0xe2b88c, ROSE = 0xe8a088, RED = 0xc8412e, GLASS = 0x2c66b8, WHITE = 0xfffaf0;

/** bir şekli yerel eksende kurup yerine döndürür */
const at = (g: THREE.BufferGeometry, x: number, y: number, z: number, ry: number) => g.rotateY(ry).translate(x, y, z);
/** alem: topuzlar ve hilal */
export function finial(k: Kit, x: number, y: number, z: number, s = 1) { add(k, 'noise', [C(0.09 * s, 0.17 * s, 1.0 * s, x, y + 0.5 * s, z, 6), GOLD], [S(0.32 * s, x, y + 0.55 * s, z, 1, 1, 1, 8, 6), GOLD], [S(0.21 * s, x, y + 1.12 * s, z, 1, 1, 1, 7, 5), GOLD], [new THREE.TorusGeometry(0.36 * s, 0.09 * s, 5, 12, 4.5).rotateZ(2.46).translate(x, y + 1.78 * s, z), GOLD]); }
/** kurşun dilimli kubbe; drum: kasnak yüksekliği, win: kasnaktaki pencere sayısı */
export function dome(k: Kit, x: number, y: number, z: number, r: number, o: { sy?: number; n?: number; h?: number; a?: number; b?: number; drum?: number; win?: number; fin?: number; wall?: number; mat?: string } = {}) {
  const n = o.n || 16, sy = o.sy ?? 0.92, dr = o.drum || 0, wall = o.wall ?? LIME, y1 = y + dr;
  if (dr) { add(k, o.mat || 'stone', [C(r * 1.02, r * 1.05, dr, x, y + dr / 2, z, Math.max(12, n)), wall]); if (o.win) for (let q = 0; q < o.win; q++) { const a = (q / o.win) * Math.PI * 2, w = Math.min((r * Math.PI) / o.win * 0.52, dr * 0.42); window(k, x + Math.sin(a) * r * 1.04, y + dr * 0.18, z + Math.cos(a) * r * 1.04, a, w, dr * 0.34, { sill: false, frame: blend(wall, 0xffffff, 0.35) }); } }
  add(k, 'noise', [C(r * 1.09, r * 1.03, r * 0.07, x, y1 + r * 0.01, z, Math.max(14, n)), blend(wall, 0xffffff, 0.3)]);
  for (let q = 0; q < n; q++) add(k, 'noise', [new THREE.SphereGeometry(r, 1, o.h || 7, (q / n) * Math.PI * 2, (Math.PI * 2) / n, 0, Math.PI / 2).scale(1, sy, 1).translate(x, y1 + r * 0.03, z), q % 2 ? o.a ?? LEAD : o.b ?? LEAD2]);
  if (o.fin !== 0) finial(k, x, y1 + r * sy, z, o.fin || Math.max(0.5, r * 0.2));
}
/** yarım kubbe: ry yönüne bakar (dış taraf) */
export function halfDome(k: Kit, x: number, y: number, z: number, r: number, ry: number, o: { sy?: number; n?: number; win?: number; drum?: number; wall?: number } = {}) {
  const n = o.n || 8, dr = o.drum || 0, sy = o.sy ?? 0.9, wall = o.wall ?? LIME; if (dr) { add(k, 'stone', [at(new THREE.CylinderGeometry(r * 1.02, r * 1.04, dr, 12, 1, false, -Math.PI / 2, Math.PI), x, y + dr / 2, z, ry), wall]); for (let q = 0; q < (o.win || 0); q++) { const a = ry - Math.PI / 2 + ((q + 0.5) / o.win!) * Math.PI, w = ((r * Math.PI) / o.win! / 2) * 0.5; window(k, x + Math.sin(a) * r * 1.04, y + dr * 0.18, z + Math.cos(a) * r * 1.04, a, w, dr * 0.34, { sill: false }); } add(k, 'noise', [at(new THREE.CylinderGeometry(r * 1.08, r * 1.03, r * 0.06, 12, 1, false, -Math.PI / 2, Math.PI), x, y + dr, z, ry), WHITE]); }
  for (let q = 0; q < n; q++) add(k, 'noise', [at(new THREE.SphereGeometry(r, 1, 6, Math.PI + (q / n) * Math.PI, Math.PI / n, 0, Math.PI / 2).scale(1, sy, 1), x, y + dr + r * 0.02, z, ry + Math.PI / 2 * 0 + Math.PI), q % 2 ? LEAD : LEAD2]);
}
/** kemerli pencere: çerçeve, gölge payı, cam ve denizlik; ry: dışa bakan yön (0 = +z) */
export function window(k: Kit, x: number, y: number, z: number, ry: number, a: number, h: number, o: { p?: number; frame?: number; glass?: number; sill?: boolean; bars?: boolean; mat?: string } = {}) {
  const p = o.p ?? 0.25, f = o.frame ?? WHITE, e = Math.min(0.32, a * 0.4), n = a > 1 ? 5 : 3;
  add(k, o.mat || 'soft', [at(archFace(a + e, h + e * 0.4, 0, -e * 0.7, 0.03, p, n), x, y, z, ry), f], [at(archFace(a + e * 0.18, h, 0, -0.02, 0.05, p, n), x, y, z, ry), shade(f, 0.5)]);
  add(k, 'glass', [at(archFace(a, h - e * 0.1, 0, 0.05, 0.075, p, n), x, y, z, ry), o.glass ?? GLASS]);
  if (o.sill !== false) add(k, o.mat || 'soft', [at(new THREE.BoxGeometry(a * 2 + e * 3, e * 0.8, 0.36).translate(0, -e * 0.9, 0.12), x, y, z, ry), f]);
  if (o.bars) add(k, o.mat || 'soft', [at(new THREE.BoxGeometry(a * 0.14, h + a, 0.06).translate(0, (h + a) / 2, 0.09), x, y, z, ry), f], [at(new THREE.BoxGeometry(a * 2, a * 0.14, 0.06).translate(0, h * 0.55, 0.09), x, y, z, ry), f]);
}
/** duvar boyunca pencere sırası: ortası (x,z), ry dışa bakan yön */
export function windows(k: Kit, x: number, y: number, z: number, ry: number, len: number, n: number, a: number, h: number, o: Parameters<typeof window>[7] = {}, skip?: (i: number) => boolean) { for (let i = 0; i < n; i++) { if (skip?.(i)) continue; const u = ((i + 0.5) / n - 0.5) * len; window(k, x + Math.cos(ry) * u, y, z - Math.sin(ry) * u, ry, a, h, o); } }
/** minare: kare kaide, pabuç, gövde, şerefeler, kurşun külah */
export function minaret(k: Kit, x: number, z: number, y0: number, h: number, r: number, n = 2, c = LIME) {
  const Y = (t: number) => y0 + h * t, B = n === 1 ? [0.66] : n === 2 ? [0.50, 0.70] : [0.42, 0.57, 0.72], d = shade(c, 0.86);
  add(k, 'stone', [K(r * 3.3, h * 0.15, r * 3.3, x, Y(0.075), z, r * 0.15), c], [K(r * 3.6, h * 0.02, r * 3.6, x, Y(0.155), z, r * 0.08), WHITE], [C(r * 1.08, r * 2.0, h * 0.055, x, Y(0.19), z, 8), d]);
  let y = 0.215, q = 0; for (const b of [...B, 0.82]) { const r1 = r * (1 - q * 0.10), r2 = r * (1 - (q + 1) * 0.10); add(k, 'stone', [C(r2, r1, h * (b - y), x, Y((b + y) / 2), z, 12), q % 2 ? d : c]); if (b < 0.8) add(k, 'soft', [C(r * 1.32, r2 * 1.0, h * 0.018, x, Y(b + 0.006), z, 12), WHITE], [C(r * 1.85, r * 1.40, h * 0.018, x, Y(b + 0.023), z, 14), LIME2], [C(r * 1.95, r * 1.95, h * 0.026, x, Y(b + 0.045), z, 14), WHITE], [C(r * 2.02, r * 2.02, h * 0.006, x, Y(b + 0.060), z, 14), GOLD]); y = b; q++; }
  add(k, 'noise', [C(r * 1.12, r * 0.80, h * 0.012, x, Y(0.825), z, 14), WHITE], [cone(r * 1.02, h * 0.17, x, Y(0.915), z, 12), LEAD], [C(r * 0.50, r * 0.55, h * 0.006, x, Y(0.92), z, 10), LEAD2]); finial(k, x, Y(0.995), z, r * 0.75);
}
/** küçük kubbeli revak: n göz, ry dışa bakan yön; w göz genişliği */
export function portico(k: Kit, x: number, z: number, ry: number, n: number, w: number, h: number, o: { c?: number; y?: number; domes?: boolean; depth?: number } = {}) {
  const y0 = o.y || 0, c = o.c ?? LIME, d = o.depth || w, cs = Math.cos(ry), sn = Math.sin(ry), L = n * w, P = (u: number, v: number) => [x + cs * u + sn * v, z - sn * u + cs * v] as const, a = w * 0.40, sp = h * 0.52;
  const sh = new THREE.Shape(); sh.moveTo(-L / 2, 0); sh.lineTo(-L / 2, h); sh.lineTo(L / 2, h); sh.lineTo(L / 2, 0); for (let i = n - 1; i >= 0; i--) { const cx = (i + 0.5 - n / 2) * w; sh.lineTo(cx + a, 0); sh.lineTo(cx + a, sp); for (let q = 1; q < 8; q++) { const t = (q / 8) * Math.PI, e = Math.cos(t); sh.lineTo(cx + e * a, sp + Math.sin(t) * (h - sp) * 0.72 * (1 - 0.0 * e)); } sh.lineTo(cx - a, sp); sh.lineTo(cx - a, 0); } sh.lineTo(-L / 2, 0);
  add(k, 'stone', [at(new THREE.ExtrudeGeometry(sh, { depth: 0.7, bevelEnabled: false }).translate(0, 0, d / 2 - 0.35), x, y0, z, ry), c]); add(k, 'soft', [at(new THREE.BoxGeometry(L + 0.6, 0.4, d + 1.0).translate(0, h + 0.1, 0), x, y0, z, ry), WHITE]);
  for (let i = 0; i <= n; i++) { const [cx, cz] = P((i - n / 2) * w, d / 2); add(k, 'soft', [C(w * 0.075, w * 0.085, sp, cx, y0 + sp / 2, cz, 8), WHITE], [K(w * 0.24, w * 0.09, w * 0.24, cx, y0 + sp, cz, 0.02), GOLD]); }
  if (o.domes !== false) for (let i = 0; i < n; i++) { const [cx, cz] = P((i + 0.5 - n / 2) * w, 0); dome(k, cx, y0 + h + 0.3, cz, w * 0.42, { n: 8, h: 4, fin: w * 0.10, sy: 0.75 }); }
}
/** selatin camii: a taban kenarı. mins: minare köşeleri (birim: a) */
export function imperialMosque(k: Kit, a: number, o: { mins?: [number, number, number, number][]; mr?: number; mh?: number; wall?: number; court?: boolean } = {}) {
  const w = o.wall ?? LIME, H = a * 0.34, w2 = blend(w, WARM, 0.45);
  add(k, 'stone', [K(a * 1.06, a * 0.035, a * 1.06, 0, a * 0.0175, 0, 0.12), WARM], [K(a, H, a, 0, H / 2, 0, 0.2), w], [K(a * 1.03, a * 0.022, a * 1.03, 0, H, 0, 0.1), WHITE], [K(a * 1.015, a * 0.014, a * 1.015, 0, H * 0.52, 0, 0.05), w2], [K(a * 0.76, a * 0.13, a * 0.76, 0, H + a * 0.065, 0, 0.15), w], [K(a * 0.78, a * 0.016, a * 0.78, 0, H + a * 0.13, 0, 0.08), WHITE]);
  for (let s = 0; s < 4; s++) { const ry = (s * Math.PI) / 2, sx = Math.sin(ry), cz = Math.cos(ry), X = (d: number) => sx * d, Z = (d: number) => cz * d, n = 6;
    windows(k, X(a / 2), H * 0.10, Z(a / 2), ry, a * 0.86, n, a * 0.032, H * 0.20, { frame: WHITE, bars: true }); windows(k, X(a / 2), H * 0.60, Z(a / 2), ry, a * 0.86, n, a * 0.030, H * 0.18, { frame: ROSE });
    for (let i = 0; i <= n; i++) { const u = (i / n - 0.5) * a * 0.94; add(k, 'stone', [at(new THREE.BoxGeometry(a * 0.022, H * 0.98, a * 0.02).translate(u, H * 0.49, a / 2), 0, 0, 0, ry), w2]); }
    halfDome(k, X(a * 0.23), H + a * 0.115, Z(a * 0.23), a * 0.215, ry, { drum: a * 0.055, win: 7, n: 10, wall: w });
    for (const q of [-1, 1]) { const px = Math.cos(ry) * q * a * 0.27, pz = -Math.sin(ry) * q * a * 0.27; dome(k, X(a * 0.40) + px * 0.95, H + a * 0.01, Z(a * 0.40) + pz * 0.95, a * 0.062, { n: 8, h: 4, drum: a * 0.022, fin: a * 0.012 }); }
  }
  for (const x of [-1, 1]) for (const z of [-1, 1]) { dome(k, x * a * 0.41, H + a * 0.012, z * a * 0.41, a * 0.085, { n: 10, h: 5, drum: a * 0.045, win: 6, fin: a * 0.018 }); add(k, 'stone', [C(a * 0.038, a * 0.045, a * 0.24, x * a * 0.245, H + a * 0.22, z * a * 0.245, 8), w], [C(a * 0.050, a * 0.044, a * 0.012, x * a * 0.245, H + a * 0.34, z * a * 0.245, 8), WHITE]); dome(k, x * a * 0.245, H + a * 0.345, z * a * 0.245, a * 0.044, { n: 8, h: 4, fin: a * 0.012 }); }
  dome(k, 0, H + a * 0.13, 0, a * 0.245, { drum: a * 0.10, win: 18, n: 20, h: 8, sy: 0.88, fin: a * 0.05, wall: w });
  for (const [x, z, h, n] of o.mins || []) minaret(k, x * a, z * a, 0, a * h, o.mr ?? a * 0.026, n, w);
  if (o.court) { // şadırvanlı avlu, +z yönünde
    const L = a * 0.92, z0 = a / 2 + L / 2, hw = a * 0.17, wd = 7, cw = L / wd; for (const [x, z, ry] of [[-L / 2 + cw / 2, z0, Math.PI / 2], [L / 2 - cw / 2, z0, -Math.PI / 2], [0, z0 + L / 2 - cw / 2, Math.PI], [0, z0 - L / 2 + cw / 2, 0]] as const) portico(k, x, z, ry, wd, cw, hw, { c: w });
    for (const [x, z, ry, l] of [[-L / 2, z0, -Math.PI / 2, L], [L / 2, z0, Math.PI / 2, L], [0, z0 + L / 2, 0, L]] as const) { add(k, 'stone', [at(new THREE.BoxGeometry(l, hw + 0.6, 0.8).translate(0, hw / 2 + 0.3, 0), x, 0, z, ry), w]); windows(k, x + Math.sin(ry) * 0.4, hw * 0.16, z + Math.cos(ry) * 0.4, ry, l * 0.94, 8, a * 0.026, hw * 0.24, { frame: WHITE }, (i) => ry === 0 && (i === 3 || i === 4)); windows(k, x + Math.sin(ry) * 0.4, hw * 0.60, z + Math.cos(ry) * 0.4, ry, l * 0.94, 8, a * 0.022, hw * 0.14, { frame: ROSE, sill: false }, (i) => ry === 0 && (i === 3 || i === 4)); }
    crownGate(k, 0, z0 + L / 2 + 0.6, 0, a * 0.13, a * 0.23, w); add(k, 'stone', [C(a * 0.07, a * 0.075, a * 0.05, 0, a * 0.025, z0, 6), w]); for (let q = 0; q < 6; q++) { const t = (q / 6) * Math.PI * 2; add(k, 'soft', [C(a * 0.007, a * 0.008, a * 0.10, Math.cos(t) * a * 0.062, a * 0.10, z0 + Math.sin(t) * a * 0.062, 7), WHITE]); } dome(k, 0, a * 0.15, z0, a * 0.068, { n: 12, h: 5, fin: a * 0.018 });
  }
}
/** taçkapı: mukarnaslı yüksek niş, dilimli kubbecik */
export function crownGate(k: Kit, x: number, z: number, ry: number, w: number, h: number, c = LIME) {
  const g = (geo: THREE.BufferGeometry) => at(geo, x, 0, z, ry), a = w * 0.30, sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(-w / 2, h); sh.lineTo(w / 2, h); sh.lineTo(w / 2, 0); sh.lineTo(a, 0); sh.lineTo(a, h * 0.42); for (let q = 1; q < 10; q++) { const t = (q / 10) * Math.PI, e = Math.cos(t); sh.lineTo(e * a, h * 0.42 + Math.sin(t) * a * (1 + 0.45 * (1 - Math.abs(e)))); } sh.lineTo(-a, h * 0.42); sh.lineTo(-a, 0); sh.lineTo(-w / 2, 0);
  add(k, 'stone', [g(new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }).translate(0, 0, -0.8)), c], [g(new THREE.BoxGeometry(w * 1.06, h * 0.05, 2.0).translate(0, h, 0)), WHITE]); add(k, 'iznik', [g(new THREE.BoxGeometry(w * 0.72, h * 0.12, 0.2).translate(0, h * 0.86, 0.75)), 0xffffff]);
  add(k, 'wood', [g(archFace(a * 0.94, h * 0.40, 0, 0, -0.4, 0.45, 5)), 0x7a4a2c], [g(new THREE.BoxGeometry(a * 0.08, h * 0.5, 0.1).translate(0, h * 0.26, -0.36)), GOLD]); for (let q = -2; q <= 2; q++) add(k, 'noise', [g(cone(w * 0.06, h * 0.10, q * w * 0.2, h * 1.07, 0, 4)), WHITE]);
  for (let q = 0; q < 9; q++) { const t = ((q + 0.5) / 9) * Math.PI, e = Math.cos(t); add(k, 'stone', [g(new THREE.BoxGeometry(w * 0.075, (a * Math.PI * 1.15) / 9, 0.4).rotateZ(t).translate(e * (a + w * 0.03), h * 0.42 + Math.sin(t) * (a * (1 + 0.45 * (1 - Math.abs(e))) + w * 0.03), 0.8)), q % 2 ? RED : WHITE]); }
}
/** beyaz saray kanadı: kaide, plastrlar, iki sıra pencere, korkuluklu çatı. Ön yüz +z */
export function palaceWing(k: Kit, x: number, L: number, H: number, D: number, o: { c?: number; trim?: number; cols?: number; z?: number; sides?: boolean; glass?: number } = {}) {
  const c = o.c ?? WHITE, t = o.trim ?? LIME2, z0 = o.z || 0, n = o.cols || Math.max(2, Math.round(L / 4)), s = L / n, f = z0 + D / 2;
  add(k, 'soft', [K(L, H, D, x, H / 2, z0, 0.12), c]); add(k, 'stone', [K(L + 0.7, 1.1, D + 0.7, x, 0.55, z0, 0.1), blend(t, WARM, 0.3)]); add(k, 'soft', [K(L + 0.8, 0.5, D + 0.8, x, H * 0.52, z0, 0.08), t], [K(L + 1.3, 0.55, D + 1.3, x, H, z0, 0.1), t], [K(L + 0.5, 1.0, D + 0.5, x, H + 0.7, z0, 0.03), c], [K(L + 0.8, 0.22, D + 0.8, x, H + 1.25, z0, 0.03), t]);
  for (let i = 0; i <= n; i++) { const X = x - L / 2 + i * s; add(k, 'soft', [new THREE.BoxGeometry(0.5, H - 1.2, 0.35).translate(X, H / 2 + 0.5, f + 0.12), t], [new THREE.BoxGeometry(0.75, 0.4, 0.5).translate(X, H - 0.5, f + 0.15), GOLD], [S(0.34, X, H + 1.75, f + 0.05, 1, 1.25, 1, 6, 5), t]); }
  for (let i = 0; i < n; i++) { const X = x - L / 2 + (i + 0.5) * s; window(k, X, 1.6, f, 0, s * 0.20, H * 0.24, { frame: t, bars: true, p: 0, glass: o.glass }); window(k, X, H * 0.58, f, 0, s * 0.22, H * 0.22, { frame: t, bars: true, p: 0, glass: o.glass }); add(k, 'noise', [new THREE.BoxGeometry(s * 0.7, 0.18, 0.5).translate(X, H * 0.58 + H * 0.22 + s * 0.36, f + 0.2), GOLD]); }
  if (o.sides !== false) for (const q of [-1, 1]) windows(k, x + (q * L) / 2, H * 0.58, z0, (q * Math.PI) / 2, D * 0.9, Math.max(1, Math.round(D / 5)), 0.75, H * 0.22, { frame: t, p: 0 });
}
/** sütunlu, alınlıklı orta köşk */
export function palaceHall(k: Kit, x: number, L: number, H: number, D: number, o: { c?: number; trim?: number; z?: number } = {}) {
  const c = o.c ?? WHITE, t = o.trim ?? LIME2, z0 = o.z || 0, f = z0 + D / 2, n = 6;
  add(k, 'soft', [K(L, H, D, x, H / 2, z0, 0.15), c], [K(L + 1.6, 0.8, D + 2.8, x, H, z0 + 0.8, 0.12), t], [K(L + 0.6, 0.6, D + 0.8, x, H * 0.5, z0, 0.08), t]); add(k, 'stone', [K(L + 1.2, 1.2, D + 3.0, x, 0.6, z0 + 0.9, 0.1), t]); for (let q = 0; q < 4; q++) add(k, 'stone', [K(L * 0.62, 0.3, 1.0, x, 1.05 - q * 0.3, f + 2.6 + q * 0.7, 0.03), LIME]);
  for (let i = 0; i < n; i++) { const X = x + (i / (n - 1) - 0.5) * (L - 1.4); add(k, 'soft', [C(0.42, 0.52, H - 2.2, X, H / 2 + 0.4, f + 1.5, 10), WHITE], [K(1.2, 0.5, 1.2, X, H - 0.75, f + 1.5, 0.05), GOLD], [K(1.2, 0.4, 1.2, X, 1.4, f + 1.5, 0.05), t]); }
  { const sh = new THREE.Shape(); sh.moveTo(-L / 2 - 0.8, 0); sh.lineTo(0, L * 0.20); sh.lineTo(L / 2 + 0.8, 0); sh.lineTo(-L / 2 - 0.8, 0); add(k, 'soft', [new THREE.ExtrudeGeometry(sh, { depth: D + 2.4, bevelEnabled: false }).translate(x, H + 0.4, z0 - D / 2 - 0.4), t]); const s2 = new THREE.Shape(); s2.moveTo(-L / 2 + 0.6, 0); s2.lineTo(0, L * 0.165); s2.lineTo(L / 2 - 0.6, 0); add(k, 'soft', [new THREE.ShapeGeometry(s2).translate(x, H + 0.75, f + 2.06), c]); add(k, 'noise', [C(L * 0.055, L * 0.055, 0.3, 0, 0, 0, 16).rotateX(Math.PI / 2).translate(x, H + 0.75 + L * 0.065, f + 2.1), GOLD]); for (let q = 0; q < 12; q++) add(k, 'noise', [cone(L * 0.012, L * 0.045, 0, L * 0.085, 0, 4).rotateZ((q / 12) * Math.PI * 2).translate(x, H + 0.75 + L * 0.065, f + 2.12), GOLD]); }
  for (let i = 0; i < n - 1; i++) { const X = x + ((i + 0.5) / (n - 1) - 0.5) * (L - 1.4); if (i === 2) { add(k, 'wood', [archFace(1.15, H * 0.24, X, 1.2, f + 0.05, 0, 5), 0x8a4a28]); add(k, 'noise', [K(0.12, H * 0.3, 0.12, X, 1.2 + H * 0.14, f + 0.1, 0.02), GOLD]); } else window(k, X, 1.7, f, 0, 0.85, H * 0.22, { frame: t, bars: true, p: 0 }); window(k, X, H * 0.56, f, 0, 0.9, H * 0.24, { frame: t, bars: true, p: 0 }); }
}
/** dört katlı süslü saat kulesi */
export function clockTower(k: Kit, H = 30) {
  const u = H / 30, tier = (y: number, h: number, w: number, c: number) => { add(k, 'soft', [K(w, h, w, 0, y + h / 2, 0, 0.12), c], [K(w + 0.9, 0.45 * u, w + 0.9, 0, y + h, 0, 0.08), LIME2], [K(w + 0.6, 0.35 * u, w + 0.6, 0, y + 0.2, 0, 0.06), LIME2]); for (const x of [-1, 1]) for (const z of [-1, 1]) add(k, 'soft', [C(0.26 * u, 0.32 * u, h - 0.5, x * (w / 2 + 0.05), y + h / 2, z * (w / 2 + 0.05), 8), WHITE], [S(0.36 * u, x * (w / 2 + 0.2), y + h + 0.6 * u, z * (w / 2 + 0.2), 1, 1.3, 1, 7, 5), GOLD]); };
  for (let q = 0; q < 3; q++) add(k, 'stone', [K((8.6 - q * 0.9) * u, 0.5, (8.6 - q * 0.9) * u, 0, 0.25 + q * 0.45, 0, 0.06), LIME2]); tier(1.4, 8.2 * u, 5.2 * u, WHITE); tier(9.6 * u, 6.2 * u, 4.4 * u, LIME); tier(15.8 * u, 5.6 * u, 3.8 * u, WHITE); tier(21.4 * u, 3.6 * u, 3.0 * u, LIME);
  for (let s = 0; s < 4; s++) { const ry = (s * Math.PI) / 2, X = Math.sin(ry), Z = Math.cos(ry); window(k, X * 2.6 * u, 3.0 * u, Z * 2.6 * u, ry, 0.9 * u, 3.0 * u, { frame: LIME2, p: 0, bars: true }); window(k, X * 2.2 * u, 11.0 * u, Z * 2.2 * u, ry, 0.7 * u, 2.2 * u, { frame: LIME2, p: 0 }); window(k, X * 1.5 * u, 22.0 * u, Z * 1.5 * u, ry, 0.5 * u, 1.4 * u, { frame: LIME2, p: 0, sill: false }); add(k, 'noise', [at(C(1.5 * u, 1.5 * u, 0.22, 0, 0, 0, 20).rotateX(Math.PI / 2), X * 1.95 * u, 18.6 * u, Z * 1.95 * u, ry), GOLD]); add(k, 'lamp', [at(new THREE.CircleGeometry(1.28 * u, 20).translate(0, 0, 0.13), X * 1.95 * u, 18.6 * u, Z * 1.95 * u, ry), 0xfff8e6]); add(k, 'noise', [at(new THREE.BoxGeometry(0.14 * u, 0.95 * u, 0.05).translate(0, 0.42 * u, 0.17), X * 1.95 * u, 18.6 * u, Z * 1.95 * u, ry), 0x2c2a44], [at(new THREE.BoxGeometry(0.72 * u, 0.14 * u, 0.05).translate(0.3 * u, 0, 0.17), X * 1.95 * u, 18.6 * u, Z * 1.95 * u, ry), 0x2c2a44]); for (let q = 0; q < 12; q++) add(k, 'noise', [at(new THREE.BoxGeometry(0.08 * u, 0.2 * u, 0.04).translate(0, 1.08 * u, 0.15).rotateZ((q / 12) * Math.PI * 2), X * 1.95 * u, 18.6 * u, Z * 1.95 * u, ry), 0x2c2a44]); }
  dome(k, 0, 25.2 * u, 0, 1.6 * u, { n: 8, h: 5, sy: 1.1, fin: 0.9 * u });
}
/** Galata Kulesi: taş gövde, kemerli galeri, külah */
export function galataTower(k: Kit) {
  for (let q = 0; q < 5; q++) add(k, 'stone', [C(8.0 - (q + 1) * 0.16, 8.0 - q * 0.16, 6.2, 0, 3.1 + q * 6.2, 0, 18), q % 2 ? LIME2 : WARM]); add(k, 'stone', [C(9.4, 9.8, 1.4, 0, 0.7, 0, 18), 0xb8926e], [C(8.7, 7.3, 1.6, 0, 31.6, 0, 18), LIME], [C(8.8, 8.8, 0.7, 0, 32.7, 0, 18), WHITE], [C(6.9, 7.0, 5.0, 0, 35.4, 0, 18), LIME2], [C(7.6, 7.0, 0.9, 0, 38.2, 0, 18), LIME], [C(6.0, 6.2, 3.4, 0, 40.2, 0, 18), LIME2], [C(7.0, 6.2, 0.7, 0, 42.1, 0, 18), WHITE]);
  for (let q = 0; q < 12; q++) { const t = (q / 12) * Math.PI * 2; window(k, Math.sin(t) * 6.95, 33.4, Math.cos(t) * 6.95, t, 0.95, 1.9, { frame: LIME, sill: false }); window(k, Math.sin(t) * 6.1, 39.2, Math.cos(t) * 6.1, t, 0.55, 1.0, { frame: LIME, sill: false }); if (q % 3 === 0) for (const y of [5, 13, 21, 27]) { const t2 = t + y * 0.12, r = 8 - y / 38; window(k, Math.sin(t2) * r, y, Math.cos(t2) * r, t2, 0.55, 1.3, { frame: LIME, mat: 'stone' }); } add(k, 'noise', [C(0.07, 0.07, 1.1, Math.sin(t + 0.26) * 8.5, 33.6, Math.cos(t + 0.26) * 8.5, 5), 0x2c2a44]); }
  add(k, 'noise', [new THREE.TorusGeometry(8.5, 0.09, 5, 28).rotateX(Math.PI / 2).translate(0, 34.15, 0), 0x2c2a44]); for (let q = 0; q < 16; q++) add(k, 'noise', [new THREE.ConeGeometry(7.6, 13.5, 1, 1, true, (q / 16) * Math.PI * 2, Math.PI / 8).translate(0, 49.1, 0), q % 2 ? 0x4a68a8 : 0x5f80c4]); finial(k, 0, 55.6, 0, 1.8);
}
/** kabaca tekne gövdesi: her kuşak ayrı renk. L boy, W en; kuşaklar [üst y, alt y, üst ölçek, alt ölçek, renk] */
export function hull(k: Kit, mat: string, L: number, W: number, bands: [number, number, number, number, number][], o: { ex?: number; ez?: number; n?: number; bow?: number } = {}) {
  const n = o.n || 28, ex = o.ex ?? 0.6, ez = o.ez ?? 0.42, bow = o.bow || 0, pt = (t: number, s: number, y: number): [number, number, number] => { const c = Math.cos(t), q = Math.sin(t), x = Math.sign(c) * Math.pow(Math.abs(c), ex) * (L / 2) * (s > 0.96 ? 1 : 0.5 + s * 0.5), z = Math.sign(q) * Math.pow(Math.abs(q), ez) * (W / 2) * s; return [x, y + (bow ? bow * Math.pow(Math.max(0, x / (L / 2)), 3) * (y > -0.5 ? 1 : 0.4) : 0), z * (bow ? 1 - 0.75 * Math.pow(Math.max(0, x / (L / 2)), 4) : 1)]; };
  for (const [y1, y0, s1, s0, c] of bands) { const P: number[] = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2, A = pt(a, s0, y0), B = pt(b, s0, y0), D = pt(b, s1, y1), E = pt(a, s1, y1); P.push(...A, ...D, ...B, ...A, ...E, ...D); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); add(k, mat, [g, c]); }
  const [y1, , s1] = bands[0], P: number[] = []; for (let i = 0; i < n; i++) { const A = pt((i / n) * Math.PI * 2, s1, y1), B = pt(((i + 1) / n) * Math.PI * 2, s1, y1); P.push(0, y1, 0, ...B, ...A); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
}

// ---------------------------------------------------------------- bayraklar
let flagTex: THREE.CanvasTexture | null = null;
function turkFlag() {
  if (flagTex) return flagTex; const cv = document.createElement('canvas'); cv.width = 384; cv.height = 256; const c = cv.getContext('2d')!, G = 256; c.fillStyle = '#e30a17'; c.fillRect(0, 0, 384, 256); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(G * 0.5, G / 2, G * 0.25, 0, 7); c.fill(); c.fillStyle = '#e30a17'; c.beginPath(); c.arc(G * 0.5625, G / 2, G * 0.2, 0, 7); c.fill();
  c.fillStyle = '#ffffff'; c.beginPath(); const sx = G * 0.775, r = G * 0.125; for (let k = 0; k < 5; k++) { const a = Math.PI + (k * 4 * Math.PI) / 5; c[k ? 'lineTo' : 'moveTo'](sx + Math.cos(a) * r, G / 2 + Math.sin(a) * r); } c.closePath(); c.fill(); flagTex = new THREE.CanvasTexture(cv); flagTex.colorSpace = THREE.SRGBColorSpace; flagTex.anisotropy = 4; return flagTex;
}
export interface FlagSpot { x: number; y: number; z: number; /** direk boyu */ h: number; /** bayrak eni */ w: number }
/** direkli, dalgalanan bayraklar (iki çizim) */
export function flags(scene: THREE.Object3D, list: FlagSpot[], uT: { value: number }) {
  if (!list.length) return; const g = new THREE.PlaneGeometry(1.5, 1, 9, 3).translate(0.75, 0, 0), m = new THREE.MeshLambertMaterial({ map: turkFlag(), side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => { sh.uniforms.uT = uT; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT; varying float vF;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.21, k = position.x; transformed.z += sin(k * 5.0 - uT * 5.5 + ph) * 0.12 * k; transformed.y += sin(k * 3.0 - uT * 4.0 + ph) * 0.05 * k - k * k * 0.05; vF = cos(k * 5.0 - uT * 5.5 + ph) * k; }'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vF;').replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb *= 1.0 + 0.22 * vF;'); };
  const im = new THREE.InstancedMesh(g, m, list.length), pg = mergeGeometries([C(0.05, 0.07, 1, 0, 0.5, 0, 7)])!, pm = new THREE.InstancedMesh(pg, new THREE.MeshLambertMaterial({ color: 0xf4efe4 }), list.length), bm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshLambertMaterial({ color: GOLD, emissive: 0x3a2400 }), list.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s = new THREE.Vector3();
  list.forEach((f, k) => { const u = f.w / 1.5, t = Math.max(1, f.w / 2.4); q.setFromAxisAngle(up, 0.5 + (k % 3) * 0.12); im.setMatrixAt(k, M.compose(v.set(f.x, f.y + f.h - u * 0.6, f.z), q, s.set(u, u, u))); q.identity(); pm.setMatrixAt(k, M.compose(v.set(f.x, f.y, f.z), q, s.set(t, f.h, t))); bm.setMatrixAt(k, M.compose(v.set(f.x, f.y + f.h, f.z), q, s.set(t, t, t))); });
  for (const x of [im, pm, bm]) { x.castShadow = true; x.frustumCulled = false; x.userData.live = true; scene.add(x); }
}
export interface BannerSpot extends FlagSpot { c: number }
/** düz renkli, yaldız püsküllü dalgalanan flamalar */
export function banners(scene: THREE.Object3D, list: BannerSpot[], uT: { value: number }) {
  if (!list.length) return; const g = new THREE.PlaneGeometry(1.5, 1, 9, 2).translate(0.75, 0, 0), p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setY(i, y * (1 - x * 0.28)); c.set(x > 1.32 ? [1.0, 0.72, 0.16] : [1, 1, 1], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); m.onBeforeCompile = (sh) => { sh.uniforms.uT = uT; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT; varying float vF;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.21, k = position.x; transformed.z += sin(k * 5.0 - uT * 5.5 + ph) * 0.12 * k; transformed.y += sin(k * 3.0 - uT * 4.0 + ph) * 0.05 * k - k * k * 0.05; vF = cos(k * 5.0 - uT * 5.5 + ph) * k; }'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vF;').replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= 1.0 + 0.22 * vF;'); };
  const im = new THREE.InstancedMesh(g, m, list.length), pm = new THREE.InstancedMesh(C(0.05, 0.07, 1, 0, 0.5, 0, 7), new THREE.MeshLambertMaterial({ color: 0xf4efe4 }), list.length), bm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshLambertMaterial({ color: GOLD, emissive: 0x3a2400 }), list.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s = new THREE.Vector3(), k3 = new THREE.Color();
  list.forEach((f, k) => { const u = f.w / 1.5, t = Math.max(1, f.w / 2.4); q.setFromAxisAngle(up, 0.5 + (k % 3) * 0.12); im.setMatrixAt(k, M.compose(v.set(f.x, f.y + f.h - u * 0.6, f.z), q, s.set(u, u, u))); im.setColorAt(k, k3.setHex(f.c)); q.identity(); pm.setMatrixAt(k, M.compose(v.set(f.x, f.y, f.z), q, s.set(t, f.h, t))); bm.setMatrixAt(k, M.compose(v.set(f.x, f.y + f.h, f.z), q, s.set(t, t, t))); });
  for (const x of [im, pm, bm]) { x.castShadow = true; x.frustumCulled = false; x.userData.live = true; scene.add(x); }
}
export { archShape };
