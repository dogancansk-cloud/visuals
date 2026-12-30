// İskeletli sürü çizimi: atlar, arabacılar, arabalar. Bütün kopyalar tek seferde çizilir; duruşları her karede işlemcide hesaplanıp bir kemik dokusuna yazılır.
// Haritanın kalabalık motorundan (iskelet.js) farkı: köşe başına dört kemik, kopya başına serbest duruş (karışan hareketler + elle verilen ekler).
import * as THREE from 'three';
import { al } from '../harita/src/ac.js';
import { isikYama } from '../harita/src/malzeme.js';

export async function modelYukle() {
  const [J, buf] = await Promise.all([fetch('./model/ekip.json').then((r) => r.json()), al('./model/ekip.bin')]);
  const dizi = (T, [o, n]) => new T(buf, o, n);
  const geo = (L) => {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(dizi(Int16Array, L.P), 4, true));
    const nb = new THREE.InterleavedBuffer(dizi(Int8Array, L.N), 4); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(nb, 3, 0, true)); g.setAttribute('aEs', new THREE.InterleavedBufferAttribute(nb, 1, 3, true));
    g.setAttribute('aRenk', new THREE.BufferAttribute(dizi(Uint8Array, L.C), 4, true)); g.setAttribute('aKem', new THREE.BufferAttribute(dizi(Uint8Array, L.J), 4, false)); g.setAttribute('aAg', new THREE.BufferAttribute(dizi(Uint8Array, L.W), 4, true));
    g.setIndex(new THREE.BufferAttribute(dizi(L.i32 ? Uint32Array : Uint16Array, L.I), 1)); g.userData = { uc: L.nt, kal: 1 }; return g;
  };
  const M = {}; for (const ad in J.model) { const m = J.model[ad]; M[ad] = { ...m, geo: m.L.map(geo), klip: {} }; for (const k in m.klip || {}) M[ad].klip[k] = { ...m.klip[k], ad: k, d: dizi(Int16Array, m.klip[k].d) }; }
  return M;
}

// ---------- gölgelendirici ----------
const BAS = `
uniform highp sampler2D uKem; uniform float uZ2; attribute vec4 aKem, aAg, aRenk, iA; attribute vec4 iR1, iR2, iR3; attribute float aEs;
varying vec4 vMas; varying vec3 vYer; varying vec4 vEk; varying vec3 vKo; varying vec3 vK2; varying float vNo;
vec3 sP; vec3 sN;
void suru(vec3 p, vec3 n){ p *= 4.095875; vec4 a = vec4(0.0), b = a, c = a; int y = int(iA.x + 0.5);
  for (int i = 0; i < 4; i++) { float w = aAg[i]; if (w < 0.002) continue; int x = int(aKem[i] + 0.5) * 3; a += w * texelFetch(uKem, ivec2(x, y), 0); b += w * texelFetch(uKem, ivec2(x + 1, y), 0); c += w * texelFetch(uKem, ivec2(x + 2, y), 0); }
  vec4 q = vec4(p, 1.0); sP = vec3(dot(a, q), dot(b, q), dot(c, q)); sN = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n));
  if (aEs > 0.004) { float t = uZ2 * 9.0 + iA.w * 40.0, hz = texelFetch(uKem, ivec2(textureSize(uKem, 0).x - 1, y), 0).x; vec3 X = vec3(a.x, b.x, c.x), Y = vec3(a.y, b.y, c.y), Z = vec3(a.z, b.z, c.z);
    /* yele (z > 0,3): hızlandıkça geriye ve yukarı akar */ float ye = step(0.3, p.z) * step(1.45, p.y) * step(1.5, aRenk.a * 255.0 / 40.0) * step(aRenk.a * 255.0 / 40.0, 2.5); float e1 = aEs * hz;
    sP += ye * e1 * (Z * -0.20 + Y * (0.215 + 0.06 * sin(t * 1.55 + p.z * 9.0)) + X * (-sign(p.x) * 0.045 + 0.07 * sin(t * 1.3 + p.z * 12.0)));
    sP += (X * sin(t + p.y * 7.0 + p.z * 5.0) * 0.05 + Y * sin(t * 1.27 + p.z * 9.0) * 0.032) * aEs * (0.25 + 0.75 * hz); }
}
`;
const RENK = `{ float kod = floor(aRenk.a * 255.0 / 40.0 + 0.5); vec3 k1 = pow(iR1.rgb, vec3(2.2)), k2 = pow(iR2.rgb, vec3(2.2)), k3 = pow(iR3.rgb, vec3(2.2)); vMas = vec4(aRenk.rgb, kod); vNo = (floor(iA.x / BOL_ + 0.001) + 1.0) / 32.0; vYer = position * 4.095875; vEk = iA;
  if (kod < 0.5) vKo = pow(aRenk.rgb, vec3(2.2)); else if (kod < 1.5) { vKo = k1; vK2 = k2; } else if (kod < 2.5) vKo = k2 * aRenk.rgb * 1.25; else if (kod < 3.5) vKo = k3 * aRenk.rgb; else if (kod < 4.5) vKo = k1 * aRenk.rgb * 1.25; else vKo = pow(aRenk.rgb, vec3(2.2)); vColor.rgb = vKo; }`;
// ek: kir (toz, bacaklardan yukarı), ter (koyu, parlak lekeler), benek
const PARCA = `{ float kir = vEk.y, ter = vEk.z, h = vYer.y; vec3 c = vKo; float ben = 0.0; vParla = 0.0; vTuy = 0.0;
  if (vMas.w > 0.5 && vMas.w < 1.5) { float k = vMas.r, ao = vMas.g; float sd = abs(vEk.w), be = 0.0;
    { float h1 = fract(sd * 97.13 + 0.37); vec2 q = vYer.yz - vec2(2.03, 1.20); float t = dot(q, vec2(-0.568, 0.823)) / 0.51, d = dot(q, vec2(0.823, 0.568)); if (vYer.z > 1.15 && vYer.y > 1.5 && h1 > 0.30) { float w = h1 < 0.52 ? 0.040 * smoothstep(0.10, 0.20, t) * smoothstep(0.42, 0.27, t) : h1 < 0.76 ? (0.016 + 0.018 * smoothstep(0.35, 0.12, t)) * smoothstep(0.04, 0.12, t) * smoothstep(0.98, 0.88, t) : (0.034 + 0.016 * sin(t * 5.0)) * smoothstep(0.02, 0.14, t) * smoothstep(1.16, 0.98, t); w += 0.006 * (eh(floor(vYer.zy * 60.0)) - 0.5); be = smoothstep(w, w - 0.012, abs(vYer.x)) * smoothstep(0.0, 0.02, d) * step(0.004, w); }
      float bc = (vYer.x > 0.0 ? 1.0 : 0.0) + (vYer.z > 0.0 ? 2.0 : 0.0), h2 = fract(sd * (31.7 + bc * 17.3) + bc * 0.23); if (h < 0.62 && h2 > 0.60) { float sy = 0.13 + 0.62 * (h2 - 0.60); be = max(be, smoothstep(sy + 0.03, sy - 0.02, h + 0.02 * ef(vYer.xz * 40.0))); } } ben = vMas.b * uBenek(vYer, vEk.w); c = mix(vKo * (1.0 + ben), vK2, smoothstep(0.04, 0.92, k)); c = mix(c, h < 0.075 ? vec3(0.36, 0.27, 0.18) : vec3(0.80, 0.76, 0.70), be); float tl = ef(vYer.zy * 3.1 + vYer.x * 1.7 + vEk.w * 9.0), isl = ter * smoothstep(0.62 - 0.45 * ter, 0.9 - 0.3 * ter, tl + 0.28 * smoothstep(0.35, 0.95, vYer.z) * step(1.0, h)); c *= 1.0 - 0.42 * isl; c *= mix(0.46, 1.0, ao); vParla = (0.34 + 0.75 * isl) * (1.0 - 0.5 * k); vTuy = 1.0 - 0.5 * isl; }
  else if (vMas.w < 0.5) vParla = 0.22; else if (vMas.w > 1.5 && vMas.w < 2.5) { vParla = 0.26; vTuy = 0.8; } else if (vMas.w > 4.5) vParla = 2.6; else if (vMas.w > 2.5 && vMas.w < 3.5) vParla = 0.10;
  float tz = kir * (smoothstep(1.15, 0.05, h) * 0.75 + 0.18) * (0.55 + 0.75 * en(vYer.zy * 9.0 + vYer.x * 6.0)); c = mix(c, vec3(0.50, 0.385, 0.235), clamp(tz, 0.0, 0.82)); vParla *= 1.0 - clamp(tz * 1.2, 0.0, 1.0); diffuseColor.rgb = c; }`;
const BENEK = `float vParla; float vTuy; float uBenek(vec3 p, float s){ if (vEk.w < 0.0) return 0.0; vec2 q = vec2(p.z + p.x * 0.8, p.y - p.x * 0.35) * 9.5 + s * 31.0; vec2 i = floor(q), f = fract(q); float d = 1.0; for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) { vec2 g = vec2(float(a), float(b)), o = vec2(eh(i + g), eh(i + g + 17.0)); d = min(d, length(g + o - f)); } return 0.16 * (1.0 - smoothstep(0.18, 0.55, d)) - 0.05; }`;
const PARLA = `#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 L_ = directionalLights[0].direction, V_ = normalize(vViewPosition), H_ = normalize(L_ + V_), S_ = directionalLights[0].color; float nl = max(dot(normal, L_), 0.0), nh = max(dot(normal, H_), 0.0); float gor = clamp(dot(reflectedLight.directDiffuse, vec3(0.333)) / max(dot(diffuseColor.rgb, vec3(0.333)) * max(nl, 0.05), 0.002), 0.0, 1.4);
  /* dar parlama; tüyün geniş, kendi renginde ışıltısı; silueti ayıran kenar ışığı (gökten serin, güneşten sıcak) */
  totalEmissiveRadiance += S_ * gor * (pow(nh, 30.0) * vParla * smoothstep(0.0, 0.25, nl) * 0.06 + (diffuseColor.rgb + 0.02) * pow(nh, 6.0) * vTuy * 0.085);
  float fr = pow(1.0 - max(dot(normal, V_), 0.0), 3.0); vec3 kn = diffuseColor.rgb * 0.8 + 0.055; totalEmissiveRadiance += kn * fr * S_ * gor * 0.24 * smoothstep(0.0, 0.5, nl);
  #if NUM_HEMI_LIGHTS > 0
  float gk = 0.5 + 0.5 * dot(normal, hemisphereLights[0].direction); totalEmissiveRadiance += kn * fr * hemisphereLights[0].skyColor * 0.28 * (0.1 + 0.9 * gk);
  /* gölgede kalan koyu tüy de gökyüzünü yansıtır: siyah at tek leke gibi görünmesin */
  vec3 gr_ = mix(vec3(dot(hemisphereLights[0].skyColor, vec3(0.3, 0.59, 0.11))), hemisphereLights[0].skyColor, 0.4); totalEmissiveRadiance += gr_ * vTuy * (0.025 + 0.08 * diffuseColor.rgb) * gk * gk;
  #endif
}
#endif`;
const uZ2 = { value: 0 }; export const uFilm = { value: 0 }; // 1: film katmanı için çiziliyor; saydamlık kanalına arabanın numarası yazılır
function yama(sh, tex) { sh.uniforms.uKem = tex; sh.uniforms.uZ2 = uZ2; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + BAS); return sh; }
function malzeme(tex, ad, bol) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (sh) => { yama(sh, tex); sh.uniforms.uFilm = uFilm; isikYama(sh, { v: (s) => s.replace('#include <color_vertex>', 'vColor = vec3(1.0);\n' + RENK.replace('BOL_', bol.toFixed(1))).replace('#include <beginnormal_vertex>', 'suru(position, normal); vec3 objectNormal = sN;').replace('#include <begin_vertex>', 'vec3 transformed = sP;'), pBas: 'uniform float uFilm; varying float vNo; varying vec4 vMas; varying vec3 vYer; varying vec4 vEk; varying vec3 vKo; varying vec3 vK2;' + BENEK, p: PARCA }); sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', PARLA).replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a = mix(1.0, vNo, uFilm);'); };
  m.customProgramCacheKey = () => 'suru_' + ad; return m;
}
function derinlik(tex, ad) { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.onBeforeCompile = (sh) => { yama(sh, tex); sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', 'suru(position, vec3(0.0, 1.0, 0.0)); vec3 transformed = sP;'); }; m.customProgramCacheKey = () => 'surud_' + ad; return m; }

// ---------- bir sürü: aynı modelin bütün kopyaları ----------
export class Suru {
  constructor(scene, M, nk, kap, o = {}) {
    this.M = M; this.nk = nk; this.kap = kap; this.sat = nk * 12 + 4; /* son dörtlü: hız (saçın akışı) */ this.D = new Float32Array(this.sat * kap); this.tex = new THREE.DataTexture(this.D, nk * 3 + 1, kap, THREE.RGBAFormat, THREE.FloatType); this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter; this.tex.generateMipmaps = false; const u = { value: this.tex }, mat = malzeme(u, o.ad || 'x', o.bol || 1), dm = derinlik(u, o.ad || 'x');
    this.duz = M.geo.map((g0, i) => { const g = new THREE.InstancedBufferGeometry(); /* köşe verisi ortak, kopya verisi bu sürünün */ for (const a in g0.attributes) if (!/^i(A|R\d)$/.test(a)) g.setAttribute(a, g0.attributes[a]); g.setIndex(g0.index); const A = new Float32Array(kap * 4), R = new Uint8Array(kap * 12), ab = new THREE.InstancedBufferAttribute(A, 4), rb = new THREE.InstancedInterleavedBuffer(R, 12); ab.setUsage(THREE.DynamicDrawUsage); rb.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', ab); ['iR1', 'iR2', 'iR3'].forEach((a, k) => g.setAttribute(a, new THREE.InterleavedBufferAttribute(rb, 4, k * 4, true))); g.instanceCount = 0; const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.castShadow = i <= (o.golge ?? 2); m.receiveShadow = true; m.customDepthMaterial = dm; m.visible = false; scene.add(m); return { g, m, A, R, ab, rb, n: 0 }; });
    this.K = Array.from({ length: kap }, () => ({ gor: 0, d2: 0, kir: 0, ter: 0, s: 0, r1: [120, 80, 50], r2: [30, 24, 22], r3: [170, 40, 36] })); this.d0 = (o.d0 ?? 16) ** 2; this.d1 = (o.d1 ?? 55) ** 2; this.say = 0;
  }
  // kopya k'nın kemik satırı
  satir(k) { return k * this.sat; }
  yolla() {
    for (const d of this.duz) d.n = 0; this.say = 0; for (let k = 0; k < this.kap; k++) { const q = this.K[k]; if (!q.gor) continue; const d = this.duz[q.d2 < this.d0 ? 0 : q.d2 < this.d1 ? 1 : 2], n = d.n++; this.say++; d.A[n * 4] = k; d.A[n * 4 + 1] = q.kir; d.A[n * 4 + 2] = q.ter; d.A[n * 4 + 3] = q.s; const u = n * 12, R = d.R; R[u] = q.r1[0]; R[u + 1] = q.r1[1]; R[u + 2] = q.r1[2]; R[u + 4] = q.r2[0]; R[u + 5] = q.r2[1]; R[u + 6] = q.r2[2]; R[u + 8] = q.r3[0]; R[u + 9] = q.r3[1]; R[u + 10] = q.r3[2]; }
    for (const d of this.duz) { d.m.visible = d.n > 0; d.g.instanceCount = d.n; if (!d.n) continue; d.ab.needsUpdate = true; d.rb.needsUpdate = true; } this.tex.needsUpdate = true;
  }
  sil() { for (const d of this.duz) { d.m.removeFromParent(); d.m.material.dispose(); } this.tex.dispose(); }
}
export const zaman = (z) => { uZ2.value = z; };

// ---------- hareket karıştırıcı (at) ----------
// W: at uzayında 3×4 kemik duruşları (satır öncelikli), S: kök × W × ters bağlama
export class Pozcu {
  constructor(M) { this.M = M; const n = (this.n = M.K.length); this.u = Int16Array.from(M.K, (k) => k[1]); this.ib = new Float32Array(n * 12); for (let k = 0; k < n; k++) { const m = M.ibm; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) this.ib[k * 12 + r * 4 + c] = m[k * 16 + c * 4 + r]; } this.Q = new Float32Array(n * 4); this.P = new Float32Array(n * 3); this.W = new Float32Array(n * 12); this.ek = new Float32Array(n * 3); this.sira = Int16Array.from(M.sira); this.ad = Object.fromEntries(M.K.map((k, i) => [k[0], i])); this.ag = 0; }
  basla() { this.Q.fill(0); this.P.fill(0); this.ek.fill(0); this.ag = 0; }
  // klibi t (0–1) anında w ağırlığıyla ekle
  ekle(k, t, w) { if (w < 0.003) return; const { d, n } = k, nk = this.n, Q = this.Q, P = this.P; let f; if (k.dongu) { f = (t - Math.floor(t)) * n; } else f = Math.min(Math.max(t, 0), 1) * (n - 1); const i0 = Math.min(n - 1, Math.floor(f)), i1 = k.dongu ? (i0 + 1) % n : Math.min(n - 1, i0 + 1), u = f - i0, a = i0 * nk * 7, b = i1 * nk * 7, s = w / 32767, sp = w / 8000; this.ag += w;
    for (let j = 0; j < nk; j++) { const p = a + j * 7, q = b + j * 7, o = j * 4, e = j * 3; let x0 = d[p], y0 = d[p + 1], z0 = d[p + 2], w0 = d[p + 3], x1 = d[q], y1 = d[q + 1], z1 = d[q + 2], w1 = d[q + 3]; if (x0 * x1 + y0 * y1 + z0 * z1 + w0 * w1 < 0) { x1 = -x1; y1 = -y1; z1 = -z1; w1 = -w1; } x0 += (x1 - x0) * u; y0 += (y1 - y0) * u; z0 += (z1 - z0) * u; w0 += (w1 - w0) * u; const g = Q[o] * x0 + Q[o + 1] * y0 + Q[o + 2] * z0 + Q[o + 3] * w0 < 0 ? -s : s; Q[o] += x0 * g; Q[o + 1] += y0 * g; Q[o + 2] += z0 * g; Q[o + 3] += w0 * g; P[e] += (d[p + 4] + (d[q + 4] - d[p + 4]) * u) * sp; P[e + 1] += (d[p + 5] + (d[q + 5] - d[p + 5]) * u) * sp; P[e + 2] += (d[p + 6] + (d[q + 6] - d[p + 6]) * u) * sp; } }
  // kemiğe at uzayında ek dönme (x: baş aşağı +, y: sola +, z: sola yatma −)
  don(ad, x, y = 0, z = 0) { const o = this.ad[ad] * 3; this.ek[o] += x; this.ek[o + 1] += y; this.ek[o + 2] += z; }
  bitir() {
    const { Q, P, W, ek, u, sira } = this, g = this.ag || 1; for (let i = 0; i < sira.length; i++) { const j = sira[i], o = j * 4, e = j * 3, t = j * 12; let x = Q[o], y = Q[o + 1], z = Q[o + 2], w = Q[o + 3]; const l = 1 / (Math.sqrt(x * x + y * y + z * z + w * w) || 1); x *= l; y *= l; z *= l; w *= l; const px = P[e] / g, py = P[e + 1] / g, pz = P[e + 2] / g;
      const r0 = 1 - 2 * (y * y + z * z), r1 = 2 * (x * y - z * w), r2 = 2 * (x * z + y * w), r3 = 2 * (x * y + z * w), r4 = 1 - 2 * (x * x + z * z), r5 = 2 * (y * z - x * w), r6 = 2 * (x * z - y * w), r7 = 2 * (y * z + x * w), r8 = 1 - 2 * (x * x + y * y);
      if (u[j] < 0) { W[t] = r0; W[t + 1] = r1; W[t + 2] = r2; W[t + 3] = px; W[t + 4] = r3; W[t + 5] = r4; W[t + 6] = r5; W[t + 7] = py; W[t + 8] = r6; W[t + 9] = r7; W[t + 10] = r8; W[t + 11] = pz; }
      else { const a = u[j] * 12; for (let r = 0; r < 12; r += 4) { const A = W[a + r], B = W[a + r + 1], C = W[a + r + 2]; W[t + r] = A * r0 + B * r3 + C * r6; W[t + r + 1] = A * r1 + B * r4 + C * r7; W[t + r + 2] = A * r2 + B * r5 + C * r8; W[t + r + 3] = A * px + B * py + C * pz + W[a + r + 3]; } }
      const ex = ek[e], ey = ek[e + 1], ez = ek[e + 2]; if (ex || ey || ez) { const cx = Math.cos(ex), sx = Math.sin(ex), cy = Math.cos(ey), sy = Math.sin(ey), cz = Math.cos(ez), sz = Math.sin(ez), m0 = cy * cz, m1 = sx * sy * cz - cx * sz, m2 = cx * sy * cz + sx * sz, m3 = cy * sz, m4 = sx * sy * sz + cx * cz, m5 = cx * sy * sz - sx * cz, m6 = -sy, m7 = sx * cy, m8 = cx * cy; for (let c = 0; c < 3; c++) { const A = W[t + c], B = W[t + 4 + c], C = W[t + 8 + c]; W[t + c] = m0 * A + m1 * B + m2 * C; W[t + 4 + c] = m3 * A + m4 * B + m5 * C; W[t + 8 + c] = m6 * A + m7 * B + m8 * C; } } } }
  // R: kök 3×4 (dünya). D dizisine o konumundan yazar
  yaz(R, D, o) { const { W, ib, n } = this; for (let k = 0; k < n; k++) { const t = k * 12, h = o + t; const w = W, i = ib; const a0 = w[t] * i[t] + w[t + 1] * i[t + 4] + w[t + 2] * i[t + 8], a1 = w[t] * i[t + 1] + w[t + 1] * i[t + 5] + w[t + 2] * i[t + 9], a2 = w[t] * i[t + 2] + w[t + 1] * i[t + 6] + w[t + 2] * i[t + 10], a3 = w[t] * i[t + 3] + w[t + 1] * i[t + 7] + w[t + 2] * i[t + 11] + w[t + 3], b0 = w[t + 4] * i[t] + w[t + 5] * i[t + 4] + w[t + 6] * i[t + 8], b1 = w[t + 4] * i[t + 1] + w[t + 5] * i[t + 5] + w[t + 6] * i[t + 9], b2 = w[t + 4] * i[t + 2] + w[t + 5] * i[t + 6] + w[t + 6] * i[t + 10], b3 = w[t + 4] * i[t + 3] + w[t + 5] * i[t + 7] + w[t + 6] * i[t + 11] + w[t + 7], c0 = w[t + 8] * i[t] + w[t + 9] * i[t + 4] + w[t + 10] * i[t + 8], c1 = w[t + 8] * i[t + 1] + w[t + 9] * i[t + 5] + w[t + 10] * i[t + 9], c2 = w[t + 8] * i[t + 2] + w[t + 9] * i[t + 6] + w[t + 10] * i[t + 10], c3 = w[t + 8] * i[t + 3] + w[t + 9] * i[t + 7] + w[t + 10] * i[t + 11] + w[t + 11]; for (let r = 0; r < 12; r += 4) { const A = R[r], B = R[r + 1], C = R[r + 2]; D[h + r] = A * a0 + B * b0 + C * c0; D[h + r + 1] = A * a1 + B * b1 + C * c1; D[h + r + 2] = A * a2 + B * b2 + C * c2; D[h + r + 3] = A * a3 + B * b3 + C * c3 + R[r + 3]; } } }
}
// D dizisindeki kemik (h: ofset) ile dinlenme uzayındaki noktayı taşı
export const tasi = (D, h, x, y, z, c = [0, 0, 0]) => { c[0] = D[h] * x + D[h + 1] * y + D[h + 2] * z + D[h + 3]; c[1] = D[h + 4] * x + D[h + 5] * y + D[h + 6] * z + D[h + 7]; c[2] = D[h + 8] * x + D[h + 9] * y + D[h + 10] * z + D[h + 11]; return c; };
// 3×4 matris yardımcıları (satır öncelikli)
export const kur34 = (o, x, y, z, yaw, pit = 0, rol = 0, s = 1) => { const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pit), sx = Math.sin(pit), cz = Math.cos(rol), sz = Math.sin(rol); // Ry · Rx · Rz
  o[0] = (cy * cz + sy * sx * sz) * s; o[1] = (-cy * sz + sy * sx * cz) * s; o[2] = sy * cx * s; o[3] = x; o[4] = cx * sz * s; o[5] = cx * cz * s; o[6] = -sx * s; o[7] = y; o[8] = (-sy * cz + cy * sx * sz) * s; o[9] = (sy * sz + cy * sx * cz) * s; o[10] = cy * cx * s; o[11] = z; return o; };
export const carp34 = (o, a, b) => { for (let r = 0; r < 12; r += 4) { const x = a[r], y = a[r + 1], z = a[r + 2], w = a[r + 3]; o[r] = x * b[0] + y * b[4] + z * b[8]; o[r + 1] = x * b[1] + y * b[5] + z * b[9]; o[r + 2] = x * b[2] + y * b[6] + z * b[10]; o[r + 3] = x * b[3] + y * b[7] + z * b[11] + w; } return o; };
