// Oyuncu arabası: arcade fizik (kolay dönüş, hafif kayma), zemine/köprüye oturma, bina çarpışması, görünüm.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Ground } from '../world/ground';
import type { Roads } from '../world/roads';
import type { Controls } from './input';
import { glowTexture } from '../world/props';
import { sedanBody, wheelGeom, lampGeom, paintMaterial, wheelMaterial, CAR } from './carmodel';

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

export interface Obstacle { x: number; z: number; r: number; vx: number; vz: number; hit?: (power: number) => void }
/** yol kenarı nesnesi: solid = sağlam (direk, ağaç, durak: araba çarpıp durur), değilse devrilir (çöp kutusu, levha, bank, saksı) */
export interface PropHit { x: number; z: number; r: number; solid: boolean; slow: number; dmg: number; hit?: (dx: number, dz: number, speed: number) => void }

// ---------- fizik ----------
const GEARS = [0, 11, 19, 27, 35, 44]; // vites başına üst hız (m/s)
/** lastiğin taşıyabildiği en büyük yan ivme (m/s², kuru asfalt). 16 iken araba 90 km/sa'te 35 m'lik viraja raydaymış gibi giriyordu. */
const LAT = 11.5;
/** dönüşte hız vektörünün gövdeyi hemen izleyen payı (1 = raylı, 0 = buz) */
const CARRY = 0.7;
export class Car {
  x = 0; z = 0; y = 0; vy = 0; yaw = 0; vx = 0; vz = 0; yawRate = 0; steer = 0;
  rpm = 900; gear = 1; slip = 0; pitch = 0; roll = 0; airborne = false;
  vmax = 39; damage = 0; lastHit = 0; inWater = 0;
  /** hasar %100'e ulaşınca araba yürümez (ana döngü onarıp yola koyar) */
  broken = false;
  /** ıslak zemin (0-1): tutuş ve fren azalır */
  wet = 0;
  /** çizim için ara değerlenmiş duruş (fizik 120 Hz, ekran farklı hızda: takılma olmasın) */
  rx = 0; rz = 0; ry = 0; ryaw = 0; rpitch = 0; rroll = 0;
  private pv = { x: 0, z: 0, y: 0, yaw: 0, pitch: 0, roll: 0 };
  private thr = 0; private brk = 0; private gripK = 7.5; private stopT = 0; private brakedIn = false; private slide = 0;
  /** sürüş hissi: boyuna ivme (yumuşatılmış), yol dışı oranı (0-1), gövdenin süspansiyon üstünde dalması/yatması, sarsıntı */
  aLong = 0; offroad = 0; private offT = 0; private bodyP = 0; private bodyR = 0; private bodyPv = 0; private bodyRv = 0; private rumble = 0;
  private shell = new THREE.Group();
  safe = { x: 0, z: 0, yaw: 0 }; private safeT = 0;
  readonly obj = new THREE.Group(); private body: THREE.Mesh; private wheels: THREE.Mesh[] = []; private spin = 0;
  private brakeMat: THREE.MeshBasicMaterial; readonly headMat: THREE.MeshBasicMaterial;
  readonly headlight: THREE.SpotLight | null; private pool: THREE.Mesh; private poolMat: THREE.MeshBasicMaterial;
  onHit: ((power: number) => void) | null = null; onSplash: (() => void) | null = null;
  constructor(private G: Ground, private R: Roads, private walls: Walls, withLight: boolean) {
    // görünüm: carmodel.ts (yuvarlak hatlı gövde, parlak boya, jantlı tekerlek)
    this.body = new THREE.Mesh(sedanBody('#1b4f8f', 1), paintMaterial()); this.body.castShadow = true; this.obj.add(this.shell); this.shell.add(this.body);
    const wg = wheelGeom(1), wm = wheelMaterial();
    for (const [x, z] of [[-CAR.wheelX, CAR.wheelZ], [CAR.wheelX, CAR.wheelZ], [-CAR.wheelX, -CAR.wheelZ], [CAR.wheelX, -CAR.wheelZ]]) { const w = new THREE.Mesh(wg, wm); w.position.set(x, CAR.wheelR, z); w.castShadow = true; this.obj.add(w); this.wheels.push(w); }
    this.headMat = new THREE.MeshBasicMaterial({ color: '#fff6dc' }); this.brakeMat = new THREE.MeshBasicMaterial({ color: '#5a0d0d' });
    this.shell.add(new THREE.Mesh(lampGeom(true), this.headMat), new THREE.Mesh(lampGeom(false), this.brakeMat));
    if (withLight) {
      const L = new THREE.SpotLight(0xfff0d0, 0, 70, 0.55, 0.5, 1.2); L.position.set(0, 0.9, 2.0); L.target.position.set(0, 0, 20); this.obj.add(L, L.target); this.headlight = L;
    } else this.headlight = null;
    // far ışığının yoldaki lekesi (ucuz, her kalitede)
    this.poolMat = new THREE.MeshBasicMaterial({ map: glowTexture(false), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -12 });
    this.pool = new THREE.Mesh(new THREE.PlaneGeometry(9, 20).rotateX(-Math.PI / 2).translate(0, 0, 13), this.poolMat); this.pool.renderOrder = 4; this.pool.frustumCulled = false;
  }
  /** far lekesi sahneye eklenir (araba nesnesinin eğiminden bağımsız, zemine yakın) */
  get groundFx() { return this.pool; }
  get speed() { return Math.hypot(this.vx, this.vz); }
  get fwd(): [number, number] { return [Math.sin(this.yaw), Math.cos(this.yaw)]; }
  get vLong() { const [fx, fz] = this.fwd; return this.vx * fx + this.vz * fz; }
  /** yRef: köprü üstüne koymak için güverte yüksekliği (verilmezse zemine konur) */
  place(x: number, z: number, yaw: number, yRef?: number) {
    this.x = x; this.z = z; this.yaw = yaw; this.vx = this.vz = this.vy = 0; this.yawRate = 0; this.y = this.groundY(x, z, yRef ?? this.G.H(x, z) + 2); this.inWater = 0; this.airborne = false;
    this.safe = { x, z, yaw }; this.pv = { x, z, y: this.y, yaw, pitch: this.pitch, roll: this.roll }; this.interp(1);
  }
  /** araba taşınırken (vapur): fizik çalışmaz, duruş dışarıdan verilir; v gösterge ve tekerlek dönüşü içindir */
  pose(x: number, y: number, z: number, yaw: number, v = 0, dt = 0) {
    this.x = x; this.y = y; this.z = z; this.yaw = yaw; this.vx = Math.sin(yaw) * v; this.vz = Math.cos(yaw) * v; this.vy = 0; this.yawRate = 0; this.pitch = this.roll = 0; this.slip = 0; this.rpm = 900 + v * 90; this.gear = 1; this.airborne = false; this.inWater = 0; this.offroad = 0; this.aLong = 0; this.steer = 0;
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
  groundY(x: number, z: number, ref: number) {
    let g = this.G.H(x, z); if (this.extraGround && g < 4) g = Math.max(g, this.extraGround(x, z)); const d = this.R.deckAt(x, z, ref);
    return d !== null && d > g - 0.5 ? d + 0.05 : g;
  }
  step(dt: number, c: Controls, obstacles: Obstacle[], props: PropHit[] = []) {
    { const p = this.pv; p.x = this.x; p.z = this.z; p.y = this.y; p.yaw = this.yaw; p.pitch = this.pitch; p.roll = this.roll; }
    const [fx, fz] = this.fwd; const rx = -fz, rz = fx; // sağ = (-cos, sin)
    let vL = this.vx * fx + this.vz * fz, vS = this.vx * rx + this.vz * rz;
    const sp = Math.abs(vL);
    const surf = (1 - 0.22 * this.wet) * (1 - 0.35 * this.offroad); // zemin tutuşu: yağmurda ve yol dışında azalır
    // direksiyon: hız arttıkça açı azalır ve daha sakin döner (yüksek hızda savrulmasın)
    const maxSteer = 0.6 / (1 + sp / 13);
    this.steer += (c.steer * maxSteer - this.steer) * Math.min(1, dt * (12 - Math.min(6, sp / 6)));
    // pedallar düğme olsa da aniden değil, kısa sürede dolar (kalkış ve fren yumuşak)
    const cthr = this.broken ? 0 : c.throttle, hurt = this.damage / 100; // hasar: motor zayıflar, son hız düşer
    this.thr += (cthr - this.thr) * Math.min(1, dt * (cthr > this.thr ? 7 : 14));
    this.brk += (c.brake - this.brk) * Math.min(1, dt * (c.brake > this.brk ? 12 : 16));
    // motor / fren
    const onGround = !this.airborne;
    let a = 0;
    if (onGround) {
      const thr = this.thr, brk = this.brk;
      if (c.brake > 0 && vL > 1.5) this.brakedIn = true; else if (c.brake === 0) { this.brakedIn = false; this.stopT = 0; }
      if (thr > 0.02) { if (vL < -0.5) a += 14 * thr; else a += (8.2 * Math.pow(Math.max(0, 1 - vL / (this.vmax * (1 - 0.3 * hurt))), 0.75) + (vL < 6 ? 2.2 * (1 - vL / 6) : 0)) * thr * (0.8 + 0.2 * surf) * (1 - 0.3 * hurt); }
      if (brk > 0.02) {
        if (vL > 0.5) a -= 12.5 * brk * (0.72 + 0.28 * surf);
        else if (c.throttle === 0) {
          // frenle durduktan sonra hemen geri kaçmasın: kısa bir duraklama, sonra geri vites
          if (this.brakedIn) { this.stopT += dt; vL *= Math.max(0, 1 - dt * 10); if (this.stopT > 0.4) this.brakedIn = false; }
          else a -= 5 * brk * (vL > -8.5 ? 1 : 0);
        }
      }
      if (c.handbrake && Math.abs(vL) > 0.2) a -= Math.sign(vL) * 4.5;
      // yuvarlanma + hava direnci + gaz kesilince motor freni
      a -= Math.sign(vL) * (0.25 + 0.0012 * vL * vL + (thr < 0.05 ? 0.75 + 0.02 * sp : 0)) * (Math.abs(vL) > 0.05 ? 1 : 0);
      if (c.throttle === 0 && c.brake === 0 && Math.abs(vL) < 0.5) vL *= Math.max(0, 1 - dt * 4);
      // yokuş
      a -= 9.81 * Math.sin(this.pitch) * 0.9;
      // yol dışı (toprak, çim, kaldırım ötesi): tekerlek gömülür, araba yavaşlar
      a -= Math.sign(vL) * this.offroad * (1.0 + 0.02 * vL * vL) * (Math.abs(vL) > 0.3 ? 1 : 0); // yol dışında ~50 km/sa üstüne çıkamaz
      a -= Math.sign(vL) * this.slide * 2.2; // lastik kayarken hız kaybeder
    }
    vL += a * dt; this.aLong += (a - this.aLong) * Math.min(1, dt * 6);
    // yol üstünde miyiz? (saniyede ~20 kez bakılır)
    this.offT -= dt; if (this.offT <= 0) {
      this.offT = 0.05; const n = this.R.nearest(this.x, this.z, 16, undefined, this.y);
      const on = !!n && n.d < this.R.halfAt(n.w, n.k, n.t) + 2.6; this.offroad += ((on ? 0 : 1) - this.offroad) * 0.25;
    }
    // yan tutuş: el freninde hemen kayar, bırakınca tutuş yarım saniyede geri gelir (kaymadan yumuşak çıkış)
    const gripT = (!onGround ? 0.2 : c.handbrake ? 1.3 : 7.5 - Math.min(3, sp / 12)) * (0.6 + 0.4 * surf);
    this.gripK += (gripT - this.gripK) * Math.min(1, dt * (gripT < this.gripK ? 20 : 3.2));
    const vS0 = vS; vS *= Math.exp(-this.gripK * dt);
    // dönüş: lastiğin taşıyabileceği yan ivmeyle sınırlı (hızlı girilen viraj genişler, lastik öter)
    const wb = 2.6; let targetYaw = (vL * Math.tan(this.steer)) / wb; if (c.handbrake) targetYaw *= 1.45;
    const yawMax = (LAT * surf * (c.handbrake ? 1.9 : 1)) / Math.max(3, sp), over = Math.abs(targetYaw) / yawMax;
    let slideT = 0;
    if (over > 1 && onGround) { slideT = Math.min(1, (over - 1) * 1.2); targetYaw = Math.sign(targetYaw) * yawMax * (1 + 0.12 * Math.min(1, over - 1)); vS -= Math.sign(targetYaw) * slideT * vL * 0.5 * dt; }
    this.slide += (slideT - this.slide) * Math.min(1, dt * 8);
    this.slip = Math.abs(vS0) + this.slide * Math.min(5, sp * 0.3) + (this.brk > 0.5 && sp > 8 && vL > 0 ? sp * 0.15 : 0) + (c.handbrake && sp > 4 ? 4 : 0);
    if (!onGround) targetYaw = this.yawRate;
    this.yawRate += (targetYaw - this.yawRate) * Math.min(1, dt * (c.handbrake ? 4 : 10));
    // ağırlık hissi: gövde döner ama hız vektörü dönüşün yalnız CARRY kadarını hemen izler; kalanı yana kayma olur, lastik tutuşu (gripK) onu eritir.
    // Böylece araba virajda hafifçe dışa taşar, burun önce döner; el freninde kuyruk belirgin biçimde savrulur.
    const yawV = this.yaw - this.yawRate * dt * (onGround ? CARRY : 1);
    this.yaw -= this.yawRate * dt;
    { const mfx = Math.sin(yawV), mfz = Math.cos(yawV); this.vx = mfx * vL - mfz * vS; this.vz = mfz * vL + mfx * vS; }
    const [nfx, nfz] = this.fwd; const nrx = -nfz, nrz = nfx;
    this.x += this.vx * dt; this.z += this.vz * dt;
    // binalar: arabanın boyunca üç daire
    let hit = 0, scrape = false;
    for (const off of [1.35, 0, -1.35]) {
      const cx = this.x + nfx * off, cz = this.z + nfz * off;
      const p = this.walls.push(cx, cz, 1.0);
      if (p) {
        this.x += p[0]; this.z += p[1]; const l = Math.hypot(p[0], p[1]) || 1, nx = p[0] / l, nz = p[1] / l;
        const vn = this.vx * nx + this.vz * nz;
        if (vn < 0) { this.vx -= vn * nx * 1.12; this.vz -= vn * nz * 1.12; hit = Math.max(hit, -vn); }
        scrape = true;
        if (off !== 0) this.yaw -= Math.sign(off) * (p[0] * nrx + p[1] * nrz) * 0.3; // burun/kuyruk itilince gövde duvara paralel döner
      }
    }
    if (scrape) { // duvara sürtünme: yavaşlatır ama yapışmaz (eskiden her daire için ayrı uygulanıyor, araba duvara tutunup duruyordu)
      const k = Math.exp(-dt * 0.5); this.vx *= k; this.vz *= k;
      // eğik çarpmada burun duvar boyunca döner (araba duvara saplanıp kalmaz, sürtünerek yoluna devam eder); dik çarpmada döndürecek hız kalmaz
      const sv = Math.hypot(this.vx, this.vz); if (sv > 2 && this.vx * nfx + this.vz * nfz > 0) { let d = Math.atan2(this.vx, this.vz) - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) < 1.1) this.yaw += d * Math.min(1, dt * 5) * Math.min(1, sv / 8); }
    }
    // diğer araçlar / engeller
    for (const o of obstacles) {
      const dx = this.x - o.x, dz = this.z - o.z, d = Math.hypot(dx, dz), rr = 2.0 + o.r;
      if (d < rr && d > 1e-3) {
        const nx = dx / d, nz = dz / d, p = rr - d; this.x += nx * p * 0.7; this.z += nz * p * 0.7;
        const rvn = (this.vx - o.vx) * nx + (this.vz - o.vz) * nz;
        if (rvn < 0) { this.vx -= rvn * nx * 0.9; this.vz -= rvn * nz * 0.9; hit = Math.max(hit, -rvn); o.hit?.(-rvn); }
      }
    }
    // yol kenarı nesneleri: hafif olanlar devrilir (araba biraz yavaşlar, az hasar), sağlam olanlara çarpıp durur
    for (const o of props) {
      for (const off of [1.35, 0, -1.35]) {
        const dx = this.x + nfx * off - o.x, dz = this.z + nfz * off - o.z, d = Math.hypot(dx, dz), rr = 0.95 + o.r; if (d >= rr || d < 1e-3) continue;
        const sp = Math.hypot(this.vx, this.vz);
        if (!o.solid && sp > 1.5) { o.hit?.(this.vx / sp, this.vz / sp, sp); const k = 1 - o.slow; this.vx *= k; this.vz *= k; this.damage = Math.min(100, this.damage + o.dmg * Math.min(1.5, sp / 12)); this.onHit?.(Math.min(0.7, 0.15 + sp / 40)); break; }
        const nx = dx / d, nz = dz / d, p = rr - d; this.x += nx * p; this.z += nz * p;
        const vn = this.vx * nx + this.vz * nz; if (vn < 0) { this.vx -= vn * nx * 1.2; this.vz -= vn * nz * 1.2; hit = Math.max(hit, -vn * 1.25); }
        if (off !== 0) this.yaw -= Math.sign(off) * (nx * p * nrx + nz * p * nrz) * 0.3;
      }
    }
    if (hit > 2.5 && performance.now() - this.lastHit > 250) { this.lastHit = performance.now(); this.damage = Math.min(100, this.damage + hit * 0.8); this.onHit?.(Math.min(1, hit / 15)); }
    // yükseklik: zemin ya da köprü; hızlı tepe aşımında havalanır
    const gy = this.groundY(this.x, this.z, this.y);
    this.vy -= 9.81 * dt; this.y += this.vy * dt;
    if (this.y <= gy) {
      if (this.airborne && this.vy < -6) this.onHit?.(Math.min(1, -this.vy / 20));
      this.y = gy; this.vy = 0; this.airborne = false;
    } else if (this.y > gy + 0.35) this.airborne = true;
    // eğim: dört tekerlek yüksekliği
    const hF = this.groundY(this.x + nfx * 1.35, this.z + nfz * 1.35, this.y), hB = this.groundY(this.x - nfx * 1.35, this.z - nfz * 1.35, this.y);
    const hR = this.groundY(this.x + nrx * 0.85, this.z + nrz * 0.85, this.y), hLf = this.groundY(this.x - nrx * 0.85, this.z - nrz * 0.85, this.y);
    const tp = Math.atan2(hF - hB, 2.7), tr = Math.atan2(hR - hLf, 1.7);
    if (!this.airborne) { this.pitch += (tp - this.pitch) * Math.min(1, dt * 12); this.roll += (tr - this.roll) * Math.min(1, dt * 12); }
    // deniz
    const water = this.G.kindAt(this.x, this.z) === 1 && this.y < 0.6;
    if (water) { this.inWater += dt; this.vx *= 1 - dt * 3; this.vz *= 1 - dt * 3; if (this.inWater > 0 && this.inWater - dt <= 0) this.onSplash?.(); if (this.inWater > 1.6) this.resetToRoad(); }
    else {
      this.inWater = 0; this.safeT += dt;
      if (this.safeT > 1 && !this.airborne) { this.safeT = 0; const n = this.R.nearest(this.x, this.z, 6, undefined, this.y); if (n) this.safe = { x: this.x, z: this.z, yaw: this.yaw }; }
    }
    // vites ve devir
    const v = Math.abs(vL);
    while (this.gear < GEARS.length - 1 && v > GEARS[this.gear] * 0.93) this.gear++;
    while (this.gear > 1 && v < GEARS[this.gear - 1] * 0.62) this.gear--;
    const lo = GEARS[this.gear - 1] * 0.5, hi = GEARS[this.gear];
    const targetRpm = vL < -0.3 ? 900 + v * 260 : 850 + Math.max(0, (v - lo) / (hi - lo)) * 5200 + c.throttle * (this.gear === 1 && v < 3 ? 1800 : 300);
    this.rpm += (Math.min(6800, targetRpm) - this.rpm) * Math.min(1, dt * 8);
    this.spin += (vL * dt) / CAR.wheelR;
  }
  /** görünümü fizik durumuna eşitle */
  sync(c: Controls, night: number, dt = 1 / 60) {
    this.obj.position.set(this.rx, this.ry, this.rz);
    this.obj.rotation.set(0, 0, 0); this.obj.rotateY(this.ryaw); this.obj.rotateX(-this.rpitch); this.obj.rotateZ(-this.rroll);
    // gövde süspansiyon üstünde: gazda arkaya çöker, frende öne dalar, virajda dışa yatar (yaylı, hafif salınımlı)
    const tgtP = THREE.MathUtils.clamp(-this.aLong * 0.0045, -0.05, 0.06), tgtR = THREE.MathUtils.clamp(-this.yawRate * this.vLong * 0.011, -0.075, 0.075);
    const k = 90, d = 11, h = Math.min(dt, 1 / 30);
    this.bodyPv += ((tgtP - this.bodyP) * k - this.bodyPv * d) * h; this.bodyP += this.bodyPv * h;
    this.bodyRv += ((tgtR - this.bodyR) * k - this.bodyRv * d) * h; this.bodyR += this.bodyRv * h;
    // yol dışında gövde titrer
    this.rumble += dt * (8 + this.speed * 2.2);
    const shake = this.offroad * Math.min(1, this.speed / 8) * (this.airborne ? 0 : 1);
    this.shell.rotation.set(this.bodyP + Math.sin(this.rumble * 1.7) * 0.008 * shake, 0, this.bodyR + Math.sin(this.rumble * 2.3) * 0.012 * shake);
    this.shell.position.y = Math.abs(Math.sin(this.rumble)) * 0.035 * shake - Math.abs(this.bodyP) * 0.25;
    this.wheels.forEach((w, i) => { w.rotation.set(this.spin, i < 2 ? -this.steer : 0, 0, 'YXZ'); });
    this.brakeMat.color.set(c.brake > 0 && this.vLong > 0.3 ? '#ff2a1a' : night > 0.3 ? '#b3160f' : '#7a1210');
    this.headMat.color.set(night > 0.3 ? '#ffffff' : '#dfe3e6');
    if (this.headlight) this.headlight.intensity = night * 60;
    this.poolMat.opacity = night * (this.headlight ? 0.25 : 0.55); this.pool.visible = night > 0.05;
    const [fx, fz] = this.rfwd; this.pool.position.set(this.rx, this.G.H(this.rx + fx * 12, this.rz + fz * 12) + 0.3, this.rz); this.pool.rotation.set(0, this.ryaw, 0);
  }
}
