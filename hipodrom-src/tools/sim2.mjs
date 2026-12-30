// Oyuncu benzetimiyle yarış (çizimsiz): node tools/sim2.mjs [yarış sayısı] [tur sayısı] [ilk tohum] [usta|iyi|orta|dikkatsiz] [dörtlü no]
// Önce rakipsiz süresi, sonra yarışlardaki yeri, süresi, kazaları.
import RAPIER from '@dimforge/rapier3d-compat';
import { Yaris } from '../src/yaris.js';
import { Enkaz } from '../src/enkaz.js';
import { DORTLU } from '../src/dortlu.js';
import { Insan } from './insan.mjs';
await RAPIER.init();
const kac = +(process.argv[2] || 6), tur = +(process.argv[3] || 7), ilk = +(process.argv[4] || 1), sev = process.argv[5] || 'orta', no = +(process.argv[6] || 0), dt = 1 / 120, E = new Enkaz(RAPIER, 1);
export function yaris(th, yalniz) {
  const y = new Yaris({ oto: false, geri: 0.2, tohum: th, tur, enkaz: yalniz ? null : E, dortlu: no }), b = y.B[0]; if (yalniz) { y.B.length = 1; y.S.length = 1; }
  const s = new Insan(sev, th, y.S[0].o.bas), bos = { gaz: 0, fren: 0, don: 0, kamci: false };
  for (let n = 0; n < 120 * 700; n++) {
    const g = y.durum !== 'geri' && b.durum === 'yaris' ? s.karar(b, y.B, yalniz ? null : E.engel, y, dt) : bos; y.adim(dt, g);
    for (const q of y.B) { q.olay.length = 0; q.vurus.length = 0; }
    if (y.durum !== 'geri' && b.durum !== 'yaris') break;
  }
  return y;
}
const Y = []; for (let i = 0; i < 6; i++) { const b = yaris(900 + i, true).B[0]; Y.push(b.durum === 'bitti' ? b.sure.toFixed(1) : 'kaza ' + b.kaza.tur + '/' + b.kaza.neden); }
console.log(`[${sev}, ${DORTLU[no].id}] rakipsiz: ${Y.join('  ')}`);
let bitti = 0, topYer = 0, topSure = 0; const kazalar = {}, yerler = [];
for (let th = ilk; th < ilk + kac; th++) {
  const y = yaris(th), b = y.B[0], kz = y.B.slice(1).filter(q => q.durum === 'kaza').length;
  if (b.durum === 'bitti') { bitti++; topYer += b.yer; topSure += b.sure; yerler.push(b.yer); } else { const k = b.kaza ? b.kaza.tur + '(' + b.kaza.neden + ')' : '?'; kazalar[k] = (kazalar[k] || 0) + 1; yerler.push('x'); }
  if (process.argv.includes('ayrinti')) console.log(`#${th} ${b.durum === 'bitti' ? 'bitirdi ' + b.yer + '. ' + b.sure.toFixed(1) + ' sn' : 'KAZA ' + b.kaza.tur + ' (' + b.kaza.neden + ') tur ' + (b.tur + 1) + ', s ' + b.s.toFixed(0)}   birinci ${y.bitis.length ? y.bitis[0] + ': ' + y.B[y.bitis[0]].sure.toFixed(1) : '-'}  rakip kazası ${kz}`);
}
const say = n => yerler.filter(q => q !== 'x' && q <= n).length;
console.log(`  ${kac} yarış × ${tur} tur: bitirdi ${bitti}, birinci ${say(1)} (%${Math.round(100 * say(1) / kac)}), ilk üç ${say(3)} (%${Math.round(100 * say(3) / kac)}), ort yer ${(topYer / Math.max(1, bitti)).toFixed(1)}, ort süre ${(topSure / Math.max(1, bitti)).toFixed(1)}  | ${yerler.join(' ')} | ${JSON.stringify(kazalar)}`);
