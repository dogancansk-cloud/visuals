// Yarış motoru: çizimden bağımsız, sabit adımlı, tohumlu. Sekiz araba, yedi tur; emirler (tempo, çizgi, takım emri) sonucu değiştirir.
// Ölçüler haritanın pistinden: düzlükler 300 m, uçlarda yarım daire. s: orta setin çevresinde alınan yol (14 m'lik kulvara göre), d: orta set ekseninden uzaklık (m).
export const PI = Math.PI, S0 = -188, S1 = 112, A = S1 - S0, R0 = 14, YAY = PI * R0, TUR = 2 * (A + YAY), KXM = 5.23, DIN = 8.5, DOUT = 34.5, EN = 3.9, BOYU = 7.2, ADIM = 1 / 30;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const zar = (tohum) => { let s = (tohum * 7919 + 104729) % 2147483647; if (s <= 0) s += 2147483646; const f = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; f.a = (a, b) => a + (b - a) * f(); f.i = (n) => Math.min(n - 1, Math.floor(f() * n)); f.sec = (L) => L[f.i(L.length)]; f.n = () => { let t = 0; for (let i = 0; i < 6; i++) t += f(); return (t - 3) / 0.7071; }; f(); f(); return f; };
const GW = (79.5 - 7) / 12; export const kapiZ = (k) => 39.75 - (k * GW + (k > 5 ? 7 : 0) + GW / 2);
export const BAS = -67.5;                                                                          // başlangıçta boyunduruğun yeri (kapının içinde)
export const bitisS = (turlar) => turlar * TUR - (S1 - KXM) - YAY;
// s, d → [x, z, yön]; kz: çıktığı kapının z'si
export function yer(s, d, kz, c = []) { if (s < 0) { const f = ss(-60, -4, s), z0 = kz ?? -d, z = lerp(z0, -d, f); c[0] = S1 - s; c[1] = z; const e = 0.5, f2 = ss(-60, -4, s + e), dz = lerp(z0, -d, f2) - z; c[2] = Math.atan2(-e, dz); return c; } let m = s % TUR; if (m < A) { c[0] = S1 - m; c[1] = -d; c[2] = -PI / 2; } else if ((m -= A) < YAY) { const a = (m / YAY) * PI; c[0] = S0 - d * Math.sin(a); c[1] = -d * Math.cos(a); c[2] = Math.atan2(-Math.cos(a), Math.sin(a)); } else if ((m -= YAY) < A) { c[0] = S0 + m; c[1] = d; c[2] = PI / 2; } else { const a = ((m - A) / YAY) * PI; c[0] = S1 + d * Math.sin(a); c[1] = d * Math.cos(a); c[2] = Math.atan2(Math.cos(a), -Math.sin(a)); } return c; }
export const donuste = (s) => { if (s < 0) return 0; const m = s % TUR; return (m > A && m < A + YAY) || m > 2 * A + YAY ? 1 : 0; };
// x, z → [s (bir tur içinde), d]
export const sd = (x, z) => { if (x >= S0 && x <= S1) return z < 0 ? [S1 - x, -z] : [A + YAY + (x - S0), z]; if (x < S0) { const a = Math.atan2(S0 - x, -z); return [A + (a / PI) * YAY, Math.hypot(x - S0, z)]; } const a = Math.atan2(x - S1, z); return [2 * A + YAY + (a / PI) * YAY, Math.hypot(x - S1, z)]; };
export const CEK = [13, 26];                                                                        // kazadan kaç saniye sonra enkaz çekilmeye başlar, biter
// sıradaki dönüşe kalan yol (dönüşün içindeyse 0) ve dönüşün çıkışına kalan
const donuse = (s) => { if (s < 0) return A - s; const m = s % TUR; if (m <= A) return A - m; if (m < A + YAY) return 0; if (m <= 2 * A + YAY) return 2 * A + YAY - m; return 0; };

export const TEMPO = { dinlen: { h: 0.942, dr: 0.38 }, normal: { h: 1, dr: 1 }, zorla: { h: 1.05, dr: 2.15 } };
// çizgi: [düzlükte istenen d, girişte, tepede, çıkışta, risk çarpanı]
export const CIZGI = { ic: { duz: 9.6, gir: 10.6, tepe: 8.6, cik: 10.4, risk: 1.55 }, orta: { duz: 12.9, gir: 13.8, tepe: 10.7, cik: 13.8, risk: 0.8 }, dis: { duz: 16.6, gir: 17.4, tepe: 13.6, cik: 17.4, risk: 0.34 } };

// o: { tohum, turlar, ekip: [{ ad, takim, kapi, p: güç değerleri (hesap.js), tempo, cizgi, ai: 1, gizli: {…} }], zemin: { kaygan } }
export class Yaris {
  constructor(o) {
    this.o = o; this.r = zar(o.tohum || 1); this.turlar = o.turlar ?? 7; this.son = bitisS(this.turlar); this.t = 0; this.basladi = false; this.olay = []; this.bitenler = []; this.kazalar = []; this.bitti = false; const n = o.ekip.length;
    this.L = o.ekip.map((e, i) => { const p = e.p; return { i, ad: e.ad, takim: e.takim, p, kz: kapiZ(e.kapi), kapi: e.kapi, s: BAS, d: 9 + (e.kapi - 4) * 2.35, d0: 9 + (e.kapi - 4) * 2.35, v: 0, a: 0, vd: 0, E: p.E0 ?? 100, tempo: e.tempo || 'normal', cizgi: e.cizgi || 'orta', cikis: 1 + 0.0145 * (e.kapi - 4) + 0.045 * this.r.n() + 0.0006 * (p.soguk - 50), /* kapılar kavis üstünde: dıştaki biraz önden başlar; iyi çıkış biraz şans, biraz soğukkanlılık */ emir: e.emir || 'serbest', hedef: e.hedef ?? -1, ai: e.ai ? { k: this.r.a(0.78, 0.94) + (p.cesur - 50) * 0.0016 - (p.soguk - 50) * 0.0006, ...e.ai } : null,  // k: nefesini ne kadar erken harcar
      gizli: { ...(e.gizli || {}) }, sag: p.sag ?? 100, gevsek: (e.gizli && e.gizli.gevsek) || 0, moral: 0, f1: this.r() * 6.28, f2: this.r.a(0.05, 0.1), tur: 0, sira: i + 1, onceki: i + 1, durum: 'kos', kayma: 0, cezaT: 0, tepki: 0.12 + 0.5 * this.r() * (1.25 - p.soguk / 100), kamT: 0, sonDonus: -1, turT: [], tt0: 0, eniyi: 0, sikis: 0, sikT: 0, blok: 0, gec: null, yorBil: 0, hedD: 12, rit: 0, bakis: 0, yanKom: 0, temasT: 0 }; }); this.n = n; this.sirala();
  }
  olayYaz(tip, i, ek = {}) { const q = { t: this.t, tip, i, tur: this.L[i] ? this.L[i].tur : 0, ...ek }; this.olay.push(q); return q; }
  basla() { this.basladi = true; this.t = 0; this.olayYaz('basla', -1); }
  sirala() { const L = this.siraL ? [...this.siraL] : [...this.L].sort((a, b) => b.s - a.s), PU = { bitti: 0, kos: 1, kaza: 2 }, once = (a, b) => { const p = PU[a.durum] - PU[b.durum]; if (p) return p < 0; if (a.durum === 'bitti') return a.bitT < b.bitT; return a.s > b.s + (a.durum === 'kos' ? 1.9 : 0); }; // iki metreden az farkta eski sıra korunur
    for (let i = 1; i < L.length; i++) for (let j = i; j > 0 && once(L[j], L[j - 1]); j--) { const q = L[j]; L[j] = L[j - 1]; L[j - 1] = q; } L.forEach((a, k) => { a.sira = k + 1; }); this.siraL = L; return L; }
  // oyuncunun emri. Satılmış arabacı bazen dinlemez.
  emirVer(i, ne, deger, hedef) { const a = this.L[i]; if (a.durum !== 'kos') return; if (ne === 'tempo') a.tempo = deger; else if (ne === 'cizgi') a.cizgi = deger; else if (ne === 'emir') { a.emir = deger; a.hedef = hedef ?? -1; } this.olayYaz('emir', i, { ne, deger, hedef }); }

  // ---------- rakip ahırların kararları ----------
  dusun(a) {
    const g = a.gizli, kal = this.son - a.s, tur = Math.floor(Math.max(0, a.s) / TUR), top = this.turlar, L = this.siraL, k = L.indexOf(a), on = L[k - 1], ark = L[k + 1], once = on && on.durum === 'kos' ? on.s - a.s : 999, sonra = ark && ark.durum === 'kos' ? a.s - ark.s : 999, E = a.E, ilerleme = clamp(a.s / this.son, 0, 1), plan = 100 * (1 - ilerleme * ((a.ai && a.ai.k) || 0.9)), c = a.p.cesur;
    if (a.ai) { // nefes bütçesi: plandan zenginse zorla, fakirse dinlendir
      let t = 'normal'; const pay = E - plan; if (kal < 760 + 5 * a.p.E0f) t = E > 9 ? 'zorla' : 'normal'; else if (pay > 9 && (once < 60 || sonra < 14)) t = 'zorla'; else if (pay > 16) t = 'zorla'; else if (pay < -9) t = 'dinlen'; else if (tur < 1 && c > 68) t = 'zorla'; if (a.gizli.ajan === 'yavas' && tur >= (g.tur ?? 4)) t = 'dinlen'; if (a.gevsek > 0 && a.gevBil) t = 'dinlen'; if (t !== a.tempo && (this.t - (a.tmT ?? -99) > 7 || kal < 700 || t === 'dinlen')) { a.tempo = t; a.tmT = this.t; }
      const us = a.p.usta; if (a.ai.tz !== tur) { a.ai.tz = tur; a.ai.z = a.ai.cizgi || (us > 72 ? 'ic' : us > 60 ? (this.r() < 0.6 ? 'ic' : 'orta') : us > 46 ? (this.r() < 0.82 ? 'orta' : 'ic') : this.r() < 0.6 ? 'orta' : 'dis'); } let z = a.ai.z; if (E < 14 && z === 'ic') z = 'orta'; if (a.sag < 45 || (a.gevsek && a.gevBil)) z = 'dis'; else if (kal < 900 && c > 55 && us > 50) z = 'ic'; if (g.ajan === 'yavas' && tur >= (g.tur ?? 4)) z = 'dis'; a.cizgi = z;
      const es = this.L.find((b) => b !== a && b.takim === a.takim); a.emir = 'serbest'; a.hedef = -1; if (g.ajan === 'yolver' && tur >= 2) { a.emir = 'yolver'; a.hedef = g.kime; } else if (g.ajan === 'sikistir' && tur >= 1) { a.emir = 'sikistir'; a.hedef = g.kime; } else if (es && es.durum === 'kos') { if (es.p.genel > a.p.genel + 2 && es.s < a.s && a.s - es.s < 22 && tur > 2) { a.emir = 'yolver'; a.hedef = es.i; } else if (es.sira <= 2 && a.sira > es.sira && c > 62) { const rk = L.find((b) => b.durum === 'kos' && b.takim !== a.takim && Math.abs(b.s - a.s) < 26 && b.s > es.s - 60); if (rk) { a.emir = 'sikistir'; a.hedef = rk.i; } } } }
    else if (g.satilmis && tur >= g.satilmis.tur) a.itaatsiz = 1;
  }

  adim() {
    const dt = ADIM, L = this.L, r = this.r; if (!this.basladi) return; this.t += dt; const kosan = L.filter((a) => a.durum === 'kos'); if (!this._kt || this.t - this._kt > 1.5) { this._kt = this.t; for (const a of kosan) this.dusun(a); }
    // ---- her araba: istek ----
    for (const a of kosan) {
      const p = a.p, m = a.s < 0 ? 0 : a.s % TUR, dk = donuse(a.s), don = donuste(a.s), C = CIZGI[a.itaatsiz ? 'dis' : a.cizgi], T = TEMPO[a.itaatsiz ? 'dinlen' : a.tempo]; a.gT = a.itaatsiz ? 'dinlen' : a.tempo;
      // istenen kulvar: düzlükte duz, dönüşe yaklaşırken gir, tepede en dar, çıkışta açılır
      let hd; if (a.s < 55) hd = lerp(a.d0, C.duz, ss(6, 75, a.s)); else if (don) { const q = m < A + YAY ? (m - A) / YAY : (m - 2 * A - YAY) / YAY; hd = q < 0.5 ? lerp(C.gir, C.tepe, ss(0, 0.5, q)) : lerp(C.tepe, C.cik, ss(0.55, 1, q)); } else if (dk < 85) hd = lerp(C.gir, C.duz, ss(18, 85, dk)); else hd = lerp(C.cik, C.duz, ss(A - 20, A - 90, dk)); hd += 0.35 * Math.sin(this.t * 0.7 + a.f1) * (1.3 - p.usta / 100) + a.kayma; a.kayma *= Math.exp(-dt * 0.75);
      // hız isteği
      const yorul = a.E > 32 ? 1 : lerp(0.895, 1, ss(-4, 32, a.E)); let hv = p.vmax * T.h * yorul * (1 + 0.012 * Math.sin(this.t * a.f2 * 6.28 + a.f1)) * (1 - 0.0011 * (100 - a.sag)); if (a.kamT > 0) { a.kamT -= dt; hv *= 1.012; } if (a.cezaT > 0) { a.cezaT -= dt; hv *= 0.86; }
      // sürü etkisi: yakınında koşan varsa atlar canlanır; önde tek başına koşan biraz gevşer
      let suru = 0, golge = 0; for (const b of kosan) { if (b === a) continue; const ds = b.s - a.s; if (ds > 0 && ds < 55) suru = Math.max(suru, 1 - ds / 55); if (ds > 5 && ds < 16 && Math.abs(b.d - a.d) < 2.4) golge = 1; } hv *= 1 + 0.011 * suru; if (a.sira === 1 && !suru) hv *= 0.996;
      // dönüş hızı: tutunma sınırı kulvarın yarıçapından
      const al = p.alat * (1 - 0.0014 * (100 - a.sag)) * (a.E < 25 ? lerp(0.93, 1, a.E / 25) : 1) * (this.o.zemin && this.o.zemin.kaygan ? 0.93 : 1), rEf = (don ? a.d : lerp(C.gir, C.tepe, 0.6)) + (C.gir - C.tepe) * 0.55, vDon = Math.sqrt(al * Math.max(8.5, rEf)) * (a.tempo === 'zorla' ? 1.035 : a.tempo === 'dinlen' ? 0.97 : 1); a.vDon = vDon; if (don) hv = Math.min(hv, vDon); else if (dk < 75 && a.s > 0) hv = Math.min(hv, Math.sqrt(vDon * vDon + 2 * 4.4 * Math.max(0, dk - 2)));
      a.hv = hv; a.hd0 = hd; a.lim = 99; a.gec = null;
      // ---- trafik ----
      let icDolu = 0, disDolu = 0; const bak = 9 + a.v * 0.95; let en = null, enDs = 1e9; for (const b of kosan) { if (b === a) continue; const ds = b.s - a.s; if (ds > 0.5 && ds < bak && Math.abs(b.d - a.d) < EN && ds < enDs) { en = b; enDs = ds; } }
      const emir = a.itaatsiz ? 'serbest' : a.emir, hdf = a.hedef >= 0 ? L[a.hedef] : null, dost = hdf && hdf.durum === 'kos' ? hdf : null;
      if (en) { // önünde biri var: geç ya da izle
        const b = en; if (hv > b.v * 0.98 + 0.05) { const yol = (dd) => dd >= DIN - 0.1 && dd <= DOUT && !kosan.some((c) => c !== a && c !== b && c.s > a.s - 7.5 && c.s < a.s + bak + 3 && Math.abs(c.d - dd) < EN - 0.2); const dis = b.d + EN + 0.55, ic = b.d - EN - 0.5, okD = yol(dis), okI = yol(ic) && (!don || p.cesur > 60) && dk > 12, isD = Math.abs(dis - hd) + (don ? 1.5 : 0), isI = Math.abs(ic - hd) + (p.cesur > 55 ? 0 : 3); let sec = null; const bel = a.gyb === b.i && this.t - a.gyt < 3 ? a.gyy : 0; if (okD && okI) sec = bel ? (bel > 0 ? dis : ic) : isI <= isD ? ic : dis; else if (okD) sec = dis; else if (okI) sec = ic; if (sec !== null) { a.gyb = b.i; a.gyy = sec === dis ? 1 : -1; a.gyt = this.t; } const ist = emir === 'koru' && dost && b === dost ? 0 : 1; if (sec !== null && ist && (dk > 26 || don === 0 || p.cesur > 72)) { hd = sec; a.gec = b.i; } }
        if (enDs < 11.5 && Math.abs(b.d - a.d) < 3.3) a.lim = Math.min(a.lim, enDs < BOYU + 0.8 ? b.v * 0.92 : lerp(b.v * 0.99, b.v + 1.4, (enDs - 8) / 3.5)); }
      // takım emirleri
      if (dost && emir === 'yolver' && dost.s < a.s && a.s - dost.s < 24) { hd = Math.max(hd, dost.d + EN + 1.2); a.hv *= 0.968; a.veriyor = 1; } else a.veriyor = 0;
      if (dost && emir === 'koru') { const ark = kosan.find((b) => b !== a && b !== dost && b.s < a.s && a.s - b.s < 20 && b.s > a.s - 20); if (dost.s > a.s && dost.s - a.s < 14) a.hv = Math.min(a.hv, dost.v * 1.004); if (ark && !don) hd = clamp(ark.d, DIN, 16); }
      a.sikis = 0; if (dost && emir === 'sikistir') { const ds = dost.s - a.s; if (ds > 14) a.hv *= 1.012; else if (ds > -2 && ds <= 14) a.hv = Math.min(a.hv * 1.01, dost.v * 1.06 + 0.6); else if (ds <= -2 && ds > -34) { a.hv = Math.min(a.hv, dost.v * (ds < -13 ? 0.9 : 0.985)); hd = clamp(dost.d + (dost.vd > 0.3 ? 1.2 : dost.vd < -0.3 ? -1.2 : 0), DIN, 24); a.sikis = 1; } if (Math.abs(ds) < 8) { hd = dost.d + (a.d >= dost.d ? 1 : -1) * 3.5; a.sikis = 2; } }
      // kaza yeri: dıştan ya da içten dolaş
      for (const k of this.kazalar) { if (this.t > k.t + CEK[1]) continue; k.d = lerp(k.d0, 37, ss(CEK[0], CEK[1], this.t - k.t)); const w = ((k.s % TUR) - m + TUR) % TUR; if (w < 48 && a.s > 0 && Math.abs(a.d - k.d) < 5.4) hd = k.d > 15 ? Math.min(hd, k.d - 5.8) : Math.max(hd, k.d + 5.8); }
      a.hedD = clamp(hd, DIN - 0.05, DOUT); icDolu; disDolu;
    }
    // ---- yan yana olanlar: araya mesafe ----
    for (const a of kosan) { a.yanKom = 0; for (const b of kosan) { if (b === a) continue; const ds = b.s - a.s, od = a.d - b.d; if (Math.abs(ds) > BOYU || Math.abs(od) > EN + 0.9) continue; a.yanKom++; const it = a.sikis === 2 && a.hedef === b.i ? 3.35 : EN, ust = a.p.cesur + (ds < 0 ? 14 : 0) + (a.sikis ? 25 : 0) - (b.p.cesur + (ds > 0 ? 14 : 0) + (b.sikis ? 25 : 0)); const pay = clamp(0.5 - ust / 90, 0.12, 0.95); if (od > 0 || (od === 0 && a.i > b.i)) a.hedD = Math.max(a.hedD, b.d + it + (Math.abs(od) < it ? pay * 0.7 : 0)); else a.hedD = Math.min(a.hedD, Math.max(DIN - 0.1, b.d - it - (Math.abs(od) < it ? pay * 0.7 : 0))); if (Math.abs(od) < 3.05 && Math.abs(ds) < 6.2 && a.i < b.i) this.temas(a, b); } }
    // ---- hareket ----
    for (const a of kosan) {
      const p = a.p, don = donuste(a.s); if (this.t < a.tepki) continue; const yv = a.s < 0 ? 4 : don ? 2.1 : 2.9, hy = clamp((a.hedD - a.d) * 1.35, -yv, yv); a.vd += clamp(hy - a.vd, -7 * dt, 7 * dt); a.d = clamp(a.d + a.vd * dt, DIN - 0.15, DOUT + 0.6);
      const hv = Math.min(a.hv, a.lim), ivme = p.acc * (a.v < 4 ? 1.35 : 1) * Math.max(0.12, 1 - Math.pow(a.v / (p.vmax * 1.09), 2.2)) * (a.E < 20 ? lerp(0.72, 1, a.E / 20) : 1), v0 = a.v; a.v += clamp(hv - a.v, -(a.lim < a.hv ? 8 : 5.4) * dt, ivme * dt); a.a = (a.v - v0) / dt; a.v = Math.max(0, a.v); const ds = a.v * dt * (don ? R0 / a.d : 1) * (a.s < 40 ? a.cikis : 1), s0 = a.s; a.s += ds;
      // nefes: tempo, hızlanma, dayanıklılık; arkasında rüzgârı kesilen az yorulur
      const T = TEMPO[a.gT || 'normal'], golge = kosan.some((b) => b !== a && b.s - a.s > 5 && b.s - a.s < 16 && Math.abs(b.d - a.d) < 2.4); a.E -= (0.205 * T.dr * Math.pow(a.v / 15, 2) + Math.max(0, a.a) * 0.062) * p.drain * (golge ? 0.9 : 1) * dt; if (a.tempo === 'dinlen' && a.a <= 0) a.E += 0.02 * dt; a.E = clamp(a.E, 0, p.E0 ?? 100);
      if (a.E < 18 && !a.yorBil) { a.yorBil = 1; this.olayYaz('yorgun', a.i); } if (a.E > 30) a.yorBil = 0;
      // kamçı: zorlarken ve son düzlükte
      if (a.gT === 'zorla' && a.kamT <= 0 && !don && a.v > 11 && r() < dt * (a.s > this.son - 260 ? 0.55 : 0.16)) { a.kamT = 1.6; this.olayYaz('kamci', a.i); }
      // tur
      if (a.s >= 0) { const tn = Math.floor((a.s + (S1 - KXM) + YAY) / TUR); if (tn !== a.tur && a.s > A) { const sure = this.t - a.tt0; a.turT.push(sure); a.tt0 = this.t; a.tur = tn; if (!a.eniyi || sure < a.eniyi) a.eniyi = sure; const on = !kosan.some((b) => b !== a && b.tur >= tn) && !this.bitenler.length; if (on && tn < this.turlar) this.olayYaz(tn === this.turlar - 1 ? 'sontur' : 'tur', a.i, { no: tn }); } }
      // dönüşün tepesinde sınama
      const h = Math.floor((a.s + TUR) / (A + YAY)); if (don && a.sonDonus !== h) { const m = a.s % TUR, q = m < A + YAY ? (m - A) / YAY : (m - 2 * A - YAY) / YAY; if (q > 0.38) { a.sonDonus = h; this.donusSina(a); } } if (s0 < this.son && a.s >= this.son && a.durum === 'kos') { a.durum = 'bitti'; a.bitT = this.t - (a.s - this.son) / Math.max(1, a.v); this.bitenler.push(a.i); this.olayYaz('bitis', a.i, { yer: this.bitenler.length, sure: a.bitT }); } }
    for (const a of L) if (a.durum === 'bitti') this.sonra(a, dt);
    // ---- sıralama ve geçişler ----
    if (!this._st || this.t - this._st > 0.25) { this._st = this.t; const eski = L.map((a) => a.sira); this.sirala(); if (this.t > 9) for (const a of L) { if (a.durum !== 'kos' || a.sira >= eski[a.i]) continue; const b = L.find((c) => c !== a && c.durum === 'kos' && eski[c.i] < eski[a.i] && c.sira > a.sira); if (b && (!a.gt || this.t - a.gt > 2.5 || a.gb !== b.i)) { a.gt = this.t; a.gb = b.i; this.olayYaz('gecis', a.i, { j: b.i, yer: a.sira, ic: a.d < b.d ? 1 : 0, verdi: b.veriyor && b.hedef === a.i ? 1 : 0 }); } } }
    // yarış ne zaman biter: birinci girdikten sonra herkes girince ya da 45 sn dolunca
    if (!this.bitti && this.bitenler.length) { const ilk = L[this.bitenler[0]].bitT; if (!L.some((a) => a.durum === 'kos') || this.t > ilk + 45) { for (const a of this.sirala()) if (a.durum === 'kos') { a.durum = 'bitti'; a.bitT = 9999 - a.s / 1e3; a.yarim = 1; this.bitenler.push(a.i); } this.sirala(); this.bitti = true; this.bitisT = this.t; this.olayYaz('son', -1); } } else if (!this.bitti && !L.some((a) => a.durum === 'kos')) { this.bitti = true; this.bitisT = this.t; this.sirala(); this.olayYaz('son', -1); }
  }

  // bitişten sonra: birinci iç kulvarda ağır dörtnalla zafer turuna çıkar; ötekiler dışa açılıp aralıklı durur
  sonra(a, dt) { const yer = this.bitenler.indexOf(a.i); if (a.e2 === undefined) { a.e2 = 0; a.hz = Math.max(26, 104 - 12 * yer); a.fr = Math.max(1.1, (a.v * a.v) / (2 * a.hz)); a.dh = 16 + ((yer * 2) % 3) * 5.4; } if (yer === 0) { a.v += clamp(7.4 - a.v, -1.6 * dt, 1.5 * dt); a.hedD = 10.4; } else { a.v = Math.max(0, a.v - a.fr * dt); a.hedD = a.dh; } const yv = Math.min(2.2, a.v * 0.3), hy = clamp((a.hedD - a.d) * 0.6, -yv, yv); a.vd += clamp(hy - a.vd, -4 * dt, 4 * dt); if (a.v < 0.3) a.vd = 0; a.d += a.vd * dt; const ds = a.v * dt * (donuste(a.s) ? R0 / a.d : 1); a.e2 += ds; a.s += ds; a.a = 0; }

  // ---------- şans ve ustalık ----------
  risk(a) { const p = a.p, C = CIZGI[a.itaatsiz ? 'dis' : a.cizgi], T = a.gT, yakin = this.L.filter((b) => b !== a && b.durum === 'kos' && Math.abs(b.s - a.s) < 8 && Math.abs(b.d - a.d) < 6).length; return 0.015 * C.risk * (T === 'zorla' ? 1.6 : T === 'dinlen' ? 0.6 : 1) * Math.exp((55 - (p.usta * 0.6 + p.soguk * 0.25 + p.uyum * 0.15)) / 27) * (1 + 0.55 * yakin) * (a.E < 18 ? 1.5 : 1) * (1 + (100 - a.sag) * 0.011) * p.riskC * (this.o.zemin && this.o.zemin.kaygan ? 1.35 : 1); }
  donusSina(a) {
    const r = this.r, p = a.p, R = this.risk(a); // gevşek teker: zorladıkça açılır
    if (a.gevsek > 0) { const zor = (a.gT === 'zorla' ? 1.7 : a.gT === 'dinlen' ? 0.45 : 1) * (a.cizgi === 'ic' ? 1.35 : a.cizgi === 'dis' ? 0.5 : 0.9); a.gevsek = Math.min(1.4, a.gevsek + 0.085 * zor); if (!a.gevBil && a.gevsek > 0.42) { a.gevBil = 1; this.olayYaz('gevsek', a.i); } if (a.gevsek > 0.72 && r() < (a.gevsek - 0.62) * 0.5 * zor) { this.kaza(a, 'teker'); return; } }
    if (r() > R) return; const agir = r() + (a.gT === 'zorla' ? 0.09 : 0) + (a.cizgi === 'ic' ? 0.05 : -0.06) - (p.usta - 50) * 0.0016 + (100 - a.sag) * 0.0016;
    if (agir > 0.8) this.kaza(a, a.d < 11.5 ? 'direk' : 'savrulma'); else if (agir > 0.42 && a.d < 12.5) { a.sag = Math.max(5, a.sag - r.a(9, 24) * p.kirC); a.v *= 0.82; a.kayma = r.a(1.6, 3); a.cezaT = 0.5; this.olayYaz('siyirma', a.i); } else { a.kayma = r.a(3.5, 7.5); a.v *= 0.9; a.cezaT = 0.7; this.olayYaz('savrulma', a.i); } }
  temas(a, b) { if (this.t - a.temasT < 2.2 || this.t - b.temasT < 2.2 || a.s < 20) return; const r = this.r; a.temasT = b.temasT = this.t; const guc = (x) => x.p.usta * 0.4 + x.p.cesur * 0.25 + x.p.govde * 0.35 + r.a(0, 38) + (x.sikis ? 12 : 0), ga = guc(a), gb = guc(b), y = ga > gb ? b : a, k = ga > gb ? a : b, fark = Math.abs(ga - gb), D = donuste(a.s); y.v *= 0.86; y.cezaT = 0.55; k.v *= 0.96; y.kayma += (y.d > k.d ? 1 : -1) * r.a(0.8, 2); const zar_ = r(), kz = (D ? 0.085 : 0.03) * (1 + fark / 40) * (1 + (100 - y.sag) * 0.012) * y.p.riskC; y.sag = Math.max(4, y.sag - r.a(4, 13) * y.p.kirC); k.sag = Math.max(4, k.sag - r.a(1, 6) * k.p.kirC); const cift = Math.max(a.sikis, b.sikis); this.olayYaz('temas', k.i, { j: y.i, kasit: cift ? 1 : 0 }); if (zar_ < kz) this.kaza(y, 'carpisma', k.i); }
  kaza(a, neden, j = -1) { if (a.durum !== 'kos') return; a.durum = 'kaza'; a.kazaT = this.t; a.neden = neden; { const c = yer(a.s, a.d, a.kz), kay = a.v * 0.5 + Math.max(0, a.v - 1.6) ** 2 / 17, q = sd(c[0] + Math.sin(c[2]) * kay, c[1] + Math.cos(c[2]) * kay); this.kazalar.push({ t: this.t, s: q[0] + Math.floor(Math.max(0, a.s) / TUR) * TUR, d0: Math.min(q[1], 37), d: Math.min(q[1], 37), i: a.i }); } this.olayYaz('kaza', a.i, { neden, j, s: a.s, d: a.d, v: a.v }); this.sirala(); }
  // bütün yarışı çizimsiz koştur (denge denemeleri, "sonuca atla")
  kostur(enCok = 700) { if (!this.basladi) this.basla(); while (!this.bitti && this.t < enCok) this.adim(); return this.sonuc(); }
  sonuc() { return this.sirala().map((a, k) => ({ yer: k + 1, i: a.i, takim: a.takim, ad: a.ad, sure: a.durum === 'bitti' && !a.yarim ? a.bitT : null, durum: a.durum, neden: a.neden, tur: a.tur, eniyi: a.eniyi, E: a.E, sag: a.sag })); }
}
