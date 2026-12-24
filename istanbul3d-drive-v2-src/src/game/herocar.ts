// Oyuncu arabasının görünümü: ayrıntılı sedan, köşe köşe göçen gövde (kıvrılan sac, çatlayan cam, sönen far, kopan ayna),
// süspansiyonla yatan gövde, çalışan silecekler, camda yağmur, toz ve ıslak dikiz aynaları.
import * as THREE from 'three';
import { buildCar, carStyle, windshield } from './cars';
import { bodyMaterial, paneMaterial, FL } from './carmat';
import { sedanInterior, steeringWheel, driverGeom, Dash, COCKPIT } from './interior';
import { partMaterial, sstep } from './carmodel';

const ID = 'sedan', D = carStyle(ID).d;
/** arabanın ölçüleri: dingil yerleri, iz genişliği, tekerlek yarıçapı, yarı boy */
export const HERO = { zf: D.z[0], zr: D.z[1], track: D.pivot!, r: D.r, hl: D.hl, hw: D.hw };
/** aynanın kapladığı kutu ve kopunca çekileceği yer */
const MIR = { x: 0.862, y0: 0.93, y1: 1.13, z0: 0.62, z1: 0.86, to: [0.84, 0.95, 0.73] };
const vh = (x: number, y: number, z: number) => { const v = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return v - Math.floor(v); };
interface Skin { g: THREE.BufferGeometry; base: Float32Array; mat: ArrayLike<number>; hurt: Float32Array | null }

export class HeroCar {
  /** gövdeyle birlikte yatan iç mekân */
  readonly shell = new THREE.Group(); readonly dash = new Dash(); readonly body: THREE.Mesh; private pane: THREE.Mesh; private skins: Skin[] = []; private mats: ReturnType<typeof bodyMaterial>[] = [];
  private rim: THREE.Mesh; private driver: THREE.Mesh; /** gövdede göçük, çizik, kırık far ya da kopuk ayna var */ dented = false; private wipe: THREE.Mesh; private wp = 0; private wOn = 0; private t = 0; private wpU = new THREE.Vector4(0, 0, 0, 1);
  /** ayna düzlemleri (sürücü kamerasında gerçek görüntü): iç, sol, sağ */
  readonly mirrors: THREE.Mesh[] = []; mirrorOut = [false, false];
  constructor(paint: string, parent: THREE.Object3D) {
    const m = buildCar(ID, 2, { hero: true }), P = new THREE.Color(paint), bm = bodyMaterial(D, true, false), pm = paneMaterial(D, false, true);
    { const c = m.body.attributes.color.array as Float32Array, a = m.body.attributes.aMat.array; for (let i = 0; i < c.length / 3; i++) if (a[i * 4 + 2] === 1) { c[i * 3] *= P.r; c[i * 3 + 1] *= P.g; c[i * 3 + 2] *= P.b; } }
    for (const g of [m.body, m.glass!]) {
      const n = g.attributes.position.count, h = new Float32Array(n * 2), p = g.attributes.position.array, q = g.attributes.normal.array; for (let i = 0; i < n; i++) h[i * 2 + 1] = q[i * 3 + 2] > 0.25 && p[i * 3 + 2] > 0 ? 1 : 0; // ön cam işareti
      g.setAttribute('aHero', new THREE.BufferAttribute(h, 2)); this.skins.push({ g, base: new Float32Array(p as Float32Array), mat: g.attributes.aMat.array, hurt: h });
    }
    this.mats = [bm, pm] as never; bm.live.uWp.value = pm.live.uWp.value = this.wpU; this.body = new THREE.Mesh(m.body, bm); this.pane = new THREE.Mesh(m.glass!, pm); this.pane.renderOrder = 6; this.body.castShadow = this.body.receiveShadow = this.pane.receiveShadow = true; this.body.frustumCulled = this.pane.frustumCulled = false; parent.add(this.body, this.pane, this.shell);
    const im = partMaterial(); im.envMapIntensity = 0.55; const add = (g: THREE.BufferGeometry) => { const q = new THREE.Mesh(g, im); q.receiveShadow = true; this.shell.add(q); return q; };
    { const g = add(sedanInterior(false)).geometry; this.skins.push({ g, base: new Float32Array(g.attributes.position.array as Float32Array), mat: g.attributes.aMat.array, hurt: null }); } // iç döşeme de sacla birlikte içeri girer
    this.driver = add(driverGeom()); this.rim = add(steeringWheel()); this.rim.position.set(COCKPIT.wx, COCKPIT.wy, COCKPIT.wz); this.shell.add(this.dash.group);
    this.wipe = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.5, side: THREE.DoubleSide })); this.wipe.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(2 * 2 * 12 * 6 * 3), 3)); this.wipe.frustumCulled = false; this.shell.add(this.wipe); this.wipers(0);
    // aynalar: arka görüntü dokusunun ilgili bölümü (u ters: ayna)
    const mir = (w: number, h: number, x: number, y: number, z: number, ry: number, u0: number, u1: number, v0: number, v1: number) => { const g = new THREE.PlaneGeometry(w, h).rotateY(Math.PI), uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, u1 + (u0 - u1) * uv.getX(i), v0 + (v1 - v0) * uv.getY(i)); g.rotateY(ry).translate(x, y, z); const q = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xffffff })); q.visible = false; this.shell.add(q); this.mirrors.push(q); };
    mir(0.225, 0.05, 0, 1.315, 0.1815, 0.0, 0.24, 0.76, 0.18, 0.72); mir(0.15, 0.088, 0.96, 1.03, 0.6925, 0, 0.6, 1, 0.05, 0.8); mir(0.15, 0.088, -0.96, 1.03, 0.6925, 0, 0, 0.4, 0.05, 0.8);
  }
  /** silecekler: iki kol, ön camın yüzeyini izleyerek 0–1 arası açıyla süpürür */
  private wipers(k: number) {
    const F = windshield(ID), a = this.wipe.geometry.attributes.position as THREE.BufferAttribute, o = a.array as Float32Array; let n = 0;
    for (const px of [0.6, -0.06]) for (const [r0, r1, w, up] of [[0.12, 0.6, 0.011, 0.012], [0, 0.36, 0.008, 0.026]]) {
      const th = 0.06 + k * 1.62, P = (i: number, s: number) => { const r = r0 + ((r1 - r0) * i) / 12, c = Math.cos(th), q = Math.sin(th); return F(px - c * r + q * w * s, 0.012 + q * r + c * w * s, up); };
      for (let i = 0; i < 12; i++) { const A = P(i, -1), B = P(i, 1), C = P(i + 1, 1), E = P(i + 1, -1); for (const v of [A, B, C, A, C, E]) { o[n++] = v[0]; o[n++] = v[1]; o[n++] = v[2]; } }
    }
    a.needsUpdate = true; this.wipe.geometry.computeVertexNormals();
  }
  /** gövdeyi çarpma yerinden içe göçertir. lx, lz: temas (x sola, z ileri); (dx, dz): itme yönü; depth: derinlik (m) */
  dent(lx: number, lz: number, dx: number, dz: number, depth: number, radius: number) {
    const r2 = radius * radius, front = Math.abs(dz) > Math.abs(dx), lim = front ? 0.42 : 0.19, sd = Math.random() * 9;
    for (const s of this.skins) {
      const pos = s.g.attributes.position.array as Float32Array, b = s.base, n = pos.length / 3; let any = false;
      for (let i = 0; i < n; i++) {
        if (s.mat[i * 4 + 3] < -0.5) continue; const o = i * 3, x = b[o], y = b[o + 1], z = b[o + 2], ex = x - lx, ez = z - lz, d2 = ex * ex + ez * ez; if (!s.hurt && !front && Math.abs(x) > 0.66 && x * lx > 0 && Math.abs(ez) < 1.4) { const q = Math.min(0.25, depth * 1.25) * Math.sign(dx); if (Math.abs(pos[o] + q - x) < 0.27) { pos[o] += q; any = true; } continue; } // kapı döşemesi bütünüyle içeri itilir
        if (d2 > r2) continue;
        const k = (1 - d2 / r2) ** 2, hi = sstep(0.98, 1.3, y), low = 1 - 0.35 * sstep(0.42, 0.22, y), f = (k * depth * (0.94 + 0.24 * Math.sin(x * 9 + sd) * Math.cos(y * 10 + z * 8 + sd)) + (s.mat[i * 4 + 3] === 1 ? 0.02 * Math.min(1, depth * 9) * k * (1 - sstep(0.7, 0.9, y)) : 0)) * (1 - 0.65 * hi) * low * (s.hurt ? 1 : 1.3);
        let px = pos[o] + dx * f, pz = pos[o + 2] + dz * f, py = pos[o + 1] + depth * k * (0.35 + 0.65 * Math.sin(ez * 12 + ex * 5 + sd)) * 0.55 * sstep(0.55, 0.85, y) * (1 - hi);
        const ox = px - x, oz = pz - z, ol = Math.hypot(ox, oz); const lm = s.hurt ? lim : lim + 0.05; if (ol > lm) { px = x + (ox / ol) * lm; pz = z + (oz / ol) * lm; } py = Math.max(y - 0.12, Math.min(y + 0.17, py));
        pos[o] = px; pos[o + 1] = py; pos[o + 2] = pz; if (s.hurt) s.hurt[i * 2] = Math.max(s.hurt[i * 2], k * Math.min(1, depth * 6.5)); any = true;
      }
      if (any) { s.g.attributes.position.needsUpdate = true; if (s.hurt) s.g.attributes.aHero.needsUpdate = true; this.dented = true; }
    }
  }
  /** yan panelde uzun sürtünme izi: boya soyulur, sac biraz içeri girer. side: +1 sol, −1 sağ */
  scratch(side: number, z0: number, z1: number, amt: number) {
    const s = this.skins[0], H = s.hurt!, n = H.length / 2, a = Math.min(z0, z1), e = Math.max(z0, z1); for (let i = 0; i < n; i++) { if (s.mat[i * 4 + 3] < -0.5) continue; const o = i * 3, y = s.base[o + 1], z = s.base[o + 2]; if (s.base[o] * side < 0.72 || y > 0.86 || y < 0.36 || z < a || z > e) continue; const w = Math.max(0, 1 - Math.abs(y - 0.62 - 0.05 * Math.sin(z * 3)) / 0.2); H[i * 2] = Math.min(0.62, H[i * 2] + amt * w * (0.5 + vh(0, Math.floor(y * 40), 3))); } s.g.attributes.aHero.needsUpdate = true; this.dented = true;
  }
  /** far/stop söner: 0 ön sol, 1 ön sağ, 2 arka sol, 3 arka sağ */
  breakLamp(i: number) { const s = this.skins[0], H = s.hurt!, sx = i % 2 ? -1 : 1, sz = i < 2 ? 1 : -1; for (let k = 0; k < H.length / 2; k++) { const c = s.mat[k * 4 + 2]; if ((c === 2 || c === 3 || c === 6 || c === 7 || c === 9) && s.base[k * 3] * sx > 0.02 && s.base[k * 3 + 2] * sz > 1) H[k * 2] = 1; } s.g.attributes.aHero.needsUpdate = true; this.dented = true; }
  dropMirror(side: 0 | 1) {
    const sx = side ? -1 : 1, s = this.skins[0], pos = s.g.attributes.position.array as Float32Array, b = s.base; this.mirrorOut[side] = true;
    for (let i = 0; i < pos.length; i += 3) if (b[i] * sx > MIR.x && b[i + 1] > MIR.y0 && b[i + 1] < MIR.y1 && b[i + 2] > MIR.z0 && b[i + 2] < MIR.z1) { pos[i] = sx * MIR.to[0]; pos[i + 1] = MIR.to[1]; pos[i + 2] = MIR.to[2]; } s.g.attributes.position.needsUpdate = true; this.dented = true;
  }
  repair() { this.mirrorOut = [false, false]; if (!this.dented) return; this.dented = false; for (const s of this.skins) { (s.g.attributes.position.array as Float32Array).set(s.base); s.g.attributes.position.needsUpdate = true; if (s.hurt) { for (let i = 0; i < s.hurt.length; i += 2) s.hurt[i] = 0; s.g.attributes.aHero.needsUpdate = true; } } }
  sync(o: { brake: boolean; rev: boolean; hazard: boolean; spin: number; steer: number; pitch: number; roll: number; heave: number; dirt: number; inside: boolean; rain: number; night: number; speed: number; dt: number }) {
    this.t += o.dt; const bl = o.hazard && (this.t * 1.45) % 1 < 0.5, f = (o.brake ? FL.brake : 0) + (o.rev ? FL.rev : 0) + (bl ? FL.left + FL.right : 0);
    for (const m of this.mats) { m.live.aDyn.value.set(f, o.spin % 6.28319, o.steer, 0); m.live.aBody.value.set(o.pitch, o.roll, o.heave, 0); m.live.uDirt.value = o.dirt; }
    this.shell.rotation.set(o.pitch, 0, o.roll); this.shell.position.y = o.heave; this.rim.rotation.set(COCKPIT.tilt, 0, o.steer * 8, 'XYZ'); this.driver.visible = !o.inside;
    // silecekler: yağmurun şiddetine göre hız; yağmur dinince yerine döner
    if (o.rain > 0.06 || this.wOn > 0) { const sp = o.rain > 0.55 ? 2.1 : 1.35, a = this.wp; this.wp += o.dt * sp; this.wOn = o.rain > 0.06 ? 1 : this.wOn; if (o.rain <= 0.06 && Math.floor(this.wp / 2) > Math.floor(a / 2)) { this.wOn = 0; this.wp = 0; } this.wipers(0.5 - 0.5 * Math.cos((this.wp % 2) * Math.PI)); }
    this.wpU.set(this.wp % 2, this.wOn, o.rain, 1 - 0.88 * o.night);
  }
}
/** dikiz aynaları: arkaya bakan ikinci kamera, küçük bir görüntüye çizilir (yalnız bilgisayarda, sürücü kamerasında) */
export class RearView {
  readonly cam = new THREE.PerspectiveCamera(22, 3, 0.2, 260); private rt = new THREE.WebGLRenderTarget(960, 320, { type: THREE.HalfFloatType, samples: 2 }); private n = 0; private v = new THREE.Vector3(); private e = new THREE.Vector3();
  constructor(private hero: HeroCar, private obj: THREE.Object3D) { for (const m of hero.mirrors) { const q = m.material as THREE.MeshBasicMaterial; q.map = this.rt.texture; q.needsUpdate = true; } }
  aim() { this.obj.updateMatrixWorld(true); this.v.set(0, 1.12, -2.35); this.obj.localToWorld(this.v); this.e.set(0, 0.75, -14); this.obj.localToWorld(this.e); this.cam.position.copy(this.v); this.cam.lookAt(this.e); this.cam.updateMatrixWorld(); }
  render(r: THREE.WebGLRenderer, scene: THREE.Scene, on: boolean) {
    const H = this.hero; H.mirrors.forEach((m, i) => (m.visible = on && !(i && H.mirrorOut[i - 1]))); if (!on || this.n++ % 2) return; this.aim();
    const a = r.shadowMap.autoUpdate, t = r.getRenderTarget(); for (const m of H.mirrors) m.visible = false; r.shadowMap.autoUpdate = false; r.setRenderTarget(this.rt); r.render(scene, this.cam); r.setRenderTarget(t); r.shadowMap.autoUpdate = a; H.mirrors.forEach((m, i) => (m.visible = !(i && H.mirrorOut[i - 1])));
  }
}
