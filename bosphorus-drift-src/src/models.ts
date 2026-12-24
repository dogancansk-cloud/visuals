// Yeni tarz modeller: martı, kedi, simit, simitçi arabası, vapur, sokak lambaları. Hepsi köşe gölgesi pişirilmiş tek ağ. +x'e bakarlar.
import * as THREE from 'three';
import { chunk, lamVC, paint } from './look';
import { bakeParts, lanternGeo } from './track';

type Part = [THREE.BufferGeometry, number];
const S = (r: number, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, w = 12, h = 9) => { const g = new THREE.SphereGeometry(r, w, h); g.scale(sx, sy, sz); g.translate(x, y, z); return g; };
const C = (a: number, b: number, h: number, x = 0, y = 0, z = 0, s = 10) => new THREE.CylinderGeometry(a, b, h, s).translate(x, y, z);
const cone = (r: number, h: number, s = 9) => new THREE.ConeGeometry(r, h, s);
const box = (x: number, y: number, z: number, px = 0, py = 0, pz = 0, b = 0.03, w = 0) => chunk(x, y, z, b, w, Math.round((px + py * 3 + pz * 7 + x) * 100) + 9).translate(px, py, pz);
let matA: THREE.MeshLambertMaterial | null = null;
/** ortak köşe renkli boyalı malzeme (hareketli nesne) */
export const objMat = () => (matA ||= paint(new THREE.MeshLambertMaterial({ vertexColors: true }), { det: 'fur', scale: 0.9, amt: 0.55, mean: 0.5, obj: true, rim: 0.7 }));

/** uçan martı: gövde ve iki parçalı kanat (kanat +z'ye uzanır) */
let gull: { body: THREE.BufferGeometry; wing: THREE.BufferGeometry } | null = null;
export function gullModel() {
  if (!gull) {
    const W = 0xffffff, G = 0x9fb4cc, K = 0x2b2a40, B = 0xffb01e, bk = cone(0.11, 0.42).rotateZ(-Math.PI / 2 - 0.1).translate(1.02, 0.10, 0);
    const body = bakeParts([[S(0.4, 0, 0, 0, 1.65, 0.82, 0.85), W], [S(0.27, 0.62, 0.16, 0, 1, 0.98, 1), W], [bk, B], [S(0.05, 1.10, 0.02, 0), 0xe5342b], [S(0.06, 0.80, 0.24, 0.16), K], [S(0.06, 0.80, 0.24, -0.16), K], [box(0.5, 0.06, 0.42, -0.76, 0.04, 0), G], [box(0.16, 0.065, 0.44, -1.0, 0.04, 0), K], [C(0.03, 0.03, 0.4, -0.35, -0.3, 0.12, 5).rotateZ(0.4), B], [C(0.03, 0.03, 0.4, -0.35, -0.3, -0.12, 5).rotateZ(0.4), B]], { k: 0.6 });
    const w = (x0: number, x1: number, z0: number, z1: number, c0: number, c1: number, y = 0): THREE.BufferGeometry => { const g = new THREE.BoxGeometry(1, 0.07, 1, 1, 1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getZ(i) + 0.5, wd = c0 + (c1 - c0) * t; p.setXYZ(i, x0 + (x1 - x0) * t + p.getX(i) * wd, p.getY(i) * (1 - 0.4 * t) + y, z0 + (z1 - z0) * t); } g.computeVertexNormals(); return g; };
    gull = { body, wing: bakeParts([[w(0, 0.12, 0.1, 0.85, 0.62, 0.56), G], [w(0.12, -0.12, 0.85, 1.42, 0.56, 0.30), 0xdfe8f2], [w(-0.12, -0.26, 1.42, 1.72, 0.30, 0.10), K]], { k: 0.2 }) };
  }
  return gull;
}
/** sokak kedisi: gövde + baş tek ağ, bacak ve kuyruk ayrı (oynar) */
export function catParts(c: number, belly = 0xfff3e0) {
  const d = new THREE.Color(c).multiplyScalar(0.62).getHex(), P = 0xff8fab, K = 0x1f1a26, ear = (s: number): Part[] => [[cone(0.1, 0.2, 4).rotateY(Math.PI / 4).rotateX(s * 0.3).translate(0.44, 0.93, s * 0.15), c], [cone(0.055, 0.13, 4).rotateY(Math.PI / 4).rotateX(s * 0.3).translate(0.475, 0.92, s * 0.15), P]];
  const parts: Part[] = [[S(0.3, 0, 0.42, 0, 1.45, 0.92, 0.88), c], [S(0.2, 0.18, 0.34, 0, 1.2, 0.8, 0.95), belly], [S(0.27, 0.46, 0.68, 0, 0.95, 0.9, 1.08), c], [S(0.09, 0.67, 0.61, 0.06, 0.9, 0.8, 1), belly], [S(0.09, 0.67, 0.61, -0.06, 0.9, 0.8, 1), belly], [S(0.035, 0.75, 0.66, 0), P], ...ear(1), ...ear(-1)];
  for (const s of [-1, 1]) parts.push([S(0.075, 0.64, 0.75, s * 0.115, 0.7, 1.1, 1, 8, 7), 0xffffff], [S(0.045, 0.69, 0.75, s * 0.11, 0.6, 1.3, 0.8, 7, 6), K]);
  for (let k = 0; k < 3; k++) parts.push([box(0.09, 0.05, 0.4 - k * 0.04, -0.14 - k * 0.15 + 0.2, 0.69 - k * 0.02, 0, 0.02), d]);
  return { body: bakeParts(parts, { k: 0.55, floor: 0.45 }), leg: bakeParts([[C(0.065, 0.055, 0.3, 0, 0, 0, 7), c], [S(0.075, 0.03, -0.13, 0, 1.2, 0.7, 1, 8, 6), belly]], { k: 0.4 }), tail: bakeParts([0, 1, 2, 3, 4].map((k) => [S(0.07 - k * 0.004, -Math.sin(k * 0.5) * 0.12, 0.06 + k * 0.12, 0, 1, 1.25, 1, 7, 6), k > 3 ? belly : k % 2 ? d : c] as Part), { k: 0.2 }) };
}
/** burma simit, susamlı */
let sim: THREE.BufferGeometry | null = null;
export function simitGeo() {
  if (sim) return sim;
  const R = 0.34, U = 26, V = 8, P: number[] = [], A: number[] = [], I: number[] = [], a = new THREE.Color(0x9a4a12), b = new THREE.Color(0xf2a03c), c = new THREE.Color();
  const f = (u: number, v: number) => { const tw = Math.cos(2 * (v - u * 3.5)), r = 0.135 * (0.90 + 0.20 * tw), q = R + r * Math.cos(v); return [Math.cos(u) * q, Math.sin(u) * q, r * Math.sin(v), tw] as const; };
  for (let i = 0; i <= U; i++) for (let j = 0; j <= V; j++) { const [x, y, z, t] = f((i / U) * Math.PI * 2, (j / V) * Math.PI * 2); P.push(x, y, z); c.lerpColors(a, b, 0.32 + 0.68 * (t * 0.5 + 0.5)); A.push(c.r, c.g, c.b); }
  for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) { const o = i * (V + 1) + j; I.push(o, o + V + 1, o + 1, o + 1, o + V + 1, o + V + 2); }
  let k0 = P.length / 3; const s = new THREE.Color(0xfff0c8);
  for (let k = 0; k < 24; k++) { const u = k * 2.399, v = [0.6, 2.5, 3.8, 5.6][k % 4] + k * 0.13, [x, y, z] = f(u, v), nx = Math.cos(u) * Math.cos(v), ny = Math.sin(u) * Math.cos(v), nz = Math.sin(v), tx = -Math.sin(u), ty = Math.cos(u), e = 0.034, w = 0.017, bx = ny * 0 - nz * ty, by = nz * tx, bz = nx * ty - ny * tx; const q = [[x + tx * e, y + ty * e, z], [x + bx * w, y + by * w, z + bz * w], [x - tx * e, y - ty * e, z], [x - bx * w, y - by * w, z - bz * w], [x + nx * 0.02, y + ny * 0.02, z + nz * 0.02]]; for (const p of q) { P.push(...p); A.push(s.r, s.g, s.b); } for (let n = 0; n < 4; n++) I.push(k0 + n, k0 + (n + 1) % 4, k0 + 4, k0 + (n + 1) % 4, k0 + n, k0 + 4); k0 += 5; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(A, 3)); g.setIndex(I); g.computeVertexNormals(); return (sim = g);
}
/** simitçi arabası ve simitçi (kol ayrı) */
export function vendorModel() {
  const R = 0xe0352b, Y = 0xffc02a, W = 0xfff6e4, wood = 0x9a5a34, IR = 0x2c2a44, SK = 0xf0b88c, parts: Part[] = [[box(1.8, 0.82, 1.1, 0, 0.86, 0, 0.06, 0.02), R], [box(1.9, 0.12, 1.2, 0, 1.30, 0, 0.04), Y], [box(1.9, 0.10, 1.2, 0, 0.44, 0, 0.03), Y], [box(1.5, 0.10, 0.95, 0, 1.42, 0), wood], [box(1.5, 0.10, 0.95, 0, 1.92, 0), wood]];
  for (const x of [-0.78, 0.78]) for (const z of [-0.48, 0.48]) parts.push([C(0.035, 0.035, 1.3, x, 1.95, z, 6), IR]);
  for (let k = 0; k < 6; k++) parts.push([box(0.36, 0.09, 1.5, -0.9 + k * 0.36, 2.64 - Math.abs(k - 2.5) * 0.045, 0, 0.03), k % 2 ? W : R], [cone(0.18, 0.3, 4).rotateX(Math.PI).translate(-0.9 + k * 0.36, 2.44 - Math.abs(k - 2.5) * 0.045, 0.72), k % 2 ? W : R]);
  for (const x of [-0.62, 0.62]) for (const z of [-0.62, 0.62]) { const w = new THREE.TorusGeometry(0.33, 0.055, 7, 16).translate(x, 0.36, z); parts.push([w, 0x3a3448], [C(0.08, 0.08, 0.12, 0, 0, 0, 8).rotateX(Math.PI / 2).translate(x, 0.36, z), Y]); for (let k = 0; k < 4; k++) parts.push([box(0.6, 0.045, 0.045, 0, 0, 0, 0.01).rotateZ((k / 4) * Math.PI).translate(x, 0.36, z), wood]); }
  for (const y of [1.55, 2.05]) for (let k = 0; k < 8; k++) parts.push([new THREE.TorusGeometry(0.16, 0.068, 7, 12).rotateX(Math.PI / 2 - 0.25).translate(-0.55 + (k % 4) * 0.37, y, k < 4 ? 0.22 : -0.2), k % 2 ? 0xe08a2c : 0xc8701e]);
  const m = (x: Part[]): Part[] => x.map(([g, c]) => [g.translate(0, 0, -1.05), c]);
  parts.push(...m([[C(0.24, 0.32, 0.72, 0, 1.12, 0, 12), W], [C(0.27, 0.34, 0.5, -0.015, 1.18, 0, 12), 0x1f62b8], [box(0.18, 0.72, 0.2, 0, 0.4, 0.13), 0x3a3448], [box(0.18, 0.72, 0.2, 0, 0.4, -0.13), 0x3a3448], [box(0.32, 0.12, 0.2, 0.06, 0.06, 0.13), 0x5a3a24], [box(0.32, 0.12, 0.2, 0.06, 0.06, -0.13), 0x5a3a24], [S(0.29, 0.02, 1.74, 0, 0.98, 1, 1.02, 14, 11), SK], [S(0.08, 0.30, 1.72, 0), 0xe09a6c], [S(0.30, -0.03, 1.80, 0, 1, 0.9, 1.04, 12, 8), 0x3a2418], [C(0.27, 0.28, 0.14, 0, 1.98, 0, 14), W], [S(0.29, 0, 2.04, 0, 1, 0.32, 1), W], [new THREE.CapsuleGeometry(0.05, 0.16, 4, 8).rotateX(Math.PI / 2 + 0.3).translate(0.27, 1.63, 0.09), 0x2b1c14], [new THREE.CapsuleGeometry(0.05, 0.16, 4, 8).rotateX(Math.PI / 2 - 0.3).translate(0.27, 1.63, -0.09), 0x2b1c14], [S(0.05, 0.26, 1.80, 0.11), 0x1f1a26], [S(0.05, 0.26, 1.80, -0.11), 0x1f1a26], [new THREE.CapsuleGeometry(0.075, 0.45, 4, 8).rotateX(0.25).translate(0.05, 1.18, -0.36), W], [S(0.09, 0.05, 0.92, -0.42), SK]]));
  return { body: bakeParts(parts, { ground: 0, k: 0.65 }), arm: bakeParts([[new THREE.CapsuleGeometry(0.078, 0.44, 4, 8).translate(0, -0.26, 0), W], [S(0.095, 0, -0.56, 0), SK]], { k: 0.4 }) };
}
/** Şehir Hatları vapuru */
export function ferryGeo() {
  const W = 0xfff8ea, N = 0x1c3f7a, Y = 0xffb81e, R = 0xd8382c, G = 0x24406a, parts: Part[] = [];
  const hull = new THREE.BoxGeometry(34, 3.2, 10, 10, 2, 4), p = hull.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 17, y = p.getY(i) / 1.6, t = Math.pow(Math.abs(x), 3.2); p.setZ(i, p.getZ(i) * (1 - t * 0.82) * (0.86 + 0.14 * (y * 0.5 + 0.5))); p.setY(i, p.getY(i) + 1.2 + t * 1.1 * (y > 0 ? 1 : 0.2)); } hull.computeVertexNormals(); parts.push([hull, N]);
  const band = hull.clone().scale(1.004, 0.16, 1.03).translate(0, 2.45, 0); parts.push([band, Y]); parts.push([box(28, 2.7, 8.6, 0, 4.2, 0, 0.3), W], [box(30, 0.4, 9.6, 0, 5.7, 0, 0.12), W], [box(20, 2.4, 7.2, 0, 7.1, 0, 0.3), W], [box(23, 0.35, 8.4, 0, 8.45, 0, 0.12), Y], [box(3.6, 2.2, 4.6, 7.2, 9.7, 0, 0.25), W], [box(4.4, 0.28, 5.4, 7.2, 10.9, 0, 0.1), R]);
  for (const z of [-1, 1]) { for (let k = 0; k < 13; k++) parts.push([box(1.35, 1.3, 0.2, -12 + k * 2, 4.4, z * 4.3, 0.08), G]); for (let k = 0; k < 9; k++) parts.push([box(1.35, 1.2, 0.2, -8 + k * 2, 7.25, z * 3.6, 0.08), G]); for (let k = 0; k < 5; k++) parts.push([new THREE.TorusGeometry(0.5, 0.18, 6, 12).translate(-9 + k * 4.5, 6.25, z * 4.9), k % 2 ? W : R]); for (let k = 0; k < 15; k++) parts.push([C(0.06, 0.06, 1, -13.6 + k * 1.95, 6.3, z * 4.6, 4), W]); parts.push([box(28, 0.12, 0.12, 0, 6.8, z * 4.6, 0.02), W]); }
  parts.push([box(0.2, 1, 3.6, 9.05, 9.9, 0, 0.05), G], [C(1.35, 1.6, 4.6, -1.5, 10.6, 0, 14), Y], [C(1.42, 1.42, 1.0, -1.5, 12.3, 0, 14), 0x2b2840], [C(1.5, 1.42, 0.3, -1.5, 12.95, 0, 14), 0x4a4660], [C(0.12, 0.16, 5, 12, 8, 0, 6), W], [C(0.12, 0.16, 5, -12, 8, 0, 6), W]);
  return bakeParts(parts, { k: 0.6, floor: 0.45 });
}
/** dökme demir çift kollu fener direği, çiçek sepetli (yol boyunca) */
export function lampPostGeo() {
  const G = 0x1f6a4a, Y = 0xffc02a, parts: Part[] = [[C(0.34, 0.46, 0.34, 0, 0.17, 0, 8), G], [C(0.2, 0.3, 0.5, 0, 0.58, 0, 8), G], [C(0.24, 0.24, 0.08, 0, 0.86, 0, 8), Y], [C(0.09, 0.15, 4.6, 0, 3.0, 0, 8), G], [C(0.17, 0.17, 0.09, 0, 3.3, 0, 8), Y], [C(0.17, 0.12, 0.16, 0, 5.3, 0, 8), Y], [S(0.15, 0, 5.62, 0), Y], [C(0.02, 0.08, 0.34, 0, 5.85, 0, 6), Y]];
  for (const s of [-1, 1]) { parts.push([new THREE.TorusGeometry(0.5, 0.05, 6, 12, Math.PI).rotateY(Math.PI / 2).translate(0, 4.95, s * 0.5), G], [new THREE.TorusGeometry(0.17, 0.035, 6, 10).rotateY(Math.PI / 2).translate(0, 4.72, s * 0.24), Y]); const l = lanternGeo().translate(0, 4.35, s * 1.0); l.deleteAttribute('color'); parts.push([l, 0x2c2a44], [C(0.27, 0.42, 0.22, 0, 4.80, s, 6), G], [C(0.32, 0.27, 0.07, 0, 4.03, s, 6), Y]);
    parts.push([C(0.24, 0.13, 0.24, 0, 2.6, s * 0.5, 8), 0x8a4a28], [box(0.05, 0.05, 0.5, 0, 2.92, s * 0.28, 0.01), G]); for (let k = 0; k < 7; k++) { const a = k * 0.9; parts.push([S(0.12, Math.cos(a) * 0.16, 2.80 + (k % 2) * 0.07, s * 0.5 + Math.sin(a) * 0.16, 1, 0.85, 1, 5, 3), [0xff3b5e, 0xffd21a, 0xff8ac0, 0x4aa83a][(k + (s > 0 ? 1 : 0)) % 4]]); } parts.push([S(0.2, 0, 2.70, s * 0.5, 1.1, 0.6, 1.1, 8, 5), 0x2f8a3a]); }
  return bakeParts(parts, { ground: 0, k: 0.45 });
}
/** eğri ahşap direk ve asılı fener: fener ortası (0.62, 4.6, 0) */
export function woodLampGeo() {
  const W = 0xa0623a, parts: Part[] = [[chunk(0.46, 0.5, 0.46, 0.08, 0.05, 3).translate(0, 0.2, 0), 0xd8b890]]; let x = 0; for (let k = 0; k < 4; k++) { const nx = [0.06, -0.03, 0.05, 0.10][k]; const g = chunk(0.23 - k * 0.015, 1.42, 0.23 - k * 0.015, 0.045, 0.015, k + 5); g.rotateZ(-(nx - x) / 1.35).translate((x + nx) / 2, 0.95 + k * 1.34, 0); parts.push([g, k % 2 ? 0x8f5430 : W]); x = nx; }
  parts.push([chunk(0.95, 0.15, 0.15, 0.03, 0.01, 11).rotateZ(0.10).translate(0.42, 5.42, 0), W], [chunk(0.62, 0.10, 0.10, 0.02, 0, 12).rotateZ(0.85).translate(0.28, 5.14, 0), 0x8f5430], [C(0.025, 0.025, 0.42, 0.62, 5.18, 0, 5), 0x2c2a44]); const l = lanternGeo().translate(0.62, 4.6, 0); l.deleteAttribute('color'); parts.push([l, 0x2c2a44], [C(0.12, 0.42, 0.24, 0.62, 5.03, 0, 6), 0xc8412e]);
  return bakeParts(parts, { ground: 0, k: 0.45 });
}
export const lampMat = () => lamVC({ det: 'noise', scale: 0.8 });
