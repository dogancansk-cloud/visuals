// Tek parça zemin: arazi, yol yatakları, park ve meydanlar aynı yükseklik ızgarasından gelir.
// Araba, binalar, ağaçlar ve yollar hep aynı H(x, z) fonksiyonunu kullanır; bu yüzden hiçbir şey havada kalmaz ya da gömülmez.
// Yol yüzeyi ayrı şeritler değildir: asfalt, kaldırım ve yaya taşı her zemin karosunun dokusuna çizilir (roadpaint.ts),
// zemin gölgelendiricisi de o dokuya göre boyar. Kavşaklar kendiliğinden birleşir; üst üste binme, boşluk ya da titreme olmaz.
import * as THREE from 'three';
import { skyU } from '../env';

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
export const groundUniforms = { uWet: { value: 0 }, uTime: { value: 0 } };
/** bilgisayarda ayrıntılı zemin: asfalt dokusu (taneler, yamalar, çatlaklar), ıslakken gökyüzünü yansıtan su birikintileri */
export const groundFx = { on: false };
const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); blank.needsUpdate = true;

export const NOISE = `float hsh(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hsh(i), hsh(i+vec2(1,0)), f.x), mix(hsh(i+vec2(0,1)), hsh(i+vec2(1,1)), f.x), f.y); }`;
/** asfalt rengi (vWP, px hazır olmalı): taneler, lekeler, onarım yamaları, kılcal çatlaklar */
export const ASPHALT = `    vec3 asph = vec3(0.1, 0.101, 0.105) * (0.84 + 0.2 * vn(vWP.xz * 0.11) + 0.12 * vn(vWP.xz * 0.9));
    asph *= 1.0 - 0.16 * smoothstep(0.6, 0.82, vn(vWP.xz * 0.31 + 11.0));                                   // yağ ve aşınma lekeleri
    { vec2 pc = floor(vWP.xz / vec2(6.0, 3.4)), pf = fract(vWP.xz / vec2(6.0, 3.4)); float pr = hsh(pc + 3.7);     // onarım yamaları: kenarları belirgin, tonu farklı dikdörtgenler
      vec2 lo = vec2(0.08 + 0.25 * hsh(pc + 1.3), 0.1 + 0.2 * hsh(pc + 2.1)), hi = vec2(0.6 + 0.3 * hsh(pc + 5.9), 0.62 + 0.3 * hsh(pc + 8.2));
      float inP = step(0.9, pr) * step(lo.x, pf.x) * step(pf.x, hi.x) * step(lo.y, pf.y) * step(pf.y, hi.y) * (1.0 - smoothstep(0.1, 0.5, px));
      asph *= 1.0 + inP * (hsh(pc + 9.1) > 0.5 ? -0.2 : 0.14); }
    { float cr = abs(vn(vWP.xz * 0.75 + 4.0) - 0.5) + 0.04 * vn(vWP.xz * 6.0);                              // kılcal çatlaklar
      asph *= 1.0 - 0.32 * (1.0 - smoothstep(0.0, 0.008 + px * 0.6, cr - 0.012)) * smoothstep(0.6, 0.68, vn(vWP.xz * 0.09 + 21.0)) * (1.0 - smoothstep(0.02, 0.14, px)); }
    asph *= 1.0 + (hsh(floor(vWP.xz * 85.0)) - 0.5) * 0.5 * (1.0 - smoothstep(0.004, 0.028, px)) + (hsh(floor(vWP.xz * 27.0) + 5.1) - 0.5) * 0.22 * (1.0 - smoothstep(0.012, 0.08, px)); // mıcır taneleri
`;
/** yatık bakışta parlama ve ıslakken gökyüzü yansıması (gSpec hazır olmalı) */
export const REFLECT = `  { vec3 Vv = normalize(vViewPosition); float fr = pow(1.0 - max(dot(normal, Vv), 0.0), 5.0), F = 0.04 + 0.96 * fr;
    vec3 Rw = inverseTransformDirection(reflect(-Vv, normal), viewMatrix); Rw.y = abs(Rw.y);
    float tR = pow(1.0 - clamp(Rw.y, 0.0, 1.0), 3.4), muR = max(dot(Rw, uSunDir), 0.0);
    vec3 skyR = mix(uZen, uHor, tR) + uGlow * (pow(muR, 5.0) * 0.16 + pow(muR, 40.0) * 0.5) * (0.35 + 0.65 * tR);
    outgoingLight = mix(outgoingLight, skyR, F * gSpec) + uSunCol * uSunAmt * pow(muR, mix(60.0, 600.0, gSpec)) * mix(0.6, 5.0, gSpec) * F * gSpec; }
`;
export const SKYU = ['uZen', 'uHor', 'uGlow', 'uSunCol', 'uSunDir', 'uSunAmt'] as const, SKYDECL = 'uniform vec3 uZen; uniform vec3 uHor; uniform vec3 uGlow; uniform vec3 uSunCol; uniform vec3 uSunDir; uniform float uSunAmt; float gSpec = 0.0;';
/** ıslak yüzey işareti: saydamlık kanalına 1'in üstünde yazılır; kamera efektleri (post.ts) buraya arabaların, lambaların, binaların yansımasını çizer */
export const WETMARK = '#include <opaque_fragment>\n gl_FragColor.a = 1.0 + max(0.0, gSpec - 0.24) * 1.3 * uWet;';
/** köprü asfaltı ve yol çizgileri (roads.ts): zemindekiyle aynı doku ve ıslaklık. mark: çizgi boyası (aşınmış) */
export function roadPatch(m: THREE.MeshLambertMaterial, mark: boolean) {
  if (!groundFx.on) return;
  m.defines = { ...(m.defines || {}), GROUND_FX: 1 };
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWet = groundUniforms.uWet; for (const k of SKYU) sh.uniforms[k] = skyU[k];
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uWet; ${SKYDECL}\n${NOISE}`)
      .replace('#include <color_fragment>', mark ? `#include <color_fragment>
        { float px = length(fwidth(vWP.xz)); float worn = smoothstep(0.35, 0.75, vn(vWP.xz * 1.9) * 0.6 + vn(vWP.xz * 7.0) * 0.4); diffuseColor.rgb *= mix(1.0, 0.72, worn * (1.0 - smoothstep(0.02, 0.2, px))) * (1.0 - 0.25 * uWet); gSpec = 0.12 + uWet * 0.5; }`
        : `#include <color_fragment>\n { float px = length(fwidth(vWP.xz));\n${ASPHALT}\n asph *= 1.0 - uWet * 0.3; float pud = smoothstep(0.5, 0.64, vn(vWP.xz * 0.17 + 2.0) * 0.8 + vn(vWP.xz * 0.61) * 0.3) * uWet; gSpec = mix(0.22 + uWet * 0.5, 1.0, pud); diffuseColor.rgb = asph * (1.0 - 0.3 * pud); }`)
      .replace('#include <envmap_fragment>', `${REFLECT}\n#include <envmap_fragment>`).replace('#include <opaque_fragment>', WETMARK);
  };
  m.customProgramCacheKey = () => 'roadfx-v1' + (mark ? 'm' : '');
}

function compile(sh: THREE.WebGLProgramParametersWithUniforms) {
  sh.uniforms.uWet = groundUniforms.uWet; sh.uniforms.uTime = groundUniforms.uTime;
  for (const k of ['uZen', 'uHor', 'uGlow', 'uSunCol', 'uSunDir', 'uSunAmt'] as const) sh.uniforms[k] = skyU[k];
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;\nattribute vec3 kw;\nvarying vec3 vKw;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vKw = kw;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWP; varying vec3 vKw; uniform float uWet; uniform float uTime;
uniform vec3 uZen; uniform vec3 uHor; uniform vec3 uGlow; uniform vec3 uSunCol; uniform vec3 uSunDir; uniform float uSunAmt; float gSpec = 0.0;
float hsh(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hsh(i), hsh(i+vec2(1,0)), f.x), mix(hsh(i+vec2(0,1)), hsh(i+vec2(1,1)), f.x), f.y); }`)
    // doku renk değil maske: R = asfalt, G = kaldırım, B = yaya taşı
    .replace('#include <map_fragment>', '')
    .replace('#include <color_fragment>', `#include <color_fragment>
  vec4 rm = texture2D(map, vMapUv);
  float px = length(fwidth(vWP.xz));                                  // piksel başına metre
  float near = 1.0 - smoothstep(0.03, 0.14, px);                       // ince ayrıntılar yalnız yakında
  float kPark = vKw.x, kPlaza = vKw.y;
  // toprak / avlu: benekli zemin, yer yer kuru ot öbekleri, yakında çakıl
  vec3 soil = diffuseColor.rgb * (0.88 + 0.14 * vn(vWP.xz * 0.35) + 0.07 * vn(vWP.xz * 2.1));
  float tuft = smoothstep(0.5, 0.68, vn(vWP.xz * 0.045) * 0.75 + vn(vWP.xz * 0.21) * 0.35);
  soil = mix(soil, vec3(0.2, 0.25, 0.09) * (0.75 + 0.5 * vn(vWP.xz * 1.6)), tuft * 0.7);
  soil *= mix(1.0, 0.9 + 0.2 * hsh(floor(vWP.xz * 7.0)), near);
  // park: iki tonlu çim, yakında ot dokusu
  vec3 grass = mix(vec3(0.078, 0.128, 0.046), vec3(0.15, 0.198, 0.076), vn(vWP.xz * 0.07) * 0.6 + vn(vWP.xz * 0.6) * 0.4);
  grass *= mix(1.0, 0.84 + 0.32 * hsh(floor(vWP.xz * 11.0)), near);
  // meydan: taş plakalar
  vec2 sl = vWP.xz / 1.4, sg = abs(fract(sl) - 0.5);
  vec3 slab = vec3(0.34, 0.31, 0.27) * (0.9 + 0.16 * hsh(floor(sl))) * mix(1.0, 0.82 + 0.18 * (1.0 - smoothstep(0.455, 0.49, max(sg.x, sg.y))), 1.0 - smoothstep(0.05, 0.3, px));
  vec3 base = mix(mix(soil, grass, kPark), slab, kPlaza);
  // kıyı: suya inen taş dolgu, ıslak dip, kıyıya vuran köpük
  float shore = 1.0 - smoothstep(0.5, 0.82, vWP.y);
  if (shore > 0.0) {
    vec2 rk = vWP.xz * 0.75; float cell = hsh(floor(rk) + floor(vWP.y * 1.5));
    vec3 rock = vec3(0.2, 0.195, 0.185) * (0.6 + 0.7 * cell) * (0.8 + 0.3 * vn(vWP.xz * 3.0));
    vec2 rg = abs(fract(rk) - 0.5); rock *= mix(1.0, 0.55 + 0.45 * (1.0 - smoothstep(0.38, 0.5, max(rg.x, rg.y))), 1.0 - smoothstep(0.05, 0.4, px));
    rock *= mix(0.55, 1.0, smoothstep(0.05, 0.4, vWP.y));
    float wave = 0.07 * sin(uTime * 1.2 + (vWP.x + vWP.z) * 0.3) + 0.04 * sin(uTime * 2.1 + vWP.x * 0.7);
    float foam = smoothstep(-0.22, 0.0, vWP.y - wave) * (1.0 - smoothstep(0.02, 0.2, vWP.y - wave));
    rock = mix(rock, vec3(0.8, 0.84, 0.86), foam * (0.55 + 0.4 * vn(vWP.xz * 2.5 + uTime * 0.4)));
    base = mix(base, rock, shore);
  }
  // kenar keskinliği doku örnekleme sıklığına göre: yakında keskin, uzakta (doku küçülürken) yumuşak; böylece kenar tırtıklanmaz
  float tpp = length(fwidth(vMapUv)) * float(textureSize(map, 0).x);
  float es = clamp(tpp * 0.6, 0.12, 0.5);
  float sw = smoothstep(0.5 - es, 0.5 + es, rm.g), pv = smoothstep(0.5 - es, 0.5 + es, rm.b);
  // asfalt: kırmızı kanal yol kenarına uzaklığı taşır (0,5 = kenar). dA = metre cinsinden işaretli uzaklık (içeride artı)
  float texm = 320.0 / float(textureSize(map, 0).x);
  float dA = (rm.r - 0.5) * (texm < 1.0 ? 3.008 : 1.128) * texm, eA = max(px * 0.9, texm * 0.1);
  float as = smoothstep(-eA, eA, dA);
  // kaldırım: kilit parke taşı (şaşırtmalı sıra); taş taş ton farkı, yer yer kırmızımsı bölümler, daha uzaktan büyük derzler
  vec2 pq = vWP.xz / vec2(0.2, 0.1); pq.x += 0.5 * floor(pq.y); vec2 pf = abs(fract(pq) - 0.5);
  float fineP = 1.0 - smoothstep(0.012, 0.05, px);
  vec2 tg = abs(fract(vWP.xz / 0.6) - 0.5);
  float joint = (1.0 - smoothstep(0.44, 0.49, max(tg.x, tg.y)));
  vec3 walk = vec3(0.37, 0.352, 0.325) * (0.88 + 0.14 * vn(vWP.xz * 0.6) + 0.1 * vn(vWP.xz * 0.09));
  walk *= mix(1.0, (0.86 + 0.24 * hsh(floor(pq))) * (0.78 + 0.22 * (1.0 - smoothstep(0.40, 0.48, max(pf.x, pf.y)))), fineP);
  walk = mix(walk, walk * vec3(1.16, 0.84, 0.76), smoothstep(0.66, 0.7, vn(vWP.xz * 0.045 + 31.0)) * 0.55);
  walk *= mix(1.0, 0.9 + 0.1 * joint, (1.0 - smoothstep(0.03, 0.12, px)) * (1.0 - fineP));
  // yaya yolu: arnavut kaldırımı tonu
  vec2 cb = abs(fract(vec2(vWP.x + floor(vWP.z / 0.22) * 0.11, vWP.z) / vec2(0.22)) - 0.5);
  vec3 pave = vec3(0.30, 0.265, 0.23) * (0.88 + 0.2 * vn(vWP.xz * 1.3)) * mix(1.0, 0.8 + 0.2 * (1.0 - smoothstep(0.38, 0.48, max(cb.x, cb.y))), 1.0 - smoothstep(0.015, 0.06, px));
  // asfalt: nötr koyu gri, hafif lekeler ve ince pürüz
  #ifdef GROUND_FX
${ASPHALT}  #else
    vec3 asph = vec3(0.082, 0.09, 0.108) * (0.86 + 0.22 * vn(vWP.xz * 0.11) + 0.1 * vn(vWP.xz * 3.0) * (1.0 - smoothstep(0.02, 0.2, px)));
  #endif
  asph *= 1.0 - uWet * 0.3;
  vec3 gc = mix(base, pave, pv);
  gc = mix(gc, walk, sw * (1.0 - pv * 0.0));
  gc = mix(gc, asph, as);
  if (texm < 1.0) {
    // bordür: asfaltın hemen dışında açık beton şerit, dibinde koyu gölge çizgisi; içeride kir tutan su oluğu
    float nearC = (1.0 - smoothstep(0.07, 0.22, px)) * (1.0 - pv);
    float curb = smoothstep(-0.2 - eA, -0.2 + eA, dA) * (1.0 - smoothstep(-0.045 - eA, -0.045 + eA, dA));
    float cface = smoothstep(-0.045 - eA, -0.045 + eA, dA) * (1.0 - smoothstep(0.012 - eA, 0.012 + eA, dA));
    gc = mix(gc, vec3(0.40, 0.39, 0.365) * (0.88 + 0.16 * vn(vWP.xz * 2.3)) * (1.0 - 0.1 * uWet), curb * nearC);
    gc = mix(gc, vec3(0.045, 0.045, 0.048), cface * nearC * 0.8);
    gc *= 1.0 - 0.24 * smoothstep(0.0, 0.06, dA) * (1.0 - smoothstep(0.08, 0.45, dA)) * nearC * (0.5 + 0.7 * vn(vWP.xz * 1.7));
    // rögar kapakları: yolun içinde, yer yer
    vec2 mc = floor(vWP.xz / 19.0), ctr = (mc + 0.2 + 0.6 * vec2(hsh(mc + 2.3), hsh(mc + 7.1))) * 19.0; float md = length(vWP.xz - ctr);
    if (md < 0.5 && hsh(mc + 4.4) < 0.5 && px < 0.3 && texture2D(map, vMapUv + (ctr - vWP.xz) / 320.0).r > 0.94) {
      float fm = 1.0 - smoothstep(0.02, 0.12, px);
      vec3 iron = vec3(0.065, 0.062, 0.06) * (0.85 + 0.4 * step(0.5, fract(md * 14.0)) * fm) * (0.8 + 0.3 * step(0.0, sin(atan(vWP.z - ctr.y, vWP.x - ctr.x) * 12.0)) * fm);
      gc = mix(gc, mix(iron, vec3(0.2, 0.2, 0.2), smoothstep(0.3, 0.31, md) * (1.0 - smoothstep(0.34, 0.36, md))), 1.0 - smoothstep(0.36, 0.36 + px * 1.5, md));
    }
  }
  #ifdef GROUND_FX
    // parlaklık: kuru asfalt yatık bakışta hafifçe parlar; ıslanınca film gibi, çukurlarda su birikintisi olarak gökyüzünü yansıtır
    float pud = smoothstep(0.62 - 0.14 * uWet, 0.74 - 0.14 * uWet, vn(vWP.xz * 0.17 + 2.0) * 0.8 + vn(vWP.xz * 0.61) * 0.3) * uWet;
    gSpec = mix(mix(0.05, 0.22, as) + uWet * mix(0.25, 0.5, max(as, sw)), 1.0, pud * max(as, max(sw, pv)));
    gc *= 1.0 - 0.3 * pud - 0.12 * uWet * (1.0 - as);
  #endif
  diffuseColor.rgb = gc;`)
    .replace('#include <envmap_fragment>', `#ifdef GROUND_FX
${REFLECT}  #endif
  #include <envmap_fragment>`)
    .replace('#include <opaque_fragment>', groundFx.on ? WETMARK : '#include <opaque_fragment>');
}

/** karo malzemesi: hepsi aynı programı paylaşır, yalnız yol maskesi dokusu farklıdır */
function tileMaterial(mask: THREE.Texture | null) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, map: mask || blank });
  if (groundFx.on) m.defines = { GROUND_FX: 1 };
  m.onBeforeCompile = compile; m.customProgramCacheKey = () => 'ground-v6' + (groundFx.on ? 'fx' : '');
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
    const nTop = idx.length;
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
    // normaller yalnız üst yüzeyden: etek katılınca kenardaki normaller birbirini götürüp sıfıra iniyor, ışık hesabı bozuk (NaN) nokta veriyordu
    geo.setIndex(idx.slice(0, nTop)); geo.computeVertexNormals(); { const N = geo.attributes.normal; ring.forEach((r, k) => N.setXYZ(base + k, N.getX(r), N.getY(r), N.getZ(r))); }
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
      const m = t.mesh.material as THREE.MeshLambertMaterial; m.map = t.mask; m.needsUpdate = false;
      if (++repaint >= Math.max(1, budget >> 1)) break;
    }
    return todo.length + repaint;
  }
}
