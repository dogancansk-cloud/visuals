// Kapalıçarşı: boyalı çarşı sokakları. Yerleşim (açıklıklar, dükkân sırası, ara sokaklar, salonlar, han) pistle birlikte sabittir.
// 5 m'lik açıklıklar: taş ayak, kırmızı-krem kemer, kalem işi tonoz, tepe penceresi; her açıklıkta ahşap dükkân, tabela, tente, mozaik fener.
import * as THREE from 'three';
import { TX, own } from '../look';
import { Geo, bakeParts, lanternGeo, signBoard, type Track, type Textures } from '../track';
import { cullPath, trackCull } from '../cells';
import { Batch, C, K, S, archFace, archShape, blend, cone, critterCrowd, kitMat, plantTrees, seaPlane, shade, skyDome, slab, treeSet, type CritterSpot, type Part, type TreeSpot } from '../world/kit';
import { F_HALL, F_GATE, F_HAN } from './kcpath';
import { F_BRIDGE } from '../trackpath';

const BAY = 5;        // kemer aralığı (m)
const FAC_H = 4.6;    // cephe (kemer üzengisi) yüksekliği
const SHOP_D = 2.4;   // bariyer dışından cepheye
const ALLEY_D = 16;   // ara sokak derinliği
const SEG = 40;       // çizim dilimi (pist metresi)
const REACH = 235;    // bu kadar metre ötedeki dilim çizilir (en uzun düz sokak 228 m)

/** sıra, kc_goods (4 x 3) ve kc_sign (2 x 6) dokularının sırasıyla aynıdır */
const SHOPS = [
  { bg: 0xa3261f, goods: 'carpet' }, { bg: 0x1c4a92, goods: 'gold' }, { bg: 0x1f6a4a, goods: 'lamp' }, { bg: 0xb85a14, goods: 'spice' },
  { bg: 0x17407e, goods: 'plate' }, { bg: 0xc0326a, goods: 'candy' }, { bg: 0x52388a, goods: 'cloth' }, { bg: 0x6a4a2a, goods: 'gold' },
  { bg: 0x8a3a14, goods: 'copper' }, { bg: 0x43291a, goods: 'cloth' }, { bg: 0x1a6a6a, goods: 'gold' }, { bg: 0xd05a1c, goods: 'tea' },
] as const;
type Goods = (typeof SHOPS)[number]['goods'];
interface Bay { i0: number; i1: number; side: number; kind: 'shop' | 'alley'; shop: number }

const GOLD = 0xffc02a, CREAM = 0xfff0d2, RED = 0xc8412e, WOOD = 0xa8602f, DARK = 0x6e361d, TURQ = 0x19a7a4, STONE = 0xf6dcb4, ROSE = 0xe6ae92;
const LAMPC = [0xff5a4a, 0x46a8ff, 0xffc832, 0x4fe08a, 0xc878ff, 0xff9436];
type V3 = readonly [number, number, number];

/** dokulu dörtgenleri çizim dilimine göre toplar */
class Quads {
  private m = new Map<number, Geo>();
  constructor(private mat: THREE.Material) {}
  at(i: number) { const k = Math.floor(i / SEG); let g = this.m.get(k); if (!g) this.m.set(k, (g = new Geo())); return g; }
  flush(scene: THREE.Scene, len: number, reach = REACH, order = 0) { for (const [k, g] of this.m) { const me = new THREE.Mesh(g.build(), this.mat); me.receiveShadow = true; me.renderOrder = order; scene.add(me); trackCull(me, { s0: k * SEG, s1: (k + 1) * SEG, len, reach }, 420); } this.m.clear(); }
}

export class Bazaar {
  skyMats: THREE.ShaderMaterial[] = [];
  readonly uTime = { value: 0 };
  readonly uPlayer = { value: new THREE.Vector3(1e5, 0, 1e5) };
  private T: Track['T'];
  private rnd: () => number;
  private batch = new Batch(60, 420);
  private water: THREE.ShaderMaterial | null = null;
  private lamT = (n: string, e = 0x000000, side: THREE.Side = THREE.FrontSide) => new THREE.MeshLambertMaterial({ map: TX[n], emissive: e, side });
  private qGoods: Quads; private qSign: Quads; private qRug: Quads; private qFloor: Quads; private qArch: Quads;
  private shaftP: { i: number; p: number[]; c: number[] }[] = [];
  constructor(private scene: THREE.Scene, private track: Track, private tex: Textures, private mobile: boolean) {
    this.T = track.T; cullPath(this.T.x, this.T.z, this.T.n, track.L);
    let seed = 17; this.rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    this.scene.background = new THREE.Color(0x4a2c26);
    const goods = this.lamT('kc_goods'); goods.emissiveMap = TX.kc_goods; goods.emissive.setHex(0x6a5a48);
    const sign = this.lamT('kc_sign'); sign.emissiveMap = TX.kc_sign; sign.emissive.setHex(0x3a342c);
    this.qGoods = new Quads(goods); this.qSign = new Quads(sign); this.qRug = new Quads(this.lamT('kc_rug', 0, THREE.DoubleSide)); this.qFloor = new Quads(own('pave', 0.24, 0xf2d4bc)); this.qArch = new Quads(this.lamT('curb'));
    const bays = this.planBays();
    this.streetFloor(); this.facades(bays); this.vault(); this.alleys(bays); this.halls(); this.han(); this.gates(); this.streetLanterns();
    const L = track.L; for (const q of [this.qGoods, this.qSign, this.qRug, this.qFloor, this.qArch]) q.flush(scene, L);
    this.batch.flush(scene, { cast: () => !mobile, track: { len: L, reach: REACH } }); this.shafts();
    this.shoppers();
  }
  hAt(x: number, z: number) {
    const T = this.T; let bi = 0, bd = 1e18;
    for (let i = 0; i < T.n; i += 3) { const d = (x - T.x[i]) ** 2 + (z - T.z[i]) ** 2; if (d < bd) { bd = d; bi = i; } }
    return T.y[bi];
  }
  update(a: number, b?: number) { const t = b ?? a; this.uTime.value = t; if (this.water) this.water.uniforms.t.value = t; for (const m of this.skyMats) m.uniforms.t.value = t; }

  // ---------- yardımcılar ----------
  private W(i: number) { return ((Math.round(i) % this.T.n) + this.T.n) % this.T.n; }
  private P(i: number, d: number, dy = 0): V3 { const T = this.T, k = this.W(i); return [T.x[k] - T.tz[k] * d, T.y[k] + dy, T.z[k] + T.tx[k] * d]; }
  private V(i: number, d: number, dy = 0) { const p = this.P(i, d, dy); return new THREE.Vector3(p[0], p[1], p[2]); }
  private half(i: number) { return this.T.w[this.W(i)] / 2 + 1.7; }
  private street(i: number) { return !(this.T.flags[this.W(i)] & (F_HALL | F_GATE | F_HAN)); }
  /** salon duvarının içinde kalan son metreler çizilmez */
  private inHall(i: number) { for (let k = -4; k <= 4; k++) if (this.T.flags[this.W(i + k)] & F_HALL) return true; return false; }
  private yaw(i: number) { const k = this.W(i); return Math.atan2(this.T.tz[k], this.T.tx[k]); }
  private key(i: number) { return `s${Math.floor(i / SEG)}`; }
  /** parçayı i dilimine ekle */
  private add(mat: string, g: THREE.BufferGeometry, m: THREE.Matrix4, i: number) { const k = Math.floor(i / SEG); this.batch.add(mat, g, m, this.key(i), k * SEG, (k + 1) * SEG); }
  /** yerel çatı: X cephe boyunca, Y yukarı, Z dışa (pistten uzağa) */
  private frame(o: THREE.Vector3, z: THREE.Vector3) { const up = new THREE.Vector3(0, 1, 0), x = up.clone().cross(z).normalize(); return new THREE.Matrix4().makeBasis(x, up, z).setPosition(o); }
  private quadM(g: Geo, m: THREE.Matrix4, x0: number, x1: number, y0: number, y1: number, z: number, u0: number, u1: number, v0: number, v1: number, tilt = 0) {
    const t = (x: number, y: number, zz: number) => { const v = new THREE.Vector3(x, y, zz).applyMatrix4(m); return [v.x, v.y, v.z] as const; }; // yüzü -Z'ye (piste) bakar; +X soldadır
    g.quad(t(x0, y0, z + tilt), t(x1, y0, z + tilt), t(x1, y1, z), t(x0, y1, z), [u1, v0], [u0, v0], [u0, v1], [u1, v1]);
  }

  /** sokak boyunca 5 m'lik açıklıklar; her 6–8 açıklıkta bir ara sokak */
  private planBays(): Bay[] {
    const T = this.T, bays: Bay[] = [];
    for (const side of [-1, 1]) {
      let i = 0, sinceAlley = side > 0 ? 3 : 0;
      while (i < T.n) {
        if (!this.street(i)) { i++; continue; }
        let j = i; while (j < i + BAY && j < T.n && this.street(j)) j++;
        if (j - i < BAY) { i = j; continue; }
        sinceAlley++;
        const alley = sinceAlley > 6 && this.rnd() < 0.45;
        if (alley) sinceAlley = 0;
        bays.push({ i0: i, i1: j, side, kind: alley ? 'alley' : 'shop', shop: Math.floor(this.rnd() * SHOPS.length) });
        i = j;
      }
    }
    return bays;
  }

  /** bariyerle cephe arasındaki taş şerit; kapalı geçitlerde iç duvar ve tonoz */
  private streetFloor() {
    const T = this.T;
    for (let i = 0; i < T.n; i++) {
      const j = (i + 1) % T.n, f = T.flags[i] | T.flags[j];
      if (f & (F_HALL | F_HAN | F_BRIDGE)) continue;
      const a = this.half(i) - 0.2, b = this.half(j) - 0.2, ea = a + SHOP_D + 1.2, eb = b + SHOP_D + 1.2, g = this.qFloor.at(i), u = [0, 0];
      g.quad(this.P(i, -ea, -0.02), this.P(j, -eb, -0.02), this.P(j, -b, -0.02), this.P(i, -a, -0.02), u, u, u, u);
      g.quad(this.P(i, a, -0.02), this.P(j, b, -0.02), this.P(j, eb, -0.02), this.P(i, ea, -0.02), u, u, u, u);
    }
  }

  // ---------- dükkân ----------
  private cache = new Map<string, Record<string, THREE.BufferGeometry>>();
  /** ahşap dükkân: söveler, tezgâh, tabela çerçevesi, tente, üst duvar (w: açıklık genişliği) */
  private shopGeo(k: number, w0: number) {
    const w = Math.round(w0 * 4) / 4, id = `${k}|${w}`; let r = this.cache.get(id); if (r) return r;
    const bg = SHOPS[k].bg, a = w / 2, wood: Part[] = [], pl: Part[] = [], soft: Part[] = [], trim = blend(bg, 0xffffff, 0.10), deep = shade(bg, 0.62), lite = blend(bg, CREAM, 0.82);
    for (const s of [-1, 1]) { wood.push([K(0.34, 3.2, 0.62, s * (a - 0.42), 1.66, 0.10, 0.06, 0.012), trim], [K(0.44, 0.22, 0.72, s * (a - 0.42), 3.18, 0.08, 0.03), GOLD], [K(0.46, 0.34, 0.74, s * (a - 0.42), 0.17, 0.08, 0.03), deep]); }
    wood.push([K(w - 1.0, 0.66, 0.62, 0, 0.45, 0.06, 0.05, 0.01), WOOD], [K(w - 0.86, 0.11, 0.86, 0, 0.84, 0.0, 0.035, 0.01), 0xe0a35c], [K(w - 0.9, 0.14, 0.7, 0, 0.09, 0.03, 0.03), DARK]);
    const n = Math.max(2, Math.round((w - 1.2) / 1.25)), pw = (w - 1.2) / n; for (let q = 0; q < n; q++) { const x = -(w - 1.2) / 2 + (q + 0.5) * pw; wood.push([K(pw - 0.16, 0.44, 0.06, x, 0.46, -0.27, 0.02), q % 2 ? trim : lite], [K(0.2, 0.2, 0.07, x, 0.46, -0.30, 0.02).rotateZ(0), GOLD]); }
    wood.push([K(w - 0.36, 0.24, 0.70, 0, 3.40, 0.02, 0.05, 0.012), DARK], [K(w - 0.42, 0.94, 0.16, 0, 4.00, -0.20, 0.04, 0.015), DARK]); for (const x of [-1, 1]) for (const y of [-1, 1]) wood.push([K(0.24, 0.24, 0.22, x * (a - 0.32), 4.00 + y * 0.38, -0.21, 0.03), GOLD]);
    pl.push([K(w, 1.24, 0.24, 0, 4.0, 0.16, 0.02), CREAM], [K(w + 0.02, 0.16, 0.56, 0, 4.56, 0.0, 0.04), STONE]);
    // çizgili tente, yuvarlak dilimli
    const st = Math.max(6, Math.round((w - 0.9) / 0.5)), sw = (w - 0.9) / st, A: number[] = [], B: number[] = [];
    for (let q = 0; q < st; q++) {
      const x0 = -(w - 0.9) / 2 + q * sw, x1 = x0 + sw, xm = (x0 + x1) / 2, O = q % 2 ? A : B, y0 = 3.26, z0 = -0.10, y1 = 2.94, z1 = -0.98, tri = (...p: number[]) => O.push(...p), dn: [number, number][] = [[x0, y1], [x0 + sw * 0.1, y1 - 0.20], [xm, y1 - 0.31], [x1 - sw * 0.1, y1 - 0.20], [x1, y1]];
      tri(x0, y0, z0, x1, y0, z0, x1, y1, z1, x0, y0, z0, x1, y1, z1, x0, y1, z1); tri(x0, y0 - 0.02, z0, x1, y1 - 0.02, z1, x1, y0 - 0.02, z0, x0, y0 - 0.02, z0, x0, y1 - 0.02, z1, x1, y1 - 0.02, z1);
      for (let e = 1; e < 4; e++) { tri(dn[0][0], dn[0][1], z1, dn[e + 1][0], dn[e + 1][1], z1, dn[e][0], dn[e][1], z1); tri(dn[0][0], dn[0][1], z1 + 0.02, dn[e][0], dn[e][1], z1 + 0.02, dn[e + 1][0], dn[e + 1][1], z1 + 0.02); }
    }
    for (const [O, c] of [[A, CREAM], [B, blend(bg, 0xffffff, 0.12)]] as const) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(O, 3)); g.computeVertexNormals(); const N = g.attributes.normal; for (let i = 0; i < N.count; i++) if (N.getY(i) < 0 && O[i * 3 + 1] > 3.0) { /* üst yüz yukarı baksın */ } soft.push([g, c]); }
    r = { wood: bakeParts(wood, { ground: 0, k: 0.45, floor: 0.4 }), plaster: bakeParts(pl, { k: 0.3 }), noise: bakeParts(soft, { k: 0.2, floor: 0.6 }) }; this.cache.set(id, r); return r;
  }
  /** near: ara sokak ve salon içi; yalnız yakındayken çizilir */
  private shop(k: number, w: number, m: THREE.Matrix4, i: number, near = '') {
    const g = this.shopGeo(k, w), sx = w / (Math.round(w * 4) / 4), ms = m.clone().scale(new THREE.Vector3(sx, 1, 1)); for (const [mat, geo] of Object.entries(g)) this.add(mat + near, geo, ms, i);
    const c = k % 4, r = Math.floor(k / 4); this.quadM(this.qGoods.at(i), m, -w / 2 + 0.5, w / 2 - 0.5, 0.86, 3.30, 0.40, c / 4 + 0.003, (c + 1) / 4 - 0.003, 1 - (r + 1) / 3 + 0.004, 1 - r / 3 - 0.004);
    const c2 = k % 2, r2 = Math.floor(k / 2), sw = Math.min(w - 0.7, 5.2) / 2; this.quadM(this.qSign.at(i), m, -sw, sw, 3.62, 4.38, -0.29, c2 / 2 + 0.002, (c2 + 1) / 2 - 0.002, 1 - (r2 + 1) / 6 + 0.003, 1 - r2 / 6 - 0.003, -0.05);
  }
  private pier: THREE.BufferGeometry | null = null;
  private pierGeo() {
    if (!this.pier) { const p: Part[] = [[K(1.05, 0.5, 1.05, 0, 0.25, 0, 0.09, 0.02), 0xcfa884]]; for (let k = 0; k < 5; k++) p.push([K(0.74 - (k % 2) * 0.03, 0.655, 0.74 - (k % 2) * 0.03, 0, 0.83 + k * 0.655, 0, 0.06, 0.015), k % 2 ? ROSE : STONE]); p.push([K(0.92, 0.2, 0.92, 0, 3.88, 0, 0.05), GOLD], [K(1.02, 0.26, 1.02, 0, 4.10, 0, 0.06), TURQ], [K(1.16, 0.40, 1.16, 0, 4.42, 0, 0.08, 0.01), CREAM]); this.pier = bakeParts(p, { ground: 0, k: 0.5 }); }
    return this.pier;
  }
  private lamps = new Map<number, { glass: THREE.BufferGeometry; brass: THREE.BufferGeometry }>();
  /** mozaik kandil: renkli camdan yüzler, pirinç başlık ve zincir */
  private lampGeo(c: number) {
    let l = this.lamps.get(c); if (l) return l;
    const g = new THREE.SphereGeometry(0.27, 8, 6).toNonIndexed(), n = g.attributes.position.count, a = new Float32Array(n * 3), A = new THREE.Color(c), B = new THREE.Color(c).lerp(new THREE.Color(0xfff6c8), 0.72), D = new THREE.Color(c).multiplyScalar(0.55), q = new THREE.Color(); g.scale(1, 1.2, 1); g.deleteAttribute('uv'); g.computeVertexNormals();
    for (let f = 0; f < n / 6; f++) { q.copy([B, A, D, A][(f + Math.floor(f / 8) * 2) % 4]); for (let k = 0; k < 6; k++) if (f * 6 + k < n) a.set([q.r, q.g, q.b], (f * 6 + k) * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    l = { glass: g, brass: bakeParts([[C(0.13, 0.19, 0.12, 0, 0.34, 0, 8), 0xe8a82a], [C(0.03, 0.09, 0.12, 0, 0.45, 0, 6), 0xe8a82a], [C(0.012, 0.012, 0.7, 0, 0.84, 0, 3), 0xb07a2a], [cone(0.07, 0.18, 0, 0, 0, 6).rotateX(Math.PI).translate(0, -0.39, 0), 0xe8a82a]], { k: 0.3 }) }; this.lamps.set(c, l); return l;
  }
  private lamp(p: THREE.Vector3 | V3, c: number, i: number, s = 1, near = '') { const v = Array.isArray(p) ? p as unknown as V3 : [(p as THREE.Vector3).x, (p as THREE.Vector3).y, (p as THREE.Vector3).z] as const, m = new THREE.Matrix4().makeScale(s, s, s).setPosition(v[0], v[1], v[2]), l = this.lampGeo(c); this.add('lamp' + near, l.glass, m, i); this.add(near ? 'noise' + near : 'noise@110', l.brass, m, i); }

  /** dükkân cepheleri */
  private facades(bays: Bay[]) {
    for (const b of bays) {
      const { i0, i1, side } = b, d0 = side * (this.half(i0) + SHOP_D), d1 = side * (this.half(i1) + SHOP_D), hid = this.inHall(i0 + 2);
      if (!hid || !this.inHall(i0)) this.add('stone', this.pierGeo(), new THREE.Matrix4().makeRotationY(-this.yaw(i0)).setPosition(this.V(i0, d0 - side * 0.2, 0)), i0);
      if (!this.street(i1) && !this.inHall(i1)) this.add('stone', this.pierGeo(), new THREE.Matrix4().makeRotationY(-this.yaw(i1)).setPosition(this.V(i1, d1 - side * 0.2, 0)), i0);
      if (b.kind === 'alley') continue;
      const A = this.V(i0, d0), B = this.V(i1, d1), w = Math.hypot(A.x - B.x, A.z - B.z), z = new THREE.Vector3(-(B.z - A.z), 0, B.x - A.x).normalize().multiplyScalar(side), m = this.frame(A.clone().add(B).multiplyScalar(0.5), z), sh = SHOPS[b.shop];
      const rk = sh.goods === 'carpet' || sh.goods === 'cloth' ? [Math.floor(this.rnd() * 6), Math.floor(this.rnd() * 6)] : null;
      if (hid) continue;
      this.shop(b.shop, w, m, i0);
      const at = (x: number, y: number, zz: number) => new THREE.Vector3(x, y, zz).applyMatrix4(m);
      for (const t of [0.3, 0.7]) this.lamp(at((t - 0.5) * w, 2.38, -0.62), LAMPC[(i0 + Math.round(t * 10) + b.shop) % LAMPC.length], i0);
      if (sh.goods === 'lamp') for (let k = 0; k < 7; k++) this.lamp(at(((k + 0.5) / 7 - 0.5) * (w - 0.8), 1.95 + (k % 3) * 0.36, -(0.75 + (k % 2) * 0.38)), LAMPC[(k + i0) % LAMPC.length], i0, 0.85 + (k % 3) * 0.15);
      if (rk) { const wid = sh.goods === 'carpet' ? 1.25 : 0.85; [-1, 1].forEach((s, q) => { const k = rk[q], c = k % 3, r = Math.floor(k / 3), x = s * (w / 2 - 0.42 - wid / 2); this.quadM(this.qRug.at(i0), m, x - wid / 2, x + wid / 2, 0.5, 3.0, -0.44, c / 3 + 0.004, (c + 1) / 3 - 0.004, 1 - (r + 1) / 2 + 0.002, 1 - r / 2 - 0.002, -0.10); }); }
      const mg = m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, -0.80)); this.add('noise@110', this.goodsGeo(sh.goods, (i0 + b.shop) % 6), mg, i0);
    }
  }

  /** dükkân önünde üç boyutlu mallar: halı ruloları, altın vitrini, baharat tepeleri, lokum, kumaş topları, bakır kazanlar, semaver (-Z piste bakar) */
  private goodsGeo(g: Goods, k: number) {
    const id = `m|${g}|${k}`, hit = this.cache.get(id); if (hit) return hit.g;
    const P: Part[] = [], t = -1, pick = <T,>(a: T[], n: number) => a[((n % a.length) + a.length) % a.length];
    const CARPET = [0xd8362c, 0x2c62d0, 0xf0a42c, 0x9a3288, 0x1faa74, 0xf0603c], BRIGHT = [0xff3b4e, 0xffc21a, 0x1e9bff, 0x2fc46b, 0xb06bff, 0xff7ab0, 0xff8a1f, 0x23c7c0];
    const lying = (r: number, L: number, x: number, y: number, z: number, c: number) => { P.push([new THREE.CylinderGeometry(r, r, L, 9).rotateZ(Math.PI / 2).translate(x, y, z), c]); for (const s of [-1, 1]) P.push([new THREE.CylinderGeometry(r * 0.72, r * 0.72, 0.03, 8).rotateZ(Math.PI / 2).translate(x + s * (L / 2 + 0.01), y, z), 0xfff0d0], [new THREE.CylinderGeometry(r * 0.36, r * 0.36, 0.05, 6).rotateZ(Math.PI / 2).translate(x + s * (L / 2 + 0.012), y, z), c]); };
    if (g === 'carpet') {
      for (let n = 0; n < 6; n++) { const row = n < 3 ? 0 : n < 5 ? 1 : 2, col = n < 3 ? n : n < 5 ? n - 3 : 0; lying(0.2, 1.7, -0.95, 0.2 + row * 0.35, (col - (2 - row) / 2) * 0.4 + t * 0.1, pick(CARPET, k + n)); }
      for (let n = 0; n < 4; n++) P.push([C(0.16, 0.16, 1.9, 0.75 + n * 0.36, 0.95, -t * 0.25 + (n % 2) * 0.12, 9), pick(CARPET, k + n + 2)], [C(0.17, 0.17, 0.10, 0.75 + n * 0.36, 1.86, -t * 0.25 + (n % 2) * 0.12, 9), 0xfff0d0], [C(0.17, 0.17, 0.08, 0.75 + n * 0.36, 1.2, -t * 0.25 + (n % 2) * 0.12, 9), GOLD]);
    } else if (g === 'gold') {
      P.push([K(3.4, 0.85, 0.62, 0, 0.42, 0, 0.06, 0.01), 0x7a3a22], [K(3.3, 0.34, 0.56, 0, 1.02, 0, 0.03), 0xbfeaff], [K(3.46, 0.07, 0.68, 0, 1.2, 0, 0.02), 0xffd84a], [K(3.46, 0.07, 0.68, 0, 0.86, 0, 0.02), 0xffd84a]); for (let n = 0; n < 4; n++) P.push([K(0.66, 0.5, 0.05, -1.2 + n * 0.8, 0.42, t * 0.31, 0.02), n % 2 ? 0x1f62c8 : 0xc0326a]);
      for (let n = 0; n < 9; n++) { const x = -1.4 + n * 0.35; if (n % 3 === 1) P.push([new THREE.TorusGeometry(0.1, 0.035, 6, 10).rotateX(1.1).translate(x, 1.28, t * 0.1), 0xffd21a]); else P.push([S(0.085, x, 1.27, t * 0.08, 1, 0.8, 1, 7, 5), n % 3 ? 0xffd21a : pick([0xff3b4e, 0x23c7c0, 0xb06bff], n + k)]); }
      for (const x of [-1.2, 1.2]) P.push([cone(0.22, 0.6, x, 1.52, -t * 0.08, 9), 0x7a1f4a], [new THREE.TorusGeometry(0.15, 0.035, 6, 12).rotateX(1.2).translate(x, 1.5, 0), 0xffd21a], [S(0.06, x, 1.38, t * 0.13, 1, 1, 1, 6, 5), 0xff3b4e]);
    } else if (g === 'spice') {
      const SP = [0xf0481c, 0xffc21c, 0x9a5420, 0xe8d01c, 0xc8341c, 0x5cb030, 0xf48a1c];
      P.push([K(3.5, 0.55, 0.8, 0, 0.3, 0, 0.05, 0.01), WOOD], [K(3.62, 0.1, 0.92, 0, 0.6, 0, 0.03), 0xd89a58]);
      for (let n = 0; n < 7; n++) { const x = -1.5 + n * 0.5, c = pick(SP, n + k); P.push([C(0.26, 0.21, 0.2, x, 0.74, 0, 10), 0xf0dcb0], [C(0.27, 0.27, 0.05, x, 0.84, 0, 10), 0xfff2d8], [cone(0.245, 0.42, x, 1.06, 0, 10), c]); }
      for (let n = 0; n < 8; n++) for (const s of [-1, 1]) P.push([S(0.075, s * (1.7 - (n % 2) * 0.1), 2.6 - n * 0.15, -t * 0.4, 1, 1.5, 1, 6, 4), s > 0 && n % 2 ? 0xffd21a : 0xe0281c]);
      for (const x of [-1.45, 0.1, 1.45]) P.push([C(0.30, 0.34, 0.5, x, 0.25, t * 0.68, 10), 0xdcb484], [C(0.33, 0.30, 0.09, x, 0.5, t * 0.68, 10), 0xf6e0b4], [S(0.27, x, 0.5, t * 0.68, 1, 0.62, 1, 9, 6), pick(SP, Math.round(x * 3) + k + 9)]);
    } else if (g === 'candy') {
      for (let r = 0; r < 3; r++) {
        P.push([K(3.2, 0.09, 0.5, 0, 0.5 + r * 0.42, -t * r * 0.22, 0.03), 0xfff6ea]); for (const x of [-1.5, 1.5]) P.push([K(0.1, 0.5 + r * 0.42, 0.1, x, (0.5 + r * 0.42) / 2, -t * r * 0.22, 0.02), 0xe8b03a]);
        for (let n = 0; n < 9; n++) P.push([K(0.25, 0.17 + ((n + r) % 3) * 0.06, 0.27, -1.36 + n * 0.34, 0.63 + r * 0.42, -t * r * 0.22, 0.05, 0.01), pick([0xff8fb1, 0xffe14a, 0x8fe6c0, 0xffffff, 0xff5a7a, 0xb8f06a, 0xc79bff], n * 2 + r + k)]);
      }
    } else if (g === 'cloth') {
      P.push([K(2.2, 0.5, 0.7, -0.6, 0.25, 0, 0.05, 0.01), WOOD]);
      for (let n = 0; n < 8; n++) { const h = 1.5 + (n % 3) * 0.2; P.push([C(0.14, 0.14, h, -1.5 + n * 0.26, 1.0 + (n % 3) * 0.1, ((n % 2) - 0.5) * 0.3, 8), pick(BRIGHT, n + k)], [C(0.06, 0.06, h + 0.12, -1.5 + n * 0.26, 1.0 + (n % 3) * 0.1, ((n % 2) - 0.5) * 0.3, 5), 0xf0dcb0]); }
      for (let n = 0; n < 4; n++) lying(0.15, 1.2, 1.2, 0.16 + (n >> 1) * 0.3, ((n % 2) - 0.5) * 0.34, pick(BRIGHT, n + k + 3));
    } else if (g === 'copper') {
      const CU = 0xf08a3c, CU2 = 0xffbe6a;
      for (const [x, r] of [[-1.3, 0.44], [-0.3, 0.32], [1.2, 0.38]] as const) P.push([S(r, x, r * 0.72, 0, 1, 0.75, 1, 11, 7), CU], [new THREE.TorusGeometry(r * 0.9, 0.055, 6, 14).rotateX(Math.PI / 2).translate(x, r * 1.22, 0), CU2], [new THREE.TorusGeometry(r * 0.7, 0.025, 5, 10, Math.PI).translate(x, r * 1.25, 0), 0x4a3a3a]);
      P.push([C(0.11, 0.17, 0.5, 0.45, 0.25, t * 0.2, 9), CU2], [C(0.05, 0.11, 0.22, 0.45, 0.6, t * 0.2, 8), CU], [new THREE.TorusGeometry(0.12, 0.025, 5, 9).translate(0.62, 0.35, t * 0.2), 0x8a4a20]);
      for (let n = 0; n < 5; n++) { const r = 0.27 - (n % 2) * 0.05, x = -1.5 + n * 0.75, y = 2.35 - (n % 2) * 0.2; P.push([new THREE.CylinderGeometry(r, r, 0.05, 12).rotateX(Math.PI / 2).translate(x, y, -t * 0.42), n % 2 ? CU2 : CU], [new THREE.CylinderGeometry(r * 0.55, r * 0.55, 0.07, 10).rotateX(Math.PI / 2).translate(x, y, -t * 0.42), n % 2 ? CU : CU2]); }
    } else if (g === 'tea') {
      P.push([C(0.42, 0.42, 0.07, 0, 0.66, 0, 12), 0xe8b03a], [C(0.05, 0.22, 0.62, 0, 0.32, 0, 8), WOOD], [C(0.18, 0.21, 0.44, 0, 0.92, 0, 11), 0xffc23a], [S(0.17, 0, 1.18, 0, 1, 0.8, 1, 10, 6), 0xffd25a], [C(0.09, 0.12, 0.18, 0, 1.36, 0, 9), 0xffffff], [S(0.05, 0, 1.5, 0, 1, 1, 1, 6, 4), 0xe0352b]);
      for (const [x, z] of [[0.27, 0.14], [-0.25, 0.16], [0.05, -0.29]] as const) P.push([C(0.055, 0.045, 0.12, x, 0.76, z * t, 7), 0xe8401c], [C(0.09, 0.09, 0.015, x, 0.70, z * t, 8), 0xffffff]);
      for (const x of [-0.85, 0.85]) P.push([K(0.42, 0.08, 0.42, x, 0.44, t * 0.15, 0.03), 0xe8401c], [C(0.04, 0.15, 0.42, x, 0.21, t * 0.15, 6), WOOD]);
      for (let n = 0; n < 6; n++) P.push([K(0.42, 0.27, 0.36, 1.5 - (n % 2) * 0.02, 0.14 + (n >> 1) * 0.28, ((n % 2) - 0.5) * 0.42, 0.03, 0.01), pick([0x2fb04a, 0xf0481c, 0xffc21a, 0x1e7ae0], n + k)], [K(0.44, 0.05, 0.37, 1.5 - (n % 2) * 0.02, 0.22 + (n >> 1) * 0.28, ((n % 2) - 0.5) * 0.42, 0.01), GOLD]);
      for (const x of [-1.55, -2.0]) P.push([C(0.30, 0.34, 0.62, x, 0.31, 0.1, 10), 0xdcb484], [C(0.33, 0.29, 0.1, x, 0.62, 0.1, 10), 0xf6e0b4], [S(0.27, x, 0.62, 0.1, 1, 0.7, 1, 9, 6), x < -1.8 ? 0x4a9a34 : 0xa8501c]);
    } else if (g === 'plate') {
      P.push([K(3.3, 0.09, 0.5, 0, 0.92, -t * 0.1, 0.03), 0xd89a58], [K(3.3, 0.09, 0.4, 0, 1.72, -t * 0.25, 0.03), 0xd89a58]); for (const x of [-1.6, 1.6]) P.push([K(0.12, 2.3, 0.3, x, 1.15, -t * 0.25, 0.03), WOOD]);
      for (let n = 0; n < 10; n++) { const x = -1.28 + (n % 5) * 0.64, y = n < 5 ? 1.27 : 2.05, zz = -t * (n < 5 ? 0.14 : 0.28), c = pick([0x1e6fd0, 0x16a8a8, 0xe0482f], n + k), ring = (r0: number, r1: number, o: number, cc: number) => P.push([new THREE.RingGeometry(r0, r1, 14).rotateY(Math.PI).rotateX(0.18).translate(x, y, zz - 0.02 - o), cc]); ring(0.001, 0.29, 0, 0xffffff); ring(0.17, 0.245, 0.008, c); ring(0.001, 0.10, 0.008, pick([0xe0482f, 0xffc02a, 0x1e6fd0], n + k)); }
      for (const [x, c] of [[-1.1, 0x1e6fd0], [1.1, 0x16a8a8], [0, 0xffffff]] as const) P.push([S(0.3, x, 0.34, t * 0.3, 1, 1.1, 1, 10, 7), c], [C(0.1, 0.17, 0.3, x, 0.76, t * 0.3, 8), c], [C(0.16, 0.1, 0.08, x, 0.93, t * 0.3, 8), 0xffd21a], [new THREE.TorusGeometry(0.29, 0.03, 5, 12).rotateX(Math.PI / 2).translate(x, 0.42, t * 0.3), c === 0xffffff ? 0xe0482f : 0xffffff]);
    } else {
      for (const x of [-1.5, 1.5]) { P.push([C(0.04, 0.22, 1.7, x, 0.85, 0, 8), 0xe0a83a], [C(0.28, 0.3, 0.08, x, 0.04, 0, 9), 0x8a4a28]); for (let n = 0; n < 3; n++) P.push([S(0.19, x + (n - 1) * 0.32, 1.78 - Math.abs(n - 1) * 0.25, 0, 1, 1.25, 1, 9, 6), pick(BRIGHT, n + k)], [C(0.06, 0.11, 0.08, x + (n - 1) * 0.32, 2.03 - Math.abs(n - 1) * 0.25, 0, 6), 0xe0a83a]); }
      P.push([K(1.9, 0.6, 0.6, 0, 0.3, 0, 0.05, 0.01), 0x1f6a4a], [K(2.0, 0.08, 0.7, 0, 0.63, 0, 0.02), GOLD]); for (let n = 0; n < 4; n++) P.push([S(0.2, -0.72 + n * 0.48, 0.92, 0, 1, 1.15, 1, 9, 6), pick(BRIGHT, n + k + 2)], [C(0.07, 0.13, 0.09, -0.72 + n * 0.48, 1.16, 0, 7), 0xe0a83a]);
    }
    const geo = bakeParts(P, { ground: 0, k: 0.55, floor: 0.4 }); this.cache.set(id, { g: geo }); return geo;
  }

  // ---------- tonoz ----------
  private arcPt(i: number, r: number, th: number, off = 0, along = 0): V3 { const T = this.T, k = this.W(i), c = Math.cos(th) * (r + off), h = FAC_H + Math.sin(th) * (r * 0.5 + off); return [T.x[k] - T.tz[k] * c + T.tx[k] * along, T.y[k] + h, T.z[k] + T.tx[k] * c + T.tz[k] * along]; }
  /** kemer: taş bloklu kuşak; pt(th, derinlik, boy) nokta üretir */
  private archStrip(g: Geo, pt: (th: number, off: number, along: number) => V3, depth: number, w: number, blocks: number, n = 16, t0 = 0, t1 = Math.PI) {
    for (let k = 0; k < n; k++) {
      const a = t0 + ((t1 - t0) * k) / n, b = t0 + ((t1 - t0) * (k + 1)) / n, va = ((k / n) * blocks) / 4, vb = (((k + 1) / n) * blocks) / 4, h = w / 2;
      g.quad(pt(a, -depth, -h), pt(a, -depth, h), pt(b, -depth, h), pt(b, -depth, -h), [0, va], [1, va], [1, vb], [0, vb]);
      g.quad(pt(a, 0, -h), pt(a, -depth, -h), pt(b, -depth, -h), pt(b, 0, -h), [0, va], [0.5, va], [0.5, vb], [0, vb]);
      g.quad(pt(a, -depth, h), pt(a, 0, h), pt(b, 0, h), pt(b, -depth, h), [0.5, va], [1, va], [1, vb], [0.5, vb]);
    }
  }
  /** kalem işi tonoz, taş bloklu kemerler, tepe pencereleri ve içeri düşen ışık */
  private vault() {
    const T = this.T, N = 14, mat = new THREE.MeshLambertMaterial({ map: TX.kc_vault, vertexColors: true }), ok = (i: number) => this.street(i) && this.street(i + 1) && !(T.flags[this.W(i)] & F_BRIDGE) && !this.inHall(i) && !this.inHall(i + 1);
    let a = 0;
    while (a < T.n) {
      if (!ok(a)) { a++; continue; } let b = a; const lim = (Math.floor(a / SEG) + 1) * SEG; while (b < T.n && b < lim && ok(b)) b++;
      const P: number[] = [], U: number[] = [], Q: number[] = [], Nn: number[] = [], I: number[] = [];
      for (let i = a; i <= b; i++) {
        const r = this.half(i) + SHOP_D, L: number[] = [0]; for (let k = 1; k <= N; k++) { const t0 = ((k - 1) / N) * Math.PI, t1 = (k / N) * Math.PI; L.push(L[k - 1] + Math.hypot(r * (Math.cos(t1) - Math.cos(t0)), r * 0.5 * (Math.sin(t1) - Math.sin(t0)))); }
        const bay = i % BAY === 0 ? 0.80 : i % BAY === 1 || i % BAY === 4 ? 0.95 : 1.04, near = 1 - Math.min(1, Math.abs((((i + 5) % 10) + 10) % 10 - 5) / 5);
        for (let k = 0; k <= N; k++) { const th = (k / N) * Math.PI, s = Math.sin(th), j = this.W(i), cx = -Math.cos(th) / r, cy = -s / (r * 0.5), l = Math.hypot(cx, cy), sh = bay * (0.62 + 0.42 * s), gl = near * Math.pow(s, 6) * 0.35; P.push(...this.arcPt(i, r, th)); Nn.push((-T.tz[j] * cx) / l, cy / l, (T.tx[j] * cx) / l); U.push(0.25 + (L[k] - L[N] / 2) / 10, i / BAY); Q.push(sh + gl * 1.2, sh * 0.97 + gl, sh * (0.92 + 0.1 * (1 - s)) + gl * 0.5); }
      }
      for (let i = 0; i < b - a; i++) for (let k = 0; k < N; k++) { const o = i * (N + 1) + k, q = o + N + 1; I.push(o, o + 1, q, o + 1, q + 1, q); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(Q, 3)); g.setIndex(I);
      const me = new THREE.Mesh(g, mat); this.scene.add(me); trackCull(me, { s0: a, s1: b, len: this.track.L, reach: REACH }, 420); a = b;
    }
    const win = new Map<number, { p: number[]; c: number[] }>();
    for (let i = 0; i < T.n; i++) {
      if (!ok(i)) continue; const r = this.half(i) + SHOP_D;
      if (i % BAY === 0) this.archStrip(this.qArch.at(i), (th, off, al) => this.arcPt(i, r, th, off, al), 0.5, 0.95, 22);
      if (i % BAY !== 1 || !ok(i + 3)) continue;
      const key = Math.floor(i / SEG); let q = win.get(key); if (!q) win.set(key, (q = { p: [], c: [] }));
      for (const sd of [1, -1]) {
        const th = sd > 0 ? 0.66 : Math.PI - 0.66, pt = (u: number, v: number, off: number) => { const x = i + 0.5 + u * 2.0, f = Math.floor(x), A = this.arcPt(f, r, th + sd * v, off), B = this.arcPt(f + 1, r, th + sd * v, off), t = x - f; return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t] as const; };
        const quad = (u0: number, u1: number, v0: number, v1: number, off: number, c0: number, c1: number) => { const e = [pt(u0, v0, off), pt(u1, v0, off), pt(u1, v1, off), pt(u0, v1, off)], A = new THREE.Color(c0), B = new THREE.Color(c1), col = [A, A, B, B]; for (const x of sd > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { q!.p.push(...e[x]); q!.c.push(col[x].r, col[x].g, col[x].b); } };
        quad(0.02, 0.98 * 1.02, -0.125, 0.125, -0.05, 0x9a5a34, 0xb87440); quad(0.10, 0.92, -0.10, 0.10, -0.07, 0xffe6a8, 0xf6fbff); for (const u of [0.34, 0.64]) quad(u, u + 0.045, -0.10, 0.10, -0.09, 0x8a4a28, 0x8a4a28); quad(0.10, 0.92, -0.012, 0.006, -0.09, 0x8a4a28, 0x8a4a28);
        // güneş yanındaki pencereden süzülen ışık ve yerdeki lekesi
        if (sd > 0 && Math.floor(i / BAY) % 2 === 0) this.shaft(i, (u, f) => { const A = pt(0.02 + u * 0.98, 0, -0.1), B = this.P(i + 0.5, 0.2, 0.05), k = this.W(i + 2), al = u * 3.4 - 0.4; return f ? [B[0] + T.tx[k] * al, B[1], B[2] + T.tz[k] * al] : A; }, 0.20);
      }
    }
    for (const [k, w] of win) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(w.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(w.c, 3)); const me = new THREE.Mesh(g, kitMat('lamp')); this.scene.add(me); trackCull(me, { s0: k * SEG, s1: (k + 1) * SEG, len: this.track.L, reach: REACH }, 420); }
  }
  /** süzülen ışık: iki ucu ve yanları sönük perde (at(u, 0) pencere, at(u, 1) yer) */
  private shaft(i: number, at: (u: number, f: number) => V3, k: number) {
    const p: number[] = [], c: number[] = [], U = [0, 0.3, 0.7, 1], G = [0, 1, 1, 0], F = [0, 0.45, 1], I = [1, 0.55, 0], W = [1, 0.80, 0.46], mix = (u: number, f: number) => { const a = at(u, 0), b = at(u, 1); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; };
    for (let x = 0; x < 3; x++) for (let y = 0; y < 2; y++) for (const [dx, dy] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { p.push(...mix(U[x + dx], F[y + dy])); const v = G[x + dx] * I[y + dy] * k; c.push(W[0] * v, W[1] * v, W[2] * v); }
    this.shaftP.push({ i, p, c });
  }
  private shafts() {
    const m = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), by = new Map<number, { p: number[]; c: number[] }>();
    for (const s of this.shaftP) { const k = Math.floor(s.i / SEG); let q = by.get(k); if (!q) by.set(k, (q = { p: [], c: [] })); q.p.push(...s.p); q.c.push(...s.c); }
    for (const [k, w] of by) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(w.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(w.c, 3)); const me = new THREE.Mesh(g, m); me.renderOrder = 3; this.scene.add(me); trackCull(me, { s0: k * SEG, s1: (k + 1) * SEG, len: this.track.L, reach: 60 }, 160); }
  }

  /** ara sokaklar: kemerli girişten görünen, dükkânlı kısa geçitler */
  private alleys(bays: Bay[]) {
    const vm = new Quads(this.lamT('kc_vault', 0x1a140c)), portal = (hw: number) => { const parts: Part[] = [], sh = new THREE.Shape(), a = hw - 0.45, sp = 2.75, ri = 1.35; sh.moveTo(-hw, 0); sh.lineTo(-hw, FAC_H); sh.lineTo(hw, FAC_H); sh.lineTo(hw, 0); sh.lineTo(a, 0); sh.lineTo(a, sp); for (let k = 1; k < 14; k++) { const t = (k / 14) * Math.PI; sh.lineTo(Math.cos(t) * a, sp + Math.sin(t) * ri); } sh.lineTo(-a, sp); sh.lineTo(-a, 0); sh.lineTo(-hw, 0); parts.push([new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -0.2), CREAM]); for (let k = 0; k < 11; k++) { const t = ((k + 0.5) / 11) * Math.PI; parts.push([K(0.42, (Math.PI * a) / 13, 0.78, 0, 0, 0, 0.05, 0.015).rotateZ(t).translate(Math.cos(t) * (a + 0.10), sp + Math.sin(t) * (ri + 0.12), 0.1), k % 2 ? RED : CREAM]); } return bakeParts(parts, { ground: 0, k: 0.4 }); }, pg = new Map<number, THREE.BufferGeometry>();
    for (const b of bays) {
      if (b.kind !== 'alley') continue;
      const { i0, i1, side } = b, k0 = Math.floor(this.rnd() * SHOPS.length); if (this.inHall(i0 + 2)) continue;
      const A0 = this.V(i0, side * (this.half(i0) + SHOP_D)), A1 = this.V(i1, side * (this.half(i1) + SHOP_D)), out = new THREE.Vector3(-this.T.tz[i0] * side, 0, this.T.tx[i0] * side), w = Math.hypot(A0.x - A1.x, A0.z - A1.z);
      const B0 = A0.clone().addScaledVector(out, ALLEY_D), B1 = A1.clone().addScaledVector(out, ALLEY_D), v = (p: THREE.Vector3, dy = 0): V3 => [p.x, p.y + dy, p.z], u = [0, 0], F = this.qFloor.at(i0);
      if (side > 0) F.quad(v(A0, -0.02), v(A1, -0.02), v(B1, -0.02), v(B0, -0.02), u, u, u, u); else F.quad(v(A1, -0.02), v(A0, -0.02), v(B0, -0.02), v(B1, -0.02), u, u, u, u);
      // giriş kemeri
      const z = new THREE.Vector3(-(A1.z - A0.z), 0, A1.x - A0.x).normalize().multiplyScalar(side), hw = Math.round(w * 2) / 4; let pgeo = pg.get(hw); if (!pgeo) pg.set(hw, (pgeo = portal(hw))); this.add('plaster', pgeo, this.frame(A0.clone().add(A1).multiplyScalar(0.5), z), i0);
      // yan dükkânlar ve uç
      const chord = A1.clone().sub(A0).normalize();
      for (const [P, dir] of [[A0, chord.clone().negate()], [A1, chord]] as const) for (let q = 0; q < 3; q++) { const m = this.frame(P.clone().addScaledVector(out, 1.0 + (q + 0.5) * 4.9), dir); this.shop((k0 + q * 5 + (P === A0 ? 3 : 0)) % SHOPS.length, 4.9, m, i0, '@70'); for (const x of [-1.1, 1.1]) this.lamp(new THREE.Vector3(x, 2.38, -0.62).applyMatrix4(m), LAMPC[(q * 2 + k0 + (x > 0 ? 1 : 0)) % 6], i0, 1, '@70'); }
      const me = this.frame(B0.clone().add(B1).multiplyScalar(0.5), z);
      if (k0 % 2) this.shop(k0, w, me, i0, '@70');
      else { // gün ışığına açılan kapı
        this.batch.put('plaster', [[K(w + 0.4, FAC_H, 0.3, 0, FAC_H / 2, 0.3, 0.02), CREAM]], me, {}, this.key(i0), Math.floor(i0 / SEG) * SEG, (Math.floor(i0 / SEG) + 1) * SEG);
        const parts: Part[] = []; for (let k = 0; k < 9; k++) { const t = ((k + 0.5) / 9) * Math.PI; parts.push([K(0.44, 0.62, 0.4, 0, 0, 0, 0.05).rotateZ(t).translate(Math.cos(t) * 1.52, 2.1 + Math.sin(t) * 1.52, 0.05), k % 2 ? RED : CREAM]); } for (const s of [-1, 1]) parts.push([K(0.44, 2.1, 0.42, s * 1.52, 1.05, 0.05, 0.05), STONE]); this.batch.put('stone', parts, me, { ground: 0 }, this.key(i0), Math.floor(i0 / SEG) * SEG, (Math.floor(i0 / SEG) + 1) * SEG);
        const d = archFace(1.32, 2.1, 0, 0, 0).rotateY(Math.PI).translate(0, 0, 0.1).toNonIndexed(), n = d.attributes.position.count, c = new Float32Array(n * 3), lo = new THREE.Color(0xfff0c0), hi = new THREE.Color(0x9adcff), t = new THREE.Color(); for (let k = 0; k < n; k++) { t.lerpColors(lo, hi, Math.min(1, d.attributes.position.getY(k) / 3.2)); c.set([t.r, t.g, t.b], k * 3); } d.setAttribute('color', new THREE.BufferAttribute(c, 3)); this.add('lamp', d, me, i0);
      }
      // tonoz ve uç duvarın üstü
      const g = vm.at(i0), n = 8, ring = (P: THREE.Vector3, Q: THREE.Vector3, t: number): V3 => { const mx = (P.x + Q.x) / 2, mz = (P.z + Q.z) / 2, h = w / 2, dx = (Q.x - P.x) / w, dz = (Q.z - P.z) / w; return [mx + dx * Math.cos(t) * h, P.y + FAC_H - 0.05 + Math.sin(t) * h * 0.6, mz + dz * Math.cos(t) * h]; };
      for (let s = 0; s < n; s++) { const t0 = (s / n) * Math.PI, t1 = ((s + 1) / n) * Math.PI, u0 = 0.25 + (s / n - 0.5) * 0.66, u1 = 0.25 + ((s + 1) / n - 0.5) * 0.66, q = [ring(A0, A1, t1), ring(B0, B1, t1), ring(B0, B1, t0), ring(A0, A1, t0)], uv = [[u1, 0], [u1, 3.2], [u0, 3.2], [u0, 0]]; if (side > 0) g.quad(q[1], q[0], q[3], q[2], uv[1], uv[0], uv[3], uv[2]); else g.quad(q[0], q[1], q[2], q[3], uv[0], uv[1], uv[2], uv[3]); const c = [(B0.x + B1.x) / 2, B0.y + FAC_H - 0.05, (B0.z + B1.z) / 2] as const, e = [ring(B0, B1, t0), ring(B0, B1, t1)]; if (side > 0) g.quad(c, e[1], e[0], c, [0.25, 0.3], [u1, 0.7], [u0, 0.7], [0.25, 0.3]); else g.quad(c, e[0], e[1], c, [0.25, 0.3], [u0, 0.7], [u1, 0.7], [0.25, 0.3]); }
      for (const t of [0.3, 0.72]) this.lamp(A0.clone().lerp(A1, 0.5).addScaledVector(out, ALLEY_D * t).add(new THREE.Vector3(0, 4.3, 0)), t < 0.5 ? 0xffc832 : 0xff9436, i0, 1.5);
    }
    vm.flush(this.scene, this.track.L);
  }

  // ---------- bedesten salonları ----------
  private halls() {
    const T = this.T, ranges: [number, number][] = [], ds = this.track.L / T.n; let a = -1;
    for (let i = 0; i < T.n; i++) { const h = T.flags[i] & F_HALL; if (h && a < 0) a = i; if (!h && a >= 0) { ranges.push([a, i - 1]); a = -1; } }
    const domeM = this.lamT('kc_dome', 0x4a3c2c, THREE.BackSide); domeM.emissiveMap = TX.kc_dome;
    for (const [i0, i1] of ranges) {
      const c0 = this.track.point(i0 * ds, 0), c1 = this.track.point(i1 * ds, 0), mid = c0.clone().add(c1).multiplyScalar(0.5), len = c0.distanceTo(c1) + 8, wid = T.w[i0] + 25, H = 9.5, yaw = Math.atan2(c1.z - c0.z, c1.x - c0.x);
      // zemin pisti izler: salonun içinde pist hafif eğimli olabilir
      const sMid = ((i0 + i1) / 2) * ds, roadY = (x: number) => this.track.point(sMid + x, 0).y; let base = 1e9; for (let x = -len / 2; x <= len / 2 + 0.01; x += 1) base = Math.min(base, roadY(x)); base -= 0.08;
      const M = new THREE.Matrix4().makeRotationY(-yaw).setPosition(mid.x, base, mid.z), key = `h${i0}`, s0 = i0 - 6, s1 = i1 + 6, put = (mat: string, p: Part[], o = {}, m = M) => this.batch.put(mat, p, m, o, key, s0, s1), L = (x: number, y: number, z: number, ry = 0) => M.clone().multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z)), im = Math.round((i0 + i1) / 2);
      const seg = { s0, s1, len: this.track.L, reach: REACH }, mesh = (g: THREE.BufferGeometry, m: THREE.Material, rec = true) => { g.applyMatrix4(M); const me = new THREE.Mesh(g, m); me.receiveShadow = rec; this.scene.add(me); trackCull(me, seg, 420); return me; };
      const fg = new THREE.PlaneGeometry(len, wid, Math.max(2, Math.round(len / 2)), 1); fg.rotateX(-Math.PI / 2); { const p = fg.attributes.position as THREE.BufferAttribute; for (let k = 0; k < p.count; k++) p.setY(k, roadY(p.getX(k)) - 0.08 - base); fg.computeVertexNormals(); } mesh(fg, own('pave', 0.2, 0xf4d8c4));
      // ayak sıraları bariyerin dışında durur (kart ayağın içinden geçiyormuş gibi görünmesin)
      let hr = 0; for (let i = i0; i <= i1; i++) hr = Math.max(hr, T.w[i] / 2); const nx = Math.max(2, Math.round(len / 10)), dx = len / nx, pz = hr + 3.1, hz = wid / 2, rows: [number, number][] = [[-(pz + hz) / 2, Math.min(dx, hz - pz) / 2 - 0.25], [-pz / 2, Math.min(dx, pz) / 2 - 0.15], [pz / 2, Math.min(dx, pz) / 2 - 0.15], [(pz + hz) / 2, Math.min(dx, hz - pz) / 2 - 0.25]];
      // uzun duvarlar: dükkân sırası, üstte kemerli pencereler
      const wall: Part[] = [], glass: Part[] = [], ns = Math.round((len - 4) / 5);
      for (const sd of [-1, 1]) {
        const zw = sd * wid / 2; wall.push([K(len, H - FAC_H, 1.0, 0, FAC_H + (H - FAC_H) / 2, zw + sd * 0.4, 0.02), 0xf2d8b0], [K(len, FAC_H, 0.3, 0, FAC_H / 2, zw + sd * 0.9, 0.02), 0xd8b088], [K(len, 0.4, 1.5, 0, FAC_H + 0.1, zw + sd * 0.2, 0.08), CREAM]);
        for (let q = 0; q < ns; q++) { const x = -len / 2 + 2 + (q + 0.5) * ((len - 4) / ns), m = L(x, roadY(x) - 0.08 - base, zw - sd * 0.4, sd > 0 ? 0 : Math.PI), w = (len - 4) / ns; this.shop((q * 7 + (sd > 0 ? 2 : 5)) % SHOPS.length, w, m, im); for (const u of [-1.1, 1.1]) this.lamp(new THREE.Vector3(u, 2.38, -0.62).applyMatrix4(m), LAMPC[(q + (u > 0 ? 2 : 0) + (sd > 0 ? 1 : 0)) % 6], im); this.add('stone', this.pierGeo(), L(x - w / 2, roadY(x) - 0.08 - base, zw - sd * 0.62), im); }
        for (let q = 0; q < nx; q++) { const x = -len / 2 + (q + 0.5) * dx; for (const u of [-1.7, 1.7]) { glass.push([archFace(0.8, 1.7, x + u, 5.9, 0, 0.3).rotateY(sd > 0 ? Math.PI : 0).translate(sd > 0 ? 2 * (x + u) : 0, 0, zw - sd * 0.13), 0xffe2a0]); for (let k = 0; k < 7; k++) { const t = ((k + 0.5) / 7) * Math.PI; wall.push([K(0.24, 0.44, 0.24, 0, 0, 0, 0.03).rotateZ(t).translate(x + u + Math.cos(t) * 0.94, 7.6 + Math.sin(t) * 1.05, zw - sd * 0.14), k % 2 ? RED : CREAM]); } wall.push([K(2.2, 0.2, 0.4, x + u, 5.82, zw - sd * 0.18, 0.04), CREAM]); } }
      }
      // kısa duvarlar: taş kemerli geçit, iki yanda çini pano ve asılı halılar
      for (const sd of [-1, 1]) {
        const ie = sd < 0 ? i0 : i1, gap = (T.w[ie] + 3.8) / 2, spring = 4.6, rise = Math.max(0.6, Math.min(gap, H - 1 - spring)), sh = new THREE.Shape(), hw = wid / 2 + 0.6; sh.moveTo(-hw, 0); sh.lineTo(-gap, 0); sh.lineTo(-gap, spring); for (let k = 1; k < 16; k++) { const t = Math.PI - (k / 16) * Math.PI; sh.lineTo(Math.cos(t) * gap, spring + Math.sin(t) * rise); } sh.lineTo(gap, spring); sh.lineTo(gap, 0); sh.lineTo(hw, 0); sh.lineTo(hw, H); sh.lineTo(-hw, H); sh.lineTo(-hw, 0);
        const mw = L(sd * len / 2, 0, 0, Math.PI / 2); put('stone', [[new THREE.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false }).translate(0, 0, -0.6), 0xf4dab2]], {}, mw);
        this.archStrip(this.qArch.at(im), (th, off, al) => { const v = new THREE.Vector3(Math.cos(th) * (gap + 0.35 + off), spring + Math.sin(th) * (rise + 0.35 + off), al).applyMatrix4(mw); return [v.x, v.y, v.z]; }, 0.62, 1.7, 22);
        const inn: Part[] = []; for (const u of [-1, 1]) { inn.push([K(gap * 0 + 0.9, spring, 1.7, u * (gap + 0.05), spring / 2, 0, 0.08), ROSE]); const x = u * (gap + (hw - gap) / 2 + 0.2); inn.push([K(hw - gap - 2.6, 0.3, 0.5, x, 6.55, -sd * 0.7, 0.06), CREAM]); for (const o of [-1.9, 0, 1.9]) { const k = Math.floor(Math.abs(o * 3 + u * 2 + i0)) % 6, c = k % 3, r = Math.floor(k / 3), q = mw.clone().multiply(new THREE.Matrix4().makeRotationY(sd > 0 ? 0 : Math.PI)); const X = (sd > 0 ? 1 : -1) * (x + o); this.quadM(this.qRug.at(im), q, X - 0.8, X + 0.8, 2.9, 6.3, -0.68, c / 3 + 0.004, (c + 1) / 3 - 0.004, 1 - (r + 1) / 2, 1 - r / 2); } } put('stone', inn, { ground: 0, k: 0.3 }, mw);
        const til: Part[] = []; for (const u of [-1, 1]) til.push([K(hw - gap - 1.6, 2.2, 0.16, u * (gap + (hw - gap) / 2 + 0.2), 1.2, -sd * 0.66, 0.03), 0xffffff]); put('iznik', til, { ground: 0 }, mw); const til2: Part[] = []; for (const u of [-1, 1]) til2.push([K(hw - gap - 1.4, 0.18, 0.3, u * (gap + (hw - gap) / 2 + 0.2), 2.38, -sd * 0.66, 0.03), GOLD]); put('noise', til2, {}, mw);
      }
      // ayaklar ve aralarındaki kemerler
      const pier: Part[] = [[K(2.1, 0.7, 2.1, 0, 0.35, 0, 0.14, 0.02), 0xcfa884]]; for (let k = 0; k < 6; k++) pier.push([K(1.5 - (k % 2) * 0.06, 0.88, 1.5 - (k % 2) * 0.06, 0, 1.12 + k * 0.88, 0, 0.12, 0.02), k % 2 ? ROSE : STONE]); pier.push([K(1.9, 0.26, 1.9, 0, 6.1, 0, 0.06), GOLD], [K(2.1, 0.36, 2.1, 0, 6.4, 0, 0.08), TURQ], [K(1.7, H - 6.5, 1.7, 0, 6.5 + (H - 6.5) / 2, 0, 0.05), CREAM]); const pg = bakeParts(pier, { ground: 0, k: 0.5 });
      for (let ix = 1; ix < nx; ix++) for (const zz of [-pz, pz]) this.batch.add('stone', pg, L(-len / 2 + ix * dx, 0, zz), key, s0, s1);
      const ga = this.qArch.at(im), arch = (cx: number, cz: number, span: number, along: boolean) => this.archStrip(ga, (th, off, al) => { const c = Math.cos(th) * (span / 2 + off), y = 6.5 + Math.sin(th) * (H - 6.5 + off + 0.05), v = new THREE.Vector3(cx + (along ? c : -al), y, cz + (along ? al : c)).applyMatrix4(M); return [v.x, v.y, v.z]; }, 0.45, 1.0, 14, 12);
      for (let ix = 0; ix < nx; ix++) for (const zz of [-pz, pz]) arch(-len / 2 + (ix + 0.5) * dx, zz, dx, true);
      for (let ix = 1; ix < nx; ix++) for (const [cz, sp] of [[-(pz + hz) / 2, hz - pz], [0, pz * 2], [(pz + hz) / 2, hz - pz]]) arch(-len / 2 + ix * dx, cz, sp, false);
      // tavan: kubbe delikli düz tavan, boyalı kubbeler, tepe ışığı
      const cs = new THREE.Shape(); cs.moveTo(-len / 2, -wid / 2); cs.lineTo(len / 2, -wid / 2); cs.lineTo(len / 2, wid / 2); cs.lineTo(-len / 2, wid / 2); cs.lineTo(-len / 2, -wid / 2); const ring: Part[] = [], oc: Part[] = [], dg: THREE.BufferGeometry[] = [], chand: Part[] = [], chl: Part[] = [];
      for (let ix = 0; ix < nx; ix++) for (let iz = 0; iz < 4; iz++) {
        const x = -len / 2 + (ix + 0.5) * dx, [z, R] = rows[iz], h = new THREE.Path(); h.absarc(x, z, R, 0, Math.PI * 2, true); cs.holes.push(h);
        const d = new THREE.SphereGeometry(R, 24, 9, 0, Math.PI * 2, 0, Math.PI / 2), p = d.attributes.position, u = d.attributes.uv as THREE.BufferAttribute; for (let k = 0; k < p.count; k++) u.setXY(k, p.getX(k) / R / 2 + 0.5, p.getZ(k) / R / 2 + 0.5); d.scale(1, 0.8, 1); d.translate(x, H, z); dg.push(d);
        ring.push([new THREE.TorusGeometry(R, 0.24, 6, 28).rotateX(Math.PI / 2).translate(x, H - 0.02, z), RED], [new THREE.TorusGeometry(R + 0.42, 0.10, 5, 28).rotateX(Math.PI / 2).translate(x, H - 0.02, z), GOLD]);
        oc.push([new THREE.CircleGeometry(R * 0.30, 16).rotateX(Math.PI / 2).translate(x, H + R * 0.8 * 0.94, z), 0xfff4cc]);
        if (iz === 1) { // avize: orta sahnın ekseninde
          chand.push([new THREE.TorusGeometry(1.7, 0.08, 6, 22).rotateX(Math.PI / 2).translate(x, 7.1, 0), 0xe8a82a], [new THREE.TorusGeometry(0.8, 0.06, 6, 14).rotateX(Math.PI / 2).translate(x, 8.0, 0), 0xe8a82a], [C(0.04, 0.04, 2.6, x, 8.4, 0, 5), 0xb07a2a]); for (let k = 0; k < 8; k++) { const t = (k / 8) * Math.PI * 2, X = x + Math.cos(t) * 1.7, Z = Math.sin(t) * 1.7; chl.push([S(0.22, X, 6.8, Z, 1, 1.25, 1, 8, 6), LAMPC[k % 6]]); chand.push([C(0.05, 0.12, 0.1, X, 7.08, Z, 6), 0xe8a82a]); if (k % 2 === 0) chand.push([C(0.022, 0.022, 2.3, 0, 0, 0, 3).rotateZ(0.8).rotateY(-t).translate(x + Math.cos(t) * 0.85, 7.9, Math.sin(t) * 0.85), 0xb07a2a]); }
        }
        if (iz === 1 || iz === 2) { // tepe ışığı
          for (const q of [0.4, 0.4 + Math.PI / 2]) this.shaft(im, (u, f) => { const o = (u * 2 - 1) * (f ? R * 0.85 : R * 0.34); return new THREE.Vector3(x + Math.cos(q) * o, f ? 0.4 : H + R * 0.7, z + Math.sin(q) * o).applyMatrix4(M).toArray() as unknown as V3; }, 0.22);
        }
      }
      mesh(new THREE.ShapeGeometry(cs, 24).rotateX(Math.PI / 2).translate(0, H, 0), own('plaster', 0.12, 0xffe6bc)); put('soft', ring, { k: 0.1, floor: 0.7 }); put('lamp', oc); put('noise', chand, { k: 0.2 }); put('lamp', chl);
      for (const d of dg) mesh(d, domeM, false);
      put('stone', wall, { ground: 0, k: 0.35, floor: 0.45 }); put('lamp', glass);
      // halı yığınları, tezgâhlar ve sergiler
      for (let k = 0; k < 12; k++) {
        const side = k % 2 ? 1 : -1, x = -len / 2 + 4 + (k / 12) * (len - 8), z = side * (T.w[i0] / 2 + 6.5 + (k % 3) * 1.6), y = roadY(x) - 0.08 - base, st: Part[] = [];
        for (let q = 0; q < 5; q++) st.push([K(2.7, 0.2, 1.8, 0, 0.12 + q * 0.21, 0, 0.05, 0.02).rotateY(q * 0.13), [0xd03a30, 0x2f5cc0, 0xe8a030, 0x8a3478, 0x239a74][(k + q) % 5]]); put('noise', st, { ground: 0 }, L(x, y, z)); const kk = k % 6, m = L(x, y + 1.18, z, 0.52), g = this.qRug.at(im), t = (X: number, Z: number) => new THREE.Vector3(X, 0, Z).applyMatrix4(m).toArray() as unknown as V3, u0 = (kk % 3) / 3 + 0.004, v0 = 1 - (Math.floor(kk / 3) + 1) / 2; g.quad(t(-1.3, 0.85), t(1.3, 0.85), t(1.3, -0.85), t(-1.3, -0.85), [u0, v0], [u0, v0 + 0.5], [u0 + 0.325, v0 + 0.5], [u0 + 0.325, v0]);
        const x2 = x + (len - 8) / 24, y2 = roadY(x2) - 0.08 - base, gd = (['copper', 'spice', 'lamp', 'gold', 'plate', 'candy', 'tea'] as Goods[])[(k * 3 + i0) % 7]; this.batch.add('noise', this.goodsGeo(gd, k % 6), L(x2, y2, side * (T.w[i0] / 2 + 5.4 + (k % 2) * 3.4), side > 0 ? 0 : Math.PI), key, s0, s1);
      }
    }
  }

  // ---------- han avlusu ----------
  /** açık hava han: iki katlı revaklar, şadırvan, çınarlar; üst kat galerisi revakın önünden geçer */
  private han() {
    const T = this.T; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y = 1e9, ia = 1e9, ib = -1;
    for (let i = 0; i < T.n; i++) if (T.flags[i] & F_HAN) { ia = Math.min(ia, i); ib = Math.max(ib, i); x0 = Math.min(x0, T.x[i]); x1 = Math.max(x1, T.x[i]); z0 = Math.min(z0, T.z[i]); z1 = Math.max(z1, T.z[i]); if (!(T.flags[i] & F_BRIDGE)) y = Math.min(y, T.y[i]); }
    if (x0 > x1) return;
    const pad = 11, X0 = x0 - pad, X1 = x1 + pad, Z0 = z0 - pad, Z1 = z1 + 2, cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2, W = X1 - X0, D = Z1 - Z0, H = 12;
    // avlu zemini, kapılardan girip çıkan pistin en alçak noktasının da altında kalır (yol zeminin altında kalıp titremesin)
    for (let i = 0; i < T.n; i++) if ((T.flags[i] & F_GATE) && !(T.flags[i] & F_BRIDGE) && T.x[i] > X0 - 3 && T.x[i] < X1 + 3 && T.z[i] > Z0 - 3 && T.z[i] < Z1 + 6) y = Math.min(y, T.y[i]);
    const gy = y - 0.09, M = new THREE.Matrix4().makeTranslation(cx, gy, cz), key = 'han', s0 = ia - 8, s1 = ib + 10, L = (x: number, yy: number, z: number, ry = 0) => M.clone().multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x, yy, z)), put = (mat: string, p: Part[], m = M, o = {}) => this.batch.put(mat, p, m, o, key, s0, s1), addG = (mat: string, g: THREE.BufferGeometry, m: THREE.Matrix4) => this.batch.add(mat, g, m, key, s0, s1), seg = { s0, s1, len: this.track.L, reach: 70 }, mesh = (g: THREE.BufferGeometry, m: THREE.Material, mm = M) => { g.applyMatrix4(mm); const me = new THREE.Mesh(g, m); me.receiveShadow = true; this.scene.add(me); trackCull(me, seg, 500); return me; };
    mesh(new THREE.PlaneGeometry(W + 12, D + 12).rotateX(-Math.PI / 2), own('pave', 0.22, 0xffe8cc));
    // gök yalnız avludan görünür: sokaklarda çatlaktan mavi sızmasın
    const sky = skyDome(this.scene, this.skyMats, new THREE.Vector3(0.25, 0.55, 0.15).normalize()), near = (p: THREE.Vector3) => p.x > X0 - 26 && p.x < X1 + 26 && p.z > Z0 - 26 && p.z < Z1 + 34; sky.visible = false; const eye = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, -99, 0, 0, -99, 0, 0, -99, 0], 3)), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); eye.frustumCulled = false; eye.onBeforeRender = (_r, _s, cam) => { sky.visible = near(cam.position); }; this.scene.add(eye);
    // revak modülü: altta geniş, üstte dar sivri kemer; arkada kapı ve pencere
    const mod = (w: number) => {
      const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(w / 2, H); sh.lineTo(-w / 2, H); sh.lineTo(-w / 2, 0); const a = w * 0.37, hole = (y0: number, h: number, aa: number) => { const s = archShape(aa, h, 0.3, 5).getPoints(), p = new THREE.Path(); s.reverse().forEach((q, k) => (k ? p.lineTo(q.x, q.y + y0) : p.moveTo(q.x, q.y + y0))); sh.holes.push(p); }; hole(0.02, 2.7, a); hole(6.5, 1.9, a * 0.94);
      const st: Part[] = [[new THREE.ExtrudeGeometry(sh, { depth: 0.9, bevelEnabled: false }).translate(0, 0, 0), 0xffe4bc]], wd: Part[] = [], gl: Part[] = [], pl: Part[] = [[slab(w, H, 0.2, 0, H / 2, 3.3).rotateY(Math.PI).translate(0, 0, 6.6), 0xd89468]];
      for (const [y0, h, aa] of [[0, 2.7, a], [6.5, 1.9, a * 0.94]] as const) for (let k = 0; k < 9; k++) { const t = ((k + 0.5) / 9) * Math.PI, c = Math.cos(t); st.push([K(0.36, (aa * Math.PI * 1.16) / 9, 0.26, 0, 0, 0, 0.04, 0.01).rotateZ(t).translate(c * (aa + 0.13), y0 + h + Math.sin(t) * (aa * (1 + 0.3 * (1 - Math.abs(c))) + 0.13), -0.06), k % 2 ? RED : CREAM]); }
      st.push([K(1.05, 0.5, 1.15, -w / 2, 0.25, 0.42, 0.08), 0xd8ae84], [K(1.05, 0.34, 1.15, -w / 2, 2.8, 0.42, 0.06), GOLD], [K(w, 0.44, 1.5, 0, 5.62, 0.35, 0.08), RED], [K(w, 0.2, 1.7, 0, 5.94, 0.35, 0.05), CREAM], [K(0.8, 0.26, 1.05, -w / 2, 8.5, 0.42, 0.05), GOLD], [K(w, 0.36, 1.4, 0, H - 0.18, 0.3, 0.06), CREAM]);
      wd.push([K(w - 0.6, 0.12, 0.14, 0, 7.42, 0.35, 0.03), 0x8a4a28]); for (let k = 0; k < 9; k++) wd.push([K(0.09, 0.9, 0.09, -w / 2 + 0.5 + (k * (w - 1)) / 8, 6.98, 0.35, 0.02), 0xb06a34]);
      wd.push([archFace(0.72, 1.5, 0.75, 0.02, 0, 0.3).rotateY(Math.PI).translate(1.5, 0, 3.14), 0x1f8a80], [archFace(0.62, 1.35, 0.75, 6.52, 0, 0.3).rotateY(Math.PI).translate(1.5, 0, 3.14), 0xb8502c]); gl.push([archFace(0.42, 0.85, -0.85, 1.25, 0, 0.3).rotateY(Math.PI).translate(-1.7, 0, 3.14), 0xffcf7a], [archFace(0.42, 0.8, -0.85, 7.0, 0, 0.3).rotateY(Math.PI).translate(-1.7, 0, 3.14), 0xffcf7a]); pl.push([slab(w, 0.2, 2.6, 0, 5.72, 2.1), 0xc88a5a]);
      return { stone: bakeParts(st, { ground: 0, k: 0.4 }), wood: bakeParts(wd, { k: 0.3 }), lamp: bakeParts(gl, { k: 0 }), soft: bakeParts(pl, { ground: 0, k: 0.2, floor: 0.5 }) };
    }, mods = new Map<number, ReturnType<typeof mod>>();
    const gates: number[] = []; for (let i = 0; i < T.n; i++) if ((T.flags[i] & F_GATE) && Math.abs(T.z[i] - Z1) < 14 && T.x[i] > X0 - 5 && T.x[i] < X1 + 5) gates.push(T.x[i] - cx);
    const uniq = gates.filter((g, k) => gates.findIndex((h) => Math.abs(h - g) < 6) === k), rug = this.qRug.at(ia + 20); let rk = 0;
    /** duvar: ortası (x,z), dışa bakan yön ry; boşluklar kapı kemerleri */
    const side = (Lw: number, x: number, z: number, ry: number, gaps: number[]) => {
      const run = (a: number, b: number) => { const n = Math.max(1, Math.round((b - a) / 4.4)), w = (b - a) / n, q = Math.round(w * 10) / 10; let g = mods.get(q); if (!g) mods.set(q, (g = mod(q))); for (let k = 0; k < n; k++) { const m = L(x, 0, z, ry).multiply(new THREE.Matrix4().makeTranslation(a + (k + 0.5) * w, 0, 0)); for (const [mt, ge] of Object.entries(g)) addG(mt, ge, m); if ((rk = (rk * 7 + 3) % 11) < 5) { const kk = rk + (k % 2), u0 = (kk % 3) / 3 + 0.004, r = Math.floor(kk / 3) % 2; this.quadM(rug, m, -0.75, 0.75, 5.1, 7.5, -0.12, u0, u0 + 0.325, 1 - (r + 1) / 2, 1 - r / 2, -0.2); } if (k % 2) this.lampK(new THREE.Vector3(0, 3.1, 0.4).applyMatrix4(m), LAMPC[(k + rk) % 6], key, s0, s1, 1.2); } };
      let from = -Lw / 2; for (const g of [...gaps].sort((p, q) => p - q)) { run(from, g - 8.6); from = g + 8.6; const ph = new THREE.Shape(); ph.moveTo(-8.6, 0); ph.lineTo(-7.9, 0); ph.lineTo(-7.9, 5); for (let k = 1; k < 16; k++) { const t = Math.PI - (k / 16) * Math.PI; ph.lineTo(Math.cos(t) * 7.9, 5 + Math.sin(t) * 5.4); } ph.lineTo(7.9, 5); ph.lineTo(7.9, 0); ph.lineTo(8.6, 0); ph.lineTo(8.6, H); ph.lineTo(-8.6, H); ph.lineTo(-8.6, 0); put('stone', [[new THREE.ExtrudeGeometry(ph, { depth: 1.5, bevelEnabled: false }).translate(0, 0, -0.2), 0xffe4bc]], L(x, 0, z, ry).multiply(new THREE.Matrix4().makeTranslation(g, 0, 0))); } run(from, Lw / 2);
      // kiremit saçak ve kurşun kubbeler
      const e: Part[] = [], n = Math.round(Lw / 8.8); { const g = new THREE.BufferGeometry(), a = Lw / 2 + 0.6; g.setAttribute('position', new THREE.Float32BufferAttribute([-a, H - 0.15, -1.3, a, H + 1.5, 4.4, a, H - 0.15, -1.3, -a, H - 0.15, -1.3, -a, H + 1.5, 4.4, a, H + 1.5, 4.4], 3)); g.computeVertexNormals(); put('tiles', [[g, 0xe86a34]], L(x, 0, z, ry), { k: 0, floor: 1 }); } e.push([K(Lw + 1, 0.22, 0.2, 0, H - 0.18, -1.24, 0.04), DARK]); put('wood', e, L(x, 0, z, ry));
      for (let k = 0; k < n; k++) { const q = -Lw / 2 + (k + 0.5) * (Lw / n), dp: Part[] = []; for (let u = 0; u < 8; u++) dp.push([new THREE.SphereGeometry(2.3, 2, 5, (u / 8) * Math.PI * 2, Math.PI / 4, 0, Math.PI / 2).scale(1, 0.82, 1).translate(0, H + 1.6, 3.6), u % 2 ? 0x7f9cc8 : 0x6484b4]); dp.push([C(2.4, 2.5, 0.7, 0, H + 1.3, 3.6, 16), CREAM], [cone(0.12, 0.9, 0, H + 3.9, 3.6, 6), GOLD], [S(0.2, 0, H + 3.6, 3.6, 1, 1, 1, 7, 5), GOLD]); put('noise', dp, L(x, 0, z, ry).multiply(new THREE.Matrix4().makeTranslation(q, 0, 0)), { k: 0.2 }); }
    };
    side(W, 0, D / 2, 0, uniq); side(W, 0, -D / 2, Math.PI, []); side(D, W / 2, 0, Math.PI / 2, []); side(D, -W / 2, 0, -Math.PI / 2, []);
    for (const u of [-1, 1]) for (const v of [-1, 1]) put('soft', [[K(5, H, 5, u * (W / 2 + 2.6), H / 2, v * (D / 2 + 2.6), 0.02), 0xc88a5e]], M, { ground: 0 }); // köşe dolgusu: revak ucundan gök görünmesin
    // şadırvan
    const fx = T.tower.x - cx, fz = T.tower.z - cz, fm = L(fx, 0, fz).scale(new THREE.Vector3(1.45, 1.45, 1.45)), st: Part[] = [], tl: Part[] = [], wd: Part[] = [], rf: Part[] = [], oct = (a: number, b: number, h: number, yy: number) => C(a, b, h, 0, yy, 0, 8);
    st.push([oct(5.0, 5.2, 0.22, 0.11), 0xf0d4ac], [oct(4.6, 4.8, 0.22, 0.31), 0xfff0d4], [oct(4.15, 4.15, 0.16, 1.22), 0xfff4de], [oct(3.62, 3.62, 0.1, 1.29), 0xe0c098]);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2, am = a + Math.PI / 8, X = Math.cos(a) * 3.75, Z = Math.sin(a) * 3.75; for (const [r, h, yy, c] of [[0.34, 0.3, 1.42, GOLD], [0.21, 2.6, 2.85, 0xfff4e0], [0.34, 0.26, 4.22, GOLD]] as const) st.push([C(r, r, h, X, yy, Z, 10), c]);
      tl.push([K(2.9, 0.82, 0.14, 0, 0.80, 0, 0.03).rotateY(-am + Math.PI / 2).translate(Math.cos(am) * 3.72, 0, Math.sin(am) * 3.72), 0xffffff]); st.push([C(0.07, 0.07, 0.4, 0, 0, 0, 6).rotateZ(Math.PI / 2).rotateY(-am).translate(Math.cos(am) * 3.95, 0.95, Math.sin(am) * 3.95), GOLD], [K(0.7, 0.24, 0.6, 0, 0, 0, 0.05).rotateY(-am).translate(Math.cos(am) * 4.4, 0.52, Math.sin(am) * 4.4), 0xf0d4ac]);
      { const w = 2 * 3.75 * Math.sin(Math.PI / 8), sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(-w / 2, 1.3); sh.lineTo(w / 2, 1.3); sh.lineTo(w / 2, 0); for (let q = 1; q < 10; q++) { const t = (q / 10) * Math.PI, c = Math.cos(t); sh.lineTo(c * (w / 2 - 0.14), Math.sin(t) * 0.95 * (1 + 0.2 * (1 - Math.abs(c)))); } sh.lineTo(-w / 2, 0); wd.push([new THREE.ExtrudeGeometry(sh, { depth: 0.24, bevelEnabled: false }).translate(0, 4.3, -0.12).rotateY(-am + Math.PI / 2).translate(Math.cos(am) * 3.46, 0, Math.sin(am) * 3.46), k % 2 ? 0x1f9a94 : 0x2f6fc8]); }
      rf.push([new THREE.ConeGeometry(5.4, 1.5, 2, 1, true, a, Math.PI / 4).translate(0, 6.42, 0), k % 2 ? 0x7f9cc8 : 0x6484b4], [new THREE.SphereGeometry(2.0, 3, 6, a, Math.PI / 4, 0, Math.PI / 2).scale(1, 1.05, 1).translate(0, 7.0, 0), k % 2 ? 0x8fb0dc : 0x6f92c4]);
    }
    wd.push([oct(5.45, 5.3, 0.24, 5.66), 0xb8502c], [oct(5.5, 5.5, 0.08, 5.8), GOLD]); rf.push([C(2.1, 2.2, 0.4, 0, 7.0, 0, 16), CREAM], [S(0.24, 0, 9.2, 0, 1, 1, 1, 8, 6), GOLD], [S(0.16, 0, 9.55, 0, 1, 1, 1, 8, 6), GOLD], [new THREE.TorusGeometry(0.26, 0.06, 6, 12, 4.6).rotateZ(2.41).translate(0, 9.98, 0), GOLD]);
    put('stone', st, fm, { ground: 0 }); put('iznik', tl, fm); put('wood', wd, fm, { k: 0.3 }); put('noise', rf, fm, { k: 0.3, floor: 0.5 });
    { const w = seaPlane(this.scene, new THREE.Vector3(0.25, 1, 0.15).normalize(), { size: 1, deep: 'vec3(0.02, 0.34, 0.58)', mid: 'vec3(0.06, 0.58, 0.78)', lite: 'vec3(0.35, 0.88, 0.92)' }); this.water = w.material as THREE.ShaderMaterial; w.geometry.dispose(); (w as THREE.Mesh).geometry = new THREE.CircleGeometry(3.7, 8).rotateX(-Math.PI / 2).rotateY(Math.PI / 8 * 0).applyMatrix4(fm).translate(0, 1.36 * 1.45, 0); trackCull(w, seg, 300); }
    // bahçe: çimen halka, çiçek kuşağı, taş yol
    const flat = (a: number, b: number, yy: number, m: THREE.Material) => mesh(new THREE.RingGeometry(a, b, 40).rotateX(-Math.PI / 2).translate(fx, yy, fz), m); flat(7.4, 9.2, 0.03, own('grass', 0.25)); flat(9.2, 10.6, 0.05, own('flowers', 0.25)); flat(10.6, 11.6, 0.03, own('grass', 0.25)); flat(11.6, 12.6, 0.04, own('stone', 0.4, 0xffe8d0));
    const edge: Part[] = []; for (let k = 0; k < 44; k++) { const a = (k / 44) * Math.PI * 2; for (const r of [7.35, 11.6]) edge.push([K(0.30, 0.34, (r * Math.PI * 2) / 45, fx + Math.cos(a) * r, 0.1, fz + Math.sin(a) * r, 0.06, 0.02).translate(-fx - Math.cos(a) * r, 0, -fz - Math.sin(a) * r).rotateY(-a).translate(fx + Math.cos(a) * r, 0, fz + Math.sin(a) * r), k % 2 ? 0xfff0d8 : 0xe0b48c]); } put('stone', edge, M, { k: 0.1, ground: 0 });
    // çınarlar ve avlu eşyaları
    const set = treeSet(this.uTime), spots: TreeSpot[] = []; for (const [tx, tz] of [[-W / 2 + 6, -D / 2 + 6], [W / 2 - 6, -D / 2 + 6], [fx + 7, fz - 6], [fx - 6, fz + 7], [fx + 20, fz + 14], [fx + 34, fz - 2]]) if (this.free(cx + tx, cz + tz, 3)) spots.push({ x: cx + tx, y: gy, z: cz + tz, s: 2.7, k: 0 }); for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283 + 0.4; spots.push({ x: cx + fx + Math.cos(a) * 11.1, y: gy, z: cz + fz + Math.sin(a) * 11.1, s: 0.62, k: k % 2 ? 1 : 3 }); }
    plantTrees(this.scene, set, spots); let q = 0;
    const cafe = bakeParts([[C(0.75, 0.75, 0.08, 0, 0.78, 0, 14), 0xfff0d8], [C(0.08, 0.3, 0.76, 0, 0.38, 0, 8), 0x8a4a28], [C(0.12, 0.12, 3.2, 0, 1.6, 0, 7), 0x8a4a28], ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => [new THREE.ConeGeometry(1.9, 0.75, 1, 1, false, (k / 8) * Math.PI * 2, Math.PI / 4).translate(0, 3.3, 0), k % 2 ? CREAM : RED] as Part), ...[0, 1, 2, 3].flatMap((k) => { const a = k * 1.57 + 0.4, X = Math.cos(a) * 1.35, Z = Math.sin(a) * 1.35; return [[K(0.5, 0.1, 0.5, X, 0.46, Z, 0.03), [0xe0352b, 0x1f9a8a, 0xffc02a, 0x2f6fc8][k]], [K(0.38, 0.42, 0.38, X, 0.21, Z, 0.04), 0x9a5a30], [C(0.05, 0.04, 0.12, X * 0.3, 0.88, Z * 0.3, 6), 0xe8401c]] as Part[]; })], { ground: 0 });
    for (let gx = -W / 2 + 7; gx < W / 2 - 6; gx += 6.5) for (let gz = -D / 2 + 7; gz < D / 2 - 5; gz += 6.5) { q++; const x = gx + ((q * 37) % 20) / 10 - 1, z = gz + ((q * 53) % 20) / 10 - 1; if (Math.hypot(x - fx, z - fz) < 15 || !this.free(cx + x, cz + z, 3.4)) continue; const k = (q * 7) % 5, yw = q * 1.7; if (k < 2) addG('noise', cafe, L(x, 0, z, yw)); else if (k === 2) { const p: Part[] = [[C(0.62, 0.42, 0.8, 0, 0.4, 0, 10), 0xd8703c], [C(0.7, 0.66, 0.14, 0, 0.8, 0, 10), 0xf09050]]; put('noise', p, L(x, 0, z), { ground: 0 }); spots.length = 0; plantTrees(this.scene, set, [{ x: cx + x, y: gy + 0.6, z: cz + z, s: 0.55, k: 3 }], q); } else addG('noise', this.goodsGeo((['carpet', 'copper', 'plate', 'tea'] as Goods[])[q % 4], q % 6), L(x, 0, z, yw)); }
  }
  private lampK(p: THREE.Vector3, c: number, key: string, s0: number, s1: number, s = 1) { const l = this.lampGeo(c), m = new THREE.Matrix4().makeScale(s, s, s).setPosition(p); this.batch.add('lamp', l.glass, m, key, s0, s1); this.batch.add('noise', l.brass, m, key, s0, s1); }
  /** pistten r metre açık mı */
  private free(x: number, z: number, r: number) { const T = this.T; for (let i = 0; i < T.n; i += 2) if ((x - T.x[i]) ** 2 + (z - T.z[i]) ** 2 < (T.w[i] / 2 + r) ** 2) return false; return true; }

  /** kemerli çarşı kapıları: taş takı, çini kuşak, yeşil kitabe; kapı boyunca kapalı taş geçit */
  private gates() {
    const T = this.T; let last = -99;
    for (let i = 0; i < T.n; i++) {
      if (!(T.flags[i] & F_GATE) || i - last < 30) continue; last = i; let e = i; while (T.flags[this.W(e + 1)] & F_GATE) e++;
      const g = new THREE.Group(), r = T.w[i] / 2 + 1.9, W = r + SHOP_D + 1.2, H = FAC_H + 5.5, sh = new THREE.Shape(); sh.moveTo(-W, -0.2); sh.lineTo(-W, H - 1); sh.lineTo(-W * 0.5, H); sh.lineTo(W * 0.5, H); sh.lineTo(W, H - 1); sh.lineTo(W, -0.2); sh.lineTo(r, -0.2); sh.lineTo(r, 4.4); for (let k = 1; k < 20; k++) { const t = (k / 20) * Math.PI; sh.lineTo(Math.cos(t) * r, 4.4 + Math.sin(t) * r * 0.62); } sh.lineTo(-r, 4.4); sh.lineTo(-r, -0.2); sh.lineTo(-W, -0.2);
      const M = new THREE.Matrix4().makeRotationY(-this.yaw(i) + Math.PI / 2).setPosition(T.x[i], T.y[i], T.z[i]), st: Part[] = [[new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }).translate(0, 0, -0.8), 0xf4dcb4]];
      for (let k = 0; k < 15; k++) { const t = ((k + 0.5) / 15) * Math.PI, key = k === 7, b = K(1.0, (Math.PI * r) / 17, 2.1, 0, 0, 0, 0.1, 0.03); if (key) b.scale(1.4, 1.15, 1.08); st.push([b.rotateZ(t).translate(Math.cos(t) * (r + 0.36), 4.4 + Math.sin(t) * (r * 0.62 + 0.36), 0), key ? GOLD : k % 2 ? CREAM : RED]); }
      for (const s of [-1, 1]) { for (let k = 0; k < 4; k++) st.push([K(1.3 - (k % 2) * 0.08, 1.1, 2.1, s * (r + 0.6), 0.5 + k * 1.1, 0, 0.1, 0.03), k % 2 ? ROSE : STONE]); st.push([K(1.5, 0.3, 2.3, s * (r + 0.6), 4.5, 0, 0.06), GOLD]); }
      const k0 = Math.floor(i / SEG), a0 = k0 * SEG, a1 = (k0 + 1) * SEG, ky = this.key(i); this.batch.put('stone', st, M, { ground: -0.2, k: 0.4 }, ky, a0, a1);
      this.batch.put('iznik', [-1, 1].flatMap((s) => [-1, 1].map((q) => [K(1.7, 2.6, 0.14, s * (W - 1.55), 6.6, q * 0.82, 0.03), 0xffffff] as Part)), M, {}, ky, a0, a1); this.batch.put('noise', [-1, 1].flatMap((s) => [-1, 1].flatMap((q) => [[K(1.95, 0.16, 0.24, s * (W - 1.55), 7.95, q * 0.84, 0.03), GOLD], [K(1.95, 0.16, 0.24, s * (W - 1.55), 5.25, q * 0.84, 0.03), GOLD]] as Part[])), M, {}, ky, a0, a1);
      for (const s of [-1, 1]) { const b = signBoard(this.tex, 'KAPALIÇARŞI', 8.2, 1.7, '#176a43', '#ffe28a'); b.position.set(0, H - 1.15, s * 1.0); if (s < 0) b.rotation.y = Math.PI; g.add(b); }
      g.position.set(T.x[i], T.y[i], T.z[i]); g.rotation.y = -this.yaw(i) + Math.PI / 2; this.scene.add(g);
      // geçit: yan duvarlar ve basık tonoz
      const q = new Geo(), n = 10, pt = (ii: number, t: number, wall = 0): V3 => { const rr = T.w[this.W(ii)] / 2 + 1.9, c = Math.cos(t) * rr; return this.P(ii, c, wall ? wall - 1 : 4.4 + Math.sin(t) * rr * 0.62); };
      for (let ii = i - 2; ii < e + 3; ii++) { const u0 = ii / 3.4, u1 = (ii + 1) / 3.4; for (let k = 0; k < n; k++) { const t0 = (k / n) * Math.PI, t1 = ((k + 1) / n) * Math.PI; q.quad(pt(ii, t1), pt(ii + 1, t1), pt(ii + 1, t0), pt(ii, t0), [u0, 1.3 + (k + 1) * 0.35], [u1, 1.3 + (k + 1) * 0.35], [u1, 1.3 + k * 0.35], [u0, 1.3 + k * 0.35]); } q.quad(pt(ii, 0), pt(ii + 1, 0), pt(ii + 1, 0, 0.8), pt(ii, 0, 0.8), [u0, 1.3], [u1, 1.3], [u1, 0], [u0, 0]); q.quad(pt(ii + 1, Math.PI), pt(ii, Math.PI), pt(ii, Math.PI, 0.8), pt(ii + 1, Math.PI, 0.8), [u1, 1.3], [u0, 1.3], [u0, 0], [u1, 0]); }
      const me = new THREE.Mesh(q.build(), new THREE.MeshLambertMaterial({ map: TX.stone, color: 0xffe0bc, side: THREE.DoubleSide })); this.scene.add(me); trackCull(me, { s0: i - 4, s1: e + 4, len: this.track.L, reach: REACH }, 420);
    }
  }

  /** sokak ortasında asılı Osmanlı fenerleri (her iki açıklıkta) */
  private streetLanterns() {
    const T = this.T, body = lanternGeo().scale(1.9, 1.9, 1.9), glow = bakeParts([[C(0.42, 0.36, 0.86, 0, 0, 0, 6), 0xffd68a]], { k: 0, floor: 1 }), rod = bakeParts([[C(0.03, 0.03, 1.5, 0, 2.0, 0, 5), 0x8a5a2a], [new THREE.TorusGeometry(0.34, 0.035, 5, 10).rotateX(Math.PI / 2).translate(0, 1.32, 0), GOLD], [cone(0.12, 0.4, 0, 0, 0, 6).rotateX(Math.PI).translate(0, -0.95, 0), GOLD]], { k: 0 });
    for (let i = BAY; i < T.n; i += BAY * 2) {
      if (!this.street(i) || (T.flags[i] & F_BRIDGE) || this.inHall(i)) continue;
      const crown = FAC_H + (this.half(i) + SHOP_D) * 0.5, p = this.V(i, 0, crown - 2.6), m = new THREE.Matrix4().makeRotationY(i).setPosition(p); this.add('noise', body, m, i); this.add('lamp', glow, m, i); this.add('noise', rod, m, i);
    }
  }

  /** dükkân önlerinde alışveriş yapan martılar ve kediler */
  private shoppers() {
    const T = this.T, spots: CritterSpot[] = [];
    for (let i = 0; i < T.n; i += this.mobile ? 8 : 5) {
      const f = T.flags[i]; if (f & F_BRIDGE) continue;
      const hall = f & (F_HALL | F_HAN);
      for (const sd of [-1, 1]) {
        if (((i / 5) | 0) % 3 === (sd > 0 ? 0 : 1)) continue;
        const d = sd * (this.half(i) + (hall ? 3 + (i % 5) : 1.0)), p = this.P(i, d, 0);
        spots.push({ p: new THREE.Vector3(p[0], p[1], p[2]), yaw: Math.atan2(-T.tx[i] * sd, T.tz[i] * sd), k: (i + (sd > 0 ? 1 : 0)) % 3 });
      }
    }
    critterCrowd(this.scene, spots, this.uTime, this.uPlayer, !this.mobile);
  }
}
