// Tek arabanın en iyi süresi (rakipsiz, çizimsiz): zorluk ve dörtlü ayarının ölçüsü.
// node tools/ideal.mjs [deneme sayısı] [tur] [dörtlü no]   → rastgele arama ile en hızlı şerit ve cesaret.   kos(): başka araçlar da kullanır.
import { Yaris } from '../src/yaris.js';
import { Surus } from '../src/rakip.js';
import { DORTLU } from '../src/dortlu.js';
const dt = 1 / 120;
/** p: { duz, giris, apeks, cikis, cesaret, tempo, stil, hata } ; at: birime yazılacak alanlar ({ k }) */
export function kos(p, tohum = 1, tur = 7, at = null) {
  const y = new Yaris({ oto: true, geri: 0.05, tohum, tur }); y.B.length = 1; y.S.length = 1; const b = y.B[0]; b.guc = 1;
  y.S[0] = new Surus({ hata: 0, tepki: 0, sald: 0, bas: y.S[0].o.bas, ...p }, 5); if (at) Object.assign(b, at);
  for (let n = 0; n < 120 * 600; n++) { y.adim(dt, null); if (b.durum !== 'yaris' && y.durum !== 'geri') break; b.olay.length = 0; b.vurus.length = 0; }
  return { t: b.durum === 'bitti' ? b.sure : 999, nefes: b.nefes, kaza: b.kaza ? b.kaza.neden : '' };
}
export const EN_IYI = { duz: 4.0, giris: 1.5, apeks: 2.5, cikis: 2.6, cesaret: 1.10, tempo: 1 };
if (process.argv[1].endsWith('ideal.mjs')) {
  const kac = +(process.argv[2] || 200), tur = +(process.argv[3] || 7), no = +(process.argv[4] || 0), at = { k: DORTLU[no].k };
  let r = 12345; const rast = () => { r = (r * 1103515245 + 12345) % 2147483648; return r / 2147483648; }, U = (a, b) => a + (b - a) * rast();
  let en = { ...kos(EN_IYI, 1, tur, at), p: EN_IYI }; const top = []; console.log(DORTLU[no].id, 'başlangıç', en.t.toFixed(1));
  for (let i = 0; i < kac; i++) {
    const q = en.p, p = { duz: Math.max(2.6, q.duz + U(-1.2, 1.2)), giris: q.giris + U(-1.5, 1.5), apeks: Math.max(2.2, q.apeks + U(-0.6, 0.6)), cikis: q.cikis + U(-1.5, 1.5), cesaret: q.cesaret + U(-0.03, 0.03), tempo: q.tempo + U(-0.01, 0.01) };
    const s = kos(p, 1 + i % 3, tur, at); if (s.t < 999) top.push(s.t); if (s.t < en.t) { en = { ...s, p }; console.log(i, s.t.toFixed(1), 'nefes', s.nefes.toFixed(2), JSON.stringify(p, (k, v) => typeof v === 'number' ? +v.toFixed(2) : v)); }
  }
  top.sort((a, b) => a - b); console.log('en iyi on:', top.slice(0, 10).map(q => q.toFixed(1)).join(' '), '| bitiren', top.length, '/', kac);
}
