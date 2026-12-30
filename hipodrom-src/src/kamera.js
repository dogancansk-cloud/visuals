import * as THREE from 'three';
import { F, aci } from './fizik.js';
import { O, spinaUzak, duvarUzak, turFark } from './olcu.js';

// Kamera. Sürerken hep arabanın arkasındadır ama çakılı durmaz: atların adımıyla sarsılır, virajda gecikir ve yatar,
// hızlanınca geride kalır, çarpışmada sallanır. Sarsıntının ölçüsü Ben-Hur'un (1959) yarış sahnesinden alındı:
// görüntü dörtnal ritmiyle saniyede ≈3 kez, kare boyunun ortalama %0,8'i kadar zıplar; sert anlarda %2.
// Özel anlarda film gibi keser: geri sayımda kapılar ve parmaklığın ardındaki atlar, kazada pist kenarından alçak çekim, bitişte önden.
// C ile açı değişir: arkadan (bütün araba ve dört at görünür) → omuz üstü → yüksek.
const MOD = [
  // geri: durağanken arabanın ne kadar gerisinde (hızlandıkça kamera geride kalır: 15 m/sn'de arkadan açıda +2 m); sert: izleme sıkılığı
  { geri: 3.25, yan: 1.05, yuk: 2.55, ileri: 7.5, bakYan: -0.7, bakYuk: 1.25, fov: 52, sars: 1, sert: 7.5 },
  { geri: 1.15, yan: 0.75, yuk: 2.35, ileri: 9, bakYan: -0.2, bakYuk: 1.5, fov: 58, sars: 1.2, sert: 26 },
  { geri: 13, yan: 0.5, yuk: 8.5, ileri: 13, bakYan: 0, bakYuk: 0.4, fov: 54, sars: 0.45, sert: 6 },
];
const N = { x: 0, z: 0, set(x, y, z) { this.x = x; this.z = z; } }, _h = new THREE.Vector3(), _b = new THREE.Vector3(), HV = Math.PI * O.RY / 2, MN = O.SN + HV, MS = O.SS + HV, PI2 = Math.PI * 2;
const yum = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, sik = (x, a, b) => Math.min(b, Math.max(a, x));
// yumuşak rastgele dalga (−1…1); s: ayrı dizi numarası
const kar = n => { const s = Math.sin(n * 127.1) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
const gur = (x, s) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return kar(i + s * 57) * (1 - u) + kar(i + 1 + s * 57) * u; };

export class Kamera {
  constructor(kam) { this.kam = kam; this.mod = 0; this.p = new THREE.Vector3(); this.b = new THREE.Vector3(); this.kp = new THREE.Vector3(); this.t = 0; this.sars = 0; this.fov = 54; this.M = MOD; this.bulanik = 0; this.sifirla(); }
  sifirla() {
    this.th = null; this.p.set(0, 0, 0); this.viraj = 0; this.kalk = 0; this.cekim = ''; this.cekT = 0; this.kazaA = 0; this.bitT = 0;
    this.faz = 0; this.yay = 0; this.yayV = 0; this.tumT = 0.5; this.yat = 0; this.gerU = 0; this.v0 = 0; this.ivme = 0; this.rs = 1;
  }
  degis() { this.mod = (this.mod + 1) % MOD.length; this.cekim = ''; }
  /** Yeni çekime geçildi mi? (geçildiyse kamera yumuşatmadan yerine oturur) */
  kes(ad) { if (this.cekim === ad) return false; this.cekim = ad; this.cekT = 0; return true; }
  /** b: oyuncu birimi; y: yarış (geri sayım için); B: bütün birimler */
  guncelle(b, dt, y, B = null) {
    this.t += dt; this.cekT += dt;
    const M = MOD[this.mod], hz = Math.min(1, b.v / F.VMAX), k = this.kam, geriS = y.durum === 'geri' ? y.geri : 0, t = this.t;
    let fovH = M.fov + 7 * hz * hz + (b.kamci > 0 ? 3 : 0), sarsK = M.sars, kesti = false, bulanik = 0;
    this.ivme += ((dt > 0 ? (b.v - this.v0) / dt : 0) - this.ivme) * (1 - Math.exp(-dt * 5)); this.v0 = b.v;
    this.bitT = b.durum === 'bitti' ? this.bitT + dt : 0;
    if (geriS > 3.55) {                                             // 1. çekim: kapıların önünden, yavaşça yaklaşarak
      kesti = this.kes('kapi'); const a = sik((5.6 - geriS) / 2.05, 0, 1), yan = b.x < 0 ? 1 : -1;
      this.p.set(b.x + yan * (11 - 3 * a), 1.9 + 0.4 * a, O.ZK + 27 - 6 * a); this.b.set(b.x, 2.3, O.ZK - 1); this.th = null; fovH = 52; sarsK = 0.12;
    } else if (geriS > 2.1) {                                       // 2. çekim: parmaklığın ardında bekleyen atlar (uzun mercek)
      kesti = this.kes('parmak'); const a = (3.55 - geriS) / 1.45;
      this.p.set(b.x + 1.7 - 0.5 * a, 1.2, O.ZK + 5.4 - 0.8 * a); this.b.set(b.x - 0.15, 1.6, O.ZK - 2.6); this.th = null; fovH = 34; sarsK = 0.1;
    } else if (b.durum === 'kaza') {
      if (this.kes('kaza')) {                                       // 3. çekim: pist kenarında alçak, sabit; enkaz önünden kayarak geçer
        kesti = true; const kz = b.kaza, sp = Math.sin(kz.psi), cp = Math.cos(kz.psi), ic = spinaUzak(b.ax, b.az, N), dis = duvarUzak(b.ax, b.az, N);
        const sol = ic > 7.5 ? 1 : -1, uzak = Math.min(10, (sol > 0 ? ic : dis) - 1.7), ileri = 2.5 + kz.hiz0 * 0.5;
        this.kp.set(b.ax + sp * ileri + cp * sol * uzak, 1.15, b.az + cp * ileri - sp * sol * uzak); this.p.copy(this.kp); this.b.set(b.ax, 0.9, b.az);
      }
      if (this.cekT < 2.6) { this.b.lerp(_b.set(b.ax, 0.85, b.az), 1 - Math.exp(-dt * 9)); fovH = 40 - 5 * this.cekT / 2.6; sarsK = 0.18; }
      else {                                                        // sonra enkazın çevresinde yavaşça döner
        if (this.kazaA === 0) { this.kazaA = Math.atan2(this.p.x - b.ax, this.p.z - b.az) + 0.9; kesti = true; }
        this.kazaA += dt * 0.2; const R = 8.2;
        _h.set(b.ax + Math.sin(this.kazaA) * R, 2.9, b.az + Math.cos(this.kazaA) * R); _b.set(b.ax, 0.8, b.az);
        if (kesti) { this.p.copy(_h); this.b.copy(_b); } else { this.p.lerp(_h, 1 - Math.exp(-dt * 1.6)); this.b.lerp(_b, 1 - Math.exp(-dt * 4)); }
        fovH = 50; sarsK = 0.1;
      }
    } else if (b.durum === 'bitti' && this.bitT < 4.6) {            // 4. çekim: bitişte önden; atlar kameraya doğru koşar
      kesti = this.kes('bitis'); const s = Math.sin(b.th), c = Math.cos(b.th), a = this.bitT / 4.6, on = 12.5 - 3.5 * a, yan = 2.6;
      _h.set(b.x + s * on + c * yan, 1.25 + 0.3 * a, b.z + c * on - s * yan);
      let kalk = 0; if (B) for (const r of B) { if (r === b) continue; kalk = Math.max(kalk, 4.6 - Math.hypot(r.x - _h.x, r.z - _h.z), r.durum === 'kaza' ? 0 : 3.6 - Math.hypot(r.ax - _h.x, r.az - _h.z)); }      // önünden geçen ekibin içinde kalma
      this.kalk += (Math.max(0, kalk) * 0.8 - this.kalk) * (1 - Math.exp(-dt * 5)); _h.y += this.kalk;
      this.p.copy(_h); this.b.set(b.x + s * 1.2, 1.55, b.z + c * 1.2); fovH = 38; sarsK = 0.55; bulanik = 0.5 * hz * hz; this.th = null;
    } else {                                                        // sürüş: arkadan
      kesti = this.kes('surus');
      const hedefTh = b.th + aci(b.psi - b.th) * 0.5, ilk = this.th === null;
      if (ilk) { this.th = hedefTh; this.gerU = 0; }
      this.th += aci(hedefTh - this.th) * (1 - Math.exp(-dt * 2.7));        // dönüşü gecikerek izler: virajda ekip yandan görünür
      // virajda kamera dışa geçer (metanın arkasında kalmasın), düzlükte spina tarafına döner
      const basta = b.tur === 0 && b.z < O.SPK && b.P < O.SW, dn = turFark(b.s, MN), ds = turFark(b.s, MS);
      const hedefV = !basta && (dn > -(HV + 34) && dn < HV + 8 || ds > -(HV + 34) && ds < HV + 8) ? 1 : 0; this.viraj += (hedefV - this.viraj) * (1 - Math.exp(-dt * 1.5));
      // hızlanınca geride kalır, dizgin çekilince yaklaşır
      this.gerU += (sik(this.ivme * 0.11, -0.7, 1.1) - this.gerU) * (1 - Math.exp(-dt * 2.2));
      const ic = b.z < O.ZK + 1.5, s = Math.sin(this.th), c = Math.cos(this.th), kap = yum(O.ZK + 1.5, O.ZK + 14, b.z);
      // yavaşken biraz daha geride durur: tekerler karenin altından taşmasın (hızlanınca kamera zaten geride kalır)
      const temel = M.geri + (this.mod === 0 ? 0.65 * (1 - yum(3, 11, b.v)) : 0), geri = Math.min(temel, 3.9) + (temel - Math.min(temel, 3.9)) * kap + this.gerU * (0.4 + 0.6 * kap), yuk = Math.min(M.yuk, 2.5) + (M.yuk - Math.min(M.yuk, 2.5)) * kap + this.viraj * 0.35 + gur(t * 0.17, 8) * 0.07;
      const yan = M.yan * (1 - 2.1 * this.viraj) + gur(t * 0.21, 7) * 0.16 * kap, bakYan = M.bakYan * (1 - 2.4 * this.viraj);
      _h.set(b.ax - s * geri + c * yan, yuk + b.hop * 0.5, b.az - c * geri - s * yan);
      _b.set(b.ax + s * M.ileri + c * bakYan, M.bakYuk, b.az + c * M.ileri - s * bakYan);
      // başka bir ekibin içine girme: yaklaştıkça yüksel
      let kalk = 0; if (B && !ic) for (const r of B) { if (r === b) continue; kalk = Math.max(kalk, 4.2 - Math.hypot(r.x - _h.x, r.z - _h.z), r.durum === 'kaza' ? 0 : 3.4 - Math.hypot(r.ax - _h.x, r.az - _h.z)); }
      this.kalk += (Math.max(0, kalk) * 0.75 - this.kalk) * (1 - Math.exp(-dt * 5)); _h.y += this.kalk;
      if (ilk || kesti) { this.p.copy(_h); this.b.copy(_b); } else { this.p.lerp(_h, 1 - Math.exp(-dt * M.sert)); this.b.lerp(_b, 1 - Math.exp(-dt * (M.sert + 1.5))); }
      bulanik = hz * hz * (this.mod === 2 ? 0.5 : 1);
    }
    // duvarların ve spinanın içine girme
    let d = spinaUzak(this.p.x, this.p.z, N) - 1.4; if (d < 0) { this.p.x -= N.x * d; this.p.z -= N.z * d; }
    d = duvarUzak(this.p.x, this.p.z, N) - 1.0; if (d < 0) { this.p.x -= N.x * d; this.p.z -= N.z * d; }

    // --- sarsıntı (dönme olarak): adım ritmi + pürüz + tümsek + çarpışma
    this.sars = Math.max(0, this.sars - dt * 2.2);
    const kosu = yum(1.5, 9, b.v) * (b.durum === 'kaza' ? 0 : 1), sr = this.sars;
    this.faz += dt * (1.55 + 0.95 * hz) * (b.v > 1 ? 1 : 0); const f = this.faz * PI2;
    this.tumT -= dt * (0.4 + 1.6 * hz); if (this.tumT <= 0) { this.tumT = 0.3 + (kar(t * 3.1) * 0.5 + 0.5) * 1.2; this.yayV += (0.13 + 0.26 * Math.abs(kar(t * 7.7))) * kosu * (kar(t * 5.3) > -0.3 ? -1 : 1); }
    this.yayV += (-this.yay * 900 - this.yayV * 22) * Math.min(dt, 0.03); this.yay += this.yayV * Math.min(dt, 0.03);      // tümsek: sönümlü yay
    this.rs += ((kesti ? 0 : 1) - this.rs) * (kesti ? 1 : 1 - Math.exp(-dt * 6));
    const g = sarsK * this.rs;
    let pit = ((0.0080 * Math.sin(f) + 0.0045 * Math.sin(2 * f + 0.9)) * kosu + gur(t * 9.3, 1) * 0.0045 * hz + this.yay) * g + gur(t * 23, 4) * 0.03 * sr;
    let yaw = ((0.0030 * Math.sin(f * 0.5 + 0.6)) * kosu + gur(t * 7.1, 2) * 0.003 * hz) * g + gur(t * 19, 5) * 0.022 * sr;
    let rol = ((0.0040 * Math.sin(f * 0.5 + 2.1)) * kosu + gur(t * 8.2, 3) * 0.004 * hz) * g + gur(t * 17, 6) * 0.03 * sr;
    this.yat += (sik(b.donus * 0.06 * hz, -0.055, 0.055) * (this.cekim === 'surus' ? 1 : 0) - this.yat) * (1 - Math.exp(-dt * 3));
    k.position.set(this.p.x, this.p.y + 0.03 * Math.sin(f) * kosu * g, this.p.z);
    k.lookAt(this.b); k.rotateX(pit); k.rotateY(yaw); k.rotateZ(rol + this.yat);
    this.son = pit;                                                  // deneme için: son karedeki dikey sarsıntı (radyan)
    if (kesti) this.fov = fovH; else this.fov += (fovH - this.fov) * (1 - Math.exp(-dt * 3)); k.fov = this.fov; k.updateProjectionMatrix();
    this.bulanik += (bulanik - this.bulanik) * (kesti ? 1 : 1 - Math.exp(-dt * 4));
  }
}
