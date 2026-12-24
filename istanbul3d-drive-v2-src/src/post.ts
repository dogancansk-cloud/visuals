// Kamera efektleri (yalnız bilgisayarda): sahne önce geniş parlaklık aralıklı bir ara görüntüye çizilir, sonra sırayla
//  1) köşe ve diplerde yumuşak gölgelenme (ortam gölgesi), 2) uzakların hafif bulanıklığı, 3) parlak noktaların ışıması eklenir,
//  en sonda film gibi ton eşleme yapılıp ekrana verilir. Telefonda ve Düşük kalitede bu dosya hiç devreye girmez.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const DEPTH = `uniform sampler2D tDepth; uniform vec4 uProj; /* x: tan(fov/2)*en-boy, y: tan(fov/2), z: yakın, w: uzak */ uniform vec2 uFull; /* tam çözünürlük (piksel) */
  float viewZ(float d){ return uProj.z * uProj.w / ((uProj.w - uProj.z) * d - uProj.w); }
  /* örnek noktası en yakın tam piksel merkezine oturtulur: derinlik ile konum aynı pikselden gelir (yoksa yatık zeminde bantlar oluşur) */
  vec3 vpos(vec2 uv){ uv = (floor(uv * uFull) + 0.5) / uFull; float z = viewZ(texture2D(tDepth, uv).x); return vec3((uv * 2.0 - 1.0) * uProj.xy * -z, z); }`;
/** bozuk (NaN/sonsuz) ya da aşırı parlak nokta efektlere yayılmasın */
const SAFE = 'vec3 safe(vec3 c, float m){ return c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0 ? min(c, vec3(m)) : vec3(0.0); }';
const mat = (fs: string, uniforms: Record<string, THREE.IUniform>, extra: THREE.ShaderMaterialParameters = {}) =>
  new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, fog: false, toneMapped: false, ...extra });
const BLOOM_N = 6;

/** bu cihaz ara görüntüleri (yarım duyarlıklı kayan nokta) çizebiliyor mu */
export function postSupported(): boolean {
  try { const gl = document.createElement('canvas').getContext('webgl2'); if (!gl) return false; const ok = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')); gl.getExtension('WEBGL_lose_context')?.loseContext(); return ok; } catch { return false; }
}

export class Post {
  /** 3: hepsi · 2: yalnız ışıma · 1: yalnız ton eşleme (yavaş cihazda kendiliğinden düşer) */
  level = 3;
  bloomThreshold = 1.3; bloomStrength = 0.06; dofStart = 80; dofEnd = 900; dofAmount = 1; aoStrength = 0.85; vignette = 0.16;
  private scene!: THREE.WebGLRenderTarget; private ao!: THREE.WebGLRenderTarget; private aoB!: THREE.WebGLRenderTarget; private dofA!: THREE.WebGLRenderTarget; private dofB!: THREE.WebGLRenderTarget; private ssr!: THREE.WebGLRenderTarget; private ssrB!: THREE.WebGLRenderTarget; /** ıslaklık (0-1): 0 iken yansıma hiç hesaplanmaz */ wet = 0; private bloom: THREE.WebGLRenderTarget[] = [];
  private quad = new FullScreenQuad(); private size = new THREE.Vector2(); private w = 0; private h = 0;
  private proj = new THREE.Vector4(); private dof = new THREE.Vector2(); private full = new THREE.Vector2();
  private mAO: THREE.ShaderMaterial; private mAOBlur: THREE.ShaderMaterial; private mDofDown: THREE.ShaderMaterial; private mDofBlur: THREE.ShaderMaterial; private mDofTent: THREE.ShaderMaterial;
  private mPre: THREE.ShaderMaterial; private mDown: THREE.ShaderMaterial; private mUp: THREE.ShaderMaterial; private mOut: THREE.ShaderMaterial; private mSsr: THREE.ShaderMaterial; private mSsrBlur: THREE.ShaderMaterial;
  constructor(private renderer: THREE.WebGLRenderer, private samples = 4) {
    const P = { value: this.proj }, D = { value: this.dof }, F = { value: this.full }, T = () => ({ value: null as THREE.Texture | null }), V2 = () => ({ value: new THREE.Vector2() });
    // 1) ortam gölgesi: her noktanın çevresindeki derinliklere bakar; yakınında kendisinden öne çıkan yüzey varsa orası kararır
    this.mAO = mat(`${DEPTH} uniform vec2 uTexel; uniform float uRadius; uniform float uFade; varying vec2 vUv;
      const float BAYER[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){
        vec2 uc = (floor(vUv * uFull) + 0.5) / uFull; float d0 = texture2D(tDepth, uc).x; vec3 p = vpos(vUv); float dist = -p.z;
        if (d0 >= 0.99999 || dist > uFade) { gl_FragColor = vec4(1.0, dist / uProj.w, 0.0, 1.0); return; }
        vec2 e = 1.0 / uFull; vec3 pr = vpos(uc + vec2(e.x, 0.0)), pl = vpos(uc - vec2(e.x, 0.0)), pu = vpos(uc + vec2(0.0, e.y)), pd = vpos(uc - vec2(0.0, e.y));
        vec3 dx = abs(pr.z - p.z) < abs(pl.z - p.z) ? pr - p : p - pl, dy = abs(pu.z - p.z) < abs(pd.z - p.z) ? pu - p : p - pd;
        vec3 n = normalize(cross(dx, dy));
        float rad = min(uRadius, 0.06 + dist * 0.26); // çok yakındaki yüzeylerde (araba içi, ayna) arama küçülür: kara leke yapmasın
        float rUv = min(rad / (dist * uProj.y) * 0.5, 0.11), asp = uProj.y / uProj.x;
        ivec2 ip = ivec2(mod(gl_FragCoord.xy, 4.0)); float ang = BAYER[ip.x + ip.y * 4] * 0.3927;
        float sum = 0.0, r2 = rad * rad, bias = 0.004 + rad * 0.01 + dist * 0.0035;
        for (int i = 0; i < AO_N; i++) {
          float fi = (float(i) + 0.5) / float(AO_N), a = ang + fi * 43.98;
          vec3 v = vpos(vUv + vec2(cos(a) * asp, sin(a)) * fi * rUv) - p; float vv = dot(v, v), f = max(r2 - vv, 0.0);
          sum += f * f * f * min(max((dot(v, n) - bias) / (vv + 0.02 * r2 + 0.0005), 0.0), 1.6 / rad);
        }
        float ao = max(0.0, 1.0 - sum * 5.0 * 1.15 / (r2 * r2 * r2 * float(AO_N)));
        gl_FragColor = vec4(mix(ao, 1.0, smoothstep(uFade * 0.55, uFade, dist)), dist / uProj.w, 0.0, 1.0);
      }`, { tDepth: T(), uProj: P, uFull: F, uTexel: V2(), uRadius: { value: 1.5 }, uFade: { value: 150 } }, { defines: { AO_N: 14 } });
    this.mAOBlur = mat(`uniform sampler2D tAO; uniform vec2 uTexel; varying vec2 vUv;
      void main(){ vec2 c = texture2D(tAO, vUv).rg; float s = 0.0, w = 0.0;
        for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 t = texture2D(tAO, vUv + vec2(float(x), float(y)) * uTexel).rg; float k = max(0.0, 1.0 - abs(t.g - c.g) / (c.g * 0.06 + 1e-6)); s += t.r * k; w += k; }
        gl_FragColor = vec4(w > 0.0 ? s / w : c.r, c.g, 0.0, 1.0); }`, { tAO: T(), uTexel: V2() });
    // 2) uzak bulanıklığı: yalnız uzaktaki noktalar bulanık görüntüye katılır (yakındaki araba uzağa "bulaşmaz")
    const COC = 'uniform vec2 uDof; float coc(float dist){ float k = clamp((dist - uDof.x) / (uDof.y - uDof.x), 0.0, 1.0); return k * k * (3.0 - 2.0 * k); }';
    this.mDofDown = mat(`${DEPTH} ${COC} ${SAFE} uniform sampler2D tScene; uniform vec2 uTexel; varying vec2 vUv;
      void main(){ vec4 s = vec4(0.0);
        for (int i = 0; i < 4; i++) { vec2 uv = vUv + (vec2(float(i & 1), float(i >> 1)) - 0.5) * uTexel; float d = texture2D(tDepth, uv).x, w = d >= 0.99999 ? 0.0 : coc(-viewZ(d)); s += vec4(safe(texture2D(tScene, uv).rgb, 6.0) * w, w); }
        gl_FragColor = s * 0.25; }`, { tDepth: T(), uProj: P, uFull: F, uDof: D, tScene: T(), uTexel: V2() });
    this.mDofBlur = mat(`uniform sampler2D tMap; uniform vec2 uTexel; uniform float uR; varying vec2 vUv;
      void main(){ vec4 s = texture2D(tMap, vUv);
        for (int i = 0; i < 6; i++) { float a = float(i) * 1.0472; vec2 o = vec2(cos(a), sin(a)) * uTexel * uR; s += texture2D(tMap, vUv + o * 0.5) + texture2D(tMap, vUv + vec2(o.x * 0.866 - o.y * 0.5, o.x * 0.5 + o.y * 0.866)); }
        gl_FragColor = s / 13.0; }`, { tMap: T(), uTexel: V2(), uR: { value: 3 } });
    this.mDofTent = mat(`uniform sampler2D tMap; uniform vec2 uTexel; varying vec2 vUv;
      void main(){ vec4 o = uTexel.xyxy * vec4(1.0, 1.0, -1.0, 0.0);
        gl_FragColor = (texture2D(tMap, vUv) * 4.0 + (texture2D(tMap, vUv + o.xw) + texture2D(tMap, vUv - o.xw) + texture2D(tMap, vUv + o.wy) + texture2D(tMap, vUv - o.wy)) * 2.0
          + texture2D(tMap, vUv + o.xy) + texture2D(tMap, vUv - o.xy) + texture2D(tMap, vUv + o.zy) + texture2D(tMap, vUv - o.zy)) / 16.0; }`, { tMap: T(), uTexel: V2() });
    // 3) ışıma: eşiğin üstündeki parlaklık küçültülerek yayılır, sonra büyütülüp üst üste toplanır
    this.mPre = mat(`${SAFE} uniform sampler2D tMap; uniform vec2 uTexel; uniform float uThr; varying vec2 vUv;
      void main(){ vec3 s = vec3(0.0); float ws = 0.0;
        for (int i = 0; i < 4; i++) { vec3 c = safe(texture2D(tMap, vUv + (vec2(float(i & 1), float(i >> 1)) - 0.5) * uTexel * 2.0).rgb, 14.0); float w = 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722))); s += c * w; ws += w; }
        s /= ws; float br = max(s.r, max(s.g, s.b)), knee = uThr * 0.5, soft = clamp(br - uThr + knee, 0.0, 2.0 * knee); soft = soft * soft / (4.0 * knee + 1e-4);
        gl_FragColor = vec4(s * max(soft, br - uThr) / max(br, 1e-4), 1.0); }`, { tMap: T(), uTexel: V2(), uThr: { value: 1.3 } });
    this.mDown = mat(`uniform sampler2D tMap; uniform vec2 uTexel; varying vec2 vUv;
      void main(){ vec4 o = uTexel.xyxy * vec4(1.0, 1.0, -1.0, -1.0);
        gl_FragColor = vec4((texture2D(tMap, vUv).rgb * 4.0 + texture2D(tMap, vUv + o.xy).rgb + texture2D(tMap, vUv + o.zw).rgb + texture2D(tMap, vUv + o.xw).rgb + texture2D(tMap, vUv + o.zy).rgb) / 8.0, 1.0); }`, { tMap: T(), uTexel: V2() });
    this.mUp = mat(`uniform sampler2D tMap; uniform vec2 uTexel; uniform float uGain; varying vec2 vUv;
      void main(){ vec4 o = uTexel.xyxy * vec4(1.0, 1.0, -1.0, 0.0);
        vec3 c = (texture2D(tMap, vUv).rgb * 4.0 + (texture2D(tMap, vUv + o.xw).rgb + texture2D(tMap, vUv - o.xw).rgb + texture2D(tMap, vUv + o.wy).rgb + texture2D(tMap, vUv - o.wy).rgb) * 2.0
          + texture2D(tMap, vUv + o.xy).rgb + texture2D(tMap, vUv - o.xy).rgb + texture2D(tMap, vUv + o.zy).rgb + texture2D(tMap, vUv - o.zy).rgb) / 16.0;
        gl_FragColor = vec4(c * uGain, 1.0); }`, { tMap: T(), uTexel: V2(), uGain: { value: 1 } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, transparent: true });
    // ıslak yolda yansıma: zeminin "ıslak" işaretlediği noktalardan (saydamlık > 1) yansıyan ışın, derinlik görüntüsünde bir yüzeye çarpana dek yürütülür.
    // Su birikintisi ayna gibi, ıslak asfalt ise dikine uzayan bulanık yansıma verir (ışın yönü nokta nokta oynatılıp sonra yumuşatılır)
    this.mSsr = mat(`${DEPTH} ${SAFE} uniform sampler2D tScene; uniform vec3 uUp; varying vec2 vUv;
      const float BAYER[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      vec2 toUv(vec3 q){ return q.xy / (-q.z * uProj.xy) * 0.5 + 0.5; }
      void main(){
        gl_FragColor = vec4(0.0);
        vec2 uc = (floor(vUv * uFull) + 0.5) / uFull; float refl = clamp(texture2D(tScene, uc).a - 1.0, 0.0, 1.0), d0 = texture2D(tDepth, uc).x; if (refl < 0.03 || d0 >= 0.99999) return;
        vec3 p = vpos(uc); float dist = -p.z; if (dist > 140.0) return;
        vec2 e = 1.0 / uFull; vec3 pr = vpos(uc + vec2(e.x, 0.0)), pl = vpos(uc - vec2(e.x, 0.0)), pu = vpos(uc + vec2(0.0, e.y)), pd = vpos(uc - vec2(0.0, e.y));
        vec3 dx = abs(pr.z - p.z) < abs(pl.z - p.z) ? pr - p : p - pl, dy = abs(pu.z - p.z) < abs(pd.z - p.z) ? pu - p : p - pd, n0 = normalize(cross(dx, dy)); if (dot(n0, uUp) < 0.75) return;
        ivec2 ip = ivec2(mod(gl_FragCoord.xy, 4.0)); float j = (BAYER[ip.x + ip.y * 4] + 0.5) / 16.0, j2 = (BAYER[ip.y + ip.x * 4] + 0.5) / 16.0;
        vec3 V = normalize(p), sd = normalize(cross(V, uUp)), fw = cross(uUp, sd); float rough = mix(0.15, 0.01, smoothstep(0.5, 0.95, refl));
        vec3 n = normalize(mix(uUp, n0, 0.3) + fw * (j - 0.5) * rough + sd * (j2 - 0.5) * rough * 0.12), r = reflect(V, n); float ru = dot(r, uUp); if (ru < 0.01) r = normalize(r + uUp * (0.01 - ru));
        float F = 0.05 + 0.95 * pow(1.0 - max(dot(-V, uUp), 0.0), 4.0), t = 0.1 + dist * 0.004, st = (0.1 + dist * 0.012) * (0.6 + 0.8 * j), tp = 0.0; bool hit = false; vec2 uv = uc;
        for (int i = 0; i < 26; i++) {
          vec3 q = p + r * t; if (q.z > -uProj.z) break; uv = toUv(q); if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) break;
          float d = texture2D(tDepth, uv).x, df = d >= 0.99999 ? -1.0 : viewZ(d) - q.z;
          if (df > 0.0 && df < 0.5 + st * 1.6) { hit = true; break; }
          tp = t; t += st; st *= 1.24;
        }
        if (!hit) return;
        float a = tp, b = t; for (int i = 0; i < 4; i++) { float m = (a + b) * 0.5; vec3 q = p + r * m; uv = toUv(q); if (viewZ(texture2D(tDepth, uv).x) > q.z) b = m; else a = m; }
        vec2 ed = smoothstep(vec2(0.0), vec2(0.07, 0.05), uv) * smoothstep(vec2(0.0), vec2(0.07, 0.02), 1.0 - uv); float k = refl * F * ed.x * ed.y * (1.0 - smoothstep(90.0, 140.0, dist)); if (texture2D(tScene, uv).a > 1.03) k = 0.0;
        gl_FragColor = vec4(safe(texture2D(tScene, uv).rgb, 14.0) * k, k);
      }`, { tDepth: T(), uProj: P, uFull: F, tScene: T(), uUp: { value: new THREE.Vector3(0, 1, 0) } });
    this.mSsrBlur = mat(`uniform sampler2D tMap; uniform vec2 uTexel; varying vec2 vUv;
      void main(){ vec4 s = vec4(0.0); for (int y = -3; y < 3; y++) for (int x = -2; x < 2; x++) s += texture2D(tMap, vUv + (vec2(float(x), float(y)) + 0.5) * uTexel); gl_FragColor = s / 24.0; }`, { tMap: T(), uTexel: V2() });
    // birleştirme + ton eşleme
    this.mOut = mat(`${DEPTH} ${COC} ${SAFE} uniform sampler2D tSsr; uniform float uWetOn; uniform sampler2D tScene; uniform sampler2D tAO; uniform sampler2D tDof; uniform sampler2D tBloom; uniform vec4 uAmt; /* gölge, bulanıklık, ışıma, köşe kararması */ varying vec2 vUv;
      void main(){
        vec3 c = safe(texture2D(tScene, vUv).rgb, 48.0);
        #if LEVEL > 2
          float d = texture2D(tDepth, vUv).x; bool sky = d >= 0.99999;
          float ao = texture2D(tAO, vUv).r, lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c *= mix(1.0, ao, uAmt.x * (1.0 - 0.55 * smoothstep(0.4, 1.8, lum)));
          if (uWetOn > 0.0) { vec4 rf = texture2D(tSsr, vUv); c = c * (1.0 - rf.a) + rf.rgb; } // ıslak yolda yansıma
          vec4 b = texture2D(tDof, vUv); float k = sky ? b.a : coc(-viewZ(d)) * step(1e-4, b.a);
          c = mix(c, b.rgb / max(b.a, 1e-4), clamp(k * uAmt.y, 0.0, 1.0));
        #endif
        #if LEVEL > 1
          c += texture2D(tBloom, vUv).rgb * uAmt.z;
        #endif
        { float lg = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(lg), c, 0.94) * mix(vec3(0.975, 1.0, 1.035), vec3(1.03, 1.0, 0.965), smoothstep(0.04, 1.4, lg)); } // fotoğraf gibi: gölgeler hafif soğuk, aydınlıklar sıcak
        vec2 q = vUv - 0.5; c *= 1.0 - uAmt.w * smoothstep(0.18, 0.75, dot(q, q) * 2.0);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 h3 = fract(vec3(gl_FragCoord.xyx) * vec3(0.1031, 0.1030, 0.0973)); h3 += dot(h3, h3.yxz + 33.33);
        gl_FragColor.rgb += (fract((h3.x + h3.y) * h3.z) - 0.5) / 255.0;
      }`, { tDepth: T(), uProj: P, uFull: F, uDof: D, tScene: T(), tAO: T(), tDof: T(), tBloom: T(), tSsr: T(), uWetOn: { value: 0 }, uAmt: { value: new THREE.Vector4() } }, { toneMapped: true, defines: { LEVEL: 3 } });
    this.resize();
  }
  private target(w: number, h: number) { return new THREE.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false }); }
  /** çizim boyutu değişince (pencere, piksel oranı) ara görüntüleri yeniden kur */
  resize() {
    const s = this.renderer.getDrawingBufferSize(this.size), w = Math.max(2, Math.floor(s.x)), h = Math.max(2, Math.floor(s.y));
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h; this.dispose();
    this.scene = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: Math.min(this.samples, this.renderer.capabilities.maxSamples), depthBuffer: true, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType), generateMipmaps: false });
    const hw = w >> 1, hh = h >> 1;
    this.ao = this.target(hw, hh); this.aoB = this.target(hw, hh); this.dofA = this.target(hw, hh); this.dofB = this.target(hw, hh); this.ssr = this.target(hw, hh); this.ssrB = this.target(hw, hh);
    for (let i = 0, bw = hw, bh = hh; i < BLOOM_N; i++, bw >>= 1, bh >>= 1) this.bloom.push(this.target(bw, bh));
  }
  private dispose() { for (const t of [this.scene, this.ao, this.aoB, this.dofA, this.dofB, this.ssr, this.ssrB, ...this.bloom]) t?.dispose(); this.scene?.depthTexture?.dispose(); this.bloom.length = 0; }
  private pass(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null, src?: THREE.Texture, texelOf?: THREE.WebGLRenderTarget) {
    const u = m.uniforms; if (src) (u.tMap || u.tScene || u.tAO).value = src;
    if (u.uTexel && texelOf) (u.uTexel.value as THREE.Vector2).set(1 / texelOf.width, 1 / texelOf.height);
    this.quad.material = m; this.renderer.setRenderTarget(to); this.quad.render(this.renderer);
  }
  /** sahnenin çizildiği ara görüntü (gölgelendiriciler buna göre hazırlanır) */
  get view() { this.resize(); return this.scene; }
  private first = true;
  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    const r = this.renderer, L = this.level; this.resize();
    r.setRenderTarget(this.scene); r.render(scene, camera);
    const th = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2); this.proj.set(th * camera.aspect, th, camera.near, camera.far); this.dof.set(this.dofStart, this.dofEnd); this.full.set(this.w, this.h);
    const depth = this.scene.depthTexture!, color = this.scene.texture, o = this.mOut.uniforms;
    if (L > 2) {
      this.mAO.uniforms.tDepth.value = depth; this.pass(this.mAO, this.ao, undefined, this.ao); this.pass(this.mAOBlur, this.aoB, this.ao.texture, this.ao); (this.mAOBlur.uniforms.tAO).value = this.aoB.texture; (this.mAOBlur.uniforms.uTexel.value as THREE.Vector2).set(-1.7 / this.ao.width, -1.7 / this.ao.height); this.quad.material = this.mAOBlur; r.setRenderTarget(this.ao); this.quad.render(r);
      const wet = this.wet > 0.05; o.uWetOn.value = wet ? 1 : 0;
      if (wet || this.first) { this.first = false; const u = this.mSsr.uniforms; u.tDepth.value = depth; u.tScene.value = color; (u.uUp.value as THREE.Vector3).set(0, 1, 0).transformDirection(camera.matrixWorldInverse); this.pass(this.mSsr, this.ssr); this.pass(this.mSsrBlur, this.ssrB, this.ssr.texture, this.ssr); o.tSsr.value = this.ssrB.texture; }
      this.mDofDown.uniforms.tDepth.value = depth; this.pass(this.mDofDown, this.dofA, color, this.scene);
      this.mDofBlur.uniforms.uR.value = Math.max(0.8, 1.6 * (this.h / 1080)); this.pass(this.mDofBlur, this.dofB, this.dofA.texture, this.dofA); this.pass(this.mDofTent, this.dofA, this.dofB.texture, this.dofB);
      o.tAO.value = this.ao.texture; o.tDof.value = this.dofA.texture; o.tDepth.value = depth;
    }
    if (L > 1) {
      const B = this.bloom; this.mPre.uniforms.uThr.value = this.bloomThreshold; this.pass(this.mPre, B[0], color, this.scene);
      for (let i = 1; i < BLOOM_N; i++) this.pass(this.mDown, B[i], B[i - 1].texture, B[i - 1]);
      const ac = r.autoClear; r.autoClear = false;
      for (let i = BLOOM_N - 2; i >= 0; i--) { this.mUp.uniforms.uGain.value = 1; this.pass(this.mUp, B[i], B[i + 1].texture, B[i + 1]); }
      r.autoClear = ac; o.tBloom.value = B[0].texture;
    }
    if (this.mOut.defines.LEVEL !== L) { this.mOut.defines.LEVEL = L; this.mOut.needsUpdate = true; }
    (o.uAmt.value as THREE.Vector4).set(this.aoStrength, this.dofAmount, this.bloomStrength, this.vignette);
    this.pass(this.mOut, null, color);
  }
}
