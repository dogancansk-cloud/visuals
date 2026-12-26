// Tek parça zemin: arazi, yol yatakları, park ve meydanlar aynı yükseklik ızgarasından gelir.
// Araba, binalar, ağaçlar ve yollar hep aynı H(x, z) fonksiyonunu kullanır; bu yüzden hiçbir şey havada kalmaz ya da gömülmez.
// Yol yüzeyi ayrı şeritler değildir: asfalt, kaldırım ve yaya taşı her zemin karosunun dokusuna çizilir (roadpaint.ts),
// zemin gölgelendiricisi de o dokuya göre fotoğraf yüzeylerini (yuzey.ts) yerleştirir. Kavşaklar kendiliğinden birleşir; üst üste binme, boşluk ya da titreme olmaz.
import * as THREE from 'three';
import { YUZ_GLSL, yuzFx, yuzU } from './yuzey';
import { nightU } from './night';

export interface GridMeta { x0: number; z0: number; step: number; nx: number; nz: number }
export const KIND_LAND = 0, KIND_WATER = 1, KIND_PARK = 2, KIND_PLAZA = 3;
export const TILE = 320; // m (32 hücre)

export class Ground {
  readonly g: GridMeta;
  readonly h: Float32Array;
  readonly kind: Uint8Array;
  constructor(meta: GridMeta, buf: ArrayBuffer) {
    this.g = meta;
    const n = meta.nx * meta.nz;
    const raw = new Int16Array(buf, 0, n);
    this.h = new Float32Array(n);
    for (let i = 0; i < n; i++) this.h[i] = raw[i] / 100;
    this.kind = new Uint8Array(buf, n * 2, n);
  }
  /** yükseklik (m). Zemin ağıyla aynı üçgenler üzerinden hesaplanır: tekerlek ve yol çizgileri görünen yüzeye tam oturur. */
  H(x: number, z: number): number {
    const g = this.g;
    let fx = (x - g.x0) / g.step, fz = (z - g.z0) / g.step;
    fx = fx < 0 ? 0 : fx > g.nx - 1.001 ? g.nx - 1.001 : fx;
    fz = fz < 0 ? 0 : fz > g.nz - 1.001 ? g.nz - 1.001 : fz;
    const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, n = g.nx, h = this.h, k = j * n + i;
    // hücrenin köşegeni (i+1, j) – (i, j+1): build() ile aynı
    return u + v <= 1 ? h[k] + (h[k + 1] - h[k]) * u + (h[k + n] - h[k]) * v : h[k + n + 1] + (h[k + n] - h[k + n + 1]) * (1 - u) + (h[k + 1] - h[k + n + 1]) * (1 - v);
  }
  kindAt(x: number, z: number): number {
    const g = this.g; const i = Math.round((x - g.x0) / g.step), j = Math.round((z - g.z0) / g.step);
    if (i < 0 || j < 0 || i >= g.nx || j >= g.nz) return KIND_WATER;
    return this.kind[j * g.nx + i];
  }
  get bounds() { const g = this.g; return [g.x0, g.z0, g.x0 + (g.nx - 1) * g.step, g.z0 + (g.nz - 1) * g.step]; }
}

// ---------- görünüm: karolar (yakın 10 m, uzak 40 m), kenarlarında aşağı inen etek ile ek yeri görünmez ----------
const COLS: Record<number, THREE.Color> = {
  [KIND_LAND]: new THREE.Color('#978b80'),
  [KIND_WATER]: new THREE.Color('#5e7476'),
  [KIND_PARK]: new THREE.Color('#86a63a'),
  [KIND_PLAZA]: new THREE.Color('#a89c8c'),
};
/** uTas: taşıt yolu arnavut kaldırımı olan yerler (x, z, yarıçap): Akaretler */
export const groundUniforms = { uWet: { value: 0 }, uTime: { value: 0 }, uRain: { value: 0 }, uTas: { value: [new THREE.Vector3(1940, -2085, 165), new THREE.Vector3(0, 0, 0)] } };
/** bilgisayarda ayrıntılı zemin (yamalar, çatlaklar, yağmur halkaları, bordür kabartması) */
export const groundFx = { on: false };
const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); blank.needsUpdate = true;

export const NOISE = `float hsh(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hsh(i), hsh(i+vec2(1,0)), f.x), mix(hsh(i+vec2(0,1)), hsh(i+vec2(1,1)), f.x), f.y); }`;
/** zemin, köprü ve ray yatağının ortak işlevleri: asfalt, ıslaklık, birikinti, yağmur halkası. gZ: noktanın yüzeyi */
export const ZEMIN = `
varying vec3 vWP; uniform float uWet; uniform float uTime; uniform float uRain; uniform vec3 uTas[2];
${NOISE}
${YUZ_GLSL}
uniform float uGeceY; Yuz gZ = Yuz(vec3(0.3), 1.0, vec2(0.0), 0.85, 0.5); float gPz = 1.0; /* parlama payı */ float gYol = 0.0; /* gece lambayla aydınlanan yol payı */
/* asfalt: fotoğraf dokusu üstünde lekeler, onarım yamaları (kenarı ziftli), kılcal çatlaklar */
Yuz asfaltY(vec2 p, vec2 dx, vec2 dy, float px){
  Yuz a = yuzN(0, p, dx, dy, vn(p * 0.23)); a.n *= 0.55; float k = 0.72 + 0.2 * vn(p * 0.11) + 0.12 * vn(p * 0.9), leke = smoothstep(0.6, 0.82, vn(p * 0.31 + 11.0)); k *= 1.0 - 0.18 * leke; a.r -= 0.1 * leke;
#ifdef GROUND_FX
  { vec2 pc = floor(p / vec2(6.0, 3.4)), pf = fract(p / vec2(6.0, 3.4)); float pr = hsh(pc + 3.7);
    if (pr > 0.88 && px < 0.5) { vec2 lo = vec2(0.08 + 0.25 * hsh(pc + 1.3), 0.1 + 0.2 * hsh(pc + 2.1)), hi = vec2(0.6 + 0.3 * hsh(pc + 5.9), 0.62 + 0.3 * hsh(pc + 8.2)); vec2 e = min(pf - lo, hi - pf) * vec2(6.0, 3.4); float d = min(e.x, e.y) + (vn(p * 5.0) - 0.5) * 0.03, f = 1.0 - smoothstep(0.1, 0.5, px), ic = smoothstep(0.0, 0.015 + px, d) * f; bool koyu = hsh(pc + 9.1) > 0.5;
      k *= 1.0 + ic * (koyu ? -0.24 : 0.16); a.r += ic * (koyu ? -0.06 : 0.02); float dikis = (1.0 - smoothstep(0.0, 0.03 + px, abs(d - 0.01))) * f; k *= 1.0 - 0.4 * dikis; a.r -= 0.28 * dikis; } }
  if (px < 0.14) { float cr = abs(vn(p * 0.75 + 4.0) - 0.5) + 0.04 * vn(p * 6.0), c = (1.0 - smoothstep(0.0, 0.008 + px * 0.6, cr - 0.012)) * smoothstep(0.58, 0.66, vn(p * 0.09 + 21.0)) * (1.0 - smoothstep(0.02, 0.14, px)); k *= 1.0 - 0.5 * c; a.ao *= 1.0 - 0.5 * c; }
#endif
  a.c *= k; return a; }
/* birikinti: çukurda (dokunun alçak yerinde) toplanır */
float birikinti(vec2 p, float h){ return uWet < 0.02 ? 0.0 : smoothstep(0.62 - 0.14 * uWet, 0.71 - 0.14 * uWet, vn(p * 0.17 + 2.0) * 0.8 + vn(p * 0.61) * 0.3 + (0.5 - h) * 0.12) * uWet; }
vec2 halka(vec2 p){ vec2 n = vec2(0.0); for (int i = 0; i < 2; i++) { vec2 q = p * (i == 0 ? 3.3 : 5.9) + float(i) * 7.7, c = floor(q); float h = hsh(c + 3.1), t = uTime * (0.9 + 0.6 * h) + h * 17.0, ph = fract(t); if (h > uRain * 1.1) continue; vec2 d = fract(q) - 0.5 - (vec2(hsh(c + 1.7 + floor(t)), hsh(c + 9.2 + floor(t))) - 0.5) * 0.4; float r = length(d), x = r - ph * 0.42; n += d / max(r, 1e-3) * sin(x * 46.0) * smoothstep(0.09, 0.0, abs(x)) * (1.0 - ph); } return n; }
/* ıslanan yüzey koyulaşır ve parlar; su: birikinti payı */
void islat(inout Yuz y, float su, vec2 p, float px){ if (uWet < 0.01) return; y.c *= (1.0 - 0.4 * uWet) * (1.0 - 0.35 * su); y.r = mix(mix(y.r, 0.3 + 0.12 * y.r, uWet * 0.85), 0.03, su); y.n *= (1.0 - 0.3 * uWet) * (1.0 - su); y.ao = mix(y.ao, 1.0, su);
#ifdef GROUND_FX
  if (su > 0.05 && uRain > 0.05 && px < 0.03) y.n += halka(p) * 0.22 * su * (1.0 - smoothstep(0.008, 0.03, px));
#endif
}
`;
/** zemin yüzeyini (gZ) ışık hesabına bağlar: pürüz, kabartma, oyuk gölgesi, ekran yansıması işareti (gIs: 0-1) */
export function zeminBagla(sh: THREE.WebGLProgramParametersWithUniforms) {
  Object.assign(sh.uniforms, yuzU, groundUniforms); sh.uniforms.uGeceY = nightU;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n\n#ifdef USE_INSTANCING\n vWP = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;\n#else\n vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;\n#endif\n');
  sh.fragmentShader = sh.fragmentShader.replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>\n${ZEMIN}\nfloat gIs = 0.0;`)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = clamp(gZ.r, 0.025, 1.0); gOyuk = gZ.ao; gPar = mix(gPz, 1.0, uWet); gYansi = clamp(gIs, 0.0, 1.0) * uWet;')
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize(normal + (viewMatrix * vec4(gZ.n.x, 0.0, -gZ.n.y, 0.0)).xyz);')
    // gece: caddeler lamba ışığıyla ısınır (haritadaki 'yol' aydınlatması): 31 m'de bir öbek, uzakta ortalaması. Arabanın çevresini gerçek lambalar aydınlatır (isik.ts), orada payı azdır
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  if (uGeceY > 0.004 && gYol > 0.004) { vec2 q = vWP.xz / 31.0, qi = floor(q), qf = q - qi - 0.5, qo = fract(sin(vec2(dot(qi, vec2(127.1, 311.7)), dot(qi, vec2(269.5, 183.3)))) * 43758.5453) * 0.44 - 0.22; float qw = length(fwidth(q)), yk = 1.0 - smoothstep(70.0, 170.0, distance(vWP.xz, cameraPosition.xz));
    totalEmissiveRadiance += gZ.c * (0.15 / max(gZ.c.g, 0.12)) * vec3(1.0, 0.62, 0.32) * (uGeceY * gYol * (1.15 - 0.75 * yk) * mix(0.35 + 2.6 * exp(-dot(qf - qo, qf - qo) * 15.0), 0.88, smoothstep(0.3, 0.9, qw))); }`);
}
const FXDEF = () => ({ ...(groundFx.on ? { GROUND_FX: 1 } : {}), ...(yuzFx.hafif ? { HAFIF: 1 } : {}) });
/** köprü asfaltı ve yol çizgileri (roads.ts): zemindekiyle aynı doku ve ıslaklık. mark: çizgi boyası (aşınmış, asfaltın kabartması altından görünür) */
export function roadPatch(m: THREE.MeshStandardMaterial, mark: boolean) {
  m.defines = { ...(m.defines || {}), ...FXDEF() };
  m.onBeforeCompile = (sh) => {
    zeminBagla(sh);
    sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  { vec2 p = vWP.xz, dx = dFdx(p), dy = dFdy(p); float px = max(length(dx), length(dy)); Yuz a = asfaltY(p, dx, dy, px); float su = birikinti(p, a.h);
` + (mark ? `    float worn = smoothstep(0.35, 0.75, vn(p * 1.9) * 0.6 + vn(p * 7.0) * 0.4 + (0.45 - a.h) * 0.5 * (1.0 - smoothstep(0.01, 0.05, px))); Yuz b = a; b.c = diffuseColor.rgb * (0.94 + 0.1 * vn(p * 0.7)); b.r = 0.58; b.n *= 0.55; gZ = yzKar(b, a, worn * 0.34); islat(gZ, su * 0.7, p, px); gIs = mix(0.45, 1.0, su); }`
      : `    islat(a, su, p, px); gZ = a; gIs = mix(0.62, 1.0, su); }`) + '\n  gYol = 1.0; diffuseColor.rgb = gZ.c;');
  };
  m.customProgramCacheKey = () => 'yol-p2' + (mark ? 'm' : '') + (groundFx.on ? 'fx' : '') + (yuzFx.hafif ? 'h' : '');
}

function compile(sh: THREE.WebGLProgramParametersWithUniforms) {
  zeminBagla(sh);
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 kw;\nvarying vec3 vKw;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvKw = kw;');
  // doku renk değil maske: R = asfalta uzaklık, G = kaldırım, B = yaya taşı (1) ya da park yolu (0,72)
  sh.fragmentShader = sh.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>').replace('uniform float roughness;', 'varying vec3 vKw;\nuniform float roughness;')
    .replace('#include <map_fragment>', '')
    .replace('#include <color_fragment>', `#include <color_fragment>
  vec4 rm = texture2D(map, vMapUv); vec2 p = vWP.xz, dx = dFdx(p), dy = dFdy(p); float px = max(length(dx), length(dy));
  // kenar keskinliği doku örnekleme sıklığına göre: yakında keskin, uzakta yumuşak; böylece kenar tırtıklanmaz
  float tpp = length(fwidth(vMapUv)) * float(textureSize(map, 0).x), es = clamp(tpp * 0.6, 0.12, 0.5);
  float sw = smoothstep(0.5 - es, 0.5 + es, rm.g), pv = smoothstep(0.36 - es * 0.72, 0.36 + es * 0.72, rm.b), pat = 1.0 - smoothstep(0.78, 0.9, rm.b);
  // asfalt: kırmızı kanal yol kenarına uzaklığı taşır (0,5 = kenar). dA = metre cinsinden işaretli uzaklık (içeride artı)
  float texm = 320.0 / float(textureSize(map, 0).x), dA = (rm.r - 0.5) * (texm < 1.0 ? 3.008 : 1.128) * texm, eA = max(px * 0.9, texm * 0.1), as = smoothstep(-eA, eA, dA);
  float wB = (1.0 - pv) * (1.0 - sw) * (1.0 - as), wP = pv * (1.0 - sw) * (1.0 - as), wS = sw * (1.0 - as);
  Yuz y = Yuz(vec3(0.0), 1.0, vec2(0.0), 0.85, 0.5); float kPark = vKw.x, kPlaza = vKw.y;
  // ---- toprak, avlu betonu, çim, meydan plakası ----
  if (wB > 0.003) {
    Yuz b;
    if (kPlaza < 0.99) {
      float n1 = vn(p * 0.06 + 9.0) * 0.7 + vn(p * 0.33) * 0.3, ot = smoothstep(0.5, 0.67, vn(p * 0.045) * 0.75 + vn(p * 0.21) * 0.35);
      b = yuz(7, p, dx, dy); b.c *= vec3(0.60, 0.572, 0.53) * (0.86 + 0.22 * vn(p * 0.17) + 0.1 * vn(p * 1.9));
      if (kPark < 0.99) { Yuz t = yuzN(5, p, dx, dy, vn(p * 0.31)); t.c = mix(vec3(yzL(t.c)), t.c, 0.7) * vec3(1.62, 1.56, 1.5); b = yzKar(b, t, smoothstep(0.4, 0.56, n1 + (t.h - 0.5) * 0.3)); }
      float kg = max(kPark, ot * 0.82); if (kg > 0.05) { Yuz g = yuzN(4, p, dx, dy, vn(p * 0.19 + 3.0)); g.c *= mix(vec3(0.82, 0.95, 0.8), vec3(1.42, 1.26, 1.05), vn(p * 0.07) * 0.6 + vn(p * 0.6) * 0.4); b = yzKar(b, g, smoothstep(0.3, 0.7, kg + (g.h - b.h) * 0.35)); }
    } else b = yzDuz(3);
    if (kPlaza > 0.01) { Yuz q = yuz(3, p, dx, dy); q.c *= 0.70 + 0.2 * vn(p * 0.13) + 0.08 * vn(p * 1.1); q.c *= 1.0 - 0.14 * smoothstep(0.55, 0.8, vn(p * 0.37 + 5.0)); b = yzKar(b, q, smoothstep(0.35, 0.65, kPlaza)); }
    b.c *= mix(vec3(1.0), diffuseColor.rgb * vec3(3.2, 3.85, 4.5), vKw.z * 0.6); gPz = mix(1.0, mix(0.32, 0.8, kPlaza), wB);
    // kıyı: suya inen kaya dolgu, ıslak dip, kıyıya vuran köpük
    float shore = 1.0 - smoothstep(0.5, 0.82, vWP.y);
    if (shore > 0.0) { Yuz r = yuzN(13, p, dx, dy, vn(p * 0.27)); float kuru = smoothstep(0.05, 0.45, vWP.y); r.c *= mix(0.5, 1.0, kuru); r.r *= mix(0.35, 1.0, kuru); r.n *= 1.3;
      float wave = 0.07 * sin(uTime * 1.2 + (p.x + p.y) * 0.3) + 0.04 * sin(uTime * 2.1 + p.x * 0.7), foam = smoothstep(-0.22, 0.0, vWP.y - wave) * (1.0 - smoothstep(0.02, 0.2, vWP.y - wave)) * (0.55 + 0.4 * vn(p * 2.5 + uTime * 0.4)); r.c = mix(r.c, vec3(0.8, 0.84, 0.86), foam); r.r = mix(r.r, 0.6, foam); b = yzKar(b, r, shore); }
    y.c += b.c * wB; y.ao += (b.ao - 1.0) * wB; y.n += b.n * wB; y.r += (b.r - 0.85) * wB; y.h += (b.h - 0.5) * wB;
  }
  // ---- yaya yolu: arnavut kaldırımı ----
  if (wP > 0.003) { Yuz b = yuz(2, p, dx, dy); b.c *= vec3(1.18, 1.12, 1.04) * (0.84 + 0.24 * vn(p * 0.21) + 0.12 * vn(p * 1.3));
    if (pat > 0.01) { Yuz t = yuz(1, p, dx, dy); t.c = mix(vec3(yzL(t.c)), t.c, 0.5) * vec3(1.42, 1.32, 1.12) * (0.86 + 0.2 * vn(p * 0.4) + 0.12 * vn(p * 2.1)); b = yzKar(b, t, pat); } /* park yolu: açık renk taş, kumlu */ y.c += b.c * wP; y.ao += (b.ao - 1.0) * wP; y.n += b.n * wP; y.r += (b.r - 0.85) * wP; y.h += (b.h - 0.5) * wP; }
  // ---- kaldırım: kilit parke; bölüm bölüm kırmızımsı ----
  if (wS > 0.003) { Yuz b = yuz(1, p, dx, dy); b.c *= vec3(0.98, 0.965, 0.94) * (0.84 + 0.2 * vn(p * 0.6) + 0.14 * vn(p * 0.09)); b.c = mix(b.c, b.c * vec3(1.2, 0.84, 0.75), smoothstep(0.66, 0.7, vn(p * 0.045 + 31.0)) * 0.6); b.c *= 1.0 - 0.2 * smoothstep(0.58, 0.8, vn(p * 0.43 + 17.0)); y.c += b.c * wS; y.ao += (b.ao - 1.0) * wS; y.n += b.n * wS; y.r += (b.r - 0.85) * wS; y.h += (b.h - 0.5) * wS; }
  if (as > 0.003) { Yuz b = asfaltY(p, dx, dy, px); { float tz = 0.0; for (int i = 0; i < 2; i++) tz = max(tz, uTas[i].z > 1.0 ? 1.0 - smoothstep(uTas[i].z - 30.0, uTas[i].z, distance(vWP.xz, uTas[i].xy)) : 0.0); if (tz > 0.01) { Yuz t2 = yuz(2, p, dx, dy); t2.c *= vec3(0.80, 0.78, 0.76) * (0.86 + 0.22 * vn(p * 0.23)); b = yzKar(b, t2, tz); } } y.c += b.c * as; y.ao += (b.ao - 1.0) * as; y.n += b.n * as; y.r += (b.r - 0.85) * as; y.h += (b.h - 0.5) * as; }
  float nearC = (1.0 - smoothstep(0.07, 0.26, px)) * (1.0 - pv);
  if (texm < 1.0 && nearC > 0.003 && abs(dA) < 1.2) {
    // bordür: asfaltın hemen dışında taş şerit; yola bakan yüzü ışığı ayrı alır, dibinde gölge ve kir tutan oluk
    float curb = smoothstep(-0.19 - eA, -0.19 + eA, dA) * (1.0 - smoothstep(-0.005 - eA, -0.005 + eA, dA)), yuzu = smoothstep(-0.05 - eA, -0.03 + eA, dA) * (1.0 - smoothstep(0.0 - eA, 0.012 + eA, dA));
    if (curb + yuzu > 0.003) { vec2 tx = 1.5 / vec2(textureSize(map, 0)), gd = vec2(texture2D(map, vMapUv + vec2(tx.x, 0.0)).r - texture2D(map, vMapUv - vec2(tx.x, 0.0)).r, texture2D(map, vMapUv + vec2(0.0, tx.y)).r - texture2D(map, vMapUv - vec2(0.0, tx.y)).r); gd /= max(length(gd), 1e-4); float al = abs(fract(dot(p, vec2(-gd.y, gd.x)) / 0.9) - 0.5) * 0.9;
      Yuz k = yuz(7, p * 1.6, dx * 1.6, dy * 1.6); k.c *= vec3(0.86, 0.84, 0.8) * (0.86 + 0.2 * vn(p * 2.3)) * (1.0 - 0.45 * smoothstep(0.437 - px, 0.448, al)); k.n = k.n * 0.8 + vec2(gd.x, -gd.y) * (1.9 * yuzu); y = yzKar(y, k, max(curb, yuzu) * nearC); y.c *= 1.0 - 0.45 * yuzu * nearC; y.ao *= 1.0 - 0.4 * yuzu * nearC; }
    float oluk = smoothstep(0.0, 0.05, dA) * (1.0 - smoothstep(0.08, 0.5, dA)) * nearC; y.c *= 1.0 - 0.3 * oluk * (0.5 + 0.7 * vn(p * 1.7)); y.ao *= 1.0 - 0.3 * oluk * (1.0 - smoothstep(0.03, 0.22, dA));
  }
  if (texm < 1.0 && px < 0.25) { // rögar kapakları: yolun içinde, yer yer
    vec2 mc = floor(p / 19.0), ctr = (mc + 0.2 + 0.6 * vec2(hsh(mc + 2.3), hsh(mc + 7.1))) * 19.0, md = p - ctr; float d = length(md);
    if (d < 0.42 && hsh(mc + 4.4) < 0.5 && texture2D(map, vMapUv + (ctr - p) / 320.0).r > 0.94) { float a = hsh(mc + 6.6) * 6.28, ca = cos(a), sa = sin(a); mat2 R = mat2(ca, -sa, sa, ca); vec4 kc = uYz < 0.5 ? vec4(uYm[16].rgb, 1.0) : textureGrad(tYr, vec3(R * md / 1.15 + vec2(0.495, 0.5), 16.0), R * dx / 1.15, R * dy / 1.15), kn = uYz < 0.5 ? vec4(0.5, 0.5, 0.55, 0.5) : textureGrad(tYn, vec3(R * md / 1.15 + vec2(0.495, 0.5), 16.0), R * dx / 1.15, R * dy / 1.15);
      vec2 nn = kn.rg * 2.0 - 1.0; nn = vec2(nn.x, -nn.y) * R; Yuz k = Yuz(kc.rgb * 0.9, kc.a, vec2(nn.x, -nn.y), kn.b, kn.a); float ic = 1.0 - smoothstep(0.352, 0.36 + px, d); y = yzKar(y, k, ic); y.c *= 1.0 - 0.45 * smoothstep(0.34, 0.36, d) * (1.0 - smoothstep(0.36, 0.4 + px, d)); }
  }
  float su = birikinti(p, y.h) * max(as, max(sw, pv)); islat(y, su, p, px); y.c *= 1.0 - 0.06 * uWet * (1.0 - as);
  gIs = mix(mix(0.14, 0.62, max(as, sw)), 1.0, su); y.n *= 1.0 - 0.4 * smoothstep(0.05, 0.3, px); gZ = y;
  gYol = max(as, 0.7 * max(sw, pv)); diffuseColor.rgb = y.c;`);
}

/** karo malzemesi: hepsi aynı programı paylaşır, yalnız yol maskesi dokusu farklıdır */
function tileMaterial(mask: THREE.Texture | null) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, map: mask || blank, roughness: 0.85, metalness: 0 });
  m.defines = { ...(m.defines || {}), ...FXDEF() };
  m.onBeforeCompile = compile; m.customProgramCacheKey = () => 'zemin-p3' + (groundFx.on ? 'fx' : '') + (yuzFx.hafif ? 'h' : '');
  return m;
}

export type MaskPainter = (x0: number, z0: number, size: number, res: number) => THREE.Texture;

interface Tile { mesh: THREE.Mesh; lod: number; mask: THREE.Texture | null; res: number; x0: number; z0: number }

export class GroundView {
  readonly group = new THREE.Group();
  private tiles = new Map<string, Tile>();
  /** yol maskesi çizici (roadpaint.ts); çözünürlük: arabaya maskNear metreden yakın karolarda res[0], ötekilerde res[1] piksel */
  painter: MaskPainter | null = null; res: [number, number] = [1024, 192]; maskNear = 230;
  constructor(private G: Ground) { this.group.name = 'ground'; }
  private build(ti: number, tj: number, lod: number, res: number): Tile {
    const G = this.G, g = G.g, st = lod === 0 ? g.step : g.step * 4;
    const n = Math.round(TILE / st) + 1;
    const x0 = g.x0 + ti * TILE, z0 = g.z0 + tj * TILE;
    const pos: number[] = [], col: number[] = [], uv: number[] = [], kw: number[] = [], idx: number[] = [];
    const c = new THREE.Color();
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = x0 + i * st, z = z0 + j * st, y = G.H(x, z);
      pos.push(x, y, z); uv.push(i / (n - 1), j / (n - 1));
      const k = G.kindAt(x, z); c.copy(COLS[k] ?? COLS[0]);
      if (k === KIND_WATER) c.multiplyScalar(0.8);
      col.push(c.r, c.g, c.b); kw.push(k === KIND_PARK ? 1 : 0, k === KIND_PLAZA ? 1 : 0, k === KIND_WATER ? 1 : 0);
    }
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    // etek
    const ring: number[] = [];
    for (let i = 0; i < n; i++) ring.push(i);
    for (let j = 1; j < n; j++) ring.push(j * n + n - 1);
    for (let i = n - 2; i >= 0; i--) ring.push((n - 1) * n + i);
    for (let j = n - 2; j >= 0; j--) ring.push(j * n);
    const base = pos.length / 3;
    for (const r of ring) { pos.push(pos[r * 3], pos[r * 3 + 1] - 8, pos[r * 3 + 2]); col.push(col[r * 3], col[r * 3 + 1], col[r * 3 + 2]); uv.push(uv[r * 2], uv[r * 2 + 1]); kw.push(kw[r * 3], kw[r * 3 + 1], kw[r * 3 + 2]); }
    for (let k = 0; k < ring.length - 1; k++) { const a = ring[k], b = ring[k + 1], a2 = base + k, b2 = base + k + 1; idx.push(a, b, a2, b, b2, a2, a, a2, b, b, a2, b2); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('kw', new THREE.Float32BufferAttribute(kw, 3));
    // normaller yükseklik haritasından: komşu karoların ortak kenarında aynı çıkar (karo karo hesaplanınca ek yerinde ışık çizgisi kalıyordu); etek de üst kenarın normalini kullanır
    { const N = new Float32Array(pos.length); let o = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++, o += 3) { const x = x0 + i * st, z = z0 + j * st, a = G.H(x - st, z) - G.H(x + st, z), b = G.H(x, z - st) - G.H(x, z + st), l = 1 / Math.hypot(a, 2 * st, b); N[o] = a * l; N[o + 1] = 2 * st * l; N[o + 2] = b * l; }
      for (const r of ring) { N[o++] = N[r * 3]; N[o++] = N[r * 3 + 1]; N[o++] = N[r * 3 + 2]; } geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); }
    geo.setIndex(idx); geo.computeBoundingSphere();
    const mask = this.painter ? this.painter(x0, z0, TILE, res) : null;
    const m = new THREE.Mesh(geo, tileMaterial(mask)); m.receiveShadow = true; m.matrixAutoUpdate = false; m.name = `ground_${ti}_${tj}_${lod}`;
    return { mesh: m, lod, mask, res, x0, z0 };
  }
  private freeMask(t: Tile) { if (t.mask) { const cv = t.mask.image as HTMLCanvasElement; t.mask.dispose(); if (cv && 'width' in cv) cv.width = cv.height = 0; t.mask = null; } }
  private drop(t: Tile) { this.group.remove(t.mesh); t.mesh.geometry.dispose(); (t.mesh.material as THREE.Material).dispose(); this.freeMask(t); }
  /** karoları kamera konumuna göre güncelle (kare başına en fazla birkaç tane) */
  update(px: number, pz: number, near: number, far: number, budget = 4) {
    const g = this.G.g, ntx = Math.ceil(((g.nx - 1) * g.step) / TILE), ntz = Math.ceil(((g.nz - 1) * g.step) / TILE);
    const want = new Map<string, [number, number]>();
    for (let tj = 0; tj < ntz; tj++) for (let ti = 0; ti < ntx; ti++) {
      const cx = g.x0 + (ti + 0.5) * TILE, cz = g.z0 + (tj + 0.5) * TILE;
      const d = Math.max(0, Math.hypot(cx - px, cz - pz) - TILE * 0.71);
      if (d < far) want.set(`${ti},${tj}`, [d < near ? 0 : 1, d]);
    }
    for (const [k, t] of this.tiles) if (!want.has(k)) { this.drop(t); this.tiles.delete(k); }
    // önce yakınlar
    const todo = [...want].filter(([k, l]) => this.tiles.get(k)?.lod !== l[0]).sort((a, b) => a[1][1] - b[1][1]);
    for (const [k, [lod, d]] of todo.slice(0, budget)) {
      const [ti, tj] = k.split(',').map(Number);
      const old = this.tiles.get(k); if (old) this.drop(old);
      const t = this.build(ti, tj, lod, d < this.maskNear ? this.res[0] : this.res[1]); this.group.add(t.mesh); this.tiles.set(k, t);
    }
    // yol maskesi keskinliği: yaklaşınca yükselt, iyice uzaklaşınca düşür (kare başına en fazla iki karo)
    let repaint = 0;
    if (this.painter) for (const [k, [, d]] of [...want].sort((a, b) => a[1][1] - b[1][1])) {
      const t = this.tiles.get(k); if (!t) continue;
      const need = d < this.maskNear ? this.res[0] : d > this.maskNear + 120 ? this.res[1] : t.res;
      if (need === t.res) continue;
      this.freeMask(t); t.mask = this.painter(t.x0, t.z0, TILE, need); t.res = need;
      const m = t.mesh.material as THREE.MeshStandardMaterial; m.map = t.mask; m.needsUpdate = false;
      if (++repaint >= Math.max(1, budget >> 1)) break;
    }
    return todo.length + repaint;
  }
}
