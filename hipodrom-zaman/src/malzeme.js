// Malzemeler ve hava: taş / tuğla yüzey, boyalı zemin, deniz, gökyüzü, yangın ışığı. Doku dosyası yok; hepsi gölgelendiricide çizilir.
import * as THREE from 'three';
import { clamp, lerp, yon, lin } from './ortak.js?v=3';
import { iskeletYama } from './iskelet.js?v=3';
export const NA = 6;                                                                            // aynı anda en çok kaç ateş çevresini aydınlatır
export const U = { uAtes: { value: Array.from({ length: NA }, () => new THREE.Vector4(0, -999, 0, 1)) }, uAtesG: { value: new Float32Array(NA) }, uAtesK: { value: new THREE.Color(1.0, 0.42, 0.12) }, uZ: { value: 0 }, uGece: { value: 0 }, uIslak: { value: 0 } };
export const GUR = `
float eh(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float en(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(eh(i), eh(i + vec2(1.0, 0.0)), f.x), mix(eh(i + vec2(0.0, 1.0)), eh(i + vec2(1.0, 1.0)), f.x), f.y); }
float ef(vec2 p){ return en(p) * 0.5 + en(p * 2.03 + 7.1) * 0.3 + en(p * 4.01 + 3.7) * 0.2; }
`;
const ISIK = `
varying vec3 vWp; uniform vec4 uAtes[${NA}]; uniform float uAtesG[${NA}]; uniform vec3 uAtesK; uniform float uZ;
vec3 atesIsik(vec3 n){ vec3 t = vec3(0.0); for (int i = 0; i < ${NA}; i++) { if (uAtesG[i] < 0.001) continue; vec3 d = uAtes[i].xyz - vWp; float R = uAtes[i].w, u = length(d), a = clamp(1.0 - u / R, 0.0, 1.0); if (a > 0.0) t += uAtesK * (uAtesG[i] * a * a * (0.35 + 0.65 * max(0.0, dot(n, d / max(u, 0.01))))); } return t; }
`;
const WPV = ['#include <project_vertex>', '#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;'];
// her Lambert malzemesine: dünya konumu + yangın ışığı
export function isikYama(sh, ek = {}) { Object.assign(sh.uniforms, { uAtes: U.uAtes, uAtesG: U.uAtesG, uAtesK: U.uAtesK, uZ: U.uZ, uGece: U.uGece });
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;' + (ek.vBas || '')).replace(...WPV); if (ek.v) sh.vertexShader = ek.v(sh.vertexShader);
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uGece;' + GUR + ISIK + (ek.pBas || '')).replace('#include <color_fragment>', '#include <color_fragment>\n' + (ek.p || '')).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 wn_ = inverseTransformDirection(normal, viewMatrix); totalEmissiveRadiance += diffuseColor.rgb * atesIsik(wn_); }' + (ek.isi || '')); return sh; }

// ---------- figürler ----------
export function iskeletMalzeme(isk) { const tex = isk.doku(); isk.mat = [0, 1].map((uz) => { const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.FrontSide }); m.onBeforeCompile = (sh) => { iskeletYama(sh, tex, uz); isikYama(sh, { vBas: 'varying float vParla;', pBas: 'varying float vParla;', v: (s) => s.replace('vColor = iskRenk();', 'vColor = iskRenk(); vParla = step(5.5, aRenk.a * 255.0 / 40.0);'), isi: 'totalEmissiveRadiance += vColor * vParla * 3.2;' }); }; m.customProgramCacheKey = () => 'isk' + uz; return m; });
  isk.derin = [0, 1].map((uz) => { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); m.onBeforeCompile = (sh) => { sh.uniforms.uKem = { value: tex }; iskeletYama(sh, tex, uz); sh.vertexShader = sh.vertexShader.replace('vec3 transformed = iP;', 'iskelet(position, normal); vec3 transformed = iP;'); }; m.customProgramCacheKey = () => 'iskd' + uz; return m; }); return isk; }

// (1.083: tam 45° duran yüzlerde taş örgüsünün yönü noktadan noktaya değişip benek yapmasın)
// ---------- yapılar: köşe renkli, taş sıraları ve leke; uKes: (kesim yüksekliği, pürüz, taban, is). Pürüz < 0: yapım hâli, taş sıraları tek tek örülür ----------
// k: kesimi başka yerden okumak için { bas: ek GLSL, once: okuma satırı, x, r, is: ifadeler, uni: uniform'lar }
const kesp = (k) => `${k.once || ''} float kx_ = ${k.x || 'uKes.x'}, kr_ = ${k.r || 'uKes.y'}; if (kr_ < 0.0 && kx_ < 900.0) { float kk_ = kx_ / 0.62, kt_ = floor(kk_), ku_ = fract((vWp.x * 0.74 + vWp.z * 0.67) * 0.062 + eh(vec2(kt_, 7.0))); kx_ = (kt_ + step(floor(ku_ * 9.0) / 9.0, kk_ - kt_)) * 0.62; kr_ = 0.0; } if (kx_ < 900.0 && vWp.y > kx_ + kr_ * (ef(vWp.xz * 0.16) - 0.5) * 2.0) discard;`;
const YAPIP = (k) => `
{ ${kesp(k)}
  vec3 fn = normalize(cross(dFdx(vWp), dFdy(vWp))); float uz = distance(cameraPosition, vWp), yk = 1.0 - smoothstep(45.0, 150.0, uz), dik = 1.0 - smoothstep(0.5, 0.8, abs(fn.y)); vec2 q = abs(fn.y) > 0.65 ? vWp.xz : abs(fn.x) * 1.083 > abs(fn.z) ? vWp.zy : vWp.xy; ${k.renk || ''}
  diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))), diffuseColor.rgb, 0.86); float leke = ef(q * 0.11), ince = en(q * 2.6); diffuseColor.rgb *= 0.86 + 0.24 * leke + 0.06 * (ince - 0.5) * yk;
  if (yk > 0.01) { float sr = dik > 0.5 ? 0.62 : 1.1, r = floor(q.y / sr), fy = fract(q.y / sr), bx = q.x / (sr * 2.1) + eh(vec2(r, 3.0)) * 4.0, fx = fract(bx), kn = min(min(fy, 1.0 - fy) * sr, min(fx, 1.0 - fx) * sr * 2.1), fw = max(fwidth(q.x) + fwidth(q.y), 0.02); diffuseColor.rgb *= 1.0 - 0.2 * uDoku * yk * (1.0 - smoothstep(0.012, 0.03 + fw, kn)); diffuseColor.rgb *= 1.0 + 0.1 * uDoku * yk * (eh(vec2(floor(bx), r)) - 0.5); }
  diffuseColor.rgb *= mix(1.0, 0.8 + 0.2 * smoothstep(0.0, 3.5, vWp.y - uKes.z), dik * step(-90.0, uKes.z)); float is_ = ${k.is || 'uKes.w'}; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.018, 0.015, 0.013), is_ * (0.45 + 0.55 * smoothstep(0.35, 0.65, ef(vWp.xz * 0.09 + vWp.y * 0.13)))); ${k.son || 'if (uOt > 0.01) { float yy_ = smoothstep(0.45, 0.8, abs(fn.y)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.17, 0.05) * (0.7 + 0.7 * ef(vWp.xz * 0.5)), uOt * (0.25 + 0.6 * yy_) * smoothstep(0.42, 0.62, ef(vWp.xz * 0.21 + vWp.y * 0.13))); }'} }`;
export function yapiMalzeme(o = {}) { const kes = { value: new THREE.Vector4(999, 0, o.taban ?? -99, 0) }, dk = { value: o.doku ?? 1 }, ot = { value: 0 }, k = o.kes || {}, m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, ...(o.lam || {}) });
  m.onBeforeCompile = (sh) => { sh.uniforms.uKes = kes; sh.uniforms.uDoku = dk; sh.uniforms.uOt = ot; Object.assign(sh.uniforms, k.uni || {}); isikYama(sh, { pBas: 'uniform vec4 uKes; uniform float uDoku, uOt;' + (k.bas || '') + (o.pBas || ''), p: YAPIP(k) + (o.p || ''), vBas: o.vBas, v: o.srgb ? (x) => (o.v ? o.v(x) : x).replace('#include <color_vertex>', '#include <color_vertex>\nvColor.rgb = pow(vColor.rgb, vec3(2.2));') : o.v, isi: o.isi }); }; m.customProgramCacheKey = () => 'yapi' + (o.ad || '') + (o.srgb ? 's' : '');
  const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); d.onBeforeCompile = (sh) => { sh.uniforms.uKes = kes; Object.assign(sh.uniforms, k.uni || {}); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;' + (o.vBas || '')).replace(...WPV); if (o.vD) sh.vertexShader = o.vD(sh.vertexShader); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform vec4 uKes;' + GUR + (k.bas || '') + (o.pBas || '')).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n{ ' + kesp(k) + ' }'); }; d.customProgramCacheKey = () => 'yapid' + (k.ad || '') + (o.vD ? o.ad : ''); return { m, d, kes: kes.value, dk, ot }; }

// ---------- hava ----------
// gun: [azimut, yükseklik]; renkler sRGB. pus: sis yoğunluğu (1/m)
export const HAVA = {
  sabah: { gun: [105, 26], gR: '#ffdcb0', gG: 2.9, ust: '#5a97d2', ufuk: '#f1e4cf', hU: '#c6d8f0', hA: '#b59f7e', hG: 1.55, pus: 0.0006, poz: 1.0, bulut: 0.35 },
  ogle: { gun: [172, 54], gR: '#fff1da', gG: 3.05, ust: '#3f86d4', ufuk: '#d3e4f1', hU: '#c8dcf4', hA: '#b9a686', hG: 1.6, pus: 0.0005, poz: 1.0, bulut: 0.4 },
  ikindi: { gun: [238, 36], gR: '#ffe4ba', gG: 3.0, ust: '#4a8ed2', ufuk: '#efe5d2', hU: '#c5d8f0', hA: '#b59e7c', hG: 1.55, pus: 0.00055, poz: 1.0, bulut: 0.35 },
  yaz: { gun: [263, 41], gR: '#ffedcf', gG: 3.05, ust: '#4289d4', ufuk: '#dfe6e6', hU: '#c8dbf2', hA: '#b9a482', hG: 1.6, pus: 0.0005, poz: 1.0, bulut: 0.4 },
  aksam: { gun: [258, 17], gR: '#ffc488', gG: 3.1, ust: '#5a83b8', ufuk: '#fbd5a8', hU: '#bccae2', hA: '#b0927a', hG: 1.6, pus: 0.0006, poz: 1.05, bulut: 0.45 },
  kis: { gun: [172, 28], gR: '#fff2de', gG: 2.5, ust: '#86abcd', ufuk: '#e2e8ec', hU: '#d6e0ea', hA: '#aea496', hG: 1.7, pus: 0.0007, poz: 1.0, bulut: 0.6 },
  kapali: { gun: [205, 44], gR: '#f4efe6', gG: 1.8, ust: '#93a1ae', ufuk: '#cdd0ce', hU: '#d6dce0', hA: '#a2968a', hG: 1.95, pus: 0.00085, poz: 1.0, bulut: 1 },
  duman: { gun: [232, 31], gR: '#ffd0a2', gG: 2.35, ust: '#8b8986', ufuk: '#d2bca6', hU: '#cbc6c2', hA: '#a08c7a', hG: 1.6, pus: 0.001, poz: 1.0, bulut: 1 },
  sis: { gun: [140, 30], gR: '#efe9de', gG: 1.35, ust: '#a9b1b6', ufuk: '#c6c8c4', hU: '#d6dbdd', hA: '#9c958a', hG: 2.1, pus: 0.0047, poz: 1.0, bulut: 1 },
  gece: { gun: [150, 48], gR: '#9ab6ee', gG: 0.7, ust: '#0b1634', ufuk: '#253660', hU: '#47609c', hA: '#2a2634', hG: 0.95, pus: 0.0007, poz: 1.15, bulut: 0.4, gece: 1 },
  geceYangin: { gun: [326, 24], gR: '#ff9450', gG: 1.75, ust: '#1b1626', ufuk: '#74402e', hU: '#7a5e66', hA: '#5a4034', hG: 1.75, pus: 0.001, poz: 1.15, bulut: 1, gece: 1, disk: 0 },
};
export function havaKur(scene, renderer, PHONE) {
  const gun = new THREE.DirectionalLight('#fff', 3), hemi = new THREE.HemisphereLight('#fff', '#888', 1.2); const dolu = new THREE.DirectionalLight('#fff', 0.5); scene.add(gun, gun.target, hemi, dolu, dolu.target); gun.castShadow = true; const S = gun.shadow; S.mapSize.set(PHONE ? 2048 : 4096, PHONE ? 2048 : 4096); S.bias = -0.0004; S.normalBias = 0.35; S.autoUpdate = true; scene.fog = new THREE.FogExp2('#cfe3f2', 0.0005);
  const G = { uG: { value: new THREE.Vector3(0, 1, 0) }, uUst: { value: new THREE.Color() }, uUfuk: { value: new THREE.Color() }, uGR: { value: new THREE.Color() }, uB: { value: 0.4 }, uN: { value: 0 }, uDis: { value: 1 }, uZ: U.uZ };
  const gok = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, toneMapped: false, depthWrite: false, depthTest: false, uniforms: G, vertexShader: 'varying vec3 vY; void main(){ vY = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 vY; uniform vec3 uG, uUst, uUfuk, uGR; uniform float uB, uN, uZ, uDis; ${GUR}
      void main(){ vec3 d = normalize(vY); float h = max(0.0, d.y), g = max(0.0, dot(d, uG)); vec3 c = mix(uUfuk, uUst, pow(smoothstep(0.0, 0.62, h), 0.62)); c += uGR * (pow(g, 7.0) * 0.16 + pow(g, 90.0) * 0.35) * (1.0 - 0.72 * uN);
        c += uGR * smoothstep(0.99955, 0.99985, g) * mix(9.0, 1.6, uN) * uDis; if (d.y > 0.015) { vec2 p = d.xz / (d.y + 0.16) * 1.35 + vec2(uZ * 0.0035, 0.0); float b = ef(p * 1.3) * 0.65 + ef(p * 3.4 + 4.0) * 0.35, k = smoothstep(0.62 - 0.32 * uB, 0.92 - 0.3 * uB, b) * smoothstep(0.02, 0.22, d.y); vec3 bc = mix(mix(uUfuk, vec3(1.0), 0.55) * (0.72 + 0.4 * b) + uGR * pow(g, 5.0) * 0.22, uUfuk * 1.15, uN * 0.85); c = mix(c, bc, k * (0.55 + 0.3 * uB)); }
        if (uN > 0.5) { vec2 s = floor(d.xz / (abs(d.y) + 0.35) * 190.0); float r = eh(s); c += vec3(0.8, 0.86, 1.0) * step(0.9965, r) * smoothstep(0.05, 0.4, d.y) * (0.35 + 0.5 * eh(s + 3.0)) * (0.75 + 0.25 * sin(uZ * 2.0 + r * 900.0)); }
        if (d.y < 0.0) c = mix(c, uUfuk, smoothstep(0.0, -0.06, d.y)); gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }` })); gok.frustumCulled = false; gok.renderOrder = -10; scene.add(gok);
  const cur = {}, renk = (a) => { const c = new THREE.Color(a); return [c.r, c.g, c.b]; }, ac = (h) => ({ yon: yon(...h.gun), gR: renk(h.gR), gG: h.gG, ust: renk(h.ust), ufuk: renk(h.ufuk), hU: renk(h.hU), hA: renk(h.hA), hG: h.hG, pus: h.pus, poz: h.poz, bulut: h.bulut, gece: h.gece || 0, disk: h.disk ?? 1 }); let A = ac(HAVA.ogle), B = A, f = 1;
  const kar = (x, y, t) => (Array.isArray(x) ? x.map((v, i) => lerp(v, y[i], t)) : lerp(x, y, t));
  function uygula(H) { Object.assign(cur, H); const v = new THREE.Vector3(...H.yon).normalize(); G.uG.value.copy(v); G.uUst.value.setRGB(...H.ust); G.uUfuk.value.setRGB(...H.ufuk); G.uGR.value.setRGB(...H.gR); G.uB.value = H.bulut; G.uN.value = H.gece; G.uDis.value = H.disk; gun.color.setRGB(...H.gR); gun.intensity = H.gG; hemi.color.setRGB(...H.hU); hemi.groundColor.setRGB(...H.hA); hemi.intensity = H.hG; dolu.position.set(-v.x, 0.55, -v.z).multiplyScalar(100); dolu.color.setRGB(...H.hU.map((q, i) => q * 0.45 + H.hA[i] * 0.55)); dolu.intensity = H.hG * (H.gece ? 0.3 : 0.62); scene.fog.color.setRGB(...H.ufuk); scene.fog.density = H.pus; renderer.toneMappingExposure = H.poz; U.uGece.value = H.gece; }
  const simdi = () => { const o = {}; for (const k in A) o[k] = kar(A[k], B[k], f); return o; };
  // birden çok havanın ağırlıklı karışımı (zaman çubuğu): L = [[ad, pay]…], güneş yönü ayrıca verilir
  const AC = {}; function karis(L, az, yk) { let O_ = null, w = 0; for (const [ad, p] of L) { if (p <= 0.001) continue; const h = (AC[ad] ||= ac(HAVA[ad])); if (!O_) { O_ = {}; for (const k in h) O_[k] = Array.isArray(h[k]) ? h[k].slice() : h[k]; w = p; continue; } w += p; const f = p / w; for (const k in h) O_[k] = kar(O_[k], h[k], f); } const g = O_.gece; O_.yon = kar(yon(az, yk), O_.yon, clamp(g * 1.2, 0, 1)); f = 1; uygula(O_); }
  return { gun, hemi, cur, karis, sec(ad, anlik) { const h = typeof ad === 'string' ? HAVA[ad] : ad; A = anlik ? ac(h) : simdi(); B = ac(h); f = anlik ? 1 : 0; uygula(simdi()); }, adim(dt) { if (f < 1) { f = Math.min(1, f + dt / 1.6); uygula(simdi()); } },
    golge(cx, cy, cz, R) { const v = new THREE.Vector3(...cur.yon).normalize(), s = (2 * R) / S.mapSize.x, q = (a) => Math.round(a / (s * 8)) * s * 8; gun.target.position.set(q(cx), cy, q(cz)); gun.position.copy(gun.target.position).addScaledVector(v, R * 2.2 + 60); Object.assign(S.camera, { left: -R, right: R, top: R, bottom: -R, near: 5, far: R * 4.6 + 160 }); S.normalBias = clamp(R / 500, 0.06, 0.8); S.camera.updateProjectionMatrix(); gun.target.updateMatrixWorld(); } };
}
// ---------- deniz ----------
export function denizMalzeme() { const m = new THREE.MeshLambertMaterial({ color: '#2f86a8' }); m.onBeforeCompile = (sh) => { isikYama(sh, { p: `{ float d = distance(cameraPosition, vWp); vec3 g = normalize(cameraPosition - vWp); float w = en(vWp.xz * 0.05 + uZ * 0.35) + en(vWp.xz * 0.13 - uZ * 0.5) * 0.6 + en(vWp.xz * 0.45 + uZ * 0.9) * 0.25 * (1.0 - smoothstep(200.0, 700.0, d)), fr = pow(1.0 - clamp(g.y, 0.0, 1.0), 4.0); diffuseColor.rgb = mix(vec3(0.012, 0.13, 0.19), vec3(0.05, 0.30, 0.36), clamp(w * 0.5, 0.0, 1.0)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.52, 0.68, 0.80) * (1.0 - 0.85 * uGece), fr * 0.55); }`, isi: 'totalEmissiveRadiance += vec3(0.9) * pow(max(0.0, en(vWp.xz * 0.3 + uZ * 0.7) * en(vWp.xz * 0.22 - uZ * 0.6)), 6.0) * (1.0 - uGece);' }); }; m.customProgramCacheKey = () => 'deniz'; return m; }
