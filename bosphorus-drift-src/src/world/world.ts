// Gerçek Galata–Karaköy: arazi (pist çevresinde düzeltilmiş), sokaklar, binalar, ağaçlar, simge yapılar, deniz, gün batımı göğü.
import { inTram } from '../street';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import BWorker from './buildings.worker.ts?worker';
import { facadeMat, facadeUniforms } from './facade';
import { groundMat, seaPlane, skyDome, treeSet } from './kit';
import { NEW, paint } from '../look';
import type { Track } from '../track';
import { F_BRIDGE } from '../trackpath';

interface Grid { x0: number; z0: number; step: number; nx: number; nz: number }
interface Meta { grid: Grid; chunk: number; chunks: number[][]; palette: { walls: string[]; roofs: string[]; flats: string[] }; landmarks: { id: string; model: string; x: number; z: number; y: number; ry: number; s: number }[] }

export const SUN_DIR = new THREE.Vector3(-0.5, 0.74, 0.46).normalize(); // parlak öğle: güneybatıdan, yüksek

/** deneme sürümü harita verisini yayındaki klasörden okur */
export const DATA_BASE = import.meta.env.VITE_DATA || './';
export class WorldData {
  constructor(readonly meta: Meta, readonly ground: DataView, readonly buildings: ArrayBuffer, readonly trees: DataView, readonly roads: [number, number, number[]][]) {}
  static async load(base: string, onProgress: (p: number) => void) {
    let done = 0; const tick = <T>(p: Promise<T>) => p.then((v) => { onProgress(++done / 5); return v; });
    const [meta, g, b, t, r] = await Promise.all([
      tick(fetch(base + 'data/meta.json').then((x) => x.json())),
      tick(fetch(base + 'data/ground.bin').then((x) => x.arrayBuffer())),
      tick(fetch(base + 'data/buildings.bin').then((x) => x.arrayBuffer())),
      tick(fetch(base + 'data/trees.bin').then((x) => x.arrayBuffer())),
      tick(fetch(base + 'data/roads.json').then((x) => x.json())),
    ]);
    return new WorldData(meta, new DataView(g), b, new DataView(t), r);
  }
  /** ham arazi yüksekliği */
  H = (x: number, z: number) => {
    const g = this.meta.grid, fx = Math.min(Math.max((x - g.x0) / g.step, 0), g.nx - 1.001), fz = Math.min(Math.max((z - g.z0) / g.step, 0), g.nz - 1.001);
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, h = (a: number, b: number) => this.ground.getInt16(((j + b) * g.nx + i + a) * 2, true) / 100;
    return (h(0, 0) * (1 - u) + h(1, 0) * u) * (1 - v) + (h(0, 1) * (1 - u) + h(1, 1) * u) * v;
  };
  kind(x: number, z: number) {
    const g = this.meta.grid, i = Math.round((x - g.x0) / g.step), j = Math.round((z - g.z0) / g.step);
    if (i < 0 || j < 0 || i >= g.nx || j >= g.nz) return 1;
    return this.ground.getUint8(g.nx * g.nz * 2 + j * g.nx + i);
  }
}

export class World {
  readonly fine: Grid = { x0: -1100, z0: -800, step: 5, nx: 301, nz: 341 };
  readonly hm: Float32Array; // düzeltilmiş arazi (5 m)
  private hash = new Map<number, number[]>();
  sea!: THREE.Mesh; sky!: THREE.Mesh; skyMats: THREE.ShaderMaterial[] = [];
  readonly landmarks = new THREE.Group();
  private worker?: Worker;
  constructor(readonly scene: THREE.Scene, readonly data: WorldData, readonly track: Track, readonly mobile: boolean) {
    const T = track.T;
    for (let i = 0; i < T.n; i++) { const k = (Math.floor(T.x[i] / 20) + 4096) * 8192 + Math.floor(T.z[i] / 20) + 4096; (this.hash.get(k) || this.hash.set(k, []).get(k)!).push(i); }
    this.hm = this.buildHeights();
  }

  /** en yakın pist örneği (xz) */
  nearest(x: number, z: number, skipBridge = false) {
    const T = this.track.T, ci = Math.floor(x / 20), cj = Math.floor(z / 20); let bi = -1, bd = 1e18;
    for (let r = 1; r <= 2 && bi < 0; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) {
      const l = this.hash.get((ci + a + 4096) * 8192 + cj + b + 4096); if (!l) continue;
      for (const i of l) { if (skipBridge && T.flags[i] & F_BRIDGE) continue; const d = (x - T.x[i]) ** 2 + (z - T.z[i]) ** 2; if (d < bd) { bd = d; bi = i; } }
    }
    return { i: bi, d: Math.sqrt(bd) };
  }

  private buildHeights() {
    const F = this.fine, out = new Float32Array(F.nx * F.nz), T = this.track.T, tw = T.tower, D = this.data;
    for (let j = 0; j < F.nz; j++) for (let i = 0; i < F.nx; i++) {
      const x = F.x0 + i * F.step, z = F.z0 + j * F.step;
      let h = D.H(x, z);
      if (D.kind(x, z) === 1) { out[j * F.nx + i] = -3; continue; }
      // kule meydanı düz
      const dt = Math.hypot(x - tw.x, z - tw.z);
      if (dt < 72) { const k = sm((dt - 40) / 32); h = tw.y0 * (1 - k) + h * k; }
      const nb = this.nearest(x, z, true);
      if (nb.i >= 0) {
        const half = T.w[nb.i] / 2 + 2.6, k = sm((nb.d - half) / 20);
        h = (T.y[nb.i] - 0.3) * (1 - k) + h * k;
      }
      out[j * F.nx + i] = Math.max(0.6, h);
    }
    return out;
  }
  /** düzeltilmiş zemin yüksekliği */
  hAt(x: number, z: number) {
    const F = this.fine, fx = Math.min(Math.max((x - F.x0) / F.step, 0), F.nx - 1.001), fz = Math.min(Math.max((z - F.z0) / F.step, 0), F.nz - 1.001);
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, h = this.hm, n = F.nx;
    return (h[j * n + i] * (1 - u) + h[j * n + i + 1] * u) * (1 - v) + (h[(j + 1) * n + i] * (1 - u) + h[(j + 1) * n + i + 1] * u) * v;
  }

  async build(onStep: (msg: string, frac: number) => void) {
    const wait = () => new Promise((r) => setTimeout(r, 0));
    this.buildSky(); this.buildSea(); this.buildTerrain(); onStep('Sokaklar çiziliyor…', 0.12); await wait();
    this.buildRoads(); this.buildTrees(); onStep('Binalar yükseliyor…', 0.22); await wait();
    let lm = 0, bd = 0; const tell = () => onStep(bd < 1 ? `Binalar yükseliyor… ` : 'Galata Kulesi yerleşiyor…', 0.22 + bd * 0.68 + lm * 0.1);
    await Promise.all([this.buildBuildings((f) => { bd = f; tell(); }), this.loadLandmarks((f) => { lm = f; tell(); })]);
  }

  private buildSky() { this.sky = skyDome(this.scene, this.skyMats, SUN_DIR); }

  private buildSea() { this.sea = seaPlane(this.scene, SUN_DIR); this.skyMats.push(this.sea.material as THREE.ShaderMaterial); }
  private buildTerrain() {
    const F = this.fine, D = this.data, T = this.track.T, tw = T.tower, g = new THREE.PlaneGeometry((F.nx - 1) * F.step, (F.nz - 1) * F.step, F.nx - 1, F.nz - 1);
    g.rotateX(-Math.PI / 2); g.translate(F.x0 + ((F.nx - 1) * F.step) / 2, 0, F.z0 + ((F.nz - 1) * F.step) / 2);
    const pos = g.attributes.position as THREE.BufferAttribute, w = new Float32Array(pos.count * 3);
    for (let k = 0; k < pos.count; k++) {
      const x = pos.getX(k), z = pos.getZ(k), i = Math.round((x - F.x0) / F.step), j = Math.round((z - F.z0) / F.step); pos.setY(k, this.hm[j * F.nx + i]);
      const kd = D.kind(x, z), nb = this.nearest(x, z), near = nb.i >= 0 ? 1 - sm((nb.d - T.w[nb.i] / 2 - 7) / 9) : 0, n = Math.sin(x * 0.11) * Math.sin(z * 0.13) + 0.6 * Math.sin(x * 0.043 + z * 0.061), plaza = Math.hypot(x - tw.x, z - tw.z) < 46;
      let gr = kd === 2 ? 1 : kd === 3 ? 0 : n > 0.62 ? 0.9 : 0.12, dr = kd === 2 ? 0 : n < -0.75 ? 0.8 : 0.1; if (plaza) { gr = 0; dr = 0; }
      gr *= 1 - near * (kd === 2 ? 0.55 : 0.9); dr *= 1 - near * 0.8; w.set([gr, dr, near], k * 3);
    }
    g.setAttribute('aw', new THREE.BufferAttribute(w, 3)); g.computeVertexNormals();
    const m = groundMat();
    // karo karo: yalnız kadrajdaki parça işlenir
    const nx = F.nx - 1, nz = F.nz - 1, K = 40, ix = g.index!; for (let tz = 0; tz < nz; tz += K) for (let tx2 = 0; tx2 < nx; tx2 += K) {
      const I: number[] = []; let y0 = 1e9, y1 = -1e9; const w = Math.min(K, nx - tx2), h = Math.min(K, nz - tz), P = g.attributes.position; for (let j = tz; j < tz + h; j++) for (let i = tx2; i < tx2 + w; i++) { const o = (j * nx + i) * 6; for (let q = 0; q < 6; q++) { const v = ix.getX(o + q); I.push(v); const y = P.getY(v); if (y < y0) y0 = y; if (y > y1) y1 = y; } }
      const t = new THREE.BufferGeometry(); for (const [k, v] of Object.entries(g.attributes)) t.setAttribute(k, v as THREE.BufferAttribute); t.setIndex(I); const cx = F.x0 + (tx2 + w / 2) * F.step, cz = F.z0 + (tz + h / 2) * F.step; t.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, (y0 + y1) / 2, cz), Math.hypot((w * F.step) / 2, (h * F.step) / 2, (y1 - y0) / 2) + 1);
      const me = new THREE.Mesh(t, m); me.receiveShadow = true; me.renderOrder = 1; this.scene.add(me);
    }
  }
  private buildRoads() {
    const pos: number[] = [], idx: number[] = [], T = this.track.T;
    for (const [code, w0, c] of this.data.roads) {
      const w = Math.max(3, w0) / 2;
      for (let i = 0; i + 3 < c.length; i += 2) {
        const ax = c[i], az = c[i + 1], bx = c[i + 2], bz = c[i + 3], L = Math.hypot(bx - ax, bz - az); if (L < 0.5) continue;
        const n = Math.ceil(L / 4), ux = (bx - ax) / L, uz = (bz - az) / L, rx = -uz * w, rz = ux * w;
        for (let k = 0; k < n; k++) {
          const x0 = ax + ux * (L * k / n), z0 = az + uz * (L * k / n), x1 = ax + ux * (L * (k + 1) / n), z1 = az + uz * (L * (k + 1) / n);
          const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, nb = this.nearest(mx, mz);
          if (nb.i >= 0 && nb.d < T.w[nb.i] / 2 + w + 1.5 && !(T.flags[nb.i] & F_BRIDGE)) continue;
          if (this.data.kind(mx, mz) === 1) continue;
          const o = pos.length / 3, y = (x: number, z: number) => this.hAt(x, z) + 0.07;
          pos.push(x0 - rx, y(x0 - rx, z0 - rz), z0 - rz, x0 + rx, y(x0 + rx, z0 + rz), z0 + rz, x1 + rx, y(x1 + rx, z1 + rz), z1 + rz, x1 - rx, y(x1 - rx, z1 - rz), z1 - rz);
          idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
        }
      }
      void code;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    // ters sarmalı yüzleri yukarı çevir
    const nor = g.attributes.normal as THREE.BufferAttribute; for (let k = 0; k < nor.count; k++) if (nor.getY(k) < 0) nor.setXYZ(k, -nor.getX(k), -nor.getY(k), -nor.getZ(k));
    const m = new THREE.Mesh(g, paint(new THREE.MeshLambertMaterial({ color: 0xb9a6b4, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), { det: 'pave', scale: 0.42, own: true }));
    m.receiveShadow = true; this.scene.add(m);
  }

  private buildTrees() {
    const D = this.data, pts: [number, number, number][] = [];
    for (let p = 0; p + 10 <= D.trees.byteLength; p += 10) pts.push([D.trees.getFloat32(p, true), D.trees.getFloat32(p + 4, true), D.trees.getUint8(p + 8) / 100]);
    // pist kenarına ek ağaçlar
    const T = this.track.T; let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < T.n; i += 13) {
      if (T.flags[i] & (F_BRIDGE | 2)) continue;
      const sd = rnd() < 0.5 ? -1 : 1, d = sd * (T.w[i] / 2 + 5 + rnd() * 3); pts.push([T.x[i] - T.tz[i] * d, T.z[i] + T.tx[i] * d, 1]);
    }
    const ok = pts.filter(([x, z]) => { const nb = this.nearest(x, z); return !(nb.i >= 0 && nb.d < T.w[nb.i] / 2 + (inTram(nb.i) ? 6.6 : 3.2)) && this.data.kind(x, z) !== 1; });
    this.paintedTrees(ok, rnd);
  }

  /** çınar, servi, erguvan ve zeytin: yaprak dokulu yuvarlak taçlar, kıvrık gövde, köşe gölgesi */
  private paintedTrees(ok: [number, number, number][], rnd: () => number) {
    const { kinds, leaf: lm, bark, trunk: tg } = treeSet(this.uT), m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
    const pick = ok.map(([x, z]) => { const r = rnd(); return this.data.kind(x, z) === 2 ? (r < 0.5 ? 0 : r < 0.68 ? 1 : r < 0.84 ? 2 : 3) : r < 0.55 ? 0 : r < 0.75 ? 1 : r < 0.85 ? 2 : 3; });
    const tm = new THREE.InstancedMesh(tg, bark, ok.length); let ti = 0;
    kinds.forEach((K, kk) => {
      const list = ok.filter((_, i) => pick[i] === kk); if (!list.length) return; const im = new THREE.InstancedMesh(K.g, lm, list.length);
      list.forEach(([x, z, s0], k) => { const s = (1.5 + rnd() * 0.8) * Math.max(0.8, Math.min(1.35, s0 || 1)) * (kk === 2 ? 0.8 : 1), y = this.hAt(x, z), H = K.h * (0.85 + s * 0.12); q.setFromAxisAngle(up, rnd() * 6.28); m.compose(new THREE.Vector3(x, y + H + (kk === 2 ? 0 : s * 0.35), z), q, new THREE.Vector3(s, s * (0.95 + rnd() * 0.15), s)); im.setMatrixAt(k, m); im.setColorAt(k, c.setRGB(0.88 + rnd() * 0.24, 0.90 + rnd() * 0.2, 0.86 + rnd() * 0.2)); m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(K.tr, (H + s * 0.3) / 3.1, K.tr)); tm.setMatrixAt(ti++, m); });
      im.userData.lo = K.lo; im.userData.loAt = 70; im.castShadow = true; im.receiveShadow = false; im.frustumCulled = false; this.scene.add(im);
    });
    tm.userData.far = 520; tm.castShadow = true; tm.receiveShadow = true; tm.frustumCulled = false; this.scene.add(tm);
  }
  private uT = { value: 0 };

  private buildBuildings(onProgress: (f: number) => void) {
    const D = this.data, T = this.track.T, trk = new Float32Array(T.n * 3), tw = T.tower;
    let n = 0;
    for (let i = 0; i < T.n; i += 2) { trk[n * 3] = T.x[i]; trk[n * 3 + 1] = T.z[i]; trk[n * 3 + 2] = T.w[i] / 2 + (T.flags[i] & F_BRIDGE ? 5.5 : 6.4); n++; }
    // kule meydanı
    for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; for (const r of [8, 22, 34]) { if (n * 3 + 2 >= trk.length) break; trk[n * 3] = tw.x + Math.cos(a) * r; trk[n * 3 + 1] = tw.z + Math.sin(a) * r; trk[n * 3 + 2] = 14; n++; } }
    const F = this.fine;
    const w = (this.worker = new BWorker());
    w.postMessage({ type: 'init', buf: D.buildings, index: D.meta.chunks, palette: D.meta.palette, keep: { gx0: F.x0, gz0: F.z0, step: F.step, nx: F.nx, nz: F.nz, h: this.hm, trk: trk.subarray(0, n * 3) }, fresh: NEW });
    const mat = facadeMat();
    // gölge için basit kütleler: ayrıntılı cephe yerine bunlar gölge haritasına çizilir (telefonda da bina gölgesi)
    const ghost = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }); facadeUniforms.uNight.value = 0.42;
    const chunks = D.meta.chunks.map((r, ci) => ({ ci, cx: (r[0] + 0.5) * D.meta.chunk, cz: (r[1] + 0.5) * D.meta.chunk }));
    // pistten uzaklığa göre detay
    const lodOf = (cx: number, cz: number) => { let best = 1e9; for (let i = 0; i < T.n; i += 20) best = Math.min(best, Math.hypot(cx - T.x[i], cz - T.z[i])); return best < (this.mobile ? 160 : 230) ? (best < 90 && !this.mobile ? 0 : 1) : 2; };
    let pending = chunks.length;
    return new Promise<void>((res) => {
      w.onmessage = (e) => {
        const d = e.data as { pos: Float32Array; nor: Float32Array; col: Float32Array; fac: Float32Array; sh: Float32Array; lod: number };
        if (d.pos.length) {
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.BufferAttribute(d.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(d.nor, 3));
          g.setAttribute('color', new THREE.BufferAttribute(d.col, 3)); g.setAttribute('fac', new THREE.BufferAttribute(d.fac, 4));
          g.computeBoundingSphere();
          const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; m.castShadow = !NEW && d.lod < 2 && !this.mobile; m.receiveShadow = true; this.scene.add(m);
          if (NEW && d.sh.length) { const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(d.sh, 3)); const sm2 = new THREE.Mesh(sg, ghost); sm2.matrixAutoUpdate = false; sm2.castShadow = true; sm2.renderOrder = 50; this.scene.add(sm2); }
        }
        onProgress(1 - (pending - 1) / chunks.length);
        if (--pending === 0) { w.terminate(); res(); }
      };
      for (const c of chunks) w.postMessage({ type: 'build', id: c.ci, chunk: c.ci, lod: lodOf(c.cx, c.cz) });
    });
  }

  private async loadLandmarks(onProgress: (f: number) => void) {
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const mat = paint(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), { det: 'stone', scale: 0.34, amt: 0.9 });
    for (const L of this.data.meta.landmarks) {
      try {
        const gltf = await loader.loadAsync(`${DATA_BASE}models/${L.model}`);
        const node = gltf.scene.getObjectByName('LOD0') || gltf.scene;
        node.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.material = mat; m.castShadow = true; m.receiveShadow = true; if (!m.geometry.getAttribute('color')) { const a = new Float32Array(m.geometry.attributes.position.count * 3).fill(0.85); m.geometry.setAttribute('color', new THREE.BufferAttribute(a, 3)); } } });
        const y = L.id === 'galata' ? this.track.T.tower.y0 - 0.2 : this.hAt(L.x, L.z) - 0.3;
        node.position.set(L.x, y, L.z); node.rotation.y = L.ry; node.scale.setScalar(L.s);
        this.landmarks.add(node);
      } catch (e) { console.warn('model', L.id, e); }
      onProgress((this.data.meta.landmarks.indexOf(L) + 1) / this.data.meta.landmarks.length);
    }
    this.scene.add(this.landmarks);
  }

  update(time: number) { this.uT.value = time; for (const m of this.skyMats) if (m.uniforms.t) m.uniforms.t.value = time; }
}

function sm(t: number) { const k = Math.min(1, Math.max(0, t)); return k * k * (3 - 2 * k); }
