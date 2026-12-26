// Deniz (Haliç, Boğaz, Marmara): kamerayı izleyen tek düzlem. Görünüm İstanbul haritasınınkidir (istanbul3d-v2/src/atmosfer.js, denizMat): açıkta koyu mavi, kıyıya 110 m kala turkuaza
// döner (doku/kiyi.webp: kıyıya uzaklık), üç ölçekte dalga, yatık bakışta haritanın göğünü yansıtır, güneşe doğru parlar; gece karşı kıyının ışıkları bakana doğru uzayan şeritler hâlinde yansır.
// Oyunun eklediği: gölge, pus, yağmur pürüzü ve ekranda görünen kıyının suya vuran yansıması (post.ts). Havuz ve göletler eski durgun suyu kullanır (still).
import * as THREE from 'three';
import type { Env } from '../env';
import { skyU } from '../env';
import { VERI } from '../net';
import { GOK_GLSL, gokU, gurultu } from '../gok';
import { facadeUniforms } from './buildings';

function noiseNormal(size: number) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d')!; const img = g.createImageData(size, size);
  const h = new Float32Array(size * size);
  for (let o = 0; o < 4; o++) { const f = 4 << o, amp = 1 / (o + 1); const r: number[] = []; for (let i = 0; i < (f + 1) * (f + 1); i++) r.push(Math.random()); for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const fx = (x / size) * f, fy = (y / size) * f, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j; const A = r[j * (f + 1) + i], B = r[j * (f + 1) + ((i + 1) % f)], C = r[((j + 1) % f) * (f + 1) + i], D = r[((j + 1) % f) * (f + 1) + ((i + 1) % f)]; const s = (q: number) => q * q * (3 - 2 * q); h[y * size + x] += (A * (1 - s(u)) + B * s(u)) * (1 - s(v)) * amp + (C * (1 - s(u)) + D * s(u)) * s(v) * amp; } }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const dx = h[y * size + ((x + 1) % size)] - h[y * size + ((x - 1 + size) % size)], dy = h[((y + 1) % size) * size + x] - h[((y - 1 + size) % size) * size + x]; const k = (y * size + x) * 4; img.data[k] = 128 + dx * 160; img.data[k + 1] = 128 + dy * 160; img.data[k + 2] = 255; img.data[k + 3] = 255; }
  g.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t;
}

export class Sea {
  readonly mesh: THREE.Mesh; /** havuz ve göletlerin durgun suyu (ponds.ts): aynı su, küçük dalga, açık renk */ readonly still: THREE.MeshStandardMaterial; private D: Record<string, THREE.IUniform>; private U: Record<string, THREE.IUniform>;
  private tmp = new THREE.Color(); private S: Record<string, THREE.IUniform>;
  /** rect: kıyı uzaklığı dokusunun kapladığı alan (x, z, en, boy) */
  constructor(phone: boolean, doku: string, rect = [-6300 * 0.999432, -7900, 13000 * 0.999432, 13700]) {
    const tex = noiseNormal(phone ? 128 : 256); tex.anisotropy = phone ? 2 : 8;
    // su, fiziksel malzemedir: yansıması HDRI gökyüzünden ve (ekranda görünüyorsa) kıyıdaki yapılardan gelir, güneş ve ay dalgalarda parıldar; kırılma indisi 1,33
    this.U = { tN: { value: tex }, uTime: { value: 0 }, uChop: { value: 1 }, uRain: { value: 0 }, uBody: { value: new THREE.Color() }, uScat: { value: new THREE.Color() } };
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
    this.still = su(this.D, '7.0');
    const bos = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); bos.needsUpdate = true;
    this.S = { uTime: this.U.uTime, uRain: this.U.uRain, tGur: { value: gurultu(phone) }, tKiyi: { value: bos }, uRect: { value: new THREE.Vector4(rect[0], rect[1], 1 / rect[2], 1 / rect[3]) }, uCos: { value: 1 }, uPar2: { value: new THREE.Color() }, uYonD: { value: new THREE.Vector3(0, 1, 0) }, uZen: skyU.uZen, uHor: skyU.uHor, uGece: { value: 0 }, uLit: facadeUniforms.uLit,
      uUfuk: gokU.uUfuk, uOrta: gokU.uOrta, uTepe: gokU.uTepe, uBulut: gokU.uBulut, uPar: gokU.uPar, uYay: gokU.uYay, uHar: gokU.uHar };
    void new THREE.ImageBitmapLoader().setOptions({ imageOrientation: 'none', ...(phone ? { resizeWidth: 1040, resizeHeight: 1096, resizeQuality: 'medium' as const } : {}) }).loadAsync(doku + 'kiyi.webp?v=' + VERI).then((im) => {
      const c = document.createElement('canvas'), W = (c.width = im.width), H = (c.height = im.height), g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(im, 0, 0); im.close(); const d = g.getImageData(0, 0, W, H).data, o = new Uint8Array(W * H); for (let i = 0; i < o.length; i++) o[i] = d[i * 4]; c.width = c.height = 0;
      const t = new THREE.DataTexture(o, W, H, THREE.RedFormat); t.unpackAlignment = 1; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; this.S.tKiyi.value = t; }).catch((e) => console.warn('kıyı uzaklığı', e));
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 }); if (!phone) m.defines = { ...(m.defines || {}), FINE: 1 };
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.S);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>
varying vec3 vW; uniform sampler2D tGur; uniform sampler2D tKiyi; uniform vec4 uRect; uniform float uTime; uniform float uRain; uniform float uCos; uniform float uGece; uniform float uLit; uniform vec3 uPar2; uniform vec3 uYonD; uniform vec3 uZen; uniform vec3 uHor;
${GOK_GLSL}
vec3 gDalga = vec3(0.0, 1.0, 0.0); float gKiyi = 255.0; float gLeke = 0.0;
float kiyi(vec2 p){ return texture2D(tKiyi, clamp((p - uRect.xy) * uRect.zw, 0.001, 0.999)).r * 255.0; }`)
        .replace('#include <color_fragment>', `#include <color_fragment>
        { vec2 p = vW.xz; float dist = distance(cameraPosition, vW);
          vec2 w = (texture2D(tGur, p / 61.0 + uTime * vec2(0.010, 0.006)).rg - 0.5) + (texture2D(tGur, p / 233.0 + uTime * vec2(0.004, -0.003) + 0.7).rg - 0.5) * 1.3;
          #ifdef FINE
            w += (texture2D(tGur, p / 17.0 + uTime * vec2(-0.018, 0.012) + 0.31).rg - 0.5) * 0.55 + (texture2D(tGur, p / 5.3 + uTime * vec2(0.05, 0.034)).rg - 0.5) * (0.34 + 0.5 * uRain) / (1.0 + dist * 0.03);
          #endif
          gDalga = normalize(vec3(w.x * uCos, 1.0, w.y * uCos)); gKiyi = kiyi(p);
          vec3 derin = vec3(0.0133, 0.0546, 0.0870), sig = vec3(0.030, 0.125, 0.147); /* haritanın ekranda ölçülen rengi, oyunun ton eğrisine göre */
          #ifdef FINE
            gLeke = texture2D(tGur, p / 2900.0 + 0.13).b - 0.5; /* kilometrelik akıntı ve rüzgâr lekeleri */
          #endif
          diffuseColor.rgb = mix(sig, derin, smoothstep(3.0, 110.0, gKiyi)) * (1.0 + 0.36 * gLeke) * clamp(1.0 + 0.4 * dot(w, vec2(0.6, 0.8)), 0.8, 1.3) * (1.0 - 0.6 * uGece); // dalga sırtı açık, çukuru koyu
          #ifdef FINE
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.60, 0.62), (1.0 - smoothstep(0.5, 7.0, gKiyi)) * smoothstep(0.42, 0.75, texture2D(tGur, p / 23.0 + uTime * 0.02).b) * 0.5);
          #endif
        }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n gYansi = 0.8;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize((viewMatrix * vec4(gDalga, 0.0)).xyz);')
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n material.specularColor = vec3(0.0); material.specularF90 = 0.0;')
        .replace('#include <opaque_fragment>', `{ vec3 V = normalize(cameraPosition - vW); float c1 = 1.0 - max(dot(gDalga, V), 0.0), c2 = c1 * c1, F = 0.02 + 0.98 * c2 * c2 * c1, kp = 1.0 - uHar; { float f0 = 1.0 - max(V.y, 0.0), f2 = f0 * f0; F = mix(F, 0.02 + 0.55 * f2 * f2 * f0, 0.62 * kp); } /* kapalı havada parlak gök her yönden gelir: tek tek dalgalar ak kara ayrılmaz, yüzey boz kalır */ vec3 r = reflect(-V, gDalga); r.y = abs(r.y);
          vec3 gk = harGok(r, uGunS) * uHar + mix(uZen, uHor, pow(1.0 - clamp(r.y, 0.0, 1.0), 3.4)) * (1.0 - uHar); /* gökU.uHar: kapalı havada gök rengi */
          float sd = max(dot(r, uYonD), 0.0); outgoingLight = mix(outgoingLight, gk * (0.8 - 0.2 * kp), F * (0.92 - 0.25 * gLeke)) + uPar2 * (0.22 * pow(sd, 24.0) + 1.6 * pow(sd, 260.0)
          #ifdef FINE
            + 6.0 * pow(sd, 2500.0)
          #endif
          );
          if (uGece > 0.02) { // gece: karşı kıyının ışıkları suda bakana doğru uzayan şeritler hâlinde yansır
            vec2 cd = vW.xz - cameraPosition.xz; float cr = max(length(cd), 1.0); cd /= cr;
            float k0 = kiyi(vW.xz), k1 = kiyi(vW.xz + cd * 45.0), k2 = kiyi(vW.xz + cd * 130.0); // kıyı bakış yönünde yaklaşıyorsa: arkadaki (bakanın durduğu) kıyı sayılmaz
            float yk = exp(-k1 / 26.0) * smoothstep(-6.0, 14.0, k0 - k1) + 0.62 * exp(-k2 / 42.0) * smoothstep(-10.0, 40.0, k0 - k2);
            #ifdef FINE
              float k3 = kiyi(vW.xz + cd * 270.0); yk += 0.34 * exp(-k3 / 60.0) * smoothstep(-10.0, 60.0, k0 - k3);
            #endif
            if (yk > 0.012) { float az = atan(cd.y, cd.x) + dot(gDalga.xz, vec2(-cd.y, cd.x)) * (0.012 + 5.0 / cr), sk = clamp(cr / 900.0, 0.35, 1.0) * smoothstep(15.0, 170.0, cr), st = textureLod(tGur, vec2(az * 7.0, 0.37), 0.5).b * 0.5 + textureLod(tGur, vec2(az * 19.0, 0.71), 1.5).b * 0.5; // dalga, ışık şeridini sağa sola kırar
              st = smoothstep(0.47, 0.80, st) * (0.30 + 1.25 * smoothstep(0.42, 0.72, textureLod(tGur, vW.xz / 37.0 + uTime * 0.02, clamp(log2(cr / 260.0), 0.0, 7.0)).a));
              outgoingLight += mix(vec3(1.0, 0.56, 0.22), vec3(1.0, 0.78, 0.52), textureLod(tGur, vec2(az * 17.0, 0.13), 1.5).b) * yk * (0.04 + 0.70 * st) * sk * uGece * (0.45 + 1.1 * uLit) * 0.75; } } }
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'deniz-h6' + (phone ? 'h' : '');
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(30000, 30000).rotateX(-Math.PI / 2), m);
    this.mesh.position.y = 0; this.mesh.receiveShadow = !phone; this.mesh.renderOrder = 1; this.mesh.name = 'sea';
  }
  update(t: number, env: Env, cam: THREE.Vector3) {
    this.mesh.position.set(Math.round(cam.x / 100) * 100, 0, Math.round(cam.z / 100) * 100);
    const u = this.U, N = env.night, ov = Math.min(1, Math.max(0, (env.cover - 0.3) / 0.6));
    const day = (1 - 0.6 * env.low) * (1 - N) * (1 - 0.45 * ov) + 0.03 * N; // suya düşen ışık
    u.uTime.value = t; u.uRain.value = env.rainAmt; const q = this.S; q.uCos.value = 0.40 + env.wind * 0.12 + env.rainAmt * 0.1; q.uGece.value = N; (q.uYonD.value as THREE.Vector3).copy(env.isikYon);
    // güneşin (gece ayın) sudaki parıltısı: ışığın kendi rengi ve şiddeti
    (q.uPar2.value as THREE.Color).copy(env.sun.color).multiplyScalar((env.sun.intensity / 4.7) * (N > 0.5 ? 0.5 : 1.15));
    const p = this.D; p.uChop.value = 0.1 + env.rainAmt * 0.3; (p.uBody.value as THREE.Color).setRGB(0.03, 0.085, 0.092).multiplyScalar(day); (p.uScat.value as THREE.Color).setRGB(0.03, 0.09, 0.088).multiplyScalar(day);
  }
}
