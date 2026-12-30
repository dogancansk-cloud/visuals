import { O } from './olcu.js';
import { birimYap, adim, temas } from './fizik.js';
import { Surus } from './rakip.js';

// Yarış: sekiz araba (her takımdan iki). 0 oyuncu (Kırmızı), 1 Mavi, 2 Yeşil, 3 Beyaz, 4 Kırmızı II, 5 Mavi II, 6 Yeşil II, 7 Beyaz II.
// Carceres kapılarından çıkılır, saat yönünün tersine yedi tur dönülür, Kathisma önündeki çizgide biter.
export const KISILIK = [
  { duz: 9, giris: 15, apeks: 3.8, cikis: 11, cesaret: 1.0, seyir: 13.9, hata: 0.2, guc: 1 },                              // oyuncunun otomatik sürüşü (deneme)
  { duz: 5.5, giris: 9, apeks: 3.0, cikis: 7.5, cesaret: 0.93, seyir: 13.6, hata: 0.5, tepki: 0.20, guc: 1, sald: 0.7 },               // Mavi: içeriden, atak
  { duz: 14, giris: 21, apeks: 5.2, cikis: 18, cesaret: 1.0, seyir: 13.9, hata: 0.5, tepki: 0.30, guc: 1.02, sald: 0.45 },              // Yeşil: dıştan girip içten döner
  { duz: 20, giris: 26, apeks: 16, cikis: 24, cesaret: 0.98, seyir: 14.1, hata: 0.6, tepki: 0.25, guc: 1.06 },              // Beyaz: geniş ve hızlı
  { duz: 11.5, giris: 17, apeks: 4.4, cikis: 13, cesaret: 0.96, seyir: 13.7, hata: 0.45, tepki: 0.35, guc: 1.0 },           // Kırmızı II
  { duz: 8, giris: 13, apeks: 3.4, cikis: 10, cesaret: 0.97, seyir: 13.8, hata: 0.55, tepki: 0.28, guc: 1.01, sald: 0.55 },             // Mavi II
  { duz: 17, giris: 23, apeks: 8, cikis: 20, cesaret: 0.95, seyir: 13.8, hata: 0.6, tepki: 0.40, guc: 1.03 },               // Yeşil II
  { duz: 24, giris: 28, apeks: 21, cikis: 27, cesaret: 0.94, seyir: 14.0, hata: 0.7, tepki: 0.32, guc: 1.05 },              // Beyaz II: en dıştan
];
export const N = KISILIK.length;
const BOS = { gaz: 0, fren: 1, don: 0, kamci: false }, KAPILAR = [2, 3, 4, 5, 6, 7, 8, 9], SERIT = [33.6, 29.4, 25.2, 21, 16.8, 12.6, 8.4, 4.4];   // ortadaki sekiz göz; batıdaki göz dış şeride

export class Yaris {
  /** o: { oto, geri (geri sayım sn), tohum, tur (tur sayısı), enkaz (Enkaz nesnesi) } */
  constructor(o = {}) {
    this.oto = !!o.oto; this.t = 0; this.geri = o.geri ?? 5.6; this.durum = 'geri'; this.t0 = 0; this.bitis = []; this.sonT = 0; this.turlar = o.tur ?? O.TURLAR; this.E = o.enkaz || null; this.lider = 0;
    let th = (o.tohum ?? 1) * 7919 + 13; const rast = () => { th = (th * 1103515245 + 12345) % 2147483648; return th / 2147483648; };
    const k = KAPILAR.slice(); for (let i = k.length - 1; i > 0; i--) { const j = Math.floor(rast() * (i + 1)); [k[i], k[j]] = [k[j], k[i]]; }      // kura
    this.kapi = k;
    this.B = KISILIK.map((p, i) => birimYap(i, O.KAPI[k[i]], O.ZK - 2.2, { guc: p.guc }));
    this.S = this.B.map((b, i) => new Surus({ ...KISILIK[i], bas: SERIT[KAPILAR.indexOf(k[i])] }, (o.tohum ?? 1) * 7 + i * 3 + 1));
    if (this.E) this.E.temizle();
  }
  get sure() { return this.durum === 'geri' ? 0 : this.t - this.t0; }
  adim(dt, girdi) {
    this.t += dt;
    if (this.durum === 'geri') { this.geri -= dt; if (this.geri <= 0) { this.durum = 'kos'; this.t0 = this.t; this.B.forEach(b => { b.durum = 'yaris'; b.olay.push('basla'); }); } }
    const kos = this.durum !== 'geri', E = this.E, eng = E ? E.engel : null;
    for (const b of this.B) {
      let g = BOS;
      if (kos) g = b.i === 0 && !this.oto && b.durum === 'yaris' ? girdi : (b.i !== 0 && this.sure < this.S[b.i].o.tepki ? BOS : this.S[b.i].karar(b, this.B, eng, this, dt));
      const s0 = b.s; adim(b, g, dt);
      if (kos && b.durum !== 'kaza') {
        if (b.x > 0 && s0 > O.TUR - 30 && b.s < 30) {                     // bitiş çizgisinden geçti
          b.tur++; b.olay.push('tur');
          if (b.durum === 'yaris' && b.tur >= this.turlar) { b.durum = 'bitti'; b.yer = this.bitis.push(b.i); b.sure = this.sure; b.olay.push('bitis'); }
        } else if (b.x > 0 && s0 < 30 && b.s > O.TUR - 30) b.tur--;
        if (b.durum === 'yaris') b.sure = this.sure;
        b.P = b.tur * O.TUR + b.s;
      }
    }
    temas(this.B, eng, dt);
    if (E) { for (const b of this.B) if (b.kaza && b.kaza.yeni) E.kaza(b); E.adim(this.B, dt); }
    let l = 0; for (const b of this.B) if (b.tur > l) l = b.tur; this.lider = l;
    if (kos && this.B[0].durum !== 'yaris') { this.sonT += dt; this.durum = 'son'; }
  }
  /** Birimlerin o anki sırası (0 = önde): bitirenler, koşanlar, kaza yapanlar. */
  sira() {
    const p = b => b.yer ? 1e7 - b.yer : b.durum === 'kaza' ? -1e7 + b.P : b.P;
    return this.B.slice().sort((a, b) => p(b) - p(a)).map(b => b.i);
  }
}
