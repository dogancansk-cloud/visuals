// Trafik araçları (kodla üretilir): minibüs, otobüs, kamyonet, motokurye, tramvay vagonu.
// Hepsi tek malzemeyi paylaşır: beyaz (1,1,1) boyalı yüzeyler araç rengine boyanır, farlar ve levhalar gece ışır.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { loft, part, boxp, curve, sstep, wheelGeom, markAxle, makeShape, skin, mirrorRows, one, cBand, C_SIDE, buf, toGeom, tag, MATS, WHITE, GLASS, CAR, LITE, type Section, type BodyShape, type Buf, type Mat, type Axles } from './carmodel';
import { rbox, bone, orb, sitter } from './interior';
import { nightU } from '../world/night';

const PAINT = new THREE.Color(1, 1, 1), GLASSD = new THREE.Color('#0d1218'), TRIM = new THREE.Color('#131416'), HEAD = new THREE.Color('#fff1c8'), TAIL = new THREE.Color('#c8160c'), AMBER = new THREE.Color('#ffa726');
const ROOF = new THREE.Color('#dfdfda'), CREAM = new THREE.Color('#ebe9e2');
const same = (r: number, g: number, b: number, c: THREE.Color) => Math.abs(r - c.r) < 0.004 && Math.abs(g - c.g) < 0.004 && Math.abs(b - c.b) < 0.004;

/** parçaları birleştirir; aFx = (boyanır mı, ışır mı) köşe özniteliğini renklerden çıkarır */
export function finish(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const g = mergeGeometries(parts.map((q) => { const o = q.index ? q.toNonIndexed() : q; o.deleteAttribute('uv'); o.deleteAttribute('aMat'); return o; }))!;
  const c = g.attributes.color, n = c.count, fx = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { const r = c.getX(i), gg = c.getY(i), b = c.getZ(i); fx[2 * i] = same(r, gg, b, PAINT) ? 1 : 0; fx[2 * i + 1] = same(r, gg, b, HEAD) || same(r, gg, b, TAIL) || same(r, gg, b, AMBER) ? 1 : 0; }
  g.setAttribute('aFx', new THREE.BufferAttribute(fx, 2)); return g;
}
/** malzemeye "yalnız boyalı yüzeyleri renklendir, farları ışıt" davranışı ekler (Lambert ve Standard ile çalışır) */
export function fxPatch<T extends THREE.Material>(m: T): T {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uNight = nightU;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aFx; varying float vGlow;')
      .replace('#include <color_vertex>', 'vColor = color;\n#ifdef USE_INSTANCING_COLOR\n vColor *= mix(vec3(1.0), instanceColor.xyz, aFx.x);\n#endif\n vGlow = aFx.y;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlow; uniform float uNight;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vGlow * (0.5 + 1.8 * uNight);');
  };
  return m;
}
export const fleetMaterial = () => fxPatch(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.3, roughness: 0.42, envMapIntensity: 0.8 }));

const wheels = (zs: number[], xw: number, r: number) => zs.flatMap((z) => (xw ? [-xw, xw] : [0]).flatMap((x) => { const k = r / CAR.wheelR, w = (s: 1 | -1) => wheelGeom(0, s).scale(xw ? k : k * 0.6, k, k).translate(x, r, z); return xw ? [w(x > 0 ? 1 : -1)] : [w(1), w(-1)]; }));
const lamps = (x: number, yh: number, yt: number, zf: number, zr: number) => [-1, 1].flatMap((s) => [boxp(0.3, 0.13, 0.05, s * x, yh, zf, HEAD), boxp(0.13, 0.26, 0.05, s * (x + 0.08), yt, zr, TAIL)]);
/** kutu gibi gövde: yan cam bandı (direkli), üstü ayrı renk */
function shell(L: number, w: number, y0: number, top: number[][], ns: number, n: number, band: [number, number], colors: { low?: THREE.Color; roof?: THREE.Color; stripe?: [number, number, THREE.Color]; glassFrom?: number; glassTo?: number; every?: number }, endTaper = 0.08, z0 = -L, z1 = L) {
  const secs: Section[] = [];
  for (let i = 0; i < ns; i++) { const z = z0 + (z1 - z0) * i / (ns - 1), e = Math.abs(z - (z0 + z1) / 2) / ((z1 - z0) / 2); secs.push({ z, w: w * (1 - endTaper * sstep(0.86, 1, e)), y0, y1: curve(top, z), n, taper: 0.04 }); }
  const dz = (z1 - z0) / (ns - 1), gf = colors.glassFrom ?? z0 + dz, gt = colors.glassTo ?? z1 - dz, ev = colors.every ?? 3;
  return loft(secs, 16, (z, _t, y) => {
    if (y < y0 + 0.16) return TRIM;
    if (colors.roof && y > band[1] + 0.3) return colors.roof;
    if (y > band[0] && y < band[1] && z > gf && z < gt) return Math.floor((z - z0) / dz + 0.01) % ev === 0 ? (colors.low ?? PAINT) : GLASSD;
    if (colors.stripe && y > colors.stripe[0] && y < colors.stripe[1]) return colors.stripe[2];
    return colors.low ?? PAINT;
  }, false);
}

// ---------- büyük araçlar: sedanla aynı kalıp (carmodel.ts makeShape), kendi ölçüleriyle ----------
/** hazır araç: geometri + tekerlek yerleri (malzeme bunlara göre yuvaları oyar, tekerlekleri döndürür) */
export interface Rig { geom: THREE.BufferGeometry; ax: Axles }
const RGB = (r: number, g: number, b: number) => new THREE.Color().setRGB(r, g, b);
const DK = RGB(0.004, 0.004, 0.005), PLASTIC = RGB(0.014, 0.0145, 0.016), STEEL = RGB(0.5, 0.51, 0.53), OFFW = RGB(0.7, 0.7, 0.67), LIGHTC = RGB(0.8, 0.82, 0.84), REDC = RGB(0.35, 0.012, 0.01), AMB = RGB(1, 0.38, 0.03), GREYB = RGB(0.24, 0.26, 0.28), RUBBER = RGB(0.02, 0.02, 0.021);
type SideTag = (kh: number, z: number, y: number) => [THREE.Color, Mat] | null;
/** alt gövde + kabin örgüsü. cz: kabin kesitleri; side: yan bant (0-3), top: tavan/ön/arka yüz */
function hull(B: BodyShape, out: Buf, o: { nL: number[]; nm: number; ne: number; nC: number; cz: number[]; low?: (kh: number, z: number, y: number) => [THREE.Color, Mat] | null; side: SideTag; top: SideTag; corner?: [THREE.Color, Mat]; open: [number, number] }) {
  const S = B.S, L = S.L, zs: number[] = [], z0 = -(L - S.endR.rs), z1 = L - S.endF.rs, NH = o.nL.reduce((a, b) => a + b, 0), nSill = o.nL[0] + o.nL[1], nDeck = NH - o.nL[4];
  for (let j = o.ne; j >= 1; j--) zs.push(-(L - S.endR.rs + S.endR.rs * Math.sin((j / o.ne) * Math.PI / 2) * 0.997));
  for (let i = 0; i <= o.nm; i++) zs.push(z0 + (z1 - z0) * i / o.nm);
  for (let j = 1; j <= o.ne; j++) zs.push(L - S.endF.rs + S.endF.rs * Math.sin((j / o.ne) * Math.PI / 2) * 0.997);
  const full = (h: number[][], z: number, closed: boolean) => { const r = h.map((p) => [p[0], p[1], z]); for (let k = h.length - 2; k >= (closed ? 1 : 0); k--) r.push([-h[k][0], h[k][1], z]); return r; };
  const rows = zs.map((z) => full(B.lowerRing(z, o.nL), z, true)), yMid = (z: number) => { const d = B.dims(z); return (d.y0 + d.y1) / 2; };
  skin(rows, true, (i, k, _x, y, z) => { const kh = k < NH ? k : 2 * NH - 1 - k; if (kh < nSill) return [TRIMC, MATS.trimB]; if (kh >= nDeck && zs[i] > o.open[0] && zs[i + 1] < o.open[1]) return null; return o.low?.(kh, z, y) ?? [PAINT, MATS.body]; }, out, (p) => [0, yMid(p[2]), p[2]]);
  for (const [ri, nz] of [[0, -1], [rows.length - 1, 1]] as [number, number][]) { const r = rows[ri], z = r[0][2], cy = yMid(z); for (let k = 0; k < r.length; k++) { const a = r[k], c = r[(k + 1) % r.length]; for (const q of nz > 0 ? [[0, cy, z], a, c] : [[0, cy, z], c, a]) { out.pos.push(q[0], q[1], q[2]); out.nor.push(0, 0, nz); out.col.push(1, 1, 1); out.mat.push(...MATS.paint); } } }
  const MC = 4 + o.nC + 5, cab = o.cz.map((z) => full(B.cabRing(z, o.nC), z, false)), ym = S.SH[0][1];
  skin(cab, false, (i, k, _x, y) => { const kh = k < MC ? k : 2 * MC - 1 - k, z = (o.cz[i] + o.cz[i + 1]) / 2; if (kh < 4) return o.side(kh, z, y); if (kh <= 4 + o.nC) return o.corner ?? [PAINT, MATS.paint]; return o.top(kh, z, y); }, out, (p) => [0, ym, p[2] * 0.8]);
}
const TRIMC = PLASTIC;
/** iki yana birden parça ekler */
const both = (out: Buf, rows: number[][][], c: THREE.Color, m: Mat, ce: (p: number[]) => number[]) => { skin(rows, false, one(c, m), out, ce); skin(mirrorRows(rows), false, one(c, m), out, ce); };
/** önde/arkada oturan dikdörtgen parça: çevre boyunca g0–g1, y0–y1 */
const band = (B: BodyShape, out: Buf, end: 1 | -1, g0: number, g1: number, y0: number, y1: number, c: THREE.Color, m: Mat, eps = 0.006, ns = 4, nt = 1, slant = 0) => both(out, B.bandRows(end, (s, t) => [g0 + (g1 - g0) * s, y0 + (y1 - y0) * t + slant * s], ns, nt, eps), c, m, cBand(end, B.S.L));
/** yanda oturan dikdörtgen parça (kapı aralığı, şerit, kol) */
const wall = (B: BodyShape, out: Buf, z0: number, z1: number, y0: number, y1: number, c: THREE.Color, m: Mat, eps = 0.004, ns = 4, nt = 3, only = 0) => { const r = B.wallRows((s, t) => [z0 + (z1 - z0) * s, y0 + (y1 - y0) * t], ns, nt, eps); if (only >= 0) skin(r, false, one(c, m), out, C_SIDE); if (only <= 0) skin(mirrorRows(r), false, one(c, m), out, C_SIDE); };
/** tekerlekler + yuva kaplaması. twin: arka dingilde çift lastik genişliği */
function running(ax: Axles, xw: number, twin: number[] = []): THREE.BufferGeometry[] {
  const p: THREE.BufferGeometry[] = [], k = ax.r / CAR.wheelR, q = buf(), n = 8, r = ax.arch + 0.015, a0 = Math.asin((Math.max(0.2, ax.r - 0.12) - ax.r) / r);
  ax.z.forEach((z, i) => { for (const sx of [-1, 1] as const) {
    p.push(markAxle(wheelGeom(0, sx).scale(k * (twin.includes(i) ? 1.9 : 1.05), k, k).translate(sx * (xw - (twin.includes(i) ? 0.1 * k : 0)), ax.r, z), i));
    const xi = sx * (ax.x - 0.05), xo = sx * (xw + 0.12), ring = (x: number) => { const o: number[][] = []; for (let j = 0; j <= n; j++) { const a = a0 + (j / n) * (Math.PI - 2 * a0); o.push([x, ax.r + r * Math.sin(a), z + r * Math.cos(a)]); } return o; };
    skin([ring(xo), ring(xi)], false, one(DK, MATS.dark), q, (v) => [v[0], ax.r + (v[1] - ax.r) * 3, z + (v[2] - z) * 3]);
    const ri = ring(xi); for (let j = 0; j < n; j++) for (const pt of [[xi, ax.r, z], ri[j + 1], ri[j]]) { q.pos.push(pt[0], pt[1], pt[2]); q.nor.push(sx, 0, 0); q.col.push(DK.r, DK.g, DK.b); q.mat.push(...MATS.dark); }
  } });
  p.push(toGeom(q)); return p;
}
const done = (parts: THREE.BufferGeometry[], b: Buf, ax: Axles, dz = 0): Rig => { const g = mergeGeometries([toGeom(b).translate(0, 0, dz), ...parts])!; return { geom: g, ax }; };
const span = (a: number, b: number, step: number) => { const n = Math.max(1, Math.round((b - a) / step)), o: number[] = []; for (let i = 0; i <= n; i++) o.push(a + (b - a) * i / n); return o; };
const uniq = (z: number[]) => [...new Set(z.map((v) => Math.round(v * 1000) / 1000))].sort((a, b) => a - b);
/** yan ayna: kol + yuvarlak kutu */
const mirrors = (x: number, y: number, z: number, w = 0.12, h = 0.2, c = PLASTIC) => [-1, 1].flatMap((s) => [bone([s * (x - 0.12), y - h * 0.3, z - 0.02], [s * x, y, z], 0.018, 0.018, PLASTIC, MATS.trim, 5), rbox(w * 2, h * 1.4, 0.1, 0.04, s * (x + w * 0.4), y, z, c, c === PAINT ? MATS.paint : MATS.gloss), tag(new THREE.PlaneGeometry(w * 1.6, h * 1.1).rotateY(Math.PI).translate(s * (x + w * 0.4), y, z - 0.052), STEEL, MATS.chrome)]);

/** panelvan gövdesi (minibüs ve ambulans): eğik burun, dik arka */
const vanShape = (L: number, hw: number, roof: number) => makeShape({
  L, SH: [[-L, 1.14], [0.5, 1.12], [1.2, 1.08], [L - 0.75, 1.0], [L - 0.25, 0.9], [L, 0.84]], FLOOR: [[-L, 0.42], [-L + 0.3, 0.3], [L - 0.4, 0.28], [L, 0.36]], PLAN: [[-L, hw - 0.02], [-L + 0.6, hw], [L - 1.2, hw], [L - 0.5, hw - 0.015], [L, hw - 0.05]], CROWN: [[-L, 0.01], [0.8, 0.02], [L - 1.1, 0.05], [L - 0.5, 0.07], [L, 0.03]],
  endF: { rs: 0.26, yn: 0.56, rp: 0.5, pmin: 0.66, ms: 2.9, mp: 2.6 }, endR: { rs: 0.08, yn: 0.78, rp: 0.13, pmin: 0.94, ms: 2.6, mp: 2.4 },
  RAIL: [[-L + 0.03, 1.15], [-L + 0.09, roof - 0.32], [-L + 0.18, roof - 0.18], [L - 1.9, roof - 0.15], [L - 1.55, roof - 0.27], [L - 0.68, 1.0]], TOPC: [[-L + 0.01, 1.16], [-L + 0.08, roof - 0.24], [-L + 0.2, roof - 0.04], [L - 2.05, roof], [L - 1.65, roof - 0.1], [L - 0.52, 1.03]],
  bulge: 0.03, lean: 0.1, rc: 0.09, bow: 0.02, gfr: [0, 0.05, 0.5, 0.92, 1], zq: [0, 6], inR: 0.03, inS: 0.012, rsx: 0.022, rsy: 0.03,
});
/** minibüs/ambulans ortak burnu: farlar, ızgara, tampon, plaka, arka lambalar, kapı çizgileri */
function vanFace(B: BodyShape, b: Buf) {
  const L = B.S.L;
  band(B, b, 1, 0.42, 0.98, 0.72, 0.86, PLASTIC, MATS.gloss, 0.006, 8, 2, 0.05); band(B, b, 1, 0.47, 0.84, 0.77, 0.83, LIGHTC, MATS.head, 0.012, 6, 1, 0.04);
  band(B, b, 1, 0, 0.4, 0.62, 0.8, DK, MATS.gloss, 0.006, 4, 2); band(B, b, 1, 0, 0.4, 0.735, 0.75, STEEL, MATS.chrome, 0.012, 4); band(B, b, 1, 0, 0.62, 0.36, 0.5, DK, MATS.dark, 0.006, 5, 2);
  band(B, b, 1, 0, 0.26, 0.5, 0.605, WHITE, MATS.plate, 0.016, 2); band(B, b, -1, 0, 0.26, 0.7, 0.805, WHITE, MATS.plate, 0.012, 2);
  band(B, b, -1, 0, 1.2, 0.44, 0.58, PLASTIC, MATS.trimB, 0.014, 8, 2); band(B, b, -1, 0, 0.012, 0.6, 1.12, DK, MATS.dark, 0.005, 1, 2);
  both(b, B.bandRows(-1, (s, t) => [0.84 + 0.12 * s, 0.78 + 0.34 * t], 3, 2, 0.007), REDC, MATS.lens, cBand(-1, L)); both(b, B.bandRows(-1, (s, t) => [0.86 + 0.08 * s, 0.86 + 0.16 * t], 2, 1, 0.013), REDC, MATS.tail, cBand(-1, L));
  for (const z of [L - 0.98, 0.5]) wall(B, b, z, z + 0.012, 0.42, B.S.TOPC[3][1] - 0.32, DK, MATS.dark, 0.0045, 1, 8); wall(B, b, L - 1.95, L - 1.78, 0.98, 1.02, PLASTIC, MATS.gloss, 0.02, 2, 1);
  wall(B, b, -L + 0.2, L - 0.9, 0.6, 0.64, PLASTIC, MATS.trimB, 0.008, 12, 1);
}
/** minibüs / dolmuş (5,2 m) */
export function vanGeom(): Rig {
  const L = 2.6, B = vanShape(L, 0.97, 2.28), b = buf(), ax: Axles = { z: [1.62, -1.55], r: 0.35, arch: 0.43, x: 0.58 }, pil = [[0.52, 0.62], [-0.56, -0.49], [-1.5, -1.43]];
  const cz = uniq([...B.S.TOPC.map((q) => q[0]), ...pil.flat(), -L + 0.14, -L + 0.3, 1.1, 1.38, 1.75, ...span(-L + 0.3, 0.5, 0.5), ...span(0.62, L - 0.6, 0.28)]);
  hull(B, b, { nL: [1, 1, 4, 2, 2], nm: 16, ne: 4, nC: 2, cz, open: [-L + 0.25, 1.75],
    side: (kh, z) => { const c = B.cabDims(z); if (c.yr - c.yb < 0.13 || z < -L + 0.28 || z > 1.78) return [PAINT, MATS.paint]; if (kh === 3) return [PAINT, MATS.paint]; if (kh === 0 || pil.some(([a, e]) => z > a && z < e)) return [DK, MATS.gloss]; return [GLASS2, MATS.glass]; },
    top: (kh, z, y) => (z > L - 1.72 && y < 2.18 ? [GLASS2, MATS.glass] : z < -L + 0.1 && y > 1.24 ? [GLASS2, MATS.glass] : [PAINT, MATS.paint]) });
  vanFace(B, b);
  const p = [...running(ax, 0.83), ...mirrors(1.06, 1.24, 1.42), tag(new THREE.BoxGeometry(1.5, 0.03, 4.4).translate(0, 0.5, -0.2), RUBBER, MATS.cloth), rbox(1.6, 0.22, 0.45, 0.06, 0, 1.02, 1.62, PLASTIC, MATS.trim)];
  if (LITE.on) return done(p, b, ax);
  const sh = ['#33475e', '#7a2d2d', '#3d3d3d', '#a86b2d', '#8fa8c8', '#5b7a3a'];
  p.push(...bench(0.42, 0.78, 0.95, 0.5), ...bench(-0.42, 0.78, 0.95, 0.5), ...sitter(0.42, 0.74, 0.95, new THREE.Color(sh[0]), [[0.56, 1.14, 1.42], [0.28, 1.14, 1.42]], true));
  for (let i = 0; i < 3; i++) for (const x of [-0.45, 0.45]) { p.push(...bench(x, 0.78, -0.05 - i * 0.82, 0.78)); if ((i + (x > 0 ? 1 : 0)) % 2 === 0) p.push(...sitter(x + 0.14 * (i - 1), 0.74, -0.05 - i * 0.82, new THREE.Color(sh[1 + i + (x > 0 ? 2 : 0)]), null, true)); }
  return done(p, b, ax);
}
const GLASS2 = GLASS;
/** sade koltuk (oturak + sırtlık) */
const bench = (x: number, y: number, z: number, w: number, c = RGB(0.035, 0.05, 0.075)) => [tag(new THREE.BoxGeometry(w, 0.1, 0.42).translate(x, y - 0.05, z), c, MATS.cloth), tag(new THREE.BoxGeometry(w, 0.66, 0.08).rotateX(-0.14).translate(x, y + 0.3, z - 0.24), c, MATS.cloth)];

/** belediye otobüsü (11,5 m): büyük camlar, önde ışıklı tabela, sağda iki kapı, içeride koltuklar ve yolcular */
export function busGeom(): Rig {
  const L = 5.75, ax: Axles = { z: [2.95, -2.85], r: 0.48, arch: 0.6, x: 0.8 }, b = buf();
  const B = makeShape({
    L, SH: [[-L, 1.16], [L, 1.16]], FLOOR: [[-L, 0.46], [-L + 0.4, 0.34], [L - 0.4, 0.32], [L, 0.4]], PLAN: [[-L, 1.24], [-L + 0.5, 1.27], [L - 0.6, 1.27], [L, 1.24]], CROWN: [[-L, 0.01], [L, 0.01]],
    endF: { rs: 0.16, yn: 0.72, rp: 0.34, pmin: 0.9, ms: 2.6, mp: 2.4 }, endR: { rs: 0.09, yn: 0.72, rp: 0.2, pmin: 0.94, ms: 2.6, mp: 2.4 },
    RAIL: [[-L + 0.03, 1.17], [-L + 0.08, 2.5], [-L + 0.25, 2.88], [L - 0.5, 2.9], [L - 0.24, 2.5], [L - 0.06, 1.17]], TOPC: [[-L + 0.01, 1.18], [-L + 0.06, 2.62], [-L + 0.28, 3.06], [L - 0.62, 3.08], [L - 0.3, 2.86], [L - 0.15, 2.42], [L - 0.02, 1.18]],
    bulge: 0.012, lean: 0.03, rc: 0.17, bow: 0.012, gfr: [0, 0.02, 0.42, 0.8, 1], zq: [0, 20], inR: 0.02, inS: 0.008, rsx: 0.016, rsy: 0.02,
  });
  const pil: number[][] = []; for (let z = -4.7; z < 4.4; z += 1.3) pil.push([z, z + 0.09]);
  const cz = uniq([...B.S.TOPC.map((q) => q[0]), ...pil.flat(), -L + 0.17, -5.15, L - 0.42, L - 0.09, 4.95]);
  hull(B, b, { nL: [1, 1, 3, 1, 1], nm: 22, ne: 3, nC: 3, cz, open: [-L + 0.3, L - 0.3], corner: [OFFW, MATS.gloss],
    side: (kh, z) => { if (z < -5.15 || z > L - 0.28) return z > 0 ? [DK, MATS.gloss] : [PAINT, MATS.paint]; if (kh === 3) return [PAINT, MATS.paint]; if (kh === 0 || pil.some(([a, e]) => z > a && z < e)) return [DK, MATS.gloss]; return [GLASS2, MATS.glass]; },
    top: (kh, z, y) => (z > L - 0.16 ? [GLASS2, MATS.glass] : z > L - 0.45 ? [DK, MATS.gloss] : z < -L + 0.07 && y > 1.5 ? [GLASS2, MATS.glassO] : z < -L + 0.07 ? [PAINT, MATS.paint] : [OFFW, MATS.gloss]) });
  // ön: farlar, tampon, plaka; arka: motor ızgarası, stoplar
  band(B, b, 1, 0, 1.26, 0.98, 1.17, DK, MATS.gloss, 0.006, 8, 1); band(B, b, 1, 0.72, 1.14, 0.7, 0.88, PLASTIC, MATS.gloss, 0.006, 6, 1); band(B, b, 1, 0.78, 1.06, 0.74, 0.84, LIGHTC, MATS.head, 0.012, 4, 1);
  band(B, b, 1, 0, 1.3, 0.4, 0.56, PLASTIC, MATS.trimB, 0.012, 9, 2); band(B, b, 1, 0, 0.26, 0.58, 0.69, WHITE, MATS.plate, 0.014, 2); band(B, b, -1, 0, 0.26, 0.6, 0.71, WHITE, MATS.plate, 0.014, 2);
  band(B, b, -1, 0, 0.85, 0.8, 1.12, DK, MATS.dark, 0.006, 4, 1); for (let i = 0; i < 4; i++) band(B, b, -1, 0, 0.83, 0.84 + i * 0.07, 0.86 + i * 0.07, STEEL, MATS.trim, 0.012, 3);
  both(b, B.bandRows(-1, (s, t) => [1.0 + 0.16 * s, 0.72 + 0.4 * t], 2, 2, 0.008), REDC, MATS.tail, cBand(-1, L)); band(B, b, -1, 0, 1.3, 0.42, 0.56, PLASTIC, MATS.trimB, 0.012, 7, 1);
  for (const z of [-4.2, -1.1, 0.95]) wall(B, b, z, z + 0.012, 0.5, 1.14, DK, MATS.dark, 0.004, 1, 2);
  // sağ yanda kapılar: koyu çerçeve, iki kanat cam
  const p: THREE.BufferGeometry[] = [...running(ax, 1.08, [1])];
  for (const z of [4.72, 0.2]) { p.push(rbox(0.03, 2.1, 1.22, 0.012, -1.272, 1.5, z, DK, MATS.gloss)); for (const s of [-1, 1]) p.push(tag(new THREE.BoxGeometry(0.012, 1.88, 0.52).translate(-1.29, 1.52, z + s * 0.285), GLASS2, MATS.glassO), tag(new THREE.BoxGeometry(0.02, 0.6, 0.02).translate(-1.302, 1.4, z + s * 0.06), STEEL, MATS.chrome)); }
  // önde ve yanda ışıklı hat tabelası
  p.push(tag(new THREE.BoxGeometry(1.7, 0.2, 0.02).rotateX(-0.32).translate(0, 2.66, L - 0.2), DK, MATS.gloss)); for (let i = 0; i < 11; i++) if (i !== 3) p.push(tag(new THREE.BoxGeometry(0.075, 0.12, 0.01).rotateX(-0.32).translate(0.72 - i * 0.14, 2.665, L - 0.185), AMB, MATS.sign));
  p.push(rbox(1.9, 0.24, 2.4, 0.08, 0, 3.16, 1.2, OFFW, MATS.trim), rbox(1.7, 0.2, 1.7, 0.08, 0, 3.14, -3.4, OFFW, MATS.trim));                                     // tavan kliması
  p.push(...mirrors(1.42, 2.25, L + 0.1, 0.11, 0.26), bone([1.2, 2.72, L - 0.35], [1.4, 2.4, L + 0.1], 0.022, 0.022, PLASTIC, MATS.trim, 5), bone([-1.2, 2.72, L - 0.35], [-1.4, 2.4, L + 0.1], 0.022, 0.022, PLASTIC, MATS.trim, 5));
  if (LITE.on) return done(p, b, ax);
  // iç: döşeme, sürücü, koltuk sıraları, tutunma direkleri, yolcular
  p.push(tag(new THREE.BoxGeometry(2.36, 0.03, 10.9).translate(0, 0.62, 0), RUBBER, MATS.cloth), rbox(2.2, 0.3, 0.5, 0.08, 0, 1.12, L - 0.5, PLASTIC, MATS.trim), ...bench(0.7, 1.12, 4.65, 0.55), ...sitter(0.7, 1.08, 4.65, new THREE.Color('#3f5f86'), [[0.86, 1.46, 5.1], [0.54, 1.46, 5.1]], true));
  const sh = ['#7a2d2d', '#3d3d3d', '#d9d2c3', '#a86b2d', '#6b4a8a', '#8fa8c8', '#5b7a3a'], SC = RGB(0.03, 0.09, 0.2);
  for (let i = 0; i < 9; i++) for (const x of [-0.72, 0.72]) { const z = 3.4 - i * 0.92; if (x < 0 && Math.abs(z - 0.2) < 0.75) continue; p.push(...bench(x, 1.08, z, 0.85, SC)); const k = (i * 7 + (x > 0 ? 3 : 0)) % 5; if (k < 3) p.push(...sitter(x + (k - 1) * 0.2, 1.04, z, new THREE.Color(sh[(i * 3 + (x > 0 ? 1 : 0)) % 7]), null, true)); }
  for (const z of [3.9, 1.0, -0.6, -2.6]) p.push(bone([-0.32, 0.62, z], [-0.32, 2.85, z], 0.018, 0.018, RGB(0.75, 0.5, 0.05), MATS.gloss, 5));
  return done(p, b, ax);
}

/** kabini öne oturan kamyon (kamyonet, itfaiye, çöp kamyonu) kabini: uzunluk, yarı genişlik, kuşak, tavan ve taban yükseklikleri */
function cabover(len: number, hw: number, belt: number, roof: number, fl: number, tex: { grille: THREE.Color; stripe?: THREE.Color }): { B: BodyShape; b: Buf } {
  const L = len / 2, b = buf(), B = makeShape({
    L, SH: [[-L, belt], [L - 0.35, belt - 0.02], [L, belt - 0.07]], FLOOR: [[-L, fl + 0.06], [L - 0.2, fl], [L, fl + 0.05]], PLAN: [[-L, hw - 0.01], [L - 0.5, hw], [L, hw - 0.05]], CROWN: [[-L, 0.01], [L, 0.02]],
    endF: { rs: 0.14, yn: (belt + fl) / 2, rp: 0.3, pmin: 0.88, ms: 2.7, mp: 2.4 }, endR: { rs: 0.05, yn: (belt + fl) / 2, rp: 0.07, pmin: 0.97, ms: 2.4, mp: 2.4 },
    RAIL: [[-L + 0.02, belt + 0.01], [-L + 0.06, roof - 0.32], [-L + 0.16, roof - 0.12], [L - 0.75, roof - 0.1], [L - 0.46, roof - 0.26], [L - 0.12, belt - 0.01]], TOPC: [[-L + 0.01, belt + 0.02], [-L + 0.05, roof - 0.22], [-L + 0.18, roof - 0.01], [L - 0.85, roof], [L - 0.5, roof - 0.12], [L - 0.04, belt - 0.03]],
    bulge: 0.018, lean: 0.06, rc: 0.11, bow: 0.015, gfr: [0, 0.05, 0.5, 0.9, 1], zq: [0, 4], inR: 0.02, inS: 0.01, rsx: 0.018, rsy: 0.025,
  });
  const p0 = -L + 0.42, cz = uniq([...B.S.TOPC.map((q) => q[0]), p0, p0 - 0.07, L - 0.32, L - 0.2, ...span(p0, L - 0.5, 0.35)]);
  hull(B, b, { nL: [1, 1, 3, 1, 2], nm: 8, ne: 3, nC: 2, cz, open: [-L + 0.1, L - 0.1],
    side: (kh, z) => { const c = B.cabDims(z); if (c.yr - c.yb < 0.16 || z < p0 || z > L - 0.16 || kh === 3) return [PAINT, MATS.paint]; return kh === 0 ? [DK, MATS.gloss] : [GLASS2, MATS.glass]; },
    top: (kh, z, y) => (z > L - 0.51 ? [GLASS2, MATS.glass] : [PAINT, MATS.paint]) });
  const h = belt - fl, gw = hw * 0.62;
  band(B, b, 1, 0, gw, fl + h * 0.42, fl + h * 0.74, DK, MATS.gloss, 0.006, 4, 1); for (let i = 0; i < 3; i++) band(B, b, 1, 0, gw - 0.02, fl + h * (0.47 + i * 0.09), fl + h * (0.47 + i * 0.09) + 0.018, tex.grille, MATS.chrome, 0.013, 3);
  band(B, b, 1, gw + 0.03, hw * 1.02, fl + h * 0.36, fl + h * 0.62, PLASTIC, MATS.gloss, 0.006, 5, 1); band(B, b, 1, gw + 0.07, hw * 0.96, fl + h * 0.42, fl + h * 0.56, LIGHTC, MATS.head, 0.012, 4, 1);
  band(B, b, 1, 0, hw * 1.05, fl + 0.03, fl + h * 0.27, PLASTIC, MATS.trimB, 0.016, 7, 1); band(B, b, 1, 0, 0.26, fl + h * 0.09, fl + h * 0.09 + 0.11, WHITE, MATS.plate, 0.026, 2);
  for (const z of [p0 - 0.02, L - 0.3]) wall(B, b, z, z + 0.012, fl + 0.16, belt - 0.03, DK, MATS.dark, 0.004, 1, 4); wall(B, b, p0 + 0.06, p0 + 0.2, belt - 0.16, belt - 0.12, PLASTIC, MATS.gloss, 0.018, 2, 1);
  if (tex.stripe) { wall(B, b, -L + 0.08, L - 0.2, fl + h * 0.5, fl + h * 0.66, tex.stripe, MATS.gloss, 0.005, 5, 1); }
  return { B, b };
}
/** kabin içi: iki koltuk, sürücü, panel */
const cabInside = (hw: number, belt: number, z: number): THREE.BufferGeometry[] => LITE.on ? [] : [tag(new THREE.BoxGeometry(hw * 1.8, 0.03, 1.2).translate(0, belt - 0.62, z + 0.2), RUBBER, MATS.cloth), rbox(hw * 1.8, 0.24, 0.34, 0.06, 0, belt - 0.08, z + 0.62, PLASTIC, MATS.trim), ...bench(hw * 0.45, belt - 0.32, z - 0.05, 0.5), ...bench(-hw * 0.45, belt - 0.32, z - 0.05, 0.5), ...sitter(hw * 0.45, belt - 0.36, z - 0.05, new THREE.Color('#5a4a3a'), [[hw * 0.45 + 0.15, belt + 0.04, z + 0.38], [hw * 0.45 - 0.15, belt + 0.04, z + 0.38]], true)];
/** arka stop grubu ve plaka (kasalı araçlar) */
const rearLamps = (x: number, y: number, z: number) => [-1, 1].flatMap((s) => [rbox(0.3, 0.13, 0.05, 0.02, s * x, y, z, PLASTIC, MATS.gloss), tag(new THREE.BoxGeometry(0.15, 0.09, 0.03).translate(s * (x + 0.05), y, z - 0.02), REDC, MATS.tail), tag(new THREE.BoxGeometry(0.08, 0.09, 0.03).translate(s * (x - 0.08), y, z - 0.02), AMB, MATS.lens)]).concat(tag(new THREE.BoxGeometry(0.52, 0.11, 0.02).translate(0, y, z - 0.01), WHITE, MATS.plate));

/** kamyonet (5,6 m): kabin + sac kasa + brandalı yük */
export function truckGeom(): Rig {
  const ax: Axles = { z: [1.82, -1.6], r: 0.37, arch: 0.45, x: 0.55 }, { B, b } = cabover(2.05, 0.95, 1.3, 2.2, 0.42, { grille: STEEL }), dz = 1.775; void B;
  // yuvalar yalnız kabinde oyulur; kasa tekerleğin üstündedir
  const p = [...running(ax, 0.8, [1]), ...mirrors(1.08, 1.62, dz + 0.72, 0.09, 0.2), ...cabInside(0.9, 1.3, dz - 0.25)];
  p.push(rbox(0.16, 0.2, 5.0, 0.03, 0.38, 0.62, -0.2, PLASTIC, MATS.trim), rbox(0.16, 0.2, 5.0, 0.03, -0.38, 0.62, -0.2, PLASTIC, MATS.trim), rbox(0.36, 0.34, 0.75, 0.08, 0.72, 0.58, 0.15, STEEL, MATS.rim), rbox(0.3, 0.26, 0.5, 0.05, -0.72, 0.6, 0.15, PLASTIC, MATS.trim)); // şasi, yakıt deposu, akü
  p.push(rbox(1.94, 0.07, 3.45, 0.02, 0, 0.9, -1.03, PLASTIC, MATS.trim));
  for (const s of [-1, 1]) { p.push(rbox(0.045, 0.44, 3.42, 0.015, s * 0.955, 1.14, -1.03, PAINT, MATS.paint)); for (let i = 0; i < 5; i++) p.push(rbox(0.05, 0.42, 0.05, 0.012, s * 0.975, 1.14, 0.55 - i * 0.79, STEEL, MATS.trim)); p.push(rbox(0.05, 0.3, 0.6, 0.02, s * 0.93, 0.5, -2.35, PLASTIC, MATS.trim)); }
  p.push(rbox(1.92, 0.44, 0.045, 0.015, 0, 1.14, -2.74, PAINT, MATS.paint), rbox(1.94, 0.95, 0.05, 0.015, 0, 1.4, 0.68, PAINT, MATS.paint));
  { const sh = new THREE.Shape(); sh.moveTo(-0.92, 0); sh.lineTo(-0.92, 0.78); sh.quadraticCurveTo(-0.9, 1.08, -0.5, 1.14); sh.quadraticCurveTo(0, 1.2, 0.5, 1.14); sh.quadraticCurveTo(0.9, 1.08, 0.92, 0.78); sh.lineTo(0.92, 0); sh.closePath();
    p.push(tag(new THREE.ExtrudeGeometry(sh, { depth: 3.3, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 1, curveSegments: 4 }).translate(0, 1.2, -2.66), RGB(0.09, 0.13, 0.17), MATS.cloth)); for (let i = 0; i < 4; i++) p.push(tag(new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.035, bevelSegments: 1, curveSegments: 4 }).translate(0, 1.2, -2.45 + i * 0.95), RGB(0.07, 0.1, 0.14), MATS.cloth)); } // branda ve kemerleri
  p.push(...rearLamps(0.72, 0.76, -2.76), rbox(1.8, 0.1, 0.08, 0.02, 0, 0.52, -2.72, PLASTIC, MATS.trim)); return done(p, b, ax, dz);
}
/** motokurye: skuter, sürücü, arkada teslimat kutusu (kutu ve kask boyanır) */
export function motoGeom(): Rig {
  const ax: Axles = { z: [0.66, -0.6], r: 0.24, arch: 0.01, x: 9 }, JACKET = new THREE.Color('#2d3036'), JEANS = new THREE.Color('#2b3550'), SK = new THREE.Color('#d8a784'), CR = RGB(0.72, 0.71, 0.67), k = ax.r / CAR.wheelR, M = MATS, p: THREE.BufferGeometry[] = [];
  ax.z.forEach((z, i) => { for (const s of [1, -1] as const) p.push(markAxle(wheelGeom(0, s).scale(k * 0.55, k, k).translate(0, ax.r, z), i)); });
  p.push(orb(0.13, 0.13, 0.27, 0, 0.42, 0.62, CR, M.gloss, 10), bone([0, 0.24, 0.66], [0, 0.78, 0.5], 0.03, 0.035, PLASTIC, M.trim), rbox(0.36, 0.5, 0.1, 0.05, 0, 0.66, 0.42, CR, M.gloss, -0.28, 2), rbox(0.3, 0.09, 0.5, 0.03, 0, 0.32, 0.08, PLASTIC, M.trim, 0, 2)); // ön çamurluk, çatal, siperlik, ayaklık
  p.push(rbox(0.32, 0.34, 0.78, 0.12, 0, 0.55, -0.42, CR, M.gloss, 0.06, 2), rbox(0.29, 0.1, 0.72, 0.045, 0, 0.76, -0.32, PLASTIC, M.cloth, 0.04, 2), rbox(0.16, 0.2, 0.34, 0.05, 0.12, 0.3, -0.42, STEEL, M.rim), bone([-0.17, 0.3, -0.2], [-0.19, 0.36, -0.82], 0.035, 0.05, STEEL, M.chrome, 8));     // motor örtüsü, sele, motor, egzoz
  p.push(bone([-0.32, 1.0, 0.36], [0.32, 1.0, 0.36], 0.016, 0.016, PLASTIC, M.trim), rbox(0.26, 0.17, 0.17, 0.06, 0, 0.95, 0.42, CR, M.gloss, 0, 2), orb(0.075, 0.055, 0.03, 0, 0.95, 0.51, LIGHTC, M.head, 8), rbox(0.14, 0.05, 0.03, 0.015, 0, 0.68, -0.81, REDC, M.tail), rbox(0.2, 0.13, 0.01, 0.004, 0, 0.52, -0.83, WHITE, M.plate));
  for (const s of [-1, 1]) p.push(bone([s * 0.2, 1.02, 0.36], [s * 0.3, 1.2, 0.34], 0.006, 0.006, PLASTIC, M.trim, 4), orb(0.055, 0.04, 0.012, s * 0.31, 1.23, 0.34, STEEL, M.chrome, 6), bone([s * 0.34, 1.0, 0.355], [s * 0.24, 1.0, 0.36], 0.024, 0.024, RUBBER, M.cloth, 6));
  p.push(rbox(0.46, 0.44, 0.44, 0.035, 0, 1.03, -0.68, PAINT, M.paint, 0, 2), rbox(0.47, 0.03, 0.45, 0.012, 0, 1.18, -0.68, PLASTIC, M.trim), rbox(0.3, 0.03, 0.4, 0.01, 0, 0.8, -0.66, PLASTIC, M.trim)); // teslimat kutusu
  // sürücü
  p.push(orb(0.18, 0.3, 0.125, 0, 1.08, -0.16, JACKET, M.cloth, 10), orb(0.215, 0.11, 0.115, 0, 1.3, -0.1, JACKET, M.cloth, 10), orb(0.17, 0.13, 0.17, 0, 0.86, -0.2, JEANS, M.cloth, 8), bone([0, 1.34, -0.08], [0, 1.46, -0.05], 0.055, 0.05, SK, M.cloth, 6));
  for (const s of [-1, 1]) p.push(bone([s * 0.2, 1.3, -0.08], [s * 0.3, 1.08, 0.12], 0.056, 0.046, JACKET, M.cloth), bone([s * 0.3, 1.08, 0.12], [s * 0.3, 1.02, 0.34], 0.044, 0.034, JACKET, M.cloth), orb(0.04, 0.04, 0.05, s * 0.3, 1.02, 0.36, RUBBER, M.cloth, 6), bone([s * 0.1, 0.86, -0.16], [s * 0.16, 0.8, 0.26], 0.085, 0.064, JEANS, M.cloth), bone([s * 0.16, 0.8, 0.26], [s * 0.13, 0.42, 0.14], 0.062, 0.045, JEANS, M.cloth), rbox(0.1, 0.08, 0.26, 0.03, s * 0.13, 0.4, 0.19, DK, M.cloth));
  p.push(orb(0.128, 0.14, 0.15, 0, 1.57, -0.03, PAINT, M.paint, 12), tag(new THREE.SphereGeometry(1, 10, 5, Math.PI * 0.2, Math.PI * 0.6, Math.PI * 0.36, Math.PI * 0.26).scale(0.132, 0.144, 0.156).translate(0, 1.57, -0.028), DK, M.gloss)); // kask ve vizör
  return { geom: mergeGeometries(p)!, ax };
}
/** tramvay vagonu (9,4 m): beyaz gövde, kırmızı şerit, koyu cam bandı; uçlar daralır */
/** İstiklal'in nostaljik tramvayı: tek vagon, altı kırmızı üstü krem, fenerli çatı, iki ucu açık sahanlık */
export function nostalgicTramGeom() {
  const L = 3.9, RED = new THREE.Color('#b3221c'), DARK = new THREE.Color('#5c1512'), ROOF = new THREE.Color('#d9d2bd');
  const parts = [shell(L, 1.08, 0.36, [[-L, 2.75], [-L + 0.45, 2.98], [L - 0.45, 2.98], [L, 2.75]], 16, 7, [1.5, 2.35], { low: RED, roof: ROOF, stripe: [1.34, 1.5, CREAM], every: 2 }, 0.14)];
  for (const s of [-1, 1]) parts.push(boxp(1.9, 0.95, 0.06, 0, 0.86, s * L, RED), boxp(1.7, 0.9, 0.05, 0, 1.95, s * (L - 0.02), GLASSD), boxp(0.22, 0.22, 0.06, 0, 0.8, s * (L + 0.04), s > 0 ? HEAD : TAIL), boxp(2.0, 0.1, 0.5, 0, 0.36, s * (L + 0.2), DARK));
  parts.push(boxp(1.1, 0.22, 5.6, 0, 3.08, 0, ROOF), boxp(1.14, 0.1, 5.7, 0, 3.02, 0, GLASSD), boxp(0.05, 0.05, 3.4, 0, 3.6, -0.9, DARK), boxp(0.06, 0.5, 0.06, 0, 3.35, 0.8, DARK)); // fenerli çatı ve akım çubuğu
  return finish(parts);
}
export function tramCarGeom() {
  const L = 4.7, RED = new THREE.Color('#c23a2c'), GREY = new THREE.Color('#8f959c');
  const parts = [shell(L, 1.22, 0.32, [[-L, 3.1], [-L + 0.5, 3.3], [L - 0.5, 3.3], [L, 3.1]], 20, 9, [1.4, 2.6], { low: CREAM, roof: GREY, stripe: [1.02, 1.4, RED], every: 4 }, 0.16)];
  for (const s of [-1, 1]) parts.push(boxp(2.0, 2.7, 0.05, 0, 1.7, s * (L - 0.01), GLASSD), boxp(2.05, 0.5, 0.06, 0, 0.6, s * L, CREAM), boxp(0.3, 0.12, 0.05, -0.7, 0.86, s * (L + 0.03), s > 0 ? HEAD : TAIL), boxp(0.3, 0.12, 0.05, 0.7, 0.86, s * (L + 0.03), s > 0 ? HEAD : TAIL));
  parts.push(boxp(1.6, 0.25, 2.2, 0, 3.4, 0, GREY)); // çatı donanımı
  return finish(parts);
}

/** ambulans (5,4 m): yüksek tavanlı beyaz panelvan, kırmızı şerit, tepe lambası. Beyaz yüzeyler örnek rengiyle boyanır (beyaz verilir) */
export function ambulanceGeom(): Rig {
  const L = 2.7, roof = 2.56, B = vanShape(L, 1.0, roof), b = buf(), ax: Axles = { z: [1.7, -1.62], r: 0.36, arch: 0.44, x: 0.6 }, RED = RGB(0.62, 0.02, 0.015);
  const cz = uniq([...B.S.TOPC.map((q) => q[0]), 0.62, 0.7, -L + 0.14, -L + 0.3, 1.1, 1.42, 1.85, ...span(-L + 0.3, 0.62, 0.8), ...span(0.7, L - 0.6, 0.28)]);
  hull(B, b, { nL: [1, 1, 4, 2, 2], nm: 16, ne: 4, nC: 2, cz, open: [0.4, 1.85],
    side: (kh, z) => { const c = B.cabDims(z); if (c.yr - c.yb < 0.13 || z < 0.7 || z > 1.88 || kh === 3) return [PAINT, MATS.paint]; return kh === 0 ? [DK, MATS.gloss] : [GLASS2, MATS.glass]; },
    top: (kh, z, y) => (z > L - 1.72 && y < roof - 0.1 ? [GLASS2, MATS.glass] : z < -L + 0.1 && y > 1.4 && y < 2.2 ? [GLASS2, MATS.glassO] : [PAINT, MATS.paint]) });
  vanFace(B, b); wall(B, b, -L + 0.12, L - 0.55, 0.88, 1.08, RED, MATS.gloss, 0.006, 14, 1); wall(B, b, -L + 0.12, 0.4, 1.2, 1.26, RED, MATS.gloss, 0.006, 6, 1); band(B, b, -1, 0, 0.82, 0.86, 1.06, RED, MATS.gloss, 0.008, 4, 1); wall(B, b, -1.5, -0.55, 1.62, 2.05, DK, MATS.glassO, 0.006, 3, 2);
  wall(B, b, -0.24, -0.08, 1.5, 2.1, RED, MATS.gloss, 0.007, 1, 3); wall(B, b, -0.46, 0.14, 1.72, 1.88, RED, MATS.gloss, 0.0075, 2, 1); // yanlarda kırmızı artı
  const p = [...running(ax, 0.86), ...mirrors(1.1, 1.28, 1.5), ...cabInside(0.9, 1.12, 0.98), rbox(1.36, 0.09, 0.34, 0.03, 0, roof + 0.03, 0.62, DK, MATS.gloss), rbox(0.52, 0.13, 0.3, 0.05, -0.38, roof + 0.12, 0.62, RGB(0.02, 0.05, 0.3), MATS.lens), rbox(0.52, 0.13, 0.3, 0.05, 0.38, roof + 0.12, 0.62, RGB(0.02, 0.05, 0.3), MATS.lens)];
  return done(p, b, ax);
}
/** itfaiye arazözü (7,6 m): kabin + kepenkli malzeme kasası + üstte merdiven. Kırmızı örnek rengiyle boyanır */
export function fireTruckGeom(): Rig {
  const ax: Axles = { z: [2.72, -1.75, -2.9], r: 0.5, arch: 0.6, x: 0.78 }, { b } = cabover(2.25, 1.2, 1.62, 2.86, 0.5, { grille: STEEL, stripe: RGB(0.75, 0.75, 0.72) }), dz = 2.68, M = MATS;
  const p = [...running(ax, 1.04, [1, 2]), ...mirrors(1.36, 2.05, dz + 0.9, 0.1, 0.26), ...cabInside(1.1, 1.62, dz - 0.15)];
  p.push(rbox(2.4, 1.92, 5.2, 0.06, 0, 1.92, -1.15, PAINT, M.paint, 0, 2), rbox(0.9, 0.34, 7.0, 0.04, 0, 0.72, 0, PLASTIC, M.trim)); for (const s of [-1, 1]) p.push(rbox(0.32, 0.42, 1.5, 0.04, s * 1.04, 0.78, 0.55, PAINT, M.paint), rbox(0.3, 0.5, 0.35, 0.04, s * 1.05, 0.72, -3.55, PAINT, M.paint));
  for (const s of [-1, 1]) for (const z of [0.5, -1.15, -2.8]) { p.push(rbox(0.03, 1.36, 1.5, 0.01, s * 1.2, 1.95, z, STEEL, M.rim)); for (let i = 0; i < 9; i++) p.push(tag(new THREE.BoxGeometry(0.012, 0.014, 1.46).translate(s * 1.218, 1.36 + i * 0.148, z), GREYB, M.trim)); p.push(rbox(0.03, 0.03, 0.5, 0.01, s * 1.225, 1.32, z, DK, M.gloss)); } // kepenkler
  for (const s of [-1, 1]) p.push(tag(new THREE.BoxGeometry(0.01, 0.12, 5.1).translate(s * 1.206, 1.14, -1.15), RGB(0.75, 0.75, 0.72), M.gloss), bone([s * 0.3, 3.06, -3.7], [s * 0.3, 3.06, 2.0], 0.035, 0.035, STEEL, M.rim, 6), bone([s * 1.1, 2.9, -3.6], [s * 1.1, 2.9, 1.3], 0.02, 0.02, STEEL, M.chrome, 5)); for (let i = 0; i < 14; i++) p.push(bone([-0.3, 3.06, -3.5 + i * 0.41], [0.3, 3.06, -3.5 + i * 0.41], 0.018, 0.018, STEEL, M.rim, 5)); // merdiven, küpeşte
  p.push(tag(new THREE.TorusGeometry(0.28, 0.07, 6, 14).rotateX(Math.PI / 2).translate(-0.75, 2.95, -2.6), RGB(0.5, 0.12, 0.06), M.cloth), rbox(1.7, 0.1, 0.36, 0.03, 0, 2.9, 2.5, DK, M.gloss), rbox(0.68, 0.14, 0.32, 0.05, -0.46, 3.0, 2.5, RGB(0.02, 0.05, 0.3), M.lens), rbox(0.68, 0.14, 0.32, 0.05, 0.46, 3.0, 2.5, RGB(0.02, 0.05, 0.3), M.lens));
  // arka: kepenk, tırmanma merdiveni, reflektörlü şeritler
  p.push(rbox(1.5, 1.35, 0.03, 0.01, 0.2, 1.98, -3.755, STEEL, M.rim)); for (let i = 0; i < 9; i++) p.push(tag(new THREE.BoxGeometry(1.46, 0.014, 0.012).translate(0.2, 1.4 + i * 0.145, -3.774), GREYB, M.trim));
  for (const x of [-1.05, -0.72]) p.push(bone([x, 0.9, -3.82], [x, 2.95, -3.82], 0.018, 0.018, STEEL, M.chrome, 5)); for (let i = 0; i < 6; i++) p.push(bone([-1.05, 1.1 + i * 0.32, -3.82], [-0.72, 1.1 + i * 0.32, -3.82], 0.015, 0.015, STEEL, M.chrome, 5));
  for (let i = 0; i < 8; i++) p.push(tag(new THREE.BoxGeometry(0.27, 0.13, 0.01).translate(-1.02 + i * 0.29, 1.13, -3.757), i % 2 ? RGB(0.75, 0.6, 0.02) : RGB(0.4, 0.015, 0.01), M.gloss));
  p.push(...rearLamps(0.95, 0.92, -3.78), rbox(2.3, 0.16, 0.12, 0.03, 0, 0.62, -3.78, STEEL, M.rim)); return done(p, b, ax, dz);
}
/** çöp kamyonu (7,2 m): beyaz kabin, gri sıkıştırma kasası, arkada hazne ve basamak. extra: basamakta duran görevliler */
export function garbageTruckGeom(extra: THREE.BufferGeometry[] = []): Rig {
  const ax: Axles = { z: [2.55, -1.55, -2.7], r: 0.5, arch: 0.6, x: 0.78 }, { b } = cabover(1.95, 1.18, 1.58, 2.7, 0.5, { grille: STEEL }), dz = 2.62, M = MATS, ORANGE = RGB(0.75, 0.2, 0.02), DARK = RGB(0.12, 0.13, 0.14);
  const p = [...running(ax, 1.02, [1, 2]), ...mirrors(1.34, 1.98, dz + 0.75, 0.1, 0.26), ...cabInside(1.08, 1.58, dz - 0.2)];
  p.push(rbox(2.36, 2.0, 4.45, 0.16, 0, 2.02, -0.75, GREYB, M.gloss, 0, 2), rbox(0.9, 0.34, 6.6, 0.04, 0, 0.74, 0, PLASTIC, M.trim)); for (const s of [-1, 1]) { p.push(tag(new THREE.BoxGeometry(0.012, 0.2, 4.2).translate(s * 1.184, 1.72, -0.75), ORANGE, M.gloss)); for (let i = 0; i < 6; i++) p.push(rbox(0.05, 1.7, 0.07, 0.02, s * 1.19, 2.05, 1.2 - i * 0.78, GREYB, M.trim)); }
  p.push(rbox(2.34, 1.75, 1.15, 0.12, 0, 1.85, -3.3, DARK, M.gloss, -0.26, 2), rbox(2.3, 0.62, 0.62, 0.08, 0, 1.05, -3.5, DARK, M.trim, 0, 2), rbox(2.0, 0.7, 0.05, 0.02, 0, 1.45, -3.86, DK, M.dark, -0.1)); // arka hazne ve ağzı
  for (const s of [-1, 1]) p.push(bone([s * 1.12, 2.7, -2.9], [s * 1.12, 1.2, -3.6], 0.05, 0.035, STEEL, M.chrome, 7), bone([s * 1.05, 1.0, -3.92], [s * 1.05, 2.1, -3.92], 0.018, 0.018, ORANGE, M.gloss, 5));
  p.push(rbox(2.3, 0.06, 0.5, 0.015, 0, 0.5, -3.95, STEEL, M.trim), rbox(0.2, 0.05, 0.2, 0.02, 0, 2.7, 2.4, DK, M.gloss), orb(0.085, 0.1, 0.085, 0, 2.79, 2.4, AMB, M.lens, 8), ...rearLamps(0.92, 0.82, -3.84));
  for (const g of extra) p.push(asMat(g)); return done(p, b, ax, dz);
}
/** yalnız rengi olan geometriye (yaya figürü) mat kumaş yüzey türü ekler */
function asMat(g: THREE.BufferGeometry) { if (g.index) g = g.toNonIndexed(); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k); const n = g.attributes.position.count, a = new Float32Array(n * 4); for (let i = 0; i < n; i++) a[i * 4] = 0.9; g.setAttribute('aMat', new THREE.BufferAttribute(a, 4)); return g; }
/** yol çalışması ve olay yeri donanımı: trafik konisi, kırmızı-beyaz bariyer, üçgen reflektör */
export function coneGeom() {
  const OR = new THREE.Color('#f26a1b'), WH = new THREE.Color('#f2f0ea');
  return finish([part(new THREE.CylinderGeometry(0.035, 0.15, 0.62, 10).translate(0, 0.33, 0), OR), part(new THREE.CylinderGeometry(0.075, 0.1, 0.14, 10).translate(0, 0.36, 0), WH), boxp(0.38, 0.03, 0.38, 0, 0.015, 0, OR)]);
}
export function barrierGeom() {
  const RD = new THREE.Color('#d3261c'), WH = new THREE.Color('#f2f0ea'), parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 6; i++) parts.push(boxp(0.3, 0.22, 0.05, -0.75 + i * 0.3, 0.92, 0, i % 2 ? WH : RD));
  for (const s of [-1, 1]) parts.push(boxp(0.05, 1.0, 0.05, s * 0.78, 0.5, 0, TRIM), boxp(0.06, 0.04, 0.5, s * 0.78, 0.02, 0, TRIM));
  parts.push(boxp(0.14, 0.14, 0.08, 0.6, 1.12, 0, AMBER)); // uyarı lambası
  return finish(parts);
}
export function triangleGeom() {
  const RD = new THREE.Color('#e02a1c'), sh = new THREE.Shape(); sh.moveTo(-0.24, 0); sh.lineTo(0.24, 0); sh.lineTo(0, 0.42); sh.closePath();
  const hole = new THREE.Path(); hole.moveTo(-0.14, 0.06); hole.lineTo(0, 0.3); hole.lineTo(0.14, 0.06); hole.closePath(); sh.holes.push(hole);
  return finish([part(new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }).translate(0, 0.05, -0.01), RD), boxp(0.3, 0.04, 0.2, 0, 0.02, 0, TRIM)]);
}
