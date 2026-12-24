// Tramvay hattı: taş kaplamaya gömülü oluklu raylar, ray yatağı, bordür, köprü tabliyesi, katener (direk + teller), duraklar, sarı ayırıcılar, korkuluk, tünel ağızları.
// Veri: trams.json (tools/tramnet.mjs; OpenStreetMap rayları). Araçlar ayrı dosyada (game/trams.ts, game/trammodel.ts).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { NOISE, ASPHALT, REFLECT, SKYU, SKYDECL, WETMARK, groundFx, groundUniforms, type Ground } from './ground';
import { skyU } from '../env';
import { nightU, lightAdd } from './night';
import { glowTexture } from './props';
import { Packer } from './pack';
import { loose, packed } from './packed';
import { figures } from '../game/spots';
import type { PropHit, WallSet } from '../game/car';

export interface TramData {
  tracks: { k: string; line: string; main: number; gauge: number; p: number[]; y: number[]; f: number[]; l: number[]; r: number[] }[];
  legs: Record<string, number[][][]>; stops: [number, number, number, string][];
  plats: { t: number; n: string; a: number; b: number; o0: number; o1: number | number[]; isl: number }[];
  poles: number[]; wires: [number, number[]][]; spans: number[]; portals: number[][]; hoops: number[]; fence: number[];
}
/** bayraklar (tramnet.mjs): 1 tünel, 2 yükseltilmiş, 4 sol bordür, 8 sağ bordür, 16 asfaltın içinde; kaplama = f >> 5 */
export interface Track { k: string; line: string; main: boolean; half: number; n: number; x: Float32Array; z: Float32Array; y: Float32Array; s: Float32Array; f: number[]; l: Float32Array; r: Float32Array; dx: Float32Array; dz: Float32Array }
export const LIFT = 0.045, WIRE_H = 5.6;

export function decodeTracks(D: TramData, G: Ground): Track[] {
  return D.tracks.map((t) => {
    const n = t.y.length, F = () => new Float32Array(n), x = F(), z = F(), y = F(), s = F(), l = F(), r = F(), dx = F(), dz = F();
    for (let i = 0; i < n; i++) { x[i] = t.p[2 * i] / 100; z[i] = t.p[2 * i + 1] / 100; y[i] = t.f[i] & 2 ? t.y[i] / 100 : Math.max(G.H(x[i], z[i]), 0.4); l[i] = t.l[i] / 10; r[i] = t.r[i] / 10; if (i) s[i] = s[i - 1] + Math.hypot(x[i] - x[i - 1], z[i] - z[i - 1]); }
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), L = Math.hypot(x[b] - x[a], z[b] - z[a]) || 1; dx[i] = (x[b] - x[a]) / L; dz[i] = (z[b] - z[a]) / L; }
    return { k: t.k, line: t.line, main: !!t.main, half: t.gauge / 2000, n, x, z, y, s, f: t.f, l, r, dx, dz };
  });
}
/** (x, z) ray yatağının içinde mi (m: ek pay). Ağaç, lamba, mobilya ve yol çizgileri buralara konmaz */
export function bedIndex(D: TramData): (x: number, z: number, m?: number) => boolean {
  const C = 8, grid = new Map<number, number[]>();
  D.tracks.forEach((t, ti) => { if (/x\d$/.test(t.k)) return; for (let i = 0; i < t.y.length; i++) { if (t.f[i] & 1) continue; const k = Math.floor(t.p[2 * i] / 100 / C) * 100003 + Math.floor(t.p[2 * i + 1] / 100 / C); let l = grid.get(k); if (!l) grid.set(k, (l = [])); l.push(ti, i); } });
  // peronlar da yatak sayılır
  const pl = new Map<number, number[]>(); D.plats.forEach((q) => { for (let i = q.a; i <= q.b; i++) { const o = Array.isArray(q.o1) ? q.o1[i - q.a] : q.o1; const key = q.t * 100000 + i; pl.set(key, [Math.min(q.o0, o), Math.max(q.o0, o)]); } });
  return (x, z, m = 0) => {
    const ci = Math.floor(x / C), cj = Math.floor(z / C); let bd = 81, bt = -1, bi = 0;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = grid.get((ci + a) * 100003 + cj + b); if (!l) continue; for (let q = 0; q < l.length; q += 2) { const t = D.tracks[l[q]], i = l[q + 1], dx = t.p[2 * i] / 100 - x, dz = t.p[2 * i + 1] / 100 - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; bt = l[q]; bi = i; } } }
    if (bt < 0) return false; const t = D.tracks[bt], i0 = Math.max(0, bi - 1), i1 = Math.min(t.y.length - 1, bi + 1), ax = t.p[2 * i0], az = t.p[2 * i0 + 1], ux = t.p[2 * i1] - ax, uz = t.p[2 * i1 + 1] - az, L = Math.hypot(ux, uz) || 1, ox = x - t.p[2 * bi] / 100, oz = z - t.p[2 * bi + 1] / 100, o = (-uz * ox + ux * oz) / L;
    if (o > -t.l[bi] / 10 - m && o < t.r[bi] / 10 + m) return true; const p = pl.get(bt * 100000 + bi); return !!p && o > p[0] - m && o < p[1] + m;
  };
}

// ---------- malzemeler ----------
const skyUniforms = (sh: THREE.WebGLProgramParametersWithUniforms) => { sh.uniforms.uWet = groundUniforms.uWet; sh.uniforms.uNightT = nightU; for (const k of SKYU) sh.uniforms[k] = skyU[k]; };
const WPOS = ['#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;'] as const;
const PAVER = `vec3 paver(vec2 p, vec2 sz, vec3 base, float fine){ vec2 q = p / sz; q.y += 0.5 * mod(floor(q.x), 2.0); vec2 id = floor(q), f = abs(fract(q) - 0.5); vec2 jw = 0.5 - vec2(0.006) / sz;
  float j = max(smoothstep(jw.x - 0.03, jw.x + 0.02, f.x), smoothstep(jw.y - 0.03, jw.y + 0.02, f.y)); return base * mix(0.93, (0.82 + 0.3 * hsh(id + 3.1)) * (1.0 - 0.42 * j), fine); }`;
/** ray yatağı kaplaması. vSt: hat boyunca / enine metre; vS: kaplama türü */
function bedMaterial() {
  const m = new THREE.MeshLambertMaterial({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6 });
  if (groundFx.on) m.defines = { GROUND_FX: 1 };
  m.onBeforeCompile = (sh) => {
    skyUniforms(sh);
    sh.vertexShader = 'attribute float aS;\nflat out float vS;\nvarying vec2 vSt;\nvarying vec3 vWP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vSt = uv; vS = aS;').replace(...WPOS);
    sh.fragmentShader = 'flat in float vS;\nvarying vec2 vSt;\n' + sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uWet; ${SKYDECL}\n${NOISE}\n${PAVER}
float cov(float r, float hp, float a, float b){ return clamp((min(r + hp, b) - max(r - hp, a)) / (2.0 * hp), 0.0, 1.0); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
  { float px = length(fwidth(vWP.xz)), ao = abs(vSt.y), hp = max(fwidth(vSt.y) * 0.5, 1e-4), fine = 1.0 - smoothstep(0.012, 0.06, px); int S = int(vS + 0.5); vec3 c;
    float big = 0.9 + 0.12 * vn(vWP.xz * 0.23) + 0.1 * vn(vWP.xz * 1.3); float gau = S == 3 ? 0.5 : 0.7175, dr = abs(ao - gau);
    if (S == 0) { // cadde içinde: raylar arası koyu parke, dışı asfalt
      ${ASPHALT}
      c = paver(vSt, vec2(0.1, 0.2), vec3(0.128, 0.122, 0.116) * big, fine); float inn = cov(ao, hp, 0.0, 1.27); c = mix(asph, c, inn); c *= 1.0 - 0.4 * cov(ao, hp, 1.25, 1.29);
    } else if (S == 1) { c = paver(vSt, vec2(0.1, 0.2), vec3(0.212, 0.19, 0.166) * big, fine); c = mix(c, vec3(0.2, 0.192, 0.18) * big, cov(dr, hp, 0.0, 0.17) * 0.8); // ayrılmış yol
    } else if (S == 2) { c = paver(vSt, vec2(0.2, 0.4), vec3(0.3, 0.294, 0.282) * big, fine); c = mix(c, vec3(0.155, 0.152, 0.148) * big, cov(dr, hp, 0.0, 0.15)); // T5: açık granit
      float seg = step(fract(vSt.x / 11.0), 0.73); c = mix(c, vec3(0.05, 0.05, 0.052), cov(ao, hp, 0.0, 0.19)); c = mix(c, mix(vec3(0.075, 0.074, 0.07), vec3(0.2, 0.195, 0.185), seg), cov(ao, hp, 0.03, 0.115)); // ortadaki besleme rayı: 8 m iletken + 3 m yalıtkan
    } else if (S == 3) { c = paver(vSt, vec2(0.4, 0.6), vec3(0.235, 0.228, 0.215) * big, fine); // İstiklal taşı
    } else { // beton döşeme: 4 m'de bir derz, leke, ray dibinde ot
      c = (S == 5 ? vec3(0.27, 0.252, 0.225) : vec3(0.285, 0.272, 0.248)) * big * (0.94 + 0.1 * vn(vWP.xz * 5.0)); float js = abs(fract(vSt.x / 4.0) - 0.5) * 4.0; c *= 1.0 - 0.45 * smoothstep(1.985 - px, 2.0, js) * (1.0 - smoothstep(0.05, 0.3, px));
      c = mix(c, vec3(0.055, 0.052, 0.048), cov(dr, hp, 0.0, 0.15) * 0.75);
      c = mix(c, vec3(0.085, 0.125, 0.045), smoothstep(0.6, 0.72, vn(vWP.xz * 0.9 + 7.0)) * smoothstep(0.3, 0.12, dr) * (S == 5 ? 0.35 : 0.85)); }
    c *= mix(vec3(1.0), vec3(0.86, 0.79, 0.72), exp(-dr * dr * 14.0) * 0.55);            // ray dibinde pas ve fren tozu
    c *= 1.0 - 0.1 * smoothstep(0.75, 0.1, abs(ao)) * vn(vWP.xz * vec2(0.4, 0.4) + 5.0);   // ortada yağ lekesi
    float pud = smoothstep(0.52, 0.66, vn(vWP.xz * 0.21 + 9.0) * 0.8 + vn(vWP.xz * 0.7) * 0.3) * uWet; c *= (1.0 - 0.32 * uWet) * (1.0 - 0.3 * pud); gSpec = mix(0.12 + uWet * 0.42, 1.0, pud);
    diffuseColor.rgb = c; }`)
      .replace('#include <envmap_fragment>', groundFx.on ? `${REFLECT}\n#include <envmap_fragment>` : '#include <envmap_fragment>').replace('#include <opaque_fragment>', groundFx.on ? WETMARK : '#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'trambed-v1' + (groundFx.on ? 'fx' : ''); (m as unknown as { map: THREE.Texture }).map = blankTex(); // uv özniteliği için
  return m;
}
let BLANK: THREE.Texture | null = null;
const blankTex = () => { if (!BLANK) { BLANK = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); BLANK.needsUpdate = true; } return BLANK; };
/** oluklu ray: mantar (parlak çelik), oluk, dudak. vSt.y: ray iç kenarına uzaklık (içeri artı). Kapsama hesabıyla yumuşar: uzakta titremez */
function railMaterial() {
  const m = new THREE.MeshLambertMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -14, map: blankTex() });
  m.onBeforeCompile = (sh) => {
    skyUniforms(sh);
    sh.vertexShader = 'attribute float aS;\nflat out float vS;\nvarying vec2 vSt;\nvarying vec3 vWP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vSt = uv; vS = aS;').replace(...WPOS);
    sh.fragmentShader = 'flat in float vS;\nvarying vec2 vSt;\nfloat vMetal = 0.0;\n' + sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uWet; ${SKYDECL}\n${NOISE}
float cov(float r, float hp, float a, float b){ return clamp((min(r + hp, b) - max(r - hp, a)) / (2.0 * hp), 0.0, 1.0); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
  { float r = vSt.y, hp = max(fwidth(r) * 0.5, 1e-4); bool open = vS > 3.5; float n = vn(vec2(vSt.x * 0.7, vS)), n2 = vn(vSt.xx * vec2(9.0, 0.0) + 3.0);
    float bitA = cov(r, hp, open ? -0.125 : -0.088, -0.056), head = cov(r, hp, -0.056, 0.0), shine = cov(r, hp, -0.05, -0.012), groove = cov(r, hp, 0.0, 0.04), lip = open ? 0.0 : cov(r, hp, 0.04, 0.06), bitB = cov(r, hp, open ? 0.04 : 0.06, open ? 0.11 : 0.088);
    float A = bitA + head + groove + lip + bitB; vec3 rust = vec3(0.13, 0.085, 0.058) * (0.8 + 0.4 * n2), steel = vec3(0.33, 0.33, 0.335) * (0.82 + 0.25 * n);
    vec3 c = vec3(0.03, 0.029, 0.028) * (bitA + bitB) + rust * (head - shine) + steel * shine + vec3(0.012) * groove + mix(rust, steel, 0.35) * lip;
    if (open) { float cl = step(fract(vSt.x / 0.75), 0.24); c += vec3(0.045, 0.04, 0.036) * cl * (bitA + bitB); } // traverslerdeki ray bağlantıları
    float far = smoothstep(0.1, 0.45, hp * 2.0); diffuseColor.rgb = c / max(A, 1e-3); diffuseColor.a = mix(clamp(A, 0.0, 1.0), 0.75, far) * (1.0 - smoothstep(0.155, 0.17, abs(r)) * (1.0 - far)); vMetal = shine / max(A, 1e-3); }`)
      .replace('#include <opaque_fragment>', `{ vec3 Vv = normalize(vViewPosition); vec3 Rw = inverseTransformDirection(reflect(-Vv, normal), viewMatrix); Rw.y = abs(Rw.y); float tR = pow(1.0 - clamp(Rw.y, 0.0, 1.0), 3.4), muR = max(dot(Rw, uSunDir), 0.0);
        vec3 skyR = mix(uZen, uHor, tR) + uGlow * pow(muR, 5.0) * 0.16; outgoingLight = mix(outgoingLight, skyR * 0.85, vMetal * 0.62) + uSunCol * uSunAmt * pow(muR, 90.0) * 1.6 * vMetal; }
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'tramrail-v1';
  return m;
}
/** beton, taş, metal parçalar: köşe rengi + taş ek yerleri. aJ: ek aralığı × 10 (m) ya da −10 kabartmalı sarı bant; aG: ışıma */
function solidMaterial() {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, map: blankTex() });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uNightT = nightU; sh.uniforms.uWet = groundUniforms.uWet;
    sh.vertexShader = 'attribute float aJ;\nattribute float aG;\nvarying vec2 vJ;\nvarying vec2 vSt;\nvarying vec3 vWP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vSt = uv; vJ = vec2(aJ * 0.1, aG);').replace(...WPOS);
    sh.fragmentShader = 'varying vec2 vJ;\nvarying vec2 vSt;\n' + sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uWet; uniform float uNightT;\n${NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
  { float px = length(fwidth(vSt));
    if (vJ.x > 0.01) { vec2 q = abs(fract(vSt / vJ.x) - 0.5) * vJ.x; float ln = max(smoothstep(vJ.x * 0.5 - 0.012 - px, vJ.x * 0.5, q.x), smoothstep(vJ.x * 0.5 - 0.012 - px, vJ.x * 0.5, q.y)); diffuseColor.rgb *= (0.86 + 0.2 * vn(vWP.xz * 1.7 + vWP.y * 2.0) + 0.06 * hsh(floor(vSt / vJ.x))) * (1.0 - 0.35 * ln * (1.0 - smoothstep(0.04, 0.2, px))) * (1.0 - 0.25 * uWet); }
    else if (vJ.x < -0.5) { vec2 q = abs(fract(vSt / 0.067) - 0.5); diffuseColor.rgb *= 0.9 + mix(0.05, 0.28 * smoothstep(0.32, 0.2, length(q)) - 0.08, 1.0 - smoothstep(0.008, 0.03, px)); } }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += vColor * vJ.y * (0.12 + 5.0 * smoothstep(0.25, 0.6, uNightT));');
  };
  m.customProgramCacheKey = () => 'tramsolid-v2'; return m;
}
const uRes = { value: new THREE.Vector2(1, 1) };
/** tel: ekranda en az 1 piksel kalınlıkta çizilir, inceldikçe saydamlaşır (titremez) */
function wireMaterial() {
  const m = new THREE.MeshBasicMaterial({ color: '#0b0c0d', transparent: true, depthWrite: false, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uRes = uRes;
    sh.vertexShader = 'attribute vec3 aDir;\nattribute vec2 aW;\nuniform vec2 uRes;\nvarying float vA;\n' + sh.vertexShader.replace('#include <project_vertex>', `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0), mv2 = modelViewMatrix * vec4(transformed + aDir, 1.0); vec4 cp = projectionMatrix * mvPosition, cq = projectionMatrix * mv2;
      vec2 sa = cp.xy / max(cp.w, 0.05) * uRes, sb = cq.xy / max(cq.w, 0.05) * uRes, sd = sb - sa; sd = length(sd) > 1e-4 ? normalize(sd) : vec2(1.0, 0.0);
      float wpx = aW.y * projectionMatrix[1][1] * uRes.y * 0.5 / max(cp.w, 0.05), hw = max(wpx, 1.0) * 0.5; vA = clamp(wpx * 1.35, 0.1, 1.0); cp.xy += vec2(-sd.y, sd.x) * aW.x * hw * 2.0 / uRes * cp.w; gl_Position = cp;`);
    sh.fragmentShader = 'varying float vA;\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.a *= vA;');
  };
  m.customProgramCacheKey = () => 'tramwire-v1'; return m;
}

// ---------- geometri biriktirici ----------
type V3 = [number, number, number];
class Solid {
  readonly p = new Packer(2);
  private v(a: V3, n: V3, C: number[], u: number, v: number, j: number, g: number) { this.p.ex[0] = u; this.p.ex[1] = v; return this.p.vert(a[0], a[1], a[2], n[0], n[1], n[2], C[0], C[1], C[2], Math.round(j * 10), g); }
  tri(a: V3, b: V3, c: V3, n: V3, C: number[], ua: number[], ub: number[], uc: number[], j: number, g = 0) { this.p.tri(this.v(a, n, C, ua[0], ua[1], j, g), this.v(b, n, C, ub[0], ub[1], j, g), this.v(c, n, C, uc[0], uc[1], j, g)); }
  /** a-b-c-d dörtgeni; n verilen yöne bakar */
  quad(a: V3, b: V3, c: V3, d: V3, out: V3, C: number[], j = 0, u0 = 0, g = 0) {
    const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], vx = d[0] - b[0], vy = d[1] - b[1], vz = d[2] - b[2]; let n: V3 = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; const l = Math.hypot(...n) || 1; n = [n[0] / l, n[1] / l, n[2] / l]; const flip = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0; if (flip) n = [-n[0], -n[1], -n[2]];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), W = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]), A = [u0, 0], B = [u0 + L, 0], E = [u0 + L, W], F = [u0, W];
    if (flip) { this.tri(a, c, b, n, C, A, E, B, j, g); this.tri(a, d, c, n, C, A, F, E, j, g); } else { this.tri(a, b, c, n, C, A, B, E, j, g); this.tri(a, c, d, n, C, A, E, F, j, g); }
  }
  /** yönü yaw olan kutu (l: ileri, w: yana) */
  box(x: number, y: number, z: number, yaw: number, w: number, h: number, l: number, C: number[], j = 0, g = 0, pitch = 0) {
    const s = Math.sin(yaw), c = Math.cos(yaw), P = (a: number, b: number, d: number): V3 => { const yy = b * h / 2 * Math.cos(pitch) + d * l / 2 * Math.sin(pitch), dd = d * l / 2 * Math.cos(pitch) - b * h / 2 * Math.sin(pitch); return [x + a * w / 2 * -c + dd * s, y + yy, z + a * w / 2 * s + dd * c]; }, R: V3 = [-c, 0, s], F: V3 = [s, 0, c];
    this.quad(P(-1, 1, -1), P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), [0, 1, 0], C, j, 0, g); this.quad(P(-1, -1, -1), P(-1, -1, 1), P(1, -1, 1), P(1, -1, -1), [0, -1, 0], C, j, 0, g);
    this.quad(P(1, -1, -1), P(1, -1, 1), P(1, 1, 1), P(1, 1, -1), R, C, j, 0, g); this.quad(P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1), [-R[0], 0, -R[2]], C, j, 0, g);
    this.quad(P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1), F, C, j, 0, g); this.quad(P(-1, -1, -1), P(1, -1, -1), P(1, 1, -1), P(-1, 1, -1), [-F[0], 0, -F[2]], C, j, 0, g);
  }
  /** iki nokta arasında boru */
  tube(a: V3, b: V3, r0: number, r1: number, C: number[], seg = 6, g = 0) {
    let dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]; const L = Math.hypot(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L; let ux = Math.abs(dy) > 0.9 ? 1 : 0, uy = Math.abs(dy) > 0.9 ? 0 : 1, uz = 0; const k = ux * dx + uy * dy + uz * dz; ux -= k * dx; uy -= k * dy; uz -= k * dz; const l = Math.hypot(ux, uy, uz); ux /= l; uy /= l; uz /= l; const vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux;
    for (let i = 0; i < seg; i++) { const A = (i / seg) * 6.28319, B = ((i + 1) / seg) * 6.28319, n = (t: number): V3 => [ux * Math.cos(t) + vx * Math.sin(t), uy * Math.cos(t) + vy * Math.sin(t), uz * Math.cos(t) + vz * Math.sin(t)], na = n(A), nb = n(B), P = (o: V3, q: V3, r: number): V3 => [o[0] + q[0] * r, o[1] + q[1] * r, o[2] + q[2] * r], p0 = P(a, na, r0), p1 = P(b, na, r1), p2 = P(b, nb, r1), p3 = P(a, nb, r0);
      const i0 = this.v(p0, na, C, 0, 0, 0, g), i1 = this.v(p1, na, C, 0, 0, 0, g), i2 = this.v(p2, nb, C, 0, 0, 0, g), i3 = this.v(p3, nb, C, 0, 0, 0, g); this.p.tri(i0, i2, i1); this.p.tri(i0, i3, i2); }
  }
  geom() { return packed(this.p.take(), [['uv', 2]], { tag: 'aJ', glow: 'aG' }); }
}
const C3 = (h: string) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const CONC = C3('#a8a59c'), CONCD = C3('#77746c'), KERB = C3('#b4b1a8'), PAVE = C3('#a5a29b'), COPE = C3('#c2bfb6'), TACT = C3('#c9a13a'), IRON = C3('#1c2321'), GALV = C3('#8b9196'), STEEL = C3('#a9b0b5'), INS = C3('#4a2a1c'), LAMPC = [1, 0.86, 0.62], DARKC = [0.004, 0.004, 0.005], YEL = C3('#d9a413'), GREEN = C3('#1f4a35'), ROOFC = C3('#3a4046'), WHITEC = C3('#d8dadb');
const LINEC: Record<string, string> = { T1: '#1d4f91', T4: '#e8642c', T5: '#6a4a92' };

/** durak adı levhaları: her ad bir satır */
function nameAtlas(rows: [string, string][]) {
  const W = 512, H = 72, c = document.createElement('canvas'); c.width = W; c.height = Math.max(1, rows.length) * H; const g = c.getContext('2d')!; g.textBaseline = 'middle';
  rows.forEach(([line, name], i) => { const y = i * H; g.fillStyle = '#20262c'; g.fillRect(0, y, W, H); g.fillStyle = LINEC[line]; g.fillRect(0, y + H - 8, W, 8); g.beginPath(); g.arc(38, y + 32, 25, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 25px system-ui, "Segoe UI", Arial, sans-serif'; g.fillText(line, 38, y + 34); g.textAlign = 'left'; g.font = '600 35px system-ui, "Segoe UI", Arial, sans-serif'; g.fillText(name, 78, y + 34, W - 92); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
/** korkuluk dokusu: 0 kafesli siyah demir, 1 yeşil tel örgü (saydam zemin) */
function fenceTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d')!; g.clearRect(0, 0, 512, 128);
  g.strokeStyle = '#1c2321'; g.lineWidth = 5; for (const y of [8, 26, 102, 120]) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); } g.lineWidth = 3.4; for (let i = -2; i < 9; i++) { g.beginPath(); g.moveTo(i * 32, 102); g.lineTo(i * 32 + 48, 26); g.moveTo(i * 32 + 48, 102); g.lineTo(i * 32, 26); g.stroke(); }
  g.save(); g.beginPath(); g.rect(256, 0, 256, 128); g.clip(); g.strokeStyle = '#1d5a3c'; g.lineWidth = 2.2; for (let x = 256; x <= 512; x += 10.67) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke(); } g.lineWidth = 3; for (let y = 4; y < 128; y += 20) { g.beginPath(); g.moveTo(256, y); g.lineTo(512, y); g.stroke(); } g.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

interface Chunk { cx: number; cz: number; meshes: THREE.Object3D[]; near: THREE.Object3D[] }
const CH = 400;
export class TramLine {
  readonly group = new THREE.Group(); readonly tracks: Track[];
  /** peron ve tünel ağzı duvarları (çarpışma): ax, az, bx, bz dörtlüleri */
  segs: WallSet = { s: new Float32Array(0) }; private lampAt: number[] = []; private halo!: THREE.Points; private haloMat!: THREE.PointsMaterial; private pool!: THREE.InstancedMesh; private poolMat!: THREE.MeshBasicMaterial;
  private high = new Map<number, number[]>();
  /** yükseltilmiş ray tabliyesinin yüksekliği (yRef'in en çok 1,5 m üstünde olmalı); yoksa null */
  deckAt(x: number, z: number, yRef: number): number | null {
    if (!this.high.size) return null; const ci = Math.floor(x / 8), cj = Math.floor(z / 8); let bd = 36, r: number | null = null;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = this.high.get((ci + a) * 100003 + cj + b); if (l) for (let q = 0; q < l.length; q += 2) { const t = this.tracks[l[q]], i = l[q + 1], ox = x - t.x[i], oz = z - t.z[i], d = ox * ox + oz * oz; if (d >= bd || t.y[i] > yRef + 1.5) continue; const o = -t.dz[i] * ox + t.dx[i] * oz; if (o < -t.l[i] - 0.3 || o > t.r[i] + 0.3) continue; bd = d; const u = t.dx[i] * ox + t.dz[i] * oz, j = u >= 0 ? Math.min(t.n - 1, i + 1) : Math.max(0, i - 1); r = t.y[i] + (t.y[j] - t.y[i]) * Math.min(1, Math.abs(u) / 2) + LIFT; } }
    return r;
  }
  private chunks = new Map<string, Chunk>(); private signMat: THREE.MeshLambertMaterial | null = null;
  
  private hoop: THREE.InstancedMesh; private fen: THREE.InstancedMesh[]; private inst: { n: number; a: number[]; stride: number }[] = []; private cells = new Map<number, number[]>(); private down = new Map<number, { dx: number; dz: number; t: number }>(); private anim = 0; private last = new THREE.Vector2(1e9, 1e9); private lastP = new THREE.Vector2(1e9, 1e9);
  onKnock: ((speed: number) => void) | null = null;

  constructor(private D: TramData, private G: Ground, private lite: boolean) {
    this.group.name = 'tramline'; const T = (this.tracks = decodeTracks(D, G));
    type B = { bed: Packer; rail: Packer; solid: Solid; metal: Solid; wire: number[][] }; const bk = new Map<string, B>();
    const at = (x: number, z: number) => { const k = `${Math.floor(x / CH)},${Math.floor(z / CH)}`; let b = bk.get(k); if (!b) bk.set(k, (b = { bed: new Packer(2), rail: new Packer(2), solid: new Solid(), metal: new Solid(), wire: [[], [], []] })); return b; };
    const H = (x: number, z: number) => G.H(x, z), nrm = (x: number, z: number): V3 => { const a = H(x - 1.5, z) - H(x + 1.5, z), b = H(x, z - 1.5) - H(x, z + 1.5), l = Math.hypot(a, 3, b); return [a / l, 3 / l, b / l]; };
    const bump = new Map<Track, Float32Array>(); // zeminin iki örnek arasında yatağı deldiği yerlerde küçük yükseltme
    const PT = (t: Track, i: number, o: number, lift: number): V3 => { const x = t.x[i] - t.dz[i] * o, z = t.z[i] + t.dx[i] * o, h = H(x, z); return [x, (t.f[i] & 2 ? (h > t.y[i] && h < t.y[i] + 0.5 ? h : t.y[i]) : Math.max(h, 0.4)) + lift + (bump.get(t)?.[i] ?? 0), z]; };
    for (const t of T) { const B = new Float32Array(t.n); for (let i = 0; i + 1 < t.n; i++) { if ((t.f[i] | t.f[i + 1]) & 1) continue; const c0 = [-t.l[i], -0.9, 0, 0.9, t.r[i]], c1 = [-t.l[i + 1], -0.9, 0, 0.9, t.r[i + 1]]; let m = 0; for (let c = 0; c < 4; c++) { const q = [PT(t, i, c0[c], LIFT), PT(t, i, c0[c + 1], LIFT), PT(t, i + 1, c1[c + 1], LIFT), PT(t, i + 1, c1[c], LIFT)]; for (const [u, v] of [[0.5, 0], [0.5, 0.33], [0.5, 0.66], [0, 0.5], [1, 0.5], [0.25, 0.25], [0.75, 0.75], [0.25, 0.75], [0.75, 0.25]]) { const w = [(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v], P = [0, 1, 2].map((k) => q[0][k] * w[0] + q[1][k] * w[1] + q[2][k] * w[2] + q[3][k] * w[3]), d = H(P[0], P[2]) - P[1] + 0.02; if (d > m && d < 0.5) m = d; } } if (m > 0) { B[i] = Math.max(B[i], m); B[i + 1] = Math.max(B[i + 1], m); } }
      for (let i = 1; i + 1 < t.n; i++) { if (!B[i]) continue; for (const k of [1, 2]) for (const j of [i - k, i + k]) if (j >= 0 && j < t.n) B[j] = Math.max(B[j], B[i] * (1 - k / 3) * 0.999); } bump.set(t, B); for (let i = 0; i < t.n; i++) t.y[i] += B[i]; }
    const mains = T.filter((t) => t.main), mg = new Map<number, number[]>(); mains.forEach((t, ti) => { for (let i = 0; i < t.n; i++) if (!(t.f[i] & 1)) { const k = Math.floor(t.x[i] / 8) * 100003 + Math.floor(t.z[i] / 8); let l = mg.get(k); if (!l) mg.set(k, (l = [])); l.push(ti, i); } });
    const nearMain = (x: number, z: number) => { let bd = 1e9; const ci = Math.floor(x / 8), cj = Math.floor(z / 8); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = mg.get((ci + a) * 100003 + cj + b); if (l) for (let q = 0; q < l.length; q += 2) { const t = mains[l[q]], d = Math.hypot(t.x[l[q + 1]] - x, t.z[l[q + 1]] - z); if (d < bd) bd = d; } } return bd; };
    // ---------- yatak ve raylar ----------
    for (const t of T) {
      const synth = /x\d$/.test(t.k), lift = t.main ? LIFT : LIFT - 0.014;
      for (let i = 0; i < t.n - 1; i++) {
        if ((t.f[i] | t.f[i + 1]) & 1) continue; const b = at(t.x[i], t.z[i]), sf = t.f[i] >> 5;
        const strip = (arr: Packer, cols: number[], cols2: number[], lf: number, uvo: (o: number, c: number) => number) => { const m = cols.length; for (let c = 0; c < m - 1; c++) { const q = [[i, cols[c], c], [i, cols[c + 1], c + 1], [i + 1, cols2[c + 1], c + 1], [i + 1, cols2[c], c]] as [number, number, number][], P = q.map(([k, o]) => PT(t, k, o, lf)), N = q.map((_, j) => (t.f[q[j][0]] & 2 ? [0, 1, 0] as V3 : nrm(P[j][0], P[j][2])));
          const cr = (P[1][2] - P[0][2]) * (P[2][0] - P[0][0]) - (P[1][0] - P[0][0]) * (P[2][2] - P[0][2]), [a, b, c2, d] = q.map(([k, o, cc], j) => { arr.ex[0] = t.s[k]; arr.ex[1] = uvo(o, cc); const p = P[j], m = N[j]; return arr.vert(p[0], p[1], p[2], m[0], m[1], m[2], 0, 0, 0, sf); }); if (cr > 0) { arr.tri(a, b, c2); arr.tri(a, c2, d); } else { arr.tri(a, c2, b); arr.tri(a, d, c2); } } };
        if (!synth && (t.main || nearMain(t.x[i], t.z[i]) > 1.1)) { const inn = Math.min(0.9, t.l[i] * 0.6); const el = t.f[i] & 6 ? 0 : 0.07, er = t.f[i] & 10 ? 0 : 0.07; strip(b.bed, [-t.l[i] - el, -inn, 0, inn, t.r[i] + er], [-t.l[i + 1] - el, -inn, 0, inn, t.r[i + 1] + er], lift, (o) => o); } // iki ray yatağı ortada birbirine biner: aradan zemin görünmesin
        for (const sg of [-1, 1]) { const c = [sg * (t.half + 0.17), sg * (t.half - 0.17)]; strip(b.rail, c, c, lift + 0.012, (o) => t.half - o * sg); }
        if (!t.main) continue;
        // bordür
        for (const [bit, sg, w] of [[4, -1, t.l], [8, 1, t.r]] as [number, number, Float32Array][]) if (t.f[i] & bit) { const a0 = PT(t, i, sg * w[i], 0), a1 = PT(t, i + 1, sg * w[i + 1], 0), b0 = PT(t, i, sg * (w[i] + 0.16), 0), b1 = PT(t, i + 1, sg * (w[i + 1] + 0.16), 0), up = (p: V3, h: number): V3 => [p[0], p[1] + h, p[2]], R: V3 = [-t.dz[i] * sg, 0, t.dx[i] * sg]; const y = 0.17, S = b.solid;
          S.quad(up(a0, -0.05), up(a1, -0.05), up(a1, y), up(a0, y), [-R[0], 0, -R[2]], KERB, 1, t.s[i]); S.quad(up(a0, y), up(a1, y), up(b1, y), up(b0, y), [0, 1, 0], KERB, 1, t.s[i]); S.quad(up(b0, -0.25), up(b1, -0.25), up(b1, y), up(b0, y), R, KERB, 1, t.s[i]); }
        // yükseltilmiş kesim: köprü tabliyesi ya da istinat duvarı
        if (t.f[i] & 2) { const h = t.y[i] - H(t.x[i], t.z[i]), hi = h > 2.4 || G.kindAt(t.x[i], t.z[i]) === 1, S = b.solid, gal = sf === 5;
          for (const [sg, w, w2] of [[-1, t.l[i], t.l[i + 1]], [1, t.r[i], t.r[i + 1]]]) { const mate = nearMain(t.x[i] - t.dz[i] * sg * (w + 0.8), t.z[i] + t.dx[i] * sg * (w + 0.8)) < w + 0.6; if (mate && w < 1.71) continue; if (mate && !gal && Math.abs(w - 1.7) > 0.05) continue; const a: V3 = PT(t, i, sg * w, LIFT), c: V3 = PT(t, i + 1, sg * w2, LIFT), R: V3 = [-t.dz[i] * sg, 0, t.dx[i] * sg], bot = (p: V3): V3 => [p[0], hi ? p[1] - 0.95 : Math.min(H(p[0], p[2]) - 0.5, p[1] - 0.2), p[2]];
            S.quad(bot(a), bot(c), c, a, R, CONC, 3, t.s[i]); if (!gal && h > 0.9) { const o = (p: V3, d: number, u: number): V3 => [p[0] - R[0] * d, p[1] + u, p[2] - R[2] * d]; S.quad(a, c, o(c, 0, 0.55), o(a, 0, 0.55), R, CONC, 3, t.s[i]); S.quad(o(a, 0, 0.55), o(c, 0, 0.55), o(c, 0.18, 0.55), o(a, 0.18, 0.55), [0, 1, 0], CONC, 0); S.quad(o(a, 0.18, 0), o(c, 0.18, 0), o(c, 0.18, 0.55), o(a, 0.18, 0.55), [-R[0], 0, -R[2]], CONC, 3, t.s[i]); if (i % 2 === 0) b.metal.tube(o(a, 0.09, 0.55), o(a, 0.09, 1.15), 0.025, 0.025, GALV, 4); b.metal.tube(o(a, 0.09, 1.15), o(c, 0.09, 1.15), 0.025, 0.025, GALV, 4); } }
          if (hi) { S.quad(PT(t, i, -t.l[i], LIFT - 0.95), PT(t, i + 1, -t.l[i + 1], LIFT - 0.95), PT(t, i + 1, t.r[i + 1], LIFT - 0.95), PT(t, i, t.r[i], LIFT - 0.95), [0, -1, 0], CONCD, 0);
            if (Math.floor(t.s[i] / 26) !== Math.floor(t.s[i + 1] / 26) && !gal) { const bot = H(t.x[i], t.z[i]) - 1.5, top = t.y[i] - 0.9; S.box(t.x[i], (bot + top) / 2, t.z[i], Math.atan2(t.dx[i], t.dz[i]), 1.7, top - bot, 1.1, CONC, 3); } } }
      }
    }
    // ---------- katener ----------
    for (let q = 0; q < D.poles.length; q += 8) {
      const x = D.poles[q] / 100, z = D.poles[q + 1] / 100, c = D.poles[q + 4], sg = D.poles[q + 5], a = D.poles[q + 6], h = D.poles[q + 7], yaw = D.poles[q + 3], base = D.poles[q + 2] / 100, y0 = Math.abs(h) < 0.02 && Math.abs(base - H(x, z)) < 0.7 ? H(x, z) : base, yr = y0 + h, S = at(x, z).metal, dx = Math.sin(yaw), dz = Math.cos(yaw), P = (o: number, y: number, f = 0): V3 => [x - dz * o + dx * f, y, z + dx * o + dz * f];
      S.tube([x, y0 - 0.4, z], [x, y0 + 0.75, z], 0.17, 0.15, IRON, 8); S.tube([x, y0 + 0.75, z], [x, y0 + 0.85, z], 0.2, 0.2, IRON, 8); S.tube([x, y0 + 0.85, z], [x, yr + 7.5, z], 0.115, 0.075, IRON, 8); for (const r of [2.6, 5.0, 6.7]) S.tube([x, yr + r, z], [x, yr + r + 0.09, z], 0.135, 0.135, IRON, 8); S.tube([x, yr + 7.5, z], [x, yr + 7.72, z], 0.1, 0.02, IRON, 6);
      for (const s of c ? [1, -1] : [-sg]) { const L = a + 0.28; S.tube(P(0, yr + 6.62), P(s * L, yr + 6.62), 0.028, 0.028, GALV, 5); S.tube(P(0, yr + 5.3), P(s * (L - 0.15), yr + 6.58), 0.026, 0.026, GALV, 5); S.tube(P(s * 0.24, yr + 6.62), P(s * 0.5, yr + 6.62), 0.06, 0.06, INS, 6); { const t = 0.3 / L; S.tube(P(s * L * t, yr + 5.3 + 1.28 * t), P(s * L * (t + 0.24 / L), yr + 5.3 + 1.28 * (t + 0.24 / L)), 0.055, 0.055, INS, 6); }
        S.tube(P(s * Math.max(0.35, a - 1.1), yr + 5.98), P(s * (a + 0.2), yr + 5.98), 0.018, 0.018, GALV, 4); S.tube(P(s * (a + 0.2), yr + 5.98), P(s * a, yr + WIRE_H + 0.02), 0.013, 0.013, GALV, 4); S.tube(P(s * Math.max(0.35, a - 1.1), yr + 5.98), P(s * Math.max(0.35, a - 1.1), yr + 6.3 - 0.15 * Math.max(0, 2 - a)), 0.014, 0.014, GALV, 4); }
      // süslü çift lamba (tarihî yarımadadaki direkler gibi)
      for (const s of [1, -1]) { const A = P(0, yr + 7.05), B2 = P(s * 0.45, yr + 7.5), E2 = P(s * 0.95, yr + 7.42), F2 = P(s * 1.08, yr + 7.16); S.tube(A, B2, 0.026, 0.022, IRON, 5); S.tube(B2, E2, 0.022, 0.02, IRON, 5); S.tube(E2, F2, 0.02, 0.02, IRON, 5); S.tube([F2[0], F2[1] + 0.02, F2[2]], [F2[0], F2[1] - 0.16, F2[2]], 0.06, 0.24, IRON, 9); S.tube([F2[0], F2[1] - 0.165, F2[2]], [F2[0], F2[1] - 0.25, F2[2]], 0.16, 0.05, LAMPC, 8, 1); }
    }
    const wire = (p: V3, q: V3, w: number) => { const W = at((p[0] + q[0]) / 2, (p[2] + q[2]) / 2).wire, d: V3 = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; for (const [v, s] of [[p, -1], [p, 1], [q, 1], [p, -1], [q, 1], [q, -1]] as [V3, number][]) { W[0].push(...v); W[1].push(...d); W[2].push(s, w); } };
    for (const [ti, sup] of D.wires) { const t = T[ti], old = t.line === 'T2';
      for (let q = 0; q + 1 < sup.length; q++) { const i = sup[q], j = sup[q + 1]; if (i < 0 || j < 0) continue; const L = Math.hypot(t.x[j] - t.x[i], t.z[j] - t.z[i]), P = (u: number, h: number): V3 => [t.x[i] + (t.x[j] - t.x[i]) * u, t.y[i] + (t.y[j] - t.y[i]) * u + h, t.z[i] + (t.z[j] - t.z[i]) * u], n = Math.max(2, Math.round(L / 5)), H0 = WIRE_H + (old ? -0.1 : 0), sag = (u: number) => 6.6 - 4 * Math.min(0.55, L * L / 1700) * u * (1 - u);
        for (let u = 0; u < n; u++) { wire(P(u / n, H0), P((u + 1) / n, H0), 0.016); if (old) continue; wire(P(u / n, sag(u / n)), P((u + 1) / n, sag((u + 1) / n)), 0.015); if (u) wire(P(u / n, H0), P(u / n, sag(u / n)), 0.007); } } }
    { const t = T.find((q) => q.k === 'T2a'); if (t) for (let q = 0; q < D.spans.length; q += 5) { const i = D.spans[q + 4], y = t.y[i], c: V3 = [t.x[i], y + WIRE_H - 0.06, t.z[i]]; for (const o of [0, 2]) { const w: V3 = [D.spans[q + o] / 100, y + 7.1, D.spans[q + o + 1] / 100], m: V3 = [c[0] + (w[0] - c[0]) * 0.5, y + 6.15, c[2] + (w[2] - c[2]) * 0.5]; wire(c, m, 0.012); wire(m, w, 0.012); } } }

    // gece: direk lambalarının ışığı (yerde sıcak halka) ve lamba başlarının parıltısı
    { const cp: number[] = []; for (let q = 0; q < D.poles.length; q += 8) { const x = D.poles[q] / 100, z = D.poles[q + 1] / 100, h = D.poles[q + 7], yaw = D.poles[q + 3], base = D.poles[q + 2] / 100, y0 = Math.abs(h) < 0.02 && Math.abs(base - H(x, z)) < 0.7 ? H(x, z) : base; for (const s of [1.08, -1.08]) cp.push(x - Math.cos(yaw) * s, y0 + h + 6.95, z + Math.sin(yaw) * s); this.lampAt.push(x, y0 + h, z); }
      const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3)); this.haloMat = lightAdd(new THREE.PointsMaterial({ map: glowTexture(), size: 2.1, sizeAttenuation: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); this.halo = new THREE.Points(cg, this.haloMat); this.halo.frustumCulled = false; this.halo.renderOrder = 5; this.halo.visible = false; this.group.add(this.halo);
      this.poolMat = lightAdd(new THREE.MeshBasicMaterial({ map: glowTexture(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -40 })); this.pool = new THREE.InstancedMesh(new THREE.PlaneGeometry(17, 17).rotateX(-Math.PI / 2), this.poolMat, lite ? 10 : 26); this.pool.count = 0; this.pool.frustumCulled = false; this.pool.renderOrder = 4; this.pool.visible = false; this.group.add(this.pool); }
    // ---------- duraklar ----------
    const rows: [string, string][] = [], rowOf = new Map<string, number>(), signs: number[] = [], walls: number[] = [], wy: number[] = [], signUv: number[] = [], signNor: number[] = [];
    const hsh = (a: number, b: number) => { const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return v - Math.floor(v); };
    for (const q of D.plats) {
      const t = T[q.t], sg = Math.sign(q.o0), oi = Math.abs(q.o0), oo = (i: number) => Math.abs(Array.isArray(q.o1) ? q.o1[i - q.a] : q.o1), PH = t.line === 'T4' ? 0.82 : 0.3, hAt = (i: number) => LIFT + PH * Math.min(1, Math.max(0.04, (Math.min(i - q.a, q.b - i) * 2) / 5)), key = `${t.line}|${q.n}`; let row = rowOf.get(key); if (row === undefined) { row = rows.length; rows.push([t.line, q.n]); rowOf.set(key, row); }
      const pt = (i: number, o: number, y: number): V3 => [t.x[i] - t.dz[i] * o * sg, t.y[i] + y, t.z[i] + t.dx[i] * o * sg];
      for (let i = q.a; i < q.b; i++) { const S = at(t.x[i], t.z[i]).solid, h0 = hAt(i), h1 = hAt(i + 1), w0 = oo(i), w1 = oo(i + 1), up: V3 = [0, 1, 0], R: V3 = [-t.dz[i] * sg, 0, t.dx[i] * sg]; S.quad(pt(i, oi, -0.3), pt(i + 1, oi, -0.3), pt(i + 1, oi, h1), pt(i, oi, h0), [-R[0], 0, -R[2]], CONC, 2, t.s[i]); S.quad(pt(i, w0, -0.6), pt(i + 1, w1, -0.6), pt(i + 1, w1, h1), pt(i, w0, h0), R, CONC, 2, t.s[i]);
        const band = (a0: number, a1: number, c: number[], j: number) => S.quad(pt(i, a0, h0), pt(i + 1, a0, h1), pt(i + 1, a1, h1), pt(i, a1, h0), up, c, j, t.s[i]); band(oi, oi + 0.32, COPE, 1); band(oi + 0.32, oi + 0.72, TACT, -1); if (q.isl) { for (const [a, b, c, j] of [[0.72, 0.72, PAVE, 0.4], [0, 0, 0, 0]] as [number, number, number[], number][]) if (c) S.quad(pt(i, oi + a, h0), pt(i + 1, oi + a, h1), pt(i + 1, w1 - b, h1), pt(i, w0 - b, h0), up, c, j, t.s[i]); S.quad(pt(i, w0 - 0.72, h0), pt(i + 1, w1 - 0.72, h1), pt(i + 1, w1 - 0.32, h1), pt(i, w0 - 0.32, h0), up, TACT, -1, t.s[i]); S.quad(pt(i, w0 - 0.32, h0), pt(i + 1, w1 - 0.32, h1), pt(i + 1, w1, h1), pt(i, w0, h0), up, COPE, 1, t.s[i]); } else S.quad(pt(i, oi + 0.72, h0), pt(i + 1, oi + 0.72, h1), pt(i + 1, w1, h1), pt(i, w0, h0), up, PAVE, 0.4, t.s[i]);
        // arka korkuluk (yan peron)
        if (!q.isl && i > q.a + 1 && i < q.b - 2) { const M = at(t.x[i], t.z[i]).metal; M.tube(pt(i, w0 - 0.08, h0), pt(i, w0 - 0.08, h0 + 1.05), 0.024, 0.024, STEEL, 5); for (const y of [1.05, 0.62, 0.25]) M.tube(pt(i, w0 - 0.08, h0 + y), pt(i + 1, w1 - 0.08, h1 + y), y > 1 ? 0.026 : 0.014, y > 1 ? 0.026 : 0.014, STEEL, 5); } }
      { const e: number[] = []; for (let i = q.a + 1; i < q.b; i += 3) e.push(i); e.push(q.b - 1); for (let c = 0; c + 1 < e.length; c++) for (const f of [0, 1]) { const a = pt(e[c], f ? oo(e[c]) : oi, 0), b = pt(e[c + 1], f ? oo(e[c + 1]) : oi, 0); walls.push(a[0], a[2], b[0], b[2]); wy.push((a[1] + b[1]) / 2, 1.5); } for (const i of [e[0], e[e.length - 1]]) { const a = pt(i, oi, 0), b = pt(i, oo(i), 0); walls.push(a[0], a[2], b[0], b[2]); wy.push(a[1], 1.5); } }
      // saçaklar, banklar, ad levhaları, bilet otomatı
      const mid = (q.a + q.b) >> 1, sh = [-8, 0, 8].filter((d) => mid + d > q.a + 4 && mid + d < q.b - 4);
      for (const d of sh) { const i = mid + d, w = oo(i), M = at(t.x[i], t.z[i]).metal, yaw = Math.atan2(t.dx[i], t.dz[i]), y = hAt(i), oc = q.isl ? (oi + w) / 2 : w - 0.42, rw = Math.min(2.3, w - oi - 0.45), rc = q.isl ? oc : w - 0.1 - rw / 2, c = pt(i, rc, y + 2.72), tilt = 0;
        M.box(c[0], c[1], c[2], yaw, rw, 0.07, 9.2, ROOFC, 0, 0, tilt); M.box(c[0], c[1] - 0.06, c[2], yaw, rw - 0.12, 0.05, 9.05, WHITEC); for (const f of [-3.6, 0, 3.6]) { const p = pt(i, oc, y), X = p[0] + t.dx[i] * f, Z = p[2] + t.dz[i] * f; M.tube([X, p[1], Z], [X, p[1] + 2.7, Z], 0.055, 0.05, STEEL, 7); const e = pt(i, rc, y + 2.62); M.tube([X, p[1] + 2.35, Z], [e[0] + t.dx[i] * f, e[1], e[2] + t.dz[i] * f], 0.03, 0.03, STEEL, 5); }
        for (const f of [-1.8, 1.8]) { const p = pt(i, oc, y + 0.46), X = p[0] + t.dx[i] * f, Z = p[2] + t.dz[i] * f; M.box(X, p[1], Z, yaw, 0.42, 0.05, 1.9, STEEL); for (const s of [-0.75, 0.75]) M.box(X + t.dx[i] * s, p[1] - 0.24, Z + t.dz[i] * s, yaw, 0.3, 0.44, 0.05, GALV); }
        M.box(c[0], c[1] - 0.1, c[2], yaw, 0.12, 0.05, 8.4, [1, 0.97, 0.9], 0, 0.55); // saçak altı ışık
        for (const f of [-4.35, 4.35]) { const p = pt(i, rc, y + 2.36), X = p[0] + t.dx[i] * f, Z = p[2] + t.dz[i] * f, hw = 0.98, hh = 0.14, rx = -t.dz[i], rz = t.dx[i]; M.box(X, p[1], Z, yaw, 2.04, 0.34, 0.06, IRON);
          for (const s of [1, -1]) { const ox = X + t.dx[i] * s * 0.034, oz = Z + t.dz[i] * s * 0.034, r = (u: number, v: number): V3 => [ox - rx * u * hw * s, p[1] + v * hh, oz - rz * u * hw * s], Q = [r(-1, -1), r(1, -1), r(1, 1), r(-1, 1)], U = [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const j of [0, 1, 2, 0, 2, 3]) { signs.push(...Q[j]); signUv.push(U[j][0], row + (1 - U[j][1])); signNor.push(t.dx[i] * s, 0, t.dz[i] * s); } } } }
      for (const [d, col] of [[-12, C3('#27517f')], [12, C3('#b9bdc0')]] as [number, number[]][]) { const i = mid + d; if (i < q.a + 4 || i > q.b - 4) continue; const p = pt(i, q.isl ? (oi + oo(i)) / 2 : oo(i) - 0.45, hAt(i)), M = at(p[0], p[2]).metal, yaw = Math.atan2(t.dx[i], t.dz[i]); M.box(p[0], p[1] + 0.85, p[2], yaw, 0.5, 1.7, 0.75, col); M.box(p[0] + t.dz[i] * sg * 0.26, p[1] + 1.15, p[2] - t.dx[i] * sg * 0.26, yaw, 0.02, 0.4, 0.5, [0.25, 0.5, 0.75], 0, 0.3); }
      // bekleyen yolcular
      const np = lite ? 6 : 13; for (let c = 0; c < np; c++) { const u = hsh(q.t + c * 3.7, q.a), i = Math.round(q.a + 4 + u * (q.b - q.a - 8)), w = oo(i), or = oi + 0.85 + hsh(c, q.a + 5) * Math.max(0.1, w - oi - (q.isl ? 1.7 : 1.15)), mo = (oi + w) / 2, o = q.isl ? (Math.abs(or - mo) < 0.6 ? mo + (or < mo ? -0.6 : 0.6) : or) : Math.max(oi + 0.6, Math.min(or, w - 0.98)), p = pt(i, o, hAt(i)), face = Math.atan2(t.dz[i] * sg, -t.dx[i] * sg) + (hsh(c * 7, q.b) - 0.5) * 2.2; figures.push({ x: p[0] + (hsh(c, 9) - 0.5), y: p[1], z: p[2] + (hsh(c, 4) - 0.5) * 0.6, yaw: face, pose: 'stand', key: 11e6 + q.t * 1e5 + q.a * 20 + c }); }
    }
    if (rows.length) { const tex = nameAtlas(rows); this.signMat = new THREE.MeshLambertMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.06 }); const g = new THREE.BufferGeometry(); for (let i = 1; i < signUv.length; i += 2) signUv[i] = 1 - signUv[i] / rows.length; g.setAttribute('position', new THREE.Float32BufferAttribute(signs, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(signNor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(signUv, 2)); const m = new THREE.Mesh(g, this.signMat); m.frustumCulled = false; this.group.add(m); }
    // ---------- tünel ağızları ----------
    for (const [px, pz, py, yaw, L, R, len] of D.portals) { const x = px / 100, z = pz / 100, y = Math.max(py / 100, H(x, z)), S = at(x, z).solid, dx = Math.sin(yaw), dz = Math.cos(yaw), P = (o: number, h: number, f: number): V3 => [x - dz * o + dx * f, y + h, z + dx * o + dz * f], hh = 5.95, th = 0.55, C = (o: number, f: number, w: number, h0: number, h1: number, l: number, c: number[]) => { const p = P(o, (h0 + h1) / 2, f); S.box(p[0], p[1], p[2], yaw, w, h1 - h0, l, c, 2); };
      C(-L - th / 2, len / 2, th, -1, hh, len, CONC); C(R + th / 2, len / 2, th, -1, hh, len, CONC); C((R - L) / 2, len / 2, L + R + 2 * th, hh, hh + 0.7, len, CONC); C((R - L) / 2, 0.1, L + R + 2 * th + 0.3, hh - 0.15, hh + 1.1, 0.5, KERB); // yan duvarlar, tavan, alın
      S.quad(P(-L, -0.5, len - 0.05), P(R, -0.5, len - 0.05), P(R, hh, len - 0.05), P(-L, hh, len - 0.05), [-dx, 0, -dz], DARKC); for (const s of [-1, 1]) { const o = s > 0 ? R - 0.02 : -L + 0.02; S.quad(P(o, 0, 0.6), P(o, 0, len), P(o, hh, len), P(o, hh, 0.6), [dz * s, 0, -dx * s], [0.03, 0.03, 0.032]); }
      S.quad(P(-L, hh - 0.02, 0.4), P(R, hh - 0.02, 0.4), P(R, hh - 0.02, len), P(-L, hh - 0.02, len), [0, -1, 0], [0.02, 0.02, 0.022]); S.quad(P(-L, LIFT + 0.03, 1.5), P(R, LIFT + 0.03, 1.5), P(R, LIFT + 0.03, len), P(-L, LIFT + 0.03, len), [0, 1, 0], [0.012, 0.012, 0.012]);
      const a = P(-L - th / 2, 0, 0), b = P(-L - th / 2, 0, len), c = P(R + th / 2, 0, 0), d = P(R + th / 2, 0, len); walls.push(a[0], a[2], b[0], b[2], c[0], c[2], d[0], d[2], b[0], b[2], d[0], d[2]); wy.push(y, hh, y, hh, y, hh); }
    // yükseltilmiş kesimler: üstünde araba gidebilsin diye yükseklik ızgarası; Galata Köprüsü'nde kenarlar duvar gibi tutar
    for (const t of T) { if (!t.main) continue; for (let i = 0; i + 1 < t.n; i++) { if (!(t.f[i] & 2) || t.f[i] & 1) continue; const k = Math.floor(t.x[i] / 8) * 100003 + Math.floor(t.z[i] / 8); let l = this.high.get(k); if (!l) this.high.set(k, (l = [])); l.push(T.indexOf(t), i);
      if (t.f[i] >> 5 === 5 && i % 3 === 0) { const j = Math.min(t.n - 1, i + 3); if (t.f[j] & 2) for (const [sg, w] of [[-1, t.l], [1, t.r]] as [number, Float32Array][]) if (nearMain(t.x[i] - t.dz[i] * sg * (w[i] + 0.8), t.z[i] + t.dx[i] * sg * (w[i] + 0.8)) >= w[i] + 0.6) { walls.push(t.x[i] - t.dz[i] * sg * w[i], t.z[i] + t.dx[i] * sg * w[i], t.x[j] - t.dz[j] * sg * w[j], t.z[j] + t.dx[j] * sg * w[j]); wy.push((t.y[i] + t.y[j]) / 2, 1.5); } } } }
    this.segs = { s: new Float32Array(walls), lo: new Float32Array(walls.length / 4).map((_, i) => wy[2 * i] - 1), hi: new Float32Array(walls.length / 4).map((_, i) => wy[2 * i] + wy[2 * i + 1]) };

    // ---------- parça ağları ----------
    const bedM = bedMaterial(), railM = railMaterial(), solM = solidMaterial(), wireM = wireMaterial(), F = (a: number[], n: number) => new THREE.Float32BufferAttribute(a, n);
    for (const [k, b] of bk) { const [i, j] = k.split(',').map(Number), ch: Chunk = { cx: (i + 0.5) * CH, cz: (j + 0.5) * CH, meshes: [], near: [] };
      const add = (g: THREE.BufferGeometry, m: THREE.Material, order: number, cast: boolean, near = false) => { const o = new THREE.Mesh(g, m); o.renderOrder = order; o.receiveShadow = m !== wireM; o.castShadow = cast; o.matrixAutoUpdate = false; o.visible = false; this.group.add(o); (near ? ch.near : ch.meshes).push(o); };
      const strip = (a: Packer) => packed(a.take(), [['uv', 2]], { color: false, tag: 'aS' });
      if (b.bed.m) add(strip(b.bed), bedM, 4, false); if (b.rail.m) add(strip(b.rail), railM, 5, false, true);
      if (b.solid.p.m) add(b.solid.geom(), solM, 0, true); if (b.metal.p.m) add(b.metal.geom(), solM, 0, !lite, true);
      if (b.wire[0].length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', F(b.wire[0], 3)); g.setAttribute('aDir', F(b.wire[1], 3)); g.setAttribute('aW', F(b.wire[2], 2)); g.computeBoundingSphere(); add(g, wireM, 6, false, true); }
      this.chunks.set(k, ch); }
    // ---------- sarı ayırıcılar, korkuluk, yolcular (çok kopyalı) ----------
    { const S = new Solid(); for (const s of [-0.52, 0.52]) S.tube([0, -0.1, s], [0, 0.2, s * 0.98], 0.055, 0.055, YEL, 8); S.tube([0, 0.2, -0.51], [0, 0.255, -0.44], 0.055, 0.055, YEL, 8); S.tube([0, 0.2, 0.51], [0, 0.255, 0.44], 0.055, 0.055, YEL, 8); S.tube([0, 0.255, -0.44], [0, 0.255, 0.44], 0.055, 0.055, YEL, 8); for (const s of [-0.52, 0.52]) S.box(0, 0.012, s, 0, 0.2, 0.024, 0.2, IRON);
      this.hoop = new THREE.InstancedMesh(S.geom(), solM, lite ? 160 : 340); }
    const ft = fenceTexture(); this.fen = [0, 1].map((v) => { const g = new THREE.PlaneGeometry(2.02, 0.82).rotateY(Math.PI / 2).translate(0, 0.55, 0), uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, (v + uv.getX(i)) / 2); const S = new Solid(), c = v ? GREEN : IRON; S.box(0, 0.5, 1, 0, 0.06, 1.12, 0.06, c); S.box(0, 1.08, 1, 0, 0.1, 0.05, 0.1, c); const post = loose(S.geom(), ['position', 'normal', 'uv']); { const u = post.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, v ? 0.5005 : 0.002, 0.94); }
      const im = new THREE.InstancedMesh(mergeGeometries([g.toNonIndexed(), post])!, new THREE.MeshLambertMaterial({ map: ft, side: THREE.DoubleSide, alphaToCoverage: true, alphaTest: 0.18 }), lite ? 260 : 620); return im; });
    for (const im of [this.hoop, ...this.fen]) { im.count = 0; im.frustumCulled = false; im.castShadow = !lite; im.receiveShadow = true; this.group.add(im); }
    const put = (id: number, x: number, z: number) => { const k = Math.floor(x / 12) * 100003 + Math.floor(z / 12); let l = this.cells.get(k); if (!l) this.cells.set(k, (l = [])); l.push(id); };
    this.inst = [{ n: D.hoops.length / 3, a: D.hoops, stride: 3 }, { n: D.fence.length / 4, a: D.fence, stride: 4 }]; this.inst.forEach((q, c) => { for (let i = 0; i < q.n; i++) put(c * 1e6 + i, q.a[i * q.stride] / 100, q.a[i * q.stride + 1] / 100); });
  }
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private qa = new THREE.Quaternion(); private P = new THREE.Vector3(); private S = new THREE.Vector3(1, 1, 1); private up = new THREE.Vector3(0, 1, 0); private ax = new THREE.Vector3();
  update(px: number, pz: number, far: number, renderer: THREE.WebGLRenderer, force = false) {
    renderer.getDrawingBufferSize(uRes.value);
    for (const c of this.chunks.values()) { const d = Math.hypot(c.cx - px, c.cz - pz) - CH * 0.71, v = d < (this.lite ? Math.min(far, 850) : far), n = d < Math.min(far, this.lite ? 380 : 620); for (const m of c.meshes) m.visible = v; for (const m of c.near) m.visible = n; }
    if (force || Math.hypot(this.last.x - px, this.last.y - pz) > 14) { if (!force) this.last.set(px, pz); const cx = this.last.x, cz = this.last.y, cnt = [0, 0, 0], im = [this.hoop, ...this.fen], R = 170;
      const ids: [number, number][] = []; for (let a = Math.floor((cx - R) / 12); a <= Math.floor((cx + R) / 12); a++) for (let b = Math.floor((cz - R) / 12); b <= Math.floor((cz + R) / 12); b++) { const l = this.cells.get(a * 100003 + b); if (!l) continue; const d = Math.hypot((a + 0.5) * 12 - cx, (b + 0.5) * 12 - cz); if (d < R) for (const id of l) ids.push([d, id]); }
      ids.sort((a, b) => a[0] - b[0]); for (const [, id] of ids) { const c = id >= 1e6 ? 1 : 0, i = id % 1e6, I = this.inst[c], o = i * I.stride, x = I.a[o] / 100, z = I.a[o + 1] / 100, yaw = I.a[o + 2], t = c ? 1 + I.a[o + 3] : 0; if (cnt[t] >= im[t].instanceMatrix.count) continue; let y = this.G.H(x, z) + (c ? 0.1 : 0.03); this.q.setFromAxisAngle(this.up, yaw); const f = this.down.get(id); if (f) { const e = 1 - (1 - f.t) * (1 - f.t); this.qa.setFromAxisAngle(this.ax.set(f.dz, 0, -f.dx), 1.46 * e); this.q.premultiply(this.qa); y += 0.08 * e; }
        this.P.set(x, y, z); im[t].setMatrixAt(cnt[t]++, this.m4.compose(this.P, this.q, this.S)); } im.forEach((m, i) => { m.count = cnt[i]; m.instanceMatrix.needsUpdate = true; }); }
    if (Math.hypot(this.lastP.x - px, this.lastP.y - pz) > 20) { this.lastP.set(px, pz); { const L = this.lampAt, near: [number, number][] = []; for (let i = 0; i < L.length; i += 3) { const d = Math.hypot(L[i] - px, L[i + 2] - pz); if (d < 330) near.push([d, i]); } near.sort((u, v) => u[0] - v[0]); let c = 0; for (const [, i] of near) { if (c >= this.pool.instanceMatrix.count) break; const x = L[i], y = L[i + 1], z = L[i + 2], G = this.G, el = Math.abs(G.H(x, z) - y) > 0.8, N = el ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(G.H(x - 4, z) - G.H(x + 4, z), 8, G.H(x, z - 4) - G.H(x, z + 4)).normalize(); this.q.setFromUnitVectors(this.up, N); this.pool.setMatrixAt(c++, this.m4.compose(this.P.set(x, y + 0.17, z), this.q, this.S)); } this.pool.count = c; this.pool.instanceMatrix.needsUpdate = true; } }
  }
  /** gece: durak levhaları ışıklı */
  night(n: number) { if (this.signMat) this.signMat.emissiveIntensity = 0.06 + 0.75 * n; this.poolMat.opacity = n * 0.5; this.haloMat.opacity = n * 0.85; this.pool.visible = this.halo.visible = n > 0.05; }
  /** çarpılabilir parçalar: sarı ayırıcı ve korkuluk (devrilir, hasar verir), direkler (sağlam) */
  query(x: number, z: number, out: PropHit[]) {
    const ci = Math.floor(x / 12), cj = Math.floor(z / 12);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = this.cells.get((ci + a) * 100003 + cj + b); if (!l) continue; for (const id of l) { if (this.down.has(id)) continue; const c = id >= 1e6 ? 1 : 0, I = this.inst[c], o = (id % 1e6) * I.stride, ix = I.a[o] / 100, iz = I.a[o + 1] / 100; if (Math.abs(ix - x) > 5 || Math.abs(iz - z) > 5) continue;
      out.push({ x: ix, z: iz, y: this.G.H(ix, iz), r: c ? 0.75 : 0.4, solid: false, slow: c ? 0.07 : 0.12, dmg: c ? 2 : 3, hit: (dx, dz, speed) => { if (this.down.has(id)) return; this.down.set(id, { dx, dz, t: 0 }); this.anim++; this.onKnock?.(speed); } }); } }
    const pk = this.poleCells(); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const i of pk.get((ci + a) * 100003 + cj + b) || []) { const ix = this.D.poles[i] / 100, iz = this.D.poles[i + 1] / 100; if (Math.abs(ix - x) < 6 && Math.abs(iz - z) < 6) out.push({ x: ix, z: iz, y: this.D.poles[i + 2] / 100, r: 0.17, solid: true, slow: 0, dmg: 0 }); }
  }
  private pc: Map<number, number[]> | null = null;
  private poleCells() { if (!this.pc) { this.pc = new Map(); for (let i = 0; i < this.D.poles.length; i += 8) { const k = Math.floor(this.D.poles[i] / 1200) * 100003 + Math.floor(this.D.poles[i + 1] / 1200); let l = this.pc.get(k); if (!l) this.pc.set(k, (l = [])); l.push(i); } } return this.pc; }
  tick(dt: number, px: number, pz: number, far: number, r: THREE.WebGLRenderer) { if (!this.anim) return; let n = 0; for (const d of this.down.values()) if (d.t < 1) { d.t = Math.min(1, d.t + dt * 3); if (d.t < 1) n++; } this.anim = n; this.update(px, pz, far, r, true); }
}
