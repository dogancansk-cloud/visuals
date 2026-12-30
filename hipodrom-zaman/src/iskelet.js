// İskeletli kalabalık motoru: insan, at, araba… hepsi örneklenmiş (instanced) ağlardır; hareketleri işlemcide değil ekran kartında canlanır.
// 1) Her iskeletin bütün klipleri (yürü, koş, tezahürat…) açılışta kare kare hesaplanıp kemik dokusuna yazılır (satır = kare, kemik başına 3 texel = 3×4 matris).
// 2) Oyuncu: ya anahtar kareleri (K: zaman, yer, yön, klip) ya da kendi hareket işlevi (fn) olan bir figür. Durumu yalnız sahne zamanına bağlıdır: ileri, geri, baştan aynı oynar.
// 3) Uzaklığa göre üç ayrıntı düzeyi; görünmeyenler çizilmez.
import * as THREE from 'three';
import { TAU, PI, clamp, aciFark, yum, hash } from './ortak.js?v=3';

// ---------- gövde yontma: üçgen, normal, renk, kemik ----------
export class Yont {
  constructor() { this.p = []; this.n = []; this.c = []; this.k = []; }
  kose(p, n, r, k) { this.p.push(p[0], p[1], p[2]); const l = Math.hypot(n[0], n[1], n[2]) || 1; this.n.push(n[0] / l, n[1] / l, n[2] / l); this.c.push(r[0], r[1], r[2], (r[3] || 0) * 40); this.k.push(k); }
  uc(a, b, c, na, nb, nc, r, k) { const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2], nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2; if (nx * nx + ny * ny + nz * nz < 1e-14) return; if (nx * (na[0] + nb[0] + nc[0]) + ny * (na[1] + nb[1] + nc[1]) + nz * (na[2] + nb[2] + nc[2]) < 0) { [b, c] = [c, b]; [nb, nc] = [nc, nb]; } this.kose(a, na, r, k); this.kose(b, nb, r, k); this.kose(c, nc, r, k); }
  dort(a, b, c, d, na, nb, nc, nd, r, k) { this.uc(a, b, c, na, nb, nc, r, k); this.uc(a, c, d, na, nc, nd, r, k); }
  duz(a, b, c, d, n, r, k) { this.dort(a, b, c, d, n, n, n, n, r, k); }
  // döndürme yüzeyi: P = [[r, y, renk?, kemik?, dz?]…] alttan üste; sx / sz: elips; a0–a1: dilim
  torna(P, seg, r, k, o = {}) {
    const { sx = 1, sz = 1, cx = 0, cz = 0, a0 = 0, a1 = TAU, ters = 1 } = o;
    for (let j = 0; j + 1 < P.length; j++) { const A = P[j], B = P[j + 1], dy = B[1] - A[1], dr = B[0] - A[0], rr = A[2] || r, ka = A[3] ?? k, kb = B[3] ?? k, d0 = A[4] || 0, d1 = B[4] || 0;
      const prev = P[j - 1], next = P[j + 2], nA = prev && !A[5] ? [dy + A[1] - prev[1], -(dr + A[0] - prev[0])] : [dy, -dr], nB = next && !B[5] ? [dy + next[1] - B[1], -(dr + next[0] - B[0])] : [dy, -dr];
      for (let i = 0; i < seg; i++) { const a = a0 + ((a1 - a0) * i) / seg, b = a0 + ((a1 - a0) * (i + 1)) / seg, ca = Math.sin(a), sa = Math.cos(a), cb = Math.sin(b), sb = Math.cos(b);
        const v = (R, c, s, y, dz) => [cx + R * c * sx, y, cz + dz + R * s * sz], nn = (q, c, s) => [(q[0] * c) / sx * ters, q[1] * ters, (q[0] * s) / sz * ters];
        const p0 = v(A[0], ca, sa, A[1], d0), p1 = v(A[0], cb, sb, A[1], d0), p2 = v(B[0], cb, sb, B[1], d1), p3 = v(B[0], ca, sa, B[1], d1), n0 = nn(nA, ca, sa), n1 = nn(nA, cb, sb), n2 = nn(nB, cb, sb), n3 = nn(nB, ca, sa);
        const f = (x, y, z, nx, ny, nz, kx, ky, kz) => { const e1 = [y[0] - x[0], y[1] - x[1], y[2] - x[2]], e2 = [z[0] - x[0], z[1] - x[1], z[2] - x[2]], m = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; if (m[0] * m[0] + m[1] * m[1] + m[2] * m[2] < 1e-14) return; const t = m[0] * (nx[0] + ny[0] + nz[0]) + m[1] * (nx[1] + ny[1] + nz[1]) + m[2] * (nx[2] + ny[2] + nz[2]); if (t < 0) { [y, z] = [z, y]; [ny, nz] = [nz, ny]; [ky, kz] = [kz, ky]; } this.kose(x, nx, rr, kx); this.kose(y, ny, rr, ky); this.kose(z, nz, rr, kz); };
        f(p0, p1, p2, n0, n1, n2, ka, ka, kb); f(p0, p2, p3, n0, n2, n3, ka, kb, kb); } }
  }
  // iki nokta arası incelen boru
  boru(a, b, r0, r1, seg, r, k, o = {}) { const { kapA = 0, kapB = 0, yas = 1, k2 = k } = o, d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1, w = d.map((q) => q / L), u0 = Math.abs(w[1]) < 0.9 ? [0, 1, 0] : [0, 0, 1], u = [w[1] * u0[2] - w[2] * u0[1], w[2] * u0[0] - w[0] * u0[2], w[0] * u0[1] - w[1] * u0[0]], lu = Math.hypot(...u); u.forEach((q, i) => (u[i] = q / lu)); const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]];
    for (let i = 0; i < seg; i++) { const A = (TAU * i) / seg, B = (TAU * (i + 1)) / seg, n = (t) => [0, 1, 2].map((q) => u[q] * Math.cos(t) + v[q] * Math.sin(t) * yas), pt = (c, R, t) => { const m = [0, 1, 2].map((q) => u[q] * Math.cos(t) + v[q] * Math.sin(t) * yas); return [c[0] + m[0] * R, c[1] + m[1] * R, c[2] + m[2] * R]; }, nA = n(A), nB = n(B), p0 = pt(a, r0, A), p1 = pt(a, r0, B), p2 = pt(b, r1, B), p3 = pt(b, r1, A);
      this.kose3(p0, p1, p2, nA, nB, nB, r, k, k, k2); this.kose3(p0, p2, p3, nA, nB, nA, r, k, k2, k2); if (kapA) this.kose3(a, p0, p1, w.map((q) => -q), w.map((q) => -q), w.map((q) => -q), r, k, k, k); if (kapB) this.kose3(b, p3, p2, w, w, w, r, k2, k2, k2); } }
  kose3(x, y, z, nx, ny, nz, r, kx, ky, kz) { const e1 = [y[0] - x[0], y[1] - x[1], y[2] - x[2]], e2 = [z[0] - x[0], z[1] - x[1], z[2] - x[2]], m = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; if (m[0] * m[0] + m[1] * m[1] + m[2] * m[2] < 1e-15) return; if (m[0] * (nx[0] + ny[0] + nz[0]) + m[1] * (nx[1] + ny[1] + nz[1]) + m[2] * (nx[2] + ny[2] + nz[2]) < 0) { [y, z] = [z, y]; [ny, nz] = [nz, ny]; [ky, kz] = [kz, ky]; } this.kose(x, nx, r, kx); this.kose(y, ny, r, ky); this.kose(z, nz, r, kz); }
  kure(c, rx, ry, rz, seg, hal, r, k, o = {}) { const { y0 = -1, y1 = 1, a0 = 0, a1 = TAU } = o; for (let j = 0; j < hal; j++) { const A = Math.asin(clamp(y0 + 0, -1, 1)), B = Math.asin(clamp(y1, -1, 1)), t0 = A + ((B - A) * j) / hal, t1 = A + ((B - A) * (j + 1)) / hal; for (let i = 0; i < seg; i++) { const a = a0 + ((a1 - a0) * i) / seg, b = a0 + ((a1 - a0) * (i + 1)) / seg, q = (t, f) => { const n = [Math.cos(t) * Math.sin(f), Math.sin(t), Math.cos(t) * Math.cos(f)]; return [[c[0] + n[0] * rx, c[1] + n[1] * ry, c[2] + n[2] * rz], [n[0] / rx, n[1] / ry, n[2] / rz]]; }, [p0, n0] = q(t0, a), [p1, n1] = q(t0, b), [p2, n2] = q(t1, b), [p3, n3] = q(t1, a); this.kose3(p0, p1, p2, n0, n1, n2, r, k, k, k); this.kose3(p0, p2, p3, n0, n2, n3, r, k, k, k); } } }
  kutu(x0, x1, y0, y1, z0, z1, r, k) { const f = (a, b, c, d, n) => this.duz(a, b, c, d, n, r, k); f([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1]); f([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]); f([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0]); f([x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [1, 0, 0]); f([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0]); f([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0]); }
  // iki yüzü de görünen ince levha (kumaş, kanat, yaprak)
  levha(a, b, c, d, r, k, r2 = r) { const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]], m = n.map((q) => -q); this.duz(a, b, c, d, n, r, k); this.duz(a, b, c, d, m, r2, k); }
  geo() { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('aRenk', new THREE.Uint8BufferAttribute(this.c.map((v) => clamp(Math.round(v), 0, 255)), 4, true)); g.setAttribute('aKem', new THREE.Float32BufferAttribute(this.k, 1)); g.userData.uc = this.p.length / 9; return g; }
}

// ---------- iskelet: kemik ağacı + klipler → doku ----------
const M4 = THREE.Matrix4, _a = new M4(), _b = new M4();
export const T3 = (x, y, z) => new M4().makeTranslation(x, y, z), RX = (a) => new M4().makeRotationX(a), RY = (a) => new M4().makeRotationY(a), RZ = (a) => new M4().makeRotationZ(a), S3 = (x, y, z) => new M4().makeScale(x, y, z);
export const carp = (...L) => { const m = L[0].clone(); for (let i = 1; i < L.length; i++) m.multiply(L[i]); return m; };
export const etrafinda = (p, R) => carp(T3(p[0], p[1], p[2]), R, T3(-p[0], -p[1], -p[2]));
export class Iskelet {
  constructor(kemikSayisi, fk) { this.nk = kemikSayisi; this.fk = fk; this.satir = []; this.klip = {}; this.liste = []; }
  // klip: f(t: 0–1) → poz nesnesi; n kare, sure sn; tek: bir kez oynar ve son karede kalır; adim: bir çevrimde alınan yol (m) → hız eşlemesi
  ekle(ad, n, sure, f, o = {}) { const k = { ad, id: this.liste.length, satir: this.satir.length, n, fps: o.tek ? (n - 1) / sure : n / sure, tek: !!o.tek, adim: o.adim || 0, sure }; for (let i = 0; i < n; i++) this.satir.push(this.fk(f(o.tek ? i / Math.max(1, n - 1) : i / n))); this.klip[ad] = k; this.liste.push(k); return k; }
  doku() { const W = this.nk * 3, H = this.satir.length, D = new Float32Array(W * H * 4); this.satir.forEach((B, y) => B.forEach((m, k) => { const e = m.elements; for (let j = 0; j < 3; j++) { const o = (y * W + k * 3 + j) * 4; D[o] = e[j]; D[o + 1] = e[4 + j]; D[o + 2] = e[8 + j]; D[o + 3] = e[12 + j]; } })); const t = new THREE.DataTexture(D, W, H, THREE.RGBAFormat, THREE.FloatType); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; this.satir = null; this.tex = t; return t; }
}

// ---------- gölgelendirici parçası ----------
export const uT = { value: 0 };
const ISK_BAS = `
uniform highp sampler2D uKem; uniform float uT; attribute float aKem; attribute vec4 aRenk, iA, iB, iC, iD, iR1, iR2, iR3;
void kOku(int y, out vec4 a, out vec4 b, out vec4 c){ int x = int(aKem + 0.5) * 3; a = texelFetch(uKem, ivec2(x, y), 0); b = texelFetch(uKem, ivec2(x + 1, y), 0); c = texelFetch(uKem, ivec2(x + 2, y), 0); }
void kKlip(vec4 k, out vec4 a, out vec4 b, out vec4 c){ float f = (uT - k.z) * k.w, n = abs(k.y), i0, i1; if (k.y < 0.0) { f = clamp(f, 0.0, n - 1.001); i0 = floor(f); i1 = min(i0 + 1.0, n - 1.0); } else { f = mod(f, n); i0 = floor(f); i1 = i0 + 1.0; if (i1 > n - 0.5) i1 = 0.0; }
#ifdef UZAK
  kOku(int(k.x + i0 + 0.5), a, b, c);
#else
  vec4 p, q, r; kOku(int(k.x + i0 + 0.5), a, b, c); kOku(int(k.x + i1 + 0.5), p, q, r); float t = f - i0; a = mix(a, p, t); b = mix(b, q, t); c = mix(c, r, t);
#endif
}
vec3 iP; vec3 iN;
#ifdef TRIBUN
uniform vec4 uCos; uniform vec4 uOdak; uniform float uBos;
#endif
void iskelet(vec3 p, vec3 n){ vec4 a, b, c;
#ifdef TRIBUN
  float e = uCos.x + uCos.y * (1.0 - smoothstep(uOdak.w * 0.3, uOdak.w, distance(iA.xz, uOdak.xy))); kKlip(iD.z < e ? iC : iB, a, b, c);
#else
  kKlip(iB, a, b, c);
#endif
#if !defined(UZAK) && !defined(TRIBUN)
  float g = clamp((uT - iD.x) * 3.2, 0.0, 1.0); if (g < 0.999) { vec4 u, v, w; kKlip(iC, u, v, w); g = g * g * (3.0 - 2.0 * g); a = mix(u, a, g); b = mix(v, b, g); c = mix(w, c, g); }
#endif
  vec4 q = vec4(p, 1.0); vec3 r = vec3(dot(a, q), dot(b, q), dot(c, q)) * iD.y, m = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n)); float s = sin(iA.w), t = cos(iA.w); iP = vec3(r.x * t + r.z * s, r.y, r.z * t - r.x * s) + iA.xyz;
#ifndef UZAK
  { vec2 yo = cameraPosition.xz - iA.xz; float yd = dot(yo, yo); if (yd < 2.0 && abs(cameraPosition.y - iA.y - 1.0) < 1.6) iP = mix(vec3(iA.x, iP.y, iA.z), iP, smoothstep(1.2, 1.4, sqrt(yd))); }
#endif
#ifdef TRIBUN
  if (fract(iD.z * 9.17) < uBos) iP.y = -900.0;
#ifdef GOZLU
  if (gozO(gozS(iA.xz), 0).x < 90.0) iP.y = -900.0;
#endif
#endif
  iN = vec3(m.x * t + m.z * s, m.y, m.z * t - m.x * s); }
`;
const ISK_RENK = `
vec3 iskRenk(){ float y = floor(aRenk.a * 255.0 / 40.0 + 0.5); vec3 k = aRenk.rgb, t; if (y > 0.5) { if (y < 1.5) t = iR1.rgb; else if (y < 2.5) t = iR2.rgb; else if (y < 3.5) t = iR3.rgb; else if (y < 4.5) { float s = fract(iD.z * 7.31); t = s < 0.42 ? vec3(0.13, 0.10, 0.09) : s < 0.72 ? vec3(0.27, 0.18, 0.12) : s < 0.88 ? vec3(0.42, 0.29, 0.18) : vec3(0.66, 0.63, 0.60); } else { float s = fract(iD.z * 13.7); t = s < 0.3 ? vec3(0.42, 0.33, 0.25) : s < 0.55 ? vec3(0.30, 0.29, 0.33) : s < 0.78 ? vec3(0.52, 0.46, 0.38) : vec3(0.25, 0.21, 0.18); } k *= t; } return pow(k, vec3(2.2)); }
`;
export function iskeletYama(sh, tex, uzak, tribun) { sh.uniforms.uKem = { value: tex }; sh.uniforms.uT = uT; if (tribun) Object.assign(sh.uniforms, tribun); sh.vertexShader = (uzak ? '#define UZAK\n' : '') + (tribun ? '#define TRIBUN\n' : '') + sh.vertexShader.replace('#include <common>', '#include <common>\n' + ISK_BAS + ISK_RENK).replace('#include <beginnormal_vertex>', 'iskelet(position, normal); vec3 objectNormal = iN;').replace('#include <begin_vertex>', '#ifndef ISK_N\n#endif\nvec3 transformed = iP;').replace('#include <color_vertex>', 'vColor = iskRenk();'); return sh; }

// ---------- figür türü: üç ayrıntı düzeyi ----------
const KAP0 = 64;
class Duzey { constructor(geo, mat, derin, golge, scene) { this.g = geo; this.kap = 0; this.n = 0; this.m = new THREE.Mesh(geo, mat); this.m.frustumCulled = false; this.m.castShadow = golge; this.m.receiveShadow = true; if (golge) this.m.customDepthMaterial = derin; this.m.visible = false; scene.add(this.m); this.buyut(KAP0); }
  buyut(k) { const o = this.F, u = this.U; this.F = new Float32Array(k * 16); this.U = new Uint8Array(k * 12); if (o) { this.F.set(o); this.U.set(u); } this.kap = k; const f = new THREE.InstancedInterleavedBuffer(this.F, 16), b = new THREE.InstancedInterleavedBuffer(this.U, 12); f.setUsage(THREE.DynamicDrawUsage); b.setUsage(THREE.DynamicDrawUsage); ['iA', 'iB', 'iC', 'iD'].forEach((a, i) => this.g.setAttribute(a, new THREE.InterleavedBufferAttribute(f, 4, i * 4))); ['iR1', 'iR2', 'iR3'].forEach((a, i) => this.g.setAttribute(a, new THREE.InterleavedBufferAttribute(b, 4, i * 4, true))); this.fb = f; this.ub = b; this.g._maxInstanceCount = undefined; }
  yolla() { this.m.visible = this.n > 0; this.g.instanceCount = this.n; if (!this.n) return; this.fb.clearUpdateRanges(); this.fb.addUpdateRange(0, this.n * 16); this.fb.needsUpdate = true; this.ub.clearUpdateRanges(); this.ub.addUpdateRange(0, this.n * 12); this.ub.needsUpdate = true; } }
export class Tur { constructor(ad, isk, geos, o) { this.ad = ad; this.isk = isk; this.duzey = geos.map((g, i) => new Duzey(g, isk.mat[i > 1 ? 1 : 0], isk.derin[i > 1 ? 1 : 0], i < (o.golge ?? 2), o.scene)); this.d0 = (o.d0 ?? 26) ** 2; this.d1 = (o.d1 ?? 85) ** 2; this.r = o.r ?? 1.6; } }

// ---------- oyuncular ----------
const _f = new THREE.Frustum(), _m = new M4(), _s = new THREE.Sphere();
export const D = { x: 0, y: 0, z: 0, yaw: 0, klip: null, hiz: 1, t0: 0, gor: 1 };                                      // fn(t, D) buraya yazar
export class Kadro {
  constructor(scene, o = {}) { this.scene = scene; this.tur = {}; this.L = []; this.zemin = o.zemin || (() => 0); this.olcek = o.olcek || 1; this.detay = o.detay || 1; this.say = 0; this.ara = null; this.kos = null; }
  // f içinde kurulan bütün figürler yalnız τ0–τ1 arasında (ve kos(τ) doğruysa) görünür
  pencere(t0, t1, f, kos = null) { const e = this.ara, k = this.kos; this.ara = [t0, t1]; this.kos = kos; try { return f(); } finally { this.ara = e; this.kos = k; } }
  turEkle(ad, isk, geos, o = {}) { return (this.tur[ad] = new Tur(ad, isk, geos, { ...o, scene: this.scene })); }
  temizle() { this.L.length = 0; for (const t of Object.values(this.tur)) for (const d of t.duzey) { d.n = 0; d.yolla(); } }
  // yeni figür. renk: [r1, r2, ten] (0–255 üçlüleri)
  yeni(tur, o = {}) { const T = this.tur[tur]; if (!T) throw new Error('figür türü yok: ' + tur); const i = this.L.length, a = { T, i, o: (o.olcek ?? 1) * this.olcek, s: o.s ?? hash(i, 77), r: o.renk || [[200, 180, 150], [120, 90, 70], [226, 182, 150]], K: null, SY: null, n: 0, j: 0, dongu: o.dongu || 0, kay: o.kay || 0, fn: o.fn || null, bag: o.bag || null, bagKlip: o.bagKlip || null, ofs: o.ofs || null, gor: 1, x: o.x || 0, y: o.y ?? (o.bag || o.fn || o.K ? 0 : this.zemin(o.x || 0, o.z || 0)), z: o.z || 0, yaw: o.yaw || 0, klip: null, kt0: 0, kh: 1, pk: null, pt0: 0, ph: 1, gt: -99, son: -1, t0: o.t0 ?? (this.ara ? this.ara[0] : -1e9), t1: o.t1 ?? (this.ara ? this.ara[1] : 1e9), var_: o.kos || this.kos }; this.L.push(a); if (o.klip) { a.sabit = T.isk.klip[o.klip]; if (!a.sabit) throw new Error('klip yok: ' + o.klip); a.kh = o.hiz ?? 0.9 + 0.2 * a.s; a.kt0 = -a.s * 20; } if (o.K) this.anahtar(a, o.K); return a; }
  // anahtar kareler: [t, x, z, {k: klip, y, yon (açı), h: hız çarpanı}]; yürüme klipleri yer hızına kendiliğinden uyar
  anahtar(a, L) { const n = L.length, K = new Float32Array(n * 8), kl = a.T.isk.klip; let sonK = null; L.forEach((q, i) => { const e = q[3] || {}, k = e.k ? kl[e.k] : sonK; if (!k) throw new Error('klip yok: ' + (e.k || '(boş)') + ' / ' + a.T.ad); sonK = k; K.set([q[0], q[1], e.y ?? NaN, q[2], e.yon ?? NaN, k.id, e.h ?? 1, 0], i * 8); });
    let yaw = NaN;
    for (let i = 0; i < n; i++) { const o = i * 8, p = o + 8, son = i + 1 >= n, dx = son ? 0 : K[p + 1] - K[o + 1], dz = son ? 0 : K[p + 3] - K[o + 3], L_ = Math.hypot(dx, dz), dt = son ? 1 : Math.max(1e-3, K[p] - K[o]), k = a.T.isk.liste[K[o + 5]]; if (Number.isNaN(K[o + 4])) K[o + 4] = L_ > 0.08 ? Math.atan2(dx, dz) : Number.isNaN(yaw) ? a.yaw : yaw; yaw = K[o + 4]; if (k.adim && L_ > 0.08) K[o + 6] *= (L_ / dt / (k.adim * a.o)) * k.sure; }
    a.K = K; a.n = n; a.j = 0; return a; }
  hesapla(a, t) {
    if (a.dongu) t = (((t + a.kay) % a.dongu) + a.dongu) % a.dongu; else t += a.kay;
    if (a.fn) { D.gor = 1; D.hiz = 1; D.t0 = -a.s * 20; D.y = NaN; D.klip = a.sabit; a.fn(t, D, a); a.gor = D.gor; a.x = D.x; a.z = D.z; a.y = Number.isNaN(D.y) ? this.zemin(D.x, D.z) : D.y; a.yaw = D.yaw; return this.klipSec(a, typeof D.klip === 'string' ? a.T.isk.klip[D.klip] : D.klip, D.t0, D.hiz, t); }
    if (a.bag) { const b = a.bag, o = a.ofs, s = Math.sin(b.yaw), c = Math.cos(b.yaw); a.gor = b.gor; a.yaw = b.yaw + (o[3] || 0); a.x = b.x + o[0] * c + o[2] * s; a.z = b.z + o[2] * c - o[0] * s; a.y = b.y + o[1]; return this.klipSec(a, a.bagKlip ? a.T.isk.klip[a.bagKlip(b, t)] : a.sabit, -a.s * 20, a.kh, t); }
    if (!a.K) { a.gor = 1; if (a.sabit) this.klipSec(a, a.sabit, a.kt0, a.kh, t); return; }
    const K = a.K, n = a.n; let j = a.j; while (j + 1 < n && t >= K[(j + 1) * 8]) j++; while (j > 0 && t < K[j * 8]) j--; a.j = j; const o = j * 8, p = o + 8;
        a.gor = 1; const son = j + 1 >= n, f = son ? 0 : clamp((t - K[o]) / (K[p] - K[o]), 0, 1); a.x = son ? K[o + 1] : K[o + 1] + (K[p + 1] - K[o + 1]) * f; a.z = son ? K[o + 3] : K[o + 3] + (K[p + 3] - K[o + 3]) * f;
    const y0 = K[o + 2]; if (Number.isNaN(y0)) a.y = this.zemin(a.x, a.z); else { const y1 = son ? y0 : K[p + 2]; a.y = Number.isNaN(y1) ? y0 : y0 + (y1 - y0) * f; }
    a.yaw = K[o + 4]; if (j > 0) { const g = (t - K[o]) / 0.45; if (g < 1) a.yaw = K[o - 4] + aciFark(K[o - 4], a.yaw) * yum(g); }
    const k = a.T.isk.liste[K[o + 5]]; this.klipSec(a, k, k.tek ? K[o] : -a.s * 20, k.tek ? K[o + 6] : K[o + 6] * (0.94 + 0.12 * a.s), t);
  }
  klipSec(a, k, t0, h, t) { if (a.klip !== k) { if (a.klip && t >= a.son && t - a.son < 0.5) { a.pk = a.klip; a.pt0 = a.kt; a.ph = a.kh2; a.gt = this.t; } else a.gt = -99; a.klip = k; a.kt = t0; a.kh2 = h; } else { if (a.kh2 !== h && !k.tek) { const T = this.t; a.kt = T - ((T - a.kt) * a.kh2) / (h || 1e-4); a.kh2 = h; } else if (k.tek) a.kt = t0; } a.son = t; }
  // bütün oyuncuları t anına getirir ve görünenleri ekran kartına yollar
  // ta: zaman çubuğu; bir oyuncunun t0–t1 aralığı τ üstündedir, hareketi gerçek saatle akar
  adim(t, cam, ta = t) {
    this.t = t; this.ta = ta; uT.value = t; _m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); _f.setFromProjectionMatrix(_m); const c = cam.position, k = 1 / this.detay ** 2; let say = 0; for (const n in this.tur) for (const d of this.tur[n].duzey) d.n = 0;
    for (const a of this.L) { if (ta < a.t0 || ta >= a.t1 || (a.var_ && !a.var_(ta))) { a.gor = 0; continue; } this.hesapla(a, t); if (!a.gor || !a.klip) continue; _s.center.set(a.x, a.y + 0.9, a.z); _s.radius = a.T.r * a.o; if (!_f.intersectsSphere(_s)) continue;
      const d2 = ((a.x - c.x) ** 2 + (a.y - c.y) ** 2 + (a.z - c.z) ** 2) * k, D_ = a.T.duzey[Math.min(a.T.duzey.length - 1, d2 < a.T.d0 ? 0 : d2 < a.T.d1 ? 1 : 2)]; if (D_.n >= D_.kap) D_.buyut(D_.kap * 2); say++;
      const i = D_.n++ * 16, F = D_.F, q = a.klip, kt = a.dongu && q.tek ? t - ((((t + a.kay) % a.dongu) + a.dongu) % a.dongu - a.kt) : q.tek ? a.kt - a.kay : a.kt; F[i] = a.x; F[i + 1] = a.y; F[i + 2] = a.z; F[i + 3] = a.yaw; F[i + 4] = q.satir; F[i + 5] = q.tek ? -q.n : q.n; F[i + 6] = kt; F[i + 7] = q.fps * a.kh2; if (a.pk) { F[i + 8] = a.pk.satir; F[i + 9] = a.pk.tek ? -a.pk.n : a.pk.n; F[i + 10] = a.pk.tek ? a.pt0 - a.kay : a.pt0; F[i + 11] = a.pk.fps * a.ph; } else F[i + 9] = 1; F[i + 12] = a.gt; F[i + 13] = a.o; F[i + 14] = a.s; F[i + 15] = 0;
      const u = D_.U, b = (D_.n - 1) * 12, r = a.r; u[b] = r[0][0]; u[b + 1] = r[0][1]; u[b + 2] = r[0][2]; u[b + 4] = r[1][0]; u[b + 5] = r[1][1]; u[b + 6] = r[1][2]; u[b + 8] = r[2][0]; u[b + 9] = r[2][1]; u[b + 10] = r[2][2]; }
    for (const n in this.tur) for (const d of this.tur[n].duzey) d.yolla(); this.say = say; }
}
