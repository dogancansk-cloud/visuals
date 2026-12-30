// Çizimsiz yarış denemesi: node tools/sim.mjs [kaç yarış] [oto=1] 
import { Yaris, KISILIK } from '../src/yaris.js';
import { O } from '../src/olcu.js';
const n = +(process.argv[2] || 3), ayr = process.argv.includes('ayr');
for (let k = 0; k < n; k++) {
  const y = new Yaris({ oto: true, tohum: k + 1, geri: 0.1 }), dt = 1 / 120; let enU = [0, 0, 0, 0], enFi = [0, 0, 0, 0], enV = [0, 0, 0, 0], olay = [[], [], [], []], vViraj = [99, 99, 99, 99];
  for (let i = 0; i < 120 * 90; i++) {
    y.adim(dt, null);
    for (const b of y.B) { enU[b.i] = Math.max(enU[b.i], Math.abs(b.u)); enFi[b.i] = Math.max(enFi[b.i], Math.abs(b.fi)); enV[b.i] = Math.max(enV[b.i], b.v); if (b.s > O.LA && b.s < O.LA + O.LB) vViraj[b.i] = Math.min(vViraj[b.i], b.v);
      for (const e of b.olay) if (e !== 'kamci') olay[b.i].push(e + '@' + b.s.toFixed(0)); b.olay.length = 0; }
    if (ayr && i % 60 === 0) console.log((i / 120).toFixed(1), y.B.map(b => `${b.s.toFixed(0)}:${b.v.toFixed(1)}:${b.nefes.toFixed(2)}:${(-b.x - O.SP).toFixed(1)}`).join('  '));
    if (y.B.every(b => b.durum !== 'yaris')) break;
  }
  console.log('yaris', k + 1, y.B.map(b => `${['K', 'M', 'Y', 'B'][b.i]} ${b.durum === 'bitti' ? b.sure.toFixed(2) + 's #' + b.yer : b.durum + '@' + b.s.toFixed(0)} enV${enV[b.i].toFixed(1)} vir${vViraj[b.i].toFixed(1)} u${enU[b.i].toFixed(1)} fi${enFi[b.i].toFixed(2)} nf${b.nefes.toFixed(2)} [${olay[b.i].slice(0, 6).join(',')}]`).join('\n   '));
}
