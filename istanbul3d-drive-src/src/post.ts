// Kamera hattı. Sahne, geniş parlaklık aralıklı bir ara görüntüye çizilir; yanında ikinci bir görüntü nesnelerin kendi hareketini ve ışığın paylarını taşır (ortak.ts). Sonra sırayla:
//  1) ortam gölgesi: köşe ve diplerde gök ışığı azalır (yalnız ortam ışığından düşülür)
//  2) temas gölgesi: lastiğin yere, direğin kaldırıma değdiği yerdeki ince gölge; ışık yönünde derinlik görüntüsünde aranır (yalnız doğrudan ışıktan düşülür)
//  3) ekran yansıması: ıslak yolda ve denizde arabalar, lambalar, binalar
//  4) hacimsel ışık: güneş huzmeleri binaların arasından süzülür (gölge haritasından)
//  5) zamansal kenar yumuşatma (TAA): kamera her karede yarım pikselden az kayar, kareler harekete göre üst üste biriktirilir. İç çözünürlük düşükse görüntüyü ekrana göre büyütür
//  6) hıza bağlı hareket bulanıklığı: her nokta ekranda kaydığı yön ve miktarda bulanır; oyuncunun arabası ve aynı hızda gidenler net kalır
//  7) ışıma (bloom), göz uyumu (pozlama), sinematik ton eşleme (ACES), renk, keskinleştirme, köşe kararması
// Telefonda hafif sürüm çalışır: 5-6-7 (kısa örnekli), gerisi kapalı.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { OU, SIS_GLSL } from './ortak';

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const DEPTH = `uniform highp sampler2D tDepth; uniform vec4 uProj; /* x: tan(fov/2)*en-boy, y: tan(fov/2), z: yakın, w: uzak */ uniform vec2 uFull; /* iç çözünürlük (piksel) */
  float viewZ(float d){ return uProj.z * uProj.w / ((uProj.w - uProj.z) * d - uProj.w); }
  /* örnek noktası en yakın tam piksel merkezine oturtulur: derinlik ile konum aynı pikselden gelir (yoksa yatık zeminde bantlar oluşur) */
  vec3 vpos(vec2 uv){ uv = (floor(uv * uFull) + 0.5) / uFull; float z = viewZ(texture2D(tDepth, uv).x); return vec3((uv * 2.0 - 1.0) * uProj.xy * -z, z); }
  vec2 toUv(vec3 q){ return q.xy / (-q.z * uProj.xy) * 0.5 + 0.5; }
  vec3 yuzN(vec2 uc, vec3 p){ vec2 e = 1.0 / uFull; vec3 pr = vpos(uc + vec2(e.x, 0.0)), pl = vpos(uc - vec2(e.x, 0.0)), pu = vpos(uc + vec2(0.0, e.y)), pd = vpos(uc - vec2(0.0, e.y)); vec3 dx = abs(pr.z - p.z) < abs(pl.z - p.z) ? pr - p : p - pl, dy = abs(pu.z - p.z) < abs(pd.z - p.z) ? pu - p : p - pd; return normalize(cross(dx, dy)); }`;
/** bozuk (NaN/sonsuz) ya da aşırı parlak nokta efektlere yayılmasın */
const SAFE = 'vec3 safe(vec3 c, float m){ return c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0 ? min(c, vec3(m)) : vec3(0.0); }';
/** dağınık ama gözü yormayan gürültü; her karede kayar, zamansal yumuşatma ortalamasını alır */
const IGN = 'uniform float uKare; float ign(vec2 p){ return fract(52.9829189 * fract(dot(p + 5.588238 * uKare, vec2(0.06711056, 0.00583715)))); }';
const LUM = 'const vec3 LW = vec3(0.2126, 0.7152, 0.0722);';
const mat = (fs: string, uniforms: Record<string, THREE.IUniform>, extra: THREE.ShaderMaterialParameters = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, fog: false, toneMapped: false, ...extra });
const BLOOM_N = 6;
const halton = (i: number, b: number) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };

/** bu cihaz ara görüntüleri (yarım duyarlıklı kayan nokta) çizebiliyor mu */
export function postSupported(): boolean {
  try { const gl = document.createElement('canvas').getContext('webgl2'); if (!gl) return false; const ok = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')) && gl.getParameter(gl.MAX_DRAW_BUFFERS) >= 2; gl.getExtension('WEBGL_lose_context')?.loseContext(); return ok; } catch { return false; }
}

type RT = THREE.WebGLRenderTarget;
export interface PostOpts { samples: number; hafif?: boolean }

export class Post {
  /** 3: hepsi · 2: ortam gölgesi, yansıma ve huzme kapalı · 1: yalnız zamansal yumuşatma ve ton eşleme (yavaş cihazda kendiliğinden düşer) */
  level = 3;
  /** iç çözünürlük oranı (0,5-1): görüntü bu oranda çizilir, zamansal yumuşatma ekranın çözünürlüğüne tamamlar */
  olcek = 1;
  bloomThreshold = 1.3; bloomStrength = 0.06; aoStrength = 1.0; temas = 0.9; vignette = 0.2; keskin = 0.35;
  /** hareket bulanıklığı: perde açıklığı (sn); 0 = kapalı */
  perde = 1 / 110;
  /** ıslaklık (0-1) ve denizin görünmesi: yansıma yalnız gerektiğinde hesaplanır */
  wet = 0; su = true; night = 0;
  /** güneş ışığı (gölge haritası, yön): temas gölgesi ve huzmeler */
  sun: THREE.DirectionalLight | null = null; huzme = 1;
  private scene!: RT; private bir!: RT; private hiz!: RT; private hizP!: RT; private ao!: RT; private aoB!: RT; private ssr!: RT; private ssrB!: RT; private vol!: RT; private h: RT[] = []; private mb!: RT; private bloom: RT[] = []; private poz: RT[] = [];
  private quad = new FullScreenQuad(); private size = new THREE.Vector2(); private w = 0; private hh = 0; private iw = 0; private ih = 0;
  private proj = new THREE.Vector4(); private full = new THREE.Vector2(); private out = new THREE.Vector2(); private jit = new THREE.Vector2(); private kare = 0; private hi = 0; private pi = 0; private ilk = 2; private lastT = 0;
  private vp = new THREE.Matrix4(); private ivp = new THREE.Matrix4(); private re = new THREE.Matrix4(); private lv = new THREE.Vector3(); private camW = new THREE.Matrix4(); private uKare = { value: 0 }; private hp0 = true;
  private M: Record<string, THREE.ShaderMaterial> = {};
  constructor(private renderer: THREE.WebGLRenderer, private o: PostOpts) {
    const P = { value: this.proj }, F = { value: this.full }, K = this.uKare, T = () => ({ value: null as THREE.Texture | null }), V2 = () => ({ value: new THREE.Vector2() }), M = this.M;
    const LV = { value: this.lv }, CW = { value: this.camW };
    // hız: durağan dünyanın hareketi derinlikten ve kameradan bulunur, nesnenin kendi hareketi üstüne eklenir. xy ekranda kayma (0-1), z uzaklık
    M.hiz = mat(`${DEPTH} uniform sampler2D tV; uniform mat4 uRe; uniform vec2 uJ; varying vec2 vUv;
      void main(){ ivec2 i = ivec2(gl_FragCoord.xy); float d = texelFetch(tDepth, i, 0).x; vec2 u = (vec2(i) + 0.5 - uJ) / uFull; vec4 q = uRe * vec4(vec3(u, d) * 2.0 - 1.0, 1.0); vec2 v = u - (q.xy / q.w * 0.5 + 0.5) - texelFetch(tV, i, 0).xy; gl_FragColor = vec4(clamp(v, vec2(-1.0), vec2(1.0)), -viewZ(d), 1.0); }`, { tDepth: T(), uProj: P, uFull: F, tV: T(), uRe: { value: this.re }, uJ: { value: this.jit } });
    // 1) ortam gölgesi: her noktanın çevresindeki derinliklere bakar; yakınında kendisinden öne çıkan yüzey varsa orası kararır
    M.ao = mat(`${DEPTH} ${IGN} uniform float uRadius; uniform float uFade; varying vec2 vUv;
      void main(){
        vec2 uc = (floor(vUv * uFull) + 0.5) / uFull; float d0 = texture2D(tDepth, uc).x; vec3 p = vpos(vUv); float dist = -p.z;
        if (d0 >= 0.99999 || dist > uFade) { gl_FragColor = vec4(1.0, dist / uProj.w, 0.0, 1.0); return; }
        vec3 n = yuzN(uc, p); float rad = min(uRadius, 0.06 + dist * 0.26); // çok yakındaki yüzeylerde (araba içi, ayna) arama küçülür: kara leke yapmasın
        float rUv = min(rad / (dist * uProj.y) * 0.5, 0.11), asp = uProj.y / uProj.x, ang = ign(gl_FragCoord.xy) * 6.2832, sum = 0.0, r2 = rad * rad, bias = 0.004 + rad * 0.01 + dist * 0.0035;
        for (int i = 0; i < AO_N; i++) { float fi = (float(i) + 0.5) / float(AO_N), a = ang + fi * 43.98; vec3 v = vpos(vUv + vec2(cos(a) * asp, sin(a)) * fi * rUv) - p; float vv = dot(v, v), f = max(r2 - vv, 0.0); sum += f * f * f * min(max((dot(v, n) - bias) / (vv + 0.02 * r2 + 0.0005), 0.0), 1.6 / rad); }
        float ao = 1.0 - sum * 4.4 / (r2 * r2 * r2 * float(AO_N)); ao = ao > 0.5 ? ao : 0.5 * exp2(min((ao - 0.5) * 2.4, 0.0)); ao = max(ao, 0.16); gl_FragColor = vec4(mix(ao, 1.0, smoothstep(uFade * 0.55, uFade, dist)), dist / uProj.w, 0.0, 1.0);
      }`, { tDepth: T(), uProj: P, uFull: F, uKare: K, uRadius: { value: 2.1 }, uFade: { value: 170 } }, { defines: { AO_N: 12 } });
    M.aoB = mat(`uniform sampler2D tMap; uniform vec2 uTexel; varying vec2 vUv;
      void main(){ vec2 c = texture2D(tMap, vUv).rg; float s = 0.0, w = 0.0; for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 t = texture2D(tMap, vUv + (vec2(float(x), float(y)) + 0.5) * uTexel).rg; float k = max(0.0, 1.0 - abs(t.g - c.g) / (c.g * 0.06 + 1e-6)); s += t.r * k; w += k; } gl_FragColor = vec4(w > 0.0 ? s / w : c.r, c.g, 0.0, 1.0); }`, { tMap: T(), uTexel: V2() });
    // 3) ekran yansıması: yansıyan ışın, derinlik görüntüsünde bir yüzeye çarpana dek yürütülür. Birikinti ayna gibidir; ıslak asfalt ve dalgalı su dikine uzayan bulanık yansıma verir
    M.ssr = mat(`${DEPTH} ${SAFE} ${IGN} uniform sampler2D tScene; uniform vec3 uUp; varying vec2 vUv;
      void main(){
        gl_FragColor = vec4(0.0); vec2 uc = (floor(vUv * uFull) + 0.5) / uFull; float refl = clamp(texture2D(tScene, uc).a - 1.0, 0.0, 1.0), d0 = texture2D(tDepth, uc).x; if (refl < 0.03 || d0 >= 0.99999) return;
        vec3 p = vpos(uc); float dist = -p.z; bool su = refl > 0.78 && refl < 0.82; if (dist > (su ? 1500.0 : 150.0)) return; vec3 n0 = yuzN(uc, p); if (!su && dot(n0, uUp) < 0.75) return;
        float j = ign(gl_FragCoord.xy), j2 = ign(gl_FragCoord.yx + 17.3); vec3 V = normalize(p), sd = normalize(cross(V, uUp)), fw = cross(uUp, sd); float rough = su ? 0.13 : mix(0.15, 0.01, smoothstep(0.5, 0.95, refl));
        vec3 n = normalize((su ? uUp : mix(uUp, n0, 0.3)) + fw * (j - 0.5) * rough + sd * (j2 - 0.5) * rough * 0.12), r = reflect(V, n); float ru = dot(r, uUp); if (ru < 0.01) r = normalize(r + uUp * (0.01 - ru));
        float F = (su ? 0.02 : 0.05) + 0.95 * pow(1.0 - max(dot(-V, uUp), 0.0), su ? 5.0 : 4.0), t = 0.1 + dist * 0.004, st = (0.1 + dist * 0.012) * (0.6 + 0.8 * j), tp = 0.0; bool hit = false; vec2 uv = uc;
        for (int i = 0; i < 24; i++) { vec3 q = p + r * t; if (q.z > -uProj.z) break; uv = toUv(q); if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) break; float d = texture2D(tDepth, uv).x, df = d >= 0.99999 ? -1.0 : viewZ(d) - q.z; if (df > 0.0 && df < 0.5 + st * 1.6) { hit = true; break; } tp = t; t += st; st *= 1.25; }
        if (!hit) return;
        float a = tp, b = t; for (int i = 0; i < 4; i++) { float m = (a + b) * 0.5; vec3 q = p + r * m; uv = toUv(q); if (viewZ(texture2D(tDepth, uv).x) > q.z) b = m; else a = m; }
        vec2 ed = smoothstep(vec2(0.0), vec2(0.07, 0.05), uv) * smoothstep(vec2(0.0), vec2(0.07, 0.02), 1.0 - uv); float k = (su ? 1.0 : refl) * F * ed.x * ed.y * (1.0 - smoothstep(su ? 900.0 : 90.0, su ? 1500.0 : 150.0, dist)); if (texture2D(tScene, uv).a > 1.03) k = 0.0;
        gl_FragColor = vec4(safe(texture2D(tScene, uv).rgb, 14.0) * k, k);
      }`, { tDepth: T(), uProj: P, uFull: F, uKare: K, tScene: T(), uUp: { value: new THREE.Vector3(0, 1, 0) } });
    M.ssrB = mat(`uniform sampler2D tMap; uniform vec2 uTexel; varying vec2 vUv; void main(){ vec4 s = vec4(0.0); for (int y = -2; y < 2; y++) for (int x = -1; x < 1; x++) s += texture2D(tMap, vUv + (vec2(float(x), float(y)) + 0.5) * uTexel); gl_FragColor = s / 8.0; }`, { tMap: T(), uTexel: V2() });
    // 4) hacimsel ışık: bakış ışını boyunca havanın güneş gören parçaları toplanır
    M.vol = mat(`${DEPTH} ${IGN} ${SIS_GLSL} uniform sampler2D tSh; uniform mat4 uShM; uniform mat4 uCamW; uniform float uGuc; varying vec2 vUv;
      float coz(vec4 v){ return dot(v, vec4(255.0 / 256.0 / 1.0, 255.0 / 256.0 / 256.0, 255.0 / 256.0 / 65536.0, 255.0 / 256.0 / 16777216.0)); }
      void main(){ float d0 = texture2D(tDepth, (floor(vUv * uFull) + 0.5) / uFull).x; vec3 v = vec3((vUv * 2.0 - 1.0) * uProj.xy, -1.0); float L = length(v), dist = min(-viewZ(d0) * L, 130.0); vec3 dw = mat3(uCamW) * (v / L); float mu = max(dot(dw, uGunS), 0.0); vec3 g = uSisG * (0.06 + 0.16 * mu * mu * mu + 0.5 * pow(mu, 14.0) + 0.9 * pow(mu, 70.0));
        float st = dist / float(VN), t = st * ign(gl_FragCoord.xy + 31.7), s = 0.0; for (int i = 0; i < VN; i++) { vec3 w = uCamW[3].xyz + dw * t; vec4 c = uShM * vec4(w, 1.0); vec3 q = c.xyz / c.w; float a = 1.0; if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0 && q.z < 1.0) a = step(q.z - 0.0004, coz(texture2D(tSh, q.xy))); s += a * exp(-max(w.y - uSisT, 0.0) * uSis.y) * st; t += st; }
        gl_FragColor = vec4(g * s * uSis.x * uGuc, 1.0); }`, { ...{ uSis: OU.uSis, uSisT: OU.uSisT, uSisK: OU.uSisK, uSisU: OU.uSisU, uSisG: OU.uSisG, uGunS: OU.uGunS }, tDepth: T(), uProj: P, uFull: F, uKare: K, tSh: T(), uShM: { value: new THREE.Matrix4() }, uCamW: CW, uGuc: { value: 2.4 } }, { defines: { VN: 10 } });
    // birleştirme + 2) temas gölgesi
    M.bir = mat(`${DEPTH} ${SAFE} ${IGN} uniform sampler2D tScene; uniform sampler2D tV; uniform sampler2D tAO; uniform sampler2D tSsr; uniform sampler2D tVol; uniform vec3 uLv; uniform vec4 uAmt; /* ortam gölgesi, temas, yansıma, huzme */ varying vec2 vUv;
      void main(){
        ivec2 i = ivec2(gl_FragCoord.xy); vec4 s = texelFetch(tScene, i, 0), v = texelFetch(tV, i, 0); vec3 c = safe(s.rgb, 60.0); float d = texelFetch(tDepth, i, 0).x;
        #if LEVEL > 2
        if (d < 0.99999) {
          float ao = texture2D(tAO, vUv).r, k = v.a * (1.0 - ao) * uAmt.x;
          if (v.z > 0.03 && uAmt.y > 0.0) { // temas gölgesi: ışığa doğru kısa bir ışın
            vec3 p = vpos(vUv); float dist = -p.z; if (dist < 70.0) { float len = min(0.22 + dist * 0.028, 1.1), j = ign(gl_FragCoord.xy + 9.1), bias = 0.004 + dist * 0.0016, h = 0.0; vec3 q0 = p * (1.0 - 0.0012);
              for (int n = 0; n < 9; n++) { float t = (float(n) + j) / 9.0; vec3 q = q0 + uLv * len * (0.02 + t * t); vec2 u = clamp(toUv(q), vec2(0.002), vec2(0.998)); float dz = viewZ(texture2D(tDepth, u).x) - q.z; if (dz > bias + 0.02 * len * t && dz < 0.12 + len * 0.55) { h = 1.0 - 0.75 * t * t; break; } }
              k += v.z * h * uAmt.y * (1.0 - smoothstep(35.0, 70.0, dist)); } }
          c *= 1.0 - min(k, 0.95);
          if (uAmt.z > 0.0) { vec4 rf = texture2D(tSsr, vUv); c = c * (1.0 - rf.a) + rf.rgb; } }
        if (uAmt.w > 0.0) c += texture2D(tVol, vUv).rgb;
        #endif
        gl_FragColor = vec4(c, 1.0); }`, { tDepth: T(), uProj: P, uFull: F, uKare: K, tScene: T(), tV: T(), tAO: T(), tSsr: T(), tVol: T(), uLv: LV, uAmt: { value: new THREE.Vector4() } }, { defines: { LEVEL: 3 } });
    // 5) zamansal yumuşatma
    M.taa = mat(`${LUM} ${SAFE} uniform sampler2D tC; uniform sampler2D tHz; uniform sampler2D tH; uniform sampler2D tHzP; uniform vec2 uIn; uniform vec2 uOut; uniform vec2 uJ; uniform float uIlk; varying vec2 vUv;
      vec3 sik(vec3 c){ return c / (1.0 + dot(c, LW)); } vec3 ac(vec3 c){ return c / max(1.0 - dot(c, LW), 0.01); }
      vec3 yc(vec3 c){ return vec3(dot(c, vec3(0.25, 0.5, 0.25)), dot(c, vec3(0.5, 0.0, -0.5)), dot(c, vec3(-0.25, 0.5, -0.25))); } vec3 rg(vec3 y){ float t = y.x - y.z; return vec3(t + y.y, y.x + y.z, t - y.y); }
      vec3 gecmis(vec2 uv){ vec2 p = uv * uOut, c = floor(p - 0.5) + 0.5, f = p - c, w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w12 = w1 + w2, a = (c - 1.0) / uOut, b = (c + w2 / w12) / uOut, e = (c + 2.0) / uOut;
        vec4 r = vec4(texture2D(tH, vec2(b.x, a.y)).rgb, 1.0) * (w12.x * w0.y) + vec4(texture2D(tH, vec2(a.x, b.y)).rgb, 1.0) * (w0.x * w12.y) + vec4(texture2D(tH, b).rgb, 1.0) * (w12.x * w12.y) + vec4(texture2D(tH, vec2(e.x, b.y)).rgb, 1.0) * (w3.x * w12.y) + vec4(texture2D(tH, vec2(b.x, e.y)).rgb, 1.0) * (w12.x * w3.y); return max(r.rgb / r.a, vec3(0.0)); }
      void main(){
        vec2 q = vUv * uIn + uJ; ivec2 ic = ivec2(floor(q)), mx = ivec2(uIn) - 1; vec3 m1 = vec3(0.0), m2 = vec3(0.0), cs = vec3(0.0), mn = vec3(9.0), mxx = vec3(-9.0); float ws = 0.0, wm = 0.0, dm = 1e9; ivec2 dn = ic;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 p = clamp(ic + ivec2(x, y), ivec2(0), mx); vec3 c = yc(sik(safe(texelFetch(tC, p, 0).rgb, 60.0))); if (((x + y) & 1) == 0) { float d = texelFetch(tHz, p, 0).z; if (d < dm) { dm = d; dn = p; } } vec2 o = vec2(p) + 0.5 - q; float w = exp(-2.1 * dot(o, o)); cs += c * w; ws += w; wm = max(wm, w); m1 += c; m2 += c * c; mn = min(mn, c); mxx = max(mxx, c); }
        cs /= ws; m1 /= 9.0; m2 = sqrt(max(m2 / 9.0 - m1 * m1, vec3(0.0))); vec2 v = texelFetch(tHz, dn, 0).xy, hu = vUv - v; float sp = length(v * uOut);
        if (uIlk > 0.5 || hu.x < 0.0 || hu.y < 0.0 || hu.x > 1.0 || hu.y > 1.0) { gl_FragColor = vec4(ac(max(rg(cs), vec3(0.0))), 1.0); return; }
        // iz: bu noktada az önce hareket eden bir şey vardı (0-1, birikimin dördüncü kanalında taşınır, yarım saniyede söner). Araba dururken yanından geçen taşıt arkasında silik kopyalar bırakıyordu: açılan zemin 'duruyor' sayılıp birikmiş görüntü kırpılmıyordu
        float mis = smoothstep(1.2, 5.0, length((texture2D(tHzP, hu).xy - v) * uOut) - sp * 0.12), iz = max(texture2D(tH, hu).a * 0.86, max(mis, smoothstep(0.12, 1.4, sp)));
        float dur = (1.0 - smoothstep(0.12, 1.4, sp)) * (1.0 - smoothstep(0.05, 0.4, iz)); /* kamera ve nokta duruyor: ince çizgi (pencere kenarı, tel, korkuluk) o karenin örneklerine denk gelmese de birikmiş görüntü kırpılmaz, yoksa çizgi yanıp söner */
        vec3 h = yc(sik(gecmis(hu))), ex = max(m2 * mix(1.6, 1.05, smoothstep(0.3, 6.0, sp)), vec3(0.0015)), lo = mix(max(m1 - ex, mn - 0.02), mn - 0.16, dur), hi = mix(min(m1 + ex, mxx + 0.02), mxx + 0.16, dur), cc = 0.5 * (lo + hi), e2 = 0.5 * (hi - lo) + 1e-4, dl = h - cc, a = abs(dl / e2); float k = max(a.x, max(a.y, a.z)); vec3 hc = k > 1.0 ? cc + dl / k : h;
        float df = abs(cs.x - hc.x) / max(max(cs.x, hc.x), 0.15), al = mix(0.045, 0.10, df * df) + 0.06 * smoothstep(2.0, 40.0, sp); al *= mix(0.35, 1.0, clamp(wm * 1.25, 0.0, 1.0)); al = mix(al, 0.55, mis); // bir önceki karede burada başka hızda bir şey vardı: izi kalmasın
        gl_FragColor = vec4(ac(max(rg(mix(hc, cs, clamp(al, 0.02, 1.0))), vec3(0.0))), iz); }`, { tC: T(), tHz: T(), tH: T(), tHzP: T(), uIn: F, uOut: { value: this.out }, uJ: { value: this.jit }, uIlk: { value: 1 } });
    // 6) hareket bulanıklığı
    M.mb = mat(`${IGN} uniform sampler2D tC; uniform sampler2D tHz; uniform vec2 uOut; uniform float uMb; uniform float uMax; varying vec2 vUv;
      void main(){ vec4 h0 = texture2D(tHz, vUv); vec2 v = h0.xy * uMb; float len = length(v * uOut); vec3 c0 = texture2D(tC, vUv).rgb; if (len < 1.2) { gl_FragColor = vec4(c0, 1.0); return; } if (len > uMax) { v *= uMax / len; len = uMax; }
        float j = ign(gl_FragCoord.xy) - 0.5, ws = 1.0; vec3 s = c0; for (int i = 0; i < MB_N; i++) { float t = (float(i) + 0.5 + j) / float(MB_N) - 0.5; vec2 u = vUv + v * t; if (u.x < 0.0 || u.y < 0.0 || u.x > 1.0 || u.y > 1.0) continue; vec3 hs = texture2D(tHz, u).xyz; float on = smoothstep(0.02, 0.12, (h0.z - hs.z) / h0.z), yv = 1.0 - clamp(length(hs.xy * uMb * uOut) / max(len * 0.5, 1.0), 0.0, 1.0), w = 1.0 - on * yv; s += texture2D(tC, u).rgb * w; ws += w; }
        gl_FragColor = vec4(s / ws, 1.0); }`, { uKare: K, tC: T(), tHz: T(), uOut: { value: this.out }, uMb: { value: 1 }, uMax: { value: 40 } }, { defines: { MB_N: o.hafif ? 6 : 9 } });
    // 7) ışıma: eşiğin üstündeki parlaklık küçültülerek yayılır, sonra büyütülüp üst üste toplanır
    M.pre = mat(`${SAFE} uniform sampler2D tMap; uniform vec2 uTexel; uniform float uThr; varying vec2 vUv;
      void main(){ vec3 s = vec3(0.0); float ws = 0.0; for (int i = 0; i < 4; i++) { vec3 c = safe(texture2D(tMap, vUv + (vec2(float(i & 1), float(i >> 1)) - 0.5) * uTexel * 2.0).rgb, 14.0); float w = 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722))); s += c * w; ws += w; }
        s /= ws; float br = max(s.r, max(s.g, s.b)), knee = uThr * 0.5, soft = clamp(br - uThr + knee, 0.0, 2.0 * knee); soft = soft * soft / (4.0 * knee + 1e-4); gl_FragColor = vec4(s * max(soft, br - uThr) / max(br, 1e-4), 1.0); }`, { tMap: T(), uTexel: V2(), uThr: { value: 1.3 } });
    M.down = mat(`uniform sampler2D tMap; uniform vec2 uTexel; varying vec2 vUv; void main(){ vec4 o = uTexel.xyxy * vec4(1.0, 1.0, -1.0, -1.0); gl_FragColor = vec4((texture2D(tMap, vUv).rgb * 4.0 + texture2D(tMap, vUv + o.xy).rgb + texture2D(tMap, vUv + o.zw).rgb + texture2D(tMap, vUv + o.xw).rgb + texture2D(tMap, vUv + o.zy).rgb) / 8.0, 1.0); }`, { tMap: T(), uTexel: V2() });
    M.up = mat(`uniform sampler2D tMap; uniform vec2 uTexel; varying vec2 vUv; void main(){ vec4 o = uTexel.xyxy * vec4(1.0, 1.0, -1.0, 0.0); vec3 c = (texture2D(tMap, vUv).rgb * 4.0 + (texture2D(tMap, vUv + o.xw).rgb + texture2D(tMap, vUv - o.xw).rgb + texture2D(tMap, vUv + o.wy).rgb + texture2D(tMap, vUv - o.wy).rgb) * 2.0 + texture2D(tMap, vUv + o.xy).rgb + texture2D(tMap, vUv - o.xy).rgb + texture2D(tMap, vUv + o.zy).rgb + texture2D(tMap, vUv - o.zy).rgb) / 16.0; gl_FragColor = vec4(c, 1.0); }`, { tMap: T(), uTexel: V2() }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, transparent: true });
    // göz uyumu: görüntünün ortalama parlaklığı yavaşça izlenir (dar sokaktan sahile çıkınca kısa süre parlak kalır)
    M.poz = mat(`${LUM} ${SAFE} uniform sampler2D tMap; uniform sampler2D tOnce; uniform float uHizP; uniform vec2 uKay; void main(){ float s = 0.0, w = 0.0; for (int y = 0; y < 8; y++) for (int x = 0; x < 12; x++) { vec2 u = (vec2(float(x), float(y)) + uKay) / vec2(12.0, 8.0), q = u - vec2(0.5, 0.45); float k = exp(-dot(q, q) * 3.0); s += log2(max(dot(safe(texture2D(tMap, u).rgb, 8.0), LW), 0.002)) * k; w += k; } float y = s / w, o = texelFetch(tOnce, ivec2(0), 0).r; gl_FragColor = vec4(uHizP >= 1.0 ? y : mix(o, y, uHizP), 0.0, 0.0, 1.0); }`, { tMap: T(), tOnce: T(), uHizP: { value: 1 }, uKay: V2() });
    // çıkış
    M.out = mat(`${LUM} ${SAFE} uniform sampler2D tC; uniform sampler2D tBloom; uniform sampler2D tPoz; uniform vec2 uOut; uniform vec4 uAmt; /* ışıma, köşe kararması, keskinlik, göz uyumu */ uniform float uKare; uniform float uGece; varying vec2 vUv;
      vec3 sik(vec3 c){ return c / (1.0 + max(c.r, max(c.g, c.b))); } vec3 ac(vec3 c){ return c / max(1.0 - max(c.r, max(c.g, c.b)), 0.004); }
      vec3 aces(vec3 c){ const mat3 I = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777), O = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602); c = I * (c / 0.6); c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.4329510) + 0.238081); return clamp(O * c, 0.0, 1.0); }
      void main(){ vec2 e = 1.0 / uOut; vec3 c = sik(safe(texture2D(tC, vUv).rgb, 60.0));
        if (uAmt.z > 0.0) { // keskinleştirme (yerel karşıtlığa göre; parlak kenarda hale yapmaz)
          vec3 a = sik(safe(texture2D(tC, vUv + vec2(0.0, -e.y)).rgb, 60.0)), b = sik(safe(texture2D(tC, vUv + vec2(-e.x, 0.0)).rgb, 60.0)), d = sik(safe(texture2D(tC, vUv + vec2(e.x, 0.0)).rgb, 60.0)), f = sik(safe(texture2D(tC, vUv + vec2(0.0, e.y)).rgb, 60.0)); float mn = min(c.g, min(min(a.g, b.g), min(d.g, f.g))), mx = max(c.g, max(max(a.g, b.g), max(d.g, f.g))), w = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, 1e-3), 0.0, 1.0)) * -0.2 * uAmt.z; c = clamp((c + (a + b + d + f) * w) / (1.0 + 4.0 * w), vec3(0.0), vec3(0.996)); }
        c = ac(c);
        #if LEVEL > 1
        c += texture2D(tBloom, vUv).rgb * uAmt.x;
        #endif
        if (uAmt.w > 0.0) c *= clamp(exp2((-2.15 - texelFetch(tPoz, ivec2(0), 0).r) * uAmt.w), 0.72, 1.85);
        { float lk = max(dot(max(c, vec3(0.0)), LW), 1e-4); c *= pow(lk / 0.19, lk < 0.19 ? 0.17 : -0.07); } /* orta gri çevresinde: gölge koyulaşır; güneş alan açık duvar ise biraz kısılır, sıvanın dokusu ve pencere kenarı beyaza boğulmaz */
        { float lg = dot(c, LW); c = mix(vec3(lg), c, 1.1) * mix(vec3(0.975, 1.0, 1.035), vec3(1.03, 1.0, 0.965), smoothstep(0.04, 1.4, lg)); c = max(c, vec3(0.0)); } // fotoğraf gibi: gölgeler hafif soğuk, aydınlıklar sıcak
        vec2 q = vUv - 0.5; c *= 1.0 - uAmt.y * smoothstep(0.18, 0.75, dot(q, q) * 2.0); c = aces(c);
        c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-6)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
        vec3 h3 = fract(vec3((gl_FragCoord.xy + mod(uKare, 61.0) * vec2(37.0, 17.0)).xyx) * vec3(0.1031, 0.1030, 0.0973)); h3 += dot(h3, h3.yxz + 33.33); c += (fract((h3.x + h3.y) * h3.z) - 0.5) * mix(1.0, 2.4, 1.0 - dot(c, LW)) / 255.0; // çok hafif film grenı: renk geçişleri basamaklanmasın
        gl_FragColor = vec4(c, 1.0); }`, { tC: T(), tBloom: T(), tPoz: T(), uOut: { value: this.out }, uAmt: { value: new THREE.Vector4() }, uKare: K, uGece: { value: 0 } }, { defines: { LEVEL: 3 } });
    for (let i = 0; i < 2; i++) this.poz.push(new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }));
    this.resize();
  }
  private target(w: number, h: number, near = false) { return new THREE.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false, ...(near ? { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter } : {}) }); }
  /** çizim boyutu değişince (pencere, piksel oranı, iç çözünürlük) ara görüntüleri yeniden kur */
  resize() {
    const s = this.renderer.getDrawingBufferSize(this.size), w = Math.max(2, Math.floor(s.x)), h = Math.max(2, Math.floor(s.y)), iw = Math.max(2, Math.round(w * this.olcek)), ih = Math.max(2, Math.round(h * this.olcek));
    if (iw !== this.iw || ih !== this.ih) {
      this.iw = iw; this.ih = ih; for (const t of [this.scene, this.bir, this.hiz, this.hizP, this.ao, this.aoB, this.ssr, this.ssrB, this.vol]) t?.dispose(); this.scene?.depthTexture?.dispose();
      this.scene = new THREE.WebGLRenderTarget(iw, ih, { count: 2, type: THREE.HalfFloatType, samples: Math.min(this.o.samples, this.renderer.capabilities.maxSamples), depthBuffer: true, depthTexture: new THREE.DepthTexture(iw, ih, THREE.UnsignedIntType), generateMipmaps: false });
      this.bir = this.target(iw, ih); this.hiz = this.target(iw, ih, true); this.hizP = this.target(iw, ih, true); this.hp0 = true; const a = iw >> 1, b = ih >> 1; if (!this.o.hafif) { this.ao = this.target(a, b); this.aoB = this.target(a, b); this.ssr = this.target(a, b); this.ssrB = this.target(a, b); this.vol = this.target(a, b); }
    }
    if (w === this.w && h === this.hh) return; this.w = w; this.hh = h; this.ilk = 2;
    for (const t of [...this.h, this.mb, ...this.bloom]) t?.dispose(); this.h = [this.target(w, h), this.target(w, h)]; this.mb = this.target(w, h); this.bloom = [];
    for (let i = 0, k = h > 1300 ? 2 : 1, bw = w >> k, bh = h >> k; i < BLOOM_N; i++, bw >>= 1, bh >>= 1) this.bloom.push(this.target(bw, bh));
  }
  private pass(ad: string, to: RT | null, src?: THREE.Texture, texelOf?: RT) {
    const m = this.M[ad], u = m.uniforms; if (src) (u.tMap || u.tC).value = src; if (u.uTexel && texelOf) (u.uTexel.value as THREE.Vector2).set(1 / texelOf.width, 1 / texelOf.height);
    this.quad.material = m; this.renderer.setRenderTarget(to); this.quad.render(this.renderer);
  }
  /** sahnenin çizildiği ara görüntü (gölgelendiriciler buna göre hazırlanır) */
  get view() { this.resize(); return this.scene; }
  /** görüntü birden değişti (yola dönüş, kamera değişimi): eski kareler karışmasın */
  kes() { this.ilk = 1; }
  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, sure?: number) {
    const r = this.renderer, L = this.level, M = this.M, H = this.o.hafif; this.resize(); const now = performance.now(), dt = sure ?? Math.min(0.1, Math.max(0.004, (now - this.lastT) / 1000)); this.lastT = now;
    this.kare = (this.kare + 1) % 1024; this.uKare.value = this.kare % 64; OU.uSis.value.w = this.uKare.value; OU.uSis.value.z = L > 2 && !H && this.huzme > 0 ? 40 : -260;
    // önceki ve şimdiki görüş matrisi (kaydırmasız), sonra kamerayı yarım pikselden az kaydır
    camera.updateMatrixWorld(); this.vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); if (this.ilk > 1) OU.uOnce.value.copy(this.vp); this.ivp.copy(this.vp).invert(); this.re.multiplyMatrices(OU.uOnce.value, this.ivp);
    const N = this.olcek < 0.9 ? 16 : 8, k = (this.kare % N) + 1; this.jit.set(halton(k, 2) - 0.5, halton(k, 3) - 0.5); const E = camera.projectionMatrix.elements, e8 = E[8], e9 = E[9]; E[8] -= (2 * this.jit.x) / this.iw; E[9] -= (2 * this.jit.y) / this.ih; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    r.setRenderTarget(this.scene); r.render(scene, camera); E[8] = e8; E[9] = e9; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    const th = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2); this.proj.set(th * camera.aspect, th, camera.near, camera.far); this.full.set(this.iw, this.ih); this.out.set(this.w, this.hh); this.camW.copy(camera.matrixWorld);
    const depth = this.scene.depthTexture!, color = this.scene.textures[0], veri = this.scene.textures[1]; for (const n of ['hiz', 'ao', 'ssr', 'vol', 'bir']) M[n].uniforms.tDepth.value = depth;
    { const q = this.hiz; this.hiz = this.hizP; this.hizP = q; } M.hiz.uniforms.tV.value = veri; this.pass('hiz', this.hiz); if (this.hp0) { this.hp0 = false; this.pass('hiz', this.hizP); } const B = M.bir, amt = B.uniforms.uAmt.value as THREE.Vector4, lv = L > 2 && !H ? 3 : 1; let isikli = color;
    if (lv > 2) {
      this.pass('ao', this.ao); this.pass('aoB', this.aoB, this.ao.texture, this.ao); B.uniforms.tAO.value = this.aoB.texture;
      const ref = this.wet > 0.05 || this.su, s = this.sun && this.sun.shadow.intensity > 0.01 ? this.sun : null, hz = !!s && !!s.shadow.map && this.huzme > 0.01;
      if (ref) { const u = M.ssr.uniforms; u.tScene.value = color; (u.uUp.value as THREE.Vector3).set(0, 1, 0).transformDirection(camera.matrixWorldInverse); this.pass('ssr', this.ssr); this.pass('ssrB', this.ssrB, this.ssr.texture, this.ssr); B.uniforms.tSsr.value = this.ssrB.texture; }
      if (hz) { const u = M.vol.uniforms; u.tSh.value = s!.shadow.map!.texture; (u.uShM.value as THREE.Matrix4).copy(s!.shadow.matrix); u.uGuc.value = 2.4 * this.huzme; this.pass('vol', this.vol); B.uniforms.tVol.value = this.vol.texture; }
      if (s) this.lv.copy(s.position).sub(s.target.position).normalize().transformDirection(camera.matrixWorldInverse); amt.set(this.aoStrength, s ? this.temas : 0, ref ? 1 : 0, hz ? 1 : 0);
      B.uniforms.tScene.value = color; B.uniforms.tV.value = veri; this.pass('bir', this.bir); isikli = this.bir.texture;
    }
    const a = this.h[this.hi], b = this.h[1 - this.hi]; this.hi = 1 - this.hi; const tu = M.taa.uniforms; tu.tHz.value = this.hiz.texture; tu.tHzP.value = this.hizP.texture; tu.tH.value = a.texture; tu.uIlk.value = this.ilk > 0 ? 1 : 0; this.pass('taa', b, isikli); let son: RT = b;
    if (this.perde > 0 && this.ilk <= 0) { const u = M.mb.uniforms; u.tHz.value = this.hiz.texture; u.uMb.value = Math.min(1.4, this.perde / dt); u.uMax.value = this.hh * (H ? 0.03 : 0.045); this.pass('mb', this.mb, b.texture); son = this.mb; }
    if (this.ilk > 0) this.ilk--; OU.uOnce.value.copy(this.vp); const o = M.out.uniforms;
    { const p0 = this.poz[this.pi], p1 = this.poz[1 - this.pi]; this.pi = 1 - this.pi; const u = M.poz.uniforms; u.tOnce.value = p0.texture; u.uHizP.value = this.kare < 3 ? 1 : 1 - Math.exp(-dt * 1.6); (u.uKay.value as THREE.Vector2).set(halton(k, 2), halton(k, 3)); this.pass('poz', p1, b.texture); o.tPoz.value = p1.texture; }
    if (L > 1) {
      const Q = this.bloom; M.pre.uniforms.uThr.value = this.bloomThreshold; this.pass('pre', Q[0], son.texture, son); for (let i = 1; i < BLOOM_N; i++) this.pass('down', Q[i], Q[i - 1].texture, Q[i - 1]);
      const ac = r.autoClear; r.autoClear = false; for (let i = BLOOM_N - 2; i >= 0; i--) this.pass('up', Q[i], Q[i + 1].texture, Q[i + 1]); r.autoClear = ac; o.tBloom.value = Q[0].texture;
    }
    const ol = L > 1 ? 3 : 1; if (M.out.defines.LEVEL !== ol) { M.out.defines.LEVEL = ol; M.out.needsUpdate = true; }
    (o.uAmt.value as THREE.Vector4).set(this.bloomStrength, this.vignette, this.keskin, 0.4); this.pass('out', null, son.texture);
  }
}
