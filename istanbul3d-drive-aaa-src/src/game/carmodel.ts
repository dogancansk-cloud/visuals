// Araç gövdelerinin ortak geometri araçları: yan ve üst görünüş eğrilerinden örülen yüzey (makeShape), yüzeye oturan parçalar,
// köşe başına renk ve yüzey türü (pürüz, metal). Modeller: cars.ts, heavy.ts, moto.ts; malzeme: carmat.ts; parça takımı: carkit.ts.
import * as THREE from 'three';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function part(g: THREE.BufferGeometry, c: THREE.Color) {
  if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv');
  const n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.clearGroups(); return g;
}
export const boxp = (w: number, h: number, l: number, x: number, y: number, z: number, c: THREE.Color) => part(new THREE.BoxGeometry(w, h, l).translate(x, y, z), c);

/** telefonda ve Düşük kalitede sade araç ve insan: trafikte iç mekân yok (camlar opak), figürler az köşeli */
export const LITE = { on: false };
/** yüzey türü: [pürüz, metal, araç rengine boyanır mı (1) / far (2) / stop (3), tekerlek yuvasında kesilir mi (1) / dönen tekerlek: −1−dingil sırası] */
export type Mat = [number, number, number, number];
const M_PAINT: Mat = [0.3, 0.55, 1, 1], M_PAINT_NC: Mat = [0.3, 0.55, 1, 0], M_GLASS: Mat = [0.04, 0.9, 0, 0], M_GLASSO: Mat = [0.05, 0.9, 0, 0], M_HEAD: Mat = [0.12, 0.2, 2, 0], M_TAIL: Mat = [0.12, 0.2, 3, 0], M_CLOTH: Mat = [0.92, 0, 0, 0], M_TRIM: Mat = [0.62, 0, 0, 1], M_TRIMN: Mat = [0.62, 0, 0, 0], M_GLOSS: Mat = [0.14, 0, 0, 0], M_CHROME: Mat = [0.12, 1, 0, 0], M_TYRE: Mat = [0.86, 0, 0, 0], M_RIM: Mat = [0.26, 0.95, 0, 0], M_DARK: Mat = [0.9, 0, 0, 0], M_PLATE: Mat = [0.5, 0, 0, 0], M_LENS: Mat = [0.1, 0.3, 0, 0];
export interface Buf { pos: number[]; nor: number[]; col: number[]; mat: number[] }
export const buf = (): Buf => ({ pos: [], nor: [], col: [], mat: [] });
export function toGeom(b: Buf) {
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
export const MATS = { paint: M_PAINT_NC, glass: M_GLASS, trim: M_TRIMN, gloss: M_GLOSS, chrome: M_CHROME, plate: M_PLATE, dark: M_DARK, glassO: M_GLASSO, head: M_HEAD, tail: M_TAIL, cloth: M_CLOTH, lens: M_LENS, body: M_PAINT, rim: M_RIM, tyre: M_TYRE, trimB: M_TRIM, sign: [0.4, 0, 4, 0] as Mat };
/** anahtar noktalardan geçen düzgün eğri (taşma yapmaz): yan görünüş çizgileri bununla tanımlanır */
export function mono(pts: number[][], z: number) {
  const n = pts.length; if (z <= pts[0][0]) return pts[0][1]; if (z >= pts[n - 1][0]) return pts[n - 1][1];
  let i = 1; while (pts[i][0] < z) i++;
  const d = (k: number) => (pts[k + 1][1] - pts[k][1]) / (pts[k + 1][0] - pts[k][0]);
  const tan = (k: number) => { if (k === 0) return d(0); if (k === n - 1) return d(n - 2); const a = d(k - 1), b = d(k); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  const h = pts[i][0] - pts[i - 1][0], t = (z - pts[i - 1][0]) / h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * pts[i - 1][1] + (t3 - 2 * t2 + t) * h * tan(i - 1) + (-2 * t3 + 3 * t2) * pts[i][1] + (t3 - t2) * h * tan(i);
}

export type TagOf = (i: number, k: number, x: number, y: number, z: number) => [THREE.Color, Mat] | null;
/** nokta ızgarasından yüzey örer: yumuşak normaller, dörtgen başına renk ve yüzey türü. center: yüzeyin "içi" (normaller ondan dışa bakar); tagOf null dönerse yüz çizilmez */
export function skin(rows: number[][][], closed: boolean, tagOf: TagOf, out: Buf, center: (p: number[]) => number[]) {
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
    const tg = tagOf(i, k, cx, cy, cz); if (!tg) continue; const [col, m] = tg;
    // sarma yönü: yüz normali köşe normalleriyle aynı yana baksın
    u.set(P[2][0] - P[0][0], P[2][1] - P[0][1], P[2][2] - P[0][2]); v.set(P[3][0] - P[1][0], P[3][1] - P[1][1], P[3][2] - P[1][2]); n.crossVectors(u, v);
    const flip = n.x * (Q[0][0] + Q[2][0]) + n.y * (Q[0][1] + Q[2][1]) + n.z * (Q[0][2] + Q[2][2]) < 0;
    for (const j of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { out.pos.push(P[j][0], P[j][1], P[j][2]); out.nor.push(Q[j][0], Q[j][1], Q[j][2]); out.col.push(col.r, col.g, col.b); out.mat.push(m[0], m[1], m[2], m[3]); }
  }
}
export const mirrorRows = (rows: number[][][]) => rows.map((r) => r.map((p) => [-p[0], p[1], p[2]]));

/** çevre uzunluğu g olan nokta: [x, |z|, dışa bakan yön x, z] */
export function onContour(c: number[][], g: number): number[] {
  let i = 1; while (i < c.length - 1 && c[i][2] < g) i++;
  const a = c[i - 1], b = c[i], t = Math.min(1, Math.max(0, (g - a[2]) / Math.max(1e-9, b[2] - a[2]))), dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
  return [a[0] + dx * t, a[1] + dz * t, -dz / l, dx / l];
}
/** gövde ölçü tablosu (metre; +z burun, +x sol, y yukarı). Eğriler [z, değer] noktalarıdır */
export interface Spec {
  L: number; SH: number[][]; FLOOR: number[][]; PLAN: number[][]; CROWN: number[][]; RAIL: number[][]; TOPC: number[][];
  endF: End; endR: End; bulge: number; lean: number; rc: number; bow: number; gfr: number[]; tfr?: number[]; zq: [number, number]; inR: number; inS: number; rsx: number; rsy: number;
  /** yan yüzdeki karakter çizgisi: [yükseklik oranı 0-1, çıkıntı, yarı genişlik oranı] */
  crease?: [number, number, number][];
  /** çamurluk kabarıklığı: tekerlek yerleri, yarıçap, yuva yarıçapı, kabarıklık (m) */
  fender?: { z: number[]; r: number; arch: number; f: number };
}
/** uç yuvarlaması: yandan görünüş (rs, yn, ms) ve üstten görünüş (rp, pmin, mp) */
export interface End { rs: number; yn: number; rp: number; pmin: number; ms: number; mp: number }
export type Shape = (s: number, t: number) => number[];
export type BodyShape = ReturnType<typeof makeShape>;
/** ölçü tablosundan yüzey hesapları: alt gövde, kabin, uçlara/yanlara/üste oturan parçalar */
export function makeShape(S: Spec) {
  const { L, SH, FLOOR, PLAN, CROWN, RAIL, TOPC, endF: ENDF, endR: ENDR, bulge: BULGE } = S;
  function dims(z: number) {
    const az = Math.abs(z), E = z > 0 ? ENDF : ENDR, c01 = (v: number) => Math.min(1, Math.max(0, v));
    const ts = c01((az - (L - E.rs)) / E.rs), tp = c01((az - (L - E.rp)) / E.rp);
    const s = Math.pow(Math.max(0, 1 - Math.pow(ts, E.ms)), 1 / E.ms), pf = E.pmin + (1 - E.pmin) * Math.pow(Math.max(0, 1 - Math.pow(tp, E.mp)), 1 / E.mp);
    const w = mono(PLAN, z) * pf, sq = (y: number) => E.yn + (y - E.yn) * s;
    const ySh0 = mono(SH, z), y0 = sq(mono(FLOOR, z)), ySh = sq(ySh0), y1 = sq(ySh0 + mono(CROWN, z)), H = Math.max(1e-4, ySh - y0);
    return { s, w, y0, ySh, y1, wR: w - S.inR, wS: w - S.inS, rr: Math.min(0.07, H * 0.25), rsx: S.rsx * pf, rsy: Math.min(S.rsy, H * 0.2) };
  }
  const CR = S.crease ?? [], FD = S.fender;
  /** yan yüzün düzden sapması: karakter çizgileri ve çamurluk kabarıklığı */
  function relief(z: number, y: number, f: number, s: number): number {
    let o = 0; for (const [c, a, w] of CR) { const t = 1 - Math.abs(f - c) / w; if (t > 0) o += a * t * Math.sqrt(t); }
    if (FD) for (const wz of FD.z) { const d = Math.hypot(z - wz, y - FD.r) - FD.arch; if (d < 0.13) o += FD.f * (1 - sstep(0.012, 0.13, d)); }
    return o * s;
  }
  /** alt gövdenin y yüksekliğindeki yarı genişliği (yoksa −1) */
  function halfW(z: number, y: number): number {
    if (Math.abs(z) >= L) return -1; const d = dims(z); if (d.s <= 1e-4 || y < d.y0 || y > d.y1) return -1;
    if (y < d.y0 + d.rr) { const a = (y - d.y0 - d.rr) / d.rr; return d.wR - d.rr + d.rr * Math.sqrt(Math.max(0, 1 - a * a)) + relief(z, y, 0, d.s); }
    if (y <= d.ySh - d.rsy) { const f = (y - d.y0 - d.rr) / Math.max(1e-5, d.ySh - d.rsy - d.y0 - d.rr); return lerp(d.wR, d.wS, f) + BULGE * 4 * f * (1 - f) * d.s + relief(z, y, f, d.s); }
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
    for (let k = 0; k < nR; k++) { const a = -Math.PI / 2 + (k / nR) * Math.PI / 2; const y = d.y0 + d.rr + d.rr * Math.sin(a); P.push([d.wR - d.rr + d.rr * Math.cos(a) + relief(z, y, 0, d.s), y]); }
    for (let k = 0; k < nS; k++) { const f = k / nS; const y = lerp(d.y0 + d.rr, d.ySh - d.rsy, f); P.push([lerp(d.wR, d.wS, f) + BULGE * 4 * f * (1 - f) * d.s + relief(z, y, f, d.s), y]); }
    for (let k = 0; k < nH; k++) { const a = (k / nH) * Math.PI / 2; P.push([d.wS - d.rsx + d.rsx * Math.cos(a), d.ySh - d.rsy + d.rsy * Math.sin(a)]); }
    const xd = d.wS - d.rsx; for (let k = 0; k <= nD; k++) { const u = k / nD; P.push([xd * (1 - u), d.ySh + (d.y1 - d.ySh) * (1 - (1 - u) * (1 - u))]); }
    return P;
  }
  const G_FR = S.gfr, T_FR = S.tfr ?? [0, 0.1, 0.32, 0.55, 0.78, 1];
  function cabDims(z: number) {
    const yb = mono(SH, z) - 0.015, wb = mono(PLAN, z) - S.inS - S.rsx * 0.5;
    const yr = Math.max(yb + 0.004, mono(RAIL, z)), yt = Math.max(yr + 0.003, mono(TOPC, z)), q = (z - S.zq[0]) / S.zq[1];
    return { yb, wb, yr, yt, wr: (wb - S.lean * (yr - yb)) * (1 - 0.035 * q * q), rc: Math.min(S.rc, (yr - yb) * 0.45) };
  }
  /** kabinin yarım kesiti (x ≥ 0): kuşaktan tavan ortasına. Yan cam bandı (4 parça) + köşe (nC) + üst (5 parça) */
  function cabRing(z: number, nC: number): number[][] {
    const c = cabDims(z), P: number[][] = [];
    for (let k = 0; k < 4; k++) { const f = G_FR[k]; P.push([lerp(c.wb, c.wr, f) + S.bow * 4 * f * (1 - f), lerp(c.yb, c.yr - c.rc, f)]); }
    for (let k = 0; k < nC; k++) { const a = (k / nC) * Math.PI / 2; P.push([c.wr - c.rc + c.rc * Math.cos(a), c.yr - c.rc + c.rc * Math.sin(a)]); }
    const xr = c.wr - c.rc; for (const u of T_FR) P.push([xr * (1 - u), c.yr + (c.yt - c.yr) * (1 - (1 - u) * (1 - u))]);
    return P;
  }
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
  /** yan yüzün y yüksekliğindeki yarı genişliği: kuşağın altında gövde, üstünde kabin */
  function wallX(z: number, y: number): number {
    const c = cabDims(z); if (y <= c.yb + 0.02 || c.yr - c.yb < 0.1) return Math.max(0, halfW(z, y));
    const f = Math.min(1, (y - c.yb) / Math.max(1e-4, c.yr - c.rc - c.yb)); return lerp(c.wb, c.wr, f) + S.bow * 4 * f * (1 - f);
  }
  /** yan yüze oturan parça (kuşağın altı ve üstü): shape → [z, y] */
  function wallRows(shape: Shape, ns: number, nt: number, eps: number): number[][][] {
    const rows: number[][][] = [];
    for (let i = 0; i <= ns; i++) { const r: number[][] = []; for (let k = 0; k <= nt; k++) { const [z, y] = shape(i / ns, k / nt); r.push([wallX(z, y) + eps, y, z]); } rows.push(r); }
    return rows;
  }
  /** tavanın (x, z) noktasındaki yüksekliği */
  function roofY(z: number, x: number): number { const c = cabDims(z), xr = Math.max(1e-3, c.wr - c.rc); return c.yr + (c.yt - c.yr) * (1 - Math.min(1, (x / xr) * (x / xr))); }
  /** tavana oturan parça: shape → [x, z] */
  function roofRows(shape: Shape, ns: number, nt: number, eps: number): number[][][] {
    const rows: number[][][] = [];
    for (let i = 0; i <= ns; i++) { const r: number[][] = []; for (let k = 0; k <= nt; k++) { const [x, z] = shape(i / ns, k / nt); r.push([x, roofY(z, x) + eps, z]); } rows.push(r); }
    return rows;
  }
  return { S, roofY, roofRows, dims, halfW, topY, lowerRing, cabDims, cabRing, contour, bandRows, sideRows, topRows, wallX, wallRows };
}

/** parçaların yüz yönünü belirleyen merkezler: burun/kuyruk, yan, üst */
export const cBand = (end: 1 | -1, len: number) => (p: number[]) => [0, p[1], end * (len - Math.min(1.1, len * 0.5))], C_SIDE = (p: number[]) => [0, p[1], p[2]], C_TOP = (p: number[]) => [p[0], 0, p[2]];
export const one = (c: THREE.Color, m: Mat): TagOf => () => [c, m];
/** etiketli parçaların sade malzemesi (oyuncu arabasının içi): köşe başına pürüz ve metal */
export function partMaterial(): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat; varying vec2 vRm;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vRm = aMat.xy;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vRm;').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = vRm.x;').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor = vRm.y;');
  };
  return m;
}
