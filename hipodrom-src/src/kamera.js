import * as THREE from 'three';
import { F, aci } from './fizik.js';
import { O, spinaUzak, duvarUzak } from './olcu.js';

// Kamera: arabanın arkasında, spina tarafında ve hafif yukarıda. C ile görünüm değişir. Kazada enkazın çevresinde döner.
const MOD = [
  { geri: 4.5, yan: 1.45, yuk: 2.45, ileri: 10, bakYan: -1.9, bakYuk: 1.2 },
  { geri: 2.9, yan: 1.9, yuk: 2.2, ileri: 9, bakYan: -2.6, bakYuk: 1.05 },      // yakın: hedef görseldeki açı
  { geri: 13, yan: 0.5, yuk: 8.5, ileri: 13, bakYan: 0, bakYuk: 0.4 },
];
const N = { x: 0, z: 0, set(x, y, z) { this.x = x; this.z = z; } }, _h = new THREE.Vector3(), _b = new THREE.Vector3();
export class Kamera {
  constructor(kam) { this.kam = kam; this.mod = 0; this.th = null; this.p = new THREE.Vector3(); this.b = new THREE.Vector3(); this.t = 0; this.sars = 0; this.fov = 58; this.kazaA = 0; this.viraj = 0; this.kalk = 0; this.M = MOD; }
  degis() { this.mod = (this.mod + 1) % MOD.length; }
  /** b: oyuncu birimi; giris: geri sayımda 0→1 (kamera önden arkaya süzülür) */
  guncelle(b, dt, giris = 1, B = null) {
    this.t += dt; const M = MOD[this.mod], hz = Math.min(1, b.v / F.VMAX), k = this.kam;
    if (b.durum === 'kaza') {
      this.kazaA += dt * 0.22; const a = this.th + 2.6 + this.kazaA, R = 9.5;
      _h.set(b.ax + Math.sin(a) * R, 3.4, b.az + Math.cos(a) * R); _b.set(b.ax, 0.9, b.az);
      this.p.lerp(_h, 1 - Math.exp(-dt * 1.6)); this.b.lerp(_b, 1 - Math.exp(-dt * 4));
    } else {
      const e = 1 - giris, e2 = e * e * (3 - 2 * e), hedefTh = b.th + aci(b.psi - b.th) * 0.5 + e2 * 2.5;
      if (this.th === null) this.th = hedefTh; this.th += aci(hedefTh - this.th) * (1 - Math.exp(-dt * (giris < 1 ? 30 : 3.6)));
      // virajda kamera dışa geçer (metanın arkasında kalmasın), düzlükte spina tarafına döner
      const v0 = O.LA, v1 = O.LA + O.LB, hedefV = b.s > v0 - 34 && b.s < v1 + 8 ? 1 : 0; this.viraj += (hedefV - this.viraj) * (1 - Math.exp(-dt * 1.5));
      const s = Math.sin(this.th), c = Math.cos(this.th), geri = M.geri + e2 * 5, yuk = M.yuk + e2 * 2.2 + this.viraj * 0.35, yan = M.yan * (1 - 2.1 * this.viraj), bakYan = M.bakYan * (1 - 2.4 * this.viraj);
      _h.set(b.ax - s * geri + c * yan, yuk, b.az - c * geri - s * yan);
      const sb = Math.sin(this.th - e2 * 2.5), cb = Math.cos(this.th - e2 * 2.5), il = M.ileri * (1 - e2 * 0.8);
      _b.set(b.ax + sb * il + cb * bakYan * (1 - e2), M.bakYuk, b.az + cb * il - sb * bakYan * (1 - e2));
      // başka bir ekibin içine girme: yaklaştıkça yüksel
      let kalk = 0; if (B) for (const r of B) { if (r === b) continue; kalk = Math.max(kalk, 4.2 - Math.hypot(r.x - _h.x, r.z - _h.z), 3.4 - Math.hypot(r.ax - _h.x, r.az - _h.z)); }
      this.kalk += (Math.max(0, kalk) * 0.75 - this.kalk) * (1 - Math.exp(-dt * 5)); _h.y += this.kalk;
      if (this.p.lengthSq() === 0 || giris < 1) { this.p.copy(_h); this.b.copy(_b); } else { this.p.lerp(_h, 1 - Math.exp(-dt * 10)); this.b.lerp(_b, 1 - Math.exp(-dt * 12)); }
    }
    // duvarların ve spinanın içine girme
    let d = spinaUzak(this.p.x, this.p.z, N) - 1.4; if (d < 0) { this.p.x -= N.x * d; this.p.z -= N.z * d; }
    d = duvarUzak(this.p.x, this.p.z, N) - 1.0; if (d < 0) { this.p.x -= N.x * d; this.p.z -= N.z * d; }
    this.sars = Math.max(0, this.sars - dt * 2.2);
    const g = 0.012 * hz + this.sars * 0.12, t = this.t;
    k.position.set(this.p.x + Math.sin(t * 31) * g, this.p.y + Math.sin(t * 27.3 + 1) * g, this.p.z + Math.sin(t * 23.7 + 2) * g);
    k.lookAt(this.b);
    const hedefFov = 56 + 9 * hz * hz + (b.kamci > 0 ? 3 : 0); this.fov += (hedefFov - this.fov) * (1 - Math.exp(-dt * 3)); k.fov = this.fov; k.updateProjectionMatrix();
  }
}
