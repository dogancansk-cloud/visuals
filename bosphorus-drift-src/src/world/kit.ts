// Boyalı dünya araç takımı: dört pist ortak kullanır. Gök, deniz, arazi, ağaç, ev, seyirci ve parça birleştirici.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TX, MEAN, chunk, lamVC, own, paint, shadeColor, vertexAO, type PaintOpt } from '../look';
import { bakeParts } from '../track';
import { todU, TOD_GLSL } from '../tod';
import { facadeMat, facadeUniforms } from './facade';
import { trackCull } from '../cells';
import BWorker from './buildings.worker.ts?worker';

export type Part = [THREE.BufferGeometry, number];
// ---------------------------------------------------------------- kısa geometri yardımcıları (hepsi yerel, +y yukarı)
export const S = (r: number, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, w = 10, h = 7) => { const g = new THREE.SphereGeometry(r, w, h); g.scale(sx, sy, sz); g.translate(x, y, z); return g; };
export const C = (a: number, b: number, h: number, x = 0, y = 0, z = 0, s = 10) => new THREE.CylinderGeometry(a, b, h, s).translate(x, y, z);
/** pahlı kutu; pah 0.03 ve altıysa düz kutu (12 üçgen) */
export const K = (x: number, y: number, z: number, px = 0, py = 0, pz = 0, b = 0.05, w = 0) => b <= 0.03 ? new THREE.BoxGeometry(x, y, z).toNonIndexed().translate(px, py, pz) : chunk(x, y, z, b, w, Math.abs(Math.round((px * 3 + py * 7 + pz * 11 + x) * 100)) + 9).translate(px, py, pz);
export const cone = (r: number, h: number, x = 0, y = 0, z = 0, s = 9) => new THREE.ConeGeometry(r, h, s).translate(x, y, z);
/** beş yüzlü ince kutu (arka yüz yok): duvara yapışık süsler için */
export function slab(w: number, h: number, d: number, x = 0, y = 0, z = 0) { const g = new THREE.BoxGeometry(w, h, d); const ix = Array.from(g.index!.array as Uint16Array); ix.splice(30, 6); g.setIndex(ix); g.translate(x, y, z); return g; }
export const shade = (c: number, k: number) => new THREE.Color(c).multiplyScalar(k).getHex();
export const blend = (a: number, b: number, t: number) => new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();
/** gözü: kemerli pencere/kapı biçimi (alt kenar y0, düz kısım h, yarım genişlik a); sivri: Osmanlı kemeri */
export function archShape(a: number, h: number, pointed = 0.25, n = 6) { const s = new THREE.Shape(); s.moveTo(-a, 0); s.lineTo(-a, h); for (let k = 1; k < 2 * n; k++) { const t = Math.PI - (k / (2 * n)) * Math.PI, c = Math.cos(t), q = Math.sin(t); s.lineTo(c * a, h + q * a * (1 + pointed * (1 - Math.abs(c)))); } s.lineTo(a, h); s.lineTo(a, 0); s.lineTo(-a, 0); return s; }
/** ince üçgen örgüsüyle duvara yapışık kemerli yüz (yüzü +z) */
export const archFace = (a: number, h: number, x: number, y: number, z: number, p = 0.25, n = 4) => new THREE.ShapeGeometry(archShape(a, h, p, n)).translate(x, y, z);

// ---------------------------------------------------------------- malzemeler
const DET: Record<string, PaintOpt> = {
  stone: { det: 'stone', scale: 0.32, amt: 0.85 }, plaster: { det: 'plaster', scale: 0.17, amt: 0.95 }, wood: { det: 'wood', scale: 0.55, amt: 0.62 }, tiles: { det: 'tiles', scale: 0.42, amt: 0.95 }, noise: { det: 'noise', scale: 0.55 },
  soft: { det: 'plaster', scale: 0.12, amt: 0.35, mean: MEAN.plaster }, brick: { det: 'brick', scale: 0.33, amt: 0.95 }, leaves: { det: 'leaves', scale: 0.42, amt: 0.9, mean: MEAN.leaves * 0.86 }, bark: { det: 'bark', scale: 0.55, amt: 0.9 },
};
const mats = new Map<string, THREE.MeshLambertMaterial>();
/** köşe renkli boyalı malzeme; 'glass': geceleri yanan pencere, 'lamp': hep yanan, 'shiny' */
export function kitMat(name: string): THREE.MeshLambertMaterial {
  let m = mats.get(name); if (m) return m;
  if (name === 'glass') m = paint(new THREE.MeshLambertMaterial({ vertexColors: true }), { det: 'noise', scale: 0.35, amt: 0.9 }, (sh) => { sh.uniforms.uNight = facadeUniforms.uNight; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += (vec3(1.0, 0.62, 0.26) * 0.75 + vColor.rgb * 0.5) * uNight * (0.55 + 0.45 * sin(floor(vPP.x * 0.31) * 7.3 + floor(vPP.y * 0.33) * 3.1 + floor(vPP.z * 0.31) * 5.7));'); });
  else if (name === 'lamp') m = new THREE.MeshBasicMaterial({ vertexColors: true }) as unknown as THREE.MeshLambertMaterial;
  else if (name === 'iznik') m = paint(new THREE.MeshLambertMaterial({ vertexColors: true }), { det: 'iznik', scale: 0.5, own: true });
  else m = lamVC(DET[name] || DET.noise);
  mats.set(name, m); return m;
}

// ---------------------------------------------------------------- parça birleştirici
interface Bucket { items: { g: THREE.BufferGeometry; m: THREE.Matrix4 }[]; mat: string; s0: number; s1: number }
/** pişmiş parçaları malzeme ve bölgeye göre toplar, sonunda bölge başına tek ağ yapar. Malzeme adı 'wood@60' biçimindeyse o parçalar yalnız 60 m yakındayken çizilir. */
export class Batch {
  private b = new Map<string, Bucket>();
  constructor(private cell = 90, private far = 700) {}
  /** key verilirse bölge odur (ör. pist dilimi), yoksa konuma göre kare */
  add(mat: string, g: THREE.BufferGeometry, m: THREE.Matrix4, key?: string, s0 = -1, s1 = -1) {
    const e = m.elements, k = `${mat}|${key ?? `${Math.floor(e[12] / this.cell)},${Math.floor(e[14] / this.cell)}`}`; let q = this.b.get(k); if (!q) this.b.set(k, (q = { items: [], mat, s0: 1e9, s1: -1e9 }));
    q.items.push({ g, m: m.clone() }); if (s0 >= 0) { q.s0 = Math.min(q.s0, s0); q.s1 = Math.max(q.s1, s1); }
  }
  /** yerel parçaları gölgeleyip ekler */
  put(mat: string, parts: Part[], m: THREE.Matrix4, o: { ground?: number; k?: number; floor?: number } = {}, key?: string, s0 = -1, s1 = -1) { if (parts.length) this.add(mat, bakeParts(parts, o), m, key, s0, s1); }
  flush(scene: THREE.Object3D, o: { cast?: boolean | ((mat: string) => boolean); track?: { len: number; reach: number } } = {}) {
    const nm = new THREE.Matrix3();
    for (const q of this.b.values()) {
      let n = 0; for (const it of q.items) n += it.g.attributes.position.count; const P = new Float32Array(n * 3), N = new Int8Array(n * 4), A = new Uint16Array(n * 4); let o0 = 0;
      for (const { g, m } of q.items) {
        const n0 = g.attributes.position.count, p = g.attributes.position.array, r = g.attributes.normal.array, c = g.attributes.color.array, flip = m.determinant() < 0, E = m.elements, F = nm.getNormalMatrix(m).elements;
        for (let i = 0; i < n0; i++) {
          const j = (flip ? i - (i % 3) + ((3 - (i % 3)) % 3) : i) * 3, d = o0 + i, d3 = d * 3, d4 = d * 4, x = p[j], y = p[j + 1], z = p[j + 2], a = r[j], b = r[j + 1], e = r[j + 2];
          P[d3] = E[0] * x + E[4] * y + E[8] * z + E[12]; P[d3 + 1] = E[1] * x + E[5] * y + E[9] * z + E[13]; P[d3 + 2] = E[2] * x + E[6] * y + E[10] * z + E[14];
          const nx = F[0] * a + F[3] * b + F[6] * e, ny = F[1] * a + F[4] * b + F[7] * e, nz = F[2] * a + F[5] * b + F[8] * e, l = 127 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1); N[d4] = nx * l; N[d4 + 1] = ny * l; N[d4 + 2] = nz * l;
          for (let q2 = 0; q2 < 3; q2++) { const t = c[j + q2]; A[d4 + q2] = (t < 0 ? 0 : t > 1 ? 1 : t) * 65535; } A[d4 + 3] = 65535;
        }
        o0 += n0;
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(A, 4, true)); g.computeBoundingSphere();
      const [mat, rs] = q.mat.split('@'), near = rs ? Number(rs) : 0, me = new THREE.Mesh(g, kitMat(mat)); me.receiveShadow = mat !== 'lamp'; me.castShadow = mat !== 'lamp' && (typeof o.cast === 'function' ? o.cast(mat) : o.cast ?? true); me.matrixAutoUpdate = false; me.name = 'yigin'; scene.add(me);
      trackCull(me, o.track && q.s1 >= 0 ? { s0: q.s0, s1: q.s1, len: o.track.len, reach: near || o.track.reach } : null, near || this.far);
    }
    this.b.clear();
  }
}
/** konum + yön + ölçek matrisi (yaw: +x'in dünya açısı) */
export function mat4(x: number, y: number, z: number, yaw = 0, s = 1) { const m = new THREE.Matrix4().makeRotationY(-yaw); if (s !== 1) m.scale(new THREE.Vector3(s, s, s)); m.setPosition(x, y, z); return m; }

// ---------------------------------------------------------------- gök ve deniz
const VSKY = 'varying vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }';
/** boyanmış bulut haritalı gök küresi */
export function skyDome(scene: THREE.Scene, skyMats: THREE.ShaderMaterial[], sun: THREE.Vector3) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: sun }, rain: { value: 0 }, tod: todU, t: { value: 0 }, tC: { value: TX.clouds } }, vertexShader: VSKY,
    fragmentShader: TOD_GLSL + `uniform vec3 sun; uniform float rain, t; uniform sampler2D tC; varying vec3 vP;
        void main(){
          vec3 D = normalize(vP); float h = D.y, s = max(0.0, dot(D, sun));
          vec3 c = mix(vec3(0.52, 0.84, 1.0), vec3(0.16, 0.55, 1.0), smoothstep(0.02, 0.32, h)); c = mix(c, vec3(0.03, 0.26, 0.82), smoothstep(0.28, 0.9, h)); c = mix(c, vec3(1.0, 0.93, 0.76), smoothstep(0.16, -0.03, h) * 0.55);
          c += vec3(1.0, 0.86, 0.55) * pow(s, 6.0) * 0.28 + vec3(1.0, 0.95, 0.8) * pow(s, 420.0) * 2.4;
          if (h < -0.02) c = mix(vec3(0.75, 0.90, 0.98), vec3(0.30, 0.60, 0.85), smoothstep(-0.02, -0.2, h));
          c = todSky(c, D, sun);
          // bulutlar: ışık yüzü sıcak, gölge yüzü mor
          float u = atan(D.z, D.x) / 6.2831853; vec2 q = vec2(u * 1.0 + t * 0.0006, clamp((h - 0.005) / 0.62, 0.0, 1.0)); vec4 k = texture2D(tC, q); float a = k.r * smoothstep(0.0, 0.05, h) * (1.0 - smoothstep(0.56, 0.62, h));
          float bk = pow(s, 5.0); vec3 lit = mix(vec3(1.0, 0.97, 0.90), mix(vec3(1.0, 0.70, 0.46), vec3(0.24, 0.30, 0.52), tod.y), max(tod.x, tod.y)), shd = mix(vec3(0.52, 0.58, 0.92), mix(vec3(0.52, 0.26, 0.52), vec3(0.05, 0.07, 0.20), tod.y), max(tod.x, tod.y));
          vec3 cc = mix(shd, lit, smoothstep(0.12, 0.88, k.g)) + vec3(1.0, 0.8, 0.5) * bk * (1.0 - k.r * 0.6) * 0.35 * (1.0 - tod.y); cc = mix(cc, c, 0.10 + 0.5 * smoothstep(0.14, 0.0, h)); c = mix(c, cc, a * (1.0 - 0.25 * tod.y));
          vec3 rn = mix(vec3(0.50, 0.53, 0.64), vec3(0.36, 0.38, 0.50), a * (1.0 - k.g)) * (0.85 + 0.25 * h) * (1.0 - 0.7 * tod.y); c = mix(c, rn, rain * 0.9);
          gl_FragColor = vec4(c, 1.0);
        }` });
  skyMats.push(m); const s = new THREE.Mesh(new THREE.SphereGeometry(1800, 48, 32), m); s.renderOrder = -10; s.frustumCulled = false; scene.add(s); return s;
}
/** boyalı deniz: kırık dalga çizgileri, güneş pırıltısı */
export function seaPlane(scene: THREE.Scene, sun: THREE.Vector3, o: { deep?: string; mid?: string; lite?: string; size?: number; /** kırık dalga beyazı ve ufuk yansıması */ foam?: number; sky?: number } = {}) {
  const g = new THREE.PlaneGeometry(o.size || 6000, o.size || 6000, 1, 1); g.rotateX(-Math.PI / 2);
  const m = new THREE.ShaderMaterial({ fog: true, uniforms: { tod: todU, rain: { value: 0 }, t: { value: 0 }, sun: { value: sun }, tW: { value: TX.water }, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 1000 } },
    vertexShader: '#include <fog_pars_vertex>\nvarying vec3 vW; void main(){ vW = (modelMatrix * vec4(position,1.0)).xyz; vec4 mvPosition = viewMatrix * vec4(vW,1.0); gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader: `#include <fog_pars_fragment>
        ${TOD_GLSL}
        uniform float t, rain; uniform vec3 sun; uniform sampler2D tW; varying vec3 vW;
        void main(){
          vec3 V = normalize(cameraPosition - vW); float d = distance(cameraPosition, vW), fr = pow(1.0 - max(V.y, 0.0), 4.0);
          vec2 w1 = texture2D(tW, vW.xz / 46.0 + vec2(t * 0.010, -t * 0.006)).rg, w2 = texture2D(tW, vW.zx / 29.0 - vec2(t * 0.013, t * 0.008)).rg; float sw = w1.g * 0.6 + w2.g * 0.4;
          vec3 c = mix(${o.deep || 'vec3(0.01, 0.22, 0.46)'}, ${o.mid || 'vec3(0.03, 0.46, 0.66)'}, smoothstep(0.25, 0.75, sw)); c = mix(c, ${o.lite || 'vec3(0.16, 0.72, 0.80)'}, smoothstep(0.62, 0.9, sw) * 0.7); c = mix(c, vec3(0.45, 0.78, 0.98), fr * ${(o.sky ?? 0.6).toFixed(2)});
          float foam = max(w1.r * w2.g, w2.r * w1.g) * ${(1.5 * (o.foam ?? 1)).toFixed(2)} * (1.0 - smoothstep(120.0, 520.0, d)); c = mix(c, vec3(0.86, 0.97, 1.0), clamp(foam, 0.0, 0.85));
          vec3 N = normalize(vec3((w1.g - 0.5) * 0.5, 1.0, (w2.g - 0.5) * 0.5)); float gl = pow(max(0.0, dot(reflect(-V, N), sun)), 70.0); c += vec3(1.0, 0.92, 0.7) * gl * 1.6 * (1.0 - rain);
          c = mix(c, mix(vec3(0.10, 0.24, 0.34), vec3(0.36, 0.52, 0.60), clamp(sw * 0.8 + foam * 0.6 + fr * 0.4, 0.0, 1.0)), rain * 0.8); c = todSea(c); gl_FragColor = vec4(c, 1.0);
        #include <fog_fragment>
        }` });
  const sea = new THREE.Mesh(g, m); scene.add(sea); return sea;
}
/** kıyı köpüğü: çizgi boyunca oynayan beyaz şerit (pts: x,z çiftleri; genişlik dışa doğru) */
export function foamMat(uT: { value: number }) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, uniforms: { t: uT, tod: todU, tW: { value: TX.water }, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 1000 } }, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: '#include <fog_pars_vertex>\nvarying vec2 vU; void main(){ vU = uv; vec4 mvPosition = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader: `#include <fog_pars_fragment>
      uniform float t; uniform vec2 tod; uniform sampler2D tW; varying vec2 vU;
      void main(){ float n = texture2D(tW, vec2(vU.x * 0.11 + t * 0.012, vU.y * 0.22 - t * 0.03)).g, n2 = texture2D(tW, vec2(vU.x * 0.05 - t * 0.02, 0.3)).g, e = 0.30 + 0.42 * n2 + 0.10 * sin(t * 1.3 + vU.x * 0.4);
        float a = smoothstep(e, e - 0.10, vU.y + (n - 0.5) * 0.7) * 0.9, b = smoothstep(0.10, 0.02, abs(vU.y - e - 0.22 - (n - 0.5) * 0.4)) * 0.45; a = max(a, b) * smoothstep(1.0, 0.86, vU.y);
        gl_FragColor = vec4(mix(vec3(0.94, 0.99, 1.0), vec3(1.0, 0.80, 0.70), tod.x) * (1.0 - 0.74 * tod.y), a);
      #include <fog_fragment>
      }` });
}

// ---------------------------------------------------------------- arazi: çimen, toprak, taş döşeme karışımı
export function groundMat() {
  const m = new THREE.MeshLambertMaterial();
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { tG: { value: TX.grass }, tP: { value: TX.pave }, tD: { value: TX.dirt }, tN: { value: TX.noise } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aw; varying vec3 vA; varying vec2 vG; varying vec2 vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvA = aw; vG = position.xz; vS = vec2(position.y, normal.y);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tG, tP, tD, tN; varying vec3 vA; varying vec2 vG; varying vec2 vS;').replace('#include <color_fragment>', `#include <color_fragment>
        vec3 nz = texture2D(tN, vG / 17.0).rgb, nz2 = texture2D(tN, vG / 5.0).rgb; vec3 P = texture2D(tP, vG / 4.4).rgb, G = texture2D(tG, vG / 4.0).rgb * vec3(1.12, 1.10, 0.9), E = texture2D(tD, vG / 5.0).rgb;
        float g0 = smoothstep(0.42, 0.58, vA.x + (nz.r - 0.5) * 0.5 + (nz2.g - 0.5) * 0.35), d0 = smoothstep(0.40, 0.62, vA.y + (nz.g - 0.5) * 0.5 + (nz2.r - 0.5) * 0.3); vec3 c = mix(P, E, d0); c = mix(c, G, g0);
        float sl = smoothstep(0.80, 0.60, vS.y + (nz2.g - 0.5) * 0.18); if (sl > 0.01) { // dik yamaç: katman katman boyalı kaya
          vec2 q = vec2(vG.x * 0.72 + vG.y * 0.70, vS.x); vec3 r1 = texture2D(tN, q / vec2(190.0, 120.0)).rgb, r2 = texture2D(tN, q / vec2(58.0, 30.0)).rgb; float st = vS.x * 0.13 + (r1.r - 0.5) * 2.2 + (r2.g - 0.5) * 0.55, b = fract(st), id = fract(sin(floor(st) * 12.9) * 43758.5);
          vec3 K = mix(vec3(0.42, 0.25, 0.20), vec3(0.86, 0.60, 0.38), clamp(r2.r * 0.7 + r1.b * 0.5 + id * 0.35 - 0.25, 0.0, 1.0)); K *= mix(0.45, 1.0, smoothstep(0.0, 0.22, b)); K += vec3(0.20, 0.15, 0.09) * smoothstep(0.74, 0.96, b); float cr = abs(texture2D(tN, q.yx / vec2(60.0, 44.0)).b - 0.5); K *= mix(0.62, 1.0, smoothstep(0.0, 0.05, cr));
          float moss = smoothstep(0.60, 0.72, r1.g + b * 0.12); K = mix(K, vec3(0.22, 0.42, 0.10) * (0.7 + 0.6 * r2.r), moss * 0.75); c = mix(c, K, sl); }
        c *= mix(0.82, 1.14, nz.r); diffuseColor.rgb = c;`);
  };
  return m;
}
/** yükseklik ızgarası: kareler hâlinde ağlar; skip(true) olan hücre çizilmez (delik) */
export function groundMesh(scene: THREE.Object3D, o: { x0: number; z0: number; step: number; nx: number; nz: number; h: (x: number, z: number) => number; w: (x: number, z: number) => [number, number]; skip?: (x: number, z: number, h: number[]) => boolean; tile?: number }) {
  const { nx, nz, step, x0, z0 } = o, P = new Float32Array(nx * nz * 3), A = new Float32Array(nx * nz * 3), N = new Float32Array(nx * nz * 3), H = new Float32Array(nx * nz), v = new THREE.Vector3();
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = x0 + i * step, z = z0 + j * step, k = j * nx + i, [gr, dr] = o.w(x, z); H[k] = o.h(x, z); P.set([x, H[k], z], k * 3); A.set([gr, dr, 0], k * 3); }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i, l = H[j * nx + Math.max(0, i - 1)], r = H[j * nx + Math.min(nx - 1, i + 1)], u = H[Math.max(0, j - 1) * nx + i], d = H[Math.min(nz - 1, j + 1) * nx + i]; v.set((l - r) / (2 * step), 1, (u - d) / (2 * step)).normalize(); N.set([v.x, v.y, v.z], k * 3); }
  const pa = new THREE.BufferAttribute(P, 3), na = new THREE.BufferAttribute(N, 3), aa = new THREE.BufferAttribute(A, 3), m = groundMat(), T = o.tile || 24, out: THREE.Mesh[] = [];
  for (let tj = 0; tj < nz - 1; tj += T) for (let ti = 0; ti < nx - 1; ti += T) {
    const I: number[] = []; let y0 = 1e9, y1 = -1e9; const w = Math.min(T, nx - 1 - ti), h = Math.min(T, nz - 1 - tj);
    for (let j = tj; j < tj + h; j++) for (let i = ti; i < ti + w; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1, hh = [H[a], H[b], H[c], H[d]]; if (o.skip?.(x0 + (i + 0.5) * step, z0 + (j + 0.5) * step, hh)) continue; for (const q of hh) { y0 = Math.min(y0, q); y1 = Math.max(y1, q); } if ((i + j) % 2) I.push(a, c, b, b, c, d); else I.push(a, c, d, a, d, b); }
    if (!I.length) continue; const g = new THREE.BufferGeometry(); g.setAttribute('position', pa); g.setAttribute('normal', na); g.setAttribute('aw', aa); g.setIndex(I); const cx = x0 + (ti + w / 2) * step, cz = z0 + (tj + h / 2) * step; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, (y0 + y1) / 2, cz), Math.hypot((w * step) / 2, (h * step) / 2, (y1 - y0) / 2) + 1);
    const me = new THREE.Mesh(g, m); me.receiveShadow = true; me.renderOrder = 1; scene.add(me); out.push(me);
  }
  return out;
}

// ---------------------------------------------------------------- ağaçlar
export interface TreeSet { kinds: { g: THREE.BufferGeometry; /** uzak hali */ lo: THREE.BufferGeometry; h: number; tr: number }[]; leaf: THREE.MeshLambertMaterial; bark: THREE.MeshLambertMaterial; trunk: THREE.BufferGeometry; palm: THREE.BufferGeometry; palmTrunk: THREE.BufferGeometry }
/** çınar 0, erguvan 1, servi 2, zeytin 3, fıstık çamı 4: yaprak dokulu taçlar, kıvrık gövde, köşe gölgesi */
export function treeSet(uT: { value: number }): TreeSet {
  let det = 2; const blob = (r: number, x: number, y: number, z: number, sy = 0.86, sd = 1) => { const g = new THREE.IcosahedronGeometry(r, det), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = Math.sin(v.x * 3.1 / r + sd) * Math.sin(v.y * 2.7 / r + sd * 2) * Math.sin(v.z * 3.3 / r + sd * 3); v.multiplyScalar(1 + n * 0.16); p.setXYZ(i, v.x + x, v.y * sy + y, v.z + z); } g.computeVertexNormals(); /* yumuşak gölge: küre normali */ const N = g.attributes.normal; for (let i = 0; i < p.count; i++) { v.set(p.getX(i) - x, (p.getY(i) - y) / sy, p.getZ(i) - z).normalize(); N.setXYZ(i, v.x, v.y, v.z); } return g; };
  const spire = (r: number, h: number, y: number) => { const g = new THREE.SphereGeometry(1, det > 1 ? 10 : 6, det > 1 ? 9 : 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const yy = p.getY(i), t = (yy + 1) / 2, k = Math.pow(Math.max(0, Math.sin(Math.min(1, t * 1.02) * Math.PI)), 0.55) * (1.15 - t * 0.75) * r * (1 + 0.10 * Math.sin(yy * 14 + p.getX(i) * 6)); const a = Math.atan2(p.getZ(i), p.getX(i)); p.setXYZ(i, Math.cos(a) * k, y + t * h, Math.sin(a) * k); } g.computeVertexNormals(); return g.toNonIndexed(); };
  const finish = (list: THREE.BufferGeometry[], lo: number, mid: number, hi: number) => { const ao = vertexAO(list, { k: 0.55, floor: 0.4 }), A = new THREE.Color(lo), B = new THREE.Color(mid), D = new THREE.Color(hi), c = new THREE.Color(); let y0 = 1e9, y1 = -1e9; for (const g of list) { g.deleteAttribute('uv'); g.computeBoundingBox(); y0 = Math.min(y0, g.boundingBox!.min.y); y1 = Math.max(y1, g.boundingBox!.max.y); }
    list.forEach((g, n) => { const p = g.attributes.position, N = g.attributes.normal, a = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const t = Math.min(1, Math.max(0, (p.getY(i) - y0) / (y1 - y0) * 0.6 + (N.getY(i) * 0.5 + 0.5) * 0.5)); if (t < 0.5) c.lerpColors(A, B, t * 2); else c.lerpColors(B, D, t * 2 - 1); a.set([c.r, c.g, c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(shadeColor(a, ao[n]), 3)); }); return mergeGeometries(list)!; };
  const build = () => [
    { g: finish([blob(1.25, 0, 0.9, 0, 0.8, 1), blob(0.95, 1.0, 0.35, 0.2, 0.8, 2), blob(0.95, -0.85, 0.3, 0.55, 0.8, 3), blob(0.9, -0.2, 0.3, -1.0, 0.8, 4), blob(0.8, 0.45, 0.2, 0.95, 0.8, 5)], 0x1c6a3c, 0x4bb33c, 0xc4e84e), h: 3.0, tr: 1 },
    { g: finish([blob(1.0, 0, 0.7, 0, 0.9, 6), blob(0.8, 0.8, 0.25, -0.3, 0.85, 7), blob(0.8, -0.7, 0.2, 0.3, 0.85, 8), blob(0.7, 0.1, 0.1, 0.8, 0.85, 9)], 0x8a2f86, 0xe85aa8, 0xffb8d8), h: 2.5, tr: 0.9 }, // erguvan
    { g: finish([spire(0.85, 6.6, -2.4)], 0x124a3a, 0x23804a, 0x7cc05a), h: 2.6, tr: 0.7 }, // servi
    { g: finish([blob(1.15, 0, 0.8, 0, 0.75, 10), blob(0.9, 0.95, 0.3, 0.4, 0.75, 11), blob(0.85, -0.8, 0.35, -0.5, 0.75, 12)], 0x3a6a3a, 0x86b84a, 0xe6e86a), h: 2.7, tr: 1 },
    { g: finish([blob(1.35, 0, 0.55, 0, 0.42, 13), blob(1.0, 1.05, 0.35, 0.3, 0.40, 14), blob(1.0, -0.95, 0.3, -0.35, 0.40, 15), blob(0.9, 0.1, 0.28, 1.05, 0.40, 16)], 0x14502e, 0x2f8a42, 0x9ad85a), h: 4.6, tr: 0.95 }, // fıstık çamı
  ], near = build(); det = 1; const low = build(), kinds = near.map((k, i) => ({ ...k, lo: low[i].g }));
  const trunk = new THREE.CylinderGeometry(0.17, 0.42, 3.4, 9, 6); { const p = trunk.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 1.7, t = y / 3.4, a = Math.atan2(p.getZ(i), p.getX(i)), f = 1 + Math.exp(-y * 2.6) * (0.55 + 0.35 * Math.cos(a * 4)); p.setXYZ(i, p.getX(i) * f + Math.sin(t * 2.6) * 0.22, y - 0.15, p.getZ(i) * f + Math.sin(t * 3.4 + 1) * 0.16); } trunk.computeVertexNormals(); }
  const sway = (sh: THREE.WebGLProgramParametersWithUniforms) => { sh.uniforms.uT = uT; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n{ float ph = instanceMatrix[3].x * 0.3 + instanceMatrix[3].z * 0.4, k = max(0.0, position.y + 0.8) * 0.045; transformed.x += sin(uT * 1.7 + ph + position.y) * k; transformed.z += cos(uT * 1.3 + ph + position.x) * k; }\n#endif'); };
  const leaf = paint(new THREE.MeshLambertMaterial({ vertexColors: true }), { det: 'leaves', scale: 0.42, amt: 0.92, mean: MEAN.leaves * 0.86 }, sway);
  // palmiye: hafif eğri, halkalı gövde; kıvrılan dilimli yapraklar
  const pt: Part[] = []; for (let k = 0; k < 9; k++) pt.push([C(0.30 - k * 0.012, 0.23 - k * 0.010, 0.80, Math.sin(k * 0.16) * 0.5, 0.36 + k * 0.76, 0, 8), k % 2 ? 0xa87a4a : 0x8f6238]);
  const fr: Part[] = []; for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + (k % 2) * 0.2, up = k % 2 ? 0.55 : 0.15, L = 6, w0 = 0.62, P: number[] = []; const pt2 = (t: number) => [Math.cos(a) * t * 3.6, 6.95 + up * Math.sin(t * 2.2) * 2.0 - t * t * 2.4, Math.sin(a) * t * 3.6]; for (let q = 0; q < L; q++) { const t0 = q / L, t1 = (q + 1) / L, A = pt2(t0), B = pt2(t1), wa = w0 * Math.sin(Math.min(1, t0 * 1.25 + 0.12) * Math.PI) ** 0.6 * 0.9 + 0.03, wb = q === L - 1 ? 0.02 : w0 * Math.sin(Math.min(1, t1 * 1.25 + 0.12) * Math.PI) ** 0.6 * 0.9 + 0.03, nx = -Math.sin(a), nz = Math.cos(a); for (const s of [-1, 1]) { const a2 = [A[0] + nx * wa * s, A[1] - wa * 0.55, A[2] + nz * wa * s], b2 = [B[0] + nx * wb * s, B[1] - wb * 0.55, B[2] + nz * wb * s]; if (s > 0) P.push(...A, ...a2, ...b2, ...A, ...b2, ...B, ...A, ...b2, ...a2, ...A, ...B, ...b2); else P.push(...A, ...b2, ...a2, ...A, ...B, ...b2, ...A, ...a2, ...b2, ...A, ...b2, ...B); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); fr.push([g, k % 2 ? 0x4fbf3c : 0x2f9a40]); } for (let k = 0; k < 5; k++) fr.push([S(0.2, 0.5 + Math.cos(k * 1.26) * 0.3, 6.7, Math.sin(k * 1.26) * 0.3, 1, 1, 1, 6, 5), 0xd8862a]);
  return { kinds, leaf, bark: own('bark', 0.55, 0xffffff), trunk, palm: bakeParts(fr.map(([g, c]) => [g.translate(g.attributes.position.count > 100 ? 0.48 : 0, 0, 0), c]), { k: 0.3, floor: 0.5 }), palmTrunk: bakeParts(pt, { ground: 0, k: 0.5 }) };
}
export interface TreeSpot { x: number; y: number; z: number; s: number; k: number }
/** ağaçları örneklenmiş ağlar olarak diker (k: 0-4 taç türü, 5 palmiye) */
export function plantTrees(scene: THREE.Object3D, set: TreeSet, spots: TreeSpot[], seed = 7) {
  let sd = seed; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647), m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), w = new THREE.Vector3();
  const crowned = spots.filter((t) => t.k < 5), tm = new THREE.InstancedMesh(set.trunk, set.bark, Math.max(1, crowned.length)); let ti = 0;
  set.kinds.forEach((Kd, kk) => {
    const list = crowned.filter((t) => t.k === kk); if (!list.length) return; const im = new THREE.InstancedMesh(Kd.g, set.leaf, list.length);
    list.forEach((t, k) => { const s = t.s * (kk === 2 ? 0.8 : 1), H = Kd.h * (0.85 + s * 0.12) * (kk === 4 ? 1 + s * 0.12 : 1); q.setFromAxisAngle(up, rnd() * 6.28); im.setMatrixAt(k, m.compose(v.set(t.x, t.y + H + (kk === 2 ? 0 : s * 0.35), t.z), q, w.set(s, s * (0.95 + rnd() * 0.15), s))); im.setColorAt(k, c.setRGB(0.88 + rnd() * 0.24, 0.90 + rnd() * 0.2, 0.86 + rnd() * 0.2)); const tr = Kd.tr * Math.max(0.8, s * 0.55); tm.setMatrixAt(ti++, m.compose(v.set(t.x, t.y, t.z), q, w.set(tr, (H + s * 0.3) / 3.1, tr))); });
    im.userData.lo = Kd.lo; im.userData.loAt = 60; im.userData.far = 1100; im.castShadow = true; im.frustumCulled = false; scene.add(im);
  });
  tm.count = ti; tm.userData.far = 420; tm.castShadow = true; tm.receiveShadow = true; tm.frustumCulled = false; if (ti) scene.add(tm);
  const pl = spots.filter((t) => t.k === 5); if (pl.length) { const a = new THREE.InstancedMesh(set.palm, set.leaf, pl.length), b = new THREE.InstancedMesh(set.palmTrunk, lamVC({ det: 'bark', scale: 0.6, amt: 0.5 }), pl.length); pl.forEach((t, k) => { q.setFromAxisAngle(up, rnd() * 6.28); m.compose(v.set(t.x, t.y, t.z), q, w.set(t.s, t.s * (0.92 + rnd() * 0.16), t.s)); a.setMatrixAt(k, m); b.setMatrixAt(k, m); }); for (const x of [a, b]) { x.castShadow = true; x.frustumCulled = false; scene.add(x); } }
}

// ---------------------------------------------------------------- evler: Galata'daki bina üreticisiyle aynı cepheler
export interface House { x: number; z: number; y: number; ang: number; L: number; W: number; h: number; rh?: number; /** çatı: 1 kırma, 2 beşik */ roof?: number; wall?: string; roofC?: string; /** ahşap kaplama */ wood?: boolean; /** cumba bu kenarda: 0 ön (+W yönü) */ front?: boolean; lod?: number; seed?: number; noShop?: boolean }
export function buildHouses(scene: THREE.Object3D, list: House[], far = 900): Promise<void> {
  if (!list.length) return Promise.resolve();
  const cells = new Map<string, House[]>(); for (const h of list) { const k = `${Math.floor(h.x / 120)},${Math.floor(h.z / 120)},${h.lod ?? 1}`; (cells.get(k) || cells.set(k, []).get(k)!).push(h); }
  const mat = facadeMat(), ghost = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }), w = new BWorker(); let left = cells.size;
  return new Promise((res) => {
    w.onmessage = (e) => {
      const d = e.data as { pos: Float32Array; nor: Float32Array; col: Float32Array; fac: Float32Array; sh: Float32Array };
      if (d.pos.length) {
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(d.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(d.nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(d.col, 3)); g.setAttribute('fac', new THREE.BufferAttribute(d.fac, 4)); g.computeBoundingSphere();
        const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; m.receiveShadow = true; scene.add(m); trackCull(m, null, far);
        if (d.sh.length) { const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(d.sh, 3)); const s = new THREE.Mesh(sg, ghost); s.matrixAutoUpdate = false; s.castShadow = true; s.renderOrder = 50; scene.add(s); }
      }
      if (--left === 0) { w.terminate(); res(); }
    };
    w.onerror = () => { w.terminate(); res(); };
    for (const l of cells.values()) w.postMessage({ type: 'houses', list: l, lod: l[0].lod ?? 1 });
  });
}

// ---------------------------------------------------------------- seyirci martı ve kediler (+x'e bakar)
const critters = new Map<number, THREE.BufferGeometry>();
export function critterGeo(kind: number) {
  let g = critters.get(kind); if (g) return g; const Kk = 0x1f1a26, parts: Part[] = [];
  if (kind === 0) { parts.push([S(0.36, 0, 0.44, 0, 0.92, 1.05, 0.86, 9, 7), 0xffffff], [S(0.31, 0.03, 1.02, 0, 1, 0.96, 1.02, 10, 7), 0xffffff], [new THREE.ConeGeometry(0.11, 0.38, 7).rotateZ(-Math.PI / 2 - 0.1).translate(0.43, 0.96, 0), 0xffb01e], [S(0.045, 0.50, 0.90, 0, 1, 0.8, 1, 5, 4), 0xe5342b]); for (const s of [-1, 1]) parts.push([S(0.22, -0.04, 0.62, 0, 0.75, 0.32, 1.3, 7, 5).rotateX(s * 0.95).translate(0, s > 0 ? 0.28 : 0.28, s * 0.52), 0x9fb4cc], [S(0.055, 0.27, 1.09, s * 0.14, 0.6, 1.25, 1, 6, 5), Kk], [C(0.03, 0.03, 0.16, 0.02, 0.06, s * 0.12, 4), 0xffa01e], [K(0.18, 0.05, 0.14, 0.06, 0.02, s * 0.12, 0.01), 0xffa01e]); }
  else { const c = [0, 0xff9a3c, 0xa9a7b0, 0x4a4458][kind], d = shade(c, 0.66), W = 0xfff6e8; parts.push([S(0.34, 0, 0.42, 0, 0.92, 1.05, 0.88, 9, 7), c], [S(0.33, 0.03, 0.99, 0, 0.95, 0.90, 1.14, 10, 7), c], [S(0.21, 0.17, 0.42, 0, 0.6, 1.1, 0.9, 7, 5), W], [S(0.035, 0.375, 0.92, 0, 1, 1, 1, 5, 4), 0xff8fab]); for (const s of [-1, 1]) { parts.push([new THREE.ConeGeometry(0.13, 0.28, 4).rotateY(Math.PI / 4).rotateX(s * 0.3).translate(0, 1.32, s * 0.21), c], [new THREE.ConeGeometry(0.07, 0.17, 4).rotateY(Math.PI / 4).rotateX(s * 0.3).translate(0.045, 1.30, s * 0.21), 0xff8fab], [S(0.10, 0.28, 0.89, s * 0.075, 0.8, 0.7, 1, 6, 5), W], [S(0.075, 0.275, 1.05, s * 0.15, 0.6, 1.1, 1, 7, 6), 0xffffff], [S(0.045, 0.315, 1.05, s * 0.145, 0.6, 1.3, 0.8, 6, 5), Kk], [S(0.10, 0.22, 0.12, s * 0.14, 1.2, 0.7, 1, 6, 4), W], [S(0.085, 0.20, 0.60, s * 0.27, 1, 1.5, 1, 6, 5), c]); } for (let k = 0; k < 4; k++) parts.push([S(0.075, -0.32 - Math.sin(k * 0.6) * 0.14, 0.2 + k * 0.17, 0, 1, 1.25, 1, 5, 4), k % 2 ? d : c]); for (let k = 0; k < 2; k++) parts.push([K(0.05, 0.05, 0.30 - k * 0.06, -0.10 - k * 0.12, 1.27 - k * 0.07, 0, 0.01), d]); }
  g = bakeParts(parts, { ground: 0, k: 0.55, floor: 0.42 }); critters.set(kind, g); return g;
}
export interface CritterSpot { p: THREE.Vector3; yaw: number; k: number; s?: number }
/** yaklaşınca coşan seyirciler */
export function critterCrowd(scene: THREE.Object3D, spots: CritterSpot[], uTime: { value: number }, uPlayer: { value: THREE.Vector3 }, cast: boolean) {
  const mat = paint(new THREE.MeshLambertMaterial({ vertexColors: true }), { det: 'fur', scale: 0.9, amt: 0.55, mean: 0.5, obj: true, rim: 0.6 }, (sh) => { sh.uniforms.uTime = uTime; sh.uniforms.uPlayer = uPlayer; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform vec3 uPlayer;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ float ph = instanceMatrix[3].x * 0.71 + instanceMatrix[3].z * 1.31, cheer = 1.0 - smoothstep(8.0, 28.0, distance(instanceMatrix[3].xz, uPlayer.xz)), q = sin(uTime * (4.0 + cheer * 5.0) + ph), j = abs(q); transformed.y *= 1.0 - 0.10 * (1.0 - j) * (0.3 + cheer); transformed.y += j * (0.10 + cheer * 0.45); transformed.z += q * 0.10 * cheer * position.y; }'); });
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3();
  for (const kind of new Set(spots.map((s) => s.k))) { const list = spots.filter((s) => s.k === kind), im = new THREE.InstancedMesh(critterGeo(kind), mat, list.length); list.forEach((s, k) => { q.setFromAxisAngle(up, -s.yaw); const sc = s.s ?? 1; im.setMatrixAt(k, m.compose(s.p, q, v.set(sc, sc, sc))); }); im.userData.lo = critterLow(kind); im.userData.loAt = 42; im.userData.far = 190; im.castShadow = cast; im.receiveShadow = true; im.frustumCulled = false; scene.add(im); }
}
const critterLow = (kind: number) => { const c = [0xffffff, 0xff9a3c, 0xa9a7b0, 0x4a4458][kind], P: Part[] = [[S(0.36, 0, 0.44, 0, 0.92, 1.05, 0.88, 6, 4), c], [S(0.33, 0.03, 1.0, 0, 1, 0.93, 1.06, 6, 4), c]]; if (kind) P.push([S(0.2, 0.2, 0.44, 0, 0.6, 1.1, 0.9, 5, 3), 0xfff6e8], ...[-1, 1].map((s) => [new THREE.ConeGeometry(0.13, 0.28, 3).translate(0, 1.32, s * 0.21), c] as Part)); else P.push([new THREE.ConeGeometry(0.11, 0.38, 4).rotateZ(-Math.PI / 2 - 0.1).translate(0.43, 0.96, 0), 0xffb01e], ...[-1, 1].map((s) => [S(0.22, -0.04, 0.62, s * 0.34, 0.75, 1.0, 0.4, 5, 3), 0x9fb4cc] as Part)); return bakeParts(P, { ground: 0, k: 0.5, floor: 0.45 }); };
