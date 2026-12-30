// Klavyeyle oynayan birinin benzetimi (çizimsiz): node tools/sim2.mjs [yarış sayısı] [tur sayısı] [ilk tohum] [usta|orta|acemi]
// Oyuncunun arabasını, pisti bilen bir sürücünün kararları sürer; ama kararlar gecikmeyle ve yalnız tuşlarla (tam sol / tam sağ / boş, gaz var / yok) uygulanır.
import RAPIER from '@dimforge/rapier3d-compat';
import { Yaris } from '../src/yaris.js';
import { Enkaz } from '../src/enkaz.js';
import { O } from '../src/olcu.js';
await RAPIER.init();
const kac = +(process.argv[2] || 6), tur = +(process.argv[3] || 3), ilk = +(process.argv[4] || 1), sev = process.argv[5] || 'orta', dt = 1 / 120, E = new Enkaz(RAPIER, 1);
const AYAR = { usta: { gec: 0.10, esik: 0.18, gazHep: false, kamci: 1 }, orta: { gec: 0.22, esik: 0.30, gazHep: false, kamci: 0.5 }, acemi: { gec: 0.34, esik: 0.40, gazHep: true, kamci: 0.2 } }[sev];
let bitti = 0, topYer = 0, kazalar = {}, topSure = 0; const yerler = [];
for (let th = ilk; th < ilk + kac; th++) {
  const y = new Yaris({ oto: false, geri: 0.2, tohum: th, tur, enkaz: E }), S = y.S[0], b = y.B[0], kuyruk = [], tus = { gaz: 1, fren: 0, don: 0, kamci: false }; let r = th * 977 + 5;
  const rast = () => { r = (r * 1103515245 + 12345) % 2147483648; return r / 2147483648; };
  for (let n = 0; n < 120 * 700; n++) {
    if (y.durum !== 'geri' && b.durum === 'yaris') {
      const g = S.karar(b, y.B, E.engel, y, dt); kuyruk.push([g.don, g.gaz, g.fren, g.kamci]);
      const k = kuyruk.length > AYAR.gec / dt ? kuyruk.shift() : [0, 1, 0, false];
      tus.don = Math.abs(k[0]) > AYAR.esik ? Math.sign(k[0]) : 0; tus.fren = k[2] > (AYAR.gazHep ? 0.7 : 0.3) ? 1 : 0; tus.gaz = AYAR.gazHep ? (tus.fren ? 0 : 1) : (k[1] > 0.5 ? 1 : 0); tus.kamci = !!k[3] && rast() < AYAR.kamci;
    }
    y.adim(dt, tus);
    for (const q of y.B) { q.olay.length = 0; q.vurus.length = 0; }
    if (y.durum !== 'geri' && b.durum !== 'yaris') break;
  }
  const yer = y.sira().indexOf(0) + 1;
  if (b.durum === 'bitti') { bitti++; topYer += b.yer; topSure += b.sure; yerler.push(b.yer); } else { const k = b.kaza ? b.kaza.tur + '(' + b.kaza.neden + ')' : '?'; kazalar[k] = (kazalar[k] || 0) + 1; yerler.push('x'); }
  console.log(`#${th} ${b.durum === 'bitti' ? 'bitirdi ' + b.yer + '. ' + b.sure.toFixed(1) + ' sn' : 'KAZA ' + b.kaza.tur + ' (' + b.kaza.neden + ') ' + y.sure.toFixed(0) + '. sn, tur ' + (b.tur + 1) + ', s ' + b.s.toFixed(0)}   o an sira ${yer}/8, kazanan ${y.bitis.length ? y.B[y.bitis[0]].sure.toFixed(1) : '-'}`);
}
console.log(`ozet [${sev}]: ${kac} yaris x ${tur} tur: bitirdi ${bitti}, ort yer ${(topYer / Math.max(1, bitti)).toFixed(1)}, ort sure ${(topSure / Math.max(1, bitti)).toFixed(1)} sn, yerler ${yerler.join(' ')}, kazalar ${JSON.stringify(kazalar)}`);
