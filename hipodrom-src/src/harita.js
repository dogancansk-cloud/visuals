import { O } from './olcu.js';

// Küçük harita: pistin kuşbakışı çizimi ve sekiz arabanın yeri. Kuzey (çıkış kapıları) yukarıda; yarış soldan aşağı iner, sağdan yukarı çıkar.
// Pist çok uzun ve dar olduğu için enine EN kat genişletilir. Oyuncu: altın halkalı büyük nokta; kaza yapan: soluk çarpı.
const EN = 1.62, PAY = 5, ZU = O.ZK - PAY, BOY = O.ZC + O.YAR + PAY - ZU, GEN = (2 * O.YAR + 2 * PAY) * EN;
export const ORAN = GEN / BOY;                                              // kutunun en / boy oranı
export class Harita {
  /** kutu: içine çizilecek öğe (boyu CSS'ten gelir) */
  constructor(kutu) { this.k = kutu; this.c = document.createElement('canvas'); kutu.appendChild(this.c); this.g = this.c.getContext('2d'); this.w = 0; this.h = 0; this.taban = document.createElement('canvas'); this.sn = 0; }
  boyutla() {
    const r = this.k.getBoundingClientRect(), d = Math.min(3, window.devicePixelRatio || 1), h = Math.round(r.height * d), w = Math.round(r.height * ORAN * d);
    if (h < 8 || h === this.h && w === this.w) return h >= 8;
    this.w = w; this.h = h; for (const c of [this.c, this.taban]) { c.width = w; c.height = h; } this.olcek = h / BOY; this.d = d; this.tabanCiz(); return true;
  }
  X(x) { return this.w / 2 + x * this.olcek * EN; }
  Z(z) { return (z - ZU) * this.olcek; }
  tabanCiz() {
    const g = this.taban.getContext('2d'), m = this.olcek, X = x => this.X(x), Z = z => this.Z(z), ka = Math.max(1, this.h * 0.0045);
    const pist = () => { g.beginPath(); g.moveTo(X(-O.YAR), Z(O.ZK)); g.lineTo(X(O.YAR), Z(O.ZK)); g.lineTo(X(O.YAR), Z(O.ZC)); g.ellipse(X(0), Z(O.ZC), O.YAR * m * EN, O.YAR * m, 0, 0, Math.PI); g.closePath(); };
    g.clearRect(0, 0, this.w, this.h);
    g.save(); g.shadowColor = 'rgba(30,18,8,.55)'; g.shadowBlur = ka * 3; pist(); g.fillStyle = 'rgba(58,38,20,.46)'; g.fill(); g.restore();
    pist(); g.lineWidth = ka * 1.35; g.strokeStyle = 'rgba(246,232,196,.88)'; g.stroke();
    // spina ve metalar
    const r = O.SP * m * EN; g.beginPath(); g.moveTo(X(0) - r, Z(O.SPK)); g.arc(X(0), Z(O.SPK), r, Math.PI, 0); g.lineTo(X(0) + r, Z(O.SPG)); g.arc(X(0), Z(O.SPG), r, 0, Math.PI); g.closePath(); g.fillStyle = 'rgba(246,232,196,.82)'; g.fill();
    // Dikilitaş, Yılanlı Sütun, Örme Dikilitaş
    g.fillStyle = 'rgba(120,52,30,.95)'; for (const z of [0, O.YILANLI, O.ORME]) { g.beginPath(); g.arc(X(0), Z(z), r * 0.52, 0, 7); g.fill(); }
    // bitiş çizgisi (doğu kulvar)
    g.strokeStyle = '#f0cf79'; g.lineWidth = ka * 1.7; g.beginPath(); g.moveTo(X(O.SP), Z(O.BITIS)); g.lineTo(X(O.YAR), Z(O.BITIS)); g.stroke();
  }
  /** Birimleri çizer (saniyede en çok 30 kez). renk: takım renkleri. */
  ciz(y, renk, dt) {
    this.sn -= dt; if (this.sn > 0) return; this.sn = 1 / 31; if (!this.boyutla()) return;
    const g = this.g, B = y.B, R = Math.max(2.4 * this.d, this.h * 0.0128); g.clearRect(0, 0, this.w, this.h); g.drawImage(this.taban, 0, 0);
    for (let i = B.length - 1; i >= 0; i--) {
      const b = B[i], x = this.X(b.x), z = this.Z(b.z);
      if (b.durum === 'kaza') { const q = R * 0.8; g.strokeStyle = 'rgba(246,232,196,.6)'; g.lineWidth = R * 0.42; g.beginPath(); g.moveTo(x - q, z - q); g.lineTo(x + q, z + q); g.moveTo(x + q, z - q); g.lineTo(x - q, z + q); g.stroke(); continue; }
      const ben = i === 0, r = ben ? R * 1.35 : R; g.beginPath(); g.arc(x, z, r, 0, 7); g.fillStyle = renk[b.takim]; g.fill();
      g.lineWidth = ben ? R * 0.62 : R * 0.34; g.strokeStyle = ben ? '#f7d983' : 'rgba(35,22,10,.9)'; g.stroke();
    }
  }
}
