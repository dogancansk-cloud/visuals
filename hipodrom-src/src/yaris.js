import { O } from './olcu.js';
import { birimYap, adim, temas } from './fizik.js';
import { Surus } from './rakip.js';
import { DORTLU } from './dortlu.js';

// Yarış: sekiz araba (her takımdan iki). 0 oyuncu, 4 oyuncunun takım arkadaşı. Takım rengi: (sıra no + oyuncunun rengi) % 4 → b.takim.
// Carceres kapılarından çıkılır, saat yönünün tersine yedi tur dönülür, Kathisma önündeki çizgide biter.
// Rakipler oyuncuyu beklemez; güçleri birbirinden ve yarıştan yarışa farklıdır (form). Ölçü: tools/sim2.mjs (oyuncu benzetimi).
export const KISILIK = [
  { duz: 7, giris: 10, apeks: 3.5, cikis: 8, cesaret: 1.0, hata: 0.2 },                                                     // oyuncunun otomatik sürüşü (deneme, bitişten sonra)
  { duz: 6.5, giris: 10, apeks: 3.3, cikis: 8, cesaret: 0.98, tempo: 0.99, stil: 0.02, hata: 0.6, tepki: 0.20, sald: 0.7 },               // içeriden, atak
  { duz: 8, giris: 13, apeks: 3.4, cikis: 10, cesaret: 1.05, tempo: 1.01, hata: 0.6, tepki: 0.24, sald: 0.45 },             // dıştan girip içten döner
  { duz: 7.5, giris: 11, apeks: 3.9, cikis: 10, cesaret: 1.0, stil: 0.06, hata: 0.7, tepki: 0.15 },                         // önden kaçar, sonra yorulur
  { duz: 8.5, giris: 13, apeks: 4.2, cikis: 11, cesaret: 0.97, tempo: 1.0, hata: 0.5, tepki: 0.32 },                      // takım arkadaşı: ağırbaşlı
  { duz: 7, giris: 11, apeks: 3.5, cikis: 9, cesaret: 0.99, tempo: 1.005, stil: -0.04, hata: 0.6, tepki: 0.28, sald: 0.55 },             // geride bekler, sona saklar
  { duz: 13, giris: 18, apeks: 6.5, cikis: 16, cesaret: 0.97, tempo: 1.0, hata: 0.6, tepki: 0.40 },                         // geniş döner
  { duz: 17, giris: 22, apeks: 10, cikis: 20, cesaret: 0.95, tempo: 1.0, hata: 0.7, tepki: 0.32 },                          // en dıştan
];
export const N = KISILIK.length;
const ZOR = 0.99;      // oyunun tek zorluk ayarı: rakiplerin düzlükteki temposu (0,01 ≈ yedi turda 2,4 sn)
const BOS = { gaz: 0, fren: 1, don: 0, kamci: false }, KAPILAR = [2, 3, 4, 5, 6, 7, 8, 9], SERIT = [33.6, 29.4, 25.2, 21, 16.8, 12.6, 8.4, 4.4];   // ortadaki sekiz göz; batıdaki göz dış şeride

export class Yaris {
  /** o: { oto, geri (geri sayım sn), tohum, tur (tur sayısı), enkaz (Enkaz nesnesi), takim (oyuncunun rengi 0..3), dortlu (oyuncunun atları 0..5) } */
  constructor(o = {}) {
    this.oto = !!o.oto; this.t = 0; this.geri = o.geri ?? 5.6; this.durum = 'geri'; this.t0 = 0; this.bitis = []; this.sonT = 0; this.turlar = o.tur ?? O.TURLAR; this.E = o.enkaz || null; this.lider = 0; this.onde = -1; this.ondeFark = 0;
    let th = (o.tohum ?? 1) * 7919 + 13; const rast = () => { th = (th * 1103515245 + 12345) % 2147483648; return th / 2147483648; };
    const k = KAPILAR.slice(); for (let i = k.length - 1; i > 0; i--) { const j = Math.floor(rast() * (i + 1)); [k[i], k[j]] = [k[j], k[i]]; }      // kura
    this.kapi = k;
    // rakiplerin atları: altı dörtlüden kura (aynısı en çok iki ekipte; oyuncununki de sayılır); günün formu: hızı ve çizgisi biraz oynar
    const say = DORTLU.map(() => 0), dn = o.dortlu ?? 0, at = [dn]; say[dn]++; for (let i = 1; i < 8; i++) { let j; do j = Math.floor(rast() * DORTLU.length); while (say[j] > 1); say[j]++; at.push(j); }
    this.B = KISILIK.map((p, i) => birimYap(i, O.KAPI[k[i]], O.ZK - 2.2, { k: DORTLU[at[i]].k, dortlu: at[i], takim: (i + (o.takim ?? 0)) % 4 }));
    const kotu = [1, 2, 3, 4, 5, 6, 7]; for (let i = 6; i > 0; i--) { const j = Math.floor(rast() * (i + 1)); [kotu[i], kotu[j]] = [kotu[j], kotu[i]]; } kotu.length = 3;      // her yarışta üç rakibin atları gününde değildir
    this.S = this.B.map((b, i) => { const p = KISILIK[i], f = i === 0 ? 0 : rast() + rast() - 1 - (kotu.includes(i) ? 1.7 : 0), g = i === 0 ? 0 : rast() + rast() - 1; return new Surus({ ...p, tempo: (p.tempo ?? 1) * (i === 0 ? 1 : ZOR) * (1 + 0.013 * f), duz: p.duz + g * 1.4, giris: p.giris + g * 1.6, apeks: Math.max(2.8, p.apeks + g * 0.7), cikis: p.cikis + g * 1.4, bas: SERIT[KAPILAR.indexOf(k[i])] }, (o.tohum ?? 1) * 7 + i * 3 + 1); });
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
          if (b.durum === 'yaris') { if (b.tur > 1) { const t = this.sure - b.turT; if (!b.enTur || t < b.enTur) b.enTur = t; } b.turT = this.sure; }      // ilk geçiş kapılardan geldiği için tam tur sayılmaz
          if (b.durum === 'yaris' && b.tur >= this.turlar) { b.durum = 'bitti'; b.yer = this.bitis.push(b.i); b.sure = this.sure; b.olay.push('bitis'); }
        } else if (b.x > 0 && s0 < 30 && b.s > O.TUR - 30) b.tur--;
        if (b.durum === 'yaris') b.sure = this.sure;
        b.P = b.tur * O.TUR + b.s;
      }
    }
    temas(this.B, eng, dt);
    if (E) { for (const b of this.B) if (b.kaza && b.kaza.yeni) E.kaza(b); E.adim(this.B, dt); }
    let l = 0, p1 = -1e9, p2 = -1e9, i1 = -1; for (const b of this.B) { if (b.tur > l) l = b.tur; if (b.durum !== 'yaris') continue; if (b.P > p1) { p2 = p1; p1 = b.P; i1 = b.i; } else if (b.P > p2) p2 = b.P; } this.lider = l; this.onde = i1; this.ondeFark = p2 > -1e8 ? p1 - p2 : 0;
    if (kos && this.B[0].durum !== 'yaris') { this.sonT += dt; this.durum = 'son'; }
  }
  /** Birimlerin o anki sırası (0 = önde): bitirenler, koşanlar, kaza yapanlar. */
  sira() {
    const p = b => b.yer ? 1e7 - b.yer : b.durum === 'kaza' ? -1e7 + b.P : b.P;
    return this.B.slice().sort((a, b) => p(b) - p(a)).map(b => b.i);
  }
}
