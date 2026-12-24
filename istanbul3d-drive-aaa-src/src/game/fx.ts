// Sürüş efektleri: lastik izi (yere serilen koyu şeritler) ve lastik dumanı. İkisi de sabit boyutlu halka tamponlardır.
import * as THREE from 'three';

const NQ = 700; // iz parçası sayısı
/** küçük zerreler: ıslak yolda tekerlekten kalkan su, yol dışında toz, egzoz. Her zerrenin boyu, ömrü ve saydamlığı ayrıdır */
export class Spray {
  readonly points: THREE.Points; private p: Float32Array; private v: Float32Array; private c: Float32Array; private s: Float32Array; private a: Float32Array; private life: Float32Array; private al: Float32Array; private gr: Float32Array; private h = 0; private live = 0; private debt = 0; amb = 1;
  constructor(private n: number) {
    this.p = new Float32Array(n * 3).fill(-999); this.v = new Float32Array(n * 3); this.c = new Float32Array(n * 4); this.s = new Float32Array(n); this.a = new Float32Array(n).fill(9); this.life = new Float32Array(n).fill(1); this.al = new Float32Array(n); this.gr = new Float32Array(n);
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d')!, g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,0.85)'); g.addColorStop(0.45, 'rgba(255,255,255,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64);
    const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); b.setAttribute('color', new THREE.BufferAttribute(this.c, 4)); b.setAttribute('aSize', new THREE.BufferAttribute(this.s, 1));
    const m = new THREE.PointsMaterial({ map: new THREE.CanvasTexture(cv), size: 1, sizeAttenuation: true, transparent: true, vertexColors: true, depthWrite: false }); m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aSize;').replace('gl_PointSize = size;', 'gl_PointSize = size * aSize;'); };
    this.points = new THREE.Points(b, m); this.points.frustumCulled = false; this.points.renderOrder = 6;
  }
  /** kind: 0 su, 1 egzoz, 2 toz; amt: bu karede kaç zerre (kesirli) */
  emit(x: number, y: number, z: number, vx: number, vz: number, kind: number, amt: number, wide = 0.7) {
    this.debt += amt; while (this.debt >= 1) {
      this.debt--; const i = this.h; this.h = (this.h + 1) % this.n; const o = i * 3, r = () => Math.random() - 0.5; this.p[o] = x + r() * wide * 2; this.p[o + 1] = y + Math.random() * 0.15; this.p[o + 2] = z + r() * wide * 2;
      const k = kind === 0 ? 0.42 : kind === 1 ? 0.3 : 0.25; this.v[o] = vx * k + r() * 1.2; this.v[o + 1] = kind === 0 ? 0.7 + Math.random() * 1.2 : 0.35 + Math.random() * 0.5; this.v[o + 2] = vz * k + r() * 1.2; this.a[i] = 0; this.life[i] = kind === 0 ? 0.45 + Math.random() * 0.4 : 0.8 + Math.random() * 0.8; this.al[i] = kind === 0 ? 0.17 : kind === 1 ? 0.13 : 0.26; this.s[i] = kind === 1 ? 0.25 : 0.5; this.gr[i] = kind === 0 ? 2.6 : kind === 1 ? 1.3 : 2.4;
      const q = kind === 0 ? [0.8, 0.83, 0.86] : kind === 1 ? [0.42, 0.42, 0.44] : [0.62, 0.53, 0.41]; this.c[i * 4] = q[0] * this.amb; this.c[i * 4 + 1] = q[1] * this.amb; this.c[i * 4 + 2] = q[2] * this.amb; this.live = 1;
    }
  }
  update(dt: number) {
    this.points.visible = this.live > 0; if (!this.live) return; let n = 0;
    for (let i = 0; i < this.n; i++) { if (this.a[i] >= this.life[i]) { this.c[i * 4 + 3] = 0; continue; } n++; this.a[i] += dt; const o = i * 3, k = Math.max(0, 1 - this.a[i] / this.life[i]), d = Math.exp(-dt * 2.2); this.v[o] *= d; this.v[o + 2] *= d; this.v[o + 1] -= dt * 1.1; this.p[o] += this.v[o] * dt; this.p[o + 1] += this.v[o + 1] * dt; this.p[o + 2] += this.v[o + 2] * dt; this.s[i] += this.gr[i] * dt; this.c[i * 4 + 3] = this.al[i] * k * Math.min(1, this.a[i] * 14); }
    this.live = n; const g = this.points.geometry.attributes; g.position.needsUpdate = g.color.needsUpdate = g.aSize.needsUpdate = true;
  }
}
export class SkidFx {
  /** ortam parlaklığı: gece duman parlamaz */
  amb = 1;
  readonly group = new THREE.Group();
  private pos = new Float32Array(NQ * 18); private mesh: THREE.Mesh; private head = 0; private last: (number[] | null)[] = [null, null];
  private NS = 90; private sp = new Float32Array(90 * 3); private sc = new Float32Array(90 * 4); private age = new Float32Array(90).fill(9); private sh = 0; private smoke: THREE.Points; private emit = 0;
  constructor() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x0c0c0d, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -10 }));
    this.mesh.frustumCulled = false; this.mesh.visible = false; this.mesh.renderOrder = 3; this.group.add(this.mesh);
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d')!; const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(this.sp, 3)); sg.setAttribute('color', new THREE.BufferAttribute(this.sc, 4));
    this.smoke = new THREE.Points(sg, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(cv), size: 2.4, sizeAttenuation: true, transparent: true, vertexColors: true, depthWrite: false }));
    this.smoke.frustumCulled = false; this.smoke.renderOrder = 6; this.group.add(this.smoke);
    for (let i = 0; i < this.NS; i++) this.sp[i * 3 + 1] = -999;
  }
  private shade = new Float32Array(90).fill(0.82);
  /** tek duman topağı (hasarlı motor dumanı için koyu) */
  puff(x: number, y: number, z: number, shade = 0.82) { const i = this.sh; this.sh = (this.sh + 1) % this.NS; this.sp[i * 3] = x; this.sp[i * 3 + 1] = y; this.sp[i * 3 + 2] = z; this.age[i] = 0; this.shade[i] = shade; }
  /** amount 0-1: kayma şiddeti. wheels: arka iki tekerleğin yerdeki konumu [[x,y,z],[x,y,z]], yan = arabanın sağ vektörü */
  update(dt: number, amount: number, wheels: number[][], rx: number, rz: number) {
    if (amount > 0.12) {
      for (let w = 0; w < 2; w++) {
        const p = wheels[w], l = this.last[w];
        if (l && Math.hypot(p[0] - l[0], p[2] - l[2]) < 3 && Math.hypot(p[0] - l[0], p[2] - l[2]) > 0.12) {
          const o = this.head * 18, hw = 0.11, a = this.pos; this.head = (this.head + 1) % NQ; this.mesh.visible = true;
          const A = [l[0] - rx * hw, l[1] + 0.03, l[2] - rz * hw], B = [l[0] + rx * hw, l[1] + 0.03, l[2] + rz * hw], C = [p[0] - rx * hw, p[1] + 0.03, p[2] - rz * hw], D = [p[0] + rx * hw, p[1] + 0.03, p[2] + rz * hw];
          a.set([...A, ...C, ...B, ...B, ...C, ...D], o); this.last[w] = p;
        } else if (!l || Math.hypot(p[0] - l[0], p[2] - l[2]) >= 3) this.last[w] = p;
      }
      this.mesh.geometry.attributes.position.needsUpdate = true;
      // duman
      this.emit += dt * 30 * amount;
      while (this.emit > 1) { this.emit -= 1; const w = wheels[(Math.random() * 2) | 0], i = this.sh; this.sh = (this.sh + 1) % this.NS; this.sp[i * 3] = w[0] + (Math.random() - 0.5) * 0.4; this.sp[i * 3 + 1] = w[1] + 0.25; this.sp[i * 3 + 2] = w[2] + (Math.random() - 0.5) * 0.4; this.age[i] = 0; this.shade[i] = 0.82; }
    } else this.last[0] = this.last[1] = null;
    let n = 0;
    for (let i = 0; i < this.NS; i++) {
      const a = (this.age[i] += dt); if (a > 1.6) { this.sc[i * 4 + 3] = 0; continue; } n++;
      this.sp[i * 3 + 1] += dt * 0.9; const k = 1 - a / 1.6;
      this.sc[i * 4] = this.sc[i * 4 + 1] = this.sc[i * 4 + 2] = this.shade[i] * this.amb; this.sc[i * 4 + 3] = (this.shade[i] < 0.5 ? 0.5 : 0.3) * k;
    }
    this.smoke.visible = n > 0; if (!n) return; // havada duman yoksa çizilmez
    this.smoke.geometry.attributes.position.needsUpdate = true; this.smoke.geometry.attributes.color.needsUpdate = true;
  }
}
