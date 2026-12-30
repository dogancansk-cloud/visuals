import { O, nokta, turFark, spinaUzak, ilerleme } from './olcu.js';
import { F, donmeSiniri, aci } from './fizik.js';

// Otomatik sürücü: rakipler (ve denemelerde oyuncu). Kapıdan çıkıp batı kulvara girer, hedef şeridi izler, viraj öncesi yavaşlar,
// öndekini ve enkazı geçer, nefesini yedi tura yayar.
const clamp = (x, a, b) => Math.min(Math.max(x, a), b), mix = (a, b, t) => a + (b - a) * t;
const yum = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const nk = () => ({ x: 0, z: 0, set(x, y, z) { this.x = x; this.z = z; return this; } }), P0 = nk(), P1 = nk(), P2 = nk(), PT = nk();
const BOS = { gaz: 0, fren: 0, don: 0, kamci: false }, H = Math.PI * O.RY / 2, MN = O.SN + H, MS = O.SS + H;

/** Nefesi kalan yola eşit yayan hız (m/sn): düzlüklerde harcanacak pay + virajlarda yavaşlarken geri dolacak pay. */
export function tempo(b, kalan, turK, rez = 0.02) {
  const K = b.k, k = Math.max(0, b.nefes - rez + 0.13 * K.dolum * turK) / (F.NEFES * K.harca * Math.max(20, kalan * 0.74)); let v = 13.3;
  for (let i = 0; i < 7; i++) v = F.VMAX * K.hiz * Math.cbrt(K.esik + k * v); return v;
}

export class Surus {
  /** duz, giris, apeks, cikis: spinadan uzaklık (m). cesaret: virajda göze aldığı yanal ivme katsayısı. tempo: ideal yarış hızına oranı, stil: hızı yarışa nasıl yaydığı. bas: kapıdan çıkınca tuttuğu şerit. */
  constructor(o = {}, tohum = 1) {
    this.o = { duz: 10, giris: 14, apeks: 4.5, cikis: 12, cesaret: 1, tempo: 1, stil: 0, hata: 0.4, tepki: 0.2, bas: 12, sald: 0.3, ...o };
    this.saldT = 0; this.saldKim = -1; this.sikT = 0; this.bitT = 0; this.yanSt = 0; this.gx = null; this.saldBekle = 6 + (tohum * 0.37 % 1) * 10;
    this.kay = 0; this.bas0 = 0; this.girdi = false; this.ar = []; this.yon = 0; this.kacis = false; this.vo = { ...this.o }; this.ces = this.o.cesaret; this.virajNo = -1; this.th = tohum * 16807 % 2147483647; this.faz = tohum * 2.39; this.kamciT = 1.5 + (tohum * 0.618 % 1) * 2.5; this.g = { gaz: 0, fren: 0, don: 0, kamci: false };
  }
  vir(ds) {
    const o = this.vo;
    if (ds < -(H + 85) || ds > H + 95) return 0;
    if (ds < -(H + 10)) return (o.giris - o.duz) * yum(-(H + 85), -(H + 10), ds);
    if (ds < 0) return mix(o.giris, o.apeks, yum(-(H + 10), 0, ds)) - o.duz;
    if (ds < H + 22) return mix(o.apeks, o.cikis, yum(0, H + 22, ds)) - o.duz;
    return (o.cikis - o.duz) * (1 - yum(H + 22, H + 95, ds));
  }
  serit(s) { return this.o.duz + this.vir(turFark(s, MN)) + this.vir(turFark(s, MS)); }
  u(s) { const g = Math.abs(turFark(s, MS)) < H + 6; return clamp(this.serit(s) + this.kay + this.bas0, 2.1, g ? 30 : 34); }
  /** s'den gerçek d metre ilerisi (virajda ilerleme ölçüsü şeridin yarıçapına göre sıkışır). */
  ileri(s, d) { const m = ((s % O.TUR) + O.TUR) % O.TUR; return (m > O.SN && m < O.SW) || (m > O.SS && m < O.SE) ? s + d * O.RY / (O.SP + this.u(s)) : s + d; }
  yol(s, p) { return nokta(s, this.u(s), p); }
  egrilik(s) {
    const s1 = this.ileri(s, 2.5), s2 = this.ileri(s1, 2.5); this.yol(s, P0); this.yol(s1, P1); this.yol(s2, P2);
    const ax = P1.x - P0.x, az = P1.z - P0.z, bx = P2.x - P1.x, bz = P2.z - P1.z, cx = P2.x - P0.x, cz = P2.z - P0.z;
    return 2 * Math.abs(ax * bz - az * bx) / Math.max(1e-6, Math.hypot(ax, az) * Math.hypot(bx, bz) * Math.hypot(cx, cz));
  }
  /** b: kendi birimi, B: bütün birimler, E: enkaz parçaları (ya da null), y: { turlar, t } */
  karar(b, B, E, y, dt) {
    const o = this.o, g = this.g, st = Math.sin(b.th), ct = Math.cos(b.th), t = y.t;
    if (b.durum === 'kaza' || b.durum === 'bekle') return BOS;
    const basta = !this.girdi;
    // her viraja biraz farklı girer: cesareti ve apeksi oynar, arada bir fazla iddialı (içten ve hızlı) dener
    const vn = Math.floor((b.P + O.TUR - (MN - H - 90)) / (O.TUR / 2));
    if (vn !== this.virajNo) { this.virajNo = vn; const r = () => { this.th = this.th * 16807 % 2147483647; return this.th / 2147483647; }, sonTur = b.tur >= y.turlar - 1, iddia = r() < o.hata * 0.13 * (1 + 0.3 * b.tur) * (sonTur ? 1.6 : 1);      // turlar ilerledikçe, en çok da son turda daha çok göze alır
      this.ces = o.cesaret * (1 + (r() - 0.5) * 0.10 + (iddia ? 0.13 + 0.04 * b.tur : 0)); this.vo.apeks = Math.max(iddia ? 1.9 : 2.3, o.apeks + (r() - 0.5) * 0.8 - (iddia ? 1.3 : 0)); }
    if (basta && b.z > O.SPK - 6 && b.x < 0) { this.girdi = true; this.kay = 0; this.bas0 = (-b.x - O.SP) - this.serit(b.s); }
    this.bas0 -= clamp(this.bas0, -1.7 * dt, 1.7 * dt);                    // kendi şeridine yavaşça geçer
    // öndeki araba, boşta at ya da enkaz: yanından geç, yer yoksa hızını uydur
    // Önündeki engellerin yana göre kapladığı aralıklar toplanır; kendi şeridine en yakın boş aralık seçilir (iki engelin arasından da geçer).
    let vEng = 99, vYan = 99, durVar = false; const AR = this.ar; AR.length = 0;
    // Kapıdan çıkarken yön atın baktığı yöne göre, sonra pist ölçüsüne göre (ilerleme ve spinadan uzaklık) ölçülür: virajın arkasındaki engel de görülür.
    const uSimdi = basta ? -b.x - O.SP : spinaUzak(b.x, b.z), uEn = Math.abs(turFark(b.s, MS)) < H + 6 ? 30 : 34, temel = basta ? o.bas : this.serit(b.s) + this.bas0;
    const m = ((b.s % O.TUR) + O.TUR) % O.TUR, olcek = (m > O.SN && m < O.SW) || (m > O.SS && m < O.SE) ? (O.SP + uSimdi) / O.RY : 1;
    const bak = (ex, ez, ev, eth, durgun, en) => {
      let on, sol; const hd = durgun ? 0 : ev * Math.cos(eth - b.th);
      if (basta) { const dx = ex - b.x, dz = ez - b.z; on = dx * st + dz * ct; sol = dx * ct - dz * st; }
      else { on = turFark(ilerleme(ex, ez), b.s) * olcek; sol = uSimdi - spinaUzak(ex, ez); }
      if (on < -7.5 || on > (durgun ? 46 : 9 + Math.max(0, b.v - hd) * 2.0) || (!durgun && on > 1 && b.v < hd - 0.3)) return;
      AR.push(sol - en, sol + en, on < 11 + Math.max(0, b.v - hd) * 1.2 ? sol : 1e9);      // üçüncü sayı: yakınsa engelin ortası (yanından dolaşılır, içinden geçilmez)
      if (durgun) durVar = true; else if (on > 0) vYan = Math.min(vYan, hd);
      const yk = Math.max(0, b.v - hd);                                      // yaklaşma hızı: tam arkasındaysa frene yetecek uzaklıkta hızını uydurur
      if (on > 0 && on < (durgun ? 7 + b.v * 0.6 : 6.4 + yk * yk * 0.11) && Math.abs(sol) < en - 0.9) vEng = Math.min(vEng, durgun ? 4.5 : Math.max(0, hd - 0.4 + Math.max(0, on - 6.4) * 0.5));
    };
    // sıkıştırma: yanındaki rakibe bir süreliğine yaslanır (atlarıyla iter); rakip yol vermezse duvara ya da spinaya sıkışır
    this.saldBekle -= dt; let hedefY = null;
    if (this.saldT > 0) { this.saldT -= dt; const d = B[this.saldKim], on = turFark(d.s, b.s) * olcek, sol = uSimdi - spinaUzak(d.x, d.z); if (d.durum !== 'yaris' || on < -4 || on > 4.5 || Math.abs(sol) > 7 || Math.abs(b.u) > 0.8 || Math.abs(b.fi) > 0.03) this.saldT = 0; else hedefY = sol - Math.sign(sol) * 2.95; if (this.saldT <= 0) { this.saldBekle = 9 + this.faz % 7; this.saldKim = -1; } }
    else if (!basta && this.saldBekle <= 0 && b.durum === 'yaris' && b.v > 9 && Math.abs(turFark(b.s, MN)) > H + 25 && Math.abs(turFark(b.s, MS)) > H + 25) for (const d of B) {
      if (d === b || d.durum !== 'yaris' || d.takim === b.takim) continue;                    // takım arkadaşına yaslanmaz
      const on = turFark(d.s, b.s) * olcek, sol = uSimdi - spinaUzak(d.x, d.z);
      if (on > -2.5 && on < 3.5 && Math.abs(sol) > 3.2 && Math.abs(sol) < 6 && Math.sin(t * 1.7 + this.faz + d.i) < o.sald * 2 - 1) { this.saldT = 1.4 + (this.faz % 1); this.saldKim = d.i; break; }
    }
    for (const d of B) { if (d === b || d.durum === 'bekle' || d.i === this.saldKim && this.saldT > 0) continue; const kz = d.durum === 'kaza'; bak(d.x, d.z, d.v, d.th, kz && d.v < 1.5, 3.9); }
    if (E) for (const e of E) { if (e.tip === 'tahta') continue; bak(e.x, e.z, 0, 0, true, e.buyuk ? 3.4 : 2.5); }
    let hedefKay = hedefY !== null ? uSimdi - hedefY - temel : Math.sin(t * 0.6 + this.faz) * o.hata;
    if (AR.length) {
      // y: sola (spinaya) + ; istenen yer kendi şeridi (yIst). Aday: yIst, sonra her aralığın iki kenarı. Boş ve pist içinde olan en yakını alınır.
      // kapıdan çıkarken (basta) pist ölçüsü yok: olduğu yolda kalmak ister, sınır iki yan duvar
      const yIst = basta ? 0 : clamp(uSimdi - (temel + hedefKay), -6, 6), yAlt = basta ? -37.5 - b.x : uSimdi - (uEn - 0.3), yUst = basta ? 37.5 - b.x : uSimdi - 2.4;
      const bos = y => { if (y < yAlt || y > yUst) return false; for (let i = 0; i < AR.length; i += 3) { if (y > AR[i] + 0.01 && y < AR[i + 1] - 0.01) return false; const c = AR[i + 2]; if (c !== 1e9 && (c > 0 ? y > c : y < c)) return false; } return true; };
      let y = null, enIyi = 1e9;
      this.kacis = !bos(yIst);
      if (!this.kacis) y = yIst;
      else for (let i = 0; i < AR.length; i++) { if (i % 3 === 2) continue; const c = AR[i]; if (!bos(c)) continue; const f = Math.abs(c - yIst) + (this.yon && Math.sign(c) !== this.yon ? 1.5 : 0); if (f < enIyi) { enIyi = f; y = c; } }
      if (y === null) { y = 0; vEng = Math.min(vEng, durVar ? 3.5 : Math.max(6.5, vYan - 0.6)); }      // geçit yok: enkazsa yavaşla, sürüdeyse öndekine uy (birden durmak arkadakini çarptırır)
      this.yon = Math.abs(y) < 0.2 ? 0 : Math.sign(y);
      if (basta) this.yanSt += clamp(y - this.yanSt, -6 * dt, 6 * dt); else hedefKay = uSimdi - y - temel;
    } else { this.yon = 0; this.kacis = false; if (basta) this.yanSt -= clamp(this.yanSt, -3 * dt, 3 * dt); }
    if (basta) hedefKay = 0;
    const acil = vEng < 90 || this.kacis ? 6.0 : 2.4, fk = (clamp(hedefKay, -24, 24) - this.kay) * (1 - Math.exp(-dt * 2.6)); this.kay += clamp(fk, -acil * dt, acil * dt);      // yana en çok 2,4 m/sn (engel yakınsa 5,5)
    // dümen: ilerideki yol noktasına yönel (başta: batı kulvarın ağzındaki şeridine)
    const Ld = Math.min(11, 4.5 + 0.42 * b.v);
    if (basta) {                                   // kapıdan şeridinin ağzına düz çizgi, sonra güneye; engel varsa yana açılır
      const xs = -(O.SP + o.bas), az = O.SPK - 24; if (this.gx === null) this.gx = b.x;
      let ux = xs - this.gx, uz = az - O.ZK; const ub = Math.hypot(ux, uz); ux /= ub; uz /= ub; const iz = (b.x - this.gx) * ux + (b.z - O.ZK) * uz + Ld;
      if (iz < ub) PT.set(this.gx + ux * iz + uz * this.yanSt, 0, O.ZK + uz * iz - ux * this.yanSt); else PT.set(xs + this.yanSt, 0, Math.max(az, b.z) + Ld);
    } else this.yol(this.ileri(b.s, Ld), PT);
    const dx = PT.x - b.x, dz = PT.z - b.z, on = dx * st + dz * ct, sol = dx * ct - dz * st, kap = 2 * sol / Math.max(1, on * on + sol * sol);
    g.don = clamp(b.v * kap / Math.max(donmeSiniri(b.v, b.k.don), 0.05), -1, 1);
    // hız: ilerideki eğriliğe göre fren mesafesi
    let vIzin = 99;
    if (!basta) for (const d of [2, 6, 11, 17, 25, 35, 47]) { const k = this.egrilik(this.ileri(b.s, d)); if (k > 1e-4) { const vk = Math.sqrt(this.ces * 6.1 * b.k.don / k); vIzin = Math.min(vIzin, Math.sqrt(vk * vk + 2 * 5.2 * Math.max(0, d - 3))); } }
    if (b.durum === 'bitti') {                                           // bitişten sonra yavaş yavaş dizgin çeker: arkadan gelen son hızla çarpmasın
      this.bitT += dt; const h = Math.min(vIzin, vEng, Math.max(5, 13.5 - 0.9 * this.bitT)); g.gaz = b.v < h - 0.3 ? 0.6 : 0; g.fren = b.v > h + 0.5 ? clamp((b.v - h) / 4, 0.1, 0.9) : 0; g.kamci = false; return g;
    }
    // nefes: turlara yayılır; bitişe yetecek kadar kalınca sonuna kadar koşar
    const kalanTur = y.turlar - b.tur, kalan = (kalanTur - 1) * O.TUR + (O.TUR - b.s), sonTur = kalanTur <= 1;
    // Rakip oyuncuyu beklemez, ona göre hızlanmaz: herkes kendi yarışını koşar. stil: + önden kaçar (sonra yorulur), − geride bekler (sona saklar).
    const atak = basta && b.z < O.SPK - 30 || kalan < 30 + b.nefes * 600, bitmis = 1 - kalan / (y.turlar * O.TUR);
    // birinin arkasında ya da yanında takılınca geçmek için bir süre asılır (nefesi yetiyorsa)
    this.sikT = clamp(this.sikT + (this.kacis || vEng < 90 ? dt : -1.5 * dt), 0, 5); const gecis = this.sikT > 0.8 && b.nefes > 0.2 + 0.25 * (1 - bitmis) ? 1.07 : 1;
    const rahat = y.onde === b.i && kalan > O.TUR * 1.2 ? 1 - 0.035 * clamp((y.ondeFark - 9) / 26, 0, 1) : 1;      // önde arayı açan atlarını dinlendirir, nefesini son tura saklar
    const seyir = atak ? 99 : tempo(b, kalan, kalanTur) * o.tempo * (1 + o.stil * (1 - 2 * bitmis)) * gecis * rahat;
    const hedef = Math.min(vIzin, vEng, seyir); this.vIzin = vIzin; this.vEng = vEng;
    g.gaz = 0; g.fren = 0;
    if (b.v > hedef + 0.6) g.fren = clamp((b.v - hedef) / 2.5, 0.15, 1); else if (b.v < hedef - 0.2) g.gaz = 1; else g.gaz = 0.35;
    if (Math.abs(b.u) > 0.9 || Math.abs(b.fi) > 0.04) { g.gaz = 0; g.fren = Math.max(g.fren, 0.35); g.don *= 0.55; }      // savruluyor: topla
    this.kamciT -= dt; g.kamci = false;
    if (this.kamciT <= 0 && Math.abs(g.don) < 0.3 && g.gaz === 1 && b.v > 8 && !b.yorgun && b.nefes > (atak ? 0.1 : 0.6)) { g.kamci = true; this.kamciT = atak ? 1.4 : 4 + (this.faz % 1) * 4; }
    return g;
  }
}
