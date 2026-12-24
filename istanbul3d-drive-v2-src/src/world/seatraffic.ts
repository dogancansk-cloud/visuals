// Deniz trafiği: balıkçı tekneleri (demirli ve gezen), deniz taksileri, gezi tekneleri, yelkenliler, yük gemileri.
// Rotalar vapurların su ızgarası üzerinden bulunur; tekne karaya çıkmaz, köprü altından geçmez.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { KIND_WATER, type Ground } from './ground';
import { tint, unflip, boatMaterial, wakeMaterial, type WaterNav } from './ferries';

const GLASS = '#0c1420'; // gece ışıyan cam rengi (boatMaterial bu tonu tanır)
function hull(hw: number, len: number, y0: number, h: number, hex: string, bow = 0.3) {
  const s = new THREE.Shape(), a = len * (0.5 - bow);
  s.moveTo(-hw, -len * 0.45); s.lineTo(-hw, a); s.quadraticCurveTo(-hw, len * 0.42, 0, len * 0.5); s.quadraticCurveTo(hw, len * 0.42, hw, a); s.lineTo(hw, -len * 0.45); s.quadraticCurveTo(hw * 0.9, -len * 0.5, 0, -len * 0.5); s.quadraticCurveTo(-hw * 0.9, -len * 0.5, -hw, -len * 0.45);
  return tint(unflip(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 5 }).rotateX(-Math.PI / 2).scale(1, 1, -1).translate(0, y0, 0)), hex);
}
const box = (w: number, h: number, l: number, y: number, z: number, hex: string, x = 0) => tint(new THREE.BoxGeometry(w, h, l).translate(x, y, z), hex);
const cyl = (r: number, h: number, y: number, z: number, hex: string, x = 0) => tint(new THREE.CylinderGeometry(r, r, h, 6).translate(x, y, z), hex);
/** iki yüzlü üçgen yelken (x = 0 düzleminde) */
function sail(pts: number[][], hex: string) {
  const g = new THREE.BufferGeometry(); const [a, b, c] = pts; g.setAttribute('position', new THREE.Float32BufferAttribute([0.02, a[0], a[1], 0.02, b[0], b[1], 0.02, c[0], c[1], -0.02, a[0], a[1], -0.02, c[0], c[1], -0.02, b[0], b[1]], 3)); g.computeVertexNormals(); return tint(g, hex);
}
function fishingGeom() { // 7,5 m ahşap balıkçı teknesi
  return mergeGeometries([hull(1.3, 7.5, -0.35, 0.75, '#f2efe6'), hull(1.36, 7.6, 0.4, 0.22, '#2b6ea8'), box(1.5, 1.15, 1.7, 1.15, -1.4, '#f2efe6'), box(1.54, 0.4, 1.3, 1.35, -1.35, GLASS), box(1.7, 0.08, 1.9, 1.76, -1.4, '#d7d2c4'), cyl(0.04, 2.6, 2.0, 0.9, '#6b5a48'), box(0.9, 0.3, 1.1, 0.75, 1.6, '#c9772e')])!;
}
function taxiGeom() { // 9 m sarı deniz taksi
  return mergeGeometries([hull(1.45, 9, -0.3, 0.8, '#f1c21b', 0.38), hull(1.5, 9.1, 0.5, 0.18, '#1b1b1d', 0.38), box(2.2, 0.9, 3.6, 1.1, -0.8, '#f4f1e8'), box(2.24, 0.42, 3.2, 1.2, -0.8, GLASS), box(2.3, 0.08, 3.8, 1.6, -0.8, '#f1c21b'), box(1.9, 0.5, 0.08, 1.1, 1.05, GLASS)])!;
}
function tourGeom() { // 22 m iki katlı gezi teknesi
  const parts = [hull(2.9, 22, -0.5, 1.0, '#1d2733'), hull(3.0, 22.2, 0.5, 1.0, '#f4f1ea'), hull(3.03, 22.3, 0.95, 0.18, '#b3261e'), box(5.2, 1.9, 13, 2.45, -1.5, '#f4f1ea'), box(5.26, 0.8, 12, 2.6, -1.5, GLASS), box(5.6, 0.12, 14, 3.46, -1.5, '#d9d5c8'), box(5.4, 0.1, 11, 5.4, -2, '#b3261e'), box(2.4, 1.5, 2.4, 4.25, 3.6, '#f4f1ea'), box(2.44, 0.6, 2.0, 4.4, 3.7, GLASS)];
  for (const x of [-2.6, 2.6]) for (const z of [-7, -3.5, 0, 3]) parts.push(cyl(0.05, 1.9, 4.45, z, '#d9d5c8', x));
  return mergeGeometries(parts)!;
}
function sailGeom() { // 11 m yelkenli
  return mergeGeometries([hull(1.5, 11, -0.3, 0.9, '#f6f4ee', 0.4), hull(1.54, 11.1, 0.6, 0.12, '#1f3f66', 0.4), box(1.7, 0.5, 3.4, 0.95, -0.6, '#f6f4ee'), box(1.74, 0.2, 2.8, 1.0, -0.6, GLASS), cyl(0.07, 13, 7.1, 0.9, '#c8c8c4'), box(0.08, 0.08, 4.6, 1.9, -1.4, '#c8c8c4'),
    sail([[2.0, 0.8], [13.3, 0.8], [2.0, -3.6]], '#f7f5ef'), sail([[1.4, 1.1], [11.5, 1.0], [1.2, 5.2]], '#efeee6')])!;
}
function cargoGeom(seed: number) { // 110 m konteyner gemisi
  const rnd = (i: number) => { const v = Math.sin(i * 91.7 + seed * 13.3) * 43758.5; return v - Math.floor(v); };
  const parts = [hull(8, 110, -1.2, 2.2, '#7a1f1c', 0.16), hull(8.1, 110.4, 1.0, 3.6, seed % 2 ? '#1f2a38' : '#22262b', 0.16), box(15.6, 0.3, 96, 4.75, -3, '#5d6166'),
    box(13, 11, 9, 10.3, -44, '#f0eee8'), box(13.1, 0.8, 8, 13.6, -44, GLASS), box(13.1, 0.8, 8, 11.2, -44, GLASS), box(13.1, 0.8, 8, 8.8, -44, GLASS), box(17, 0.5, 5, 15.9, -43, '#f0eee8'), cyl(1.4, 4.5, 18, -47, seed % 2 ? '#c9772e' : '#1d5fb4'), cyl(0.12, 9, 9.4, 46, '#d9d5c8')];
  const COL = ['#b3402a', '#2f6f9f', '#3f8f5a', '#d8a531', '#8a8f96', '#a34d7a', '#d9d5c8'];
  let q = 0; for (let z = -32; z <= 38; z += 6.6) for (const x of [-5.4, -1.8, 1.8, 5.4]) { const n = 1 + Math.floor(rnd(q++) * 3.4); for (let k = 0; k < n; k++) parts.push(box(3.3, 2.5, 6.1, 6.2 + k * 2.55, z, COL[Math.floor(rnd(q++ * 3 + k) * COL.length)], x)); }
  return mergeGeometries(parts)!;
}

interface Kind { geom: THREE.BufferGeometry; v: number; turn: number; len: number; bob: number; wake: [number, number, number] | null; wide: boolean; heel: number }
interface Boat { k: Kind; path: number[]; cum: number[]; len: number; s: number; v: number; obj: THREE.Group; ph: number; end: number; edge: boolean }

const DI = [1, -1, 0, 0, 1, 1, -1, -1], DJ = [0, 0, 1, -1, 1, -1, 1, -1]; // komşu hücreler

export class SeaTraffic {
  readonly group = new THREE.Group();
  private boats: Boat[] = []; private wide: Uint8Array; private near: Uint8Array = new Uint8Array(0); private edges: number[] = []; private prev = new Int32Array(0); private dist = new Int32Array(0); private queue = new Int32Array(0);
  private anchored: THREE.InstancedMesh; private anch: number[][] = []; private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private P = new THREE.Vector3(); private S = new THREE.Vector3(1, 1, 1);
  constructor(G: Ground, private nav: WaterNav, piers: { x: number; z: number }[], amount: number) {
    const { ok, nx, nz } = nav, mat = boatMaterial(), wakeMat = wakeMaterial();
    // geniş su: kıyıdan iki hücre (80 m) daha uzak (büyük gemiler için)
    let w = ok; for (let it = 0; it < 2; it++) { const o = new Uint8Array(nx * nz); for (let j = 1; j < nz - 1; j++) for (let i = 1; i < nx - 1; i++) { let a = w[j * nx + i]; for (let dj = -1; dj <= 1 && a; dj++) for (let di = -1; di <= 1; di++) if (!w[(j + dj) * nx + i + di]) { a = 0; break; } o[j * nx + i] = a; } w = o; }
    this.wide = w;
    // en büyük su parçası (açık deniz) ve harita kenarındaki geniş su hücreleri
    const lab = new Int32Array(nx * nz).fill(-1); const sizes: number[] = [];
    for (let c = 0; c < nx * nz; c++) { if (!ok[c] || lab[c] >= 0) continue; const id = sizes.length; let n = 0; const q = [c]; lab[c] = id; for (let h = 0; h < q.length; h++) { const cc = q[h]; n++; const i = cc % nx, j = (cc / nx) | 0; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= nx || jj >= nz) continue; const m = jj * nx + ii; if (ok[m] && lab[m] < 0) { lab[m] = id; q.push(m); } } } sizes.push(n); }
    const main = sizes.indexOf(Math.max(...sizes, 0));
    const cells: number[] = [], small: number[] = []; for (let c = 0; c < nx * nz; c++) { if (!ok[c]) continue; if (lab[c] === main) cells.push(c); else if (sizes[lab[c]] > 60) small.push(c); }
    for (let c = 0; c < nx * nz; c++) { const i = c % nx, j = (c / nx) | 0; if (w[c] && lab[c] === main && (i < 3 || j < 3 || i > nx - 4 || j > nz - 4)) this.edges.push(c); }
    if (!cells.length) { this.anchored = new THREE.InstancedMesh(new THREE.BufferGeometry(), mat, 1); this.anchored.count = 0; return; }
    const K: Record<string, Kind> = {
      fish: { geom: fishingGeom(), v: 2.4, turn: 0.9, len: 7.5, bob: 0.1, wake: [3, 12, -9], wide: false, heel: 0 },
      taxi: { geom: taxiGeom(), v: 11, turn: 1.3, len: 9, bob: 0.12, wake: [5, 30, -19], wide: false, heel: 0 },
      tour: { geom: tourGeom(), v: 5, turn: 0.7, len: 22, bob: 0.1, wake: [9, 40, -30], wide: false, heel: 0 },
      sail: { geom: sailGeom(), v: 3.2, turn: 0.6, len: 11, bob: 0.1, wake: [3, 14, -12], wide: false, heel: 0.12 },
      cargo0: { geom: cargoGeom(0), v: 5.5, turn: 0.22, len: 110, bob: 0.03, wake: [22, 120, -112], wide: true, heel: 0 },
      cargo1: { geom: cargoGeom(1), v: 5.0, turn: 0.22, len: 110, bob: 0.03, wake: [22, 120, -112], wide: true, heel: 0 },
    };
    // kıyıya yakın su (karaya en çok ~600 m): küçük tekneler burada dolaşır ki sahilden görünsünler
    { const dl = new Int16Array(nx * nz).fill(-1), q: number[] = []; for (let c = 0; c < nx * nz; c++) if (!ok[c]) { dl[c] = 0; q.push(c); }
      for (let h = 0; h < q.length; h++) { const c = q[h], i = c % nx, j = (c / nx) | 0; if (dl[c] >= 15) continue; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= nx || jj >= nz) continue; const m = jj * nx + ii; if (dl[m] < 0) { dl[m] = dl[c] + 1; q.push(m); } } }
      // harita kenarı kara sayılmasın: yalnız gerçekten karaya yakın hücreler
      const land = (c: number) => { const i = c % nx, j = (c / nx) | 0; for (let a = 0; a < 8; a++) { const x = nav.x0 + (i + 0.5) * nav.ST + Math.cos(a * 0.785) * 520, z = nav.z0 + (j + 0.5) * nav.ST + Math.sin(a * 0.785) * 520; if (G.kindAt(x, z) !== KIND_WATER && x > G.bounds[0] + 60 && x < G.bounds[2] - 60 && z > G.bounds[1] + 60 && z < G.bounds[3] - 60) return true; } return false; };
      this.near = new Uint8Array(nx * nz); for (const c of cells) if (dl[c] > 0 && dl[c] <= 15 && land(c)) this.near[c] = 1; }
    const nearCells = cells.filter((c) => this.near[c]); const sea = nearCells.length > 30 ? nearCells : cells;
    const pick = (a: number[]) => a[Math.floor(Math.random() * a.length)];
    const add = (k: Kind, start: number, edge = false) => {
      const obj = new THREE.Group(), m = new THREE.Mesh(k.geom, mat); m.castShadow = k.len > 15; obj.add(m);
      if (k.wake) { const wk = new THREE.Mesh(new THREE.PlaneGeometry(k.wake[0], k.wake[1]).rotateX(-Math.PI / 2).translate(0, 0.08, k.wake[2]), wakeMat); wk.renderOrder = 2; obj.add(wk); }
      const b: Boat = { k, path: [], cum: [], len: 0, s: 0, v: k.v, obj, ph: Math.random() * 6, end: start, edge };
      if (!this.route(b)) return; b.s = Math.random() * b.len * 0.8;
      { const p = this.at(b); obj.position.set(p[0], 0.1, p[1]); obj.rotation.y = p[2]; }
      this.group.add(obj); this.boats.push(b);
    };
    const n = (x: number) => Math.max(1, Math.round(x * amount));
    for (let i = 0; i < n(5); i++) add(K.fish, pick(sea));
    for (let i = 0; i < n(4); i++) add(K.taxi, pick(sea));
    for (let i = 0; i < n(3); i++) add(K.tour, pick(sea));
    for (let i = 0; i < n(4); i++) add(K.sail, pick(sea));
    if (small.length) { add(K.fish, pick(small)); add(K.taxi, pick(small)); add(K.fish, pick(small)); } // Haliç'in içi
    if (this.edges.length > 4) { add(K.cargo0, pick(this.edges), true); add(K.cargo1, pick(this.edges), true); }
    // demirli balıkçı tekneleri: kıyıya yakın, iskelelerden uzak
    const [bx0, bz0, bx1, bz1] = G.bounds; const wat = (x: number, z: number) => G.kindAt(x, z) === KIND_WATER;
    for (let tries = 0; tries < 6000 && this.anch.length < Math.round(30 * amount); tries++) {
      const x = bx0 + Math.random() * (bx1 - bx0), z = bz0 + Math.random() * (bz1 - bz0); if (!wat(x, z)) continue;
      let clear = true, land = false; for (let a = 0; a < 8; a++) { const cx = Math.cos(a * 0.785), cz = Math.sin(a * 0.785); if (!wat(x + cx * 18, z + cz * 18) || !wat(x + cx * 32, z + cz * 32)) { clear = false; break; } if (!wat(x + cx * 85, z + cz * 85)) land = true; }
      if (!clear || !land) continue; if (piers.some((p) => Math.hypot(p.x - x, p.z - z) < 150) || this.anch.some((p) => Math.hypot(p[0] - x, p[1] - z) < 45)) continue;
      this.anch.push([x, z, Math.random() * 6.28, Math.random() * 6]);
    }
    this.anchored = new THREE.InstancedMesh(K.fish.geom, mat, Math.max(1, this.anch.length)); this.anchored.count = this.anch.length; this.anchored.frustumCulled = false;
    const TINT = ['#ffffff', '#ffe9e2', '#e6f1ff', '#eaf7e6', '#fff4d8']; this.anch.forEach((_, i) => this.anchored.setColorAt(i, new THREE.Color(TINT[i % TINT.length])));
    this.group.add(this.anchored);
  }
  /** teknenin bulunduğu hücreden yeni bir hedefe rota (su ızgarasında en kısa yol, sonra yumuşatılır) */
  private route(b: Boat): boolean {
    const { nx, nz, x0, z0, ST } = this.nav, ok = b.k.wide ? this.wide : this.nav.ok;
    let a = b.end;
    if (b.edge && b.len > 0) { // yük gemisi haritadan çıktı: başka bir kenardan yeniden girer
      for (let t = 0; t < 30; t++) { const c = this.edges[Math.floor(Math.random() * this.edges.length)]; if (Math.hypot((c % nx) - (a % nx), ((c / nx) | 0) - ((a / nx) | 0)) > 40) { a = c; break; } }
    }
    if (!ok[a]) return false;
    // oyun sırasında çalışır: diziler bir kez ayrılır, yeniden kullanılır
    const N = nx * nz; if (this.prev.length !== N) { this.prev = new Int32Array(N); this.dist = new Int32Array(N); this.queue = new Int32Array(N); } const { prev, dist, queue } = this; let n = 1; prev.fill(-2); prev[a] = -1; dist[a] = 0; queue[0] = a;
    for (let h = 0; h < n; h++) { const c = queue[h], i = c % nx; for (let k = 0; k < 8; k++) { if ((i === 0 && DI[k] < 0) || (i === nx - 1 && DI[k] > 0)) continue; const m = c + DI[k] + DJ[k] * nx; if (m < 0 || m >= N || !ok[m] || prev[m] !== -2) continue; prev[m] = c; dist[m] = dist[c] + 1; queue[n++] = m; } }
    const q = queue.subarray(0, n); let cand: ArrayLike<number> = b.edge ? this.edges.filter((c) => prev[c] !== -2 && dist[c] > 40) : q.filter((c) => dist[c] > 14 && this.near[c] === 1);
    if (!cand.length && !b.edge) cand = q.filter((c) => dist[c] > 14);
    if (!cand.length) { if (n < 8) return false; cand = q.slice(Math.floor(n * 0.7)); }
    const dst = cand[Math.floor(Math.random() * cand.length)];
    let pts: number[][] = []; for (let c = dst; c >= 0; c = prev[c]) pts.push([x0 + ((c % nx) + 0.5) * ST, z0 + (((c / nx) | 0) + 0.5) * ST]); pts.reverse();
    if (pts.length < 2) return false;
    if (b.len > 0 && !b.edge) pts[0] = [b.obj.position.x, b.obj.position.z]; // olduğu yerden devam
    for (let it = 0; it < 3; it++) { const o = [pts[0]]; for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], r = pts[i + 1]; o.push([p[0] * 0.75 + r[0] * 0.25, p[1] * 0.75 + r[1] * 0.25], [p[0] * 0.25 + r[0] * 0.75, p[1] * 0.25 + r[1] * 0.75]); } o.push(pts[pts.length - 1]); pts = o; }
    const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    b.path = pts.flat(); b.cum = cum; b.len = cum[cum.length - 1]; b.s = 0; b.end = dst; return b.len > 1;
  }
  private at(b: Boat): [number, number, number] {
    let lo = 0, hi = b.cum.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (b.cum[m] <= b.s) lo = m; else hi = m - 1; } const k = Math.min(lo, b.cum.length - 2), u = (b.s - b.cum[k]) / (b.cum[k + 1] - b.cum[k] || 1);
    const ax = b.path[2 * k], az = b.path[2 * k + 1], bx = b.path[2 * k + 2], bz = b.path[2 * k + 3];
    return [ax + (bx - ax) * u, az + (bz - az) * u, Math.atan2(bx - ax, bz - az)];
  }
  /** others: vapurlar gibi yol verilecek öbür tekneler */
  update(dt: number, t: number, others: THREE.Object3D[]) {
    for (const b of this.boats) {
      const o = b.obj, k = b.k, sy = Math.sin(o.rotation.y), cy = Math.cos(o.rotation.y);
      // önünde tekne varsa yavaşla (büyük gemiye küçükler yol verir)
      let tv = k.v; const ahead = (x: number, z: number, r: number) => { const dx = x - o.position.x, dz = z - o.position.z, al = dx * sy + dz * cy; if (al > 0 && al < k.len * 1.2 + r + 30 && Math.abs(dx * cy - dz * sy) < r + 8) tv = Math.min(tv, k.v * 0.15); };
      if (!k.wide) { for (const c of this.boats) if (c !== b && (c.k.len >= k.len)) ahead(c.obj.position.x, c.obj.position.z, c.k.len * 0.5); for (const f of others) ahead(f.position.x, f.position.z, 18); }
      b.v += (tv - b.v) * Math.min(1, dt * 0.8); b.s += b.v * dt;
      if (b.s >= b.len) { const jump = b.edge; if (!this.route(b)) b.s = 0; if (jump) { const p = this.at(b); o.position.set(p[0], 0.1, p[1]); o.rotation.y = p[2]; } }
      const p = this.at(b); o.position.set(p[0], 0.1 + Math.sin(t * 1.1 + b.ph) * k.bob, p[1]);
      let d = p[2] - o.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); const turn = d * Math.min(1, dt * k.turn); o.rotation.y += turn;
      // dalgada yalpa; yelkenli rüzgâra yatar, sürat teknesi dönüşte yatar
      o.rotation.z = Math.sin(t * 0.9 + b.ph) * (k.len > 50 ? 0.004 : 0.03) + (k.turn > 1 ? -turn / Math.max(dt, 1e-3) * 0.25 : 0) + k.heel;
      o.rotation.x = Math.sin(t * 1.3 + b.ph * 2) * (k.len > 50 ? 0.002 : 0.015) - (k.turn > 1 ? 0.03 * b.v / k.v : 0);
      if (o.children[1]) o.children[1].visible = b.v > k.v * 0.3;
    }
    for (let i = 0; i < this.anch.length; i++) {
      const a = this.anch[i]; this.e.set(Math.sin(t * 1.2 + a[3]) * 0.03, a[2] + Math.sin(t * 0.13 + a[3]) * 0.25, Math.sin(t * 0.9 + a[3] * 2) * 0.05, 'YXZ'); this.q.setFromEuler(this.e);
      this.P.set(a[0], 0.05 + Math.sin(t * 1.1 + a[3]) * 0.08, a[1]); this.M.compose(this.P, this.q, this.S); this.anchored.setMatrixAt(i, this.M);
    }
    this.anchored.instanceMatrix.needsUpdate = true;
  }
}
