// Bina geometrisi arka planda (Web Worker) üretilir; oyun akıcı kalır.
// lod 0 (çok yakın): + balkonlar · lod 1 (yakın): duvarlar, gerçek çatılar, saçak, tente, cumba · lod 2 (uzak): sade kütle + çatı.
// Biçim ve renk İstanbul haritasınınkidir (istanbul3d-v2/src/worker.js, cephe.js): duvar ve çatı renkleri, çatı biçimi, kat yüksekliği, pencere aralığı ve üç cephe tipi
// (dar dikey pencereli eski ev, balkonlu apartman, geniş pencereli yeni bina; kulelerde cam giydirme). Doku (sıva, taş, tuğla, kiremit) ve kabartma oyunundur.
import { ShapeUtils, Vector2 } from 'three';
import { Packer } from './pack';

type Ring = number[]; type Poly = Ring[];
interface Bld { k: number; w: number; r: number; fl: number; base: number; eave: number; rh: number; c: number; hip: number[] | null; p: Poly[]; inn: Poly[] }
interface Look { oldZ: number; sa: number[]; gk: number[] }
interface GridInfo { x0: number; z0: number; step: number; nx: number; nz: number }
type Zone = [string, number, number, number];
interface Req { type: 'init'; buf: ArrayBuffer; index: number[][]; look: Look; grid?: GridInfo; gh?: ArrayBuffer; zones?: Zone[] }
interface Build { type: 'build'; id: number; chunk: number; lod: number }
/** uzak şehir karosu (1 km): bina başına bir kütle. k: x, z (karo ortasına göre, 1/32 m), taban, boy (cm) · b: en-boy kökü, yön, çatı yükselişi · d: duvar rengi + rastgele sayı · c: çatı rengi + kule işareti */
export interface UzakKaro { x: number; z: number; n: number; top: number; k: Int16Array; b: Uint8Array; d: Uint8Array; c: Uint8Array }

let BUF: DataView; let INDEX: number[][]; let CH = 250;
let LOOK: Look = { oldZ: 0, sa: [0, 0], gk: [0, 0] };
let GH: Int16Array | null = null; let GG: GridInfo = { x0: 0, z0: 0, step: 10, nx: 2, nz: 2 }; let ZONES: Zone[] = [];
/** zemin yüksekliği (m): yokuştaki binalarda zemin kat çizgisini bulmak için */
function gh(x: number, z: number) {
  if (!GH) return -1e9; const fx = Math.min(Math.max((x - GG.x0) / GG.step, 0), GG.nx - 1.001), fz = Math.min(Math.max((z - GG.z0) / GG.step, 0), GG.nz - 1.001), i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = j * GG.nx + i;
  const n = GG.nx; return (u + v <= 1 ? GH[k] + (GH[k + 1] - GH[k]) * u + (GH[k + n] - GH[k]) * v : GH[k + n + 1] + (GH[k + n] - GH[k + n + 1]) * (1 - u) + (GH[k + 1] - GH[k + n + 1]) * (1 - v)) / 100; // ground.ts ile aynı üçgenler
}
const zoneOf = (x: number, z: number) => { for (const [n, zx, zz, r] of ZONES) if (Math.hypot(x - zx, z - zz) < r) return n; return ''; };
const pipR = (r: Ring, x: number, z: number) => { let inside = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < ((r[j] - r[i]) * (z - r[i + 1])) / (r[j + 1] - r[i + 1]) + r[i]) inside = !inside; return inside; };
const hex = (s: string) => { const n = parseInt(s.slice(1), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255].map((v) => Math.pow(v, 2.2)); };
/** harita paleti: gök ışığı ve ton eğrisi renkleri soldurduğu için biraz doygunlaştırılır */
const pal = (s: string) => { const c = hex(s), l = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; return c.map((v) => Math.max(0.004, l + (v - l) * 1.4)); };

/** kenar sırasını ters çevirir. Yola göre kesilmiş binaların kenarı ters yönde yazılmıştı: alınlık duvarları dışarıdan görünmüyordu */
const flip = (r: Ring): Ring => { const o: Ring = []; for (let i = r.length - 2; i >= 0; i -= 2) o.push(r[i], r[i + 1]); return o; };
function decode(ci: number): { ox: number; oz: number; list: Bld[] } {
  const [cx, cz, off, len] = INDEX[ci]; const ox = (cx + 0.5) * CH, oz = (cz + 0.5) * CH;
  let p = off; const end = off + len; const d = BUF;
  const u8 = () => d.getUint8(p++), i16 = () => { const v = d.getInt16(p, true); p += 2; return v; }, u16 = () => { const v = d.getUint16(p, true); p += 2; return v; }, f32 = () => { const v = d.getFloat32(p, true); p += 4; return v; };
  const polys = (): Poly[] => { const np = u8(), out: Poly[] = []; for (let a = 0; a < np; a++) { const nr = u8(), poly: Poly = []; for (let b = 0; b < nr; b++) { const n = u16(), r: Ring = new Array(n * 2); for (let k = 0; k < n; k++) { r[2 * k] = i16() / 10 + ox; r[2 * k + 1] = i16() / 10 + oz; } poly.push(b ? (area(r) < 0 ? flip(r) : r) : area(r) > 0 ? flip(r) : r); } out.push(poly); } return out; };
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
// wa = (u, v, doku katmanı, bina tohumu) · wb = (duvar yüksekliği, kenar uzunluğu, tür, cephe tarzı)
// tür: 0 çatı / düz yüzey (u,v = yüzeyde metre) · 1 pencereli duvar (u kenar boyunca, v tabandan) · 2 düz duvar
class B {
  readonly p = new Packer(8); private v = [0, 0, 0];
  seed = 0; base = 0; wh = 0; st = 0; wl = 0; rl = 6;
  /** kind: 0 kiremit/çatı · 1 pencereli duvar · 2 düz duvar · 3 düz çatı (beton) · 4 süs parçası (dokusuz) */
  tri(a: number[], b: number[], c: number[], col: number[], up: boolean, uv: number[][] | null, kind: number, el = 0) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (up && ny < 0) { const t = b; b = c; c = t; if (uv) uv = [uv[0], uv[2], uv[1]]; nx = -nx; ny = -ny; nz = -nz; }
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const E = this.p.ex, v = this.v, roof = kind === 0 || kind === 3;
    E[2] = kind === 0 ? this.rl : kind === 3 ? 2 : kind === 4 ? -1 : this.wl; E[3] = this.seed; E[4] = this.wh; E[5] = roof ? -1 : el; E[6] = roof ? 0 : kind === 1 ? 1 : 2; E[7] = kind === 1 ? this.st : 0;
    for (let i = 0; i < 3; i++) { const q = i === 0 ? a : i === 1 ? b : c; E[0] = uv ? uv[i][0] : q[0]; E[1] = uv ? uv[i][1] : q[2]; v[i] = this.p.vert(q[0], q[1], q[2], nx, ny, nz, col[0], col[1], col[2]); }
    this.p.tri(v[0], v[1], v[2]);
  }
}
const area = (r: Ring) => { let s = 0; for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length; s += r[i] * r[j + 1] - r[j] * r[i + 1]; } return s / 2; };
// cephe tarzı (st) bitleri: 1 balkon · 2 cumba · 4 dükkân · 8 apartman · 16 eski ev · 32 cam giydirme kule · 64 zemin katı sokaktan yüksekte (kapısız) · 128 ahşap kaplama
//   8–16. bitler: kat yüksekliği (cm) · 17–20. bitler: balkonlu sütun örüntüsü (dört sütunda bir yinelenir) · 21. bit: dolu (kâgir) balkon korkuluğu. Gölgelendirici (facade.glsl.ts) aynı sayıdan okur;
//   orada 2. bit "balkonun kendisi geometri olarak var, korkuluğu boyama" demektir.
/** kat yüksekliği: bina boyuna tam sığan kat sayısından (haritadaki kural) */
const floorH = (h: number, tow: boolean) => Math.min(5.1, Math.round((h / Math.max(1, Math.floor(h / (tow ? 3.9 : 3.1) + 0.4))) * 100) / 100);
/** pencere gözünün genişliği cephe tipine göre */
const bayW = (st: number) => (st & 32 ? 4.0 : st & 16 ? 2.35 : st & 8 ? 2.9 : 3.5);
const fhOf = (st: number) => ((st >> 8) & 511) / 100, balAt = (st: number, bi: number) => ((st >> (17 + (bi & 3))) & 1) === 1;
/** kapının gözü: tohumdan tam sayı işlemiyle bulunur (gölgelendirici aynı sonucu verir) */
const kapiAt = (seed: number, nb: number) => Math.round(seed * 10) % nb;
interface Run { u0: number; u1: number; k: number; flat: boolean }
/** yokuşta zemin kat: sokağın alçaldığı gözlerde zemin kat çizgisi k kat aşağı iner (altta kalan yer boş taş duvar değil, dükkân ya da pencere olur).
 *  flat: zemin kat sokakla aynı hizada mı (değilse dükkân ve kapı çizilmez, yüksekte asılı dururdu). Aynı durumdaki komşu gözler birleşir */
function groundRuns(ax: number, az: number, tx: number, tz: number, len: number, base: number, fh: number, bw0: number): Run[] {
  const nb = Math.max(1, Math.floor(len / bw0 + 0.3)), bw = len / nb, out: Run[] = [];
  if (fh < 2) return [{ u0: 0, u1: len, k: 0, flat: true }];
  for (let i = 0; i < nb; i++) { let g = -1e9; for (let q = 0; q <= 2; q++) { const s = (i + q / 2) * bw; g = Math.max(g, gh(ax + tx * s, az + tz * s)); }
    const k = Math.max(0, Math.floor((base - g + 0.6) / fh)) /* en çok 60 cm toprağa gömülebilir */, flat = base - k * fh - g < 0.9, l = out[out.length - 1]; if (l && l.k === k && l.flat === flat) l.u1 = (i + 1) * bw; else out.push({ u0: i * bw, u1: (i + 1) * bw, k, flat }); }
  return out;
}
/** stepped: yokuştaki bina (zemin kat çizgisi göz göz iner) */
function walls(b: B, ring: Ring, y0: number, y1: number, col: number[], hole: boolean, windows: boolean, stepped = false) {
  let r = ring; const a = area(r);
  if ((!hole && a > 0) || (hole && a < 0)) { const rr: number[] = []; for (let i = r.length - 2; i >= 0; i -= 2) rr.push(r[i], r[i + 1]); r = rr; }
  for (let i = 0; i < r.length; i += 2) { // u her kenarda 0'dan başlar: pencere aralıkları kenara tam oturur
    const j = (i + 2) % r.length, len = Math.hypot(r[j] - r[i], r[j + 1] - r[i + 1]); if (len < 0.05) continue;
    const p0 = [r[i], y0, r[i + 1]], p1 = [r[j], y0, r[j + 1]], p2 = [r[j], y1, r[j + 1]], p3 = [r[i], y1, r[i + 1]];
    const v0 = y0 - b.base, v1 = y1 - b.base, kind = windows ? 1 : 2;
    if (stepped && windows && !hole) { const fh = fhOf(b.st), tx = (r[j] - r[i]) / len, tz = (r[j + 1] - r[i + 1]) / len, wh = b.wh, st = b.st;
      for (const q of groundRuns(r[i], r[i + 1], tx, tz, len, b.base, fh, bayW(st))) { const d = q.k * fh, A = [r[i] + tx * q.u0, r[i + 1] + tz * q.u0], C = [r[i] + tx * q.u1, r[i + 1] + tz * q.u1], P0 = [A[0], y0, A[1]], P2 = [C[0], y1, C[1]]; b.wh = wh + d; b.st = q.flat ? st : (st & ~4) | 64;
        b.tri(P0, [C[0], y0, C[1]], P2, col, false, [[q.u0, v0 + d], [q.u1, v0 + d], [q.u1, v1 + d]], kind, len); b.tri(P0, P2, [A[0], y1, A[1]], col, false, [[q.u0, v0 + d], [q.u1, v1 + d], [q.u0, v1 + d]], kind, len); }
      b.wh = wh; b.st = st; continue; }
    b.tri(p0, p1, p2, col, false, [[0, v0], [len, v0], [len, v1]], kind, len);
    b.tri(p0, p2, p3, col, false, [[0, v0], [len, v1], [0, v1]], kind, len);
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
        if (Math.max(h0, h1) > 0.06) {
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
/** saçak taşması: çatı düzlemleri dış duvardan d kadar dışarı uzar (altı ve alın tahtası dahil) */
function overhang(b: B, polys: Poly[], hp: number[], kind: number, top: number, color: number[], wall: number[], d: number, fascia: boolean) {
  const [cx, cz, ang, L, W, rh] = hp, ux = Math.cos(ang), uz = Math.sin(ang), vx = -uz, vz = ux, P = roofPlanes(kind, L, W, rh);
  const toW = (s: number, t: number, y: number) => [cx + ux * s + vx * t, y, cz + uz * s + vz * t], hr = (q: number[]) => { let m = 1e9; for (const pl of P) m = Math.min(m, pv(pl, q[0], q[1])); return m; };
  const soff = mix(wall, WHITE, 0.25), fc = mul(color, 0.62);
  for (const poly of polys) {
    let r: number[][] = []; for (let i = 0; i < poly[0].length; i += 2) { const x = poly[0][i] - cx, z = poly[0][i + 1] - cz; r.push([x * ux + z * uz, x * vx + z * vz]); }
    r = r.filter((q, i) => { const p = r[(i + r.length - 1) % r.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.08; }); const n = r.length; if (n < 3) continue;
    const sg = area2(r) > 0 ? 1 : -1, N = r.map((q, i) => { const c = r[(i + 1) % n], l = Math.hypot(c[0] - q[0], c[1] - q[1]); return [(sg * (c[1] - q[1])) / l, (-sg * (c[0] - q[0])) / l]; });
    const out = r.map((q, i) => { const a = N[(i + n - 1) % n], c = N[i], k = 1 + a[0] * c[0] + a[1] * c[1]; if (k < 0.35) return [q[0] + c[0] * d, q[1] + c[1] * d]; return [q[0] + ((a[0] + c[0]) / k) * d, q[1] + ((a[1] + c[1]) / k) * d]; });
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = r[i], c = r[j], A = out[i], C = out[j], el = Math.hypot(c[0] - a[0], c[1] - a[1]); if (el < 0.6) continue;
      const ts = [0, 1]; for (let p = 0; p < P.length; p++) for (let q = p + 1; q < P.length; q++) { const f0 = pv(P[p], a[0], a[1]) - pv(P[q], a[0], a[1]), f1 = pv(P[p], c[0], c[1]) - pv(P[q], c[0], c[1]); if (f0 * f1 < 0) { const t = f0 / (f0 - f1), q0 = [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t]; if (Math.abs(pv(P[p], q0[0], q0[1]) - hr(q0)) < 0.02) ts.push(t); } }
      ts.sort((x, y) => x - y);
      const li = (p: number[], q: number[], t: number) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      for (let k = 0; k + 1 < ts.length; k++) {
        if (ts[k + 1] - ts[k] < 1e-3) continue; const p0 = li(a, c, ts[k]), p1 = li(a, c, ts[k + 1]), q0 = li(A, C, ts[k]), q1 = li(A, C, ts[k + 1]);
        const h0 = Math.max(0, hr(p0)), h1 = Math.max(0, hr(p1)), g0 = Math.max(h0 - 0.4, Math.min(h0 + 0.05, hr(q0))), g1 = Math.max(h1 - 0.4, Math.min(h1 + 0.05, hr(q1)));
        const I0 = toW(p0[0], p0[1], top + h0 + 0.03), I1 = toW(p1[0], p1[1], top + h1 + 0.03), O0 = toW(q0[0], q0[1], top + g0 + 0.03), O1 = toW(q1[0], q1[1], top + g1 + 0.03), u0 = ts[k] * el, u1 = ts[k + 1] * el;
        face(b, I0, I1, O1, O0, [0, 1, 0], color, 0, [[u0, 0], [u1, 0], [u1, -d], [u0, -d]]);
        const dn = (q: number[]) => [q[0], q[1] - 0.13, q[2]]; face(b, dn(I0), dn(I1), dn(O1), dn(O0), [0, -1, 0], soff);
        if (fascia) { const m = N[i]; face(b, dn(O0), dn(O1), O1, O0, [ux * m[0] + vx * m[1], 0, uz * m[0] + vz * m[1]], fc); }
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

// ---------- renkler: İstanbul haritasının paleti (istanbul3d-v2/data/meta.json → palette; büyük düz çatılılar ve kuleler worker.js) ----------
const WALLP = ['#f2e6d0', '#ead7b7', '#f5efe4', '#e8c9a0', '#e9e4dc', '#f0d9c4', '#e6d2b0', '#efe1c6', '#dcd6cc', '#dcd8d0', '#cfc7b8', '#e6cfa8', '#dfc0ae', '#cdd2d6', '#eadfcd', '#c4b9a8', '#d9c8b0', '#bcae9c'].map(pal);
const ROOFP = ['#ab6b55', '#9a5f4e', '#b27b60', '#8d5a4b', '#b98e72', '#a2685a', '#8c8f93', '#d9d2c5', '#cfc8bb', '#e2dccf', '#c9c3b8', '#8a8d90', '#7c7f84', '#9a958c', '#a29a90', '#86635a', '#906c5e', '#7a5e55', '#9f7566'].map(pal);
const TOWP = ['#a8c2d6', '#b4c8d4', '#93b4cc', '#a2c4cc', '#9db2ca', '#e6ded0', '#dcdfe2', '#efe9de', '#d3c6b4'].map(pal), BIGP = ['#e8e5de', '#d8dde2', '#efede8', '#cdd5dc', '#e4ddd0', '#dad6ce', '#c6d0d8', '#f1ece2', '#d2d6d6'].map(pal), BIGRP = ['#8d959d', '#99958f', '#848d96', '#a19b93', '#7d8791'].map(pal);
/** yansıtma payı: haritanın renkleri düz ışığa göre seçilmiştir; burada güneş daha güçlü olduğu için kısılır (yoksa açık duvar beyaza boğulur) */
const DUVAR = 0.6, CATI = 0.62;
const AWNING = ['#b8402f', '#2f6a4a', '#2f5f8f', '#d0752b', '#7d3a5e', '#c9a32a', '#3a7d7d', '#9c4f2e'].map(hex);
const mul = (c: number[], k: number) => c.map((v) => Math.min(1, v * k));
const mix = (a: number[], c: number[], t: number) => a.map((v, i) => v * (1 - t) + c[i] * t);
const WHITE = hex('#f6f3ec'), DARK = hex('#2c2c30');
const hs = (k: number) => { const r = Math.sin(k * 91.17) * 43758.5453; return r - Math.floor(r); };
/** gölgelendiricideki h1 ile aynı sonuç (balkon ve tenteler pencere aralığına otursun) */
const h1 = (n: number) => { const r = Math.sin(Math.fround(n)) * 43758.5453; return r - Math.floor(r); };
/** #rrggbb rengi küçük, sabit bir sapmayla (ton/doygunluk/açıklık) doğrusal renge çevirir */
function jitter(hexc: string, k: number, amt = 1): number[] {
  const n = parseInt(hexc.slice(1), 16); let r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, bl = (n & 255) / 255;
  const mx = Math.max(r, g, bl), mn = Math.min(r, g, bl); let h = 0, sa = 0; const l = (mx + mn) / 2;
  if (mx !== mn) { const d = mx - mn; sa = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - bl) / d + (g < bl ? 6 : 0) : mx === g ? (bl - r) / d + 2 : (r - g) / d + 4; h /= 6; }
  const f = (x: number) => (x - Math.floor(x)) * 2 - 1;
  h = (h + f(Math.sin(k * 12.9898) * 43758.5453) * 0.012 * amt + 1) % 1; sa = Math.min(1, Math.max(0, sa + f(Math.sin(k * 78.233) * 12345.6789) * 0.06 * amt)); const l2 = Math.min(1, Math.max(0, l + f(Math.sin(k * 3.7) * 9876.54) * 0.035 * amt));
  const q = l2 < 0.5 ? l2 * (1 + sa) : l2 + sa - l2 * sa, p = 2 * l2 - q;
  const hue = (t: number) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  r = hue(h + 1 / 3); g = hue(h); bl = hue(h - 1 / 3);
  return [r, g, bl].map((v) => Math.pow(v, 2.2));
}

/** dört köşeli yüz; n = istenen dış yön (sarma sırası buna göre düzeltilir) */
function face(b: B, p0: number[], p1: number[], p2: number[], p3: number[], n: number[], col: number[], kind = 4, uv: number[][] | null = null, el = 0) {
  const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2], vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
  const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
  const ok = cx * n[0] + cy * n[1] + cz * n[2] >= 0;
  const U = uv || [[0, 0], [0, 0], [0, 0], [0, 0]];
  if (ok) { b.tri(p0, p1, p2, col, false, [U[0], U[1], U[2]], kind, el); b.tri(p0, p2, p3, col, false, [U[0], U[2], U[3]], kind, el); }
  else { b.tri(p0, p2, p1, col, false, [U[0], U[2], U[1]], kind, el); b.tri(p0, p3, p2, col, false, [U[0], U[3], U[2]], kind, el); }
}
/** çatı kornişi ve kat silmesi: cephe düz kutu gibi durmasın. Halkanın çevresinde d kadar dışarı taşan, y0-y1 arası bant (köşeler gönyeli) */
function kornis(b: B, ring: Ring, y0: number, y1: number, d: number, col: number[]) {
  let r: number[][] = []; for (let i = 0; i < ring.length; i += 2) r.push([ring[i], ring[i + 1]]);
  r = r.filter((q, i) => { const p = r[(i + r.length - 1) % r.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.08; }); const n = r.length; if (n < 3) return;
  const sg = area2(r) > 0 ? 1 : -1, N = r.map((q, i) => { const c = r[(i + 1) % n], l = Math.hypot(c[0] - q[0], c[1] - q[1]) || 1; return [(sg * (c[1] - q[1])) / l, (-sg * (c[0] - q[0])) / l]; });
  for (let i = 0; i < n; i++) { const a = N[(i + n - 1) % n], c = N[i]; if (1 + a[0] * c[0] + a[1] * c[1] < 0.35) return; } // sivri uçlu, kendine katlanan taban alanında bant çizilmez (ince şerit gibi sokağa taşıyordu)
  const out = r.map((q, i) => { const a = N[(i + n - 1) % n], c = N[i], k = 1 + a[0] * c[0] + a[1] * c[1]; if (k < 0.35) return [q[0] + c[0] * d, q[1] + c[1] * d]; return [q[0] + ((a[0] + c[0]) / k) * d, q[1] + ((a[1] + c[1]) / k) * d]; }), alt = mul(col, 0.78);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = r[i], c = r[j], A = out[i], C = out[j], nn = N[i]; if (Math.hypot(c[0] - a[0], c[1] - a[1]) < 0.6) continue;
    if (!pipR(ring, (a[0] + c[0]) / 2 - nn[0] * 0.45, (a[1] + c[1]) / 2 - nn[1] * 0.45)) continue; // arkası yarım metre bile dolu değil: yol kesiminden kalmış incecik çıkıntı; bant onu sokağa uzanan bir çizgi gibi gösteriyordu
    face(b, [A[0], y0, A[1]], [C[0], y0, C[1]], [C[0], y1, C[1]], [A[0], y1, A[1]], [nn[0], 0, nn[1]], col); face(b, [a[0], y1, a[1]], [c[0], y1, c[1]], [C[0], y1, C[1]], [A[0], y1, A[1]], [0, 1, 0], col); face(b, [a[0], y0, a[1]], [c[0], y0, c[1]], [C[0], y0, C[1]], [A[0], y0, A[1]], [0, -1, 0], alt); }
}
/** yönlü kutu (çatı donanımı, baca): dört yan + üst */
function box3(b: B, cx: number, cz: number, y0: number, y1: number, hx: number, hz: number, ang: number, col: number[]) {
  const c = Math.cos(ang), s = Math.sin(ang), P = (a: number, d: number, y: number) => [cx + c * a - s * d, y, cz + s * a + c * d];
  const N = (a: number, d: number) => [c * a - s * d, 0, s * a + c * d];
  face(b, P(-hx, hz, y0), P(hx, hz, y0), P(hx, hz, y1), P(-hx, hz, y1), N(0, 1), col);
  face(b, P(-hx, -hz, y0), P(hx, -hz, y0), P(hx, -hz, y1), P(-hx, -hz, y1), N(0, -1), mul(col, 0.9));
  face(b, P(hx, -hz, y0), P(hx, hz, y0), P(hx, hz, y1), P(hx, -hz, y1), N(1, 0), mul(col, 0.94));
  face(b, P(-hx, -hz, y0), P(-hx, hz, y0), P(-hx, hz, y1), P(-hx, -hz, y1), N(-1, 0), mul(col, 0.86));
  face(b, P(-hx, -hz, y1), P(hx, -hz, y1), P(hx, hz, y1), P(-hx, hz, y1), [0, 1, 0], mul(col, 1.05));
}
/** dış halkayı duvarlarla aynı yönde gez: her kenar için başlangıç, yön, dış normal, uzunluk ve cephe boyunca konum (run) */
function edges(ring: Ring) {
  let r = ring; if (area(r) > 0) { const rr: number[] = []; for (let i = r.length - 2; i >= 0; i -= 2) rr.push(r[i], r[i + 1]); r = rr; }
  const out: { ax: number; az: number; tx: number; tz: number; nx: number; nz: number; len: number; run: number }[] = []; let run = 0;
  for (let i = 0; i < r.length; i += 2) {
    const j = (i + 2) % r.length, dx = r[j] - r[i], dz = r[j + 1] - r[i + 1], len = Math.hypot(dx, dz); if (len < 0.05) continue;
    const tx = dx / len, tz = dz / len; out.push({ ax: r[i], az: r[i + 1], tx, tz, nx: -tz, nz: tx, len, run }); run += len;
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

/** (x, z)'nin içinde kaldığı komşu binanın saçak yüksekliği (yoksa −∞): bitişik duvara balkon, tente, cumba yapılmaz */
let KOMSU = (_x: number, _z: number, _p: Poly[]) => -1e9;
function komsuKur(list: Bld[]) {
  const C = 16, G = new Map<number, Bld[]>(), key = (i: number, j: number) => i * 100003 + j;
  for (const o of list) { const r = o.p[0]?.[0]; if (!r || o.fl & 128) continue; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); z0 = Math.min(z0, r[i + 1]); z1 = Math.max(z1, r[i + 1]); }
    for (let i = Math.floor(x0 / C); i <= Math.floor(x1 / C); i++) for (let j = Math.floor(z0 / C); j <= Math.floor(z1 / C); j++) { const k = key(i, j); let l = G.get(k); if (!l) G.set(k, (l = [])); l.push(o); } }
  KOMSU = (x, z, p) => { let y = -1e9; const l = G.get(key(Math.floor(x / C), Math.floor(z / C))); if (l) for (const o of l) if (o.p !== p && o.eave > y && o.p.some((q) => pipR(q[0], x, z))) y = o.eave; return y; };
}
/** cephe süsleri: su basmanı, saçak, dükkân tenteleri, cumba (lod ≤ 1), balkonlar (lod 0). Aralıklar gölgelendiricideki pencere ızgarasıyla aynı. */
function facade(b: B, o: Bld, wall: number[], lod: number, st: number, wood = false, stepped = false) {
  const h = o.eave - o.base; if (h < 4.5) return;
  const E = edges(o.p[0][0]); if (!E.length) return;
  const seed = b.seed, fh = fhOf(st), bw0 = bayW(st), kg = Math.min(1.12, Math.max(0.8, fh / 3.2)), whole = (e: E): Run[] => [{ u0: 0, u1: e.len, k: 0, flat: true }], ground = new Map<E, Run[]>(); if (stepped) for (const e of E) ground.set(e, groundRuns(e.ax, e.az, e.tx, e.tz, e.len, o.base, fh, bw0));
  const bays = (e: E) => { const nb = Math.max(1, Math.floor(e.len / bw0 + 0.3)); return { nb, bw: e.len / nb }; };
  const corn = mix(wall, WHITE, 0.3);
  // su basmanı: binanın dibinde dışarı taşan taş kuşak (dükkânlarda alçak; konut kapısının önü açık kalır)
  { const pc = mul(mix(wall, hex('#8f8a80'), 0.55), 0.82), ph = (st & 4) && h >= 6 ? 0.12 : 0.5, shopB = (st & 4) !== 0 && h >= 6;
    for (const e of E) {
      if (e.len < 1.2) continue; const { nb, bw } = bays(e), runs: number[][] = [], shopE = shopB && e.len > 4.6;
      const door = !shopE && h >= 6 && e.len > 3.2 && bw >= 1.6 ? (kapiAt(seed, nb) + 0.5) * bw : -1;
      for (const q of ground.get(e) || whole(e)) { const yb = o.base - q.k * fh; if (q.flat && door > q.u0 && door < q.u1) runs.push([q.u0, door - 0.82, yb, 6], [door + 0.82, q.u1, yb, 6]); else runs.push([q.u0, q.u1, yb, q.flat ? 6 : 0.14]); } // yüksek kaidede yalnız ince silme: altındaki bodrum pencereleri görünsün
      for (const [s0, s1, yb, dep] of runs) if (s1 - s0 > 0.3) { // ön yüz duvar dokusuyla (yokuşta derine iner), üstü ince pah
        const y0 = yb - dep, y1 = yb + (shopE ? 0.12 : ph); face(b, at(e, s0, 0.06, y0), at(e, s1, 0.06, y0), at(e, s1, 0.06, y1), at(e, s0, 0.06, y1), [e.nx, 0, e.nz], pc, 2, [[s0, 1000 - dep], [s1, 1000 - dep], [s1, 1000 + ph], [s0, 1000 + ph]] /* 900 üstü: taş kaide */, e.len);
        edgeBox(b, e, s0, s1, 0, 0.06, y1 - 0.02, y1, mul(pc, 1.25), 't'); if (lod === 0) edgeBox(b, e, s0, s1, 0, 0.06, y0, y1, pc, 'lr'); }
    } }
  // saçak / korniş
  if (!(st & 32)) for (const e of E) if (e.len > 2.2) edgeBox(b, e, -0.12, e.len + 0.12, 0, 0.34, o.eave - 0.3, o.eave, corn, lod === 0 ? 'fb' : 'f');
  // dükkân tenteleri: vitrinli binalarda, bazı gözlerde
  if ((st & 4) && h >= 6) for (const e of E) {
    if (e.len <= 4.6) continue; const { nb, bw } = bays(e); if (bw < 1.6) continue;
    for (let bi = 0; bi < nb; bi++) {
      const hh = hs(seed * 7.3 + e.run + bi * 1.3); if (hh > 0.4) continue;
      const c = AWNING[Math.floor(hh * 197) % AWNING.length], s0 = bi * bw + 0.05 * bw, s1 = (bi + 1) * bw - 0.05 * bw;
      const run = ground.get(e)?.find((q) => (bi + 0.5) * bw < q.u1); if (run && !run.flat) continue; if (KOMSU(e.ax + e.tx * (bi + 0.5) * bw + e.nx * 0.8, e.az + e.tz * (bi + 0.5) * bw + e.nz * 0.8, o.p) > o.base + 2) continue;
      const y0 = o.base - (run ? run.k * fh : 0) + 2.36 * kg, y1 = y0 - 0.45, d = 1.1;
      face(b, at(e, s0, 0, y0), at(e, s1, 0, y0), at(e, s1, d, y1), at(e, s0, d, y1), [e.nx * 0.4, 1, e.nz * 0.4], c);
      face(b, at(e, s0, 0, y0 - 0.02), at(e, s1, 0, y0 - 0.02), at(e, s1, d, y1 - 0.02), at(e, s0, d, y1 - 0.02), [-e.nx * 0.4, -1, -e.nz * 0.4], mul(c, 0.6));
      edgeBox(b, e, s0, s1, d - 0.02, d, y1 - 0.25, y1, mul(c, 0.85), 'f');
    }
  }
  // cumba (İstanbul'a özgü çıkma): en uzun kenarda, ortadaki pencere gözünde
  let cumba: [E, number] | null = null; const kat = Math.max(1, Math.round(h / fh));
  if ((st & 2) && kat >= (wood ? 2 : 3) && h < 26) {
    const e = E.reduce((a, c) => (c.len > a.len ? c : a)); const { nb, bw } = bays(e);
    if (nb >= (wood ? 1 : 3) && bw >= 1.9) {
      const bi = Math.floor(nb / 2), s0 = bi * bw, s1 = s0 + bw, d = wood ? 0.7 : 0.8, y0 = o.base + fh, y1 = wood || kat < 4 ? o.eave - 0.32 : o.base + (kat - 1) * fh;
      const cc = mul(wall, 1.05), uv = [[s0, y0 - o.base], [s1, y0 - o.base], [s1, y1 - o.base], [s0, y1 - o.base]];
      const st0 = b.st; b.st = st & ~(3 | (15 << 17)); face(b, at(e, s0, d, y0), at(e, s1, d, y0), at(e, s1, d, y1), at(e, s0, d, y1), [e.nx, 0, e.nz], cc, 1, uv, e.len); b.st = st0;
      edgeBox(b, e, s0, s1, 0, d, y0, y1, cc, 'lrbt', mul(cc, 0.6));
      cumba = [e, bi];
    }
  }
  if (lod > 0 || !(st & 1)) return;
  // balkonlar: gölgelendiricinin uzakta boyadığı korkuluk bandının üç boyutlusu; boydan boya kapı-pencerenin önünde
  const dolu = (st & (1 << 21)) !== 0, par = dolu ? mul(wall, 1.05) : [0.035, 0.038, 0.042], slabC = mix(wall, WHITE, 0.3);
  let count = 0;
  for (const e of E) {
    const { nb, bw } = bays(e); if (bw < 1.6 || e.len < 4) continue;
    for (let bi = 0; bi < nb; bi++) {
      if (!balAt(st, bi) || (cumba && cumba[0] === e && cumba[1] === bi)) continue;
      const s0 = bi * bw + 0.22, s1 = (bi + 1) * bw - 0.22, D = 0.95, t = 0.06, um = (bi + 0.5) * bw, ky = KOMSU(e.ax + e.tx * um + e.nx * 0.8, e.az + e.tz * um + e.nz * 0.8, o.p);
      for (let f = 1; f < kat; f++) {
        const y0 = o.base + f * fh + 0.02, top = y0 + 1.0; if (ky > y0 + 0.5) continue; // komşu bina burayı kapatıyor
        if (count++ > 40) return;
        edgeBox(b, e, s0 - 0.04, s1 + 0.04, 0, D, y0 - 0.16, y0, slabC, 'fbtlr', mul(slabC, 0.7));   // döşeme
        if (dolu) { edgeBox(b, e, s0, s1, D - t, D, y0, top, par, 'fkt'); edgeBox(b, e, s0, s0 + t, 0, D - t, y0, top, par, 'lrt'); edgeBox(b, e, s1 - t, s1, 0, D - t, y0, top, par, 'lrt'); }
        else { // demir parmaklık: küpeşte, alt kuşak ve dikmeler
          for (const [a, c, u] of [[top - 0.05, top, 1], [y0 + 0.08, y0 + 0.12, 0]]) { edgeBox(b, e, s0, s1, D - 0.04, D, a, c, par, u ? 'ft' : 'f'); edgeBox(b, e, s0, s0 + 0.04, 0, D - 0.04, a, c, par, u ? 'lt' : 'l'); edgeBox(b, e, s1 - 0.04, s1, 0, D - 0.04, a, c, par, u ? 'rt' : 'r'); } // yalnız dışa bakan yüzler: arkası görünmüyor, üçgen yarıya iniyor
          const n = Math.max(3, Math.round((s1 - s0) / 0.24)); for (let q = 0; q <= n; q++) { const x = s0 + ((s1 - s0 - 0.022) * q) / n; edgeBox(b, e, x, x + 0.022, D - 0.03, D - 0.012, y0, top - 0.05, par, 'f'); }
        }
      }
    }
  }
}
/** çekme (etekli) çatı: dış çizgiden içe çekilmiş halkaya eğim, üstü düz. Halka binanın dışına taşarsa eğim daraltılır; hiç sığmazsa düz çatı kalır */
function etek(b: B, poly: Poly, cx: number, cz: number, top: number, rh: number, roof: number[], sac: number): boolean {
  const r = poly[0], n = r.length / 2, sg = area(r) > 0 ? 1 : -1; let k = 0, ip: number[] = [];
  for (const t of [0.42, 0.3, 0.2, 0.12]) { ip = []; for (let i = 0; i < n; i++) ip.push(r[2 * i] + (cx - r[2 * i]) * t, r[2 * i + 1] + (cz - r[2 * i + 1]) * t);
    let ok = true; for (let i = 0; i < n && ok; i++) { const j = (i + 1) % n; ok = pipR(r, ip[2 * i], ip[2 * i + 1]) && pipR(r, (ip[2 * i] + ip[2 * j]) / 2, (ip[2 * i + 1] + ip[2 * j + 1]) / 2); } if (ok) { k = t; break; } }
  if (!k || poly.length > 1) return false; const y1 = top + rh * Math.min(1, k / 0.3), tc = mul(roof, 1.05);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = [r[2 * i], r[2 * i + 1]], C = [r[2 * j], r[2 * j + 1]], len = Math.hypot(C[0] - A[0], C[1] - A[1]); if (len < 0.05) continue;
    const a1 = [ip[2 * i], ip[2 * i + 1]], c1 = [ip[2 * j], ip[2 * j + 1]], ux = (C[0] - A[0]) / len, uz = (C[1] - A[1]) / len, nx = uz * sg, nz = -ux * sg; // dış yön
    const pr = (p: number[]) => [(p[0] - A[0]) * ux + (p[1] - A[1]) * uz, -((p[0] - A[0]) * nx + (p[1] - A[1]) * nz)], ka = pr(a1), kc = pr(c1), dp = Math.max(0.3, (ka[1] + kc[1]) / 2), eg = Math.hypot(1, (y1 - top) / dp), sk = Math.min(0.5, (sac * (y1 - top)) / dp);
    const O0 = [A[0] + nx * sac, top - sk, A[1] + nz * sac], O1 = [C[0] + nx * sac, top - sk, C[1] + nz * sac];
    face(b, [A[0], top, A[1]], [C[0], top, C[1]], [c1[0], y1, c1[1]], [a1[0], y1, a1[1]], [nx, 1, nz], roof, 0, [[0, 0], [len, 0], [kc[0], kc[1] * eg], [ka[0], ka[1] * eg]]);
    if (sac > 0) { face(b, O0, O1, [C[0], top, C[1]], [A[0], top, A[1]], [nx, 1, nz], roof, 0, [[0, -sac * eg], [len, -sac * eg], [len, 0], [0, 0]]); face(b, O0, O1, [C[0], top - sk - 0.05, C[1]], [A[0], top - sk - 0.05, A[1]], [0, -1, 0], mul(roof, 0.6)); } }
  cap(b, [ip], y1, tc, 0); return true;
}
/** düz çatı korkuluğu: dış yüz duvarın devamı, üstü harpuşta, içi çatıya iner */
function korkuluk(b: B, ring: Ring, y: number, hp: number, wall: number[], ic: boolean) {
  walls(b, ring, y, y + hp, wall, false, false); if (!ic) return;
  let r: number[][] = []; for (let i = 0; i < ring.length; i += 2) r.push([ring[i], ring[i + 1]]);
  r = r.filter((q, i) => { const p = r[(i + r.length - 1) % r.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.08; }); const n = r.length; if (n < 3) return;
  const sg = area2(r) > 0 ? 1 : -1, N = r.map((q, i) => { const c = r[(i + 1) % n], l = Math.hypot(c[0] - q[0], c[1] - q[1]) || 1; return [(-sg * (c[1] - q[1])) / l, (sg * (c[0] - q[0])) / l]; }), d = 0.24; // N: içe
  const inr = r.map((q, i) => { const a = N[(i + n - 1) % n], c = N[i], k = 1 + a[0] * c[0] + a[1] * c[1]; if (k < 0.35) return [q[0] + c[0] * d, q[1] + c[1] * d]; return [q[0] + ((a[0] + c[0]) / k) * d, q[1] + ((a[1] + c[1]) / k) * d]; }), ust = mul(mix(wall, WHITE, 0.25), 1.02), icr = mul(wall, 0.86);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = r[i], c = r[j], A = inr[i], C = inr[j]; if (Math.hypot(c[0] - a[0], c[1] - a[1]) < 0.3) continue;
    face(b, [a[0], y + hp, a[1]], [c[0], y + hp, c[1]], [C[0], y + hp, C[1]], [A[0], y + hp, A[1]], [0, 1, 0], ust); face(b, [A[0], y, A[1]], [C[0], y, C[1]], [C[0], y + hp, C[1]], [A[0], y + hp, A[1]], [N[i][0], 0, N[i][1]], icr); }
}
/** uzaktaki kırma çatı: dört köşeli tabanda dört eğim ve mahya (altı üçgen) */
function uzakKirma(b: B, q: Ring, top: number, rh: number, roof: number[]): boolean {
  if (q.length !== 8) return false; const P = [0, 1, 2, 3].map((i) => [q[2 * i], q[2 * i + 1]]), L = P.map((p, i) => Math.hypot(P[(i + 1) % 4][0] - p[0], P[(i + 1) % 4][1] - p[1])), la = (L[0] + L[2]) / 2, lb = (L[1] + L[3]) / 2;
  if (Math.min(la, lb) < 1) return false; const o = la >= lb ? 0 : 1, c = [0, 1, 2, 3].map((i) => P[(i + o) % 4]), t = Math.min(0.5, (Math.min(la, lb) * 0.5) / Math.max(la, lb)), m = (a: number[], d: number[], k: number) => [a[0] + (d[0] - a[0]) * k, a[1] + (d[1] - a[1]) * k];
  const e0 = m(c[0], c[3], 0.5), e1 = m(c[1], c[2], 0.5), R0 = m(e0, e1, t), R1 = m(e0, e1, 1 - t), V = (p: number[], y: number) => [p[0], y, p[1]], A = c.map((p) => V(p, top)), r0 = V(R0, top + rh), r1 = V(R1, top + rh), cx = (e0[0] + e1[0]) / 2, cz = (e0[1] + e1[1]) / 2, w2 = Math.min(la, lb) / 2, sl = Math.hypot(w2, rh), LL = Math.max(la, lb);
  const yon = (i: number, j: number) => [(c[i][0] + c[j][0]) / 2 - cx, 1, (c[i][1] + c[j][1]) / 2 - cz];
  face(b, A[0], A[1], r1, r0, yon(0, 1), roof, 0, [[0, 0], [LL, 0], [LL * (1 - t), sl], [LL * t, sl]]); face(b, A[2], A[3], r0, r1, yon(2, 3), roof, 0, [[0, 0], [LL, 0], [LL * (1 - t), sl], [LL * t, sl]]);
  b.tri(A[3], A[0], r0, roof, true, [[0, 0], [2 * w2, 0], [w2, sl]], 0); b.tri(A[1], A[2], r1, roof, true, [[0, 0], [2 * w2, 0], [w2, sl]], 0); return true;
}

function buildChunk(ci: number, lod: number) {
  const { list } = decode(ci);
  const b = new B(); const seg: number[] = [], segH: number[] = []; if (lod < 2) komsuKur(list);
  for (const o of list) {
    const ext = o.p[0]?.[0]; if (!ext || ext.length < 6 || o.fl & 128) continue; // 128: gizli (köprünün, simge yapının ya da havuzun yerinde duran bina)
    let lx = 0, lz = 0; for (let i = 0; i < ext.length; i += 2) { lx += ext[i]; lz += ext[i + 1]; } lx /= ext.length / 2; lz /= ext.length / 2;
    const bi = Math.floor(hs(lx * 0.731 + lz * 1.137) * 90000) + 1, h = o.eave - o.base, A = Math.abs(area(ext));
    // ---- haritanın kuralları (worker.js): büyük düz çatılı yapıların ve kulelerin kendi renkleri, kuleler cam giydirme ----
    const kind = o.k || (o.hip ? 1 : 4), cati = !!o.hip && kind >= 1 && kind <= 3, flat = !cati && kind !== 5, jr = ((o.c >> 4) & 7) / 7, big = flat && (A >= 1100 || h >= 34);
    const lift = big && GH ? Math.max(0, o.base - gh(lx, lz)) : 0, off = lift > 12 ? lift : 0, tow = big && h + off >= 58, cw = tow && o.w % TOWP.length < 5;
    const use = (o.fl >> 4) & 7; // 0 bilinmiyor · 1 apartman · 2 iş yeri, otel, ofis · 3 okul, hastane, resmî · 4 sanayi · 5 tarihî sivil
    const noShop = (o.fl & 4) !== 0; // yanında işlek sokak yok
    const wall = mul(tow ? TOWP[o.w % TOWP.length] : big ? BIGP[o.w % BIGP.length] : WALLP[o.w % WALLP.length], (0.94 + jr * 0.1) * DUVAR), roof = mul(big ? BIGRP[o.r % BIGRP.length] : ROOFP[o.r % ROOFP.length], (0.9 + ((o.c >> 5) & 3) * 0.06) * CATI);
    const kirmizi = roof[0] > roof[2] * 1.45; // kiremit mi, metal / beton mu
    // ---- cephe tipi: dar pencereli eski ev · balkonlu apartman · geniş pencereli yeni bina ----
    const rb = hs(bi * 2.3), zn = ZONES.length ? zoneOf(lx, lz) : '', tarihi = zn === 'balat' || zn === 'suleymaniye' || zn === 'zeyrek' || zn === 'kumkapi', core = Math.hypot(lx - LOOK.sa[0], lz - LOOK.sa[1]) < 900;
    const eski = !cw && h <= 19 && (use === 5 || (use < 2 && !big && rb < (tarihi || zn === 'han' ? 0.62 : 0.36))), apt = !cw && !eski && use < 2 && !(big && !tow && h < 16) && (use === 1 || rb < 0.78);
    const wood = eski && tarihi && h < 14 && hs(bi * 15.1) < 0.45;
    // duvar yüzeyi: çoğu sıva; eski taş ve tuğla yapılar hanlar bölgesinde ve tarihî merkezde
    const wt = hs(bi * 13.1), wl = wood || cw ? 0 : zn === 'han' && !apt && h < 24 ? (wt < 0.3 ? 3 : wt < 0.5 ? 4 : 0) : eski ? (wt < (core ? 0.12 : 0.04) ? 3 : wt < (core ? 0.17 : 0.07) ? 5 : 0) : 0, rl = kirmizi ? 6 : cati || kind === 5 ? 7 : 2;
    // yokuş: zemin kat çizgisi binanın en yüksek zemin noktasına oturur (dükkânlar toprağa gömülmez); sokak alçaldıkça kat kat iner (groundRuns)
    let gmax = -1e9; for (let i = 0; i < ext.length; i += 2) gmax = Math.max(gmax, gh(ext[i], ext[i + 1]));
    let shift = GH && !off ? Math.max(0, Math.min(gmax - o.base, h - 3.4, 6)) : 0; if (shift < 0.3) shift = 0;
    const of: Bld = shift ? { ...o, base: o.base + shift } : o, hf = h - shift, fh = floorH(hf + off, cw);
    let bp = 0; if (apt && hf >= 9) for (let q = 0; q < 4; q++) if (hs(bi * 4.1 + q * 9.7) < 0.44) bp |= 1 << q;
    const full = (bp ? 1 : 0) + (eski && hs(bi * 5.9) < (wood ? 0.7 : tarihi ? 0.5 : 0.25) ? 2 : 0) + (!noShop && hf >= 6 && use !== 3 && use !== 4 && !cw && hs(bi * 6.7) < 0.72 ? 4 : 0) + (apt ? 8 : 0) + (eski ? 16 : 0) + (cw ? 32 : 0) + (wood ? 128 : 0) + (Math.min(511, Math.round(fh * 100)) << 8) + (bp << 17) + (hs(bi * 31.3) < 0.5 ? 1 << 21 : 0);
    b.seed = Math.floor(hs(bi * 1.7) * 997) / 10; b.base = of.base - off; b.wh = hf + off; b.wl = wl; b.rl = rl; b.st = lod === 0 && bp ? full | 2 : full & ~2;
    const tall = h > 4, dk = kirmizi ? 0 : 3; // düz yüzeyde kiremit ya da beton
    if (lod === 2) {
      for (const poly of o.p) { const rr = simplify(poly[0], 1.6); walls(b, rr, o.base, o.eave, wall, false, tall);
        if (cati && uzakKirma(b, rr, o.eave, o.hip![5], roof)) continue; if (cati) { fittedRoof(b, [[rr]], o.hip!, kind, o.eave, roof, roof, wall); continue; }
        if (kind === 5 && etek(b, [rr], lx, lz, o.eave, o.rh, roof, 0)) continue; cap(b, [rr], o.eave, roof, dk); }
      continue;
    }
    for (const poly of o.p) poly.forEach((ring, k) => walls(b, ring, o.base, o.eave, wall, k > 0, tall, shift > 0));
    if (lod === 0 && h >= 6.5 && !cw) { // yakında: zemin kat silmesi, çatı kornişi, korkuluk harpuştası
      const tr = mix(wall, WHITE, 0.32), agir = eski || (apt && h < 24); // eski yapıda ve apartmanda saçak iki kademeli ve belirgin (altına gölge düşer); geniş camlı blokta ince
      for (const poly of o.p) {
        if (!off) kornis(b, poly[0], of.base + fh - 0.12, of.base + fh + 0.14, agir ? 0.16 : 0.08, tr);
        if (cati || kind === 5) kornis(b, poly[0], o.eave - 0.5, o.eave - 0.16, agir ? 0.16 : 0.1, tr);
        else if (agir) { kornis(b, poly[0], o.eave - 0.3, o.eave - 0.04, 0.2, tr); kornis(b, poly[0], o.eave - 0.04, o.eave + 0.14, 0.34, tr); }
        else kornis(b, poly[0], o.eave - 0.16, o.eave + 0.08, 0.12, tr);
      }
    }
    if (cati) {
      const hip = o.hip!; fittedRoof(b, o.p, hip, kind, o.eave, roof, mul(roof, 0.8), wall); overhang(b, o.p, hip, kind, o.eave, roof, wall, h < 5 ? 0.28 : 0.45, lod === 0);
      { // bacalar: çatı yüzeyine oturur
        const [hcx, hcz, ang, L, W, rh] = hip, P = roofPlanes(kind, L, W, rh), ux = Math.cos(ang), uz = Math.sin(ang), n = L * W > 60 ? (hs(bi * 3.3) < 0.45 ? 2 : 1) : hs(bi * 3.3) < 0.6 ? 1 : 0;
        for (let q = 0; q < n; q++) {
          const s = (hs(bi * 2.1 + q * 7.7) - 0.5) * L * 0.5, t = (q % 2 ? -1 : 1) * W * (0.14 + 0.1 * hs(bi * 4.7 + q)); let m = 1e9; for (const pl of P) m = Math.min(m, pv(pl, s, t)); m = Math.max(0, m);
          const x = hcx + ux * s - uz * t, z = hcz + uz * s + ux * t; if (!pipR(ext, x, z)) continue;
          const bc = hs(bi * 8.9 + q) < 0.45 ? mul(hex('#9a5a44'), 0.8) : mul(wall, 0.92); box3(b, x, z, o.eave + m - 0.4, o.eave + m + 1.0 + 0.5 * hs(bi + q), 0.32, 0.42, ang, bc); box3(b, x, z, o.eave + m + 1.0 + 0.5 * hs(bi + q), o.eave + m + 1.12 + 0.5 * hs(bi + q), 0.4, 0.5, ang, mul(hex('#cfc8bc'), DUVAR));
        }
      }
    } else if (kind === 5 && o.p.every((poly) => etek(b, poly, lx, lz, o.eave, o.rh, roof, h < 5 ? 0.25 : 0.4))) { /* etekli çatı kuruldu */ } else {
      const pr = h > 4.5 ? (big ? 0.9 : 0.6) : 0, y = o.eave;
      for (const poly of o.p) { cap(b, poly, y, roof, dk); if (pr) korkuluk(b, poly[0], y, pr, wall, lod === 0 || big); }
      if (A > 40 && h > 6) { // çatı kutuları (asansör, merdiven kulesi): en büyük bir-iki üçgenin ortasına; yanlarında depo, panel, klima
        const t = triangulate(o.p[0]), T: number[][] = []; if (t) for (const q of t.tris) { const P = t.all[q[0]], Q = t.all[q[1]], R = t.all[q[2]]; T.push([Math.abs((Q.x - P.x) * (R.y - P.y) - (R.x - P.x) * (Q.y - P.y)) / 2, (P.x + Q.x + R.x) / 3, (P.y + Q.y + R.y) / 3]); } T.sort((u, v) => v[0] - u[0]);
        const ang = Math.atan2(ext[3] - ext[1], ext[2] - ext[0]), nb = A > 4000 ? 2 : big || jr > 0.35 ? 1 : 0, kut = mul(hex('#c9c9c4'), DUVAR);
        for (let q = 0; q < nb && q < T.length; q++) { if (T[q][0] < (big ? 60 : 28)) break; const hw = Math.min(3.4, Math.sqrt(T[q][0]) * 0.22) * (1 + jr * 0.5), bh = (big ? 2.2 : 1.7) + jr * 1.6; box3(b, T[q][1], T[q][2], y, y + bh, hw, hw * 0.62, ang, kut); box3(b, T[q][1], T[q][2], y + bh, y + bh + 0.12, hw + 0.15, hw * 0.62 + 0.15, ang, mul(kut, 1.06)); }
        if (!big && !cw) {
          const spot = (q: number): number[] | null => { for (let tr = 0; tr < 4; tr++) { const a = hs(bi * 3.7 + q * 5.1 + tr) * 6.28, r = 2.5 + hs(bi * 2.9 + q + tr * 3.3) * 5, x = lx + Math.cos(a) * r, z = lz + Math.sin(a) * r; if (pipR(ext, x, z) && pipR(ext, x + 1.6, z) && pipR(ext, x - 1.6, z) && pipR(ext, x, z + 1.6) && pipR(ext, x, z - 1.6)) return [x, z]; } return null; };
          if (hs(bi * 22.3) < 0.4) { const p = spot(2); if (p) { box3(b, p[0], p[1], y, y + 0.5, 0.45, 0.45, ang, hex('#6a6c70')); box3(b, p[0], p[1], y + 0.5, y + 1.55, 0.55, 0.55, ang, hs(bi * 9.1) < 0.4 ? hex('#3a6c9c') : hex('#c2c6c8')); } }
          if (hs(bi * 23.9) < 0.4) { const p = spot(3); if (p) { const c = Math.cos(ang), s2 = Math.sin(ang), P4 = (a: number, d: number, yy: number) => [p[0] + c * a - s2 * d, yy, p[1] + s2 * a + c * d]; face(b, P4(-0.9, -0.6, y + 0.25), P4(0.9, -0.6, y + 0.25), P4(0.9, 0.6, y + 1.05), P4(-0.9, 0.6, y + 1.05), [0, 1, 0], hex('#1c2a44')); box3(b, p[0] - s2 * 0.75, p[1] + c * 0.75, y + 0.9, y + 1.3, 0.85, 0.2, ang, hex('#b4b8bc')); } }
          if (hs(bi * 25.7) < 0.4) { const p = spot(4); if (p) box3(b, p[0], p[1], y, y + 0.7, 0.45, 0.3, ang, hex('#b8bab8')); }
          if (hs(bi * 27.1) < 0.4) { const p = spot(5); if (p) { const c = Math.cos(ang + 1), s2 = Math.sin(ang + 1); box3(b, p[0], p[1], y, y + 1.1, 0.04, 0.04, ang, DARK); face(b, [p[0] - c * 0.4, y + 0.8, p[1] - s2 * 0.4], [p[0] + c * 0.4, y + 0.8, p[1] + s2 * 0.4], [p[0] + c * 0.4 - s2 * 0.3, y + 1.5, p[1] + s2 * 0.4 + c * 0.3], [p[0] - c * 0.4 - s2 * 0.3, y + 1.5, p[1] - s2 * 0.4 + c * 0.3], [-s2, 0.5, c], hex('#c8c8c4')); } }
        }
      }
    }
    if (!off) facade(b, of, wall, lod, full, wood, shift > 0);
    // çarpışma: dış duvar parçaları
    if (h > 2.2) for (const poly of o.p) for (const rg of poly) for (let i = 0; i < rg.length; i += 2) { const j = (i + 2) % rg.length; seg.push(rg[i], rg[i + 1], rg[j], rg[j + 1]); segH.push(Math.max(o.eave, gh(rg[i], rg[i + 1]) + 2.5, gh(rg[j], rg[j + 1]) + 2.5)); } // üst sınır: yokuşta yukarıdaki sokaktan da duvar sayılsın diye zeminden en az 2,5 m
  }
  return { geo: b.p.take(), seg: new Float32Array(seg), segH: new Float32Array(segH) };
}

/** bütün şehrin sade kütleleri (uzaksehir.ts): binanın yönlü dikdörtgeni, boyu, çatı yükselişi ve iki rengi. Parça parça hesaplanır, araya giren yakın bina istekleri beklemez */
async function uzakSehir() {
  const T = new Map<string, number[][]>();
  for (let ci = 0; ci < INDEX.length; ci++) {
    if (ci % 24 === 23) await new Promise((r) => setTimeout(r, 0)); const X = Math.floor(INDEX[ci][0] / 4), Z = Math.floor(INDEX[ci][1] / 4), key = `${X}_${Z}`, goz = INDEX[ci][0] - X * 4 + (INDEX[ci][1] - Z * 4) * 4; // 1 km'lik karoda 4 × 4 parça
    for (const o of decode(ci).list) {
      const r = o.p[0]?.[0]; if (!r || r.length < 6 || o.fl & 128) continue; const h = o.eave - o.base, A = o.p.reduce((s, p) => s + Math.abs(area(p[0])), 0); if (h < 2.8 || A < 16) continue;
      let cx = 0, cz = 0, an = 0, L = 0, W = 0; const kind = o.k || (o.hip ? 1 : 4), cati = !!o.hip && kind >= 1 && kind <= 3, flat = !cati && kind !== 5;
      if (o.hip) [cx, cz, an, L, W] = o.hip; else { // en uzun kenarın yönünde kutu
        let bl = 0; for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length, l = Math.hypot(r[j] - r[i], r[j + 1] - r[i + 1]); if (l > bl) { bl = l; an = Math.atan2(r[j + 1] - r[i + 1], r[j] - r[i]); } }
        const c = Math.cos(an), q = Math.sin(an); let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (const p of o.p) for (let i = 0; i < p[0].length; i += 2) { const u = p[0][i] * c + p[0][i + 1] * q, v = -p[0][i] * q + p[0][i + 1] * c; a0 = Math.min(a0, u); a1 = Math.max(a1, u); b0 = Math.min(b0, v); b1 = Math.max(b1, v); }
        L = a1 - a0; W = b1 - b0; const u = (a0 + a1) / 2, v = (b0 + b1) / 2; cx = u * c - v * q; cz = u * q + v * c; }
      if (W > L) { [L, W] = [W, L]; an += Math.PI / 2; } const k = Math.min(1, Math.sqrt(A / Math.max(1, L * W))); L *= k; W *= k; // taban alanı aynı kalır (L, U biçimli yapı taşmaz)
      const jr = ((o.c >> 4) & 7) / 7, big = flat && (Math.abs(area(r)) >= 1100 || h >= 34), lift = big && GH ? Math.max(0, o.base - gh(cx, cz)) : 0, tow = big && h + (lift > 12 ? lift : 0) >= 58, cw = tow && o.w % TOWP.length < 5;
      const wall = mul(tow ? TOWP[o.w % TOWP.length] : big ? BIGP[o.w % BIGP.length] : WALLP[o.w % WALLP.length], (0.94 + jr * 0.1) * DUVAR), roof = mul(big ? BIGRP[o.r % BIGRP.length] : ROOFP[o.r % ROOFP.length], (0.9 + ((o.c >> 5) & 3) * 0.06) * CATI), w2 = cw ? [wall[0] * 0.62, wall[1] * 0.7, wall[2] * 0.76] : wall.map((v) => v * 0.8 + 0.008); // pencerelerin ortalama koyuluğu
      const y0 = Math.min(o.base, GH ? gh(cx, cz) : o.base), l8 = (v: number) => Math.min(255, Math.round(Math.sqrt((v * 65025) / 300))), by = (v: number) => Math.min(255, Math.round(v * 255));
      let t = T.get(key); if (!t) T.set(key, (t = []));
      t.push([A * h, Math.round((cx - X * 1000 - 500) * 32), Math.round((cz - Z * 1000 - 500) * 32), Math.round(Math.max(-10, Math.min(300, y0)) * 100), Math.round(Math.min(320, o.eave - y0) * 100), l8(L), l8(W), Math.round((((an % Math.PI) + Math.PI) % Math.PI) * (256 / Math.PI)) & 255, Math.min(255, Math.round((cati ? o.hip![5] : kind === 5 ? o.rh * 0.8 : 0) * 20)), by(w2[0]), by(w2[1]), by(w2[2]), Math.floor(hs(cx * 0.731 + cz * 1.137) * 255), by(roof[0]), by(roof[1]), by(roof[2]), goz]);
    }
  }
  const out: UzakKaro[] = [];
  for (const [key, L] of T) { const [X, Z] = key.split('_').map(Number); L.sort((a, b) => b[0] - a[0]); // büyükten küçüğe: uzaktaki karoda yalnız ilk bölümü çizilir
    const n = L.length, k = new Int16Array(n * 4), b = new Uint8Array(n * 4), d = new Uint8Array(n * 4), c = new Uint8Array(n * 4); let top = 0; L.forEach((q, i) => { for (let j = 0; j < 4; j++) { k[i * 4 + j] = q[1 + j]; b[i * 4 + j] = q[5 + j]; d[i * 4 + j] = q[9 + j]; c[i * 4 + j] = q[13 + j]; } top = Math.max(top, (q[3] + q[4]) / 100); }); out.push({ x: X * 1000 + 500, z: Z * 1000 + 500, n, top, k, b, d, c }); }
  (self as unknown as Worker).postMessage({ uzak: out }, out.flatMap((t) => [t.k.buffer, t.b.buffer, t.d.buffer, t.c.buffer]));
}

self.onmessage = (e: MessageEvent<Req | Build | { type: 'uzak' }>) => {
  const m = e.data;
  if (m.type === 'init') { BUF = new DataView(m.buf); INDEX = m.index; LOOK = m.look; if (m.gh && m.grid) { GH = new Int16Array(m.gh); GG = m.grid; } ZONES = m.zones || []; return; }
  if (m.type === 'uzak') { void uzakSehir(); return; }
  if (m.type === 'build') {
    const r = buildChunk(m.chunk, m.lod);
    (self as unknown as Worker).postMessage({ id: m.id, chunk: m.chunk, lod: m.lod, ...r }, [r.geo.f.buffer, r.geo.n.buffer, r.geo.c.buffer, r.geo.i.buffer, r.seg.buffer, r.segH.buffer]);
  }
};
export {};
