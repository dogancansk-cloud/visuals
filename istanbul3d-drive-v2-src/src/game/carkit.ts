// Araç parça takımı: gövde yüzeyine oturan panel aralığı, far, stop, ızgara, plaka, kapı kolu, tekerlek, koltuk…
// Hem otomobiller (cars.ts) hem büyük araçlar (vehicles.ts) bununla kurulur. lod: 2 yakın, 1 orta, 0 uzak.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { buf, toGeom, tag, skin, mirrorRows, mono, onContour, one, cBand, C_SIDE, C_TOP, type Buf, type BodyShape, type Mat, type Shape, type TagOf } from './carmodel';
import { M, TILE, W, type Dim } from './carmat';
import { rbox, bone, orb } from './interior';

export type Lod = 0 | 1 | 2;
export const RGB = (r: number, g: number, b: number) => new THREE.Color().setRGB(r, g, b);
export const PAINT = RGB(1, 1, 1), BLACK = RGB(0.004, 0.004, 0.005), PLASTIC = RGB(0.014, 0.0145, 0.016), GREYP = RGB(0.05, 0.051, 0.054), CHROMEC = RGB(0.74, 0.76, 0.79), STEELC = RGB(0.5, 0.51, 0.53), LAMPC = RGB(0.7, 0.72, 0.75), REDC = RGB(0.36, 0.01, 0.008), REDD = RGB(0.14, 0.006, 0.006), AMBC = RGB(0.75, 0.24, 0.02), GLASSC = RGB(0.03, 0.036, 0.042), RUBBER = RGB(0.018, 0.018, 0.019), TYREC = RGB(0.016, 0.016, 0.017), RIMC = RGB(0.6, 0.62, 0.65), SEATC = RGB(0.03, 0.031, 0.034);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** far/stop dış çizgisi: çevre boyunca g0→g1; üst ve alt kenar [oran, yükseklik] noktaları */
export interface Outline { g: [number, number]; top: number[][]; bot: number[][] }
export const outline = (o: Outline): Shape => (s, t) => [lerp(o.g[0], o.g[1], s), lerp(mono(o.bot, s), mono(o.top, s), t)];
export const sub = (f: Shape, s0: number, s1: number, t0: number, t1: number): Shape => (s, t) => f(lerp(s0, s1, s), lerp(t0, t1, t));
export const boxS = (g0: number, g1: number, y0: number, y1: number): Shape => (s, t) => [lerp(g0, g1, s), lerp(y0, y1, t)];

export class Kit {
  readonly b: Buf = buf(); readonly g: Buf = buf(); readonly parts: THREE.BufferGeometry[] = [];
  constructor(readonly B: BodyShape, readonly lod: Lod) {}
  get near() { return this.lod === 2; }
  get L() { return this.B.S.L; }
  add(...g: THREE.BufferGeometry[]) { this.parts.push(...g); }
  /** satırları iki yana (ya da tek yana: only +1 sol, −1 sağ) ekler */
  both(rows: number[][][], c: THREE.Color, m: Mat, ce: (p: number[]) => number[], only = 0) { const t = one(c, m); if (only >= 0) skin(rows, false, t, this.b, ce); if (only <= 0) skin(mirrorRows(rows), false, t, this.b, ce); }
  /** burun (1) / kuyruk (−1) yüzeyine parça */
  band(end: 1 | -1, f: Shape, c: THREE.Color, m: Mat, eps = 0.006, ns = 6, nt = 2) { const k = this.lod === 2 ? 1 : 0.5; this.both(this.B.bandRows(end, f, Math.max(1, Math.round(ns * k)), Math.max(1, Math.round(nt * k)), eps), c, m, cBand(end, this.L)); }
  side(f: Shape, c: THREE.Color, m: Mat, eps = 0.004, ns = 6, nt = 1, only = 0) { this.both(this.B.sideRows(f, ns, nt, eps), c, m, C_SIDE, only); }
  /** yan yüz (kuşağın üstü dahil) */
  wall(f: Shape, c: THREE.Color, m: Mat, eps = 0.004, ns = 4, nt = 3, only = 0) { this.both(this.B.wallRows(f, ns, nt, eps), c, m, C_SIDE, only); }
  top(f: Shape, c: THREE.Color, m: Mat, eps = 0.003, ns = 8, nt = 1) { this.both(this.B.topRows(f, ns, nt, eps), c, m, C_TOP); }
  roof(f: Shape, c: THREE.Color, m: Mat, eps = 0.004, ns = 8, nt = 1) { this.both(this.B.roofRows(f, ns, nt, eps), c, m, C_TOP); }
  /** yuvarlak mercek: çevre g, yükseklik y, yarıçap r; dome: ortasının kabarıklığı */
  disc(end: 1 | -1, g: number, y: number, r: number, c: THREE.Color, m: Mat, eps = 0.01, dome = 0.006, r0 = 0) {
    const rows: number[][][] = [], n = this.near ? 16 : 8, q = r0 > 0 ? 1 : this.near ? 3 : 1;
    for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, row: number[][] = []; for (let k = 0; k <= q; k++) { const p = lerp(r0 / r, 1, k / q), yy = y + Math.sin(a) * r * p, o = onContour(this.B.contour(end, yy), Math.max(0, g + Math.cos(a) * r * p)), e = eps + dome * (1 - p * p); row.push([o[0] + o[2] * e, yy, end * (o[1] + o[3] * e)]); } rows.push(row); }
    this.both(rows, c, m, cBand(end, this.L));
  }
  /** yüzeye çizilmiş yazı/desen (dörtgen): köşeler sol-alt, sağ-alt, sağ-üst, sol-üst (bakana göre); kind: karo adı ya da 'plate' | 'sign' | 'dolm' */
  decal(p: number[][], n: number[], kind: string, m: Mat = M.decal, nu = 1) {
    const b = this.b, dyn = kind === 'plate' ? 0.25 : kind === 'sign' ? 0.5 : kind === 'dolm' ? 0.75 : 0, T = TILE[kind] ?? [0.004, 0.03, 0.996, 0.97];
    const nn = new THREE.Vector3(...(n as [number, number, number])).normalize(), P = (u: number, v: number) => [0, 1, 2].map((k) => lerp(lerp(p[0][k], p[1][k], u), lerp(p[3][k], p[2][k], u), v));
    for (let i = 0; i < nu; i++) for (const [a, v] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { const u = (i + a) / nu, q = P(u, v); b.pos.push(q[0], q[1], q[2]); b.nor.push(nn.x, nn.y, nn.z); b.col.push(lerp(T[0], T[2], u), lerp(T[1], T[3], v), dyn); b.mat.push(...m); }
  }
  /** plaka: çerçeveli düz levha */
  plate(end: 1 | -1, y: number, w = 0.52, h = 0.112, z?: number) {
    const q = z ?? end * (onContour(this.B.contour(end, y), 0.1)[1] + 0.012), hw = w / 2, hh = h / 2;
    if (this.near) this.add(rbox(w + 0.02, h + 0.018, 0.012, 0.004, 0, y, q, PLASTIC, M.trim));
    const e = q + end * 0.008; this.decal(end > 0 ? [[-hw, y - hh, e], [hw, y - hh, e], [hw, y + hh, e], [-hw, y + hh, e]] : [[hw, y - hh, e], [-hw, y - hh, e], [-hw, y + hh, e], [hw, y + hh, e]], [0, 0, end], 'plate');
  }
  /** yan yüze yazı: sx +1 sol, −1 sağ yan. z merkez, y merkez */
  text(sx: 1 | -1, z: number, y: number, w: number, h: number, kind: string, eps = 0.008, m: Mat = M.decal, x?: number) {
    const X = (zz: number, yy: number) => sx * ((x ?? this.B.wallX(zz, yy)) + eps), a = z + sx * w / 2, c = z - sx * w / 2; // sol yanda okuyan kişinin sağı −z, sağ yanda +z
    this.decal([[X(a, y - h / 2), y - h / 2, a], [X(c, y - h / 2), y - h / 2, c], [X(c, y + h / 2), y + h / 2, c], [X(a, y + h / 2), y + h / 2, a]], [sx, 0, 0], kind, m, 1);
  }
  /** kapı/kaput aralığı: yan yüzde düşey ince koyu çizgi (z(y) eğik olabilir) */
  seam(z0: number, y0: number, z1: number, y1: number, w = 0.009) { if (this.near) this.side((s, t) => [lerp(z0, z1, s) + (t - 0.5) * w, lerp(y0, y1, s)], BLACK, M.dark, 0.0028, 12, 1); }
  handle(z: number, y: number, c = PAINT) { if (!this.near) return; this.side((s, t) => { const a = s * Math.PI * 2; return [z - 0.012 + Math.cos(a) * 0.075 * t, y + Math.sin(a) * 0.026 * t]; }, PLASTIC, M.gloss, 0.0035, 12, 1); for (const sx of [-1, 1]) { const x = this.B.halfW(z, y); this.add(rbox(0.02, 0.024, 0.2, 0.009, sx * (x + 0.016), y + 0.006, z, c, c === PAINT ? M.paint : M.gloss, 0, 2)); } }
  /** yuva dudağı: tekerlek yuvasının çevresinde ince kıvrım; w genişlik, out taşma */
  arch(d: Dim, w: number, out: number, c: THREE.Color, m: Mat, yMin: number) {
    if (this.lod === 0) return; const n = this.near ? 20 : 9;
    for (const wz of d.z) { const a0 = Math.asin(Math.max(-0.95, Math.min(0.95, (yMin - d.r) / d.arch))), rows: number[][][] = []; for (let i = 0; i <= n; i++) { const a = lerp(a0, Math.PI - a0, i / n), r: number[][] = []; for (const [q, e] of this.near ? [[-0.012, -0.045], [-0.012, out], [w * 0.55, out], [w, 0.001]] : [[-0.008, out], [w, 0.002]]) { const y = Math.max(yMin - 0.02, d.r + Math.sin(a) * (d.arch + q)), z = wz + Math.cos(a) * (d.arch + q); r.push([Math.max(0.2, this.B.halfW(z, y)) + e, y, z]); } rows.push(r); } this.both(rows, c, m, (p) => [0, p[1] - (p[1] - d.r) * 0.6, p[2] - (p[2] - wz) * 0.6]); }
  }
  /** ayna: kol, yuvarlak gövde, ayna yüzü, sinyal şeridi */
  mirror(z: number, y: number, x: number, s = 1, c = PAINT, tall = 1) {
    if (this.lod === 0) return; const D = this.near;
    for (const sx of [-1, 1]) {
      const pod = new THREE.SphereGeometry(1, D ? 14 : 7, D ? 10 : 5), pp = pod.attributes.position, sq = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), 0.55);
      for (let i = 0; i < pp.count; i++) { const zz = pp.getZ(i); pp.setXYZ(i, sq(pp.getX(i)) * 0.1 * s, sq(pp.getY(i)) * 0.062 * s * tall, sq(zz) * (zz > 0 ? 0.066 : 0.034) * s); }
      pod.computeVertexNormals(); this.add(tag(pod.translate(sx * x, y, z), c, c === PAINT ? M.paint : M.gloss)); if (!D) continue;
      this.add(tag(new THREE.PlaneGeometry(0.155 * s, 0.092 * s * tall).rotateY(Math.PI).translate(sx * x, y, z - 0.036 * s), RGB(0.55, 0.6, 0.66), M.chrome), rbox(0.11 * s, 0.03, 0.05, 0.012, sx * (x - 0.09 * s), y - 0.045 * s * tall, z, PLASTIC, M.gloss), rbox(0.07 * s, 0.012, 0.02, 0.005, sx * (x + 0.035 * s), y - 0.008, z + 0.062 * s, AMBC, M.blink));
    }
  }
  /** tekerlek yuvası iç kaplaması */
  liners(d: Dim, y0: number, inner = 0.46) {
    if (this.lod === 0) return; const q = this.b, n = this.near ? 14 : 7, r = d.arch + 0.012;
    for (const wz of d.z) for (const sx of [-1, 1]) {
      const a0 = Math.asin(Math.max(-0.95, Math.min(0.95, (y0 - d.r) / r))), xi = sx * inner, xo = sx * (d.hw - 0.02), ring = (x: number) => { const o: number[][] = []; for (let k = 0; k <= n; k++) { const a = a0 + (k / n) * (Math.PI - 2 * a0); o.push([x, d.r + r * Math.sin(a), wz + r * Math.cos(a)]); } return o; };
      skin([ring(xo), ring(xi)], false, one(BLACK, M.dark), q, (p) => [p[0], d.r + (p[1] - d.r) * 3, wz + (p[2] - wz) * 3]);
      const ri = ring(xi); for (let k = 0; k < n; k++) for (const pt of sx > 0 ? [[xi, d.r, wz], ri[k + 1], ri[k]] : [[xi, d.r, wz], ri[k], ri[k + 1]]) { q.pos.push(pt[0], pt[1], pt[2]); q.nor.push(sx, 0, 0); q.col.push(BLACK.r, BLACK.g, BLACK.b); q.mat.push(...M.dark); }
    }
  }
  done(): Model { const body = mergeGeometries([toGeom(this.b), ...this.parts])!; return { body, glass: this.g.pos.length ? toGeom(this.g) : null }; }
}
export interface Model { body: THREE.BufferGeometry; glass: THREE.BufferGeometry | null }
/** cam yüzleri ayrı kovaya gider (yakında gerçekten saydam çizilir) */
export const splitGlass = (t: TagOf, glass: boolean): TagOf => (i, k, x, y, z) => { const r = t(i, k, x, y, z); return r && (r[1][0] < 0.045) === glass ? r : null; };

// ---------- tekerlek ----------
export type Rim = 'five' | 'multi' | 'turbine' | 'cap' | 'steel' | 'black' | 'truck' | 'moto' | 'wire';
export const markAxle = (g: THREE.BufferGeometry, axle: number) => { const m = g.attributes.aMat; for (let i = 0; i < m.count; i++) m.setW(i, -1 - axle); return g; };
/** dönme ekseni x, merkezi (0,0,0); side: jant yüzünün baktığı yan. prof: yanak oranı (jant yarıçapı / dış yarıçap) */
export function wheel(rim: Rim, R: number, w: number, side: 1 | -1, lod: Lod, prof = 0.68): THREE.BufferGeometry {
  const p: THREE.BufferGeometry[] = [], rr = R * prof, seg = lod === 2 ? 30 : lod === 1 ? 14 : 8, h = w / 2, D = lod === 2, dark = rim === 'black' || rim === 'wire', RC = dark ? RGB(0.03, 0.03, 0.032) : rim === 'steel' || rim === 'truck' ? RGB(0.42, 0.43, 0.45) : RIMC;
  const pr = D ? [[rr, -h + 0.012], [rr + 0.01, -h + 0.002], [lerp(rr, R, 0.5), -h - 0.004], [R * 0.95, -h + 0.008], [R * 0.985, -h + 0.024], [R, -h + 0.05], [R, -h * 0.36], [R - 0.008, -h * 0.33], [R - 0.008, -h * 0.25], [R, -h * 0.22], [R, h * 0.22], [R - 0.008, h * 0.25], [R - 0.008, h * 0.33], [R, h * 0.36], [R, h - 0.05], [R * 0.985, h - 0.024], [R * 0.95, h - 0.008], [lerp(rr, R, 0.5), h + 0.004], [rr + 0.01, h - 0.002], [rr, h - 0.012]] : [[rr, -h], [R * 0.95, -h], [R, -h + 0.035], [R, h - 0.035], [R * 0.95, h], [rr, h]];
  p.push(tag(new THREE.LatheGeometry(pr.map(([r, y]) => new THREE.Vector2(r, y)), seg).rotateZ(-Math.PI / 2), TYREC, M.tyre));
  const fx = side * (h - 0.016), S = (g: THREE.BufferGeometry, c: THREE.Color, m: Mat) => p.push(tag(g, c, m)), Rx = side * Math.PI / 2;
  if (lod === 0) { S(new THREE.CircleGeometry(rr, seg).rotateY(Rx).translate(fx, 0, 0), dark ? RGB(0.03, 0.03, 0.03) : RGB(0.28, 0.29, 0.3), M.rim); return mergeGeometries(p)!; }
  const MR = dark ? M.gloss : M.rim, dome = (r: number, x: number, c: THREE.Color, m: Mat, d2 = 0.02) => S(new THREE.LatheGeometry([[0, d2], [r * 0.6, d2 * 0.8], [r, 0]].map(([a, b]) => new THREE.Vector2(a, b)), D ? 20 : 10).rotateZ(-Rx).translate(x, 0, 0), c, m);
  if (rim === 'truck' || rim === 'steel') { // çanak jant, delikler, bijonlar
    const deep = rim === 'truck' ? 0.07 : 0.03; S(new THREE.LatheGeometry([[rr, 0], [rr * 0.9, -deep], [rr * 0.62, -deep * 0.6], [rr * 0.4, -0.004], [0, 0.004]].map(([a, b]) => new THREE.Vector2(a, b)), seg).rotateZ(-Rx).translate(fx, 0, 0), RC, [0.45, 0.6, 0, 0]);
    if (D) { const n = rim === 'truck' ? 8 : 10; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283; S(new THREE.CircleGeometry(rr * 0.1, 8).rotateY(Rx).translate(fx - side * deep * 0.68, Math.cos(a) * rr * 0.76, Math.sin(a) * rr * 0.76), BLACK, M.dark); S(new THREE.CylinderGeometry(0.013, 0.013, 0.03, 6).rotateZ(Math.PI / 2).translate(fx + side * 0.002, Math.cos(a + 0.3) * rr * 0.3, Math.sin(a + 0.3) * rr * 0.3), STEELC, M.steel); } dome(rr * 0.2, fx, RC, [0.4, 0.7, 0, 0], 0.045); }
  } else if (rim === 'cap') { // plastik jant kapağı
    S(new THREE.LatheGeometry([[rr, -0.004], [rr * 0.94, 0.008], [rr * 0.5, 0.014], [0, 0.016]].map(([a, b]) => new THREE.Vector2(a, b)), seg).rotateZ(-Rx).translate(fx, 0, 0), RGB(0.45, 0.46, 0.48), [0.4, 0.7, 0, 0]);
    if (D) for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283; S(new THREE.PlaneGeometry(rr * 0.13, rr * 0.4).translate(0, rr * 0.66, 0).rotateY(Rx).rotateX(a).translate(fx + side * 0.0145, 0, 0), BLACK, M.dark); }
  } else {
    S(new THREE.CylinderGeometry(rr, rr, w * 0.84, seg, 1, true).rotateZ(Math.PI / 2), dark ? BLACK : RGB(0.09, 0.09, 0.095), M.rim); if (D) S(new THREE.TorusGeometry(rr - 0.005, 0.011, 6, seg).rotateY(Math.PI / 2).translate(fx, 0, 0), RC, MR);
    S(new THREE.CircleGeometry(rr * 0.98, seg).rotateY(Rx).translate(fx - side * (D ? 0.07 : 0.03), 0, 0), RGB(0.012, 0.012, 0.013), M.dark); if (D) S(new THREE.RingGeometry(rr * 0.3, rr * 0.74, 24).rotateY(Rx).translate(fx - side * 0.055, 0, 0), RGB(0.2, 0.2, 0.21), [0.34, 0.9, 0, 0]);
    const spoke = (a: number, w0: number, w1: number, tilt = 0, th = 0.028, len = 0.95) => { // göbekten kenara incelen/genişleyen kol
      if (!D) { S(new THREE.PlaneGeometry((w0 + w1) / 2, rr * 0.92).translate(0, rr * 0.5, 0).rotateY(Rx).rotateX(a).translate(fx - side * 0.012, 0, 0), RC, MR); return; }
      const g = new THREE.BoxGeometry(th, rr * len, 1, 1, 2, 1), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const t = q.getY(i) / (rr * len) + 0.5, f = q.getX(i) * side > 0 ? 0.72 : 1; q.setXYZ(i, q.getX(i) - side * (0.004 + 0.02 * Math.sin(t * Math.PI) * 0.6) + side * 0.012 * (1 - t), t * rr * len + rr * 0.05, q.getZ(i) * lerp(w0, w1, t) * f + tilt * t * rr); }
      g.computeVertexNormals(); S(g.rotateX(a).translate(fx - side * 0.014, 0, 0), RC, MR); };
    if (rim === 'five' || rim === 'black') for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283; if (D) { spoke(a - 0.13, 0.034, 0.03, -0.09); spoke(a + 0.13, 0.034, 0.03, 0.09); } else spoke(a, 0.05, 0.07); }
    else if (rim === 'multi') for (let i = 0; i < (D ? 12 : 7); i++) spoke((i / (D ? 12 : 7)) * 6.283, 0.03, 0.022);
    else if (rim === 'turbine') for (let i = 0; i < (D ? 8 : 6); i++) spoke((i / (D ? 8 : 6)) * 6.283, 0.045, 0.085, D ? side * 0.16 : 0);
    else if (rim === 'moto') for (let i = 0; i < (D ? 6 : 5); i++) spoke((i / (D ? 6 : 5)) * 6.283, 0.03, 0.024, D ? 0.12 : 0, 0.02);
    else if (rim === 'wire' && D) for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283, s = i % 2 ? 1 : -1; p.push(bone([side * 0.03, Math.cos(a) * 0.03, Math.sin(a) * 0.03], [fx - side * 0.02, Math.cos(a + s * 0.25) * rr, Math.sin(a + s * 0.25) * rr], 0.0018, 0.0018, STEELC, M.steel, 3)); }
    if (D) { S(new THREE.CylinderGeometry(rr * 0.2, rr * 0.26, 0.03, 16).rotateZ(-Rx).translate(fx - side * 0.012, 0, 0), RC, MR); dome(rr * 0.13, fx + side * 0.003, dark ? CHROMEC : RGB(0.06, 0.06, 0.065), M.gloss, 0.006); for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283 + 0.3; S(new THREE.CircleGeometry(0.009, 6).rotateY(Rx).translate(fx + side * 0.0045, Math.cos(a) * rr * 0.19, Math.sin(a) * rr * 0.19), BLACK, M.gloss); } } else S(new THREE.CircleGeometry(rr * 0.24, 8).rotateY(Rx).translate(fx - side * 0.008, 0, 0), RC, MR);
  }
  if (D) S(new THREE.CircleGeometry(rr, seg).rotateY(-Rx).translate(-side * (h - 0.02), 0, 0), BLACK, M.dark);
  return mergeGeometries(p)!;
}
/** dört (ya da altı) tekerleği yerine koyar. xw: tekerlek ortası; twin: çift lastikli dingiller */
export function wheelsAt(K: { add: (...g: THREE.BufferGeometry[]) => void; lod: Lod }, d: Dim, xw: number, w: number, rim: Rim, prof = 0.68, twin: number[] = []) {
  d.z.forEach((z, i) => { for (const s of [-1, 1] as const) { K.add(markAxle(wheel(rim, d.r, w, s, K.lod, prof).translate(s * xw, d.r, z), i)); if (twin.includes(i)) K.add(markAxle(wheel(rim, d.r, w, s, K.lod === 2 ? 1 : 0, prof).translate(s * (xw - w * 1.15), d.r, z), i)); }
    if (K.lod === 2) for (const s of [-1, 1]) K.add(rbox(0.05, 0.11, 0.1, 0.02, s * (xw + w / 2 - 0.075), d.r + d.r * prof * 0.42, z - d.r * prof * 0.4, i ? PLASTIC : RGB(0.3, 0.02, 0.02), M.gloss, 0.8)); // fren kaliperi
  });
}
/** koltuk: y oturağın üstü */
export function seatAt(x: number, y: number, z: number, w: number, near: boolean, c = SEATC, back = 0.6): THREE.BufferGeometry[] {
  if (!near) return [tag(new THREE.BoxGeometry(w, 0.12, 0.46).translate(x, y - 0.06, z), c, M.cloth), tag(new THREE.BoxGeometry(w, back - 0.04, 0.1).rotateX(-0.2).translate(x, y + 0.26, z - 0.27), c, M.cloth), tag(new THREE.BoxGeometry(w * 0.5, 0.15, 0.08).translate(x, y + back + 0.03, z - 0.34), c, M.cloth)];
  const o = [rbox(w, 0.15, 0.5, 0.05, x, y - 0.07, z, c, M.cloth, -0.08, 2), rbox(w, back, 0.13, 0.055, x, y + 0.25, z - 0.28, c, M.cloth, -0.2, 2), rbox(w * 0.5, 0.17, 0.09, 0.04, x, y + back + 0.05, z - 0.36, c, M.cloth, -0.1, 2)];
  return o;
}
/** direksiyon simidi (trafik) */
export const steerWheel = (x: number, y: number, z: number, tilt: number, r: number, near: boolean) => [tag(new THREE.TorusGeometry(r, 0.016, near ? 7 : 4, near ? 22 : 10).rotateX(tilt).translate(x, y, z), PLASTIC, M.soft), rbox(r * 1.8, 0.045, 0.02, 0.008, x, y, z, PLASTIC, M.soft, tilt)];
export { rbox, bone, orb, tag, M, W };
