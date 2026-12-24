// Sokak olayları: kaza yeri, yol çalışması, arızalı araç. Oyuncunun çevresinde, görüş dışında kurulur; uzaklaşınca kaldırılır.
// Trafik olay yerinin yanından dolaşır, yoldan geçenler durup bakar. Koniler, bariyerler ve reflektör arabayla devrilebilir.
import * as THREE from 'three';
import type { Roads, Way } from '../world/roads';
import type { Ground } from '../world/ground';
import type { PropHit } from './car';
import type { Traffic, Agent, Zone, PlayerLike } from './traffic';
import { coneGeom, barrierGeom, triangleGeom, fxPatch } from './vehicles';
import { pickModel } from './fleet';
import { pbr, Y } from '../world/yuzey';

interface Prop { type: number; x: number; z: number; y: number; yaw: number; vx: number; vz: number; fall: number; fdx: number; fdz: number; down: boolean }
interface Scene { kind: number; x: number; z: number; cars: Agent[]; people: (object | null)[]; props: Prop[]; zone: Zone; gawkT: number }
// çarpışma: [yarıçap, yavaşlatma, hasar]
const SPEC = [[0.2, 0.02, 0.3], [0.5, 0.06, 1.5], [0.2, 0.01, 0]];

export class StreetEvents {
  readonly group = new THREE.Group();
  private scenes: Scene[] = []; private meshes: THREE.InstancedMesh[]; private patch: THREE.InstancedMesh; private timer = 10; private dirty = true; private moving = 0;
  private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private qa = new THREE.Quaternion(); private P = new THREE.Vector3(); private S = new THREE.Vector3(1, 1, 1); private A = new THREE.Vector3(); private up = new THREE.Vector3(0, 1, 0); private eu = new THREE.Euler();
  /** olay kuruldu (deneme için) */
  onScene: ((kind: number, x: number, z: number) => void) | null = null;
  constructor(private R: Roads, private G: Ground, private traffic: Traffic, private max = 2) {
    const mat = fxPatch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }));
    this.meshes = [coneGeom(), barrierGeom(), triangleGeom()].map((g, i) => { const m = new THREE.InstancedMesh(g, mat, i === 0 ? 60 : 16); m.count = 0; m.frustumCulled = false; m.castShadow = true; this.group.add(m); return m; });
    // kazılmış zemin (yol çalışması): koyu toprak yaması
    this.patch = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), pbr({ yz: Y.toprak, yzK: 0.9, yzN: 1, roughness: 0.9, color: '#4a3f33', polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -8 }), 4); this.patch.count = 0; this.patch.frustumCulled = false; this.patch.receiveShadow = true; this.group.add(this.patch);
  }
  get list() { return this.scenes; }
  /** (x, z) çevresindeki devrilebilir olay donanımı out'a eklenir */
  query(x: number, z: number, out: PropHit[]) {
    for (const sc of this.scenes) {
      if (Math.abs(sc.x - x) > 40 || Math.abs(sc.z - z) > 40) continue;
      for (const p of sc.props) {
        if (p.down || Math.abs(p.x - x) > 8 || Math.abs(p.z - z) > 8) continue; const sp = SPEC[p.type];
        const hit = (dx: number, dz: number, speed: number) => { if (p.down) return; p.down = true; p.fdx = dx; p.fdz = dz; const v = Math.min(10, 1.5 + speed * 0.55); p.vx = dx * v + (Math.random() - 0.5) * 2; p.vz = dz * v + (Math.random() - 0.5) * 2; this.moving++; };
        if (p.type === 1) { const cx = Math.cos(p.yaw), sx = -Math.sin(p.yaw); for (const o of [-0.5, 0.5]) out.push({ x: p.x + cx * o, z: p.z + sx * o, r: sp[0], solid: false, slow: sp[1], dmg: sp[2], hit }); }
        else out.push({ x: p.x, z: p.z, r: sp[0], solid: false, slow: sp[1], dmg: sp[2], hit });
      }
    }
  }
  /** olay kur: kind 0 kaza, 1 yol çalışması, 2 arızalı araç. at verilirse o noktadaki yola kurulur (deneme için) */
  spawn(kind: number, car: PlayerLike, at?: { x: number; z: number }): boolean {
    const T = this.traffic, R = this.R, px = car.x, pz = car.z, [fx, fz] = car.fwd;
    for (let tries = 0; tries < (at ? 1 : 14); tries++) {
      const ang = Math.atan2(fx, fz) + (Math.random() - 0.5) * 2.8, rr = 170 + Math.random() * 140;
      const n = R.nearest(at ? at.x : px + Math.sin(ang) * rr, at ? at.z : pz + Math.cos(ang) * rr, at ? 25 : 70, (w) => w.code >= 2 && w.code <= 6 && !w.bridge && w.len > (at ? 40 : 95) && (at ? (w.oneway ? w.width >= 6.4 : w.width >= 6.8) : w.oneway ? w.width >= 9 : w.width >= (w.code >= 5 ? 6.8 : 9))); if (!n) continue; // trafiğin dolaşabileceği kadar geniş yol: çok şeritli tek yön, geniş cadde ya da sakin ara sokak
      const w: Way = n.w, s1 = w.cum[n.k] + (w.cum[n.k + 1] - w.cum[n.k]) * n.t, d = Math.hypot(n.px - px, n.pz - pz);
      if (!at && (d < 150 || d > 340 || s1 < 40 || s1 > w.len - 40)) continue;
      if (!at && this.scenes.some((q) => Math.hypot(q.x - n.px, q.z - n.pz) < 150)) continue;
      const dir: 1 | -1 = w.oneway ? 1 : Math.random() < 0.5 ? 1 : -1, s = dir === 1 ? s1 : w.len - s1, L = T.laneCenter(w), curb = w.width / 2 + 1.1; // olay sağ şeritte: trafik soldan dolaşır, insanlar kaldırım yanında durur
      const at2 = (ds: number, lat: number) => T.poseAt(w, Math.max(1, Math.min(w.len - 1, s + ds)), dir, lat), c = at2(0, L), yaw = Math.atan2(c.dx, c.dz);
      if (!at && T.near(c.x, c.z, 16)) continue; // tam o sırada oradan araç geçiyorsa başka yer
      const sc: Scene = { kind, x: c.x, z: c.z, cars: [], people: [], props: [], zone: { x: c.x, z: c.z, yaw, hl: 8, hw: 1.3 }, gawkT: 2 };
      const prop = (type: number, ds: number, lat: number, dyaw = 0) => { const p = at2(ds, lat); sc.props.push({ type, x: p.x, z: p.z, y: this.G.H(p.x, p.z) + 0.04, yaw: yaw + dyaw, vx: 0, vz: 0, fall: 0, fdx: 0, fdz: 1, down: false }); };
      const who = (ds: number, lat: number, face: number, o: { shirt?: string; pants?: string; gest?: number; variant?: number; role?: 'worker' | 'police' } = {}) => { const p = at2(ds, lat); sc.people.push(T.addStander(p.x, p.z, face, o)); };
      if (kind === 0) {
        // kaza: arkadan çarpma. Öndeki araç çapraz durmuş, arkadaki burnunu ona dayamış; sürücüler kenarda tartışıyor
        const kA = Math.random(), mA = pickModel(kA < 0.55 ? 0 : kA < 0.75 ? 2 : 3), mB = pickModel(Math.random() < 0.3 ? 2 : 0), bike = Math.random() < 0.28;
        if (bike) { // motosikletli kaza: araç durmuş, motosiklet önünde yatıyor, sürücüsü ayakta
          const a = at2(-1.4, L + 0.1), b = at2(-1.4 + mA.len / 2 + 1.3, L - 0.35); sc.cars.push(T.addFixed(mA.kind, a.x, a.z, yaw + 0.08, null, { blink: 3, hurt: 0.25, model: mA.id, dents: [[0.35, 1, 0.13]] }), T.addFixed(5, b.x, b.z, yaw + 1.1, null, { hurt: 0.5, fallen: true }));
        } else {
          const a = at2(-0.65 + mA.len / 2 - 0.1, L + 0.25), b = at2(-0.65 - mB.len / 2 + 0.12, L - 0.1);
          sc.cars.push(T.addFixed(mA.kind, a.x, a.z, yaw + 0.3, null, { blink: 3, hurt: 0.3, model: mA.id, dents: [[0.3, -1, 0.2]] }), T.addFixed(mB.kind, b.x, b.z, yaw - 0.1, null, { blink: 3, smoke: true, hurt: 0.62, model: mB.id, dents: [[0.15, 1, 0.32], [-0.8, 0.85, 0.14]] }));
        }
        prop(2, -16, L); who(0.2, L + 2.3, yaw + Math.PI, { gest: 1 }); who(-1.3, L + 2.2, yaw, { gest: 1 });
        const g = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < g; i++) { const p = at2(-3 + i * 2.4 + Math.random(), curb + Math.random() * 1.2); who(-3 + i * 2.4, curb + 0.4 + Math.random() * 1.2, Math.atan2(c.x - p.x, c.z - p.z), { gest: i === 0 ? 2 : 0 }); }
        if (Math.random() < 0.6) { const pc = at2(-9.5, L + 0.2); sc.cars.push(T.addFixed(6, pc.x, pc.z, yaw + 0.06, null, { beacon: true })); who(-5.5, L + 2.2, yaw + 0.4, { role: 'police' }); }
        const z = at2(-6, L); sc.zone = { x: z.x, z: z.z, yaw, hl: 11.5, hw: 1.75 };
      } else if (kind === 1) {
        // yol çalışması: şerit konilerle kapatılmış, iki ucunda bariyer, içeride kazılmış zemin ve işçiler
        const half = 8, edge = L - 1.55, out = L + 1.5;
        for (let i = 0; i < 4; i++) prop(0, -half - 5 + i * 1.7, out - (out - edge) * (i / 3)); // girişte çapraz dizi
        for (let i = 0; i < 6; i++) prop(0, -half + 1.6 + i * 2.9, edge);
        prop(0, half + 1.6, edge + 1); prop(0, half + 2.6, out - 0.6);
        prop(1, -half + 0.4, L, Math.PI / 2 + 0.05); prop(1, half + 0.6, L, Math.PI / 2 - 0.04);
        who(-2, L + 0.7, yaw + 1.9, { role: 'worker' }); who(2.6, L - 0.3, yaw - 2.2, { role: 'worker', gest: 1 });
        sc.zone = { x: c.x, z: c.z, yaw, hl: half + 5.5, hw: 1.6 };
      } else {
        // arızalı araç: dörtlüler yanıyor, kaputtan duman, arkada reflektör, sürücü kenarda telefonda
        const a = at2(0, L + 0.35); sc.cars.push(T.addFixed([0, 0, 3, 4][Math.floor(Math.random() * 4)], a.x, a.z, yaw + (Math.random() - 0.5) * 0.08, null, { blink: 3, smoke: true, hurt: 0.7 }));
        prop(2, -13, L + 0.3); who(2.6, L + 2.4, yaw - 1.2, { gest: 2 });
        const z = at2(-5, L + 0.3); sc.zone = { x: z.x, z: z.z, yaw, hl: 9.5, hw: 1.3 };
      }
      T.zones.push(sc.zone); this.scenes.push(sc); this.dirty = true; this.onScene?.(kind, sc.x, sc.z); return true;
    }
    return false;
  }
  /** araçları oyuncunun darbesiyle olay yerinden çıktıysa trafik orayı kapalı saymaz; şeritte kalan reflektör yatar */
  private reopen(sc: Scene) {
    const Z = sc.zone, L = this.traffic.zones, i = L.indexOf(Z), s = Math.sin(Z.yaw), c = Math.cos(Z.yaw); if (i < 0) return;
    if (sc.cars.some((a) => { const dx = a.x - Z.x, dz = a.z - Z.z; return a.alive && Math.abs(dx * s + dz * c) < Z.hl + 1 && Math.abs(dz * s - dx * c) < Z.hw + 1.4; })) return;
    L.splice(i, 1); for (const p of sc.props) if (!p.down) { p.down = true; p.fdx = s; p.fdz = c; this.moving++; }
  }
  private remove(sc: Scene) {
    const T = this.traffic; for (const a of sc.cars) T.removeFixed(a); for (const p of sc.people) T.removeStander(p);
    const i = T.zones.indexOf(sc.zone); if (i >= 0) T.zones.splice(i, 1); this.scenes.splice(this.scenes.indexOf(sc), 1); this.dirty = true;
  }
  update(dt: number, car: PlayerLike) {
    const px = car.x, pz = car.z;
    for (const sc of [...this.scenes]) {
      const d = Math.hypot(sc.x - px, sc.z - pz); if (d > 430) { this.remove(sc); continue; }
      if (sc.kind !== 1) this.reopen(sc);
      sc.gawkT -= dt; if (sc.gawkT <= 0 && d < 220) { sc.gawkT = 4 + Math.random() * 3; if (sc.kind !== 1) this.traffic.gawk(sc.x, sc.z, 20, sc.kind === 0 ? 6 : 3); }
    }
    this.timer -= dt; if (this.timer <= 0) { this.timer = 7; if (this.scenes.length < this.max) { const r = Math.random(); if (this.spawn(r < 0.36 ? 0 : r < 0.7 ? 1 : 2, car)) this.timer = 25 + Math.random() * 30; } }
    // devrilen donanım: savrulur, yuvarlanır, durur
    if (this.moving) { let n = 0; for (const sc of this.scenes) for (const p of sc.props) { if (!p.down || p.fall >= 1 && Math.abs(p.vx) + Math.abs(p.vz) < 0.05) continue; n++; p.fall = Math.min(1, p.fall + dt * 3.2); p.x += p.vx * dt; p.z += p.vz * dt; const k = Math.exp(-dt * 3.2); p.vx *= k; p.vz *= k; p.y = this.G.H(p.x, p.z) + 0.04; } this.moving = n; this.dirty = true; }
    if (this.dirty) {
      this.dirty = false; const cnt = [0, 0, 0]; let np = 0;
      for (const sc of this.scenes) {
        for (const p of sc.props) {
          const m = this.meshes[p.type]; if (cnt[p.type] >= m.instanceMatrix.count) continue;
          this.q.setFromAxisAngle(this.up, p.yaw); if (p.fall > 0) { const e = 1 - (1 - p.fall) * (1 - p.fall); this.qa.setFromAxisAngle(this.A.set(p.fdz, 0, -p.fdx), 1.5 * e); this.q.premultiply(this.qa); }
          this.P.set(p.x, p.y + (p.fall > 0 ? 0.08 * p.fall : 0), p.z); this.M.compose(this.P, this.q, this.S); m.setMatrixAt(cnt[p.type]++, this.M);
        }
        if (sc.kind === 1 && np < 4) {
          const { x, z, yaw } = sc.zone, s = Math.sin(yaw), c = Math.cos(yaw), H = (a: number, b: number) => this.G.H(x + s * a - c * b, z + c * a + s * b), hf = H(5, 0), hb = H(-5, 0), hr = H(0, 1), hl = H(0, -1); // yama yokuşa ve yan eğime yatar
          this.q.setFromEuler(this.eu.set(-Math.atan2(hf - hb, 10), yaw, -Math.atan2(hr - hl, 2), 'YXZ')); this.P.set(x, Math.max((hf + hb) / 2, (hr + hl) / 2) + 0.05, z); this.M.compose(this.P, this.q, this.A.set(2.3, 1, 12)); this.patch.setMatrixAt(np++, this.M); }
      }
      this.meshes.forEach((m, i) => { m.count = cnt[i]; m.instanceMatrix.needsUpdate = true; }); this.patch.count = np; this.patch.instanceMatrix.needsUpdate = true;
    }
  }
}
