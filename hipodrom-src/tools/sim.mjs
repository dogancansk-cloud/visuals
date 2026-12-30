// Çizimsiz yarış, hepsi otomatik: node tools/sim.mjs [yarış sayısı] [tur sayısı] [ilk tohum] [ayrinti]   → bitiş süreleri, kim kazanır, kazalar, sayısal sağlamlık.
import RAPIER from '@dimforge/rapier3d-compat';
import { Yaris, N } from '../src/yaris.js';
import { Enkaz } from '../src/enkaz.js';
import { O } from '../src/olcu.js';
import { DORTLU } from '../src/dortlu.js';
await RAPIER.init();
const kac = +(process.argv[2] || 3), tur = +(process.argv[3] || O.TURLAR), ilk = +(process.argv[4] || 1), ayr = process.argv.includes('ayrinti'), dt = 1 / 120, E = new Enkaz(RAPIER, 1);
let topKaza = 0, bozuk = 0; const t00 = performance.now(), yerS = Array.from({ length: 8 }, () => []), kazan = Array(8).fill(0), atKazan = {}, sureler = Array.from({ length: 8 }, () => []), nedenler = {}; let gecis = 0;
for (let th = ilk; th < ilk + kac; th++) {
  const y = new Yaris({ oto: true, geri: 0.2, tohum: th, tur, enkaz: E, dortlu: th % 6 }), kaza = []; let onceki = '';
  for (let n = 0; n < 120 * 700; n++) {
    y.adim(dt, null);
    for (const b of y.B) {
      if (!isFinite(b.x + b.z + b.th + b.psi + b.v + b.u + b.fi)) { bozuk++; console.log('!!! SAYI BOZULDU', b.i, y.sure.toFixed(1)); n = 1e9; break; }
      if (b.olay.includes('kaza')) { kaza.push(`${b.i}:${b.kaza.tur}(${b.kaza.neden})@t${b.tur + 1}/s${b.kaza.s.toFixed(0)}`); const k = b.kaza.tur + '(' + b.kaza.neden.replace(/[\d.]+/g, '').trim() + ')'; nedenler[k] = (nedenler[k] || 0) + 1; }
      b.olay.length = 0; b.vurus.length = 0;
    }
    if (n % 120 === 0 && y.sure > 20) { const s = y.sira().slice(0, 4).join(''); if (s !== onceki) { gecis++; onceki = s; } }
    if (y.durum !== 'geri' && y.B.every(b => b.durum !== 'yaris') || y.sure > 650) break;
  }
  topKaza += kaza.length; y.bitis.forEach((i, k) => { yerS[k].push(y.B[i].sure); sureler[i].push(y.B[i].sure); }); if (y.bitis.length) { const w = y.bitis[0]; kazan[w]++; const d = DORTLU[y.B[w].dortlu].id; atKazan[d] = (atKazan[d] || 0) + 1; }
  if (ayr) console.log(`#${th} ${y.bitis.map(i => i + ' ' + y.B[i].sure.toFixed(1)).join(' | ') || '-'}   kaza: ${kaza.join(' ') || '-'}`);
}
const ort = a => a.length ? (a.reduce((p, q) => p + q, 0) / a.length).toFixed(1) : '-';
console.log(`${kac} yarış × ${tur} tur | yer yer ortalama süre: ${yerS.map(ort).join('  ')}  (birincinin en iyi/kötüsü ${Math.min(...yerS[0]).toFixed(1)}–${Math.max(...yerS[0]).toFixed(1)})`);
console.log(`  sürücü başına ortalama: ${sureler.map((a, i) => i + ': ' + ort(a)).join('  ')}  | kazanma: ${kazan.join(' ')}  | atlar: ${JSON.stringify(atKazan)}`);
console.log(`  yarış başına kaza ${(topKaza / kac).toFixed(2)} ${JSON.stringify(nedenler)}  | ilk dörtte sıra değişimi ${(gecis / kac).toFixed(0)}/yarış | bozuk ${bozuk} | hesap ${((performance.now() - t00) / 1000).toFixed(0)} sn`);
