// Çizimsiz yarış: node tools/sim.mjs [yarış sayısı] [tur sayısı] [ilk tohum]   → bitiş sırası, süreler, kazalar, sayısal sağlamlık.
import RAPIER from '@dimforge/rapier3d-compat';
import { Yaris, N } from '../src/yaris.js';
import { Enkaz } from '../src/enkaz.js';
import { O } from '../src/olcu.js';
await RAPIER.init();
const kac = +(process.argv[2] || 3), tur = +(process.argv[3] || O.TURLAR), ilk = +(process.argv[4] || 1), AD = ['K1', 'M1', 'Y1', 'B1', 'K2', 'M2', 'Y2', 'B2'], dt = 1 / 120, E = new Enkaz(RAPIER, 1);
let topKaza = 0, topSure = 0, bozuk = 0; const t00 = performance.now();
for (let th = ilk; th < ilk + kac; th++) {
  const y = new Yaris({ oto: true, geri: 0.2, tohum: th, tur, enkaz: E }), kaza = [], olaylar = {}; let enP = 0, hiz = 0, hizN = 0;
  for (let n = 0; n < 120 * 700; n++) {
    y.adim(dt, null);
    for (const b of y.B) {
      if (!isFinite(b.x + b.z + b.th + b.psi + b.v + b.u + b.fi)) { bozuk++; console.log('!!! SAYI BOZULDU', AD[b.i], y.sure.toFixed(1)); n = 1e9; break; }
      if (b.olay.includes('kaza')) kaza.push(`${AD[b.i]}:${b.kaza.tur}(${b.kaza.neden})@${y.sure.toFixed(0)}sn/t${b.tur + 1}/s${b.kaza.s.toFixed(0)}`);
      for (const o of b.olay) olaylar[o] = (olaylar[o] || 0) + 1; for (const v of b.vurus) olaylar['v:' + v[0]] = (olaylar['v:' + v[0]] || 0) + 1;
      if (b.durum === 'yaris') { hiz += b.v; hizN++; } b.olay.length = 0; b.vurus.length = 0;
    }
    enP = Math.max(enP, E.parca.length);
    if (y.durum !== 'geri' && y.B.every(b => b.durum !== 'yaris') || y.sure > 650) break;
  }
  topKaza += kaza.length; const bit = y.bitis.map(i => `${AD[i]} ${y.B[i].sure.toFixed(1)}`); topSure += y.bitis.length ? y.B[y.bitis[0]].sure : 0;
  console.log(`#${th} kapi[${y.kapi.join(',')}] bitis: ${bit.join(' | ') || '-'}`);
  console.log(`   kaza(${kaza.length}): ${kaza.join(' ') || '-'}  ort hiz ${(hiz / Math.max(1, hizN)).toFixed(1)}  parca ${enP}  olay ${Object.entries(olaylar).map(([k, v]) => k + '=' + v).join(' ')}`);
}
console.log(`ozet: ${kac} yaris, ${tur} tur, ort kazanan suresi ${(topSure / kac).toFixed(1)} sn, yaris basina kaza ${(topKaza / kac).toFixed(1)}, bozuk ${bozuk}, hesap ${((performance.now() - t00) / 1000).toFixed(1)} sn`);
