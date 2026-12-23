// Araba modeli (dosya yok, kodla üretilir): modern, markasız bir sedan.
// Gövde, yan görünüş ve üst görünüş eğrilerinden örülür; tekerlek yuvaları gerçekten oyuktur, camlar, direkler, kapı araları,
// ızgara, farlar ve stoplar yüzeye oturan ayrı parçalardır. Her yüzeyin kendi parlaklığı vardır (boya, cam, krom, plastik, lastik).
// Oyuncu arabası ayrıntılı, trafik arabaları aynı modelin hafif hâli.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** parçalı doğrusal eğri: [[z, değer], ...] */
export function curve(pts: number[][], z: number) {
  if (z <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (z <= pts[i][0]) { const t = (z - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]); return lerp(pts[i - 1][1], pts[i][1], t * t * (3 - 2 * t)); }
  return pts[pts.length - 1][1];
}

export interface Section { z: number; w: number; y0: number; y1: number; n: number; taper: number }
type Colorer = (zMid: number, tMid: number, yMid: number) => THREE.Color;

/** kesitleri örerek kapalı kabuk: düzgün (yumuşak) normaller, yüz başına renk */
export function loft(secs: Section[], M: number, colorOf: Colorer, capEnds = true): THREE.BufferGeometry {
  const P: number[][][] = secs.map((s) => {
    const ring: number[][] = [];
    for (let k = 0; k < M; k++) {
      const a = (k / M) * Math.PI * 2 - Math.PI / 2; // alt ortadan başlar, sağ yandan yukarı
      const ca = Math.cos(a), sa = Math.sin(a), e = 2 / s.n;
      const yc = (s.y0 + s.y1) / 2, hh = (s.y1 - s.y0) / 2;
      const y = yc + hh * Math.sign(sa) * Math.pow(Math.abs(sa), e);
      const tp = 1 - s.taper * sstep(s.y0, s.y1, y); // yukarı doğru daralma (cam eğimi)
      ring.push([s.w * tp * Math.sign(ca) * Math.pow(Math.abs(ca), e), y, s.z]);
    }
    return ring;
  });
  // yumuşak normaller: komşu noktalardan
  const N: THREE.Vector3[][] = P.map((ring, i) => ring.map((p, k) => {
    const a = P[Math.min(P.length - 1, i + 1)][k], b = P[Math.max(0, i - 1)][k], c = ring[(k + 1) % M], d = ring[(k + M - 1) % M];
    const u = new THREE.Vector3(a[0] - b[0], a[1] - b[1], a[2] - b[2]), v = new THREE.Vector3(c[0] - d[0], c[1] - d[1], c[2] - d[2]);
    const n = new THREE.Vector3().crossVectors(u, v).normalize(); const yc = (secs[i].y0 + secs[i].y1) / 2;
    if (n.lengthSq() < 0.5) n.set(p[0], p[1] - yc, 0).normalize();
    if (n.x * p[0] + n.y * (p[1] - yc) < 0) n.negate(); // dışa baksın
    return n;
  }));
  const pos: number[] = [], nor: number[] = [], col: number[] = [];
  const push = (i: number, k: number, c: THREE.Color) => { const p = P[i][k % M], n = N[i][k % M]; pos.push(p[0], p[1], p[2]); nor.push(n.x, n.y, n.z); col.push(c.r, c.g, c.b); };
  for (let i = 0; i < secs.length - 1; i++) for (let k = 0; k < M; k++) {
    const zm = (secs[i].z + secs[i + 1].z) / 2, ym = (P[i][k][1] + P[i][(k + 1) % M][1] + P[i + 1][k][1] + P[i + 1][(k + 1) % M][1]) / 4;
    const c = colorOf(zm, (k + 0.5) / M, ym);
    push(i, k, c); push(i, k + 1, c); push(i + 1, k + 1, c); push(i, k, c); push(i + 1, k + 1, c); push(i + 1, k, c);
  }
  if (capEnds) for (const [i, flip] of [[0, false], [secs.length - 1, true]] as [number, boolean][]) {
    const ring = P[i], cx = 0, cy = (secs[i].y0 + secs[i].y1) / 2, nz = flip ? 1 : -1, c = colorOf(secs[i].z, 0.25, cy);
    for (let k = 0; k < M; k++) {
      const a = ring[k], b = ring[(k + 1) % M]; const tri = flip ? [[cx, cy, secs[i].z], a, b] : [[cx, cy, secs[i].z], b, a];
      for (const p of tri) { pos.push(p[0], p[1], p[2]); nor.push(0, 0, nz); col.push(c.r, c.g, c.b); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  // sarma yönü: normaller dışa baksın
  const p = g.attributes.position, n = g.attributes.normal, a = new THREE.Vector3(), b = new THREE.Vector3(), c2 = new THREE.Vector3(), fn = new THREE.Vector3(), vn = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c2.fromBufferAttribute(p, i + 2); fn.crossVectors(b.clone().sub(a), c2.clone().sub(a)); vn.fromBufferAttribute(n, i);
    if (fn.dot(vn) < 0) for (const arr of [p, n, g.attributes.color]) { const x = arr.getX(i + 1), y = arr.getY(i + 1), z = arr.getZ(i + 1); arr.setXYZ(i + 1, arr.getX(i + 2), arr.getY(i + 2), arr.getZ(i + 2)); arr.setXYZ(i + 2, x, y, z); }
  }
  return g;
}
export function part(g: THREE.BufferGeometry, c: THREE.Color) {
  if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv');
  const n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.clearGroups(); return g;
}
export const boxp = (w: number, h: number, l: number, x: number, y: number, z: number, c: THREE.Color) => part(new THREE.BoxGeometry(w, h, l).translate(x, y, z), c);

export const CAR = { length: 4.5, halfW: 0.9, wheelR: 0.33, wheelZ: 1.36, wheelX: 0.775, archR: 0.405 };
/** cam rengi (çarpışmada camı tanımak için dışarı açık) */
export const GLASS = new THREE.Color().setRGB(0.085, 0.095, 0.108);
const TRIM = new THREE.Color().setRGB(0.012, 0.013, 0.015), CHROME = new THREE.Color().setRGB(0.72, 0.74, 0.77), TYRE = new THREE.Color().setRGB(0.014, 0.014, 0.016), RIM = new THREE.Color().setRGB(0.62, 0.64, 0.67), DARK = new THREE.Color().setRGB(0.004, 0.004, 0.005);
const WHITE = new THREE.Color().setRGB(0.82, 0.82, 0.8), REDL = new THREE.Color().setRGB(0.32, 0.012, 0.01);
/** yüzey türü: [pürüz, metal, araç rengine boyanır mı, tekerlek yuvasında kesilir mi] */
type Mat = [number, number, number, number];
const M_PAINT: Mat = [0.3, 0.55, 1, 1], M_PAINT_NC: Mat = [0.3, 0.55, 1, 0], M_GLASS: Mat = [0.04, 0.9, 0, 0], M_TRIM: Mat = [0.62, 0, 0, 1], M_GLOSS: Mat = [0.14, 0, 0, 0], M_CHROME: Mat = [0.12, 1, 0, 0], M_TYRE: Mat = [0.86, 0, 0, 0], M_RIM: Mat = [0.26, 0.95, 0, 0], M_DARK: Mat = [0.9, 0, 0, 0], M_PLATE: Mat = [0.5, 0, 0, 0], M_LENS: Mat = [0.1, 0.3, 0, 0];
interface Buf { pos: number[]; nor: number[]; col: number[]; mat: number[] }
const buf = (): Buf => ({ pos: [], nor: [], col: [], mat: [] });
function toGeom(b: Buf) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(b.col, 3)); g.setAttribute('aMat', new THREE.Float32BufferAttribute(b.mat, 4)); return g;
}
/** hazır bir geometriyi (kutu, küre…) tek renk ve yüzey türüyle etiketler */
export function tag(g: THREE.BufferGeometry, c: THREE.Color, m: Mat = M_PAINT_NC) {
  if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv'); if (!g.attributes.normal) g.computeVertexNormals();
  const n = g.attributes.position.count, a = new Float32Array(n * 3), q = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; q.set(m, i * 4); }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.setAttribute('aMat', new THREE.BufferAttribute(q, 4)); g.clearGroups(); return g;
}
export const MATS = { paint: M_PAINT_NC, glass: M_GLASS, trim: M_TRIM, gloss: M_GLOSS, chrome: M_CHROME, plate: M_PLATE, dark: M_DARK };
const tbox = (w: number, h: number, l: number, x: number, y: number, z: number, c: THREE.Color, m: Mat) => tag(new THREE.BoxGeometry(w, h, l).translate(x, y, z), c, m);

/** anahtar noktalardan geçen düzgün eğri (taşma yapmaz): yan görünüş çizgileri bununla tanımlanır */
export function mono(pts: number[][], z: number) {
  const n = pts.length; if (z <= pts[0][0]) return pts[0][1]; if (z >= pts[n - 1][0]) return pts[n - 1][1];
  let i = 1; while (pts[i][0] < z) i++;
  const d = (k: number) => (pts[k + 1][1] - pts[k][1]) / (pts[k + 1][0] - pts[k][0]);
  const tan = (k: number) => { if (k === 0) return d(0); if (k === n - 1) return d(n - 2); const a = d(k - 1), b = d(k); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  const h = pts[i][0] - pts[i - 1][0], t = (z - pts[i - 1][0]) / h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * pts[i - 1][1] + (t3 - 2 * t2 + t) * h * tan(i - 1) + (-2 * t3 + 3 * t2) * pts[i][1] + (t3 - t2) * h * tan(i);
}

// ---------- sedanın ölçüleri (metre; +z burun, +x sol, y yukarı) ----------
const L = CAR.length / 2;
const SH = [[-2.25, 0.99], [-1.7, 1.012], [-0.9, 0.995], [0.2, 0.955], [0.95, 0.92], [1.5, 0.875], [1.95, 0.815], [2.25, 0.78]]; // omuz (kuşak) hattı
const FLOOR = [[-2.25, 0.31], [-1.85, 0.2], [1.85, 0.19], [2.25, 0.27]];
const PLAN = [[-2.25, 0.85], [-1.5, 0.895], [-0.3, 0.9], [0.9, 0.9], [1.7, 0.882], [2.25, 0.85]]; // üstten görünüşte yarı genişlik
const CROWN = [[-2.25, 0.02], [-1.7, 0.034], [0.9, 0.05], [1.5, 0.07], [1.95, 0.06], [2.25, 0.04]]; // kaput/bagaj ortasının omuzdan yüksekliği
const ENDF = { rs: 0.27, yn: 0.5, rp: 0.62, pmin: 0.54, ms: 2.9, mp: 2.4 }, ENDR = { rs: 0.23, yn: 0.63, rp: 0.5, pmin: 0.62, ms: 3.1, mp: 2.6 }; // burun ve kuyruk yuvarlaması
const RAIL = [[-1.78, 0.99], [-1.05, 1.375], [-0.5, 1.42], [0.0, 1.4], [0.82, 0.925]]; // yan camın üst kenarı: arka direk – tavan kenarı – ön direk
const TOPC = [[-1.86, 1.02], [-1.1, 1.405], [-0.5, 1.455], [0.1, 1.435], [1.04, 0.965]]; // tavanın orta çizgisi (ön ve arka cam dahil)
const BULGE = 0.034;

function dims(z: number) {
  const az = Math.abs(z), E = z > 0 ? ENDF : ENDR, c01 = (v: number) => Math.min(1, Math.max(0, v));
  const ts = c01((az - (L - E.rs)) / E.rs), tp = c01((az - (L - E.rp)) / E.rp);
  const s = Math.pow(Math.max(0, 1 - Math.pow(ts, E.ms)), 1 / E.ms), pf = E.pmin + (1 - E.pmin) * Math.pow(Math.max(0, 1 - Math.pow(tp, E.mp)), 1 / E.mp);
  const w = mono(PLAN, z) * pf, sq = (y: number) => E.yn + (y - E.yn) * s;
  const ySh0 = mono(SH, z), y0 = sq(mono(FLOOR, z)), ySh = sq(ySh0), y1 = sq(ySh0 + mono(CROWN, z)), H = Math.max(1e-4, ySh - y0);
  return { s, w, y0, ySh, y1, wR: w - 0.04, wS: w - 0.02, rr: Math.min(0.07, H * 0.25), rsx: 0.075 * pf, rsy: Math.min(0.055, H * 0.2) };
}
/** alt gövdenin y yüksekliğindeki yarı genişliği (yoksa −1) */
function halfW(z: number, y: number): number {
  if (Math.abs(z) >= L) return -1; const d = dims(z); if (d.s <= 1e-4 || y < d.y0 || y > d.y1) return -1;
  if (y < d.y0 + d.rr) { const a = (y - d.y0 - d.rr) / d.rr; return d.wR - d.rr + d.rr * Math.sqrt(Math.max(0, 1 - a * a)); }
  if (y <= d.ySh - d.rsy) { const f = (y - d.y0 - d.rr) / Math.max(1e-5, d.ySh - d.rsy - d.y0 - d.rr); return lerp(d.wR, d.wS, f) + BULGE * 4 * f * (1 - f) * d.s; }
  if (y <= d.ySh) { const a = (y - (d.ySh - d.rsy)) / d.rsy; return d.wS - d.rsx + d.rsx * Math.sqrt(Math.max(0, 1 - a * a)); }
  return (d.wS - d.rsx) * Math.sqrt(Math.max(0, 1 - (y - d.ySh) / Math.max(1e-6, d.y1 - d.ySh)));
}
/** kaput/bagaj yüzeyinin (x, z) noktasındaki yüksekliği */
function topY(z: number, x: number): number {
  const d = dims(z), xd = d.wS - d.rsx, ax = Math.abs(x);
  if (ax <= xd) return d.ySh + (d.y1 - d.ySh) * (1 - (ax / xd) * (ax / xd));
  const a = Math.min(1, (ax - xd) / d.rsx); return d.ySh - d.rsy + d.rsy * Math.sqrt(Math.max(0, 1 - a * a));
}
/** alt gövdenin yarım kesiti (x ≥ 0): alt ortadan üst ortaya. n = [taban, etek yuvarlağı, yan, omuz yuvarlağı, üst] parça sayıları */
function lowerRing(z: number, n: number[]): number[][] {
  const d = dims(z), P: number[][] = [], [nF, nR, nS, nH, nD] = n;
  for (let k = 0; k < nF; k++) P.push([(d.wR - d.rr) * (k / nF), d.y0]);
  for (let k = 0; k < nR; k++) { const a = -Math.PI / 2 + (k / nR) * Math.PI / 2; P.push([d.wR - d.rr + d.rr * Math.cos(a), d.y0 + d.rr + d.rr * Math.sin(a)]); }
  for (let k = 0; k < nS; k++) { const f = k / nS; P.push([lerp(d.wR, d.wS, f) + BULGE * 4 * f * (1 - f) * d.s, lerp(d.y0 + d.rr, d.ySh - d.rsy, f)]); }
  for (let k = 0; k < nH; k++) { const a = (k / nH) * Math.PI / 2; P.push([d.wS - d.rsx + d.rsx * Math.cos(a), d.ySh - d.rsy + d.rsy * Math.sin(a)]); }
  const xd = d.wS - d.rsx; for (let k = 0; k <= nD; k++) { const u = k / nD; P.push([xd * (1 - u), d.ySh + (d.y1 - d.ySh) * (1 - (1 - u) * (1 - u))]); }
  return P;
}
const G_FR = [0, 0.08, 0.52, 0.92, 1], T_FR = [0, 0.1, 0.32, 0.55, 0.78, 1];
function cabDims(z: number) {
  const yb = mono(SH, z) - 0.015, wb = mono(PLAN, z) - 0.02 - 0.075 * 0.5;
  const yr = Math.max(yb + 0.004, mono(RAIL, z)), yt = Math.max(yr + 0.003, mono(TOPC, z)), q = (z + 0.35) / 1.4;
  return { yb, wb, yr, yt, wr: (wb - 0.43 * (yr - yb)) * (1 - 0.035 * q * q), rc: Math.min(0.05, (yr - yb) * 0.45) };
}
/** kabinin yarım kesiti (x ≥ 0): kuşaktan tavan ortasına. Yan cam bandı (4 parça) + köşe (nC) + üst (5 parça) */
function cabRing(z: number, nC: number): number[][] {
  const c = cabDims(z), P: number[][] = [];
  for (let k = 0; k < 4; k++) { const f = G_FR[k]; P.push([lerp(c.wb, c.wr, f) + 0.014 * 4 * f * (1 - f), lerp(c.yb, c.yr - c.rc, f)]); }
  for (let k = 0; k < nC; k++) { const a = (k / nC) * Math.PI / 2; P.push([c.wr - c.rc + c.rc * Math.cos(a), c.yr - c.rc + c.rc * Math.sin(a)]); }
  const xr = c.wr - c.rc; for (const u of T_FR) P.push([xr * (1 - u), c.yr + (c.yt - c.yr) * (1 - (1 - u) * (1 - u))]);
  return P;
}

type TagOf = (i: number, k: number, x: number, y: number, z: number) => [THREE.Color, Mat];
/** nokta ızgarasından yüzey örer: yumuşak normaller, dörtgen başına renk ve yüzey türü. center: yüzeyin "içi" (normaller ondan dışa bakar) */
function skin(rows: number[][][], closed: boolean, tagOf: TagOf, out: Buf, center: (p: number[]) => number[]) {
  const R = rows.length, K = rows[0].length, N: number[][][] = [], u = new THREE.Vector3(), v = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i < R; i++) { N.push([]); for (let k = 0; k < K; k++) {
    const a = rows[Math.min(R - 1, i + 1)][k], b = rows[Math.max(0, i - 1)][k], c = rows[i][closed ? (k + 1) % K : Math.min(K - 1, k + 1)], d = rows[i][closed ? (k + K - 1) % K : Math.max(0, k - 1)], p = rows[i][k], o = center(p);
    u.set(a[0] - b[0], a[1] - b[1], a[2] - b[2]); v.set(c[0] - d[0], c[1] - d[1], c[2] - d[2]); n.crossVectors(u, v);
    if (n.lengthSq() < 1e-14) n.set(p[0] - o[0], p[1] - o[1], p[2] - o[2]); n.normalize();
    if (n.x * (p[0] - o[0]) + n.y * (p[1] - o[1]) + n.z * (p[2] - o[2]) < 0) n.negate();
    N[i].push([n.x, n.y, n.z]);
  } }
  const KK = closed ? K : K - 1;
  for (let i = 0; i < R - 1; i++) for (let k = 0; k < KK; k++) {
    const k2 = (k + 1) % K, q = [[i, k], [i, k2], [i + 1, k2], [i + 1, k]], P = q.map(([a, b]) => rows[a][b]), Q = q.map(([a, b]) => N[a][b]);
    const cx = (P[0][0] + P[1][0] + P[2][0] + P[3][0]) / 4, cy = (P[0][1] + P[1][1] + P[2][1] + P[3][1]) / 4, cz = (P[0][2] + P[1][2] + P[2][2] + P[3][2]) / 4;
    const [col, m] = tagOf(i, k, cx, cy, cz);
    // sarma yönü: yüz normali köşe normalleriyle aynı yana baksın
    u.set(P[2][0] - P[0][0], P[2][1] - P[0][1], P[2][2] - P[0][2]); v.set(P[3][0] - P[1][0], P[3][1] - P[1][1], P[3][2] - P[1][2]); n.crossVectors(u, v);
    const flip = n.x * (Q[0][0] + Q[2][0]) + n.y * (Q[0][1] + Q[2][1]) + n.z * (Q[0][2] + Q[2][2]) < 0;
    for (const j of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { out.pos.push(P[j][0], P[j][1], P[j][2]); out.nor.push(Q[j][0], Q[j][1], Q[j][2]); out.col.push(col.r, col.g, col.b); out.mat.push(m[0], m[1], m[2], m[3]); }
  }
}
const mirrorRows = (rows: number[][][]) => rows.map((r) => r.map((p) => [-p[0], p[1], p[2]]));

/** burun (end=+1) ya da kuyrukta, y yüksekliğinde orta hattan başlayıp köşeyi dönerek yana uzanan çizgi: [x, |z|, çevre uzunluğu] */
const contourCache = new Map<string, number[][]>();
function contour(end: 1 | -1, y: number): number[][] {
  const key = `${end}|${Math.round(y * 400)}`; let c = contourCache.get(key); if (c) return c;
  y = Math.round(y * 400) / 400; let lo = L - 0.8, hi = L;
  for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; if (halfW(end * m, y) >= 0) lo = m; else hi = m; }
  c = [[0, lo, 0]]; let g = 0, px = 0, pz = lo; const N = 60;
  for (let i = 0; i <= N; i++) { const z = lo - 1.5 * Math.pow(i / N, 3), x = Math.max(0, halfW(end * z, y)); g += Math.hypot(x - px, z - pz); c.push([x, z, g]); px = x; pz = z; }
  contourCache.set(key, c); return c;
}
/** çevre uzunluğu g olan nokta: [x, |z|, dışa bakan yön x, z] */
function onContour(c: number[][], g: number): number[] {
  let i = 1; while (i < c.length - 1 && c[i][2] < g) i++;
  const a = c[i - 1], b = c[i], t = Math.min(1, Math.max(0, (g - a[2]) / Math.max(1e-9, b[2] - a[2]))), dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
  return [a[0] + dx * t, a[1] + dz * t, -dz / l, dx / l];
}
type Shape = (s: number, t: number) => number[];
/** burun/kuyruk yüzeyine oturan parça. shape(s, t) → [çevre uzunluğu, yükseklik]; eps: yüzeyden dışa taşma */
function bandRows(end: 1 | -1, shape: Shape, ns: number, nt: number, eps: number): number[][][] {
  const rows: number[][][] = [];
  for (let i = 0; i <= ns; i++) { const r: number[][] = []; for (let k = 0; k <= nt; k++) { const [g, y] = shape(i / ns, k / nt), q = onContour(contour(end, y), g); r.push([q[0] + q[2] * eps, y, end * (q[1] + q[3] * eps)]); } rows.push(r); }
  return rows;
}
/** yan yüzeye oturan parça: shape → [z, y] */
function sideRows(shape: Shape, ns: number, nt: number, eps: number): number[][][] {
  const rows: number[][][] = [];
  for (let i = 0; i <= ns; i++) { const r: number[][] = []; for (let k = 0; k <= nt; k++) { const [z, y] = shape(i / ns, k / nt); r.push([Math.max(0, halfW(z, y)) + eps, y, z]); } rows.push(r); }
  return rows;
}
/** kaput/bagaj yüzeyine oturan parça: shape → [x, z] */
function topRows(shape: Shape, ns: number, nt: number, eps: number): number[][][] {
  const rows: number[][][] = [];
  for (let i = 0; i <= ns; i++) { const r: number[][] = []; for (let k = 0; k <= nt; k++) { const [x, z] = shape(i / ns, k / nt); r.push([x, topY(z, x) + eps, z]); } rows.push(r); }
  return rows;
}
const cBand = (end: 1 | -1) => (p: number[]) => [0, p[1], end * (L - 1.1)], cSide = (p: number[]) => [0, p[1], p[2]], cTop = (p: number[]) => [p[0], 0, p[2]];
const one = (c: THREE.Color, m: Mat): TagOf => () => [c, m];
/** far ve stop biçimleri (çevre uzunluğu, yükseklik) */
const HEAD: Shape = (s, t) => { const h = lerp(0.03, 0.042, sstep(0, 0.3, s)) * (1 - 0.82 * sstep(0.6, 1, s)); return [lerp(0.42, 1.04, s), 0.676 + 0.055 * s + (t * 2 - 1) * h]; };
const TAIL: Shape = (s, t) => { const h = lerp(0.03, 0.048, sstep(0, 0.25, s)) * (1 - 0.75 * sstep(0.6, 1, s)); return [lerp(0.3, 1.06, s), 0.885 + 0.02 * s + (t * 2 - 1) * h]; };
/** yuvanın içinde ışıyan şerit: önde üst kenar boyunca gündüz farı, arkada orta bant */
const HEAD_IN: Shape = (s, t) => HEAD(lerp(0.05, 0.86, s), lerp(0.56, 0.9, t)), TAIL_IN: Shape = (s, t) => TAIL(lerp(0.04, 0.9, s), lerp(0.28, 0.72, t));
const SMOKE = new THREE.Color().setRGB(0.03, 0.033, 0.038), M_SMOKE: Mat = [0.07, 0.85, 0, 0];

/** gövde + kabin + ayrıntılar. Boya beyazdır: oyuncu arabasında renk çarpılır, trafikte örnek rengi kullanılır (paintHex) */
export function sedanBody(paintHex: string, detail: 0 | 1, taxi = false): THREE.BufferGeometry {
  const P = new THREE.Color(paintHex), b = buf(), parts: THREE.BufferGeometry[] = [];
  // ---- alt gövde: burundan kuyruğa kesitler (uçlarda sıklaşır) ----
  const nL = detail ? [2, 3, 8, 3, 6] : [1, 1, 4, 2, 3], NH = nL[0] + nL[1] + nL[2] + nL[3] + nL[4];
  const zs: number[] = [], z0 = -(L - ENDR.rs), z1 = L - ENDF.rs, nm = detail ? 38 : 13, ne = detail ? 9 : 4;
  for (let j = ne; j >= 1; j--) zs.push(-(L - ENDR.rs + ENDR.rs * Math.sin((j / ne) * Math.PI / 2) * 0.997));
  for (let i = 0; i <= nm; i++) zs.push(lerp(z0, z1, i / nm));
  for (let j = 1; j <= ne; j++) zs.push(L - ENDF.rs + ENDF.rs * Math.sin((j / ne) * Math.PI / 2) * 0.997);
  const full = (h: number[][], z: number) => { const r = h.map((p) => [p[0], p[1], z]); for (let k = h.length - 2; k >= 1; k--) r.push([-h[k][0], h[k][1], z]); return r; };
  const rows = zs.map((z) => full(lowerRing(z, nL), z)), yMid = (z: number) => { const d = dims(z); return (d.y0 + d.y1) / 2; };
  const nSill = nL[0] + nL[1] + (detail ? 1 : 0), lowTag: TagOf = (_i, k) => ((k < NH ? k : 2 * NH - 1 - k) < nSill ? [TRIM, M_TRIM] : [P, M_PAINT]); // taban ve marşpiyel siyah plastik
  skin(rows, true, lowTag, b, (p) => [0, yMid(p[2]), p[2]]);
  for (const [ri, nz] of [[0, -1], [rows.length - 1, 1]] as [number, number][]) { // uçlardaki küçük düz kapak
    const r = rows[ri], z = r[0][2], cy = yMid(z); for (let k = 0; k < r.length; k++) { const a = r[k], c = r[(k + 1) % r.length]; for (const q of nz > 0 ? [[0, cy, z], a, c] : [[0, cy, z], c, a]) { b.pos.push(q[0], q[1], q[2]); b.nor.push(0, 0, nz); b.col.push(TRIM.r, TRIM.g, TRIM.b); b.mat.push(...M_TRIM); } }
  }
  // ---- kabin: yan cam bandı ızgara çizgilerine oturur (cam kenarları keskin) ----
  const nC = detail ? 2 : 1, zc = new Set<number>([-1.86, -1.44, -1.07, -0.37, -0.27, 0.07, 0.72, 0.82, 1.05]); if (detail) zc.add(-1.035);
  const zl = [...zc].sort((a, c) => a - c), cz: number[] = [];
  for (let i = 0; i < zl.length - 1; i++) { const n = Math.max(1, Math.ceil((zl[i + 1] - zl[i]) / (detail ? 0.1 : 0.3))); for (let j = 0; j < n; j++) cz.push(lerp(zl[i], zl[i + 1], j / n)); } cz.push(zl[zl.length - 1]);
  const MC = 4 + nC + 5;
  const cabRows = cz.map((z) => { const h = cabRing(z, nC), r = h.map((p) => [p[0], p[1], z]); for (let k = h.length - 2; k >= 0; k--) r.push([-h[k][0], h[k][1], z]); return r; });
  const cabTag: TagOf = (i, k, _x, _y) => {
    const kh = k < MC ? k : 2 * MC - 1 - k, z = (cz[i] + cz[i + 1]) / 2, c = cabDims(z), band = c.yr - c.yb;
    if (kh < 4) { // yan bant
      if (band < 0.09 || z < -1.44 || z > 0.74) return [P, M_PAINT_NC];
      if (z > -0.37 && z < -0.27) return [TRIM, M_GLOSS];              // orta direk (parlak siyah)
      if (detail && z > -1.07 && z < -1.035) return [TRIM, M_GLOSS];   // arka kapı camı ile kelebek cam arası
      return kh === 0 || kh === 3 ? [TRIM, M_GLOSS] : [GLASS, M_GLASS];
    }
    if (kh < 4 + nC || kh === 4 + nC) return [P, M_PAINT_NC];           // tavan kenarı / ön-arka direk
    return z > 0.07 || z < -1.07 ? [GLASS, M_GLASS] : [P, M_PAINT_NC];  // ön cam, tavan, arka cam
  };
  skin(cabRows, false, cabTag, b, (p) => [0, 0.9, p[2]]);
  // ---- yüzeye oturan ayrıntılar ----
  const both = (rows: number[][][], t: TagOf, c: (p: number[]) => number[]) => { skin(rows, false, t, b, c); skin(mirrorRows(rows), false, t, b, c); };
  const D = detail;
  both(bandRows(1, HEAD, D ? 14 : 6, D ? 3 : 2, 0.005), one(SMOKE, M_SMOKE), cBand(1)); both(bandRows(-1, TAIL, D ? 14 : 6, D ? 3 : 2, 0.005), one(REDL, M_LENS), cBand(-1)); // far ve stop yuvaları
  // ızgara, alt hava girişi, yan girişler, plaka yuvaları
  both(bandRows(1, (s, t) => [lerp(0, 0.37 - 0.05 * t, s), lerp(0.52, 0.665, t)], D ? 8 : 3, D ? 4 : 2, 0.005), one(DARK, M_GLOSS), cBand(1));
  if (D) both(bandRows(1, (s, t) => [lerp(0, 0.385 - 0.05 * t, s), lerp(0.665, 0.682, t)], 8, 1, 0.008), one(CHROME, M_CHROME), cBand(1));
  both(bandRows(1, (s, t) => [lerp(0, 0.6 - 0.12 * t, s), lerp(0.29, 0.41, t)], D ? 8 : 3, D ? 3 : 1, 0.005), one(DARK, M_DARK), cBand(1));
  if (D) both(bandRows(1, (s, t) => [lerp(0.7, 0.9, s), lerp(0.33, 0.43 - 0.05 * s, t)], 4, 2, 0.005), one(DARK, M_DARK), cBand(1));
  both(bandRows(-1, (s, t) => [lerp(0, 0.62, s), lerp(0.3, 0.42, t)], D ? 6 : 2, D ? 2 : 1, 0.005), one(DARK, M_DARK), cBand(-1));
  both(bandRows(-1, (s, t) => [lerp(0, 0.3, s), lerp(0.873, 0.897, t)], D ? 4 : 2, 1, 0.006), one(REDL, M_LENS), cBand(-1)); // stopları birleştiren ışık çubuğu
  both(bandRows(1, (s, t) => [lerp(0, 0.26, s), lerp(0.415, 0.52, t)], 2, 1, 0.016), (i, k, x) => [WHITE, M_PLATE], cBand(1));
  both(bandRows(-1, (s, t) => [lerp(0, 0.26, s), lerp(0.66, 0.765, t)], 2, 1, 0.012), one(WHITE, M_PLATE), cBand(-1));
  if (D) {
    both(bandRows(-1, (s, t) => [lerp(0.66, 0.84, s), lerp(0.445, 0.475, t)], 2, 1, 0.006), one(REDL, M_LENS), cBand(-1)); // arka reflektörler
    // kapı araları (ön çamurluk – ön kapı – arka kapı – arka çamurluk), kapı kolları, kaput ve bagaj çizgileri
    const seam = (z: number, y0: number) => both(sideRows((s, t) => [z + (t - 0.5) * 0.012, lerp(y0, mono(SH, z) - 0.06, s)], 10, 1, 0.0035), one(DARK, M_DARK), cSide);
    seam(0.76, 0.31); seam(-0.32, 0.31); seam(-0.93, 0.5);
    both(sideRows((s, t) => [lerp(-0.93, 0.76, s), 0.305 + t * 0.012], 12, 1, 0.0035), one(DARK, M_DARK), cSide);
    for (const hz of [-0.14, -0.78]) both(sideRows((s, t) => [hz + (s - 0.5) * 0.17, mono(SH, hz) - 0.105 + (t - 0.5) * 0.03], 2, 1, 0.014), one(CHROME, M_CHROME), cSide);
    both(topRows((s, t) => [lerp(0.69, 0.6, s) + t * 0.01, lerp(1.0, 2.0, s)], 12, 1, 0.003), one(DARK, M_DARK), cTop);
    both(topRows((s, t) => [lerp(0, 0.6, s), 2.0 + t * 0.012 - 0.06 * (1 - Math.cos(s * 1.2))], 8, 1, 0.003), one(DARK, M_DARK), cTop);
    both(topRows((s, t) => [lerp(0, 0.72, s), -1.9 - t * 0.012 + 0.05 * (1 - Math.cos(s * 1.2))], 8, 1, 0.003), one(DARK, M_DARK), cTop);
    both(topRows((s, t) => [lerp(0, 0.7, s), 1.02 + 0.06 * (1 - s * s) + t * 0.07], 8, 1, 0.004), one(DARK, M_DARK), cTop); // ön cam altı (silecek yuvası)
  }
  parts.push(toGeom(b));
  // ---- aynalar ----
  const my = mono(SH, 0.7) + 0.062, mx = mono(PLAN, 0.7) + 0.04;
  for (const sx of [-1, 1]) {
    const pod = new THREE.SphereGeometry(1, D ? 12 : 6, D ? 8 : 4), pp = pod.attributes.position; // köşeleri yuvarlak kutu
    for (let i = 0; i < pp.count; i++) { const sq = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), 0.55); pp.setXYZ(i, sq(pp.getX(i)) * 0.095, sq(pp.getY(i)) * 0.058, sq(pp.getZ(i)) * (pp.getZ(i) > 0 ? 0.06 : 0.035)); }
    pod.computeVertexNormals(); parts.push(tag(pod.translate(sx * mx, my, 0.71), P, M_PAINT_NC));
    if (D) parts.push(tag(new THREE.PlaneGeometry(0.15, 0.085).rotateY(Math.PI).translate(sx * mx, my, 0.672), CHROME, M_CHROME), tbox(0.07, 0.03, 0.05, sx * (mx - 0.07), my - 0.035, 0.71, TRIM, M_GLOSS));
  }
  // ---- tekerlek yuvalarının iç kaplaması (mat siyah): oyuktan içerisi görünmesin ----
  { const q = buf(), r = CAR.archR + 0.012, n = D ? 14 : 7, a0 = Math.asin((0.2 - CAR.wheelR) / r);
    for (const sx of [-1, 1]) for (const wz of [CAR.wheelZ, -CAR.wheelZ]) {
      const xi = sx * 0.5, xo = sx * (CAR.halfW - 0.035), ring = (x: number) => { const o: number[][] = []; for (let k = 0; k <= n; k++) { const a = a0 + (k / n) * (Math.PI - 2 * a0); o.push([x, CAR.wheelR + r * Math.sin(a), wz + r * Math.cos(a)]); } return o; };
      skin([ring(xo), ring(xi)], false, one(DARK, M_DARK), q, (p) => [p[0], CAR.wheelR + (p[1] - CAR.wheelR) * 3, wz + (p[2] - wz) * 3]); // normaller içe (tekerleğe) bakar
      const ri = ring(xi); for (let k = 0; k < n; k++) for (const pt of sx > 0 ? [[xi, CAR.wheelR, wz], ri[k + 1], ri[k]] : [[xi, CAR.wheelR, wz], ri[k], ri[k + 1]]) { q.pos.push(pt[0], pt[1], pt[2]); q.nor.push(sx, 0, 0); q.col.push(DARK.r, DARK.g, DARK.b); q.mat.push(...M_DARK); }
    }
    parts.push(toGeom(q)); }
  if (taxi) parts.push(tbox(0.6, 0.16, 0.24, 0, 1.53, -0.3, new THREE.Color('#f7f3e8'), M_PLATE));
  return mergeGeometries(parts)!;
}
/** oyuncu arabasında aynanın kapladığı kutu (kopunca köşeler gövdeye çekilir) */
export const MIRROR = { x: 0.878, y0: mono(SH, 0.7) - 0.004, y1: mono(SH, 0.7) + 0.14, z0: 0.64, z1: 0.79, to: [0.85, mono(SH, 0.7) + 0.03, 0.71] };

/** tekerlek: yuvarlak omuzlu lastik + çok kollu alaşım jant + fren diski. Dönme ekseni x. side: jant yüzünün baktığı yan (+1 sol) */
export function wheelGeom(detail: 0 | 1, side: 1 | -1 = 1): THREE.BufferGeometry {
  const R = CAR.wheelR, W = 0.225, rr = R * 0.675, parts: THREE.BufferGeometry[] = [], seg = detail ? 28 : 12;
  const prof = (detail ? [[rr, -W / 2 + 0.01], [R * 0.86, -W / 2], [R * 0.95, -W / 2 + 0.012], [R, -W / 2 + 0.045], [R, W / 2 - 0.045], [R * 0.95, W / 2 - 0.012], [R * 0.86, W / 2], [rr, W / 2 - 0.01]]
    : [[rr, -W / 2], [R * 0.94, -W / 2], [R, -W / 2 + 0.04], [R, W / 2 - 0.04], [R * 0.94, W / 2], [rr, W / 2]]).map(([r, y]) => new THREE.Vector2(r, y));
  parts.push(tag(new THREE.LatheGeometry(prof, seg).rotateZ(-Math.PI / 2), TYRE, M_TYRE));
  const fx = side * (W / 2 - 0.018); // jant yüzü (dışa bakan yan)
  if (detail) {
    parts.push(tag(new THREE.CylinderGeometry(rr, rr, W * 0.86, seg, 1, true).rotateZ(Math.PI / 2), DARK, M_RIM)); // jant içi (namlu)
    parts.push(tag(new THREE.TorusGeometry(rr - 0.006, 0.012, 6, seg).rotateY(Math.PI / 2).translate(fx, 0, 0), RIM, M_RIM)); // jant dudağı
    parts.push(tag(new THREE.CylinderGeometry(rr * 0.74, rr * 0.74, 0.012, 24).rotateZ(Math.PI / 2).translate(side * (W / 2 - 0.075), 0, 0), new THREE.Color().setRGB(0.16, 0.16, 0.17), [0.4, 0.9, 0, 0])); // fren diski
    for (let s = 0; s < 10; s++) { // 5 çift kol
      const a = (Math.floor(s / 2) / 5) * Math.PI * 2 + (s % 2 ? 0.2 : -0.2);
      parts.push(tag(new THREE.BoxGeometry(0.022, rr * 0.86, 0.026).translate(0, rr * 0.55, 0).rotateZ(side * 0.09).rotateX(a).translate(fx - side * 0.012, 0, 0), RIM, M_RIM));
    }
    parts.push(tag(new THREE.CylinderGeometry(0.058, 0.07, 0.04, 14).rotateZ(-side * Math.PI / 2).translate(fx - side * 0.03, 0, 0), RIM, M_RIM)); // göbek
    parts.push(tag(new THREE.CircleGeometry(rr, seg).rotateY(-side * Math.PI / 2).translate(-side * (W / 2 - 0.02), 0, 0), DARK, M_DARK)); // iç yüz
  } else {
    parts.push(tag(new THREE.CircleGeometry(rr, seg).rotateY(side * Math.PI / 2).translate(fx - side * 0.03, 0, 0), new THREE.Color().setRGB(0.05, 0.05, 0.055), [0.5, 0.6, 0, 0]));
    for (let s = 0; s < 5; s++) { const a = (s / 5) * Math.PI * 2; parts.push(tag(new THREE.PlaneGeometry(0.05, rr * 0.9).translate(0, rr * 0.5, 0).rotateY(side * Math.PI / 2).rotateX(a).translate(fx - side * 0.015, 0, 0), RIM, M_RIM)); }
    parts.push(tag(new THREE.CircleGeometry(0.07, 8).rotateY(side * Math.PI / 2).translate(fx - side * 0.012, 0, 0), RIM, M_RIM));
  }
  return mergeGeometries(parts)!;
}

/** araç malzemesine ortak davranış: köşe başına parlaklık/metal, yalnız boyalı yüzeyleri renklendirme, tekerlek yuvalarını oyma */
export function carPatch<T extends THREE.Material>(m: T): T {
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat; varying vec4 vMat; varying vec3 vObj;')
      .replace('#include <color_vertex>', 'vColor = color; vMat = aMat; vObj = position;\n#ifdef USE_INSTANCING_COLOR\n vColor *= mix(vec3(1.0), instanceColor.xyz, aMat.z);\n#endif');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vMat; varying vec3 vObj;')
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n if (vMat.w > 0.5 && abs(vObj.x) > 0.52) { vec2 dA = vec2(abs(vObj.z) - ${CAR.wheelZ.toFixed(3)}, vObj.y - ${CAR.wheelR.toFixed(3)}); if (dot(dA, dA) < ${(CAR.archR * CAR.archR).toFixed(4)}) discard; }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = vMat.x;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor = vMat.y;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\n material.clearcoat *= vMat.z;\n#endif');
  };
  m.customProgramCacheKey = () => 'car-v1';
  return m;
}
/** araç malzemesi. best: oyuncu arabası (boyanın üstünde cila katı); öbürleri daha hafif */
export function paintMaterial(best = false): THREE.Material {
  return carPatch(best ? new THREE.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1 }) : new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: 1 }));
}
export function wheelMaterial(): THREE.Material { return carPatch(new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: 1 })); }

/** farlar ve stoplar: gövde köşelerine oturan, köşeyi dönen ince mercekler (yalnız konum) */
function lampRows(front: boolean, detail: 0 | 1) { return bandRows(front ? 1 : -1, front ? HEAD_IN : TAIL_IN, detail ? 12 : 5, 1, 0.009); }
function lampOne(front: boolean, sx: 1 | -1, detail: 0 | 1) {
  const q = buf(), rows = lampRows(front, detail); skin(sx > 0 ? rows : mirrorRows(rows), false, one(WHITE, M_LENS), q, cBand(front ? 1 : -1));
  const g = toGeom(q); g.deleteAttribute('color'); g.deleteAttribute('aMat'); return g;
}
export function lampGeom(front: boolean): THREE.BufferGeometry { return mergeGeometries([lampOne(front, 1, 0), lampOne(front, -1, 0)])!; }
/** tek far/stop merceği (oyuncu arabası: kırılabilsin diye her biri ayrı parça). sx: +1 sol, -1 sağ */
export function lampGeomSide(front: boolean, sx: 1 | -1): THREE.BufferGeometry { return lampOne(front, sx, 1); }

/** plaka dokusu (yalnız oyuncu arabası) */
export function plateTexture(text = '34 IST 1453') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 56; const g = c.getContext('2d')!;
  g.fillStyle = '#f4f4ef'; g.fillRect(0, 0, 256, 56); g.fillStyle = '#1b3f9c'; g.fillRect(0, 0, 26, 56); g.fillStyle = '#fff'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center'; g.fillText('TR', 13, 48);
  g.strokeStyle = '#15171a'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, 253, 53); g.fillStyle = '#15171a'; g.font = 'bold 40px sans-serif'; g.textBaseline = 'middle'; g.fillText(text, 141, 30);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/** plakanın oturacağı yer: [x yarı genişlik, y alt, y üst, z] (ön ve arka) */
export function plateSpot(front: boolean) { const y0 = front ? 0.415 : 0.66, y1 = front ? 0.52 : 0.765, q = onContour(contour(front ? 1 : -1, (y0 + y1) / 2), 0.1); return { hw: 0.26, y0, y1, z: (front ? 1 : -1) * (q[1] + 0.02) }; }
