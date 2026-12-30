import { O } from './olcu.js';
import { birimYap, adim, carpis } from './fizik.js';
import { Surus } from './rakip.js';

// Yarış: dört birim (0 oyuncu/Kırmızı, 1 Mavi, 2 Yeşil, 3 Beyaz), geri sayım, sıralama, bitiş.
export const KISILIK = [
  { duz: 10.5, giris: 15, apeks: 3.6, cikis: 11, son: 10, cesaret: 1.0, seyir: 14.0, hata: 0.2, guc: 1 },             // oyuncunun otomatik sürüşü (deneme)
  { duz: 5.5, giris: 8.5, apeks: 2.9, cikis: 7, son: 6, cesaret: 0.93, seyir: 13.0, hata: 0.5, tepki: 0.2, guc: 1 },   // Mavi: içeriden, atak
  { duz: 15, giris: 22, apeks: 5.5, cikis: 19, son: 14, cesaret: 1.0, seyir: 14.1, hata: 0.5, tepki: 0.3, guc: 1.02 }, // Yeşil: dıştan girip içten döner
  { duz: 21, giris: 26, apeks: 22, cikis: 25, son: 19, cesaret: 0.98, seyir: 14.4, hata: 0.6, tepki: 0.25, guc: 1.10 }, // Beyaz: geniş ve hızlı
];
const KULVAR = [10.5, 5, 16, 21.5], BOS = { gaz: 0, fren: 1, don: 0, kamci: false };

export class Yaris {
  constructor(o = {}) {
    this.oto = !!o.oto; this.t = 0; this.geri = o.geri ?? 3.6; this.durum = 'geri'; this.t0 = 0; this.bitis = []; this.sonT = 0;
    this.B = KULVAR.map((u, i) => birimYap(i, -(O.SP + u), O.BASLA - 1.3, { guc: KISILIK[i].guc }));
    this.S = this.B.map((b, i) => new Surus(KISILIK[i], (o.tohum ?? 1) * 7 + i * 3 + 1));
  }
  get sure() { return this.durum === 'geri' ? 0 : this.t - this.t0; }
  adim(dt, girdi) {
    this.t += dt;
    if (this.durum === 'geri') { this.geri -= dt; if (this.geri <= 0) { this.durum = 'kos'; this.t0 = this.t; this.B.forEach(b => b.olay.push('basla')); } }
    const kos = this.durum !== 'geri';
    for (const b of this.B) {
      let g = BOS;
      if (kos) g = b.i === 0 && !this.oto && b.durum === 'yaris' ? girdi : (b.i !== 0 && this.sure < this.S[b.i].o.tepki ? BOS : this.S[b.i].karar(b, this.B, this.t, dt));
      adim(b, g, dt);
      if (kos && b.durum === 'yaris') { b.sure = this.sure; if (b.s >= O.UZUNLUK && b.x > 0) { b.durum = 'bitti'; b.yer = this.bitis.push(b.i); b.olay.push('bitis'); } }
    }
    carpis(this.B, dt);
    if (kos && this.B[0].durum !== 'yaris') { this.sonT += dt; this.durum = 'son'; }
  }
  /** Birimlerin o anki sırası (1 = önde). */
  sira() {
    const p = b => b.durum === 'bitti' ? 1e6 - b.yer : b.durum === 'kaza' ? -1e6 + b.s : b.s;
    return this.B.slice().sort((a, b) => p(b) - p(a)).map(b => b.i);
  }
}
