// Sultanahmet dünyası: meydan, Ayasofya, Sultanahmet Camii, Hipodrom anıtları, ahşap evli sokaklar,
// Yerebatan Sarnıcı (yer altında sütunlar ve su), Gülhane Parkı (çınarlar, lale tarhları), Topkapı Sarayı kapısı ve surlar.
import * as THREE from 'three';
import { todU, TOD_GLSL } from '../tod';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Geo, type Track, type Textures } from '../track';
import { F_CIST, F_TRENCH, F_SGAP, F_PARK, GROUND_Y, CIST_DEPTH, SA_MARKS } from './sapath';
import { toon } from '../characters';

export const SA_SUN = new THREE.Vector3(-0.4, 1, 0.35).normalize();
const HOUSE = [0xd98a4a, 0xb8503c, 0x4f9a94, 0xf3ead8, 0xe7a2a8, 0xe8c15a, 0x7fa6d8, 0xc9744a, 0xfff4e0, 0x8fbf7a];
const TULIP = [0xff3b4e, 0xffc928, 0xff7ab8, 0xb06cf0, 0xffffff, 0xff8a1f];
const HALL = 16; // sarnıç salonunun yarı genişliği

export class Sultanahmet {
  skyMats: THREE.ShaderMaterial[] = [];
  readonly uTime = { value: 0 };
  readonly uPlayer = { value: new THREE.Vector3(1e5, 0, 1e5) };
  private T: Track['T'];
  private rnd: () => number;
  private gx0 = -620; private gz0 = -640; private gs = 10; private gnx = 126; private gnz = 136; private gh!: Float32Array;
  private clouds!: THREE.Group; private waterMat!: THREE.ShaderMaterial; private jets: THREE.Mesh[] = []; private flags: THREE.Mesh[] = [];
  private solids: THREE.BufferGeometry[] = []; private solidCols: number[] = [];
  private keepOut: { x: number; z: number; r: number }[] = [];
  constructor(private scene: THREE.Scene, private track: Track, private tex: Textures, private mobile: boolean) {
    this.T = track.T;
    let seed = 41; this.rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    this.keepOut.push({ x: SA_MARKS.mosque.x - 18, z: SA_MARKS.mosque.z, r: 58 }, { ...SA_MARKS.sophia, r: 50 }, { ...SA_MARKS.gate, r: 22 }, { ...SA_MARKS.fountain, r: 12 });
    this.sky(); this.water(); this.terrain(); this.paving(); this.cistern();
    this.blueMosque(); this.ayasofya(); this.square(); this.hippodrome();
    this.streets(); this.park(); this.topkapi(); this.town(); this.trees();
    this.flushSolids();
  }

  // ---------- yardımcılar ----------
  private W(i: number) { return ((Math.round(i) % this.T.n) + this.T.n) % this.T.n; }
  private P(i: number, d: number, dy = 0) { const T = this.T, k = this.W(i); return [T.x[k] - T.tz[k] * d, T.y[k] + dy, T.z[k] + T.tx[k] * d] as const; }
  /** yükseklik mutlak verilir */
  private A(i: number, d: number, y: number) { const T = this.T, k = this.W(i); return [T.x[k] - T.tz[k] * d, y, T.z[k] + T.tx[k] * d] as const; }
  private V(i: number, d: number, dy = 0) { const p = this.P(i, d, dy); return new THREE.Vector3(p[0], p[1], p[2]); }
  private yaw(i: number) { const k = this.W(i); return Math.atan2(this.T.tz[k], this.T.tx[k]); }
  private hw(i: number) { return this.T.w[this.W(i)] / 2; }
  /** grubu pist yanına koyar: yerel +x pist yönü, +z sağ */
  private put(g: THREE.Object3D, i: number, d: number, y: number | null = null, turn = 0) {
    const p = this.V(i, d); g.position.set(p.x, y ?? this.hAt(p.x, p.z), p.z); g.rotation.y = -this.yaw(i) + turn; this.scene.add(g); return g;
  }
  /** grubu mutlak konuma koyar */
  private at(g: THREE.Object3D, x: number, z: number, ry = 0, y: number | null = null) { g.position.set(x, y ?? this.hAt(x, z) - 0.2, z); g.rotation.y = ry; this.scene.add(g); return g; }
  /** mutlak konumda renkli kutu (birleştirilir) */
  private abox(x: number, y: number, z: number, sx: number, sy: number, sz: number, col: number, ry = 0) { this.solid(new THREE.BoxGeometry(sx, sy, sz), col, new THREE.Matrix4().makeRotationY(ry).setPosition(x, y + sy / 2, z)); }
  private solid(geo: THREE.BufferGeometry, col: number, m?: THREE.Matrix4) { const g = geo.index ? geo.toNonIndexed() : geo; if (m) g.applyMatrix4(m); g.deleteAttribute('uv'); this.solids.push(g); this.solidCols.push(col); }
  /** pist yanına renkli kutu (birleştirilir): boyutlar yerel eksenlerde (x pist yönü, z yanal) */
  private sbox(i: number, d: number, y: number, sx: number, sy: number, sz: number, col: number, turn = 0) {
    const p = this.V(i, d), m = new THREE.Matrix4().makeRotationY(-this.yaw(i) + turn).setPosition(p.x, y + sy / 2, p.z);
    this.solid(new THREE.BoxGeometry(sx, sy, sz), col, m);
  }
  private flushSolids() {
    const by = new Map<number, THREE.BufferGeometry[]>();
    this.solids.forEach((g, k) => { const c = this.solidCols[k]; (by.get(c) || by.set(c, []).get(c)!).push(g); });
    for (const [c, list] of by) { const me = new THREE.Mesh(mergeGeometries(list), new THREE.MeshLambertMaterial({ color: c })); me.castShadow = !this.mobile; me.receiveShadow = true; this.scene.add(me); }
    this.solids = []; this.solidCols = [];
  }
  private mesh(geo: THREE.BufferGeometry, col: number, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, toon(col)); m.position.set(x, y, z); m.castShadow = true; return m; }
  private box(g: THREE.Object3D, sx: number, sy: number, sz: number, col: number, x: number, y: number, z: number) { const m = this.mesh(new THREE.BoxGeometry(sx, sy, sz), col, x, y, z); g.add(m); return m; }
  private dome(g: THREE.Object3D, r: number, col: number, x: number, y: number, z: number, squash = 1) { const m = this.mesh(new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), col, x, y, z); m.scale.y = squash; g.add(m); return m; }
  private minaret(g: THREE.Object3D, x: number, z: number, h: number, body = 0xfffaf0, cap = 0x6f87a8, r = 1.2) {
    g.add(this.mesh(new THREE.CylinderGeometry(r * 1.5, r * 1.7, 5, 8), body, x, 2.5, z));
    g.add(this.mesh(new THREE.CylinderGeometry(r * 0.85, r, h, 10), body, x, h / 2, z));
    for (const k of [0.5, 0.7, 0.86]) g.add(this.mesh(new THREE.CylinderGeometry(r * 1.55, r * 1.2, 0.9, 10), body, x, h * k, z));
    g.add(this.mesh(new THREE.ConeGeometry(r * 1.05, h * 0.2, 10), cap, x, h * 1.1, z));
    g.add(this.mesh(new THREE.SphereGeometry(r * 0.3, 6, 5), 0xffc233, x, h * 1.21, z));
  }

  // ---------- arazi ----------
  private classify(x: number, z: number) {
    const T = this.T; let bi = 0, bd = 1e18;
    for (let i = 0; i < T.n; i += 2) { const dx = x - T.x[i], dz = z - T.z[i], dd = dx * dx + dz * dz; if (dd < bd) { bd = dd; bi = i; } }
    const d = (x - T.x[bi]) * -T.tz[bi] + (z - T.z[bi]) * T.tx[bi];
    return { i: bi, d, dist: Math.sqrt(bd), e: Math.sqrt(bd) - (T.w[bi] / 2 + 3) };
  }
  private noise(x: number, z: number) { return 0.5 + 0.25 * Math.sin(x * 0.014 + 1.3) * Math.cos(z * 0.018) + 0.25 * Math.sin(x * 0.033 - z * 0.026 + 2.1); }
  /** pistin o noktadaki zemin yüksekliği (sarnıç ve inişlerde yer üstü) */
  private gy(i: number) { const k = this.W(i); return this.T.flags[k] & (F_CIST | F_TRENCH) ? GROUND_Y : this.T.y[k]; }
  private heightRaw(x: number, z: number) {
    const c = this.classify(x, z), base = this.gy(c.i) - 0.15;
    if (c.dist > 400) return -7; // yarımadanın ötesi deniz
    const shore = c.dist > 330 ? 1 - (c.dist - 330) / 70 : 1;
    if (c.e <= 18) return base;
    const t = Math.min(1, (c.e - 18) / 220);
    return (base + Math.pow(t, 1.3) * (6 + 12 * this.noise(x, z))) * shore - (1 - shore) * 7;
  }
  hAt(x: number, z: number) {
    const fx = (x - this.gx0) / this.gs, fz = (z - this.gz0) / this.gs;
    const ix = Math.max(0, Math.min(this.gnx - 2, Math.floor(fx))), iz = Math.max(0, Math.min(this.gnz - 2, Math.floor(fz)));
    const tx = Math.max(0, Math.min(1, fx - ix)), tz = Math.max(0, Math.min(1, fz - iz)), G = this.gh, n = this.gnx;
    const h = (G[iz * n + ix] * (1 - tx) + G[iz * n + ix + 1] * tx) * (1 - tz) + (G[(iz + 1) * n + ix] * (1 - tx) + G[(iz + 1) * n + ix + 1] * tx) * tz;
    return Math.max(h, 0);
  }
  update(a: number, b?: number) {
    const t = b ?? a;
    this.uTime.value = t; this.waterMat.uniforms.t.value = t;
    if (b === undefined) return;
    this.clouds.position.x = ((t * 3) % 600) - 300;
    this.jets.forEach((j, k) => { j.scale.y = 1 + Math.sin(t * 3.1 + k * 1.7) * 0.22; });
    this.flags.forEach((f, k) => { f.rotation.y = Math.sin(t * 3 + k) * 0.35; f.scale.x = 1 + Math.sin(t * 5 + k * 2) * 0.08; });
  }

  private sky() {
    const g = new THREE.SphereGeometry(1800, 32, 16);
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: SA_SUN }, rain: { value: 0 }, tod: todU },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }',
      fragmentShader: TOD_GLSL + `uniform vec3 sun; uniform float rain; varying vec3 vP;
        void main(){ float h = vP.y; float s = max(0.0, dot(normalize(vP), sun));
          vec3 c = mix(vec3(0.66, 0.86, 1.0), vec3(0.20, 0.50, 0.96), smoothstep(0.0, 0.6, h));
          c = mix(c, vec3(0.86, 0.94, 1.0), smoothstep(0.10, -0.02, h));
          c += vec3(1.0, 0.95, 0.8) * (pow(s, 200.0) * 1.5 + pow(s, 12.0) * 0.12);
          c = todSky(c, normalize(vP), sun); c = mix(c, vec3(0.5, 0.55, 0.63) * (0.85 + 0.25 * h) * (1.0 - 0.7 * tod.y), rain * 0.88);
          gl_FragColor = vec4(c, 1.0); }`,
    });
    this.skyMats.push(m);
    const s = new THREE.Mesh(g, m); s.renderOrder = -10; s.frustumCulled = false; this.scene.add(s);
    this.clouds = new THREE.Group();
    const parts: THREE.BufferGeometry[] = [];
    for (let k = 0; k < 20; k++) {
      const a = this.rnd() * Math.PI * 2, r = 500 + this.rnd() * 800, y = 190 + this.rnd() * 200, cx = Math.cos(a) * r, cz = Math.sin(a) * r, sz = 34 + this.rnd() * 40;
      for (let b = 0; b < 5; b++) { const sg = new THREE.SphereGeometry(sz * (0.6 + this.rnd() * 0.6), 9, 6); sg.scale(1.6, 0.6, 1.1); sg.translate(cx + (b - 2) * sz * 0.8, y + this.rnd() * sz * 0.3, cz + (this.rnd() - 0.5) * sz); parts.push(sg); }
    }
    const cm = new THREE.ShaderMaterial({
      fog: false, uniforms: { sun: { value: SA_SUN }, rain: { value: 0 }, tod: todU },
      vertexShader: 'varying vec3 vN; void main(){ vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: TOD_GLSL + 'uniform vec3 sun; uniform float rain; varying vec3 vN; void main(){ float l = dot(vN, sun) * 0.5 + 0.5; float t = step(0.45, l) * 0.5 + step(0.7, l) * 0.5; vec3 c = mix(vec3(0.72, 0.84, 0.98), vec3(1.0), t); c = mix(c, mix(vec3(0.38, 0.4, 0.48), vec3(0.6, 0.62, 0.7), t), rain * (1.0 - 0.5 * tod.y)); c = todCloud(c); gl_FragColor = vec4(c, 1.0); }',
    });
    this.skyMats.push(cm);
    const cl = new THREE.Mesh(mergeGeometries(parts), cm); cl.renderOrder = -9; this.clouds.add(cl); this.scene.add(this.clouds);
  }

  private water() {
    const g = new THREE.PlaneGeometry(6000, 6000, 1, 1); g.rotateX(-Math.PI / 2);
    this.waterMat = new THREE.ShaderMaterial({
      fog: true,
      uniforms: { tod: todU, t: { value: 0 }, sun: { value: SA_SUN }, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 1000 } },
      vertexShader: '#include <fog_pars_vertex>\nvarying vec3 vW; void main(){ vW = (modelMatrix * vec4(position,1.0)).xyz; vec4 mvPosition = viewMatrix * vec4(vW,1.0); gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
      fragmentShader: `#include <fog_pars_fragment>
        ${TOD_GLSL}
        uniform float t; uniform vec3 sun; varying vec3 vW;
        void main(){
          vec3 V = normalize(cameraPosition - vW); vec3 R = reflect(-V, vec3(0.0,1.0,0.0));
          float w = sin(vW.x*0.10 + t*0.9)*sin(vW.z*0.13 - t*0.7) + 0.5*sin(vW.x*0.29 - vW.z*0.22 + t*1.7);
          vec3 c = mix(vec3(0.04, 0.45, 0.80), vec3(0.12, 0.70, 0.88), smoothstep(-0.8, 1.0, w * 0.7));
          float glint = pow(max(0.0, dot(R, sun)), 60.0);
          c = mix(c, vec3(1.0), clamp(glint * 1.2, 0.0, 0.8));
          c = todSea(c); gl_FragColor = vec4(c, 1.0);
        #include <fog_fragment>
        }`,
    });
    this.scene.add(new THREE.Mesh(g, this.waterMat));
  }

  private terrain() {
    const nx = this.gnx, nz = this.gnz, s = this.gs, G = (this.gh = new Float32Array(nx * nz)), T = this.T;
    const pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), hole = new Uint8Array(nx * nz), idx: number[] = [], c = new THREE.Color();
    for (let iz = 0; iz < nz; iz++) for (let ix = 0; ix < nx; ix++) {
      const x = this.gx0 + ix * s, z = this.gz0 + iz * s, k = iz * nx + ix, cl = this.classify(x, z);
      const h = (G[k] = this.heightRaw(x, z));
      pos.set([x, h, z], k * 3);
      // sarnıç ve inişlerin üstü: arazi delinir, yerini taş döşeme ve tavan alır
      if (T.flags[cl.i] & (F_CIST | F_TRENCH) && Math.abs(cl.d) < T.w[cl.i] / 2 + 2.7) hole[k] = 1;
      const park = T.flags[cl.i] & F_PARK;
      if (h < 0.2) c.setHex(0xe8d9a8);
      else if (cl.e < 6 && !park) c.setHex(0xe9dfca);
      else if (cl.e < 20) c.setHex(park ? 0x86d06a : 0xa5d67e);
      else c.setHex([0x7fc462, 0x6db858, 0x8fcf6c, 0x62ad52][(ix * 7 + iz * 13) % 4]);
      col.set([c.r, c.g, c.b], k * 3);
    }
    for (let iz = 0; iz < nz - 1; iz++) for (let ix = 0; ix < nx - 1; ix++) {
      const a = iz * nx + ix, b = a + 1, d = a + nx, e = d + 1;
      if (G[a] < -6 && G[b] < -6 && G[d] < -6 && G[e] < -6) continue;
      if (hole[a] || hole[b] || hole[d] || hole[e]) continue;
      idx.push(a, d, b, b, d, e);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })); m.receiveShadow = true; this.scene.add(m);
  }

  /** yol kenarı döşemesi: meydanda geniş taş, sokaklarda kaldırım, parkta çakıl yol */
  private paving() {
    const T = this.T, M = SA_MARKS, stoneG = new Geo(), gravelG = new Geo();
    const stone = this.tex.make(128, 128, (c, w, h) => { c.fillStyle = '#efe6d4'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d3c6aa'; c.lineWidth = 3; for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) c.strokeRect(k * 64 + (r % 2) * 32, r * 32, 64, 32); }, true);
    const inR = (i: number, r: [number, number], pad = 0) => i >= r[0] - pad && i <= r[1] + pad;
    for (let i = 0; i < T.n; i++) {
      const j = (i + 1) % T.n, f = T.flags[i] | T.flags[j];
      if (f & (F_CIST | F_TRENCH)) continue;
      const wide = inR(i, M.square, 20) ? 15 : inR(i, M.hippo, 6) ? 9 : inR(i, M.east) || inR(i, M.west) || i < 20 || i > M.trench1[1] ? 7 : inR(i, M.sogukcesme) ? 3.2 : 4.6;
      const g = f & F_PARK ? gravelG : stoneG, a = T.w[i] / 2 + 1.7, b = T.w[j] / 2 + 1.7, yi = this.gy(i) - 0.07, yj = this.gy(j) - 0.07;
      for (const sd of [-1, 1]) {
        const q = [this.A(i, sd * a, yi), this.A(j, sd * b, yj), this.A(j, sd * (b + wide), yj), this.A(i, sd * (a + wide), yi)];
        if (sd > 0) g.quad(q[0], q[1], q[2], q[3], [0, i / 4], [0, (i + 1) / 4], [wide / 4, (i + 1) / 4], [wide / 4, i / 4]);
        else g.quad(q[1], q[0], q[3], q[2], [0, (i + 1) / 4], [0, i / 4], [wide / 4, i / 4], [wide / 4, (i + 1) / 4]);
      }
    }
    const mk = (g: Geo, m: THREE.Material) => { const me = new THREE.Mesh(g.build(), m); me.receiveShadow = true; this.scene.add(me); };
    mk(stoneG, new THREE.MeshLambertMaterial({ map: stone, polygonOffset: true, polygonOffsetFactor: -1 }));
    mk(gravelG, new THREE.MeshLambertMaterial({ color: 0xe6d6b0, polygonOffset: true, polygonOffsetFactor: -1 }));
  }

  /** Yerebatan Sarnıcı: iniş ve çıkış hendekleri, sütunlu salon, su, fenerler, Medusa başı */
  private cistern() {
    const T = this.T, M = SA_MARKS, top = GROUND_Y - 0.12, brick = new Geo(), slab = new Geo(), apron = new Geo(), pool = new Geo(), ceil = new Geo();
    const bt = this.tex.make(128, 128, (c, w, h) => { c.fillStyle = '#b06a4c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a4c36'; c.lineWidth = 3; for (let r = 0; r < 8; r++) for (let k = 0; k < 3; k++) c.strokeRect(k * 64 - (r % 2) * 32, r * 16, 64, 16); c.fillStyle = 'rgba(255,220,170,0.12)'; for (let k = 0; k < 40; k++) c.fillRect((k * 53) % w, (k * 31) % h, 10, 5); }, true);
    const i0 = M.trench0[0] - 16, i1 = M.trench1[1] + 26, AW = 19;
    for (let i = i0; i < i1; i++) {
      const j = i + 1, f = T.flags[this.W(i)] | T.flags[this.W(j)], a = this.hw(i) + 1.7, b = this.hw(j) + 1.7, v0 = i / 4, v1 = j / 4;
      if (f & F_CIST) {
        // tavan (üstü meydan döşemesi), yan duvarlar, su
        slab.quad(this.A(i, -(HALL + AW), top), this.A(j, -(HALL + AW), top), this.A(j, HALL + AW, top), this.A(i, HALL + AW, top), [0, v0], [0, v1], [8, v1], [8, v0]);
        ceil.quad(this.A(i, HALL, top - 0.3), this.A(j, HALL, top - 0.3), this.A(j, -HALL, top - 0.3), this.A(i, -HALL, top - 0.3), [0, v0], [0, v1], [6, v1], [6, v0]);
        for (const sd of [-1, 1]) {
          const q = [this.A(i, sd * HALL, T.y[this.W(i)] - 1.2), this.A(j, sd * HALL, T.y[this.W(j)] - 1.2), this.A(j, sd * HALL, top), this.A(i, sd * HALL, top)];
          if (sd > 0) brick.quad(q[0], q[1], q[2], q[3], [v0, 0], [v1, 0], [v1, 2], [v0, 2]); else brick.quad(q[1], q[0], q[3], q[2], [v1, 0], [v0, 0], [v0, 2], [v1, 2]);
          const w = [this.P(i, sd * a, -0.55), this.P(j, sd * b, -0.55), this.P(j, sd * HALL, -0.55), this.P(i, sd * HALL, -0.55)];
          if (sd > 0) pool.quad(w[0], w[1], w[2], w[3], [0, v0], [0, v1], [1, v1], [1, v0]); else pool.quad(w[1], w[0], w[3], w[2], [0, v1], [0, v0], [1, v0], [1, v1]);
        }
      } else {
        // hendek: iki yanda istinat duvarı ve üstte zemin döşemesi
        for (const sd of [-1, 1]) {
          const q = [this.A(i, sd * a, top), this.A(j, sd * b, top), this.A(j, sd * (b + AW), top), this.A(i, sd * (a + AW), top)];
          if (sd > 0) apron.quad(q[0], q[1], q[2], q[3], [0, v0], [0, v1], [4, v1], [4, v0]); else apron.quad(q[1], q[0], q[3], q[2], [0, v1], [0, v0], [4, v0], [4, v1]);
          const yi = T.y[this.W(i)] - 0.2, yj = T.y[this.W(j)] - 0.2;
          if (!(f & F_TRENCH) || (yi > top && yj > top)) continue;
          const r = [this.A(i, sd * a, Math.min(yi, top)), this.A(j, sd * b, Math.min(yj, top)), this.A(j, sd * b, top), this.A(i, sd * a, top)];
          if (sd > 0) brick.quad(r[0], r[1], r[2], r[3], [v0, 0], [v1, 0], [v1, 1.5], [v0, 1.5]); else brick.quad(r[1], r[0], r[3], r[2], [v1, 0], [v0, 0], [v0, 1.5], [v1, 1.5]);
        }
      }
    }
    // salonun iki ucunda giriş duvarları (yolun iki yanı)
    for (const [i, dir] of [[M.cist[0], 1], [M.cist[1], -1]] as const) {
      const a = this.hw(i) + 1.7, y0 = T.y[this.W(i)] - 1.2;
      for (const sd of [-1, 1]) {
        const q = [this.A(i, sd * a, y0), this.A(i, sd * HALL, y0), this.A(i, sd * HALL, top), this.A(i, sd * a, top)];
        if (sd * dir > 0) { brick.quad(q[1], q[0], q[3], q[2], [1, 0], [0, 0], [0, 2], [1, 2]); brick.quad(q[0], q[1], q[2], q[3], [0, 0], [1, 0], [1, 2], [0, 2]); }
        else { brick.quad(q[0], q[1], q[2], q[3], [0, 0], [1, 0], [1, 2], [0, 2]); brick.quad(q[1], q[0], q[3], q[2], [1, 0], [0, 0], [0, 2], [1, 2]); }
      }
    }
    const stone = this.tex.make(128, 128, (c, w, h) => { c.fillStyle = '#efe6d4'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d3c6aa'; c.lineWidth = 3; for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) c.strokeRect(k * 64 + (r % 2) * 32, r * 32, 64, 32); }, true);
    const add = (g: Geo, m: THREE.Material, cast = false) => { const me = new THREE.Mesh(g.build(), m); me.receiveShadow = true; me.castShadow = cast; this.scene.add(me); return me; };
    add(brick, new THREE.MeshLambertMaterial({ map: bt, side: THREE.DoubleSide }));
    add(slab, new THREE.MeshLambertMaterial({ map: stone }), true);
    add(ceil, new THREE.MeshLambertMaterial({ map: bt, color: 0x9a8f88, side: THREE.DoubleSide }));
    add(apron, new THREE.MeshLambertMaterial({ map: stone }));
    // su: koyu turkuaz, hafif ışıltı
    add(pool, new THREE.ShaderMaterial({
      uniforms: { t: this.uTime }, vertexShader: 'varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW,1.0); }',
      fragmentShader: 'uniform float t; varying vec3 vW; void main(){ float w = sin(vW.x*0.9 + t*1.3)*sin(vW.z*1.1 - t*1.1) + 0.5*sin(vW.x*2.3 - vW.z*1.7 + t*2.1); vec3 c = mix(vec3(0.02,0.16,0.20), vec3(0.05,0.36,0.40), smoothstep(-0.9,1.1,w)); c += vec3(1.0,0.62,0.25) * smoothstep(1.05,1.4,w) * 0.55; gl_FragColor = vec4(c,1.0); }',
    }));
    // sütunlar, başlıklar ve dip fenerleri
    const cols: THREE.Vector3[] = [], lampPos: number[] = [];
    const h = CIST_DEPTH + 0.6;
    for (let i = M.cist[0] + 4; i < M.cist[1] - 2; i += 6) for (const d of [-(this.hw(i) + 3.4), this.hw(i) + 3.4, -(this.hw(i) + 9.2), this.hw(i) + 9.2]) {
      const p = this.V(i, d, -0.6); cols.push(p);
      if (Math.abs(d) < 12 && ((i - M.cist[0]) / 6) % 2 < 1) lampPos.push(p.x, p.y + 0.9, p.z);
    }
    const cg = new THREE.CylinderGeometry(0.55, 0.62, h, 10); cg.translate(0, h / 2, 0);
    const capG = new THREE.BoxGeometry(1.7, 0.6, 1.7); capG.translate(0, h - 0.3, 0);
    const baseG = new THREE.BoxGeometry(1.5, 0.5, 1.5); baseG.translate(0, 0.25, 0);
    const mat = new THREE.MeshLambertMaterial({ color: 0xd9c8a4 }), m4 = new THREE.Matrix4();
    for (const g of [cg, capG, baseG]) { const im = new THREE.InstancedMesh(g, mat, cols.length); cols.forEach((p, k) => { m4.makeTranslation(p.x, p.y, p.z); im.setMatrixAt(k, m4); }); this.scene.add(im); }
    {
      const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d')!; const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,220,150,1)'); gr.addColorStop(0.3, 'rgba(255,150,60,0.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(lampPos, 3));
      const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: t, size: 5.5, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); this.scene.add(pts);
    }
    // Medusa başı: bir sütunun dibinde yan yatmış taş baş
    {
      const g = new THREE.Group(), i = Math.round((M.cist[0] + M.cist[1]) / 2) + 3;
      const head = this.mesh(new THREE.SphereGeometry(1.5, 12, 9), 0x9fb09a, 0, 1.1, 0); head.scale.set(1, 0.85, 0.95); g.add(head);
      for (let k = 0; k < 9; k++) { const a = (k / 9) * Math.PI * 2; g.add(this.mesh(new THREE.TorusGeometry(0.42, 0.16, 5, 8, Math.PI * 1.4), 0x86987f, Math.cos(a) * 1.35, 1.2 + Math.sin(a) * 1.1, -0.35)); }
      for (const sx of [-0.5, 0.5]) g.add(this.mesh(new THREE.SphereGeometry(0.2, 6, 5), 0x4d5a4a, sx, 1.3, 1.35));
      this.box(g, 0.5, 0.16, 0.2, 0x4d5a4a, 0, 0.6, 1.35);
      g.rotation.z = Math.PI / 2; this.put(g, i, this.hw(i) + 3.4, T.y[this.W(i)] - 0.4, -Math.PI / 2); g.rotation.z = Math.PI / 2;
    }
    // girişte tabela kemeri
    for (const i of [M.trench0[0] + 3]) { this.sbox(i, -(this.hw(i) + 2.3), GROUND_Y, 0.7, 5.2, 0.7, 0xb06a4c); this.sbox(i, this.hw(i) + 2.3, GROUND_Y, 0.7, 5.2, 0.7, 0xb06a4c); this.sbox(i, 0, GROUND_Y + 4.6, 0.8, 1.5, this.hw(i) * 2 + 5.4, 0x8a4c36); this.sbox(i, 0, GROUND_Y + 6.1, 1, 0.3, this.hw(i) * 2 + 6.2, 0xffc233); }
  }

  /** Sultanahmet Camii: altı minare, kademeli kubbeler, revaklı avlu */
  private blueMosque() {
    const g = new THREE.Group(), W = 0xece6da, D = 0x7f9cc4, D2 = 0x93aed0;
    this.box(g, 46, 13, 46, W, 0, 6.5, 0);
    this.box(g, 34, 6, 34, W, 0, 16, 0);
    g.add(this.mesh(new THREE.CylinderGeometry(13.5, 14.5, 5, 20), W, 0, 21.5, 0));
    this.dome(g, 13.6, D, 0, 24, 0, 0.82);
    g.add(this.mesh(new THREE.ConeGeometry(0.5, 4, 6), 0xffc233, 0, 36.5, 0));
    for (const [x, z] of [[18, 0], [-18, 0], [0, 18], [0, -18]]) this.dome(g, 9.5, D2, x, 13, z, 0.75);
    for (const [x, z] of [[17, 17], [-17, 17], [17, -17], [-17, -17]]) { g.add(this.mesh(new THREE.CylinderGeometry(4.6, 5, 4, 10), W, x, 15, z)); this.dome(g, 4.7, D, x, 17, z, 0.85); }
    for (const [x, z] of [[11, 11], [-11, 11], [11, -11], [-11, -11]]) { g.add(this.mesh(new THREE.CylinderGeometry(2.3, 2.5, 13, 8), W, x, 19, z)); this.dome(g, 2.5, D, x, 25.5, z, 0.9); }
    // avlu: alçak revak ve küçük kubbeler
    this.box(g, 44, 7, 3, W, -45, 3.5, 20.5); this.box(g, 44, 7, 3, W, -45, 3.5, -20.5); this.box(g, 3, 7, 44, W, -65.5, 3.5, 0);
    for (let k = 0; k < 7; k++) { this.dome(g, 2.6, D2, -27 - k * 6.2, 7, 20.5, 0.8); this.dome(g, 2.6, D2, -27 - k * 6.2, 7, -20.5, 0.8); this.dome(g, 2.6, D2, -65.5, 7, -18.6 + k * 6.2, 0.8); }
    g.add(this.mesh(new THREE.CylinderGeometry(3, 3, 3.4, 8), W, -45, 1.7, 0)); this.dome(g, 3.2, D, -45, 3.4, 0, 0.7); // şadırvan
    for (const [x, z] of [[24, 24], [24, -24], [-24, 24], [-24, -24]]) this.minaret(g, x, z, 50, 0xfffaf0, 0x6f87a8, 1.35);
    for (const [x, z] of [[-67, 23], [-67, -23]]) this.minaret(g, x, z, 38, 0xfffaf0, 0x6f87a8, 1.15);
    const p = SA_MARKS.mosque; g.scale.setScalar(0.85); g.position.set(p.x, GROUND_Y - 0.3, p.z); this.scene.add(g);
  }

  /** Ayasofya: pembe-kiremit gövde, payandalar, basık büyük kubbe, dört minare */
  private ayasofya() {
    const g = new THREE.Group(), R = 0xe8a48c, R2 = 0xd88a70, L = 0x9aa9b8;
    this.box(g, 48, 15, 44, R, 0, 7.5, 0);
    this.box(g, 36, 8, 32, R, 0, 19, 0);
    for (const z of [-24, 24]) for (const x of [-13, 13]) this.box(g, 9, 21, 7, R2, x, 10.5, z); // payandalar
    g.add(this.mesh(new THREE.CylinderGeometry(15.5, 16.5, 4.5, 24), 0xf1d9b8, 0, 25, 0));
    this.dome(g, 15.6, L, 0, 27, 0, 0.62);
    g.add(this.mesh(new THREE.ConeGeometry(0.5, 4, 6), 0xffc233, 0, 37.5, 0));
    for (const x of [-19, 19]) this.dome(g, 12, L, x, 19, 0, 0.7);
    for (const [x, z] of [[-26, 13], [-26, -13], [26, 13], [26, -13]]) this.dome(g, 5, L, x, 14.5, z, 0.75);
    this.box(g, 12, 9, 50, 0xf0d9a8, -30, 4.5, 0); // narteks
    this.minaret(g, 29, 26, 44, 0xc96a50, 0x6f7f96, 1.5);
    this.minaret(g, 29, -26, 44, 0xfffaf0, 0x6f7f96, 1.3);
    this.minaret(g, -34, 27, 46, 0xfffaf0, 0x6f7f96, 1.4);
    this.minaret(g, -34, -27, 46, 0xfffaf0, 0x6f7f96, 1.4);
    const p = SA_MARKS.sophia; g.position.set(p.x, this.hAt(p.x, p.z) - 0.3, p.z); g.rotation.y = 0.1; this.scene.add(g);
  }

  /** meydan: fıskiyeli havuz, lale tarhları, palmiyeler, banklar, flamalar */
  private square() {
    const T = this.T, M = SA_MARKS;
    {
      const g = new THREE.Group();
      g.add(this.mesh(new THREE.CylinderGeometry(7, 7.4, 0.9, 20), 0xf4ead6, 0, 0.45, 0));
      const w = new THREE.Mesh(new THREE.CylinderGeometry(6.3, 6.3, 0.2, 20), new THREE.MeshBasicMaterial({ color: 0x53c7e8 })); w.position.y = 0.86; g.add(w);
      g.add(this.mesh(new THREE.CylinderGeometry(1.1, 1.5, 1.8, 10), 0xf4ead6, 0, 1.4, 0));
      for (let k = 0; k < 7; k++) {
        const a = (k / 6) * Math.PI * 2, r = k === 6 ? 0 : 3.6, hh = k === 6 ? 5.5 : 2.6;
        const jg = new THREE.ConeGeometry(k === 6 ? 0.55 : 0.32, hh, 6); jg.translate(0, hh / 2, 0);
        const j = new THREE.Mesh(jg, new THREE.MeshBasicMaterial({ color: 0xeaffff, transparent: true, opacity: 0.85 })); j.position.set(Math.cos(a) * r, k === 6 ? 2.2 : 0.9, Math.sin(a) * r); g.add(j); this.jets.push(j);
      }
      this.at(g, M.fountain.x, M.fountain.z);
    }
    // lale tarhları ve palmiyeler
    const pg: THREE.BufferGeometry[] = [], lg: THREE.BufferGeometry[] = [];
    for (let i = M.square[0] + 6; i < M.square[1] + 30; i += 9) for (const sd of [-1, 1]) {
      const k = Math.floor(i / 9) + (sd > 0 ? 1 : 0), d = sd * (this.hw(i) + 4.4);
      if (k % 3 === 0) {
        const p = this.V(i, d), tr = new THREE.CylinderGeometry(0.24, 0.36, 6.5, 6); tr.translate(p.x, p.y + 3.25, p.z); pg.push(tr);
        for (let q = 0; q < 7; q++) { const lf = new THREE.BoxGeometry(3.4, 0.12, 0.9); lf.translate(1.7, 0, 0); lf.rotateZ(-0.45); lf.rotateY((q / 7) * Math.PI * 2); lf.translate(p.x, p.y + 6.5, p.z); lg.push(lf); }
      } else { this.sbox(i, d, T.y[this.W(i)] - 0.1, 5.5, 0.45, 2.2, 0x6a4a34); this.sbox(i, d, T.y[this.W(i)] + 0.3, 5.1, 0.5, 1.8, TULIP[k % TULIP.length]); }
    }
    if (pg.length) { this.scene.add(new THREE.Mesh(mergeGeometries(pg), new THREE.MeshLambertMaterial({ color: 0xa8743c }))); const lm = new THREE.Mesh(mergeGeometries(lg), new THREE.MeshLambertMaterial({ color: 0x2fbf5a })); lm.castShadow = !this.mobile; this.scene.add(lm); }
    // bayrak direkleri
    for (let i = M.square[0] + 14; i < M.square[1]; i += 26) for (const sd of [-1, 1]) {
      const g = new THREE.Group(); this.box(g, 0.18, 9, 0.18, 0xf0f0f0, 0, 4.5, 0);
      const fl = this.mesh(new THREE.BoxGeometry(2.4, 1.5, 0.06), 0xe0303a, 1.2, 8.1, 0); fl.geometry.translate(0, 0, 0); g.add(fl); this.flags.push(fl);
      this.put(g, i, sd * (this.hw(i) + 2.4));
    }
  }

  /** Hipodrom: ortada spina boyunca Dikilitaş, Yılanlı Sütun, Örme Dikilitaş; kuzeyde Alman Çeşmesi; güneyde Sfendon duvarı */
  private hippodrome() {
    const M = SA_MARKS, sp = M.spina;
    const base = (g: THREE.Group, s: number, h: number) => { this.box(g, s + 1.6, 0.6, s + 1.6, 0xe9e2d2, 0, 0.3, 0); this.box(g, s, h, s, 0xf4efe2, 0, 0.6 + h / 2, 0); };
    { // Alman Çeşmesi
      const g = new THREE.Group(); g.add(this.mesh(new THREE.CylinderGeometry(4.4, 4.8, 1, 8), 0xe9e2d2, 0, 0.5, 0));
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + Math.PI / 8; g.add(this.mesh(new THREE.CylinderGeometry(0.3, 0.3, 4.4, 6), 0x3f4a44, Math.cos(a) * 3.6, 3.2, Math.sin(a) * 3.6)); }
      g.add(this.mesh(new THREE.CylinderGeometry(4.3, 4.3, 0.7, 8), 0xe9e2d2, 0, 5.7, 0)); this.dome(g, 4.1, 0x3f9a7a, 0, 6, 0, 0.8); g.add(this.mesh(new THREE.ConeGeometry(0.3, 1.6, 6), 0xffc233, 0, 10, 0));
      g.add(this.mesh(new THREE.CylinderGeometry(1.5, 1.7, 1.6, 8), 0xf4efe2, 0, 1.8, 0));
      this.at(g, M.german.x, M.german.z);
    }
    // spina: iki kulvarın arasında alçak taş set ve lale tarhları
    this.abox(sp[1].x, GROUND_Y - 0.2, (sp[0].z + sp[2].z) / 2, 7, 0.7, sp[2].z - sp[0].z + 22, 0xe9e2d2);
    for (const [k, z] of [[0, (sp[0].z + sp[1].z) / 2], [1, (sp[1].z + sp[2].z) / 2]] as const) this.abox(sp[1].x, GROUND_Y + 0.5, z, 4, 0.5, 9, TULIP[k * 2]);
    { // Dikilitaş (Theodosius)
      const g = new THREE.Group(); base(g, 4.2, 3.4);
      for (const [x, z] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) this.box(g, 0.7, 0.7, 0.7, 0x9a7a3a, x, 4.35, z);
      const sh = new THREE.CylinderGeometry(1.25, 2.0, 19, 4); sh.rotateY(Math.PI / 4); g.add(this.mesh(sh, 0xe09a84, 0, 14.2, 0));
      const tip = new THREE.ConeGeometry(1.25, 2, 4); tip.rotateY(Math.PI / 4); g.add(this.mesh(tip, 0xe09a84, 0, 24.7, 0));
      this.at(g, sp[0].x, sp[0].z, 0, GROUND_Y + 0.4);
    }
    { // Yılanlı Sütun
      const g = new THREE.Group(); g.add(this.mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.5, 14), 0xd9d0bc, 0, 0.25, 0));
      for (let k = 0; k < 16; k++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.62 - k * 0.012, 0.66 - k * 0.012, 0.5, 6), toon(k % 2 ? 0x3f8a72 : 0x4fa588)); s.position.y = 0.75 + k * 0.48; s.rotation.y = k * 0.5; s.castShadow = true; g.add(s); }
      this.at(g, sp[1].x, sp[1].z, 0, GROUND_Y + 0.4);
    }
    { // Örme Dikilitaş
      const g = new THREE.Group(); base(g, 3.6, 2.4);
      for (let k = 0; k < 11; k++) { const w = 2.9 - k * 0.14; this.box(g, w, 1.9, w, k % 2 ? 0xcdb894 : 0xbfa882, 0, 3.95 + k * 1.9, 0).rotation.y = (k % 3) * 0.05; }
      this.at(g, sp[2].x, sp[2].z, 0, GROUND_Y + 0.4);
    }
    // araba yarışı takımlarının renklerinde bayraklar (Maviler, Yeşiller, Kırmızılar, Beyazlar)
    const [h0, h1] = M.hippo, len = h1 - h0;
    for (let k = 0; k < 8; k++) { const i = h0 + 10 + k * Math.floor((len - 20) / 8), g = new THREE.Group(); this.box(g, 0.2, 7, 0.2, 0xf0f0f0, 0, 3.5, 0); const fl = this.mesh(new THREE.BoxGeometry(2.2, 1.3, 0.06), [0x2f8fdc, 0x3fae5a, 0xe0303a, 0xf3f3f3][k % 4], 1.1, 6.2, 0); g.add(fl); this.flags.push(fl); this.put(g, i, this.hw(i) + 2.6); }
    // Sfendon: firketenin dışında kemerli istinat duvarı
    for (let i = Math.round(h0 + len * 0.36); i < h0 + len * 0.66; i += 7) { this.sbox(i, this.hw(i) + 9.5, GROUND_Y - 0.2, 8.2, 6.5, 2.4, 0xcdb894); this.sbox(i, this.hw(i) + 9.2, GROUND_Y + 6.3, 8.4, 0.7, 3, 0xe9e2d2); this.sbox(i, this.hw(i) + 8.2, GROUND_Y - 0.2, 3.2, 4.2, 0.4, 0x8a6a4e); }
  }

  /** Soğukçeşme Sokağı: sağda sur dibinde cumbalı ahşap evler, solda Ayasofya'nın avlu duvarı, sokak boyunca flamalar */
  private streets() {
    const T = this.T, [s0, s1] = SA_MARKS.sogukcesme;
    const spots: { p: THREE.Vector3; ry: number; w: number; h: number; d: number; c: number; sd: number }[] = [];
    for (let i = s0 + 4; i < s1 - 4; i += 6) { this.sbox(i, -(this.hw(i) + 2.8), T.y[this.W(i)] - 0.5, 6.4, 5.2, 1, 0xe2cfae); this.sbox(i, -(this.hw(i) + 2.8), T.y[this.W(i)] + 4.7, 6.6, 0.4, 1.4, 0xc9744a); }
    for (const sd of [1]) for (let i = s0 + 6; i < s1 - 4; i += 9) {
      // virajın iç tarafında evler birbirine girmesin: sıkı iç virajlarda seyrelt
      const j = this.W(i + 5), k = this.W(i - 5), turn = T.tx[k] * T.tz[j] - T.tz[k] * T.tx[j];
      if (turn * sd > 0.3 && Math.floor(i / 9) % 2) continue;
      const w = 7.6, d = 6.5 + this.rnd() * 1.5, h = 6.5 + Math.floor(this.rnd() * 3) * 1.6;
      const p = this.V(i, sd * (this.hw(i) + 1.9 + 3.4 + d / 2)); p.y -= 0.6;
      if (this.near(p.x, p.z, sd, i)) continue;
      spots.push({ p, ry: -this.yaw(i), w, h, d, c: HOUSE[Math.floor(this.rnd() * HOUSE.length)], sd });
    }
    const wins = this.winTex();
    const bg = new THREE.BoxGeometry(1, 1, 1); bg.translate(0, 0.5, 0);
    { const uv = bg.attributes.uv as THREE.BufferAttribute; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * 3, uv.getY(k) * 3); }
    const mat = new THREE.MeshLambertMaterial({ map: wins });
    const body = new THREE.InstancedMesh(bg, mat, spots.length), cumba = new THREE.InstancedMesh(bg, mat, spots.length);
    const rg = new THREE.ConeGeometry(0.74, 1, 4); rg.rotateY(Math.PI / 4); rg.translate(0, 0.5, 0);
    const roof = new THREE.InstancedMesh(rg, new THREE.MeshLambertMaterial({ color: 0xffffff }), spots.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3();
    spots.forEach((s, k) => {
      q.setFromAxisAngle(up, s.ry);
      m.compose(s.p, q, v.set(s.w, s.h, s.d)); body.setMatrixAt(k, m); body.setColorAt(k, c.setHex(s.c));
      // cumba: üst katta sokağa taşan çıkma
      const off = new THREE.Vector3(0, 3.1, -s.sd * (s.d / 2 + 0.55)).applyQuaternion(q).add(s.p);
      m.compose(off, q, v.set(s.w * 0.56, s.h - 3.6, 1.5)); cumba.setMatrixAt(k, m); cumba.setColorAt(k, c.setHex(s.c).offsetHSL(0, 0, 0.06));
      m.compose(v.set(s.p.x, s.p.y + s.h, s.p.z).clone(), q, new THREE.Vector3(s.w * 1.12, 2.4, s.d * 1.2)); roof.setMatrixAt(k, m); roof.setColorAt(k, c.setHex([0xc9482e, 0xb83c28, 0xd9583a][k % 3]));
    });
    for (const im of [body, cumba, roof]) { im.castShadow = !this.mobile; im.receiveShadow = true; this.scene.add(im); }
    // flamalar: sokağın bir yanından öbürüne
    for (let i = s0 + 10, n = 0; i < s1 - 6; i += 13, n++) {
      const a = this.V(i, -(this.hw(i) + 3), 6.2), b = this.V(i, this.hw(i) + 3, 6.2);
      for (let k = 1; k < 9; k++) {
        const t = k / 9, sag = Math.sin(t * Math.PI) * 0.9, g = new THREE.ConeGeometry(0.34, 0.8, 3); g.rotateX(Math.PI);
        g.translate(a.x + (b.x - a.x) * t, a.y - sag - 0.4, a.z + (b.z - a.z) * t); this.solid(g, TULIP[(k + n) % TULIP.length]);
      }
      const rope = new THREE.BoxGeometry(a.distanceTo(b), 0.05, 0.05); rope.rotateY(-Math.atan2(b.z - a.z, b.x - a.x)); rope.translate((a.x + b.x) / 2, a.y - 0.45, (a.z + b.z) / 2); this.solid(rope, 0x6a5a4a);
    }
  }
  private winTex() { return this.tex.make(64, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#34587e'; for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) { c.fillRect(8 + k * 32, 10 + r * 32, 16, 18); } c.fillStyle = 'rgba(255,255,255,0.75)'; for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) { c.fillRect(15 + k * 32, 10 + r * 32, 2, 18); c.fillRect(8 + k * 32, 18 + r * 32, 16, 2); } c.fillStyle = 'rgba(0,0,0,0.10)'; c.fillRect(0, h - 4, w, 4); }, true); }
  /** nokta, verilen örnek dışındaki pist parçalarına çok mu yakın */
  private near(x: number, z: number, _sd: number, self: number, pad = 9) {
    const T = this.T;
    for (let i = 0; i < T.n; i += 3) { if (Math.abs(i - self) < 26 || Math.abs(i - self) > T.n - 26) continue; const dx = x - T.x[i], dz = z - T.z[i]; if (dx * dx + dz * dz < (T.w[i] / 2 + pad) ** 2) return true; }
    return false;
  }

  /** Gülhane Parkı: çınarlar, lale tarhları, banklar */
  private park() {
    const T = this.T, [p0, p1] = SA_MARKS.park;
    for (let i = p0 + 3, n = 0; i < p1 - 2; i += 6, n++) for (const sd of [-1, 1]) {
      const d = sd * (this.hw(i) + 3.6), y = T.y[this.W(i)] - 0.1 + (n % 2) * 0.04;
      // virajın iç yanında tarhlar birbirine girmesin: boy, komşu tarha kalan yere göre kısalır (üst üste binen yüzeyler titreşiyordu)
      const c0 = this.V(i, d), room = Math.min(c0.distanceTo(this.V(i - 6, sd * (this.hw(i - 6) + 3.6))), c0.distanceTo(this.V(i + 6, sd * (this.hw(i + 6) + 3.6))));
      const len = Math.max(2.4, Math.min(5, room - 1));
      this.sbox(i, d, y, len, 0.4, 2.4, 0x5c4630); this.sbox(i, d, y + 0.3, len - 0.4, 0.55, 2, TULIP[(n + (sd > 0 ? 2 : 0)) % TULIP.length]);
      if (n % 5 === 2) { const b = sd * (this.hw(i) + 6.6); this.sbox(i, b, y, 2.4, 0.5, 0.7, 0x8a5a34); this.sbox(i, b + sd * 0.3, y + 0.5, 2.4, 0.7, 0.14, 0x8a5a34); }
    }
    // çınarlar: kalın gövde, geniş taç
    const pts: { p: THREE.Vector3; s: number }[] = [];
    for (let i = p0 - 6; i < p1 + 4; i += 7) for (const sd of [-1, 1]) for (const off of [8.5, 17, 27]) {
      if (this.rnd() < 0.18) continue;
      const p = this.V(i + this.rnd() * 4, sd * (this.hw(i) + off + this.rnd() * 3));
      if (this.near(p.x, p.z, sd, i, 7)) continue;
      p.y = this.hAt(p.x, p.z) - 0.3; pts.push({ p, s: 0.9 + this.rnd() * 0.6 });
    }
    const trunk = new THREE.CylinderGeometry(0.5, 0.75, 5, 7); trunk.translate(0, 2.5, 0);
    const crown = mergeGeometries([new THREE.IcosahedronGeometry(4.2, 0).translate(0, 8, 0), new THREE.IcosahedronGeometry(3.1, 0).translate(2.6, 6.4, 1), new THREE.IcosahedronGeometry(3, 0).translate(-2.4, 6.8, -1.2)]);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    const tm = new THREE.InstancedMesh(trunk, new THREE.MeshLambertMaterial({ color: 0x9a7a54 }), pts.length), cr = new THREE.InstancedMesh(crown, new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), pts.length);
    pts.forEach((t, k) => { q.setFromAxisAngle(up, k * 1.7); m.compose(t.p, q, new THREE.Vector3(t.s, t.s, t.s)); tm.setMatrixAt(k, m); cr.setMatrixAt(k, m); cr.setColorAt(k, c.setHex([0x3fb85a, 0x58cf6a, 0x2f9a4e, 0x79d86a, 0xe8b83a][k % 5])); });
    cr.castShadow = !this.mobile; tm.castShadow = !this.mobile; this.scene.add(tm, cr);
  }

  /** Topkapı: Bâb-ı Hümayun (pistin kuzeydoğu köşesinde), Soğukçeşme boyunca mazgallı surlar, arkada Adalet Kulesi, tırmanışta selviler */
  private topkapi() {
    const T = this.T, M = SA_MARKS, ST = 0xe6dcc6, ST2 = 0xd6c9ae, LEAD = 0x5f7088;
    { // Bâb-ı Hümayun: kemerli büyük kapı, iki yanında nişler
      const g = new THREE.Group();
      this.box(g, 9, 15, 9, ST, 0, 7.5, -10.5); this.box(g, 9, 15, 9, ST, 0, 7.5, 10.5); this.box(g, 9, 6, 12, ST, 0, 12, 0);
      this.box(g, 9.6, 1, 31, ST2, 0, 15.5, 0);
      for (let k = -6; k <= 6; k++) this.box(g, 9.2, 1.3, 1.3, ST, 0, 16.6, k * 2.4);
      this.box(g, 0.4, 9, 10.5, 0x3a2f2a, 4.4, 4.5, 0);          // kapı boşluğu
      this.box(g, 0.5, 2.2, 9, 0x2f6a5a, 4.5, 11, 0); this.box(g, 0.56, 0.6, 7.6, 0xffc233, 4.52, 11, 0);
      for (const z of [-10.5, 10.5]) this.box(g, 0.4, 5, 3, 0xcdb894, 4.5, 4, z);
      const dx = M.sophia.x - M.gate.x, dz = M.sophia.z - M.gate.z;
      this.at(g, M.gate.x, M.gate.z, -Math.atan2(dz, dx));
    }
    // surlar: Soğukçeşme'nin sağında, evlerin arkasında
    const [s0, s1] = M.sogukcesme;
    for (let i = s0 - 20, k = 0; i < s1 + 6; i += 7, k++) {
      const d = this.hw(i) + 15.5, p = this.V(i, d);
      if (this.near(p.x, p.z, 1, i, 6)) continue;
      const gy = Math.min(this.hAt(p.x, p.z), T.y[this.W(i)]) - 1;
      this.sbox(i, d, gy, 7.2, 11, 2.6, ST); this.sbox(i, d, gy + 11, 7.2, 0.6, 3, ST2);
      for (const o of [-2.4, 0, 2.4]) this.sbox(i + o, d, gy + 11.6, 1.2, 1, 3, ST);
      if (k % 5 === 2) { this.sbox(i, d + 1, gy, 5.4, 15, 5.4, ST); this.sbox(i, d + 1, gy + 15, 6, 0.7, 6, ST2); }
    }
    { // Adalet Kulesi: surların ardında
      const a = new THREE.Group(), x = M.gate.x - 86, z = M.gate.z - 52;
      this.box(a, 7, 22, 7, ST, 0, 11, 0); this.box(a, 8, 1, 8, ST2, 0, 22.5, 0); this.box(a, 5, 8, 5, 0xfffaf0, 0, 27, 0);
      for (const [px, pz] of [[-2.2, -2.2], [2.2, -2.2], [-2.2, 2.2], [2.2, 2.2]]) this.box(a, 0.6, 8, 0.6, ST2, px, 27, pz);
      const cone = new THREE.ConeGeometry(4.2, 10, 4); cone.rotateY(Math.PI / 4); a.add(this.mesh(cone, LEAD, 0, 36, 0)); a.add(this.mesh(new THREE.SphereGeometry(0.45, 6, 5), 0xffc233, 0, 41.4, 0));
      this.at(a, x, z); this.keepOut.push({ x, z, r: 14 });
      // saray koğuşları: kubbeli alçak yapılar
      for (let k = 0; k < 6; k++) { const b = new THREE.Group(), bx = x - 40 + k * 16, bz = z - 22 - (k % 2) * 14; this.box(b, 12, 6, 10, 0xf1e6cf, 0, 3, 0); this.dome(b, 4, LEAD, 0, 6, 0, 0.8); this.at(b, bx, bz); this.keepOut.push({ x: bx, z: bz, r: 10 }); }
    }
    // tırmanış yolunun iki yanında selviler
    const [d0, d1] = M.climb, cyp: THREE.BufferGeometry[] = [], trk: THREE.BufferGeometry[] = [];
    for (let q = d0 + 4; q < d1 - 14; q += 8) for (const sd of [-1, 1]) {
      const p = this.V(q, sd * (this.hw(q) + 6)); p.y = this.gy(q) - 0.3;
      const c = new THREE.ConeGeometry(1.5, 9.5, 7); c.translate(p.x, p.y + 6.3, p.z); cyp.push(c);
      const t = new THREE.CylinderGeometry(0.25, 0.35, 2, 6); t.translate(p.x, p.y + 1, p.z); trk.push(t);
    }
    const cm = new THREE.Mesh(mergeGeometries(cyp), new THREE.MeshLambertMaterial({ color: 0x1f7a4a, flatShading: true })); cm.castShadow = !this.mobile; this.scene.add(cm, new THREE.Mesh(mergeGeometries(trk), new THREE.MeshLambertMaterial({ color: 0x8a5a30 })));
  }

  private blocked(x: number, z: number) { return this.keepOut.some((k) => (x - k.x) ** 2 + (z - k.z) ** 2 < k.r * k.r); }

  /** çevredeki mahalle: kiremit çatılı renkli evler */
  private town() {
    const n = this.mobile ? 240 : 560, T = this.T, spots: { x: number; y: number; z: number; ry: number; w: number; h: number; d: number; c: number }[] = [];
    let guard = 0;
    while (spots.length < n && guard++ < n * 40) {
      const x = -520 + this.rnd() * 1040, z = -540 + this.rnd() * 1180, cl = this.classify(x, z);
      if (cl.dist > 325 || cl.e < 22 || this.blocked(x, z)) continue;
      const f = T.flags[cl.i]; if (f & F_PARK && cl.e < 70) continue;
      if (f & (F_CIST | F_TRENCH) && cl.e < 24) continue;
      const w = 8 + this.rnd() * 6, d = 8 + this.rnd() * 5, h = 4.5 + this.rnd() * 5.5;
      if (spots.some((s) => Math.abs(s.x - x) < 11 && Math.abs(s.z - z) < 11)) continue;
      spots.push({ x, y: this.hAt(x, z) - 1.5, z, ry: -this.yaw(cl.i) + (this.rnd() - 0.5) * 0.3, w, h: h + 1.5, d, c: HOUSE[Math.floor(this.rnd() * HOUSE.length)] });
    }
    const bg = new THREE.BoxGeometry(1, 1, 1); bg.translate(0, 0.5, 0);
    { const uv = bg.attributes.uv as THREE.BufferAttribute; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * 4, uv.getY(k) * 4); }
    const body = new THREE.InstancedMesh(bg, new THREE.MeshLambertMaterial({ map: this.winTex() }), spots.length);
    const rg = new THREE.ConeGeometry(0.74, 1, 4); rg.rotateY(Math.PI / 4); rg.translate(0, 0.5, 0);
    const roof = new THREE.InstancedMesh(rg, new THREE.MeshLambertMaterial({ color: 0xffffff }), spots.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
    spots.forEach((s, k) => {
      q.setFromAxisAngle(up, s.ry);
      m.compose(new THREE.Vector3(s.x, s.y, s.z), q, new THREE.Vector3(s.w, s.h, s.d)); body.setMatrixAt(k, m); body.setColorAt(k, c.setHex(s.c));
      m.compose(new THREE.Vector3(s.x, s.y + s.h, s.z), q, new THREE.Vector3(s.w * 1.08, 2.6 + s.w * 0.12, s.d * 1.08)); roof.setMatrixAt(k, m); roof.setColorAt(k, c.setHex([0xd9583a, 0xc9482c, 0xe0683f, 0xb83c2a][k % 4]));
    });
    body.castShadow = roof.castShadow = !this.mobile; body.receiveShadow = true; this.scene.add(body, roof);
  }

  private trees() {
    const n = this.mobile ? 180 : 420, kinds: { p: THREE.Vector3; s: number; k: number }[] = [], T = this.T;
    let guard = 0;
    while (kinds.length < n && guard++ < n * 40) {
      const x = -520 + this.rnd() * 1040, z = -540 + this.rnd() * 1180, cl = this.classify(x, z);
      if (cl.dist > 340 || cl.e < 9 || this.blocked(x, z)) continue;
      if (T.flags[cl.i] & (F_CIST | F_TRENCH | F_SGAP) && cl.e < 22) continue;
      const [s0, s1] = SA_MARKS.sogukcesme; if (cl.i > s0 && cl.i < s1 && cl.e < 24) continue;
      kinds.push({ p: new THREE.Vector3(x, this.hAt(x, z) - 0.3, z), s: 0.8 + this.rnd() * 0.7, k: Math.floor(this.rnd() * 10) });
    }
    const trunk = new THREE.CylinderGeometry(0.25, 0.4, 3, 6); trunk.translate(0, 1.5, 0);
    const cyp = new THREE.ConeGeometry(1.5, 9, 7); cyp.translate(0, 6, 0);
    const ball = new THREE.IcosahedronGeometry(3, 0); ball.translate(0, 5, 0);
    const sets: [THREE.BufferGeometry, number, (k: number) => boolean][] = [[cyp, 0x1f7a4a, (k) => k < 4], [ball, 0x3fc25a, (k) => k >= 4 && k < 7], [ball, 0x58d86a, (k) => k === 7 || k === 8], [ball, 0xff6fb8, (k) => k >= 9]];
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), all = new THREE.InstancedMesh(trunk, new THREE.MeshLambertMaterial({ color: 0x8a5a30 }), kinds.length);
    kinds.forEach((t, k) => { m.compose(t.p, q, new THREE.Vector3(t.s, t.s, t.s)); all.setMatrixAt(k, m); }); this.scene.add(all);
    for (const [geo, col, test] of sets) {
      const list = kinds.filter((t) => test(t.k)), im = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ color: col, flatShading: true }), list.length);
      list.forEach((t, k) => { m.compose(t.p, q, new THREE.Vector3(t.s, t.s, t.s)); im.setMatrixAt(k, m); }); im.castShadow = !this.mobile; this.scene.add(im);
    }
  }
}
