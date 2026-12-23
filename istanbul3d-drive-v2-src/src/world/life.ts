// Sokak hayatı: raylarda tramvaylar, kıyıda martılar, simitçi arabaları.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Ground } from './ground';
import type { Roads } from './roads';
import type { Obstacle } from '../game/car';
import { tramCarGeom, fleetMaterial } from '../game/vehicles';
import { standGeom, seatedGeom, bake } from '../game/people';

// ---------- tramvay ----------
interface Line { p: Float32Array; cum: Float32Array; len: number; next?: Line; sig?: { s: number; node: number; stop: number; dx: number; dz: number }[] } // p: x, y, z
interface Tram { line: Line; s: number; wait: number; next: number; v: number; stuck?: number }
const CARS = 3, GAP = 9.75;
export class Trams {
  readonly group = new THREE.Group(); obstacles: Obstacle[] = [];
  /** yakındaki vagonların konumu ve yönü (x, z, yön x, yön z dörtlüleri): trafik araçları aynı yöndekinin arkasında bekler */
  carPos: number[] = [];
  private lines: Line[] = []; private trams: Tram[] = []; private mesh: THREE.InstancedMesh;
  onBell: ((dist: number) => void) | null = null;
  /** önü kapalı mı (araba, oyuncu): (x, z) çevresinde engel varsa true */
  blocked: ((x: number, z: number) => boolean) | null = null;
  private nCars: number; private vmax: number;
  /** opt: vagon sayısı, hız, vagon modeli, tramvay konacak en kısa hat, yalnız ilk hatta tramvay (nostaljik tramvay için) */
  constructor(data: number[][], R: Roads, G: Ground, opt: { cars?: number; speed?: number; geom?: THREE.BufferGeometry; minLen?: number; firstOnly?: boolean } = {}) {
    this.nCars = opt.cars ?? CARS; this.vmax = opt.speed ?? 9.5;
    const railPos: number[] = [];
    for (const raw of data) {
      // 4 m'de bir örnekle, yüksekliği zeminden (köprüde güverteden) al
      const pts: number[] = []; let len = 0;
      for (let i = 0; i + 2 < raw.length; i += 2) { const L = Math.hypot(raw[i + 2] - raw[i], raw[i + 3] - raw[i + 1]), n = Math.max(1, Math.round(L / 4)); for (let q = i === 0 ? 0 : 1; q <= n; q++) { const x = raw[i] + (raw[i + 2] - raw[i]) * q / n, z = raw[i + 1] + (raw[i + 3] - raw[i + 1]) * q / n, g = G.H(x, z), d = R.deckAt(x, z, g + 6); pts.push(x, (d !== null && d > g + 0.8 ? d : Math.max(g, 0.4)) + 0.05, z); } len += L; }
      const n = pts.length / 3; if (n < 3) continue;
      for (let it = 0; it < 2; it++) for (let i = 1; i < n - 1; i++) pts[3 * i + 1] = (pts[3 * i - 2] + 2 * pts[3 * i + 1] + pts[3 * i + 4]) / 4;
      const p = new Float32Array(pts), cum = new Float32Array(n); for (let i = 1; i < n; i++) cum[i] = cum[i - 1] + Math.hypot(p[3 * i] - p[3 * i - 3], p[3 * i + 2] - p[3 * i - 1]);
      const line = { p, cum, len: cum[n - 1] }; this.lines.push(line);
      // raylar: iki ince şerit
      for (let i = 0; i < n - 1; i++) {
        const ax = p[3 * i], ay = p[3 * i + 1], az = p[3 * i + 2], bx = p[3 * i + 3], by = p[3 * i + 4], bz = p[3 * i + 5]; let nx = -(bz - az), nz = bx - ax; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
        for (const o of [-0.72, 0.72]) { const a0 = [ax + nx * (o - 0.05), ay, az + nz * (o - 0.05)], a1 = [ax + nx * (o + 0.05), ay, az + nz * (o + 0.05)], b0 = [bx + nx * (o - 0.05), by, bz + nz * (o - 0.05)], b1 = [bx + nx * (o + 0.05), by, bz + nz * (o + 0.05)]; railPos.push(...a0, ...b0, ...b1, ...a0, ...b1, ...a1); }
      }
      if (line.len >= (opt.minLen ?? 600) && !(opt.firstOnly && this.trams.length)) { const k = opt.firstOnly ? 1 : Math.max(1, Math.round(line.len / 1700)); for (let q = 0; q < k; q++) this.trams.push({ line, s: 30 + (line.len - 60) * (q + 0.37) / k, wait: 0, next: 0, v: 0 }); }
    }
    for (const t of this.trams) t.next = t.s + 200 + Math.random() * 250;
    // hat sonu: ucu başka bir hattın başına yakınsa (gidiş-dönüş çifti) tramvay oradan devam eder
    for (const L of this.lines) { const n = L.p.length / 3, ex = L.p[3 * n - 3], ez = L.p[3 * n - 1]; let bd = 90; for (const M of this.lines) { if (M === L || M.len < 300) continue; const d = Math.hypot(M.p[0] - ex, M.p[2] - ez); if (d < bd) { bd = d; L.next = M; } } }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(railPos, 3)); rg.computeVertexNormals();
    const rails = new THREE.Mesh(rg, new THREE.MeshLambertMaterial({ color: '#2c2e33', side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -10 })); rails.frustumCulled = false; rails.renderOrder = 3; this.group.add(rails);
    this.mesh = new THREE.InstancedMesh(opt.geom ?? tramCarGeom(), fleetMaterial(), Math.max(1, this.trams.length * this.nCars)); this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.group.add(this.mesh);
  }
  private light: ((node: number, dx: number, dz: number) => 'g' | 'y' | 'r') | null = null;
  /** hatların geçtiği ışıklı kavşakları bulur; tramvay kırmızıda dur çizgisinde bekler */
  setSignals(list: { node: { id: number; x: number; z: number }; stop: number }[], light: (node: number, dx: number, dz: number) => 'g' | 'y' | 'r') {
    this.light = light;
    for (const L of this.lines) {
      L.sig = []; const n = L.cum.length;
      for (const sg of list) {
        let bi = -1, bd = 6; for (let i = 0; i < n; i++) { const ax = L.p[3 * i] - sg.node.x; if (ax > 6 || ax < -6) continue; const d = Math.hypot(ax, L.p[3 * i + 2] - sg.node.z); if (d < bd) { bd = d; bi = i; } }
        if (bi < 0) continue; const a = Math.max(0, bi - 2), b = Math.min(n - 1, bi + 2); let dx = L.p[3 * b] - L.p[3 * a], dz = L.p[3 * b + 2] - L.p[3 * a + 2]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
        L.sig.push({ s: L.cum[bi], node: sg.node.id, stop: sg.stop, dx, dz });
      }
      L.sig.sort((u, v) => u.s - v.s);
    }
  }
  private at(L: Line, s: number, out: THREE.Vector3) {
    s = Math.max(0, Math.min(L.len - 0.01, s)); let lo = 0, hi = L.cum.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (L.cum[m] <= s) lo = m; else hi = m - 1; } const k = Math.min(lo, L.cum.length - 2), u = (s - L.cum[k]) / (L.cum[k + 1] - L.cum[k] || 1);
    return out.set(L.p[3 * k] + (L.p[3 * k + 3] - L.p[3 * k]) * u, L.p[3 * k + 1] + (L.p[3 * k + 4] - L.p[3 * k + 1]) * u, L.p[3 * k + 2] + (L.p[3 * k + 5] - L.p[3 * k + 2]) * u);
  }
  private A = new THREE.Vector3(); private B = new THREE.Vector3(); private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private S = new THREE.Vector3(1, 1, 1);
  update(dt: number, px: number, pz: number) {
    let n = 0; this.obstacles.length = 0; this.carPos.length = 0;
    for (const t of this.trams) {
      const head = this.at(t.line, t.s, this.A), d = Math.hypot(head.x - px, head.z - pz);
      if (t.wait > 0) { t.wait -= dt; t.v = 0; if (t.wait <= 0 && d < 170) this.onBell?.(d); }
      else {
        t.v += Math.sign(this.vmax - t.v) * Math.min(Math.abs(this.vmax - t.v), 1.2 * dt); if (t.next - t.s < 30) t.v = Math.min(t.v, Math.max(0.6, Math.sqrt(2 * 1.0 * Math.max(0, t.next - t.s))));
        if (this.light && t.line.sig) for (const g of t.line.sig) { const dist = g.s - g.stop - 1 - (t.s + 4.7); if (dist < -2) continue; if (dist > 45) break; const L = this.light(g.node, g.dx, g.dz); if (L !== 'g' && !(L === 'y' && dist < t.v * 1.2)) t.v = Math.min(t.v, Math.sqrt(2 * 1.3 * Math.max(0, dist))); break; }
        t.stuck = t.v < 0.2 ? (t.stuck || 0) + dt : 0; if ((t.stuck || 0) > 14) t.stuck = 0; // 8 sn'den uzun kilitlenirse yavaşça ilerler
        if (d < 320 && this.blocked && (t.stuck || 0) < 8) { const a = this.at(t.line, t.s + 4.7 + 5, this.B), b2 = this.blocked(a.x, a.z); const c = this.at(t.line, t.s + 4.7 + 11, this.B); if (b2) t.v = Math.max(0, t.v - 9 * dt); else if (this.blocked(c.x, c.z)) t.v = Math.min(t.v, 2.5); }
        t.s += t.v * dt;
        if (t.s >= t.line.len - 2) { if (t.line.next) t.line = t.line.next; t.s = this.nCars > 1 ? 30 : 3.4; t.next = 150 + Math.random() * 250; t.wait = 9; t.v = 0; }        // hat sonu: başa döner
        else if (t.s >= t.next) { t.wait = 7; t.next = t.s + 380 + Math.random() * 220; }                                // durak
      }
      if (d > 700) continue;
      for (let c = 0; c < this.nCars; c++) {
        const sc = t.s - c * GAP; if (sc < (this.nCars > 1 ? 5 : 3.3)) continue;
        const a = this.at(t.line, sc + 3.2, this.A), b = this.at(t.line, sc - 3.2, this.B); const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
        this.e.set(-Math.atan2(dy, Math.hypot(dx, dz)), Math.atan2(dx, dz), 0, 'YXZ'); this.q.setFromEuler(this.e); a.add(b).multiplyScalar(0.5); this.M.compose(a, this.q, this.S); this.mesh.setMatrixAt(n++, this.M); this.carPos.push(a.x, a.z, dx / 6.4, dz / 6.4);
        if (d < 70) for (const o of [-3, 0, 3]) this.obstacles.push({ x: a.x + (dx / 6.4) * o, z: a.z + (dz / 6.4) * o, r: 1.55, vx: (dx / 6.4) * t.v, vz: (dz / 6.4) * t.v });
      }
    }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true;
  }
  dots() { const o: number[][] = []; for (const t of this.trams) { const p = this.at(t.line, t.s, this.A); o.push([p.x, p.z]); } return o; }
}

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
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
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

// ---------- simitçi arabaları ----------
/** tek geometri: kırmızı camekânlı araba, çizgili tente, simitler, satıcı. Konumlar: [x, y, z, yaw] */
export function simitCarts(spots: number[][]) {
  const C = (hex: string) => new THREE.Color(hex), parts: THREE.BufferGeometry[] = [];
  const col = (g: THREE.BufferGeometry, c: THREE.Color) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[3 * i] = c.r; a[3 * i + 1] = c.g; a[3 * i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
  const box = (w: number, h: number, l: number, x: number, y: number, z: number, hex: string) => col(new THREE.BoxGeometry(w, h, l).translate(x, y, z), C(hex));
  const one: THREE.BufferGeometry[] = [];
  one.push(box(1.5, 0.55, 0.78, 0, 0.82, 0, '#b3261e'), box(1.56, 0.05, 0.84, 0, 1.11, 0, '#e8e2d2'), box(1.5, 0.05, 0.78, 0, 1.65, 0, '#b3261e'));
  for (const [x, z] of [[-0.72, -0.36], [0.72, -0.36], [-0.72, 0.36], [0.72, 0.36]]) one.push(box(0.04, 1.0, 0.04, x, 1.62, z, '#e8e2d2'));
  for (let i = 0; i < 6; i++) one.push(box(0.3, 0.05, 1.06, -0.75 + i * 0.3, 2.14, 0, i % 2 ? '#f2efe6' : '#c8281e')); // çizgili tente
  for (const x of [-0.5, 0.5]) one.push(col(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 14).rotateX(Math.PI / 2).translate(x, 0.24, 0.42), C('#2a2c30')), col(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 14).rotateX(Math.PI / 2).translate(x, 0.24, -0.42), C('#2a2c30')));
  for (let i = 0; i < 18; i++) { const row = Math.floor(i / 6), k = i % 6; one.push(col(new THREE.TorusGeometry(0.09, 0.034, 5, 10).rotateX(Math.PI / 2 - 0.25).translate(-0.58 + k * 0.232, 1.19 + row * 0.075, 0.18 - row * 0.14), C(i % 4 ? '#b5732a' : '#9c5f1f'))); } // simitler
  one.push(bake(standGeom(), '#f1ede4').translate(0, 0, -0.85));
  const base = mergeGeometries(one)!;
  for (const [x, y, z, yaw] of spots) parts.push(base.clone().rotateY(yaw).translate(x, y, z));
  const mesh = new THREE.Mesh(parts.length ? mergeGeometries(parts)! : new THREE.BufferGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true })); mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; return mesh;
}

// ---------- canlı noktalar: köprüde oltacılar, iskelelerde çay bahçesi, meydanlarda güvercinler ----------
const paintG = (g: THREE.BufferGeometry, hex: string) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[3 * i] = c.r; a[3 * i + 1] = c.g; a[3 * i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const SHIRTS = ['#c0392b', '#2e6f9e', '#e9e4d2', '#3d8b5f', '#d8a23a', '#6a4c93', '#8a8f96', '#30343c', '#e07b39'];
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
        const one = mergeGeometries([bake(standGeom(n % 3 ? '#30343c' : '#4a5568'), SHIRTS[n % SHIRTS.length]), paintG(new THREE.CylinderGeometry(0.012, 0.02, 3.4, 4).rotateX(0.95).translate(0.18, 1.75, 1.55), '#2a2a2a'), paintG(new THREE.BoxGeometry(0.28, 0.3, 0.2).translate(0.45, 0.15, 0.1), n % 2 ? '#2e6f9e' : '#c9ccd0')])!;
        parts.push(one.rotateY(yaw).translate(px, y, pz)); n++;
      }
    }
  }
  const m = new THREE.Mesh(parts.length ? mergeGeometries(parts)! : new THREE.BufferGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = true; return m;
}
/** çay bahçesi: masalar, tabureler, oturan insanlar. Konumlar: [x, y, z, yaw] */
export function teaGardens(spots: number[][]) {
  const parts: THREE.BufferGeometry[] = []; let n = 0;
  for (const [x, y, z, yaw] of spots) {
    const one: THREE.BufferGeometry[] = [];
    for (let t = 0; t < 4; t++) {
      const tx = (t % 2) * 2.6 - 1.3, tz = Math.floor(t / 2) * 2.6;
      one.push(paintG(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 10).translate(tx, 0.72, tz), '#e8e2d2'), paintG(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 5).translate(tx, 0.36, tz), '#2b2d31'), paintG(new THREE.CylinderGeometry(0.035, 0.03, 0.09, 6).translate(tx + 0.12, 0.78, tz + 0.05), '#b3261e'), paintG(new THREE.CylinderGeometry(0.035, 0.03, 0.09, 6).translate(tx - 0.14, 0.78, tz - 0.08), '#b3261e'));
      for (let c = 0; c < 3; c++) { const a = c * 2.1 + t, sx = tx + Math.cos(a) * 0.85, sz = tz + Math.sin(a) * 0.85; one.push(paintG(new THREE.CylinderGeometry(0.17, 0.15, 0.44, 8).translate(sx, 0.22, sz), '#8a5a33')); if ((n + c + t) % 4 !== 0) one.push(bake(seatedGeom(), SHIRTS[(n + c * 2 + t) % SHIRTS.length]).rotateY(Math.atan2(tx - sx, tz - sz)).translate(sx, 0, sz)); }
    }
    parts.push(mergeGeometries(one)!.rotateY(yaw).translate(x, y, z)); n++;
  }
  const m = new THREE.Mesh(parts.length ? mergeGeometries(parts)! : new THREE.BufferGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = true; m.receiveShadow = true; return m;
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
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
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
    if (this.state === 'ground' && car.speed > 1.5 && Math.hypot(this.fx - car.x, this.fz - car.z) < 11) {
      this.state = 'fly'; this.t = 0; this.onFlush?.(); const away = Math.atan2(this.fz - car.z, this.fx - car.x);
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
