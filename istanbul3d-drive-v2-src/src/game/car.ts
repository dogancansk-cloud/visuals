// Oyuncu arabası: ağır ama kolay sürüş (ağırlık aktarımı, yaylanan gövde, kayınca kendini toplama), zemine/köprüye oturma,
// gövde gövdeye çarpışma (kütle, itki, dönme), bölge hasarı ve göçük, görünüm.
import * as THREE from 'three';
import { lightAdd } from '../world/night';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Ground } from '../world/ground';
import type { Roads } from '../world/roads';
import type { Controls } from './input';
import { glowTexture } from '../world/props';
import { sedanBody, wheelGeom, lampGeomSide, paintMaterial, wheelMaterial, glassMaterial, plateTexture, plateSpot, CAR, GLASS as GLASSC, MIRROR } from './carmodel';
import { sedanInterior, steeringWheel, driverGeom, Dash, COCKPIT } from './interior';

// ---------- görünüm (oyuncu ve trafik aynı modeli kullanır) ----------
function box(w: number, h: number, l: number, x: number, y: number, z: number, c: THREE.Color) {
  const g = new THREE.BoxGeometry(w, h, l).translate(x, y, z).toNonIndexed(); const n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
}
function paint(g: THREE.BufferGeometry, c: THREE.Color) {
  if (g.index) g = g.toNonIndexed();
  const n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.clearGroups(); return g;
}
/** yan profilden (z, y noktaları) yuvarlatılmış kenarlı gövde; genişlik x boyunca */
function profile(build: (s: THREE.Shape) => void, width: number, bevel: number, c: THREE.Color, y = 0) {
  const sh = new THREE.Shape(); build(sh);
  const g = new THREE.ExtrudeGeometry(sh, { depth: width - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 10 });
  g.translate(0, y, -(width - 2 * bevel) / 2).rotateY(-Math.PI / 2);
  return paint(g, c);
}
/** sedan gövdesi (tekerleksiz), boyut ~1.82 × 4.4 m, burun +z. Tekerlek yuvaları gövdeden oyulmuştur. */
export function carBodyGeometry(paintHex: string, taxi = false, kind: 'car' | 'bus' | 'van' = 'car') {
  const P = new THREE.Color(paintHex), dark = new THREE.Color('#1c1f24'), glass = new THREE.Color('#25303b'), chrome = new THREE.Color('#b9bec4'), black = new THREE.Color('#111');
  const parts: THREE.BufferGeometry[] = [];
  if (kind === 'bus') {
    parts.push(box(2.5, 2.6, 11, 0, 1.75, 0, P), box(2.52, 0.9, 10.2, 0, 2.3, 0.2, glass), box(2.4, 0.3, 11, 0, 0.45, 0, dark), box(2.3, 1.1, 0.05, 0, 2.2, 5.51, glass));
    return mergeGeometries(parts)!;
  }
  if (kind === 'van') {
    parts.push(box(1.95, 1.5, 4.9, 0, 1.2, 0, P), box(1.9, 0.75, 1.5, 0, 2.3, 1.2, glass), box(1.92, 0.75, 3.2, 0, 2.3, -1.15, P), box(1.95, 0.3, 4.9, 0, 0.45, 0, dark));
    return mergeGeometries(parts)!;
  }
  const AR = 0.43, WZ = 1.35, BOT = 0.3;
  // alt gövde: tampondan tampona, iki tekerlek yuvası
  parts.push(profile((s) => {
    s.moveTo(-2.12, BOT); s.lineTo(-WZ - AR, BOT); s.absarc(-WZ, BOT, AR, Math.PI, 0, true);
    s.lineTo(WZ - AR, BOT); s.absarc(WZ, BOT, AR, Math.PI, 0, true); s.lineTo(2.1, BOT);
    s.quadraticCurveTo(2.2, 0.36, 2.18, 0.58); s.quadraticCurveTo(2.16, 0.78, 1.95, 0.84);
    s.lineTo(1.05, 0.95); s.lineTo(-1.3, 0.97); s.lineTo(-1.95, 0.94);
    s.quadraticCurveTo(-2.16, 0.9, -2.17, 0.7); s.lineTo(-2.17, 0.42); s.closePath();
  }, 1.82, 0.07, P));
  // kabin camları
  parts.push(profile((s) => {
    s.moveTo(-1.34, 0.92); s.lineTo(1.0, 0.92); s.quadraticCurveTo(0.62, 1.22, 0.3, 1.39);
    s.lineTo(-0.92, 1.41); s.quadraticCurveTo(-1.2, 1.2, -1.34, 0.92);
  }, 1.56, 0.06, glass));
  // tavan ve orta direk
  parts.push(profile((s) => { s.moveTo(-0.92, 1.38); s.lineTo(0.3, 1.36); s.lineTo(0.24, 1.44); s.lineTo(-0.86, 1.46); s.closePath(); }, 1.5, 0.05, P));
  parts.push(box(1.6, 0.46, 0.1, 0, 1.16, -0.3, P));
  // tamponlar, ızgara, etek, plakalar
  parts.push(box(1.88, 0.16, 0.14, 0, 0.36, 2.18, dark), box(1.88, 0.16, 0.14, 0, 0.38, -2.19, dark));
  parts.push(box(0.9, 0.12, 0.05, 0, 0.58, 2.235, black), box(0.52, 0.12, 0.03, 0, 0.44, 2.23, chrome), box(0.52, 0.12, 0.03, 0, 0.56, -2.255, chrome));
  parts.push(box(1.86, 0.08, 1.7, 0, BOT + 0.04, 0, dark));
  // aynalar
  for (const x of [-0.99, 0.99]) parts.push(box(0.16, 0.1, 0.2, x, 1.02, 0.82, P), box(0.04, 0.08, 0.16, x * 1.06, 1.02, 0.84, glass));
  // kapı çizgileri (koyu ince bant)
  for (const x of [-0.92, 0.92]) parts.push(box(0.01, 0.55, 0.02, x, 0.66, 0.15, dark), box(0.01, 0.5, 0.02, x, 0.68, -1.0, dark));
  if (taxi) parts.push(box(0.75, 0.22, 0.3, 0, 1.58, -0.3, new THREE.Color('#f7f3e8')));
  return mergeGeometries(parts.map((g) => { if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; }))!;
}
export function wheelGeometry() {
  const tire = paint(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 14).rotateZ(Math.PI / 2), new THREE.Color('#141414'));
  const rim = paint(new THREE.CylinderGeometry(0.2, 0.2, 0.26, 10).rotateZ(Math.PI / 2), new THREE.Color('#a9aeb4'));
  return mergeGeometries([tire, rim])!;
}
// ---------- çarpışma: bina duvarları ızgarada ----------
export class Walls {
  private grid = new Map<number, number[]>(); private segs: Float32Array[] = [];
  readonly C = 16;
  rebuild(list: Iterable<Float32Array>) {
    this.grid.clear(); this.segs = [...list];
    this.segs.forEach((s, si) => {
      for (let i = 0; i < s.length; i += 4) {
        const x0 = Math.min(s[i], s[i + 2]), x1 = Math.max(s[i], s[i + 2]), z0 = Math.min(s[i + 1], s[i + 3]), z1 = Math.max(s[i + 1], s[i + 3]);
        for (let a = Math.floor(x0 / this.C); a <= Math.floor(x1 / this.C); a++) for (let b = Math.floor(z0 / this.C); b <= Math.floor(z1 / this.C); b++) {
          const k = a * 100003 + b; let l = this.grid.get(k); if (!l) this.grid.set(k, (l = [])); l.push(si, i);
        }
      }
    });
  }
  /** daire (x,z,r) ile çakışan duvarlardan itme vektörü; yoksa null */
  push(x: number, z: number, r: number): [number, number, number] | null {
    let px = 0, pz = 0, depth = 0; const seen = new Set<number>();
    for (let a = Math.floor((x - r) / this.C); a <= Math.floor((x + r) / this.C); a++) for (let b = Math.floor((z - r) / this.C); b <= Math.floor((z + r) / this.C); b++) {
      const l = this.grid.get(a * 100003 + b); if (!l) continue;
      for (let q = 0; q < l.length; q += 2) {
        const key = l[q] * 1e7 + l[q + 1]; if (seen.has(key)) continue; seen.add(key);
        const s = this.segs[l[q]], i = l[q + 1];
        const ax = s[i], az = s[i + 1], bx = s[i + 2] - ax, bz = s[i + 3] - az, L2 = bx * bx + bz * bz || 1e-6;
        const t = Math.max(0, Math.min(1, ((x - ax) * bx + (z - az) * bz) / L2)); const dx = x - (ax + bx * t), dz = z - (az + bz * t), d = Math.hypot(dx, dz);
        if (d < r && d > 1e-4) { const p = r - d; px += (dx / d) * p; pz += (dz / d) * p; depth = Math.max(depth, p); }
      }
    }
    return depth > 0 ? [px, pz, depth] : null;
  }
}

export interface Obstacle {
  x: number; z: number; r: number; vx: number; vz: number; hit?: (power: number) => void;
  /** dikdörtgen gövde (verilirse daire yerine kullanılır): yarı boy, yarı en, yön */
  hl?: number; hw?: number; yaw?: number;
  /** kütle (kg); verilmezse yerinden oynamaz sayılır */
  mass?: number;
  /** dönüş hızı (yön açısının türevi, rad/sn) */
  w?: number;
  /** çarpışma itkisi: J (kg·m/sn, dünya eksenleri), temas noktası, kapanma hızı (m/sn) */
  impulse?: (jx: number, jz: number, cx: number, cz: number, power: number) => void;
}
/** yol kenarı nesnesi: solid = sağlam (direk, ağaç, durak: araba çarpıp durur), değilse devrilir (çöp kutusu, levha, bank, saksı).
 *  breakAt: sağlam nesne bu hızın (m/sn) üstünde çarpılırsa devrilir (lamba direği) */
export interface PropHit { x: number; z: number; r: number; solid: boolean; slow: number; dmg: number; hit?: (dx: number, dz: number, speed: number) => void; breakAt?: number }
/** çarpma bilgisi (ses, kıvılcım, parça, kamera için): temas noktası, itme yönü, hız değişimi (m/sn), tür */
export interface HitInfo { x: number; y: number; z: number; nx: number; nz: number; dv: number; kind: 'wall' | 'car' | 'prop' | 'land' | 'soft'; glass: boolean }

// ---------- dikdörtgen çarpışması ----------
const HIT = { nx: 0, nz: 0, d: 0, cx: 0, cz: 0 };
/** iki yönlü dikdörtgen (A ve B) çakışıyor mu? Çakışıyorsa en kısa ayırma yönü (B'den A'ya), derinlik ve temas noktası HIT'e yazılır */
export function obbHit(ax: number, az: number, ayaw: number, ahl: number, ahw: number, bx: number, bz: number, byaw: number, bhl: number, bhw: number): typeof HIT | null {
  const afx = Math.sin(ayaw), afz = Math.cos(ayaw), bfx = Math.sin(byaw), bfz = Math.cos(byaw);
  const dx = ax - bx, dz = az - bz; let best = 1e9, nx = 0, nz = 0;
  for (let i = 0; i < 4; i++) {
    // eksenler: A ileri, A yan, B ileri, B yan
    const ux = i === 0 ? afx : i === 1 ? -afz : i === 2 ? bfx : -bfz, uz = i === 0 ? afz : i === 1 ? afx : i === 2 ? bfz : bfx;
    const ra = ahl * Math.abs(afx * ux + afz * uz) + ahw * Math.abs(-afz * ux + afx * uz), rb = bhl * Math.abs(bfx * ux + bfz * uz) + bhw * Math.abs(-bfz * ux + bfx * uz);
    const dist = dx * ux + dz * uz, pen = ra + rb - Math.abs(dist); if (pen <= 0) return null;
    if (pen < best) { best = pen; const s = dist >= 0 ? 1 : -1; nx = ux * s; nz = uz * s; }
  }
  // temas: birbirinin içine giren köşelerin ortalaması
  let cx = 0, cz = 0, n = 0;
  for (let i = 0; i < 4; i++) {
    const sl = i < 2 ? 1 : -1, sw = i % 2 ? 1 : -1;
    let px = ax + afx * ahl * sl - afz * ahw * sw, pz = az + afz * ahl * sl + afx * ahw * sw, u = (px - bx) * bfx + (pz - bz) * bfz, v = (px - bx) * -bfz + (pz - bz) * bfx;
    if (Math.abs(u) <= bhl + 0.02 && Math.abs(v) <= bhw + 0.02) { cx += px; cz += pz; n++; }
    px = bx + bfx * bhl * sl - bfz * bhw * sw; pz = bz + bfz * bhl * sl + bfx * bhw * sw; u = (px - ax) * afx + (pz - az) * afz; v = (px - ax) * -afz + (pz - az) * afx;
    if (Math.abs(u) <= ahl + 0.02 && Math.abs(v) <= ahw + 0.02) { cx += px; cz += pz; n++; }
  }
  if (n) { cx /= n; cz /= n; }
  else { const sf = afx * nx + afz * nz > 0 ? -1 : 1, sr = -afz * nx + afx * nz > 0 ? -1 : 1; cx = ax + afx * ahl * sf - afz * ahw * sr; cz = az + afz * ahl * sf + afx * ahw * sr; } // A'nın B'ye en yakın köşesi
  HIT.nx = nx; HIT.nz = nz; HIT.d = best; HIT.cx = cx; HIT.cz = cz; return HIT;
}

// ---------- fizik: gerçek ölçülere yakın, önden çekişli modern sedan ----------
// Araba artık "ray üstünde" dönmez: ön ve arka lastiklerin yana kayma açısından doğan kuvvetler hesaplanır.
// Lastik belli bir açıya kadar tutar, ötesinde kaymaya başlar; gaz ve fren aynı lastiğin tutuşunu paylaşır (frenle viraja girince araba dışa açılır),
// ağırlık frende öne, gazda arkaya biner. Motorun devre göre gücü, 6 ileri vitesi ve vites geçişleri vardır.
const G9 = 9.81;
/** kütle (kg), dönme ataleti, ağırlık merkezinin ön/arka dingile uzaklığı ve yüksekliği (m), hava direnci alanı, yuvarlanma direnci */
const VEH = { mass: 1400, iz: 2500, a: 1.12, b: 1.6, h: 0.54, cda: 0.66, crr: 0.013 }, WB = VEH.a + VEH.b;
/** vites oranları (1-6), diferansiyel, aktarma verimi, tekerlek yarıçapı */
const RATIO = [0, 3.55, 2.05, 1.36, 1.0, 0.8, 0.66], FINAL = 3.9, EFF = 0.9, RW = 0.33;
/** motor torku (devir → Nm): 1,5 litre turbo benzinli, ~160 beygir */
const TORQUE = [[800, 120], [1500, 215], [2000, 238], [4500, 238], [5500, 212], [6500, 165], [6900, 50]];
const torque = (rpm: number) => { if (rpm <= TORQUE[0][0]) return TORQUE[0][1]; for (let i = 1; i < TORQUE.length; i++) if (rpm <= TORQUE[i][0]) { const t = (rpm - TORQUE[i - 1][0]) / (TORQUE[i][0] - TORQUE[i - 1][0]); return TORQUE[i - 1][1] + (TORQUE[i][1] - TORQUE[i - 1][1]) * t; } return 0; };
/** lastik: kayma açısına (radyan) göre yan kuvvet oranı. ~7° civarında en çok tutar, ötesinde kayar ve tutuş %15 düşer */
const tyre = (al: number) => Math.sin(1.35 * Math.atan(18 * al));
/** kuru asfaltta lastik tutuşu (yer çekimi katı) */
const MU = 1.0;
/** yanal tutuş, boyuna (fren) tutuşa göre biraz düşüktür (gövde yatar, yük dış lastiğe biner) */
const LATK = 0.93;
/** oyuncu arabasının çarpışma dikdörtgeni, kütlesi ve dönme ataleti */
export const BODY = { hl: 2.2, hw: 0.88, mass: 1400, inertia: 2700 };
export class Car {
  x = 0; z = 0; y = 0; vy = 0; yaw = 0; vx = 0; vz = 0; yawRate = 0; steer = 0;
  rpm = 900; gear = 1; slip = 0; pitch = 0; roll = 0; airborne = false;
  vmax = 50; damage = 0; lastHit = 0; inWater = 0;
  /** hasar %100'e ulaşınca araba yürümez (ana döngü onarıp yola koyar) */
  broken = false;
  /** ıslak zemin (0-1): tutuş ve fren azalır */
  wet = 0;
  /** bölge hasarı (0-1): ön, arka, sol, sağ. Yan hasar direksiyonu o yana çeker; ön hasar motoru yorar */
  zone = [0, 0, 0, 0];
  /** kırık parçalar: farlar [sol, sağ], stoplar [sol, sağ], aynalar [sol, sağ] */
  lampOut = [false, false, false, false]; mirrorOut = [false, false];
  /** duvara sürtünme (0-1) ve yeri: kıvılcım ve ses için */
  scrape = 0; scrapeX = 0; scrapeZ = 0;
  /** kalkışta patinaj (0-1) */
  spinW = 0;
  /** çizim için ara değerlenmiş duruş (fizik 120 Hz, ekran farklı hızda: takılma olmasın) */
  rx = 0; rz = 0; ry = 0; ryaw = 0; rpitch = 0; rroll = 0;
  private pv = { x: 0, z: 0, y: 0, yaw: 0, pitch: 0, roll: 0 };
  private thr = 0; private brk = 0; private gripK = 6.6; private stopT = 0; private brakedIn = false; private slide = 0;
  /** çarpışmadan gelen dönme (rad/sn, söner) ve çarpışma sonrası lastiklerin kısa süre tutmaması */
  spinV = 0; private loose = 0; private shiftT = 0; private shiftLock = 0; private escOff = 0; private clock = 1;
  /** sürüş hissi: boyuna ivme (yumuşatılmış), yol dışı oranı (0-1), gövdenin süspansiyon üstünde dalması/yatması/çökmesi, sarsıntı */
  aLong = 0; offroad = 0; private offT = 0; private bodyP = 0; private bodyR = 0; private bodyPv = 0; private bodyRv = 0; private bodyY = 0; private bodyYv = 0; private rumble = 0;
  private shell = new THREE.Group();
  safe = { x: 0, z: 0, yaw: 0 }; private safeT = 0;
  readonly obj = new THREE.Group(); private body: THREE.Mesh; private wheels: THREE.Mesh[] = []; private spin = 0;
  private lampMat: THREE.MeshStandardMaterial[] = []; readonly headMat: THREE.MeshStandardMaterial;
  /** göçebilen yüzeyler: gövde ve camlar (ilk hâlleriyle) */
  private skins: { mesh: THREE.Mesh; pos: Float32Array; col: Float32Array }[] = []; private dented = false;
  /** iç mekân: direksiyon simidi, sürücü (sürücü kamerasında gizlenir), göstergeler */
  private rim: THREE.Mesh; private driver: THREE.Mesh; readonly dash = new Dash(); inside = false;
  readonly headlight: THREE.SpotLight | null; private pool: THREE.Mesh; private poolMat: THREE.MeshBasicMaterial;
  onHit: ((power: number, info?: HitInfo) => void) | null = null; onSplash: (() => void) | null = null;
  /** parça koptu: 'mirror' | 'lamp' (dünya konumu ve savrulma yönü) */
  onPart: ((what: 'mirror' | 'lamp', x: number, y: number, z: number, dx: number, dz: number) => void) | null = null;
  constructor(private G: Ground, private R: Roads, private walls: Walls, withLight: boolean) {
    // görünüm: carmodel.ts (yuvarlak hatlı gövde, parlak boya, jantlı tekerlek)
    this.body = new THREE.Mesh(sedanBody('#153a78', 1, false, 'body'), paintMaterial(true)); this.body.castShadow = this.body.receiveShadow = true; this.obj.add(this.shell); this.shell.add(this.body);
    const glass = new THREE.Mesh(sedanBody('#153a78', 1, false, 'glass'), glassMaterial()); glass.renderOrder = 6; this.shell.add(glass);
    for (const mesh of [this.body, glass]) this.skins.push({ mesh, pos: new Float32Array(mesh.geometry.attributes.position.array as Float32Array), col: new Float32Array(mesh.geometry.attributes.color.array as Float32Array) });
    const wgL = wheelGeom(1, 1), wgR = wheelGeom(1, -1), wm = wheelMaterial();
    for (const [x, z] of [[-CAR.wheelX, CAR.wheelZ], [CAR.wheelX, CAR.wheelZ], [-CAR.wheelX, -CAR.wheelZ], [CAR.wheelX, -CAR.wheelZ]]) { const w = new THREE.Mesh(x > 0 ? wgL : wgR, wm); w.position.set(x, CAR.wheelR, z); w.castShadow = w.receiveShadow = true; this.obj.add(w); this.wheels.push(w); }
    { const im = wheelMaterial() as THREE.MeshStandardMaterial; im.envMapIntensity = 0.55; const add = (g: THREE.BufferGeometry) => { const m = new THREE.Mesh(g, im); m.receiveShadow = true; this.shell.add(m); return m; };
      add(sedanInterior(false)); this.driver = add(driverGeom()); this.rim = add(steeringWheel()); this.rim.position.set(COCKPIT.wx, COCKPIT.wy, COCKPIT.wz); this.shell.add(this.dash.group); }
    // farlar ve stoplar ayrı ayrı (çarpınca teker teker söner): [ön sol, ön sağ, arka sol, arka sağ]
    for (let i = 0; i < 4; i++) { const m = new THREE.MeshStandardMaterial({ color: i < 2 ? '#c9d2da' : '#4a0806', metalness: i < 2 ? 0.9 : 0.3, roughness: 0.12, emissive: i < 2 ? '#fff4dc' : '#ff1a0c', emissiveIntensity: 0 }); this.lampMat.push(m); this.shell.add(new THREE.Mesh(lampGeomSide(i < 2, i % 2 ? -1 : 1), m)); }
    { const pm = new THREE.MeshStandardMaterial({ map: plateTexture(), roughness: 0.45, metalness: 0 }); // plakalar
      for (const front of [true, false]) { const q = plateSpot(front), g = new THREE.PlaneGeometry(q.hw * 2, q.y1 - q.y0); if (!front) g.rotateY(Math.PI); this.shell.add(new THREE.Mesh(g.translate(0, (q.y0 + q.y1) / 2, q.z), pm)); } }
    this.headMat = this.lampMat[0];
    if (withLight) {
      const L = new THREE.SpotLight(0xfff0d0, 0, 70, 0.55, 0.5, 1.2); L.position.set(0, 0.9, 2.0); L.target.position.set(0, 0, 20); this.obj.add(L, L.target); this.headlight = L;
    } else this.headlight = null;
    // far ışığının yoldaki lekesi (ucuz, her kalitede)
    this.poolMat = lightAdd(new THREE.MeshBasicMaterial({ map: glowTexture(false), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -12 }));
    this.pool = new THREE.Mesh(new THREE.PlaneGeometry(9, 20).rotateX(-Math.PI / 2).translate(0, 0, 13), this.poolMat); this.pool.renderOrder = 4; this.pool.frustumCulled = false;
  }
  /** far lekesi sahneye eklenir (araba nesnesinin eğiminden bağımsız, zemine yakın) */
  get groundFx() { return this.pool; }
  /** gövdeye bağlı noktayı (süspansiyon hareketiyle) dünya konumuna çevirir */
  shellToWorld(v: THREE.Vector3) { return this.shell.localToWorld(v); }
  get speed() { return Math.hypot(this.vx, this.vz); }
  get fwd(): [number, number] { return [Math.sin(this.yaw), Math.cos(this.yaw)]; }
  get vLong() { const [fx, fz] = this.fwd; return this.vx * fx + this.vz * fz; }
  /** yRef: köprü üstüne koymak için güverte yüksekliği (verilmezse zemine konur) */
  place(x: number, z: number, yaw: number, yRef?: number) {
    this.x = x; this.z = z; this.yaw = yaw; this.vx = this.vz = this.vy = 0; this.yawRate = 0; this.spinV = 0; this.loose = 0; this.y = this.groundY(x, z, yRef ?? this.G.H(x, z) + 2); this.inWater = 0; this.airborne = false;
    this.safe = { x, z, yaw }; this.pv = { x, z, y: this.y, yaw, pitch: this.pitch, roll: this.roll }; this.interp(1);
  }
  /** araba taşınırken (vapur): fizik çalışmaz, duruş dışarıdan verilir; v gösterge ve tekerlek dönüşü içindir */
  pose(x: number, y: number, z: number, yaw: number, v = 0, dt = 0) {
    this.x = x; this.y = y; this.z = z; this.yaw = yaw; this.vx = Math.sin(yaw) * v; this.vz = Math.cos(yaw) * v; this.vy = 0; this.yawRate = 0; this.spinV = 0; this.pitch = this.roll = 0; this.slip = 0; this.rpm = 900 + v * 90; this.gear = 1; this.airborne = false; this.inWater = 0; this.offroad = 0; this.aLong = 0; this.steer = 0; this.scrape = 0; this.spinW = 0;
    this.spin += (v * dt) / CAR.wheelR; const p = this.pv; p.x = x; p.y = y; p.z = z; p.yaw = yaw; p.pitch = 0; p.roll = 0; this.interp(1);
  }
  /** son iki fizik adımı arasında a (0-1) oranında ara duruş */
  interp(a: number) {
    const p = this.pv; this.rx = p.x + (this.x - p.x) * a; this.rz = p.z + (this.z - p.z) * a; this.ry = p.y + (this.y - p.y) * a;
    let d = this.yaw - p.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.ryaw = p.yaw + d * a;
    this.rpitch = p.pitch + (this.pitch - p.pitch) * a; this.rroll = p.roll + (this.roll - p.roll) * a;
  }
  get rfwd(): [number, number] { return [Math.sin(this.ryaw), Math.cos(this.ryaw)]; }
  /** en yakın yola koy (sıkışınca) */
  resetToRoad() {
    const n = this.R.nearest(this.safe.x, this.safe.z, 80, (w) => w.code <= 7);
    // köprüden düşüldüyse güverteye konur (eskiden köprünün altına, denizin dibine konuyor ve "denize düştün" sonsuza dek yineleniyordu)
    if (n) { const yaw = Math.atan2(n.dx, n.dz); this.place(n.px, n.pz, this.vLong < 0 ? yaw + Math.PI : yaw, n.w.ys ? n.y + 0.5 : undefined); } else this.place(this.safe.x, this.safe.z, this.safe.yaw);
  }
  /** rıhtım üstü (shore.ts): zemin oranın altında kalır, araba taşın üstünde gitmeli */
  extraGround: ((x: number, z: number) => number) | null = null;
  /** tramvay köprüsünün tabliyesi (tramline.ts) */
  tramDeck: ((x: number, z: number, ref: number) => number | null) | null = null;
  groundY(x: number, z: number, ref: number) {
    let g = this.G.H(x, z); if (this.extraGround && g < 4) g = Math.max(g, this.extraGround(x, z)); const d = this.R.deckAt(x, z, ref), t = this.tramDeck?.(x, z, ref) ?? null; if (t !== null && t > g) g = t;
    return d !== null && d > g - 0.5 ? d + 0.05 : g;
  }
  // ---------- hasar: bölge, göçük, kırılan parçalar ----------
  /** tam onarım: hasar sıfırlanır, göçükler düzelir, farlar ve aynalar yerine gelir */
  repair() {
    this.damage = 0; this.zone = [0, 0, 0, 0]; this.lampOut = [false, false, false, false]; this.mirrorOut = [false, false];
    if (this.dented) { for (const k of this.skins) { const g = k.mesh.geometry; (g.attributes.position.array as Float32Array).set(k.pos); (g.attributes.color.array as Float32Array).set(k.col); g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; } this.dented = false; }
  }
  /** gövdeyi çarpma yerinden içe göçert. lx, lz: arabanın kendi eksenlerinde temas (x sola, z ileri); (dx, dz): itme yönü; depth: derinlik (m) */
  private dent(lx: number, lz: number, dx: number, dz: number, depth: number, radius: number) {
    const r2 = radius * radius;
    for (const skin of this.skins) {
    const g = skin.mesh.geometry, pos = g.attributes.position.array as Float32Array, col = g.attributes.color.array as Float32Array, base = skin.pos, bc = skin.col, n = pos.length / 3; let any = false;
    for (let i = 0; i < n; i++) {
      const o = i * 3, ex = base[o] - lx, ez = base[o + 2] - lz, d2 = ex * ex + ez * ez; if (d2 > r2) continue;
      const k = 1 - d2 / r2, f = k * k * depth * (base[o + 1] > 1.15 ? 0.45 : 1); // tavan daha az ezilir
      let px = pos[o] + dx * f, pz = pos[o + 2] + dz * f;
      // toplam ezilme sınırı: gövde tanınmaz hâle gelmesin
      const ox = px - base[o], oz = pz - base[o + 2], ol = Math.hypot(ox, oz); if (ol > 0.3) { px = base[o] + (ox / ol) * 0.3; pz = base[o + 2] + (oz / ol) * 0.3; }
      pos[o] = px; pos[o + 2] = pz; any = true;
      const glass = Math.abs(bc[o] - GLASSC.r) < 0.01 && Math.abs(bc[o + 1] - GLASSC.g) < 0.01 && Math.abs(bc[o + 2] - GLASSC.b) < 0.01;
      if (glass) { if (depth > 0.09 && k > 0.25) { const t = Math.floor(i / 3), h = Math.sin(t * 12.9898) * 43758.5453, s = 0.16 + 0.3 * (h - Math.floor(h)); col[o] = s * 0.9; col[o + 1] = s; col[o + 2] = s * 1.06; } } // kırılan cam: buzlu, çatlak görünüm
      else { const s = 1 - 0.3 * k * Math.min(1, depth / 0.1); col[o] = Math.min(col[o], bc[o] * s); col[o + 1] = Math.min(col[o + 1], bc[o + 1] * s); col[o + 2] = Math.min(col[o + 2], bc[o + 2] * s); } // sürtünen boya matlaşır
    }
    if (any) { g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; this.dented = true; }
    }
  }
  /** ayna kopar: dışa taşan köşeler gövdeye yapışır (görünmez olur) */
  private dropMirror(side: 0 | 1) {
    if (this.mirrorOut[side]) return; this.mirrorOut[side] = true; const sx = side === 0 ? 1 : -1;
    const g = this.body.geometry, pos = g.attributes.position.array as Float32Array, base = this.skins[0].pos, n = pos.length / 3;
    for (let i = 0; i < n; i++) { const o = i * 3; if (base[o] * sx > MIRROR.x && base[o + 1] > MIRROR.y0 && base[o + 1] < MIRROR.y1 && base[o + 2] > MIRROR.z0 && base[o + 2] < MIRROR.z1) { pos[o] = sx * MIRROR.to[0]; pos[o + 1] = MIRROR.to[1]; pos[o + 2] = MIRROR.to[2]; } }
    g.attributes.position.needsUpdate = true; this.dented = true;
    const [fx, fz] = this.fwd; this.onPart?.('mirror', this.x + fx * 0.7 + fz * sx * 0.97, this.y + 1.02, this.z + fz * 0.7 - fx * sx * 0.97, fz * sx, -fx * sx);
  }
  /** çarpma kaydı: bölge hasarı, göçük, kırılan far/ayna, gövde sarsıntısı, bildirim. (nx, nz): arabayı iten yön; dv: hız değişimi (m/sn) */
  private crash(cx: number, cz: number, nx: number, nz: number, dv: number, kind: HitInfo['kind']) {
    const [fx, fz] = this.fwd, rx = cx - this.x, rz = cz - this.z, lz = rx * fx + rz * fz, lx = rx * fz - rz * fx; // lx: sola +
    const nlz = nx * fx + nz * fz, nlx = nx * fz - nz * fx;
    // gövde süspansiyonda sallanır: önden darbede burun dalar, yandan darbede öbür yana yatar
    const j = Math.min(1.6, dv * 0.11); this.bodyPv -= nlz * j; this.bodyRv += nlx * j * 1.3; this.bodyYv -= j * 0.25;
    if (dv < 1.6) return;
    // hangi yüz: itme yönü arabanın hangi eksenine yakınsa
    const zi = Math.abs(nlz) > Math.abs(nlx) ? (nlz < 0 ? 0 : 1) : nlx < 0 ? 2 : 3; // itme geriye doğruysa ön yüz; sağa doğruysa sol yüz
    const now = this.clock; // fizik saati (sn): art arda adımlarda aynı çarpma yeniden sayılmasın
    if (now - this.lastHit > 0.18) {
      this.lastHit = now; const w = zi === 0 ? 1.15 : zi === 1 ? 0.7 : 0.9;
      this.damage = Math.min(100, this.damage + dv * 0.8 * w * (kind === 'soft' ? 0.35 : 1));
      this.zone[zi] = Math.min(1, this.zone[zi] + dv * 0.035);
      if (kind !== 'soft') {
        this.dent(Math.max(-0.95, Math.min(0.95, lx)), Math.max(-2.3, Math.min(2.3, lz)), nlx, nlz, Math.min(0.2, 0.025 + dv * 0.011), Math.min(1.25, 0.6 + dv * 0.04));
        // farlar: ön/arka köşeye sert darbe
        if (dv > 4.5 && Math.abs(lz) > 1.5) { const li = (lz > 0 ? 0 : 2) + (lx > 0 ? 0 : 1); if (!this.lampOut[li] && (Math.abs(lx) > 0.25 || dv > 9)) { this.lampOut[li] = true; this.onPart?.('lamp', cx, this.y + 0.75, cz, -nx, -nz); } if (dv > 11) { const lj = (lz > 0 ? 0 : 2) + (lx > 0 ? 1 : 0); this.lampOut[lj] = true; } }
        // aynalar: yandan darbe ya da duvara sürtünme
        if (zi >= 2 && dv > 2.6 && lz > -0.4) this.dropMirror(zi === 2 ? 0 : 1);
      }
      const glass = kind !== 'soft' && dv > 7.5;
      this.onHit?.(Math.min(1, dv / 15), { x: cx, y: this.y + 0.6, z: cz, nx, nz, dv, kind, glass });
    }
  }
  /** noktasal itki uygula: J·n kadar (kg·m/sn), temas noktası (cx, cz) */
  private push(jx: number, jz: number, cx: number, cz: number) {
    this.vx += jx / BODY.mass; this.vz += jz / BODY.mass;
    const rx = cx - this.x, rz = cz - this.z, dw = (rz * jx - rx * jz) / BODY.inertia; // dw: yön açısının hız değişimi
    this.spinV = Math.max(-3.2, Math.min(3.2, this.spinV - dw * 0.7));
  }
  /** temas noktasındaki hız (dönme dahil) */
  private velAt(cx: number, cz: number): [number, number] { const w = -(this.yawRate + this.spinV), rx = cx - this.x, rz = cz - this.z; return [this.vx + w * rz, this.vz - w * rx]; }
  step(dt: number, c: Controls, obstacles: Obstacle[], props: PropHit[] = []) {
    { const p = this.pv; p.x = this.x; p.z = this.z; p.y = this.y; p.yaw = this.yaw; p.pitch = this.pitch; p.roll = this.roll; } this.clock += dt;
    const [fx, fz] = this.fwd; const rx = -fz, rz = fx; // sağ = (-cos, sin)
    let vL = this.vx * fx + this.vz * fz, vS = this.vx * rx + this.vz * rz;
    const sp = Math.abs(vL);
    const surf = (1 - 0.24 * this.wet) * (1 - 0.35 * this.offroad); // zemin tutuşu: yağmurda ve yol dışında azalır
    const onGround = !this.airborne, m = VEH.mass, w0 = this.yawRate + this.spinV; // w: sağa dönüş hızı (rad/sn)
    const mu = MU * surf * (this.loose > 0 ? 0.35 : 1); if (this.loose > 0) this.loose -= dt; // çarpışmadan hemen sonra lastikler tutmaz
    // ---- direksiyon: tuşla sürüşte teker bir anda dönmez; hız arttıkça hem daha yavaş hem daha az döner.
    // En büyük açı, lastiğin tutabileceğinin biraz fazlasıdır (fazlası lastiği kaydırır); kayarken ters direksiyon için pay kalır. Yan hasar direksiyonu o yana çeker.
    const bF = vL > 2 ? Math.atan2(vS + VEH.a * w0, vL) : 0, lim = 0.6 + (0.15 - 0.6) * THREE.MathUtils.smoothstep(sp, 3, 10); // ön tekerleğin gittiği yön ve ona göre izin verilen sapma
    const pull = (this.zone[2] - this.zone[3]) * 0.024 * Math.min(1, sp / 9);
    { const tgt = Math.max(-0.6, Math.min(0.6, Math.max(bF - lim, Math.min(bF + lim, c.steer * 0.6)))) - pull, back = Math.abs(tgt) < Math.abs(this.steer) || tgt * this.steer < 0, k = THREE.MathUtils.smoothstep(sp, 4, 42), rate = ((back ? 2.4 : 1) * 1.3 * dt) / (1 + (sp / 12) * (sp / 12) * (0.4 + 0.6 * k));
      this.steer += Math.max(-rate, Math.min(rate, tgt - this.steer)); }
    // pedallar düğme olsa da aniden değil, kısa sürede dolar
    const cthr = this.broken ? 0 : c.throttle, hurt = Math.min(1, this.damage / 100 + this.zone[0] * 0.25); // hasar: motor zayıflar (ön darbeler motoru daha çok yorar)
    this.thr += (cthr - this.thr) * Math.min(1, dt * (cthr > this.thr ? 6 : 14));
    this.brk += (c.brake - this.brk) * Math.min(1, dt * (c.brake > this.brk ? 11 : 16));
    if (this.shiftT > 0) this.shiftT -= dt; if (this.shiftLock > 0) this.shiftLock -= dt; if (this.escOff > 0) this.escOff -= dt; if (c.handbrake) this.escOff = 0.9;
    const thr = this.thr, brk = this.brk, sg = vL > 0.05 ? 1 : vL < -0.05 ? -1 : 0;
    let spinT = 0, abs = false, a = 0, alF = 0, alR = 0, vpF = 0, vyR = 0;
    if (onGround) {
      // ---- motor: devir tekerlek hızından gelir; kalkışta kavrama kaçırır (devir tekerlekten bağımsız yükselir) ----
      const gr = RATIO[this.gear] * FINAL, rpmE = Math.max((Math.abs(vL) / RW) * gr * 9.549, 950 + thr * 1500);
      if (c.brake > 0 && vL > 1.5) this.brakedIn = true; else if (c.brake === 0) { this.brakedIn = false; this.stopT = 0; }
      let Fd = 0, Fbf = 0, Fbr = 0; const vTop = this.vmax * (1 - 0.3 * hurt);
      if (thr > 0.02) {
        if (vL < -0.5) { Fbf = thr * m * G9 * 0.8; Fbr = thr * m * G9 * 0.42; } // geri giderken gaz: fren
        else Fd = (torque(rpmE) * (1 - 0.3 * hurt) * thr * gr * EFF / RW) * (this.shiftT > 0 ? 0.04 : 1) * Math.max(0, Math.min(1, (vTop - vL) / 3)); // vites geçişinde güç bir an kesilir
      }
      if (brk > 0.02) {
        if (vL > 0.5) { Fbf += brk * m * G9 * 0.8; Fbr += brk * m * G9 * 0.42; }
        else if (c.throttle === 0) {
          // frenle durduktan sonra hemen geri kaçmasın: kısa bir duraklama, sonra geri vites
          if (this.brakedIn) { this.stopT += dt; vL *= Math.max(0, 1 - dt * 10); if (this.stopT > 0.4) this.brakedIn = false; }
          else if (vL > -9) Fd = -m * 3.4 * brk;
        }
      }
      // ---- ağırlık aktarımı: gazda arkaya, frende öne biner ----
      const Fzf = Math.max(900, (m * (G9 * VEH.b - this.aLong * VEH.h)) / WB), Fzr = Math.max(900, m * G9 - Fzf);
      // ---- boyuna kuvvetler (çekiş önde). Patinaj ve kilitlenme önleyici: lastiğin taşıyabileceğinden fazlası verilmez ----
      let Fxf = Fd - sg * Fbf, Fxr = -sg * Fbr; const capF = 0.9 * mu * Fzf, capR = 0.9 * mu * Fzr;
      if (Math.abs(Fxf) > capF) { if (Fd > capF && thr > 0.5) spinT = Math.min(0.9, (Fd / capF - 1) * 1.4 + 0.2) * (1 - THREE.MathUtils.smoothstep(vL, 1.5, 6 + 5 * this.wet)); else if (Fbf > 0) abs = true; Fxf = Math.sign(Fxf) * capF; }
      if (Math.abs(Fxr) > capR) { abs = true; Fxr = Math.sign(Fxr) * capR; }
      // ---- yan kuvvetler: her dingilin kayma açısı. Gaz/fren lastiğin tutuşunu paylaşır (tutuş çemberi) ----
      const d = this.steer, cd = Math.cos(d), sd = Math.sin(d), vyF = vS + VEH.a * w0; vyR = vS - VEH.b * w0;
      const vlF = vL * cd + vyF * sd; vpF = -vL * sd + vyF * cd;
      alF = -Math.atan2(vpF, Math.max(3, Math.abs(vlF))); alR = -Math.atan2(vyR, Math.max(3, Math.abs(vL)));
      const kF = Math.sqrt(Math.max(0.05, 1 - (Fxf / (mu * Fzf)) ** 2)), kR = Math.sqrt(Math.max(0.05, 1 - (Fxr / (mu * Fzr)) ** 2));
      const FpF = LATK * mu * Fzf * tyre(alF) * kF * (1 - 0.3 * this.spinW); let FyR = LATK * mu * Fzr * tyre(alR) * kR;
      if (c.handbrake && sp > 0.4) { // el freni arka tekerlekleri kilitler: kilitli lastik yön tutmaz, yalnızca kaydığı yönün tersine sürtünür
        const n = Math.hypot(vL, vyR) || 1, f = 0.88 * mu * Fzr; Fxr = (-f * vL) / n; FyR = (-f * vyR) / n;
      } else if (c.handbrake) vL *= Math.max(0, 1 - dt * 8);
      // ---- gövdeye etkiyen toplam: hava ve yuvarlanma direnci, motor freni, yokuş, yol dışı ----
      let Fx = Fxf * cd - FpF * sd + Fxr, Fy = Fxf * sd + FpF * cd + FyR, Mz = VEH.a * (Fxf * sd + FpF * cd) - VEH.b * FyR;
      Fx -= 0.5 * 1.2 * VEH.cda * vL * Math.abs(vL) + sg * VEH.crr * m * G9;
      if (thr < 0.05 && vL > 0.5) Fx -= ((22 + 0.011 * rpmE) * gr) / RW; // gaz kesilince motor freni (küçük viteste belirgin)
      Fx -= m * G9 * Math.sin(this.pitch) * 0.9;
      Fx -= sg * m * this.offroad * (1.0 + 0.02 * vL * vL); // yol dışında tekerlek gömülür
      // ---- denge sistemi (her modern arabada var): kuyruk kaymaya başlayınca burnu toplar ve gazı keser; el freni çekilince kısa süre devre dışı ----
      if (this.escOff <= 0 && vL > 7) {
        const beta = Math.atan2(vS, vL), ex = Math.abs(beta) - (brk > 0.3 ? 0.05 : 0.085);
        if (ex > 0) { const rMax = (mu * G9) / vL, rDes = Math.max(-rMax, Math.min(rMax, (vL * Math.tan(d)) / (WB * (1 + 0.0028 * vL * vL)))); Mz += VEH.iz * (Math.sign(beta) * Math.min(0.5, ex) * 16 - (w0 - rDes) * 2.6); Fx -= m * Math.min(2.4, ex * 14); }
      }
      a = Fx / m;
      vL += (a + w0 * vS) * dt; vS += (Fy / m - w0 * vL) * dt; this.yawRate += (Mz / VEH.iz) * dt;
      // dururken lastikler arabayı yerinde tutar (kendi kendine kaymasın)
      if (sp < 0.5 && thr < 0.05 && Math.abs(Fd) < 1) { const k = Math.max(0, 1 - dt * 7); vL *= k; vS *= k; this.yawRate *= k; }
    } else { vL += w0 * vS * dt; vS -= w0 * vL * dt; }
    this.spinW += (spinT - this.spinW) * Math.min(1, dt * (spinT > this.spinW ? 12 : 5));
    this.aLong += (a - this.aLong) * Math.min(1, dt * 6);
    // yol üstünde miyiz? (saniyede ~20 kez bakılır)
    this.offT -= dt; if (this.offT <= 0) {
      this.offT = 0.05; const n = this.R.nearest(this.x, this.z, 16, undefined, this.y);
      const on = !!n && n.d < this.R.halfAt(n.w, n.k, n.t) + 2.6; this.offroad += ((on ? 0 : 1) - this.offroad) * 0.25;
    }
    // lastik sesi ve iz için: kayma oranı (0-1) ve lastiğin yana kayma hızı (m/sn)
    const slideT = onGround && sp > 4 ? Math.min(1, Math.max(0, (Math.max(Math.abs(alF), Math.abs(alR)) - 0.135) / 0.15)) : 0;
    this.slide += (slideT - this.slide) * Math.min(1, dt * 8);
    this.slip = (sp > 2 ? Math.max(Math.abs(vpF), Math.abs(vyR)) * 1.15 : 0) + (abs && sp > 8 ? sp * 0.07 : 0) + (c.handbrake && sp > 4 ? 4 : 0) + this.spinW * 6;
    this.spinV *= Math.exp(-dt * (onGround ? 3 : 0.4));
    this.yaw -= (this.yawRate + this.spinV) * dt;
    let [nfx, nfz] = this.fwd; let nrx = -nfz, nrz = nfx;
    this.vx = nfx * vL - nfz * vS; this.vz = nfz * vL + nfx * vS;
    this.x += this.vx * dt; this.z += this.vz * dt;
    // binalar: arabanın boyunca üç daire
    let scrape = false, wallHit = 0, wnx = 0, wnz = 0, wcx = 0, wcz = 0;
    for (const off of [1.35, 0, -1.35]) {
      const cx = this.x + nfx * off, cz = this.z + nfz * off;
      const p = this.walls.push(cx, cz, 1.0);
      if (p) {
        this.x += p[0]; this.z += p[1]; const l = Math.hypot(p[0], p[1]) || 1, nx = p[0] / l, nz = p[1] / l;
        const vn = this.vx * nx + this.vz * nz;
        if (vn < 0) { this.vx -= vn * nx * 1.06; this.vz -= vn * nz * 1.06; if (-vn > wallHit) { wallHit = -vn; wnx = nx; wnz = nz; wcx = cx - nx; wcz = cz - nz; } }
        scrape = true; this.scrapeX = cx - nx; this.scrapeZ = cz - nz;
        if (off !== 0) this.yaw -= Math.sign(off) * (p[0] * nrx + p[1] * nrz) * 0.3; // burun/kuyruk itilince gövde duvara paralel döner
      }
    }
    if (scrape) { // duvara sürtünme: yavaşlatır ama yapışmaz (eskiden her daire için ayrı uygulanıyor, araba duvara tutunup duruyordu)
      const k = Math.exp(-dt * 0.6); this.vx *= k; this.vz *= k;
      // eğik çarpmada burun duvar boyunca döner (araba duvara saplanıp kalmaz, sürtünerek yoluna devam eder); dik çarpmada döndürecek hız kalmaz
      const sv = Math.hypot(this.vx, this.vz); if (sv > 2 && this.vx * nfx + this.vz * nfz > 0) { let d = Math.atan2(this.vx, this.vz) - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) < 1.1) this.yaw += d * Math.min(1, dt * 5) * Math.min(1, sv / 8); }
      this.scrape += (Math.min(1, sv / 14) * (sv > 2.5 ? 1 : 0) - this.scrape) * Math.min(1, dt * 14);
      if (sv > 6 && this.zone[2] + this.zone[3] < 0.2) { const side = (this.scrapeX - this.x) * nrx + (this.scrapeZ - this.z) * nrz > 0 ? 3 : 2; this.zone[side] = Math.min(1, this.zone[side] + dt * 0.12); } // uzun sürtünme yan paneli yıpratır
    } else this.scrape += (0 - this.scrape) * Math.min(1, dt * 10);
    if (wallHit > 0) { this.crash(wcx, wcz, wnx, wnz, wallHit * 1.06, 'wall'); if (wallHit > 4) this.loose = Math.max(this.loose, 0.12); }
    // diğer araçlar / engeller: gövde gövdeye (dikdörtgen) çarpışma, kütleye göre itki ve dönme
    for (const o of obstacles) {
      const ddx = o.x - this.x, ddz = o.z - this.z; if (Math.abs(ddx) > 12 || Math.abs(ddz) > 12) continue;
      let nx = 0, nz = 0, depth = 0, cx = 0, cz = 0;
      if (o.hl !== undefined) {
        const h = obbHit(this.x, this.z, this.yaw, BODY.hl, BODY.hw, o.x, o.z, o.yaw ?? 0, o.hl, o.hw ?? 0.9); if (!h) continue;
        nx = h.nx; nz = h.nz; depth = h.d; cx = h.cx; cz = h.cz;
      } else {
        // daire (tramvay vagonu vb.): arabanın dikdörtgenine en yakın nokta
        const lz = Math.max(-BODY.hl, Math.min(BODY.hl, ddx * nfx + ddz * nfz)), lx = Math.max(-BODY.hw, Math.min(BODY.hw, ddx * nrx + ddz * nrz));
        const qx = this.x + nfx * lz + nrx * lx, qz = this.z + nfz * lz + nrz * lx, ex = qx - o.x, ez = qz - o.z, d = Math.hypot(ex, ez), rr = Math.max(0.3, o.r); if (d >= rr) continue;
        if (d > 1e-3) { nx = ex / d; nz = ez / d; } else { const l = Math.hypot(ddx, ddz) || 1; nx = -ddx / l; nz = -ddz / l; }
        depth = rr - d; cx = qx; cz = qz;
      }
      const invB = o.mass ? 1 / o.mass : 0, share = invB ? 0.6 : 1; this.x += nx * depth * share; this.z += nz * depth * share;
      const [ax, az] = this.velAt(cx, cz), bw = o.w ?? 0, brx = cx - o.x, brz = cz - o.z, bvx = o.vx + bw * brz, bvz = o.vz - bw * brx;
      const rvn = (ax - bvx) * nx + (az - bvz) * nz;
      if (rvn < 0) {
        const arx = cx - this.x, arz = cz - this.z, ra = arz * nx - arx * nz, rb = brz * nx - brx * nz, ib = invB ? invB * 12 / (4 * (o.hl ?? 1.5) ** 2 + 4 * (o.hw ?? 0.9) ** 2) : 0;
        const J = (-(1 + 0.14) * rvn) / (1 / BODY.mass + invB + (ra * ra) / BODY.inertia + rb * rb * ib);
        // sürtünme: temas yüzeyi boyunca (yandan sıyırmada araçlar birbirini sürükler)
        const tx = -nz, tz = nx, rvt = (ax - bvx) * tx + (az - bvz) * tz, Jt = Math.max(-0.3 * J, Math.min(0.3 * J, -rvt / (1 / BODY.mass + invB)));
        const jx = J * nx + Jt * tx, jz = J * nz + Jt * tz, v0x = this.vx, v0z = this.vz;
        this.push(jx, jz, cx, cz); o.impulse?.(-jx, -jz, cx, cz, -rvn); o.hit?.(-rvn);
        const dv = Math.hypot(this.vx - v0x, this.vz - v0z); this.crash(cx, cz, nx, nz, Math.max(dv, -rvn * 0.45), 'car');
        if (-rvn > 3.5) this.loose = Math.max(this.loose, Math.min(0.6, 0.1 + -rvn * 0.035));
      }
    }
    [nfx, nfz] = this.fwd; nrx = -nfz; nrz = nfx;
    // yol kenarı nesneleri: hafif olanlar devrilir (araba biraz yavaşlar, az hasar), sağlam olanlara çarpıp durur
    for (const o of props) {
      for (const off of [1.35, 0, -1.35]) {
        const ccx = this.x + nfx * off, ccz = this.z + nfz * off, dx = ccx - o.x, dz = ccz - o.z, d = Math.hypot(dx, dz), rr = 0.95 + o.r; if (d >= rr || d < 1e-3) continue;
        const sv = Math.hypot(this.vx, this.vz);
        if (!o.solid && sv > 1.5) { o.hit?.(this.vx / sv, this.vz / sv, sv); const k = 1 - o.slow; this.vx *= k; this.vz *= k; this.damage = Math.min(100, this.damage + o.dmg * Math.min(1.5, sv / 12)); this.bodyPv += 0.25; this.onHit?.(Math.min(0.7, 0.15 + sv / 40), { x: o.x, y: this.y + 0.5, z: o.z, nx: -this.vx / sv, nz: -this.vz / sv, dv: sv * o.slow, kind: 'soft', glass: false }); break; }
        const nx = dx / d, nz = dz / d, vn = this.vx * nx + this.vz * nz;
        // lamba direği gibi ince sağlam nesne: yeterince hızlı çarpılırsa kökünden kopar, araba ağır hasar alıp yoluna devam eder
        if (o.breakAt && -vn > o.breakAt) { o.hit?.(this.vx / sv, this.vz / sv, sv); this.vx *= 0.62; this.vz *= 0.62; this.spinV += (off > 0 ? 1 : -1) * (dx * nrx + dz * nrz > 0 ? -0.5 : 0.5); this.crash(o.x, o.z, nx, nz, sv * 0.42, 'prop'); this.loose = Math.max(this.loose, 0.25); break; }
        const p = rr - d; this.x += nx * p; this.z += nz * p;
        if (vn < 0) { const v0x = this.vx, v0z = this.vz; this.vx -= vn * nx * 1.1; this.vz -= vn * nz * 1.1; const rxo = o.x - this.x, rzo = o.z - this.z; this.spinV = Math.max(-3.2, Math.min(3.2, this.spinV - ((rzo * nx - rxo * nz) * -vn * BODY.mass * 0.5) / BODY.inertia)); this.crash(o.x, o.z, nx, nz, Math.hypot(this.vx - v0x, this.vz - v0z) * 1.15, 'prop'); }
        if (off !== 0) this.yaw -= Math.sign(off) * (nx * p * nrx + nz * p * nrz) * 0.3;
      }
    }
    // yükseklik: zemin ya da köprü; hızlı tepe aşımında havalanır
    const gy = this.groundY(this.x, this.z, this.y);
    this.vy -= 9.81 * dt; this.y += this.vy * dt;
    if (this.y <= gy) {
      if (this.airborne) { this.bodyYv -= Math.min(3.5, -this.vy * 0.45); if (this.vy < -6) { this.damage = Math.min(100, this.damage + (-this.vy - 6) * 0.6); this.onHit?.(Math.min(1, -this.vy / 20), { x: this.x, y: this.y, z: this.z, nx: 0, nz: 0, dv: -this.vy * 0.5, kind: 'land', glass: false }); } }
      this.y = gy; this.vy = 0; this.airborne = false;
    } else if (this.y > gy + 0.35) this.airborne = true;
    // eğim: dört tekerlek yüksekliği
    const hF = this.groundY(this.x + nfx * 1.35, this.z + nfz * 1.35, this.y), hB = this.groundY(this.x - nfx * 1.35, this.z - nfz * 1.35, this.y);
    const hR = this.groundY(this.x + nrx * 0.85, this.z + nrz * 0.85, this.y), hLf = this.groundY(this.x - nrx * 0.85, this.z - nrz * 0.85, this.y);
    const tp = Math.atan2(hF - hB, 2.7), tr = Math.atan2(hR - hLf, 1.7);
    if (!this.airborne) { const p0 = this.pitch; this.pitch += (tp - this.pitch) * Math.min(1, dt * 12); this.roll += (tr - this.roll) * Math.min(1, dt * 12); this.bodyYv -= Math.abs(this.pitch - p0) * Math.min(20, sp) * 0.9; } // tümsek ve çukurda gövde yaylanır
    // deniz
    const water = this.G.kindAt(this.x, this.z) === 1 && this.y < 0.6;
    if (water) { this.inWater += dt; this.vx *= 1 - dt * 3; this.vz *= 1 - dt * 3; if (this.inWater > 0 && this.inWater - dt <= 0) this.onSplash?.(); if (this.inWater > 1.6) this.resetToRoad(); }
    else {
      this.inWater = 0; this.safeT += dt;
      if (this.safeT > 1 && !this.airborne) { this.safeT = 0; const n = this.R.nearest(this.x, this.z, 6, undefined, this.y); if (n) this.safe = { x: this.x, z: this.z, yaw: this.yaw }; }
    }
    // vites ve devir: otomatik şanzıman. Gaza göre geç ya da erken vites büyütür, gaza basınca vites küçültür (kickdown)
    const v = Math.abs(vL), rpmAt = (g: number) => (v / RW) * RATIO[g] * FINAL * 9.549, rN = rpmAt(this.gear);
    if (this.shiftLock <= 0 && vL > -0.3 && !this.airborne) {
      if (this.gear < 6 && rN > 2350 + (6150 - 2350) * this.thr) { this.gear++; this.shiftLock = 0.55; if (this.thr > 0.3) { this.shiftT = 0.24; this.bodyPv += 0.6; } } // vites büyürken güç kesilir, burun hafifçe öne eğilir
      else if (this.gear > 1 && (rN < 1250 + 1300 * this.thr || (this.thr > 0.9 && rN < 3400 && rpmAt(this.gear - 1) < 5300))) { this.gear--; this.shiftLock = 0.5; if (this.thr > 0.3) this.shiftT = 0.1; }
    }
    if (vL < -0.3) this.gear = 1;
    const targetRpm = vL < -0.3 ? 950 + v * 620 : Math.max(rpmAt(this.gear), 900 + this.thr * (v < 6 ? 1700 : 250)) + this.spinW * 1500;
    this.rpm += (Math.min(6800, targetRpm) - this.rpm) * Math.min(1, dt * 9);
    this.spin += ((vL + this.spinW * 9) * dt) / CAR.wheelR;
  }
  /** görünümü fizik durumuna eşitle */
  sync(c: Controls, night: number, dt = 1 / 60) {
    this.obj.position.set(this.rx, this.ry, this.rz);
    this.obj.rotation.set(0, 0, 0); this.obj.rotateY(this.ryaw); this.obj.rotateX(-this.rpitch); this.obj.rotateZ(-this.rroll);
    // gövde süspansiyon üstünde: gazda arkaya çöker, frende öne dalar, virajda dışa yatar (yaylı, salınımlı; ağır araba hissi)
    const tgtP = THREE.MathUtils.clamp(-this.aLong * 0.0064, -0.07, 0.085), tgtR = THREE.MathUtils.clamp(-this.yawRate * this.vLong * 0.0105, -0.115, 0.115);
    const k = 60, d = 7.4, h = Math.min(dt, 1 / 30);
    this.bodyPv += ((tgtP - this.bodyP) * k - this.bodyPv * d) * h; this.bodyP += this.bodyPv * h;
    this.bodyRv += ((tgtR - this.bodyR) * k - this.bodyRv * d) * h; this.bodyR += this.bodyRv * h;
    this.bodyYv += (-this.bodyY * 120 - this.bodyYv * 10) * h; this.bodyY = THREE.MathUtils.clamp(this.bodyY + this.bodyYv * h, -0.1, 0.07);
    this.bodyP = THREE.MathUtils.clamp(this.bodyP, -0.14, 0.16); this.bodyR = THREE.MathUtils.clamp(this.bodyR, -0.2, 0.2);
    // yol dışında gövde titrer
    this.rumble += dt * (8 + this.speed * 2.2);
    const shake = this.offroad * Math.min(1, this.speed / 8) * (this.airborne ? 0 : 1);
    this.shell.rotation.set(this.bodyP + Math.sin(this.rumble * 1.7) * 0.008 * shake, 0, this.bodyR + Math.sin(this.rumble * 2.3) * 0.012 * shake);
    this.shell.position.y = Math.abs(Math.sin(this.rumble)) * 0.035 * shake - Math.abs(this.bodyP) * 0.25 + this.bodyY;
    this.wheels.forEach((w, i) => { w.rotation.set(this.spin, i < 2 ? -this.steer : 0, 0, 'YXZ'); });
    this.rim.rotation.set(COCKPIT.tilt, 0, this.steer * 8, 'XYZ'); this.driver.visible = !this.inside;
    if (this.inside) this.dash.update(dt, this.speed * 3.6, this.rpm, this.vLong < -0.5 ? 'R' : String(this.gear), night);
    // far ve stoplar: gündüz cam gibi durur, gece ve frende ışır (parlaklık 1'in üstünde: ışık parlaması bunu yakalar)
    const stopE = c.brake > 0 && this.vLong > 0.3 ? 5 : night > 0.3 ? 1.3 : 0.1, headE = night > 0.3 ? 6 : 1.1;
    for (let i = 0; i < 4; i++) { const m = this.lampMat[i]; m.emissiveIntensity = this.lampOut[i] ? 0 : i < 2 ? headE : stopE; m.color.set(this.lampOut[i] ? '#0c0d0e' : i < 2 ? '#c9d2da' : '#4a0806'); }
    const lit = (this.lampOut[0] ? 0 : 0.5) + (this.lampOut[1] ? 0 : 0.5);
    if (this.headlight) this.headlight.intensity = night * 60 * lit;
    this.poolMat.opacity = night * (this.headlight ? 0.25 : 0.55) * lit; this.pool.visible = night > 0.05 && lit > 0;
    const [fx, fz] = this.rfwd; this.pool.position.set(this.rx, this.G.H(this.rx + fx * 12, this.rz + fz * 12) + 0.3, this.rz); this.pool.rotation.set(0, this.ryaw, 0);
  }
}
