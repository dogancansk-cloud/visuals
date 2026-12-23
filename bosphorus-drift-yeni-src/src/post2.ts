// Yeni tarzın görüntü sonrası katmanı: çizgi yok. Köşelerde yumuşak gölge, dış kenarlarda boya parıltısı, güneş huzmesi, sıcak-soğuk renk ayarı.
import * as THREE from 'three';

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
export class Painted {
  readonly rt: THREE.WebGLRenderTarget; readonly mat: THREE.ShaderMaterial;
  enabled = true; bloom = true; ao = true; bloomStrength = 0.5; readonly sunDir = new THREE.Vector3(0, 1, 0);
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private scene = new THREE.Scene(); private quad: THREE.Mesh;
  private bA = new THREE.WebGLRenderTarget(4, 4); private bB = new THREE.WebGLRenderTarget(4, 4);
  private aA = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); private aB = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
  private brightMat: THREE.ShaderMaterial; private blurMat: THREE.ShaderMaterial; private aoMat: THREE.ShaderMaterial; private aoBlur: THREE.ShaderMaterial;
  constructor(private renderer: THREE.WebGLRenderer, samples: number) {
    this.rt = new THREE.WebGLRenderTarget(4, 4, { samples, type: THREE.HalfFloatType });
    this.rt.depthTexture = new THREE.DepthTexture(4, 4); this.rt.depthTexture.type = THREE.UnsignedIntType;
    const sm = (u: Record<string, THREE.IUniform>, fs: string, vs = VS) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: fs, depthTest: false, depthWrite: false });
    this.mat = sm({
      tColor: { value: this.rt.texture }, tDepth: { value: this.rt.depthTexture }, tAO: { value: this.aA.texture }, tBloom: { value: this.bA.texture }, res: { value: new THREE.Vector2(1, 1) }, near: { value: 0.3 }, far: { value: 2000 }, proj: { value: 1 }, width: { value: 1 },
      speed: { value: 0 }, time: { value: 0 }, vivid: { value: 1 }, warp: { value: 0 }, flash: { value: 0 }, bloomK: { value: 0.5 }, vig: { value: 0.2 }, aoK: { value: 1 }, sun: { value: new THREE.Vector3() }, sunC: { value: new THREE.Color(1, 0.86, 0.6) },
      cool: { value: new THREE.Color(0.93, 0.95, 1.10) }, warm: { value: new THREE.Color(1.05, 1.01, 0.92) }, expo: { value: 1.0 },
    }, `
      uniform sampler2D tColor, tDepth, tAO, tBloom; uniform vec2 res; uniform float near, far, proj, width, speed, time, vivid, warp, flash, bloomK, vig, aoK, expo; uniform vec3 sun, sunC, cool, warm; varying vec2 vUv; varying float vSun;
      float hash(float n){ return fract(sin(n) * 43758.5453); }
      float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
      vec3 sq(vec3 c){ return sqrt(min(c, vec3(1.5))); }
      ${samples ? 'vec3 shot(vec2 uv){ return texture2D(tColor, uv).rgb; }' : `
      // kenar yumuşatma (telefonda çok örnekleme kapalı)
      vec3 shot(vec2 uv){
        vec2 p = 1.0 / res; vec3 m = texture2D(tColor, uv).rgb; float a = lum(sq(texture2D(tColor, uv + vec2(-p.x, -p.y)).rgb)), b = lum(sq(texture2D(tColor, uv + vec2(p.x, -p.y)).rgb)), c = lum(sq(texture2D(tColor, uv + vec2(-p.x, p.y)).rgb)), d = lum(sq(texture2D(tColor, uv + p).rgb)), e = lum(sq(m));
        float lo = min(e, min(min(a, b), min(c, d))), hi = max(e, max(max(a, b), max(c, d))); if (hi - lo < max(0.05, hi * 0.12)) return m;
        vec2 dir = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); float r = max((a + b + c + d) * 0.03, 0.0078), k = 1.0 / (min(abs(dir.x), abs(dir.y)) + r); dir = clamp(dir * k, -8.0, 8.0) * p;
        vec3 A = 0.5 * (texture2D(tColor, uv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tColor, uv + dir * (2.0 / 3.0 - 0.5)).rgb), B = A * 0.5 + 0.25 * (texture2D(tColor, uv - dir * 0.5).rgb + texture2D(tColor, uv + dir * 0.5).rgb); float l = lum(sq(B)); return l < lo || l > hi ? A : B;
      }`}
      void main(){
        float d0 = texture2D(tDepth, vUv).x, z = (near * far) / (far - d0 * (far - near));
        vec3 col = shot(vUv);
        if (warp > 0.01) {
          vec2 dc = vUv - 0.5; float k = warp * smoothstep(0.03, 0.42, dot(dc, dc)) * 0.06;
          vec3 acc = col + texture2D(tColor, vUv - dc * k * 0.33).rgb + texture2D(tColor, vUv - dc * k * 0.66).rgb + texture2D(tColor, vUv - dc * k).rgb; col = acc * 0.25;
        }
        if (d0 < 0.99999) {
          // dışa bakan kenarda ince ışık, içe bakan kenarda yumuşak koyuluk: fırçayla boyanmış köşe
          vec2 px = width / res; float l = texture2D(tDepth, vUv - vec2(px.x, 0.0)).x, r = texture2D(tDepth, vUv + vec2(px.x, 0.0)).x, u = texture2D(tDepth, vUv + vec2(0.0, px.y)).x, d = texture2D(tDepth, vUv - vec2(0.0, px.y)).x;
          float m = z * z / near, foot = z * width / proj; vec2 kv = (vec2(l + r, u + d) * 0.5 - d0) * m / foot; float cv = max(kv.x, kv.y), cc = max(-kv.x, -kv.y), fade = 1.0 - smoothstep(18.0, 60.0, z);
          float hi = smoothstep(0.12, 0.55, cv) * (1.0 - smoothstep(1.6, 3.5, cv)), lo = smoothstep(0.15, 0.7, cc) * (1.0 - smoothstep(1.6, 3.5, cc));
          col += (col * 0.55 + 0.035 * warm) * hi * fade * 0.55; col *= 1.0 - lo * fade * 0.22;
          float ao = mix(1.0, texture2D(tAO, vUv).r, aoK); col *= mix(vec3(0.30, 0.22, 0.46), vec3(1.0), ao);
        }
        vec3 glow = texture2D(tBloom, vUv).rgb; col += glow * glow * bloomK;
        if (vSun > 0.0) { vec2 q = vUv - sun.xy; q.x *= res.x / res.y; float ds = length(q); col += sunC * vSun * (0.40 * exp(-ds * 3.2) + 0.55 * exp(-ds * 14.0)); }
        col *= expo; vec3 over = max(col - 0.62, 0.0); col = min(col, vec3(0.62)) + 0.38 * (1.0 - exp(-over / 0.42));
        // renk: gölge serin, ışık sıcak; doygunluk ve kontrast
        float L = lum(col); col *= mix(cool, warm, smoothstep(0.04, 0.55, L)); L = lum(col); col = mix(vec3(L), col, 1.0 + 0.24 * vivid); col = max(col, 0.0);
        vec3 gc = pow(col, vec3(0.4545)); gc = mix(gc, gc * gc * (3.0 - 2.0 * gc), 0.34 * vivid); col = pow(gc, vec3(2.2));
        { vec2 q = vUv - 0.5; float v = vig * smoothstep(0.32, 0.95, dot(q, q) * 2.0); col = mix(col, col * vec3(0.55, 0.42, 0.72), v * 1.8); }
        if (speed > 0.01) {
          vec2 p = vUv - 0.5; p.x *= res.x / res.y; float a = atan(p.y, p.x), rr = length(p), k = floor(a * 30.0), f = fract(a * 30.0), on = step(0.86, hash(k + floor(time * 9.0) * 7.0));
          col = mix(col, vec3(1.0, 0.97, 0.88), on * smoothstep(0.40, 0.04, abs(f - 0.5)) * smoothstep(0.34, 0.75, rr) * speed * 0.38);
        }
        col += vec3(1.0, 0.92, 0.75) * flash; gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
        #include <colorspace_fragment>
      }`, `uniform sampler2D tDepth; uniform vec3 sun; varying vec2 vUv; varying float vSun;
      void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); float v = 0.0;
        if (sun.z > 0.0) for (int i = 0; i < 9; i++) { vec2 o = vec2(float(i - (i / 3) * 3) - 1.0, float(i / 3) - 1.0) * 0.012, q = sun.xy + o; if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) v += step(0.99999, texture2D(tDepth, q).x); else v += 0.6; }
        vSun = v / 9.0 * sun.z; }`);
    this.brightMat = sm({ t: { value: this.rt.texture }, px: { value: new THREE.Vector2() }, thr: { value: 0.86 } }, `uniform sampler2D t; uniform vec2 px; uniform float thr; varying vec2 vUv;
      void main(){ vec3 c = (texture2D(t, vUv + px * vec2(-1.0, -1.0)).rgb + texture2D(t, vUv + px * vec2(1.0, -1.0)).rgb + texture2D(t, vUv + px * vec2(-1.0, 1.0)).rgb + texture2D(t, vUv + px).rgb) * 0.25; c = min(c, vec3(4.0)); float l = max(c.r, max(c.g, c.b)), k = smoothstep(thr, thr + 0.6, l); gl_FragColor = vec4(sqrt(clamp(c * k * 0.5, 0.0, 1.0)), 1.0); }`);
    this.blurMat = sm({ t: { value: null }, dir: { value: new THREE.Vector2() } }, `uniform sampler2D t; uniform vec2 dir; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t, vUv).rgb * 0.2270; c += (texture2D(t, vUv + dir * 1.3846).rgb + texture2D(t, vUv - dir * 1.3846).rgb) * 0.3162; c += (texture2D(t, vUv + dir * 3.2308).rgb + texture2D(t, vUv - dir * 3.2308).rgb) * 0.0703; gl_FragColor = vec4(c, 1.0); }`);
    this.aoMat = sm({ tDepth: { value: this.rt.depthTexture }, res: { value: new THREE.Vector2() }, near: { value: 0.3 }, far: { value: 2000 }, proj: { value: 1 } }, `uniform sampler2D tDepth; uniform vec2 res; uniform float near, far, proj; varying vec2 vUv;
      void main(){
        float d0 = texture2D(tDepth, vUv).x; float z = (near * far) / (far - d0 * (far - near)); vec2 pk = vec2(fract(sqrt(z / 400.0) * 255.0), floor(sqrt(min(z, 399.0) / 400.0) * 255.0) / 255.0);
        if (d0 > 0.99999 || z > 220.0) { gl_FragColor = vec4(1.0, pk, 1.0); return; }
        float m = z * z / near, occ = 0.0, a0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 1.0472; 
        for (int s = 0; s < 2; s++) { float R = s == 0 ? 0.95 : 0.34, rp = clamp(R * proj / z, 1.5, 34.0); float Rm = rp * z / proj;
          for (int i = 0; i < 3; i++) { float a = a0 + float(i) * 1.0472; vec2 o = vec2(cos(a), sin(a)) * rp / res; float x = (d0 - (texture2D(tDepth, vUv + o).x + texture2D(tDepth, vUv - o).x) * 0.5) * m / Rm; occ += smoothstep(0.03, 0.75, x) * (1.0 - smoothstep(1.4, 3.2, x)); } }
        float ao = 1.0 - clamp(occ / 6.0 * 1.55, 0.0, 0.92); gl_FragColor = vec4(mix(ao, 1.0, smoothstep(90.0, 220.0, z)), pk, 1.0); }`);
    this.aoBlur = sm({ t: { value: null }, dir: { value: new THREE.Vector2() } }, `uniform sampler2D t; uniform vec2 dir; varying vec2 vUv; float zz(vec4 c){ return c.b + c.g / 255.0; }
      void main(){ vec4 c = texture2D(t, vUv); float z0 = zz(c), s = c.r, w = 1.0; for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec4 q = texture2D(t, vUv + dir * float(i)); float k = 1.0 - smoothstep(0.004, 0.02, abs(zz(q) - z0)); s += q.r * k; w += k; } gl_FragColor = vec4(s / w, c.gb, 1.0); }`);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat); this.quad.frustumCulled = false; this.scene.add(this.quad);
  }
  private bpx = new THREE.Vector2(); private apx = new THREE.Vector2(); private hpx = 1; private v = new THREE.Vector3(); private f = new THREE.Vector3();
  private pass(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) { this.quad.material = m; this.renderer.setRenderTarget(to); this.renderer.render(this.scene, this.cam); }
  setSize(w: number, h: number, pr: number) {
    const W = Math.floor(w * pr), H = Math.floor(h * pr); this.rt.setSize(W, H); this.hpx = H; this.mat.uniforms.res.value.set(W, H); this.mat.uniforms.width.value = Math.max(1, pr * 0.9);
    const bw = Math.max(2, W >> 2), bh = Math.max(2, H >> 2); this.bA.setSize(bw, bh); this.bB.setSize(bw, bh); this.brightMat.uniforms.px.value.set(1 / W, 1 / H); this.bpx.set(1 / bw, 1 / bh);
    const aw = Math.max(2, W >> 1), ah = Math.max(2, H >> 1); this.aA.setSize(aw, ah); this.aB.setSize(aw, ah); this.aoMat.uniforms.res.value.set(aw, ah); this.apx.set(1 / aw, 1 / ah);
  }
  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    const u = this.mat.uniforms, pj = this.hpx / (2 * Math.tan((camera.fov * Math.PI) / 360));
    u.near.value = camera.near; u.far.value = camera.far; u.proj.value = pj;
    this.renderer.setRenderTarget(this.rt); this.renderer.render(scene, camera);
    if (this.ao) { const a = this.aoMat.uniforms; a.near.value = camera.near; a.far.value = camera.far; a.proj.value = pj * 0.5; this.pass(this.aoMat, this.aA); const b = this.aoBlur.uniforms; b.t.value = this.aA.texture; b.dir.value.set(this.apx.x, 0); this.pass(this.aoBlur, this.aB); b.t.value = this.aB.texture; b.dir.value.set(0, this.apx.y); this.pass(this.aoBlur, this.aA); }
    u.aoK.value = this.ao ? 1 : 0;
    if (this.bloom) { this.pass(this.brightMat, this.bA); const b = this.blurMat.uniforms; for (const k of [1, 2]) { b.t.value = this.bA.texture; b.dir.value.set(this.bpx.x * k, 0); this.pass(this.blurMat, this.bB); b.t.value = this.bB.texture; b.dir.value.set(0, this.bpx.y * k); this.pass(this.blurMat, this.bA); } }
    u.bloomK.value = this.bloom ? this.bloomStrength : 0;
    // güneşin ekrandaki yeri
    camera.getWorldDirection(this.f); const k = this.f.dot(this.sunDir); this.v.copy(camera.position).addScaledVector(this.sunDir, 500).project(camera); u.sun.value.set(this.v.x * 0.5 + 0.5, this.v.y * 0.5 + 0.5, k > 0.1 ? Math.min(1, (k - 0.1) * 2.5) * this.sunK : 0);
    this.pass(this.mat, null);
  }
  /** güneş parıltısının gücü (yağmur ve gecede söner) */
  sunK = 1;
}
