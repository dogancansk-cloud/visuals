// Deniz (Haliç, Boğaz, Marmara): kamerayı izleyen tek düzlem. Su yüzeyi gökyüzünü ve kıyıyı yansıtır (bakış yatıklaştıkça daha çok),
// dalgalar dört ayrı ölçekte kayan pürüz dokusundan gelir, güneşe (gece aya) doğru yakamoz oluşur.
import * as THREE from 'three';
import type { Env } from '../env';

function noiseNormal(size: number) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d')!; const img = g.createImageData(size, size);
  const h = new Float32Array(size * size);
  for (let o = 0; o < 4; o++) { const f = 4 << o, amp = 1 / (o + 1); const r: number[] = []; for (let i = 0; i < (f + 1) * (f + 1); i++) r.push(Math.random()); for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const fx = (x / size) * f, fy = (y / size) * f, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j; const A = r[j * (f + 1) + i], B = r[j * (f + 1) + ((i + 1) % f)], C = r[((j + 1) % f) * (f + 1) + i], D = r[((j + 1) % f) * (f + 1) + ((i + 1) % f)]; const s = (q: number) => q * q * (3 - 2 * q); h[y * size + x] += (A * (1 - s(u)) + B * s(u)) * (1 - s(v)) * amp + (C * (1 - s(u)) + D * s(u)) * s(v) * amp; } }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const dx = h[y * size + ((x + 1) % size)] - h[y * size + ((x - 1 + size) % size)], dy = h[((y + 1) % size) * size + x] - h[((y - 1 + size) % size) * size + x]; const k = (y * size + x) * 4; img.data[k] = 128 + dx * 160; img.data[k + 1] = 128 + dy * 160; img.data[k + 2] = 255; img.data[k + 3] = 255; }
  g.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t;
}

export class Sea {
  readonly mesh: THREE.Mesh; /** havuz ve göletlerin durgun suyu (ponds.ts): aynı su, küçük dalga, açık renk */ readonly still: THREE.MeshStandardMaterial; private D: Record<string, THREE.IUniform>; private U: Record<string, THREE.IUniform>;
  private deep = new THREE.Color(); private tmp = new THREE.Color();
  constructor(phone: boolean) {
    const tex = noiseNormal(phone ? 128 : 256); tex.anisotropy = phone ? 2 : 8;
    // su, fiziksel malzemedir: yansıması HDRI gökyüzünden ve (ekranda görünüyorsa) kıyıdaki yapılardan gelir, güneş ve ay dalgalarda parıldar; kırılma indisi 1,33
    this.U = { tN: { value: tex }, uTime: { value: 0 }, uChop: { value: 1 }, uRain: { value: 0 }, uBody: { value: this.deep }, uScat: { value: new THREE.Color() } };
    this.D = { ...this.U, uChop: { value: 0.1 }, uBody: { value: new THREE.Color() }, uScat: { value: new THREE.Color() } };
    const su = (U: Record<string, THREE.IUniform>, olcek: string) => {
    const m = new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.08, metalness: 0 }); if (!phone) m.defines = { ...(m.defines || {}), FINE: 1 };
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>
varying vec3 vW; uniform sampler2D tN; uniform float uTime; uniform float uChop; uniform float uRain; uniform vec3 uBody; uniform vec3 uScat; vec3 gDalga = vec3(0.0, 1.0, 0.0); vec3 gSuI = vec3(0.0); float gSuP = 0.08;`)
        .replace('#include <color_fragment>', `{ vec3 toCam = cameraPosition - vW; float dist = length(toCam); vec3 V = toCam / dist; vec2 p = vW.xz * ${olcek};
          // üç ölçekte dalga: uzun salınım, orta dalga, ince çırpıntı. Uzakta tek tek seçilmeyen dalgalar pürüze dönüşür (parıltı yolu genişler)
          vec2 w = (texture2D(tN, p * 0.0125 + uTime * vec2(0.011, 0.006)).xy - 0.5) * 1.5 + (texture2D(tN, p * 0.047 + uTime * vec2(-0.021, 0.017)).xy - 0.5) * 1.0;
          float ince = 1.0 / (1.0 + dist * 0.02);
          #ifdef FINE
            w += (texture2D(tN, p * 0.19 + uTime * vec2(0.034, -0.041)).xy - 0.5) * 0.7 * ince + (texture2D(tN, p * 0.71 + uTime * vec2(-0.05, 0.063)).xy - 0.5) * 0.45 * ince * ince;
          #endif
          float sak = 1.0 / (1.0 + dist * 0.0016); gDalga = normalize(vec3(w.x * uChop * sak, 1.0, w.y * uChop * sak)); gSuP = clamp(0.055 + 0.17 * (1.0 - ince) * uChop + 0.10 * (1.0 - sak) + 0.08 * uRain, 0.04, 0.4);
          // suyun kendi rengi: dik bakışta derin lacivert-yeşil, dalga sırtlarında açılır
          float nv = max(dot(gDalga, V), 0.0); gSuI = uBody + uScat * (pow(nv, 1.5) * 0.55 + max(w.x + w.y, 0.0) * 0.35); }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = gSuP; gYansi = 0.8;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize((viewMatrix * vec4(gDalga, 0.0)).xyz);')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += gSuI;').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n material.specularColor = vec3(0.02);');
    };
    m.customProgramCacheKey = () => 'deniz-p1' + olcek + (phone ? 'h' : ''); return m;
    };
    const m = su(this.U, '1.0'); this.still = su(this.D, '7.0');
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(16000, 16000).rotateX(-Math.PI / 2), m);
    this.mesh.position.y = 0; this.mesh.receiveShadow = !phone; this.mesh.renderOrder = 1; this.mesh.name = 'sea';
  }
  update(t: number, env: Env, cam: THREE.Vector3) {
    this.mesh.position.set(Math.round(cam.x / 100) * 100, 0, Math.round(cam.z / 100) * 100);
    const u = this.U, N = env.night, ov = Math.min(1, Math.max(0, (env.cover - 0.3) / 0.6));
    const day = (1 - 0.6 * env.low) * (1 - N) * (1 - 0.45 * ov) + 0.03 * N; // suya düşen ışık
    u.uTime.value = t; u.uRain.value = env.rainAmt; u.uChop.value = 0.5 + env.wind * 0.35 + env.rainAmt * 0.25;
    this.deep.setRGB(0.006, 0.03, 0.047).lerp(this.tmp.setRGB(0.03, 0.036, 0.04), Math.max(ov * 0.6, env.fogAmt * 0.6)).multiplyScalar(day);
    (u.uScat.value as THREE.Color).setRGB(0.012, 0.085, 0.095).lerp(this.tmp.setRGB(0.04, 0.05, 0.052), Math.max(ov * 0.6, env.fogAmt * 0.6)).multiplyScalar(day);
    const p = this.D; p.uChop.value = 0.1 + env.rainAmt * 0.3; (p.uBody.value as THREE.Color).setRGB(0.03, 0.085, 0.092).multiplyScalar(day); (p.uScat.value as THREE.Color).setRGB(0.03, 0.09, 0.088).multiplyScalar(day);
  }
}
