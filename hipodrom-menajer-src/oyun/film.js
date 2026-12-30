// Yarışın film katmanı: sahne önce ekran dışında, ışığı kırpılmadan çizilir; hareket bulanıklığı, alan derinliği, ışık taşması, arena pusu, bulut gölgesi ve renk derecesi tek son geçişte eklenir.
// Menüdeki pencereler doğrudan ekrana çizilir ama aynı renk derecesini kullanır. Ekran kartı desteklemiyorsa yarış da doğrudan çizilir.
import * as THREE from 'three';
import { GUR } from '../harita/src/malzeme.js';
import { uFilm } from './suru.js';
export const NK = 9; // en çok araba

// ---------- renk derecesi: gölgeler serin, ışıklar sıcak, orta tonlar biraz daha dolgun; sonra parlaklıklar yumuşakça kısılır ----------
const DERECE = (poz, kn = 1.1, se = 1) => `{ color *= ${poz}; float l = dot(color, vec3(0.2126, 0.7152, 0.0722)); color = max(vec3(0.0), mix(vec3(l), color, 1.09)); color *= mix(vec3(1.0), mix(vec3(0.90, 0.965, 1.13), vec3(1.02, 1.0, 0.97), smoothstep(0.0, 0.40, l)), ${se.toFixed(2)}); color = pow(color / 0.25, vec3(${kn.toFixed(3)})) * 0.25;
  float x = min(color.r, min(color.g, color.b)), o = x < 0.08 ? x - 6.25 * x * x : 0.04; color -= o; float p = max(color.r, max(color.g, color.b)); if (p < 0.76) return color; float d = 0.24, y = 1.0 - d * d / (p + d - 0.76); color *= y / p; float g = 1.0 - 1.0 / (0.15 * (p - y) + 1.0); return mix(color, vec3(y), g); }`;
{ const a = 'vec3 CustomToneMapping( vec3 color ) { return color; }', C = THREE.ShaderChunk; if (C.tonemapping_pars_fragment.includes(a)) C.tonemapping_pars_fragment = C.tonemapping_pars_fragment.replace(a, 'vec3 CustomToneMapping( vec3 color ) ' + DERECE('toneMappingExposure', 1.02, 0.5) /* beyaz sayfanın üstünde daha yumuşak */); else console.warn('renk derecesi yeri bulunamadı'); }

const KOSE = 'varying vec2 vU; void main(){ vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const gec = (f, u, o = {}) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: KOSE, fragmentShader: f, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending, ...o });
const T = () => ({ value: null }), V2 = () => ({ value: new THREE.Vector2() }), F = (v = 0) => ({ value: v });
const DER = 'float uzak(float d){ return uYZ.x * uYZ.y / (uYZ.y - d * (uYZ.y - uYZ.x)); }';

export class Film {
  constructor(D, K, PHONE) {
    this.D = D; this.K = K; this.PHONE = PHONE; const r = (this.r = D.renderer), gl = r.getContext(); this.var = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')); this.acik = 1; this.w = this.h = 0; this.v = new THREE.Vector2(); this.vp = new THREE.Matrix4(); this.once = new THREE.Matrix4(); this.ters = new THREE.Matrix4(); this.kes = null; this.pk = new Float32Array(NK * 2); this.pkVar = new Uint8Array(NK); this.B = []; this.A = []; this.zr = new THREE.Color();
    this.s = new THREE.Scene(); this.c = new THREE.Camera(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.q = new THREE.Mesh(g); this.q.frustumCulled = false; this.s.add(this.q);
    // parlak yerleri ayır (yarı boy)
    this.mP = gec(`varying vec2 vU; uniform sampler2D tR; uniform vec2 uPx; vec4 e(vec2 u){ vec3 c = min(texture2D(tR, u).rgb, vec3(7.0)); float p = max(c.r, max(c.g, c.b)), k = clamp(p - 0.72, 0.0, 0.7); k = k * k / 1.4; c *= max(k, p - 1.07) / max(p, 1e-3); return vec4(c, 1.0) / (1.0 + max(c.r, max(c.g, c.b))); } void main(){ vec4 t = e(vU + uPx * vec2(-1.0, -1.0)) + e(vU + uPx * vec2(1.0, -1.0)) + e(vU + uPx * vec2(-1.0, 1.0)) + e(vU + uPx * vec2(1.0, 1.0)); gl_FragColor = vec4(t.rgb / t.a, 1.0); }`, { tR: T(), uPx: V2() });
    this.mA = gec('varying vec2 vU; uniform sampler2D tR; uniform vec2 uPx; void main(){ vec4 t = texture2D(tR, vU) * 4.0; t += texture2D(tR, vU + uPx * vec2(-1.0, -1.0)) + texture2D(tR, vU + uPx * vec2(1.0, -1.0)) + texture2D(tR, vU + uPx * vec2(-1.0, 1.0)) + texture2D(tR, vU + uPx * vec2(1.0, 1.0)); gl_FragColor = t / 8.0; }', { tR: T(), uPx: V2() });
    this.mY = gec('varying vec2 vU; uniform sampler2D tR; uniform vec2 uPx; uniform float uK; void main(){ vec3 t = (texture2D(tR, vU + uPx * vec2(-1.0, 1.0)).rgb + texture2D(tR, vU + uPx * vec2(1.0, 1.0)).rgb + texture2D(tR, vU + uPx * vec2(-1.0, -1.0)).rgb + texture2D(tR, vU + uPx * vec2(1.0, -1.0)).rgb) * 2.0 + texture2D(tR, vU + uPx * vec2(-2.0, 0.0)).rgb + texture2D(tR, vU + uPx * vec2(2.0, 0.0)).rgb + texture2D(tR, vU + uPx * vec2(0.0, 2.0)).rgb + texture2D(tR, vU + uPx * vec2(0.0, -2.0)).rgb; gl_FragColor = vec4(t / 12.0 * uK, 1.0); }', { tR: T(), uPx: V2(), uK: F(1) }, { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true });
    // alan derinliği: yalnız odağın gerisindekiler toplanır; öndeki keskin arabaların rengi arkaya sızmaz
    this.mD = gec(`varying vec2 vU; uniform sampler2D tR, tD; uniform vec2 uPx, uYZ; uniform vec3 uAl; ${DER} vec4 e(vec2 u){ float z = uzak(texture2D(tD, u).r), k = (1.0 / uAl.x - 1.0 / z) * uAl.y, w = 0.0002 + smoothstep(0.6, 3.0, k); return vec4(min(texture2D(tR, u).rgb, vec3(4.0)) * w, w); } void main(){ vec4 t = vec4(0.0); for (int i = 0; i < 9; i++) { vec2 o = vec2(float(i % 3) - 1.0, float(i / 3) - 1.0) * 1.5; t += e(vU + uPx * o); } gl_FragColor = t / 9.0; }`, { tR: T(), tD: T(), uPx: V2(), uYZ: V2(), uAl: { value: new THREE.Vector3(8, 0, 0) } });
    // son geçiş
    this.mS = gec(`varying vec2 vU; uniform sampler2D tR, tD, tB, tA0, tA1, tT; uniform vec2 uPx, uYZ, uAx; uniform mat4 uM, uTers; uniform vec4 uW, uPV[${NK}], uPus; uniform vec3 uKam, uGun, uGunR, uPusR, uAl; uniform float uObt, uPoz, uIsil, uKar, uBul, uZ, uEn; ${GUR} ${DER}
      vec3 derece(vec3 color) ${DERECE('uPoz')}
      void main(){ vec4 c0 = texture2D(tR, vU); float d = texture2D(tD, vU).r; vec4 nd = vec4(vU * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); vec3 t = c0.rgb; bool ar = c0.a < 0.3;
        // hareket bulanıklığı: noktanın bir önceki karedeki yeri; arabalar kendi hızlarıyla
        vec4 e = uM * nd; if (ar) { int k = int(c0.a * 32.0 - 0.5); if (k >= 0 && k < ${NK}) e -= uPV[k] * dot(uW, nd); }
        vec2 hz = e.w > 0.0 ? (nd.xy - e.xy / e.w) * 0.5 * uObt : vec2(0.0); { vec2 q = hz * vec2(uEn, 1.0); float L = length(q), M = 0.075; hz *= L > 1e-5 ? M * (1.0 - exp(-L / M)) / L : 0.0; }
        float px = length(hz / uPx), z = uzak(d), al = uAl.y > 0.0 ? (1.0 / uAl.x - 1.0 / z) * uAl.y : 0.0, bl = smoothstep(1.2, 4.5, al);
        float ig = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        if (px > 0.75) { float w = 1.0; for (int i = 0; i < NT; i++) { float s = (float(i) + ig) / float(NT) - 0.5; vec4 a = textureLod(tR, vU + hz * s, 0.0); float g = (a.a < 0.3) == ar ? 1.0 : 0.0; t += a.rgb * g; w += g; } t /= w; }
        if (bl > 0.002) { vec3 b = vec3(0.0); float bw = 0.0; for (int i = 0; i < 4; i++) { float s = (float(i) + ig) / 4.0 - 0.5; vec2 u = vU + hz * s + (vec2(float(i % 2), float(i / 2)) - 0.5) * uPx * 5.0; vec4 q = mix(textureLod(tA0, u, 0.0), textureLod(tA1, u, 0.0), smoothstep(5.0, 14.0, al)); b += q.rgb; bw += q.a; } t = mix(t, b / max(bw, 1e-4), bl); }
        // arenanın pusu ve bulut gölgesi: gökyüzü hariç
        vec4 wh = uTers * nd; vec3 wp = wh.xyz / wh.w, yo = wp - uKam; float uz = length(yo); yo /= max(uz, 0.01);
        /* önündeki toz kadar: duvarın pusu ve gölgesi değil, tozun kendi uzaklığı sayılır */ vec2 tz = texture2D(tT, vU).rg; float ut = tz.g / max(tz.r, 1e-3) * 160.0, kt = tz.r * smoothstep(-0.5, 2.5, uz - ut); uz = mix(uz, ut, kt);
        if (d < 0.999995) { float bu = ef(wp.xz * 0.0105 + vec2(uZ * 0.012, uZ * 0.005)); t *= 1.0 - uBul * smoothstep(0.50, 0.68, bu) * (1.0 - kt); float ps = (1.0 - exp(-uz * uPus.x)) * exp(-max(0.0, wp.y) * (1.0 - kt) * uPus.y) * uPus.z; t = mix(t, uPusR + uGunR * pow(max(dot(yo, uGun), 0.0), 5.0) * 0.55, ps); }
        else t += uGunR * pow(max(dot(yo, uGun), 0.0), 24.0) * 0.22 * (1.0 - kt);
        t += texture2D(tB, vU).rgb * uIsil; vec2 k = (vU - 0.5) * vec2(1.0, 0.86); t *= 1.0 - uKar * smoothstep(0.20, 0.72, dot(k, k) * 1.55);
        t = derece(t); gl_FragColor = vec4(t, 1.0); #include <colorspace_fragment>
        gl_FragColor.rgb += (ig - 0.5) / 255.0; }`.replace('#include <colorspace_fragment>', '\n#include <colorspace_fragment>\n').replaceAll('NT', PHONE ? '6' : '9'), { tR: T(), tD: T(), tB: T(), tA0: T(), tA1: T(), tT: T(), uPx: V2(), uYZ: V2(), uAx: V2(), uM: { value: new THREE.Matrix4() }, uTers: { value: this.ters }, uW: { value: new THREE.Vector4() }, uPV: { value: Array.from({ length: NK }, () => new THREE.Vector4()) }, uPus: { value: new THREE.Vector4(0.0052, 0.055, 0.42, 0) }, uKam: { value: new THREE.Vector3() }, uGun: { value: new THREE.Vector3() }, uGunR: { value: new THREE.Color() }, uPusR: { value: new THREE.Color() }, uAl: { value: new THREE.Vector3(8, 0, 0) }, uObt: F(1), uPoz: F(1), uIsil: F(0.55), uKar: F(0.26), uBul: F(0.24), uZ: F(0), uEn: F(1.6) });
    if (this.var) try { this.boyut(1); } catch { this.var = false; }
  }
  // ara resimler tuvalin boyuna göre kurulur
  boyut(ilk) {
    const { r, v } = this; r.getDrawingBufferSize(v); const w = Math.max(8, v.x), h = Math.max(8, v.y); if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.sil(); const o = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false, generateMipmaps: false };
    const dt = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); dt.minFilter = dt.magFilter = THREE.NearestFilter; this.rt = new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: true, depthTexture: dt, samples: 4 }); let a = w >> 1, b = h >> 1; for (let i = 0; i < 5 && b > 6; i++) { this.B.push(new THREE.WebGLRenderTarget(a, b, o)); a >>= 1; b >>= 1; } this.A = [new THREE.WebGLRenderTarget(w >> 2, h >> 2, o), new THREE.WebGLRenderTarget(w >> 3, h >> 3, o), new THREE.WebGLRenderTarget(w >> 2, h >> 2, o)]; /* sonuncusu tozun perdesi */
    if (ilk) { const gl = r.getContext(), e = r.getRenderTarget(); r.setRenderTarget(this.rt); r.clear(); const s = gl.checkFramebufferStatus(gl.FRAMEBUFFER); r.setRenderTarget(e); if (s !== gl.FRAMEBUFFER_COMPLETE) this.var = false; } }
  sil() { if (this.rt) { this.rt.depthTexture.dispose(); this.rt.dispose(); } for (const q of [...this.B, ...this.A]) q.dispose(); this.B = []; this.A = []; this.rt = null; }
  gecis(m, hedef) { this.q.material = m; this.r.setRenderTarget(hedef); this.r.render(this.s, this.c); }
  // yarış bitti: bellek boşalsın
  birak() { if (this.rt) { this.sil(); this.w = this.h = 0; } this.kes = null; }
  // ekran kartının bağlantısı koptu: eski resimler zaten yok, yenileri ilk çizimde kurulur
  koptu() { this.B = []; this.A = []; this.rt = null; this.w = this.h = 0; this.kes = null; }
  ciz(dt, R) {
    const { D, K, r } = this, { scene, cam } = D; if (!this.var || !this.acik) { r.render(scene, cam); return; } this.boyut(); const F_ = K.film || {}, ac = r.autoClear;
    D.toz.u.uOd.value = F_.odak || 0; uFilm.value = 1; r.setRenderTarget(this.rt); r.render(scene, cam); uFilm.value = 0; r.autoClear = false; const ot = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; { const a = r.getClearAlpha(); r.getClearColor(this.zr); r.setRenderTarget(this.A[2]); r.setClearColor(0, 0); r.clear(true, false, false); r.render(D.toz.perde, cam); r.setClearColor(this.zr, a); D.toz.u.uOd.value = 0; }
    // bu karenin ve öncekinin görüş dönüşümü
    this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.ters.copy(this.vp).invert(); const kesti = this.kes !== K.kesme || !this.pkVar[0]; this.kes = K.kesme; if (kesti) this.once.copy(this.vp); const u = this.mS.uniforms, e = this.once.elements, t = this.ters.elements; u.uM.value.multiplyMatrices(this.once, this.ters); u.uW.value.set(t[3], t[7], t[11], t[15]);
    for (let i = 0; i < NK; i++) { const q = R && R.k[i], p = u.uPV.value[i]; if (!q) { p.set(0, 0, 0, 0); this.pkVar[i] = i ? 0 : 1; continue; } let dx = this.pkVar[i] ? q.x - this.pk[i * 2] : 0, dz = this.pkVar[i] ? q.z - this.pk[i * 2 + 1] : 0; if (Math.abs(dx) + Math.abs(dz) > 6) dx = dz = 0; this.pk[i * 2] = q.x; this.pk[i * 2 + 1] = q.z; this.pkVar[i] = 1; if (kesti) dx = dz = 0; p.set(e[0] * dx + e[8] * dz, e[1] * dx + e[9] * dz, e[2] * dx + e[10] * dz, e[3] * dx + e[11] * dz); }
    this.once.copy(this.vp);
    // ışık taşması
    const px = (m, w, h) => m.uniforms.uPx.value.set(1 / w, 1 / h), B = this.B; this.mP.uniforms.tR.value = this.rt.texture; px(this.mP, this.w, this.h); this.gecis(this.mP, B[0]); for (let i = 1; i < B.length; i++) { this.mA.uniforms.tR.value = B[i - 1].texture; px(this.mA, B[i - 1].width, B[i - 1].height); this.gecis(this.mA, B[i]); } for (let i = B.length - 1; i > 0; i--) { this.mY.uniforms.tR.value = B[i].texture; px(this.mY, B[i].width * 2, B[i].height * 2); this.mY.uniforms.uK.value = 0.86; this.gecis(this.mY, B[i - 1]); }
    // alan derinliği: gerçek objektif gibi; açı daraldıkça ve odak yakınlaştıkça arka plan erir. odak 0 ise kapalı
    const f = F_.odak || 0, mm = 12 / Math.tan((cam.fov * Math.PI) / 360), G = f ? ((mm * mm) / 1000 / ((F_.diy || 2.8) * 24)) * this.h : 0; u.uAl.value.set(f || 8, G, 0); u.uYZ.value.set(cam.near, cam.far); if (f) { const a = this.mD.uniforms; a.tR.value = this.rt.texture; a.tD.value = this.rt.depthTexture; a.uAl.value.copy(u.uAl.value); a.uYZ.value.copy(u.uYZ.value); px(this.mD, this.w, this.h); this.gecis(this.mD, this.A[0]); this.mA.uniforms.tR.value = this.A[0].texture; px(this.mA, this.A[0].width, this.A[0].height); this.gecis(this.mA, this.A[1]); }
    const H = D.HV.cur; u.tR.value = this.rt.texture; u.tD.value = this.rt.depthTexture; u.tB.value = B[0].texture; u.tA0.value = this.A[0].texture; u.tA1.value = this.A[1].texture; u.tT.value = this.A[2].texture; px(this.mS, this.w, this.h); u.uKam.value.setFromMatrixPosition(cam.matrixWorld); u.uGun.value.set(...H.yon).normalize(); u.uGunR.value.setRGB(...H.gR); if (D.HV.pusR) u.uPusR.value.copy(D.HV.pusR); else u.uPusR.value.setRGB(...H.ufuk); u.uPus.value.z = (D.HV.pusG ?? 0.42) * (F_.pus ?? 1); u.uObt.value = dt > 0 ? Math.min(2.2, (F_.obt ?? 0.011) / Math.max(dt, 0.004)) : 0; u.uPoz.value = r.toneMappingExposure; u.uZ.value = D.U.uZ.value; u.uEn.value = this.w / this.h; u.uKar.value = F_.kar ?? 0.22; this.gecis(this.mS, null); r.shadowMap.autoUpdate = ot; r.autoClear = ac;
  }
}
