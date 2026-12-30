import * as THREE from 'three';

// Ekran son işlemi: sahne → fırça darbesine çevirme (Kuwahara) + ince koyu çizgi → toz → hız bulanıklığı, renk, kâğıt, köşe kararması.
const TAM = new THREE.BufferGeometry(); TAM.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const VS = /* glsl */`varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const BOYA_FS = /* glsl */`
uniform sampler2D tRenk; uniform sampler2D tNormal; uniform sampler2D tDerin;
uniform vec2 uCoz; uniform vec2 uNF; uniform float uBoy; uniform float uCizgi; uniform float uKalin; uniform vec3 uCRenk; uniform float uHam;
varying vec2 vUv;
vec3 S(vec2 u) { return min(texture2D(tRenk, u).rgb, vec3(6.0)); }
float IZ(vec2 u) { float d = texture2D(tDerin, u).r; return (1.0 - d) * (1.0 - uNF.x / uNF.y) + uNF.x / uNF.y; }   // = yakın düzlem / uzaklık
void main() {
  vec2 px = 1.0 / uCoz; float ol = uCoz.y / 1080.0;
  float i0 = IZ(vUv); float z0 = uNF.x / i0;
  if (uHam > 0.5) { gl_FragColor = vec4(S(vUv), 1.0); return; }
  // Kuwahara: dört çeyrek; en düz olanın ortalaması ağır basar
  float yak = clamp(1.15 - z0 / 320.0, 0.0, 1.0); float R = uBoy * ol * mix(0.55, 1.0, yak); vec2 st = px * max(1.0, R / 2.0);
  vec3 top = vec3(0.0); float ag = 0.0;
  for (int k = 0; k < 4; k++) {
    vec2 y = vec2((k == 1 || k == 3) ? 1.0 : -1.0, (k >= 2) ? 1.0 : -1.0); vec3 m = vec3(0.0); float v = 0.0;
    for (int a = 0; a < 3; a++) for (int b = 0; b < 3; b++) { vec3 c = S(vUv + y * st * vec2(float(a), float(b))); m += c; float l = dot(c, vec3(0.3, 0.55, 0.15)); v += l * l; }
    m /= 9.0; float l2 = dot(m, vec3(0.3, 0.55, 0.15)); v = max(0.0, v / 9.0 - l2 * l2) / (l2 * l2 + 0.02);
    float w = 1.0 / (1.0 + pow(v * 260.0, 2.2)); top += m * w; ag += w;
  }
  vec3 r = top / ag;
  // Çizgi: düzlemde sıfır veren ikinci türev (siluet) + normal kırılması (iç kenar)
  vec2 e = px * uKalin * ol;
  float il = IZ(vUv - vec2(e.x, 0.0)), ir = IZ(vUv + vec2(e.x, 0.0)), it = IZ(vUv + vec2(0.0, e.y)), ib = IZ(vUv - vec2(0.0, e.y));
  float de = max(abs(il + ir - 2.0 * i0), abs(it + ib - 2.0 * i0)) / max(max(i0, max(max(il, ir), max(it, ib))), 1e-7);
  vec4 n0 = texture2D(tNormal, vUv);
  vec4 nl = texture2D(tNormal, vUv - vec2(e.x, 0.0)), nr = texture2D(tNormal, vUv + vec2(e.x, 0.0)), nt = texture2D(tNormal, vUv + vec2(0.0, e.y)), nb = texture2D(tNormal, vUv - vec2(0.0, e.y));
  float ne = max(length(nl.xyz - nr.xyz), length(nt.xyz - nb.xyz)) * 2.0;
  float zn = uNF.x / max(max(i0, max(il, ir)), max(it, ib));                      // en yakın komşunun uzaklığı
  // siluet çizgisinin kalınlığını öndeki yüzey belirler (ince dizgin, yele gibi şeyler çevresini karartmasın); iç kenarınkini yüzeyin kendisi
  float sa = n0.a, im = i0; if (il > im) { im = il; sa = nl.a; } if (ir > im) { im = ir; sa = nr.a; } if (it > im) { im = it; sa = nt.a; } if (ib > im) { im = ib; sa = nb.a; }
  float c = max(smoothstep(0.012, 0.05, de) * sa, smoothstep(0.45, 1.2, ne) * clamp(1.2 - zn / 95.0, 0.0, 1.0) * 0.85 * n0.a);
  c *= mix(1.0, 0.38, clamp(zn / 230.0, 0.0, 1.0));
  r = mix(r, uCRenk * (0.6 + 0.8 * dot(r, vec3(0.33))), clamp(c * uCizgi, 0.0, 1.0));
  gl_FragColor = vec4(r, 1.0);
}`;

const SON_FS = /* glsl */`
uniform sampler2D tGirdi; uniform sampler2D tKagit; uniform float uDoy; uniform float uKon; uniform float uKose; uniform float uPoz; uniform float uOl; uniform float uKarart; uniform float uTaban; uniform float uKaldir;
uniform sampler2D tDerin; uniform vec2 uNF; uniform vec4 uHiz; uniform vec4 uKor1; uniform vec4 uKor2;
varying vec2 vUv;
// Hız bulanıklığı: görüntü, kameranın gittiği noktadan (uHiz.xy) dışa doğru akar; yakın yer çok, uzak az akar (derinlikten).
// Oyuncunun arabası ve atları kamerayla birlikte gittiği için korunur (uKor1, uKor2: merkez, yarıçap, ağırlık).
float koru(vec4 k) { return k.w * (1.0 - smoothstep(k.z * 0.8, k.z * 1.7, length((vUv - k.xy) * vec2(uHiz.w, 1.0)))); }
void main() {
  vec3 r;
  if (uHiz.z > 0.004) {
    float d = texture2D(tDerin, vUv).r; float z = uNF.x / ((1.0 - d) * (1.0 - uNF.x / uNF.y) + uNF.x / uNF.y);
    vec2 q = vUv - uHiz.xy; float uz = length(q * vec2(uHiz.w, 1.0));
    vec2 v = q * (uHiz.z * min(0.34 / z, 0.13) * (1.0 - max(koru(uKor1), koru(uKor2))) * smoothstep(0.10, 0.55, uz));
    float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5; r = vec3(0.0);
    for (int i = 0; i < TAP; i++) r += texture2D(tGirdi, vUv + v * ((float(i) + 0.5 + j) / float(TAP) - 0.5)).rgb;
    r *= uPoz / float(TAP);
  } else r = texture2D(tGirdi, vUv).rgb * uPoz;
  r = (r * (2.51 * r + 0.03)) / (r * (2.43 * r + 0.59) + 0.14);                // film eğrisi
  float g = dot(r, vec3(0.3, 0.56, 0.14)); r = mix(vec3(g) * vec3(1.05, 0.99, 0.90), r, uDoy);
  // Kontrast: ortanın üstü doğrusal, altı üs eğrisi. Doğrusal kontrast koyu renklerde zayıf kanalı sıfıra kırpıyordu;
  // koyu kırmızı, kahve, mavi o zaman saf renge dönüyor (deri kırmızı, doru at turuncu). Üs eğrisi hiçbir kanalı sıfırlamaz.
  r = mix(0.24 * pow(max(r, vec3(0.0)) / 0.24, vec3(uTaban)), (r - 0.24) * uKon + 0.24, step(vec3(0.24), r));
  r = mix(r, sqrt(r) * 0.42, uKaldir * (1.0 - smoothstep(0.0, 0.10, g)));    // koyular tıkanmasın
  float kagit = texture2D(tKagit, gl_FragCoord.xy / (512.0 * uOl)).r - 0.5; r *= 1.0 + kagit * 0.16;
  vec2 q = vUv - 0.5; r *= 1.0 - uKose * smoothstep(0.28, 0.85, dot(q, q) * 2.3);
  r = pow(clamp(r, 0.0, 1.0), vec3(1.0 / 2.2));
  r = r * 0.945 + vec3(0.058, 0.050, 0.042);                                   // boyada saf siyah olmaz: en koyu yer sıcak koyu kahve
  r *= 1.0 - uKarart;
  gl_FragColor = vec4(r, 1.0);
}`;

export class Tuval {
  constructor(renderer, kagit, hafif = false) {
    this.r = renderer; this.kam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.ic = 1;
    this.rtA = new THREE.WebGLRenderTarget(4, 4, { count: 2, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthTexture: new THREE.DepthTexture(4, 4) });
    this.rtA.textures[1].minFilter = this.rtA.textures[1].magFilter = THREE.NearestFilter;
    this.rtB = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
    const mal = (fs, u) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: fs, depthTest: false, depthWrite: false });
    this.boyaM = mal(BOYA_FS, { tRenk: { value: this.rtA.textures[0] }, tNormal: { value: this.rtA.textures[1] }, tDerin: { value: this.rtA.depthTexture }, uCoz: { value: new THREE.Vector2(4, 4) }, uNF: { value: new THREE.Vector2(0.3, 1500) },
      uBoy: { value: 3.2 }, uCizgi: { value: 1.0 }, uKalin: { value: 1.3 }, uCRenk: { value: new THREE.Vector3(0.105, 0.068, 0.05) }, uHam: { value: 0 } });
    this.sonM = mal(SON_FS, { tGirdi: { value: this.rtB.texture }, tKagit: { value: kagit }, uDoy: { value: 0.99 }, uKon: { value: 1.21 }, uKose: { value: 0.34 }, uPoz: { value: 0.375 }, uOl: { value: 1 }, uKarart: { value: 0 }, uTaban: { value: 1.5 }, uKaldir: { value: 0.06 },
      tDerin: { value: this.rtA.depthTexture }, uNF: { value: new THREE.Vector2(0.3, 1500) }, uHiz: { value: new THREE.Vector4(0.5, 0.5, 0, 1.78) }, uKor1: { value: new THREE.Vector4(0.5, 0.4, 0.1, 0) }, uKor2: { value: new THREE.Vector4(0.5, 0.4, 0.1, 0) } });
    this.sonM.defines = { TAP: hafif ? 6 : 9 };
    const sahne = (m) => { const s = new THREE.Scene(), q = new THREE.Mesh(TAM, m); q.frustumCulled = false; s.add(q); return s; };
    this.sahB = sahne(this.boyaM); this.sahS = sahne(this.sonM);
  }
  /** en, boy: tuvalin piksel boyutu; ic: iç çözünürlük oranı (0.5–1). */
  boyut(en, boy, ic) {
    this.ic = ic; const w = Math.max(8, Math.round(en * ic)), h = Math.max(8, Math.round(boy * ic));
    if (w === this.rtA.width && h === this.rtA.height) return;
    this.rtA.setSize(w, h); this.rtB.setSize(w, h); this.boyaM.uniforms.uCoz.value.set(w, h); this.sonM.uniforms.uOl.value = boy / 1080;
  }
  ciz(sahne, kamera, tozSahne) {
    const r = this.r;
    r.setRenderTarget(this.rtA); r.render(sahne, kamera);
    this.boyaM.uniforms.uNF.value.set(kamera.near, kamera.far); this.sonM.uniforms.uNF.value.set(kamera.near, kamera.far); this.sonM.uniforms.uHiz.value.w = kamera.aspect;
    r.setRenderTarget(this.rtB); r.render(this.sahB, this.kam);
    if (tozSahne) { r.autoClear = false; r.render(tozSahne, kamera); r.autoClear = true; }
    r.setRenderTarget(null); r.render(this.sahS, this.kam);
  }
}
