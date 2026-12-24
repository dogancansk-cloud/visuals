// Deniz (Haliç, Boğaz, Marmara): kamerayı izleyen tek düzlem. Su yüzeyi gökyüzünü yansıtır (bakış yatıklaştıkça daha çok),
// dalgalar üç ayrı ölçekte kayan pürüz dokusundan gelir, güneşe (gece aya) doğru yakamoz oluşur.
import * as THREE from 'three';
import { skyU, type Env } from '../env';

function noiseNormal(size: number) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d')!; const img = g.createImageData(size, size);
  const h = new Float32Array(size * size);
  for (let o = 0; o < 4; o++) { const f = 4 << o, amp = 1 / (o + 1); const r: number[] = []; for (let i = 0; i < (f + 1) * (f + 1); i++) r.push(Math.random()); for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const fx = (x / size) * f, fy = (y / size) * f, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j; const A = r[j * (f + 1) + i], B = r[j * (f + 1) + ((i + 1) % f)], C = r[((j + 1) % f) * (f + 1) + i], D = r[((j + 1) % f) * (f + 1) + ((i + 1) % f)]; const s = (q: number) => q * q * (3 - 2 * q); h[y * size + x] += (A * (1 - s(u)) + B * s(u)) * (1 - s(v)) * amp + (C * (1 - s(u)) + D * s(u)) * s(v) * amp; } }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const dx = h[y * size + ((x + 1) % size)] - h[y * size + ((x - 1 + size) % size)], dy = h[((y + 1) % size) * size + x] - h[((y - 1 + size) % size) * size + x]; const k = (y * size + x) * 4; img.data[k] = 128 + dx * 160; img.data[k + 1] = 128 + dy * 160; img.data[k + 2] = 255; img.data[k + 3] = 255; }
  g.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t;
}

export class Sea {
  readonly mesh: THREE.Mesh; private mat: THREE.ShaderMaterial; /** havuz ve göletlerin durgun suyu (ponds.ts): aynı gökyüzü yansıması, küçük dalga, açık renk */ readonly still: THREE.ShaderMaterial;
  private deep = new THREE.Color(); private tmp = new THREE.Color();
  constructor(phone: boolean) {
    const tex = noiseNormal(phone ? 128 : 256); tex.anisotropy = phone ? 2 : 8;
    this.mat = new THREE.ShaderMaterial({
      fog: true, transparent: true, defines: { FINE: phone ? 0 : 1, WK: '1.0', CLEAR: '0.93' },
      uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), tN: { value: tex }, uTime: { value: 0 }, uChop: { value: 1 }, uBody: { value: this.deep }, uScat: { value: new THREE.Color() },
        uZen: skyU.uZen, uHor: skyU.uHor, uSunCol: skyU.uSunCol, uSunDir: skyU.uSunDir, uSunAmt: skyU.uSunAmt, uGlow: skyU.uGlow, uMoonDir: skyU.uMoonDir, uNight: skyU.uNight },
      vertexShader: `#include <common>
        #include <fog_pars_vertex>
        varying vec3 vW;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `#include <common>
        #include <fog_pars_fragment>
        uniform sampler2D tN; uniform float uTime; uniform float uChop; uniform vec3 uBody; uniform vec3 uScat;
        uniform vec3 uZen; uniform vec3 uHor; uniform vec3 uSunCol; uniform vec3 uSunDir; uniform float uSunAmt; uniform vec3 uGlow; uniform vec3 uMoonDir; uniform float uNight;
        varying vec3 vW;
        void main(){
          vec3 toCam = cameraPosition - vW; float dist = length(toCam); vec3 V = toCam / dist;
          // üç ölçekte dalga: uzun salınım, orta dalga, ince çırpıntı (uzakta incelikler söner)
          vec2 p = vW.xz * WK;
          vec2 w = (texture2D(tN, p * 0.0125 + uTime * vec2(0.011, 0.006)).xy - 0.5) * 1.5
                 + (texture2D(tN, p * 0.047 + uTime * vec2(-0.021, 0.017)).xy - 0.5) * 1.0;
          #if FINE
            w += (texture2D(tN, p * 0.19 + uTime * vec2(0.034, -0.041)).xy - 0.5) * 0.7 / (1.0 + dist * 0.02);
          #endif
          vec3 N = normalize(vec3(w.x * uChop, 1.0, w.y * uChop));
          float nv = max(dot(N, V), 0.0);
          float F = 0.02 + 0.98 * pow(1.0 - max(nv, 0.09), 5.0); // yatık bakışta daha çok gökyüzü yansır
          vec3 R = reflect(-V, N); R.y = abs(R.y);
          float t = pow(1.0 - clamp(R.y, 0.0, 1.0), 3.4);
          vec3 sky = mix(uZen, uHor, t);
          float mu = max(dot(R, uSunDir), 0.0);
          sky += uGlow * (pow(mu, 5.0) * 0.16 + pow(mu, 40.0) * 0.5) * (0.35 + 0.65 * t);
          // yakamoz: güneşin (gece ayın) dalgalardaki parıltısı
          vec3 glint = uSunCol * uSunAmt * (pow(mu, 900.0) * 14.0 + pow(mu, 120.0) * 0.9);
          float mo = max(dot(R, uMoonDir), 0.0);
          glint += vec3(0.75, 0.82, 1.0) * uNight * (pow(mo, 700.0) * 2.4 + pow(mo, 90.0) * 0.1);
          // suyun kendi rengi: dik bakışta derin lacivert-yeşil, dalga sırtlarında açılır
          vec3 body = uBody + uScat * (pow(nv, 1.5) * 0.55 + max(w.x + w.y, 0.0) * 0.35);
          vec3 c = mix(body, sky, F) + glint;
          gl_FragColor = vec4(c, mix(CLEAR, 1.0, F));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`,
    });
    const m = this.mat, own = { uChop: { value: 0.1 }, uBody: { value: new THREE.Color() }, uScat: { value: new THREE.Color() } };
    this.still = new THREE.ShaderMaterial({ fog: true, transparent: true, defines: { FINE: 0, WK: '7.0', CLEAR: '1.0' }, uniforms: { ...m.uniforms, ...own }, vertexShader: m.vertexShader, fragmentShader: m.fragmentShader });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(16000, 16000).rotateX(-Math.PI / 2), this.mat);
    this.mesh.position.y = 0; this.mesh.receiveShadow = false; this.mesh.renderOrder = 1; this.mesh.name = 'sea';
  }
  update(t: number, env: Env, cam: THREE.Vector3) {
    this.mesh.position.set(Math.round(cam.x / 100) * 100, 0, Math.round(cam.z / 100) * 100);
    const u = this.mat.uniforms, N = env.night, ov = Math.min(1, Math.max(0, (env.cover - 0.3) / 0.6));
    const day = (1 - 0.6 * env.low) * (1 - N) * (1 - 0.45 * ov) + 0.03 * N; // suya düşen ışık
    u.uTime.value = t; u.uChop.value = 0.55 + env.rainAmt * 0.45;
    this.deep.setRGB(0.006, 0.03, 0.047).lerp(this.tmp.setRGB(0.03, 0.036, 0.04), Math.max(ov * 0.6, env.fogAmt * 0.6)).multiplyScalar(day);
    (u.uScat.value as THREE.Color).setRGB(0.012, 0.085, 0.095).lerp(this.tmp.setRGB(0.04, 0.05, 0.052), Math.max(ov * 0.6, env.fogAmt * 0.6)).multiplyScalar(day);
    const p = this.still.uniforms; p.uChop.value = 0.1 + env.rainAmt * 0.3; (p.uBody.value as THREE.Color).setRGB(0.03, 0.085, 0.092).multiplyScalar(day); (p.uScat.value as THREE.Color).setRGB(0.03, 0.09, 0.088).multiplyScalar(day);
  }
}
