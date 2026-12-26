// Gökyüzü, güneş, gün/gece döngüsü ve hava durumu (açık, bulutlu, yağmur, sis).
// Görünen açık gök İstanbul haritasınınkidir (gok.ts): saate göre renk geçişi ve ince bulutlar. Kapalı hava, yağmur ve sahneyi aydınlatan ortam ışığı gerçek HDRI fotoğraflardan gelir (tools/gok.py): açık gün, alçak güneş, gün batımı, bulutlu, yağmurlu, gece, bulutlu gece.
// Saat ve havaya göre en çok üç kubbe karışır, hepsi oyunun güneşine göre döner. Sahnedeki her şeyin aldığı gök ışığı ve yansıma bu görüntüden üretilir.
// Fotoğraflar gelene kadar (yavaş ağ) aynı renklerde sade bir gökyüzü görünür.
import * as THREE from 'three';
import { facadeUniforms } from './world/buildings';
import { lampUniform } from './world/props';
import { nightU, daylit, dimUnlit } from './world/night';
import { OU, SIS_GLSL, gor } from './ortak';
import { getJson } from './net';
import { GOK_GLSL, gokRenk, gokU, gurultu } from './gok';

export type Weather = 'acik' | 'bulutlu' | 'yagmur' | 'sis';
export const WEATHER_TR: Record<Weather, string> = { acik: 'Açık', bulutlu: 'Bulutlu', yagmur: 'Yağmur', sis: 'Sis' };

const V3 = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
// gökyüzü renkleri (doğrusal, ton eşlemeden önce): gündüz, alçak güneş, gece
const ZEN = { day: V3(0.03, 0.105, 0.34), low: V3(0.05, 0.085, 0.23), night: V3(0.0022, 0.0036, 0.01) };
const HOR = { day: V3(0.46, 0.6, 0.8), low: V3(0.78, 0.5, 0.33), night: V3(0.011, 0.015, 0.032) };
const SUNC = { day: V3(1.0, 0.95, 0.87), low: V3(1.0, 0.6, 0.3) };
/** gökyüzünü okuyan öbür gölgelendiriciler (deniz) için ortak değerler */
export const skyU = { uZen: { value: V3(0, 0, 0) }, uHor: { value: V3(0, 0, 0) }, uSunCol: { value: V3(1, 1, 1) }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunAmt: { value: 1 }, uGlow: { value: V3(0, 0, 0) }, uMoonDir: { value: new THREE.Vector3(0.42, 0.6, 0.68).normalize() }, uNight: { value: 0 } };

/** ışığı yanan pencere oranı (haritadaki çizelge): akşam artar, gece yarısına doğru azalır, sabaha karşı çok az */
const YANAN = [[0, 0.2], [2, 0.12], [5, 0.10], [6.5, 0.20], [7.5, 0.10], [17.5, 0.16], [19, 0.40], [20.5, 0.52], [22, 0.46], [23, 0.32], [24, 0.20]];
const yanan = (s: number) => { for (let i = 0; i < YANAN.length - 1; i++) if (s <= YANAN[i + 1][0]) { const [a, u] = YANAN[i], [b, v] = YANAN[i + 1]; return u + (v - u) * Math.max(0, (s - a) / (b - a)); } return 0.2; };
/** gökyüzü kubbeleri: E = yatay yüzeye düşen gök ışığı (güneş en çok 4,7 iken), tint = renk düzeltmesi */
const KUB = { acik: { E: 1.32, t: [1, 1, 1] }, alcak: { E: 0.95, t: [1, 1, 1] }, batim: { E: 1.0, t: [1.05, 1.0, 0.84] }, bulut: { E: 1.85, t: [1, 1, 1] }, yagmur: { E: 1.0, t: [0.95, 1, 1.06] }, gece: { E: 0.15, t: [0.56, 0.76, 1.3] }, gecebulut: { E: 0.17, t: [1.02, 0.88, 0.84] } } as const;
type KAd = keyof typeof KUB; interface KVeri { ort: number[]; ufuk: number[][]; tepe: number[] }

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
  private rend: THREE.WebGLRenderer | null = null; cover = 0.2; low = 0;
  readonly sun: THREE.DirectionalLight; /** ortam ışığı çarpanı (şimşekte artar) */ ortam = 1;
  readonly sky: THREE.Mesh; private skyMat: THREE.ShaderMaterial;
  private stars: THREE.Points; private rain: THREE.LineSegments; private rainPos: Float32Array; private rainN: number;
  readonly fog: THREE.Fog;
  readonly sunDir = new THREE.Vector3(); /** ışığın geldiği yön (gündüz güneş, gece ay) */ readonly isikYon = new THREE.Vector3(0, 1, 0);
  private pmrem: THREE.PMREMGenerator | null = null; private envScene = new THREE.Scene(); private envRT: THREE.WebGLRenderTarget | null = null; private envKey = ''; private envT = 0;
  private ext: number; private bos = (() => { const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); t.needsUpdate = true; return t; })();
  private kub = new Map<KAd, { J: KVeri; tex: THREE.Texture | null }>(); private kGir = 0; private kSira: KAd[] = [];
  /** HDRI kubbeleri yükler: önce o an gerekenler, kalanlar arka planda */
  async loadSky(base: string) {
    try {
      const J = await getJson<{ K: number; gok: Record<KAd, KVeri> }>(base + 'gok.json'); this.skyMat.uniforms.uK.value = J.K; for (const k of Object.keys(J.gok) as KAd[]) this.kub.set(k, { J: J.gok[k], tex: null }); this.agirlik();
      const L = new THREE.TextureLoader(), al = async (k: KAd) => { const q = this.kub.get(k)!; if (q.tex) return; const t = await L.loadAsync(`${base}gok_${k}.jpg`); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.flipY = false; t.needsUpdate = true; q.tex = t; this.envKey = ''; };
      const ilk = this.kSira.slice(0, 3); await Promise.all(ilk.map(al)); void (async () => { for (const k of this.kub.keys()) await al(k).catch(() => { /* sonra yeniden denenmez: öbür kubbeler taşır */ }); })();
    } catch (e) { console.warn('gökyüzü fotoğrafları yüklenemedi', e); }
  }
  private ku: { k: KAd; w: number }[] = [];
  /** saat ve havaya göre kubbe ağırlıkları (toplamı 1) */
  private agirlik() {
    const S = THREE.MathUtils.smoothstep, N = this.night, hh = this.hour, ov = S(THREE.MathUtils.clamp((this.cover - 0.3) / 0.6, 0, 1), 0.08, 0.62), rr = Math.max(this.rainAmt, Math.min(1, this.fogAmt * 1.15) * (this.weather === 'sis' || this.fogAmt > 0.4 ? 1 : 0), S(this.cover, 0.84, 0.95)), lk = S(this.low, 0.22, 0.85), bt = hh > 12 ? S(hh, 17.2, 18.1) : 1 - S(hh, 7.0, 8.0), D = (1 - N) * (1 - ov);
    const w: Record<KAd, number> = { acik: D * (1 - lk), alcak: D * lk * (1 - bt), batim: D * lk * bt, bulut: (1 - N) * ov * (1 - rr), yagmur: (1 - N) * ov * rr, gece: N * (1 - ov), gecebulut: N * ov };
    this.ku = (Object.keys(w) as KAd[]).map((k) => ({ k, w: w[k] })).filter((q) => q.w > 0.004).sort((a, b) => b.w - a.w); this.kSira = this.ku.map((q) => q.k); return this.ku;
  }
  /** renderer: gökyüzünden yansıma ortamı üretmek için; ext: gölgenin arabanın çevresinde kapsadığı yarı genişlik (m) */
  constructor(private scene: THREE.Scene, private shadows: boolean, private farFog: number, private phone: boolean, renderer: THREE.WebGLRenderer | null = null, opts: { shadowMap?: number; shadowExt?: number } = {}) {
    this.fog = new THREE.Fog(0xd6e2ea, 200, farFog); scene.fog = this.fog;
    this.sun = new THREE.DirectionalLight(0xfff1dc, 2.4);
    const ext = (this.ext = opts.shadowExt ?? 90);
    if (shadows) {
      this.sun.castShadow = true; const s = this.sun.shadow, ms = opts.shadowMap ?? (phone ? 1024 : 2048); s.mapSize.set(ms, ms);
      const cam = s.camera as THREE.OrthographicCamera; cam.left = -ext; cam.right = ext; cam.top = ext; cam.bottom = -ext; cam.near = 1; cam.far = 700; s.bias = -0.0002; s.normalBias = 1.1 * ((2 * ext) / ms); s.radius = ext; /* gölge pikseli kadar: küçük tutulur ki gölge cismin dibinden kopmasın. radius: ortak.ts yarı genişliği buradan okur */
    }
    scene.add(this.sun, this.sun.target);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, defines: { ...(phone ? {} : { KESKIN: 1 }) },
      uniforms: { ...OU, uUfuk: gokU.uUfuk, uOrta: gokU.uOrta, uTepe: gokU.uTepe, uBulut: gokU.uBulut, uPar: gokU.uPar, uYay: gokU.uYay, uHar: gokU.uHar, tGur: { value: gurultu(phone) }, uPus: { value: 1 }, uZen: skyU.uZen, uHor: skyU.uHor, uSunCol: skyU.uSunCol, uGlow: skyU.uGlow, moonDir: skyU.uMoonDir, uNight: skyU.uNight, uTime: { value: 0 }, uDisk: { value: 1 }, uEnv: { value: 0 }, uYer: { value: V3(0.1, 0.1, 0.1) },
        tG0: { value: this.bos }, tG1: { value: this.bos }, tG2: { value: this.bos }, uG0: { value: new THREE.Vector4() }, uG1: { value: new THREE.Vector4() }, uG2: { value: new THREE.Vector4() }, uK: { value: 1.6 }, uBoya: { value: 1 }, uRuz: { value: new THREE.Vector2(0.8, 0.6) }, uFlash: { value: V3(0, 0, 0) } },
      vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }',
      fragmentShader: `${SIS_GLSL}
        ${GOK_GLSL}
        uniform sampler2D tGur; uniform float uPus; uniform vec3 uZen; uniform vec3 uHor; uniform vec3 uSunCol; uniform vec3 uGlow; uniform vec3 moonDir; uniform vec3 uYer; uniform vec3 uFlash; uniform float uNight; uniform float uTime; uniform float uDisk; uniform float uEnv; uniform float uK; uniform float uBoya; uniform vec2 uRuz;
        uniform sampler2D tG0; uniform sampler2D tG1; uniform sampler2D tG2; uniform vec4 uG0; uniform vec4 uG1; uniform vec4 uG2; varying vec3 vD;
        #ifdef VERI
        layout(location = 1) out highp vec4 pc_veri;
        #endif
        vec2 yon(vec3 d){ vec2 s = uGunS.xz / max(length(uGunS.xz), 1e-4); return vec2(0.5 + atan(d.z * s.x - d.x * s.y, dot(d.xz, s)) * 0.15915494, 1.0 - asin(clamp(d.y, 0.0, 1.0)) * 0.63661977); }
        #ifdef KESKIN
        /* bulutlar büyütülünce yumuşamasın: Catmull-Rom örnekleme (5 okuma) */
        vec3 oku(sampler2D t, vec2 uv){ vec2 S = vec2(textureSize(t, 0)), p = uv * S, c = floor(p - 0.5) + 0.5, f = p - c, w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w12 = w1 + w2, a = (c - 1.0) / S, b = (c + w2 / w12) / S, e = (c + 2.0) / S;
          vec4 r = vec4(texture2D(t, vec2(b.x, a.y)).rgb, 1.0) * (w12.x * w0.y) + vec4(texture2D(t, vec2(a.x, b.y)).rgb, 1.0) * (w0.x * w12.y) + vec4(texture2D(t, b).rgb, 1.0) * (w12.x * w12.y) + vec4(texture2D(t, vec2(e.x, b.y)).rgb, 1.0) * (w3.x * w12.y) + vec4(texture2D(t, vec2(b.x, e.y)).rgb, 1.0) * (w12.x * w3.y); return clamp(r.rgb / r.a, 0.0, 0.985); }
        #else
        vec3 oku(sampler2D t, vec2 uv){ return texture2D(t, uv).rgb; }
        #endif
        vec3 ac(vec3 y){ return uK * y / max(1.0 - y, 0.015); }
        vec3 kubbe(vec3 d){ vec2 uv = yon(d); vec3 c = vec3(0.0); float en = uEnv > 0.5 ? 9.0 : 1.5; /* w = 2: açık gök kubbesi; yalnız ortam ışığında kullanılır, görünen gökte yerini haritanın göğü alır */ if (uG0.w > 0.0 && uG0.w < en) c += ac(oku(tG0, uv)) * uG0.rgb; if (uG1.w > 0.0 && uG1.w < en) c += ac(oku(tG1, uv)) * uG1.rgb; if (uG2.w > 0.0 && uG2.w < en) c += ac(oku(tG2, uv)) * uG2.rgb; return c; }
        void main(){
          vec3 d = normalize(vD); float h = d.y, hc = clamp(h, 0.0, 1.0), t = pow(1.0 - hc, 3.4), mu = max(dot(d, uGunS), 0.0); vec3 c = mix(uZen, uHor, t);
          if (uEnv < 0.5) c *= 1.0 - uHar;
          if (uBoya < 0.999 && (uEnv > 0.5 || uHar < 0.999)) { // HDRI kubbeler; bulutlar rüzgârla süzülür (iki evre birbirine karışır)
            vec3 k;
            #ifdef KESKIN
            if (uEnv < 0.5 && h > 0.02) { vec2 P = d.xz / max(h, 0.04); float a = uTime * 0.022, f1 = fract(a), f2 = fract(a + 0.5); k = mix(kubbe(normalize(vec3(P.x - uRuz.x * (f1 - 0.5) * 0.28, 1.0, P.y - uRuz.y * (f1 - 0.5) * 0.28))), kubbe(normalize(vec3(P.x - uRuz.x * (f2 - 0.5) * 0.28, 1.0, P.y - uRuz.y * (f2 - 0.5) * 0.28))), abs(2.0 * f1 - 1.0)); k = mix(kubbe(d), k, smoothstep(0.02, 0.09, h)); } else
            #endif
            k = kubbe(d);
            if (uEnv < 0.5) k *= 1.0 - 0.5 * uNight * (1.0 - uHar); /* şehirde gece göğü koyu görünür */
            c = mix(k, c, uBoya); }
          if (uEnv < 0.5 && uHar > 0.001) { // haritanın göğü ve ince yüksek bulutları (ufka doğru seyrelir)
            vec3 g = harGok(d, uGunS); if (h > 0.02) { vec2 q = d.xz / (h + 0.12) * 0.07 + uRuz * uTime * 0.00022; float n = texture2D(tGur, q + vec2(0.31, 0.77)).b * 0.6 + texture2D(tGur, q * 2.9 + 0.5).a * 0.4, b = smoothstep(0.57, 0.86, n) * smoothstep(0.02, 0.22, h) * 0.62; vec3 x = g / (1.0 + g), y = uBulut / (1.0 + uBulut); x = mix(x, y, b); g = x / (1.0 - x); /* karışım ekrandaki tonda yapılır (ince bulut beyaz leke olmaz) */ }
            c += g * uHar; }
          // güneşin çevresinde saçılan ışık, güneş tekeri, ay ve halesi, ufukta şehir ışığı
          c += uGlow * (pow(mu, 9.0) * 0.07 + pow(mu, 60.0) * 0.28 + pow(mu, 500.0) * 1.1) * (0.4 + 0.6 * t); c += uSunCol * smoothstep(0.99972, 0.9999, mu) * 34.0 * uDisk * smoothstep(-0.015, 0.02, h);
          float mo = max(dot(d, moonDir), 0.0); c += vec3(0.8, 0.86, 1.0) * (smoothstep(0.99955, 0.9997, mo) * 3.0 * uDisk + pow(mo, 500.0) * 0.10 + pow(mo, 30.0) * 0.010) * uNight; c += vec3(0.055, 0.034, 0.016) * uNight * (1.0 - 0.75 * uHar) * exp(-max(h, 0.0) * 8.0) + uFlash;
          // hava: gökyüzü de yeryüzüyle aynı pusun arkasındadır (ufka doğru yol uzar)
          { float od = uPus * uSis.x * exp(-max(cameraPosition.y - uSisT, 0.0) * uSis.y) / (uSis.y * max(h, 0.0015)); vec3 T = exp(-od * uSisK); c = c * T + (sisUfuk(d) + sisGun(d)) * (1.0 - T); }
          if (uEnv > 0.5) c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 0.72); // göz gölgedeki maviye alışır: aydınlatan gök, görünen gökten daha az doygundur
          if (uEnv > 0.5) c = mix(c, uYer, smoothstep(0.01, -0.05, h)); // yansıma ortamının altı: güneş alan zemin (yukarı dönen ışık)
          gl_FragColor = vec4(c, 1.0);
          #ifdef VERI
          pc_veri = vec4(0.0);
          #endif
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    if (gor.post) this.skyMat.defines.VERI = 1;
    const sg0 = new THREE.SphereGeometry(5000, 24, 12);
    this.sky = new THREE.Mesh(sg0, this.skyMat); this.sky.frustumCulled = false; this.sky.renderOrder = -10; scene.add(this.sky);
    { const m = new THREE.Mesh(sg0, this.skyMat); m.frustumCulled = false; this.envScene.add(m); }
    if (renderer) { this.pmrem = new THREE.PMREMGenerator(renderer); this.rend = renderer; }
    // yıldızlar
    const sp: number[] = [], sc: number[] = []; for (let i = 0; i < 2600; i++) { const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u); if (u < 0.05) continue; sp.push(r * Math.cos(t) * 4500, Math.abs(u) * 4500, r * Math.sin(t) * 4500); const b = 0.1 + 1.5 * Math.pow(Math.random(), 7), k = Math.random(); sc.push(b * (0.85 + 0.3 * k), b * 0.95, b * (1.15 - 0.3 * k)); } // çoğu sönük, birkaçı parlak; kimi mavimsi kimi sarımsı
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); sg.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, vertexColors: true, size: phone ? 0.8 : 1.15, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); this.stars.frustumCulled = false; scene.add(this.stars);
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
    const step = this.phone ? 3 : 12, key = `${Math.round(this.hour * step)}|${Math.round(this.cover * 8)}|${Math.round(this.fogAmt * 4)}|${Math.round(this.night * 8)}|${Math.round(this.rainAmt * 4)}`;
    if (!force && (key === this.envKey || this.envT > 0)) return;
    this.envKey = key; this.envT = this.phone ? 4 : 1.2;
    const u = this.skyMat.uniforms, eski = u.uDisk.value, ek = OU.uSis.value.x; u.uDisk.value = 0; u.uEnv.value = 1; OU.uSis.value.x = ek * 0.6;
    const rt = this.pmrem.fromScene(this.envScene, 0, 1, 9000); u.uDisk.value = eski; u.uEnv.value = 0; OU.uSis.value.x = ek;
    this.scene.environment = rt.texture; if (this.envRT) this.envRT.dispose(); this.envRT = rt;
  }
  private snapV = new THREE.Vector3(); private snapR = new THREE.Vector3(); private snapU = new THREE.Vector3();
  private cA = new THREE.Color(); private cB = new THREE.Color(); private v3 = new THREE.Vector3();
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
    // gökyüzü renkleri: kubbelerin tepe ve ufuk renkleri (fotoğraf yoksa gündüz → alçak güneş → gece geçişi)
    const U = this.skyMat.uniforms, zen = skyU.uZen.value, hor = skyU.uHor.value, sc = skyU.uSunCol.value, A = this.cA, B = this.cB;
    const twi = Math.sin(Math.PI * Math.min(1, N * 1.25)) * (1 - ov); // alacakaranlık: ufukta kızıllık
    sc.copy(SUNC.day).lerp(SUNC.low, low); const dayL = (1 - 0.6 * low) * (1 - N); // gün ışığı düzeyi
    const ku = this.agirlik().filter((q) => this.kub.get(q.k)?.tex).slice(0, 3); let tw = 0, var_ = 0, Egok = 0; for (const q of ku) tw += q.w; for (const q of this.ku) var_ += q.w;
    const S5 = OU.uSisU.value; for (const v of S5) v.set(0, 0, 0); const slot = [U.uG0.value, U.uG1.value, U.uG2.value] as THREE.Vector4[], ts = [U.tG0, U.tG1, U.tG2]; for (const v of slot) v.set(0, 0, 0, 0);
    if (tw > 0.02) {
      zen.setRGB(0, 0, 0); hor.setRGB(0, 0, 0); let har = 0;
      ku.forEach((q, i) => { const K = KUB[q.k], J = this.kub.get(q.k)!, kis = q.k === 'bulut' || q.k === 'yagmur' ? 1 - 0.62 * low : q.k === 'acik' ? 1 - 0.2 * low : 1, L = (K.E * kis * q.w) / (tw * Math.PI); Egok += L * Math.PI;
        const acik = q.k === 'acik' || q.k === 'alcak' || q.k === 'batim' || q.k === 'gece'; if (acik) har += q.w / tw; slot[i].set(L * K.t[0], L * K.t[1], L * K.t[2], acik ? 2 : 1); ts[i].value = J.tex; zen.r += L * K.t[0] * J.J.tepe[0]; zen.g += L * K.t[1] * J.J.tepe[1]; zen.b += L * K.t[2] * J.J.tepe[2]; hor.r += L * K.t[0] * J.J.ufuk[0][0]; hor.g += L * K.t[1] * J.J.ufuk[0][1]; hor.b += L * K.t[2] * J.J.ufuk[0][2];
        for (let k = 0; k < 5; k++) { const u = J.J.ufuk[k]; S5[k].x += L * K.t[0] * u[0]; S5[k].y += L * K.t[1] * u[1]; S5[k].z += L * K.t[2] * u[2]; } });
      this.kGir = Math.min(1, this.kGir + dt * 1.5); har = Math.min(1, har); this.harGok(har, zen, hor, S5);
    } else {
      zen.copy(ZEN.day).lerp(ZEN.low, low).lerp(ZEN.night, N); hor.copy(HOR.day).lerp(HOR.low, low * 0.85).lerp(HOR.night, N).add(A.setRGB(0.22, 0.09, 0.05).multiplyScalar(twi * 0.5));
      const grey = A.setRGB(0.3, 0.33, 0.37).multiplyScalar(0.12 + 0.88 * dayL).lerp(B.setRGB(0.012, 0.015, 0.024), N); zen.lerp(grey, ov * 0.88); hor.lerp(B.copy(grey).multiplyScalar(1.25), ov * 0.85); S5[0].set(hor.r, hor.g, hor.b); Egok = 1.1 * dayL + 0.2 * N; this.kGir = 0; this.harGok((1 - ov) * 0.999, zen, hor, S5);
    }
    U.uBoya.value = 1 - this.kGir; { const k = 1 - gokU.uHar.value; S5[0].x += 0.034 * N * k; S5[0].y += 0.021 * N * k; S5[0].z += 0.0105 * N * k; } U.uPus.value = 1 - gokU.uHar.value * (1 - THREE.MathUtils.smoothstep(this.fogAmt, 0.12, 0.42)); gokU.uGece.value = N;
    if (this.fogAmt > 0.3) { const k = (this.fogAmt - 0.3) / 0.7; S5[0].lerp(this.v3.set(0.55, 0.57, 0.6).multiplyScalar(0.07 + 0.93 * dayL), k * 0.7); for (let q = 1; q < 5; q++) S5[q].multiplyScalar(1 - 0.8 * k); } // siste ufuk her yönde aynı
    // şimşek: sağanakta ara ara gök aydınlanır (çoğu kez art arda iki kez)
    if (this.rainAmt > 0.6) { this.flashT -= dt; if (this.flashT <= 0) { this.flashT = 9 + Math.random() * 24; this.flash = 1; this.flash2 = Math.random() < 0.6 ? 0.12 + Math.random() * 0.1 : 0; this.onThunder?.(0.4 + Math.random() * 2.8); } }
    if (this.flash2 > 0) { this.flash2 -= dt; if (this.flash2 <= 0) this.flash = 0.8; }
    this.flash = Math.max(0, this.flash - dt * 5);
    const fl = this.flash * this.flash;
    (U.uFlash.value as THREE.Color).setRGB(0.28, 0.31, 0.4).multiplyScalar(fl); this.ortam = 1 + fl * 4;
    this.sunOcc += (this.cloudAt(this.sunDir, U.uTime.value) - this.sunOcc) * Math.min(1, dt * 1.2);
    const sunK = 1 - Math.max(ov * 0.86, 0.8 * this.sunOcc); // kapalı hava ya da güneşin önünden geçen bulut
    const sunAmt = (1 - N) * (1 - ov * 0.9) * (1 - this.fogAmt * 0.7); skyU.uSunAmt.value = sunAmt;
    (U.uGlow.value as THREE.Color).copy(sc).multiplyScalar((0.55 + 1.5 * low) * sunAmt);
    skyU.uSunDir.value.copy(this.sunDir); U.uNight.value = N; U.uTime.value += dt; (U.uRuz.value as THREE.Vector2).set(this.windDir[0], this.windDir[1]).multiplyScalar(0.5 + this.wind); U.uDisk.value = sunAmt > 0.03 || N > 0.5 ? Math.max(sunAmt, N * (1 - ov)) : 0;
    // sis: ufkun rengi (uzak yapılar gökyüzüne karışır)
    this.fog.color.setRGB(S5[0].x, S5[0].y, S5[0].z);
    this.fog.near = THREE.MathUtils.lerp(60, 15, this.fogAmt) * (1 - this.rainAmt * 0.4);
    // açık havada haritadaki kadar ince (5 km'de üçte bir), bulutta ve sabah pusunda koyulaşır, siste 260 m
    const yog = 0.000042 * Math.pow(250, Math.pow(this.fogAmt, 0.8)) * (1 + 2.2 * this.rainAmt); this.fog.far = Math.min(this.farFog, 2.7 / yog);
    { // havanın yoğunluğu: görüş uzaklığına bağlı; sabah pusu ve sis yere yapışık durur. Açık havada mavi ışık daha çok saçılır
      const f = this.fogAmt, gri = Math.max(ov * 0.7, Math.min(1, f * 1.4)); OU.uSis.value.x = yog; OU.uSis.value.y = 1 / THREE.MathUtils.lerp(520, 52, Math.min(1, f * 2.2)); OU.uSisK.value.set(0.8 + 0.2 * gri, 1, 1.28 - 0.28 * gri); OU.uGunS.value.copy(this.sunDir); OU.uSisT.value += (Math.max(0, focus.y - 4) * Math.min(1, f * 1.5) - OU.uSisT.value) * (dt > 0 ? Math.min(1, dt * 0.8) : 1); }
    (this.stars.material as THREE.PointsMaterial).opacity = N * (1 - ov) * (1 - this.fogAmt);
    // ışıklar: güneş (alçalınca turuncu ve zayıf), gökyüzünden gelen mavi dolgu, yerden yansıyan sıcak ışık
    this.sun.color.copy(sc); if (low > 0) this.sun.color.lerp(A.setRGB(1.0, 0.5, 0.22), low * 0.35);
    this.sun.intensity = (4.7 - low * 1.9) * (1 - 0.8 * N) * sunK * (1 - this.fogAmt * 0.6);
    if (this.shadows && this.rend) { const g = (this.sun.shadow.intensity = THREE.MathUtils.smoothstep(this.sun.intensity, 0.16, 0.34)); this.rend.shadowMap.autoUpdate = g > 0.01; } // yağmurlu gecede doğrudan ışık yok denecek kadar az: gölge haritası boşuna çizilmez
    if (N > 0.5) this.sun.color.lerp(A.setRGB(0.56, 0.65, 0.85), (N - 0.5) * 2);
    const lightDir = this.sunDir.clone().lerp(U.moonDir.value, THREE.MathUtils.smoothstep(N, 0.35, 0.9)).normalize(); // gece: ışık aydan gelir
    this.isikYon.copy(lightDir);
    // gölge haritası araba ile kayarken kenarları kıpırdamasın: odak, ışık yönüne dik düzlemde bir gölge pikseline yuvarlanır
    const sf = this.snapV.copy(focus);
    if (this.shadows) {
      const texel = (2 * this.ext) / this.sun.shadow.mapSize.x, r = this.snapR.set(lightDir.z, 0, -lightDir.x).normalize(), u = this.snapU.crossVectors(lightDir, r).normalize();
      const a = sf.dot(r), b = sf.dot(u), c = sf.dot(lightDir);
      sf.set(0, 0, 0).addScaledVector(r, Math.round(a / texel) * texel).addScaledVector(u, Math.round(b / texel) * texel).addScaledVector(lightDir, c);
    }
    this.sun.position.copy(sf).addScaledVector(lightDir, 340); this.sun.target.position.copy(sf);
    { // güneşin pustaki parıltısı; çevredeki cephelerin ve yolun parlaklığı (dar sokakta ve yansımalarda görünür); yerden yukarı dönen ışık
      const I = this.sun.intensity, C = this.sun.color, el2 = Math.max(0.03, lightDir.y), gun = (1 - N) * sunK, g = OU.uSisG.value.set(sc.r, sc.g, sc.b).multiplyScalar((0.55 + 1.5 * low + 1.2 * Math.min(1, this.fogAmt * 2.5) * low) * gun * (1 - 0.6 * Math.max(0, this.fogAmt - 0.3))); g.x *= 1 - 0.0 * low; const lamba = N;
      const duvar = 0.2 * I * (1 - 0.35 * low), yerE = I * el2; OU.uSehir.value.setRGB((0.36 * (C.r * duvar + Egok * 0.42)) / Math.PI + 0.052 * lamba, (0.33 * (C.g * duvar + Egok * 0.43)) / Math.PI + 0.033 * lamba, (0.285 * (C.b * duvar + Egok * 0.47)) / Math.PI + 0.017 * lamba); OU.uYol.value.setRGB((0.12 * (C.r * yerE * 0.6 + Egok * 0.7)) / Math.PI + 0.022 * lamba, (0.118 * (C.g * yerE * 0.6 + Egok * 0.7)) / Math.PI + 0.015 * lamba, (0.115 * (C.b * yerE * 0.6 + Egok * 0.75)) / Math.PI + 0.008 * lamba);
      (U.uYer.value as THREE.Color).setRGB((0.17 * (C.r * yerE * 0.75 + Egok)) / Math.PI + 0.012 * lamba, (0.155 * (C.g * yerE * 0.75 + Egok)) / Math.PI + 0.008 * lamba, (0.135 * (C.b * yerE * 0.75 + Egok)) / Math.PI + 0.005 * lamba); }
    this.sky.position.copy(cam); this.stars.position.copy(cam);
    facadeUniforms.uNight.value = THREE.MathUtils.smoothstep(N + 0.15 * Math.max(this.rainAmt, (this.fogAmt - 0.3) / 0.7, 0), 0.25, 0.8); // yağmurda ve siste ışıklar biraz erken yanar
    facadeUniforms.uWet.value = this.wet; facadeUniforms.uLit.value = Math.max(yanan(hh), 0.3 * Math.max(this.rainAmt, this.fogAmt - 0.4, 0));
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
  /** haritanın göğü: saatten güneşin yüksekliği (batınca ufkun altına iner), renkler, tepe / ufuk ve pus renkleri */
  private harGok(pay: number, zen: THREE.Color, hor: THREE.Color, S5: THREE.Vector3[]) {
    const hh = this.hour, f = (hh - 7.2) / 11.6, alt = f >= 0 && f <= 1 ? 50 * Math.sin(Math.PI * f) : f > 1 ? -(hh - 18.8) * 20 : -(7.2 - hh) * 14; gokRenk(Math.max(-16, alt)); gokU.uHar.value = pay;
    const u = gokU.uUfuk.value, y = gokU.uYay.value; zen.lerp(gokU.uTepe.value, pay); hor.lerp(u, pay); for (const v of S5) v.multiplyScalar(1 - pay); const ek = (v: THREE.Vector3, c: THREE.Color, k: number) => { v.x += c.r * k; v.y += c.g * k; v.z += c.b * k; };
    ek(S5[0], u, pay); ek(S5[0], y, 0.25 * pay); ek(S5[1], y, 0.42 * pay); ek(S5[3], y, 0.25 * pay);
  }
  hourText() { const h = Math.floor(this.hour), m = Math.floor((this.hour - h) * 60); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; }
}
