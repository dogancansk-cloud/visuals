// Boğaz dünyası: boyalı deniz, iki yaka, tepelerde evler, Kız Kulesi, Galata ve Boğaz köprüleri, camiler, saraylar, yalılar.
// Canlı çevre: seyreden vapurlar, sallanan tekneler, zıplayan yunuslar, olta sallayan balıkçılar, dalgalanan bayraklar.
import * as THREE from 'three';
import { TX, lamVC, own } from '../look';
import { Geo, bakeParts, lanternGeo, signBoard, type Track, type Textures } from '../track';
import { F_BRIDGE, F_RAMP } from '../trackpath';
import { F_SEA, F_WOOD, F_GAP, QUAY_Y, BG_MARKS } from './bgpath';
import { ferryGeo, objMat } from '../models';
import { todU } from '../tod';
import { Batch, C, K, S, blend, buildHouses, cone, foamMat, groundMesh, mat4, plantTrees, seaPlane, shade, skyDome, treeSet, type House, type Part, type TreeSpot } from '../world/kit';
import { GOLD, LEAD, LEAD2, LIME, LIME2, RED, ROSE, WARM, WHITE, add, clockTower, dome, emit, finial, flags, galataTower, hull, imperialMosque, minaret, palaceHall, palaceWing, portico, window as win, windows, type FlagSpot, type Kit } from '../world/arch';

export const BG_SUN = new THREE.Vector3(0.52, 0.74, 0.42).normalize();
const VIVID = [0xf2685c, 0xf7c95a, 0x6ab4f0, 0xffffff, 0xf7a3c0, 0x6fcf9c, 0xf5a25c, 0xfff0d0, 0xffe3b0, 0x7fd4dc, 0xffffff, 0xf0d9b8];
const hex = (c: number) => '#' + c.toString(16).padStart(6, '0');
const WOODC = 0xb06a38, DECK = 0xe0a86a, NAVY = 0x1f3f7e;

interface Cruiser { g: THREE.Mesh; x: number; z0: number; z1: number; t: number; sp: number; dir: number }
interface Dolphin { g: THREE.Mesh; cx: number; cz: number; r: number; ph: number }
interface Puff { m: THREE.Sprite; at: () => THREE.Vector3; t: number; r: number; c: number }
interface Bob { im: THREE.InstancedMesh; k: number; x: number; z: number; yaw: number; ph: number; s: number }

export class Bosphorus {
  skyMats: THREE.ShaderMaterial[] = [];
  readonly uTime = { value: 0 };
  readonly uPlayer = { value: new THREE.Vector3(1e5, 0, 1e5) };
  /** evler arka planda örülür */
  ready: Promise<void> = Promise.resolve();
  private T: Track['T'];
  private rnd: () => number;
  private gx0 = -780; private gz0 = -620; private gs = 12; private gnx = 128; private gnz = 132; private gh!: Float32Array;
  private bobs: Bob[] = []; private cruisers: Cruiser[] = []; private dolphins: Dolphin[] = []; private puffs: Puff[] = [];
  private rods: { im: THREE.InstancedMesh; base: THREE.Matrix4[] } | null = null;
  private waterMat!: THREE.ShaderMaterial; private flagList: FlagSpot[] = []; private houses: House[] = [];
  private b: Batch; private foam = new Geo();
  constructor(private scene: THREE.Scene, private track: Track, private tex: Textures, private mobile: boolean) {
    this.T = track.T; this.b = new Batch(110, 950);
    let seed = 23; this.rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); for (let k = 0; k < 418; k++) this.rnd(); // yerleşim önceki sürümle aynı kalsın
    skyDome(scene, this.skyMats, BG_SUN);
    this.waterMat = seaPlane(scene, BG_SUN, { deep: 'vec3(0.00, 0.20, 0.50)', mid: 'vec3(0.01, 0.40, 0.68)', lite: 'vec3(0.08, 0.66, 0.78)', foam: 0.55, sky: 0.42 }).material as THREE.ShaderMaterial; this.skyMats.push(this.waterMat);
    this.terrain(); this.quays(); this.pier(); this.ferries(); this.galataBridge(); this.bigBridge();
    this.kizKulesi(); this.landmarks(); this.yalis(); this.town(); this.trees(); this.boats(); this.rows(); this.signs();
    this.b.flush(scene, { cast: (m) => m !== 'glass' });
    flags(scene, this.flagList, this.uTime);
    if (this.foam.p.length) { const f = new THREE.Mesh(this.foam.build(), foamMat(this.uTime)); f.renderOrder = 2; f.frustumCulled = false; scene.add(f); }
    this.ready = buildHouses(scene, this.houses, 1100);
  }

  // ---------- yardımcılar ----------
  private W(i: number) { return ((Math.round(i) % this.T.n) + this.T.n) % this.T.n; }
  private P(i: number, d: number, dy = 0) { const T = this.T, k = this.W(i); return [T.x[k] - T.tz[k] * d, T.y[k] + dy, T.z[k] + T.tx[k] * d] as const; }
  private V(i: number, d: number, dy = 0) { const p = this.P(i, d, dy); return new THREE.Vector3(p[0], p[1], p[2]); }
  private yaw(i: number) { const k = this.W(i); return Math.atan2(this.T.tz[k], this.T.tx[k]); }
  /** pist yanındaki yerel eksen: +x pist yönü, +z sağ (deniz) */
  private at(i: number, d: number, y: number | null = null, turn = 0) { const p = this.V(i, d); return mat4(p.x, y ?? this.hAt(p.x, p.z), p.z, this.yaw(i) + turn); }

  // ---------- arazi sınıflaması ----------
  /** en yakın pist örneği, yanal konum (sağ +), kara mı */
  private classify(x: number, z: number) {
    const T = this.T; let bi = 0, bd = 1e18;
    for (let i = 0; i < T.n; i += 2) { const dx = x - T.x[i], dz = z - T.z[i], dd = dx * dx + dz * dz; if (dd < bd) { bd = dd; bi = i; } }
    const d = (x - T.x[bi]) * -T.tz[bi] + (z - T.z[bi]) * T.tx[bi], hw = T.w[bi] / 2;
    const land = !(T.flags[bi] & F_SEA) && d < hw + 3;
    return { i: bi, d, land, e: -d - (hw + 7), dist: Math.sqrt(bd) };
  }
  private noise(x: number, z: number) { return 0.5 + 0.25 * Math.sin(x * 0.013 + 1.3) * Math.cos(z * 0.017) + 0.25 * Math.sin(x * 0.031 - z * 0.027 + 2.1); }
  private heightOf(c: ReturnType<Bosphorus['classify']>, x: number, z: number) {
    if (!c.land) return -7;
    const base = QUAY_Y - 0.15;
    if (c.e <= 20) return base;
    const t = Math.min(1, (c.e - 20) / 180);
    return base + Math.pow(t, 1.15) * (44 + 26 * this.noise(x, z)) * (x > 0 ? 0.72 : 1);
  }
  hAt(x: number, z: number) {
    const fx = (x - this.gx0) / this.gs, fz = (z - this.gz0) / this.gs;
    const ix = Math.max(0, Math.min(this.gnx - 2, Math.floor(fx))), iz = Math.max(0, Math.min(this.gnz - 2, Math.floor(fz)));
    const tx = Math.max(0, Math.min(1, fx - ix)), tz = Math.max(0, Math.min(1, fz - iz)), G = this.gh, n = this.gnx;
    const h = (G[iz * n + ix] * (1 - tx) + G[iz * n + ix + 1] * tx) * (1 - tz) + (G[(iz + 1) * n + ix] * (1 - tx) + G[(iz + 1) * n + ix + 1] * tx) * tz;
    return Math.max(h, 0);
  }
  private m1 = new THREE.Matrix4(); private m2 = new THREE.Matrix4(); private q1 = new THREE.Quaternion(); private e1 = new THREE.Euler(); private v1 = new THREE.Vector3(); private v2 = new THREE.Vector3();
  update(a: number, b?: number) {
    const t = b ?? a, dt = b === undefined ? 0 : a;
    this.uTime.value = t; for (const m of this.skyMats) m.uniforms.t.value = t;
    if (b === undefined) return;
    const dirty = new Set<THREE.InstancedMesh>();
    for (const o of this.bobs) { this.e1.set(Math.cos(t * 0.9 + o.ph) * 0.05, -o.yaw, Math.sin(t * 1.1 + o.ph) * 0.06, 'YXZ'); o.im.setMatrixAt(o.k, this.m1.compose(this.v1.set(o.x, 0.12 + Math.sin(t * 1.3 + o.ph) * 0.28, o.z), this.q1.setFromEuler(this.e1), this.v2.set(o.s, o.s, o.s))); dirty.add(o.im); }
    for (const im of dirty) im.instanceMatrix.needsUpdate = true;
    for (const c of this.cruisers) {
      c.t += dt * c.sp * c.dir; if (c.t > 1) { c.t = 1; c.dir = -1; } if (c.t < 0) { c.t = 0; c.dir = 1; }
      c.g.position.set(c.x + Math.sin(c.t * 6) * 14, Math.sin(t * 1.2 + c.x) * 0.25 - 0.2, c.z0 + (c.z1 - c.z0) * c.t);
      c.g.rotation.y = c.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
    }
    for (const d of this.dolphins) {
      const u = (t * 0.55 + d.ph) % 3, a2 = t * 0.25 + d.ph * 2, x = d.cx + Math.cos(a2) * d.r, z = d.cz + Math.sin(a2) * d.r;
      if (u < 1) { const k = u * Math.PI; d.g.visible = true; d.g.position.set(x, Math.sin(k) * 2.6 - 0.5, z); d.g.rotation.set(0, -a2 - Math.PI / 2, Math.cos(k) * 0.9); } else d.g.visible = false;
    }
    if (this.rods) { this.rods.base.forEach((m, k) => this.rods!.im.setMatrixAt(k, this.m1.multiplyMatrices(m, this.m2.makeRotationZ(Math.sin(t * 1.4 + k * 1.9) * 0.10 + (Math.sin(t * 0.37 + k) > 0.96 ? 0.42 : 0))))); this.rods.im.instanceMatrix.needsUpdate = true; }
    const nk = 1 - 0.74 * todU.value.y, sk = todU.value.x;
    for (const p of this.puffs) {
      p.t += dt * 0.45; if (p.t > 1) p.t -= 1;
      const w = p.at(); p.m.position.set(w.x + p.t * 5, w.y + p.t * 9, w.z + p.t * 3); p.m.scale.setScalar(p.r * (0.6 + p.t * 1.9)); p.m.material.color.setHex(p.c).multiplyScalar(nk); if (sk) { p.m.material.color.g *= 0.80; p.m.material.color.b *= 0.78; } p.m.material.opacity = 0.9 * Math.min(1, p.t * 6) * (1 - p.t);
    }
  }
  private puffTex: THREE.CanvasTexture | null = null;
  /** boyalı duman topu: üst üste binen yumuşak yuvarlaklar, altı morumsu gölgeli */
  private puff(at: () => THREE.Vector3, r: number, t: number, c = 0xffffff) {
    if (!this.puffTex) { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d')!; for (const [lay, dy] of [['#b9b6d6', 5], ['#e6e4f4', 0], ['#ffffff', -6]] as const) for (const [x, y, q] of [[64, 66, 36], [36, 74, 24], [92, 76, 23], [48, 48, 25], [82, 50, 24]]) { const k = lay === '#ffffff' ? 0.72 : 1; g.fillStyle = lay; g.beginPath(); g.arc(x, y + dy, q * k, 0, 7); g.fill(); } this.puffTex = new THREE.CanvasTexture(cv); this.puffTex.colorSpace = THREE.SRGBColorSpace; }
    const pm = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.puffTex, color: c, transparent: true, opacity: 0.8, depthWrite: false, rotation: t * 9 })); this.scene.add(pm); this.puffs.push({ m: pm, at, t, r: r * 2.6, c });
  }

  // ---------- zemin ----------
  private terrain() {
    const nx = this.gnx, nz = this.gnz, s = this.gs, G = (this.gh = new Float32Array(nx * nz)), A = new Float32Array(nx * nz * 2);
    for (let iz = 0; iz < nz; iz++) for (let ix = 0; ix < nx; ix++) {
      const x = this.gx0 + ix * s, z = this.gz0 + iz * s, k = iz * nx + ix, cl = this.classify(x, z), n = Math.sin(x * 0.031) * Math.sin(z * 0.027) + 0.5 * Math.sin(x * 0.07 + z * 0.05); G[k] = this.heightOf(cl, x, z);
      A[k * 2] = !cl.land ? 0 : cl.e < 6 ? 0.1 : cl.e < 20 ? 0.62 : n < -0.95 ? 0.42 : 1; A[k * 2 + 1] = !cl.land ? 1 : cl.e < 6 ? 0.1 : n < -0.8 ? 0.8 : 0.12;
    }
    const at = (x: number, z: number) => Math.round((z - this.gz0) / s) * nx + Math.round((x - this.gx0) / s);
    groundMesh(this.scene, { x0: this.gx0, z0: this.gz0, step: s, nx, nz, h: (x, z) => G[at(x, z)], w: (x, z) => { const k = at(x, z); return [A[k * 2], A[k * 2 + 1]]; }, skip: (_x, _z, h) => h.every((q) => q < -6), tile: 22 });
  }

  /** kıyı boyunca rıhtım: taş kaldırım, kenar taşı, denize inen duvar, lastikler, babalar, köpük */
  private quays() {
    const T = this.T, top = new Geo(), lip = new Geo(), left = new Geo(), u = [0, 0];
    const boll = bakeParts([[C(0.30, 0.40, 0.16, 0, 0.08, 0, 10), 0x4a5470], [C(0.20, 0.26, 0.5, 0, 0.38, 0, 10), NAVY], [C(0.24, 0.24, 0.09, 0, 0.5, 0, 10), GOLD], [S(0.36, 0, 0.72, 0, 1, 0.55, 1, 10, 6), NAVY]], { ground: 0 }), tire = bakeParts([[new THREE.TorusGeometry(0.5, 0.19, 6, 12), 0x3a3850], [new THREE.TorusGeometry(0.5, 0.06, 4, 12).translate(0, 0, 0.17), 0x6a6884]], { k: 0 }), crate = bakeParts([[K(0.95, 0.6, 0.7, 0, 0.3, 0, 0.05, 0.02), 0x3f8fe0], [K(0.85, 0.12, 0.6, 0, 0.6, 0, 0.03), 0xdfeaf6], ...[0, 1, 2, 3].map((k) => [S(0.12, -0.27 + k * 0.18, 0.68, (k % 2) * 0.16 - 0.08, 2.0, 0.6, 0.7, 7, 4), k % 2 ? 0x9fc0dc : 0x7aa4cc] as Part), [K(0.8, 0.55, 0.65, 0.9, 0.28, 0.1, 0.05, 0.02), 0xf0803c], [K(0.7, 0.1, 0.55, 0.9, 0.56, 0.1, 0.03), 0xfff0dc]], { ground: 0 });
    const barrel = bakeParts([[C(0.34, 0.34, 0.9, 0, 0.45, 0, 10), WOODC], [C(0.38, 0.38, 0.5, 0, 0.45, 0, 10), 0xc07a44], [C(0.40, 0.40, 0.06, 0, 0.26, 0, 10), 0x4a5470], [C(0.40, 0.40, 0.06, 0, 0.64, 0, 10), 0x4a5470]], { ground: 0 }), pot = bakeParts([[C(0.42, 0.30, 0.55, 0, 0.28, 0, 9), 0xe0743c], [C(0.47, 0.45, 0.12, 0, 0.55, 0, 9), 0xf29a58], [S(0.42, 0, 0.82, 0, 1, 0.8, 1, 8, 6), 0x3f9a44], ...[0, 1, 2, 3, 4, 5].map((k) => [S(0.13, Math.cos(k * 1.05) * 0.32, 0.95 + (k % 2) * 0.12, Math.sin(k * 1.05) * 0.32, 1, 0.9, 1, 6, 4), [0xff4a6a, 0xff8ac0, 0xffd23a][k % 3]] as Part)], { ground: 0 }), nets = bakeParts([[S(0.8, 0, 0.12, 0, 1.2, 0.5, 0.9, 9, 5), 0x2f9a8a], ...[0, 1, 2, 3, 4].map((k) => [S(0.12, Math.cos(k * 1.26) * 0.62, 0.4, Math.sin(k * 1.26) * 0.45, 1, 1, 1, 6, 4), k % 2 ? 0xffc02a : 0xff6a3a] as Part)], { ground: 0 });
    for (let i = 0; i < T.n; i++) {
      const j = (i + 1) % T.n, f = T.flags[i] | T.flags[j];
      if (f & (F_SEA | F_BRIDGE)) continue;
      const a = T.w[i] / 2 + 1.6, b = T.w[j] / 2 + 1.6, y = -0.06, q = (g: Geo, d0: number, y0: number, d1: number, y1: number) => g.quad(this.P(i, a + d0, y0), this.P(j, b + d0, y0), this.P(j, b + d1, y1), this.P(i, a + d1, y1), u, u, u, u);
      q(top, 0, y, 4.8, y); q(lip, 4.8, y, 4.86, 0.18); q(lip, 4.86, 0.18, 5.6, 0.18); q(lip, 5.6, 0.18, 5.66, 0.10); q(lip, 5.66, 0.10, 5.85, -4);
      left.quad(this.P(i, -a - 4.7, y), this.P(j, -b - 4.7, y), this.P(j, -b, y), this.P(i, -a, y), u, u, u, u); lip.quad(this.P(i, -a - 5.0, y - 0.3), this.P(j, -b - 5.0, y - 0.3), this.P(j, -b - 4.7, y + 0.02), this.P(i, -a - 4.7, y + 0.02), u, u, u, u);
      const F = (d: number, k: number) => { const p = this.P(k, d); return [p[0], 0.06, p[2]] as const; }; this.foam.quad(F(a + 5.55, i), F(b + 5.55, j), F(b + 8.4, j), F(a + 8.4, i), [i, 0], [i + 1, 0], [i + 1, 1], [i, 1]);
      if (i % 12 === 0) this.b.add('noise', boll, this.at(i, a + 5.2, QUAY_Y + 0.16), undefined);
      if (i % 9 === 4) this.b.add('noise@230', tire, this.at(i, a + 5.95, 0.75), undefined);
      if (i % 15 === 7) { const k = Math.floor(i / 15); this.b.add('noise@200', [crate, barrel, pot, nets, pot][k % 5], this.at(i, a + 4.2, QUAY_Y - 0.05, k * 1.3)); if (k % 5 === 1) this.b.add('noise@200', barrel, this.at(i + 0.9, a + 4.4, QUAY_Y - 0.05, k)); }
      if (i % 11 === 5) this.b.add('noise@200', pot, this.at(i, -a - 4.3, QUAY_Y - 0.05, i));
    }
    const mk = (g: Geo, m: THREE.Material) => { const me = new THREE.Mesh(g.build(), m); me.receiveShadow = true; this.scene.add(me); };
    mk(top, own('pave', 0.25, 0xfff0dc)); mk(left, own('pave', 0.25, 0xf6dcc8)); mk(lip, own('stone', 0.34, 0xffecd4));
  }

  /** iskele: kazıklar, kirişler, fener dizisi; sıçrama boşluklarında iniş yüksekliğinde tahta platform (yavaş çıkan kart havada asılı görünmez) */
  private pier() {
    const T = this.T, deck = new Geo(), pile = bakeParts([[C(0.34, 0.40, 7, 0, -2.2, 0, 9), 0xa8683a], [C(0.40, 0.40, 0.14, 0, 0.75, 0, 9), 0xf6e6c4], [C(0.40, 0.40, 0.14, 0, 0.52, 0, 9), 0xf6e6c4], [C(0.42, 0.36, 0.22, 0, 1.36, 0, 9), 0xe0352b], [S(0.34, 0, 1.46, 0, 1, 0.6, 1, 9, 5), WHITE]], { k: 0.3 });
    const pole = bakeParts([[C(0.10, 0.15, 5.6, 0, 1.6, 0, 7), 0x9a5a30], [C(0.18, 0.18, 0.12, 0, 4.3, 0, 7), GOLD], [S(0.18, 0, 4.5, 0, 1, 1, 1, 7, 5), GOLD]], { k: 0.2 }), isF = (i: number) => BG_MARKS.ferries.some(([fa, fb]) => i >= fa - 1 && i <= fb + 1); const prev: (THREE.Vector3 | null)[] = [null, null]; const lampG = lanternGeo(), glowG = bakeParts([[S(0.24, 0, 0, 0, 1, 1, 1, 7, 5), 0xffd68a]], { k: 0 });
    for (let i = 0; i < T.n; i++) {
      const j = (i + 1) % T.n, gi = !!(T.flags[i] & F_GAP), gj = !!(T.flags[j] & F_GAP), isGap = gi && Math.abs(T.y[i] - T.y[j]) < 0.5, wood = !!(T.flags[i] & F_WOOD);
      const a = T.w[i] / 2 + 1.6, b = T.w[j] / 2 + 1.6;
      if (isGap || (gj && !gi && Math.abs(T.y[i] - T.y[j]) < 0.5)) { deck.quad(this.P(i, -a, -0.02), this.P(j, -b, -0.02), this.P(j, b, -0.02), this.P(i, a, -0.02), [0, i / 6], [0, (i + 1) / 6], [1, (i + 1) / 6], [1, i / 6]); for (const sd of [-1, 1]) { const o = [this.P(i, sd * a, -0.02), this.P(j, sd * b, -0.02), this.P(j, sd * b, -1), this.P(i, sd * a, -1)] as const; if (sd > 0) deck.quad(o[0], o[1], o[2], o[3], [0, 0], [0, 0.2], [0.2, 0.2], [0.2, 0]); else deck.quad(o[1], o[0], o[3], o[2], [0, 0.2], [0, 0], [0.2, 0], [0.2, 0.2]); } }
      if (isGap && i % 3 === 0) for (const sd of [-1, 1]) this.b.put('noise', [[C(0.12, 0.14, 1.1, 0, 0.5, 0, 7), 0xf6efe0], [S(0.17, 0, 1.1, 0, 1, 1, 1, 7, 5), 0xe0352b], [C(0.05, 0.05, 3.1, 0, 0, 0, 5).rotateZ(Math.PI / 2).translate(1.5, 0.72, 0), 0xffc02a]], this.at(i, sd * (a - 0.35), T.y[i]), { k: 0 });
      if ((wood || isGap) && !isF(i) && (isGap ? T.y[i] < 6 && i % 5 === 0 : i % 7 === 0)) for (const sd of [-1, 1]) this.b.add('wood', pile, this.at(i, sd * (a + 0.25), T.y[i]));
      if (wood && !isF(i) && i % 7 === 0) this.b.put('wood', [[K(0.45, 0.45, a * 2 + 0.6, 0, -1.25, 0, 0.05), 0x8a5230]], this.at(i, 0, T.y[i]), { k: 0 });
      // direkler ve aralarına gerilen ampuller
      if (wood && !isF(i) && i % 14 === 0 && !(T.flags[i] & F_RAMP)) for (const [n, sd] of [[0, -1], [1, 1]] as const) {
        this.b.add('wood', pole, this.at(i, sd * (a + 0.2), T.y[i])); const p = this.V(i, sd * (a + 0.2), 4.2), m = mat4(p.x, p.y - 0.8, p.z, this.yaw(i)); this.b.add('noise', lampG, m); this.b.add('lamp', glowG, m); const q = prev[n];
        if (q && q.distanceTo(p) < 20) { const N = 9, L: Part[] = [], B: Part[] = [], pt = (t: number) => q.clone().lerp(p, t).setY(q.y + (p.y - q.y) * t - Math.sin(t * Math.PI) * 1.1); for (let k = 0; k < N; k++) { const A = pt(k / N), D = pt((k + 1) / N), mid = A.clone().add(D).multiplyScalar(0.5), len = A.distanceTo(D), g = new THREE.CylinderGeometry(0.02, 0.02, len, 3); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.clone().sub(A).normalize())); L.push([g.translate(mid.x - p.x, mid.y, mid.z - p.z), 0x4a3a4a]); if (k) B.push([S(0.12, A.x - p.x, A.y - 0.12, A.z - p.z, 1, 1.2, 1, 5, 4), [0xffd23a, 0xff6a5a, 0x6ad0ff, 0x8af08a][k % 4]]); } const o = new THREE.Matrix4().makeTranslation(p.x, 0, p.z); this.b.put('noise@320', L, o, { k: 0 }); this.b.put('lamp', B, o, { k: 0 }); }
        prev[n] = p;
      }
    }
    if (deck.p.length) { const dm = new THREE.Mesh(deck.build(), new THREE.MeshLambertMaterial({ map: TX.planks, side: THREE.DoubleSide })); dm.receiveShadow = true; dm.name = 'road2'; this.scene.add(dm); }
  }

  /** sıçrama rampası taşıyan vapurlar: gövde, yan kamaralar, üstte kaptan köşkü, sarı bacalar, duman */
  private ferries() {
    const T = this.T;
    for (const [a, b] of BG_MARKS.ferries) {
      const mid = Math.floor((a + b) / 2), len = b - a, w = T.w[mid], W = w + 8.4, y = T.y[a], M = this.at(mid, 0, y), k: Kit = {}, zc = w / 2 + 2.75;
      add(k, 'wood', [hull(k, 'noise', len + 13, W, [[-0.16, -0.75, 1.02, 1.02, WHITE], [-0.75, -1.05, 1.03, 1.03, GOLD], [-1.05, -2.3, 1.01, 0.96, NAVY], [-2.3, -2.7, 0.96, 0.94, WHITE], [-2.7, -4.4, 0.94, 0.86, 0xd8382c]], { ex: 0.5, ez: 0.36, n: 40 }).translate(0, 0, 0), DECK]);
      for (const sd of [-1, 1]) {
        const z = sd * zc, L = len * 0.56, X = -3; add(k, 'soft', [K(L, 3.1, 2.3, X, 1.4, z, 0.14), WHITE], [K(L + 0.7, 0.3, 2.9, X, 3.05, z, 0.08), GOLD], [K(L + 0.1, 0.5, 2.36, X, 0.25, z, 0.06), NAVY], [K(L * 0.5, 1.5, 1.9, X - 1, 3.95, z, 0.14), WHITE], [K(L * 0.5 + 0.6, 0.24, 2.4, X - 1, 4.8, z, 0.06), 0xe0352b]);
        for (let q = 0; q < 8; q++) { const wx = X - L / 2 + (q + 0.5) * (L / 8); if (q % 4 === 3) { add(k, 'wood', [K(1.1, 2.2, 0.12, wx, 1.1, z - sd * 1.17, 0.03), 0xb06a38], [K(0.6, 0.6, 0.16, wx, 1.7, z - sd * 1.17, 0.03), 0x2c66b8]); continue; } add(k, 'soft', [K(1.7, 1.35, 0.12, wx, 1.75, z - sd * 1.17, 0.03), GOLD]); add(k, 'glass', [K(1.4, 1.05, 0.16, wx, 1.75, z - sd * 1.18, 0.03), 0x2c66b8]); add(k, 'glass', [K(1.4, 1.05, 0.16, wx, 1.75, z + sd * 1.18, 0.03), 0x2c66b8]); }
        for (let q = 0; q < 4; q++) add(k, 'glass', [K(1.3, 0.8, 0.12, X - 1 - L * 0.19 + q * L * 0.127, 4.05, z - sd * 0.98, 0.02), 0x2c66b8]);
        for (let q = 0; q < 5; q++) add(k, 'noise', [new THREE.TorusGeometry(0.42, 0.15, 6, 12).translate(X - L / 2 + 1.6 + q * (L / 5), 3.72 - 0.0, z - sd * 1.5), q % 2 ? WHITE : 0xe0352b]);
        for (let q = 0; q <= 14; q++) add(k, 'noise', [C(0.05, 0.05, 0.9, X - L / 2 + (q * L) / 14, 3.6, z - sd * 1.35, 4), WHITE]); add(k, 'noise', [K(L, 0.08, 0.08, X, 4.05, z - sd * 1.35, 0.02), WHITE]);
        const fx = -len * 0.12; add(k, 'noise', [C(0.95, 1.15, 3.6, fx, 6.2, z, 14), GOLD], [C(1.0, 0.98, 0.75, fx, 7.9, z, 14), 0x2c2a44], [C(1.02, 1.02, 0.22, fx, 7.35, z, 14), 0xe0352b], [C(1.1, 1.0, 0.18, fx, 8.3, z, 14), 0x4a4866], [new THREE.TorusGeometry(0.42, 0.09, 5, 10).translate(fx, 6.4, z - sd * 1.06), 0xe0352b]);
        for (let q = 0; q < 2; q++) { const o = new THREE.Vector3(fx, 8.6, z).applyMatrix4(M); this.puff(() => o, 0.9, q * 0.5 + (sd > 0 ? 0.25 : 0)); }
      }
      // kaptan köşkü: pistin üstünde geçit
      const X = -2, bw = W + 0.6; add(k, 'soft', [K(4.8, 2.4, bw, X, 7.35, 0, 0.18), WHITE], [K(5.8, 0.34, bw + 1.0, X, 8.72, 0, 0.1), 0xe0352b], [K(5.4, 0.3, bw + 0.6, X, 6.08, 0, 0.1), GOLD]); for (const sd of [-1, 1]) add(k, 'soft', [K(3.2, 2.0, 2.0, X, 5.2, sd * (zc + 0.1), 0.1), WHITE]);
      for (const s of [-1, 1]) for (let q = 0; q < 9; q++) { const z = (q - 4) * (bw / 9.4); add(k, 'glass', [K(0.14, 1.05, 1.35, X + s * 2.42, 7.75, z, 0.02), 0x2c66b8]); }
      add(k, 'noise', [C(0.09, 0.13, 5.4, X, 11.4, 0, 7), WHITE], [K(0.12, 0.12, 3.6, X, 12.6, 0, 0.02), WHITE], [C(0.5, 0.5, 0.14, X + 1.6, 9.3, 2.4, 10), WHITE], [K(0.16, 0.3, 1.8, X + 1.6, 9.6, 2.4, 0.03), 0xe0352b], [S(0.42, X - 1.4, 9.2, -2.4, 1, 1, 1, 9, 6), WHITE]);
      // flama dizisi: direkten baca ve kamaralara
      const cols = [0xe0352b, 0xffc02a, 0x2f8fe8, 0xffffff, 0x2fb46a], tri: Part[] = []; for (const [ex, ey, ez] of [[-len * 0.42, 3.4, zc], [-len * 0.42, 3.4, -zc], [len * 0.22, 3.4, zc], [len * 0.22, 3.4, -zc]] as const) { const N = 11, P = (t: number) => new THREE.Vector3(X + (ex - X) * t, 13.6 + (ey - 13.6) * t - Math.sin(t * Math.PI) * 0.8, ez * t); for (let q = 0; q < N; q++) { const p = P(q / N), r = P((q + 0.72) / N), m = p.clone().add(r).multiplyScalar(0.5), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...p.toArray(), ...r.toArray(), m.x, m.y - 0.85, m.z, ...p.toArray(), m.x, m.y - 0.85, m.z, ...r.toArray()], 3)); g.computeVertexNormals(); tri.push([g, cols[q % 5]]); } } add(k, 'noise', ...tri);
      emit(this.b, k, M, { noise: { k: 0.15, floor: 0.7 } });
      for (const s of [-1, 1]) { const g = signBoard(this.tex, 'ŞEHİR HATLARI', 9.6, 1.35, '#1f3f8e', '#ffffff'); const o = new THREE.Group(); o.add(g); g.rotation.y = s * Math.PI / 2; g.position.set(X + s * 2.65, 6.75, 0); o.applyMatrix4(M); this.scene.add(o); }
      const p = new THREE.Vector3(X, 9, 0).applyMatrix4(M); this.flagList.push({ x: p.x, y: p.y + 4.6, z: p.z, h: 3.2, w: 3.0 });
      // baş ve kıç köpüğü
      const R = (t: number, s: number) => { const c = Math.cos(t), q = Math.sin(t), v = new THREE.Vector3(Math.sign(c) * Math.pow(Math.abs(c), 0.5) * ((len + 13) / 2 + s), 0, Math.sign(q) * Math.pow(Math.abs(q), 0.36) * (W / 2 + s)).applyMatrix4(M); return [v.x, 0.06, v.z] as const; }; for (let q = 0; q < 40; q++) { const A = (q / 40) * 6.2832, B = ((q + 1) / 40) * 6.2832; this.foam.quad(R(A, -1), R(B, -1), R(B, 2.2), R(A, 2.2), [q * 3, 0], [q * 3 + 3, 0], [q * 3 + 3, 1], [q * 3, 1]); }
    }
  }

  /** Galata Köprüsü: taş kemerler, yaya kaldırımı, dökme demir korkuluk, kuleler ve iki yanda olta sallayan balıkçılar */
  private galataBridge() {
    const T = this.T, [a, b] = BG_MARKS.galata, walk = new Geo(), side = new Geo(), u = [0, 0], RW = 3.6;
    for (let i = a - 2; i < b + 2; i++) { if ((T.flags[this.W(i)] | T.flags[this.W(i + 1)]) & F_GAP) continue; for (const sd of [-1, 1]) { const w0 = T.w[this.W(i)] / 2 + 1.6, q = (g: Geo, d0: number, y0: number, d1: number, y1: number) => { const p = [this.P(i, sd * (w0 + d0), y0), this.P(i + 1, sd * (w0 + d0), y0), this.P(i + 1, sd * (w0 + d1), y1), this.P(i, sd * (w0 + d1), y1)] as const; if (sd > 0) g.quad(p[0], p[1], p[2], p[3], u, u, u, u); else g.quad(p[3], p[2], p[1], p[0], u, u, u, u); }; q(walk, 0, -0.05, RW, -0.05); q(side, RW, -0.05, RW + 0.05, 0.16); q(side, RW + 0.05, 0.16, RW + 0.5, 0.16); q(side, RW + 0.5, 0.16, RW + 0.5, -1.2); q(side, RW + 0.5, -1.2, RW * 0.2, -1.6); } }
    for (const [g, m] of [[walk, own('pave', 0.25, 0xffecd8)], [side, own('stone', 0.32, 0xe6ecff)]] as const) { const me = new THREE.Mesh(g.build(), m); me.receiveShadow = true; me.castShadow = true; this.scene.add(me); }
    const rail = bakeParts([[K(0.16, 1.15, 0.16, 0, 0.62, 0, 0.03), 0x1f62b8], [S(0.13, 0, 1.24, 0, 1, 1, 1, 6, 5), GOLD], [K(2.0, 0.10, 0.12, 1.0, 1.08, 0, 0.02), 0x1f62b8], [K(2.0, 0.08, 0.08, 1.0, 0.35, 0, 0.02), 0x1f62b8], ...[0, 1, 2, 3].map((k) => [K(0.06, 0.7, 0.06, 0.3 + k * 0.45, 0.70, 0, 0.01), 0x2f7ad8] as Part)], { k: 0.15 });
    const pier = (h: number): Part[] => [[K(2.6, h, 2.4, 0, -h / 2, 0, 0.2, 0.04), 0xd8dcec], [K(3.2, 0.7, 3.0, 0, -0.3, 0, 0.1), 0xf4f0f4], [K(3.4, 1.2, 3.2, 0, -h + 1.2, 0, 0.2), 0xb0b6cc]];
    for (let i = a + 4; i < b; i += 10) for (const sd of [-1, 1]) { const w = this.W(i); if (T.flags[w] & F_GAP) continue; const h = T.y[w] + 4; this.b.put('stone', pier(h), this.at(i, sd * (T.w[w] / 2 + 1.6), T.y[w] - 1.2), { k: 0.2 }); }
    for (let i = a; i < b; i += 2) for (const sd of [-1, 1]) if (!((T.flags[this.W(i)] | T.flags[this.W(i + 2)]) & F_GAP)) this.b.add('noise', rail, this.at(i, sd * (T.w[this.W(i)] / 2 + 1.6 + RW + 0.28), T.y[this.W(i)] + 0.14));
    for (const i of [a + 30, b - 40]) for (const sd of [-1, 1]) {
      const k: Kit = {}, y = T.y[i]; add(k, 'stone', [K(3.6, y + 5, 3.6, 0, -(y + 5) / 2, 0, 0.2), 0xc4cadc]); add(k, 'soft', [K(3.4, 6.4, 3.4, 0, 3.2, 0, 0.16), WHITE], [K(4.2, 0.45, 4.2, 0, 6.5, 0, 0.1), GOLD], [K(3.9, 0.5, 3.9, 0, 0.3, 0, 0.1), NAVY], [K(2.9, 2.4, 2.9, 0, 7.8, 0, 0.14), WHITE], [K(4.4, 0.4, 4.4, 0, 9.1, 0, 0.1), NAVY]); for (let s = 0; s < 4; s++) { const ry = s * Math.PI / 2; win(k, Math.sin(ry) * 1.7, 1.4, Math.cos(ry) * 1.7, ry, 0.6, 1.7, { frame: 0x8fb4ea }); win(k, Math.sin(ry) * 1.45, 7.1, Math.cos(ry) * 1.45, ry, 0.5, 0.8, { frame: 0x8fb4ea, sill: false }); add(k, 'tiles', [new THREE.ConeGeometry(3.3, 2.6, 1, 1, true, ry + Math.PI / 4, Math.PI / 2).translate(0, 10.55, 0), s % 2 ? 0xe05a34 : 0xf07040]); } finial(k, 0, 11.7, 0, 0.6);
      emit(this.b, k, this.at(i, sd * (T.w[i] / 2 + 1.6 + RW + 1.9), y));
    }
    // balıkçılar
    const HAT = [0xe0352b, 0x2f7ad8, 0xffc02a, 0x2fa46a, 0xf4efe4, 0x8a5ae0], VEST = [0xff7a3c, 0x3f8fe8, 0xf6c23a, 0x3fb07a, 0xe85a8a, 0x7a6ae0], man = (n: number) => bakeParts([[C(0.13, 0.12, 0.55, 0, 0.30, 0.15, 7), 0x3a4464], [C(0.13, 0.12, 0.55, 0, 0.30, -0.15, 7), 0x3a4464], [S(0.15, 0.06, 0.08, 0.15, 1.35, 0.7, 1, 7, 4), 0x4a3426], [S(0.15, 0.06, 0.08, -0.15, 1.35, 0.7, 1, 7, 4), 0x4a3426], [S(0.36, 0, 0.92, 0, 0.92, 1.1, 1.05, 10, 7), VEST[n]], [S(0.30, 0.03, 1.55, 0, 0.98, 1, 1.02, 10, 7), n % 2 ? 0xf0b88c : 0xd8986a], [S(0.075, 0.33, 1.52, 0, 1, 0.9, 1, 6, 4), 0xe09a6c], [C(0.42, 0.44, 0.06, 0.02, 1.70, 0, 12), HAT[n]], [S(0.28, 0, 1.72, 0, 1, 0.75, 1, 9, 5), HAT[n]], [C(0.29, 0.29, 0.07, 0, 1.77, 0, 10), WHITE], ...[-1, 1].flatMap((s) => [[C(0.085, 0.10, 0.52, 0, 0, 0, 6).rotateZ(1.2).rotateY(s * 0.55).translate(0.26, 1.06, s * 0.24), shade(VEST[n], 0.85)], [S(0.10, 0.48, 1.12, s * 0.08, 1, 1, 1, 6, 5), n % 2 ? 0xf0b88c : 0xd8986a], [S(0.045, 0.30, 1.60, s * 0.11, 0.6, 1.3, 1, 5, 4), 0x1f1a26]] as Part[]), [new THREE.CapsuleGeometry(0.045, 0.12, 2, 5).rotateX(Math.PI / 2).translate(0.31, 1.43, 0), 0x3a2418]], { ground: 0, k: 0.5 }), men = HAT.map((_, n) => man(n)), bucket = bakeParts([[C(0.24, 0.19, 0.36, 0, 0.18, 0, 9), 0x3f9ae8], [C(0.25, 0.25, 0.05, 0, 0.36, 0, 9), WHITE], [S(0.1, 0.05, 0.40, 0.04, 1.8, 0.6, 0.6, 6, 4), 0xa8c4dc], [S(0.09, -0.06, 0.41, -0.06, 0.6, 0.6, 1.7, 6, 4), 0x8fb0cc]], { ground: 0 });
    const base: THREE.Matrix4[] = [];
    for (let i = a + 6, k = 0; i < b - 4; i += this.mobile ? 6 : 4, k++) {
      const sd = k % 2 ? 1 : -1, w = this.W(i); if (T.flags[w] & (F_GAP | F_RAMP)) continue; const m = this.at(i, sd * (T.w[w] / 2 + 1.6 + RW - 0.75), T.y[w] - 0.05, (sd * Math.PI) / 2 + ((k * 7) % 5) * 0.08 - 0.16);
      this.b.add('noise', men[(k * 5) % 6], m); if (k % 2) this.b.add('noise@160', bucket, m.clone().multiply(new THREE.Matrix4().makeTranslation(-0.1, 0, 0.7))); base.push(m.clone().multiply(new THREE.Matrix4().makeTranslation(0.5, 1.14, 0)));
    }
    const rg = bakeParts([[C(0.022, 0.05, 3.8, 0, 0, 0, 5).rotateZ(-0.98).translate(1.55, 1.05, 0), 0x6a3a20], [C(0.06, 0.06, 0.5, 0, 0, 0, 6).rotateZ(-0.98).translate(0.05, 0.03, 0), 0x2c2a44], [C(0.012, 0.012, 7, 3.12, -1.4, 0, 3), 0xffffff], [S(0.12, 3.12, -4.6, 0, 1, 1, 1, 6, 4), 0xe0352b]], { k: 0 }), im = new THREE.InstancedMesh(rg, lamVC({ det: 'noise', obj: true }), Math.max(1, base.length)); base.forEach((m, k) => im.setMatrixAt(k, m)); im.userData.live = true; im.frustumCulled = false; im.count = base.length; this.scene.add(im); this.rods = { im, base };
  }

  /** Boğaz Köprüsü: iki kule, ana halatlar, askılar, bayraklar */
  private bigBridge() {
    const T = this.T, [a, b] = BG_MARKS.big, t0 = a + 48, t1 = b - 48, top = 46, hw = T.w[a + 60] / 2 + 3.2, ST = 0xe2eaf8, ST2 = 0xc2d0ec;
    for (const i of [t0, t1]) {
      const k: Kit = {}, dy = T.y[i], h = top + dy + 8;
      for (const sd of [-1, 1]) { for (let q = 0; q < 6; q++) add(k, 'soft', [K(3.7 - q * 0.16, h / 6, 3.1 - q * 0.12, 0, -dy - 8 + (q + 0.5) * (h / 6), sd * hw, 0.25), q % 2 ? ST2 : ST]); add(k, 'soft', [K(4.0, 1.5, 3.4, 0, top + 0.5, sd * hw, 0.2), 0xe0352b], [K(4.6, 0.5, 4.0, 0, top - 0.5, sd * hw, 0.1), WHITE], [K(6.4, 3.2, 6.0, 0, -dy + 0.4, sd * hw, 0.4), 0xb0b8cc]); add(k, 'lamp', [S(0.45, 0, top + 1.8, sd * hw, 1, 1, 1, 9, 6), 0xff5a4a]); for (const y of [12, 22, 32]) for (const s of [-1, 1]) add(k, 'lamp', [K(0.1, 2.2, 0.5, s * 1.86, y, sd * hw, 0.02), 0xbfe4ff]); }
      for (const y of [top - 3, top * 0.55]) { add(k, 'soft', [K(2.6, 2.6, hw * 2 - 2, 0, y, 0, 0.2), ST]); for (const s of [-1, 1]) add(k, 'soft', [K(2.2, 1.4, 4.2, 0, y - 1.9, s * (hw - 3), 0.1).translate(0, 0, 0), ST2]); } add(k, 'soft', [K(3.0, 1.8, hw * 2 + 1, 0, -2.2, 0, 0.2), ST2]);
      emit(this.b, k, this.at(i, 0, dy)); for (const sd of [-1, 1]) { const p = this.V(i, sd * hw, top + 1); this.flagList.push({ x: p.x, y: p.y, z: p.z, h: 8, w: 6.5 }); }
    }
    const tube = (P: THREE.Vector3[], r: number, s = 6) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), P.length * 2, r, s, false), rods: Part[] = [], cab: Part[] = [], O = this.V(Math.round((t0 + t1) / 2), 0), L = (v: THREE.Vector3) => v.sub(O);
    for (const sd of [-1, 1]) {
      const main: THREE.Vector3[] = []; for (let i = t0; i <= t1; i += 3) { const h = top - (top - 5) * (1 - Math.pow((2 * (i - t0)) / (t1 - t0) - 1, 2)), p = L(this.V(i, sd * hw, h)); main.push(p); if ((i - t0) % 6 === 0 && h > 6) { const q = L(this.V(i, sd * hw, -0.6)), len = p.distanceTo(q); rods.push([new THREE.CylinderGeometry(0.07, 0.07, len, 4, 1, true).translate(q.x, q.y + len / 2, q.z), WHITE]); } }
      cab.push([tube(main, 0.34), WHITE], [tube([L(this.V(t0, sd * hw, top)), L(this.V((t0 + a) / 2, sd * hw, top * 0.47)), L(this.V(a + 2, sd * hw, 0.5))], 0.34), WHITE], [tube([L(this.V(t1, sd * hw, top)), L(this.V((t1 + b) / 2, sd * hw, top * 0.47)), L(this.V(b - 2, sd * hw, 0.5))], 0.34), WHITE]);
    }
    const g = bakeParts([...rods, ...cab], { k: 0 }); this.b.add('soft', g, new THREE.Matrix4().makeTranslation(O.x, O.y, O.z));
    // tırmanan ve inen virajların ayakları
    for (let i = a - 70; i < b + 70; i += 9) {
      const k = this.W(i); if (!(T.flags[k] & F_BRIDGE) || (T.flags[k] & F_SEA)) continue;
      const h = T.y[k] + 1; if (h < 3) continue; const w = T.w[k] * 0.7; this.b.put('stone', [[K(2.4, h, w, 0, -h / 2, 0, 0.25), 0xe4dcec], [K(3.2, 1.0, w + 2.4, 0, -0.4, 0, 0.2), 0xf8f2ee], [K(3.4, 1.2, w + 1.4, 0, -h + 1.0, 0, 0.2), 0xc0b4c0]], this.at(k, 0, T.y[k] - 1.3), { ground: -h + 0.4, k: 0.3 });
    }
  }

  /** Kız Kulesi: kayalık adacık, taş rıhtım, kiremit çatılı yapı, sekizgen kule, kurşun kubbe, bayrak */
  private kizKulesi() {
    const { x, z } = BG_MARKS.kiz, k: Kit = {}, M = mat4(x, 0, z, -0.5), ROCK = [0xb8a08c, 0xa08a80, 0xcbb496, 0x8f7c7c];
    for (let q = 0; q < 34; q++) { const t = (q / 34) * 6.2832 * 2.03, r = 15.6 + ((q * 7) % 5) * 0.9, s = 2.6 + ((q * 13) % 7) * 0.42; add(k, 'stone', [K(s * 1.3, s, s * 1.15, 0, 0, 0, 0.35, 0.4).rotateY(q * 1.7).rotateX((q % 3) * 0.2 - 0.2).translate(Math.cos(t) * r, -0.1 + ((q * 5) % 4) * 0.25, Math.sin(t) * r), ROCK[q % 4]]); }
    add(k, 'stone', [C(15.4, 16.6, 3.0, 0, 0.7, 0, 16), WARM], [C(15.9, 15.6, 0.5, 0, 2.3, 0, 16), LIME]); for (let q = 0; q < 26; q++) { const t = (q / 26) * 6.2832; if (q === 12 || q === 13) continue; add(k, 'stone', [K(0.7, 0.95, 3.0, 0, 0, 0, 0.1, 0.03).rotateY(-t).translate(Math.cos(t) * 15.1, 2.95, Math.sin(t) * 15.1), q % 2 ? LIME : LIME2]); }
    // alçak yapı
    add(k, 'plaster', [K(17, 7, 12, -2, 6.0, 0, 0.2), 0xfff4de], [K(8, 5, 6, -8, 5.0, 6.6, 0.2), 0xffe8c4]); add(k, 'stone', [K(17.5, 1.0, 12.5, -2, 2.9, 0, 0.12), WARM], [K(18.0, 0.55, 13.0, -2, 9.5, 0, 0.12), LIME]); for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let q = 0; q < 7; q++) add(k, 'stone', [K(q % 2 ? 1.1 : 0.75, 0.86, q % 2 ? 0.75 : 1.1, -2 + sx * 8.35, 3.6 + q * 0.92, sz * 5.85, 0.08), q % 2 ? LIME2 : LIME]);
    const hip = (cx: number, cy: number, cz: number, L: number, W: number, h: number, c: number) => { const a = L / 2, b = W / 2, r = Math.max(0, a - b), P = [[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b], [-r, h, 0], [r, h, 0]], f = [[0, 4, 5], [0, 5, 1], [1, 5, 2], [2, 5, 4], [2, 4, 3], [3, 4, 0]], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(f.flatMap((t) => t.flatMap((n) => P[n])), 3)); g.computeVertexNormals(); add(k, 'tiles', [g.translate(cx, cy, cz), c]); };
    hip(-2, 9.7, 0, 19.2, 14.2, 3.6, 0xe8623a); hip(-8, 7.6, 6.6, 9.4, 7.2, 2.2, 0xf07a48); for (let q = 0; q < 5; q++) for (const s of [-1, 1]) if (!(s > 0 && q < 2)) win(k, -8.6 + q * 3.3, 4.6, s * 6, s > 0 ? 0 : Math.PI, 0.85, 2.0, { frame: WHITE, bars: true }); windows(k, -10.5, 4.6, -1, -Math.PI / 2, 8, 2, 0.85, 2.0, { frame: WHITE }); add(k, 'wood', [new THREE.BoxGeometry(2.2, 3.2, 0.3).translate(-8, 4.3, 9.65), 0x1f7ab8]);
    add(k, 'stone', [K(1.1, 3.2, 1.1, -7, 12.4, -2.4, 0.08), 0xe0a080], [K(1.5, 0.4, 1.5, -7, 14.1, -2.4, 0.06), LIME]);
    // kule
    const T0 = 4; for (let q = 0; q < 5; q++) add(k, 'stone', [C(5.0 - q * 0.10, 5.12 - q * 0.10, 3.4, T0, 4.0 + q * 3.4, 0, 8), q % 2 ? 0xfff6e4 : 0xf6e0ba]); add(k, 'stone', [C(6.8, 4.7, 1.5, T0, 20.0, 0, 8), LIME], [C(6.9, 6.9, 0.45, T0, 20.95, 0, 8), 0xe0482f], [C(4.1, 4.3, 6.0, T0, 24.0, 0, 8), 0xfff6e4], [C(5.3, 4.5, 0.8, T0, 27.3, 0, 8), LIME], [C(5.4, 5.4, 0.3, T0, 27.8, 0, 8), 0xe0482f]);
    for (let q = 0; q < 8; q++) { const t = ((q + 0.5) / 8) * 6.2832, c = Math.cos(t), s = Math.sin(t), ry = Math.PI / 2 - t; win(k, T0 + c * 3.92, 22.0, s * 3.92, ry, 0.78, 2.4, { frame: 0xffd9a0, sill: false }); if (q % 2 === 0) { win(k, T0 + c * 4.62, 8.6, s * 4.62, ry, 0.6, 1.6, { frame: LIME2, mat: 'stone' }); win(k, T0 + c * 4.45, 14.2, s * 4.45, ry, 0.6, 1.6, { frame: LIME2, mat: 'stone' }); } const t1 = (q / 8) * 6.2832, t2 = ((q + 1) / 8) * 6.2832; for (const e of [0, 0.33, 0.66]) { const X = Math.cos(t1) + (Math.cos(t2) - Math.cos(t1)) * e, Z = Math.sin(t1) + (Math.sin(t2) - Math.sin(t1)) * e; add(k, 'noise', [C(0.07, 0.07, 1.2, T0 + X * 6.55, 21.75, Z * 6.55, 5), 0x24406a]); } const mx = (Math.cos(t1) + Math.cos(t2)) / 2, mz = (Math.sin(t1) + Math.sin(t2)) / 2, L = Math.hypot(Math.cos(t1) - Math.cos(t2), Math.sin(t1) - Math.sin(t2)) * 6.55; add(k, 'noise', [new THREE.BoxGeometry(0.12, 0.12, L).rotateY(-t).translate(T0 + mx * 6.55, 22.35, mz * 6.55), 0x24406a]); }
    dome(k, T0, 27.9, 0, 4.6, { n: 16, h: 8, sy: 0.98, fin: 0 }); add(k, 'stone', [C(1.1, 1.3, 2.2, T0, 33.2, 0, 8), LIME], [C(1.6, 1.2, 0.35, T0, 34.4, 0, 8), WHITE]); for (let q = 0; q < 8; q++) { const t = ((q + 0.5) / 8) * 6.2832; add(k, 'glass', [new THREE.BoxGeometry(0.5, 1.2, 0.1).rotateY(Math.PI / 2 - t).translate(T0 + Math.cos(t) * 1.12, 33.3, Math.sin(t) * 1.12), 0xffd68a]); } dome(k, T0, 34.5, 0, 1.35, { n: 8, h: 5, sy: 1.2, fin: 0 }); add(k, 'noise', [C(0.09, 0.2, 2.6, T0, 37.4, 0, 7), GOLD], [S(0.34, T0, 36.8, 0, 1, 1, 1, 8, 6), GOLD]);
    // iskele, sandal, fenerler
    add(k, 'wood', [K(10, 0.45, 3.4, -18.5, 1.7, 5.6, 0.08), DECK]); for (const px of [-22.6, -18.5, -14.6]) for (const pz of [4.1, 7.1]) add(k, 'wood', [C(0.26, 0.3, 5, px, 0.2, pz, 7), WOODC]); for (const [px, pz] of [[-13, 4.0], [10.5, 9.5], [10.5, -9.5], [-9, -12]]) { add(k, 'noise', [C(0.10, 0.16, 3.4, px, 4.2, pz, 7), 0x24406a]); add(k, 'lamp', [S(0.42, px, 6.1, pz, 1, 1.1, 1, 9, 6), 0xffe0a0]); }
    emit(this.b, k, M); const p = new THREE.Vector3(T0, 38, 0).applyMatrix4(M); this.flagList.push({ x: p.x, y: 38, z: p.z, h: 6.4, w: 5.4 });
    for (let q = 0; q < 36; q++) { const A = (q / 36) * 6.2832, B = ((q + 1) / 36) * 6.2832, R = (t: number, r: number) => [x + Math.cos(t) * r, 0.06, z + Math.sin(t) * r] as const; this.foam.quad(R(A, 16), R(B, 16), R(B, 22.5), R(A, 22.5), [q * 3.4, 0], [q * 3.4 + 3.4, 0], [q * 3.4 + 3.4, 1], [q * 3.4, 1]); }
    const set = treeSet(this.uTime), sp: TreeSpot[] = []; for (const [tx, tz, s] of [[-11.5, -8, 0.95], [12, 3, 0.8], [0, 11.5, 0.8]]) { const v = new THREE.Vector3(tx, 0, tz).applyMatrix4(M); sp.push({ x: v.x, y: 2.4, z: v.z, s, k: 3 }); } plantTrees(this.scene, set, sp, 3);
  }

  // ---------- anıtlar ----------
  private landmarks() {
    const T = this.T, M = BG_MARKS, half = T.w[0] / 2;
    { // Yeni Cami (Eminönü): merdivenli avlu, iki minare
      const k: Kit = {}, a = 30; imperialMosque(k, a, { mins: [[-0.60, 0.44, 1.7, 3], [0.60, 0.44, 1.7, 3]], mr: 0.95, wall: 0xf4e2c8 }); portico(k, 0, a / 2 + 3.4, 0, 7, a / 7.4, 6.4, { c: 0xf4e2c8 }); for (let q = 0; q < 5; q++) add(k, 'stone', [K(a * 0.9 + q * 1.2, 0.4, 2, 0, 1.8 - q * 0.4, a / 2 + 7.6 + q * 0.9, 0.05), q % 2 ? LIME2 : LIME]);
      emit(this.b, k, this.at(M.ferries[1][1] + 30, -(half + 34), QUAY_Y));
    }
    { const k: Kit = {}, i = M.galata[1] + 56; galataTower(k); const p = this.V(i, -86), y = this.hAt(p.x, p.z) - 0.6; emit(this.b, k, mat4(p.x, y, p.z)); this.flagList.push({ x: p.x, y: y + 58.4, z: p.z, h: 5, w: 4.4 }); }
    { // Dolmabahçe: uzun beyaz saray, saat kulesi, yolun üstünde saltanat kapısı
      const i = M.dolma, k: Kit = {}; for (const s of [-1, 1]) palaceWing(k, s * 31, 34, 13, 16, { cols: 9 }); palaceHall(k, 0, 28, 18, 19); emit(this.b, k, this.at(i, -(T.w[i] / 2 + 30)));
      const ct: Kit = {}; clockTower(ct, 30); emit(this.b, ct, this.at(i - 40, -(T.w[i] / 2 + 13)));
      const g: Kit = {}, z0 = T.w[i] / 2 + 3.7; for (const s of [-1, 1]) { const z = s * z0; add(g, 'soft', [K(3.6, 9.6, 3.6, 0, 4.8, z, 0.18), WHITE], [K(4.3, 1.2, 4.3, 0, 0.6, z, 0.12), LIME2], [K(4.6, 0.55, 4.6, 0, 9.7, z, 0.12), GOLD], [K(3.0, 1.6, 3.0, 0, 10.8, z, 0.14), WHITE], [K(3.7, 0.4, 3.7, 0, 11.7, z, 0.1), LIME2]); for (const e of [-1, 1]) for (const f of [-1, 1]) add(g, 'soft', [C(0.34, 0.42, 7.2, e * 2.05, 5.0, z + f * 1.2, 9), LIME], [K(0.95, 0.4, 0.95, e * 2.05, 8.7, z + f * 1.2, 0.05), GOLD]); for (const e of [-1, 1]) win(g, e * 1.8, 2.4, z, (e * Math.PI) / 2, 0.62, 3.0, { frame: LIME2 }); dome(g, 0, 11.9, z, 1.55, { n: 10, h: 5, sy: 1.15, a: 0xd8a02a, b: GOLD, fin: 0.7 }); }
      add(g, 'soft', [K(2.8, 2.5, z0 * 2 - 2.6, 0, 9.2, 0, 0.16), WHITE], [K(3.4, 0.45, z0 * 2 - 2.0, 0, 10.6, 0, 0.1), GOLD], [K(3.2, 0.35, z0 * 2 - 2.4, 0, 7.95, 0, 0.08), LIME2]); for (let q = -4; q <= 4; q++) if (q) add(g, 'soft', [S(0.36, 0, 11.2, q * 1.7, 1, 1.4, 1, 7, 5), LIME2]); add(g, 'noise', [C(1.5, 1.5, 0.4, 0, 0, 0, 20).rotateZ(Math.PI / 2).translate(0, 12.0, 0), GOLD], [C(1.05, 1.05, 0.5, 0, 0, 0, 20).rotateZ(Math.PI / 2).translate(0, 12.0, 0), 0x1f8a5a]); for (let q = 0; q < 14; q++) add(g, 'noise', [cone(0.16, 0.9, 0, 1.9, 0, 4).rotateX((q / 14) * 6.2832).translate(0, 12.0, 0), GOLD]);
      emit(this.b, g, this.at(i - 12, 0, T.y[i])); for (const s of [-1, 1]) { const o = new THREE.Group(), sg = signBoard(this.tex, 'DOLMABAHÇE', 10, 1.7, '#1f3f8e', '#ffe9b0'); sg.rotation.y = s * Math.PI / 2; sg.position.set(s * 1.52, 9.25, 0); o.add(sg); o.applyMatrix4(this.at(i - 12, 0, T.y[i])); this.scene.add(o); }
    }
    { // Ortaköy Camii: köprünün dibinde, suyun kenarında taş çıkıntıda
      const i = M.ortakoy + 6, k: Kit = {}, a = 13, c = 0xfff2e4; add(k, 'stone', [C(19.5, 20.5, 6.4, 0, -1.6, 0, 18), WARM], [C(20, 19.6, 0.5, 0, 1.75, 0, 18), LIME]); for (let q = 0; q < 30; q++) { const t = (q / 30) * 6.2832; add(k, 'soft', [K(0.26, 0.9, 0.26, Math.cos(t) * 19.2, 2.4, Math.sin(t) * 19.2, 0.03), WHITE], [K(0.16, 0.16, 4.1, 0, 0, 0, 0.02).rotateY(-t - 0.105).translate(Math.cos(t + 0.105) * 19.1, 2.85, Math.sin(t + 0.105) * 19.1), WHITE]); }
      const y = 2.0, up = (g: THREE.BufferGeometry) => g.translate(0, y, 0); add(k, 'soft', [up(K(a, 11, a, 0, 5.5, 0, 0.2)), c], [up(K(a + 1.2, 0.6, a + 1.2, 0, 11, 0, 0.12)), GOLD], [up(K(a + 0.8, 1.1, a + 0.8, 0, 0.55, 0, 0.12)), LIME2], [up(K(a - 0.6, 1.6, a - 0.6, 0, 12, 0, 0.12)), c], [up(K(20, 7.4, 8, 0, 3.7, -a / 2 - 3.6, 0.16)), c], [up(K(21, 0.5, 9, 0, 7.5, -a / 2 - 3.6, 0.1)), LIME2]);
      for (let s = 0; s < 4; s++) { const ry = s * Math.PI / 2, X = Math.sin(ry), Z = Math.cos(ry); for (const q of [-1, 0, 1]) { const px = X * a / 2 + Math.cos(ry) * q * 3.9, pz = Z * a / 2 - Math.sin(ry) * q * 3.9; if (s !== 2) win(k, px, y + 1.8, pz, ry, 1.15, 2.6, { frame: ROSE, bars: true, p: 0 }); win(k, px, y + 6.6, pz, ry, 1.15, 1.9, { frame: ROSE, bars: true, p: 0, sill: false }); } for (const q of [-1.5, -0.5, 0.5, 1.5]) { const px = X * (a / 2 + 0.25) + Math.cos(ry) * q * 3.9, pz = Z * (a / 2 + 0.25) - Math.sin(ry) * q * 3.9; add(k, 'soft', [C(0.32, 0.38, 9.4, px, y + 5.6, pz, 8), LIME], [K(0.9, 0.4, 0.9, px, y + 10.4, pz, 0.03), GOLD]); } }
      for (const x of [-1, 1]) for (const z of [-1, 1]) { add(k, 'soft', [K(1.7, 3.2, 1.7, x * a * 0.46, y + 13, z * a * 0.46, 0.1), c]); dome(k, x * a * 0.46, y + 14.6, z * a * 0.46, 0.9, { n: 8, h: 4, sy: 1.2, fin: 0.5 }); } dome(k, 0, y + 12.6, 0, 5.8, { drum: 1.7, win: 16, n: 20, h: 8, wall: c, fin: 1.1 }); windows(k, -6, y + 2.0, -a / 2 - 7.6, Math.PI, 8, 2, 0.9, 2.6, { frame: ROSE, p: 0 }); windows(k, 6, y + 2.0, -a / 2 - 7.6, Math.PI, 8, 2, 0.9, 2.6, { frame: ROSE, p: 0 }); for (const s of [-1, 1]) { windows(k, s * 10, y + 2.0, -a / 2 - 3.6, (s * Math.PI) / 2, 7, 2, 0.8, 2.6, { frame: ROSE, p: 0 }); minaret(k, s * 9.0, -a / 2 - 7.0, y, 31, 0.72, 1, c); }
      emit(this.b, k, this.at(i, T.w[i] / 2 + 27, 0, 0)); const o = this.V(i, T.w[i] / 2 + 27); for (let q = 0; q < 36; q++) { const A = (q / 36) * 6.2832, B = ((q + 1) / 36) * 6.2832, R = (t: number, r: number) => [o.x + Math.cos(t) * r, 0.06, o.z + Math.sin(t) * r] as const; this.foam.quad(R(A, 19.6), R(B, 19.6), R(B, 24), R(A, 24), [q * 3.4, 0], [q * 3.4 + 3.4, 0], [q * 3.4 + 3.4, 1], [q * 3.4, 1]); }
      // rıhtımdan çıkıntıya köprücük
      this.b.put('stone', [[K(5, 0.5, 12, 0, 1.5, -20, 0.1), LIME]], this.at(i, T.w[i] / 2 + 27, 0), { k: 0 });
    }
    { const i = M.yali[0] + 14, k: Kit = {}; for (const s of [-1, 1]) palaceWing(k, s * 15.5, 17, 11, 15, { cols: 5, c: 0xfff0ea, trim: 0xf4a8b8 }); palaceHall(k, 0, 15, 15, 17, { c: 0xfff0ea, trim: 0xf4a8b8 }); emit(this.b, k, this.at(i, -(T.w[i] / 2 + 24))); } // Beylerbeyi Sarayı
  }

  /** yalılar: ahşap konaklar, beyaz bahçe çitleri, begonvilli taklar, iskeleler ve kayıklar */
  private yalis() {
    const T = this.T, [a, b] = BG_MARKS.yali, cols = [0xd8402f, 0xfff2dc, 0xffc93a, 0x4a9ae8, 0xff9ab8, 0x4fc48a, 0xf0843c]; let k = 0;
    for (let i = a + 26; i < b - 8; i += 24, k++) {
      if ([i - 12, i, i + 12, i + 20].some((q) => T.flags[this.W(q)] & F_SEA)) continue;
      const w = 13 + (k % 3) * 3, d = -(T.w[i] / 2 + 13 + (k % 2) * 3), p = this.V(i, d), y = QUAY_Y - 0.1, yw = this.yaw(i);
      this.houses.push({ x: p.x, z: p.z, y, ang: yw, L: w, W: 9.5, h: 7.6, rh: 3.0, roof: 1, wall: hex(cols[k % cols.length]), roofC: '#d9582f', wood: true, front: true, noShop: true, lod: 0, seed: 100 + k * 17 });
      // çit, bahçe kapısı, basamak, çiçek tarhları
      const fz = 5.6 + 2.0, f: Part[] = []; for (let q = -w / 2; q <= w / 2 + 0.01; q += 0.62) if (Math.abs(q) > 1.2) f.push([K(0.16, 0.95, 0.10, q, 0.5, fz, 0.02), WHITE], [cone(0.11, 0.2, q, 1.07, fz, 4), WHITE]); for (const s of [-1, 1]) f.push([K(w / 2 - 1.2, 0.12, 0.08, s * (w / 4 + 0.6), 0.75, fz, 0.02), WHITE], [K(0.34, 1.7, 0.34, s * 1.25, 0.85, fz, 0.05), WHITE], [S(0.24, s * 1.25, 1.85, fz, 1, 1, 1, 7, 5), GOLD]); this.b.put('noise@260', f, this.at(i, d, y), { k: 0.1, ground: 0 });
      const bed: Part[] = []; for (let q = 0; q < 14; q++) { const s = q % 2 ? 1 : -1, X = s * (1.9 + Math.floor(q / 2) * ((w / 2 - 2.2) / 7)); bed.push([S(0.42, X, 0.25, fz - 0.8, 1, 0.8, 0.9, 6, 4), 0x3f9a44], [S(0.17, X + 0.12, 0.62, fz - 0.66, 1, 1, 1, 5, 4), [0xff4a6a, 0xffd23a, 0xff8ac0, 0xffffff][q % 4]], [S(0.15, X - 0.18, 0.56, fz - 0.9, 1, 1, 1, 5, 4), [0xffd23a, 0xff8ac0, 0xffffff, 0xff4a6a][q % 4]]); } this.b.put('noise@200', bed, this.at(i, d, y), { ground: 0 });
      if (k % 2 === 0) { // denizde kazıklar üstünde küçük yalı
        const q = this.V(i + 12, T.w[i] / 2 + 15), y2 = QUAY_Y - 0.1, M = this.at(i + 12, T.w[i] / 2 + 15, y2), P: Part[] = [[K(16, 0.5, 14, 0, 0, 0, 0.1), DECK], [K(16.4, 0.3, 0.4, 0, -0.35, 7, 0.05), WOODC], [K(16.4, 0.3, 0.4, 0, -0.35, -7, 0.05), WOODC]]; for (const x of [-7.2, -2.4, 2.4, 7.2]) for (const z of [-6.2, 0, 6.2]) P.push([C(0.34, 0.38, 6, x, -3, z, 7), 0x8a5230]); for (let e = -7.6; e <= 7.7; e += 1.9) P.push([K(0.14, 1.0, 0.14, e, 0.7, 6.7, 0.02), WHITE]); P.push([K(15.6, 0.12, 0.12, 0, 1.15, 6.7, 0.02), WHITE]);
        this.b.put('wood', P, M, { k: 0.2 }); this.b.put('wood', [[K(2.6, 0.35, 4, 5, 0.02, -8.6, 0.05), DECK]], M, { k: 0 }); this.houses.push({ x: q.x, z: q.z, y: y2 + 0.25, ang: this.yaw(i + 12) + Math.PI, L: 10, W: 8, h: 6.8, rh: 2.6, roof: 1, wall: hex(cols[(k + 3) % cols.length]), roofC: '#c8482c', wood: true, front: true, noShop: true, lod: 0, seed: 300 + k * 13 });
      } else { const P: Part[] = [[K(3, 0.4, 14, 0, 0, 0, 0.08), DECK]]; for (const z of [-5, 0, 5, 6.6]) for (const x of [-1.3, 1.3]) P.push([C(0.22, 0.26, 5.6, x, -2, z, 6), WOODC], [C(0.26, 0.26, 0.16, x, 0.72, z, 7), WHITE]); this.b.put('wood', P, this.at(i + 12, T.w[i] / 2 + 14, QUAY_Y - 0.2), { k: 0.1 }); }
      if (k % 2 === 1) { // begonvilli bahçe takı
        const hw = T.w[i] / 2 + 2.6, g: Part[] = [], lf: Part[] = [], PK = [0xe8388c, 0xff6fb8, 0xd02a7a, 0xff94cc]; for (const s of [-1, 1]) g.push([K(1.3, 6.4, 1.3, 0, 3.2, s * hw, 0.1), WHITE], [K(1.7, 0.6, 1.7, 0, 0.3, s * hw, 0.08), LIME2], [K(1.7, 0.4, 1.7, 0, 6.4, s * hw, 0.08), GOLD]); g.push([K(1.2, 0.8, hw * 2 + 1.4, 0, 6.9, 0, 0.1), WHITE]); for (let q = -5; q <= 5; q++) g.push([K(2.6, 0.2, 0.26, 0, 7.4, (q * hw) / 5.4, 0.03), WHITE]);
        for (let q = 0; q < 13; q++) lf.push([new THREE.IcosahedronGeometry(1.0 + (q % 3) * 0.28, 1).scale(1, 0.8, 1).translate((q % 2) * 0.6 - 0.3, 7.75 + (q % 2) * 0.35, -hw + (q / 12) * hw * 2), PK[q % 4]]); for (const s of [-1, 1]) for (let q = 0; q < 4; q++) lf.push([new THREE.IcosahedronGeometry(0.85 - q * 0.08, 1).translate(0.35, 6.2 - q * 1.15, s * (hw + 0.45)), q === 3 ? 0x4aa83c : PK[(q + 1) % 4]]); this.b.put('soft', g, this.at(i - 10, 0, T.y[i]), { ground: 0, k: 0.3 }); this.b.put('leaves', lf, this.at(i - 10, 0, T.y[i]), { k: 0.4, floor: 0.5 });
      }
    }
  }

  /** tepelerde renkli evler */
  private town() {
    const n = this.mobile ? 420 : 620, spots: { x: number; z: number }[] = []; let guard = 0;
    while (spots.length < n && guard++ < n * 30) {
      const x = -740 + this.rnd() * 1440, z = -560 + this.rnd() * 1460, cl = this.classify(x, z);
      if (!cl.land || cl.e < 24 || cl.e > 300 || cl.dist < this.T.w[cl.i] / 2 + 16) continue;
      if (this.rnd() < cl.e / 420) continue; // kıyıya yakın daha sık
      const w = 8 + this.rnd() * 7, d = 8 + this.rnd() * 5, h = 6 + this.rnd() * 9;
      if (spots.some((s) => Math.abs(s.x - x) < 11 && Math.abs(s.z - z) < 11)) continue;
      spots.push({ x, z }); const c = VIVID[Math.floor(this.rnd() * VIVID.length)], ry = -this.yaw(cl.i) + (this.rnd() - 0.5) * 0.3;
      if (this.near(x, z)) continue; const y = Math.min(this.hAt(x, z), this.hAt(x + 5, z), this.hAt(x - 5, z), this.hAt(x, z + 5), this.hAt(x, z - 5)) - 0.5; if (this.hAt(x, z) - y > 5.5 || [[9, 0], [-9, 0], [0, 9], [0, -9]].some(([a, b]) => this.hAt(x + a, z + b) < 1.2)) continue; // yamaçta alt köşe havada kalmasın; uçurum kenarına ev konmaz
      this.houses.push({ x, z, y, ang: -ry, L: w, W: d, h: h + (this.hAt(x, z) - y), roof: spots.length % 4 === 0 ? 2 : 1, wall: hex(c), lod: cl.e < 62 && !this.mobile ? 1 : 3, noShop: true });
    }
  }
  /** anıtların oturduğu alan (ev ve ağaç gelmesin) */
  private near(x: number, z: number) { const M = BG_MARKS, T = this.T, hit = (i: number, d: number, r: number) => { const p = this.V(i, d); return Math.hypot(p.x - x, p.z - z) < r; }; return hit(M.ferries[1][1] + 30, -(T.w[0] / 2 + 34), 30) || hit(M.galata[1] + 56, -86, 15) || hit(M.dolma, -(T.w[M.dolma] / 2 + 30), 26) || hit(M.dolma + 30, -(T.w[M.dolma] / 2 + 30), 24) || hit(M.dolma - 30, -(T.w[M.dolma] / 2 + 30), 24) || hit(M.yali[0] + 14, -(T.w[M.yali[0]] / 2 + 24), 24); }

  /** kıyı caddesinin kara yanında bitişik dükkânlı evler (Üsküdar, Eminönü, Karaköy, Beşiktaş) */
  private rows() {
    const T = this.T, M = BG_MARKS, W = 9.5, zones: [number, number][] = [[4, 116], [M.ferries[1][1] + 62, M.galata[0] - 8], [M.galata[1] + 8, M.galata[1] + 38], [M.galata[1] + 78, M.dolma - 56], [M.dolma + 58, M.ortakoy + 66], [M.yali[1] + 16, T.n - 6]], pal = ['#f6d58a', '#f2a65e', '#e8826a', '#f7e6c0', '#8fcfc0', '#8fbfe8', '#f0b8b0', '#ffd45e', '#b8d88a', '#fff0d2', '#c9b0e8']; let sd = 11; const rn = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (const [a, b] of zones) { let last: THREE.Vector3 | null = null, lw = 0; for (let i = a; i < b; i++) {
      if (T.flags[this.W(i)] & (F_SEA | F_BRIDGE)) { last = null; continue; } const w = 7 + rn() * 4.5, d = -(T.w[this.W(i)] / 2 + 6.6 + 0.6 + W / 2), p = this.V(i, d); if (last && last.distanceTo(p) < (lw + w) / 2 + 0.25) continue;
      if (rn() < 0.07) { last = p; lw = 5; continue; } // ara sokak
      const n = 2 + Math.floor(rn() * 3); this.houses.push({ x: p.x, z: p.z, y: QUAY_Y - 0.25, ang: this.yaw(i), L: w, W, h: 3.4 + n * 3.1 + rn() * 0.4, roof: rn() < 0.7 ? 1 : 2, rh: 2.4 + rn(), wall: pal[Math.floor(rn() * pal.length)], front: true, lod: this.mobile ? 1 : 0, wood: rn() < 0.16, seed: Math.floor(rn() * 9000) }); last = p; lw = w; } }
  }

  /** selviler, çamlar ve erguvanlar; kıyı boyunca palmiyeler */
  private trees() {
    const n = this.mobile ? 300 : 520, sp: TreeSpot[] = []; let guard = 0, made = 0;
    while (made < n && guard++ < n * 30) {
      const x = -740 + this.rnd() * 1440, z = -560 + this.rnd() * 1460, cl = this.classify(x, z);
      if (!cl.land || cl.e < 10 || cl.e > 330 || cl.dist < this.T.w[cl.i] / 2 + 9) continue; made++;
      const y = this.hAt(x, z) - 0.3, s = 0.8 + this.rnd() * 0.7, k = Math.floor(this.rnd() * 10); if (cl.e < 23 || this.near(x, z) || this.houses.some((h) => Math.abs(h.x - x) < 7 && Math.abs(h.z - z) < 7)) continue;
      sp.push({ x, y, z, s: s * 2.3, k: k < 3 ? 2 : k < 5 ? 4 : k < 6 ? 0 : k < 8 ? 3 : 1 });
    }
    const T = this.T; for (let i = 0; i < T.n; i += 22) if (!(T.flags[i] & (F_SEA | F_BRIDGE))) { const p = this.V(i, -(T.w[i] / 2 + 5.0)); sp.push({ x: p.x, y: p.y - 0.1, z: p.z, s: 1, k: 5 }); }
    plantTrees(this.scene, treeSet(this.uTime), sp, 7);
  }

  /** seyreden vapurlar, sallanan yelkenliler ve sandallar, balık ekmek teknesi, zıplayan yunuslar */
  private boats() {
    const T = this.T, M = BG_MARKS, zN = T.z[M.big[0]] - 220, zS = T.z[M.pier[0]] - 70, fg = ferryGeo(), fm = lamVC({ det: 'noise', scale: 0.4, obj: true });
    for (let k = 0; k < 3; k++) { const g = new THREE.Mesh(fg, fm); g.castShadow = true; this.scene.add(g); for (let q = 0; q < 3; q++) this.puff(() => this.v2.set(-1.5, 13.6, 0).applyEuler(g.rotation).add(g.position), 1.4, q / 3); this.cruisers.push({ g, x: -70 + k * 62, z0: zN, z1: zS, t: (k * 0.37) % 1, sp: 0.016 + k * 0.004, dir: k % 2 ? 1 : -1 }); }
    // tekne modelleri
    const boat = (c: number, sail: number): THREE.BufferGeometry => { const k: Kit = {}; add(k, 'x', [hull(k, 'x', 7.4, 2.9, [[1.0, 0.72, 1.02, 1.02, GOLD], [0.72, 0.1, 1.0, 0.94, c], [0.1, -0.05, 0.94, 0.92, WHITE], [-0.05, -0.8, 0.92, 0.6, 0xc8382c]], { ex: 0.8, ez: 0.62, n: 18, bow: 0.8 }).translate(0, -0.2, 0), 0xc08048]); const p = k.x;
      if (sail) { p.push([C(0.07, 0.11, 8.4, 0.2, 5.0, 0, 6), 0xa8683a], [C(0.05, 0.05, 4.0, -1.6, 1.75, 0, 5).rotateZ(0).translate(0, 0, 0), 0xa8683a]); const N = 6, tri = (x0: number, x1: number, h: number, bulge: number, cc: [number, number]) => { for (let q = 0; q < N; q++) { const v = (t: number, u: number) => { const y = 1.7 + h * t, x = x0 + (x1 - x0) * (1 - t) * u; return [x + 0.2, y, Math.sin(u * Math.PI) * bulge * (1 - t)]; }, P: number[] = [], t0 = q / N, t1 = (q + 1) / N; for (let e = 0; e < 3; e++) { const A = v(t0, e / 3), B = v(t0, (e + 1) / 3), D = v(t1, (e + 1) / 3), E = v(t1, e / 3); P.push(...A, ...B, ...D, ...A, ...D, ...E, ...A, ...D, ...B, ...A, ...E, ...D); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); p.push([g, cc[q % 2]]); } }; tri(-0.1, -3.4, 6.6, 0.8, [WHITE, sail]); tri(0.15, 2.9, 5.6, -0.6, [WHITE, WHITE]); }
      else p.push([K(2.2, 1.5, 1.7, -1.0, 1.55, 0, 0.1), WHITE], [K(2.6, 0.18, 2.1, -1.0, 2.4, 0, 0.05), c], [K(0.1, 0.7, 1.3, 0.12, 1.75, 0, 0.02), 0x2c66b8], [K(1.3, 0.6, 0.1, -1.0, 1.75, 0.87, 0.02), 0x2c66b8], [K(1.3, 0.6, 0.1, -1.0, 1.75, -0.87, 0.02), 0x2c66b8], [C(0.05, 0.07, 3.0, -0.4, 3.6, 0, 5), 0xa8683a], [K(1.2, 0.35, 1.1, 1.5, 0.95, 0, 0.05), DECK], [new THREE.TorusGeometry(0.3, 0.1, 5, 10).translate(-1.0, 1.4, 0.93), 0xe0352b]);
      return bakeParts(p, { k: 0.35, floor: 0.5 }); };
    const spots: { x: number; z: number; yaw: number; sail: boolean; c: number; ph: number }[] = [], n = this.mobile ? 14 : 20; let guard = 0, made = 0;
    while (made < n && guard++ < 600) {
      const x = -330 + this.rnd() * 660, z = -420 + this.rnd() * 1160, cl = this.classify(x, z);
      if (cl.land || cl.dist < 34 || this.hAt(x, z) > 0.01 || Math.abs(x) < 110 && z < zS && z > zN) continue;
      spots.push({ x, z, yaw: -this.rnd() * 6.28, sail: made % 2 === 0, c: made, ph: this.rnd() * 6 }); made++;
    }
    for (let i = 14, k = 0; i < T.n; i += 31, k++) { // rıhtıma bağlı sandallar
      if ([i - 6, i, i + 6].some((q) => T.flags[this.W(q)] & (F_SEA | F_BRIDGE))) continue; if (Math.abs(i - BG_MARKS.ortakoy - 6) < 30 || (i > M.yali[0] && i < M.yali[1])) continue; const p = this.V(i, T.w[i] / 2 + 1.6 + 5.8 + 2.6); spots.push({ x: p.x, z: p.z, yaw: this.yaw(i) + (k % 2 ? Math.PI : 0) + 0.06, sail: false, c: k, ph: k * 1.7 });
    }
    const cols = [0x2f8fe8, 0xe0482f, 0x2fae7a, 0xf4b52a]; for (const sail of [true, false]) for (let c = 0; c < 4; c++) { const l = spots.filter((s) => s.sail === sail && s.c % 4 === c); if (!l.length) continue; const im = new THREE.InstancedMesh(boat(cols[c], sail ? [0xe0482f, 0x2f8fe8, 0xf4b52a, 0x2fae7a][c] : 0), objMat(), l.length); im.userData.live = true; im.frustumCulled = false; im.castShadow = true; this.scene.add(im); l.forEach((s, k) => this.bobs.push({ im, k, x: s.x, z: s.z, yaw: s.yaw, ph: s.ph, s: s.sail ? 1.25 : 1.0 })); }
    { // Eminönü'nde balık ekmek teknesi: yaldızlı kubbeli tente, ızgara dumanı
      const i = M.ferries[1][1] + 34, k: Kit = {}, d = T.w[i] / 2 + 1.6 + 5.8 + 3.4, A = this.at(i, d, 0); add(k, 'wood', [hull(k, 'noise', 17, 5.4, [[1.7, 1.35, 1.03, 1.03, GOLD], [1.35, 0.5, 1.0, 0.96, 0xc8281f], [0.5, 0.3, 0.97, 0.96, GOLD], [0.3, -1.2, 0.95, 0.72, 0x7a1a1a]], { ex: 0.75, ez: 0.5, n: 26, bow: 1.2 }), DECK]);
      add(k, 'soft', [K(10, 0.3, 5.0, -0.6, 4.75, 0, 0.08), 0xc8281f], [K(10.4, 0.18, 5.4, -0.6, 4.95, 0, 0.05), GOLD], [K(7, 1.0, 1.0, -0.6, 2.1, -1.9, 0.08), 0x7a1a1a], [K(7.2, 0.12, 1.2, -0.6, 2.65, -1.9, 0.03), GOLD]); for (const x of [-5.2, -2.1, 1.0, 4.0]) for (const z of [-2.1, 2.1]) add(k, 'noise', [C(0.11, 0.14, 3.1, x, 3.2, z, 7), GOLD]); for (const x of [-3.9, -0.6, 2.7]) dome(k, x, 5.0, 0, x === -0.6 ? 1.7 : 1.25, { n: 10, h: 6, sy: 1.15, a: 0xd8a02a, b: GOLD, fin: 0.6 });
      for (let q = 0; q < 14; q++) add(k, 'soft', [cone(0.36, 0.5, 0, 0, 0, 4).rotateX(Math.PI).translate(-5.4 + q * 0.74, 4.42, -2.6), q % 2 ? WHITE : 0xc8281f]); for (let q = 0; q < 6; q++) add(k, 'noise', [S(0.16, -3.4 + q * 1.0, 2.78, -1.9, 2.1, 0.5, 0.7, 7, 4), q % 2 ? 0xa8c4dc : 0xe8b070]); emit(this.b, k, A, { noise: { k: 0.2, floor: 0.6 } });
      const g = new THREE.Group(), sg = signBoard(this.tex, 'BALIK EKMEK', 6.4, 1.15, '#8a1a1a', '#ffe08a'); sg.position.set(-0.6, 5.7, -2.7); sg.rotation.y = Math.PI; g.add(sg); g.applyMatrix4(A); this.scene.add(g); const o = new THREE.Vector3(1.6, 3.4, -1.9).applyMatrix4(A); for (let q = 0; q < 3; q++) this.puff(() => o, 0.42, q / 3, 0xf0ece6);
    }
    const dg = bakeParts([[S(0.62, 0, 0, 0, 2.4, 0.95, 0.85, 14, 9), 0x5f94cc], [S(0.5, 0.25, -0.2, 0, 2.2, 0.7, 0.78, 12, 7), 0xe8f4ff], [cone(0.24, 0.85, 0, 0, 0, 8).rotateZ(-Math.PI / 2).translate(1.75, -0.08, 0), 0x5f94cc], [cone(0.32, 0.85, 0, 0, 0, 4).rotateZ(0.5).translate(-0.15, 0.72, 0), 0x3f74b0], [K(0.55, 0.12, 1.3, -1.55, 0, 0, 0.04), 0x3f74b0], [S(0.08, 1.1, 0.16, 0.36, 1, 1, 1, 6, 5), 0x1f1a26], [S(0.08, 1.1, 0.16, -0.36, 1, 1, 1, 6, 5), 0x1f1a26], ...[-1, 1].map((s) => [K(0.5, 0.08, 0.7, 0.4, -0.3, s * 0.6, 0.03).rotateX(s * 0.3), 0x3f74b0] as Part)], { k: 0.3, floor: 0.6 });
    const pm = Math.floor((M.pier[0] + M.pier[1]) / 2), f1 = M.ferries[0][1]; for (const [i, d] of [[pm, -34], [pm + 30, 30], [f1, -40], [f1 + 30, 38], [M.galata[0] + 50, 60]] as const) { const g = new THREE.Mesh(dg, objMat()), p = this.V(i, d); g.castShadow = true; this.scene.add(g); this.dolphins.push({ g, cx: p.x, cz: p.z, r: 7, ph: this.dolphins.length * 0.9 }); }
  }

  /** semt tabelaları */
  private signs() {
    const T = this.T, M = BG_MARKS, put = (text: string, i: number, w: number, bg: string, fg: string) => { const d = -(T.w[this.W(i)] / 2 + 3.4), s = signBoard(this.tex, text, w, w * 0.19, bg, fg, true), p = this.V(i, d, 4.9); s.position.copy(p); s.rotation.y = -this.yaw(i) - Math.PI / 2; this.scene.add(s); for (const u of [-1, 1]) { const q = this.V(i, d + u * (w / 2 - 0.5)); this.b.put('wood', [[K(0.3, 5.2, 0.3, 0, 2.5, 0, 0.05, 0.02), WOODC], [K(0.5, 0.4, 0.5, 0, 0.1, 0, 0.05), LIME2]], mat4(q.x, q.y, q.z, this.yaw(i)), { ground: 0 }); } };
    put('KIZ KULESİ →', 40, 9.5, '#d8382c', '#fff3d6'); put('EMİNÖNÜ', M.ferries[1][1] + 20, 7.5, '#1f62b8', '#fff3d6'); put('KARAKÖY', M.galata[1] + 6, 7.5, '#1f62b8', '#fff3d6'); put('BEŞİKTAŞ', M.dolma + 72, 7.5, '#1f62b8', '#fff3d6'); put('ORTAKÖY', M.ortakoy - 16, 7.5, '#1f62b8', '#fff3d6'); put('BEYLERBEYİ', M.yali[0] - 6, 8.5, '#1f62b8', '#fff3d6'); put('ÜSKÜDAR', M.yali[1] + 26, 7.5, '#1f62b8', '#fff3d6');
    void LEAD; void LEAD2; void RED; void blend;
  }
}
