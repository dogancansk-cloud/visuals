// İstanbul haritasının göğü (istanbul3d-v2/src/atmosfer.js, isik.js): ufuk, orta, tepe ve bulut renkleri güneşin yüksekliğine bağlı duraklardan bulunur.
// Haritada renkler ekran uzayında verilir; burada bir kez sahne ışımasına çevrilir (ton.ts) ki ekranda aynı görünsün. Gökyüzü (env.ts), deniz (sea.ts) ve pus aynı değerleri kullanır.
import * as THREE from 'three';
import { isima } from './ton';

/** alt: güneş yüksekliği (°); ufuk / orta / tepe: gök; par: güneşin çevresindeki sıcak parıltı; yay: gün batımında ufka yayılan kızıllık */
const DURAK = [
  { alt: -16, ufuk: [0.205, 0.180, 0.215], orta: [0.075, 0.092, 0.165], tepe: [0.024, 0.036, 0.085], par: [0, 0, 0], yay: [0, 0, 0], bulut: [0.105, 0.112, 0.165], poz: 1.6 },
  { alt: -8, ufuk: [0.235, 0.225, 0.330], orta: [0.130, 0.175, 0.340], tepe: [0.050, 0.085, 0.220], par: [0.2, 0.08, 0.02], yay: [0.16, 0.05, 0.0], bulut: [0.18, 0.18, 0.27], poz: 1.5 },
  { alt: -3, ufuk: [0.560, 0.450, 0.500], orta: [0.370, 0.400, 0.580], tepe: [0.140, 0.215, 0.440], par: [0.9, 0.40, 0.12], yay: [0.36, 0.11, -0.05], bulut: [0.62, 0.43, 0.47], poz: 1.25 },
  { alt: 1.2, ufuk: [0.850, 0.650, 0.540], orta: [0.610, 0.590, 0.670], tepe: [0.230, 0.350, 0.600], par: [1.75, 0.72, 0.20], yay: [0.24, 0.07, -0.07], bulut: [0.97, 0.70, 0.56], poz: 1.05 },
  { alt: 8, ufuk: [0.880, 0.800, 0.730], orta: [0.610, 0.700, 0.810], tepe: [0.240, 0.430, 0.710], par: [1.5, 0.95, 0.45], yay: [0.10, 0.04, -0.02], bulut: [1.0, 0.88, 0.76], poz: 1 },
  { alt: 20, ufuk: [0.830, 0.845, 0.870], orta: [0.530, 0.705, 0.890], tepe: [0.215, 0.445, 0.780], par: [1.15, 0.88, 0.56], yay: [0, 0, 0], bulut: [0.98, 0.955, 0.93], poz: 1 },
  { alt: 37, ufuk: [0.800, 0.855, 0.910], orta: [0.500, 0.710, 0.920], tepe: [0.210, 0.450, 0.800], par: [1.0, 0.84, 0.60], yay: [0, 0, 0], bulut: [0.97, 0.975, 0.98], poz: 1 },
];
type Ad = 'uUfuk' | 'uOrta' | 'uTepe' | 'uBulut' | 'uPar' | 'uYay';
/** sahne ışıması olarak gök renkleri; pay: göğün ne kadarı haritanınki (kapalı havada 0) */
export const gokU: Record<Ad, { value: THREE.Color }> & { uHar: { value: number }; uGece: { value: number }; tGur: { value: THREE.Texture | null } } = {
  uUfuk: { value: new THREE.Color() }, uOrta: { value: new THREE.Color() }, uTepe: { value: new THREE.Color() }, uBulut: { value: new THREE.Color() }, uPar: { value: new THREE.Color() }, uYay: { value: new THREE.Color() }, uHar: { value: 0 }, uGece: { value: 0 }, tGur: { value: null },
};
const ar = (a: number[], b: number[], k = 1) => a.map((v, i) => v + b[i] * k), fark = (a: number[], b: number[], p: number) => { const x = isima(a), y = isima(b); return x.map((v, i) => (v - y[i]) / p); }, bol = (a: number[], p: number) => isima(a).map((v) => v / p);
let R: { alt: number; v: Record<Ad, number[]> }[] | null = null;
/** güneşin yüksekliğine göre (°) gök renklerini günceller */
export function gokRenk(alt: number) {
  R ??= DURAK.map((d) => ({ alt: d.alt, v: { uUfuk: bol(d.ufuk, d.poz), uOrta: bol(d.orta, d.poz), uTepe: bol(d.tepe, d.poz), uBulut: bol(d.bulut, d.poz), uPar: fark(ar(d.orta, d.par, 0.27), d.orta, d.poz), uYay: fark(ar(d.ufuk, d.yay), d.ufuk, d.poz) } }));
  let i = 0; while (i < R.length - 2 && R[i + 1].alt < alt) i++; const a = R[i], b = R[i + 1], t = Math.min(1, Math.max(0, (alt - a.alt) / (b.alt - a.alt)));
  for (const k of Object.keys(a.v) as Ad[]) { const p = a.v[k], q = b.v[k]; gokU[k].value.setRGB(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t, THREE.LinearSRGBColorSpace); }
}

/** kendini yineleyen gürültü (256²; haritadakinin aynısı): R, G = dalga eğimi; B = iri gürültü; A = ince gürültü. Bulutlar ve deniz kullanır */
export function gurultu(small: boolean): THREE.Texture {
  if (gokU.tGur.value) return gokU.tGur.value;
  const N = 256, rnd = (() => { let s = 987654321; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); })();
  const blur = (a: Float32Array, r: number) => { const o = new Float32Array(a.length), w = 2 * r + 1; for (let p = 0; p < 2; p++) { for (let y = 0; y < N; y++) { let v = 0; for (let k = -r; k <= r; k++) v += p ? a[((k + N) % N) * N + y] : a[y * N + ((k + N) % N)]; for (let x = 0; x < N; x++) { if (p) { o[x * N + y] = v / w; v += a[((x + r + 1) % N) * N + y] - a[((x - r + N) % N) * N + y]; } else { o[y * N + x] = v / w; v += a[y * N + ((x + r + 1) % N)] - a[y * N + ((x - r + N) % N)]; } } } a.set(o); } return a; };
  const oct = (r: number) => { const a = blur(blur(Float32Array.from({ length: N * N }, rnd), r), r); let m = 0, v = 0; for (const x of a) m += x; m /= a.length; for (const x of a) v += (x - m) * (x - m); v = Math.sqrt(v / a.length); return a.map((x) => (x - m) / v); };
  const A = oct(7), B = oct(3), C = oct(1), H = new Float32Array(N * N), d = new Uint8Array(N * N * 4), q = (v: number) => Math.max(0, Math.min(255, v));
  for (let i = 0; i < N * N; i++) H[i] = A[i] + B[i] * 0.45 + C[i] * 0.16;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, dx = H[y * N + ((x + 1) % N)] - H[y * N + ((x + N - 1) % N)], dy = H[((y + 1) % N) * N + x] - H[((y + N - 1) % N) * N + x]; d[4 * i] = q(127.5 - dx * 150); d[4 * i + 1] = q(127.5 - dy * 150); d[4 * i + 2] = q(127.5 + A[i] * 52); d[4 * i + 3] = q(127.5 + B[i] * 52); }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = small ? 2 : 8; t.needsUpdate = true;
  return (gokU.tGur.value = t);
}

/** gök rengi: d bakış yönü, g güneş yönü. Bulutlar ayrı işlevde (deniz yansımasında bulut yok) */
export const GOK_GLSL = `
uniform vec3 uUfuk; uniform vec3 uOrta; uniform vec3 uTepe; uniform vec3 uBulut; uniform vec3 uPar; uniform vec3 uYay; uniform float uHar;
vec3 harGok(vec3 d, vec3 g){ float y = max(d.y, 0.0), t = pow(y, 0.45), s = max(dot(d, g), 0.0), s2 = s * s, s6 = s2 * s2 * s2; vec3 c = mix(uUfuk, uOrta, smoothstep(0.0, 0.42, t)); c = mix(c, uTepe, smoothstep(0.28, 1.0, t)); return max(c + uPar * (0.41 * s6 + 0.59 * pow(s6, 8.0)) * (1.0 - 0.6 * t) + uYay * s2 * exp(-3.5 * y), vec3(0.0)); }`;
