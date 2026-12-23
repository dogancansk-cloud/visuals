// Trafik ve yayalar: araçlar yol ağında sağdan gider, kavşakta yön seçer, ışıkta durur, öndekini hızına göre izler,
// duran engelin yanından dolaşır, sinyal verir, korna çalar; çarpılınca raydan çıkıp savrulur, sonra yoluna döner.
// Otobüs durakta, dolmuş ve taksi yol kenarında yolcu alır/indirir; motokuryeler araçların arasından geçer;
// polis, ambulans, itfaiye sirenle geçer, ötekiler sağa çekilir. Yayalar kaldırımda yürür, arabadan kaçar,
// kaçamazsa düşer ve kalkar, kornaya döner, kazaya bakar. Hepsi yalnızca oyuncunun çevresinde yaşar.
import * as THREE from 'three';
import { lightAdd } from '../world/night';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Roads, Way } from '../world/roads';
import type { Ground } from '../world/ground';
import type { Signals } from './signals';
import { glowTexture } from '../world/props';
import { obbHit, type Obstacle } from './car';
import { sedanBody, wheelGeom, markAxle, lampGeom, paintMaterial, tag, MATS, CAR, LITE } from './carmodel';
import { sedanInterior } from './interior';
import { vanGeom, busGeom, truckGeom, motoGeom, ambulanceGeom, fireTruckGeom, garbageTruckGeom, fxPatch, type Rig } from './vehicles';
import { Crowd, Actor, MASK, HOLD, type Role } from './crowd';

const SPEED: Record<number, number> = { 1: 16, 2: 13.5, 3: 11.5, 4: 10, 5: 10, 6: 8, 7: 5, 9: 9.5 };
const PAINT = ['#f4f4f2', '#f4f4f2', '#d0d2d4', '#2a2c30', '#1f3b70', '#8a1c1c', '#7d8a93', '#4a5a3a', '#c9b48a', '#9a9ea3'];
// araç türleri: 0 otomobil, 1 otobüs, 2 taksi, 3 minibüs, 4 kamyonet, 5 motokurye, 6 polis, 7 ambulans, 8 itfaiye, 9 çöp kamyonu
const KIND = [
  { len: 4.4, hw: 0.9, mass: 1300, acc: 2.2, sf: 1, colors: PAINT },
  { len: 11.5, hw: 1.27, mass: 11000, acc: 1.15, sf: 0.85, colors: ['#d8322a', '#2f6db3', '#e2b021', '#2f9e97', '#7a4fa3'] },
  { len: 4.4, hw: 0.9, mass: 1300, acc: 2.3, sf: 1.05, colors: ['#f2c200'] },
  { len: 5.2, hw: 0.97, mass: 2200, acc: 1.8, sf: 0.95, colors: ['#f4f4f2', '#e9e4d2', '#2f6db3', '#f4f4f2', '#9aa0a6', '#e2b021'] },
  { len: 5.6, hw: 0.97, mass: 2600, acc: 1.6, sf: 0.9, colors: ['#f4f4f2', '#f4f4f2', '#2f5d9a', '#b3261e', '#d0d2d4'] },
  { len: 1.9, hw: 0.36, mass: 230, acc: 3.1, sf: 1.15, colors: ['#d8322a', '#f2c200', '#2f9e60', '#f47b20', '#f4f4f2'] },
  { len: 4.4, hw: 0.9, mass: 1500, acc: 3.2, sf: 1, colors: ['#ffffff'] },
  { len: 5.4, hw: 1.0, mass: 3000, acc: 2.5, sf: 1, colors: ['#ffffff'] },
  { len: 7.6, hw: 1.2, mass: 12000, acc: 1.7, sf: 1, colors: ['#c8201a'] },
  { len: 7.6, hw: 1.2, mass: 13000, acc: 1.0, sf: 1, colors: ['#f4f4f2'] },
];
const NK = KIND.length;

/** trafiğin dolaşacağı gövdesiz engel (yol çalışması alanı gibi) */
export interface Zone { x: number; z: number; yaw: number; hl: number; hw: number }
/** otobüs durağı: yeri, hangi yolda, yol boyunca nerede (1 yönünde), yolun hangi yanında, yola doğru birim yön */
interface Stop { x: number; z: number; way: number; s1: number; side: 1 | -1; tx: number; tz: number }
/** yol kenarına yanaşma: 0 durak, 1 yolcu alma, 2 yolcu indirme, 3 bekleme (taksi), 4 çöp toplama. st: 0 yaklaşıyor, 1 duruyor, 2 kalkıyor */
interface Plan { kind: number; way: Way; s: number; st: 0 | 1 | 2; t: number; ped: Ped | null; stop: Stop | null }
type Ref = Agent | Zone | Parked | 'player';
/** rol: 0 olağan trafik, 1 acil (sirenli), 2 sabit (olay yeri, bozulmuş), 3 çöp kamyonu. svc: 1 otobüs, 2 dolmuş, 3 taksi */
export interface Agent {
  way: Way; dir: 1 | -1; s: number; v: number; lane: number; laneT: number; laneB: number; kind: number; col: THREE.Color; x: number; y: number; z: number; yaw: number;
  stun: number; honk: number; honkCd: number; len: number; hw: number; mass: number; alive: boolean; ob: Obstacle; pitch: number; roll: number; ox: number; oz: number; sf: number; brk: number; acc: number;
  pedWait: number; nx: { w: number; end: number } | null; left: boolean; turn: number; nd: number; yieldT: number; faceT: number; stuckT: number; ghostT: number; atRed: boolean;
  free: boolean; fvx: number; fvz: number; fw: number; restT: number; hurt: number; smokeT: number; pushAcc: number; crashT: number; down: number;
  blink: number; role: number; svc: number; plan: Plan | null; passRef: Ref | null; passT: number; blockT: number; patience: number; curveT: number; vCurve: number; pullT: number; hurry: number;
  occupied: boolean; fare: number; siren: boolean; beacon: boolean; smoke: boolean; life: number; id: number; passed: boolean; pk: boolean; passL: number; pool: boolean;
  /** neden yavaş/duruyor (deneme için): 0 serbest, 1 ışık/kavşak/durak tavanı, 2 öndeki araç, 3 oyuncu, 4 yaya/tramvay, 5 olay yeri/park, 6 bekleme */
  why: number; lead: number; gap: number;
  /** tekerlek dönüşü için gidilen yol (m), ön tekerlek açısı, önceki yön */
  odo: number; str: number; yp: number;
  /** önü dolaşılabilir bir engelle (ya da onun arkasındaki kuyrukla) kapalı: arkadakiler de şerit değiştirmeyi düşünür */
  blk: boolean;
}
/** yaya durumu: 0 yürüyor, 1 yerde, 2 kalkıyor, 3 kızgın, 4 bakıyor, 5 taksi çeviriyor, 6 durakta bekliyor, 7 araca biniyor, 8 oyalanıyor (sohbet, telefon, vitrin, fotoğraf), 9 duruyor (olay yeri) */
interface Ped {
  way: Way; dir: 1 | -1; s: number; side: number; v: number; tx: number; tz: number; hold: number; x: number; y: number; z: number; yaw: number;
  alive: boolean; wait: number; run: number; nw: number; ne: number; ns: number; cu: number; cx0: number; cz0: number; cd: number; chk: number;
  st: number; stT: number; fdx: number; fdz: number; fv: number; fa: number; lx: number; lz: number; alert: number; runV: number; fixed: boolean; arm: number; ref: Agent | null; stop: Stop | null; gk: number;
  /** görünen kişi (model, hareket), hızı; grup: öncüsü, sırası, yandan ve arkadan uzaklığı */
  a: Actor; kid: boolean; vx: number; vz: number; lead: Ped | null; idx: number; slot: number; back: number; lag: number; fx: number; fz: number;
  obs: { x: number; z: number; r: number }[]; obT: number; glT: number; spk: number; sayT: number; job: string; walkJob: string; umb: number; umbT: number; ck: boolean; cn: number; cw: number; own: boolean; cT: number; gT: number; avT: number; avS: number;
}
const BAGC = [0xb98a5a, 0xe8e2d6, 0x2c3340, 0x9a2f2a, 0x3f5d4a, 0xc9b48a, 0x1d1f24], UMBC = [0x16181d, 0x1f2a44, 0x7a1f28, 0x3a3f46, 0x24453a, 0x8a7a62, 0x16181d, 0x4a3a5a];
interface Parked { key: number; x: number; z: number; yaw: number; y: number; pitch: number; ci: number; vx: number; vz: number; w: number; act: boolean; alarm: number; idx: number; moved: boolean; ob: Obstacle }
export interface PlayerLike { x: number; z: number; y: number; vx: number; vz: number; fwd: [number, number]; speed: number; yaw: number }
type Pose = { x: number; y: number; z: number; dx: number; dz: number };

const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const BRAKEC = new THREE.Color(1.6, 0.12, 0.06), TAILC = new THREE.Color(0.5, 0.03, 0.02);
const walkable = (w: Way) => w.code >= 2 && w.code <= 7 && !w.bridge && w.len > 20;
const drivable = (w: Way) => w.code !== 8 && w.code !== 7 && w.len > 25;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
// tepe lambası yerleri (türe göre): [x, y, z] çiftleri ve renkleri
const BEACON: Record<number, { p: number[][]; c: number[][] }> = {
  6: { p: [[0.29, 1.6, -0.3], [-0.29, 1.6, -0.3]], c: [[0.15, 0.4, 1], [1, 0.12, 0.1]] },
  7: { p: [[0.38, 2.6, 0.95], [-0.38, 2.6, 0.95]], c: [[0.15, 0.4, 1], [0.15, 0.4, 1]] },
  8: { p: [[0.46, 3.07, 2.5], [-0.46, 3.07, 2.5]], c: [[1, 0.12, 0.1], [1, 0.12, 0.1]] },
  9: { p: [[0, 2.82, 2.4], [0, 2.82, 2.4]], c: [[1, 0.6, 0.1], [0, 0, 0]] },
};

/** kameradan yüksek araçların boyu (m) */
const TALL: Record<number, number> = { 1: 3.3, 3: 2.3, 4: 2.5, 7: 2.7, 8: 3.1, 9: 3.1 };

export class Traffic {
  private cars: Agent[] = []; private peds: Ped[] = [];
  private carMesh: THREE.InstancedMesh; private kindMesh: THREE.InstancedMesh[] = []; private kindR: number[] = []; private parkGeom!: THREE.BufferGeometry; private headMesh: THREE.InstancedMesh; private tailMesh: THREE.InstancedMesh; private beamMesh!: THREE.InstancedMesh; private beamMat!: THREE.MeshBasicMaterial;
  private blinkMesh: THREE.InstancedMesh; private beaconMesh: THREE.InstancedMesh; private flashMesh: THREE.InstancedMesh; private flashMat: THREE.MeshBasicMaterial;
  obstacles: Obstacle[] = [];
  /** trafiğin yanından dolaşacağı alanlar (olaylar ekler) */
  zones: Zone[] = [];
  /** çalan sirenler: yer, hız, tür (0 polis, 1 ambulans, 2 itfaiye) */
  sirens: { x: number; z: number; vx: number; vz: number; type: number }[] = [];
  /** saate göre yoğunluk (0-1): araç ve yaya sayısını çarpar */
  dens = { car: 1, ped: 1 };
  /** bina duvarı itmesi (savrulan araçlar duvara çarpsın diye) */
  wallPush: ((x: number, z: number, r: number) => [number, number, number] | null) | null = null;
  /** ses isteği: 'honk' | 'honk1' (uzun) | 'bip' (dolmuş) | 'air' (otobüs, kamyon) | 'door' | 'alarm' | 'shout' | 'crash' */
  onSound: ((type: string, x: number, z: number, v: number) => void) | null = null;
  /** bir araç çarpıştı: parça ve toz için (yer, savrulma yönü, şiddet 0-1, araç rengi, cam) */
  onCrash: ((x: number, y: number, z: number, nx: number, nz: number, power: number, col: THREE.Color, glass: boolean) => void) | null = null;
  onPuff: ((x: number, y: number, z: number, shade: number) => void) | null = null;
  /** oyuncu bir yayaya çarptı: yer, hız, çocuk mu */
  onPedHit: ((x: number, z: number, speed: number, pitch: number) => void) | null = null;
  /** ışıksız kavşaklarda geçiş hakkı: düğüm → kavşağı tutan araç ve süresi (ilk gelen geçer) */
  private hold = new Map<number, { a: Agent; t: number; pri: boolean; in: boolean; age: number }>();
  /** acil aracın yaklaştığı ışıklı kavşaklar: öbür yönler bekler */
  private emgNode = new Map<number, { t: number; way: number }>();
  /** kavşak bilgisi: trafiğe açık yol sayısı, en büyük yol sınıfı, ve o sınıf kavşaktan düz geçen tek bir yol mu (öyleyse küçük yollar ona yol verir) */
  private jn = new Map<number, { n: number; top: number; pri: boolean }>();
  private rank(code: number) { return code === 9 ? 3.5 : code; }
  private junc(id: number) {
    let j = this.jn.get(id);
    if (!j) {
      let n = 0, top = 99, low = 0; const tops: [number, number][] = [];
      for (const r of this.R.nodes[id].ways) { const q = this.R.ways[r.w]; if (q.code === 7 || q.code === 8) continue; n++; const k = this.rank(q.code); if (k < top) { top = k; tops.length = 0; } if (k === top) tops.push(this.R.dirAt(q, r.end)); low = Math.max(low, k); }
      const through = tops.length === 1 || (tops.length === 2 && tops[0][0] * tops[1][0] + tops[0][1] * tops[1][1] < -0.5);
      this.jn.set(id, (j = { n, top, pri: low > top && through }));
    }
    return j;
  }
  /** araçların arkasında bekleyeceği başka engeller (tramvay vagonları): x, z çiftleri */
  blockers: number[] = [];
  private px = 0; private pz = 0; private t = 0; private nextId = 1; private stillT = 0; private shoutCd = 0; private emgT = 25 + Math.random() * 30; private garbT = 20 + Math.random() * 40; private crashCd = 0;
  private tmpM = new THREE.Matrix4(); private tmpL = new THREE.Matrix4(); private q = new THREE.Quaternion(); private qa = new THREE.Quaternion(); private e = new THREE.Euler(); private P = new THREE.Vector3(); private S = new THREE.Vector3(1, 1, 1); private V = new THREE.Vector3(); private ONE = new THREE.Vector3(1, 1, 1); private C = new THREE.Color();
  private rl = [0, 0];
  constructor(private R: Roads, private G: Ground, private sig: Signals, scene: THREE.Scene, private nCar: number, private nPed: number, private nPark = 90) {
    // otomobiller oyuncununkiyle aynı modelin hafif hâli (parlak boya, örnek rengiyle boyanır)
    const wheels = (zs: number[], xw: number, y: number, sc = 1) => zs.flatMap((z, i) => [-xw, xw].map((x) => markAxle(wheelGeom(0, x > 0 ? 1 : -1).scale(sc, sc, sc).translate(x, y, z), i)));
    const tb = (w: number, h: number, l: number, x: number, y: number, z: number, c: string, m = MATS.plate) => tag(new THREE.BoxGeometry(w, h, l).translate(x, y, z), new THREE.Color(c), m);
    const sedanW = (taxi = false, who: Parameters<typeof sedanInterior>[1] = [['d1', 1], ['d2', 2], ['d3', 3], ['p1', 4], ['p2', 5]]) => [sedanBody('#ffffff', 0, taxi), ...(LITE.on ? [] : [sedanInterior(true, who)]), ...wheels([CAR.wheelZ, -CAR.wheelZ], CAR.wheelX, CAR.wheelR)];
    this.carMesh = new THREE.InstancedMesh(mergeGeometries(sedanW())!, paintMaterial(), nCar + 8);
    const cap = (f: number) => Math.max(4, Math.ceil(nCar * f) + 4);
    const taxi = new THREE.InstancedMesh(mergeGeometries(sedanW(true, [['taxi', 0]]))!, this.carMesh.material, cap(0.3)); this.parkGeom = mergeGeometries(sedanW(false, []))!;
    // polis otosu: beyaz sedan, mavi kuşak, tepe lambası
    const BLUE = '#1d3f8f', BAR = '#22252a';
    const police = new THREE.InstancedMesh(mergeGeometries([...sedanW(false, [['police', 0]]), tb(0.014, 0.17, 1.55, 0.912, 0.68, -0.1, BLUE), tb(0.014, 0.17, 1.55, -0.912, 0.68, -0.1, BLUE), tb(1.1, 0.07, 0.3, 0, 1.49, -0.35, BAR, MATS.gloss), tb(0.5, 0.11, 0.26, 0.29, 1.57, -0.35, '#16306e', MATS.gloss), tb(0.5, 0.11, 0.26, -0.29, 1.57, -0.35, '#6e1616', MATS.gloss)])!, this.carMesh.material, 4);
    const rig = (r: Rig, n: number) => { this.kindR[this.kindMesh.length] = r.ax.r; const m = new THREE.InstancedMesh(r.geom, paintMaterial(false, r.ax), n); this.kindMesh.push(m); }, add = (m: THREE.InstancedMesh) => { this.kindR[this.kindMesh.length] = CAR.wheelR; this.kindMesh.push(m); };
    add(this.carMesh); rig(busGeom(), cap(0.14)); add(taxi); rig(vanGeom(), cap(0.22)); rig(truckGeom(), cap(0.18)); rig(motoGeom(), cap(0.22)); add(police); rig(ambulanceGeom(), 4); rig(fireTruckGeom(), 3); rig(garbageTruckGeom(), 3);
    // araç başına canlı değerler: fren ışığı, tekerlek açısı, direksiyon
    for (const m of this.kindMesh) { const d = new THREE.InstancedBufferAttribute(new Float32Array(m.instanceMatrix.count * 4), 4); d.setUsage(THREE.DynamicDrawUsage); m.geometry.setAttribute('aDyn', d); m.receiveShadow = true; }
    const NL = nCar + 16;
    this.headMesh = new THREE.InstancedMesh(lampGeom(true), new THREE.MeshBasicMaterial({ color: '#fff4d6' }), NL);
    this.tailMesh = new THREE.InstancedMesh(lampGeom(false), new THREE.MeshBasicMaterial({ color: '#ffffff' }), NL);
    // gece: her aracın önünde yola düşen far ışığı
    this.beamMat = lightAdd(new THREE.MeshBasicMaterial({ map: glowTexture(false), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -12 }));
    this.beamMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(5, 11).rotateX(-Math.PI / 2).translate(0, 0.14, 7), this.beamMat, NL); this.beamMesh.count = 0; this.beamMesh.frustumCulled = false; this.beamMesh.renderOrder = 4; this.beamMesh.visible = false; scene.add(this.beamMesh);
    // sinyal lambaları (yanıp söner): bir yanın ön ve arka köşesi; öbür yan aynalanarak çizilir
    const bg = mergeGeometries([new THREE.BoxGeometry(0.2, 0.09, 0.1).translate(0.8, 0.72, 2.16), new THREE.BoxGeometry(0.2, 0.1, 0.1).translate(0.8, 0.84, -2.17), new THREE.BoxGeometry(0.05, 0.06, 0.12).translate(0.93, 0.8, 1.2)])!;
    this.blinkMesh = new THREE.InstancedMesh(bg, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 0.95, 0.1), side: THREE.DoubleSide, toneMapped: false }), 2 * NL + 40);
    // tepe lambaları: yanan mercek ve yola vuran renkli ışık
    this.beaconMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.13, 0.28), new THREE.MeshBasicMaterial({ toneMapped: false }), 24);
    this.flashMat = lightAdd(new THREE.MeshBasicMaterial({ map: glowTexture(false), transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -14 }));
    this.flashMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(22, 22).rotateX(-Math.PI / 2).translate(0, 0.16, 0), this.flashMat, 12); this.flashMesh.renderOrder = 4;
    for (const mm of [this.blinkMesh, this.beaconMesh, this.flashMesh]) { mm.count = 0; mm.frustumCulled = false; scene.add(mm); }
    for (const m of [...this.kindMesh, this.headMesh, this.tailMesh]) { m.count = 0; m.frustumCulled = false; m.castShadow = m !== this.headMesh && m !== this.tailMesh; if (m.castShadow) m.receiveShadow = true; scene.add(m); }
  }
  private rnd<T>(a: T[]) { return a[Math.floor(Math.random() * a.length)]; }
  private sound(type: string, a: { x: number; z: number }, v = 1) { this.onSound?.(type, a.x, a.z, v); }
  // ---------- araçlar ----------
  private pose(w: Way, s: number, dir: 1 | -1, lat: number): Pose {
    const ss = dir === 1 ? s : w.len - s; const cum = w.cum; let k = 0; let lo = 0, hi = cum.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (cum[m] <= ss) lo = m; else hi = m - 1; } k = Math.min(lo, cum.length - 2);
    const t = Math.max(0, Math.min(1, (ss - cum[k]) / (cum[k + 1] - cum[k] || 1)));
    const ax = w.pts[2 * k], az = w.pts[2 * k + 1], bx = w.pts[2 * k + 2], bz = w.pts[2 * k + 3];
    let dx = (bx - ax) * dir, dz = (bz - az) * dir; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
    const rx = -dz, rz = dx; // sağ
    if (w.hw) { const h = this.R.halfAt(w, k, t), full = w.width / 2; lat = Math.abs(lat) <= full ? lat * (h / full) : Math.sign(lat) * Math.max(0.3, h - 0.5); } // dar sokak: şerit ve yaya içeride kalsın
    const x = ax + (bx - ax) * t + rx * lat, z = az + (bz - az) * t + rz * lat;
    const y = w.ys ? this.R.yAt(w, k) * (1 - t) + this.R.yAt(w, k + 1) * t : this.G.H(x, z);
    return { x, y, z, dx, dz };
  }
  /** bu yolda kenara park var mı? 0 yok, 1 tek taraf, 2 iki taraf */
  private parkSides(w: Way) { if (w.bridge || w.code < 4 || w.code > 6 || w.len < 30) return 0; return (w.oneway ? w.width >= 8 : w.width >= 10) ? 2 : w.oneway && w.width >= 6 ? 1 : 0; }
  private laneOff(w: Way) {
    const ps = this.parkSides(w), hw = w.width / 2;
    if (ps && w.oneway) return ps === 2 ? 0 : -Math.max(0, Math.min(0.6, hw - 2.4)); // park eden araçlara sürtünmesin
    const base = w.oneway ? (w.lanes >= 2 ? (Math.random() < 0.5 ? -1 : 1) * w.width / 4 : 0) : Math.min(w.width / 4, 2.2) * (w.lanes >= 4 ? 1.4 : 1);
    return ps ? Math.min(base, hw - 3.2) : base;
  }
  /** aracın gidebileceği en sağ ve en sol konum (merkez çizgisinden; park eden araçlara ve kaldırıma değmeden) */
  private rightLim(w: Way, hw: number) { const ps = this.parkSides(w); return Math.max(0, w.width / 2 - hw - 0.3 - (ps ? 2.1 : 0)); }
  private leftLim(w: Way, hw: number) { const ps = this.parkSides(w); return -Math.max(0, w.width / 2 - hw - 0.3 - (ps === 2 ? 2.1 : 0)); }
  private mk(kind: number, w: Way, dir: 1 | -1, s: number, into: Agent | null): Agent {
    const K = KIND[kind], a: Agent = into || ({} as Agent), hex = this.rnd(K.colors);
    const laneB = this.laneOff(w) + (kind === 5 ? 0.45 : 0);
    Object.assign(a, { way: w, dir, s, v: 0, lane: laneB, laneT: laneB, laneB, kind, col: new THREE.Color(hex), stun: 0, honk: 0, honkCd: Math.random() * 3, len: K.len, hw: K.hw, mass: K.mass, alive: true, x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, ox: 0, oz: 0, brk: 0, acc: 0,
      pedWait: 0, sf: (0.85 + Math.random() * 0.3) * K.sf, nx: null, left: false, turn: 0, nd: 1, yieldT: 0, faceT: 0, stuckT: 0, ghostT: 0, atRed: false, free: false, fvx: 0, fvz: 0, fw: 0, restT: 0, hurt: 0, smokeT: 0, pushAcc: 0, crashT: 0, down: 0,
      odo: Math.random() * 3, str: 0, yp: NaN,
      blink: 0, role: 0, svc: kind === 1 ? 1 : kind === 2 ? 3 : kind === 3 && (hex === '#2f6db3' || hex === '#e2b021') ? 2 : 0, plan: null, passRef: null, passT: 0, blockT: 0, patience: 1.2 + Math.random() * 2.8, curveT: Math.random() * 0.3, vCurve: 99, pullT: 0, hurry: 0,
      occupied: kind === 2 && Math.random() < 0.5, fare: 150 + Math.random() * 450, siren: false, beacon: false, smoke: false, life: 0, id: this.nextId++, passed: false, pk: false, passL: 0, why: 0, lead: 0, gap: 0, blk: false });
    if (!into) a.pool = false;
    const ps = this.pose(w, s, dir, a.lane); a.x = ps.x; a.z = ps.z; a.y = ps.y; a.yaw = Math.atan2(ps.dx, ps.dz);
    a.ob = { x: a.x, z: a.z, r: K.hw, vx: 0, vz: 0, hl: K.len / 2, hw: K.hw, yaw: a.yaw, mass: K.mass, w: 0, impulse: (jx, jz, cx, cz, power) => this.knock(a, jx, jz, cx, cz, power, true) };
    return a;
  }
  private spawnCar(a: Agent | null, px: number, pz: number, fx: number, fz: number, initial: boolean) {
    for (let tries = 0; tries < 30; tries++) {
      // yakına yoğun, ana yollara ağırlıklı
      const ang = Math.random() * Math.PI * 2, rr = (initial ? 30 : 120) + Math.pow(Math.random(), 1.4) * (initial ? 330 : 260);
      const big = Math.random() < 0.65;
      const n = this.R.nearest(px + Math.cos(ang) * rr, pz + Math.sin(ang) * rr, 70, (w) => drivable(w) && (!big || w.code <= 4));
      if (!n) continue;
      const d = Math.hypot(n.px - px, n.pz - pz); if (d < (initial ? 25 : 110) || d > 420) continue;
      // görüş alanının önünde birden belirmesin
      if (!initial && ((n.px - px) * fx + (n.pz - pz) * fz) / d > 0.5 && d < 250) continue;
      const w = n.w; const dir: 1 | -1 = w.oneway ? 1 : Math.random() < 0.5 ? 1 : -1;
      const sAlong = w.cum[n.k] + (w.cum[n.k + 1] - w.cum[n.k]) * n.t; const s = dir === 1 ? sAlong : w.len - sAlong;
      if (this.cars.some((c) => c.alive && Math.abs(c.x - n.px) < 12 && Math.abs(c.z - n.pz) < 12 && (c.way !== w || c.dir === dir || c.role === 2))) continue; // başka aracın üstüne doğmasın (yol parçası farklı olsa da)
      if (this.zones.some((q) => Math.abs(q.x - n.px) < 20 && Math.abs(q.z - n.pz) < 20)) continue;
      const rk = Math.random(); let kind = rk < 0.17 ? 2 : rk < 0.27 ? 3 : rk < 0.34 ? 4 : rk < 0.46 ? 5 : rk < 0.53 ? 1 : 0;
      if (kind === 1 && w.code > 3) kind = 0; if (kind === 4 && w.code > 5) kind = 3;
      const ag = this.mk(kind, w, dir, s, a); ag.v = SPEED[w.code] * 0.7; this.planFor(ag);
      return ag;
    }
    return null;
  }
  /** kavşağa yaklaşırken sonraki yolu seçer (dönüş yönü önceden bilinsin diye) */
  private pickNext(a: Agent) {
    const w = a.way; const nodeId = a.dir === 1 ? w.b : w.a; const node = this.R.nodes[nodeId];
    const opts = node.ways.filter((r) => r.w !== w.i && this.R.ways[r.w].code !== 8 && this.R.ways[r.w].code !== 7 && !(this.R.ways[r.w].oneway && r.end === 1));
    a.nx = null; a.left = false; a.nd = 1; a.turn = 0; if (!opts.length) return;
    // yön değişimi az olanı ve büyük yolları biraz tercih et
    const [ex, ez] = (() => { const p = this.pose(w, Math.max(0, w.len - 3), a.dir, 0); return [p.dx, p.dz]; })();
    // acil araç oyuncunun yanından geçsin diye ona doğru olan yolu yeğler; otobüs ve ağır araç ara sokağa sapmaz
    const seek = a.role === 1 && !a.passed, tx = this.px - node.x, tz = this.pz - node.z, tl = Math.hypot(tx, tz) || 1, heavy = a.kind === 1 || a.kind === 8 || a.kind === 9;
    let best = opts[0], bs = -1e9, bl = 0, bd = 1;
    for (const o of opts) {
      const nw = this.R.ways[o.w]; const dir: 1 | -1 = o.end === 0 ? 1 : -1; const p = this.pose(nw, Math.min(3, nw.len * 0.5), dir, 0);
      const al = p.dx * ex + p.dz * ez; let score = al * 0.6 + (5 - Math.min(5, nw.code)) * 0.15 + Math.random() * 1.1;
      if (seek && tl > 50) score += 1.6 * (p.dx * tx + p.dz * tz) / tl; if (heavy && nw.code > (a.kind === 9 ? 6 : 4)) score -= 2.5; if (a.role === 1 && nw.code > 5) score -= 1.5;
      if (score > bs) { bs = score; best = o; bd = al; bl = p.dx * -ez + p.dz * ex; } // bl < 0: sola (karşı şeridi keserek) dönüş
    }
    a.nx = { w: best.w, end: best.end }; a.left = bl < -0.45; a.nd = bd; a.turn = bl < -0.4 ? 1 : bl > 0.4 ? 2 : 0;
  }
  private nextWay(a: Agent): boolean {
    const w = a.way; if (!a.nx) this.pickNext(a);
    const best = a.nx; a.nx = null; a.pk = false; a.left = false; a.nd = 1; a.yieldT = 0; a.turn = 0; a.passRef = null; a.blockT = 0;
    if (a.plan && a.plan.st === 0) this.dropPlan(a);
    if (!best) { if (w.oneway || a.role || Math.hypot(a.x - this.px, a.z - this.pz) > 70) return false; a.dir = a.dir === 1 ? -1 : 1; a.s = 0; return true; } // çıkmaz: oyuncu yakındaysa geri döner, uzaktaysa başka yerde yeniden doğar
    a.way = this.R.ways[best.w]; a.dir = best.end === 0 ? 1 : -1; a.s = 0; a.laneB = this.laneOff(a.way) + (a.kind === 5 ? 0.45 : 0); if (a.role === 1 && a.way.oneway && Math.abs(a.laneB) > 1) a.laneB = 0; a.lane = a.laneT = a.laneB; this.planFor(a); return true;
  }
  // ---------- duraklar ve yol kenarına yanaşma (otobüs, dolmuş, taksi, çöp kamyonu) ----------
  private stopList: number[][] = []; private stopsByWay: Map<number, Stop[]> | null = null; private allStops: Stop[] = []; private nearStops: Stop[] = []; private nearAt = [1e9, 1e9];
  /** otobüs durakları: [x, z] çiftleri (sokak mobilyasından) */
  setStops(list: number[][]) { this.stopList = list; this.stopsByWay = null; this.allStops = []; }
  private stopsOf(w: Way): Stop[] | undefined {
    if (!this.stopsByWay) {
      this.stopsByWay = new Map();
      for (const [x, z] of this.stopList) {
        const n = this.R.nearest(x, z, 16, (q) => q.code >= 2 && q.code <= 5 && !q.bridge && q.len > 40); if (!n) continue;
        const s1 = n.w.cum[n.k] + (n.w.cum[n.k + 1] - n.w.cum[n.k]) * n.t; if (s1 < 16 || s1 > n.w.len - 16) continue;
        const ddx = x - n.px, ddz = z - n.pz, l = Math.hypot(ddx, ddz) || 1, st: Stop = { x, z, way: n.w.i, s1, side: -ddx * n.dz + ddz * n.dx >= 0 ? 1 : -1, tx: -ddx / l, tz: -ddz / l };
        let L = this.stopsByWay.get(n.w.i); if (!L) this.stopsByWay.set(n.w.i, (L = [])); L.push(st); this.allStops.push(st);
      }
    }
    return this.stopsByWay.get(w.i);
  }
  private planFor(a: Agent) {
    if (a.plan || a.role === 1 || a.role === 2 || a.free) return;
    const w = a.way, mkp = (kind: number, s: number, stop: Stop | null = null): Plan => ({ kind, way: w, s, st: 0, t: 0, ped: null, stop });
    if (a.svc === 1 || a.svc === 2) {
      const L = this.stopsOf(w); let best: Stop | null = null, bs = 1e9;
      if (L) for (const st of L) { if (st.side * a.dir < 0) continue; const s = a.dir === 1 ? st.s1 : w.len - st.s1; if (s > a.s + 22 && s < bs) { bs = s; best = st; } }
      if (best) { a.plan = mkp(0, bs - (a.kind === 1 ? 2.2 : 0), best); return; }
    }
    if (a.svc === 2) { if (w.code >= 3 && w.code <= 6 && Math.random() < 0.4) { const s = a.s + 45 + Math.random() * 120; if (s < w.len - 25) a.plan = mkp(2, s); } return; }
    if (a.svc === 3) {
      if (w.code < 3 || w.code > 6) return;
      if (a.occupied) { if (a.fare <= 0) { const s = a.s + 35 + Math.random() * 40; if (s < w.len - 22) a.plan = mkp(2, s); } }
      else if (Math.random() < 0.07) { const s = a.s + 40 + Math.random() * 60; if (s < w.len - 25) a.plan = mkp(3, s); }
      return;
    }
    if (a.role === 3) { const s = a.s + 26 + Math.random() * 30; if (s < w.len - 12) a.plan = mkp(4, s); }
  }
  private dropPlan(a: Agent) { const p = a.plan; if (p && p.ped && p.ped.ref === a) { if (p.ped.alive && (p.ped.st === 5 || p.ped.st === 7)) this.toWalk(p.ped); p.ped.ref = null; } a.plan = null; }
  /** kapı yeri (aracın sağ yanı) */
  private door(a: Agent, i = 0): [number, number] { const fx = Math.sin(a.yaw), fz = Math.cos(a.yaw), off = a.kind === 1 ? (i % 2 ? 0.2 : 4.72) : a.kind === 3 ? 0.6 : -0.35, lat = a.hw + 0.6; return [a.x - fz * lat + fx * off, a.z + fx * lat + fz * off]; }
  private arrive(a: Agent) {
    const p = a.plan!; p.st = 1; const near = Math.hypot(a.x - this.px, a.z - this.pz) < 150;
    if (p.kind === 0) { p.t = a.kind === 1 ? 7 + Math.random() * 3 : 4 + Math.random() * 2; if (near) { this.sound(a.kind === 1 ? 'door' : 'bip', a); const n = a.kind === 1 ? 1 + Math.floor(Math.random() * 3) : Math.floor(Math.random() * 2); for (let i = 0; i < n; i++) this.alight(a, i); this.board(a, p.stop); } }
    else if (p.kind === 1) { p.t = 9; if (p.ped && p.ped.alive && p.ped.st === 5) { const [dx, dz] = this.door(a); p.ped.st = 7; p.ped.lx = dx; p.ped.lz = dz; p.ped.stT = 9; } }
    else if (p.kind === 2) { p.t = 3 + Math.random() * 2; if (near) this.alight(a, 0); if (a.svc === 3) { a.occupied = false; a.fare = 200 + Math.random() * 500; } }
    else if (p.kind === 3) p.t = 12 + Math.random() * 20;
    else { p.t = 4 + Math.random() * 3; if (near) this.sound('door', a, 0.6); }
  }
  /** yolcu bindi */
  private boarded(a: Agent) { if (a.svc === 3) { a.occupied = true; a.fare = 250 + Math.random() * 450; } if (a.plan && a.plan.st === 1 && a.svc !== 1) a.plan.t = Math.min(a.plan.t, 0.8); }
  /** araçtan inen yolcu: uzaktaki (ya da boştaki) bir yaya kapının önüne alınır, kaldırıma yürür */
  private alight(a: Agent, i: number) {
    const w = a.way; if (!walkable(w)) return; let p: Ped | null = null, bd = 70;
    for (const q of this.peds) { if (q.fixed) continue; if (!q.alive) { p = q; break; } if (q.st !== 0) continue; const d = Math.hypot(q.x - this.px, q.z - this.pz); if (d > bd) { bd = d; p = q; } }
    if (!p) return;
    const dir: 1 | -1 = Math.random() < 0.5 ? 1 : -1, sA = a.s + (Math.random() - 0.5) * 5, s = clamp(dir === a.dir ? sA : w.len - sA, 1, w.len - 1);
    this.initPed(p, w, dir, s, (w.width / 2 + 0.9 + Math.random()) * (dir === a.dir ? 1 : -1));
    const [dx, dz] = this.door(a, i), ps = this.pose(w, p.s, p.dir, p.side); p.cx0 = dx; p.cz0 = dz; p.cu = 0; p.x = dx; p.z = dz; p.cd = Math.max(0.5, Math.hypot(ps.x - dx, ps.z - dz)); p.wait = 0.5 + i * 0.8; p.yaw = a.yaw - Math.PI / 2;
  }
  private board(a: Agent, stop: Stop | null) { if (!stop) return; let k = 0; for (const p of this.peds) { if (!p.alive || p.st !== 6 || p.stop !== stop) continue; const [dx, dz] = this.door(a, k++); p.st = 7; p.ref = a; p.lx = dx; p.lz = dz; p.stT = 10; } }
  // ---------- sürüş ----------
  /** (x, z) noktasının aracın yoluna göre yeri: ilerideki uzaklık ve merkez çizgisinden sağa sapma (viraja göre düzeltilir) */
  private rel(a: Agent, c0: Pose, x: number, z: number, out: number[]) {
    const ddx = x - c0.x, ddz = z - c0.z; let along = ddx * c0.dx + ddz * c0.dz, lat = -ddx * c0.dz + ddz * c0.dx;
    if (along > 7 && Math.abs(lat) < 16) { const al0 = Math.min(along, Math.max(0, a.way.len - a.s - 0.5)), p1 = this.pose(a.way, a.s + al0, a.dir, 0), ex = x - p1.x, ez = z - p1.z; along = al0 + ex * p1.dx + ez * p1.dz; lat = -ex * p1.dz + ez * p1.dx; }
    out[0] = along; out[1] = lat;
  }
  private rp = [0, 0, 0];
  private refPos(r: Ref): number[] | null { const o = this.rp; if (r === 'player') { o[0] = this.px; o[1] = this.pz; o[2] = 2.25; return o; } if ('alive' in r) { if (!r.alive) return null; o[0] = r.x; o[1] = r.z; o[2] = r.len / 2; return o; } o[0] = r.x; o[1] = r.z; o[2] = 'hl' in r ? r.hl : 2.2; return o; }
  /** tgt yanal konumunda, önümüzdeki range metre boş mu (geçiş için)? */
  private laneFree(a: Agent, c0: Pose, tgt: number, range: number, except: Ref | null, car: PlayerLike) {
    const rl = this.rl;
    for (const b of this.cars) {
      if (b === a || b === except || !b.alive || Math.abs(b.x - c0.x) > 90 || Math.abs(b.z - c0.z) > 90) continue;
      this.rel(a, c0, b.x, b.z, rl); const cr = Math.sin(b.yaw) * c0.dx + Math.cos(b.yaw) * c0.dz, ac = Math.abs(cr), hw = ac * b.hw + (1 - ac) * b.len / 2;
      if (Math.abs(rl[1] - tgt) > a.hw + hw + 0.3) continue;
      if (rl[0] > -7 - (cr > 0.5 ? b.v * 1.5 : 0) && rl[0] < range + (cr < -0.5 ? b.v * 3.2 : 0)) return false;
    }
    if (except !== 'player') { this.rel(a, c0, this.px, this.pz, rl); const cr = car.fwd[0] * c0.dx + car.fwd[1] * c0.dz; if (Math.abs(rl[1] - tgt) < a.hw + 1.3 && rl[0] > -7 - (cr > 0.5 ? car.speed * 1.5 : 0) && rl[0] < range + (cr < -0.5 ? car.speed * 3.2 : 0)) return false; }
    for (const q of this.zones) { if (q === except || Math.abs(q.x - c0.x) > 70 || Math.abs(q.z - c0.z) > 70) continue; this.rel(a, c0, q.x, q.z, rl); if (rl[0] > -4 && rl[0] < range && Math.abs(rl[1] - tgt) < a.hw + Math.max(q.hw, q.hl * 0.5) + 0.3) return false; }
    return true;
  }
  /** raydaki araç: hız, şerit, kavşak, durak; false dönerse araç yok olmuştur */
  private drive(a: Agent, dt: number, car: PlayerLike): boolean {
    const px = this.px, pz = this.pz, w = a.way, K = KIND[a.kind], emg = a.role === 1, moto = a.kind === 5;
    let v0 = (SPEED[w.code] ?? 9) * a.sf; if (emg) v0 = Math.min(19.5, v0 * 1.55); else if (a.role === 3) v0 = 3.4;
    if (a.hurry > 0) { a.hurry -= dt; v0 *= 1.12; }
    if (a.hurt > 0.25) v0 *= 0.7;
    // sirenli araca yol verme: sol şeritteki sola, ötekiler sağa çekilir; çekilecek yer yoksa (dar yol) oyalanmadan yoluna devam eder
    let pullL = a.laneB;
    if (a.pullT > 0) { a.pullT -= dt; pullL = w.oneway && a.laneB < -0.5 ? Math.min(a.laneB, this.leftLim(w, a.hw)) : Math.max(a.laneB, this.rightLim(w, a.hw)); if (Math.abs(pullL - a.laneB) > 0.8) v0 *= 0.3; }
    let target = v0;
    if (a.stun > 0) { a.stun -= dt; target = 0; }
    const dec = (d: number, b = 3.5) => Math.sqrt(Math.max(0, 2 * b * d));
    const c0 = this.pose(w, a.s, a.dir, 0), dx = c0.dx, dz = c0.dz;
    // kavşak / ışık
    const rem = w.len - a.s, nodeId = a.dir === 1 ? w.b : w.a;
    if (rem < 38 && !a.pk) { a.pk = true; this.pickNext(a); }
    const sd = this.sig.stopDist(nodeId); a.atRed = false;
    if (sd > 0) {
      const L0 = this.sig.state(nodeId, w.i), toStop = rem - sd;
      if (emg) { if (toStop < 50) this.emgNode.set(nodeId, { t: 1.5, way: w.i }); if (L0 !== 'g' && toStop > -1 && toStop < 28) target = Math.min(target, 7.5); }
      else {
        // sirenli araç kavşağa yaklaşıyorsa: öbür yönler kırmızıda gibi bekler, onun önündekiler ise (ışık ne olursa olsun) kavşağı boşaltır
        const eg = this.emgNode.get(nodeId), L = eg ? (eg.way === w.i ? 'g' : toStop > 1 ? 'r' : L0) : L0;
        a.atRed = L !== 'g' && toStop > -1 && toStop < 60;
        if (L !== 'g' && toStop > -1 && !(L === 'y' && toStop < a.v * 0.9)) target = Math.min(target, dec(toStop - 1));
        else if (L === 'g' && toStop > -1 && toStop < 16) {
          if (a.left && a.yieldT < 7) {
            // sola dönüş: karşıdan kavşağa gelen araç (ya da oyuncu) varsa dur çizgisinde bekle
            let onc = false;
            for (const b of this.cars) {
              if (b === a || !b.alive || b.free || b.role === 2 || b.way === w || (b.dir === 1 ? b.way.b : b.way.a) !== nodeId) continue;
              const br = b.way.len - b.s; if (br > sd + 24 || (b.v < 1.2 && br > sd - 1)) continue; // uzakta ya da kırmızıda/kuyrukta duran sayılmaz
              if (Math.sin(b.yaw) * dx + Math.cos(b.yaw) * dz < -0.6) { onc = true; break; }
            }
            if (!onc && car.speed > 3) { const nd = this.R.nodes[nodeId], tx = nd.x - px, tz = nd.z - pz, td = Math.hypot(tx, tz); if (td < sd + 30 && td > 2 && (car.vx * tx + car.vz * tz) / (td * car.speed) > 0.8 && (car.vx * dx + car.vz * dz) / car.speed < -0.6) onc = true; }
            if (onc) { target = Math.min(target, dec(toStop - 1)); if (a.v < 0.5) a.yieldT += dt; }
          }
        }
      }
    } else if (rem < 30) {
      const J = this.junc(nodeId);
      if (J.n >= 3) {
        const h = this.hold.get(nodeId), stopAt = dec(rem - 7);
        if (emg) { if (a.stuckT < 3) this.hold.set(nodeId, { a, t: 2.5, pri: true, in: true, age: 0 }); if (rem < 16) target = Math.min(target, 9); }
        else if (h && h.a !== a && h.a.role === 1 && h.a.way !== w) { if (rem > 8) target = Math.min(target, stopAt); } // sirenli araca yol ver (onun önündeki araçlar beklemez, kavşağı boşaltır)
        else if (J.pri && this.rank(w.code) === J.top) {
          // ana yoldaki araç ara sokak için yavaşlamaz; yalnız kavşağın içine çoktan girmiş bir araç varsa bekler, kendisi dönecekse yavaşlar
          if (a.nd < 0.75 && rem < 18) target = Math.min(target, 6.5);
          if (h && h.a !== a && h.in && !h.pri) target = Math.min(target, stopAt);
          else if (!h || !h.pri || h.a === a) this.hold.set(nodeId, { a, t: 2.5, pri: true, in: rem < 7, age: h && h.a === a ? h.age : 0 });
        } else if (rem < 18) {
          target = Math.min(target, 6.5);
          // yol verme: kavşağı başka araç tutuyorsa dur çizgisinde bekle; boşsa girerken tut. Uzun süre bekleyen araç sonunda yolu alır.
          // kavşağı 6 sn'den uzun tutan araç takılıp kalmıştır (önü kapalı, ya da bekleyen aracın kendisi yolunu kesiyor): kavşak boş sayılır
          const force = a.yieldT > 9, stale = !!h && h.a !== a && h.age > 6;
          // oyuncu yan yoldan kavşağa bizden önce varacaksa ona yol ver
          let pl = false;
          if (rem > 8 && car.speed > 3 && a.yieldT < 6) { const nd = this.R.nodes[nodeId], tx = nd.x - px, tz = nd.z - pz, td = Math.hypot(tx, tz); pl = td < 24 && td > 2 && (car.vx * tx + car.vz * tz) / (td * car.speed) > 0.8 && Math.abs(car.fwd[0] * dx + car.fwd[1] * dz) < 0.7 && td / car.speed < (rem - 3) / Math.max(a.v, 2.5) + 0.4; }
          if (pl || (h && h.a !== a && !stale && !(force && !h.in))) { target = Math.min(target, stopAt); if (a.v < 0.5) a.yieldT += dt; }
          else if (rem < 11) this.hold.set(nodeId, { a, t: 5, pri: false, in: rem < 7 || force || stale || (!!h && h.a === a && h.in), age: h && h.a === a ? h.age : 0 });
        }
      }
    }
    // viraj: ilerideki yön değişimine göre hız (keskin virajda yavaşlar)
    a.curveT -= dt; if (a.curveT <= 0) {
      a.curveT = 0.28 + Math.random() * 0.1; const L = 7 + a.v * 1.1;
      if (rem > L + 1) { const p1 = this.pose(w, a.s + L, a.dir, 0), cr = Math.abs(dx * p1.dz - dz * p1.dx), k = Math.asin(Math.min(1, cr)) / L; a.vCurve = k > 0.006 ? Math.sqrt(3.6 / k) : 99; } else a.vCurve = 99;
    }
    target = Math.min(target, Math.max(4, a.vCurve * (emg ? 1.25 : 1)));
    // öndeki araç, oyuncu, tramvay, yaya, olay yeri
    let gap = 1e9, lv = 0, ls0 = 2, lref = null as Ref | null, lpass = false as boolean, llat = 0, lhw = 0, lhl = 0, facing = false as boolean;
    const take = (along: number, lat: number, hl: number, hw: number, v: number, ref: Ref | null, pass: boolean, s0: number) => {
      if (along <= 0 || Math.abs(lat - a.lane) > a.hw + hw + (moto ? 0.22 : 0.4)) return;
      const g = along - hl - a.len / 2; if (g < gap) { gap = g; lv = v; lref = ref; lpass = pass; llat = lat; lhw = hw; lhl = hl; ls0 = s0; }
    };
    // kilit çözücü: 30 sn'dir (kırmızıda değilken) kıpırdayamayan araç birkaç saniye öndeki araç/tramvayı yok sayıp ilerler
    if (a.ghostT > 0) a.ghostT -= dt; else if (a.stuckT > 30 && !a.atRed) { a.ghostT = 5; a.stuckT = 0; }
    const ghost = a.ghostT > 0, rl = this.rl, nxw = a.nx ? a.nx.w : -1, nxd = a.nx ? (a.nx.end === 0 ? 1 : -1) : 0;
    // yanımızdaki araçlar: şerit değiştirirken (geçiş, sağa çekilme, şeride dönüş) onlara doğru kayılmaz
    let sideL = -1e9, sideR = 1e9;
    const side = (al: number, lat: number, hl: number, hw: number) => { if (Math.abs(al) > hl + a.len / 2 + 0.5 || Math.abs(lat - a.lane) < hw + a.hw) return; if (lat > a.lane) sideR = Math.min(sideR, lat - hw - a.hw - 0.25); else sideL = Math.max(sideL, lat + hw + a.hw + 0.25); };
    for (const b of this.cars) {
      if (b === a || !b.alive) continue; if (Math.abs(b.x - c0.x) > 64 || Math.abs(b.z - c0.z) > 64) continue;
      const still = b.role === 2 || b.free, passable = still || (b.plan !== null && b.plan.st >= 1) || b.role === 3 || (b.hurt > 0.5 && b.v < 0.5) || (b.blk && b.v < 1.5);
      if (!still && b.way === w && b.dir === a.dir) { const al = b.s - a.s; side(al, b.lane, b.len / 2, b.hw); if (al > 0 && al < 60) take(al, b.lane, b.len / 2, b.hw, b.v, b, passable, passable ? 5 : 2); continue; }
      if (!still && b.way.i === nxw && b.dir === nxd) { if (rem < 45 && b.s < 60 - rem) take(rem + b.s, a.lane, b.len / 2, b.hw, b.v, b, false, 2); continue; }
      // birleşme: aynı yola başka koldan giren araçlar fermuar gibi sıraya girer (kavşağa yakın olan önde)
      if (!still && nxw >= 0 && b.nx && b.nx.w === nxw && b.way !== w && rem < 40 && (b.dir === 1 ? b.way.b : b.way.a) === nodeId) { const rb = b.way.len - b.s; if (rb < 40) { const pa = rem + (emg ? -1000 : a.pullT > 0 ? -500 : 0), pb = rb + (b.role === 1 ? -1000 : b.pullT > 0 ? -500 : 0); if (pb < pa - 0.3 || (Math.abs(pb - pa) <= 0.3 && b.id < a.id)) take(Math.max(0.5, rem - rb - Math.min(10, rb * 0.6)), a.lane, b.len / 2, b.hw, b.v, b, false, 2); continue; } }
      if (ghost && !still) continue; // kilit çözücü yalnız başka yoldan gelen araçları yok sayar: aynı şeritteki kuyruk bozulmaz, araçlar üst üste binmez
      this.rel(a, c0, b.x, b.z, rl); const al = rl[0], cr = Math.sin(b.yaw) * dx + Math.cos(b.yaw) * dz, ac = Math.abs(cr), hl = ac * b.len / 2 + (1 - ac) * b.hw, hw = ac * b.hw + (1 - ac) * b.len / 2;
      side(al, rl[1], hl, hw); if (al <= 0 || al > (still ? 50 : 28)) continue;
      if (!still && cr < -0.5) { if (Math.abs(rl[1] - a.lane) > a.hw + hw + 0.1) continue; if (al < 14) facing = true; } // karşıdan gelen kendi şeridindeyse engel değildir
      take(al, rl[1], hl, hw, still ? b.ob.vx * dx + b.ob.vz * dz : b.v * cr, b, passable, passable ? 5 : 2);
    }
    // burun buruna gelip duran iki araçtan her biri 2,5 sn sonra yol bulur (yanından sıyrılıp geçer)
    if (facing && a.v < 0.4) { a.faceT += dt; if (a.faceT > 2.5) { a.ghostT = 4; a.faceT = 0; } } else a.faceT = 0;
    { this.rel(a, c0, px, pz, rl); side(rl[0], rl[1], 2.25, 0.9); if (rl[0] > 0 && rl[0] < 50) { const cr = car.fwd[0] * dx + car.fwd[1] * dz, ac = Math.abs(cr), st = this.stillT > 2.2; take(rl[0], rl[1], ac * 2.25 + (1 - ac) * 0.9, ac * 0.9 + (1 - ac) * 2.25, car.vx * dx + car.vz * dz, 'player', st || emg || moto, st ? 4.5 : 2); } }
    // tramvay vagonları (x, z, yön x, yön z): karşıdan gelen tramvay kendi rayında geçer, engel sayılmaz
    if (!ghost) for (let i = 0; i < this.blockers.length; i += 4) if (Math.abs(this.blockers[i] - c0.x) < 34 && Math.abs(this.blockers[i + 1] - c0.z) < 34) { const bv = this.blockers[i + 2] * dx + this.blockers[i + 3] * dz; if (bv < -0.3) continue; this.rel(a, c0, this.blockers[i], this.blockers[i + 1], rl); if (rl[0] < 30) take(rl[0], rl[1], 4.8, 1.3, 0, null, false, 2); }
    for (const q of this.zones) { if (Math.abs(q.x - c0.x) > 60 || Math.abs(q.z - c0.z) > 60) continue; this.rel(a, c0, q.x, q.z, rl); if (rl[0] <= 0 || rl[0] > 50) continue; const cr = Math.abs(Math.sin(q.yaw) * dx + Math.cos(q.yaw) * dz); take(rl[0], rl[1], cr * q.hl + (1 - cr) * q.hw, cr * q.hw + (1 - cr) * q.hl, 0, q, true, 5); }
    for (const q of this.parkBlock) { if (Math.abs(q.x - c0.x) > 55 || Math.abs(q.z - c0.z) > 55) continue; this.rel(a, c0, q.x, q.z, rl); if (rl[0] <= 0 || rl[0] > 50) continue; const cr = Math.abs(Math.sin(q.yaw) * dx + Math.cos(q.yaw) * dz); take(rl[0], rl[1], cr * 2.2 + (1 - cr) * 0.9, cr * 0.9 + (1 - cr) * 2.2, 0, q, true, 4); }
    // yayaya dur: şeridin içinde, önünde yaya varsa (en çok 6 sn bekler, sonra yavaşça ilerler)
    if (a.pedWait < 6) { let ped = false; for (const p of this.peds) { if (!p.alive || Math.abs(p.x - c0.x) > 18 || Math.abs(p.z - c0.z) > 18) continue; const ex = p.x - c0.x, ez = p.z - c0.z, along = ex * dx + ez * dz; if (along <= a.len / 2 || along > 14 + a.len / 2) continue; if (Math.abs(-ex * dz + ez * dx - a.lane) > a.hw + 0.45) continue; const g = along - a.len / 2 - 0.4; if (g < gap) { gap = g; lv = 0; lref = null; lpass = false; ls0 = 1.2; } ped = true; } if (ped && a.v < 0.5) a.pedWait += dt; else if (!ped) a.pedWait = 0; } else { a.pedWait += dt; if (a.pedWait > 9) a.pedWait = 0; }
    // sirenli araç: aynı yoldaki ve gireceği yoldaki araçlar sağa çekilip yavaşlar
    if (emg && a.siren) for (const b of this.cars) { if (b === a || !b.alive || b.role || b.free) continue; if (b.way === w) { const al = b.dir === a.dir ? b.s - a.s : w.len - b.s - a.s; if (al > -4 && al < 75) b.pullT = 1.2; } else if (b.way.i === nxw && rem < 60) { const al = b.dir === nxd ? b.s : b.way.len - b.s; if (al < 80 - rem) b.pullT = 1.2; } }
    // yol kenarına yanaşma (durak, yolcu, çöp)
    let blinkWant = a.nx && rem < 34 ? a.turn : 0, curb = false;
    const pl = a.plan;
    if (pl) {
      if (pl.way !== w) this.dropPlan(a);
      else {
        const d = pl.s - a.s;
        if (pl.st === 0) {
          if (d < -5 || (pl.kind === 1 && (!pl.ped || !pl.ped.alive || pl.ped.st !== 5))) this.dropPlan(a);
          else if (d < 48) { blinkWant = 2; curb = true; target = Math.min(target, dec(Math.max(0, d), 2.2) + 0.25); if (d < 0.9 && a.v < 0.7) this.arrive(a); }
        } else if (pl.st === 1) {
          target = 0; curb = true; blinkWant = pl.kind >= 3 ? 3 : 2; pl.t -= dt;
          if (pl.kind === 1 && (!pl.ped || pl.ped.ref !== a || !pl.ped.alive)) pl.t = Math.min(pl.t, 0.6);
          if (pl.t <= 0) { pl.st = 2; pl.t = 1.3; }
        } else { blinkWant = 1; curb = pl.t > 0.4; pl.t -= dt; if (pl.t > 0) target = 0; else { a.plan = null; if (a.role === 3 || a.svc) this.planFor(a); } }
      }
    }
    // geçiş: duran ya da yavaş engelin yanından dolaşma (motokurye her yavaş aracın yanından süzülür)
    if (a.passRef) {
      const rp = this.refPos(a.passRef); let done = !rp;
      if (rp) { this.rel(a, c0, rp[0], rp[1], rl); a.passT -= dt; if (rl[0] < -(rp[2] + a.len / 2 + 1.5) || rl[0] > 60 || a.passT <= 0) done = true; }
      if (done) a.passRef = null;
    } else if (lref && lpass && !moto && !emg && w.oneway && Math.abs(a.laneB) > 1 && gap < 34 && !a.plan && a.stun <= 0 && rem > 12) {
      // çok şeritli yolda şeridi kapalıysa (olay yeri, duran otobüs, onların kuyruğu) öbür şeride geçer ve orada kalır
      if (lv < 0.5 * v0 && this.laneFree(a, c0, -a.laneB, 20, null, car)) { a.laneB = -a.laneB; a.blockT = 0; }
    } else if (lref && (lpass || moto || emg) && gap < 15 && !(a.plan && a.plan.st > 0) && a.stun <= 0) {
      let ok = false;
      if (moto) ok = lv < 0.6 * v0 && a.blockT > 0.3; else if (emg) ok = lv < 0.7 * v0;
      else ok = lv < 0.6 && a.blockT > a.patience && !a.atRed && (rem > 16 || a.blockT > 9);
      if (a.v < Math.max(1.2, 0.5 * v0) && lv < 0.6 * v0) a.blockT += dt;
      if (ok) {
        const need = a.hw + lhw + (moto ? 0.35 : 0.6); let tgt = llat - need; // yanal açıklık, "yolumda" sayma payından büyük olmalı (yoksa engelin yanında takılır)
        if (tgt < this.leftLim(w, a.hw) || (moto && !w.oneway && tgt < -0.8)) { const t2 = llat + need; tgt = t2 <= this.rightLim(w, a.hw) + (moto ? 0.6 : 0.05) ? t2 : NaN; }
        if (!isNaN(tgt) && this.laneFree(a, c0, tgt, gap + 2 * lhl + 10 + (!w.oneway && tgt - a.hw < 0 ? 30 : 0), lref, car)) { a.passRef = lref; a.passL = tgt; a.passT = 14; a.blockT = 0; }
      }
    } else a.blockT = Math.max(0, a.blockT - dt * 0.5);
    // şerit: hedefe doğru kayar (hızla orantılı: dururken yana kaymaz)
    let laneT = a.laneB;
    if (curb) { laneT = Math.max(a.laneB, this.rightLim(w, a.hw)); if (!blinkWant) blinkWant = 2; }
    else if (a.pullT > 0 && !emg) { laneT = pullL; if (!blinkWant && Math.abs(pullL - a.lane) > 0.3) blinkWant = pullL < a.lane ? 1 : 2; }
    if (a.passRef) { laneT = a.passL; blinkWant = a.passL < a.lane - 0.3 ? 1 : a.passL > a.lane + 0.3 ? 2 : blinkWant; }
    a.laneT = laneT;
    { const dl = laneT - a.lane, mx = (moto ? Math.min(2.6, 0.4 + 0.9 * a.v) : Math.min(1.7, 0.2 + 0.5 * a.v)) * dt; let nl = a.lane + (Math.abs(dl) <= mx ? dl : Math.sign(dl) * mx); if (nl > a.lane) nl = Math.max(a.lane, Math.min(nl, sideR)); else nl = Math.min(a.lane, Math.max(nl, sideL)); a.lane = nl; }
    if (a.hurt > 0.2 && (a.stun > 0 || a.hurt > 0.5)) blinkWant = 3;
    a.blink = moto ? 0 : blinkWant;
    // hız: serbest yolda hedef hıza yumuşak çıkış; öndekine hız farkına ve aralığa göre uyum (akıllı sürücü modeli)
    const aMax = K.acc * (emg ? 1.25 : 1) * (a.hurry > 0 ? 1.2 : 1), bC = 2.8, T = moto ? 0.7 : emg ? 0.8 : 1.05;
    let accI = aMax * (1 - Math.pow(a.v / Math.max(0.5, v0), 4)); if (accI < -3) accI = -3;
    if (gap < 1e8) {
      const s0 = lref !== null && lref === a.passRef ? 0.8 : ls0, dv = a.v - lv, ss = s0 + Math.max(0, a.v * T + (a.v * dv) / (2 * Math.sqrt(aMax * bC))), g = Math.max(0.12, gap);
      accI -= aMax * (ss / g) * (ss / g); if (gap < s0 * 0.45) accI = Math.min(accI, -4);
    }
    accI = Math.max(-9.5, accI);
    const vCap = target >= a.v ? Math.min(target, a.v + aMax * dt) : a.v - Math.min(a.v - target, 6.5 * dt);
    let vNew = Math.max(0, Math.min(a.v + accI * dt, vCap)); if (vNew < 0.2 && a.v < 0.2 && gap < ls0 + 0.4 && lv < 0.3) vNew = 0;
    a.acc = (vNew - a.v) / Math.max(dt, 1e-4); a.v = vNew; a.blk = lref !== null && lpass && gap < 22 && lv < 1.5;
    { const L = lref as Ref | null; a.gap = gap < 1e8 ? gap : -1; a.lead = L && L !== 'player' && 'id' in L ? L.id : 0; a.why = a.stun > 0 ? 6 : target < v0 * 0.5 && (gap > 1e8 || target < a.v + 0.5) ? 1 : gap > 1e8 || accI > 0 ? 0 : L === 'player' ? 3 : L === null ? 4 : 'id' in L ? 2 : 5; }
    a.brk = a.acc < -0.6 || (a.v < 0.25 && (target < 0.3 || gap < ls0 + 2)) ? 1 : Math.max(0, a.brk - dt * 4);
    // korna: önünde duran oyuncuya, ani frende
    a.honkCd -= dt; a.pushAcc = Math.max(0, a.pushAcc - dt * 0.6); if (a.crashT > 0) a.crashT -= dt;
    if (lref === 'player' && lv < 0.8 && a.v < 0.6 && gap < 7 && !a.atRed && a.stun <= 0) { a.honk += dt; if (a.honk > 2 && a.honkCd <= 0) { this.sound(a.kind === 1 || a.kind >= 8 ? 'air' : a.honk > 8 ? 'honk1' : 'honk', a); a.honkCd = 2.5 + Math.random() * 4.5; } }
    else { a.honk = Math.max(0, a.honk - dt); if (a.acc < -8 && a.v > 5 && a.honkCd <= 0 && (a.why === 2 || a.why === 3)) { if (Math.random() < 0.5) this.sound('honk', a); a.honkCd = 6 + Math.random() * 8; } }
    a.s += a.v * dt;
    if (a.svc === 3 && a.occupied) { a.fare -= a.v * dt; if (a.fare <= 0 && !a.plan && rem > 80) this.planFor(a); }
    if (a.role === 3 && !a.plan && rem > 45 && a.stun <= 0) this.planFor(a);
    // kilitlenme çözücü: 45 sn'dir kıpırdamayan araç oyuncudan uzaktaysa başka yerde yeniden doğar
    const idle = a.v < 0.3; a.stuckT = idle && !a.atRed && !(a.plan && a.plan.st > 0) && a.stun <= 0 ? a.stuckT + dt : idle ? a.stuckT : 0;
    if (a.stuckT > 45 && Math.hypot(a.x - px, a.z - pz) > 90) { a.alive = false; return false; }
    let turned = false;
    if (a.s >= w.len) { const hh = this.hold.get(nodeId); if (hh && hh.a === a) hh.t = Math.min(hh.t, hh.pri ? 0.7 : 1.6); const extra = a.s - w.len; if (!this.nextWay(a)) { a.alive = false; return false; } a.s = extra; turned = true; }
    const p = this.pose(a.way, a.s, a.dir, a.lane);
    // kavşakta yeni yolun şeridine sıçramak yerine kayarak geç: eski konumla fark zamanla erir
    if (turned && a.x !== 0) { a.ox = a.x + Math.sin(a.yaw) * a.v * dt - p.x; a.oz = a.z + Math.cos(a.yaw) * a.v * dt - p.z; const l = Math.hypot(a.ox, a.oz); if (l > 9) { a.ox = a.oz = 0; } }
    const fade = Math.exp(-dt * Math.max(0.8, a.v * 0.28)); a.ox *= fade; a.oz *= fade;
    const nx = p.x + a.ox, nz = p.z + a.oz, mvx = nx - a.x, mvz = nz - a.z, mv = Math.hypot(mvx, mvz);
    // burun gidiş yönüne bakar (dönüşlerde yay çizer); dönüş hızı aracın hızıyla sınırlıdır (yerinde fırıl dönmez)
    const yaw = mv > 0.02 && a.x !== 0 && mv < 3 ? Math.atan2(mvx, mvz) : mv <= 0.02 && a.v < 0.3 ? a.yaw : Math.atan2(p.dx, p.dz);
    let dy = yaw - a.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); a.yaw += clamp(dy * Math.min(1, dt * 7), -(0.6 + a.v * 0.5) * dt, (0.6 + a.v * 0.5) * dt);
    a.ob.vx = mvx / Math.max(dt, 1e-3); a.ob.vz = mvz / Math.max(dt, 1e-3); a.ob.w = 0;
    a.x = nx; a.z = nz;
    const hf = a.way.ys ? p.y : this.G.H(p.x + p.dx * 1.5, p.z + p.dz * 1.5), hb = a.way.ys ? p.y : this.G.H(p.x - p.dx * 1.5, p.z - p.dz * 1.5);
    a.y = a.way.ys ? p.y + 0.05 : (hf + hb) / 2; a.pitch = Math.atan2(hf - hb, 3);
    // yan eğim: yol yamaçta yatıksa araç da yatar (yoksa bir yanı havada kalıyordu)
    if (a.way.ys) a.roll = 0; else { const hr = this.G.H(p.x - p.dz * 0.8, p.z + p.dx * 0.8), hl = this.G.H(p.x + p.dz * 0.8, p.z - p.dx * 0.8); a.roll += (Math.atan2(hr - hl, 1.6) - a.roll) * Math.min(1, dt * 8); a.y = Math.max(a.y, (hr + hl) / 2 - 0.05); }
    if (a.down > 0) a.down = Math.max(0, a.down - dt * 1.5); // devrilmiş motosiklet doğrulur
    a.ob.x = a.x; a.ob.z = a.z; a.ob.yaw = a.yaw;
    return true;
  }
  // ---------- çarpışma: raydan çıkma, savrulma, yola dönüş ----------
  private height(x: number, z: number, ref: number) { const g = this.G.H(x, z), d = this.R.deckAt(x, z, ref + 1); return d !== null && d > g - 0.5 ? d + 0.05 : g; }
  /** aracı bulunduğu yerde zemine oturt (yükseklik, eğim) ve çarpışma gövdesini güncelle */
  private settle(a: Agent, dt = 1) {
    const fx = Math.sin(a.yaw), fz = Math.cos(a.yaw), hf = this.height(a.x + fx * 1.5, a.z + fz * 1.5, a.y), hb = this.height(a.x - fx * 1.5, a.z - fz * 1.5, a.y), hr = this.height(a.x - fz * 0.8, a.z + fx * 0.8, a.y), hl = this.height(a.x + fz * 0.8, a.z - fx * 0.8, a.y), k = Math.min(1, dt * 10);
    a.y += ((hf + hb) / 2 - a.y) * k; a.pitch += (Math.atan2(hf - hb, 3) - a.pitch) * k; a.roll += (Math.atan2(hr - hl, 1.6) - a.roll) * k;
    const o = a.ob; o.x = a.x; o.z = a.z; o.yaw = a.yaw;
  }
  /** araca itki (J, kg·m/sn). Hafif dokunuşta araç yalnız duraklar; güçlü darbede raydan çıkar, kendi ataletiyle savrulur */
  private knock(a: Agent, jx: number, jz: number, cx: number, cz: number, power: number, byPlayer: boolean) {
    const jl = Math.hypot(jx, jz), dv = jl / a.mass; a.pushAcc += dv;
    if (!a.free) {
      if (a.role !== 2 && power < 0.9 && a.pushAcc < 0.5) { a.stun = Math.max(a.stun, 1.2); if (byPlayer && a.honkCd <= 0) { this.sound('honk', a); a.honkCd = 2.5; } return; }
      a.free = true; a.fvx = a.role === 2 ? 0 : a.ob.vx; a.fvz = a.role === 2 ? 0 : a.ob.vz; a.fw = 0; a.passRef = null; if (a.plan) this.dropPlan(a);
      for (const [k, h] of this.hold) if (h.a === a) this.hold.delete(k);
    }
    a.fvx += jx / a.mass; a.fvz += jz / a.mass; a.restT = 0;
    const rx = cx - a.x, rz = cz - a.z; a.fw = clamp(a.fw + ((rz * jx - rx * jz) / (a.mass * (a.len * a.len + 4 * a.hw * a.hw))) * 12, -4, 4);
    a.ob.vx = a.fvx; a.ob.vz = a.fvz; a.ob.w = a.fw; // çarpışma gövdesi hemen güncellenir (aynı karedeki sonraki fizik adımı itkiyi yinelemesin)
    if (power > 2.2) {
      a.hurt = Math.min(1, a.hurt + power * 0.03 * Math.min(1.6, 1500 / a.mass)); if (a.kind === 5 && power > 3) a.down = 1;
      if (a.crashT <= 0) { a.crashT = 0.35; this.onCrash?.(cx, a.y + 0.6, cz, jl ? jx / jl : 0, jl ? jz / jl : 1, Math.min(1, power / 14), a.col, power > 8 && a.kind !== 5); if (!byPlayer) this.sound('crash', a, Math.min(1, power / 12)); }
      if (this.crashCd <= 0) { this.crashCd = 2.5; this.gawk(cx, cz, 34, 5 + Math.min(6, power * 0.4)); }
      if (byPlayer && a.honkCd <= 0 && Math.random() < 0.6) { this.sound(a.kind === 1 || a.kind >= 8 ? 'air' : 'honk1', a); a.honkCd = 5; }
    }
  }
  private freeStep(a: Agent, dt: number) {
    const fx = Math.sin(a.yaw), fz = Math.cos(a.yaw), rx = -fz, rz = fx;
    let vl = a.fvx * fx + a.fvz * fz, vs = a.fvx * rx + a.fvz * rz;
    // lastik sürtünmesi: yana doğru güçlü (araç yan kayarken çabuk durur), ileri doğru fren kadar
    const lat = a.down > 0.5 ? 5 : 7.5, lon = 3.4 + a.hurt * 2;
    vs -= Math.sign(vs) * Math.min(Math.abs(vs), lat * dt); vl -= Math.sign(vl) * Math.min(Math.abs(vl), lon * dt);
    a.fvx = fx * vl + rx * vs; a.fvz = fz * vl + rz * vs;
    a.fw *= Math.exp(-2.2 * dt); a.fw -= Math.sign(a.fw) * Math.min(Math.abs(a.fw), 0.9 * dt);
    a.x += a.fvx * dt; a.z += a.fvz * dt; a.yaw += a.fw * dt; if (a.crashT > 0) a.crashT -= dt; a.pushAcc = Math.max(0, a.pushAcc - dt * 0.6);
    // duvarlar
    if (this.wallPush) for (const off of [a.len * 0.3, -a.len * 0.3]) {
      const cx = a.x + fx * off, cz = a.z + fz * off, p = this.wallPush(cx, cz, a.hw + 0.15); if (!p) continue;
      a.x += p[0]; a.z += p[1]; const l = Math.hypot(p[0], p[1]) || 1, nx = p[0] / l, nz = p[1] / l, vn = a.fvx * nx + a.fvz * nz;
      if (vn < 0) { a.fvx -= vn * nx * 1.1; a.fvz -= vn * nz * 1.1; a.fw *= 0.5; if (-vn > 3 && a.crashT <= 0) { a.crashT = 0.4; a.hurt = Math.min(1, a.hurt + -vn * 0.03); this.onCrash?.(cx - nx * a.hw, a.y + 0.6, cz - nz * a.hw, nx, nz, Math.min(1, -vn / 14), a.col, false); this.sound('crash', a, Math.min(1, -vn / 12)); } }
    }
    // başka araçlar ve park etmiş arabalar
    for (const b of this.cars) {
      if (b === a || !b.alive || Math.abs(a.x - b.x) > 10 || Math.abs(a.z - b.z) > 10) continue;
      const h = obbHit(a.x, a.z, a.yaw, a.len / 2, a.hw, b.x, b.z, b.yaw, b.len / 2, b.hw); if (!h) continue;
      const nx = h.nx, nz = h.nz, cx = h.cx, cz = h.cz; a.x += nx * h.d * 0.6; a.z += nz * h.d * 0.6;
      const bvx = b.free ? b.fvx : b.role === 2 ? 0 : b.ob.vx, bvz = b.free ? b.fvz : b.role === 2 ? 0 : b.ob.vz, rvn = (a.fvx - bvx) * nx + (a.fvz - bvz) * nz;
      if (rvn < 0) { const J = (-1.2 * rvn) / (1 / a.mass + 1 / b.mass); a.fvx += (J * nx) / a.mass; a.fvz += (J * nz) / a.mass; this.knock(b, -J * nx, -J * nz, cx, cz, -rvn, false); }
    }
    for (const b of this.parkedL) {
      if (Math.abs(a.x - b.x) > 8 || Math.abs(a.z - b.z) > 8) continue;
      const h = obbHit(a.x, a.z, a.yaw, a.len / 2, a.hw, b.x, b.z, b.yaw, 2.2, 0.9); if (!h) continue;
      const nx = h.nx, nz = h.nz, cx = h.cx, cz = h.cz; a.x += nx * h.d; a.z += nz * h.d; const rvn = (a.fvx - b.vx) * nx + (a.fvz - b.vz) * nz;
      if (rvn < 0) { const J = (-1.15 * rvn) / (1 / a.mass + 1 / 1300); a.fvx += (J * nx) / a.mass; a.fvz += (J * nz) / a.mass; this.hitParked(b, -J * nx, -J * nz, cx, cz, -rvn); }
    }
    this.settle(a, dt); a.ob.vx = a.fvx; a.ob.vz = a.fvz; a.ob.w = a.fw; a.v = 0; a.brk = 1; a.blink = a.kind === 5 ? 0 : 3;
    const sp = Math.hypot(a.fvx, a.fvz); if (sp < 0.3 && Math.abs(a.fw) < 0.15) a.restT += dt; else a.restT = 0;
    if (a.restT > 1.2 + a.hurt * 5) this.recover(a);
  }
  /** savrulan araç durdu: en yakın yola, baktığı yöne göre yeniden bağlanır; ağır hasarlıysa olduğu yerde dörtlüleri yakıp kalır */
  private recover(a: Agent) {
    const n = a.hurt < 0.7 && a.role !== 2 ? this.R.nearest(a.x, a.z, 30, drivable, a.y) : null;
    a.free = false; a.fvx = a.fvz = a.fw = 0; a.ob.vx = a.ob.vz = 0; a.ob.w = 0; a.v = 0;
    if (!n) { if (a.role !== 2) { a.role = 2; a.life = 40 + Math.random() * 30; a.smoke = a.hurt > 0.6; a.siren = false; } a.blink = a.kind === 5 ? 0 : 3; return; }
    const w = n.w, fx = Math.sin(a.yaw), fz = Math.cos(a.yaw); let dir: 1 | -1 = fx * n.dx + fz * n.dz >= 0 ? 1 : -1; if (w.oneway) dir = 1;
    const s1 = w.cum[n.k] + (w.cum[n.k + 1] - w.cum[n.k]) * n.t, ddx = a.x - n.px, ddz = a.z - n.pz;
    a.way = w; a.dir = dir; a.s = clamp(dir === 1 ? s1 : w.len - s1, 0, w.len - 0.5); a.laneB = this.laneOff(w) + (a.kind === 5 ? 0.45 : 0); a.laneT = a.laneB;
    a.lane = clamp((-ddx * n.dz + ddz * n.dx) * dir, -w.width / 2, w.width / 2);
    const p = this.pose(w, a.s, dir, a.lane); a.ox = a.x - p.x; a.oz = a.z - p.z;
    a.nx = null; a.pk = false; a.left = false; a.turn = 0; a.nd = 1; a.yieldT = 0; a.stuckT = 0; a.blockT = 0; a.plan = null; a.stun = 0.8 + a.hurt * 5; a.blink = a.hurt > 0.2 && a.kind !== 5 ? 3 : 0; this.planFor(a);
  }
  // ---------- dışarıya açık işlemler ----------
  /** sirenli araç ya da çöp kamyonu: oyuncunun çevresinde, görüş dışında bir yola konur */
  private spawnSpecial(kind: number, role: number, car: PlayerLike): Agent | null {
    const [fx, fz] = car.fwd, px = this.px, pz = this.pz, back = role === 1;
    for (let tries = 0; tries < 12; tries++) {
      const ang = Math.atan2(back ? -fx : fx, back ? -fz : fz) + (Math.random() - 0.5) * (back ? 1.5 : 1.3), rr = back ? 200 + Math.random() * 110 : 130 + Math.random() * 90;
      const n = this.R.nearest(px + Math.sin(ang) * rr, pz + Math.cos(ang) * rr, 80, (w) => drivable(w) && !w.bridge && w.len > 60 && (role === 1 ? w.code <= 4 : w.code >= 4 && w.code <= 6 && w.width >= 6.5)); if (!n) continue;
      const d = Math.hypot(n.px - px, n.pz - pz); if (d < 120 || d > 380) continue;
      const w = n.w, s1 = w.cum[n.k] + (w.cum[n.k + 1] - w.cum[n.k]) * n.t; let dir: 1 | -1 = (px - n.px) * n.dx + (pz - n.pz) * n.dz >= 0 ? 1 : -1; if (role !== 1) dir = Math.random() < 0.5 ? 1 : -1;
      if (w.oneway) { if (dir === -1 && role === 1) continue; dir = 1; }
      const s = dir === 1 ? s1 : w.len - s1; if (s > w.len - 30) continue;
      if (this.cars.some((c) => c.alive && Math.abs(c.x - n.px) < 14 && Math.abs(c.z - n.pz) < 14)) continue;
      const a = this.mk(kind, w, dir, s, null); a.pool = false; a.role = role; a.svc = 0; a.occupied = false; a.sf = 1; a.beacon = true;
      if (role === 1) { a.siren = true; a.v = 8; if (w.oneway && Math.abs(a.laneB) > 1) a.laneB = a.laneT = a.lane = 0; } else this.planFor(a);
      this.cars.push(a); return a;
    }
    return null;
  }
  /** olay yeri için sabit araç (kaza, arıza). kind: araç türü; hex: renk. Kaldırmak için removeFixed */
  addFixed(kind: number, x: number, z: number, yaw: number, hex: string | null, o: { blink?: number; smoke?: boolean; beacon?: boolean; hurt?: number } = {}): Agent {
    const n = this.R.nearest(x, z, 60, drivable), w = n ? n.w : this.R.ways.find(drivable)!;
    const a = this.mk(kind, w, 1, 0, null); a.pool = false; a.role = 2; a.svc = 0; a.occupied = false; a.x = x; a.z = z; a.yaw = yaw; a.y = this.G.H(x, z); if (hex) a.col.set(hex);
    a.blink = o.blink ?? 0; a.smoke = !!o.smoke; a.beacon = !!o.beacon; a.hurt = o.hurt ?? 0; a.life = 1e9; this.settle(a); this.cars.push(a); return a;
  }
  removeFixed(a: Agent) { a.alive = false; }
  /** olay yerinde duran kişi. gest: 0 yok, 1 tartışıyor (kollar), 2 telefonla çekiyor, 3 el sallıyor (işçi). Kaldırmak için removeStander */
addStander(x: number, z: number, yaw: number, o: { shirt?: string; pants?: string; gest?: number; variant?: number; role?: Role } = {}): object | null {
    const F = this.folk; if (!F || !F.ready) return null; let p: Ped | null = null, bd = 50; for (const q of this.peds) { if (q.fixed) continue; if (!q.alive) { p = q; break; } if (q.st !== 0 || q.lead) continue; const d = Math.hypot(q.x - this.px, q.z - this.pz); if (d > bd) { bd = d; p = q; } }
    if (!p) { if (this.peds.length >= this.nPed) return null; p = {} as Ped; this.peds.push(p); }
    const n = this.R.nearest(x, z, 60, walkable), w = n ? n.w : this.R.ways.find(walkable)!;
    const role: Role | 'adult' = o.role && F.avs.some((q) => q.ready && q.role === o.role) ? o.role : 'adult';
    if (!this.initPed(p, w, 1, n ? clamp(w.cum[n.k] + (w.cum[n.k + 1] - w.cum[n.k]) * n.t, 1, w.len - 1) : 1, w.width / 2 + 1.2, role)) { if (!p.a) this.peds.splice(this.peds.indexOf(p), 1); return null; }
    if (p.walkJob) this.walkJob(p, ''); const a = p.a; a.hold = 0; p.x = x; p.z = z; p.y = this.G.H(x, z); p.yaw = yaw; p.st = 9; p.fixed = true; p.arm = o.gest ?? 0; p.vx = p.vz = 0; a.v = 0; a.wl = 0; p.lx = x + Math.sin(yaw); p.lz = z + Math.cos(yaw);
    if (o.shirt || o.pants) F.tint(a, o.shirt, o.pants);
    const R = Math.random() * 12; if (p.arm === 1) F.play(a, role === 'worker' ? 'talk0' : 'angry', 0, 0, 0, false, 1 + R); else if (p.arm === 2) { if (Math.random() < 0.5) F.play(a, 'phone', 0, 6, -6, false, 6 + R); else F.play(a, 'text', 0, 5, -5, false, 5 + R * 0.6); a.hold |= HOLD.phone; } else if (role === 'worker') F.play(a, 'work', 0, 0, 0, false, R * 0.8); else F.play(a, Math.random() < 0.5 ? 'listen0' : 'idle1', 0, 0, 0, false, R);
    return p;
  }
  removeStander(o: object | null) { const p = o as Ped | null; if (p && p.fixed) { p.fixed = false; p.alive = false; } }
  /** oyuncu kornaya bastı: yoldaki yayalar kaçar, çevredekiler döner bakar; önde oyalanan araçlar toparlanır */
  horn(car: PlayerLike) {
    const px = car.x, pz = car.z, [fx, fz] = car.fwd;
    for (const p of this.peds) {
      if (!p.alive || p.fixed) continue; const dx = p.x - px, dz = p.z - pz, d = Math.hypot(dx, dz); if (d > 26) continue;
      const along = dx * fx + dz * fz, lat = Math.abs(-dx * fz + dz * fx);
      if (p.st === 0) { if (along > 0 && lat < 3) { p.run = 1; p.alert = Math.max(p.alert, 1.4); } else if (p.cu >= 1 && p.gk <= 0 && Math.random() < 0.35) { p.st = 4; p.stT = 1 + Math.random() * 1.2; p.lx = px; p.lz = pz; p.arm = 0; p.gk = 5; } else { this.see(p, px, pz); p.glT = 1 + Math.random(); } }
    }
    for (const a of this.cars) {
      if (!a.alive || a.free || a.role === 2) continue; const dx = a.x - px, dz = a.z - pz, along = dx * fx + dz * fz; if (along < 2 || along > 32 || Math.abs(-dx * fz + dz * fx) > 2.6) continue;
      if (Math.sin(a.yaw) * fx + Math.cos(a.yaw) * fz < 0.5) continue; // aynı yöne gidenler
      a.hurry = 4; a.pedWait = Math.max(a.pedWait, 5); a.yieldT += 3; if (a.plan && a.plan.st === 1 && a.plan.kind !== 0) a.plan.t = Math.min(a.plan.t, 0.6);
      if (a.way.oneway && a.way.lanes >= 2 && Math.abs(a.laneB) > 1 && !a.plan && this.laneFree(a, this.pose(a.way, a.s, a.dir, 0), -a.laneB, 14, null, car)) a.laneB = -a.laneB; // çok şeritli yolda öbür şeride geçip yol verir
      if (a.honkCd <= 0 && Math.random() < 0.2) { this.sound('honk', a); a.honkCd = 4; }
    }
  }
  /** (x, z) çevresindeki yayalar durup oraya bakar (kaza, olay). Bir kısmı telefonla çeker */
  gawk(x: number, z: number, r: number, dur: number) {
    for (const p of this.peds) {
      if (!p.alive || p.st !== 0 || p.cu < 1 || p.gk > 0) continue; const d = Math.hypot(p.x - x, p.z - z); if (d > r || d < 3.5 || Math.random() > 0.75) continue;
      p.st = 4; p.stT = dur * (0.6 + Math.random() * 0.6); p.lx = x; p.lz = z; p.arm = Math.random() < 0.25 ? 2 : 0; p.gk = 25 + Math.random() * 20; if (this.folk) { if (p.arm === 2) { this.folk.play(p.a, 'photo', 0.5, 0, 0, true); p.a.hold |= HOLD.phone; p.stT = 8; } else this.folk.play(p.a, Math.random() < 0.5 ? 'listen0' : 'idle1', 0.5, 0, 0, false, Math.random() * 10); }
    }
  }
  /** yol üstünde bir nokta (olaylar için): s yol boyunca, lat merkezden sağa */
  poseAt(w: Way, s: number, dir: 1 | -1, lat: number) { return this.pose(w, s, dir, lat); }
  /** bu yolda araçların gittiği şeridin merkezden uzaklığı */
  laneCenter(w: Way) { return this.laneOff(w); }
  /** (x, z) çevresinde r metre içinde trafik aracı var mı */
  near(x: number, z: number, r: number) { for (const a of this.cars) if (a.alive && Math.abs(a.x - x) < r && Math.abs(a.z - z) < r) return true; return false; }
  /** küçük haritada nokta olarak çizmek için */
  dots() { return this.cars.filter((a) => a.alive).map((a) => [a.x, a.z]); }
  /** deneme ve hata ayıklama için sayılar */
  stats() { const c = this.cars.filter((a) => a.alive), p = this.peds.filter((q) => q.alive); return { cars: c.length, moving: c.filter((a) => a.v > 0.5).length, free: c.filter((a) => a.free).length, fixed: c.filter((a) => a.role === 2).length, emg: c.filter((a) => a.role === 1).length, passing: c.filter((a) => a.passRef).length, plans: c.filter((a) => a.plan).length, stuck: c.filter((a) => a.stuckT > 20).length, peds: p.length, pedStates: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((s) => p.filter((q) => q.st === s).length) }; }
  get agents() { return this.cars; }
  get people() { return this.peds; }
  // ---------- her kare ----------
  update(dt: number, car: PlayerLike, night: number) {
    const px = car.x, pz = car.z, [fx, fz] = car.fwd; this.px = px; this.pz = pz; this.t += dt;
    this.stillT = car.speed < 0.8 ? this.stillT + dt : 0; this.shoutCd -= dt; this.crashCd -= dt;
    if (!this.stopsByWay && this.stopList.length) this.stopsOf(this.R.ways[0]);
    if (Math.hypot(px - this.nearAt[0], pz - this.nearAt[1]) > 40) { this.nearAt = [px, pz]; this.nearStops = this.allStops.filter((q) => Math.hypot(q.x - px, q.z - pz) < 230); }
    // nüfus: saate göre yoğunluk; uzaklaşan araç başka yerde yeniden doğar
    const want = Math.max(2, Math.round(this.nCar * this.dens.car)); let pool = 0, alive = 0;
    for (const a of this.cars) if (a.pool) { pool++; if (a.alive) alive++; }
    while (pool < this.nCar && alive < want) { const a = this.spawnCar(null, px, pz, fx, fz, true); if (!a) break; a.pool = true; this.cars.push(a); pool++; alive++; }
    for (const a of this.cars) {
      if (!a.pool) continue; const d = Math.hypot(a.x - px, a.z - pz);
      if (a.alive && d <= 520 && !(alive > want && d > 300 && ((a.x - px) * fx + (a.z - pz) * fz) / d < 0.3)) continue;
      if (a.alive) alive--; a.alive = false;
      if (alive < want) { const r = this.spawnCar(a, px, pz, fx, fz, false); if (r) { a.pool = true; alive++; } }
    }
    for (const a of this.cars) if (a.alive && a.role === 2 && !a.free && a.life < 1e8) { a.life -= dt; if (a.life < 0 && Math.hypot(a.x - px, a.z - pz) > 140) a.alive = false; } // bozulup kalan araç bir süre sonra (oyuncu uzaktayken) kaldırılır
    // sirenli araç ve çöp kamyonu: arada bir, en çok birer tane
    let dead = false, emg = 0, garb = 0;
    for (const a of this.cars) {
      if (a.pool) continue; if (!a.alive) { dead = true; continue; }
      const d = Math.hypot(a.x - px, a.z - pz);
      if (a.role === 1) { emg++; if (d < 45) a.passed = true; if (d > 460) a.alive = false; } else if (a.role === 3) { garb++; if (d > 400) a.alive = false; }
    }
    if (dead) this.cars = this.cars.filter((a) => a.pool || a.alive);
    this.emgT -= dt; if (this.emgT <= 0) { this.emgT = 8; if (!emg && this.spawnSpecial(6 + Math.floor(Math.random() * 3), 1, car)) this.emgT = 110 + Math.random() * 110; }
    this.garbT -= dt; if (this.garbT <= 0) { this.garbT = 10; if (!garb && this.spawnSpecial(9, 3, car)) this.garbT = 120 + Math.random() * 120; }
    for (const [k, h] of this.hold) { h.t -= dt; h.age += dt; if (h.t <= 0 || !h.a.alive || h.a.free) this.hold.delete(k); }
    for (const [k, v] of this.emgNode) { v.t -= dt; if (v.t <= 0) this.emgNode.delete(k); }
    // hareket
    this.sirens.length = 0;
    for (const a of this.cars) {
      if (!a.alive) continue;
      if (a.free) this.freeStep(a, dt);
      else if (a.role === 2) { a.v = 0; a.ob.vx = a.ob.vz = 0; a.ob.w = 0; a.brk = 0; if (a.crashT > 0) a.crashT -= dt; a.pushAcc = Math.max(0, a.pushAcc - dt * 0.6); }
      else if (!this.drive(a, dt, car)) continue;
      { const vf = a.free ? a.fvx * Math.sin(a.yaw) + a.fvz * Math.cos(a.yaw) : a.v; a.odo += vf * dt; let dy = a.yaw - a.yp; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); a.yp = a.yaw;
        const t = !(Math.abs(dy) < 0.5) || a.free ? 0 : vf > 0.6 ? clamp(Math.atan((-dy * a.len * 0.6) / (vf * dt)), -0.55, 0.55) : a.str; a.str += (t - a.str) * Math.min(1, dt * 6); }
      if (a.siren) this.sirens.push({ x: a.x, z: a.z, vx: a.ob.vx, vz: a.ob.vz, type: a.kind - 6 });
      // hasarlı araç: kaputtan duman
      if ((a.smoke || a.hurt > 0.55) && this.onPuff && Math.abs(a.x - px) < 120 && Math.abs(a.z - pz) < 120) { a.smokeT += dt * (4 + a.hurt * 8); if (a.smokeT > 1) { a.smokeT = 0; const k = a.len / 2 - 0.6; this.onPuff(a.x + Math.sin(a.yaw) * k + (Math.random() - 0.5) * 0.4, a.y + 1 + (a.kind === 0 || a.kind === 2 ? 0 : 0.4), a.z + Math.cos(a.yaw) * k + (Math.random() - 0.5) * 0.4, a.hurt > 0.8 ? 0.2 : 0.5); } }
    }
    this.obstacles = []; for (const a of this.cars) if (a.alive && Math.abs(a.x - px) < 34 && Math.abs(a.z - pz) < 34) this.obstacles.push(a.ob);
    this.updateParked(px, pz, dt);
    this.draw(night, car);
    this.updatePeds(dt, car);
  }
  /** kameranın yeri: takip kamerası arkadaki otobüs ya da kamyonun içine girerse o araç çizilmez (görüntüyü kapatmasın) */
  eye = { x: 1e9, y: 0, z: 1e9 };
  private hides(a: Agent) { const h = TALL[a.kind]; if (!h || this.eye.y > a.y + h + 0.3) return false; const dx = this.eye.x - a.x, dz = this.eye.z - a.z, fx = Math.sin(a.yaw), fz = Math.cos(a.yaw); return Math.abs(dx * fx + dz * fz) < a.len / 2 + 0.7 && Math.abs(-dx * fz + dz * fx) < a.hw + 0.5; }
  private draw(night: number, car: PlayerLike) {
    let nl = 0, nb = 0, nc = 0, nf = 0; const cnt = new Array(NK).fill(0); const m = this.tmpM, q = this.q, P = this.P, S = this.S, C = this.C, L = this.tmpL;
    const blinkOn = (this.t * 1.45) % 1 < 0.5, cap = this.blinkMesh.instanceMatrix.count;
    const blink = (side: number, hw: number, len: number, lift: number) => { if (nb >= cap) return; L.makeScale((side * hw) / 0.9, 1, len / 4.4); L.elements[13] = lift; this.tmpM2.multiplyMatrices(m, L); this.blinkMesh.setMatrixAt(nb++, this.tmpM2); };
    for (const a of this.cars) {
      if (!a.alive) continue;
      this.e.set(-a.pitch, a.yaw, -a.roll - (a.down > 0 ? Math.min(1, a.down * 2) * 1.35 : 0), 'YXZ'); q.setFromEuler(this.e); P.set(a.x, a.y + (a.down > 0 ? Math.min(1, a.down * 2) * 0.22 : 0), a.z); m.compose(P, q, S);
      const me = this.kindMesh[a.kind]; if (cnt[a.kind] >= me.instanceMatrix.count || this.hides(a)) continue;
      (me.geometry.attributes.aDyn as THREE.InstancedBufferAttribute).setXYZW(cnt[a.kind], a.brk > 0.3 ? 1 : 0, (a.odo / this.kindR[a.kind]) % 6.28319, a.str, a.role === 2 ? -1 : (a.id * 0.618034) % 1);
      me.setMatrixAt(cnt[a.kind], m); me.setColorAt(cnt[a.kind]++, a.col);
      const sedan = a.kind === 0 || a.kind === 2 || a.kind === 6;
      if (nl < this.beamMesh.instanceMatrix.count && !(a.role === 2 && a.hurt > 0.5)) { this.beamMesh.setMatrixAt(nl, m); if (sedan) { this.headMesh.setMatrixAt(nl, m); this.tailMesh.setMatrixAt(nl, m); this.tailMesh.setColorAt(nl, a.brk > 0.3 ? BRAKEC : TAILC); } else { this.headMesh.setMatrixAt(nl, ZERO); this.tailMesh.setMatrixAt(nl, ZERO); } nl++; }
      if (a.blink && blinkOn && a.kind !== 5) { const lift = a.kind === 1 ? 0.2 : a.kind >= 7 ? 0.25 : a.kind === 3 || a.kind === 4 ? 0.12 : 0; if (a.blink !== 2) blink(1, a.hw, a.len, lift); if (a.blink !== 1) blink(-1, a.hw, a.len, lift); }
      if (a.beacon && nc + 2 <= this.beaconMesh.instanceMatrix.count) {
        const B = BEACON[a.kind]; if (B) {
          const ph = a.kind === 9 ? (this.t * 1.6) % 1 < 0.5 ? 0 : -1 : (this.t * 3.3 + a.id) % 1 < 0.5 ? 0 : 1;
          for (let i = 0; i < 2; i++) { if (a.kind === 9 && i) break; const on = ph === i, c = B.c[i], k = on ? 2.4 : 0.12; L.makeTranslation(B.p[i][0], B.p[i][1], B.p[i][2]); if (a.kind === 9) L.scale(this.V.set(0.44, 1.2, 0.8)); else if (a.kind === 8) L.scale(this.V.set(1.34, 1.1, 1.16)); this.tmpM2.multiplyMatrices(m, L); this.beaconMesh.setMatrixAt(nc, this.tmpM2); this.beaconMesh.setColorAt(nc++, C.setRGB(c[0] * k, c[1] * k, c[2] * k)); }
          if (ph >= 0 && nf < this.flashMesh.instanceMatrix.count) { const c = B.c[ph]; this.flashMesh.setMatrixAt(nf, m); this.flashMesh.setColorAt(nf++, C.setRGB(c[0], c[1], c[2])); }
        }
      }
    }
    // park etmiş arabanın alarmı: dörtlüler
    if (blinkOn) for (const p of this.parkedL) if (p.alarm > 0) { this.e.set(-p.pitch, p.yaw, 0, 'YXZ'); q.setFromEuler(this.e); P.set(p.x, p.y, p.z); m.compose(P, q, S); blink(1, 0.9, 4.4, 0); blink(-1, 0.9, 4.4, 0); }
    this.kindMesh.forEach((me, i) => { me.count = cnt[i]; me.instanceMatrix.needsUpdate = true; me.geometry.attributes.aDyn.needsUpdate = true; if (me.instanceColor) me.instanceColor.needsUpdate = true; });
    this.headMesh.count = this.tailMesh.count = this.beamMesh.count = nl; this.beamMat.opacity = night * 0.3; this.beamMesh.visible = night > 0.05;
    for (const mm of [this.headMesh, this.tailMesh, this.beamMesh]) mm.instanceMatrix.needsUpdate = true; if (this.tailMesh.instanceColor) this.tailMesh.instanceColor.needsUpdate = true;
    this.blinkMesh.count = nb; this.blinkMesh.instanceMatrix.needsUpdate = true;
    this.beaconMesh.count = nc; this.beaconMesh.instanceMatrix.needsUpdate = true; if (this.beaconMesh.instanceColor) this.beaconMesh.instanceColor.needsUpdate = true;
    this.flashMesh.count = nf; this.flashMesh.instanceMatrix.needsUpdate = true; if (this.flashMesh.instanceColor) this.flashMesh.instanceColor.needsUpdate = true; this.flashMat.opacity = 0.1 + 0.5 * night;
    void car;
  }
  private tmpM2 = new THREE.Matrix4();
  // ---------- yayalar ----------
  /** kaldırım yanı. Bölünmüş (tek yönlü) ana yolda yalnız gidiş yönünün sağı: sol taraf orta refüj ya da karşı şerittir */
  private pedSide(w: Way, dir: 1 | -1 = 1) { if (w.code === 7) return (Math.random() - 0.5) * w.width * 0.8; const m = w.width / 2 + 0.7 + Math.random() * 1.3; return w.oneway && w.code <= 5 ? m * dir : m * (Math.random() < 0.5 ? -1 : 1); }
  /** kalabalık yerler (İstiklal, çarşılar): oyuncu yakındaysa yayaların çoğu orada doğar */
  crowd: { near: (x: number, z: number) => boolean; in: (x: number, z: number) => boolean } | null = null;
  /** insanların modelleri ve hareketleri; gelene kadar yaya doğmaz */
  folk: Crowd | null = null;
  /** yağmur şiddeti 0-1 (şemsiye, hızlı yürüme) */
  rain = 0;
  /** (x, z) çevresindeki direk, ağaç, tezgâh gibi engeller out'a eklenir: yayalar etrafından dolaşır */
  obstAt: ((x: number, z: number, out: { x: number; z: number; r: number }[]) => void) | null = null;
  /** fotoğrafı çekilecek yerler: x, z, uzaklık */
  sights: number[][] = [];
  /** çizilecek kişiler */
  actors: Actor[] = [];
  private pitch(p: Ped) { return p.kid ? 1.7 : p.a.av.sex === 'f' ? 1.5 : 1; }
  private initPed(o: Ped, w: Way, dir: 1 | -1, s: number, side: number, role?: Role | 'adult' | 'kid'): boolean {
    const a = this.folk?.make(role || 'adult'); if (!a) return false; const kid = a.av.role === 'girl' || a.av.role === 'boy', g = a.gait.v * a.sc * a.av.leg;
    Object.assign(o, { way: w, dir, s, side, v: g * (0.96 + Math.random() * 0.14), tx: 0, tz: 0, hold: 0, nw: -1, ne: 0, ns: 0, cu: 1, cx0: 0, cz0: 0, cd: 1, chk: Math.random(), x: 0, y: 0, z: 0, yaw: 0, alive: true, wait: 0, run: 0,
      st: 0, stT: 0, fdx: 0, fdz: 1, fv: 0, fa: 0, lx: 0, lz: 0, alert: Math.random() < 0.28 ? 0.3 + Math.random() * 0.25 : 0.8 + Math.random() * 0.4, runV: kid ? 2.9 : a.av.old ? 2.4 : 3.2 + Math.random() * 1.2, fixed: false, arm: 0, ref: null, stop: null, gk: 0,
      a, kid, vx: 0, vz: 0, lead: null, idx: 0, slot: 0, back: 0, lag: 0, fx: 0, fz: 1, obs: [], obT: Math.random() * 0.6, glT: Math.random() * 3, spk: -1, sayT: 2 + Math.random() * 4, job: '', walkJob: '', umb: Math.random(), umbT: Math.random() * 5, ck: false, cn: -1, cw: 0, own: false, cT: 0, gT: Math.random() * 0.3, avT: 0, avS: 1 });
    const ps = this.pose(w, s, dir, side); o.x = ps.x; o.z = ps.z; o.y = this.G.H(ps.x, ps.z); o.yaw = Math.atan2(ps.dx, ps.dz); o.vx = ps.dx * o.v; o.vz = ps.dz * o.v; a.v = o.v; a.wl = 1; // ilk karede yerinde ve adım atarken olsun
    if (!kid) { const r = Math.random(); if (r < 0.1) this.walkJob(o, 'phone'); else if (r < 0.17) this.walkJob(o, 'text'); else if (r < 0.33) { a.hold |= HOLD.bag; a.bagCol = BAGC[Math.floor(Math.random() * BAGC.length)]; } }
    return true;
  }
  /** yürürken yaptığı iş: telefonla konuşma, mesaja bakma */
  private walkJob(p: Ped, job: string) {
    p.walkJob = job; const F = this.folk!, a = p.a; a.hold &= ~HOLD.phone;
    if (job === 'phone') { F.gesture(a, 'phone', MASK.right, 6, -6, 6 + Math.random() * 12); a.hold |= HOLD.phone; a.hold &= ~HOLD.bag; } else if (job === 'text') { F.gesture(a, 'text', MASK.both, 5, -5, 5 + Math.random() * 8); a.hold |= HOLD.phone; a.hold &= ~HOLD.bag; } else if (!(a.hold & HOLD.umbrella)) F.gesture(a, null);
  }
  private spawnPed(p: Ped | null, px: number, pz: number, dMin: number): Ped | null {
    // durakta bekleyen yolcu: yakındaki bir durağın yanına
    if (this.nearStops.length && Math.random() < 0.16) {
      const st = this.rnd(this.nearStops), d = Math.hypot(st.x - px, st.z - pz);
      if (d < 190 && d > (dMin < 80 ? dMin + 3 : 70)) { let n = 0; for (const q of this.peds) if (q.alive && q.stop === st) n++;
        if (n < 3) { const w = this.R.ways[st.way], o = p || ({} as Ped), k = (n % 2 ? -1 : 1) * (2.1 + n * 0.5 + Math.random() * 0.5); if (!this.initPed(o, w, 1, st.s1, st.side * (w.width / 2 + 1.1))) return null;
          o.x = st.x - st.tz * k + st.tx * 0.5; o.z = st.z + st.tx * k + st.tz * 0.5; o.y = this.G.H(o.x, o.z); o.yaw = Math.atan2(st.tx, st.tz) + (Math.random() - 0.5) * 0.9; o.fx = Math.sin(o.yaw); o.fz = Math.cos(o.yaw); o.lx = o.x + o.fx * 5; o.lz = o.z + o.fz * 5; o.st = 6; o.stT = 50 + Math.random() * 80; o.stop = st; o.vx = o.vz = 0; o.a.v = 0; o.a.wl = 0;
          const r = Math.random(); if (r < 0.28) { this.walkJob(o, ''); this.folk!.play(o.a, 'text', 0, 5, -5, false, 5 + Math.random() * 8); o.a.hold |= HOLD.phone; } return o; } }
    }
    const bias = !!this.crowd && this.crowd.near(px, pz) && Math.random() < 0.7;
    for (let tries = 0; tries < 20; tries++) {
      const n = this.R.nearest(px + (Math.random() - 0.5) * 360, pz + (Math.random() - 0.5) * 360, 50, walkable);
      if (!n) continue; if (bias && tries < 13 && !this.crowd!.in(n.px, n.pz)) continue; const d = Math.hypot(n.px - px, n.pz - pz); if (d < dMin || d > 180) continue;
      const w = n.w; const dir: 1 | -1 = Math.random() < 0.5 ? 1 : -1; const sAlong = w.cum[n.k] + (w.cum[n.k + 1] - w.cum[n.k]) * n.t;
      const o = p || ({} as Ped); if (!this.initPed(o, w, dir, dir === 1 ? sAlong : w.len - sAlong, this.pedSide(w, dir))) return null;
      return o;
    }
    return null;
  }
  /** birlikte yürüyenler: eş, arkadaş, çocuk. Öncüyü izlerler, kavşakta ayrılmazlar */
  private mates(p: Ped, n: number) {
    for (let k = 1; k <= n; k++) {
      let o: Ped | null = null; for (const q of this.peds) if (!q.alive && !q.fixed) { o = q; break; } if (!o) { if (this.peds.length >= this.nPed) return; o = {} as Ped; o.alive = false; this.peds.push(o); }
      if (!this.initPed(o, p.way, p.dir, p.s, p.side, Math.random() < 0.3 ? 'kid' : 'adult')) { o.alive = false; if (!o.a) this.peds.splice(this.peds.indexOf(o), 1); return; }
      const out = Math.sign(p.side || 1); o.lead = p; o.idx = k; o.slot = k === 1 ? out * (o.kid ? 0.5 : 0.64) : out * 0.3; o.back = k === 1 ? 0.05 : 0.95; if (p.way.code === 7 && k === 1) o.slot = 0.64;
      if (o.walkJob) this.walkJob(o, ''); const ps = this.pose(p.way, Math.max(0.2, p.s - o.back), p.dir, p.side + o.slot); o.x = ps.x; o.z = ps.z; o.yaw = p.yaw; o.v = p.v;
    }
    if (p.walkJob) this.walkJob(p, ''); if (n) { let v = p.v; for (const q of this.peds) if (q.alive && q.lead === p) v = Math.min(v, q.kid ? 1.05 : 9, q.a.gait.v * q.a.sc * q.a.av.leg * 1.12); p.v = Math.min(p.v, Math.max(0.75, v)); }
  }
  private pedD = new Map<number, number>();
  /** yaya kavşağa ne kadar yaklaşır: ışıklıda yaya geçidinin hizası, ışıksızda karşı yolun kenarı */
  private pedDist(nodeId: number) {
    const sd = this.sig.stopDist(nodeId); if (sd > 0) return sd - 2.2;
    let d = this.pedD.get(nodeId);
    if (d === undefined) { d = 0; for (const r of this.R.nodes[nodeId].ways) { const q = this.R.ways[r.w]; if (q.code !== 7 && q.code !== 8) d = Math.max(d, q.width / 2); } d = Math.max(2, d + 1.2); this.pedD.set(nodeId, d); }
    return d;
  }
  /** yol sonu: gideceği kaldırımı seçer; karşıya geçmesi gerekiyorsa kaldırımda durup iki yana bakar, uygun ışığı bekler ve yolu dümdüz geçer */
  private pedTurn(p: Ped, car: PlayerLike) {
    const w = p.way, nodeId = p.dir === 1 ? w.b : w.a, node = this.R.nodes[nodeId], sd = this.sig.stopDist(nodeId), pd = this.pedDist(nodeId), bx = p.x, bz = p.z;
    if (p.nw < 0) {
      const opts = node.ways.filter((r) => { const q = this.R.ways[r.w]; return r.w !== w.i && q.code >= 2 && q.code <= 7 && !q.bridge && q.len > 7; }); // iki kavşak arasındaki kısa parça da yürünür
      if (!opts.length || Math.random() < 0.1) { p.dir = p.dir === 1 ? -1 : 1; p.s = Math.min(Math.max(0.5, w.len - 3), pd); p.side = -p.side; for (const q of this.peds) if (q.lead === p) q.slot = -q.slot; return; }
      const o = this.rnd(opts), nw = this.R.ways[o.w], dir: 1 | -1 = o.end === 0 ? 1 : -1, s2 = Math.max(0.5, Math.min(nw.len - 3, pd));
      let side = this.pedSide(nw, dir);
      if (nw.code !== 7 && !(nw.oneway && nw.code <= 5)) { const a = this.pose(nw, s2, dir, side), b = this.pose(nw, s2, dir, -side); if (Math.hypot(b.x - bx, b.z - bz) < Math.hypot(a.x - bx, a.z - bz)) side = -side; } // yakın köşedeki kaldırım
      p.nw = o.w; p.ne = o.end; p.ns = side; p.ck = false;
    }
    const nw = this.R.ways[p.nw], dir: 1 | -1 = p.ne === 0 ? 1 : -1, s2 = Math.max(0.5, Math.min(nw.len - 3, pd)), np = this.pose(nw, s2, dir, p.ns);
    const dist = Math.hypot(np.x - bx, np.z - bz); let own = false; if (dist > 0.1) { p.fx = (np.x - bx) / dist; p.fz = (np.z - bz) / dist; }
    if (sd > 0 && dist > 5) {
      // kendi yolunu mu kesiyor (araçlar kırmızıdayken geçer), yoksa karşı sokağı mı (kendi yolu yeşilken geçer)
      const c = this.pose(w, p.s, p.dir, 0), lt = (np.x - c.x) * -c.dz + (np.z - c.z) * c.dx; own = w.code !== 7 && Math.abs(lt) > 1.5 && lt * p.side < 0;
      const L = this.sig.state(nodeId, w.i);
      if (own ? L !== 'r' : L !== 'g') { p.wait = 0.4; return; }
    } else if (dist > 5) {
      if (!p.ck) { p.ck = true; p.wait = 0.5 + Math.random() * 1.3; return; } // önce iki yana bakar
      // oyuncu hızla geliyorsa bekler (dalgın olan beklemez)
      const mx = bx + p.fx * dist * 0.5, mz = bz + p.fz * dist * 0.5, dx = mx - car.x, dz = mz - car.z, D = Math.hypot(dx, dz), sp = car.speed; if (p.alert > 0.6 && sp > 3 && D < 45 && (dx * car.vx + dz * car.vz) / (sp * Math.max(1, D)) > 0.8 && D / sp < 3.6) { p.wait = 0.5; return; }
    }
    p.way = nw; p.dir = dir; p.s = s2; if (Math.sign(p.ns) !== Math.sign(p.side)) for (const q of this.peds) if (q.lead === p) q.slot = -q.slot; p.side = p.ns; p.nw = -1; p.ck = false; p.cn = sd > 0 && dist > 5 ? nodeId : -1; p.cw = w.i; p.own = own; p.cT = 0.8;
    if (dist > 0.3 && dist < 45) { p.cx0 = bx; p.cz0 = bz; p.cd = dist; p.cu = 0; }
  }
  /** iki yol birleşiyor, arada kaldırım kalmadı: öbür yolun dış kaldırımına geçer, oradan sürdürür */
  private swap(p: Ped, w: Way, s1: number) {
    if (!walkable(w) || s1 < 4 || s1 > w.len - 4) return; const c = this.pose(p.way, p.s, p.dir, 0), h = this.pose(w, s1, 1, 0), dir: 1 | -1 = h.dx * c.dx + h.dz * c.dz >= 0 ? 1 : -1, s = dir === 1 ? s1 : w.len - s1, m = w.width / 2 + 0.8 + Math.random() * 0.9, a = this.pose(w, s, dir, m), b = this.pose(w, s, dir, -m), out = Math.hypot(a.x - c.x, a.z - c.z) > Math.hypot(b.x - c.x, b.z - c.z) ? 1 : -1;
    const s2 = Math.min(w.len - 3, s + 3), e = this.pose(w, s2, dir, m * out), D = Math.hypot(e.x - p.x, e.z - p.z); if (D > 25) return; if (out !== Math.sign(p.side)) for (const q of this.peds) if (q.lead === p) q.slot = -q.slot;
    p.way = w; p.dir = dir; p.s = s2; p.side = m * out; p.nw = -1; p.cn = -1; p.cx0 = p.x; p.cz0 = p.z; p.cd = Math.max(1, D); p.cu = 0;
  }
  /** durup bakan/yerdeki yaya yeniden yürümeye başlar: bulunduğu yerden kaldırımdaki yerine döner */
  private toWalk(p: Ped) { const F = this.folk!; if (p.st === 8 || p.st === 6 || p.st === 4 || p.st === 3 || p.st === 5) { F.idle(p.a, 0.5); if (p.st !== 5) p.a.hold &= ~HOLD.phone; } if (p.st === 5) F.gesture(p.a, null); if (p.walkJob) this.walkJob(p, p.walkJob); p.tx = p.tz = 0; p.hold = 0; p.st = 0; p.arm = 0; p.ref = null; p.stop = null; p.job = ''; p.a.tilt = 0; if (!p.lead) this.snapS(p); }
  /** yoldaki yerini bulunduğu noktaya göre yeniler */
  private snapS(p: Ped) { if (p.cu < 1) return; const n = this.R.nearest(p.x, p.z, 14, (w) => w === p.way); if (n) { const s1 = p.way.cum[n.k] + (p.way.cum[n.k + 1] - p.way.cum[n.k]) * n.t; p.s = p.dir === 1 ? s1 : p.way.len - s1; } }
  /** yayaya araba çarptı: düşer, biraz sürüklenir, birkaç saniye sonra kalkar */
  private fell(p: Ped, car: PlayerLike, side: number) {
    const sp = Math.max(0.1, car.speed), [cfx, cfz] = car.fwd, sg = side >= 0 ? 1 : -1, a = p.a, F = this.folk!;
    let fx = car.vx / sp + -cfz * sg * 0.55, fz = car.vz / sp + cfx * sg * 0.55; const l = Math.hypot(fx, fz) || 1; fx /= l; fz /= l;
    if (p.ref && p.ref.plan && p.ref.plan.ped === p) this.dropPlan(p.ref);
    if (p.lead) { p.lead = null; p.idx = 0; } p.fdx = fx; p.fdz = fz; p.fv = Math.min(9, 1.5 + sp * 0.6); p.fa = 0; p.st = 1; p.stT = 2 + Math.min(3, sp * 0.13) + Math.random() * 1.2; p.run = 0; p.ref = null; p.stop = null; p.arm = 0; p.vx = p.vz = 0; a.hold = 0; p.walkJob = ''; F.gesture(a, null); a.v = 0;
    F.play(a, 'rise', 0.22, 0, 0, true, 0); a.act.rate = 0; a.act.t = a.act.c!.dur * (0.3 + Math.random() * 0.15); // yarı bükülü gövde: yerde kıvrılmış yatar
    this.onPedHit?.(p.x, p.z, sp, this.pitch(p));
    if (this.crashCd <= 0) { this.crashCd = 2; this.gawk(p.x, p.z, 24, 5); }
  }
  /** başını (x, z)'ye çevirir; arkada kalıyorsa önüne bakar */
  private see(p: Ped, x: number, z: number, max = 1.25, down = 0) { let d = Math.atan2(x - p.x, z - p.z) - p.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); p.a.lyT = Math.abs(d) > 2.3 ? 0 : clamp(d, -max, max); p.a.lpT = down; }
  /** yerinde durur, (fx, fz) yönüne döner. Dönerken ayaklarını kımıldatır */
  private stand(p: Ped, fx: number, fz: number, dt: number, rate = 3.4) {
    const k = Math.exp(-dt * 7); p.vx *= k; p.vz *= k; p.x += p.vx * dt; p.z += p.vz * dt; let dy = Math.atan2(fx, fz) - p.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); const m = clamp(dy * 4, -rate, rate) * dt; p.yaw += Math.abs(dy) < 0.02 ? dy : m; p.a.v = Math.max(Math.hypot(p.vx, p.vz), Math.abs(dy) > 0.35 ? 0.34 : 0);
  }
  /** kaldırımda oyalanır: telefon, mesaj, vitrin, fotoğraf, ayaküstü sohbet */
  private loiter(p: Ped, job: string, T: number, lx: number, lz: number) {
    const F = this.folk!, a = p.a; p.st = 8; p.stT = T; p.job = job; p.lx = lx; p.lz = lz; p.gk = 20 + Math.random() * 40; if (!(a.hold & HOLD.umbrella)) F.gesture(a, null); a.hold &= ~HOLD.phone;
    if (job === 'phone') { F.play(a, 'phone', 0.6, 0, 0); a.hold |= HOLD.phone; p.stT = Math.min(T, a.act.c!.dur - 1); } else if (job === 'text') { F.play(a, 'text', 0.6, 0, 0); a.hold |= HOLD.phone; } else if (job === 'photo') { F.play(a, 'photo', 0.6, 0, 0, true); a.hold |= HOLD.phone; p.stT = a.act.c!.dur - 0.3; } else if (job === 'look') F.play(a, 'look', 0.6); else if (job === 'chat') F.play(a, 'listen0', 0.6, 0, 0, false, Math.random() * 15); else F.idle(a);
  }
  /** grubun sohbeti: sırayla biri konuşur, öbürleri ona bakar */
  private chatTick(p: Ped, dt: number, n: number) {
    p.sayT -= dt; if (p.sayT > 0) return; const still = p.st === 8; p.spk = Math.random() < (still ? 0.95 : 0.6) ? Math.floor(Math.random() * (n + 1)) : -1; p.sayT = 3 + Math.random() * 6; const F = this.folk!;
    for (const q of this.peds) { if (!q.alive || (q !== p && q.lead !== p)) continue; const me = q.idx === p.spk, a = q.a, umb = !!(a.hold & HOLD.umbrella);
      if (still) { if (q.st === 8 && q.job === 'chat') { const c = me ? ['talk0', 'talk1', 'talk2'][Math.floor(Math.random() * 3)] : Math.random() < 0.18 ? 'laugh' : Math.random() < 0.5 ? 'listen0' : 'listen1'; const k = F.clip(a.av.sex, c); a.act.play(k, 0.7, 0, 0, false, Math.random() * k.dur * 0.7); } }
      else if (!umb && !q.walkJob) { if (me) { const k = F.clip(a.av.sex, ['talk0', 'talk2'][Math.floor(Math.random() * 2)]); F.gesture(a, k.name.slice(2), a.hold & HOLD.bag ? MASK.left : MASK.arms, 0, 0, 1 + Math.random() * (k.dur - 10)); } else F.gesture(a, null); } }
  }
  private near2: Ped[] = [];
  /** ilk kalabalık tamamlandı mı: modeller gelene kadar yakına da kişi konur, sonra yalnız uzakta doğar */
  private filled = false;
  /** kaldırımda ilerleyen kişi: yol boyunca kayan bir hedefin peşinden yürür; önündekinin, direğin yanından dolaşır */
  private walk(p: Ped, dt: number, d: number, car: PlayerLike) {
    const a = p.a, L = p.lead; let moving = p.wait <= 0, mates = 0;
    if (L) { p.way = L.way; p.dir = L.dir; p.s = L.s; p.side = L.side; p.cu = L.cu; p.cx0 = L.cx0; p.cz0 = L.cz0; p.cd = L.cd; p.wait = L.wait; p.fx = L.fx; p.fz = L.fz; p.v = L.v; moving = L.wait <= 0; if (L.run > 0.3) p.run = Math.max(p.run, L.run); }
    let v = p.v * (p.cu < 1 ? 1.12 : 1) * (p.walkJob === 'text' ? 0.8 : 1); const wet = this.rain > 0.2 && !(a.hold & HOLD.umbrella); if (wet) v = p.umb > 0.78 ? Math.min(2.5, p.runV * 0.75) : v * 1.22; if (p.run > 0.05) v += (p.runV - v) * Math.min(1, p.run * 1.3);
    if (!L) {
      let slow = 1; if (d < 90) for (const q of this.near2) if (q.lead === p) { mates++; if (q.lag > 1.7) slow = 0.7; }
      const gate = moving ? clamp(1.4 - p.lag * 0.55, 0.1, 1) * slow : 0;
      if (!moving) p.wait -= dt; else if (p.cu < 1) p.cu = Math.min(1, p.cu + v * gate * dt / p.cd); else p.s += v * gate * dt;
      if (p.cu >= 1 && moving) { const sdEnd = this.pedDist(p.dir === 1 ? p.way.b : p.way.a); if (p.s > p.way.len - sdEnd) { p.s = Math.max(0, p.way.len - sdEnd); this.pedTurn(p, car); } }
      if (p.cu < 1 && p.cn >= 0 && (p.cT -= dt) < 0) { p.cT = 0.4; const S = this.sig.state(p.cn, p.cw); if (p.own ? S !== 'r' : S !== 'g') p.run = Math.max(p.run, 0.42); } // ışık değişti: adımını sıklaştırır
      // yandaki başka bir yolun (ör. tramvay yolu) asfaltına denk geldiyse kaldırımı biraz daha dışarı al (saniyede bir bakılır)
      p.chk -= dt; if (p.chk <= 0 && p.cu >= 1) {
        p.chk = 0.8 + Math.random() * 0.4; if (p.way.code !== 7) { const q0 = this.pose(p.way, p.s, p.dir, p.side), o = this.R.nearest(q0.x, q0.z, 12, (w) => w !== p.way && w.code !== 7 && w.code !== 8 && !w.bridge); if (o && o.d < this.R.halfAt(o.w, o.k, o.t) + 0.4) { if (Math.abs(p.side) < p.way.width / 2 + 2.4) p.side += Math.sign(p.side || 1) * 0.6; else this.swap(p, o.w, o.w.cum[o.k] + (o.w.cum[o.k + 1] - o.w.cum[o.k]) * o.t); } }
        // boş taksi yaklaşıyorsa el kaldırır; yol kenarında bekleyen boş taksiye biner
        if (!mates && d < 120 && p.gk <= 0 && p.way.code >= 2 && p.way.code <= 6 && Math.random() < 0.3) this.hail(p);
        if (p.st === 0 && d < 140 && p.gk <= 0 && this.rain < 0.15 && p.s > 14 && p.s < p.way.len - 14) this.pause(p, mates);
        if (p.st !== 0) return;
      }
      if (mates) this.chatTick(p, dt, mates);
    }
    const ps = this.pose(p.way, Math.max(0.05, p.s - p.back), p.dir, p.side + p.slot); let tx = ps.dx, tz = ps.dz, rx = ps.x, rz = ps.z;
    if (p.cu < 1) { const e = this.pose(p.way, p.s, p.dir, p.side), lx = e.x - p.cx0, lz = e.z - p.cz0, l = Math.hypot(lx, lz) || 1, u = Math.max(0, p.cu - p.back / l), near = Math.min(1, (1 - p.cu) * l * 0.5); tx = lx / l; tz = lz / l; rx = p.cx0 + lx * u - tz * p.slot * near + (ps.x - e.x) * (1 - near); rz = p.cz0 + lz * u + tx * p.slot * near + (ps.z - e.z) * (1 - near); } // karşıya geçiş: düz çizgi
    if (p.hold > 0) p.hold -= dt; else { const k = Math.exp(-dt * 0.9); p.tx *= k; p.tz *= k; } rx += p.tx; rz += p.tz;
    let ex = rx - p.x, ez = rz - p.z; const lag = Math.hypot(ex, ez); p.lag = p.hold > 0 ? 0 : Math.max(0, ex * tx + ez * tz, lag - 2.2); if (lag > 9 && d > 35) { p.x = rx; p.z = rz; ex = ez = 0; }
    if (d < 90) for (const q of this.near2) { if (q === p) continue; const qx = q.x - p.x, qz = q.z - p.z; if (qx > 0.55 || qx < -0.55 || qz > 0.55 || qz < -0.55 || q.st === 1) continue; const dd = Math.hypot(qx, qz) || 0.01; if (dd < 0.54) { const k = ((0.54 - dd) / dd) * Math.min(0.45, dt * (moving ? 7 : 3)); p.x -= qx * k; p.z -= qz * k; } } // kimse kimsenin içine girmez
    let wx = 0, wz = 0;
    if (moving || lag > 0.55 || p.hold > 0) {
      const al = ex * tx + ez * tz, look = moving && p.hold <= 0 ? 0.9 : 0; let ax = ex + tx * look, az = ez + tz * look; const m = Math.hypot(ax, az) || 1, sp = p.hold > 0 ? (lag > 0.12 ? p.runV * Math.min(1, lag * 1.6) : 0) : moving ? clamp(v + al * 0.7, 0.15, Math.max(v * 1.6, 1.5)) : Math.min(v, lag * 1.4); ax /= m; az /= m; wx = ax * sp; wz = az * sp;
      // direk, ağaç, tezgâh: önündeki kümenin yakın kenarından dolaşır (bir kez seçtiği yandan vazgeçmez)
      p.avT -= dt; if (p.obs.length && sp > 0.05) {
        const nx = -az, nz = ax; let g0 = 0, g1 = 0, hit = false, fm = 9; const C: number[][] = [];
        for (const o of p.obs) { const qx = o.x - p.x, qz = o.z - p.z, f = qx * ax + qz * az, s = qx * nx + qz * nz, R = o.r + 0.36, dd = Math.hypot(qx, qz); if (dd < R - 0.1 && dd > 0.01) { const k = Math.min(0.06, (R - 0.1 - dd)) / dd; p.x -= qx * k; p.z -= qz * k; } if (f > -R * 0.6 && f < 3.4) C.push([s - R, s + R, f - R]); }
        for (let it = 0; it < 3; it++) for (const c of C) if (hit ? c[1] > g0 - 0.05 && c[0] < g1 + 0.05 : c[0] < 0 && c[1] > 0) { g0 = Math.min(g0, c[0]); g1 = Math.max(g1, c[1]); fm = Math.min(fm, c[2]); hit = true; }
        if (hit) { if (p.avT <= 0) { const b = p.way.code === 7 || p.cu < 1 ? 0 : 0.6; p.avS = g1 + (p.side > 0 ? b : 0) < -g0 + (p.side < 0 ? b : 0) ? 1 : -1; } p.avT = 0.9; const e = p.avS > 0 ? g1 + 0.06 : g0 - 0.06, f = Math.max(0.3, fm), l = Math.hypot(f, e); ax = (ax * f + nx * e) / l; az = (az * f + nz * e) / l; wx = ax * sp; wz = az * sp; }
      }
      if (d < 90 && p.run < 0.5) { // önündekiler
        let push = 0, brake = 1; const nx = -az, nz = ax; // sağ
        for (const q of this.near2) { if (q === p) continue; const qx = q.x - p.x, qz = q.z - p.z; if (qx > 2.8 || qx < -2.8 || qz > 2.8 || qz < -2.8) continue; const dd = Math.hypot(qx, qz); if (dd < 0.01) continue; const mate = q.lead === p || q === L || (!!L && q.lead === L); if (mate) continue;
          const f = qx * ax + qz * az, s = qx * nx + qz * nz; if (f < 0.1 || f > 2.7 || Math.abs(s) > 0.72) continue; const rel = (p.vx - q.vx) * ax + (p.vz - q.vz) * az; if (rel < 0.1) continue; push += (s > 0.06 ? -1 : 1) * (1 - Math.abs(s) / 0.95) * (1.15 - f / 3); if (f < 1 && Math.abs(s) < 0.35) brake = Math.min(brake, 0.45 + 0.5 * f); }
        if (push) { push = clamp(push, -1.5, 1.5) * Math.max(0.6, sp * 0.8); wx = wx * brake + nx * push; wz = wz * brake + nz * push; }
      }
    }
    { const dx = wx - p.vx, dz = wz - p.vz, m = Math.hypot(dx, dz), lim = (p.run > 0.3 || p.hold > 0 ? 9 : 3) * dt; if (m > lim) { p.vx += (dx / m) * lim; p.vz += (dz / m) * lim; } else { p.vx = wx; p.vz = wz; } }
    p.x += p.vx * dt; p.z += p.vz * dt; const sp = Math.hypot(p.vx, p.vz);
    if (sp > 0.22) { let dy = Math.atan2(p.vx, p.vz) - p.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); const r = (p.run > 0.3 ? 9 : 4.5) * dt; p.yaw += clamp(dy * Math.min(1, dt * 8), -r, r); a.v = sp; } else { const vx = p.vx, vz = p.vz; this.stand(p, p.fx, p.fz, dt); p.x -= p.vx * dt; p.z -= p.vz * dt; void vx; void vz; }
    // bakışlar
    p.glT -= dt; const G = L || p, spk = G.spk;
    if (!moving && sp < 0.5) { if (p.glT <= 0) { p.glT = 0.6 + Math.random() * 0.9; const s = a.lyT > 0 ? -1 : 1; a.lyT = s * (0.7 + Math.random() * 0.45); a.lpT = 0; } } // kaldırımda: bir sola bir sağa
    else if (p.cu < 1 && p.run < 0.3 && p.cd > 5) { a.lyT = p.cu < 0.4 ? 0.75 : p.cu < 0.8 ? -0.7 : 0; a.lpT = 0; p.glT = 0.4; } // geçerken gelen araçlara bakar
    else if (p.walkJob === 'text') { a.lyT = 0; a.lpT = 0.12; }
    else if (p.glT <= 0) {
      p.glT = 1.4 + Math.random() * 3.5; const r = Math.random();
      if (spk >= 0 && r < 0.72) { const o = spk === p.idx ? (L || this.near2.find((q) => q.lead === p) || null) : spk === 0 ? G : this.near2.find((q) => q.lead === G && q.idx === spk) || null; if (o && o !== p) this.see(p, o.x, o.z, 1.0, o.kid && !p.kid ? 0.3 : p.kid && !o.kid ? -0.3 : 0); }
      else if (d < 13 && car.speed > 4 && r < 0.6) this.see(p, car.x, car.z, 1.2);
      else if (r < 0.45) { a.lyT = 0; a.lpT = 0.04; } else { a.lyT = (Math.random() - 0.5) * 1.5; a.lpT = (Math.random() - 0.55) * 0.3; }
    }
  }
  /** ara sıra durur: vitrine bakar, telefona dalar, fotoğraf çeker, arkadaşıyla sohbete koyulur */
  private pause(p: Ped, mates: number) {
    if (Math.random() > (mates ? 0.012 : 0.016)) return; const ps = this.pose(p.way, p.s, p.dir, p.side), out = Math.sign(p.side || 1), ox = -ps.dz * out, oz = ps.dx * out; // yoldan dışarı (yapıların olduğu yan)
    if (mates) { const m = this.near2.filter((q) => q.lead === p); if (m.some((q) => q.st !== 0)) return; let cx = p.x, cz = p.z; for (const q of m) { cx += q.x; cz += q.z; } cx /= m.length + 1; cz /= m.length + 1; const T = 14 + Math.random() * 30; for (const q of [p, ...m]) this.loiter(q, 'chat', T, cx, cz); p.sayT = 0.4; return; }
    const S = this.sights.find((s) => Math.hypot(s[0] - p.x, s[1] - p.z) < s[2]); if (S && Math.random() < 0.6) { this.loiter(p, 'photo', 9, S[0], S[1]); return; }
    const r = Math.random(); if (r < 0.35) this.loiter(p, 'text', 6 + Math.random() * 12, p.x + ps.dx * 3 + ox, p.z + ps.dz * 3 + oz); else if (r < 0.55) this.loiter(p, 'phone', 12 + Math.random() * 18, p.x + ox * 2 + ps.dx * (Math.random() - 0.5) * 4, p.z + oz * 2 + ps.dz * (Math.random() - 0.5) * 4); else if (p.way.code !== 7 || Math.random() < 0.5) this.loiter(p, Math.random() < 0.5 ? 'look' : 'idle', 5 + Math.random() * 9, p.x + ox * 4, p.z + oz * 4);
  }
  private updatePeds(dt: number, car: PlayerLike) {
    const px = car.x, pz = car.z, sp = car.speed, [cfx, cfz] = car.fwd, crx = -cfz, crz = cfx, F = this.folk;
    this.actors.length = 0; if (!F || !F.ready) { this.updateCats(px, pz, sp); return; }
    const want = Math.max(2, Math.round(this.nPed * this.dens.ped)), full = F.loaded >= Math.min(6, F.avs.length); let alive = 0; for (const p of this.peds) if (p.alive) alive++;
    // modeller geldikçe çoğalır: ilk saniyelerde herkes aynı iki kişi olmasın
    const lim = full ? want : Math.min(want, F.loaded * 5), group = (p: Ped) => { if (p.st === 0 && !p.lead) { const r = Math.random(), n = r < 0.3 ? 1 : r < 0.38 ? 2 : 0; if (n && alive + n <= lim + 1) { const b = this.peds.filter((q) => q.alive).length; this.mates(p, n); alive += this.peds.filter((q) => q.alive).length - b; } } };
    for (let g = 0; this.peds.length < this.nPed && alive < lim && g < 40; g++) { const p = this.spawnPed(null, px, pz, this.t < 12 ? 12 : this.filled ? 80 : 32); if (!p) break; this.peds.push(p); alive++; group(p); }
    for (const p of this.peds) if (p.alive && !p.fixed && Math.hypot(p.x - px, p.z - pz) > 215) { p.alive = false; alive--; if (p.ref && p.ref.plan && p.ref.plan.ped === p) this.dropPlan(p.ref); }
    for (const p of this.peds) if (!p.alive && !p.fixed && alive < lim) { const r = this.spawnPed(p, px, pz, this.filled ? 80 : 32); if (r) { alive++; group(r); } }
    if (!this.filled && alive >= want - 2) this.filled = true;
    this.near2 = this.peds.filter((p) => p.alive && Math.abs(p.x - px) < 95 && Math.abs(p.z - pz) < 95);
    for (const p of this.peds) {
      if (!p.alive) continue; const a = p.a;
      const dx = p.x - px, dz = p.z - pz, d = Math.hypot(dx, dz); p.run = Math.max(0, p.run - dt * (p.cu < 1 ? 0.5 : 1.2)); if (p.gk > 0) p.gk -= dt;
      if (p.lead && (!p.lead.alive || p.lead.lead)) { p.lead = null; p.idx = 0; p.slot = 0; p.back = 0; } // öncüsü gittiyse kendi yoluna gider
      // arabanın gövdesine değiyor mu? (arabanın kendi eksenlerinde: ileri, sağ)
      let clz = 0, clx = 0, touch = false;
      if (d < 4.6 && p.st !== 1 && p.st !== 2) { clz = dx * cfx + dz * cfz; clx = dx * crx + dz * crz; touch = Math.abs(clz) < 2.5 && Math.abs(clx) < 1.18; }
      if (touch && sp > 1.5) { this.fell(p, car, clx); touch = false; }
      if ((p.st === 0 || p.st === 8) && d < 30 && sp > 1.5) {
        // araba üstüne geliyorsa yolundan çekil: koşma hızıyla sınırlı, dalgın yayalar geç fark eder (yetişemezse çarpılır)
        const ux = car.vx / sp, uz = car.vz / sp, along = dx * ux + dz * uz, lat = -dx * uz + dz * ux;
        if (along > -1.5 && along < (3 + sp * 1.25) * p.alert * (p.walkJob === 'text' ? 0.7 : 1) && Math.abs(lat) < 2.4) { if (p.st === 8) this.toWalk(p); const sg = lat >= 0 ? 1 : -1, need = 3.1 - Math.abs(lat), r = this.pose(p.way, p.s, p.dir, p.side); let rx = r.x, rz = r.z; if (p.cu < 1) { rx = p.cx0 + (r.x - p.cx0) * p.cu; rz = p.cz0 + (r.z - p.cz0) * p.cu; } if (p.hold < 1.2) { p.tx = p.x - rx - uz * sg * need; p.tz = p.z - rz + ux * sg * need; } p.hold = 1.6; p.run = 1; this.see(p, px, pz, 1.3); p.glT = 1; }
        // hızla dibinden geçen arabadan irkilir, arkasından bağırır
        else if (Math.abs(lat) < 2.9 && Math.abs(along) < 3 && sp > 15 && p.gk <= 0 && p.cu >= 1) { p.gk = 9; p.st = 4; p.stT = 1.6 + Math.random(); p.lx = px + car.vx * 0.6; p.lz = pz + car.vz * 0.6; p.arm = Math.random() < 0.6 ? 3 : 0; p.vx += (dx / d) * 2.2; p.vz += (dz / d) * 2.2; if (p.arm) F.play(a, 'angry', 0.25, 0, 0, false, 1 + Math.random() * 12); if (this.shoutCd <= 0) { this.shoutCd = 1.8; this.onSound?.('shout', p.x, p.z, this.pitch(p)); } }
      }
      // yağmur: kimi şemsiye açar, kimi adımını sıklaştırır
      if (this.rain > 0.12 && p.umb < 0.62 && !p.kid && !(a.hold & HOLD.umbrella) && p.st !== 1 && p.st !== 2) { p.umbT -= dt; if (p.umbT <= 0) { p.umbT = Math.random() * 6; if (p.walkJob) this.walkJob(p, ''); a.hold |= HOLD.umbrella; a.holdCol = UMBC[Math.floor(p.umb * 97) % UMBC.length]; F.gesture(a, 'umb', MASK.left, 0, 0); if (p.st === 8) this.toWalk(p); } }
      else if (this.rain < 0.05 && a.hold & HOLD.umbrella) { p.umbT -= dt; if (p.umbT <= 0) { p.umbT = Math.random() * 5; a.hold &= ~HOLD.umbrella; F.gesture(a, null); } }
      if (d < 60 && (p.obT -= dt) < 0) { p.obT = 0.5 + Math.random() * 0.3; if (this.obstAt) { this.obsTmp.length = 0; this.obstAt(p.x, p.z, this.obsTmp); p.obs = this.obsTmp.filter((o) => Math.abs(o.x - p.x) < 4.5 && Math.abs(o.z - p.z) < 4.5).map((o) => ({ x: o.x, z: o.z, r: Math.min(o.r, 0.9) })); } const q = this.wallPush?.(p.x, p.z, 0.32); if (q && p.st === 0) { const m = Math.min(0.5, Math.hypot(q[0], q[1])), T = p.lead || p; p.x += q[0] * 0.6; p.z += q[1] * 0.6; if (T.way.code !== 7 && T.cu >= 1 && Math.abs(T.side) > 1) T.side -= Math.sign(T.side) * Math.min(m, Math.abs(T.side) - 0.9); } } else if (d >= 60 && p.obs.length) p.obs = [];
      if (p.st === 0) {
        const L = p.lead; if (L && L.st !== 0) { this.stand(p, L.x - p.x, L.z - p.z, dt); this.see(p, L.lx || L.x, L.lz || L.z); if (L.st === 7) { p.lead = null; p.idx = 0; } } else this.walk(p, dt, d, car);
        if (touch && p.st === 0) { const ox = 1.2 - Math.abs(clx), oz = 2.52 - Math.abs(clz); let sx = 0, sz = 0; if (ox < oz) { const s = (clx >= 0 ? 1 : -1) * ox; sx = crx * s; sz = crz * s; } else { const s = (clz >= 0 ? 1 : -1) * oz; sx = cfx * s; sz = cfz * s; } p.x += sx; p.z += sz; p.tx += sx; p.tz += sz; p.hold = Math.max(p.hold, 0.5); } // yavaş giden arabanın gövdesinden kenara çekilir
        p.y = this.G.H(p.x, p.z); a.lean = p.run > 0.3 ? 0.04 : 0;
      } else {
        if (touch) { const ox = 1.2 - Math.abs(clx), oz = 2.52 - Math.abs(clz); if (ox < oz) { const s = (clx >= 0 ? 1 : -1) * ox; p.x += crx * s; p.z += crz * s; } else { const s = (clz >= 0 ? 1 : -1) * oz; p.x += cfx * s; p.z += cfz * s; } }
        p.stT -= dt; a.lean = 0; let up = 0;
        if (p.st === 1) { // yerde: düşer, kayar, yatar
          p.fa = Math.min(1, p.fa + dt / 0.34); p.x += p.fdx * p.fv * dt; p.z += p.fdz * p.fv * dt; p.fv = Math.max(0, p.fv - 8 * dt); a.tilt = 1.46 * p.fa * p.fa * (3 - 2 * p.fa); a.tx = p.fdz; a.tz = -p.fdx; a.v = 0; a.lyT = 0; up = 0.13 * p.fa;
          if (p.stT <= 0) { p.st = 2; p.stT = 3.1; a.act.play(F.clip(a.av.sex, 'rise'), 0.8, 0, 0, true, 0); a.act.rate = 0; }
        } else if (p.st === 2) { // önce çömelir, sonra doğrulur
          const k = clamp((3.1 - p.stT) / 1.0, 0, 1), e = 1 - k * k * (3 - 2 * k); a.tilt = 1.46 * e; up = 0.13 * e; if (k >= 1 && a.act.rate === 0) a.act.rate = a.act.c!.dur / 2.0;
          if (p.stT <= 0) { a.tilt = 0; p.st = 3; p.stT = 2.6 + Math.random() * 2; p.arm = 3; p.lx = px; p.lz = pz; F.play(a, 'angry', 0.4, 0, 0, false, Math.random() * 14); if (this.shoutCd <= 0 && d < 40) { this.shoutCd = 1.5; this.onSound?.('shout', p.x, p.z, this.pitch(p)); } }
        } else if (p.st === 3) { if (d < 25) { p.lx = px; p.lz = pz; } this.stand(p, p.lx - p.x, p.lz - p.z, dt, 5); this.see(p, p.lx, p.lz); if (p.stT <= 0) { this.toWalk(p); p.run = 0.7; } }
        else if (p.st === 4) { this.stand(p, p.lx - p.x, p.lz - p.z, dt, 5); this.see(p, p.lx, p.lz); if (p.stT <= 0) this.toWalk(p); }
        else if (p.st === 5) { // taksi çeviriyor
          const c = p.ref; if (!c || !c.alive || c.free || !c.plan || c.plan.ped !== p || p.stT <= 0) { if (c && c.plan && c.plan.ped === p) this.dropPlan(c); if (p.st === 5) this.toWalk(p); } else { p.lx = c.x; p.lz = c.z; this.stand(p, p.lx - p.x, p.lz - p.z, dt); this.see(p, p.lx, p.lz); }
        } else if (p.st === 6) { // durakta: otobüsün geleceği yöne bakar, bekler
          this.stand(p, p.fx, p.fz, dt); p.glT -= dt; if (p.glT <= 0) { p.glT = 2 + Math.random() * 5; const r = Math.random(); if (a.hold & HOLD.phone) { a.lyT = 0; a.lpT = 0; } else if (r < 0.4) { a.lyT = 0.8 + Math.random() * 0.4; a.lpT = 0; } else a.lyT = r < 0.7 ? 0 : (Math.random() - 0.5) * 1.6; } if (p.stT <= 0) this.toWalk(p);
        } else if (p.st === 7) { // araca biniyor: kapıya yürür
          const c = p.ref, ax = p.lx - p.x, az = p.lz - p.z, al = Math.hypot(ax, az);
          if (!c || !c.alive || c.free || !c.plan || c.plan.st !== 1 || p.stT <= 0) this.toWalk(p);
          else if (al < 0.45) { p.alive = false; this.boarded(c); continue; }
          else { if (a.hold & HOLD.phone) { a.hold &= ~HOLD.phone; F.idle(a); } const v = Math.min(1.5, al * 2.5); p.vx += ((ax / al) * v - p.vx) * Math.min(1, dt * 6); p.vz += ((az / al) * v - p.vz) * Math.min(1, dt * 6); p.x += p.vx * dt; p.z += p.vz * dt; let dy = Math.atan2(ax, az) - p.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); p.yaw += dy * Math.min(1, dt * 6); a.v = Math.hypot(p.vx, p.vz); a.lyT = 0; }
        } else if (p.st === 8) {
          const fx = p.lx - p.x, fz = p.lz - p.z, D = Math.hypot(fx, fz);
          if (p.job === 'chat') { const want = p.lead || this.near2.some((q) => q.lead === p) ? 0.62 : 0.5; if (D < want - 0.12 && D > 0.01) { p.vx -= (fx / D) * dt * 2; p.vz -= (fz / D) * dt * 2; } if (!p.lead) this.chatTick(p, dt, this.near2.filter((q) => q.lead === p).length); this.stand(p, fx, fz, dt); p.glT -= dt; if (p.glT <= 0) { p.glT = 1.5 + Math.random() * 3; const g = p.lead || p, o = g.spk === p.idx ? this.near2.find((q) => q !== p && (q === g || q.lead === g)) : g.spk === 0 ? g : this.near2.find((q) => q.lead === g && q.idx === g.spk); if (o && o !== p && Math.random() < 0.85) this.see(p, o.x, o.z, 0.9, o.kid && !p.kid ? 0.3 : p.kid && !o.kid ? -0.3 : 0); else { a.lyT = (Math.random() - 0.5) * 1.4; a.lpT = 0; } } if (p.lead && p.lead.st !== 8) p.stT = 0; }
          else { this.stand(p, fx, fz, dt); p.glT -= dt; if (p.glT <= 0) { p.glT = 1.5 + Math.random() * 3; if (p.job === 'photo' || p.job === 'text') { a.lyT = 0; a.lpT = 0; } else { a.lyT = (Math.random() - 0.5) * 1.1; a.lpT = p.job === 'idle' ? Math.random() * 0.25 : 0; } } }
          if (p.stT <= 0) this.toWalk(p);
        } else if (p.st === 9) { if (p.arm === 2) this.stand(p, p.lx - p.x, p.lz - p.z, dt); else { a.v = 0; p.glT -= dt; if (p.glT <= 0) { p.glT = 1.5 + Math.random() * 4; a.lyT = Math.random() < 0.5 ? 0 : (Math.random() - 0.5) * 1.3; } } }
        p.y = this.G.H(p.x, p.z) + up;
      }
      // yokuş: ayaklar yere bassın
      if (d < 55 && (p.gT -= dt) < 0) { p.gT = 0.12; const s = Math.sin(p.yaw), c = Math.cos(p.yaw), H = this.G; const f = (H.H(p.x + s * 0.32, p.z + c * 0.32) - H.H(p.x - s * 0.32, p.z - c * 0.32)) / 0.64, l = (H.H(p.x + c * 0.2, p.z - s * 0.2) - H.H(p.x - c * 0.2, p.z + s * 0.2)) / 0.4; a.gf += (clamp(f, -0.4, 0.4) - a.gf) * 0.6; a.gs += (clamp(l, -0.35, 0.35) - a.gs) * 0.6; }
      a.x = p.x; a.y = p.y; a.z = p.z; a.yaw = p.yaw; F.tick(a, dt); this.actors.push(a);
    }
    this.updateCats(px, pz, sp);
  }
  private obsTmp: { x: number; z: number; r: number }[] = [];
  /** taksi: yaklaşan boş taksiye el kaldır ya da kenarda bekleyen boş taksiye bin */
  private hail(p: Ped) {
    const w = p.way, S1 = p.dir === 1 ? p.s : w.len - p.s, L1 = p.dir === 1 ? p.side : -p.side;
    for (const a of this.cars) {
      if (!a.alive || a.svc !== 3 || a.occupied || a.free || a.role) continue;
      if (a.plan && a.plan.kind === 3 && a.plan.st === 1 && Math.hypot(a.x - p.x, a.z - p.z) < 14) { const [dx, dz] = this.door(a); p.st = 7; p.ref = a; p.lx = dx; p.lz = dz; p.stT = 12; a.plan.t = Math.max(a.plan.t, 8); return; }
      if (a.plan || a.way !== w || L1 * a.dir <= 0) continue; // yaya taksinin sağındaki kaldırımda olmalı
      const sT = a.dir === 1 ? S1 : w.len - S1, gap = sT - a.s; if (gap < 14 || gap > 70 || sT > w.len - 12 || Math.random() < 0.5) continue;
      a.plan = { kind: 1, way: w, s: sT + 0.3, st: 0, t: 0, ped: p, stop: null }; p.st = 5; p.ref = a; p.stT = 25; p.lx = a.x; p.lz = a.z; p.gk = 30; if (p.walkJob) this.walkJob(p, ''); if (!(p.a.hold & HOLD.umbrella)) this.folk!.gesture(p.a, 'wave', MASK.right, 0.8, -1.2); return;
    }
  }
  // ---------- sokak kedileri: kaldırım kenarında oturur, her seferinde aynı yerde ----------
  private catMesh: THREE.InstancedMesh | null = null; private cats: number[][] = []; private catAt = [1e9, 1e9]; private meowT = 6;
  onMeow: (() => void) | null = null;
  private updateCats(px: number, pz: number, sp: number) {
    if (!this.catMesh) {
      const g = (q: THREE.BufferGeometry) => { q = q.index ? q.toNonIndexed() : q; q.deleteAttribute('uv'); return q; };
      const geo = mergeGeometries([g(new THREE.SphereGeometry(1, 8, 6).scale(0.1, 0.15, 0.13).translate(0, 0.15, 0)), g(new THREE.SphereGeometry(1, 8, 6).scale(0.085, 0.1, 0.09).translate(0, 0.2, 0.05)), g(new THREE.SphereGeometry(0.075, 8, 6).translate(0, 0.35, 0.07)),
        g(new THREE.ConeGeometry(0.03, 0.06, 4).translate(-0.045, 0.43, 0.06)), g(new THREE.ConeGeometry(0.03, 0.06, 4).translate(0.045, 0.43, 0.06)), g(new THREE.CylinderGeometry(0.018, 0.022, 0.3, 5).rotateZ(Math.PI / 2).rotateY(0.5).translate(0.1, 0.03, -0.12))])!;
      this.catMesh = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial(), 14); this.catMesh.count = 0; this.catMesh.frustumCulled = false; this.catMesh.castShadow = true; this.carMesh.parent!.add(this.catMesh);
    }
    if (Math.hypot(px - this.catAt[0], pz - this.catAt[1]) > 40) {
      this.catAt = [px, pz]; const R = 150, list: number[][] = []; const COL = ['#d98a3d', '#2a2a2a', '#f1ede4', '#8a8a86', '#c9a26b', '#5b4a3a', '#e6c9a0'];
      const h = (a: number, b: number, c: number) => { const v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return v - Math.floor(v); };
      for (const w of this.R.ways) {
        if (w.code < 4 || w.code > 7 || w.bridge || w.len < 24 || Math.hypot(w.pts[0] - px, w.pts[1] - pz) > R + w.len) continue;
        for (let i = 0, n = Math.max(1, Math.round(w.len / 35)); i < n; i++) { if (h(w.i, i, 3) > 0.16 * Math.min(1, w.len / 35)) continue; const side = h(w.i, i, 5) < 0.5 ? -1 : 1, p = this.pose(w, Math.min(w.len - 6, 12 + i * 35), 1, side * (w.width / 2 + 2.1)), d = Math.hypot(p.x - px, p.z - pz); if (d < R) list.push([p.x, p.z, Math.atan2(p.dx, p.dz) - side * (1.2 + h(w.i, i, 9)), Math.floor(h(w.i, i, 11) * COL.length), d]); }
      }
      list.sort((a, b) => a[4] - b[4]); this.cats = list.slice(0, 14); const c = new THREE.Color();
      this.cats.forEach(([x, z, yaw, ci], k) => { this.q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw); this.P.set(x, this.G.H(x, z) + 0.1, z); this.tmpM.compose(this.P, this.q, this.ONE); this.catMesh!.setMatrixAt(k, this.tmpM); this.catMesh!.setColorAt(k, c.set(COL[ci])); });
      this.catMesh.count = this.cats.length; this.catMesh.instanceMatrix.needsUpdate = true; if (this.catMesh.instanceColor) this.catMesh.instanceColor.needsUpdate = true;
    }
    this.meowT -= 1 / 60; if (this.meowT < 0 && sp < 4 && this.cats.some((q) => Math.hypot(q[0] - px, q[1] - pz) < 9)) { this.meowT = 7 + Math.random() * 8; this.onMeow?.(); }
  }
  // ---------- park etmiş araçlar: sokak kenarında, her seferinde aynı yerde (yol ve sıra numarasından türetilir). Çarpılınca yerinden oynar, alarmı öter ----------
  private parkMesh: THREE.InstancedMesh | null = null; private parkedL: Parked[] = []; private parkAt = [1e9, 1e9]; private parkMoved = new Map<number, number[]>(); private parkBlock: Parked[] = [];
  private hitParked(p: Parked, jx: number, jz: number, cx: number, cz: number, power: number) {
    p.vx += jx / 1300; p.vz += jz / 1300; const rx = cx - p.x, rz = cz - p.z; p.w = clamp(p.w + ((rz * jx - rx * jz) / (1300 * (19.4 + 3.2))) * 12, -3, 3); p.act = true; p.ob.vx = p.vx; p.ob.vz = p.vz; p.ob.w = p.w;
    if (power > 1.6 && p.alarm <= 0) { p.alarm = 7; this.onSound?.('alarm', p.x, p.z, 1); }
    if (power > 3) { const l = Math.hypot(jx, jz) || 1; this.onCrash?.(cx, p.y + 0.6, cz, jx / l, jz / l, Math.min(1, power / 14), this.C.set(PAINT[p.ci] === '#f2c200' ? '#8a8f96' : PAINT[p.ci]).clone(), power > 9); if (this.crashCd <= 0) { this.crashCd = 2.5; this.gawk(cx, cz, 30, 6); } }
  }
  private parkMatrix(p: Parked) { this.e.set(-p.pitch, p.yaw, 0, 'YXZ'); this.q.setFromEuler(this.e); this.P.set(p.x, p.y, p.z); this.tmpM.compose(this.P, this.q, this.ONE); this.parkMesh!.setMatrixAt(p.idx, this.tmpM); }
  private updateParked(px: number, pz: number, dt: number) {
    if (!this.parkMesh) {
      this.parkMesh = new THREE.InstancedMesh(this.parkGeom, this.carMesh.material, this.nPark); this.parkMesh.castShadow = this.parkMesh.receiveShadow = true; this.parkMesh.frustumCulled = false; this.parkMesh.count = 0; this.carMesh.parent!.add(this.parkMesh);
    }
    if (Math.hypot(px - this.parkAt[0], pz - this.parkAt[1]) > 50 && !this.parkedL.some((p) => p.act)) {
      this.parkAt = [px, pz]; const R = 230, list: [number, number, number, number, number, number][] = []; // x, z, yaw, renk, uzaklık, anahtar
      const h = (a: number, b: number, c: number) => { const v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return v - Math.floor(v); };
      for (const w of this.R.ways) {
        const ps = this.parkSides(w); if (!ps) continue; const both = ps === 2;
        if (Math.hypot(w.pts[0] - px, w.pts[1] - pz) > R + w.len) continue;
        const SLOT = 6.4, n = Math.floor((w.len - 22) / SLOT);
        for (let i = 0; i < n; i++) for (const side of both ? [-1, 1] : [1]) {
          if (h(w.i, i, side) > 0.42) continue;
          const key = w.i * 2048 + i * 2 + (side > 0 ? 1 : 0), mv = this.parkMoved.get(key), ci = Math.floor(h(w.i, i, 7) * PAINT.length);
          if (mv) { const d = Math.hypot(mv[0] - px, mv[1] - pz); if (d <= R) list.push([mv[0], mv[1], mv[2], ci, d, key]); continue; }
          const s = 11 + (i + 0.5) * SLOT, hw = w.width / 2;
          const p = this.pose(w, s, 1, side * (hw - 1.08)); if (w.hw && this.R.halfAt(w, Math.min(w.hw.length - 2, Math.floor(s / 5))) < hw - 0.2) continue; // daralan yerde park yok
          const d = Math.hypot(p.x - px, p.z - pz); if (d > R) continue;
          if (this.zones.some((q) => Math.abs(q.x - p.x) < q.hl + 4 && Math.abs(q.z - p.z) < q.hl + 4)) continue; // olay yerinin içine park edilmez
          list.push([p.x, p.z, Math.atan2(p.dx, p.dz) + (side < 0 && !w.oneway ? Math.PI : 0), ci, d, key]);
        }
      }
      list.sort((a, b) => a[4] - b[4]); const c = new THREE.Color(), old = new Map(this.parkedL.map((p) => [p.key, p])); this.parkedL = []; this.parkBlock = []; let k = 0;
      for (const [x, z, yaw, ci, , key] of list.slice(0, this.nPark)) {
        const hf = this.G.H(x + Math.sin(yaw) * 1.4, z + Math.cos(yaw) * 1.4), hb = this.G.H(x - Math.sin(yaw) * 1.4, z - Math.cos(yaw) * 1.4), o = old.get(key);
        const p: Parked = { key, x, z, yaw, y: (hf + hb) / 2, pitch: Math.atan2(hf - hb, 2.8), ci, vx: 0, vz: 0, w: 0, act: false, alarm: o ? o.alarm : 0, idx: k, moved: this.parkMoved.has(key), ob: null as unknown as Obstacle };
        p.ob = { x, z, r: 0.9, vx: 0, vz: 0, hl: 2.2, hw: 0.9, yaw, mass: 1300, w: 0, impulse: (jx, jz, cx, cz, power) => this.hitParked(p, jx, jz, cx, cz, power) };
        this.parkMatrix(p); this.parkMesh.setColorAt(k++, c.set(PAINT[ci] === '#f2c200' ? '#8a8f96' : PAINT[ci])); this.parkedL.push(p); if (p.moved) this.parkBlock.push(p);
      }
      this.parkMesh.count = k; this.parkMesh.instanceMatrix.needsUpdate = true; if (this.parkMesh.instanceColor) this.parkMesh.instanceColor.needsUpdate = true;
    }
    // itilen araç: el freni çekili gibi çabuk durur
    let dirty = false;
    for (const p of this.parkedL) {
      if (p.alarm > 0) p.alarm -= dt;
      if (!p.act) continue; dirty = true;
      const sp = Math.hypot(p.vx, p.vz), k = sp > 1e-3 ? Math.max(0, sp - 6.5 * dt) / sp : 0; p.vx *= k; p.vz *= k; p.w *= Math.exp(-3 * dt); p.w -= Math.sign(p.w) * Math.min(Math.abs(p.w), 1.2 * dt);
      p.x += p.vx * dt; p.z += p.vz * dt; p.yaw += p.w * dt;
      if (this.wallPush) { const q = this.wallPush(p.x, p.z, 1.1); if (q) { p.x += q[0]; p.z += q[1]; const l = Math.hypot(q[0], q[1]) || 1, vn = (p.vx * q[0] + p.vz * q[1]) / l; if (vn < 0) { p.vx -= (vn * q[0]) / l; p.vz -= (vn * q[1]) / l; } } }
      const hf = this.G.H(p.x + Math.sin(p.yaw) * 1.4, p.z + Math.cos(p.yaw) * 1.4), hb = this.G.H(p.x - Math.sin(p.yaw) * 1.4, p.z - Math.cos(p.yaw) * 1.4); p.y = (hf + hb) / 2; p.pitch = Math.atan2(hf - hb, 2.8);
      const o = p.ob; o.x = p.x; o.z = p.z; o.yaw = p.yaw; o.vx = p.vx; o.vz = p.vz; o.w = p.w; this.parkMatrix(p);
      if (sp < 0.05 && Math.abs(p.w) < 0.05) { p.act = false; p.vx = p.vz = p.w = 0; o.vx = o.vz = 0; o.w = 0; this.parkMoved.set(p.key, [p.x, p.z, p.yaw]); if (!p.moved) { p.moved = true; this.parkBlock.push(p); } if (this.parkMoved.size > 300) this.parkMoved.delete(this.parkMoved.keys().next().value as number); }
    }
    if (dirty) this.parkMesh.instanceMatrix.needsUpdate = true;
    for (const p of this.parkedL) if (Math.abs(p.x - px) < 14 && Math.abs(p.z - pz) < 14) this.obstacles.push(p.ob);
  }
}
