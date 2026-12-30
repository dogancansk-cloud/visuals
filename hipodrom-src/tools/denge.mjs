// Altı dörtlünün dengesi: aynı sürücü, rakipsiz; 3, 5 ve 7 turda en iyi süreleri Kapadokya'ya göre yazar.   node tools/denge.mjs
import { kos, EN_IYI } from './ideal.mjs';
import { DORTLU } from '../src/dortlu.js';
const SUR = [{}, { cesaret: 1.04 }, { duz: 5.5, giris: 5, apeks: 3, cikis: 5, cesaret: 1.0 }, { duz: 7, giris: 9, apeks: 3.4, cikis: 8, cesaret: 0.98 }];      // dört ayrı sürüş biçimi
const T = DORTLU.map(d => [3, 5, 7].map(tur => { let t = 0; for (const s of SUR) t += kos({ ...EN_IYI, ...s }, 2, tur, { k: d.k }).t; return t / SUR.length; }));
console.log('dörtlü      3 tur          5 tur          7 tur');
DORTLU.forEach((d, i) => console.log(d.id.padEnd(10), T[i].map((t, j) => (t.toFixed(1) + ' (' + (t - T[0][j] >= 0 ? '+' : '') + (t - T[0][j]).toFixed(1) + ')').padEnd(14)).join(' ')));
