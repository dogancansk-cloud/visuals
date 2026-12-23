// Gerçek Galata–Karaköy: arazi (pist çevresinde düzeltilmiş), sokaklar, binalar, ağaçlar, simge yapılar, deniz, gün batımı göğü.
import { inTram } from '../street';
import * as THREE from 'three';
import { todU, TOD_GLSL } from '../tod';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import BWorker from './buildings.worker.ts?worker';
import { facadeMat, facadeUniforms } from './facade';
import { NEW, TX, MEAN, own, paint, vertexAO, shadeColor } from '../look';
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
  private hash = new Map<string, number[]>();
  sea!: THREE.Mesh; sky!: THREE.Mesh; skyMats: THREE.ShaderMaterial[] = [];
  readonly landmarks = new THREE.Group();
  private worker?: Worker;
  constructor(readonly scene: THREE.Scene, readonly data: WorldData, readonly track: Track, readonly mobile: boolean) {
    const T = track.T;
    for (let i = 0; i < T.n; i++) { const k = `${Math.floor(T.x[i] / 20)},${Math.floor(T.z[i] / 20)}`; (this.hash.get(k) || this.hash.set(k, []).get(k)!).push(i); }
    this.hm = this.buildHeights();
  }

  /** en yakın pist örneği (xz) */
  nearest(x: number, z: number, skipBridge = false) {
    const T = this.track.T, ci = Math.floor(x / 20), cj = Math.floor(z / 20); let bi = -1, bd = 1e18;
    for (let r = 1; r <= 2 && bi < 0; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) {
      const l = this.hash.get(`${ci + a},${cj + b}`); if (!l) continue;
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

  /** yeni tarz: boyanmış bulut haritası, tek kürede */
  private paintedSky() {
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: SUN_DIR }, rain: { value: 0 }, tod: todU, t: { value: 0 }, tC: { value: TX.clouds } },
      vertexShader: 'varying vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }',
      fragmentShader: TOD_GLSL + `uniform vec3 sun; uniform float rain, t; uniform sampler2D tC; varying vec3 vP;
        void main(){
          vec3 D = normalize(vP); float h = D.y, s = max(0.0, dot(D, sun));
          vec3 c = mix(vec3(0.52, 0.84, 1.0), vec3(0.16, 0.55, 1.0), smoothstep(0.02, 0.32, h)); c = mix(c, vec3(0.03, 0.26, 0.82), smoothstep(0.28, 0.9, h)); c = mix(c, vec3(1.0, 0.93, 0.76), smoothstep(0.16, -0.03, h) * 0.55);
          c += vec3(1.0, 0.86, 0.55) * pow(s, 6.0) * 0.28 + vec3(1.0, 0.95, 0.8) * pow(s, 420.0) * 2.4;
          if (h < -0.02) c = mix(vec3(0.75, 0.90, 0.98), vec3(0.30, 0.60, 0.85), smoothstep(-0.02, -0.2, h));
          c = todSky(c, D, sun);
          // bulutlar: ışık yüzü sıcak, gölge yüzü mor
          float u = atan(D.z, D.x) / 6.2831853; vec2 q = vec2(u * 1.0 + t * 0.0006, clamp((h - 0.005) / 0.62, 0.0, 1.0)); vec4 k = texture2D(tC, q); float a = k.r * smoothstep(0.0, 0.05, h) * (1.0 - smoothstep(0.56, 0.62, h));
          float bk = pow(s, 5.0); vec3 lit = mix(vec3(1.0, 0.97, 0.90), mix(vec3(1.0, 0.70, 0.46), vec3(0.24, 0.30, 0.52), tod.y), max(tod.x, tod.y)), shd = mix(vec3(0.52, 0.58, 0.92), mix(vec3(0.52, 0.26, 0.52), vec3(0.05, 0.07, 0.20), tod.y), max(tod.x, tod.y));
          vec3 cc = mix(shd, lit, smoothstep(0.12, 0.88, k.g)) + vec3(1.0, 0.8, 0.5) * bk * (1.0 - k.r * 0.6) * 0.35 * (1.0 - tod.y); cc = mix(cc, c, 0.10 + 0.5 * smoothstep(0.14, 0.0, h)); c = mix(c, cc, a * (1.0 - 0.25 * tod.y));
          vec3 rn = mix(vec3(0.50, 0.53, 0.64), vec3(0.36, 0.38, 0.50), a * (1.0 - k.g)) * (0.85 + 0.25 * h) * (1.0 - 0.7 * tod.y); c = mix(c, rn, rain * 0.9);
          gl_FragColor = vec4(c, 1.0);
        }` });
    this.skyMats.push(m); this.sky = new THREE.Mesh(new THREE.SphereGeometry(1800, 48, 32), m); this.sky.renderOrder = -10; this.sky.frustumCulled = false; this.scene.add(this.sky);
  }
  private buildSky() {
    if (NEW) return this.paintedSky();
    const g = new THREE.SphereGeometry(1800, 40, 20);
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { sun: { value: SUN_DIR }, rain: { value: 0 }, tod: todU },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }',
      fragmentShader: TOD_GLSL + `uniform vec3 sun; uniform float rain; varying vec3 vP;
        void main(){
          float h = vP.y; float s = max(0.0, dot(normalize(vP), sun));
          vec3 top = vec3(0.07, 0.36, 0.92), mid = vec3(0.26, 0.62, 1.0), low = vec3(0.66, 0.88, 1.0), hor = vec3(0.80, 0.94, 1.0);
          vec3 c = mix(low, mid, smoothstep(0.02, 0.22, h)); c = mix(c, top, smoothstep(0.22, 0.75, h));
          c = mix(c, hor, smoothstep(0.08, -0.02, h) * 0.8);
          c += vec3(1.0, 0.97, 0.85) * pow(s, 10.0) * 0.22 + vec3(1.0, 0.98, 0.9) * pow(s, 260.0) * 1.6;
          if (h < -0.02) c = mix(hor, vec3(0.45, 0.72, 0.95), smoothstep(-0.02, -0.2, h));
          c = todSky(c, normalize(vP), sun); c = mix(c, vec3(0.47, 0.5, 0.6) * (0.85 + 0.25 * h) * (1.0 - 0.7 * tod.y), rain * 0.88);
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
    this.skyMats.push(m);
    this.sky = new THREE.Mesh(g, m); this.sky.renderOrder = -10; this.sky.frustumCulled = false; this.scene.add(this.sky);
    // pembe-turuncu bulutlar (düz, çizgi film)
    const parts: THREE.BufferGeometry[] = [];
    let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let k = 0; k < 26; k++) {
      const a = rnd() * Math.PI * 2, r = 900 + rnd() * 500, y = 160 + rnd() * 260, cx = Math.cos(a) * r, cz = Math.sin(a) * r, s = 40 + rnd() * 50;
      for (let b = 0; b < 6; b++) { const sg = new THREE.SphereGeometry(s * (0.6 + rnd() * 0.6), 9, 6); sg.scale(1.7, 0.55, 1.1); sg.translate(cx + (b - 3) * s * 0.8, y + rnd() * s * 0.3, cz + (rnd() - 0.5) * s); parts.push(sg); }
    }
    const cm = new THREE.ShaderMaterial({
      fog: false, uniforms: { sun: { value: SUN_DIR }, rain: { value: 0 }, tod: todU },
      vertexShader: 'varying vec3 vN; varying vec3 vW; void main(){ vN = normalize(mat3(modelMatrix) * normal); vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW,1.0); }',
      fragmentShader: TOD_GLSL + 'uniform vec3 sun; uniform float rain; varying vec3 vN; varying vec3 vW; void main(){ float l = dot(vN, sun) * 0.5 + 0.5; float t = step(0.55, l) * 0.5 + step(0.8, l) * 0.5; vec3 c = mix(vec3(0.74, 0.84, 0.97), vec3(0.95, 0.97, 1.0), t); c = mix(c, vec3(1.0, 1.0, 1.0), step(0.93, l) * 0.8); c = mix(c, mix(vec3(0.36, 0.38, 0.47), vec3(0.56, 0.58, 0.66), t), rain * (1.0 - 0.5 * tod.y)); c = todCloud(c); gl_FragColor = vec4(c, 1.0); }',
    });
    this.skyMats.push(cm);
    const clouds = new THREE.Mesh(mergeGeometries(parts), cm); clouds.renderOrder = -9; this.scene.add(clouds);
  }

  private buildSea() {
    if (NEW) return this.paintedSea();
    const g = new THREE.PlaneGeometry(6000, 6000, 1, 1); g.rotateX(-Math.PI / 2);
    const m = new THREE.ShaderMaterial({
      fog: true,
      uniforms: { tod: todU, t: { value: 0 }, sun: { value: SUN_DIR }, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 1000 } },
      vertexShader: '#include <fog_pars_vertex>\nvarying vec3 vW; void main(){ vW = (modelMatrix * vec4(position,1.0)).xyz; vec4 mvPosition = viewMatrix * vec4(vW,1.0); gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
      fragmentShader: `#include <fog_pars_fragment>
        ${TOD_GLSL}
        uniform float t; uniform vec3 sun; varying vec3 vW;
        void main(){
          vec3 V = normalize(cameraPosition - vW); vec3 R = reflect(-V, vec3(0.0,1.0,0.0));
          float w = sin(vW.x*0.09 + t*0.8)*sin(vW.z*0.12 - t*0.6) + 0.5*sin(vW.x*0.27 - vW.z*0.2 + t*1.6);
          vec3 c = mix(vec3(0.05, 0.42, 0.78), vec3(0.12, 0.62, 0.90), smoothstep(-0.6, 1.0, w));
          float glint = pow(max(0.0, dot(R, sun)), 40.0);
          c = mix(c, vec3(1.0, 0.98, 0.9), clamp(glint * 1.4, 0.0, 0.85));
          c = mix(c, vec3(0.9, 0.97, 1.0), step(1.25, w + glint * 0.8) * 0.7);
          c = todSea(c); gl_FragColor = vec4(c, 1.0);
        #include <fog_fragment>
        }`,
    });
    this.sea = new THREE.Mesh(g, m); this.sea.position.y = 0; this.scene.add(this.sea);
  }

  private paintedSea() {
    const g = new THREE.PlaneGeometry(6000, 6000, 1, 1); g.rotateX(-Math.PI / 2);
    const m = new THREE.ShaderMaterial({ fog: true, uniforms: { tod: todU, t: { value: 0 }, sun: { value: SUN_DIR }, tW: { value: TX.water }, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 1000 } },
      vertexShader: '#include <fog_pars_vertex>\nvarying vec3 vW; void main(){ vW = (modelMatrix * vec4(position,1.0)).xyz; vec4 mvPosition = viewMatrix * vec4(vW,1.0); gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
      fragmentShader: `#include <fog_pars_fragment>
        ${TOD_GLSL}
        uniform float t; uniform vec3 sun; uniform sampler2D tW; varying vec3 vW;
        void main(){
          vec3 V = normalize(cameraPosition - vW); float d = distance(cameraPosition, vW), fr = pow(1.0 - max(V.y, 0.0), 4.0);
          vec2 w1 = texture2D(tW, vW.xz / 46.0 + vec2(t * 0.010, -t * 0.006)).rg, w2 = texture2D(tW, vW.zx / 29.0 - vec2(t * 0.013, t * 0.008)).rg; float sw = w1.g * 0.6 + w2.g * 0.4;
          vec3 c = mix(vec3(0.01, 0.22, 0.46), vec3(0.03, 0.46, 0.66), smoothstep(0.25, 0.75, sw)); c = mix(c, vec3(0.16, 0.72, 0.80), smoothstep(0.62, 0.9, sw) * 0.7); c = mix(c, vec3(0.45, 0.78, 0.98), fr * 0.6);
          float foam = max(w1.r * w2.g, w2.r * w1.g) * 1.5 * (1.0 - smoothstep(120.0, 520.0, d)); c = mix(c, vec3(0.86, 0.97, 1.0), clamp(foam, 0.0, 0.85));
          vec3 N = normalize(vec3((w1.g - 0.5) * 0.5, 1.0, (w2.g - 0.5) * 0.5)); float gl = pow(max(0.0, dot(reflect(-V, N), sun)), 70.0); c += vec3(1.0, 0.92, 0.7) * gl * 1.6;
          c = todSea(c); gl_FragColor = vec4(c, 1.0);
        #include <fog_fragment>
        }` });
    this.sea = new THREE.Mesh(g, m); this.scene.add(this.sea);
  }
  private paintedTerrain() {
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
    const m = new THREE.MeshLambertMaterial();
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { tG: { value: TX.grass }, tP: { value: TX.pave }, tD: { value: TX.dirt }, tN: { value: TX.noise } });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aw; varying vec3 vA; varying vec2 vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvA = aw; vG = position.xz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tG, tP, tD, tN; varying vec3 vA; varying vec2 vG;').replace('#include <color_fragment>', `#include <color_fragment>
        vec3 nz = texture2D(tN, vG / 17.0).rgb, nz2 = texture2D(tN, vG / 5.0).rgb; vec3 P = texture2D(tP, vG / 4.4).rgb, G = texture2D(tG, vG / 4.0).rgb * vec3(1.12, 1.10, 0.9), E = texture2D(tD, vG / 5.0).rgb;
        float g0 = smoothstep(0.42, 0.58, vA.x + (nz.r - 0.5) * 0.5 + (nz2.g - 0.5) * 0.35), d0 = smoothstep(0.40, 0.62, vA.y + (nz.g - 0.5) * 0.5 + (nz2.r - 0.5) * 0.3); vec3 c = mix(P, E, d0); c = mix(c, G, g0); c *= mix(0.82, 1.14, nz.r); diffuseColor.rgb = c;`);
    };
    // karo karo: yalnız kadrajdaki parça işlenir
    const nx = F.nx - 1, nz = F.nz - 1, K = 40, ix = g.index!; for (let tz = 0; tz < nz; tz += K) for (let tx2 = 0; tx2 < nx; tx2 += K) {
      const I: number[] = []; let y0 = 1e9, y1 = -1e9; const w = Math.min(K, nx - tx2), h = Math.min(K, nz - tz), P = g.attributes.position; for (let j = tz; j < tz + h; j++) for (let i = tx2; i < tx2 + w; i++) { const o = (j * nx + i) * 6; for (let q = 0; q < 6; q++) { const v = ix.getX(o + q); I.push(v); const y = P.getY(v); if (y < y0) y0 = y; if (y > y1) y1 = y; } }
      const t = new THREE.BufferGeometry(); for (const [k, v] of Object.entries(g.attributes)) t.setAttribute(k, v as THREE.BufferAttribute); t.setIndex(I); const cx = F.x0 + (tx2 + w / 2) * F.step, cz = F.z0 + (tz + h / 2) * F.step; t.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, (y0 + y1) / 2, cz), Math.hypot((w * F.step) / 2, (h * F.step) / 2, (y1 - y0) / 2) + 1);
      const me = new THREE.Mesh(t, m); me.receiveShadow = true; me.renderOrder = 1; this.scene.add(me);
    }
  }
  private buildTerrain() {
    if (NEW) return this.paintedTerrain();
    const F = this.fine, D = this.data;
    const g = new THREE.PlaneGeometry((F.nx - 1) * F.step, (F.nz - 1) * F.step, F.nx - 1, F.nz - 1);
    g.rotateX(-Math.PI / 2); g.translate(F.x0 + ((F.nx - 1) * F.step) / 2, 0, F.z0 + ((F.nz - 1) * F.step) / 2);
    const pos = g.attributes.position as THREE.BufferAttribute, col = new Float32Array(pos.count * 3), c = new THREE.Color();
    const land = new THREE.Color(0xddd3bf), park = new THREE.Color(0x86dc6e), plaza = new THREE.Color(0xf3ead8), shore = new THREE.Color(0xf0dfb8);
    for (let k = 0; k < pos.count; k++) {
      const x = pos.getX(k), z = pos.getZ(k), i = Math.round((x - F.x0) / F.step), j = Math.round((z - F.z0) / F.step);
      const h = this.hm[j * F.nx + i]; pos.setY(k, h);
      const kd = D.kind(x, z);
      c.copy(kd === 2 ? park : kd === 3 ? plaza : land);
      if (h < 2.2 && kd !== 1) c.lerp(shore, 0.35);
      col.set([c.r, c.g, c.b], k * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
    m.receiveShadow = true; this.scene.add(m);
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
    const m = new THREE.Mesh(g, paint(new THREE.MeshLambertMaterial({ color: NEW ? 0xb9a6b4 : 0x8b92a3, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), { det: 'pave', scale: 0.42, own: true }));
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
    if (NEW) return this.paintedTrees(ok, rnd);
    const canopy = mergeGeometries([0, 1, 2, 3].map((k) => { const s = new THREE.IcosahedronGeometry(1, 0); const a = k * 2.1; s.scale(k === 3 ? 1.1 : 0.85, k === 3 ? 0.95 : 0.8, k === 3 ? 1.1 : 0.85); s.translate(k === 3 ? 0 : Math.cos(a) * 0.8, k === 3 ? 0.9 : 0.35, k === 3 ? 0 : Math.sin(a) * 0.8); return s; }));
    const trunk = new THREE.CylinderGeometry(0.16, 0.26, 3.2, 6); trunk.translate(0, 1.6, 0);
    const cm = new THREE.InstancedMesh(canopy, new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), ok.length);
    const tm = new THREE.InstancedMesh(trunk, new THREE.MeshLambertMaterial({ color: 0x8a6a5a }), ok.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), greens = [0x3fc45a, 0x56d466, 0x2fae4e, 0x74dc62];
    ok.forEach(([x, z, s0], k) => {
      const s = (1.6 + rnd() * 0.9) * Math.max(0.8, Math.min(1.4, s0 || 1)), y = this.hAt(x, z);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6);
      m.compose(new THREE.Vector3(x, y + 2.6 + s * 0.6, z), q, new THREE.Vector3(s, s, s)); cm.setMatrixAt(k, m);
      m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(1, 0.8 + s * 0.15, 1)); tm.setMatrixAt(k, m);
      cm.setColorAt(k, c.setHex(greens[k % 4]));
    });
    cm.castShadow = true; tm.castShadow = true; cm.receiveShadow = true;
    this.scene.add(cm, tm);
  }

  /** çınar, servi, erguvan ve zeytin: yaprak dokulu yuvarlak taçlar, kıvrık gövde, köşe gölgesi */
  private paintedTrees(ok: [number, number, number][], rnd: () => number) {
    const blob = (r: number, x: number, y: number, z: number, sy = 0.86, sd = 1) => { const g = new THREE.IcosahedronGeometry(r, 2), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = Math.sin(v.x * 3.1 / r + sd) * Math.sin(v.y * 2.7 / r + sd * 2) * Math.sin(v.z * 3.3 / r + sd * 3); v.multiplyScalar(1 + n * 0.16); p.setXYZ(i, v.x + x, v.y * sy + y, v.z + z); } g.computeVertexNormals(); /* yumuşak gölge: küre normali */ const N = g.attributes.normal; for (let i = 0; i < p.count; i++) { v.set(p.getX(i) - x, (p.getY(i) - y) / sy, p.getZ(i) - z).normalize(); N.setXYZ(i, v.x, v.y, v.z); } return g; };
    const cone = (r: number, h: number, y: number) => { const g = new THREE.SphereGeometry(1, 10, 9), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const yy = p.getY(i), t = (yy + 1) / 2, k = Math.pow(Math.max(0, Math.sin(Math.min(1, t * 1.02) * Math.PI)), 0.55) * (1.15 - t * 0.75) * r * (1 + 0.10 * Math.sin(yy * 14 + p.getX(i) * 6)); const a = Math.atan2(p.getZ(i), p.getX(i)); p.setXYZ(i, Math.cos(a) * k, y + t * h, Math.sin(a) * k); } g.computeVertexNormals(); return g.toNonIndexed(); };
    const finish = (list: THREE.BufferGeometry[], lo: number, mid: number, hi: number) => { const ao = vertexAO(list, { k: 0.55, floor: 0.4 }), A = new THREE.Color(lo), B = new THREE.Color(mid), C = new THREE.Color(hi), c = new THREE.Color(); list.forEach((g, n) => { g.deleteAttribute('uv'); g.computeBoundingBox(); }); let y0 = 1e9, y1 = -1e9; for (const g of list) { y0 = Math.min(y0, g.boundingBox!.min.y); y1 = Math.max(y1, g.boundingBox!.max.y); }
      list.forEach((g, n) => { const p = g.attributes.position, N = g.attributes.normal, a = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const t = Math.min(1, Math.max(0, (p.getY(i) - y0) / (y1 - y0) * 0.6 + (N.getY(i) * 0.5 + 0.5) * 0.5)); if (t < 0.5) c.lerpColors(A, B, t * 2); else c.lerpColors(B, C, t * 2 - 1); a.set([c.r, c.g, c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(shadeColor(a, ao[n]), 3)); }); return mergeGeometries(list)!; };
    const kinds = [
      { g: finish([blob(1.25, 0, 0.9, 0, 0.8, 1), blob(0.95, 1.0, 0.35, 0.2, 0.8, 2), blob(0.95, -0.85, 0.3, 0.55, 0.8, 3), blob(0.9, -0.2, 0.3, -1.0, 0.8, 4), blob(0.8, 0.45, 0.2, 0.95, 0.8, 5)], 0x1c6a3c, 0x4bb33c, 0xc4e84e), h: 3.0, tr: 1 },
      { g: finish([blob(1.0, 0, 0.7, 0, 0.9, 6), blob(0.8, 0.8, 0.25, -0.3, 0.85, 7), blob(0.8, -0.7, 0.2, 0.3, 0.85, 8), blob(0.7, 0.1, 0.1, 0.8, 0.85, 9)], 0x8a2f86, 0xe85aa8, 0xffb8d8), h: 2.5, tr: 0.9 }, // erguvan
      { g: finish([cone(0.85, 6.6, -2.4)], 0x124a3a, 0x23804a, 0x7cc05a), h: 2.6, tr: 0.7 }, // servi
      { g: finish([blob(1.15, 0, 0.8, 0, 0.75, 10), blob(0.9, 0.95, 0.3, 0.4, 0.75, 11), blob(0.85, -0.8, 0.35, -0.5, 0.75, 12)], 0x3a6a3a, 0x86b84a, 0xe6e86a), h: 2.7, tr: 1 },
    ];
    const tg = new THREE.CylinderGeometry(0.17, 0.42, 3.4, 9, 6); { const p = tg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 1.7, t = y / 3.4, a = Math.atan2(p.getZ(i), p.getX(i)), f = 1 + Math.exp(-y * 2.6) * (0.55 + 0.35 * Math.cos(a * 4)); p.setXYZ(i, p.getX(i) * f + Math.sin(t * 2.6) * 0.22, y - 0.15, p.getZ(i) * f + Math.sin(t * 3.4 + 1) * 0.16); } tg.computeVertexNormals(); }
    const lm = paint(new THREE.MeshLambertMaterial({ vertexColors: true }), { det: 'leaves', scale: 0.42, amt: 0.92, mean: MEAN.leaves * 0.86 }, (sh) => { sh.uniforms.uT = this.uT; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n{ float ph = instanceMatrix[3].x * 0.3 + instanceMatrix[3].z * 0.4, k = max(0.0, position.y + 0.8) * 0.045; transformed.x += sin(uT * 1.7 + ph + position.y) * k; transformed.z += cos(uT * 1.3 + ph + position.x) * k; }\n#endif'); });
    const bark = own('bark', 0.55, 0xffffff), m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
    const pick = ok.map(([x, z]) => { const r = rnd(); return this.data.kind(x, z) === 2 ? (r < 0.5 ? 0 : r < 0.68 ? 1 : r < 0.84 ? 2 : 3) : r < 0.55 ? 0 : r < 0.75 ? 1 : r < 0.85 ? 2 : 3; });
    const tm = new THREE.InstancedMesh(tg, bark, ok.length); let ti = 0;
    kinds.forEach((K, kk) => {
      const list = ok.filter((_, i) => pick[i] === kk); if (!list.length) return; const im = new THREE.InstancedMesh(K.g, lm, list.length);
      list.forEach(([x, z, s0], k) => { const s = (1.5 + rnd() * 0.8) * Math.max(0.8, Math.min(1.35, s0 || 1)) * (kk === 2 ? 0.8 : 1), y = this.hAt(x, z), H = K.h * (0.85 + s * 0.12); q.setFromAxisAngle(up, rnd() * 6.28); m.compose(new THREE.Vector3(x, y + H + (kk === 2 ? 0 : s * 0.35), z), q, new THREE.Vector3(s, s * (0.95 + rnd() * 0.15), s)); im.setMatrixAt(k, m); im.setColorAt(k, c.setRGB(0.88 + rnd() * 0.24, 0.90 + rnd() * 0.2, 0.86 + rnd() * 0.2)); m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(K.tr, (H + s * 0.3) / 3.1, K.tr)); tm.setMatrixAt(ti++, m); });
      im.castShadow = true; im.receiveShadow = false; im.frustumCulled = false; this.scene.add(im);
    });
    tm.castShadow = true; tm.receiveShadow = true; tm.frustumCulled = false; this.scene.add(tm);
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

  update(time: number) { (this.sea.material as THREE.ShaderMaterial).uniforms.t.value = time; this.uT.value = time; for (const m of this.skyMats) if (m.uniforms.t) m.uniforms.t.value = time; }
}

function sm(t: number) { const k = Math.min(1, Math.max(0, t)); return k * k * (3 - 2 * k); }
