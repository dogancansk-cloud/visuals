// Filo: bütün araç modellerinin listesi (ölçü, kütle, renk dağılımı, ne sıklıkta görüldüğü) ve toplu çizimi.
// Her model üç ayrıntı düzeyinde, ilk gerektiğinde kurulur; aynı model ve düzeydeki araçlar tek çizimdir. Gölge hep sade modelden düşer.
import * as THREE from 'three';
import { buildCar, carStyle } from './cars';
import * as H from './heavy';
import { moto, type MotoKind } from './moto';
import { boxS, rbox, bone, RGB, BLACK, PLASTIC, M, type Kit, type Lod, type Model } from './carkit';
import { bodyMaterial, paneMaterial, type Dim } from './carmat';
import { LITE } from './carmodel';
import { izle, type Izli } from '../ortak';

/** araç türleri (trafik kuralları bunlara göre): 0 otomobil, 1 otobüs, 2 taksi, 3 minibüs/panelvan, 4 kamyon, 5 motosiklet, 6 polis, 7 ambulans, 8 itfaiye, 9 çöp kamyonu */
export interface FleetModel {
  id: string; kind: number; len: number; hw: number; h: number; mass: number; acc: number; sf: number;
  /** renkler ve ağırlıkları */
  col: [string, number][];
  /** trafikte ve park yerinde görülme ağırlığı (kendi türü içinde) */
  w: number; park: number;
  /** 0 yok, 1 otobüs hattı, 2 dolmuş/minibüs, 3 taksi */
  svc: number;
  /** yolcu kapılarının araç boyunca yeri */
  doors: number[];
  /** körüklü otobüs: arka bölümün modeli */
  tail?: string;
  d: Dim; make: (l: Lod) => Model;
}
// İstanbul'da araçların çoğu beyaz, gri ve siyah; canlı renk azdır
const C0: [string, number][] = [['#f1f1ee', 34], ['#8b8f94', 13], ['#17181b', 13], ['#c3c6c9', 12], ['#3c4046', 9], ['#16294f', 6], ['#8a1418', 5], ['#2a5a9a', 3], ['#b7a88a', 2], ['#5a2f22', 1], ['#27402f', 1], ['#c2551d', 1]];
const WH: [string, number][] = [['#f1f1ee', 1]];
const BLUE = RGB(0.012, 0.05, 0.3), BLUEL = RGB(0.02, 0.06, 0.34), REDL = RGB(0.32, 0.015, 0.012), SIGN = RGB(0.86, 0.78, 0.5);
/** taksi: tavanda ışıklı tabela, kapılarda damalı şerit */
const taxiKit = (z: number, y: number, z0: number) => (K: Kit) => {
  const r = K.B.roofY(z, 0), h = 0.13; K.add(rbox(0.5, 0.025, 0.2, 0.01, 0, r + 0.012, z, BLACK, M.gloss), rbox(0.46, h, 0.15, 0.03, 0, r + 0.02 + h / 2, z, SIGN, M.taxi, 0, K.near ? 2 : 1)); if (!K.lod) return;
  for (const e of [1, -1]) { const q = z + e * 0.0775, a = r + 0.038, b = r + 0.13; K.decal(e > 0 ? [[-0.2, a, q], [0.2, a, q], [0.2, b, q], [-0.2, b, q]] : [[0.2, a, q], [-0.2, a, q], [-0.2, b, q], [0.2, b, q]], [0, 0, e], 'taksi', M.litDecal); }
  const n = 5, w = 0.3; for (const s of [1, -1] as const) for (let i = 0; i < n; i++) K.text(s, z0 + (i - (n - 1) / 2) * w, y, w, w / 4, 'check', 0.007);
};
/** polis: mavi kuşak, yazılar, tepe lambası */
const policeKit = (z: number, y: number, bar: number) => (K: Kit) => {
  K.side((s, t) => [-1.42 + 2.7 * s + (t - 0.5) * 0.12, y - 0.11 + t * 0.22], BLUE, M.gloss, 0.005, 14, 2); const r = K.B.roofY(bar, 0);
  if (K.lod) for (const s of [1, -1] as const) { K.text(s, z, y, 0.72, 0.18, 'polis', 0.014); K.text(s, -1.62, y + 0.12, 0.3, 0.13, '155', 0.012); }
  K.add(rbox(1.16, 0.05, 0.3, 0.02, 0, r + 0.045, bar, PLASTIC, M.gloss), rbox(0.5, 0.1, 0.25, 0.04, 0.31, r + 0.11, bar, BLUEL, M.blue, 0, K.near ? 2 : 1), rbox(0.5, 0.1, 0.25, 0.04, -0.31, r + 0.11, bar, REDL, M.red, 0, K.near ? 2 : 1), rbox(0.12, 0.08, 0.22, 0.02, 0, r + 0.1, bar, PLASTIC, M.gloss));
  if (K.near) { for (const s of [-1, 1]) K.add(rbox(0.08, 0.045, 0.02, 0.01, s * 0.2, 0.6, K.L + 0.012, s > 0 ? BLUEL : REDL, s > 0 ? M.blue : M.red)); K.add(bone([0.45, r - 0.03, -1.1], [0.47, r + 0.5, -1.3], 0.005, 0.002, PLASTIC, M.trim, 4)); K.band(-1, boxS(0, 0.62, 0.955, 1.0), BLUE, M.gloss, 0.008, 6, 1); }
};
const LIST: FleetModel[] = [], BYID = new Map<string, FleetModel>();
const def = (id: string, kind: number, make: (l: Lod) => Model, d: Dim, h: number, mass: number, acc: number, sf: number, w: number, park: number, col: [string, number][] = C0, o: { svc?: number; doors?: number[]; tail?: string } = {}) => { const m: FleetModel = { id, kind, len: d.hl * 2, hw: d.hw, h, mass, acc, sf, col, w, park, svc: o.svc ?? 0, doors: o.doors ?? [-0.35], tail: o.tail, d, make }; LIST.push(m); BYID.set(id, m); return m; };
const car = (id: string, h: number, mass: number, acc: number, w: number, park: number, col = C0, sf = 1) => def(id, 0, (l) => buildCar(id, l), carStyle(id).d, h, mass, acc, sf, w, park, col);
const rig = (id: string, kind: number, make: (l: Lod) => H.Rig, h: number, mass: number, acc: number, sf: number, w: number, park: number, col: [string, number][], o: { svc?: number; doors?: number[]; tail?: string } = {}) => def(id, kind, make, make(0).dim, h, mass, acc, sf, w, park, col, o);
/** modelleri tanımlar (insan modelleri yüklendikten sonra bir kez) */
export function fleetModels(): FleetModel[] {
  if (LIST.length) return LIST;
  car('sedan', 1.47, 1350, 2.2, 25, 25); car('hatch', 1.47, 1200, 2.2, 25, 27); car('city', 1.5, 980, 2.0, 7, 10); car('suv', 1.66, 1550, 2.2, 20, 18); car('combi', 1.84, 1450, 1.9, 8, 8);
  car('cargo', 1.84, 1500, 1.9, 6, 4, [['#f1f1ee', 8], ['#c3c6c9', 1], ['#8b8f94', 1]]); car('old', 1.39, 1020, 1.6, 4, 7, [['#e9e5d8', 4], ['#8f2f22', 2], ['#6d7f8c', 2], ['#3f5d4a', 2], ['#35608c', 2], ['#c9b48a', 2]], 0.88);
  car('vip', 1.9, 2300, 2.1, 5, 2, [['#121315', 8], ['#f1f1ee', 2], ['#3c4046', 2]]); car('sport', 1.3, 1450, 4.2, 2, 2, [['#a11216', 3], ['#121315', 3], ['#f1f1ee', 2], ['#8b8f94', 2], ['#174f9e', 2]], 1.12); car('pickup', 1.81, 2000, 2.0, 5, 4, [['#f1f1ee', 4], ['#3c4046', 3], ['#17181b', 2], ['#c3c6c9', 2], ['#8a1418', 1], ['#24384f', 1]]);
  rig('citybus', 1, H.cityBus, 3.2, 11500, 1.15, 0.85, 50, 0, [['#c81f1f', 5], ['#d9a413', 4], ['#1f7f7a', 2], ['#2a5fa3', 1]], { svc: 1, doors: [4.95, 0.25] });
  rig('artic', 1, H.articFront, 3.2, 16000, 1.0, 0.82, 16, 0, [['#c81f1f', 2], ['#d9a413', 4], ['#1f7f7a', 1]], { svc: 1, doors: [4.15, -0.55], tail: 'articR' }); rig('articR', -1, H.articRear, 3.2, 6000, 1, 1, 0, 0, WH, { doors: [1.55] });
  rig('midi', 1, H.midiBus, 3.0, 8000, 1.3, 0.9, 22, 0, [['#5aa3c8', 5], ['#f1f1ee', 1], ['#2f8f6a', 1]], { svc: 1, doors: [3.25, -0.3] });
  rig('coach', 1, H.coach, 3.7, 14000, 1.15, 0.95, 10, 0, [['#f1f1ee', 6], ['#c3c6c9', 2], ['#16294f', 1], ['#17181b', 1]], { doors: [5.1] }); rig('opentop', 1, H.openTop, 4.0, 13000, 1.05, 0.8, 7, 0, [['#b3151a', 1]], { doors: [4.75] });
  const sd = carStyle('sedan').d, cd = carStyle('combi').d, who: [string, 0][] = [['taxi', 0]];
  const tk = taxiKit(-0.32, 0.66, 0), ck = taxiKit(-0.2, 0.72, 0);
  def('taksi', 2, (l) => buildCar('sedan', l, { who, add: tk }), sd, 1.65, 1350, 2.3, 1.05, 76, 0, [['#eeb200', 1]], { svc: 3 }); def('taksiT', 2, (l) => buildCar('sedan', l, { who, add: tk }), sd, 1.65, 1350, 2.3, 1.05, 12, 0, [['#1aa3a0', 1]], { svc: 3 }); def('taksiC', 2, (l) => buildCar('combi', l, { who, add: ck }), cd, 2.0, 1450, 2.0, 1.0, 12, 0, [['#eeb200', 1]], { svc: 3 });
  const vd = [0.0];
  rig('mini', 3, (l) => H.van('mini', l), 2.62, 3300, 1.7, 0.95, 30, 0, [['#6fa8cf', 5], ['#2f6db3', 2], ['#e9e4d2', 1]], { svc: 2, doors: [0.3] }); rig('dolmus', 3, (l) => H.van('dolmus', l), 2.42, 2900, 1.9, 1.0, 22, 0, [['#eeb200', 1]], { svc: 2, doors: [0.3] }); rig('okul', 3, (l) => H.van('okul', l), 2.62, 3300, 1.7, 0.92, 22, 1, WH, { doors: vd }); rig('kargo', 3, (l) => H.van('kargo', l), 2.5, 2900, 1.8, 0.98, 26, 3, [['#1b3f86', 2], ['#c2551d', 1], ['#7a1420', 1], ['#1f6b4a', 1], ['#3a2360', 1]], { doors: vd });
  rig('branda', 4, (l) => H.lightTruck('branda', l), 2.4, 3300, 1.6, 0.9, 40, 1.5, [['#f1f1ee', 5], ['#2f5d9a', 2], ['#8f2f22', 1], ['#c3c6c9', 1]]); rig('kasa', 4, (l) => H.lightTruck('kasa', l), 2.95, 3800, 1.5, 0.9, 38, 1.5, [['#f1f1ee', 6], ['#c3c6c9', 1], ['#2f5d9a', 1]]); rig('damper', 4, H.dumpTruck, 2.9, 17000, 0.95, 0.8, 14, 0, [['#d9861a', 4], ['#f1f1ee', 2], ['#b3261e', 2], ['#2f5d9a', 1]]);
  const mk = (id: MotoKind, w: number, park: number, col: [string, number][], acc = 3.1, sf = 1.12) => rig(id, 5, (l) => moto(id, l), 1.74, id === 'tur' ? 330 : 230, acc, sf, w, park, col, { doors: [0] });
  mk('kurye', 56, 5, [['#d0281f', 3], ['#eeb200', 2], ['#5b2a86', 3], ['#1f8f56', 2], ['#e0701c', 2], ['#1b4f8f', 1]]); mk('maxi', 16, 6, [['#e6e6e2', 3], ['#2a2c30', 3], ['#7a8088', 2], ['#1b3f86', 1]]); mk('klasik', 8, 5, [['#7fb5a8', 2], ['#e9e4d2', 2], ['#b3261e', 1], ['#8fb0c9', 1]], 2.6, 1.02); mk('sokak', 13, 4, [['#17181b', 3], ['#1b4f8f', 2], ['#a11216', 2], ['#5a5f66', 1]], 3.8, 1.2); mk('tur', 7, 2, [['#b9bcbf', 2], ['#2a2c30', 2], ['#a11216', 1]], 3.6, 1.15);
  def('polis', 6, (l) => buildCar('sedan', l, { who: [['police', 0]], add: policeKit(-0.28, 0.66, -0.35) }), sd, 1.65, 1500, 3.2, 1, 1, 0, WH, { doors: [0] }); def('polisS', 6, (l) => buildCar('suv', l, { who: [['police', 0]], add: policeKit(-0.28, 0.78, -0.35) }), carStyle('suv').d, 1.85, 1750, 3.0, 1, 0.6, 0, WH, { doors: [0] });
  rig('ambulans', 7, (l) => H.van('amb', l), 2.79, 3400, 2.5, 1, 1, 0, WH, { doors: [0] }); rig('itfaiye', 8, H.fireTruck, 3.1, 14000, 1.7, 1, 1, 0, [['#b8140f', 1]], { doors: [0] }); rig('cop', 9, H.garbageTruck, 3.05, 14500, 1.0, 1, 1, 0, WH, { doors: [0] });
  return LIST;
}
export const modelById = (id: string) => BYID.get(id)!;
/** ağırlıklı seçim. r: 0-1 rastgele sayı */
function choose<T>(a: T[], w: (t: T) => number, r: number): T { let s = 0; for (const x of a) s += w(x); let k = r * s; for (const x of a) { k -= w(x); if (k <= 0) return x; } return a[a.length - 1]; }
export const pickModel = (kind: number, r = Math.random()) => choose(LIST.filter((m) => m.kind === kind), (m) => m.w, r);
let parkL: FleetModel[] | null = null;
export const pickParked = (r: number) => choose((parkL ??= LIST.filter((m) => m.park > 0)), (m) => m.park, r);
export const pickColor = (m: FleetModel, r = Math.random()) => choose(m.col, (c) => c[1], r)[0];

// ---------- çizim ----------
/** küçültülmüş geometri: normal 8 bit, renk ve malzeme 16 bit (bellek yarıya iner) */
export interface Packed { n: number; pos: Float32Array; nor: Int8Array; col: Uint16Array; mat: Uint16Array }
export function packArrays(g: THREE.BufferGeometry): Packed {
  const n = g.attributes.position.count, N = g.attributes.normal.array, C = g.attributes.color.array, A = g.attributes.aMat.array, hf = THREE.DataUtils.toHalfFloat;
  const nor = new Int8Array(n * 4), col = new Uint16Array(n * 4), mat = new Uint16Array(n * 4), memo = new Map<number, number>(), h = (v: number) => { let r = memo.get(v); if (r === undefined) memo.set(v, (r = hf(v))); return r; };
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { nor[i * 4 + k] = Math.max(-127, Math.min(127, Math.round(N[i * 3 + k] * 127))); col[i * 4 + k] = h(C[i * 3 + k]); } for (let k = 0; k < 4; k++) mat[i * 4 + k] = h(A[i * 4 + k]); }
  return { n, pos: g.attributes.position.array as Float32Array, nor, col, mat };
}
function unpack(p: Packed): THREE.BufferGeometry {
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(p.pos, 3)); o.setAttribute('normal', new THREE.BufferAttribute(p.nor, 4, true)); const b = new THREE.Float16BufferAttribute(0, 4); b.array = p.mat; (b as { count: number }).count = p.n;
  // renk 4 kanallı tamponda tutulur ama 3 kanal okunur (three.js dördüncüyü saydamlık saymasın)
  const ib = new THREE.InterleavedBuffer(p.col, 4); (ib as unknown as { isFloat16BufferAttribute: boolean }).isFloat16BufferAttribute = true; o.setAttribute('color', new THREE.InterleavedBufferAttribute(ib, 3, 0)); o.setAttribute('aMat', b); return o;
}
interface Built { id: string; l: Lod; body: Packed; glass: Packed | null }
/** modelleri arka planda kuran yardımcı (fleetload.ts) */
export interface Remote { ask: (id: string, l: Lod) => void; done: ((b: Built) => void) | null; fail: ((e: string) => void) | null }
interface Slot { body: THREE.InstancedMesh; glass: THREE.InstancedMesh | null; n: number; at: THREE.InstancedBufferAttribute[]; used: number; id: string }
const CAP = (k: number, l: number) => (k === 0 ? [90, 34, 12][l] : k === 1 || k === -1 ? [14, 10, 5][l] : k === 2 ? [30, 16, 8][l] : k >= 6 ? 6 : [24, 14, 7][l]);
/** çizilecek araç: modeli, son düzeyi, rengi, göçükleri [x, z, derinlik, tohum] × 2 */
export interface Veh extends Izli { m: FleetModel; lod: number; col: THREE.Color; dent: Float32Array }
/** kendi kendine duran araç (vapur güvertesinde, tamircide): yeri mt ile verilir, trafikle birlikte çizilir */
export interface Still extends Veh { mt: THREE.Matrix4; id: number }
export function still(id: string, color?: string): Still { fleetModels(); const m = modelById(id); return { m, lod: 0, col: new THREE.Color(color ?? pickColor(m)), dent: new Float32Array(8), mt: new THREE.Matrix4(), id: Math.random() }; }
export class Fleet {
  readonly group = new THREE.Group(); private slots = new Map<string, (Slot | null)[]>(); private queue: [FleetModel, Lod][] = []; private asked = new Set<string>(); private cast = new Map<string, THREE.InstancedMesh>(); private nCast = new Map<string, number>();
  private blob: THREE.InstancedMesh; private nb = 0; private eye = new THREE.Vector3(); private fr = new THREE.Frustum(); private fr2 = new THREE.Frustum(); private two = false; private pm = new THREE.Matrix4(); private sp = new THREE.Sphere(); private hasCam = false; private wait = 0; private T = new THREE.Matrix4(); private SC = new THREE.Vector3();
  /** near: en ayrıntılı düzeyin uzaklığı (0: hiç), mid: orta düzeyin; shadow: gölge düşüren araçların uzaklığı; max: çizim uzaklığı */
  constructor(private o: { near: number; mid: number; shadow: number; max: number }) {
    const cv = document.createElement('canvas'); cv.width = 64; cv.height = 128; const c = cv.getContext('2d')!, im = c.createImageData(64, 128); for (let y = 0; y < 128; y++) for (let x = 0; x < 64; x++) { const u = Math.abs((x + 0.5) / 32 - 1), v = Math.abs((y + 0.5) / 64 - 1), a = Math.max(0, 1 - Math.max(0, (u - 0.5) / 0.5) ** 1.3) * Math.max(0, 1 - Math.max(0, (v - 0.72) / 0.28) ** 1.3), k = (y * 64 + x) * 4; im.data[k + 3] = 255 * a * a; } c.putImageData(im, 0, 0);
    const m = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), color: 0x000000, transparent: true, opacity: 0.62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -8 }); m.blending = THREE.CustomBlending; m.blendSrc = THREE.SrcAlphaFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor; m.blendSrcAlpha = THREE.ZeroFactor; m.blendDstAlpha = THREE.OneFactor;
    this.blob = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0.05, 0), m, 200); this.blob.frustumCulled = false; this.blob.renderOrder = 2; this.blob.count = 0; this.group.add(this.blob);
  }
  private make(m: FleetModel, l: Lod): Built { const g = m.make(l); return { id: m.id, l, body: packArrays(g.body), glass: g.glass ? packArrays(g.glass) : null }; }
  private install(g: Built) {
    const m = modelById(g.id), l = g.l, body = unpack(g.body), cap = CAP(m.kind, l), at = ['aDyn', 'aBody', 'aDent', 'aDent2', 'aHiz'].map((k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); a.setUsage(THREE.DynamicDrawUsage); body.setAttribute(k, a); return a; });
    const mk = (q: THREE.BufferGeometry, mat: THREE.Material) => { const e = new THREE.InstancedMesh(q, mat, cap); e.count = 0; e.visible = false; e.frustumCulled = false; e.receiveShadow = true; e.castShadow = false; e.matrixAutoUpdate = false; this.group.add(e); return e; };
    const b = mk(body, bodyMaterial(m.d, l === 2, true, l === 0)); b.instanceMatrix.setUsage(THREE.DynamicDrawUsage); b.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3); b.instanceColor.setUsage(THREE.DynamicDrawUsage);
    let e: THREE.InstancedMesh | null = null; if (g.glass) { const q = unpack(g.glass); at.forEach((a, i) => q.setAttribute(['aDyn', 'aBody', 'aDent', 'aDent2', 'aHiz'][i], a)); e = mk(q, paneMaterial(m.d)); e.instanceMatrix = b.instanceMatrix; e.instanceColor = b.instanceColor; e.renderOrder = 6; }
    let L = this.slots.get(m.id); if (!L) this.slots.set(m.id, (L = [null, null, null])); L[l] = { body: b, glass: e, n: 0, at, used: this.clock, id: m.id };
    if (l === 0) { // gölge: yalnız gölge haritasına çizilir (ana görüntüde köşe sayısı sıfır)
      const sg = new THREE.BufferGeometry(); sg.setAttribute('position', body.attributes.position); sg.setDrawRange(0, 0); const s = new THREE.InstancedMesh(sg, SHM, CAP(m.kind, 0)); s.count = 0; s.visible = false; s.frustumCulled = false; s.castShadow = true; s.matrixAutoUpdate = false; s.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      s.onBeforeShadow = () => { sg.setDrawRange(0, Infinity); }; s.onAfterShadow = () => { sg.setDrawRange(0, 0); }; this.group.add(s); this.cast.set(m.id, s);
    }
  }
  /** sade düzeyler ve en sık görülen modeller baştan kurulur (yükleme ekranında); kalanlar arka planda */
  preload(remote: Remote | null) {
    this.remote = remote; const put = (m: FleetModel, l: Lod) => { this.install(this.make(m, l)); this.asked.add(m.id + l); }; for (const m of fleetModels()) put(m, 0); for (const id of ['sedan', 'hatch', 'suv', 'taksi', 'kurye', 'citybus']) put(modelById(id), 1);
    { // en ayrıntılı düzeyin malzemeleri de baştan hazırlansın (ilk yakın araçta takılmasın): görünmeyen iki örnek
      const m = modelById('sedan'), g = this.slots.get('sedan')![0]!.body.geometry; for (const q of [bodyMaterial(m.d, true), paneMaterial(m.d)]) { const e = new THREE.InstancedMesh(g, q, 1); e.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(3), 3); e.visible = false; this.group.add(e); } }
    if (remote) { remote.done = (b) => { this.flight--; this.ready.push(b); }; remote.fail = (e) => { console.warn('araç modelleri arka planda kurulamadı', e); if (!this.remote) return; this.remote = null; for (const k of this.sent) this.queue.push([modelById(k.slice(0, -1)), Number(k.slice(-1)) as Lod]); this.sent.clear(); }; }
    if (!LITE.on && remote) { const L = [...fleetModels()].sort((a, b) => (b.kind === 0 ? b.w : 0) - (a.kind === 0 ? a.w : 0)); for (const l of [1, 2] as Lod[]) for (const m of L) this.want(m, l); }
  }
  private remote: Remote | null = null; private ready: Built[] = []; private flight = 0; private sent = new Set<string>();
  /** modeli sıraya koyar; now: hemen gerekli (sıranın önüne geçer) */
  want(m: FleetModel, l: Lod, now = false) { const k = m.id + l; if (!this.asked.has(k)) { this.asked.add(k); if (now) this.queue.unshift([m, l]); else this.queue.push([m, l]); } else if (now && this.queue.length > 1) { const i = this.queue.findIndex((q) => q[0] === m && q[1] === l); if (i > 0) this.queue.unshift(this.queue.splice(i, 1)[0]); } }
  /** cam2: ikinci görüş (dikiz aynaları) */
  begin(cam: THREE.Camera | null, cam2: THREE.Camera | null = null) {
    for (const L of this.slots.values()) for (const s of L) if (s) s.n = 0; for (const k of this.cast.keys()) this.nCast.set(k, 0); this.nb = 0;
    this.hasCam = !!cam; if (cam) { this.eye.setFromMatrixPosition(cam.matrixWorld); this.pm.multiplyMatrices((cam as THREE.PerspectiveCamera).projectionMatrix, this.T.copy(cam.matrixWorld).invert()); this.fr.setFromProjectionMatrix(this.pm); }
    this.two = !!cam2; if (cam2) { this.pm.multiplyMatrices((cam2 as THREE.PerspectiveCamera).projectionMatrix, this.T.copy(cam2.matrixWorld).invert()); this.fr2.setFromProjectionMatrix(this.pm); }
  }
  /** mt: gövdenin dünya matrisi; flags/wheel/steer/id, pitch/roll/heave/door: canlı değerler. false: görüş dışında ya da çok uzakta */
  draw(v: Veh, mt: THREE.Matrix4, flags: number, wheel: number, steer: number, id: number, pitch: number, roll: number, heave: number, door: number): boolean {
    const m = v.m, e = mt.elements, dx = e[12] - this.eye.x, dy = e[13] - this.eye.y, dz = e[14] - this.eye.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz), o = this.o; if (d > o.max) return false;
    if (d < o.shadow) { const s = this.cast.get(m.id)!, n = this.nCast.get(m.id)!; if (n < s.instanceMatrix.count) { s.setMatrixAt(n, mt); this.nCast.set(m.id, n + 1); } }
    this.sp.center.set(e[12], e[13] + m.h / 2, e[14]); this.sp.radius = m.len / 2 + 2; if (this.hasCam && !this.fr.intersectsSphere(this.sp) && !(this.two && this.fr2.intersectsSphere(this.sp))) return false;
    if (d < 100 && this.nb < 200) { this.T.copy(mt); if (m.kind === 5) { const E = this.T.elements, l = Math.hypot(E[8], E[10]) || 1, a = E[8] / l, b = E[10] / l; E[0] = b; E[1] = 0; E[2] = -a; E[4] = 0; E[5] = 1; E[6] = 0; } /* yatan motosikletin gölgesi yatmaz */ this.T.scale(this.SC.set(m.hw * 2 + 0.75, 1, m.len + 0.7)); this.blob.setMatrixAt(this.nb++, this.T); }
    const k = Math.min(1.6, Math.max(0.85, Math.sqrt(m.len / 4.4))), hy = (l: number) => (v.lod >= l ? 1.08 : 0.94); let l: Lod = o.near && d < o.near * k * hy(2) ? 2 : d < o.mid * k * hy(1) ? 1 : 0; v.lod = l;
    const L = this.slots.get(m.id)!; if (!L[l]) this.want(m, l, true); while (l > 0 && (!L[l] || L[l]!.n >= CAP(m.kind, l))) l = (l - 1) as Lod; if (o.near && l < 2 && d < o.near * k + 22) this.want(m, 2); // yaklaşan araç önceden hazırlanır
    const s = L[l]; if (!s || s.n >= CAP(m.kind, l)) return false;
    const i = s.n++; s.body.setMatrixAt(i, mt); s.body.setColorAt(i, v.col); const D = v.dent; s.at[0].setXYZW(i, flags, wheel, steer, id); s.at[1].setXYZW(i, pitch, roll, heave, door); s.at[2].setXYZW(i, D[0], D[1], D[2], D[3]); s.at[3].setXYZW(i, D[4], D[5], D[6], D[7]); const z = izle(v, e); s.at[4].setXYZW(i, z[5], z[6], z[7], z[8]); return true;
  }
  end() {
    this.clock++;
    for (const L of this.slots.values()) for (const s of L) { if (!s) continue; const on = s.n > 0; s.body.visible = on; if (s.glass) s.glass.visible = on; if (!on) continue; s.used = this.clock; s.body.count = s.n; if (s.glass) s.glass.count = s.n; const up = (a: THREE.InstancedBufferAttribute) => { a.clearUpdateRanges(); a.addUpdateRange(0, s.n * a.itemSize); a.needsUpdate = true; }; up(s.body.instanceMatrix); up(s.body.instanceColor!); s.at.forEach(up); }
    for (const [k, s] of this.cast) { const n = this.nCast.get(k)!; s.visible = n > 0; s.count = n; if (n) { s.instanceMatrix.clearUpdateRanges(); s.instanceMatrix.addUpdateRange(0, n * 16); s.instanceMatrix.needsUpdate = true; } }
    this.blob.count = this.nb; this.blob.visible = this.nb > 0; this.blob.instanceMatrix.needsUpdate = true;
    if (this.remote) while (this.flight < 2 && this.queue.length) { const q = this.queue.shift()!; this.flight++; this.sent.add(q[0].id + q[1]); this.remote.ask(q[0].id, q[1]); }
    if (--this.wait <= 0 && (this.ready.length || (!this.remote && this.queue.length))) { this.wait = 4; let b = this.ready.shift(); if (b) this.sent.delete(b.id + b.l); else { const q = this.queue.shift()!; b = this.make(q[0], q[1]); } this.install(b); if (LITE.on) this.trim(); }
  }
  private clock = 0;
  /** telefonda bellek: en ayrıntılı modellerden en çok 9'u tutulur, uzun süredir görünmeyen silinir */
  private trim() { const a: Slot[] = []; for (const L of this.slots.values()) if (L[2]) a.push(L[2]); if (a.length < 10) return; a.sort((x, y) => x.used - y.used); const s = a[0]; if (this.clock - s.used < 300) return; for (const m of [s.body, s.glass]) if (m) { this.group.remove(m); m.geometry.dispose(); (m.material as THREE.Material).dispose(); m.dispose(); } this.slots.get(s.id)![2] = null; this.asked.delete(s.id + 2); }
  /** deneme için: çizilen araç ve üçgen sayısı */
  stats() { let n = 0, tri = 0, calls = 0; const lod = [0, 0, 0]; for (const L of this.slots.values()) L.forEach((s, l) => { if (!s || !s.n) return; n += s.n; lod[l] += s.n; calls += s.glass ? 2 : 1; tri += (s.n * (s.body.geometry.attributes.position.count + (s.glass ? s.glass.geometry.attributes.position.count : 0))) / 3; }); return { n, lod, calls, tri: Math.round(tri), queue: this.queue.length + this.flight + this.ready.length }; }
}
const SHM = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide });
/** aygıta göre uzaklıklar */
export const fleetRange = (hi: boolean) => (LITE.on ? { near: 12, mid: 36, shadow: 90, max: 420 } : { near: hi ? 48 : 32, mid: hi ? 130 : 95, shadow: hi ? 150 : 95, max: 700 });
