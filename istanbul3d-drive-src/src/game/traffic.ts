// Trafik ve yayalar: araçlar yol ağında sağdan gider, kavşakta yön seçer, ışıkta durur, öndekini hızına göre izler,
// duran engelin yanından dolaşır, sinyal verir, korna çalar; çarpılınca raydan çıkıp savrulur, sonra yoluna döner.
// Otobüs durakta, dolmuş ve taksi yol kenarında yolcu alır/indirir; motokuryeler araçların arasından geçer;
// polis, ambulans, itfaiye sirenle geçer, ötekiler sağa çekilir. Yayalar kaldırımda yürür, arabadan kaçar,
// kaçamazsa düşer ve kalkar, kornaya döner, kazaya bakar. Hepsi yalnızca oyuncunun çevresinde yaşar.
import * as THREE from 'three';
import { lightAdd } from '../world/night';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PARKW, type Roads, type Way } from '../world/roads';
import type { Ground } from '../world/ground';
import type { Signals } from './signals';
import { glowTexture } from '../world/props';
import { obbHit, LEVEL, type Obstacle } from './car';
import { Fleet, fleetModels, fleetRange, modelById, pickModel, pickParked, pickColor, type FleetModel, type Remote, type Still, type Veh } from './fleet';
import { FL } from './carmat';
import { HITCH } from './heavy';
import { Crowd, Actor, MASK, HOLD, type Role } from './crowd';

const SPEED: Record<number, number> = { 1: 16, 2: 13.5, 3: 11.5, 4: 10, 5: 10, 6: 8, 7: 5, 9: 9.5 };
/** trafiğin dolaşacağı gövdesiz engel (yol çalışması alanı gibi) */
export interface Zone { x: number; z: number; yaw: number; hl: number; hw: number }
/** otobüs durağı: yeri, hangi yolda, yol boyunca nerede (1 yönünde), yolun hangi yanında, yola doğru birim yön */
interface Stop { x: number; z: number; way: number; s1: number; side: 1 | -1; tx: number; tz: number }
/** yol kenarına yanaşma: 0 durak, 1 yolcu alma, 2 yolcu indirme, 3 bekleme (taksi), 4 çöp toplama. st: 0 yaklaşıyor, 1 duruyor, 2 kalkıyor */
interface Plan { kind: number; way: Way; s: number; st: 0 | 1 | 2; t: number; ped: Ped | null; stop: Stop | null }
type Ref = Agent | Zone | Parked | 'player';
/** rol: 0 olağan trafik, 1 acil (sirenli), 2 sabit (olay yeri, bozulmuş), 3 çöp kamyonu. svc: 1 otobüs, 2 dolmuş, 3 taksi */
export interface Agent extends Veh {
  way: Way; dir: 1 | -1; s: number; v: number; /** merkez çizgisinden sağa: şimdiki yer, hedef, sürdüğü şeridin ortası */ lane: number; laneT: number; laneB: number; /** yeğlediği şerit (0 sağ … 1 sol), yeni şerit değişimine kalan sn */ taste: number; laneCd: number; kind: number; x: number; y: number; z: number; yaw: number;
  stun: number; honk: number; honkCd: number; len: number; hw: number; mass: number; alive: boolean; ob: Obstacle; pitch: number; roll: number; ox: number; oz: number; sf: number; brk: number; acc: number;
  pedWait: number; nx: { w: number; end: number } | null; left: boolean; turn: number; nd: number; yieldT: number; faceT: number; stuckT: number; ghostT: number; atRed: boolean;
  free: boolean; fvx: number; fvz: number; fw: number; restT: number; hurt: number; smokeT: number; pushAcc: number; crashT: number; down: number;
  blink: number; role: number; svc: number; plan: Plan | null; passRef: Ref | null; passT: number; blockT: number; patience: number; curveT: number; vCurve: number; pullT: number; hurry: number;
  occupied: boolean; fare: number; siren: boolean; beacon: boolean; smoke: boolean; life: number; id: number; passed: boolean; pk: boolean; passL: number; pool: boolean;
  /** neden yavaş/duruyor (deneme için): 0 serbest, 1 ışık/kavşak/durak tavanı, 2 öndeki araç, 3 oyuncu, 4 yaya/tramvay, 5 olay yeri/park, 6 bekleme */
  why: number; lead: number; gap: number;
  /** dururken beklediği araç; rule: önü kapalı değil, yalnız geçiş sırası bekliyor; goT: sırayı beklemeden geçeceği süre (kilit çözücü: unlock) */
  wait: number; rule: boolean; goT: number; /** gireceği yolun başında duran araç (0: boş) */ full: number;
  /** tekerlek dönüşü için gidilen yol (m), ön tekerlek açısı, önceki yön */
  odo: number; str: number; yp: number;
  /** önü dolaşılabilir bir engelle (ya da onun arkasındaki kuyrukla) kapalı: arkadakiler de şerit değiştirmeyi düşünür */
  blk: boolean;
  /** süspansiyon: burun dalması, yana yatma ve hızları; motosiklette viraja yatış; kapı açıklığı; sürücü düştü; geri gidiyor */
  sp: number; spv: number; sr: number; srv: number; lean: number; doorO: number; thrown: boolean; yr: number;
  /** körüklü otobüsün arka bölümü */
  tr: Trailer | null;
}
interface Trailer extends Veh { a: Agent; x: number; y: number; z: number; yaw: number; pitch: number; roll: number; ax: number; az: number; hl: number; hw: number; ob: Obstacle }
/** yaya durumu: 0 yürüyor, 1 yerde, 2 kalkıyor, 3 kızgın, 4 bakıyor, 5 taksi çeviriyor, 6 durakta bekliyor, 7 araca biniyor, 8 oyalanıyor (sohbet, telefon, vitrin, fotoğraf), 9 duruyor (olay yeri) */
interface Ped {
  way: Way; dir: 1 | -1; s: number; side: number; v: number; tx: number; tz: number; hold: number; x: number; y: number; z: number; yaw: number;
  alive: boolean; wait: number; run: number; nw: number; ne: number; ns: number; cu: number; cx0: number; cz0: number; cd: number; chk: number;
  st: number; stT: number; fdx: number; fdz: number; fv: number; fa: number; lx: number; lz: number; alert: number; runV: number; fixed: boolean; arm: number; ref: Agent | null; stop: Stop | null; gk: number;
  /** görünen kişi (model, hareket), hızı; grup: öncüsü, sırası, yandan ve arkadan uzaklığı */
  a: Actor; kid: boolean; vx: number; vz: number; lead: Ped | null; idx: number; slot: number; back: number; lag: number; fx: number; fz: number;
  obs: { x: number; z: number; r: number }[]; obT: number; glT: number; spk: number; sayT: number; job: string; walkJob: string; umb: number; umbT: number; ck: boolean; cn: number; cw: number; own: boolean; cT: number; gT: number; avT: number; avS: number;
  /** kaldırım duvarla darlıyorsa: yol ortasından en çok bu kadar açılır (ölçülen ve yumuşayarak uygulanan), yeniden ölçme süresi */
  wallG: number; wallL: number; wallT: number;
}
const BAGC = [0xb98a5a, 0xe8e2d6, 0x2c3340, 0x9a2f2a, 0x3f5d4a, 0xc9b48a, 0x1d1f24], UMBC = [0x16181d, 0x1f2a44, 0x7a1f28, 0x3a3f46, 0x24453a, 0x8a7a62, 0x16181d, 0x4a3a5a];
interface Parked extends Veh { key: number; x: number; z: number; yaw: number; y: number; pitch: number; /** motosikletin ayağına yatışı */ roll: number; /** yolun yan eğimi */ bank: number; id: number; mt: THREE.Matrix4; jolt: number; vx: number; vz: number; w: number; act: boolean; alarm: number; moved: boolean; ob: Obstacle }
export interface PlayerLike { x: number; z: number; y: number; vx: number; vz: number; fwd: [number, number]; speed: number }
type Pose = ReturnType<Roads['pose']>;

const walkable = (w: Way) => w.code >= 2 && w.code <= 7 && !w.bridge && w.len > 20;
const drivable = (w: Way) => w.code !== 8 && w.code !== 7 && w.len > 25;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** tepe lambasının yola vuran rengi (türe göre) */
const FLASH: Record<number, number[][]> = { 6: [[0.15, 0.4, 1], [1, 0.12, 0.1]], 7: [[0.15, 0.4, 1], [0.15, 0.4, 1]], 8: [[0.15, 0.4, 1], [1, 0.12, 0.1]], 9: [[1, 0.6, 0.1]] };

/** tepe lambasının yere vuran ışığı: ortası yere yakın (tekerleklerin üstüne binmesin), kenarı yüksek (eğimde yere gömülmesin) */
function flashDisc() { const g = new THREE.PlaneGeometry(22, 22, 10, 10).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, 0.03 + 0.17 * Math.min(1, Math.hypot(p.getX(i), p.getZ(i)) / 11) ** 2); return g; }
export class Traffic {
  private cars: Agent[] = []; private peds: Ped[] = [];
  readonly fleet: Fleet; beamMesh!: THREE.InstancedMesh; private beamMat!: THREE.MeshBasicMaterial; readonly flashMesh: THREE.InstancedMesh; private flashMat: THREE.MeshBasicMaterial;
  /** görüntüyü çizen kamera: görüş dışındaki araç çizilmez */
  cam: THREE.Camera | null = null; cam2: THREE.Camera | null = null;
  /** ıslak yol (0-1) ve tekerlekten kalkan su, egzoz: tür 0 su, 1 egzoz */
  wet = 0; onSpray: ((x: number, y: number, z: number, vx: number, vz: number, kind: number, amt: number) => void) | null = null; private trail: Trailer[] = [];
  obstacles: Obstacle[] = [];
  /** trafiğin yanından dolaşacağı alanlar (olaylar ekler) */
  zones: Zone[] = [];
  /** çalan sirenler: yer, hız, tür (0 polis, 1 ambulans, 2 itfaiye) */
  sirens: { x: number; z: number; vx: number; vz: number; type: number }[] = [];
  /** saate göre yoğunluk (0-1): araç ve yaya sayısını çarpar */
  dens = { car: 1, ped: 1 };
  /** bina duvarı itmesi (savrulan araçlar duvara çarpsın diye) */
  wallPush: ((x: number, z: number, r: number, y: number) => [number, number, number] | null) | null = null;
  /** iki nokta arasındaki ilk duvara uzaklık (yoksa Infinity) */
  wallRay: ((x0: number, z0: number, x1: number, z1: number, y: number) => number) | null = null;
  /** ses isteği: 'honk' | 'honk1' (uzun) | 'bip' (dolmuş) | 'air' (otobüs, kamyon) | 'door' | 'alarm' | 'shout' | 'crash' */
  onSound: ((type: string, x: number, z: number, v: number) => void) | null = null;
  /** bir araç çarpıştı: parça ve toz için (yer, savrulma yönü, şiddet 0-1, araç rengi, cam) */
  onCrash: ((x: number, y: number, z: number, nx: number, nz: number, power: number, col: THREE.Color, glass: boolean) => void) | null = null;
  onPuff: ((x: number, y: number, z: number, shade: number) => void) | null = null;
  /** oyuncu bir yayaya çarptı: yer, hız, çocuk mu */
  onPedHit: ((speed: number, pitch: number) => void) | null = null;
  /** ışıksız kavşaklarda geçiş hakkı: düğüm → kavşağı tutan araç ve süresi (ilk gelen geçer) */
  private hold = new Map<number, { a: Agent; t: number; pri: boolean; in: boolean; age: number }>();
  /** acil aracın yaklaştığı ışıklı kavşaklar: öbür yönler bekler */
  private emgNode = new Map<number, { t: number; way: number }>();
  /** kavşak bilgisi: trafiğe açık yol sayısı, en büyük yol sınıfı, ve o sınıf kavşaktan düz geçen tek bir yol mu (öyleyse küçük yollar ona yol verir). flow: yollar yalnız ayrılıyor ya da birleşiyor, kesişme yok (sıra beklenmez, birleşenler fermuar yapar) */
  private jn = new Map<number, { n: number; top: number; pri: boolean; flow: boolean }>();
  /** dönel kavşaklar: halkadaki yol → halkanın içindeki araç sayısı ve alabileceği */
  private rings = new Map<number, { n: number; cap: number }>();
  /** yolun kavşaktaki sınıfı (küçük olan önce geçer); dönel kavşağın halkasındaki araç girenden önce geçer */
  private rank(w: Way) { return this.rings.has(w.i) ? 0 : w.code === 9 ? 3.5 : w.code; }
  private junc(id: number) {
    let j = this.jn.get(id);
    if (!j) {
      let n = 0, top = 99, low = 0; const tops: [number, number][] = [];
      for (const r of this.R.nodes[id].ways) { const q = this.R.ways[r.w]; if (q.code === 7 || q.code === 8) continue; n++; const k = this.rank(q); if (k < top) { top = k; tops.length = 0; } if (k === top) tops.push(this.R.dirAt(q, r.end)); low = Math.max(low, k); }
      const through = top === 0 || tops.length === 1 || (tops.length === 2 && tops[0][0] * tops[1][0] + tops[0][1] * tops[1][1] < -0.5);
      const E = this.R.nodes[id].ways.map((r) => ({ q: this.R.ways[r.w], e: r.end, d: this.R.dirAt(this.R.ways[r.w], r.end) })).filter((r) => r.q.code !== 7 && r.q.code !== 8);
      const flow = E.every((i) => (i.q.oneway && i.e === 0) || E.every((o) => { if (o === i || (o.q.oneway && o.e === 1)) return true; const c = -(i.d[0] * o.d[0] + i.d[1] * o.d[1]); return c > 0.5 || c < -0.7; })); // giren her araç düz gider (geri dönüş sayılmaz)
      this.jn.set(id, (j = { n, top, pri: low > top && through, flow }));
    }
    return j;
  }
  /** trafiğe karışmayan duran araçlar (vapur güvertesi, tamirci) */
  extras: Still[] = [];
  /** araçların arkasında bekleyeceği başka engeller (tramvay vagonları): x, z, yön x, yön z, y beşlileri */
  blockers: number[] = [];
  private px = 0; private pz = 0; private py = 0; private t = 0; private nextId = 1; private stillT = 0; private shoutCd = 0; private emgT = 25 + Math.random() * 30; private garbT = 20 + Math.random() * 40; private crashCd = 0;
  private tmpM = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private P = new THREE.Vector3(); private S = new THREE.Vector3(1, 1, 1); private ONE = new THREE.Vector3(1, 1, 1); private C = new THREE.Color();
  private rl = [0, 0];
  constructor(private R: Roads, private G: Ground, private sig: Signals, private scene: THREE.Scene, private nCar: number, private nPed: number, private nPark = 90, hi = false, remote: Remote | null = null) {
    for (const L of R.rings) { const r = { n: 0, cap: Math.max(1, Math.floor(L.reduce((s, w) => s + w.len, 0) / 13)) }; for (const w of L) this.rings.set(w.i, r); }
    fleetModels(); this.fleet = new Fleet(fleetRange(hi)); this.fleet.preload(remote); scene.add(this.fleet.group);
    const NL = nCar + 16;
    // gece: her aracın önünde yola düşen far ışığı
    this.beamMat = lightAdd(new THREE.MeshBasicMaterial({ map: glowTexture(false), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -12 }));
    this.beamMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(5, 11).rotateX(-Math.PI / 2).translate(0, 0.14, 7.6), this.beamMat, NL); this.beamMesh.count = 0; this.beamMesh.frustumCulled = false; this.beamMesh.renderOrder = 4; this.beamMesh.visible = false; scene.add(this.beamMesh);
    // tepe lambasının yola vuran renkli ışığı
    this.flashMat = lightAdd(new THREE.MeshBasicMaterial({ map: glowTexture(false), transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -14 }));
    this.flashMesh = new THREE.InstancedMesh(flashDisc(), this.flashMat, 12); this.flashMesh.renderOrder = 4;
    this.flashMesh.setColorAt(0, this.C); this.flashMesh.count = 0; this.flashMesh.frustumCulled = false; scene.add(this.flashMesh);
  }
  private rnd<T>(a: T[]) { return a[Math.floor(Math.random() * a.length)]; }
  private sound(type: string, a: { x: number; z: number }, v = 1) { this.onSound?.(type, a.x, a.z, v); }
  // ---------- araçlar ----------
  private pose(w: Way, s: number, dir: 1 | -1, lat: number): Pose { return this.R.pose(w, s, dir, lat); }
  /** aracın yeğlediği şerit: 0 sağ … 1 sol. Durup kalkanlar ve ağır araçlar sağdan, acelesi olanlar soldan gider */
  private taste(m: FleetModel, sf: number) { return m.svc || m.mass > 6000 ? Math.random() * 0.45 : clamp((sf / m.sf - 0.85) / 0.3 + (Math.random() - 0.5) * 0.6, 0, 0.999); }
  /** aracın yoldaki yeri (merkez çizgisinden sağa). Sirenli araç çok şeritli yolda en sol iki şeridin arasından gider; q verilirse o şerit */
  private laneFor(a: Agent, w: Way, q = Math.floor(a.taste * w.nl)) {
    if (a.role === 1 && w.nl > 1) return w.width / 2 - (w.nl - 1) * w.lw + (w.nl > 2 ? 0.25 : 0);
    return this.R.laneAt(w, q) + (a.kind === 5 && !w.park ? 0.45 : 0);
  }
  /** merkezden lat kadar sağdaki yer kaçıncı şerit (0 en sağdaki) */
  private laneIdx(w: Way, lat: number) { return clamp(Math.floor((w.width / 2 - lat) / w.lw), 0, w.nl - 1); }
  /** aracın gidebileceği en sağ ve en sol konum (merkez çizgisinden; park eden araçlara ve kaldırıma değmeden) */
  private rightLim(w: Way, hw: number) { return Math.max(0, w.width / 2 - hw - 0.3 - (w.park ? PARKW : 0)); }
  private leftLim(w: Way, hw: number) { return -Math.max(0, w.width / 2 - hw - 0.3 - (w.park === 2 ? PARKW : 0)); }
  private mk(kind: number, w: Way, dir: 1 | -1, s: number, into: Agent | null, m: FleetModel = pickModel(kind)): Agent {
    const K = m, a: Agent = into || ({} as Agent); kind = m.kind;
    const sf = (0.85 + Math.random() * 0.3) * K.sf;
    Object.assign(a, { way: w, dir, s, v: 0, lane: 0, laneT: 0, laneB: 0, taste: this.taste(m, sf), laneCd: Math.random() * 4, kind, m, lod: 0, dent: new Float32Array(8), col: new THREE.Color(pickColor(m)), sp: 0, spv: 0, sr: 0, srv: 0, lean: 0, doorO: 0, thrown: false, yr: 0, tr: null, stun: 0, honk: 0, honkCd: Math.random() * 3, len: K.len, hw: K.hw, mass: K.mass, alive: true, x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, ox: 0, oz: 0, brk: 0, acc: 0,
      pedWait: 0, sf, nx: null, left: false, turn: 0, nd: 1, yieldT: 0, faceT: 0, stuckT: 0, ghostT: 0, atRed: false, free: false, fvx: 0, fvz: 0, fw: 0, restT: 0, hurt: 0, smokeT: 0, pushAcc: 0, crashT: 0, down: 0,
      odo: Math.random() * 3, str: 0, yp: NaN,
      blink: 0, role: 0, svc: m.svc, plan: null, passRef: null, passT: 0, blockT: 0, patience: 1.2 + Math.random() * 2.8, curveT: Math.random() * 0.3, vCurve: 99, pullT: 0, hurry: 0,
      occupied: kind === 2 && Math.random() < 0.5, fare: 150 + Math.random() * 450, siren: false, beacon: false, smoke: false, life: 0, id: this.nextId++, passed: false, pk: false, passL: 0, why: 0, lead: 0, gap: 0, wait: 0, rule: false, goT: 0, full: 0, blk: false });
    if (!into) a.pool = false; a.lane = a.laneT = a.laneB = this.laneFor(a, w);
    const ps = this.pose(w, s, dir, a.lane); a.x = ps.x; a.z = ps.z; a.y = ps.y; a.yaw = Math.atan2(ps.dx, ps.dz);
    a.ob = { x: a.x, z: a.z, r: K.hw, vx: 0, vz: 0, hl: K.len / 2, hw: K.hw, yaw: a.yaw, mass: K.mass, w: 0, impulse: (jx, jz, cx, cz, power) => this.knock(a, jx, jz, cx, cz, power, true) };
    if (m.tail) this.hitch(a); return a;
  }
  // ---------- körüklü otobüs: arka bölüm mafsaldan çekilir, kendi dingilinin izinden gider ----------
  private hitch(a: Agent) {
    const m = modelById(a.m.tail!), t: Trailer = { a, m, lod: 0, col: a.col, dent: new Float32Array(8), x: 0, y: a.y, z: 0, yaw: a.yaw, pitch: 0, roll: 0, ax: NaN, az: 0, hl: m.len / 2, hw: m.hw, ob: null as unknown as Obstacle };
    t.ob = { x: 0, z: 0, r: m.hw, vx: 0, vz: 0, hl: m.len / 2, hw: m.hw, yaw: a.yaw, mass: a.m.mass, w: 0, impulse: (jx, jz, cx, cz, power) => this.knock(a, jx, jz, cx, cz, power, true) }; a.tr = t; this.follow(t);
  }
  private follow(t: Trailer) {
    const a = t.a, h = a.len / 2 + HITCH, fx = Math.sin(a.yaw), fz = Math.cos(a.yaw), hx = a.x - fx * h, hz = a.z - fz * h, ax = t.m.d.z[0], D = t.hl + HITCH - ax; // mafsaldan dingile
    if (isNaN(t.ax) || Math.hypot(hx - t.ax, hz - t.az) > D * 1.7) { t.ax = hx - fx * D; t.az = hz - fz * D; }
    let dx = hx - t.ax, dz = hz - t.az; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; t.ax = hx - dx * D; t.az = hz - dz * D; t.yaw = Math.atan2(dx, dz); t.x = t.ax - dx * ax; t.z = t.az - dz * ax;
    const y = (k: number) => this.height(t.x + dx * k, t.z + dz * k, t.y + 0.8), f = y(t.hl * 0.8), b = y(-t.hl * 0.6), hy = a.y - Math.sin(a.pitch) * h; t.pitch = Math.atan2(hy - b, t.hl * 1.6 + HITCH); t.y = Math.max((f + b) / 2, b + Math.sin(t.pitch) * t.hl * 0.6); t.roll += (a.roll - t.roll) * 0.1;
    const o = t.ob; o.x = t.x; o.y = t.y; o.z = t.z; o.yaw = t.yaw; o.vx = a.ob.vx; o.vz = a.ob.vz;
  }
  /** süspansiyon ve gövde hareketi: frende dalar, gazda çöker, virajda yatar; motosiklet viraja yatar; kapılar durakta açılır */
  private body(a: Agent, dt: number) {
    const v = a.free ? 0 : a.v, lat = v * a.yr, h = Math.min(dt, 0.033);
    if (a.kind === 5) { const t = a.down > 0 || a.free ? 0 : clamp(Math.atan(lat / 7.5), -0.62, 0.62); a.lean += (t - a.lean) * Math.min(1, dt * 5); a.sp += (clamp(-a.acc * 0.006, -0.03, 0.05) - a.sp) * Math.min(1, dt * 7); return; }
    const big = a.mass > 6000 ? 0.55 : a.mass > 2500 ? 1.1 : a.m.id === 'sport' ? 0.5 : 1, k = a.mass > 6000 ? 26 : 62, c = a.mass > 6000 ? 5 : 7, tp = clamp(-a.acc * 0.0062 * big, -0.03, 0.05), tr = clamp(lat * 0.0105 * big, -0.075, 0.075);
    a.spv += ((tp - a.sp) * k - a.spv * c) * h; a.sp = clamp(a.sp + a.spv * h, -0.09, 0.09); a.srv += ((tr - a.sr) * k - a.srv * c) * h; a.sr = clamp(a.sr + a.srv * h, -0.13, 0.13);
    const open = a.svc && a.svc < 3 && a.plan && a.plan.st === 1 && a.plan.kind === 0 && a.plan.t > 1 ? 1 : 0; a.doorO += clamp(open - a.doorO, -dt * 0.9, dt * 0.9);
  }
  /** göçük: temas yeri aracın kendi ekseninde saklanır (en çok iki; yakın olan derinleşir) */
  private dent(o: Veh, x: number, z: number, yaw: number, hl: number, cx: number, cz: number, depth: number) {
    if (o.m.kind === 5 || depth < 0.02) return; const s = Math.sin(yaw), c = Math.cos(yaw), rx = cx - x, rz = cz - z, lx = clamp(rx * c - rz * s, -o.m.hw, o.m.hw), lz = clamp(rx * s + rz * c, -hl, hl), D = o.dent, d0 = Math.hypot(D[0] - lx, D[1] - lz), d1 = Math.hypot(D[4] - lx, D[5] - lz), mx = o.m.kind === 0 || o.m.kind === 2 ? 0.36 : 0.3;
    const i = D[2] > 0 && d0 < 0.8 ? 0 : D[6] > 0 && d1 < 0.8 ? 4 : D[2] <= D[6] ? 0 : 4, near = D[i + 2] > 0 && (i ? d1 : d0) < 0.8; if (near) D[i + 2] = Math.min(mx, D[i + 2] + depth * 0.7); else if (depth > D[i + 2]) { D[i] = lx; D[i + 1] = lz; D[i + 2] = Math.min(mx, depth); D[i + 3] = Math.random() * 40; }
  }
  /** motosiklet sürücüsü düşer: kayar, kalkar, kenara yürür; motosiklet yolda yatık kalır */
  private throwRider(a: Agent, vx: number, vz: number, power: number) {
    if (a.thrown || !this.folk?.ready) return; let p: Ped | null = null, bd = 60; for (const q of this.peds) { if (q.fixed) continue; if (!q.alive) { p = q; break; } if (q.st !== 0) continue; const d = Math.hypot(q.x - this.px, q.z - this.pz); if (d > bd) { bd = d; p = q; } }
    if (!p) { if (this.peds.length >= this.nPed) return; p = {} as Ped; p.alive = false; this.peds.push(p); } const n = this.R.nearest(a.x, a.z, 40, walkable); if (!n) { if (!p.a) this.peds.splice(this.peds.indexOf(p), 1); return; }
    const w = n.w; if (!this.initPed(p, w, 1, clamp(w.cum[n.k] + (w.cum[n.k + 1] - w.cum[n.k]) * n.t, 1, w.len - 1), w.width / 2 + 1.2)) { if (!p.a) this.peds.splice(this.peds.indexOf(p), 1); return; }
    const l = Math.hypot(vx, vz) || 1; p.x = a.x + (vx / l) * 0.6; p.z = a.z + (vz / l) * 0.6; p.y = this.height(p.x, p.z, a.y); p.cu = 1; a.thrown = true; this.tumble(p, vx / l, vz / l, Math.min(14, power));
  }
  private spawnCar(a: Agent | null, px: number, pz: number, fx: number, fz: number, initial: boolean) {
    for (let tries = 0; tries < 30; tries++) {
      // yakına yoğun, ana yollara ağırlıklı
      const ang = Math.random() * Math.PI * 2, rr = (initial ? 30 : 120) + Math.pow(Math.random(), 1.4) * (initial ? 330 : 260);
      const big = Math.random() < 0.65;
      const n = this.R.nearest(px + Math.cos(ang) * rr, pz + Math.sin(ang) * rr, 70, (w) => drivable(w) && !w.alley && (!big || w.code <= 4));
      if (!n) continue;
      const d = Math.hypot(n.px - px, n.pz - pz); if (d < (initial ? 25 : 110) || d > 420) continue;
      // görüş alanının önünde birden belirmesin
      if (!initial && ((n.px - px) * fx + (n.pz - pz) * fz) / d > 0.5 && d < 250) continue;
      const w = n.w; const dir: 1 | -1 = w.oneway ? 1 : Math.random() < 0.5 ? 1 : -1;
      const sAlong = w.cum[n.k] + (w.cum[n.k + 1] - w.cum[n.k]) * n.t; const s = dir === 1 ? sAlong : w.len - sAlong;
      if (this.cars.some((c) => c.alive && Math.abs(c.x - n.px) < 12 && Math.abs(c.z - n.pz) < 12 && (c.way !== w || c.dir === dir || c.role === 2))) continue; // başka aracın üstüne doğmasın (yol parçası farklı olsa da)
      if (this.zones.some((q) => Math.abs(q.x - n.px) < 20 && Math.abs(q.z - n.pz) < 20) || this.trail.some((q) => Math.abs(q.x - n.px) < 10 && Math.abs(q.z - n.pz) < 10)) continue;
      const rk = Math.random(); let kind = rk < 0.15 ? 2 : rk < 0.25 ? 3 : rk < 0.31 ? 4 : rk < 0.44 ? 5 : rk < 0.505 ? 1 : 0;
      if (kind === 1 && (w.code > 3 || w.mh < 2.4)) kind = 0; if (kind === 4 && (w.code > 5 || w.mh < 2)) kind = 3;
      let md = pickModel(kind); if (w.code > 4) for (let i = 0; i < 9 && md.mass > 9000; i++) md = pickModel(kind); if (md.tail && s < 22) md = modelById('citybus');
      const ag = this.mk(kind, w, dir, s, a, md); ag.v = SPEED[w.code] * 0.7; this.planFor(ag);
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
    let best = opts[0], bs = -1e9, bl = 0, bd = 1; const li = this.laneIdx(w, a.laneB), me = this.pose(w, w.len, a.dir, a.laneB);
    for (const o of opts) {
      const nw = this.R.ways[o.w]; const dir: 1 | -1 = o.end === 0 ? 1 : -1; const p = this.pose(nw, Math.min(3, nw.len * 0.5), dir, 0);
      const al = p.dx * ex + p.dz * ez; let score = al * 0.6 + (5 - Math.min(5, nw.code)) * 0.15 + Math.random() * 1.1;
      if (w.nl > 1) { // çok şeritli yoldan çıkış, o çıkışın hizasındaki şeritten; keskin dönüş kenar şeritten yapılır
        if (al > 0.5) { const q = this.pose(nw, 0, dir, 0); if (Math.abs((me.z - q.z) * q.dx - (me.x - q.x) * q.dz) > nw.width / 2 - 0.4) score -= 1.6; } else score -= 0.8 * (p.dx * -ez + p.dz * ex > 0 ? li : w.nl - 1 - li);
      }
      if (al < -0.7) score -= 4; // yol ağzında geri dönülmez
      if (seek && tl > 50) score += 1.6 * (p.dx * tx + p.dz * tz) / tl; if (heavy && (nw.code > (a.kind === 9 ? 6 : 4) || nw.mh < 2)) score -= 2.5; if (nw.alley && a.kind !== 5) score -= 3; /* iki arabanın yan yana geçemediği sokağa başka yol varken girilmez (motosiklet girer) */ if (a.role === 1 && nw.code > 5) score -= 1.5;
      if (score > bs) { bs = score; best = o; bd = al; bl = p.dx * -ez + p.dz * ex; } // bl < 0: sola (karşı şeridi keserek) dönüş
    }
    a.nx = { w: best.w, end: best.end }; a.left = bl < -0.45; a.nd = bd; a.turn = bl < -0.4 ? 1 : bl > 0.4 ? 2 : 0;
  }
  private nextWay(a: Agent): boolean {
    const w = a.way; if (!a.nx) this.pickNext(a);
    const best = a.nx, nd = a.nd, turn = a.turn; a.nx = null; a.pk = false; a.left = false; a.nd = 1; a.yieldT = 0; a.turn = 0; a.passRef = null; a.blockT = 0;
    if (a.plan && a.plan.st === 0) this.dropPlan(a);
    if (!best) { if (w.oneway || a.role || Math.hypot(a.x - this.px, a.z - this.pz) > 70) return false; a.dir = a.dir === 1 ? -1 : 1; a.s = 0; return true; } // çıkmaz: oyuncu yakındaysa geri döner, uzaktaysa başka yerde yeniden doğar
    const nw = (a.way = this.R.ways[best.w]); a.dir = best.end === 0 ? 1 : -1; a.s = 0;
    // düz giderken yanal yerini korur ve en yakın şeride yerleşir (yol parçasının sınırında yana sıçramaz); sağa dönen sağ, sola dönen sol şeride girer
    const p = this.pose(nw, 0, a.dir, 0), lat = (a.z - p.z) * p.dx - (a.x - p.x) * p.dz, on = nd > 0.8 && Math.abs(lat) < nw.width / 2 + 1;
    a.laneB = a.laneT = this.laneFor(a, nw, on ? this.laneIdx(nw, lat) : turn === 1 ? nw.nl - 1 : 0);
    a.lane = on ? Math.max(lat, nw.oneway ? -99 : Math.min(a.laneB, 0.9)) : a.laneB; this.planFor(a); return true;
  }
  // ---------- duraklar ve yol kenarına yanaşma (otobüs, dolmuş, taksi, çöp kamyonu) ----------
  /** çevrede doğacak yer bulunamadıysa bir sonraki denemenin zamanı (araç, yaya) */
  private carAt = 0; private pedAt = 0;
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
  private door(a: Agent, i = 0): [number, number] { const fx = Math.sin(a.yaw), fz = Math.cos(a.yaw), off = a.m.doors[i % a.m.doors.length], lat = a.hw + 0.6; return [a.x - fz * lat + fx * off, a.z + fx * lat + fz * off]; }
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
  /** (x, y, z) noktasının aracın yoluna göre yeri: ilerideki uzaklık ve merkez çizgisinden sağa sapma (viraja göre düzeltilir).
   *  Yolun o yerdeki yüksekliğinden bir kat aşağıda ya da yukarıda olan (köprünün altından/üstünden geçen) nesne çok geride sayılır */
  private rel(a: Agent, c0: Pose, x: number, y: number, z: number, out: number[]) {
    const ddx = x - c0.x, ddz = z - c0.z; let along = ddx * c0.dx + ddz * c0.dz, lat = -ddx * c0.dz + ddz * c0.dx, h = c0.y;
    if (along > 7 && Math.abs(lat) < 16) { const al0 = Math.min(along, Math.max(0, a.way.len - a.s - 0.5)), p1 = this.pose(a.way, a.s + al0, a.dir, 0), ex = x - p1.x, ez = z - p1.z; along = al0 + ex * p1.dx + ez * p1.dz; lat = -ex * p1.dz + ez * p1.dx; h = p1.y; }
    if (Math.abs(y - h) > 3.4 + Math.abs(lat) * 0.15) { out[0] = -1e9; out[1] = 1e9; } else { out[0] = along; out[1] = lat; }
  }
  private rp = [0, 0, 0, 0];
  private refPos(r: Ref): number[] | null { const o = this.rp; if (r === 'player') { o[0] = this.px; o[1] = this.pz; o[2] = 2.25; o[3] = this.py; return o; } if ('alive' in r) { if (!r.alive) return null; o[0] = r.x; o[1] = r.z; o[2] = r.len / 2; o[3] = r.y; return o; } o[0] = r.x; o[1] = r.z; if ('hl' in r) { o[2] = r.hl; o[3] = this.G.H(r.x, r.z); } else { o[2] = r.m.len / 2; o[3] = r.y; } return o; }
  /** tgt yanal konumunda, önümüzdeki range metre boş mu (geçiş için)? */
  private laneFree(a: Agent, c0: Pose, tgt: number, range: number, except: Ref | null, car: PlayerLike) {
    const rl = this.rl;
    for (const b of this.cars) {
      if (b === a || b === except || !b.alive || Math.abs(b.x - c0.x) > 90 || Math.abs(b.z - c0.z) > 90) continue;
      this.rel(a, c0, b.x, b.y, b.z, rl); const cr = Math.sin(b.yaw) * c0.dx + Math.cos(b.yaw) * c0.dz, ac = Math.abs(cr), hw = ac * b.hw + (1 - ac) * b.len / 2;
      if (Math.abs(rl[1] - tgt) > a.hw + hw + 0.3) continue;
      if (rl[0] > -7 - (cr > 0.5 ? b.v * 1.5 : 0) && rl[0] < range + (cr < -0.5 ? b.v * 3.2 : 0)) return false;
    }
    if (except !== 'player') { this.rel(a, c0, this.px, this.py, this.pz, rl); const cr = car.fwd[0] * c0.dx + car.fwd[1] * c0.dz; if (Math.abs(rl[1] - tgt) < a.hw + 1.3 && rl[0] > -7 - (cr > 0.5 ? car.speed * 1.5 : 0) && rl[0] < range + (cr < -0.5 ? car.speed * 3.2 : 0)) return false; }
    for (const q of this.trail) { if (q.a === a || q.a === except || Math.abs(q.x - c0.x) > 60 || Math.abs(q.z - c0.z) > 60) continue; this.rel(a, c0, q.x, q.y, q.z, rl); const ac = Math.abs(Math.sin(q.yaw) * c0.dx + Math.cos(q.yaw) * c0.dz); if (Math.abs(rl[1] - tgt) < a.hw + ac * q.hw + (1 - ac) * q.hl + 0.3 && rl[0] > -9 && rl[0] < range) return false; }
    for (const q of this.zones) { if (q === except || Math.abs(q.x - c0.x) > 70 || Math.abs(q.z - c0.z) > 70) continue; this.rel(a, c0, q.x, this.G.H(q.x, q.z), q.z, rl); if (rl[0] > -4 && rl[0] < range && Math.abs(rl[1] - tgt) < a.hw + Math.max(q.hw, q.hl * 0.5) + 0.3) return false; }
    return true;
  }
  private lockT = 0;
  /** birbirini halka hâlinde bekleyen araçlar (A, B'yi; B, C'yi; C, A'yı): önü açık olup yalnız sıra bekleyen biri varsa sırayı beklemeden geçer; yoksa kavşaktan çıkmaya en yakın olanı birkaç saniye ötekileri yok sayıp ilerler */
  private unlock() {
    const by = new Map<number, Agent>(); for (const a of this.cars) if (a.alive && !a.free && a.wait) by.set(a.id, a);
    for (const a of by.values()) {
      if (a.stuckT < 3) continue; const seen = new Set<number>(); let b: Agent | undefined = a; while (b && !seen.has(b.id)) { seen.add(b.id); b = by.get(b.wait); }
      if (!b) continue; const ring = [b]; for (let c = by.get(b.wait)!; c !== b; c = by.get(c.wait)!) ring.push(c);
      const idle = ring.filter((q) => q.rule), best = (idle.length ? idle : ring).reduce((p, q) => (q.way.len - q.s < p.way.len - p.s ? q : p));
      if (idle.length) best.goT = 4; else if (best.ghostT <= 0) best.ghostT = 4; best.wait = 0; by.delete(best.id);
    }
  }
  /** araç nw yoluna girdiğinde onun merkezinden ne kadar sağda olacak: düz giderken yanal yerini korur, sağa dönen sağ, sola dönen sol şeride girer */
  private entry(a: Agent, nw: Way, dir: 1 | -1) {
    if (a.nd > 0.8) { const p = this.pose(a.way, a.way.len, a.dir, a.laneB), q = this.pose(nw, 0, dir, 0), lat = (p.z - q.z) * q.dx - (p.x - q.x) * q.dz; if (Math.abs(lat) < nw.width / 2 + 1) return lat; }
    return this.laneFor(a, nw, a.turn === 1 ? nw.nl - 1 : 0);
  }
  /** çok şeritli yolda yandaki şeride geç: yönler sırayla denenir (1 sol, -1 sağ); o şerit range metre boş olmalı */
  private shift(a: Agent, c0: Pose, dirs: number[], range: number, car: PlayerLike) {
    const w = a.way, li = this.laneIdx(w, a.laneB);
    for (const d of dirs) { const q = li + d; if (q < 0 || q >= w.nl) continue; const L = this.laneFor(a, w, q); if (this.laneFree(a, c0, L, range, null, car)) { a.laneB = L; a.blockT = 0; a.laneCd = 6; return true; } }
    return false;
  }
  /** raydaki araç: hız, şerit, kavşak, durak; false dönerse araç yok olmuştur */
  private drive(a: Agent, dt: number, car: PlayerLike): boolean {
    const px = this.px, pz = this.pz, w = a.way, K = a.m, emg = a.role === 1, moto = a.kind === 5;
    let v0 = (SPEED[w.code] ?? 9) * a.sf; if (emg) v0 = Math.min(19.5, v0 * 1.55); else if (a.role === 3) v0 = 3.4;
    if (a.hurry > 0) { a.hurry -= dt; v0 *= 1.12; }
    if (a.hurt > 0.25) v0 *= 0.7;
    // sirenli araca yol verme: en sol şeritteki sola, ötekiler sağa çekilir (arada geçecek yer açılır); çekilecek yer yoksa (dar yol) oyalanmadan yoluna devam eder
    let pullL = a.laneB; a.laneCd -= dt;
    if (a.pullT > 0) { a.pullT -= dt; const li = this.laneIdx(w, a.laneB); pullL = w.nl > 1 ? (li === w.nl - 1 ? Math.min(a.laneB, this.leftLim(w, a.hw)) : li > 0 ? a.laneB + 0.9 : Math.max(a.laneB, this.rightLim(w, a.hw))) : w.park === 1 ? Math.min(a.laneB, this.leftLim(w, a.hw)) : Math.max(a.laneB, this.rightLim(w, a.hw)); if (Math.abs(pullL - a.laneB) > 0.8) v0 *= 0.3; }
    let target = v0;
    if (a.stun > 0) { a.stun -= dt; target = 0; }
    const dec = (d: number, b = 3.5) => Math.sqrt(Math.max(0, 2 * b * d));
    const c0 = this.pose(w, a.s, a.dir, 0), dx = c0.dx, dz = c0.dz;
    // kavşak / ışık
    const rem = w.len - a.s, nodeId = a.dir === 1 ? w.b : w.a; let waitId = 0;
    // kilit çözücü: 30 sn'dir (kırmızıda değilken) kıpırdayamayan araç birkaç saniye öndeki araç/tramvayı yok sayıp ilerler (birbirini bekleyenler için: unlock)
    if (a.ghostT > 0) a.ghostT -= dt; else if (a.stuckT > 30 && !a.atRed) { a.ghostT = 5; a.stuckT = 0; } const ghost = a.ghostT > 0; if (a.goT > 0) a.goT -= dt;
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
          if (a.full && toStop > 0.5) target = Math.min(target, dec(toStop - 1)); // yeşilde de çıkışı dolu kavşağa girilmez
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
    } else if (rem < 30 && !ghost && a.goT <= 0) {
      const J = this.junc(nodeId), h = this.hold.get(nodeId), stopAt = dec(rem - 7), ring = a.nx ? this.rings.get(a.nx.w) : undefined;
      const out = !emg && J.n >= 3 && !J.flow && w.len > 10 && !this.rings.has(w.i), wait = out && ring !== undefined && rem > 6.8 && ring.n >= ring.cap;
      if (wait || (out && a.full && rem > 4)) {
        // çıkışı ya da dönel kavşağın içi dolu: dur çizgisinde bekler, kavşağı kapatmaz
        target = Math.min(target, stopAt); waitId = a.full; if (wait && rem < 14) a.atRed = true; if (h && h.a === a) this.hold.delete(nodeId);
      } else if (J.n >= 3 && !J.flow) {
        if (out && ring && rem > 6.8 && rem < 8) ring.n++; // yerini ayırttı
        if (emg) { if (a.stuckT < 3) this.hold.set(nodeId, { a, t: 2.5, pri: true, in: true, age: 0 }); if (rem < 16) target = Math.min(target, 9); }
        else if (h && h.a !== a && h.a.role === 1 && h.a.way !== w) { if (rem > 8) { target = Math.min(target, stopAt); waitId = h.a.id; } } // sirenli araca yol ver (onun önündeki araçlar beklemez, kavşağı boşaltır)
        else if (J.pri && this.rank(w) === J.top) {
          // ana yoldaki araç ara sokak için yavaşlamaz; yalnız kavşağın içine çoktan girmiş bir araç varsa bekler, kendisi dönecekse yavaşlar
          if (a.nd < 0.75 && rem < 18) target = Math.min(target, 6.5);
          if (h && h.a !== a && h.in && !h.pri && h.age < 6 && a.yieldT < 7 && J.top > 0) { target = Math.min(target, stopAt); waitId = h.a.id; if (a.v < 0.5) a.yieldT += dt; } // (dönel kavşağın içindeki beklemez)
          else if (!h || !h.pri || h.a === a) this.hold.set(nodeId, { a, t: 2.5, pri: true, in: rem < 7, age: h && h.a === a ? h.age : 0 });
        } else if (rem < 18) {
          target = Math.min(target, 6.5);
          // yol verme: kavşağı başka araç tutuyorsa dur çizgisinde bekle; boşsa girerken tut. Uzun süre bekleyen araç sonunda yolu alır.
          // kavşağı 6 sn'den uzun tutan araç takılıp kalmıştır (önü kapalı, ya da bekleyen aracın kendisi yolunu kesiyor): kavşak boş sayılır
          const force = a.yieldT > 9, stale = !!h && h.a !== a && h.age > 6;
          // oyuncu yan yoldan kavşağa bizden önce varacaksa ona yol ver
          let pl = false;
          if (rem > 8 && car.speed > 3 && a.yieldT < 6) { const nd = this.R.nodes[nodeId], tx = nd.x - px, tz = nd.z - pz, td = Math.hypot(tx, tz); pl = td < 24 && td > 2 && (car.vx * tx + car.vz * tz) / (td * car.speed) > 0.8 && Math.abs(car.fwd[0] * dx + car.fwd[1] * dz) < 0.7 && td / car.speed < (rem - 3) / Math.max(a.v, 2.5) + 0.4; }
          if (pl || (h && h.a !== a && !stale && !(force && !h.in))) { target = Math.min(target, stopAt); if (h && !pl) waitId = h.a.id; if (a.v < 0.5) a.yieldT += dt; }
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
      if (along <= 0 || Math.abs(lat - a.lane) > a.hw + hw + (moto ? 0.22 : emg ? 0.15 : 0.4)) return;
      const g = along - hl - a.len / 2; if (g < gap) { gap = g; lv = v; lref = ref; lpass = pass; llat = lat; lhw = hw; lhl = hl; ls0 = s0; }
    };
    const rl = this.rl, nxw = a.nx && rem < 45 ? a.nx.w : -1, nxd: 1 | -1 = a.nx && a.nx.end === 1 ? -1 : 1, nw = nxw >= 0 ? this.R.ways[nxw] : w, en = nxw >= 0 ? this.entry(a, nw, nxd) : 0; // en: gireceği yoldaki yanal yeri
    // yanımızdaki araçlar: şerit değiştirirken (geçiş, sağa çekilme, şeride dönüş) onlara doğru kayılmaz
    let sideL = -1e9, sideR = 1e9, full = 0;
    const side = (al: number, lat: number, hl: number, hw: number) => { if (Math.abs(al) > hl + a.len / 2 + 0.5 || Math.abs(lat - a.lane) < hw + a.hw) return; if (lat > a.lane) sideR = Math.min(sideR, lat - hw - a.hw - 0.25); else sideL = Math.max(sideL, lat + hw + a.hw + 0.25); };
    for (const b of this.cars) {
      if (b === a || !b.alive) continue; if (Math.abs(b.x - c0.x) > 64 || Math.abs(b.z - c0.z) > 64) continue;
      const still = b.role === 2 || b.free, passable = still || (b.plan !== null && b.plan.st >= 1) || b.role === 3 || (b.hurt > 0.5 && b.v < 0.5) || (b.blk && b.v < 1.5);
      if (!still && b.way === w && b.dir === a.dir) { const al = b.s - a.s; side(al, b.lane, b.len / 2, b.hw); if (al > 0 && al < 60) take(al, b.lane, b.len / 2, b.hw, b.v, b, passable, passable ? 5 : 2); continue; }
      if (!still && b.way.i === nxw && b.dir === nxd) { if (b.s < 60 - rem) take(rem + b.s, a.lane + b.lane - en, b.len / 2, b.hw, b.v, b, false, 2); if (b.v < 0.8 && b.s - b.len / 2 < a.len + 1.5 && Math.abs(b.lane - en) < 2) full = b.id; continue; }
      // birleşme: aynı şeride başka koldan giren araçlar fermuar gibi sıraya girer (kavşağa yakın olan önde); aralık kavşağa yaklaştıkça açılır
      if (!still && !ghost && nxw >= 0 && b.nx && b.nx.w === nxw && b.way !== w && rem < 40 && (b.dir === 1 ? b.way.b : b.way.a) === nodeId) {
        const rb = b.way.len - b.s; if (rb < 40 && (nw.nl < 2 || Math.abs(en - this.entry(b, nw, nxd)) < 2.3)) { const pa = rem + (emg ? -1000 : a.pullT > 0 ? -500 : 0), pb = rb + (b.role === 1 ? -1000 : b.pullT > 0 ? -500 : 0); if (pb < pa - 0.3 || (Math.abs(pb - pa) <= 0.3 && b.id < a.id)) take(Math.max(0.5, rem - rb + 0.5 * Math.min(rem, rb)), a.lane, b.len / 2, b.hw, b.v, b, false, 2); continue; }
      }
      if (ghost && !still) continue; // kilit çözücü yalnız başka yoldan gelen araçları yok sayar: aynı şeritteki kuyruk bozulmaz, araçlar üst üste binmez
      this.rel(a, c0, b.x, b.y, b.z, rl); const al = rl[0], cr = Math.sin(b.yaw) * dx + Math.cos(b.yaw) * dz, ac = Math.abs(cr), hl = ac * b.len / 2 + (1 - ac) * b.hw, hw = ac * b.hw + (1 - ac) * b.len / 2;
      side(al, rl[1], hl, hw); if (al <= 0 || al > (still ? 50 : 28)) continue;
      if (!still && cr < -0.5) { if (Math.abs(rl[1] - a.lane) > a.hw + hw + 0.1) continue; if (al < 14) facing = true; } // karşıdan gelen kendi şeridindeyse engel değildir
      take(al, rl[1], hl, hw, still ? b.ob.vx * dx + b.ob.vz * dz : b.v * cr, b, passable, passable ? 5 : 2);
    }
    // körüklü otobüsün arka bölümü ayrı bir engeldir
    for (const q of this.trail) {
      const b = q.a; if (b === a || Math.abs(q.x - c0.x) > 60 || Math.abs(q.z - c0.z) > 60 || (ghost && b.way !== w)) continue; this.rel(a, c0, q.x, q.y, q.z, rl); const cr = Math.sin(q.yaw) * dx + Math.cos(q.yaw) * dz, ac = Math.abs(cr), hl = ac * q.hl + (1 - ac) * q.hw, hw = ac * q.hw + (1 - ac) * q.hl; side(rl[0], rl[1], hl, hw);
      if (rl[0] <= 0 || rl[0] > 50 || (cr < -0.5 && Math.abs(rl[1] - a.lane) > a.hw + hw + 0.1)) continue; const ps = b.role === 2 || b.free || (b.plan !== null && b.plan.st >= 1); take(rl[0], rl[1], hl, hw, b.v * cr, b, ps, ps ? 4 : 2);
    }
    a.full = full;
    // burun buruna gelip duran iki araçtan her biri 2,5 sn sonra yol bulur (yanından sıyrılıp geçer)
    if (facing && a.v < 0.4) { a.faceT += dt; if (a.faceT > 2.5) { a.ghostT = 4; a.faceT = 0; } } else a.faceT = 0;
    { this.rel(a, c0, px, this.py, pz, rl); side(rl[0], rl[1], 2.25, 0.9); if (rl[0] > 0 && rl[0] < 50) { const cr = car.fwd[0] * dx + car.fwd[1] * dz, ac = Math.abs(cr), st = this.stillT > 2.2; take(rl[0], rl[1], ac * 2.25 + (1 - ac) * 0.9, ac * 0.9 + (1 - ac) * 2.25, car.vx * dx + car.vz * dz, 'player', st || emg || moto, st ? 4.5 : 2); } }
    // tramvay vagonları (x, z, yön x, yön z): karşıdan gelen tramvay kendi rayında geçer, engel sayılmaz
    if (!ghost) for (let i = 0; i < this.blockers.length; i += 5) if (Math.abs(this.blockers[i] - c0.x) < 34 && Math.abs(this.blockers[i + 1] - c0.z) < 34) { const bv = this.blockers[i + 2] * dx + this.blockers[i + 3] * dz; if (bv < -0.3) continue; this.rel(a, c0, this.blockers[i], this.blockers[i + 4], this.blockers[i + 1], rl); if (rl[0] < 30) take(rl[0], rl[1], 4.8, 1.3, 0, null, false, 2); }
    for (const q of this.zones) { if (Math.abs(q.x - c0.x) > 60 || Math.abs(q.z - c0.z) > 60) continue; this.rel(a, c0, q.x, this.G.H(q.x, q.z), q.z, rl); if (rl[0] <= 0 || rl[0] > 50) continue; const cr = Math.abs(Math.sin(q.yaw) * dx + Math.cos(q.yaw) * dz); take(rl[0], rl[1], cr * q.hl + (1 - cr) * q.hw, cr * q.hw + (1 - cr) * q.hl, 0, q, true, 5); }
    for (const q of this.parkBlock) { if (Math.abs(q.x - c0.x) > 55 || Math.abs(q.z - c0.z) > 55) continue; this.rel(a, c0, q.x, q.y, q.z, rl); if (rl[0] <= 0 || rl[0] > 50) continue; const cr = Math.abs(Math.sin(q.yaw) * dx + Math.cos(q.yaw) * dz); const ql = q.m.len / 2, qw = q.m.hw; take(rl[0], rl[1], cr * ql + (1 - cr) * qw, cr * qw + (1 - cr) * ql, 0, q, true, 4); }
    // yayaya dur: şeridin içinde, önünde yaya varsa (en çok 6 sn bekler, sonra yavaşça ilerler)
    if (a.pedWait < 6) { let ped = false; for (const p of this.peds) { if (!p.alive || Math.abs(p.x - c0.x) > 18 || Math.abs(p.z - c0.z) > 18 || Math.abs(p.y - c0.y) > 4) continue; const ex = p.x - c0.x, ez = p.z - c0.z, along = ex * dx + ez * dz; if (along <= a.len / 2 || along > 14 + a.len / 2) continue; if (Math.abs(-ex * dz + ez * dx - a.lane) > a.hw + 0.45) continue; const g = along - a.len / 2 - 0.4; if (g < gap) { gap = g; lv = 0; lref = null; lpass = false; ls0 = 1.2; } ped = true; } if (ped && a.v < 0.5) a.pedWait += dt; else if (!ped) a.pedWait = 0; } else { a.pedWait += dt; if (a.pedWait > 9) a.pedWait = 0; }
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
      if (rp) { this.rel(a, c0, rp[0], rp[3], rp[1], rl); a.passT -= dt; if (rl[0] < -(rp[2] + a.len / 2 + 1.5) || rl[0] > 60 || a.passT <= 0) done = true; }
      if (done) a.passRef = null;
    } else if (lref && w.nl > 1 && !moto && !emg && !a.plan) {
      // çok şeritli yol: şeridi kapalıysa (olay yeri, duran otobüs, onların kuyruğu) ya da önündeki yavaşsa yandaki boş şeride geçip orada kalır; önce sola bakar
      if ((lpass ? gap < 34 && lv < 0.5 * v0 : a.laneCd <= 0 && a.v > 5 && gap < 8 + a.v * 1.3 && lv < 0.82 * v0) && a.stun <= 0 && a.pullT <= 0 && rem > 12 && Math.abs(a.laneB - a.lane) < 0.5) this.shift(a, c0, [1, -1], gap + (lpass ? 10 : 14), car); // (bir değişim bitmeden yenisine başlamaz)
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
    // önü boşken yavaş yavaş yeğlediği şeride döner
    if (w.nl > 1 && a.laneCd <= 0 && gap > 25 && a.v > 4 && rem > 30 && !emg && !a.plan && !a.passRef && a.pullT <= 0) { a.laneCd = 3 + Math.random() * 5; const d = Math.sign(Math.floor(a.taste * w.nl) - this.laneIdx(w, a.laneB)); if (d) this.shift(a, c0, [d], 16, car); }
    // şerit: hedefe doğru kayar (hızla orantılı: dururken yana kaymaz)
    let laneT = a.laneB;
    if (curb) { laneT = Math.max(a.laneB, this.rightLim(w, a.hw)); if (!blinkWant) blinkWant = 2; }
    else if (a.pullT > 0 && !emg) { laneT = pullL; if (!blinkWant && Math.abs(pullL - a.lane) > 0.3) blinkWant = pullL < a.lane ? 1 : 2; }
    if (!blinkWant && w.nl > 1 && Math.abs(a.laneB - a.lane) > 0.8) blinkWant = a.laneB < a.lane ? 1 : 2;
    if (a.passRef) { laneT = a.passL; blinkWant = a.passL < a.lane - 0.3 ? 1 : a.passL > a.lane + 0.3 ? 2 : blinkWant; }
    a.laneT = laneT;
    { const dl = laneT - a.lane, mx = (moto ? Math.min(2.6, 0.3 + 0.7 * a.v) : Math.min(1.7, 0.2 + 0.4 * a.v)) * dt; let nl = a.lane + (Math.abs(dl) <= mx ? dl : Math.sign(dl) * mx); if (nl > a.lane) nl = Math.max(a.lane, Math.min(nl, sideR)); else nl = Math.min(a.lane, Math.max(nl, sideL)); a.lane = nl; }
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
    { const L = lref as Ref | null; a.gap = gap < 1e8 ? gap : -1; a.lead = L && L !== 'player' && 'id' in L ? L.id : 0; a.rule = false; if (a.v > 0.3 || a.atRed || a.stun > 0 || (a.plan && a.plan.st > 0)) a.wait = 0; else if (a.lead && gap < ls0 + 1.5) a.wait = a.lead; else { a.wait = waitId; a.rule = true; } a.why = a.stun > 0 ? 6 : target < v0 * 0.5 && (gap > 1e8 || target < a.v + 0.5) ? 1 : gap > 1e8 || accI > 0 ? 0 : L === 'player' ? 3 : L === null ? 4 : 'id' in L ? 2 : 5; }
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
    { const l = Math.hypot(a.ox, a.oz); if (l > 1e-3) { const k = Math.max(Math.exp(-dt * Math.max(0.8, a.v * 0.28)), 1 - (4.5 * dt) / l); a.ox *= k; a.oz *= k; } }
    const nx = p.x + a.ox, nz = p.z + a.oz, mvx = nx - a.x, mvz = nz - a.z, mv = Math.hypot(mvx, mvz);
    // burun gidiş yönüne bakar (dönüşlerde yay çizer); dönüş hızı aracın hızıyla sınırlıdır (yerinde fırıl dönmez)
    const fw = 1.6 * dt; // ağır ağır yana kayarken burnu yan dönmesin: yolun yönü de katılır
    const yaw = mv > 0.02 && a.x !== 0 && mv < 3 ? Math.atan2(mvx + p.dx * fw, mvz + p.dz * fw) : mv <= 0.02 && a.v < 0.3 ? a.yaw : Math.atan2(p.dx, p.dz);
    let dy = yaw - a.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); a.yaw += clamp(dy * Math.min(1, dt * 7), -(0.6 + a.v * 0.5) * dt, (0.6 + a.v * 0.5) * dt);
    a.ob.vx = mvx / Math.max(dt, 1e-3); a.ob.vz = mvz / Math.max(dt, 1e-3); a.ob.w = 0;
    a.x = nx; a.z = nz;
    // yükseklik ve eğim: yokuşta öne, yamaçta yana yatar (yoksa bir ucu havada kalıyordu). Oyuncuyla aynı yüzeye basar; yolların ek yerindeki basamağı bir anda değil birkaç karede çıkar
    { const floor = (x: number, z: number) => { const h = this.height(x, z, a.y); if (a.way.ys) return h; const g = this.G.H(x, z); return h > g + 1.2 ? g : h; }, hf = floor(p.x + p.dx * 1.5, p.z + p.dz * 1.5), hb = floor(p.x - p.dx * 1.5, p.z - p.dz * 1.5), hr = floor(p.x - p.dz * 0.8, p.z + p.dx * 0.8), hl = floor(p.x + p.dz * 0.8, p.z - p.dx * 0.8);
      const e = Math.max((hf + hb) / 2, (hr + hl) / 2 - 0.05) - a.y, m = (1 + a.v * 0.45) * dt, k = Math.min(1, dt * 12); a.y += Math.abs(e) > 1.5 ? e : clamp(e, -m, m); a.pitch += (Math.atan2(hf - hb, 3) - a.pitch) * k; a.roll += (Math.atan2(hr - hl, 1.6) - a.roll) * Math.min(1, dt * 8); }
    if (a.down > 0 && !a.thrown) a.down = Math.max(0, a.down - dt * 1.5); // devrilmiş motosiklet doğrulur
    a.ob.x = a.x; a.ob.y = a.y; a.ob.z = a.z; a.ob.yaw = a.yaw;
    return true;
  }
  // ---------- çarpışma: raydan çıkma, savrulma, yola dönüş ----------
  private height(x: number, z: number, ref: number) { const g = this.G.H(x, z), d = this.R.deckAt(x, z, ref); return d !== null && d > g - 0.5 ? d + 0.05 : g; }
  /** aracı bulunduğu yerde zemine oturt (yükseklik, eğim) ve çarpışma gövdesini güncelle */
  private settle(a: Agent, dt = 1) {
    const fx = Math.sin(a.yaw), fz = Math.cos(a.yaw), hf = this.height(a.x + fx * 1.5, a.z + fz * 1.5, a.y), hb = this.height(a.x - fx * 1.5, a.z - fz * 1.5, a.y), hr = this.height(a.x - fz * 0.8, a.z + fx * 0.8, a.y), hl = this.height(a.x + fz * 0.8, a.z - fx * 0.8, a.y), k = Math.min(1, dt * 10);
    a.y += ((hf + hb) / 2 - a.y) * k; a.pitch += (Math.atan2(hf - hb, 3) - a.pitch) * k; a.roll += (Math.atan2(hr - hl, 1.6) - a.roll) * k;
    const o = a.ob; o.x = a.x; o.y = a.y; o.z = a.z; o.yaw = a.yaw;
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
      a.hurt = Math.min(1, a.hurt + power * 0.03 * Math.min(1.6, 1500 / a.mass)); a.srv += clamp((rx * Math.cos(a.yaw) - rz * Math.sin(a.yaw)) * -0.12 * Math.min(power, 12) * Math.min(1, 1500 / a.mass), -1.3, 1.3); a.spv += (rx * Math.sin(a.yaw) + rz * Math.cos(a.yaw) > 0 ? 1 : -1) * Math.min(0.8, power * 0.06) * Math.min(1, 1500 / a.mass);
      { const dp = (0.02 + power * 0.021) * Math.min(1.15, Math.pow(1500 / a.mass, 0.25)), t = a.tr; if (t && Math.hypot(cx - t.x, cz - t.z) < Math.hypot(cx - a.x, cz - a.z)) this.dent(t, t.x, t.z, t.yaw, t.hl, cx, cz, dp); else this.dent(a, a.x, a.z, a.yaw, a.len / 2, cx, cz, dp); }
      if (a.kind === 5 && power > 3) { a.down = 1; if (power > 5.5) { this.throwRider(a, a.fvx, a.fvz, power); a.hurt = Math.min(a.hurt, 0.5); } }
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
      const cx = a.x + fx * off, cz = a.z + fz * off, p = this.wallPush(cx, cz, a.hw + 0.15, a.y); if (!p) continue;
      a.x += p[0]; a.z += p[1]; const l = Math.hypot(p[0], p[1]) || 1, nx = p[0] / l, nz = p[1] / l, vn = a.fvx * nx + a.fvz * nz;
      if (vn < 0) { a.fvx -= vn * nx * 1.1; a.fvz -= vn * nz * 1.1; a.fw *= 0.5; if (-vn > 3 && a.crashT <= 0) { a.crashT = 0.4; a.hurt = Math.min(1, a.hurt + -vn * 0.03); this.dent(a, a.x, a.z, a.yaw, a.len / 2, cx - nx * a.hw, cz - nz * a.hw, 0.02 + -vn * 0.02); this.onCrash?.(cx - nx * a.hw, a.y + 0.6, cz - nz * a.hw, nx, nz, Math.min(1, -vn / 14), a.col, false); this.sound('crash', a, Math.min(1, -vn / 12)); } }
    }
    // başka araçlar ve park etmiş arabalar
    for (const b of this.cars) {
      if (b === a || !b.alive || Math.abs(a.x - b.x) > 10 || Math.abs(a.z - b.z) > 10 || Math.abs(a.y - b.y) > LEVEL) continue;
      const h = obbHit(a.x, a.z, a.yaw, a.len / 2, a.hw, b.x, b.z, b.yaw, b.len / 2, b.hw); if (!h) continue;
      const nx = h.nx, nz = h.nz, cx = h.cx, cz = h.cz; a.x += nx * h.d * 0.6; a.z += nz * h.d * 0.6;
      const bvx = b.free ? b.fvx : b.role === 2 ? 0 : b.ob.vx, bvz = b.free ? b.fvz : b.role === 2 ? 0 : b.ob.vz, rvn = (a.fvx - bvx) * nx + (a.fvz - bvz) * nz;
      if (rvn < 0) { const J = (-1.2 * rvn) / (1 / a.mass + 1 / b.mass); a.fvx += (J * nx) / a.mass; a.fvz += (J * nz) / a.mass; this.knock(b, -J * nx, -J * nz, cx, cz, -rvn, false); }
    }
    for (const b of this.parkedL) {
      if (Math.abs(a.x - b.x) > 8 || Math.abs(a.z - b.z) > 8 || Math.abs(a.y - b.y) > LEVEL) continue;
      const h = obbHit(a.x, a.z, a.yaw, a.len / 2, a.hw, b.x, b.z, b.yaw, b.m.len / 2, b.m.hw); if (!h) continue;
      const nx = h.nx, nz = h.nz, cx = h.cx, cz = h.cz; a.x += nx * h.d; a.z += nz * h.d; const rvn = (a.fvx - b.vx) * nx + (a.fvz - b.vz) * nz;
      if (rvn < 0) { const J = (-1.15 * rvn) / (1 / a.mass + 1 / b.m.mass); a.fvx += (J * nx) / a.mass; a.fvz += (J * nz) / a.mass; this.hitParked(b, -J * nx, -J * nz, cx, cz, -rvn); }
    }
    this.settle(a, dt); a.ob.vx = a.fvx; a.ob.vz = a.fvz; a.ob.w = a.fw; a.v = 0; a.brk = 1; a.blink = a.kind === 5 ? 0 : 3;
    const sp = Math.hypot(a.fvx, a.fvz); if (sp < 0.3 && Math.abs(a.fw) < 0.15) a.restT += dt; else a.restT = 0;
    if (a.restT > 1.2 + a.hurt * 5) this.recover(a);
  }
  /** savrulan araç durdu: en yakın yola, baktığı yöne göre yeniden bağlanır; ağır hasarlıysa olduğu yerde dörtlüleri yakıp kalır */
  private recover(a: Agent) {
    const n = a.hurt < 0.7 && a.role !== 2 && !a.thrown ? this.R.nearest(a.x, a.z, 30, drivable, a.y) : null;
    a.free = false; a.fvx = a.fvz = a.fw = 0; a.ob.vx = a.ob.vz = 0; a.ob.w = 0; a.v = 0;
    if (!n) { if (a.role !== 2) { a.role = 2; a.life = 40 + Math.random() * 30; a.smoke = a.hurt > 0.6; a.siren = false; } a.blink = a.kind === 5 ? 0 : 3; return; }
    const w = n.w, fx = Math.sin(a.yaw), fz = Math.cos(a.yaw); let dir: 1 | -1 = fx * n.dx + fz * n.dz >= 0 ? 1 : -1; if (w.oneway) dir = 1;
    const s1 = w.cum[n.k] + (w.cum[n.k + 1] - w.cum[n.k]) * n.t, ddx = a.x - n.px, ddz = a.z - n.pz;
    a.way = w; a.dir = dir; a.s = clamp(dir === 1 ? s1 : w.len - s1, 0, w.len - 0.5); a.lane = clamp((-ddx * n.dz + ddz * n.dx) * dir, -w.width / 2, w.width / 2); a.laneB = a.laneT = this.laneFor(a, w, this.laneIdx(w, a.lane));
    const p = this.pose(w, a.s, dir, a.lane); a.ox = a.x - p.x; a.oz = a.z - p.z;
    a.nx = null; a.pk = false; a.left = false; a.turn = 0; a.nd = 1; a.yieldT = 0; a.stuckT = 0; a.blockT = 0; a.plan = null; a.stun = 0.8 + a.hurt * 5; a.blink = a.hurt > 0.2 && a.kind !== 5 ? 3 : 0; this.planFor(a);
  }
  // ---------- dışarıya açık işlemler ----------
  /** sirenli araç ya da çöp kamyonu: oyuncunun çevresinde, görüş dışında bir yola konur */
  private spawnSpecial(kind: number, role: number, car: PlayerLike): Agent | null {
    const [fx, fz] = car.fwd, px = this.px, pz = this.pz, back = role === 1;
    for (let tries = 0; tries < 12; tries++) {
      const ang = Math.atan2(back ? -fx : fx, back ? -fz : fz) + (Math.random() - 0.5) * (back ? 1.5 : 1.3), rr = back ? 200 + Math.random() * 110 : 130 + Math.random() * 90;
      const n = this.R.nearest(px + Math.sin(ang) * rr, pz + Math.cos(ang) * rr, 80, (w) => drivable(w) && !w.bridge && !w.alley && w.len > 60 && (role === 1 ? w.code <= 4 : w.code >= 4 && w.code <= 6 && w.width >= 6.5)); if (!n) continue;
      const d = Math.hypot(n.px - px, n.pz - pz); if (d < 120 || d > 380) continue;
      const w = n.w, s1 = w.cum[n.k] + (w.cum[n.k + 1] - w.cum[n.k]) * n.t; let dir: 1 | -1 = (px - n.px) * n.dx + (pz - n.pz) * n.dz >= 0 ? 1 : -1; if (role !== 1) dir = Math.random() < 0.5 ? 1 : -1;
      if (w.oneway) { if (dir === -1 && role === 1) continue; dir = 1; }
      const s = dir === 1 ? s1 : w.len - s1; if (s > w.len - 30) continue;
      if (this.cars.some((c) => c.alive && Math.abs(c.x - n.px) < 14 && Math.abs(c.z - n.pz) < 14)) continue;
      const a = this.mk(kind, w, dir, s, null); a.pool = false; a.role = role; a.svc = 0; a.occupied = false; a.sf = 1; a.taste = 0; a.beacon = true; a.lane = a.laneT = a.laneB = this.laneFor(a, w);
      if (role === 1) { a.siren = true; a.v = 8; } else this.planFor(a);
      this.cars.push(a); return a;
    }
    return null;
  }
  /** olay yeri için sabit araç (kaza, arıza). kind: araç türü; hex: renk. Kaldırmak için removeFixed */
  addFixed(kind: number, x: number, z: number, yaw: number, hex: string | null, o: { blink?: number; smoke?: boolean; beacon?: boolean; hurt?: number; model?: string; dents?: number[][]; fallen?: boolean } = {}): Agent {
    const n = this.R.nearest(x, z, 60, drivable), w = n ? n.w : this.R.ways.find(drivable)!;
    const a = this.mk(kind, w, 1, 0, null, o.model ? modelById(o.model) : undefined); a.pool = false; a.role = 2; a.svc = 0; a.occupied = false; a.x = x; a.z = z; a.yaw = yaw; a.y = this.G.H(x, z); if (hex) a.col.set(hex); (o.dents || []).slice(0, 2).forEach((d, i) => a.dent.set([d[0] * a.hw, d[1] * a.len / 2, d[2], Math.random() * 40], i * 4)); // x, z: −1…1 (gövdenin yarı ölçüsü cinsinden)
    a.blink = o.blink ?? 0; a.smoke = !!o.smoke; a.beacon = !!o.beacon; a.hurt = o.hurt ?? 0; a.life = 1e9; if (o.fallen) { a.down = 1; a.thrown = true; } this.settle(a); this.cars.push(a); return a;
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
      if (a.way.nl > 1 && !a.plan) this.shift(a, this.pose(a.way, a.s, a.dir, 0), [-1, 1], 14, car); // çok şeritli yolda yandaki şeride geçip yol verir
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
  /** bu yolda en sağ şeridin ortasının merkezden uzaklığı */
  laneCenter(w: Way) { return this.R.laneAt(w, 0); }
  /** (x, z) çevresinde r metre içinde trafik aracı var mı (y verilirse yalnız o katta) */
  near(x: number, z: number, r: number, y?: number) { for (const a of this.cars) if (a.alive && Math.abs(a.x - x) < r && Math.abs(a.z - z) < r && (y === undefined || Math.abs(a.y - y) < LEVEL)) return true; return false; }
  /** (x, z)'ye araba konabilir mi: çevresinde trafik, park etmiş araç, tramvay yok */
  free(x: number, z: number, y: number) {
    const hit = (o: { x: number; z: number; y: number }, len: number) => Math.abs(o.y - y) < LEVEL && Math.hypot(o.x - x, o.z - z) < len / 2 + 3.2;
    if (this.cars.some((a) => a.alive && hit(a, a.len)) || this.trail.some((t) => hit(t, t.hl * 2)) || this.parkedL.some((p) => Math.abs(p.y - y) < LEVEL && Math.hypot(p.x - x, p.z - z) < 2.4)) return false;
    for (let i = 0; i < this.blockers.length; i += 5) if (Math.abs(this.blockers[i + 4] - y) < LEVEL && Math.hypot(this.blockers[i] - x, this.blockers[i + 1] - z) < 5.2) return false; return true;
  }
  /** küçük haritada nokta olarak çizmek için */
  dots() { return this.cars.filter((a) => a.alive).map((a) => [a.x, a.z]); }
  /** deneme ve hata ayıklama için sayılar */
  stats() { const c = this.cars.filter((a) => a.alive), p = this.peds.filter((q) => q.alive); return { cars: c.length, moving: c.filter((a) => a.v > 0.5).length, free: c.filter((a) => a.free).length, fixed: c.filter((a) => a.role === 2).length, emg: c.filter((a) => a.role === 1).length, passing: c.filter((a) => a.passRef).length, plans: c.filter((a) => a.plan).length, stuck: c.filter((a) => a.stuckT > 20).length, peds: p.length, pedStates: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((s) => p.filter((q) => q.st === s).length) }; }
  get agents() { return this.cars; }
  get people() { return this.peds; }
  // ---------- her kare ----------
  update(dt: number, car: PlayerLike, night: number) {
    const px = car.x, pz = car.z, [fx, fz] = car.fwd; this.px = px; this.pz = pz; this.py = car.y; this.t += dt;
    this.stillT = car.speed < 0.8 ? this.stillT + dt : 0; this.shoutCd -= dt; this.crashCd -= dt;
    if (!this.stopsByWay && this.stopList.length) this.stopsOf(this.R.ways[0]);
    if (Math.hypot(px - this.nearAt[0], pz - this.nearAt[1]) > 40) { this.nearAt = [px, pz]; this.nearStops = this.allStops.filter((q) => Math.hypot(q.x - px, q.z - pz) < 230); }
    // nüfus: saate göre yoğunluk; uzaklaşan araç başka yerde yeniden doğar
    const want = Math.max(2, Math.round(this.nCar * this.dens.car)); let pool = 0, alive = 0;
    for (const a of this.cars) if (a.pool) { pool++; if (a.alive) alive++; }
    while (pool < this.nCar && alive < want && this.t >= this.carAt) { const a = this.spawnCar(null, px, pz, fx, fz, true); if (!a) { this.carAt = this.t + 0.3; break; } a.pool = true; this.cars.push(a); pool++; alive++; }
    for (const a of this.cars) {
      if (!a.pool) continue; const d = Math.hypot(a.x - px, a.z - pz);
      if (a.alive && d <= 520 && !(alive > want && d > 300 && ((a.x - px) * fx + (a.z - pz) * fz) / d < 0.3)) continue;
      if (a.alive) alive--; a.alive = false;
      if (alive < want && this.t >= this.carAt) { const r = this.spawnCar(a, px, pz, fx, fz, false); if (r) { a.pool = true; alive++; } else this.carAt = this.t + 0.3; }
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
    for (const r of this.rings.values()) r.n = 0; for (const a of this.cars) if (a.alive && !a.free) { const r = this.rings.get(a.way.i) || (a.nx && a.way.len - a.s < 6.8 ? this.rings.get(a.nx.w) : undefined); if (r) r.n++; } // girmek üzere olan da içeride sayılır
    if ((this.lockT -= dt) <= 0) { this.lockT = 1; this.unlock(); }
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
        a.yr += ((Math.abs(dy) < 0.5 && !a.free ? dy / Math.max(dt, 1e-3) : 0) - a.yr) * Math.min(1, dt * 6); if (Math.abs(a.x - px) < 160 && Math.abs(a.z - pz) < 160) this.body(a, dt); if (a.tr) this.follow(a.tr);
        const t = !(Math.abs(dy) < 0.5) || a.free ? 0 : vf > 0.6 ? clamp(Math.atan((-dy * a.len * 0.6) / (vf * dt)), -0.55, 0.55) : a.str; a.str += (t - a.str) * Math.min(1, dt * 6); }
      if (a.siren) this.sirens.push({ x: a.x, z: a.z, vx: a.ob.vx, vz: a.ob.vz, type: a.kind - 6 });
      // ıslak yolda tekerleklerin ardında su bulutu; eski ve ağır araçlarda gaza basınca egzoz
      if (this.onSpray && !a.free && Math.abs(a.x - px) < 75 && Math.abs(a.z - pz) < 75) { const fx = Math.sin(a.yaw), fz = Math.cos(a.yaw), bz = -a.len / 2 + 0.3; if (this.wet > 0.25 && a.v > 6) this.onSpray(a.x + fx * bz, a.y + 0.2, a.z + fz * bz, a.ob.vx, a.ob.vz, 0, this.wet * Math.min(1, a.v / 14) * (a.mass > 6000 ? 1.8 : a.kind === 5 ? 0.35 : 1) * dt * 60); else if (a.acc > 0.7 && (a.mass > 3500 || a.m.id === 'old')) this.onSpray(a.x + fx * bz + fz * -0.5, a.y + 0.35, a.z + fz * bz + fx * 0.5, a.ob.vx * 0.4, a.ob.vz * 0.4, 1, a.acc * dt * 14); }
      // hasarlı araç: kaputtan duman
      if ((a.smoke || a.hurt > 0.55) && this.onPuff && Math.abs(a.x - px) < 120 && Math.abs(a.z - pz) < 120) { a.smokeT += dt * (4 + a.hurt * 8); if (a.smokeT > 1) { a.smokeT = 0; const k = a.len / 2 - 0.6; this.onPuff(a.x + Math.sin(a.yaw) * k + (Math.random() - 0.5) * 0.4, a.y + (a.kind === 5 ? 0.6 : a.m.h > 1.95 ? 1.4 : 1), a.z + Math.cos(a.yaw) * k + (Math.random() - 0.5) * 0.4, a.hurt > 0.8 ? 0.2 : 0.5); } }
    }
    this.trail.length = 0; for (const a of this.cars) if (a.alive && a.tr) this.trail.push(a.tr);
    this.obstacles = []; for (const t of this.trail) if (Math.abs(t.x - px) < 34 && Math.abs(t.z - pz) < 34) this.obstacles.push(t.ob); for (const a of this.cars) if (a.alive && Math.abs(a.x - px) < 34 && Math.abs(a.z - pz) < 34) this.obstacles.push(a.ob);
    this.updateParked(px, pz, dt);
    this.draw(night);
    this.updatePeds(dt, car);
  }
  /** kameranın yeri: takip kamerası arkadaki otobüs ya da kamyonun içine girerse o araç çizilmez (görüntüyü kapatmasın) */
  eye = { x: 1e9, y: 0, z: 1e9 };
  private hides(a: { x: number; y: number; z: number; yaw: number; m: FleetModel }) { const h = a.m.h; if (h < 1.95 || this.eye.y > a.y + h + 0.3) return false; const dx = this.eye.x - a.x, dz = this.eye.z - a.z, fx = Math.sin(a.yaw), fz = Math.cos(a.yaw); return Math.abs(dx * fx + dz * fz) < a.m.len / 2 + 0.7 && Math.abs(-dx * fz + dz * fx) < a.m.hw + 0.5; }
  private draw(night: number) {
    let nl = 0, nf = 0; const m = this.tmpM, q = this.q, P = this.P, S = this.S, C = this.C, F = this.fleet, blinkOn = (this.t * 1.45) % 1 < 0.5; F.begin(this.cam, this.cam2);
    for (const a of this.cars) {
      if (!a.alive || Math.abs(a.x - this.px) > 700 || Math.abs(a.z - this.pz) > 700) continue;
      const dn = a.down > 0 ? Math.min(1, a.down * 2) : 0; this.e.set(-a.pitch, a.yaw, -a.roll - dn * 1.35 - a.lean, 'YXZ'); q.setFromEuler(this.e); P.set(a.x, a.y + dn * 0.22, a.z); m.compose(P, q, S); if (this.hides(a)) continue;
      const dead = a.role === 2 && a.hurt > 0.9, ph = !a.beacon ? 0 : a.kind === 9 ? ((this.t * 1.6) % 1 < 0.5 ? 1 : 0) : (this.t * 3.3 + a.id) % 1 < 0.5 ? 1 : 2;
      const fl = (a.brk > 0.3 ? FL.brake : 0) + (a.blink && blinkOn ? (a.blink !== 2 ? FL.left : 0) + (a.blink !== 1 ? FL.right : 0) : 0) + (ph & 1 ? FL.beaconA : 0) + (ph & 2 ? FL.beaconB : 0) + (dead ? FL.off : 0) + (a.svc === 3 && a.occupied ? FL.dim : 0), wh = (a.odo / a.m.d.r) % 6.28319, id = a.role === 2 && a.kind !== 5 ? -((a.id * 0.618034) % 1) - 0.0001 : (a.id * 0.618034) % 1;
      F.draw(a, m, fl, wh, a.str, id, a.sp, a.sr, Math.sin(a.odo * 0.9 + a.id) * 0.004 * Math.min(1, a.v / 8), a.kind === 5 ? (a.thrown ? 1 : 0) : a.doorO);
      if (nl < this.beamMesh.instanceMatrix.count && !dead && !a.thrown) { this.tmpM2.copy(m); if (a.len > 4.7 || a.len < 3) { const o = a.len / 2 - 2.2, el = this.tmpM2.elements; el[12] += el[8] * o; el[13] += el[9] * o; el[14] += el[10] * o; } this.beamMesh.setMatrixAt(nl++, this.tmpM2); }
      const fc = a.beacon && FLASH[a.kind]; if (fc && ph && nf < this.flashMesh.instanceMatrix.count) { const c = fc[ph - 1]; this.flashMesh.setMatrixAt(nf, m); this.flashMesh.setColorAt(nf++, C.setRGB(c[0], c[1], c[2])); }
      const t = a.tr; if (t && !this.hides(t)) { this.e.set(-t.pitch, t.yaw, -t.roll, 'YXZ'); q.setFromEuler(this.e); P.set(t.x, t.y, t.z); m.compose(P, q, S); F.draw(t, m, fl, wh, 0, id, a.sp * 0.4, a.sr * 0.8, 0, a.doorO); }
    }
    // park etmiş araçlar: lambaları sönük, içi boş; alarmı çalan dörtlülerini yakar
    for (const p of this.extras) F.draw(p, p.mt, FL.off, p.id * 6, 0, -p.id - 0.0001, 0, 0, 0, 0);
    for (const p of this.parkedL) F.draw(p, p.mt, FL.off + (p.alarm > 0 && blinkOn ? FL.left + FL.right : 0), p.id * 6, p.m.kind === 5 ? 0.35 : (p.id - 0.5) * 0.3, -p.id - 0.0001, p.jolt * Math.sin(this.t * 17) * 0.02, p.jolt * Math.sin(this.t * 13 + 1) * 0.03, 0, p.m.kind === 5 ? 1 : 0);
    F.end();
    this.beamMesh.count = nl; this.beamMat.opacity = night * 0.3; this.beamMesh.visible = night > 0.05; this.beamMesh.instanceMatrix.needsUpdate = true;
    this.flashMesh.count = nf; this.flashMesh.instanceMatrix.needsUpdate = true; if (this.flashMesh.instanceColor) this.flashMesh.instanceColor.needsUpdate = true; this.flashMat.opacity = 0.1 + 0.5 * night;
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
      a, kid, vx: 0, vz: 0, lead: null, idx: 0, slot: 0, back: 0, lag: 0, fx: 0, fz: 1, obs: [], obT: Math.random() * 0.6, glT: Math.random() * 3, spk: -1, sayT: 2 + Math.random() * 4, job: '', walkJob: '', umb: Math.random(), umbT: Math.random() * 5, ck: false, cn: -1, cw: 0, own: false, cT: 0, gT: Math.random() * 0.3, avT: 0, avS: 1, wallG: 99, wallL: -1, wallT: 0 });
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
    const sp = Math.max(0.1, car.speed), [cfx, cfz] = car.fwd, sg = side >= 0 ? 1 : -1;
    let fx = car.vx / sp + -cfz * sg * 0.55, fz = car.vz / sp + cfx * sg * 0.55; const l = Math.hypot(fx, fz) || 1; fx /= l; fz /= l; this.tumble(p, fx, fz, sp);
    this.onPedHit?.(sp, this.pitch(p));
    if (this.crashCd <= 0) { this.crashCd = 2; this.gawk(p.x, p.z, 24, 5); }
  }
  /** (fx, fz) yönünde yere savrulma */
  private tumble(p: Ped, fx: number, fz: number, sp: number) {
    const a = p.a, F = this.folk!;
    if (p.ref && p.ref.plan && p.ref.plan.ped === p) this.dropPlan(p.ref);
    if (p.lead) { p.lead = null; p.idx = 0; } p.fdx = fx; p.fdz = fz; p.fv = Math.min(9, 1.5 + sp * 0.6); p.fa = 0; p.st = 1; p.stT = 2 + Math.min(3, sp * 0.13) + Math.random() * 1.2; p.run = 0; p.ref = null; p.stop = null; p.arm = 0; p.vx = p.vz = 0; a.hold = 0; p.walkJob = ''; F.gesture(a, null); a.v = 0;
    F.play(a, 'rise', 0.22, 0, 0, true, 0); a.act.rate = 0; a.act.t = a.act.c!.dur * (0.3 + Math.random() * 0.15); // yarı bükülü gövde: yerde kıvrılmış yatar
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
  /** kaldırım binayla darlıyorsa yaya yola doğru sokulur (duvarın içinden yürümez): saniyede dört kez üç adım ilerisine bakar */
  private inside(p: Ped, lat: number, dt: number, d: number): number {
    if (!this.wallRay || p.way.hw || d > 170) return lat; const m = Math.abs(lat), sg = lat < 0 ? -1 : 1;
    if ((p.wallT -= dt) <= 0) {
      p.wallT = 0.22 + Math.random() * 0.08; let D = Infinity;
      for (const q of [0, 1.2, 2.4]) { const c = this.pose(p.way, clamp(p.s - p.back + q, 0.05, p.way.len), p.dir, 0); D = Math.min(D, this.wallRay(c.x, c.z, c.x - c.dz * sg * (m + 0.45), c.z + c.dx * sg * (m + 0.45), c.y)); }
      p.wallG = D < 1e8 ? Math.max(0.5, D - 0.4) : 99;
    }
    const L = p.wallL < 0 ? p.wallG : p.wallL; p.wallL = p.wallG < Math.min(L, m) ? Math.max(p.wallG, p.wallL < 0 ? 0 : Math.min(L, m) - 1.4 * dt) : L < m ? Math.min(p.wallG, L + 0.8 * dt) : 99;
    return m > p.wallL ? sg * p.wallL : lat;
  }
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
    const ps = this.pose(p.way, Math.max(0.05, p.s - p.back), p.dir, this.inside(p, p.side + p.slot, dt, d)); let tx = ps.dx, tz = ps.dz, rx = ps.x, rz = ps.z;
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
    if (sp > 0.22) { let dy = Math.atan2(p.vx, p.vz) - p.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); const r = (p.run > 0.3 ? 9 : 4.5) * dt; p.yaw += clamp(dy * Math.min(1, dt * 8), -r, r); a.v = sp; } else { this.stand(p, p.fx, p.fz, dt); p.x -= p.vx * dt; p.z -= p.vz * dt; }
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
    for (let g = 0; this.peds.length < this.nPed && alive < lim && g < 40 && this.t >= this.pedAt; g++) { const p = this.spawnPed(null, px, pz, this.t < 12 ? 12 : this.filled ? 80 : 32); if (!p) { this.pedAt = this.t + 0.25; break; } this.peds.push(p); alive++; group(p); }
    for (const p of this.peds) if (p.alive && !p.fixed && Math.hypot(p.x - px, p.z - pz) > 215) { p.alive = false; alive--; if (p.ref && p.ref.plan && p.ref.plan.ped === p) this.dropPlan(p.ref); }
    for (const p of this.peds) if (!p.alive && !p.fixed && alive < lim && this.t >= this.pedAt) { const r = this.spawnPed(p, px, pz, this.filled ? 80 : 32); if (r) { alive++; group(r); } else this.pedAt = this.t + 0.25; }
    if (!this.filled && alive >= want - 2) this.filled = true;
    this.near2 = this.peds.filter((p) => p.alive && Math.abs(p.x - px) < 95 && Math.abs(p.z - pz) < 95);
    for (const p of this.peds) {
      if (!p.alive) continue; const a = p.a;
      const dx = p.x - px, dz = p.z - pz, d = Math.hypot(dx, dz), same = Math.abs(p.y - car.y) < LEVEL; p.run = Math.max(0, p.run - dt * (p.cu < 1 ? 0.5 : 1.2)); if (p.gk > 0) p.gk -= dt;
      if (p.lead && (!p.lead.alive || p.lead.lead)) { p.lead = null; p.idx = 0; p.slot = 0; p.back = 0; } // öncüsü gittiyse kendi yoluna gider
      // arabanın gövdesine değiyor mu? (arabanın kendi eksenlerinde: ileri, sağ)
      let clz = 0, clx = 0, touch = false;
      if (d < 4.6 && same && p.st !== 1 && p.st !== 2) { clz = dx * cfx + dz * cfz; clx = dx * crx + dz * crz; touch = Math.abs(clz) < 2.5 && Math.abs(clx) < 1.18; }
      if (touch && sp > 1.5) { this.fell(p, car, clx); touch = false; }
      if ((p.st === 0 || p.st === 8) && same && d < 30 && sp > 1.5) {
        // araba üstüne geliyorsa yolundan çekil: koşma hızıyla sınırlı, dalgın yayalar geç fark eder (yetişemezse çarpılır)
        const ux = car.vx / sp, uz = car.vz / sp, along = dx * ux + dz * uz, lat = -dx * uz + dz * ux;
        if (along > -1.5 && along < (3 + sp * 1.25) * p.alert * (p.walkJob === 'text' ? 0.7 : 1) && Math.abs(lat) < 2.4) { if (p.st === 8) this.toWalk(p); const sg = lat >= 0 ? 1 : -1, need = 3.1 - Math.abs(lat), r = this.pose(p.way, p.s, p.dir, p.side); let rx = r.x, rz = r.z; if (p.cu < 1) { rx = p.cx0 + (r.x - p.cx0) * p.cu; rz = p.cz0 + (r.z - p.cz0) * p.cu; } if (p.hold < 1.2) { p.tx = p.x - rx - uz * sg * need; p.tz = p.z - rz + ux * sg * need; } p.hold = 1.6; p.run = 1; this.see(p, px, pz, 1.3); p.glT = 1; }
        // hızla dibinden geçen arabadan irkilir, arkasından bağırır
        else if (Math.abs(lat) < 2.9 && Math.abs(along) < 3 && sp > 15 && p.gk <= 0 && p.cu >= 1) { p.gk = 9; p.st = 4; p.stT = 1.6 + Math.random(); p.lx = px + car.vx * 0.6; p.lz = pz + car.vz * 0.6; p.arm = Math.random() < 0.6 ? 3 : 0; p.vx += (dx / d) * 2.2; p.vz += (dz / d) * 2.2; if (p.arm) F.play(a, 'angry', 0.25, 0, 0, false, 1 + Math.random() * 12); if (this.shoutCd <= 0) { this.shoutCd = 1.8; this.onSound?.('shout', p.x, p.z, this.pitch(p)); } }
      }
      // yağmur: kimi şemsiye açar, kimi adımını sıklaştırır
      if (this.rain > 0.12 && p.umb < 0.62 && !p.kid && !(a.hold & HOLD.umbrella) && p.st !== 1 && p.st !== 2) { p.umbT -= dt; if (p.umbT <= 0) { p.umbT = Math.random() * 6; if (p.walkJob) this.walkJob(p, ''); a.hold |= HOLD.umbrella; a.holdCol = UMBC[Math.floor(p.umb * 97) % UMBC.length]; F.gesture(a, 'umb', MASK.left, 0, 0); if (p.st === 8) this.toWalk(p); } }
      else if (this.rain < 0.05 && a.hold & HOLD.umbrella) { p.umbT -= dt; if (p.umbT <= 0) { p.umbT = Math.random() * 5; a.hold &= ~HOLD.umbrella; F.gesture(a, null); } }
      if (d < 60 && (p.obT -= dt) < 0) { p.obT = 0.5 + Math.random() * 0.3; if (this.obstAt) { this.obsTmp.length = 0; this.obstAt(p.x, p.z, this.obsTmp); p.obs = this.obsTmp.filter((o) => Math.abs(o.x - p.x) < 4.5 && Math.abs(o.z - p.z) < 4.5 && (o.y === undefined || Math.abs(o.y - p.y) < LEVEL)).map((o) => ({ x: o.x, z: o.z, r: Math.min(o.r, 0.9) })); } const q = this.wallPush?.(p.x, p.z, 0.32, p.y); if (q && p.st === 0) { const m = Math.min(0.5, Math.hypot(q[0], q[1])), T = p.lead || p; p.x += q[0] * 0.6; p.z += q[1] * 0.6; if (T.way.code !== 7 && T.cu >= 1 && Math.abs(T.side) > 1) T.side -= Math.sign(T.side) * Math.min(m, Math.abs(T.side) - 0.9); } } else if (d >= 60 && p.obs.length) p.obs = [];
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
  private obsTmp: { x: number; z: number; r: number; y?: number }[] = [];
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
      this.catMesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.95, color: '#bdb6ac' }), 14); this.catMesh.count = 0; this.catMesh.frustumCulled = false; this.catMesh.castShadow = true; this.scene.add(this.catMesh);
    }
    if (Math.hypot(px - this.catAt[0], pz - this.catAt[1]) > 40) {
      this.catAt = [px, pz]; const R = 150, list: number[][] = []; const COL = ['#d98a3d', '#2a2a2a', '#f1ede4', '#8a8a86', '#c9a26b', '#5b4a3a', '#e6c9a0'];
      const h = (a: number, b: number, c: number) => { const v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return v - Math.floor(v); };
      for (const w of this.R.waysNear(px, pz, R)) {
        if (w.code < 4 || w.code > 7 || w.bridge || w.len < 24) continue;
        for (let i = 0, n = Math.max(1, Math.round(w.len / 35)); i < n; i++) { if (h(w.i, i, 3) > 0.16 * Math.min(1, w.len / 35)) continue; const side = h(w.i, i, 5) < 0.5 ? -1 : 1, p = this.pose(w, Math.min(w.len - 6, 12 + i * 35), 1, side * (w.width / 2 + 2.1)), d = Math.hypot(p.x - px, p.z - pz); if (d < R) list.push([p.x, p.z, Math.atan2(p.dx, p.dz) - side * (1.2 + h(w.i, i, 9)), Math.floor(h(w.i, i, 11) * COL.length), d]); }
      }
      list.sort((a, b) => a[4] - b[4]); this.cats = list.slice(0, 14); const c = new THREE.Color();
      this.cats.forEach(([x, z, yaw, ci], k) => { this.q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw); this.P.set(x, this.G.H(x, z), z); this.tmpM.compose(this.P, this.q, this.ONE); this.catMesh!.setMatrixAt(k, this.tmpM); this.catMesh!.setColorAt(k, c.set(COL[ci])); });
      this.catMesh.count = this.cats.length; this.catMesh.instanceMatrix.needsUpdate = true; if (this.catMesh.instanceColor) this.catMesh.instanceColor.needsUpdate = true;
    }
    this.meowT -= 1 / 60; if (this.meowT < 0 && sp < 4 && this.cats.some((q) => Math.hypot(q[0] - px, q[1] - pz) < 9)) { this.meowT = 7 + Math.random() * 8; this.onMeow?.(); }
  }
  // ---------- park etmiş araçlar: sokak kenarında, her seferinde aynı yerde (yol ve sıra numarasından türetilir). Çarpılınca yerinden oynar, alarmı öter ----------
  private parkedL: Parked[] = []; private parkAt = [1e9, 1e9]; private parkMoved = new Map<number, { x: number; z: number; yaw: number; dent: Float32Array }>(); private parkBlock: Parked[] = [];
  private hitParked(p: Parked, jx: number, jz: number, cx: number, cz: number, power: number) {
    const M = p.m.mass; p.vx += jx / M; p.vz += jz / M; const rx = cx - p.x, rz = cz - p.z; p.w = clamp(p.w + ((rz * jx - rx * jz) / (M * (p.m.len * p.m.len + 4 * p.m.hw * p.m.hw))) * 12, -3, 3); p.act = true; p.ob.vx = p.vx; p.ob.vz = p.vz; p.ob.w = p.w; p.jolt = Math.min(1.5, p.jolt + power * 0.2);
    if (power > 1.6 && p.alarm <= 0 && p.m.kind !== 5) { p.alarm = 7; this.onSound?.('alarm', p.x, p.z, 1); }
    if (power > 2) { this.dent(p, p.x, p.z, p.yaw, p.m.len / 2, cx, cz, 0.02 + power * 0.021); if (p.m.kind === 5 && Math.abs(p.roll) < 1) p.roll = Math.sign(p.roll || 1) * 1.35; }
    if (power > 3) { const l = Math.hypot(jx, jz) || 1; this.onCrash?.(cx, p.y + 0.6, cz, jx / l, jz / l, Math.min(1, power / 14), p.col, power > 9 && p.m.kind !== 5); if (this.crashCd <= 0) { this.crashCd = 2.5; this.gawk(cx, cz, 30, 6); } }
  }
  /** park etmiş aracı zemine oturt: yokuş ve yan eğim */
  private parkSit(p: Parked) {
    const s = Math.sin(p.yaw), c = Math.cos(p.yaw), H = this.G, hf = H.H(p.x + s * 1.4, p.z + c * 1.4), hb = H.H(p.x - s * 1.4, p.z - c * 1.4), hr = H.H(p.x - c * 0.8, p.z + s * 0.8), hl = H.H(p.x + c * 0.8, p.z - s * 0.8);
    p.y = Math.max((hf + hb) / 2, (hr + hl) / 2 - 0.05); p.pitch = Math.atan2(hf - hb, 2.8); p.bank = Math.atan2(hr - hl, 1.6);
  }
  private parkMatrix(p: Parked) { this.e.set(-p.pitch, p.yaw, p.roll - p.bank, 'YXZ'); this.q.setFromEuler(this.e); this.P.set(p.x, p.y + (Math.abs(p.roll) > 1 ? 0.22 : 0), p.z); p.mt.compose(this.P, this.q, this.ONE); }
  private updateParked(px: number, pz: number, dt: number) {
    if (Math.hypot(px - this.parkAt[0], pz - this.parkAt[1]) > 50 && !this.parkedL.some((p) => p.act)) {
      this.parkAt = [px, pz]; const R = 230, list: [number, number, number, number, number, number][] = []; // x, z, yaw, model/renk sayısı, uzaklık, anahtar
      const h = (a: number, b: number, c: number) => { const v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return v - Math.floor(v); };
      for (const w of this.R.waysNear(px, pz, R)) {
        if (!w.park) continue; const both = w.park === 2;
        const SLOT = 6.4, n = Math.floor((w.len - 22) / SLOT);
        for (let i = 0; i < n; i++) for (const side of both ? [-1, 1] : [1]) {
          if (h(w.i, i, side) > 0.42) continue;
          const key = w.i * 2048 + i * 2 + (side > 0 ? 1 : 0), mv = this.parkMoved.get(key), ci = h(w.i, i, 7 + side);
          if (mv) { const d = Math.hypot(mv.x - px, mv.z - pz); if (d <= R) list.push([mv.x, mv.z, mv.yaw, ci, d, key]); continue; }
          const s = 11 + (i + 0.5) * SLOT, hw = w.width / 2;
          const p = this.pose(w, s, 1, side * (hw - 1.08)); if (w.hw && this.R.halfAt(w, Math.min(w.hw.length - 2, Math.floor(s / 5))) < hw - 0.2) continue; // daralan yerde park yok
          const d = Math.hypot(p.x - px, p.z - pz); if (d > R) continue;
          if (this.zones.some((q) => Math.abs(q.x - p.x) < q.hl + 4 && Math.abs(q.z - p.z) < q.hl + 4)) continue; // olay yerinin içine park edilmez
          list.push([p.x, p.z, Math.atan2(p.dx, p.dz) + (side < 0 && !w.oneway ? Math.PI : 0), ci, d, key]);
        }
      }
      list.sort((a, b) => a[4] - b[4]); const old = new Map(this.parkedL.map((p) => [p.key, p])); this.parkedL = []; this.parkBlock = [];
      for (const [x, z, yaw, ci, , key] of list.slice(0, this.nPark)) {
        const o = old.get(key), m = o ? o.m : pickParked(ci), hl = m.len / 2, r2 = (ci * 137.31) % 1, mv = this.parkMoved.get(key), col = o ? o.col : new THREE.Color(pickColor(m, (ci * 57.17) % 1));
        const p: Parked = { key, m, lod: o ? o.lod : 0, col, dent: o ? o.dent : mv ? mv.dent : new Float32Array(8), x, z, yaw: mv ? yaw : yaw + (r2 - 0.5) * 0.05, y: 0, pitch: 0, bank: 0, roll: o ? o.roll : m.kind === 5 ? -0.17 : 0, id: r2, mt: new THREE.Matrix4(), jolt: 0, vx: 0, vz: 0, w: 0, act: false, alarm: o ? o.alarm : 0, moved: this.parkMoved.has(key), ob: null as unknown as Obstacle };
        this.parkSit(p); p.ob = { x, y: p.y, z, r: m.hw, vx: 0, vz: 0, hl, hw: m.hw, yaw: p.yaw, mass: m.mass, w: 0, impulse: (jx, jz, cx, cz, power) => this.hitParked(p, jx, jz, cx, cz, power) };
        this.parkMatrix(p); this.parkedL.push(p); if (p.moved) this.parkBlock.push(p);
      }
    }
    // itilen araç: el freni çekili gibi çabuk durur
    for (const p of this.parkedL) {
      if (p.alarm > 0) p.alarm -= dt; if (p.jolt > 0) p.jolt = Math.max(0, p.jolt - dt * 1.2);
      if (!p.act) continue;
      const sp = Math.hypot(p.vx, p.vz), k = sp > 1e-3 ? Math.max(0, sp - 6.5 * dt) / sp : 0; p.vx *= k; p.vz *= k; p.w *= Math.exp(-3 * dt); p.w -= Math.sign(p.w) * Math.min(Math.abs(p.w), 1.2 * dt);
      p.x += p.vx * dt; p.z += p.vz * dt; p.yaw += p.w * dt;
      if (this.wallPush) { const q = this.wallPush(p.x, p.z, 1.1, p.y); if (q) { p.x += q[0]; p.z += q[1]; const l = Math.hypot(q[0], q[1]) || 1, vn = (p.vx * q[0] + p.vz * q[1]) / l; if (vn < 0) { p.vx -= (vn * q[0]) / l; p.vz -= (vn * q[1]) / l; } } }
      this.parkSit(p);
      const o = p.ob; o.x = p.x; o.y = p.y; o.z = p.z; o.yaw = p.yaw; o.vx = p.vx; o.vz = p.vz; o.w = p.w; this.parkMatrix(p);
      if (sp < 0.05 && Math.abs(p.w) < 0.05) { p.act = false; p.vx = p.vz = p.w = 0; o.vx = o.vz = 0; o.w = 0; this.parkMoved.set(p.key, { x: p.x, z: p.z, yaw: p.yaw, dent: p.dent }); if (!p.moved) { p.moved = true; this.parkBlock.push(p); } if (this.parkMoved.size > 300) this.parkMoved.delete(this.parkMoved.keys().next().value as number); }
    }
    for (const p of this.parkedL) if (Math.abs(p.x - px) < 14 && Math.abs(p.z - pz) < 14) this.obstacles.push(p.ob);
  }
}
