// Sokak hayatı: kıyıda martılar, simitçi arabaları, oltacılar, çay bahçeleri, güvercinler.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Ground } from './ground';
import type { Roads } from './roads';
import { figures } from '../game/spots';
import { pbr, Y } from './yuzey';

// ---------- martılar ----------
interface Gull { f: number; r: number; h: number; a: number; w: number }
export class Gulls {
  readonly mesh: THREE.InstancedMesh; private gulls: Gull[] = []; private flocks: { x: number; z: number; tx: number; tz: number; sea: boolean; fol?: boolean }[] = []; private timer = 0; private uTime = { value: 0 };
  /** en yakın sürünün uzaklığı ve deniz üstünde olup olmadığı (ses için) */
  nearest = { d: 1e9, sea: false };
  /** izlenecek tekneler (vapurlar): sürülerin yarısı en yakın vapurların peşine takılır */
  follow: (() => { position: { x: number; z: number } }[]) | null = null;
  constructor(private G: Ground, count: number) {
    const col = (g: THREE.BufferGeometry, hex: string) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); g.deleteAttribute('normal'); const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[3 * i] = c.r; a[3 * i + 1] = c.g; a[3 * i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
    const wing = (s: number) => { const g = new THREE.BufferGeometry(), x0 = 0.05 * s, x1 = 0.36 * s, x2 = 0.68 * s; g.setAttribute('position', new THREE.Float32BufferAttribute([x0, 0, 0.12, x1, 0, 0.1, x1, 0, -0.1, x0, 0, 0.12, x1, 0, -0.1, x0, 0, -0.1, x1, 0, 0.1, x2, 0, -0.02, x1, 0, -0.1], 3)); const W = [0.86, 0.88, 0.9], T = [0.2, 0.21, 0.23]; g.setAttribute('color', new THREE.Float32BufferAttribute([...W, ...W, ...W, ...W, ...W, ...W, ...W, ...T, ...W], 3)); return g; };
    const geo = mergeGeometries([col(new THREE.SphereGeometry(1, 6, 5).scale(0.07, 0.065, 0.24), '#f4f4f0'), col(new THREE.ConeGeometry(0.02, 0.07, 4).rotateX(Math.PI / 2).translate(0, 0, 0.27), '#e0a020'), wing(1), wing(-1)])!;
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, flatShading: true, roughness: 0.75 });
    mat.onBeforeCompile = (sh) => { sh.uniforms.uTime = this.uTime; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n float fl = sin(uTime * 6.5 + instanceMatrix[3][0] * 0.31 + instanceMatrix[3][2] * 0.17);\n transformed.y += abs(position.x) * (0.25 + fl * 0.55) - 0.1 * step(0.3, abs(position.x)) * (abs(position.x) - 0.3) * (1.0 + fl);\n#endif'); };
    this.mesh = new THREE.InstancedMesh(geo, mat, count); this.mesh.frustumCulled = false; this.mesh.count = 0;
    const nf = Math.max(2, Math.round(count / 6)); for (let f = 0; f < nf; f++) this.flocks.push({ x: 1e9, z: 0, tx: 0, tz: 0, sea: false });
    for (let i = 0; i < count; i++) this.gulls.push({ f: i % nf, r: 7 + Math.random() * 24, h: 9 + Math.random() * 20, a: Math.random() * 6.28, w: (Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 3) });
  }
  private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private P = new THREE.Vector3(); private S = new THREE.Vector3(1.5, 1.5, 1.5);
  update(dt: number, t: number, px: number, pz: number, night: number) {
    this.uTime.value = t; this.mesh.visible = night < 0.75; if (!this.mesh.visible) { this.nearest.d = 1e9; return; }
    this.timer -= dt;
    if (this.timer <= 0) { // sürüler denizin, kıyının üstünde toplanır; deniz uzaksa arabanın çevresinde yüksekten süzülür
      this.timer = 5;
      this.flocks.forEach((f, fi) => {
        let best: number[] | null = null;
        for (let k = 0; k < 14; k++) { const a = Math.random() * 6.28, r = 50 + Math.random() * 220, x = px + Math.cos(a) * r, z = pz + Math.sin(a) * r; if (this.G.kindAt(x, z) === 1 && (!best || r < best[2])) best = [x, z, r]; }
        f.sea = !!best; if (!best) { const a = fi * 2.4 + t * 0.05; best = [px + Math.cos(a) * 70, pz + Math.sin(a) * 70, 0]; }
        f.tx = best[0]; f.tz = best[1]; if (Math.hypot(f.x - px, f.z - pz) > 600) { f.x = f.tx; f.z = f.tz; }
      });
    }
    if (this.follow) { // vapurun peşindeki sürüler: alçaktan, dar halkada döner
      const B = this.follow().filter((b) => Math.hypot(b.position.x - px, b.position.z - pz) < 520).sort((a, b) => Math.hypot(a.position.x - px, a.position.z - pz) - Math.hypot(b.position.x - px, b.position.z - pz)), half = Math.ceil(this.flocks.length / 2);
      this.flocks.forEach((f, i) => { const b = i < half ? B[i] : undefined; f.fol = !!b; if (b) { f.tx = b.position.x; f.tz = b.position.z; f.sea = true; const k = Math.min(1, dt * 1.6); if (Math.hypot(f.x - f.tx, f.z - f.tz) > 400) { f.x = f.tx; f.z = f.tz; } f.x += (f.tx - f.x) * k; f.z += (f.tz - f.z) * k; } });
    }
    this.nearest.d = 1e9;
    for (const f of this.flocks) { const k = Math.min(1, dt * 0.25); f.x += (f.tx - f.x) * k; f.z += (f.tz - f.z) * k; const d = Math.hypot(f.x - px, f.z - pz); if (d < this.nearest.d) { this.nearest.d = d; this.nearest.sea = f.sea; } }
    this.gulls.forEach((g, i) => {
      const f = this.flocks[g.f]; g.a += (g.w / g.r) * dt * (f.fol ? 1.6 : 1); const rr = g.r * (1 + 0.25 * Math.sin(g.a * 0.37 + i)) * (f.fol ? 0.55 : 1);
      this.P.set(f.x + Math.cos(g.a) * rr, (f.fol ? 7 + g.h * 0.4 : g.h + (f.sea ? 0 : 14)) + Math.sin(g.a * 0.6 + i) * 2.5, f.z + Math.sin(g.a) * rr);
      const dir = Math.sign(g.w); this.e.set(0, Math.atan2(-Math.sin(g.a) * dir, Math.cos(g.a) * dir), -0.4 * dir, 'YXZ'); this.q.setFromEuler(this.e); this.M.compose(this.P, this.q, this.S); this.mesh.setMatrixAt(i, this.M);
    });
    this.mesh.count = this.gulls.length; this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// ---------- şehre dağılmış aynı nesneler ----------
/** aynı nesne (simit arabası, çay bahçesi) şehrin birçok yerinde: yalnız yakındakiler çizilir. Konumlar: [x, y, z, yaw] */
export class Spread {
  readonly mesh: THREE.InstancedMesh; private lx = 1e9; private lz = 1e9;
  constructor(g: THREE.BufferGeometry, private spots: number[][], private R = 340) {
    this.mesh = new THREE.InstancedMesh(g, pbr({ vertexColors: true, yz: Y.ahsap, yzK: 0.25, yzN: 0.35, roughness: 0.6 }), Math.min(24, Math.max(1, spots.length))); this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
  }
  update(px: number, pz: number) {
    if (Math.hypot(px - this.lx, pz - this.lz) < 25) return; this.lx = px; this.lz = pz; const m = new THREE.Matrix4(); let n = 0;
    for (const [x, y, z, yaw] of this.spots) if (n < this.mesh.instanceMatrix.count && Math.hypot(x - px, z - pz) < this.R) this.mesh.setMatrixAt(n++, m.makeRotationY(yaw).setPosition(x, y, z));
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// ---------- simitçi arabaları ----------
/** tek geometri: kırmızı camekânlı araba, çizgili tente, simitler, satıcı. Konumlar: [x, y, z, yaw] */
export function simitCarts(spots: number[][]) {
  const C = (hex: string) => new THREE.Color(hex);
  const col = (g: THREE.BufferGeometry, c: THREE.Color) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[3 * i] = c.r; a[3 * i + 1] = c.g; a[3 * i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
  const box = (w: number, h: number, l: number, x: number, y: number, z: number, hex: string) => col(new THREE.BoxGeometry(w, h, l).translate(x, y, z), C(hex));
  const one: THREE.BufferGeometry[] = [];
  one.push(box(1.5, 0.55, 0.78, 0, 0.82, 0, '#b3261e'), box(1.56, 0.05, 0.84, 0, 1.11, 0, '#e8e2d2'), box(1.5, 0.05, 0.78, 0, 1.65, 0, '#b3261e'));
  for (const [x, z] of [[-0.72, -0.36], [0.72, -0.36], [-0.72, 0.36], [0.72, 0.36]]) one.push(box(0.04, 1.0, 0.04, x, 1.62, z, '#e8e2d2'));
  for (let i = 0; i < 6; i++) one.push(box(0.3, 0.05, 1.06, -0.75 + i * 0.3, 2.14, 0, i % 2 ? '#f2efe6' : '#c8281e')); // çizgili tente
  for (const x of [-0.5, 0.5]) one.push(col(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 14).rotateX(Math.PI / 2).translate(x, 0.24, 0.42), C('#2a2c30')), col(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 14).rotateX(Math.PI / 2).translate(x, 0.24, -0.42), C('#2a2c30')));
  for (let i = 0; i < 18; i++) { const row = Math.floor(i / 6), k = i % 6; one.push(col(new THREE.TorusGeometry(0.09, 0.034, 5, 10).rotateX(Math.PI / 2 - 0.25).translate(-0.58 + k * 0.232, 1.19 + row * 0.075, 0.18 - row * 0.14), C(i % 4 ? '#b5732a' : '#9c5f1f'))); } // simitler
  for (const [x, y, z, yaw] of spots) figures.push({ x: x - Math.sin(yaw) * 0.85, y, z: z - Math.cos(yaw) * 0.85, yaw, pose: 'vendor', role: 'm', key: 5e6 + figures.length });
  return new Spread(mergeGeometries(one)!, spots);
}

// ---------- canlı noktalar: köprüde oltacılar, iskelelerde çay bahçesi, meydanlarda güvercinler ----------
const paintG = (g: THREE.BufferGeometry, hex: string) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[3 * i] = c.r; a[3 * i + 1] = c.g; a[3 * i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
/** Galata Köprüsü'nün iki yanında oltasını denize sarkıtmış balıkçılar (tek parça, sabit) */
export function anglers(R: Roads, G: Ground, at: { x: number; z: number } | undefined) {
  const parts: THREE.BufferGeometry[] = []; if (!at) return new THREE.Group();
  let n = 0; const h = (a: number, b: number) => { const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return v - Math.floor(v); };
  for (const w of R.ways) {
    if (!w.bridge || !w.ys || w.code > 3) continue; let near = false; for (let k = 0; k < w.pts.length; k += 2) if (Math.hypot(w.pts[k] - at.x, w.pts[k + 1] - at.z) < 230) { near = true; break; } if (!near) continue;
    for (let k = 1; k < w.pts.length / 2 - 1 && n < 40; k++) {
      const x = w.pts[2 * k], z = w.pts[2 * k + 1]; if (G.kindAt(x, z) !== 1 || Math.hypot(x - at.x, z - at.z) > 230) continue;
      let dx = w.pts[2 * k + 2] - w.pts[2 * k - 2], dz = w.pts[2 * k + 3] - w.pts[2 * k - 1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      for (const s of [-1, 1]) {
        if (h(x + s, z) > 0.42 || n >= 40) continue; const off = w.width / 2 + 0.45, px = x - dz * s * off + dx * (h(z, x) - 0.5) * 3, pz = z + dx * s * off + dz * (h(z, x) - 0.5) * 3, yaw = Math.atan2(-dz * s, dx * s), y = w.ys[k] + 0.08;
        const one = paintG(new THREE.BoxGeometry(0.28, 0.3, 0.2).translate(0.45, 0.15, 0.1), n % 2 ? '#2e6f9e' : '#c9ccd0'); figures.push({ x: px, y, z: pz, yaw, pose: 'fish', key: 6e6 + n });
        parts.push(one.rotateY(yaw).translate(px, y, pz)); n++;
      }
    }
  }
  const m = new THREE.Mesh(parts.length ? mergeGeometries(parts)! : new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 })); m.castShadow = true; return m;
}
/** çay bahçesi: masalar, tabureler, oturan insanlar. Konumlar: [x, y, z, yaw] */
export function teaGardens(spots: number[][]) {
  const one: THREE.BufferGeometry[] = [];
  for (let t = 0; t < 4; t++) {
    const tx = (t % 2) * 2.6 - 1.3, tz = Math.floor(t / 2) * 2.6;
    one.push(paintG(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 10).translate(tx, 0.72, tz), '#e8e2d2'), paintG(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 5).translate(tx, 0.36, tz), '#2b2d31'), paintG(new THREE.CylinderGeometry(0.035, 0.03, 0.09, 6).translate(tx + 0.12, 0.78, tz + 0.05), '#b3261e'), paintG(new THREE.CylinderGeometry(0.035, 0.03, 0.09, 6).translate(tx - 0.14, 0.78, tz - 0.08), '#b3261e'));
    for (let c = 0; c < 3; c++) {
      const a = c * 2.1 + t, sx = tx + Math.cos(a) * 0.85, sz = tz + Math.sin(a) * 0.85; one.push(paintG(new THREE.CylinderGeometry(0.17, 0.15, 0.44, 8).translate(sx, 0.22, sz), '#8a5a33'));
      spots.forEach(([x, y, z, yaw], n) => { if ((n + c + t) % 4 === 0) return; const cy = Math.cos(yaw), sy = Math.sin(yaw); figures.push({ x: x + cy * sx + sy * sz, y, z: z - sy * sx + cy * sz, yaw: yaw + Math.atan2(tx - sx, tz - sz), pose: 'table', seat: 0.44, open: true, key: 7e6 + figures.length }); }); // her dört tabureden biri boş
    }
  }
  return new Spread(mergeGeometries(one)!, spots);
}
/** güvercinler: meydanda yem toplar; araba yaklaşınca toplu hâlde havalanır */
export class Pigeons {
  readonly mesh: THREE.InstancedMesh; private uTime = { value: 0 }; private N = 16;
  private fx = 0; private fz = 0; private state: 'none' | 'ground' | 'fly' = 'none'; private t = 0; private cool = 2; private b: { ox: number; oz: number; a: number; va: number; vx: number; vz: number }[] = [];
  onFlush: (() => void) | null = null;
  /** walk: kaldırımda da toplanır (ikinci sürü) */
  constructor(private G: Ground, private R: Roads, private walk = false) {
    const wing = (s: number) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0.03 * s, 0.02, 0.07, 0.3 * s, 0.02, 0.02, 0.03 * s, 0.02, -0.08], 3)); return paintG(g, '#6f7782'); };
    const geo = mergeGeometries([paintG(new THREE.SphereGeometry(1, 6, 5).scale(0.06, 0.065, 0.13).translate(0, 0.07, 0), '#8a919c'), paintG(new THREE.SphereGeometry(0.04, 5, 4).translate(0, 0.14, 0.11), '#5d6b78'), wing(1), wing(-1)].map((g) => { g.deleteAttribute('normal'); return g; }))!;
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, flatShading: true, roughness: 0.75 });
    mat.onBeforeCompile = (sh) => { sh.uniforms.uTime = this.uTime; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n transformed.y += abs(position.x) * sin(uTime * 22.0 + instanceMatrix[3][0] * 3.1) * 0.9;\n#endif'); };
    this.mesh = new THREE.InstancedMesh(geo, mat, this.N); this.mesh.count = 0; this.mesh.frustumCulled = false;
    for (let i = 0; i < this.N; i++) this.b.push({ ox: 0, oz: 0, a: 0, va: 0, vx: 0, vz: 0 });
  }
  private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private P = new THREE.Vector3(); private S = new THREE.Vector3();
  update(dt: number, t: number, car: { x: number; z: number; speed: number }, night: number) {
    this.uTime.value = t; this.t += dt;
    if (this.state === 'none' || (this.state === 'ground' && Math.hypot(this.fx - car.x, this.fz - car.z) > 170)) {
      this.state = 'none'; this.mesh.count = 0; this.cool -= dt; if (this.cool > 0 || night > 0.6) return; this.cool = 2.5;
      for (let k = 0; k < 24; k++) { // yakında bir meydan (ya da park kenarı) ara; yolun üstü olmasın
        const a = Math.random() * 6.28, r = 25 + Math.random() * 90, x = car.x + Math.cos(a) * r, z = car.z + Math.sin(a) * r; const kd = this.G.kindAt(x, z); if (kd === 1 || this.R.nearest(x, z, 5, (w) => w.code <= 6)) continue; if (kd !== 3 && kd !== 2 && (!this.walk || !this.R.nearest(x, z, 9, (w) => w.code >= 3 && w.code <= 6))) continue; // meydan, park ya da kaldırım
        this.fx = x; this.fz = z; this.state = 'ground'; for (const b of this.b) { const aa = Math.random() * 6.28, rr = Math.sqrt(Math.random()) * 4.5; b.ox = Math.cos(aa) * rr; b.oz = Math.sin(aa) * rr; b.a = Math.random() * 6.28; b.va = 0; } break;
      }
      if (this.state === 'none') return;
    }
    const dark = night > 0.65; // hava kararınca tünemeye giderler
    if (this.state === 'ground' && (dark || (car.speed > 1.5 && Math.hypot(this.fx - car.x, this.fz - car.z) < 11))) {
      this.state = 'fly'; this.t = 0; if (!dark) this.onFlush?.(); const away = Math.atan2(this.fz - car.z, this.fx - car.x);
      for (const b of this.b) { const a = away + (Math.random() - 0.5) * 1.6, v = 6 + Math.random() * 3; b.vx = Math.cos(a) * v; b.vz = Math.sin(a) * v; }
    }
    if (this.state === 'fly' && this.t > 7) { this.state = 'none'; this.cool = 5; this.mesh.count = 0; return; }
    const g0 = this.G.H(this.fx, this.fz);
    this.b.forEach((b, i) => {
      if (this.state === 'ground') {
        if (Math.random() < dt * 0.5) b.va = (Math.random() - 0.5) * 3; b.a += b.va * dt; b.va *= 0.96; const step = Math.abs(b.va) > 0.3 ? 0 : 0.25; b.ox += Math.sin(b.a) * step * dt; b.oz += Math.cos(b.a) * step * dt;
        const x = this.fx + b.ox, z = this.fz + b.oz; this.P.set(x, this.G.H(x, z) + 0.03, z); this.e.set(0.25 + 0.25 * Math.max(0, Math.sin(t * 5 + i * 1.7)), b.a, 0, 'YXZ'); this.S.set(0.3, 1.3, 1.3);
      } else {
        const tt = this.t, x = this.fx + b.ox + b.vx * tt, z = this.fz + b.oz + b.vz * tt, y = g0 + 0.2 + 9 * (1 - Math.exp(-tt * 0.7)) + Math.sin(tt * 2 + i) * 0.4;
        this.P.set(x, y, z); this.e.set(-0.25, Math.atan2(b.vx, b.vz), 0, 'YXZ'); this.S.set(1.5, 1.5, 1.5);
      }
      this.q.setFromEuler(this.e); this.M.compose(this.P, this.q, this.S); this.mesh.setMatrixAt(i, this.M);
    });
    this.mesh.count = this.N; this.mesh.instanceMatrix.needsUpdate = true;
  }
}
