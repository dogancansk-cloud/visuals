import * as THREE from 'three';

/** Kodla şekil kurma: köşe, renk (aRenk) ve uv biriktirir; bitir() tek ağ verir.
 *  Paylaşılan köşeler yumuşak, ayrı köşeler keskin görünür (normaller sonda hesaplanır). */
export class Or {
  constructor() { this.p = []; this.c = []; this.u = []; this.i = []; this.n = 0; }
  v(x, y, z, k, u = 0, w = 0) { this.p.push(x, y, z); this.c.push(k[0], k[1], k[2], k[3] ?? 1); this.u.push(u, w); return this.n++; }
  /** Dört köşe. ip: görünen yüzün baktığı yön (sarma ona göre seçilir). k: tek renk ya da dört renk. uv: dört çift. */
  dort(p0, p1, p2, p3, k, ip, uv) {
    const ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2], bx = p3[0] - p0[0], by = p3[1] - p0[1], bz = p3[2] - p0[2];
    let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
    if (nx * nx + ny * ny + nz * nz < 1e-12) { const cx = p2[0] - p0[0], cy = p2[1] - p0[1], cz = p2[2] - p0[2]; nx = ay * cz - az * cy; ny = az * cx - ax * cz; nz = ax * cy - ay * cx; }
    const ters = ip ? nx * ip[0] + ny * ip[1] + nz * ip[2] < 0 : false, K = Array.isArray(k[0]) ? k : [k, k, k, k], i0 = this.n, P = [p0, p1, p2, p3];
    for (let j = 0; j < 4; j++) this.v(P[j][0], P[j][1], P[j][2], K[j], uv ? uv[j][0] : 0, uv ? uv[j][1] : 0);
    if (ters) this.i.push(i0, i0 + 2, i0 + 1, i0, i0 + 3, i0 + 2); else this.i.push(i0, i0 + 1, i0 + 2, i0, i0 + 2, i0 + 3);
    return this;
  }
  /** Kutu. o.ry: düşey eksende dönme, o.alt: alt köşeleri koyulaştırma çarpanı, o.ust: üst yüz çarpanı, o.ustYok, o.altVar */
  kutu(cx, cy, cz, sx, sy, sz, k, o = {}) {
    const co = Math.cos(o.ry || 0), si = Math.sin(o.ry || 0), hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const ka = o.alt != null ? [k[0] * o.alt, k[1] * o.alt, k[2] * o.alt, k[3] ?? 1] : k, u0 = o.u0 || 0;
    const T = (x, y, z) => [cx + x * co + z * si, cy + y, cz - x * si + z * co], D = (x, z) => [x * co + z * si, 0, -x * si + z * co];
    const yan = (x0, z0, x1, z1, nx, nz, w) => this.dort(T(x0, -hy, z0), T(x1, -hy, z1), T(x1, hy, z1), T(x0, hy, z0), [ka, ka, k, k], D(nx, nz), [[u0, cy - hy], [u0 + w, cy - hy], [u0 + w, cy + hy], [u0, cy + hy]]);
    yan(-hx, hz, hx, hz, 0, 1, sx); yan(hx, -hz, -hx, -hz, 0, -1, sx); yan(hx, hz, hx, -hz, 1, 0, sz); yan(-hx, -hz, -hx, hz, -1, 0, sz);
    if (!o.ustYok) this.dort(T(-hx, hy, -hz), T(hx, hy, -hz), T(hx, hy, hz), T(-hx, hy, hz), o.ust ? [k[0] * o.ust, k[1] * o.ust, k[2] * o.ust, k[3] ?? 1] : k, [0, 1, 0], [[0, 0], [sx, 0], [sx, sz], [0, sz]]);
    if (o.altVar) this.dort(T(-hx, -hy, -hz), T(hx, -hy, -hz), T(hx, -hy, hz), T(-hx, -hy, hz), ka, [0, -1, 0]);
    return this;
  }
  /** Düşey eksen çevresinde döndürme. prof: [[yarıçap, yükseklik], ...] alttan üste. k: renk ya da nokta başına renk.
   *  o.duz=false: kesit boyunca da yumuşak. o.a0,o.a1: açı aralığı. o.kapak: üstü kapat. o.ur: uv için yarıçap (metre). */
  torna(cx, cy, cz, prof, k, seg = 16, o = {}) {
    const a0 = o.a0 ?? 0, a1 = o.a1 ?? Math.PI * 2, K = Array.isArray(k[0]) ? k : prof.map(() => k), duz = o.duz !== false, ur = o.ur ?? 1;
    const halka = (r, y, kk) => { const i0 = this.n; for (let j = 0; j <= seg; j++) { const a = a0 + (a1 - a0) * j / seg; this.v(cx + Math.cos(a) * r, cy + y, cz + Math.sin(a) * r, kk, a * ur, cy + y); } return i0; };
    let onceki = duz ? -1 : halka(prof[0][0], prof[0][1], K[0]);
    for (let s = 0; s < prof.length - 1; s++) {
      const A = duz ? halka(prof[s][0], prof[s][1], K[s]) : onceki, B = halka(prof[s + 1][0], prof[s + 1][1], K[s + 1]);
      for (let j = 0; j < seg; j++) this.i.push(A + j, B + j, B + j + 1, A + j, B + j + 1, A + j + 1);
      onceki = B;
    }
    if (o.kapak) { const [r, y] = prof[prof.length - 1], kk = K[K.length - 1], m = this.v(cx, cy + y, cz, kk), i0 = halka(r, y, kk); for (let j = 0; j < seg; j++) this.i.push(m, i0 + j + 1, i0 + j); }
    return this;
  }
  /** Kare kesitli gövde (dikilitaş, kaide). o.yuzUv: dört yüz dokuda yan yana; o.tekUv: her yüz dokunun tamamı; o.k1: üst renk. */
  kare(cx, y0, cz, w0, y1, w1, k, o = {}) {
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]], k1 = o.k1 || k, co = Math.cos(o.ry || 0), si = Math.sin(o.ry || 0);
    const T = (x, y, z) => [cx + x * co + z * si, y, cz - x * si + z * co];
    for (let f = 0; f < 4; f++) {
      const a = c[f], b = c[(f + 1) % 4], h0 = w0 / 2, h1 = w1 / 2, nx = (a[0] + b[0]) / 2, nz = (a[1] + b[1]) / 2;
      const uv = o.yuzUv ? [[(f + 1) / 4, 0], [f / 4, 0], [f / 4, 1], [(f + 1) / 4, 1]] : o.tekUv ? [[1, 0], [0, 0], [0, 1], [1, 1]] : [[f * 7.3, y0], [f * 7.3 + w0, y0], [f * 7.3 + w0, y1], [f * 7.3, y1]];
      this.dort(T(a[0] * h0, y0, a[1] * h0), T(b[0] * h0, y0, b[1] * h0), T(b[0] * h1, y1, b[1] * h1), T(a[0] * h1, y1, a[1] * h1), [k, k, k1, k1], [nx * co + nz * si, 0.001, -nx * si + nz * co], uv);
    }
    if (o.ust !== false) this.dort(T(-w1 / 2, y1, -w1 / 2), T(w1 / 2, y1, -w1 / 2), T(w1 / 2, y1, w1 / 2), T(-w1 / 2, y1, w1 / 2), k1, [0, 1, 0]);
    return this;
  }
  /** Yol boyunca boru. r: sayı ya da f(t), k: renk ya da f(t). o.kapali, o.uc=false (uçları açık bırak), o.yass */
  boru(yol, r, k, seg = 8, o = {}) {
    const n = yol.length, kap = !!o.kapali, R = typeof r === 'function' ? r : () => r, K = typeof k === 'function' ? k : () => k, ys = o.yass ?? 1;
    const t = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), q = new THREE.Vector3(); let ub = null; const H = [];
    for (let i = 0; i < n; i++) {
      const a = yol[kap ? (i - 1 + n) % n : Math.max(i - 1, 0)], b = yol[kap ? (i + 1) % n : Math.min(i + 1, n - 1)];
      t.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      if (!ub) { u.set(0, 1, 0); if (Math.abs(t.y) > 0.9) u.set(1, 0, 0); } else u.copy(ub);
      u.addScaledVector(t, -u.dot(t)).normalize(); w.crossVectors(t, u); ub = u.clone();
      const f = n > 1 ? i / (n - 1) : 0, rr = R(f), kk = K(f), i0 = this.n;
      for (let j = 0; j <= seg; j++) { const an = j / seg * Math.PI * 2; q.set(0, 0, 0).addScaledVector(u, Math.cos(an) * rr * ys).addScaledVector(w, Math.sin(an) * rr); this.v(yol[i][0] + q.x, yol[i][1] + q.y, yol[i][2] + q.z, kk, j / seg, f); }
      H.push(i0);
    }
    const m = kap ? n : n - 1;
    for (let i = 0; i < m; i++) { const A = H[i], B = H[(i + 1) % n]; for (let j = 0; j < seg; j++) this.i.push(A + j, A + j + 1, B + j + 1, A + j, B + j + 1, B + j); }
    if (!kap && o.uc !== false) for (const [idx, ters] of [[0, true], [n - 1, false]]) { const m0 = this.v(yol[idx][0], yol[idx][1], yol[idx][2], K(idx ? 1 : 0)); for (let j = 0; j < seg; j++) { if (ters) this.i.push(m0, H[idx] + j + 1, H[idx] + j); else this.i.push(m0, H[idx] + j, H[idx] + j + 1); } }
    return this;
  }
  /** Küre / yumurta (sy ile basık ya da uzun). */
  kure(cx, cy, cz, r, k, seg = 12, o = {}) {
    const m = o.halka || Math.max(4, seg >> 1), p = [];
    for (let i = 0; i <= m; i++) { const a = -Math.PI / 2 + Math.PI * i / m; p.push([Math.max(Math.cos(a), 0) * r, Math.sin(a) * r * (o.sy ?? 1)]); }
    return this.torna(cx, cy, cz, p, k, seg, { duz: false });
  }
  isaret() { return this.n; }
  /** isaret()'ten beri eklenen köşeleri dönüştürür (aynalama yapmayın: sarma ters döner). */
  donustur(i0, m4) { const v = new THREE.Vector3(); for (let i = i0; i < this.n; i++) { v.set(this.p[i * 3], this.p[i * 3 + 1], this.p[i * 3 + 2]).applyMatrix4(m4); this.p[i * 3] = v.x; this.p[i * 3 + 1] = v.y; this.p[i * 3 + 2] = v.z; } return this; }
  /** Hazır bir ağı (ör. heykel) dönüştürüp ekler. renk: f(r,g,b) -> [r,g,b] ya da sabit çarpan rengi. */
  ekle(geo, m4, renk) {
    const P = geo.attributes.position, C = geo.attributes.aRenk || geo.attributes.color, I = geo.index, v = new THREE.Vector3(), i0 = this.n;
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(m4); const g = C ? C.getX(i) : 1;
      this.v(v.x, v.y, v.z, [renk[0] * g, renk[1] * g, renk[2] * g, 1]);
    }
    if (I) for (let i = 0; i < I.count; i++) this.i.push(i0 + I.getX(i)); else for (let i = 0; i < P.count; i++) this.i.push(i0 + i);
    return this;
  }
  bitir() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('aRenk', new THREE.Float32BufferAttribute(this.c, 4));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setIndex(this.i); g.computeVertexNormals(); g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}
export const kis = (x, a, b) => Math.min(Math.max(x, a), b);
export const yum = (a, b, x) => { const t = kis((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/** Tohumlu rastgele sayı üreteci (aynı tohum, aynı dünya). */
export function rastgele(tohum) { let a = tohum >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
