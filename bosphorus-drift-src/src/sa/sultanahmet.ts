// Sultanahmet dünyası (boyalı): At Meydanı anıtları, Sultanahmet Camii, lale tarhlı park, Ayasofya, III. Ahmet Çeşmesi,
// Bâb-ı Hümayun ve surlar, Soğukçeşme'nin ahşap evleri, sütunları suya yansıyan Yerebatan Sarnıcı.
import * as THREE from 'three';
import { TX, own, paint } from '../look';
import { Geo, bakeParts, lanternGeo, signBoard, type Track, type Textures } from '../track';
import { F_CIST, F_TRENCH, F_SGAP, F_PARK, GROUND_Y, SA_MARKS } from './sapath';
import { Batch, C, K, S, archFace, blend, buildHouses, cone, groundMesh, mat4, plantTrees, seaPlane, shade, skyDome, treeSet, type House, type Part, type TreeSpot } from '../world/kit';
import { GOLD, LEAD, LEAD2, LIME, LIME2, RED, ROSE, WARM, WHITE, add, banners, crownGate, dome, emit, finial, flags, halfDome, imperialMosque, minaret, portico, window as win, windows, type BannerSpot, type FlagSpot, type Kit } from '../world/arch';
import { BRONZE, birds, fountainJets, obeliskMat } from './meydan';

export const SA_SUN = new THREE.Vector3(-0.52, 0.76, 0.42).normalize();
const TULIP = [0xff3b4e, 0xffc928, 0xff7ab8, 0xb06cf0, 0xfff4e8, 0xff8a1f];
const HALL = 16, SIDE = 25, PLAT = GROUND_Y + 1.9; // sarnıç salonunun yarı genişliği, hendek yanı döşemesi, salonun üstündeki taş set
const PAL = ['#f2a08a', '#8fc0b0', '#f6e6c4', '#f3b9c0', '#f4cf6a', '#8fb4e0', '#d9845a', '#fff2dc', '#a8c88a', '#c9b0e0'];

export class Sultanahmet {
  skyMats: THREE.ShaderMaterial[] = [];
  readonly uTime = { value: 0 };
  readonly uPlayer = { value: new THREE.Vector3(1e5, 0, 1e5) };
  /** evler arka planda örülür */
  ready: Promise<void> = Promise.resolve();
  /** oyuncu sarnıcın içindeyse 1: ana ışık kısılır */
  dim = 0;
  private T: Track['T'];
  private rnd: () => number;
  private gx0 = -620; private gz0 = -640; private gs = 10; private gnx = 126; private gnz = 136; private gh!: Float32Array;
  private waterMat!: THREE.ShaderMaterial; private b: Batch; private houses: House[] = []; private flagList: FlagSpot[] = []; private bann: BannerSpot[] = []; private tree: TreeSpot[] = [];
  private keepOut: { x: number; z: number; r: number }[] = []; private cut: [number, number];
  constructor(private scene: THREE.Scene, private track: Track, private tex: Textures, private mobile: boolean) {
    this.T = track.T; this.b = new Batch(100, 900); const M = SA_MARKS; this.cut = [M.trench0[0] - 16, M.trench1[1] + 26];
    let seed = 41; this.rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    this.keepOut.push({ x: M.mosque.x - 18, z: M.mosque.z, r: 58 }, { ...M.sophia, r: 58 }, { ...M.gate, r: 34 }, { ...M.fountain, r: 15 }, { x: 194, z: -226, r: 14 }, { x: 128, z: -50, r: 30 }, { x: 7, z: 186, r: 34 }, { ...M.german, r: 12 });
    skyDome(scene, this.skyMats, SA_SUN); this.waterMat = seaPlane(scene, SA_SUN, { deep: 'vec3(0.00, 0.20, 0.50)', mid: 'vec3(0.01, 0.40, 0.68)', lite: 'vec3(0.08, 0.66, 0.78)', foam: 0.55, sky: 0.42 }).material as THREE.ShaderMaterial; this.skyMats.push(this.waterMat);
    this.terrain(); this.paving(); this.cistern(); this.trench();
    this.blueMosque(); this.ayasofya(); this.square(); this.hippodrome(); this.streets(); this.park(); this.topkapi(); this.town(); this.trees(); this.signs();
    this.b.flush(scene, { cast: (m) => m !== 'glass' });
    flags(scene, this.flagList, this.uTime); banners(scene, this.bann, this.uTime); plantTrees(scene, treeSet(this.uTime), this.tree, 5);
    this.ready = buildHouses(scene, this.houses, 900);
  }

  // ---------- yardımcılar ----------
  private W(i: number) { return ((Math.round(i) % this.T.n) + this.T.n) % this.T.n; }
  private P(i: number, d: number, dy = 0) { const T = this.T, k = this.W(i); return [T.x[k] - T.tz[k] * d, T.y[k] + dy, T.z[k] + T.tx[k] * d] as const; }
  /** yükseklik mutlak, i kesirli olabilir */
  private A(s: number, d: number, y: number) { const T = this.T, i = Math.floor(s), f = s - i, a = this.W(i), b = this.W(i + 1), L = (q: Float32Array) => q[a] + (q[b] - q[a]) * f, tx = L(T.tx), tz = L(T.tz); return [L(T.x) - tz * d, y, L(T.z) + tx * d] as const; }
  private V(i: number, d: number, dy = 0) { const p = this.P(i, d, dy); return new THREE.Vector3(p[0], p[1], p[2]); }
  private yaw(i: number) { const k = this.W(i); return Math.atan2(this.T.tz[k], this.T.tx[k]); }
  private hw(i: number) { return this.T.w[this.W(i)] / 2; }
  /** pist yanındaki yerel eksen: +x pist yönü, +z sağ; sağ yandaki yapının önü yola baksın diye turn = π */
  private at(i: number, d: number, y: number | null = null, turn = 0) { const p = this.V(i, d); return mat4(p.x, y ?? this.hAt(p.x, p.z), p.z, this.yaw(i) + turn); }
  /** yerel +z ekseni (fx,fz) yönüne bakan yerleşim */
  private face(x: number, y: number, z: number, fx: number, fz: number) { return mat4(x, y, z, Math.atan2(-fx, fz)); }
  /** pist boyunca iki çizgi arasına yüzey (sd yanında; yatayda d0<d1, yola bakan duvarda y0<y1) */
  private band(g: Geo, i: number, sd: number, a: [number, number, number, number], b: [number, number, number, number] = a) {
    const u = [0, 0], p = [this.A(i, sd * a[0], a[1]), this.A(i + 1, sd * b[0], b[1]), this.A(i + 1, sd * b[2], b[3]), this.A(i, sd * a[2], a[3])];
    if (sd > 0) g.quad(p[0], p[1], p[2], p[3], u, u, u, u); else g.quad(p[3], p[2], p[1], p[0], u, u, u, u);
  }
  private mesh(g: Geo, m: THREE.Material, cast = false) { if (!g.p.length) return; const me = new THREE.Mesh(g.build(), m); me.receiveShadow = true; me.castShadow = cast; this.scene.add(me); return me; }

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
  private heightOf(c: ReturnType<Sultanahmet['classify']>, x: number, z: number) {
    const base = this.gy(c.i) - 0.15; if (c.dist > 400) return -7; // yarımadanın ötesi deniz
    const shore = c.dist > 330 ? 1 - (c.dist - 330) / 70 : 1; if (c.e <= 18) return base;
    const t = Math.min(1, (c.e - 18) / 220), h = (base + Math.pow(t, 1.3) * (6 + 12 * this.noise(x, z))) * shore - (1 - shore) * 7;
    return Math.hypot(x - SA_MARKS.sophia.x, z - SA_MARKS.sophia.z) < 44 ? Math.min(h, 13.7) : h;
  }
  hAt(x: number, z: number) {
    const fx = (x - this.gx0) / this.gs, fz = (z - this.gz0) / this.gs;
    const ix = Math.max(0, Math.min(this.gnx - 2, Math.floor(fx))), iz = Math.max(0, Math.min(this.gnz - 2, Math.floor(fz)));
    const tx = Math.max(0, Math.min(1, fx - ix)), tz = Math.max(0, Math.min(1, fz - iz)), G = this.gh, n = this.gnx;
    const h = (G[iz * n + ix] * (1 - tx) + G[iz * n + ix + 1] * tx) * (1 - tz) + (G[(iz + 1) * n + ix] * (1 - tx) + G[(iz + 1) * n + ix + 1] * tx) * tz;
    return Math.max(h, 0);
  }
  update(a: number, b?: number) {
    const t = b ?? a, dt = b === undefined ? 0 : a; this.uTime.value = t; for (const m of this.skyMats) m.uniforms.t.value = t;
    if (b === undefined) return;
    // sarnıcın içinde ana ışık yumuşakça kısılır
    const p = this.uPlayer.value, T = this.T, [c0, c1] = SA_MARKS.cist; let bi = -1, bd = 400; for (let i = c0 - 6; i < c1 + 6; i += 2) { const k = this.W(i), dx = p.x - T.x[k], dz = p.z - T.z[k], q = dx * dx + dz * dz; if (q < bd) { bd = q; bi = i; } }
    const want = bi < 0 ? 0 : Math.max(0, Math.min(1, (bi - c0 + 2) / 8, (c1 + 2 - bi) / 8)); this.dim += (want - this.dim) * Math.min(1, dt * 5);
  }

  private terrain() {
    const nx = this.gnx, nz = this.gnz, s = this.gs, T = this.T, G = (this.gh = new Float32Array(nx * nz)), V = new Float32Array(nx * nz), A = new Float32Array(nx * nz * 2), hole = new Uint8Array(nx * nz), [i0, i1] = this.cut;
    for (let iz = 0; iz < nz; iz++) for (let ix = 0; ix < nx; ix++) {
      const x = this.gx0 + ix * s, z = this.gz0 + iz * s, k = iz * nx + ix, c = this.classify(x, z), f = T.flags[c.i], ad = Math.abs(c.d), h = (G[k] = this.heightOf(c, x, z)), n = Math.sin(x * 0.031) * Math.sin(z * 0.027) + 0.5 * Math.sin(x * 0.07 + z * 0.05), park = f & F_PARK;
      V[k] = c.i >= i0 && c.i < i1 && ad < (f & F_CIST ? HALL + SIDE : SIDE + 6) - 5 ? h - 0.5 : h; // üstünü taş döşeme kaplar
      if ((f & F_CIST && ad < HALL + 1.6) || (f & F_TRENCH && ad < T.w[c.i] / 2 + 2.7)) hole[k] = 1;
      const w = h < 0.6 ? [0, 1] : c.e < 5 ? (park ? [0.3, 0.9] : [0.06, 0.05]) : c.e < 15 ? (park ? [0.95, 0.1] : [0.66, 0.08]) : [n < -0.95 ? 0.42 : 1, n < -0.8 ? 0.8 : 0.12]; A.set(w, k * 2);
    }
    const id = (x: number, z: number) => Math.round((z - this.gz0) / s) * nx + Math.round((x - this.gx0) / s);
    groundMesh(this.scene, { x0: this.gx0, z0: this.gz0, step: s, nx, nz, h: (x, z) => V[id(x, z)], w: (x, z) => { const k = id(x, z); return [A[k * 2], A[k * 2 + 1]]; }, tile: 21, skip: (x, z, h) => { if (h.every((q) => q < -6)) return true; const k = Math.floor((z - this.gz0) / s) * nx + Math.floor((x - this.gx0) / s); return !!(hole[k] || hole[k + 1] || hole[k + nx] || hole[k + nx + 1]); } });
  }

  /** yol kenarı döşemesi: meydanda geniş taş, sokakta kaldırım, parkta çakıl yol; dış kenarda bordür taşı */
  private paving() {
    const T = this.T, M = SA_MARKS, stone = new Geo(), gravel = new Geo(), lip = new Geo(), tile = new Geo(), [i0, i1] = this.cut, inR = (i: number, r: [number, number], p = 0) => i >= r[0] - p && i <= r[1] + p;
    const base = (i: number) => inR(i, M.square, 20) ? 13 : inR(i, M.hippo, 6) ? 9 : inR(i, M.east) || inR(i, M.west) || i < 20 || i > M.trench1[1] ? 7 : inR(i, M.sogukcesme) ? 3.2 : 4.6;
    const W = [-1, 1].map((sd) => { const o = new Float32Array(T.n); for (let i = 0; i < T.n; i++) { // dar virajın iç yanında kaldırım kendi üstüne binmesin
      const a = this.W(i - 8), b = this.W(i + 8), turn = Math.asin(Math.max(-1, Math.min(1, T.tx[a] * T.tz[b] - T.tz[a] * T.tx[b]))), R = Math.abs(turn) > 0.02 ? 16 / Math.abs(turn) : 1e3; o[i] = turn * sd > 0 ? Math.max(1, Math.min(base(i), R - T.w[i] / 2 - 4)) : base(i); } const q = o.slice(); for (let i = 0; i < T.n; i++) { let s = 0; for (let k = -6; k <= 6; k++) s += o[this.W(i + k)]; q[i] = s / 13; } return q; });
    for (let i = 0; i < T.n; i++) {
      const j = this.W(i + 1); if (i >= i0 && i < i1) continue; const a = T.w[i] / 2 + 1.6, b = T.w[j] / 2 + 1.6, yi = this.gy(i) - 0.07, yj = this.gy(j) - 0.07, g = (T.flags[i] | T.flags[j]) & F_PARK ? gravel : stone;
      [-1, 1].forEach((sd, k) => { const wi = a + W[k][i], wj = b + W[k][j]; this.band(g, i, sd, [a, yi, wi, yi], [b, yj, wj, yj]); this.band(lip, i, sd, [wi, yi, wi + 0.05, yi + 0.16], [wj, yj, wj + 0.05, yj + 0.16]); this.band(lip, i, sd, [wi + 0.05, yi + 0.16, wi + 0.4, yi + 0.16], [wj + 0.05, yj + 0.16, wj + 0.4, yj + 0.16]); this.band(lip, i, sd, [wi + 0.4, yi + 0.16, wi + 0.46, yi - 0.4], [wj + 0.4, yj + 0.16, wj + 0.46, yj - 0.4]); });
    }
    // sıçrama boşlukları: çini zemin
    for (let i = 0; i < T.n; i++) if ((T.flags[i] | T.flags[this.W(i + 1)]) & F_SGAP) { const a = T.w[i] / 2 + 1.7, b = T.w[this.W(i + 1)] / 2 + 1.7; this.band(tile, i, 1, [-a, GROUND_Y - 0.03, a, GROUND_Y - 0.03], [-b, GROUND_Y - 0.03, b, GROUND_Y - 0.03]); }
    this.mesh(stone, own('pave', 0.25, 0xfff0dc)); this.mesh(gravel, own('dirt', 0.22, 0xffe2b4)); this.mesh(lip, own('stone', 0.34, 0xfff0dc)); this.mesh(tile, own('iznik', 0.3, 0xffffff));
  }

  // ---------- Yerebatan Sarnıcı ----------
  /** sarnıç salonu: tuğla tonozlar, sütun sıraları, dipten vuran fenerler. Işık köşe renklerine pişirilir; dışarıdaki saatten etkilenmez */
  private cistern() {
    const T = this.T, M = SA_MARKS, [c0, c1] = M.cist, mid = Math.round((c0 + c1) / 2), fl = T.y[this.W(mid)], yw = fl + 0.18, hw = this.hw(mid), D1 = hw + 3.4, D2 = hw + 9.2, YS = fl + 5.9, CAP = fl + 4.55, rows: number[] = []; for (let i = c0 + 4; i < c1 - 2; i += 6) rows.push(i);
    const lamps = rows.flatMap((i) => [-1, 1].map((sd) => { const p = this.A(i + 0.95, sd * (D1 - 0.25), yw + 0.5); return { x: p[0], y: p[1], z: p[2], s: i }; }));
    const light = (x: number, y: number, z: number, nx: number, ny: number, nz: number, s: number) => { let r = 0.085, g = 0.075, b = 0.13; for (const l of lamps) { if (Math.abs(l.s - s) > 20) continue; const dx = l.x - x, dy = l.y - y, dz = l.z - z, d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2) + 1e-4, nd = Math.max(0, (dx * nx + dy * ny + dz * nz) / d), w = (0.25 + 0.75 * nd) * 2.3 / (1 + 0.42 * d2 + 0.016 * d2 * d2); r += w * 1.15; g += w * 0.66; b += w * 0.24; } const e = Math.exp(-Math.max(0, Math.min(s - c0, c1 - s)) / 6.5); return [Math.min(1.5, r + 0.42 * e), Math.min(1.3, g + 0.44 * e), Math.min(1.2, b + 0.52 * e)] as const; };
    type Bag = { P: number[]; N: number[]; C: number[] }; const bags: Record<string, Bag> = { brick: { P: [], N: [], C: [] }, stone: { P: [], N: [], C: [] } };
    const vert = (g: Bag, p: readonly number[], n: readonly number[], c: readonly number[], s: number) => { const L = light(p[0], p[1], p[2], n[0], n[1], n[2], s); g.P.push(p[0], p[1], p[2]); g.N.push(n[0], n[1], n[2]); g.C.push(c[0] * L[0], c[1] * L[1], c[2] * L[2]); };
    /** (s,d,y) köşeli yüzey; nd, ny: enine normal */
    const quad = (g: Bag, q: [number, number, number][], n: [number, number][], c: readonly number[], along = 0) => { const v = q.map(([s, d, y]) => this.A(s, d, y)), nn = q.map(([s], k) => { const a = this.W(s), m = n[Math.min(k, n.length - 1)]; return along ? [T.tx[a] * along, 0, T.tz[a] * along] : [-T.tz[a] * m[0], m[1], T.tx[a] * m[0]]; }); for (const k of [0, 1, 2, 0, 2, 3]) vert(g, v[k], nn[k], c, q[k][0]); };
    const BR = [0.72, 0.56, 0.50], ST = [1.0, 0.88, 0.70], half = 0.45;
    // tonozlar: orta sahın ve iki yan sahın
    const vault = (m: number, a: number, r: number, N: number) => { const pt = (k: number) => { const t = Math.PI - (k / N) * Math.PI, c = Math.cos(t), q = Math.sin(t); return { d: m + c * a, y: YS + q * r, nd: -c / a, ny: -q / r }; }, nr = (p: { nd: number; ny: number }): [number, number] => { const l = Math.hypot(p.nd, p.ny) || 1; return [p.nd / l, p.ny / l]; };
      for (let k = 0; k < N; k++) { const A = pt(k), B = pt(k + 1); for (let i = c0; i < c1; i++) quad(bags.brick, [[i, A.d, A.y], [i + 1, A.d, A.y], [i + 1, B.d, B.y], [i, B.d, B.y]], [nr(A), nr(A), nr(B), nr(B)], BR);
        for (const s of rows) { const h = 0.24, q = (p: typeof A) => { const [x, y] = nr(p); return { d: p.d + x * h, y: p.y + y * h }; }, a2 = q(A), b2 = q(B), c = k % 2 ? ST : [0.80, 0.46, 0.36]; quad(bags.stone, [[s - half, a2.d, a2.y], [s + half, a2.d, a2.y], [s + half, b2.d, b2.y], [s - half, b2.d, b2.y]], [nr(A), nr(A), nr(B), nr(B)], c); for (const e of [-1, 1]) quad(bags.stone, [[s + e * half, A.d, A.y], [s + e * half, a2.d, a2.y], [s + e * half, b2.d, b2.y], [s + e * half, B.d, B.y]], [[0, 0]], c, e); } } };
    vault(0, D1 - half, 2.05, 22); for (const sd of [-1, 1]) vault(sd * (D1 + D2) / 2, (D2 - D1) / 2 - half, 2.0, 10);
    // sütun sıraları üstünde kemerli kirişler, yan duvarlar
    const soff = (s: number) => { const u = ((((s - rows[0]) % 6) + 6) % 6) - 3; return CAP + (Math.abs(u) < 2.5 ? 1.18 * Math.sqrt(1 - (u / 2.5) ** 2) : 0); };
    for (const sd of [-1, 1]) {
      for (const D of [D1, D2]) for (let s = c0; s < c1; s += 0.5) { const a = soff(s), b = soff(s + 0.5), d = sd * D; for (const e of [-1, 1]) quad(bags.brick, [[s, d + e * half, a], [s + 0.5, d + e * half, b], [s + 0.5, d + e * half, YS], [s, d + e * half, YS]], [[e, 0]], BR); quad(bags.stone, [[s, d - half, a], [s + 0.5, d - half, b], [s + 0.5, d + half, b], [s, d + half, a]], [[0, -1]], ST); }
      for (let i = c0; i < c1; i++) { for (let k = 0; k < 4; k++) { const y0 = yw - 0.3 + k * 1.75, y1 = Math.min(YS + 0.4, y0 + 1.75); quad(bags.brick, [[i, sd * HALL, y0], [i + 1, sd * HALL, y0], [i + 1, sd * HALL, y1], [i, sd * HALL, y1]], [[-sd, 0]], BR); } quad(bags.brick, [[i, sd * (D2 + half), YS + 0.4], [i + 1, sd * (D2 + half), YS + 0.4], [i + 1, sd * HALL, YS + 0.4], [i, sd * HALL, YS + 0.4]], [[0, -1]], BR); }
    }
    // iki uçta, yolun çevresinde kemerli iç duvar
    for (const [s, dir] of [[c0 + 0.02, 1], [c1 - 0.02, -1]] as const) { const a = hw + 1.7, sp = fl + 3.6, arch = (d: number) => Math.abs(d) >= a ? yw - 0.3 : sp + 3.5 * Math.sqrt(1 - (d / a) ** 2); for (let k = 0; k < 64; k++) { const d0 = -HALL + k * 0.5, d1 = d0 + 0.5, y0 = arch(d0 + 1e-3), y1 = arch(d1 - 1e-3); for (let q = 0; q < 3; q++) { const f = (y: number, t: number) => y + (YS + 2.3 - y) * t, t0 = q / 3, t1 = (q + 1) / 3; quad(bags.brick, [[s, d0, f(y0, t0)], [s, d1, f(y1, t0)], [s, d1, f(y1, t1)], [s, d0, f(y0, t1)]], [[0, 0]], BR, dir); } } }
    // sütunlar: kaide, gövde, yapraklı başlık; Medusa başları ve ağlayan sütun
    const place = (g: Bag, P: Part[], m: THREE.Matrix4, s: number) => { const v = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(m), c = new THREE.Color(); for (const [g0, col] of P) { const q = g0.index ? g0.toNonIndexed() : g0, p = q.attributes.position, r = q.attributes.normal; c.setHex(col); for (let k = 0; k < p.count; k++) { v.fromBufferAttribute(p, k).applyMatrix4(m); n.fromBufferAttribute(r, k).applyMatrix3(nm).normalize(); vert(g, [v.x, v.y, v.z], [n.x, n.y, n.z], [c.r, c.g, c.b], s); } } };
    const H = CAP - yw, col = (c: number, tears = false): Part[] => { const sh = new THREE.CylinderGeometry(0.50, 0.60, H - 1.75, 12, 6).translate(0, 0.55 + (H - 1.75) / 2, 0), P: Part[] = [[K(1.75, 0.6, 1.75, 0, 0.0, 0, 0.08), 0xe8d6b4], [C(0.72, 0.84, 0.28, 0, 0.42, 0, 12), 0xf6e8cc], [sh, c], [C(0.64, 0.52, 0.14, 0, H - 1.16, 0, 12), 0xf6e8cc], [C(0.92, 0.54, 0.72, 0, H - 0.72, 0, 8), 0xf2dcb4], [K(1.85, 0.34, 1.85, 0, H - 0.18, 0, 0.05), 0xfff0d6]]; for (let q = 0; q < 8; q++) { const t = (q / 8) * 6.2832; P.push([S(0.20, Math.cos(t) * 0.74, H - 0.72 + (q % 2) * 0.22, Math.sin(t) * 0.74, 0.8, 1.5, 0.8, 5, 4), 0xffe6bc]); } if (tears) for (let q = 0; q < 40; q++) { const t = q * 2.4, y = 0.8 + (q / 40) * (H - 2.2); P.push([S(0.11, Math.cos(t) * 0.57, y, Math.sin(t) * 0.57, 1, 1.6, 1, 5, 4), 0xbfe0c4]); } return P; };
    const midC = rows[Math.floor(rows.length / 2)]; for (const i of rows) for (const sd of [-1, 1]) for (const D of [D1, D2]) { const tear = i === midC - 18 && sd > 0 && D === D1, p = this.A(i, sd * D, yw); place(bags.stone, col(tear ? 0x9fc4a4 : [0xf4e2c0, 0xe6d2b0, 0xfaecd0][(i + (sd > 0 ? 1 : 0)) % 3], tear), mat4(p[0], yw, p[2], this.yaw(i)), i); }
    const medusa = (): Part[] => { const G = 0xb4c8a4, D = 0x8fa888, P: Part[] = [[S(1.0, 0, 0, 0, 0.95, 1.12, 0.80, 14, 10), G], [S(0.30, 0, -0.10, 0.80, 0.55, 1.1, 0.8, 7, 5), G], [S(0.30, 0.42, -0.30, 0.56, 1, 0.8, 0.7, 7, 5), G], [S(0.30, -0.42, -0.30, 0.56, 1, 0.8, 0.7, 7, 5), G], [S(0.26, 0, -0.58, 0.68, 1.35, 0.35, 0.7, 7, 4), D], [S(0.24, 0, -0.86, 0.50, 1.2, 0.7, 0.8, 7, 5), G]]; for (const s of [-1, 1]) P.push([S(0.22, s * 0.36, 0.14, 0.72, 1.15, 0.72, 0.5, 8, 5), 0xe4f0d4], [S(0.09, s * 0.36, 0.12, 0.84, 1, 1, 0.5, 6, 4), 0x4a5a48], [S(0.26, s * 0.38, 0.36, 0.70, 1.3, 0.30, 0.6, 7, 4), D]); for (let q = 0; q < 15; q++) { const t = -0.55 + (q / 14) * (Math.PI + 1.1), r = 1.12 + (q % 2) * 0.16; P.push([new THREE.TorusGeometry(0.34, 0.13, 5, 9, 4.4).rotateZ(t + (q % 2) * 1.6).translate(Math.cos(t) * r, 0.18 + Math.sin(t) * r * 1.05, 0.12 - (q % 3) * 0.16), q % 2 ? D : 0xa4ba96], [S(0.16, Math.cos(t) * (r + 0.34), 0.18 + Math.sin(t) * (r + 0.34) * 1.05, 0.22, 1.3, 0.8, 0.8, 6, 4), G]); } return P; };
    for (const [i, sd, rot] of [[midC, 1, Math.PI / 2], [midC + 12, -1, Math.PI]] as const) { const p = this.A(i, sd * (D1 - 1.3), yw + 0.85), m = this.at(i, 0, 0, sd > 0 ? Math.PI - 0.85 : 0.85); /* yüzü gelen karta dönük */ m.setPosition(p[0], p[1], p[2]); m.multiply(new THREE.Matrix4().makeRotationZ(rot)); place(bags.stone, medusa(), m, i); }
    const unlit = (det: string, scale: number, amt: number) => paint(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), { det, scale, amt }, (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = diffuseColor.rgb;\n#include <opaque_fragment>'); });
    for (const [n, m] of [['brick', unlit('brick', 0.42, 0.9)], ['stone', unlit('noise', 0.55, 1)]] as const) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(bags[n].P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(bags[n].N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(bags[n].C, 3)); const me = new THREE.Mesh(g, m); me.matrixAutoUpdate = false; this.scene.add(me); }
    this.pool(c0, c1, hw + 1.6, yw, rows[0], D1, D2);
    { // sütun diplerindeki fenerlerin ışığı
      const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d')!, gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,236,180,1)'); gr.addColorStop(0.12, 'rgba(255,190,90,0.85)'); gr.addColorStop(0.4, 'rgba(255,120,40,0.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(lamps.flatMap((l) => [l.x, l.y + 0.25, l.z]), 3)); const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: t, size: 3.6, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); this.scene.add(pts);
      const body = bakeParts([[C(0.16, 0.24, 0.34, 0, 0, 0, 8), 0x2c2a44], [C(0.26, 0.20, 0.08, 0, 0.2, 0, 8), GOLD]], { k: 0 }), glow = bakeParts([[S(0.17, 0, 0.28, 0, 1, 0.8, 1, 8, 5), 0xffe2a0]], { k: 0 }); for (const l of lamps) { const m = mat4(l.x, l.y - 0.2, l.z); this.b.add('noise@110', body, m); this.b.add('lamp@110', glow, m); }
    }
    // tavandan sarkan halka avizeler
    for (let i = rows[1] + 3; i < c1 - 6; i += 12) { const y = YS + 0.35, p = this.A(i, 0, y), P: Part[] = [[new THREE.TorusGeometry(1.25, 0.09, 5, 18).rotateX(Math.PI / 2), 0x3a2c30], [new THREE.TorusGeometry(0.55, 0.06, 5, 12).rotateX(Math.PI / 2).translate(0, 0.35, 0), 0x3a2c30], [C(0.03, 0.03, 1.7, 0, 0.9, 0, 4), 0x3a2c30]], L: Part[] = []; for (let q = 0; q < 8; q++) { const t = (q / 8) * 6.2832; L.push([S(0.12, Math.cos(t) * 1.25, 0.24, Math.sin(t) * 1.25, 0.9, 1.5, 0.9, 6, 5), 0xffd98a]); P.push([C(0.09, 0.05, 0.1, Math.cos(t) * 1.25, 0.1, Math.sin(t) * 1.25, 5), GOLD]); } this.b.put('noise@110', P, mat4(p[0], y, p[2]), { k: 0 }); this.b.put('lamp@110', L, mat4(p[0], y, p[2]), { k: 0 }); }
  }

  /** sarnıç suyu: sütunları, duvarı ve fenerleri dalgalanarak yansıtır (yansıma ışını gölgelendiricide izlenir) */
  private pool(c0: number, c1: number, a: number, yw: number, s0: number, D1: number, D2: number) {
    const P: number[] = [], U: number[] = [], Tn: number[] = [], I: number[] = [], T = this.T; for (const sd of [-1, 1]) for (let i = c0 - 1; i <= c1 + 1; i++) { const k = this.W(i), n = P.length / 3; for (const d of [a, HALL]) { const p = this.A(i, sd * d, yw); P.push(...p); U.push(i - s0, sd * d); Tn.push(T.tx[k], 0, T.tz[k]); } if (i <= c1) I.push(n, n + 2, n + 1, n + 1, n + 2, n + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('tn', new THREE.Float32BufferAttribute(Tn, 3)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { t: this.uTime, tW: { value: TX.water } }, vertexShader: 'attribute vec3 tn; varying vec3 vW, vT; varying vec2 vS; void main(){ vS = uv; vT = tn; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
      fragmentShader: `uniform float t; uniform sampler2D tW; varying vec3 vW, vT; varying vec2 vS;
      float lampG(float s, float y){ float q = abs(mod(s + 2.05, 6.0) - 3.0); return exp(-(q * q + y * y) * 0.16) + 0.25 * exp(-y * 0.35); }
      void main(){
        vec3 V = normalize(vW - cameraPosition), T = normalize(vT), R = vec3(-T.z, 0.0, T.x);
        float w1 = texture2D(tW, vW.xz / 9.0 + vec2(t * 0.012, t * 0.008)).g, w2 = texture2D(tW, vW.zx / 5.0 - vec2(t * 0.016, -t * 0.011)).g; vec2 rp = (vec2(w1, w2) - 0.5) * 0.20;
        float vs = dot(V, T) + rp.x, vd = dot(V, R) + rp.y * 0.6, vy = max(0.03, -V.y + rp.y * 0.25), sg = vd > 0.0 ? 1.0 : -1.0; vd = sg * max(abs(vd), 0.02);
        vec3 c = vec3(0.085, 0.055, 0.060); // tonozun koyu yansıması
        float k = (sg * ${HALL.toFixed(1)} - vS.y) / vd, y = vy * k, s = vS.x + vs * k; if (k > 0.0 && y < 6.2) c = vec3(0.40, 0.19, 0.11) * (0.16 + 1.0 * lampG(s, y));
        for (int i = 0; i < 4; i++) { float D = i == 0 ? sg * ${D2.toFixed(2)} : i == 1 ? sg * ${D1.toFixed(2)} : i == 2 ? -sg * ${D1.toFixed(2)} : -sg * ${D2.toFixed(2)}; k = (D - vS.y) / vd; if (k < 0.05) continue; y = vy * k; s = vS.x + vs * k; float q = abs(mod(s + 3.0, 6.0) - 3.0), r = y > 3.6 ? 0.9 : y < 0.5 ? 0.85 : 0.56;
          if (y < 4.4 && q < r) c = vec3(0.95, 0.70, 0.44) * (0.14 + 1.25 * lampG(s, y)) * (1.0 - 0.45 * q / r); else if (y >= 4.4 && y < 6.0) c = vec3(0.17, 0.09, 0.07);
          if (abs(D) < ${(D1 + 1).toFixed(2)}) { float ls = mod(s + 2.05, 6.0) - 3.0; c += vec3(1.0, 0.62, 0.24) * exp(-(ls * ls * 7.0 + (y - 0.6) * (y - 0.6) * 3.0)) * 1.5; } }
        float fr = 0.42 + 0.5 * pow(1.0 - max(0.0, -V.y), 3.0); vec3 deep = mix(vec3(0.010, 0.075, 0.095), vec3(0.02, 0.17, 0.18), smoothstep(0.35, 0.8, w1 * 0.6 + w2 * 0.4)); c = mix(deep, c, fr); c += vec3(1.0, 0.72, 0.4) * smoothstep(0.80, 0.95, w1 * w2 * 1.7) * 0.25;
        gl_FragColor = vec4(c, 1.0); }` });
    const me = new THREE.Mesh(g, m); this.scene.add(me);
  }

  /** inişler: tuğla istinat duvarları, taş korkuluk; salonun üstünde taş set ve giriş kapısı */
  private trench() {
    const T = this.T, M = SA_MARKS, [i0, i1] = this.cut, [c0, c1] = M.cist, top = GROUND_Y - 0.12, brick = new Geo(), pave = new Geo(), deck = new Geo(), lip = new Geo(), HT = HALL + 1.2, fl = T.y[this.W((c0 + c1) / 2)];
    for (let i = i0; i < i1; i++) {
      const j = i + 1, f = T.flags[this.W(i)] | T.flags[this.W(j)], a = this.hw(i) + 1.7, b = this.hw(j) + 1.7, in0 = i >= c0 && i < c1;
      for (const sd of [-1, 1]) {
        if (in0) { this.band(pave, i, sd, [HT, top, HALL + SIDE, top]); this.band(deck, i, sd, [0, PLAT, HT + 0.3, PLAT]); this.band(lip, i, sd, [HT + 0.3, PLAT, HT + 0.32, top - 0.4]); continue; }
        this.band(pave, i, sd, [a, top, a + SIDE, top], [b, top, b + SIDE, top]);
        const yi = T.y[this.W(i)] - 0.2, yj = T.y[this.W(j)] - 0.2; if (!(f & F_TRENCH) || (yi > top - 0.05 && yj > top - 0.05)) continue;
        this.band(brick, i, sd, [a, Math.min(yi, top), a, top], [b, Math.min(yj, top), b, top]); this.band(lip, i, sd, [a - 0.12, top - 0.35, a - 0.12, top + 0.16], [b - 0.12, top - 0.35, b - 0.12, top + 0.16]); this.band(lip, i, sd, [a - 0.12, top + 0.16, a + 0.62, top + 0.16], [b - 0.12, top + 0.16, b + 0.62, top + 0.16]); this.band(lip, i, sd, [a + 0.62, top + 0.16, a + 0.62, top - 0.2], [b + 0.62, top + 0.16, b + 0.62, top - 0.2]);
      }
    }
    this.mesh(brick, own('brick', 0.33, 0xfff0e4)); this.mesh(pave, own('pave', 0.25, 0xfff0dc)); this.mesh(lip, own('stone', 0.34, 0xfff0dc)); const dm = own('pave', 0.25, 0xffecd4); dm.side = THREE.DoubleSide; this.mesh(deck, dm, true); // salona güneş girmesin
    // korkuluk ve duvar payandaları
    const post: Part[] = [[K(0.42, 1.25, 0.42, 0, 0.62, 0, 0.05), WHITE], [K(0.56, 0.18, 0.56, 0, 1.3, 0, 0.04), LIME2], [S(0.22, 0, 1.55, 0, 1, 1, 1, 7, 5), GOLD], [K(2.6, 0.16, 0.26, 1.5, 1.08, 0, 0.03), WHITE], ...[0, 1, 2, 3].map((q) => [C(0.09, 0.12, 0.85, 0.6 + q * 0.6, 0.56, 0, 6), LIME] as Part)], rail = bakeParts(post, { ground: 0, k: 0.3 }), LG = lanternGeo(), GL = bakeParts([[S(0.24, 0, 0, 0, 1, 1, 1, 7, 5), 0xffd68a]], { k: 0 });
    for (const [q0, q1] of [[M.trench0[0] + 6, c0 - 2], [c1 + 1, M.trench1[1] - 8]]) for (let i = q0, n = 0; i < q1; i += 3, n++) for (const sd of [-1, 1]) {
      const y = T.y[this.W(i)], a = this.hw(i) + 1.7; this.b.add('soft@260', rail, this.at(i, sd * (a + 0.3), top + 0.16));
      if (n % 3 === 1 && top - y > 2.2) { const h = top - y; this.b.put('stone', [[K(1.1, h, 0.5, 0, h / 2, 0, 0.06), LIME], [K(1.4, 0.3, 0.7, 0, h - 0.5, 0, 0.05), WHITE]], this.at(i + 1, sd * (a - 0.12), y), { k: 0.2 }); const m = this.at(i + 1, sd * (a - 0.75), y + Math.min(h - 1.1, 3.4)); this.b.add('noise@200', LG, m); this.b.add('lamp@200', GL, m); this.b.put('noise@200', [[K(0.08, 0.08, 0.6, 0, 0.82, sd * 0.3, 0.01), 0x2c2a44]], m, { k: 0 }); }
    }
    // giriş ve çıkış kapısı: kırmızı beyaz kemerli taş cephe
    for (const [i, dir] of [[c0, -1], [c1, 1]] as const) {
      const k: Kit = {}, a = this.hw(i) + 1.55, sp = fl + 3.6, H = PLAT + 1.5, sh = new THREE.Shape(), yb = fl - 1; sh.moveTo(-HT - 0.4, yb); sh.lineTo(-HT - 0.4, H); sh.lineTo(-6, H); sh.lineTo(-4.6, H + 1.5); sh.lineTo(4.6, H + 1.5); sh.lineTo(6, H); sh.lineTo(HT + 0.4, H); sh.lineTo(HT + 0.4, yb); sh.lineTo(a, yb); sh.lineTo(a, sp); for (let q = 1; q < 18; q++) { const t = (q / 18) * Math.PI; sh.lineTo(Math.cos(t) * a, sp + Math.sin(t) * 3.5); } sh.lineTo(-a, sp); sh.lineTo(-a, yb); sh.lineTo(-HT - 0.4, yb);
      const R = (g: THREE.BufferGeometry) => g.rotateY(dir * Math.PI / 2); add(k, 'stone', [R(new THREE.ExtrudeGeometry(sh, { depth: 1.3, bevelEnabled: false })), LIME]); for (let q = 0; q < 17; q++) { const t = ((q + 0.5) / 17) * Math.PI ; add(k, 'stone', [R(K(1.05, 1.5, 0.5, 0, 0, 0, 0.05).rotateZ(Math.atan2(Math.sin(t) / 3.5, Math.cos(t) / a) - Math.PI / 2).translate(Math.cos(t) * (a + 0.62), sp + Math.sin(t) * 4.12, 1.32)), q % 2 ? RED : WHITE]); }
      add(k, 'soft', [R(K(HT * 2 + 1.6, 0.5, 2.0, 0, H, 0.65, 0.08)), WHITE], [R(K(10.4, 0.45, 2.0, 0, H + 1.6, 0.65, 0.08)), GOLD]); add(k, 'iznik', [R(K(8.6, 1.05, 0.2, 0, H + 0.85, 1.32, 0.03)), 0xffffff]); for (const s of [-1, 1]) { add(k, 'stone', [R(K(1.6, H - top + 1.0, 1.0, s * (HT - 0.6), (H + top) / 2 + 0.3, 1.2, 0.1)), LIME2], [R(K(1.5, H - fl + 0.6, 0.5, s * (a + 1.5), (H + fl) / 2, 1.45, 0.08)), WHITE]); finial(k, dir * 0.65, H + 1.9, s * 4.4, 0.6); }
      emit(this.b, k, this.at(i, 0, 0), { stone: { k: 0.25 } }); if (dir < 0) { const g = new THREE.Group(), b = signBoard(this.tex, 'YEREBATAN SARNICI', 12.5, 1.65, '#7a1a1a', '#ffe2a0'); b.rotation.y = -Math.PI / 2; b.position.set(-1.75, fl + 8.1, 0); g.add(b); g.applyMatrix4(this.at(i, 0, 0)); this.scene.add(g); }
    }
    // setin üstü: lale tarhları, zeytin ağaçları
    for (let i = c0 + 6, n = 0; i < c1 - 4; i += 9, n++) for (const sd of [-1, 1]) { this.b.add('noise@300', this.bed(TULIP[(n + (sd > 0 ? 2 : 0)) % 6]), this.at(i, sd * (HT - 1.8), PLAT)); if (n % 2 === 0) { const p = this.V(i + 4, sd * 6); this.tree.push({ x: p.x, y: PLAT - 0.1, z: p.z, s: 1.25, k: 3 }); } }
    for (const sd of [-1, 1]) for (let i = c0 + 2; i < c1 - 2; i += 3) this.b.add('soft@260', rail, this.at(i, sd * (HT - 0.1), PLAT));
  }

  private beds = new Map<string, THREE.BufferGeometry>();
  /** lale tarhı: taş çerçeve, sıra sıra laleler */
  private bed(c: number, L = 5.2) {
    const key = `${c}|${L.toFixed(1)}`; let g = this.beds.get(key); if (g) return g; const W = 2.1, c2 = blend(c, 0xffffff, 0.28), P: Part[] = [[K(L + 0.5, 0.46, W + 0.5, 0, 0.15, 0, 0.06, 0.02), 0xf2dcb4], [K(L, 0.24, W, 0, 0.36, 0, 0.02), 0x3f8a3a], [K(L - 0.3, 0.3, W - 0.3, 0, 0.62, 0, 0.03), blend(c, 0x3f8a3a, 0.45)]]; const nx = Math.round(L / 0.5), nz = 4;
    for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) { const x = (a + 0.5 + (b % 2) * 0.35) * (L / (nx + 0.3)) - L / 2, z = (b + 0.5) * (W / nz) - W / 2, h = 1.02 + ((a * 7 + b * 13) % 5) * 0.045; P.push([new THREE.CylinderGeometry(0.02, 0.03, 0.62, 3, 1, true).translate(x, h - 0.3, z), 0x3fa040], [S(0.135, x, h + 0.08, z, 1, 1.4, 1, 5, 3), (a + b) % 3 ? c : c2]); }
    g = bakeParts(P, { ground: 0, k: 0 }); this.beds.set(key, g); return g;
  }
  private benchG: THREE.BufferGeometry | null = null;
  private bench() { return (this.benchG ||= bakeParts([...[0, 1, 2].map((q) => [K(2.4, 0.09, 0.17, 0, 0.52, -0.2 + q * 0.2, 0.02), 0xc87a40] as Part), ...[0, 1].map((q) => [K(2.4, 0.17, 0.08, 0, 0.80 + q * 0.24, -0.36 - q * 0.04, 0.02), 0xb86a34] as Part), ...[-1, 1].flatMap((s) => [[K(0.12, 0.52, 0.55, s * 0.95, 0.26, 0, 0.02), 0x24506a], [K(0.10, 0.8, 0.10, s * 0.95, 0.75, -0.38, 0.02), 0x24506a]] as Part[])], { ground: 0 })); }

  // ---------- anıtlar ----------
  /** Sultanahmet Camii: altı minare, basamaklı kubbeler, avlu batıya (At Meydanı'na) açılır */
  private blueMosque() {
    const k: Kit = {}, p = SA_MARKS.mosque, a = 39, c = 0xf8f0e0; imperialMosque(k, a, { mins: [[-0.545, 0.545, 1.16, 3], [0.545, 0.545, 1.16, 3], [-0.545, -0.545, 1.16, 3], [0.545, -0.545, 1.16, 3], [-0.50, 1.41, 0.90, 2], [0.50, 1.41, 0.90, 2]], mr: 1.05, wall: c, court: true });
    // avlu kapısı önünde basamaklar, yan cephede abdest musluklu revak
    for (let q = 0; q < 4; q++) add(k, 'stone', [K(11 + q * 1.3, 0.34, 1.4, 0, 1.2 - q * 0.33, a * 1.42 + 2.1 + q * 0.7, 0.04), q % 2 ? LIME2 : LIME]); for (const s of [-1, 1]) portico(k, s * (a / 2 + 2.6), 0, (s * Math.PI) / 2, 7, a * 0.13, 5.4, { c, depth: 4.4 });
    emit(this.b, k, this.face(p.x, GROUND_Y - 0.15, p.z, -1, 0));
    for (const [x, z, s, kk] of [[24, 62, 2.3, 2], [36, 60, 2.6, 2], [50, 61, 2.2, 2], [68, 60, 2.6, 2], [22, 124, 2.4, 2], [38, 126, 2.7, 2], [54, 125, 2.3, 2], [-1, 72, 2.2, 1], [-1.5, 114, 2.3, 1]]) this.tree.push({ x, y: GROUND_Y - 0.2, z, s, k: kk });
  }

  /** Ayasofya: pembe sıvalı gövde, dev payandalar, basık büyük kubbe, yarım kubbeler, dört minare, türbeler */
  private ayasofya() {
    const k: Kit = {}, p = SA_MARKS.sophia, PK = 0xf4a68c, PK2 = 0xe88e74, CR = 0xffe0b4, SB = 0xfff0d8;
    add(k, 'stone', [K(66, 9, 60, -3, -4.1, 0, 0.3), WARM], [K(67, 0.6, 61, -3, 0.45, 0, 0.1), LIME]); // taş set
    const band = (w: number, y: number, d: number, c = CR) => add(k, 'soft', [K(w, 0.55, d, 0, y, 0, 0.05), c]);
    add(k, 'plaster', [K(50, 13, 46, 0, 6.9, 0, 0.3), PK]); band(50.3, 3.4, 46.3); band(50.3, 8.0, 46.3); band(51.4, 13.4, 47.4, SB); add(k, 'noise', [K(49, 0.7, 45, 0, 13.9, 0, 0.1), LEAD]);
    add(k, 'plaster', [K(39, 9, 35, 0, 18, 0, 0.25), PK]); band(39.3, 16.6, 35.3); band(40.2, 22.6, 36.2, SB); add(k, 'plaster', [K(33.5, 3.6, 33.5, 0, 24.4, 0, 0.25), CR]); band(34.4, 26.2, 34.4, SB);
    for (const s of [-1, 1]) { // kuzey ve güney: büyük kemer, pencereli kalkan duvarı, iki payanda
      const ry = s > 0 ? 0 : Math.PI, z = s * 17.5; add(k, 'plaster', [archFace(11.6, 4.2, 0, 11.0, 0.2, 0, 9).rotateY(ry).translate(0, 0, z), 0xffd9a0]); for (let q = 0; q < 17; q++) { const t = ((q + 0.5) / 17) * Math.PI; add(k, 'stone', [K(2.25, 1.5, 0.9, 0, 0, 0, 0.05).rotateZ(t - Math.PI / 2).translate(Math.cos(t) * 12.3, 15.2 + Math.sin(t) * 12.3, 0).rotateY(ry).translate(0, 0, z + s * 0.35), q % 2 ? RED : SB]); }
      windows(k, 0, 13.6, z + s * 0.25, ry, 20, 7, 0.85, 1.7, { frame: SB, p: 0 }); windows(k, 0, 18.6, z + s * 0.25, ry, 14.5, 5, 0.9, 1.9, { frame: SB, p: 0 }); windows(k, 0, 4.5, s * 23, ry, 47, 11, 0.8, 1.8, { frame: SB, p: 0 }, (i) => i === 2 || i === 3 || i === 7 || i === 8); windows(k, 0, 9.4, s * 23, ry, 47, 11, 0.8, 1.9, { frame: SB, p: 0 }, (i) => i === 2 || i === 3 || i === 7 || i === 8);
      for (const x of [-13, 13]) { add(k, 'plaster', [K(8.6, 23, 9.5, x, 11.5, s * 23.5, 0.25), PK2], [K(7.6, 5, 7.5, x, 24.5, s * 20.5, 0.25), PK]); add(k, 'soft', [K(9.3, 0.6, 10.2, x, 23.2, s * 23.5, 0.08), SB], [K(8.9, 0.5, 9.8, x, 8.0, s * 23.5, 0.05), CR], [K(8.9, 0.5, 9.8, x, 15.4, s * 23.5, 0.05), CR]); dome(k, x, 27.0, s * 20.5, 3.0, { n: 10, h: 5, sy: 0.8, fin: 0.7 }); for (const y of [4.6, 11.2, 18.2]) win(k, x, y, s * 28.3, ry, 0.75, 1.6, { frame: SB, p: 0 }); }
    }
    dome(k, 0, 26.2, 0, 15.6, { drum: 3.8, win: 28, n: 28, h: 9, sy: 0.64, fin: 2.8, wall: 0xffdcae, a: 0x7f98b8, b: 0xa2b8d2 });
    for (const s of [-1, 1]) { // doğu ve batı yarım kubbeleri, eksedralar
      const ry = (s * Math.PI) / 2; add(k, 'plaster', [new THREE.CylinderGeometry(15.2, 15.4, 5.6, 16, 1, false, s > 0 ? 0 : Math.PI, Math.PI).translate(s * 14.5, 16.4, 0), PK]); halfDome(k, s * 14.5, 19.0, 0, 14.6, ry, { drum: 3.0, win: 9, n: 12, sy: 0.72, wall: CR }); for (const q of [-1, 1]) halfDome(k, s * 23.0, 13.7, q * 11.5, 6.6, ry + q * s * -0.55, { drum: 2.0, win: 5, n: 8, sy: 0.8, wall: CR }); windows(k, s * 25, 4.5, 0, ry, 42, 9, 0.8, 1.8, { frame: SB, p: 0 }); windows(k, s * 25, 9.4, 0, ry, 42, 9, 0.8, 1.9, { frame: SB, p: 0 });
    }
    add(k, 'plaster', [C(6, 6.2, 14, 25.5, 7, 0, 14), PK2]); halfDome(k, 25.5, 14, 0, 6.2, Math.PI / 2, { n: 8, sy: 0.8 }); for (const t of [-0.7, 0, 0.7]) win(k, 25.5 + Math.cos(t) * 6.1, 6.0, Math.sin(t) * 6.1, Math.PI / 2 - t, 0.8, 2.6, { frame: SB, p: 0 }); // apsis
    add(k, 'plaster', [K(8, 10, 52, -29, 5.4, 0, 0.25), CR], [K(5, 6.4, 50, -34.5, 3.6, 0, 0.2), PK]); add(k, 'noise', [K(9, 0.6, 53, -29, 10.6, 0, 0.1), LEAD], [K(5.8, 0.5, 51, -34.6, 7.0, 0, 0.1), LEAD2]); windows(k, -33, 7.6, 0, -Math.PI / 2, 48, 9, 0.8, 1.4, { frame: SB, p: 0 }); for (let q = -2; q <= 2; q++) add(k, 'wood', [archFace(1.4, 2.9, 0, 0, 0.12, 0, 5).rotateY(-Math.PI / 2).translate(-37, 0.8, q * 9), 0x8a4a28]);
    for (const [x, z, c] of [[29.5, 28, 0xe0744e], [29.5, -28, LIME], [-34.5, 29.5, LIME], [-34.5, -29.5, LIME]]) minaret(k, x, z, 0, 48, 1.55, 1, c);
    // güney bahçesinde türbeler ve şadırvan
    for (const [x, r] of [[-9, 5.0], [4.5, 5.6], [19, 5.2]]) { const z = 38; add(k, 'stone', [C(r + 0.7, r + 1.2, 6.5, x, -2.9, z, 8), LIME2]); add(k, 'soft', [C(r, r, 8.4, x, 4.5, z, 8).rotateY(0), SB], [C(r + 0.4, r + 0.2, 0.5, x, 8.8, z, 8), GOLD]); for (let q = 0; q < 8; q++) { const t = ((q + 0.5) / 8) * 6.2832; win(k, x + Math.sin(t) * r * 0.93, 1.6, z + Math.cos(t) * r * 0.93, t, 0.7, 1.7, { frame: ROSE }); win(k, x + Math.sin(t) * r * 0.93, 5.6, z + Math.cos(t) * r * 0.93, t, 0.6, 1.0, { frame: ROSE, sill: false }); } dome(k, x, 9.0, z, r * 0.94, { n: 12, h: 6, sy: 0.85, fin: 1.0 }); }
    { const x = -24, z = 38; add(k, 'stone', [C(5.6, 6.2, 6.4, x, -2.9, z, 8), LIME2], [C(2.4, 2.6, 1.5, x, 1.0, z, 8), WHITE]); for (let q = 0; q < 8; q++) { const t = (q / 8) * 6.2832; add(k, 'soft', [C(0.24, 0.28, 3.6, x + Math.cos(t) * 4.2, 2.1, z + Math.sin(t) * 4.2, 8), WHITE], [K(0.7, 0.35, 0.7, x + Math.cos(t) * 4.2, 3.9, z + Math.sin(t) * 4.2, 0.04), GOLD]); } add(k, 'iznik', [C(4.6, 4.6, 0.9, x, 4.5, z, 8), 0xffffff]); add(k, 'noise', [C(4.4, 6.8, 0.9, x, 5.4, z, 16), 0x4f7fd0], [C(6.9, 6.9, 0.14, x, 4.95, z, 16), GOLD]); dome(k, x, 5.8, z, 3.6, { n: 14, h: 6, sy: 0.85, fin: 0.9 }); }
    emit(this.b, k, mat4(p.x, 14.0, p.z, -0.1), { plaster: { k: 0.28, floor: 0.55 }, soft: { k: 0.2, floor: 0.65 }, stone: { k: 0.3, floor: 0.55 } });
    for (const [x, z, s, kk] of [[66, -160, 2.8, 0], [80, -146, 2.4, 1], [98, -140, 2.6, 0], [120, -142, 2.9, 0], [138, -150, 2.5, 1], [152, -168, 2.8, 0], [156, -190, 2.4, 2], [156, -202, 2.6, 2], [58, -196, 2.5, 2], [58, -184, 2.3, 2]]) this.tree.push({ x, y: this.hAt(x, z) - 0.3, z, s, k: kk });
  }

  /** meydan: fıskiyeli havuz, lale tarhları, palmiyeler, bayraklar, Haseki Hürrem Hamamı, güvercinler */
  private square() {
    const T = this.T, M = SA_MARKS, F = M.fountain, yF = this.hAt(F.x, F.z) - 0.1;
    { const k: Kit = {}; add(k, 'stone', [C(8.4, 8.7, 0.4, 0, 0.2, 0, 24), LIME2], [new THREE.CylinderGeometry(7.2, 7.5, 1.0, 24, 1, true).translate(0, 0.7, 0), LIME], [new THREE.TorusGeometry(6.95, 0.36, 7, 26).rotateX(Math.PI / 2).translate(0, 1.2, 0), WHITE], [C(1.3, 1.9, 1.7, 0, 1.4, 0, 12), LIME], [C(2.7, 0.9, 0.55, 0, 2.4, 0, 14), WHITE], [C(0.4, 0.5, 1.3, 0, 3.2, 0, 8), LIME2], [C(1.3, 0.4, 0.4, 0, 3.9, 0, 10), WHITE]); for (let q = 0; q < 12; q++) { const t = (q / 12) * 6.2832; add(k, 'iznik', [K(1.3, 0.62, 0.12, 0, 0.72, 7.42, 0.02).rotateY(t), 0xffffff]); } emit(this.b, k, mat4(F.x, yF, F.z)); fountainJets(this.scene, F.x, yF, F.z, this.uTime); }
    for (let i = M.square[0] + 6; i < M.square[1] + 30; i += 9) for (const sd of [-1, 1]) { const k = Math.floor(i / 9) + (sd > 0 ? 1 : 0), d = sd * (this.hw(i) + 6.2), p = this.V(i, d); if (k % 3 === 0) this.tree.push({ x: p.x, y: p.y - 0.15, z: p.z, s: 1.1, k: 5 }); else { this.b.add('noise@300', this.bed(TULIP[k % 6]), this.at(i, d, p.y - 0.1)); if (k % 2) this.b.add('wood@200', this.bench(), this.at(i, sd * (this.hw(i) + 9.4), p.y - 0.07, sd > 0 ? Math.PI : 0)); } }
    for (let i = M.square[0] + 14; i < M.square[1]; i += 26) for (const sd of [-1, 1]) { const p = this.V(i, sd * (this.hw(i) + 3.0)); this.flagList.push({ x: p.x, y: p.y, z: p.z, h: 9.5, w: 3.6 }); }
    { // Haseki Hürrem Hamamı: çift kubbeli, taş tuğla kuşaklı
      const k: Kit = {}, x = 128, z = -50; add(k, 'stone', [K(46, 7.4, 15, 0, 3.3, 0, 0.2), LIME], [K(47.2, 0.55, 16.2, 0, 7.1, 0, 0.1), WHITE], [K(48, 1.2, 17, 0, 0.2, 0, 0.1), WARM]); for (const y of [1.5, 2.9, 4.3, 5.7]) add(k, 'brick', [K(46.2, 0.5, 15.2, 0, y, 0, 0.02), 0xd06a44]); for (const s of [-1, 1]) { dome(k, s * 15, 7.2, 0, 6.3, { drum: 2.6, win: 8, n: 18, h: 7, fin: 1.2, a: 0x7f98b8, b: 0xa2b8d2 }); windows(k, 0, 2.6, s * 7.55, s > 0 ? 0 : Math.PI, 43, 9, 0.62, 1.6, { frame: WHITE }); portico(k, s * 26.2, 0, (s * Math.PI) / 2, 3, 5, 5.6, { depth: 5 }); for (const q of [-1, 1]) dome(k, s * 4.6, 7.3, q * 3.9, 2.7, { n: 10, h: 5, fin: 0.6, drum: 0.7 }); add(k, 'stone', [K(1.3, 4.2, 1.3, s * 2.2, 9, -5.6, 0.08), 0xd8885e], [K(1.7, 0.4, 1.7, s * 2.2, 11.2, -5.6, 0.06), LIME]); } dome(k, 0, 7.3, 0, 3.4, { n: 12, h: 5, fin: 0.7, drum: 1.0 }); emit(this.b, k, mat4(x, this.hAt(x, z) - 0.2, z, -0.06), { stone: { k: 0.3, floor: 0.6 }, brick: { k: 0.2, floor: 0.7 } });
      for (const [tx, tz, s, kk] of [[100, -56, 2.4, 0], [100, -30, 2.2, 1], [112, -30, 2.4, 0], [134, -28, 2.6, 0], [152, -30, 2.3, 1], [158, -58, 2.6, 0], [92, -58, 2.0, 1], [62, -52, 2.0, 1]]) this.tree.push({ x: tx, y: this.hAt(tx, tz) - 0.3, z: tz, s, k: kk }); }
    // yem yiyen güvercinler (yolun dışında)
    const B: { x: number; y: number; z: number; r: number }[] = []; for (const [i, d] of [[M.square[0] + 30, 9], [M.square[0] + 48, -9], [M.west[0] + 26, -9], [M.hippo[0] + 24, -10]] as const) for (let q = 0; q < (this.mobile ? 12 : 18); q++) { const p = this.V(i + this.rnd() * 9 - 4.5, Math.sign(d) * (this.hw(i) + 1.6) + d * (0.35 + this.rnd() * 0.75)); B.push({ x: p.x, y: this.gy(i) - 0.07, z: p.z, r: this.rnd() * 6.28 }); } birds(this.scene, B, this.uTime, this.uPlayer);
    void T;
  }

  /** At Meydanı: Dikilitaş, Yılanlı Sütun, Örme Dikilitaş, Alman Çeşmesi, İbrahim Paşa Sarayı, güneyde Sfendon'un kemerli duvarı */
  private hippodrome() {
    const M = SA_MARKS, sp = M.spina, Y = GROUND_Y - 0.1;
    { // Alman Çeşmesi: yeşil somaki sütunlar, yaldızlı bronz kubbe
      const k: Kit = {}; for (let q = 0; q < 3; q++) add(k, 'stone', [C(6.2 - q * 0.6, 6.4 - q * 0.6, 0.34, 0, 0.17 + q * 0.34, 0, 8), q % 2 ? LIME : LIME2]); for (let q = 0; q < 8; q++) { const t = ((q + 0.5) / 8) * 6.2832, x = Math.cos(t) * 4.1, z = Math.sin(t) * 4.1; add(k, 'noise', [C(0.32, 0.38, 3.7, x, 3.1, z, 10), 0x1f8a64], [K(0.95, 0.4, 0.95, x, 5.0, z, 0.05), GOLD], [K(0.95, 0.35, 0.95, x, 1.2, z, 0.05), WHITE]); const t2 = (q / 8) * 6.2832; add(k, 'soft', [new THREE.TorusGeometry(1.45, 0.24, 6, 10, Math.PI).rotateY(Math.PI / 2 - t2).translate(Math.cos(t2) * 3.85, 5.1, Math.sin(t2) * 3.85), WHITE]); } add(k, 'soft', [new THREE.CylinderGeometry(4.7, 4.6, 0.9, 8, 1, true, Math.PI / 8).translate(0, 6.9, 0), LIME], [C(5.1, 4.8, 0.35, 0, 7.4, 0, 16), GOLD], [C(4.4, 4.4, 0.2, 0, 7.0, 0, 16), 0xffd98a]); add(k, 'iznik', [new THREE.CylinderGeometry(4.75, 4.75, 0.55, 8, 1, true, Math.PI / 8).translate(0, 6.92, 0), 0xffffff]); dome(k, 0, 7.5, 0, 4.5, { n: 16, h: 7, sy: 0.86, a: BRONZE, b: 0x52c4a4, fin: 1.4 }); add(k, 'soft', [C(1.5, 1.8, 1.5, 0, 1.8, 0, 8), WHITE], [C(1.8, 1.6, 0.25, 0, 2.6, 0, 8), GOLD]); emit(this.b, k, mat4(M.german.x, this.hAt(M.german.x, M.german.z) - 0.05, M.german.z)); }
    const cx = sp[1].x, z0 = sp[0].z - 13, z1 = sp[2].z + 13, L = z1 - z0; { // spina: iki kulvarın arasında taş set
      const k: Kit = {}; add(k, 'stone', [K(9.4, 0.5, L + 2, 0, 0.18, 0, 0.08), LIME2], [K(8.2, 0.5, L, 0, 0.5, 0, 0.08), LIME]); for (let z = -L / 2 + 1; z <= L / 2 - 0.9; z += 2.6) for (const s of [-1, 1]) add(k, 'noise', [C(0.09, 0.12, 0.95, s * 3.8, 1.2, z, 6), 0x24506a], [S(0.15, s * 3.8, 1.75, z, 1, 1, 1, 6, 4), GOLD], [K(0.07, 0.07, 2.6, s * 3.8, 1.5, Math.min(L / 2 - 1.3, z + 1.3), 0.01), 0x24506a], [K(0.07, 0.07, 2.6, s * 3.8, 1.05, Math.min(L / 2 - 1.3, z + 1.3), 0.01), 0x24506a]); emit(this.b, k, mat4(cx, Y, (z0 + z1) / 2)); }
    for (const [n, z] of [[0, (sp[0].z + sp[1].z) / 2 - 3], [2, (sp[0].z + sp[1].z) / 2 + 3], [1, (sp[1].z + sp[2].z) / 2 - 3], [3, (sp[1].z + sp[2].z) / 2 + 3], [4, z0 + 3.5], [5, z1 - 3.5]]) this.b.add('noise@300', this.bed(TULIP[n]), mat4(cx, Y + 0.7, z));
    { // Dikilitaş (Theodosius): pembe granit, oyma işaretler
      const k: Kit = {}; add(k, 'stone', [K(6.0, 0.7, 6.0, 0, 0.35, 0, 0.08), LIME2], [K(4.8, 3.4, 4.8, 0, 2.3, 0, 0.12), WHITE], [K(5.3, 0.45, 5.3, 0, 4.1, 0, 0.08), LIME]); for (let s = 0; s < 4; s++) for (let q = 0; q < 9; q++) { const u = -1.9 + (q % 5) * 0.95 + (q > 4 ? 0.47 : 0), y = q > 4 ? 1.35 : 2.75; if (q === 9) continue; add(k, 'stone', [K(0.42, 0.75, 0.22, u, y, 2.42, 0.06).rotateY((s * Math.PI) / 2), LIME2], [S(0.18, u, y + 0.52, 2.46, 1, 1, 0.6, 6, 4).rotateY((s * Math.PI) / 2), LIME2]); } for (const x of [-1, 1]) for (const z of [-1, 1]) add(k, 'noise', [K(0.75, 0.75, 0.75, x * 1.35, 4.65, z * 1.35, 0.08), 0x3f8a6a]); emit(this.b, k, mat4(sp[0].x, Y + 0.6, sp[0].z));
      const g = new THREE.CylinderGeometry(1.12 * Math.SQRT2, 1.72 * Math.SQRT2, 20, 4, 1, true).rotateY(Math.PI / 4), tip = new THREE.ConeGeometry(1.12 * Math.SQRT2, 2.0, 4, 1, true).rotateY(Math.PI / 4).translate(0, 11, 0), m = obeliskMat(); for (const x of [g, tip]) { x.computeVertexNormals(); const q = x.toNonIndexed(); q.computeVertexNormals(); const me = new THREE.Mesh(q, m); if (x === tip) me.material = new THREE.MeshLambertMaterial({ color: 0xffb890 }); me.position.set(sp[0].x, Y + 0.6 + 5.0 + 10, sp[0].z); me.castShadow = me.receiveShadow = true; this.scene.add(me); } }
    { // Yılanlı Sütun: üç yılanın burması
      const k: Kit = {}; add(k, 'stone', [C(2.6, 2.8, 0.4, 0, 0.2, 0, 14), LIME2], [C(1.9, 2.1, 0.4, 0, 0.55, 0, 14), LIME]); for (let s = 0; s < 3; s++) { const P: THREE.Vector3[] = []; for (let q = 0; q <= 64; q++) { const t = q / 64, a = t * 27 + (s / 3) * 6.2832, r = 0.42 - t * 0.12; P.push(new THREE.Vector3(Math.cos(a) * r, 0.7 + t * 8.2, Math.sin(a) * r)); } add(k, 'noise', [new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 84, 0.36, 7, false), [BRONZE, 0x52c4a4, 0x267f66][s]], [S(0.4, P[64].x * 1.2, 8.95, P[64].z * 1.2, 1, 0.6, 1, 7, 5), 0x267f66]); } emit(this.b, k, mat4(sp[1].x, Y + 0.6, sp[1].z)); }
    { // Örme Dikilitaş
      const k: Kit = {}; add(k, 'stone', [K(5.4, 0.7, 5.4, 0, 0.35, 0, 0.08), LIME2], [K(4.2, 2.2, 4.2, 0, 1.75, 0, 0.12), WHITE]); for (let q = 0; q < 17; q++) { const w = 3.1 - q * 0.085; add(k, 'stone', [K(w, 1.34, w, ((q * 7) % 5 - 2) * 0.03, 3.5 + q * 1.3, ((q * 11) % 5 - 2) * 0.03, 0.12, 0.07), [WARM, LIME2, 0xf0c896, 0xd8a878][(q * 5) % 4]]); } add(k, 'stone', [cone(1.3, 1.5, 0, 26.0, 0, 4).rotateY(Math.PI / 4), LIME2]); emit(this.b, k, mat4(sp[2].x, Y + 0.6, sp[2].z), { stone: { ground: 0, k: 0.35, floor: 0.5 } }); }
    // araba yarışı takımlarının bayrakları (Maviler, Yeşiller, Kırmızılar, Beyazlar)
    const [h0, h1] = M.hippo, len = h1 - h0; for (let k = 0; k < 8; k++) { const i = h0 + 10 + k * Math.floor((len - 20) / 8), p = this.V(i, this.hw(i) + 3.0); this.bann.push({ x: p.x, y: p.y, z: p.z, h: 7.6, w: 3.0, c: [0x2f8fe8, 0x2fae5a, 0xe5352b, 0xfff4e4][k % 4] }); }
    { // Sfendon: firketenin dışında, kemerli taş tuğla istinat duvarı
      const seg: Kit = {}, H = 7.2; add(seg, 'brick', [K(7.3, H, 2.6, 0, H / 2, 0, 0.05), 0xd8744c]); for (const y of [1.6, 3.4, 5.2]) add(seg, 'stone', [K(7.34, 0.5, 2.66, 0, y, 0, 0.02), LIME2]); add(seg, 'stone', [K(7.6, 0.6, 3.2, 0, H + 0.1, 0, 0.08), LIME], [K(1.1, H, 3.2, -3.65, H / 2, 0, 0.1), LIME2], [archFace(2.3, 2.7, 0, 0, 1.36, 0, 7), 0x6a3c34]); for (let q = 0; q < 11; q++) { const t = ((q + 0.5) / 11) * Math.PI; add(seg, 'stone', [K(0.78, 0.62, 0.35, 0, 0, 0, 0.04).rotateZ(t - Math.PI / 2).translate(Math.cos(t) * 2.62, 2.7 + Math.sin(t) * 2.62, 1.4), q % 2 ? RED : WHITE]); } for (const s of [-1, 1]) add(seg, 'stone', [K(0.62, 2.7, 0.4, s * 2.62, 1.35, 1.4, 0.05), LIME]);
      const mats = Object.entries(seg).map(([m, p]) => [m, bakeParts(p, { ground: 0, k: 0.35, floor: 0.5 })] as const), ivy = bakeParts([0, 1, 2, 3, 4, 5].map((q) => [new THREE.IcosahedronGeometry(0.75 - (q % 3) * 0.14, 1).translate(-2.6 + q * 0.55, H + 0.35 - (q % 2) * 0.7 - (q === 2 ? 0.9 : 0), 1.35), q % 2 ? 0x3f9a44 : 0x5fb84a] as Part), { k: 0.5, floor: 0.5 }); for (let i = Math.round(h0 + len * 0.36), n = 0; i < h0 + len * 0.66; i += 5.5, n++) { const o = this.at(i, this.hw(i) + 11.8, GROUND_Y - 0.2, Math.PI); for (const [m, g] of mats) this.b.add(m, g, o); if (n % 3 === 1) this.b.add('leaves', ivy, o); } }
    { // İbrahim Paşa Sarayı: kemerli taş zemin kat, cumbalı üst kat
      const k: Kit = {}, OC = 0xf6c480; add(k, 'stone', [K(52, 6.4, 13, 0, 3.2, 0, 0.2), LIME2], [K(53, 0.55, 14.4, 0, 6.6, 0, 0.1), WHITE]); portico(k, 0, 8.2, 0, 10, 5.1, 6.1, { domes: false, depth: 4.0, c: LIME }); for (let q = 0; q < 10; q++) { const x = (q - 4.5) * 5.1; add(k, 'soft', [archFace(1.95, 2.7, x, 0.1, 6.54, 0, 7), 0x4a2f3a], [K(4.3, 0.22, 0.5, x, 2.75, 6.6, 0.03), LIME]); add(k, 'wood', [K(1.25, 2.5, 0.2, x - 0.95, 1.35, 6.62, 0.03), q % 2 ? 0x8a4a28 : 0x1f7a6a], [K(1.6, 0.9, 0.5, x + 0.8, 0.55, 6.75, 0.05), 0xb06a38]); add(k, 'noise', ...[0, 1, 2, 3].map((e) => [S(0.21, x + 0.3 + e * 0.33, 1.12, 6.8, 1, 0.9, 1, 7, 5), [0xff8a1f, 0xe5352b, 0xffd23a, 0x6fbf3a][(q + e) % 4]] as Part)); add(k, 'glass', [K(1.5, 1.2, 0.08, x + 0.85, 2.0, 6.6, 0.02), 0xffc060]); }
      add(k, 'plaster', [K(52, 7.2, 12, 0, 10.4, -0.4, 0.2), OC]); for (const y of [8.4, 12.2]) add(k, 'brick', [K(52.2, 0.42, 12.2, 0, y, -0.4, 0.02), 0xd06a44]);
      for (let q = 0; q < 10; q++) { const x = -23 + q * 5.1; if (q === 4 || q === 5) continue; win(k, x, 8.9, 5.65, 0, 0.95, 2.2, { frame: WHITE, bars: true, p: 0 }); add(k, 'wood', [K(0.7, 2.9, 0.14, x - 1.6, 10.2, 5.75, 0.02), 0x1f8a6a], [K(0.7, 2.9, 0.14, x + 1.6, 10.2, 5.75, 0.02), 0x1f8a6a]); } add(k, 'wood', [K(11, 6.2, 4.4, 0, 10.4, 7.2, 0.12), 0xc8703a], [K(11.8, 0.4, 5.2, 0, 7.2, 7.2, 0.06), 0x8a4a28], [K(11.8, 0.4, 5.2, 0, 13.6, 7.2, 0.06), 0x8a4a28]); for (let q = -2; q <= 2; q++) win(k, q * 2.1, 8.6, 9.42, 0, 0.72, 2.6, { frame: WHITE, bars: true, p: 0.2 }); for (let q = -2; q <= 2; q++) add(k, 'wood', [K(0.3, 0.3, 2.6, q * 2.4, 6.7, 7.2, 0.03).rotateX(0.0), 0x8a4a28]);
      const hip = (x: number, y: number, z: number, l: number, w: number, h: number, c: number) => { const a = l / 2, b = w / 2, r = Math.max(0, a - b), P = [[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b], [-r, h, 0], [r, h, 0]], f = [[0, 4, 5], [0, 5, 1], [1, 5, 2], [2, 5, 4], [2, 4, 3], [3, 4, 0]], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(f.flatMap((t) => t.flatMap((n) => P[n])), 3)); g.computeVertexNormals(); add(k, 'tiles', [g.translate(x, y, z), c]); }; hip(0, 14.0, -0.4, 54.4, 14.6, 4.4, 0xe8623a); hip(0, 13.8, 6.6, 13, 7.6, 3.0, 0xf07a48); add(k, 'wood', [K(54, 0.3, 14.2, 0, 13.95, -0.4, 0.05), 0x8a4a28]); for (const x of [-18, -7, 9, 20]) add(k, 'stone', [K(1.4, 3.4, 1.4, x, 17.2, -2.6, 0.08), 0xe0a080], [K(1.8, 0.4, 1.8, x, 19, -2.6, 0.06), LIME]);
      const i = 166; emit(this.b, k, this.at(i, this.hw(i) + 1.6 + 9 + 1.4 + 10.6, GROUND_Y - 0.2, Math.PI)); this.keepOut.push({ ...this.xz(i, 27), r: 34 }); }
    for (let i = h0 + 6; i < h1; i += 13) { if (i > 205 && i < 292) continue; const p = this.V(i, -(this.hw(i) + 6.8)); if (Math.abs(p.x - cx) < 12) continue; this.tree.push({ x: p.x, y: p.y - 0.2, z: p.z, s: 2.0, k: i % 2 ? 1 : 0 }); }
    for (let i = h0 + 16; i < h1 - 10; i += 26) this.b.add('wood@200', this.bench(), this.at(i, -(this.hw(i) + 5.0), GROUND_Y - 0.07));
  }
  private xz(i: number, d: number) { const p = this.V(i, d); return { x: p.x, z: p.z }; }

  /** Soğukçeşme'nin ahşap konakları, Divanyolu ve Arasta'nın dükkânlı evleri, Firuz Ağa Camii */
  private streets() {
    const T = this.T, M = SA_MARKS, [s0, s1] = M.sogukcesme; let sd = 17; const rn = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    // sol: Ayasofya'nın bahçe duvarı
    for (let i = s0 - 6, n = 0; i < s1 - 2; i += 5.6, n++) { const y = T.y[this.W(i)] - 1.4, d = -(this.hw(i) + 6.0), k: Kit = {}; add(k, 'stone', [K(5.9, 6.4, 1.0, 0, 3.2, 0, 0.06), n % 2 ? LIME2 : WARM]); add(k, 'tiles', [K(6.0, 0.35, 1.9, 0, 6.6, 0, 0.05), 0xe8623a], [K(6.0, 0.35, 0.9, 0, 6.9, 0, 0.05), 0xf07a48]); if (n % 2 === 0) add(k, 'stone', [K(1.0, 7.4, 1.4, -2.9, 3.7, 0.05, 0.08), LIME]); if (n % 5 === 3) { add(k, 'stone', [K(3.4, 4.4, 0.5, 0, 3.4, 0.6, 0.1), WHITE], [K(2.2, 0.7, 1.2, 0, 1.75, 1.0, 0.1), LIME]); add(k, 'iznik', [archFace(1.1, 1.6, 0, 2.3, 0.87, 0.3, 6), 0xffffff]); add(k, 'noise', [K(0.2, 0.2, 0.5, 0, 2.7, 1.05, 0.03), GOLD]); } emit(this.b, k, this.at(i, d, y), { stone: { k: 0.25, floor: 0.6 } }); if (n % 3 === 1) this.b.put('leaves', [0, 1, 2, 3, 4, 5, 6].map((q) => [new THREE.IcosahedronGeometry(0.8 - (q % 3) * 0.13, 1).translate(-2.0 + q * 0.7, 6.9 - (q % 2) * 0.8 - (q === 3 ? 0.8 : 0), 0.55), n % 2 ? [0xb06cf0, 0xd49aff, 0x5fb84a][q % 3] : [0xff6fb8, 0xff94cc, 0x5fb84a][q % 3]] as Part), this.at(i, d, y), { k: 0.4, floor: 0.55 }); }
    // sağ: ahşap evler
    for (let i = s0 + 7, last: THREE.Vector3 | null = null; i < s1 - 3; i++) {
      const W = 6.6 + rn() * 1.4, L = 7.4 + rn() * 1.6, p = this.V(i, this.hw(i) + 1.6 + 3.2 + 1.0 + W / 2); if (last && last.distanceTo(p) < L + 0.5) continue; if (this.near(p.x, p.z, i)) continue;
      this.houses.push({ x: p.x, z: p.z, y: T.y[this.W(i)] - 0.5, ang: this.yaw(i) + Math.PI, L, W, h: 7.2 + Math.floor(rn() * 2) * 3.0, rh: 2.4, roof: rn() < 0.6 ? 1 : 2, wall: PAL[Math.floor(rn() * PAL.length)], roofC: '#d9582f', wood: true, front: true, noShop: true, lod: 0, seed: Math.floor(rn() * 9000) }); last = p;
    }
    const pot = bakeParts([[C(0.42, 0.30, 0.55, 0, 0.28, 0, 9), 0xe0743c], [C(0.47, 0.45, 0.12, 0, 0.55, 0, 9), 0xf29a58], [S(0.42, 0, 0.82, 0, 1, 0.8, 1, 8, 6), 0x3f9a44], ...[0, 1, 2, 3, 4, 5].map((k) => [S(0.13, Math.cos(k * 1.05) * 0.32, 0.95 + (k % 2) * 0.12, Math.sin(k * 1.05) * 0.32, 1, 0.9, 1, 6, 4), [0xff4a6a, 0xff8ac0, 0xffd23a][k % 3]] as Part)], { ground: 0 }); for (let i = s0 + 3; i < s1; i += 7) this.b.add('noise@160', pot, this.at(i, this.hw(i) + 1.6 + 2.6, T.y[this.W(i)] - 0.07, i));
    // sokağın bir yanından öbürüne flamalar
    for (let i = s0 + 10, n = 0; i < s1 - 6; i += 13, n++) { const a = this.V(i, -(this.hw(i) + 5.6), 5.6), b = this.V(i, this.hw(i) + 5.4, 6.4), N = 13, P: Part[] = [], O = a.clone(), pt = (t: number) => a.clone().lerp(b, t).sub(O).setY(a.y + (b.y - a.y) * t - O.y - Math.sin(t * Math.PI) * 1.0); for (let k = 0; k < N; k++) { const A = pt(k / N), B = pt((k + 1) / N), g = new THREE.CylinderGeometry(0.025, 0.025, A.distanceTo(B), 3); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())); const m = A.clone().add(B).multiplyScalar(0.5); P.push([g.translate(m.x, m.y, m.z), 0x4a3a4a]); const t = new THREE.BufferGeometry(), e = B.clone().sub(A).multiplyScalar(0.36), c = m.clone(); c.y -= 0.95; const v = [m.clone().sub(e), m.clone().add(e), c]; t.setAttribute('position', new THREE.Float32BufferAttribute([...v[0].toArray(), ...v[1].toArray(), ...v[2].toArray(), ...v[0].toArray(), ...v[2].toArray(), ...v[1].toArray()], 3)); t.computeVertexNormals(); P.push([t, TULIP[(k + n) % 6]]); } this.b.put('noise', P, new THREE.Matrix4().makeTranslation(O.x, O.y, O.z), { k: 0 }); }
    // dükkânlı evler: Divanyolu (startın batısı), Arasta (doğu kulvarın dışı)
    const W = 9.5, zones: [number, number, number][] = [[2, 116, 7], [M.hippo[1] + 6, 428, 4.6], [434, 456, 7], [486, 540, 7], [this.cut[1] - 8, T.n - 2, 7]], pal = ['#f6d58a', '#f2a65e', '#e8826a', '#f7e6c0', '#8fcfc0', '#8fbfe8', '#f0b8b0', '#ffd45e', '#b8d88a', '#fff0d2', '#c9b0e8'];
    for (const [a, b, pave] of zones) { let last: THREE.Vector3 | null = null, lw = 0; for (let i = a; i < b; i++) { const w = 7 + rn() * 4.5, p = this.V(i, this.hw(i) + 1.6 + pave + 1.7 + W / 2); if (last && last.distanceTo(p) < (lw + w) / 2 + 0.25) continue; if (this.near(p.x, p.z, i) || (a > T.n - 60 && i > T.n - 44 && i < T.n - 22)) { last = null; continue; } if (rn() < 0.07) { last = p; lw = 5; continue; } const n = 1 + Math.floor(rn() * 3); this.houses.push({ x: p.x, z: p.z, y: this.gy(i) - 0.25, ang: this.yaw(i) + Math.PI, L: w, W, h: 3.4 + n * 3.1 + rn() * 0.4, roof: rn() < 0.7 ? 1 : 2, rh: 2.4 + rn(), wall: pal[Math.floor(rn() * pal.length)], front: true, lod: this.mobile ? 1 : 0, wood: rn() < 0.22, seed: Math.floor(rn() * 9000) }); last = p; lw = w; } }
    { // Firuz Ağa Camii: tek kubbeli küçük cami, start düzlüğünün başında
      const k: Kit = {}, a = 12, c = LIME, i = T.n - 33; add(k, 'stone', [K(a, 8, a, 0, 4, 0, 0.2), c], [K(a + 0.8, 0.5, a + 0.8, 0, 8, 0, 0.1), WHITE], [K(a + 0.8, 0.8, a + 0.8, 0, 0.4, 0, 0.1), WARM]); dome(k, 0, 8.2, 0, 5.3, { drum: 1.9, win: 10, n: 16, h: 7, fin: 1.1 }); for (let s = 0; s < 4; s++) { const ry = (s * Math.PI) / 2; windows(k, Math.sin(ry) * a / 2, 1.6, Math.cos(ry) * a / 2, ry, a * 0.8, 3, 0.7, 1.7, { frame: WHITE }, (q) => s === 0 && q === 1); windows(k, Math.sin(ry) * a / 2, 5.2, Math.cos(ry) * a / 2, ry, a * 0.7, 2, 0.6, 1.2, { frame: ROSE }); } portico(k, 0, a / 2 + 2.4, 0, 3, 4.1, 5.2, { depth: 4.6 }); minaret(k, -a / 2 - 1.2, -a / 2 + 1.6, 0, 27, 0.72, 1, c); add(k, 'wood', [archFace(1.1, 2.4, 0, 0.6, a / 2 + 0.05, 0.3, 6), 0x7a4a2c]); emit(this.b, k, this.at(i, this.hw(i) + 1.6 + 7 + 12, GROUND_Y - 0.2, Math.PI)); this.keepOut.push({ ...this.xz(i, 27), r: 15 }); }
    { const k: Kit = {}, i = T.n - 20; add(k, 'stone', [K(2.6, 0.6, 2.6, 0, 0.3, 0, 0.08), LIME2], [K(1.5, 4.4, 1.2, 0, 2.7, 0, 0.18, 0.12), WHITE], [K(1.0, 0.9, 0.9, 0.3, 5.2, 0, 0.2, 0.16), LIME]); emit(this.b, k, this.at(i, -(this.hw(i) + 6.5), GROUND_Y - 0.1)); } // Milyon Taşı
  }
  /** nokta, verilen örnek dışındaki pist parçalarına çok mu yakın */
  private near(x: number, z: number, self: number, pad = 9) { const T = this.T; for (let i = 0; i < T.n; i += 3) { if (Math.abs(i - self) < 26 || Math.abs(i - self) > T.n - 26) continue; const dx = x - T.x[i], dz = z - T.z[i]; if (dx * dx + dz * dz < (T.w[i] / 2 + pad) ** 2) return true; } return false; }

  /** meydan parkı: ulu çınarlar, lale tarhları, banklar */
  private park() {
    const T = this.T, [p0, p1] = SA_MARKS.park;
    for (let i = p0 + 3, n = 0; i < p1 - 2; i += 6, n++) for (const sd of [-1, 1]) {
      const d = sd * (this.hw(i) + 3.9), y = T.y[this.W(i)] - 0.1, c0 = this.V(i, d), room = Math.min(c0.distanceTo(this.V(i - 6, sd * (this.hw(i - 6) + 3.9))), c0.distanceTo(this.V(i + 6, sd * (this.hw(i + 6) + 3.9)))), len = Math.round(Math.max(2.4, Math.min(5, room - 1.2)) / 0.65) * 0.65; // virajın iç yanında tarhlar birbirine girmesin
      this.b.add('noise@300', this.bed(TULIP[(n + (sd > 0 ? 2 : 0)) % 6], len), this.at(i, d, y)); if (n % 5 === 2) this.b.add('wood@200', this.bench(), this.at(i, sd * (this.hw(i) + 6.4), y, sd > 0 ? Math.PI : 0));
    }
    for (let i = p0 - 6; i < p1 + 4; i += 8) for (const sd of [-1, 1]) for (const off of [9.5, 19, 30]) { if (this.rnd() < 0.2) continue; const p = this.V(i + this.rnd() * 4, sd * (this.hw(i) + off + this.rnd() * 3)); if (this.near(p.x, p.z, i, 8.5) || this.blocked(p.x, p.z)) continue; const s = 2.5 + this.rnd() * 1.1; if (this.tree.some((t) => Math.hypot(t.x - p.x, t.z - p.z) < 5.5)) continue; this.tree.push({ x: p.x, y: this.hAt(p.x, p.z) - 0.3, z: p.z, s, k: this.rnd() < 0.14 ? 1 : 0 }); }
  }

  /** Topkapı: Bâb-ı Hümayun, III. Ahmet Çeşmesi, mazgallı surlar, Adalet Kulesi, mutfak bacaları, tırmanışta selviler */
  private topkapi() {
    const T = this.T, M = SA_MARKS, G = M.gate, dx = -13, dz = 40, yG = this.hAt(G.x, G.z) - 0.4, gm = this.face(G.x, yG, G.z, dx, dz);
    { // Bâb-ı Hümayun
      const k: Kit = {}, H = 15; add(k, 'stone', [K(33, 1.4, 10.6, 0, 0.7, 0, 0.12), WARM]); for (const s of [-1, 1]) { add(k, 'soft', [K(10.6, H, 9.6, s * 10.9, H / 2, 0, 0.2), LIME]); add(k, 'stone', [archFace(2.0, 4.2, s * 11.2, 1.8, 4.86, 0.3, 7), shade(LIME2, 0.62)]); for (let q = 0; q < 9; q++) { const t = ((q + 0.5) / 9) * Math.PI; add(k, 'stone', [K(0.85, 0.6, 0.3, 0, 0, 0, 0.04).rotateZ(t - Math.PI / 2).translate(s * 11.2 + Math.cos(t) * 2.35, 6.0 + Math.sin(t) * 2.7, 4.95), q % 2 ? 0x3f6fc0 : WHITE]); } add(k, 'iznik', [K(6.4, 1.3, 0.2, s * 11.2, 11.0, 4.9, 0.03), 0xffffff]); windows(k, s * 11.2, 12.4, 4.85, 0, 6, 2, 0.5, 0.8, { frame: WHITE }); }
      add(k, 'soft', [K(11.6, 4.6, 9.6, 0, H - 2.3, 0, 0.1), LIME], [K(34, 0.8, 10.8, 0, H, 0, 0.12), WHITE]); { const a = 4.6, sh = new THREE.Shape(); sh.moveTo(-5.9, 0); sh.lineTo(-5.9, H); sh.lineTo(5.9, H); sh.lineTo(5.9, 0); sh.lineTo(a, 0); sh.lineTo(a, 5.4); for (let q = 1; q < 14; q++) { const t = (q / 14) * Math.PI, e = Math.cos(t); sh.lineTo(e * a, 5.4 + Math.sin(t) * a * (1 + 0.12 * (1 - Math.abs(e)))); } sh.lineTo(-a, 5.4); sh.lineTo(-a, 0); add(k, 'soft', [new THREE.ExtrudeGeometry(sh, { depth: 1.4, bevelEnabled: false }).translate(0, 0, 3.7), WHITE]); for (let q = 0; q < 15; q++) { const t = ((q + 0.5) / 15) * Math.PI; add(k, 'stone', [K(1.05, 1.0, 0.4, 0, 0, 0, 0.05).rotateZ(t - Math.PI / 2).translate(Math.cos(t) * (a + 0.45), 5.4 + Math.sin(t) * (a * 1.08 + 0.45), 5.15), q % 2 ? RED : WHITE]); } }
      add(k, 'wood', [K(9.2, 10.4, 0.3, 0, 5.2, 1.0, 0.03), 0x3a2430]); for (const s of [-1, 1]) add(k, 'wood', [K(0.35, 8.6, 3.4, s * 4.35, 4.6, 2.4, 0.05), 0x8a4a28], [K(0.45, 0.3, 3.4, s * 4.3, 3, 2.4, 0.03), GOLD], [K(0.45, 0.3, 3.4, s * 4.3, 6.4, 2.4, 0.03), GOLD]); add(k, 'noise', [K(9.0, 2.1, 0.25, 0, 12.4, 5.2, 0.05), 0x146a4c], [K(9.5, 0.22, 0.3, 0, 13.5, 5.2, 0.03), GOLD], [K(9.5, 0.22, 0.3, 0, 11.3, 5.2, 0.03), GOLD]); for (let q = 0; q < 7; q++) add(k, 'noise', [new THREE.TorusGeometry(0.42, 0.1, 5, 10, 4.2).rotateZ(q * 0.9).translate(-3.6 + q * 1.2, 12.4, 5.36), GOLD], [K(0.12, 1.2, 0.08, -3.1 + q * 1.2, 12.5, 5.36, 0.02).rotateZ(0), GOLD]); add(k, 'noise', [C(1.35, 1.35, 0.25, 0, 0, 0, 20).rotateX(Math.PI / 2).translate(0, H + 1.7, 4.9), 0x146a4c], [new THREE.TorusGeometry(1.35, 0.16, 6, 22).translate(0, H + 1.7, 5.0), GOLD], [S(0.6, 0, H + 1.7, 5.05, 1.3, 0.8, 0.3, 9, 6), GOLD]);
      for (let q = -8; q <= 8; q++) if (Math.abs(q) > 0) for (const s of [-1, 1]) add(k, 'soft', [K(1.25, 1.7, 1.0, q * 2.0, H + 1.2, s * 4.7, 0.08), WHITE], [cone(0.85, 0.7, q * 2.0, H + 2.4, s * 4.7, 4), LIME2]); for (const s of [-1, 1]) { add(k, 'soft', [C(1.5, 1.7, 5.2, s * 15.4, H + 2.4, 0, 8), LIME]); add(k, 'noise', [cone(2.1, 4.6, s * 15.4, H + 7.2, 0, 8), LEAD]); finial(k, s * 15.4, H + 9.4, 0, 0.8); }
      emit(this.b, k, gm); for (const s of [-1, 1]) { const v = new THREE.Vector3(s * 7.4, H + 0.6, 0).applyMatrix4(gm); this.flagList.push({ x: v.x, y: v.y, z: v.z, h: 6, w: 3.6 }); }
    }
    { // III. Ahmet Çeşmesi: çinili köşk, geniş saçak, beş kubbecik
      const k: Kit = {}, x = 194, z = -226; for (let q = 0; q < 3; q++) add(k, 'stone', [K(13.4 - q * 1.1, 0.4, 13.4 - q * 1.1, 0, q * 0.36, 0, 0.06), q % 2 ? LIME : LIME2]); add(k, 'soft', [K(8.6, 6.2, 8.6, 0, 4.1, 0, 0.2), 0xfff0d6]); for (const a of [-1, 1]) for (const b of [-1, 1]) { add(k, 'soft', [C(1.95, 1.95, 6.2, a * 4.1, 4.1, b * 4.1, 14), LIME], [C(2.15, 2.15, 0.35, a * 4.1, 1.5, b * 4.1, 14), GOLD]); for (const t of [-0.8, 0, 0.8]) { const ry = Math.atan2(a, b) + t; win(k, a * 4.1 + Math.sin(ry) * 1.9, 2.3, b * 4.1 + Math.cos(ry) * 1.9, ry, 0.5, 1.7, { frame: GOLD, bars: true, glass: 0x1f5a8a }); } }
      for (let s = 0; s < 4; s++) { const ry = (s * Math.PI) / 2, r = (g: THREE.BufferGeometry) => g.rotateY(ry); add(k, 'iznik', [r(archFace(1.35, 2.2, 0, 1.6, 4.38, 0.35, 7)), 0xffffff]); for (let q = 0; q < 9; q++) { const t = ((q + 0.5) / 9) * Math.PI; add(k, 'stone', [r(K(0.6, 0.42, 0.25, 0, 0, 0, 0.03).rotateZ(t - Math.PI / 2).translate(Math.cos(t) * 1.6, 3.8 + Math.sin(t) * 1.95, 4.42)), q % 2 ? RED : WHITE]); } add(k, 'stone', [r(K(2.4, 0.8, 1.0, 0, 1.5, 4.8, 0.1)), WHITE]); add(k, 'noise', [r(K(4.2, 0.75, 0.16, 0, 6.35, 4.4, 0.03)), 0x146a8a], [r(K(4.4, 0.12, 0.2, 0, 6.8, 4.4, 0.02)), GOLD], [r(K(4.4, 0.12, 0.2, 0, 5.9, 4.4, 0.02)), GOLD], [r(K(0.2, 0.2, 0.5, 0, 2.4, 4.7, 0.03)), GOLD]); add(k, 'noise', [r(new THREE.CylinderGeometry(5.4, 11.6, 2.4, 1, 1, true, -Math.PI / 4, Math.PI / 2)).translate(0, 8.6, 0), s % 2 ? LEAD : LEAD2]); }
      add(k, 'iznik', [K(9.4, 0.8, 9.4, 0, 7.2, 0, 0.05), 0xffffff]); add(k, 'wood', [K(16.2, 0.22, 16.2, 0, 7.42, 0, 0.03), 0xc83a2c]); add(k, 'noise', [K(16.6, 0.2, 16.6, 0, 7.5, 0, 0.05), GOLD]); for (const [a, b, r] of [[0, 0, 1.9], [-1, -1, 1.15], [1, -1, 1.15], [-1, 1, 1.15], [1, 1, 1.15]]) dome(k, a * 3.0, 9.6, b * 3.0, r, { n: 10, h: 5, drum: r * 0.6, sy: 1.15, fin: r * 0.45 }); emit(this.b, k, mat4(x, this.hAt(x, z) - 0.1, z, 0.35)); }
    // surlar: kapının iki yanında ve Soğukçeşme'nin ardında
    const wall = (m: THREE.Matrix4, h: number, tower: boolean, n: number) => { const k: Kit = {}; add(k, 'stone', [K(7.4, h, 2.6, 0, h / 2, 0, 0.1), n % 2 ? LIME2 : 0xf4d8a8], [K(7.5, 0.5, 3.1, 0, h, 0, 0.06), LIME]); for (const o of [-2.6, 0, 2.6]) add(k, 'stone', [K(1.35, 1.3, 0.9, o, h + 0.8, 1.0, 0.08), LIME]); for (const y of [3.4, 6.4]) add(k, 'brick', [K(7.45, 0.45, 2.66, 0, y, 0, 0.02), 0xc8683f]); if (tower) { add(k, 'stone', [K(6.2, h + 4.6, 6.2, 0, (h + 4.6) / 2, 1.0, 0.16), LIME2], [K(7.0, 0.6, 7.0, 0, h + 4.6, 1.0, 0.1), LIME]); for (let s = 0; s < 4; s++) for (const o of [-2.4, 0, 2.4]) add(k, 'stone', [K(1.4, 1.4, 0.8, o, h + 5.5, 3.0, 0.08).rotateY((s * Math.PI) / 2).translate(0, 0, 1.0), LIME]); win(k, 0, h - 1.5, 4.12, 0, 0.6, 1.6, { frame: LIME }); } emit(this.b, k, m, { stone: { k: 0.2, floor: 0.6 } }); };
    for (let i = 906, n = 0; i < M.sogukcesme[1] + 8; i += 7, n++) { const d = this.hw(i) + 21.5, p = this.V(i, d); if (this.near(p.x, p.z, i, 6)) continue; const g = Math.min(this.hAt(p.x, p.z), T.y[this.W(i)]) - 1, up = n % 5 === 2; wall(this.at(i, d, g, Math.PI), 11.6, up, n); if (up) this.flagList.push({ x: p.x, y: g + 16.6, z: p.z, h: 5, w: 3.2 }); }
    for (let q = 0; q < 6; q++) { const v = new THREE.Vector3(20.5 + q * 7.3, 0, -1).applyMatrix4(gm); wall(this.face(v.x, Math.min(yG, this.hAt(v.x, v.z)) - 1, v.z, dx, dz), 11.6, q % 4 === 2, q); this.keepOut.push({ x: v.x, z: v.z, r: 9 }); }
    { // Adalet Kulesi ve saray
      const x = G.x - 86, z = G.z - 52, k: Kit = {}; add(k, 'stone', [K(7.6, 24, 7.6, 0, 11, 0, 0.2), LIME2]); for (const y of [6, 12, 18]) add(k, 'stone', [K(7.9, 0.5, 7.9, 0, y, 0, 0.06), LIME]); add(k, 'soft', [K(9.2, 0.8, 9.2, 0, 23.2, 0, 0.1), WHITE], [K(6.2, 9, 6.2, 0, 27.6, 0, 0.15), WHITE], [K(8, 0.7, 8, 0, 32.2, 0, 0.1), LIME2]); for (let s = 0; s < 4; s++) { const ry = (s * Math.PI) / 2; windows(k, Math.sin(ry) * 3.1, 25, Math.cos(ry) * 3.1, ry, 5, 2, 0.75, 3.6, { frame: LIME2, p: 0 }); win(k, Math.sin(ry) * 3.8, 14, Math.cos(ry) * 3.8, ry, 0.7, 1.8, { frame: LIME }); add(k, 'noise', [new THREE.ConeGeometry(5.6, 12.5, 1, 1, true, ry + Math.PI / 4, Math.PI / 2).translate(0, 38.7, 0), s % 2 ? LEAD : LEAD2]); } finial(k, 0, 44.6, 0, 1.4); emit(this.b, k, mat4(x, this.hAt(x, z) - 0.5, z)); this.keepOut.push({ x, z, r: 14 }); const p = new THREE.Vector3(x, 0, z); void p;
      for (let q = 0; q < 6; q++) { const b: Kit = {}, bx = x - 44 + q * 15, bz = z - 20 - (q % 2) * 10; add(b, 'soft', [K(13, 8, 11, 0, 3.6, 0, 0.2), 0xfff0d6], [K(13.8, 0.5, 11.8, 0, 7.6, 0, 0.1), GOLD]); windows(b, 0, 2.4, 5.55, 0, 11, 4, 0.7, 2.2, { frame: ROSE }); dome(b, 0, 7.8, 0, 4.6, { n: 14, h: 6, drum: 1.3, fin: 1 }); emit(this.b, b, mat4(bx, this.hAt(bx, bz) - 0.5, bz)); this.keepOut.push({ x: bx, z: bz, r: 10 }); }
      for (let q = 0; q < 8; q++) { const b: Kit = {}, bx = x + 26 + q * 9.4, bz = z - 6 + q * 1.4; add(b, 'stone', [K(8.6, 9, 9, 0, 4, 0, 0.15), LIME2]); add(b, 'noise', [cone(5.2, 5, 0, 11, 0, 8), LEAD], [C(0.9, 1.3, 5.5, 0, 14.6, 0, 8), WHITE], [cone(1.5, 1.8, 0, 18.2, 0, 8), LEAD2]); emit(this.b, b, mat4(bx, this.hAt(bx, bz) - 0.5, bz)); this.keepOut.push({ x: bx, z: bz, r: 8 }); } }
    const [d0, d1] = M.climb; for (let q = d0 + 4; q < d1 - 14; q += 8) for (const sd of [-1, 1]) { const p = this.V(q, sd * (this.hw(q) + 7.2)); if (this.near(p.x, p.z, q) || Math.hypot(p.x - 194, p.z + 226) < 12) continue; this.tree.push({ x: p.x, y: this.gy(q) - 0.3, z: p.z, s: 1.9 + (q % 3) * 0.15, k: 2 }); }
  }

  private blocked(x: number, z: number) { return this.keepOut.some((k) => (x - k.x) ** 2 + (z - k.z) ** 2 < k.r * k.r); }

  /** çevredeki mahalle: kiremit çatılı renkli evler */
  private town() {
    const n = this.mobile ? 300 : 560, T = this.T, spots: { x: number; z: number }[] = this.houses.map((h) => ({ x: h.x, z: h.z })), n0 = spots.length; let guard = 0;
    while (spots.length - n0 < n && guard++ < n * 40) {
      const x = -520 + this.rnd() * 1040, z = -540 + this.rnd() * 1180, c = this.classify(x, z); if (c.dist > 325 || c.e < 24 || this.blocked(x, z)) continue; const f = T.flags[c.i]; if (f & F_PARK && c.e < 70) continue; if (c.i >= this.cut[0] && c.i < this.cut[1] && Math.abs(c.d) < HALL + SIDE + 7) continue;
      if (this.rnd() < c.e / 500) continue; const L = 8 + this.rnd() * 6, W = 8 + this.rnd() * 5, h = 5.5 + this.rnd() * 6.5; if (spots.some((s) => Math.abs(s.x - x) < 11.5 && Math.abs(s.z - z) < 11.5)) continue; spots.push({ x, z });
      const y = Math.min(this.hAt(x, z), this.hAt(x + 5, z), this.hAt(x - 5, z), this.hAt(x, z + 5), this.hAt(x, z - 5)) - 0.5; this.houses.push({ x, z, y, ang: this.yaw(c.i) + (this.rnd() - 0.5) * 0.3, L, W, h: h + (this.hAt(x, z) - y), roof: spots.length % 4 === 0 ? 2 : 1, wall: ['#f6d58a', '#f2a65e', '#e8826a', '#fff0d2', '#8fcfc0', '#8fbfe8', '#f7a3c0', '#ffd45e', '#ffffff', '#f0d9b8'][Math.floor(this.rnd() * 10)], lod: c.e < 60 && !this.mobile ? 1 : 3, noShop: true });
    }
  }

  private trees() {
    const n = this.mobile ? 200 : 420, T = this.T; let guard = 0, made = 0;
    while (made < n && guard++ < n * 40) {
      const x = -520 + this.rnd() * 1040, z = -540 + this.rnd() * 1180, c = this.classify(x, z), s = 0.8 + this.rnd() * 0.7, k = Math.floor(this.rnd() * 10); if (c.dist > 335 || c.e < 14 || this.blocked(x, z)) continue; if (c.i >= this.cut[0] && c.i < this.cut[1] && Math.abs(c.d) < HALL + SIDE + 2) continue; const [s0, s1] = SA_MARKS.sogukcesme; if (c.i > s0 - 20 && c.i < s1 && c.e < 24) continue;
      if (this.houses.some((h) => Math.abs(h.x - x) < 7.5 && Math.abs(h.z - z) < 7.5) || this.tree.some((t) => Math.hypot(t.x - x, t.z - z) < 5)) continue; made++; this.tree.push({ x, y: this.hAt(x, z) - 0.3, z, s: s * 2.1, k: k < 3 ? 2 : k < 6 ? 0 : k < 7 ? 4 : k < 8 ? 3 : 1 });
    }
    void T;
  }

  /** semt tabelaları */
  private signs() {
    const put = (text: string, i: number, sd: number, w: number, bg: string, fg = '#fff3d6') => { const d = sd * (this.hw(i) + 1.6 + w / 2 + 0.6), h = w * 0.19, s = signBoard(this.tex, text, w, h, bg, fg, true), y = 3.4 + h / 2, p = this.V(i, d, y); s.position.copy(p); s.rotation.y = -this.yaw(i) - Math.PI / 2; this.scene.add(s); for (const u of [-1, 1]) { const q = this.V(i, d + u * (w / 2 - 0.4)); this.b.put('wood', [[K(0.3, 3.4 + h + 0.3, 0.3, 0, (3.4 + h) / 2, 0, 0.05, 0.02), 0xb06a38], [K(0.5, 0.4, 0.5, 0, 0.1, 0, 0.05), LIME2]], mat4(q.x, q.y, q.z, this.yaw(i)), { ground: 0 }); } };
    const M = SA_MARKS; put('AT MEYDANI', M.hippo[0] - 8, 1, 7.6, '#1f62b8'); put('SULTANAHMET', 440, 1, 8, '#1f62b8'); put('AYASOFYA', M.square[0] - 2, -1, 7.6, '#8a1a3a'); put('TOPKAPI SARAYI', M.climb[0] + 70, 1, 8.4, '#146a4c'); void crownGate;
  }
}
