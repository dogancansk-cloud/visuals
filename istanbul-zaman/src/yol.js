// Yollar: Bizans sokaklarından çevre yollarına bütün yol ağı ve raylar. Yollar ayrı bir ağ (geometri) değildir; araziye BOYANIR: böylece yamaca tam oturur, titremez, kavşaklar kendiliğinden birleşir.
// 1) data/yol.binz: her yolun köşeleri; her köşede yapıldığı yıl (b), kalktığı yıl (g); taş ve asfalt kaplandığı yıl.
// 2) Yollar her gerektiğinde (kamera yer değiştirince, yıl oynayınca) yukarıdan bakan dört iç içe pencereye çizilir: "bu nokta en yakın yolun kenarına kaç metre" (işaretli uzaklık).
//    Renk değil uzaklık saklandığı için az pikselle bile kenarlar keskin kalır; aynı yere düşen yollar MAX ile birleşir, sıralama ve kavşak derdi olmaz.
// 3) Arazinin gölgelendiricisi (gorunum.js: arazi) bu pencerelerden okuyup toprak, taş, asfalt, kaldırım, şerit çizgisi ve rayı boyar.
// Yıl çubuğu oynarken yol, yapıldığı yıla göre baştan sona uzar; ucundaki kor çizgi (ısı) yangındaki gibi ilerler ve soğur (yılların ilerleyişi: gecis.js, uP dokusu).
const PENC = 4;                                                                    // pencere sayısı (sonuncusu bütün harita)

// ---- arazi gölgelendiricisine eklenen kısım ----
export const YOL_BAS = `
uniform sampler2D uY0; uniform sampler2D uY1; uniform sampler2D uY2; uniform sampler2D uY3; uniform sampler2D uY4; uniform sampler2D uY5; uniform sampler2D uY6; uniform sampler2D uY7;
uniform vec4 uYk[4]; uniform vec4 uYr; uniform float uYv; uniform float uYyil; vec3 yolIsi = vec3(0.0);
void yolP(int i, vec2 p, out vec4 a, out vec4 b){ vec2 q = (p - uYk[i].xy) * uYk[i].z + 0.5;
  if (i == 0) { a = textureLod(uY0, q, 0.0); b = textureLod(uY1, q, 0.0); } else if (i == 1) { a = textureLod(uY2, q, 0.0); b = textureLod(uY3, q, 0.0); }
  else if (i == 2) { a = textureLod(uY4, q, 0.0); b = textureLod(uY5, q, 0.0); } else { a = textureLod(uY6, q, 0.0); b = textureLod(uY7, q, 0.0); }
  float R = 2.0 * uYk[i].w; a.rgb = (0.5 - a.rgb) * R; b.rgb = (0.5 - b.rgb) * R; b.rb /= uYr[i]; }
void yolOku(vec2 p, out vec4 a, out vec4 b){                                       // noktayı içine alan en ayrıntılı pencere; kenarda bir sonrakine yumuşak geçer
  float k = 0.0; int s = 3; for (int i = 0; i < 3; i++) { vec2 q = abs((p - uYk[i].xy) * uYk[i].z); float m = max(q.x, q.y); if (m < 0.49) { s = i; k = smoothstep(0.4, 0.485, m); break; } }
  yolP(s, p, a, b); if (k > 0.0) { vec4 a2, b2; yolP(s + 1, p, a2, b2); a = mix(a, a2, k); b = mix(b, b2, k); } }
float yolC(float d, float w){ return 1.0 - smoothstep(-w, w, d); }
`;
// p: dünya xz, px: pikselin yerdeki boyu (m), kara: 0 su … 1 kara, n1 n2 ince: arazinin gürültüleri
export const YOL_RENK = (PHONE) => `if (uYv > 0.5) { vec4 a, b; yolOku(p, a, b); float w = clamp(px * 0.62, 0.035, 40.0), yk1 = 1.0 - smoothstep(0.12, 0.9, px), pr = (n2 - 0.5) * 1.5 * (1.0 - smoothstep(0.8, 5.0, px)), yeni = smoothstep(1925.0, 1975.0, uYyil);
  float ek = clamp(px * 0.32 - 0.6, 0.0, 9.0), sok = min(1.0, 6.5 / max(px, 6.5)), ink = min(1.0, 5.0 / max(px, 5.0));
  float kT = yolC(a.r + pr, w + 0.25 * step(px, 3.0)) * sok, kS = yolC(b.g + pr * 0.3, w) * sok, kA = yolC(a.g, w) * sok, kM = yolC(a.b - ek, w), kald = (1.0 - smoothstep(1.9 - w, 1.9 + w, a.b)) * (1.0 - smoothstep(2.0, 5.0, px));
  vec3 zc = diffuseColor.rgb;
  vec3 cT = vec3(0.365, 0.262, 0.145) * (0.8 + 0.4 * n2), cS = mix(vec3(0.315, 0.285, 0.235), vec3(0.53, 0.475, 0.385), yeni) * (0.86 + 0.28 * n2), cA = vec3(0.205, 0.208, 0.222) * (0.9 + 0.2 * n2), cM = vec3(0.118, 0.125, 0.145) * (0.92 + 0.16 * n1);
  ${PHONE ? '' : `if (yk1 > 0.0) { vec2 tq = vec2(p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6) * 2.6; float tr = floor(tq.y), tx = tq.x * 0.8 + 0.5 * mod(tr, 2.0), th = eh(vec2(floor(tx), tr)), td = min(min(fract(tx), 1.0 - fract(tx)) / 0.8, min(fract(tq.y), 1.0 - fract(tq.y))); cS *= mix(1.0, (0.8 + 0.34 * th) * (0.62 + 0.38 * smoothstep(0.0, 0.16, td)), yk1 * (1.0 - smoothstep(0.03, 0.16, px) * 0.75)); cT *= mix(1.0, 0.78 + 0.44 * ince, yk1); cA *= mix(1.0, 0.93 + 0.14 * ince, yk1); cM *= mix(1.0, 0.95 + 0.1 * ince, yk1); }`}
  float kaplama = max(kA, kM * step(0.01, kA));
  zc = mix(zc, cT, kT * 0.9); zc = mix(zc, cS, kS * 0.94);
  zc = mix(zc, vec3(0.5, 0.47, 0.41) * (0.9 + 0.2 * n2), kald * 0.62 * yeni * step(a.g, 2.2));                                             // kaldırım
  vec3 cY = mix(cA, cM, kM); zc = mix(zc, cY, kA * 0.96); zc = mix(zc, mix(cS, cM, step(a.g, a.b + 0.6)), kM * (1.0 - max(kA, kS)) * smoothstep(3.0, 8.0, px) * 0.9);     // uzaktan ana yollar bir tık kalın
  if (px < 0.55) { float bz = 1.0 - smoothstep(-w * 0.4, 0.05 + w * 0.5, (0.5 - b.a) * 1.0); zc = mix(zc, vec3(0.82), bz * step(0.004, b.a) * (1.0 - smoothstep(0.25, 0.55, px)) * 0.85); }
  float rb = b.r, tb = b.b;                                                       // ray ekseni: balast, iki çelik ray
  if (rb < 2.6 + w) { float bal = 1.0 - smoothstep(1.75 - w, 1.85 + w, rb); zc = mix(zc, vec3(0.2, 0.175, 0.155) * (0.8 + 0.4 * ince), bal * min(1.0, 5.0 / max(px, 5.0))); float ry = 1.0 - smoothstep(0.03, 0.05 + w, abs(rb - 0.74)); zc = mix(zc, vec3(0.5, 0.47, 0.45), ry * min(1.0, 0.14 / max(px, 0.14)) ); }
  if (tb < 1.8 + w) { float ry = 1.0 - smoothstep(0.02, 0.045 + w, abs(tb - 0.72)); zc = mix(zc, vec3(0.07, 0.07, 0.078), max(ry * min(1.0, 0.3 / max(px, 0.3)), (1.0 - smoothstep(0.9, 1.0 + w, tb)) * 0.42 * smoothstep(0.3, 1.2, px) * min(1.0, 3.0 / max(px, 3.0)))); }
  float isi = a.a * kara; if (isi > 0.003) { isi *= 0.62 + 0.62 * n2; zc = mix(zc, vec3(0.2, 0.026, 0.005), min(1.0, isi * 0.95)); yolIsi = mix(vec3(0.62, 0.05, 0.004), vec3(1.0, 0.29, 0.03), min(1.0, isi)) * isi * 1.2; }
  diffuseColor.rgb = mix(diffuseColor.rgb, zc, kara); }`;

// ---- yolları pencereye çizen gölgelendirici ----
const YIL_GL = `uniform highp sampler2D uP; uniform float uYil; uniform float uDur;
  float zP(float y){ int i = int(clamp(y, -6501.0, 2027.0) + 6501.5); return texelFetch(uP, ivec2(i & 127, i >> 7), 0).r; }
  float zF(float y){ float f = floor(y); return mix(zP(f), zP(f + 1.0), y - f); }`;
const TEPE = `precision highp float; precision highp int; in vec2 position; in vec4 aP; in vec4 aY; in vec4 aK; uniform vec4 uC; uniform float uR; uniform float uAlt; uniform vec4 uKut; ${YIL_GL}
  out vec2 vP; flat out vec4 vA; flat out vec4 vY; flat out vec4 vG; flat out vec4 vH; flat out vec4 vZ; flat out vec4 vK;
  void main(){ vec2 a = uKut.xy + aP.xy * 0.25, b = uKut.xy + aP.zw * 0.25; vA = vec4(a, b); vY = aY / 16.0 - 700.0; float ht = aK.z, tur = floor(ht / 256.0), hw = (ht - tur * 256.0) * 0.1, r1 = floor(aK.w / 256.0), r0 = aK.w - r1 * 256.0;
    vH = vec4(hw, tur, floor(r0 * 0.5) / 127.0, floor(r1 * 0.5) / 127.0); vG = vec4(aK.xy / 16.0 - 700.0, mod(r0, 2.0), mod(r1, 2.0)); float ilk = min(vY.x, vY.y), sonu = max(vY.z, vY.w);
    bool var_ = uDur > 0.5 ? (ilk < uYil + 0.92 && sonu > uYil) : (zF(ilk) > 0.0 && zP(floor(sonu)) < 1.0); vZ = vK = vec4(0.0); if (!var_ || tur < uAlt) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    if (uDur < 0.5) { vZ = vec4(zF(vY.x), zF(vY.y), zP(floor(vY.x)), zP(floor(vY.y))); vK = vec4(zF(vY.z), zF(vY.w), zF(vG.x), zF(vG.y)); }                  // yılların ilerleyişi burada okunur, piksel başına değil
    vec2 d = b - a; float L = max(length(d), 1e-3); d /= L; float e = hw + uR; vec2 p = mix(a, b, position.x) + d * (position.x * 2.0 - 1.0) * e + vec2(-d.y, d.x) * position.y * e; vP = p; gl_Position = vec4((p - uC.xy) * uC.z * 2.0, 0.0, 1.0); }`;
const PARCA = `precision highp float; precision highp int; in vec2 vP; flat in vec4 vA; flat in vec4 vY; flat in vec4 vG; flat in vec4 vH; flat in vec4 vZ; flat in vec4 vK; uniform float uR; uniform float uRay; uniform float uBoyut; uniform float uYil; uniform float uDur;
  layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
  float kod(float d){ return clamp(0.5 - d / (2.0 * uR), 0.0, 1.0); }
  float yay(float y, float z, float r){ return uDur > 0.5 ? step(y, uYil) : smoothstep(0.05, 0.45, z * 1.7 - r * 0.7); }
  void main(){ vec2 a = vA.xy, ab = vA.zw - a; float L2 = max(dot(ab, ab), 1e-4), tr = dot(vP - a, ab) / L2, t = clamp(tr, 0.0, 1.0), D = length(vP - a - ab * t), tur = vH.y, hw = vH.x; if (D > hw + uR) discard;
    float yb = mix(vY.x, vY.y, t), yg = mix(vY.z, vY.w, t), r = mix(vH.z, vH.w, t), var_, isi = 0.0;
    if (uDur > 0.5) var_ = yb < uYil + 0.92 && yg > uYil ? 1.0 : 0.0;
    else { float s = mix(vZ.x, vZ.y, t) * 2.6 - r * 1.6; var_ = smoothstep(0.02, 0.3, s) * (1.0 - smoothstep(0.1, 0.8, mix(vK.x, vK.y, t))); float p0 = mix(vZ.z, vZ.w, t) * 2.6 - r * 1.6; isi = smoothstep(0.0, 0.12, s) * (1.0 - smoothstep(0.25, 1.0, min(p0, s))) * (tur > 2.5 ? 1.0 : tur > 1.5 ? 0.9 : tur > 0.5 ? 0.78 : 0.4); }
    if (var_ < 0.02) discard; float h = hw * (0.25 + 0.75 * var_), d = D - h; o0 = vec4(0.0); o1 = vec4(0.0);
    if (tur > 5.5) { o1.b = kod(D * uRay); o0.a = isi * (1.0 - smoothstep(0.0, uBoyut * 2.0 + 2.5, D)); return; }
    if (tur > 4.5) { o1.r = kod(D * uRay); o0.a = isi * (1.0 - smoothstep(0.0, uBoyut * 2.0 + 3.5, D)); return; }
    float rr = fract(sin(dot(floor(a * 0.2), vec2(12.9898, 78.233))) * 43758.5453), tas = yay(vG.x, vK.z, rr), asf = yay(vG.y, vK.w, rr);
    if (tas < 0.98 && asf < 0.98) o0.r = kod(d); if (tas > 0.02 && asf < 0.98) o1.g = kod(D - h * tas); if (asf > 0.02) { o0.g = kod(D - h * asf); if (tur > 2.5) o0.b = kod(D - h * asf); } else if (tur > 2.5) o0.b = kod(d);
    o0.a = isi * (1.0 - smoothstep(-0.4, uBoyut * 1.6 + 2.2, d));
    if (uBoyut < 0.45 && asf > 0.5 && tur > 1.5) {                                // şerit çizgileri: ortada kesikli, otoyolda kenarda sürekli; kavşakta kesilir
      float L = sqrt(L2), al = dot(vP, ab) / L, kv = min(vG.z > 0.5 ? D + t * L : 99.0, vG.w > 0.5 ? D + (1.0 - t) * L : 99.0), kes = abs(fract(al / 9.0) - 0.5) * 9.0 - 1.6, m = tur > 1.5 && hw < 7.4 ? max(D - 0.07, kes) : max(abs(D - hw * 0.34) - 0.07, kes); if (tur > 3.5) m = min(m, abs(D - hw + 0.45) - 0.07); if (kv < 11.0 || tr < 0.0 || tr > 1.0) m = 9.0; o1.a = clamp(0.5 - m, 0.0, 1.0); } }`;

export function yolKur({ THREE, renderer, camera, ZU, oran, al, PHONE, X0, Z0, X1, Z1, S, url, zemin, isaret, ort }) {
  const N = PHONE ? [1024, 1024, 1024, 1536] : [1536, 1536, 1536, 2048], GEN = Math.max(X1 - X0, Z1 - Z0) + 40, bos = new THREE.DataTexture(new Uint8Array(4), 1, 1); bos.needsUpdate = true;
  const Uy = { uYv: { value: 0 }, uYyil: ZU.uYil, uYr: { value: new THREE.Vector4(1, 1, 1, 1) }, uYk: { value: Array.from({ length: PENC }, () => new THREE.Vector4(0, 0, 1, 1)) } }; for (let i = 0; i < 2 * PENC; i++) Uy['uY' + i] = { value: bos };
  const sahne = new THREE.Scene(), kam = new THREE.Camera(), uni = { ...ZU, uC: { value: new THREE.Vector4() }, uR: { value: 6 }, uRay: { value: 1 }, uAlt: { value: 0 }, uBoyut: { value: 1 }, uKut: { value: new THREE.Vector4(X0, Z0, 0, 0) } };
  const mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: TEPE, fragmentShader: PARCA, uniforms: uni, depthTest: false, depthWrite: false, transparent: true, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
  const P = N.map((n, i) => ({ n, i, cx: 0, cz: 0, T: 0, kirli: true, bekle: false, rt: null })), OB = [];                                                       // OB: 1500 parçalık öbekler {mesh, kutu, ilk yıl, son yıl}
  let hazir = false, sonKare = 0;
  async function yukle() {
    const buf = await al(url), dv = new DataView(buf), nk = dv.getUint32(0, true), nn = dv.getUint32(4, true), B = new Uint8Array(buf); let o = 8 + 3 * nk; const np = B.subarray(8, 8 + nk), tur = B.subarray(8 + nk, 8 + 2 * nk), hw = B.subarray(8 + 2 * nk, 8 + 3 * nk); o += nk;
    const coz = (n) => { const a = new Uint16Array(n); let v = 0; for (let i = 0; i < n; i++) { v = (v + B[o + i] + (B[o + n + i] << 8)) & 65535; a[i] = v; } o += 2 * n; return a; }, kap = coz(nk), asf = coz(nk), x = coz(nn), z = coz(nn), b = coz(nn), g = coz(nn), r = B.subarray(o, o + nn), m = nn - nk, A = new Uint16Array(m * 12);
    let q = 0; for (let k = 0, i = 0; k < nk; k++) { for (let e = i + np[k] - 1; i < e; i++, q += 12) { A[q] = x[i]; A[q + 1] = z[i]; A[q + 2] = x[i + 1]; A[q + 3] = z[i + 1]; A[q + 4] = b[i]; A[q + 5] = b[i + 1]; A[q + 6] = g[i]; A[q + 7] = g[i + 1]; A[q + 8] = kap[k]; A[q + 9] = asf[k]; A[q + 10] = hw[k] + 256 * tur[k]; A[q + 11] = r[i] + 256 * r[i + 1]; } i++; }
    const ib = new THREE.InstancedInterleavedBuffer(A, 12), kos = new THREE.BufferAttribute(new Float32Array([0, -1, 1, -1, 1, 1, 0, 1]), 2), idx = new THREE.BufferAttribute(new Uint16Array([0, 1, 2, 0, 2, 3]), 1), OBEK = 1500, kure = new THREE.Sphere(new THREE.Vector3(), 1);
    for (let s = 0; s < m; s += OBEK) { const n = Math.min(OBEK, m - s), ge = new THREE.InstancedBufferGeometry(); ge.setAttribute('position', kos); ge.setIndex(idx); ge.setAttribute('aP', new THREE.InterleavedBufferAttribute(ib, 4, s * 12)); ge.setAttribute('aY', new THREE.InterleavedBufferAttribute(ib, 4, s * 12 + 4)); ge.setAttribute('aK', new THREE.InterleavedBufferAttribute(ib, 4, s * 12 + 8)); ge.instanceCount = n; ge.boundingSphere = kure;
      let x0 = 65535, x1 = 0, z0 = 65535, z1 = 0, y0 = 65535, y1 = 0; for (let j = s * 12; j < (s + n) * 12; j += 12) { x0 = Math.min(x0, A[j], A[j + 2]); x1 = Math.max(x1, A[j], A[j + 2]); z0 = Math.min(z0, A[j + 1], A[j + 3]); z1 = Math.max(z1, A[j + 1], A[j + 3]); y0 = Math.min(y0, A[j + 4], A[j + 5]); y1 = Math.max(y1, A[j + 6], A[j + 7]); }
      const me = new THREE.Mesh(ge, mat); me.frustumCulled = false; me.matrixAutoUpdate = false; sahne.add(me); OB.push({ me, k: [X0 + x0 / 4 - 30, Z0 + z0 / 4 - 30, X0 + x1 / 4 + 30, Z0 + z1 / 4 + 30], y0: y0 / 16 - 700, y1: y1 / 16 - 700 }); }
    for (const p of P) { p.rt = new THREE.WebGLRenderTarget(p.n, p.n, { count: 2, format: THREE.RGBAFormat, type: THREE.UnsignedByteType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false, generateMipmaps: false }); for (const t of p.rt.textures) t.colorSpace = THREE.NoColorSpace; Uy['uY' + 2 * p.i].value = p.rt.textures[0]; Uy['uY' + (2 * p.i + 1)].value = p.rt.textures[1]; }
    Object.assign(P[PENC - 1], { cx: (X0 + X1) / 2, cz: (Z0 + Z1) / 2, T: GEN / N[PENC - 1] }); hazir = true; Uy.uYv.value = 1; isaret(); }

  // ---- pencerelerin yeri: ekranın altındaki zeminden ufka doğru ----
  const v3 = new THREE.Vector3(); const yerde = (nx, ny, h) => { v3.set(nx, ny, 0.5).unproject(camera).sub(camera.position).normalize(); if (v3.y > -0.02) return null; const t = (h - camera.position.y) / v3.y; return [camera.position.x + v3.x * t, camera.position.z + v3.z * t, t]; };
  function yerlestir() {
    const h = Math.min(zemin(), camera.position.y - 0.5), alt = yerde(0, -1, h), c = camera.position; if (!alt) return; camera.getWorldDirection(v3); let fx = v3.x, fz = v3.z; const ust = yerde(0, -0.2, h); if (ust) { fx = ust[0] - alt[0]; fz = ust[1] - alt[1]; } const l = Math.hypot(fx, fz) || 1; fx /= l; fz /= l;
    const ayak = (alt[2] * 2 * Math.tan((camera.fov * Math.PI) / 360)) / renderer.domElement.height, TA = P[PENC - 1].T, kade = (T) => Math.pow(2, Math.round(Math.log2(T) * 3) / 3), T0 = kade(Math.min(TA / 1.8, Math.max(PHONE ? 0.11 : 0.075, ayak * 1.05))), oran = Math.pow(TA / T0, 1 / (PENC - 1));
    for (let i = 0; i < PENC - 1; i++) { const p = P[i], T = T0 * Math.pow(oran, i), G_ = T * p.n, cx = alt[0] + fx * G_ * 0.4, cz = alt[1] + fz * G_ * 0.4; if (Math.abs(T / (p.T || 1e9) - 1) > 0.01 || Math.hypot(cx - p.cx, cz - p.cz) > G_ * 0.07) { p.T = T; const a = T * 8; p.cx = Math.round(cx / a) * a; p.cz = Math.round(cz / a) * a; p.kirli = true; } } }
  const eskiRenk = new THREE.Color();
  function ciz(p) {
    const G_ = p.T * p.n, R = Math.max(6, p.T * 3.2), y = Math.floor(S.yil), dur = ZU.uDur.value > 0.5; uni.uC.value.set(p.cx, p.cz, 1 / G_, 0); uni.uR.value = R; uni.uBoyut.value = p.T; const ray = p.T < 0.35 ? 2.2 : 1; uni.uRay.value = ray; Uy.uYr.value.setComponent(p.i, ray); uni.uAlt.value = p.T > 2.6 ? 0.5 : 0; Uy.uYk.value[p.i].set(p.cx, p.cz, 1 / G_, R);
    const h = G_ / 2 + R; for (const o of OB) o.me.visible = o.k[0] < p.cx + h && o.k[2] > p.cx - h && o.k[1] < p.cz + h && o.k[3] > p.cz - h && (dur ? o.y0 < y + 1 && o.y1 > y : oran(Math.floor(o.y0)) > 0 && oran(Math.floor(o.y1)) < 1);
    renderer.setRenderTarget(p.rt); renderer.render(sahne, kam); p.kirli = p.bekle = false; }
  // her kareden önce: gereken pencereler yeniden çizilir. akis: yıl oynuyor; hızlı aygıtta en geniş pencere iki karede bir, telefonda ve yavaş aygıtta pencereler sırayla çizilir (kare başına yük azalsın)
  const HIZLI = [[0, 1, 2], [0, 1, 2, 3]], SIRALI = [[0, 1], [2], [0, 1], [3]], HEPSI = [0, 1, 2, 3];
  let sonYil = null, sonDur = 1;
  function hazirla(akis) {
    if (!hazir) return; sonKare++; yerlestir(); const dur = ZU.uDur.value, sira = PHONE || ort() > 24 ? SIRALI : HIZLI; if (S.yil !== sonYil || dur !== sonDur || dur < 0.5) { for (const p of P) p.bekle = true; sonYil = S.yil; sonDur = dur; }
    for (const i of akis ? sira[sonKare % sira.length] : HEPSI) if (P[i].bekle) P[i].kirli = true; if (P.some((p) => p.bekle && !p.kirli)) isaret();
    if (!P.some((p) => p.kirli)) return; const eski = renderer.getRenderTarget(), al_ = renderer.getClearAlpha(); renderer.getClearColor(eskiRenk); renderer.setClearColor(0x000000, 0);
    for (const p of P) if (p.kirli) ciz(p); renderer.setRenderTarget(eski); renderer.setClearColor(eskiRenk, al_); }
  return { Uy, yukle, hazirla, P, OB, get hazir() { return hazir; } };
}
