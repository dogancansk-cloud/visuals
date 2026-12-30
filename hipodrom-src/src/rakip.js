import { O, nokta } from './olcu.js';
import { F, donmeSiniri } from './fizik.js';

// Otomatik sürücü: rakipler (ve denemelerde oyuncu). Hedef şeridi izler, viraj öncesi yavaşlar, öndekini geçer, nefesini idare eder.
const clamp = (x, a, b) => Math.min(Math.max(x, a), b), mix = (a, b, t) => a + (b - a) * t;
const yum = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const nk = () => ({ x: 0, z: 0, set(x, y, z) { this.x = x; this.z = z; return this; } }), P0 = nk(), P1 = nk(), P2 = nk(), PT = nk();
const BOS = { gaz: 0, fren: 0, don: 0, kamci: false };

export class Surus {
  /** duz, giris, apeks, cikis, son: spinadan uzaklık (m). cesaret: virajda göze aldığı yanal ivme katsayısı. seyir: düzlükte hız. */
  constructor(o = {}, tohum = 1) {
    this.o = { duz: 10, giris: 14, apeks: 4.5, cikis: 12, son: 9, cesaret: 1, seyir: 13.8, hata: 0.4, tepki: 0.2, ...o };
    this.kay = 0; this.faz = tohum * 2.39; this.kamciT = 1.5 + (tohum * 0.618 % 1) * 2.5; this.g = { gaz: 0, fren: 0, don: 0, kamci: false };
  }
  serit(s) {
    const o = this.o, v0 = O.LA, vm = O.LA + O.LB * 0.5, v1 = O.LA + O.LB;
    if (s < v0 - 10) return mix(o.duz, o.giris, yum(v0 - 85, v0 - 10, s));
    if (s < vm) return mix(o.giris, o.apeks, yum(v0 - 10, vm, s));
    if (s < v1 + 22) return mix(o.apeks, o.cikis, yum(vm, v1 + 22, s));
    return mix(o.cikis, o.son, yum(v1 + 22, v1 + 95, s));
  }
  u(s) { return clamp(this.serit(s) + this.kay, 2.1, s > O.LA - 6 && s < O.LA + O.LB + 6 ? 30 : 34); }
  /** s'den gerçek d metre ilerisi (virajda ilerleme ölçüsü şeridin yarıçapına göre sıkışır). */
  ileri(s, d) { return s > O.LA && s < O.LA + O.LB ? s + d * O.RY / (O.SP + this.u(s)) : s + d; }
  yol(s, p) { return nokta(s, this.u(s), p); }
  egrilik(s) {
    const s1 = this.ileri(s, 2.5), s2 = this.ileri(s1, 2.5); this.yol(s, P0); this.yol(s1, P1); this.yol(s2, P2);
    const ax = P1.x - P0.x, az = P1.z - P0.z, bx = P2.x - P1.x, bz = P2.z - P1.z, cx = P2.x - P0.x, cz = P2.z - P0.z;
    return 2 * Math.abs(ax * bz - az * bx) / Math.max(1e-6, Math.hypot(ax, az) * Math.hypot(bx, bz) * Math.hypot(cx, cz));
  }
  karar(b, B, t, dt) {
    const o = this.o, g = this.g, st = Math.sin(b.th), ct = Math.cos(b.th);
    if (b.durum === 'kaza') return BOS;
    // öndeki araba ya da enkaz: yanından geç, yer yoksa hızını uydur
    let hedefKay = Math.sin(t * 0.6 + this.faz) * o.hata, vEng = 99;
    for (const d of B) {
      if (d === b) continue;
      const kz = d.durum === 'kaza', dx = (kz ? d.ax : d.x) - b.x, dz = (kz ? d.az : d.z) - b.z, on = dx * st + dz * ct, sol = dx * ct - dz * st, hd = kz ? 0 : d.v * Math.cos(d.th - b.th);
      if (on < -2 || on > (kz ? 36 : 8 + Math.max(0, b.v - hd) * 1.8) || Math.abs(sol) > 4.0 || b.v < hd - 0.5) continue;
      const ac = 4.0 - Math.abs(sol), iceri = sol < -0.4 && this.serit(b.s) + this.kay - ac > 2.6;        // engel sağdaysa içeriden geç
      hedefKay += iceri ? -ac : ac;
      if (on < 6.5 && Math.abs(sol) < 3.0) vEng = Math.min(vEng, hd - 0.4);
    }
    this.kay += (clamp(hedefKay, -9, 9) - this.kay) * (1 - Math.exp(-dt * 2.4));
    // dümen: ilerideki yol noktasına yönel
    const Ld = Math.min(11, 4.5 + 0.42 * b.v); this.yol(this.ileri(b.s, Ld), PT);
    const dx = PT.x - b.x, dz = PT.z - b.z, on = dx * st + dz * ct, sol = dx * ct - dz * st, kap = 2 * sol / Math.max(1, on * on + sol * sol);
    g.don = clamp(b.v * kap / Math.max(donmeSiniri(b.v), 0.05), -1, 1);
    if (b.durum === 'bitti') { g.gaz = 0; g.fren = b.v > 6 ? 0.45 : 0; g.kamci = false; return g; }
    // hız: ilerideki eğriliğe göre fren mesafesi
    let vIzin = 99;
    for (const d of [2, 6, 11, 17, 25, 35, 47]) { const k = this.egrilik(this.ileri(b.s, d)); if (k > 1e-4) { const vk = Math.sqrt(o.cesaret * 6.1 / k); vIzin = Math.min(vIzin, Math.sqrt(vk * vk + 2 * 5.2 * Math.max(0, d - 3))); } }
    const son = b.s > O.LA + O.LB + 12, kalan = O.UZUNLUK - b.s;
    // oyuncudan kopma: oyuncu gerideyse rakipler ağırdan alır, öndeyse biraz zorlar
    const fark = b.i === 0 || B[0].durum !== 'yaris' ? 0 : B[0].s - b.s, lastik = fark < 0 ? Math.max(-1.8, fark * 0.05) : Math.min(0.4, fark * 0.02);
    const atak = b.s < 55 || (son && b.nefes > Math.max(0.02, (kalan - 30) / 420));
    const seyir = atak ? (fark < -8 ? 15.2 : 99) : (b.nefes > 0.55 ? o.seyir + 1.0 : o.seyir) + lastik;
    const hedef = Math.min(vIzin, vEng, seyir);
    g.gaz = 0; g.fren = 0;
    if (b.v > hedef + 0.6) g.fren = clamp((b.v - hedef) / 2.5, 0.15, 1); else if (b.v < hedef - 0.2) g.gaz = 1; else g.gaz = 0.35;
    if (Math.abs(b.u) > 0.9 || Math.abs(b.fi) > 0.04) { g.gaz = 0; g.fren = Math.max(g.fren, 0.35); g.don *= 0.55; }      // savruluyor: topla
    this.kamciT -= dt; g.kamci = false;
    if (this.kamciT <= 0 && Math.abs(g.don) < 0.3 && g.gaz === 1 && b.v > 8 && !b.yorgun && b.nefes > (son ? 0.12 : 0.5)) { g.kamci = true; this.kamciT = son ? 1.3 : 3 + (this.faz % 1) * 3; }
    return g;
  }
}
