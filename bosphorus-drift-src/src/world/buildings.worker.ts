// Bina geometrisi arka planda (Web Worker) üretilir (İstanbul 3D Sürüş v2'den uyarlandı).
// Bosphorus Drift: pist koridoruna değen binalar atlanır, tabanlar düzeltilmiş zemine oturur.
// lod 0 (çok yakın): + balkonlar · lod 1 (yakın): duvarlar, gerçek çatılar, saçak, tente, cumba · lod 2 (uzak): sade kutu.
import { ShapeUtils, Vector2 } from 'three';

type Ring = number[]; type Poly = Ring[];
/** Boğaz ve Sultanahmet evleri: ölçüleriyle verilen dikdörtgen ev (kit.ts, House) */
interface House { x: number; z: number; y: number; ang: number; L: number; W: number; h: number; rh?: number; roof?: number; wall?: string; roofC?: string; wood?: boolean; front?: boolean; seed?: number; noShop?: boolean }
interface Bld { wood?: boolean; noShop?: boolean; front?: [number, number]; k: number; w: number; r: number; fl: number; base: number; eave: number; rh: number; c: number; hip: number[] | null; p: Poly[]; inn: Poly[] }
interface Keep { gx0: number; gz0: number; step: number; nx: number; nz: number; h: Float32Array; trk: Float32Array }
interface Req { type: 'init'; buf: ArrayBuffer; index: number[][]; palette: { walls: string[]; roofs: string[]; flats: string[] }; keep: Keep; fresh?: boolean }
interface Build { type: 'build'; id: number; chunk: number; lod: number }

let KEEP: Keep; const HASH = new Map<string, number[]>();
function groundAt(x: number, z: number) {
  const K = KEEP, fx = Math.min(Math.max((x - K.gx0) / K.step, 0), K.nx - 1.001), fz = Math.min(Math.max((z - K.gz0) / K.step, 0), K.nz - 1.001);
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, h = K.h, n = K.nx;
  return (h[j * n + i] * (1 - u) + h[j * n + i + 1] * u) * (1 - v) + (h[(j + 1) * n + i] * (1 - u) + h[(j + 1) * n + i + 1] * u) * v;
}
function nearTrack(x: number, z: number) {
  const ci = Math.floor(x / 20), cj = Math.floor(z / 20), T = KEEP.trk;
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
    const l = HASH.get(`${ci + a},${cj + b}`); if (!l) continue;
    for (const k of l) { const dx = x - T[k * 3], dz = z - T[k * 3 + 1], r = T[k * 3 + 2]; if (dx * dx + dz * dz < r * r) return true; }
  }
  return false;
}
function blocked(o: { p: number[][][] }) {
  for (const poly of o.p) { const r = poly[0];
    for (let i = 0; i < r.length; i += 2) {
      const j = (i + 2) % r.length, L = Math.hypot(r[j] - r[i], r[j + 1] - r[i + 1]), n = Math.max(1, Math.ceil(L / 2));
      for (let k = 0; k < n; k++) if (nearTrack(r[i] + (r[j] - r[i]) * k / n, r[i + 1] + (r[j + 1] - r[i + 1]) * k / n)) return true;
    } }
  return false;
}
let BUF: DataView; let INDEX: number[][]; let CH = 250;
/** yeni tarz: boyalı cepheler, hafif yamuk evler, bacalar */
let FRESH = false;
let WALLS: number[][] = [], ROOFS: number[][] = [], FLATS: number[][] = [];
const hex = (s: string) => { const n = parseInt(s.slice(1), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255].map((v) => Math.pow(v, 2.2)); };

function decode(ci: number): { ox: number; oz: number; list: Bld[] } {
  const [cx, cz, off, len] = INDEX[ci]; const ox = (cx + 0.5) * CH, oz = (cz + 0.5) * CH;
  let p = off; const end = off + len; const d = BUF;
  const u8 = () => d.getUint8(p++), i16 = () => { const v = d.getInt16(p, true); p += 2; return v; }, u16 = () => { const v = d.getUint16(p, true); p += 2; return v; }, f32 = () => { const v = d.getFloat32(p, true); p += 4; return v; };
  const polys = (): Poly[] => { const np = u8(), out: Poly[] = []; for (let a = 0; a < np; a++) { const nr = u8(), poly: Poly = []; for (let b = 0; b < nr; b++) { const n = u16(), r: Ring = new Array(n * 2); for (let k = 0; k < n; k++) { r[2 * k] = i16() / 10 + ox; r[2 * k + 1] = i16() / 10 + oz; } poly.push(r); } out.push(poly); } return out; };
  const list: Bld[] = [];
  while (p < end) {
    const k = u8(), w = u8(), r = u8(), fl = u8(); const base = i16() / 10, eave = i16() / 10, rh = u16() / 10, c = u16();
    let hip: number[] | null = null; if (fl & 1) { hip = [f32() + ox, f32() + oz, f32(), f32(), f32(), f32()]; }
    const P = polys(); const inn = fl & 2 ? polys() : [];
    list.push({ k, w, r, fl, base, eave, rh, c, hip, p: P, inn });
  }
  return { ox, oz, list };
}

// ---------- üçgen toplayıcı ----------
class B {
  pos: number[] = []; nor: number[] = []; col: number[] = []; fac: number[] = [];
  seed = 0; base = 0; vs = 1; sp = 3; wood = false;
  tri(a: number[], b: number[], c: number[], col: number[], up: boolean, uv: number[][] | null, kind: number) {
    let ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (up && ny < 0) { const t = b; b = c; c = t; if (uv) uv = [uv[0], uv[2], uv[1]]; nx = -nx; ny = -ny; nz = -nz; void ux; void uy; void uz; void vx; void vy; void vz; }
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const P = [a, b, c];
    for (let i = 0; i < 3; i++) {
      this.pos.push(P[i][0], P[i][1], P[i][2]); this.nor.push(nx, ny, nz); this.col.push(col[0], col[1], col[2]);
      const t = uv ? uv[i] : [P[i][0], P[i][2]];
      this.fac.push(t[0], t[1], kind, this.seed);
    }
  }
}
const area = (r: Ring) => { let s = 0; for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length; s += r[i] * r[j + 1] - r[j] * r[i + 1]; } return s / 2; };
/** kenara sığan pencere sütunu sayısı */
const nCell = (len: number, sp: number) => Math.max(1, Math.round(len / sp));
function walls(b: B, ring: Ring, y0: number, y1: number, col: number[], hole: boolean, windows: boolean) {
  let r = ring; const a = area(r);
  if ((!hole && a > 0) || (hole && a < 0)) { const rr: number[] = []; for (let i = r.length - 2; i >= 0; i -= 2) rr.push(r[i], r[i + 1]); r = rr; }
  let run = 0, cell = 0;
  for (let i = 0; i < r.length; i += 2) {
    const j = (i + 2) % r.length, len = Math.hypot(r[j] - r[i], r[j + 1] - r[i + 1]); if (len < 0.05) continue;
    if (FRESH) {
      const q0 = [r[i], y0, r[i + 1]], q1 = [r[j], y0, r[j + 1]], q2 = [r[j], y1, r[j + 1]], q3 = [r[i], y1, r[i + 1]], n = nCell(len, b.sp), w0 = (y0 - b.base) * b.vs, w1 = (y1 - b.base) * b.vs, kd = b.wood && len >= 1.2 ? 6 : windows && len >= 2.1 ? 1 : 2;
      b.tri(q0, q1, q2, col, false, [[cell, w0], [cell + n, w0], [cell + n, w1]], kd); b.tri(q0, q2, q3, col, false, [[cell, w0], [cell + n, w1], [cell, w1]], kd); cell += n; continue;
    }
    const p0 = [r[i], y0, r[i + 1]], p1 = [r[j], y0, r[j + 1]], p2 = [r[j], y1, r[j + 1]], p3 = [r[i], y1, r[i + 1]];
    const v0 = y0 - b.base, v1 = y1 - b.base, kind = windows && len >= 2.4 ? 1 : 2;
    b.tri(p0, p1, p2, col, false, [[run, v0], [run + len, v0], [run + len, v1]], kind);
    b.tri(p0, p2, p3, col, false, [[run, v0], [run + len, v1], [run, v1]], kind);
    run += len;
  }
}
function triangulate(poly: Poly): { all: Vector2[]; tris: number[][] } | null {
  const toV = (r: Ring) => { const v: Vector2[] = []; for (let i = 0; i < r.length; i += 2) v.push(new Vector2(r[i], r[i + 1])); return v; };
  const contour = toV(poly[0]); const holes = poly.slice(1).map(toV);
  try { return { all: contour.concat(...holes), tris: ShapeUtils.triangulateShape(contour, holes) }; } catch { return null; }
}
function cap(b: B, poly: Poly, y: number, col: number[], kind = 3) {
  const t = triangulate(poly); if (!t) return;
  for (const q of t.tris) { const A = t.all[q[0]], Bv = t.all[q[1]], C = t.all[q[2]]; b.tri([A.x, y, A.y], [Bv.x, y, Bv.y], [C.x, y, C.y], col, true, null, kind); }
}
// ---------- çatılar (eski haritanın "fitted roof" yöntemi): çatı, birkaç düzlemin alt zarfıdır; taşma yok ----------
type Plane = [number, number, number];
function roofPlanes(kind: number, L: number, W: number, rh: number): Plane[] {
  const k = rh / (W / 2), hl = L / 2, hw = W / 2;
  if (kind === 2) return [[0, k, k * hw], [0, -k, k * hw]];
  if (kind === 1) return [[0, k, k * hw], [0, -k, k * hw], [k, 0, k * hl], [-k, 0, k * hl]];
  const ins = Math.min(0.17 * W, 2.2), mh = Math.min(0.75 * rh + 1.4, 3.6), ks = mh / ins, k2 = Math.max(0.6, 0.12 * W) / Math.max(0.5, hw - ins);
  const P: Plane[] = [];
  for (const [a, bb, d] of [[0, 1, hw], [0, -1, hw], [1, 0, hl], [-1, 0, hl]]) { P.push([a * ks, bb * ks, d * ks]); P.push([a * k2, bb * k2, mh + (d - ins) * k2]); }
  return P;
}
const pv = (P: Plane, s: number, t: number) => P[0] * s + P[1] * t + P[2];
function clipHalf(r: number[][], f: (q: number[]) => number) {
  const out: number[][] = [];
  for (let i = 0; i < r.length; i++) {
    const a = r[i], c = r[(i + 1) % r.length], fa = f(a), fb = f(c);
    if (fa <= 0) out.push(a);
    if ((fa < 0 && fb > 0) || (fa > 0 && fb < 0)) { const u = fa / (fa - fb); out.push([a[0] + (c[0] - a[0]) * u, a[1] + (c[1] - a[1]) * u]); }
  }
  return out;
}
const area2 = (r: number[][]) => { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
function fittedRoof(b: B, polys: Poly[], hp: number[], kind: number, top: number, color: number[], upper: number[], wall: number[]) {
  const [cx, cz, ang, L, W, rh] = hp, ux = Math.cos(ang), uz = Math.sin(ang), vx = -uz, vz = ux;
  const P = roofPlanes(kind, L, W, rh);
  const toL = (x: number, z: number) => [(x - cx) * ux + (z - cz) * uz, (x - cx) * vx + (z - cz) * vz];
  const toW = (s: number, t: number, y: number) => [cx + ux * s + vx * t, y, cz + uz * s + vz * t];
  const hAt = (s: number, t: number) => { let m = 1e9; for (const q of P) m = Math.min(m, pv(q, s, t)); return Math.max(0, m); };
  for (const poly of polys) {
    const rings = poly.map((r) => { const o: number[][] = []; for (let i = 0; i < r.length; i += 2) o.push(toL(r[i], r[i + 1])); return o; });
    P.forEach((Pi, i) => {
      const fcol = kind === 3 && i % 2 === 1 ? upper : color;
      const gl = Math.hypot(Pi[0], Pi[1]), d0 = gl > 1e-6 ? Pi[0] / gl : 0, d1 = gl > 1e-6 ? Pi[1] / gl : 1, sec = Math.sqrt(1 + gl * gl);
      const ruv = (q: Vector2) => [-q.x * d1 + q.y * d0, (q.x * d0 + q.y * d1) * sec];
      const cl = rings.map((r) => { let o = r; P.forEach((Pj, j) => { if (j !== i && o.length) o = clipHalf(o, (q) => pv(Pi, q[0], q[1]) - pv(Pj, q[0], q[1]) - 1e-6); }); return o; });
      if (cl[0].length < 3 || Math.abs(area2(cl[0])) < 0.05) return;
      const contour = cl[0].map((q) => new Vector2(q[0], q[1]));
      const holes = cl.slice(1).filter((h) => h.length >= 3 && Math.abs(area2(h)) > 0.05).map((h) => h.map((q) => new Vector2(q[0], q[1])));
      let tris: number[][]; try { tris = ShapeUtils.triangulateShape(contour, holes); } catch { return; }
      const all = contour.concat(...holes);
      for (const t of tris) { const a = all[t[0]], c = all[t[1]], e = all[t[2]]; b.tri(toW(a.x, a.y, top + Math.max(0, pv(Pi, a.x, a.y))), toW(c.x, c.y, top + Math.max(0, pv(Pi, c.x, c.y))), toW(e.x, e.y, top + Math.max(0, pv(Pi, e.x, e.y))), fcol, true, [ruv(a), ruv(c), ruv(e)], 0); }
    });
    for (const r of rings) for (let e = 0; e < r.length; e++) { // çatıya kadar duvar (beşik alınlıkları, girintiler)
      const a = r[e], c = r[(e + 1) % r.length]; const ts = [0, 1];
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const fa = pv(P[i], a[0], a[1]) - pv(P[j], a[0], a[1]), fb = pv(P[i], c[0], c[1]) - pv(P[j], c[0], c[1]); if (fa * fb < 0) ts.push(fa / (fa - fb)); }
      ts.sort((x, y) => x - y);
      const pt = (u: number) => [a[0] + (c[0] - a[0]) * u, a[1] + (c[1] - a[1]) * u];
      let prev = ts[0], h0 = hAt(a[0], a[1]);
      for (let q = 1; q < ts.length; q++) {
        const u = ts[q]; if (u - prev < 1e-4 && q < ts.length - 1) continue;
        const p0 = pt(prev), p1 = pt(u), h1 = hAt(p1[0], p1[1]);
        if (Math.max(h0, h1) > 0.35) {
          const A = toW(p0[0], p0[1], top), Bq = toW(p1[0], p1[1], top), Cq = toW(p1[0], p1[1], top + h1), Dq = toW(p0[0], p0[1], top + h0);
          const el = Math.hypot(c[0] - a[0], c[1] - a[1]), ua = prev * el, ub = u * el, vt = top - b.base;
          if (h1 > 0.02) b.tri(A, Bq, Cq, wall, false, [[ua, vt], [ub, vt], [ub, vt + h1]], 2);
          if (h0 > 0.02) b.tri(A, Cq, Dq, wall, false, [[ua, vt], [ub, vt + h1], [ua, vt + h0]], 2);
        }
        prev = u; h0 = h1;
      }
    }
  }
}
function bandRoof(b: B, outer: Poly[], inset: Poly[], top: number, rh: number, color: number[], flat: number[]) {
  // bant: dış çizgiden içteki halkaya eğim, üstü düz (avlulu / L biçimli bloklar)
  const key = (x: number, z: number) => `${Math.round(x * 10)},${Math.round(z * 10)}`;
  const onIn = new Set<string>(); for (const p of inset) for (const r of p) for (let i = 0; i < r.length; i += 2) onIn.add(key(r[i], r[i + 1]));
  const bandPolys: Poly[] = outer.map((p) => [p[0], ...inset.map((q) => q[0])]);
  for (const p of bandPolys) {
    const t = triangulate(p); if (!t) continue;
    const Y = (q: Vector2) => top + (onIn.has(key(q.x, q.y)) ? rh : 0);
    for (const q of t.tris) { const A = t.all[q[0]], Bv = t.all[q[1]], C = t.all[q[2]]; b.tri([A.x, Y(A), A.y], [Bv.x, Y(Bv), Bv.y], [C.x, Y(C), C.y], color, true, null, 0); }
  }
  for (const p of inset) cap(b, p, top + rh, flat);
}
// basit Douglas-Peucker (uzak görünüm)
function simplify(r: Ring, tol: number): Ring {
  const n = r.length / 2; if (n < 6) return r;
  const keep = new Uint8Array(n); keep[0] = 1; let far = 0, fd = -1;
  for (let i = 1; i < n; i++) { const d = Math.hypot(r[2 * i] - r[0], r[2 * i + 1] - r[1]); if (d > fd) { fd = d; far = i; } } keep[far] = 1;
  const rec = (a: number, c: number) => { const ax = r[2 * a], az = r[2 * a + 1], bx = r[2 * (c % n)], bz = r[2 * (c % n) + 1], L = Math.hypot(bx - ax, bz - az) || 1e-6; let m = -1, md = tol; for (let i = a + 1; i < c; i++) { const d = Math.abs((bx - ax) * (az - r[2 * i + 1]) - (ax - r[2 * i]) * (bz - az)) / L; if (d > md) { md = d; m = i; } } if (m >= 0) { keep[m] = 1; rec(a, m); rec(m, c); } };
  rec(0, far); rec(far, n);
  const out: number[] = []; for (let i = 0; i < n; i++) if (keep[i]) out.push(r[2 * i], r[2 * i + 1]);
  return out.length >= 6 ? out : r;
}
function hash(n: number) { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); }

// ---------- İstanbul cephe renkleri (pastel apartman tonları) ----------
const ISTANBUL = ['#efe4cf', '#e9d5ab', '#f0c9a2', '#e6b8a2', '#d9a77e', '#cbd8d2', '#bccddb', '#f4f0e7', '#e8d6df', '#dbc9a9', '#b5c4a6', '#e4c774', '#d6b49a', '#c7c2b8', '#f2dcc0', '#a9bdc9'].map(hex);
const AWNING = ['#c0392b', '#2f7a50', '#2f6aa3', '#e07b2e', '#8a3a68', '#d4ad2a', '#3e8a8a', '#a8522f'].map(hex);
const mul = (c: number[], k: number) => c.map((v) => Math.min(1, v * k));
const mix = (a: number[], c: number[], t: number) => a.map((v, i) => v * (1 - t) + c[i] * t);
const WHITE = hex('#f6f3ec'), DARK = hex('#3a3d42');

/** dört köşeli yüz; n = istenen dış yön (sarma sırası buna göre düzeltilir) */
function face(b: B, p0: number[], p1: number[], p2: number[], p3: number[], n: number[], col: number[], kind = 4, uv: number[][] | null = null) {
  const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2], vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
  const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
  const ok = cx * n[0] + cy * n[1] + cz * n[2] >= 0;
  const U = uv || [[0, 0], [0, 0], [0, 0], [0, 0]];
  if (ok) { b.tri(p0, p1, p2, col, false, [U[0], U[1], U[2]], kind); b.tri(p0, p2, p3, col, false, [U[0], U[2], U[3]], kind); }
  else { b.tri(p0, p2, p1, col, false, [U[0], U[2], U[1]], kind); b.tri(p0, p3, p2, col, false, [U[0], U[3], U[2]], kind); }
}
/** dış halkayı duvarlarla aynı yönde gez: her kenar için başlangıç, yön, dış normal, uzunluk ve cephe boyunca konum (run) */
function edges(ring: Ring, sp = 3) {
  let r = ring; if (area(r) > 0) { const rr: number[] = []; for (let i = r.length - 2; i >= 0; i -= 2) rr.push(r[i], r[i + 1]); r = rr; }
  const out: { ax: number; az: number; tx: number; tz: number; nx: number; nz: number; len: number; run: number; cell: number }[] = []; let run = 0, cell = 0;
  for (let i = 0; i < r.length; i += 2) {
    const j = (i + 2) % r.length, dx = r[j] - r[i], dz = r[j + 1] - r[i + 1], len = Math.hypot(dx, dz); if (len < 0.05) continue;
    const tx = dx / len, tz = dz / len; out.push({ ax: r[i], az: r[i + 1], tx, tz, nx: -tz, nz: tx, len, run, cell }); run += len; cell += nCell(len, sp);
  }
  return out;
}
type E = ReturnType<typeof edges>[number];
const at = (e: E, s: number, d: number, y: number) => [e.ax + e.tx * s + e.nx * d, y, e.az + e.tz * s + e.nz * d];
/** kenar üstünde kutu: s0..s1 boyunca, d0..d1 dışa, y0..y1; hangi yüzler çizilsin */
function edgeBox(b: B, e: E, s0: number, s1: number, d0: number, d1: number, y0: number, y1: number, col: number[], faces: string, under?: number[]) {
  const N = [e.nx, 0, e.nz], T = [e.tx, 0, e.tz];
  if (faces.includes('f')) face(b, at(e, s0, d1, y0), at(e, s1, d1, y0), at(e, s1, d1, y1), at(e, s0, d1, y1), N, col);
  if (faces.includes('k')) face(b, at(e, s0, d0, y0), at(e, s1, d0, y0), at(e, s1, d0, y1), at(e, s0, d0, y1), [-N[0], 0, -N[2]], col);
  if (faces.includes('t')) face(b, at(e, s0, d0, y1), at(e, s1, d0, y1), at(e, s1, d1, y1), at(e, s0, d1, y1), [0, 1, 0], col);
  if (faces.includes('b')) face(b, at(e, s0, d0, y0), at(e, s1, d0, y0), at(e, s1, d1, y0), at(e, s0, d1, y0), [0, -1, 0], under || mul(col, 0.7));
  if (faces.includes('l')) face(b, at(e, s0, d0, y0), at(e, s0, d1, y0), at(e, s0, d1, y1), at(e, s0, d0, y1), [-T[0], 0, -T[2]], mul(col, 0.92));
  if (faces.includes('r')) face(b, at(e, s1, d0, y0), at(e, s1, d1, y0), at(e, s1, d1, y1), at(e, s1, d0, y1), T, mul(col, 0.92));
}

/** cephe süsleri: saçak, dükkân tenteleri, cumba (lod ≤ 1), balkonlar (lod 0) */
function facade(b: B, o: Bld, wall: number[], lod: number, seed: number) {
  const h = o.eave - o.base; if (h < 4.5) return;
  const E = edges(o.p[0][0], b.sp); if (!E.length) return;
  if (FRESH) { freshFacade(b, o, wall, lod, seed, E, h); return; }
  const corn = mix(wall, WHITE, 0.45);
  // saçak / korniş
  for (const e of E) if (e.len > 2.2) edgeBox(b, e, -0.12, e.len + 0.12, 0, 0.34, o.eave - 0.3, o.eave, corn, lod === 0 ? 'fb' : 'f');
  // kat silmesi: zemin kat üstünde ince bant
  if (h > 7 && lod === 0) for (const e of E) if (e.len > 3) edgeBox(b, e, 0, e.len, 0, 0.12, o.base + 3.55, o.base + 3.72, corn, 'ft');
  // dükkân tenteleri (zemin kat)
  if (h > 6.5) for (const e of E) {
    if (e.len < 4 || hash(seed * 31 + e.run) > 0.6) continue;
    const n = Math.max(1, Math.round(e.len / 5)), w = e.len / n;
    for (let k = 0; k < n; k++) {
      const hh = hash(seed * 7 + e.run + k * 1.3); if (hh < 0.25) continue;
      const c = AWNING[Math.floor(hh * 97) % AWNING.length], s0 = k * w + 0.35, s1 = (k + 1) * w - 0.35; if (s1 - s0 < 1.6) continue;
      const y0 = o.base + 3.15, y1 = o.base + 2.6, d = 1.25;
      face(b, at(e, s0, 0, y0), at(e, s1, 0, y0), at(e, s1, d, y1), at(e, s0, d, y1), [e.nx * 0.4, 1, e.nz * 0.4], c);
      face(b, at(e, s0, 0, y0 - 0.02), at(e, s1, 0, y0 - 0.02), at(e, s1, d, y1 - 0.02), at(e, s0, d, y1 - 0.02), [-e.nx * 0.4, -1, -e.nz * 0.4], mul(c, 0.7));
      edgeBox(b, e, s0, s1, d - 0.02, d, y1 - 0.3, y1, mul(c, 0.9), 'fb');
    }
  }
  // cumba (İstanbul'a özgü çıkma): en uzun kenarda, bazı binalarda
  let cumba: [E, number, number] | null = null;
  if (h > 8 && h < 26 && hash(seed * 13) < 0.38) {
    const e = E.reduce((a, c) => (c.len > a.len ? c : a));
    if (e.len >= 8) {
      const w = Math.min(4.2, e.len * 0.4), s0 = (e.len - w) / 2, s1 = s0 + w, d = 0.85, y0 = o.base + 3.75, y1 = o.eave - 0.45;
      const cc = mul(wall, 0.94 + 0.12 * hash(seed * 5));
      const uv = [[e.run + s0, y0 - o.base], [e.run + s1, y0 - o.base], [e.run + s1, y1 - o.base], [e.run + s0, y1 - o.base]];
      face(b, at(e, s0, d, y0), at(e, s1, d, y0), at(e, s1, d, y1), at(e, s0, d, y1), [e.nx, 0, e.nz], cc, 1, uv);
      edgeBox(b, e, s0, s1, 0, d, y0, y1, cc, 'lrbt', mul(cc, 0.62));
      edgeBox(b, e, s0 - 0.08, s1 + 0.08, 0, d + 0.1, y1, y1 + 0.18, corn, 'ftblr');
      cumba = [e, s0 - 0.6, s1 + 0.6];
    }
  }
  if (lod > 0) return;
  // balkonlar: pencere sütunlarıyla hizalı (gölgelendiricideki aralıkla aynı)
  if (h < 7.5 || h > 34 || hash(seed * 17) > 0.62) return;
  const sd = Math.floor(seed * 997 + 0.5) / 997, sp = 2.9 + sd * 0.8;
  const metal = hash(seed * 23) < 0.3, par = metal ? mix(wall, DARK, 0.35) : mix(wall, WHITE, 0.35), slabC = mix(wall, WHITE, 0.25);
  const every = hash(seed * 29) < 0.5 ? 2 : 3, ph = Math.floor(hash(seed * 41) * every);
  let count = 0;
  for (const e of E) {
    if (e.len < 5.5) continue;
    const k0 = Math.ceil(e.run / sp), k1 = Math.floor((e.run + e.len) / sp) - 1;
    for (let kc = k0; kc <= k1; kc++) {
      if ((kc + ph) % every !== 0) continue;
      const c = (kc + 0.5) * sp - e.run; if (c < 1.6 || c > e.len - 1.6) continue;
      if (cumba && cumba[0] === e && c > cumba[1] && c < cumba[2]) continue;
      for (let f = 1; 3.2 * f + 2.9 < h - 0.3; f++) {
        if (count++ > 24) return;
        const y0 = o.base + 3.2 * f + 0.78, s0 = c - 1.2, s1 = c + 1.2, D = 1.0, t = 0.07, top = y0 + 1.05;
        edgeBox(b, e, s0, s1, 0, D, y0 - 0.15, y0, slabC, 'fbt', mul(slabC, 0.78));            // döşeme
        edgeBox(b, e, s0, s1, D - t, D, y0, top, par, metal ? 'fkt' : 'fkt');                 // ön korkuluk
        edgeBox(b, e, s0, s0 + t, 0, D - t, y0, top, par, 'lr');                             // yan korkuluklar
        edgeBox(b, e, s1 - t, s1, 0, D - t, y0, top, par, 'lr');
      }
    }
  }
}

/** yeni tarz cephe: kalın saçak, köşe taşları, tente, cumba, balkon, baca */
function freshFacade(b: B, o: Bld, wall: number[], lod: number, seed: number, E: E[], h: number) {
  const vs = b.vs, Y = (v: number) => o.base + v / vs, corn = mix(wall, WHITE, 0.55), wood = hex(['#8a4a28', '#6a3a24', '#a8602e'][Math.floor(hash(seed * 3) * 3)]), top = h * vs;
  for (const e of E) if (e.len > 1.8) {
    edgeBox(b, e, -0.34, e.len + 0.34, -0.1, 0.42, o.eave - 0.26, o.eave + 0.05, wood, 'fbt', mul(wood, 0.6)); // saçak tahtası
    if (lod === 0) for (let s = 0.4; s < e.len - 0.2; s += 1.1) edgeBox(b, e, s, s + 0.16, 0, 0.34, o.eave - 0.48, o.eave - 0.24, wood, 'flrb');
    if (top > 6 && e.len > 3) edgeBox(b, e, -0.1, e.len + 0.1, 0, 0.16, Y(3.32), Y(3.32) + 0.2, corn, 'ftb'); // kat silmesi
  }
  if (hash(seed * 11) < 0.55) for (const e of E) if (e.len > 4) for (const s of [0, e.len - 0.46]) { // köşe taşları
    for (let y = o.base + 0.2, k = 0; y < o.eave - 0.8; y += 0.62, k++) { const w = k % 2 ? 0.46 : 0.7, s0 = s === 0 ? 0 : e.len - w; edgeBox(b, e, s0, s0 + w, 0, 0.09, y, y + 0.54, corn, lod === 0 ? 'fltrb' : 'f'); }
  }
  if (top > 3 && !o.noShop) for (const e of E) { // tenteler
    if (e.len < 2.6 || hash(seed * 31 + e.run) > 0.72) continue; const n = nCell(e.len, b.sp), w = e.len / n;
    for (let k = 0; k < n; k++) {
      const hh = hash(seed * 7 + e.run + k * 1.3); if (hh < 0.42) continue; const c = AWN2[Math.floor(hh * 97) % AWN2.length], s0 = k * w + 0.12, s1 = (k + 1) * w - 0.12, y0 = Y(2.76), y1 = Y(2.2), d = 1.35, m = Math.round((s1 - s0) / 0.42), t = (s: number) => [s, 0];
      face(b, at(e, s0, 0.02, y0), at(e, s1, 0.02, y0), at(e, s1, d, y1), at(e, s0, d, y1), [e.nx * 0.4, 1, e.nz * 0.4], c, 5, [t(0), t(m), t(m), t(0)]);
      face(b, at(e, s0, 0.02, y0 - 0.03), at(e, s1, 0.02, y0 - 0.03), at(e, s1, d, y1 - 0.03), at(e, s0, d, y1 - 0.03), [-e.nx * 0.4, -1, -e.nz * 0.4], mul(c, 0.45), 4);
      for (let q = 0; q < m; q++) { const a = s0 + (s1 - s0) * q / m, z = s0 + (s1 - s0) * (q + 1) / m, col = q % 2 ? WHITE : c, mid = (a + z) / 2; b.tri(at(e, a, d, y1 + 0.02), at(e, mid, d + 0.02, y1 - 0.42), at(e, z, d, y1 + 0.02), col, false, null, 4); b.tri(at(e, a, d, y1 + 0.02), at(e, z, d, y1 + 0.02), at(e, mid, d + 0.02, y1 - 0.42), mul(col, 0.6), false, null, 4); } // sarkan dilimler
    }
  }
  let cum: [E, number, number] | null = null;
  if (top > 6.2 && h < 26 && (o.front || hash(seed * 13) < 0.5)) { // cumba, altında payandalar
    const e = E.reduce((a, c) => (o.front ? c.nx * o.front[0] + c.nz * o.front[1] > a.nx * o.front[0] + a.nz * o.front[1] : c.len > a.len) ? c : a), n = nCell(e.len, b.sp);
    if (e.len >= 5) {
      const w = e.len / n, k0 = Math.floor((n - 1) / 2 - (n > 3 ? 0.5 : 0)), kn = n > 3 ? 2 : 1, s0 = k0 * w + 0.05, s1 = (k0 + kn) * w - 0.05, d = 1.05, y0 = Y(3.36), y1 = o.eave - 0.32, cc = hash(seed * 5) < 0.6 ? hex(['#b5602c', '#2f8f7a', '#c8412e', '#2f6fb3', '#e0a030'][Math.floor(hash(seed * 19) * 5)]) : mul(wall, 1.08);
      const uv = [[e.cell + k0, (y0 - o.base) * vs], [e.cell + k0 + kn, (y0 - o.base) * vs], [e.cell + k0 + kn, (y1 - o.base) * vs], [e.cell + k0, (y1 - o.base) * vs]];
      face(b, at(e, s0, d, y0), at(e, s1, d, y0), at(e, s1, d, y1), at(e, s0, d, y1), [e.nx, 0, e.nz], cc, 6, uv);
      edgeBox(b, e, s0, s1, 0, d, y0, y1, cc, 'lrbt', mul(cc, 0.5)); edgeBox(b, e, s0 - 0.16, s1 + 0.16, 0, d + 0.18, y1, y1 + 0.24, wood, 'ftblr'); edgeBox(b, e, s0 - 0.08, s1 + 0.08, 0, d + 0.1, y0 - 0.16, y0 + 0.06, wood, 'ftblr');
      for (const s of [s0 + 0.2, (s0 + s1) / 2 - 0.09, s1 - 0.38]) { face(b, at(e, s, 0, y0 - 1.0), at(e, s, d * 0.92, y0 - 0.16), at(e, s, 0, y0 - 0.16), at(e, s, 0, y0 - 0.16), [-e.tx, 0, -e.tz], wood); face(b, at(e, s + 0.18, 0, y0 - 1.0), at(e, s + 0.18, d * 0.92, y0 - 0.16), at(e, s + 0.18, 0, y0 - 0.16), at(e, s + 0.18, 0, y0 - 0.16), [e.tx, 0, e.tz], wood); face(b, at(e, s, 0, y0 - 1.0), at(e, s + 0.18, 0, y0 - 1.0), at(e, s + 0.18, d * 0.92, y0 - 0.16), at(e, s, d * 0.92, y0 - 0.16), [e.nx, -0.5, e.nz], mul(wood, 1.15)); }
      cum = [e, k0, k0 + kn];
    }
  }
  if (o.hip && hash(seed * 43) < 0.75) { // baca
    const [cx, cz, ang, L, W, rh] = o.hip, sx = (hash(seed * 47) - 0.5) * L * 0.5, sz = (hash(seed * 53) < 0.5 ? 1 : -1) * W * 0.22, x = cx + Math.cos(ang) * sx - Math.sin(ang) * sz, z = cz + Math.sin(ang) * sx + Math.cos(ang) * sz, ring = [x - 0.45, z - 0.45, x - 0.45, z + 0.45, x + 0.45, z + 0.45, x + 0.45, z - 0.45], cap2 = [x - 0.6, z - 0.6, x - 0.6, z + 0.6, x + 0.6, z + 0.6, x + 0.6, z - 0.6], y0 = o.eave + rh * 0.3, y1 = o.eave + rh + 0.9, bc = hex('#d8805a');
    walls(b, ring, y0, y1, bc, false, false); walls(b, cap2, y1, y1 + 0.24, corn, false, false); cap(b, [cap2], y1 + 0.24, corn, 4);
  }
  if (lod > 0 || h < 7 || h > 34 || hash(seed * 17) > 0.6) return;
  const slab = mix(wall, WHITE, 0.4), iron = hex('#2c2a44'), every = hash(seed * 29) < 0.5 ? 2 : 3, ph = Math.floor(hash(seed * 41) * every); let count = 0;
  for (const e of E) { if (e.len < 4.5) continue; const n = nCell(e.len, b.sp), w = e.len / n;
    for (let k = 0; k < n; k++) { if ((k + ph) % every || (cum && cum[0] === e && k >= cum[1] && k < cum[2])) continue; const c = (k + 0.5) * w;
      for (let f = 1; 3.2 * f + 2.9 < top; f++) { if (count++ > 20) return; const y0 = Y(3.2 * f + 0.62), s0 = c - 1.15, s1 = c + 1.15, D = 0.95, t = 0.06, yt = y0 + 0.92;
        edgeBox(b, e, s0 - 0.08, s1 + 0.08, 0, D + 0.08, y0 - 0.18, y0, slab, 'fbtlr', mul(slab, 0.6)); edgeBox(b, e, s0, s1, D - t, D, yt - 0.08, yt, iron, 'fktb');
        for (let q = 0; q <= 7; q++) { const s = s0 + (s1 - s0) * q / 7; edgeBox(b, e, s - 0.025, s + 0.025, D - t, D, y0, yt, iron, 'fk'); } edgeBox(b, e, s0, s0 + t, 0, D, y0 + 0.4, yt, iron, 'lr'); edgeBox(b, e, s1 - t, s1, 0, D, y0 + 0.4, yt, iron, 'lr'); } } }
}
const AWN2 = ['#e0352b', '#1f9a5a', '#1f6fd6', '#ff9a1e', '#c83a78', '#ffc21a', '#1fa8a8'].map(hex);
const WALL2 = ['#f6d58a', '#f2a65e', '#e8826a', '#f7e6c0', '#8fcfc0', '#8fbfe8', '#f0b8b0', '#ffd45e', '#d9785a', '#b8d88a', '#c9b0e8', '#fff0d2', '#e6a04a', '#6fb8b0', '#f4c69a', '#e86a5a'].map(hex);
const FLAT2 = ['#c98558', '#b9704a', '#d79a66', '#a9684c', '#c07a5e'].map(hex);
const ROOF2 = ['#e0622e', '#d9532c', '#ea7638', '#c84a2e', '#e58a48'].map(hex);

function buildChunk(ci: number, lod: number) { return buildList(decode(ci).list, lod, null); }
/** hazır ölçülü evleri yapı kaydına çevirir */
function houseList(hs: House[]): Bld[] {
  return hs.map((q) => { const c = Math.cos(q.ang), n = Math.sin(q.ang), a = q.L / 2, w = q.W / 2, P = (u: number, v: number) => [q.x + c * u - n * v, q.z + n * u + c * v], rh = q.rh ?? Math.min(q.L, q.W) * 0.36;
    return { k: q.roof ?? 1, w: 0, r: 0, fl: 1, base: q.y, eave: q.y + q.h, rh, c: q.seed ?? Math.floor(Math.abs(q.x * 13.7 + q.z * 7.3)), hip: q.L >= q.W ? [q.x, q.z, q.ang, q.L, q.W, rh] : [q.x, q.z, q.ang + Math.PI / 2, q.W, q.L, rh], p: [[[...P(-a, -w), ...P(a, -w), ...P(a, w), ...P(-a, w)]]], inn: [], wood: q.wood, noShop: q.noShop, front: q.front ? [-n, c] : undefined }; });
}
/** lod 0 tam süslü, 1 yakın, 2 uzak kutu, 3 uzak ev (gerçek çatı, saçak, pencere; süssüz) */
function buildList(list: Bld[], lod: number, spec: House[] | null) {
  const SH: number[] = []; let ix = -1;
  const b = new B(); const seg: number[] = [];
  for (const o of list) {
    ix++; if (!spec && blocked(o)) continue;
    const seed = hash(o.c + o.base * 7.1); b.wood = !!o.wood;
    if (!spec) { let mn = 1e9; for (const poly of o.p) { const r = poly[0]; for (let i = 0; i < r.length; i += 2) mn = Math.min(mn, groundAt(r[i], r[i + 1])); }
      const nb = mn - 0.4, d = nb - o.base; o.base = nb; o.eave += d; }
    b.seed = seed; b.base = o.base;
    const wc = ISTANBUL[Math.floor(hash(o.c * 1.37 + o.base * 0.71) * ISTANBUL.length) % ISTANBUL.length], rc = ROOFS[o.r % ROOFS.length] || wc, fc = FRESH ? FLAT2[o.c % FLAT2.length] : FLATS[o.c % FLATS.length];
    const jit = 0.94 + 0.1 * hash(o.c * 3.3), wall = wc.map((v) => v * jit), roof = rc.map((v) => v * (0.95 + 0.1 * hash(o.c * 1.7)));
    const tall = o.eave - o.base > 4, i0 = b.pos.length, sh0 = SH.length;
    if (FRESH) {
      const h = o.eave - o.base, n = Math.max(1, Math.round(h / 3.2)); b.sp = 2.9 + Math.floor(seed * 997 + 0.5) / 997 * 0.8; b.vs = n === 1 ? 3.4 / h : (3.2 * n) / h;
      const k = Math.floor(hash(o.c * 1.37 + o.base * 0.71) * 997); wall.splice(0, 3, ...WALL2[k % WALL2.length].map((v) => v * jit)); roof.splice(0, 3, ...ROOF2[(k >> 3) % ROOF2.length].map((v) => v * (0.9 + 0.2 * hash(o.c * 1.7))));
      if (spec) { const q = spec[ix]; if (q.wall) wall.splice(0, 3, ...hex(q.wall).map((v) => v * jit)); if (q.roofC) roof.splice(0, 3, ...hex(q.roofC)); }
      if (lod < 2) { const add = (a: number[], c: number[], e: number[]) => SH.push(...a, ...c, ...e), T = o.eave + (o.hip ? o.hip[5] * 0.6 : 0.3);
        for (const poly of o.p) { const r = simplify(poly[0], 0.8); for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length; add([r[i], o.base, r[i + 1]], [r[j], o.base, r[j + 1]], [r[j], T, r[j + 1]]); add([r[i], o.base, r[i + 1]], [r[j], T, r[j + 1]], [r[i], T, r[i + 1]]); } const t = triangulate([r]); if (t) for (const q of t.tris) add([t.all[q[0]].x, T, t.all[q[0]].y], [t.all[q[1]].x, T, t.all[q[1]].y], [t.all[q[2]].x, T, t.all[q[2]].y]); } }
    }
    const lean = () => { // hafif yamuk: yukarı doğru genişler ve bir yana yatar
      if (!FRESH) return; const h = Math.max(3, o.eave - o.base), r = o.p[0][0]; let cx = 0, cz = 0, R = 0; for (let i = 0; i < r.length; i += 2) { cx += r[i]; cz += r[i + 1]; } cx /= r.length / 2; cz /= r.length / 2; for (let i = 0; i < r.length; i += 2) R = Math.max(R, Math.hypot(r[i] - cx, r[i + 1] - cz));
      const k = Math.min(0.07, 0.7 / Math.max(3, R)) * (0.5 + hash(seed * 61)), a = hash(seed * 67) * 6.283, l = 0.022 * h * hash(seed * 71), lx = Math.cos(a) * l, lz = Math.sin(a) * l;
      const go = (P: number[], from: number) => { for (let i = from; i < P.length; i += 3) { const t = Math.max(0, (P[i + 1] - o.base) / h), g = k * t * t; P[i] += (P[i] - cx) * g + lx * t; P[i + 2] += (P[i + 2] - cz) * g + lz * t; } }; go(b.pos, i0); go(SH, sh0);
    };
    if (lod === 2) {
      for (const poly of o.p) { const r = simplify(poly[0], 2.5); walls(b, r, o.base, o.eave + (o.hip ? o.hip[5] * 0.45 : 0), wall, false, tall); cap(b, [r], o.eave + (o.hip ? o.hip[5] * 0.45 : 0), o.hip ? roof : fc, FRESH && o.hip ? 7 : 3); }
      lean(); continue;
    }
    for (const poly of o.p) poly.forEach((ring, k) => walls(b, ring, o.base, o.eave, wall, k > 0, tall));
    const roofK = o.k;
    if (o.hip && (roofK === 1 || roofK === 2 || roofK === 3)) {
      const upper = roof.map((v) => v * 0.8);
      fittedRoof(b, o.p, o.hip, roofK, o.eave, roof, upper, wall);
    } else if (roofK === 5 && o.inn.length && o.rh > 0) {
      bandRoof(b, o.p, o.inn, o.eave, o.rh, roof, fc);
    } else {
      for (const poly of o.p) {
        cap(b, poly, o.eave, fc);
        // korkuluk (düz çatı kenarı)
        if (o.eave - o.base > 6) for (const ring of poly.slice(0, 1)) walls(b, ring, o.eave, o.eave + 0.8, wall, false, false);
      }
    }
    if (lod === 3) { const wd = mix(wall, WHITE, 0.6); for (const e of edges(o.p[0][0], b.sp)) edgeBox(b, e, -0.3, e.len + 0.3, 0, 0.38, o.eave - 0.24, o.eave + 0.04, wd, 'fb', mul(wd, 0.6)); }
    else if (o.p.length && o.p[0].length) facade(b, o, wall, lod, seed);
    lean();
    // çarpışma: dış duvar parçaları
    if (o.eave - o.base > 2.2) for (const poly of o.p) for (const r of poly) for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length; seg.push(r[i], r[i + 1], r[j], r[j + 1]); }
  }
  return { pos: new Float32Array(b.pos), nor: new Float32Array(b.nor), col: new Float32Array(b.col), fac: new Float32Array(b.fac), seg: new Float32Array(seg), sh: new Float32Array(SH) };
}

self.onmessage = (e: MessageEvent<Req | Build | { type: 'houses'; list: House[]; lod: number }>) => {
  const m = e.data;
  if (m.type === 'houses') { FRESH = true; const r = buildList(houseList(m.list), m.lod, m.list); (self as unknown as Worker).postMessage(r, [r.pos.buffer, r.nor.buffer, r.col.buffer, r.fac.buffer, r.seg.buffer, r.sh.buffer]); return; }
  if (m.type === 'init') { BUF = new DataView(m.buf); INDEX = m.index; KEEP = m.keep; FRESH = !!m.fresh;
    for (let k = 0; k < KEEP.trk.length / 3; k++) { const key = `${Math.floor(KEEP.trk[k * 3] / 20)},${Math.floor(KEEP.trk[k * 3 + 1] / 20)}`; (HASH.get(key) || HASH.set(key, []).get(key)!).push(k); } WALLS = m.palette.walls.map(hex); ROOFS = m.palette.roofs.map(hex); FLATS = m.palette.flats.map(hex); return; }
  if (m.type === 'build') {
    const r = buildChunk(m.chunk, m.lod);
    (self as unknown as Worker).postMessage({ id: m.id, chunk: m.chunk, lod: m.lod, ...r }, [r.pos.buffer, r.nor.buffer, r.col.buffer, r.fac.buffer, r.seg.buffer, r.sh.buffer]);
  }
};
export {};
