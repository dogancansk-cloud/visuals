import { F, birimYap, adim, carpis } from '../src/fizik.js';
const dt = 1 / 120;
function dene(ad, v0, girdi, x = -25, z = 0, sure = 6, th = 0) {
  const b = birimYap(0, x, z); b.v = v0; b.th = th; b.psi = th; let enU = 0, enFi = 0, kazaT = -1, log = [];
  for (let i = 0; i < sure * 120; i++) {
    const t = i * dt, g = typeof girdi === 'function' ? girdi(t, b) : girdi; adim(b, g, dt); carpis([b], dt);
    enU = Math.max(enU, Math.abs(b.u)); enFi = Math.max(enFi, Math.abs(b.fi));
    if (b.durum === 'kaza' && kazaT < 0) { kazaT = t; log.push(b.kaza.tur); }
    for (const e of b.olay) if (e !== 'kaza') log.push(e + '@' + t.toFixed(2)); b.olay.length = 0;
    if (kazaT >= 0) break;
  }
  console.log(ad.padEnd(34), 'kaza', kazaT < 0 ? '-   ' : kazaT.toFixed(2), 'enU', enU.toFixed(2), 'enFi', enFi.toFixed(2), 'v', b.v.toFixed(1), 'yon', (b.th * 57.3).toFixed(0), 'x', b.x.toFixed(1), 'z', b.z.toFixed(1), log.slice(0, 5).join(','));
}
const G = (gaz, don, fren = 0) => ({ gaz, fren, don, kamci: false });
for (const v of [8, 10, 12, 14, 16]) dene('tam sola, gaz, v=' + v, v, G(1, 1));
for (const v of [12, 14, 16]) dene('tam sola, gazsiz, v=' + v, v, G(0, 1));
for (const v of [12, 16]) dene('yarim sola, gaz, v=' + v, v, G(1, 0.5));
dene('16 → 0.6 sn sola, birak', 16, (t) => G(1, t < 0.6 ? 1 : 0));
dene('16 → 1.0 sn sola, birak', 16, (t) => G(1, t < 1.0 ? 1 : 0));
dene('16 → 1.4 sn sola, birak', 16, (t) => G(1, t < 1.4 ? 1 : 0));
dene('sola-saga zikzak 16', 16, (t) => G(1, Math.sin(t * 4) > 0 ? 1 : -1));
dene('spinaya egik 12 (10 derece)', 12, G(1, 0), -8, 0, 4, 0.17);
dene('spinaya egik 12 (30 derece)', 12, G(1, 0), -9, 0, 4, 0.52);
dene('spinaya dik 12', 12, G(1, 0), -12, 0, 4, 1.57);
dene('dis duvara egik 14 (15 derece)', 14, G(1, 0), -35, 0, 4, -0.26);
dene('meta: icten 9 ile siki donus', 9, (t, b) => G(0.6, b.z > 190 ? 1 : 0), -6.2, 170, 6);
dene('meta: icten 7 ile siki donus', 7, (t, b) => G(0.5, b.z > 191 ? 1 : 0), -6.2, 170, 8);
dene('fren 16→0', 16, G(0, 0, 1), -25, 0, 4);
dene('kalkis 0→', 0, G(1, 0), -25, -100, 8);
