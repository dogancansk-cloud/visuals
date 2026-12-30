// Oyuncu benzetimi: pisti gören bir insanın eliyle sürüşü. Kararı gecikir, tuşa basıp bırakır (ara değer yok), çizgisi gezinir,
// hızı göz kararı ayarlar. Üç düzey: iyi (çizgiyi ve nefesi bilir), orta (geniş döner, nefesi testere gibi harcar), dikkatsiz (gaza basılı tutar).
import { Surus, tempo } from '../src/rakip.js';
import { O } from '../src/olcu.js';
export const DUZEY = {
  usta: { duz: 5, giris: 5, apeks: 2.9, cikis: 5, cesaret: 1.0, gez: 0.35, gec: 0.14, fren: 0.985, hiz: 1.0, tarz: 'olcu', kamci: 0.6 },
  iyi: { duz: 6.5, giris: 8, apeks: 3.4, cikis: 7, cesaret: 0.95, gez: 0.7, gec: 0.18, fren: 0.95, hiz: 0.985, tarz: 'olcu', kamci: 0.5 },
  orta: { duz: 8, giris: 11, apeks: 4.8, cikis: 10, cesaret: 0.92, gez: 1.1, gec: 0.22, fren: 0.90, hiz: 1, tarz: 'testere', kamci: 0.4 },
  dikkatsiz: { duz: 9, giris: 12, apeks: 6.5, cikis: 13, cesaret: 0.95, gez: 1.7, gec: 0.27, fren: 0.92, hiz: 1, tarz: 'hepgaz', kamci: 0.7 },
};
export class Insan extends Surus {
  constructor(ad, tohum, bas) {
    const p = DUZEY[ad]; super({ ...p, hata: 0, tepki: 0, sald: 0, bas, tempo: 1 }, tohum); this.p = p; this.r = tohum * 977 + 5; this.kuy = []; this.bir = 0; this.tusT = 0; this.tusD = 0; this.gazda = true; this.dinlen = false; this.gz = 0; this.gzH = 0; this.gzT = 0; this.frK = 1; this.vn2 = -1; this.kT = 3;
    this.g2 = { gaz: 0, fren: 0, don: 0, kamci: false };
  }
  rast() { this.r = (this.r * 1103515245 + 12345) % 2147483648; return this.r / 2147483648; }
  serit(s) { return super.serit(s) + this.gz; }                         // çizgi yavaş yavaş gezinir
  karar(b, B, E, y, dt) {
    const p = this.p, q = this.g2; this.gzT -= dt; if (this.gzT <= 0) { this.gzT = 1.2 + this.rast() * 2.5; this.gzH = (this.rast() + this.rast() - 1) * 1.6 * p.gez; } this.gz += (this.gzH - this.gz) * Math.min(1, dt * 1.1);
    if (this.virajNo !== this.vn2) { this.vn2 = this.virajNo; this.frK = p.fren * (1 + (this.rast() + this.rast() - 1) * (p.tarz === 'hepgaz' ? 0.16 : p.tarz === 'testere' ? 0.09 : 0.05)); }      // her virajda fren noktasını biraz şaşırır
    const g = super.karar(b, B, E, y, dt); this.kuy.push([g.don, this.vIzin, this.vEng, g.fren > 0.3 && (Math.abs(b.u) > 0.9 || Math.abs(b.fi) > 0.04)]);
    const k = this.kuy.length > p.gec / dt ? this.kuy.shift() : [0, 99, 99, false];
    // dümen: istenen dönüş tuş vuruşlarına çevrilir (bas-bırak); bir tuş en az 70 ms basılı kalır
    this.bir += (k[0] - this.tusD) * dt; this.tusT -= dt;
    if (this.tusT <= 0) { const yeni = Math.abs(this.bir) > 0.022 || Math.abs(k[0]) > 0.85 ? Math.sign(Math.abs(k[0]) > 0.85 ? k[0] : this.bir) : 0; if (yeni !== this.tusD) { this.tusD = yeni; this.tusT = 0.07; } if (Math.abs(k[0]) > 0.85) this.bir = 0; }
    q.don = this.tusD;
    // hız: virajda görece frene basar; düzlükte kendi tarzıyla
    const vV = Math.min(k[1] * this.frK, k[2] < 90 ? Math.max(k[2], 7.5) : 99), kalanT = y.turlar - b.tur, kalan = (kalanT - 1) * O.TUR + (O.TUR - b.s), atak = kalan < 30 + b.nefes * 520; let ist = 99;
    const depar = b.tur === 0 && b.P < O.SW + 150 && b.nefes > 0.72, gec = (this.kacis || this.vEng < 90) && b.nefes > 0.3;      // çıkışta öne geçmeye, takılınca geçmeye asılır
    if (!atak && !depar && !gec) { if (p.tarz === 'olcu') ist = tempo(b, kalan, kalanT) * p.hiz; else if (p.tarz === 'testere') { if (b.nefes < 0.34) this.dinlen = true; else if (b.nefes > 0.6) this.dinlen = false; ist = this.dinlen ? 12.4 : 99; } }
    const h = Math.min(vV, ist); q.fren = b.v > vV + 0.9 || k[3] ? 1 : 0; this.gazda = this.gazda ? b.v < h + 0.45 : b.v < h - 0.15; q.gaz = q.fren ? 0 : this.gazda ? 1 : 0;
    this.kT -= dt; q.kamci = false; if (this.kT <= 0 && q.gaz && Math.abs(q.don) < 0.5 && b.v > 8 && !b.yorgun && (atak ? b.nefes > 0.08 : b.nefes > 0.55)) { this.kT = (atak ? 1.5 : 7) / p.kamci; q.kamci = true; }
    return q;
  }
}
