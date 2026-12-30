// Klavyeyle oynayan birini taklit eder: dümen ve gaz yalnız açık/kapalı, kararlar gecikmeli. node tools/sim3.mjs
import { Yaris, KISILIK } from '../src/yaris.js';
import { Surus } from '../src/rakip.js';
import { O } from '../src/olcu.js';
const dt = 1 / 120;
function kos(ad, kisilik, o, tohum) {
  const y = new Yaris({ oto: false, tohum, geri: 0.1 }), S = new Surus({ ...KISILIK[0], ...kisilik }, tohum * 3 + 2), g = { gaz: 0, fren: 0, don: 0, kamci: false }, kuyruk = [];
  let sayac = 0, enU = 0, enFi = 0, olay = [];
  for (let i = 0; i < 120 * 100; i++) {
    const b = y.B[0];
    if (y.durum !== 'geri' && b.durum === 'yaris' && --sayac <= 0) {
      sayac = Math.round(120 / o.hz); const k = S.karar(b, y.B, y.t, sayac * dt);
      kuyruk.push({ t: y.t + o.gecikme, don: Math.abs(k.don) > o.esik ? Math.sign(k.don) : 0, fren: k.fren > 0.3 ? 1 : 0, gaz: o.hepGaz ? 1 : (k.gaz > 0 ? 1 : 0), kamci: o.kamci && k.kamci });
    }
    while (kuyruk.length && kuyruk[0].t <= y.t) { const k = kuyruk.shift(); g.don = k.don; g.fren = k.fren; g.gaz = k.fren ? 0 : k.gaz; g.kamci = k.kamci; }
    y.adim(dt, g); g.kamci = false;
    enU = Math.max(enU, Math.abs(b.u)); enFi = Math.max(enFi, Math.abs(b.fi));
    for (const e of b.olay) if (!['kamci', 'basla'].includes(e)) olay.push(e + '@' + b.s.toFixed(0)); for (const q of y.B) q.olay.length = 0;
    if (b.durum !== 'yaris' && y.sonT > 0.5) break;
  }
  const b = y.B[0], dig = y.B.slice(1).map(r => r.durum === 'bitti' ? r.sure.toFixed(1) : r.durum[0] + r.s.toFixed(0)).join('/');
  return `${b.durum === 'bitti' ? b.sure.toFixed(2) + 's #' + b.yer : (b.kaza ? b.kaza.tur : b.durum) + '@' + b.s.toFixed(0)}  u${enU.toFixed(1)} fi${enFi.toFixed(2)} nf${b.nefes.toFixed(2)}  rakip ${dig}  [${olay.slice(0, 5).join(',')}]`;
}
const DENE = [
  ['iyi oyuncu (8 Hz, 0.15 sn)', {}, { hz: 8, gecikme: 0.15, esik: 0.3, kamci: true }],
  ['orta (5 Hz, 0.25 sn)', { cesaret: 1.0 }, { hz: 5, gecikme: 0.25, esik: 0.35, kamci: true }],
  ['acemi: geç fren, hep gaz', { cesaret: 1.5, seyir: 99 }, { hz: 4, gecikme: 0.3, esik: 0.4, hepGaz: true }],
  ['acemi: frensiz, hep gaz', { cesaret: 6, seyir: 99 }, { hz: 4, gecikme: 0.3, esik: 0.4, hepGaz: true }],
  ['temkinli: erken fren, kamçısız', { cesaret: 0.75, seyir: 13.2 }, { hz: 5, gecikme: 0.25, esik: 0.35 }],
];
for (const [ad, k, o] of DENE) { console.log(ad); for (let t = 1; t <= 4; t++) console.log('   ', kos(ad, k, o, t)); }
