// Gökyüzü, güneş, gün/gece döngüsü ve hava durumu (açık, bulutlu, yağmur, sis).
// Gökyüzü gerçek atmosfer gibi boyanır: mavi tepe, puslu açık ufuk, güneşin çevresinde saçılan ışık, güneşten ışık alan bulutlar.
// Araba boyası, camlar, ıslak yol ve deniz bu gökyüzünü yansıtır (ortam dokusu gökyüzünden üretilir).
import * as THREE from 'three';
import { facadeUniforms } from './world/buildings';
import { lampUniform } from './world/props';
import { nightU, daylit, dimUnlit } from './world/night';

export type Weather = 'acik' | 'bulutlu' | 'yagmur' | 'sis';
export const WEATHER_TR: Record<Weather, string> = { acik: 'Açık', bulutlu: 'Bulutlu', yagmur: 'Yağmur', sis: 'Sis' };

const V3 = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
// gökyüzü renkleri (doğrusal, ton eşlemeden önce): gündüz, alçak güneş, gece
const ZEN = { day: V3(0.03, 0.105, 0.34), low: V3(0.05, 0.085, 0.23), night: V3(0.0022, 0.0036, 0.01) };
const HOR = { day: V3(0.46, 0.6, 0.8), low: V3(0.78, 0.5, 0.33), night: V3(0.011, 0.015, 0.032) };
const SUNC = { day: V3(1.0, 0.95, 0.87), low: V3(1.0, 0.6, 0.3) };
/** gökyüzünü okuyan öbür gölgelendiriciler (deniz) için ortak değerler */
export const skyU = { uZen: { value: V3(0, 0, 0) }, uHor: { value: V3(0, 0, 0) }, uSunCol: { value: V3(1, 1, 1) }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunAmt: { value: 1 }, uGlow: { value: V3(0, 0, 0) }, uMoonDir: { value: new THREE.Vector3(0.42, 0.6, 0.68).normalize() }, uNight: { value: 0 } };

export class Env {
  hour = 14; timeScale = 1 / 300; // 5 gerçek saniye = 1 oyun dakikası (saat düğmesiyle ileri alınır)
  weather: Weather = 'acik';
  night = 0; wet = 0; rainAmt = 0; fogAmt = 0;
  /** hava kendiliğinden değişir (açık → bulutlu → yağmur → açılır); düğmeyle seçilen hava bir süre korunur */
  auto = true; private autoT = 190 + Math.random() * 160; private holdT = 0;
  onWeather: ((w: Weather) => void) | null = null;
  /** şimşek çaktı: gök gürültüsü kaç saniye sonra duyulur */
  onThunder: ((delay: number) => void) | null = null;
  flash = 0; private flashT = 10; private flash2 = 0;
  /** rüzgâr şiddeti (0-1) ve yönü; bulut güneşi ne kadar örtüyor (0-1) */
  wind = 0.25; readonly windDir: [number, number] = [0.8, 0.6]; sunOcc = 0;
  /** bulutluluk (0-1) ve güneşin alçaklığı (0 tepe, 1 ufuk) */
  cover = 0.2; low = 0;
  readonly sun: THREE.DirectionalLight; readonly hemi: THREE.HemisphereLight;
  readonly sky: THREE.Mesh; private skyMat: THREE.ShaderMaterial;
  private stars: THREE.Points; private rain: THREE.LineSegments; private rainPos: Float32Array; private rainN: number;
  readonly fog: THREE.Fog;
  readonly sunDir = new THREE.Vector3();
  private pmrem: THREE.PMREMGenerator | null = null; private envScene = new THREE.Scene(); private envRT: THREE.WebGLRenderTarget | null = null; private envKey = ''; private envT = 0;
  private ext: number;
  /** renderer: gökyüzünden yansıma ortamı üretmek için; ext: gölgenin arabanın çevresinde kapsadığı yarı genişlik (m) */
  constructor(private scene: THREE.Scene, private shadows: boolean, private farFog: number, private phone: boolean, renderer: THREE.WebGLRenderer | null = null, opts: { shadowMap?: number; shadowExt?: number } = {}) {
    this.fog = new THREE.Fog(0xd6e2ea, 200, farFog); scene.fog = this.fog;
    this.hemi = new THREE.HemisphereLight(0xdfe8f0, 0x8a7d66, 1.2); scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff1dc, 2.4);
    const ext = (this.ext = opts.shadowExt ?? 90);
    if (shadows) {
      this.sun.castShadow = true; const s = this.sun.shadow, ms = opts.shadowMap ?? (phone ? 1024 : 2048); s.mapSize.set(ms, ms);
      const cam = s.camera as THREE.OrthographicCamera; cam.left = -ext; cam.right = ext; cam.top = ext; cam.bottom = -ext; cam.near = 1; cam.far = 700; s.bias = -0.0002; s.normalBias = 1.1 * ((2 * ext) / ms); /* gölge pikseli kadar: küçük tutulur ki gölge cismin dibinden kopmasın */
    }
    scene.add(this.sun, this.sun.target);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, defines: { OCT: phone ? 3 : 5 },
      uniforms: { uZen: skyU.uZen, uHor: skyU.uHor, uSunCol: skyU.uSunCol, sunDir: skyU.uSunDir, uGlow: skyU.uGlow, uCloudLit: { value: V3(1, 1, 1) }, uCloudDark: { value: V3(0.4, 0.4, 0.4) },
        moonDir: skyU.uMoonDir, uNight: skyU.uNight, uCover: { value: 0.2 }, uTime: { value: 0 }, uDisk: { value: 1 } },
      vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }',
      fragmentShader: `uniform vec3 uZen; uniform vec3 uHor; uniform vec3 uSunCol; uniform vec3 uGlow; uniform vec3 uCloudLit; uniform vec3 uCloudDark; uniform vec3 sunDir; uniform vec3 moonDir;
        uniform float uNight; uniform float uCover; uniform float uTime; uniform float uDisk; varying vec3 vD;
        float hsh(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hsh(i), hsh(i+vec2(1,0)), f.x), mix(hsh(i+vec2(0,1)), hsh(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < OCT; i++) { s += a * vn(p); p = p * 2.03 + vec2(17.3, 9.1); a *= 0.5; } return s; }
        void main(){
          vec3 d = normalize(vD); float h = d.y, hc = clamp(h, 0.0, 1.0);
          // tepe koyu mavi, ufuk puslu ve açık; ufkun altı yer pusu
          float t = pow(1.0 - hc, 3.4);
          vec3 c = mix(uZen, uHor, t);
          c = mix(c, uHor * 0.8, smoothstep(0.0, -0.1, h));
          // güneşin çevresinde saçılan ışık: ufka yakın daha güçlü
          float mu = max(dot(d, sunDir), 0.0);
          c += uGlow * (pow(mu, 5.0) * 0.16 + pow(mu, 40.0) * 0.5 + pow(mu, 400.0) * 1.2) * (0.35 + 0.65 * t);
          c += uSunCol * smoothstep(0.99972, 0.9999, mu) * 28.0 * uDisk * smoothstep(-0.015, 0.02, h);
          // ay: parlak teker + hale
          float mo = max(dot(d, moonDir), 0.0);
          c += vec3(0.8, 0.86, 1.0) * (smoothstep(0.99955, 0.9997, mo) * 3.0 * uDisk + pow(mo, 500.0) * 0.12 + pow(mo, 30.0) * 0.012) * uNight;
          c += vec3(0.05, 0.03, 0.012) * uNight * exp(-max(h, 0.0) * 9.0); // ufukta şehir ışığı
          // bulutlar: gökyüzüne yansıtılmış gürültü; güneşe bakan yanı aydınlık, öbür yanı gölgeli
          if (h > 0.012) {
            vec2 p = d.xz / (h + 0.09) * 1.15 + vec2(uTime * 0.006, uTime * 0.0032);
            float n = fbm(p), th = mix(0.7, 0.3, uCover), den = smoothstep(th, th + 0.24, n);
            if (den > 0.002) {
              float n2 = fbm(p + sunDir.xz * 0.32);
              float lit = clamp(0.55 + (n - n2) * 2.6, 0.0, 1.0) * (1.0 - den * 0.35);
              vec3 cc = mix(uCloudDark, uCloudLit, lit) + uGlow * pow(mu, 10.0) * (1.0 - den) * 0.5;
              cc = mix(mix(uHor, cc, 0.35), cc, smoothstep(0.0, 0.3, h)); // uzak bulutlar pusa karışır
              c = mix(c, cc, den * smoothstep(0.012, 0.11, h) * 0.96);
            }
          }
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    const sg0 = new THREE.SphereGeometry(5000, 24, 12);
    this.sky = new THREE.Mesh(sg0, this.skyMat); this.sky.frustumCulled = false; this.sky.renderOrder = -10; scene.add(this.sky);
    { const m = new THREE.Mesh(sg0, this.skyMat); m.frustumCulled = false; this.envScene.add(m); }
    if (renderer) this.pmrem = new THREE.PMREMGenerator(renderer);
    // yıldızlar
    const sp: number[] = []; for (let i = 0; i < 900; i++) { const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u); if (u < 0.05) continue; sp.push(r * Math.cos(t) * 4500, Math.abs(u) * 4500, r * Math.sin(t) * 4500); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); this.stars.frustumCulled = false; scene.add(this.stars);
    // yağmur
    this.rainN = phone ? 700 : 2200; this.rainPos = new Float32Array(this.rainN * 6);
    for (let i = 0; i < this.rainN; i++) this.respawnDrop(i, new THREE.Vector3());
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(this.rainPos, 3));
    { const m = daylit(new THREE.LineBasicMaterial({ color: 0xaab4c0, transparent: true, opacity: 0.4, fog: false }), 0.3); // uzaktaki damlalar söner: ufukta perde gibi yığılmasın
      m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vDst;').replace('#include <project_vertex>', '#include <project_vertex>\n vDst = -mvPosition.z;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vDst;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\n gl_FragColor.a *= clamp(1.15 - vDst / 26.0, 0.06, 1.0);'); };
      this.rain = new THREE.LineSegments(rg, m); }; this.rain.frustumCulled = false; this.rain.visible = false; scene.add(this.rain);
  }
  /** damla, kameranın çevresindeki 80 × 45 × 80 m'lik kutunun içinde rastgele bir yere konur */
  private respawnDrop(i: number, c: THREE.Vector3) {
    const x = c.x + (Math.random() - 0.5) * 80, z = c.z + (Math.random() - 0.5) * 80, y = c.y + Math.random() * 45 - 15;
    const p = this.rainPos; p[i * 6] = x; p[i * 6 + 1] = y; p[i * 6 + 2] = z; p[i * 6 + 3] = x + 0.08; p[i * 6 + 4] = y - 0.9; p[i * 6 + 5] = z + 0.05;
  }
  setWeather(w: Weather, manual = true) { this.weather = w; if (manual) this.holdT = 480; }
  /** gökyüzü gölgelendiricisindeki bulutun aynısı: verilen yönde bulut yoğunluğu (güneş bulutun arkasına girince ışık kısılır) */
  private cloudAt(d: THREE.Vector3, time: number) {
    const h = d.y; if (h < 0.012) return 0;
    const fr = (v: number) => v - Math.floor(v);
    const hsh = (x: number, y: number) => { let px = fr(x * 0.1031), py = fr(y * 0.103); const k = px * (py + 33.33) + py * (px + 33.33); px += k; py += k; return fr((px + py) * px); };
    const vn = (x: number, y: number) => { const ix = Math.floor(x), iy = Math.floor(y); let fx = x - ix, fy = y - iy; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); const a = hsh(ix, iy), b = hsh(ix + 1, iy), c = hsh(ix, iy + 1), e = hsh(ix + 1, iy + 1); return (a + (b - a) * fx) * (1 - fy) + (c + (e - c) * fx) * fy; };
    let x = (d.x / (h + 0.09)) * 1.15 + time * 0.006, y = (d.z / (h + 0.09)) * 1.15 + time * 0.0032, a = 0.5, n = 0;
    for (let i = 0; i < (this.phone ? 3 : 5); i++) { n += a * vn(x, y); x = x * 2.03 + 17.3; y = y * 2.03 + 9.1; a *= 0.5; }
    const th = THREE.MathUtils.lerp(0.7, 0.3, this.cover);
    return THREE.MathUtils.smoothstep(n, th, th + 0.24) * THREE.MathUtils.smoothstep(h, 0.012, 0.11) * 0.96;
  }
  /** yansıma ortamını gökyüzünden yeniden üret (saat ya da hava belirgin değişince; güneş tekeri katılmaz, onu ışığın kendisi verir) */
  private refreshEnv(force = false) {
    if (!this.pmrem) return;
    const step = this.phone ? 2 : 5, key = `${Math.round(this.hour * step)}|${Math.round(this.cover * 8)}|${Math.round(this.fogAmt * 4)}|${Math.round(this.night * 8)}`;
    if (!force && (key === this.envKey || this.envT > 0)) return;
    this.envKey = key; this.envT = this.phone ? 4 : 1.2;
    const u = this.skyMat.uniforms; u.uDisk.value = 0;
    const rt = this.pmrem.fromScene(this.envScene, 0, 1, 9000); u.uDisk.value = 1;
    this.scene.environment = rt.texture; if (this.envRT) this.envRT.dispose(); this.envRT = rt;
  }
  private snapV = new THREE.Vector3(); private snapR = new THREE.Vector3(); private snapU = new THREE.Vector3();
  private cA = new THREE.Color(); private cB = new THREE.Color();
  update(dt: number, cam: THREE.Vector3, focus: THREE.Vector3) {
    this.hour = (this.hour + dt * this.timeScale) % 24;
    // güneş (sadeleştirilmiş İstanbul sonbaharı): ~07:15 doğar, ~18:45 batar; öğlen 50° (kısa, okunaklı gölgeler)
    const hh = this.hour, f = THREE.MathUtils.clamp((hh - 7.2) / 11.6, 0, 1);
    const el = THREE.MathUtils.degToRad(Math.max(2, 50 * Math.sin(Math.PI * f))), az = THREE.MathUtils.degToRad(105 + 150 * f);
    this.sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).normalize();
    const low = (this.low = 1 - THREE.MathUtils.smoothstep(Math.sin(el), 0.06, 0.5));
    this.night = Math.max(THREE.MathUtils.smoothstep(hh, 18.2, 19.6), 1 - THREE.MathUtils.smoothstep(hh, 5.8, 7.2));
    const N = this.night;
    // hava kendiliğinden değişir
    if (this.holdT > 0) this.holdT -= dt;
    else if (this.auto) {
      this.autoT -= dt;
      if (this.autoT <= 0) {
        this.autoT = 170 + Math.random() * 210; const r = Math.random(), w = this.weather, morning = hh > 5.5 && hh < 9;
        const nw: Weather = w === 'acik' ? (r < 0.5 ? 'bulutlu' : 'acik') : w === 'bulutlu' ? (r < 0.42 ? 'acik' : r < 0.66 ? 'yagmur' : r < 0.76 && morning ? 'sis' : 'bulutlu') : w === 'yagmur' ? (r < 0.7 ? 'bulutlu' : 'yagmur') : r < 0.6 ? 'acik' : 'bulutlu';
        if (nw !== w) { this.weather = nw; this.onWeather?.(nw); }
      }
    }
    // hava hedefleri
    const tgt = { acik: [0, 0, 0.2], bulutlu: [0, 0.12, 0.72], yagmur: [1, 0.22, 0.95], sis: [0, 1, 0.55] }[this.weather];
    if (this.weather === 'acik' || this.weather === 'bulutlu') tgt[1] = Math.max(tgt[1], 0.26 * (1 - THREE.MathUtils.smoothstep(hh, 7.4, 9.0)) * THREE.MathUtils.smoothstep(hh, 5.2, 6.6)); // sabah pusu
    const k = Math.min(1, dt * 0.4);
    this.wind += ((this.weather === 'yagmur' ? 0.85 : this.weather === 'bulutlu' ? 0.5 : 0.22) - this.wind) * Math.min(1, dt * 0.2);
    this.rainAmt += (tgt[0] - this.rainAmt) * k; this.fogAmt += (tgt[1] - this.fogAmt) * k; this.cover += (tgt[2] - this.cover) * k;
    const ov = THREE.MathUtils.clamp((this.cover - 0.3) / 0.6, 0, 1); // kapalılık: güneşi ne kadar örtüyor
    this.wet += ((this.weather === 'yagmur' ? 1 : 0) - this.wet) * Math.min(1, dt * (this.weather === 'yagmur' ? 0.15 : 0.03));
    // gökyüzü renkleri: gündüz → alçak güneş → gece; kapalı havada griye, siste beyaza döner
    const U = this.skyMat.uniforms, zen = skyU.uZen.value, hor = skyU.uHor.value, sc = skyU.uSunCol.value, A = this.cA, B = this.cB;
    const twi = Math.sin(Math.PI * Math.min(1, N * 1.25)) * (1 - ov); // alacakaranlık: ufukta kızıllık
    zen.copy(ZEN.day).lerp(ZEN.low, low).lerp(ZEN.night, N);
    hor.copy(HOR.day).lerp(HOR.low, low * 0.85).lerp(HOR.night, N).add(A.setRGB(0.22, 0.09, 0.05).multiplyScalar(twi * 0.5));
    sc.copy(SUNC.day).lerp(SUNC.low, low);
    const dayL = (1 - 0.6 * low) * (1 - N); // gün ışığı düzeyi
    const grey = A.setRGB(0.3, 0.33, 0.37).multiplyScalar(0.12 + 0.88 * dayL).lerp(B.setRGB(0.012, 0.015, 0.024), N);
    zen.lerp(grey, ov * 0.88); hor.lerp(B.copy(grey).multiplyScalar(1.25), ov * 0.85);
    if (this.fogAmt > 0.01) { hor.lerp(A.setRGB(0.55, 0.57, 0.6).multiplyScalar(0.08 + 0.92 * dayL), this.fogAmt * 0.85); zen.lerp(hor, this.fogAmt * 0.7); }
    // şimşek: sağanakta ara ara gök aydınlanır (çoğu kez art arda iki kez)
    if (this.rainAmt > 0.6) { this.flashT -= dt; if (this.flashT <= 0) { this.flashT = 9 + Math.random() * 24; this.flash = 1; this.flash2 = Math.random() < 0.6 ? 0.12 + Math.random() * 0.1 : 0; this.onThunder?.(0.4 + Math.random() * 2.8); } }
    if (this.flash2 > 0) { this.flash2 -= dt; if (this.flash2 <= 0) this.flash = 0.8; }
    this.flash = Math.max(0, this.flash - dt * 5);
    const fl = this.flash * this.flash;
    if (fl > 0.001) { zen.add(A.setRGB(0.5, 0.55, 0.7).multiplyScalar(fl * 0.5)); hor.add(A.setRGB(0.6, 0.65, 0.8).multiplyScalar(fl * 0.7)); }
    this.sunOcc += (this.cloudAt(this.sunDir, U.uTime.value) - this.sunOcc) * Math.min(1, dt * 1.2);
    const sunK = 1 - Math.max(ov * 0.86, 0.8 * this.sunOcc); // kapalı hava ya da güneşin önünden geçen bulut
    const sunAmt = (1 - N) * (1 - ov * 0.9) * (1 - this.fogAmt * 0.7); skyU.uSunAmt.value = sunAmt;
    (U.uGlow.value as THREE.Color).copy(sc).multiplyScalar((0.55 + 1.5 * low) * sunAmt);
    (U.uCloudLit.value as THREE.Color).copy(sc).multiplyScalar(1.05 * (1 - 0.35 * low) * (1 - N)).lerp(A.setRGB(0.5, 0.52, 0.56).multiplyScalar(0.1 + 0.9 * dayL), ov * 0.8).add(A.setRGB(0.02, 0.024, 0.036).multiplyScalar(N));
    (U.uCloudDark.value as THREE.Color).copy(zen).lerp(hor, 0.55).multiplyScalar(0.8).add(A.setRGB(0.1, 0.11, 0.13).multiplyScalar(dayL)).lerp(A.setRGB(0.2, 0.215, 0.24).multiplyScalar(0.1 + 0.9 * dayL), ov * 0.8).add(A.setRGB(0.03, 0.018, 0.008).multiplyScalar(N));
    skyU.uSunDir.value.copy(this.sunDir); U.uNight.value = N; U.uCover.value = this.cover; U.uTime.value += dt; U.uDisk.value = sunAmt > 0.03 || N > 0.5 ? Math.max(sunAmt, N * (1 - ov)) : 0;
    // sis: ufkun rengi (uzak yapılar gökyüzüne karışır)
    this.fog.color.copy(hor).multiplyScalar(0.94);
    this.fog.near = THREE.MathUtils.lerp(60, 15, this.fogAmt) * (1 - this.rainAmt * 0.4);
    this.fog.far = THREE.MathUtils.lerp(this.farFog * 1.15, 260, this.fogAmt) * (1 - this.rainAmt * 0.35);
    (this.stars.material as THREE.PointsMaterial).opacity = N * (1 - ov) * (1 - this.fogAmt);
    // ışıklar: güneş (alçalınca turuncu ve zayıf), gökyüzünden gelen mavi dolgu, yerden yansıyan sıcak ışık
    this.sun.color.copy(sc); if (low > 0) this.sun.color.lerp(A.setRGB(1.0, 0.5, 0.22), low * 0.35);
    this.sun.intensity = (4.7 - low * 1.9) * (1 - 0.8 * N) * sunK * (1 - this.fogAmt * 0.6);
    this.hemi.color.setRGB(0.66, 0.78, 1.0).lerp(A.setRGB(0.85, 0.72, 0.68), low * 0.6).lerp(A.setRGB(0.8, 0.83, 0.88), Math.max(ov, this.fogAmt)).lerp(A.setRGB(0.33, 0.4, 0.63), N);
    this.hemi.groundColor.setRGB(0.5, 0.45, 0.39).lerp(A.setRGB(0.55, 0.42, 0.33), low * 0.6).lerp(A.setRGB(0.17, 0.2, 0.33), N);
    this.hemi.intensity = (1.2 - low * 0.2) * (1 - 0.2 * N) * (1 + ov * 0.25) + fl * 6;
    if (N > 0.5) this.sun.color.lerp(A.setRGB(0.56, 0.65, 0.85), (N - 0.5) * 2);
    const lightDir = this.sunDir.clone().lerp(U.moonDir.value, THREE.MathUtils.smoothstep(N, 0.35, 0.9)).normalize(); // gece: ışık aydan gelir
    // gölge haritası araba ile kayarken kenarları kıpırdamasın: odak, ışık yönüne dik düzlemde bir gölge pikseline yuvarlanır
    const sf = this.snapV.copy(focus);
    if (this.shadows) {
      const texel = (2 * this.ext) / this.sun.shadow.mapSize.x, r = this.snapR.set(lightDir.z, 0, -lightDir.x).normalize(), u = this.snapU.crossVectors(lightDir, r).normalize();
      const a = sf.dot(r), b = sf.dot(u), c = sf.dot(lightDir);
      sf.set(0, 0, 0).addScaledVector(r, Math.round(a / texel) * texel).addScaledVector(u, Math.round(b / texel) * texel).addScaledVector(lightDir, c);
    }
    this.sun.position.copy(sf).addScaledVector(lightDir, 340); this.sun.target.position.copy(sf);
    this.sky.position.copy(cam); this.stars.position.copy(cam);
    facadeUniforms.uNight.value = THREE.MathUtils.smoothstep(N + 0.15 * Math.max(this.rainAmt, (this.fogAmt - 0.3) / 0.7, 0), 0.25, 0.8); // yağmurda ve siste ışıklar biraz erken yanar
    facadeUniforms.uWet.value = this.wet;
    facadeUniforms.uSkyZ.value.copy(zen); facadeUniforms.uSkyH.value.copy(hor); facadeUniforms.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity / 4.7); facadeUniforms.uSunA.value = sunAmt * (1 - 0.8 * this.sunOcc); facadeUniforms.uSunDirF.value.copy(lightDir);
    lampUniform.uNight.value = nightU.value = facadeUniforms.uNight.value; dimUnlit(N);
    this.envT -= dt; this.refreshEnv();
    // yağmur damlaları
    this.rain.visible = this.rainAmt > 0.05;
    if (this.rain.visible) {
      const p = this.rainPos, fall = dt * 26, active = Math.floor(this.rainN * this.rainAmt), box = [cam.x, cam.y + 7.5, cam.z];
      for (let i = 0; i < this.rainN; i++) {
        if (i >= active) { p[i * 6 + 1] = p[i * 6 + 4] = -999; continue; }
        p[i * 6 + 1] -= fall; p[i * 6 + 4] -= fall; p[i * 6] += dt * 1.5; p[i * 6 + 3] += dt * 1.5;
        if (p[i * 6 + 1] < -900) { this.respawnDrop(i, cam); continue; }
        // kutudan çıkan damla karşı yüzden girer: araba ne hızla giderse gitsin yağmur eşit dağılır (hepsi yukarıda yeniden doğunca hızda seyreliyor, ışınlanınca perde gibi iniyordu)
        for (let o = 0; o < 3; o++) { const s = o === 1 ? 45 : 80, d = s * Math.round((p[i * 6 + o] - box[o]) / s); if (d) { p[i * 6 + o] -= d; p[i * 6 + 3 + o] -= d; } }
      }
      this.rain.geometry.attributes.position.needsUpdate = true;
    }
  }
  hourText() { const h = Math.floor(this.hour), m = Math.floor((this.hour - h) * 60); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; }
}
