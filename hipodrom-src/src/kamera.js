import * as THREE from 'three';
import { F, aci } from './fizik.js';
import { O, spinaUzak, duvarUzak, turFark } from './olcu.js';

// Kamera: arabanın arkasında, spina tarafında ve hafif yukarıda. C ile görünüm değişir. Kazada enkazın çevresinde döner.
// Geri sayımda önce kapıların önünden bakar, son iki saniyede kapının içine, arabanın arkasına geçer.
const MOD = [
  { geri: 3.7, yan: 1.7, yuk: 2.3, ileri: 9.5, bakYan: -2.3, bakYuk: 1.1 },      // yakın: hedef görseldeki açı
  { geri: 5.6, yan: 1.3, yuk: 2.9, ileri: 11, bakYan: -1.4, bakYuk: 1.15 },
  { geri: 13, yan: 0.5, yuk: 8.5, ileri: 13, bakYan: 0, bakYuk: 0.4 },
];
const N = { x: 0, z: 0, set(x, y, z) { this.x = x; this.z = z; } }, _h = new THREE.Vector3(), _b = new THREE.Vector3(), HV = Math.PI * O.RY / 2, MN = O.SN + HV, MS = O.SS + HV;
export class Kamera {
  constructor(kam) { this.kam = kam; this.mod = 0; this.p = new THREE.Vector3(); this.b = new THREE.Vector3(); this.t = 0; this.sars = 0; this.fov = 58; this.M = MOD; this.sifirla(); }
  sifirla() { this.th = null; this.p.set(0, 0, 0); this.kazaA = 0; this.viraj = 0; this.kalk = 0; this.icerde = false; }
  degis() { this.mod = (this.mod + 1) % MOD.length; }
  /** b: oyuncu birimi; y: yarış (geri sayım için); B: bütün birimler */
  guncelle(b, dt, y, B = null) {
    this.t += dt; const M = MOD[this.mod], hz = Math.min(1, b.v / F.VMAX), k = this.kam, geriS = y.durum === 'geri' ? y.geri : 0;
    if (geriS > 2.1) {                                              // kapıların önünden, yavaşça yaklaşarak
      const a = Math.min(1, Math.max(0, (5.6 - geriS) / 3.5)), yan = b.x < 0 ? 1 : -1;
      this.p.set(b.x + yan * (11 - 4 * a), 1.9 + 0.5 * a, O.ZK + 27 - 9 * a); this.b.set(b.x, 2.3, O.ZK - 1); this.th = null; this.icerde = false;
    } else if (b.durum === 'kaza') {
      this.kazaA += dt * 0.22; const a = (this.th ?? 0) + 2.6 + this.kazaA, R = 9.5;
      _h.set(b.ax + Math.sin(a) * R, 3.4, b.az + Math.cos(a) * R); _b.set(b.ax, 0.9, b.az);
      this.p.lerp(_h, 1 - Math.exp(-dt * 1.6)); this.b.lerp(_b, 1 - Math.exp(-dt * 4));
    } else {
      const hedefTh = b.th + aci(b.psi - b.th) * 0.5, ilk = this.th === null || !this.icerde;
      if (this.th === null) this.th = hedefTh; this.th += aci(hedefTh - this.th) * (1 - Math.exp(-dt * 3.6));
      // virajda kamera dışa geçer (metanın arkasında kalmasın), düzlükte spina tarafına döner
      const basta = b.tur === 0 && b.z < O.SPK && b.P < O.SW, dn = turFark(b.s, MN), ds = turFark(b.s, MS);
      const hedefV = !basta && (dn > -(HV + 34) && dn < HV + 8 || ds > -(HV + 34) && ds < HV + 8) ? 1 : 0; this.viraj += (hedefV - this.viraj) * (1 - Math.exp(-dt * 1.5));
      const ic = b.z < O.ZK + 1.5, s = Math.sin(this.th), c = Math.cos(this.th), geri = ic ? Math.min(M.geri, 3.9) : M.geri, yuk = (ic ? Math.min(M.yuk, 2.5) : M.yuk) + this.viraj * 0.35, yan = M.yan * (1 - 2.1 * this.viraj), bakYan = M.bakYan * (1 - 2.4 * this.viraj);
      _h.set(b.ax - s * geri + c * yan, yuk + b.hop * 0.5, b.az - c * geri - s * yan);
      _b.set(b.ax + s * M.ileri + c * bakYan, M.bakYuk, b.az + c * M.ileri - s * bakYan);
      // başka bir ekibin içine girme: yaklaştıkça yüksel
      let kalk = 0; if (B && !ic) for (const r of B) { if (r === b) continue; kalk = Math.max(kalk, 4.2 - Math.hypot(r.x - _h.x, r.z - _h.z), r.durum === 'kaza' ? 0 : 3.4 - Math.hypot(r.ax - _h.x, r.az - _h.z)); }
      this.kalk += (Math.max(0, kalk) * 0.75 - this.kalk) * (1 - Math.exp(-dt * 5)); _h.y += this.kalk;
      if (ilk) { this.p.copy(_h); this.b.copy(_b); this.icerde = true; } else { this.p.lerp(_h, 1 - Math.exp(-dt * 10)); this.b.lerp(_b, 1 - Math.exp(-dt * 12)); }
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
