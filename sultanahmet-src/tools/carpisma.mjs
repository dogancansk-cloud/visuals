// Diorama denetimi. Her aşama için: insan, ağaç, ev ve şantiye parçaları yapıların içine giriyor mu, insanların ayağı yere basıyor mu?
// node sultanahmet-src/tools/carpisma.mjs [aşama…]      (hepsi yaklaşık 2 dakika)
// SIL=1 ile çalıştırılırsa santiye.js'teki SIL listesine girecek kişi sıralarını da yazar.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const K = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), V = fs.readFileSync(K + '/sultanahmet-insaat/index.html', 'utf8').match(/main\.js(\?v=\w+)/)[1], al = (p) => import(K + p + V);      // sayfayla aynı sürüm: modüller tek kez yüklenir
const THREE = await import(K + '/istanbul3d-v2/lib/three.module.min.js'), { Kit2 } = await al('/sultanahmet/src/kit.js'), DIS = await al('/sultanahmet/src/dis.js'), { PARCA } = await al('/sultanahmet/src/ic.js'), KL = await al('/sultanahmet-insaat/src/kulliye.js'), S = await al('/sultanahmet-insaat/src/santiye.js'), { KES } = await al('/sultanahmet-insaat/src/veri.js');
const YAPI = { ...DIS, ...Object.fromEntries(DIS.minareler.map((f, i) => ['minare' + i, f])), ...Object.fromEntries(PARCA.map(([id, f]) => ['i_' + id, f])), ...KL.YAPILAR, zemin0: (k) => KL.zemin(k, 0), zemin1: (k) => KL.zemin(k, 1), dolgu0: (k) => KL.dolgu(k, 0), dolgu1: (k) => KL.dolgu(k, 1, 1), dolgu2: (k) => KL.dolgu(k, 0, 1), cukur: KL.cukur, evler: KL.evler };
const GEC = /^(kaide|altlik|toprakIci|dosemeAlti|avluAlti)$/, YER = /^(zemin|dolgu|cukur)/;      // görünmeyen ya da üstüne basılan parçalar

// yüzeyleri 25 cm'lik küplere yaz
const G = 0.25, h = (v) => Math.floor(v / G), anahtar = (x, y, z) => ((h(x) + 3000) * 8192 + (h(z) + 3000)) * 1024 + (h(y) + 200), kitler = {}, kit = (id, f) => { if (!kitler[id]) { kitler[id] = new Kit2(THREE, 2); f(kitler[id]); } return kitler[id]; };
function tara(k, ust, f) {
  for (let i = 0; i < k.I.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((j) => { const q = k.I[i + j] * 3; return [k.P[q], k.P[q + 1], k.P[q + 2]]; }), u = b.map((x, j) => x - a[j]), v = c.map((x, j) => x - a[j]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], dik = Math.abs(n[1]) / (Math.hypot(...n) || 1);
    const s = Math.max(1, Math.ceil(Math.max(Math.hypot(...u), Math.hypot(...v), Math.hypot(...c.map((x, j) => x - b[j]))) / (G * 0.7)));
    for (let p = 0; p <= s; p++) for (let q = 0; q <= s - p; q++) { const [x, y, z] = a.map((w, j) => w + (u[j] * p + v[j] * q) / s); if (y <= ust) f(x, y, z, dik); }
  }
}
const yuv = (P) => JSON.stringify(P.slice(0, 6).map((p) => p.map((x) => +x.toFixed(1))));
kit('evler', KL.evler); const AGAC = KL.agacYeri(), istenen = process.argv.slice(2).map(Number); let sorun = 0;
for (const a of istenen.length ? istenen : [0, 1, 2, 3, 4, 5, 6, 7]) {
  const dolu = new Map(), taban = new Map(), koy = (id) => (x, y, z, dik) => { const q = anahtar(x, y, z); if (!dolu.has(q)) dolu.set(q, id); if (dik > 0.6) { const w = h(x) * 8192 + h(z); if (!taban.has(w)) taban.set(w, []); taban.get(w).push(y); } };
  for (const id in YAPI) { if (!KES[id] || GEC.test(id) || id === 'evler') continue; const y = KES[id][a]; if (y < -900 || (id === 'cukur' && a > 1)) continue; tara(kit(id, YAPI[id]), y > 900 ? 1e9 : y, koy(id)); }
  const yapi = new Map(dolu), P = S.insanlar(a, process.env.SIL), sil = new Set(), bos = [], ic = {}; console.log('aşama', a, '·', P.length, 'insan');
  // evler ve şantiye parçaları yapılarla kesişiyor mu (iskelenin duvara değmesi beklenir)
  for (const [id, f] of [['evler', KL.evler], ...S.SANTIYE.filter(([, x, y]) => a >= x && a <= y).map((s) => [s[0], s[3]])]) { const O = {}; tara(kit(id, f), 1e9, (x, y, z) => { const w = yapi.get(anahtar(x, y, z)); if (w && !YER.test(w)) (O[w] ||= []).push([x, y, z]); }); for (const w in O) if (O[w].length > 25) console.log('  ', id, '↔', w, O[w].length, yuv(O[w].slice(0, 2))); tara(kit(id, f), 1e9, koy(id)); }
  P.forEach(([u, v, y], i) => {
    let bas = 0; for (const dx of [-1, 0, 1]) for (const dz of [-1, 0, 1]) for (const q of taban.get((h(u) + dx) * 8192 + h(v) + dz) || []) if (Math.abs(q - y) < 0.35) bas = 1; if (!bas) { bos.push([u, y, v]); sil.add(i); }
    const O = {}; for (let t = 0.5; t < 1.8; t += G) for (const [dx, dz] of [[0, 0], [0.2, 0], [-0.2, 0], [0, 0.2], [0, -0.2]]) { const w = dolu.get(anahtar(u + dx, y + t, v + dz)); if (w) O[w] = (O[w] || 0) + 1; } for (const w in O) if (O[w] >= 2) { (ic[w] ||= []).push([u, y, v]); sil.add(i); }
  });
  if (bos.length) console.log('   ayağı yere basmayan', bos.length, yuv(bos)); for (const w in ic) console.log('  ', w, 'içinde', ic[w].length, 'insan', yuv(ic[w])); sorun += sil.size; if (process.env.SIL) console.log('   SIL', a + ':', JSON.stringify([...sil]));
  for (const [, u, v, y, k] of [...AGAC[0], ...(a >= 6 ? AGAC[1] : [])]) { const O = {}; for (let t = 0.6; t < 5; t += 0.5) for (let q = 0; q < 8; q++) for (const r of [0.2, 1.2 * k + 0.3]) { const w = dolu.get(anahtar(u + r * Math.cos(q * 0.785), y + t, v + r * Math.sin(q * 0.785))); if (w) O[w] = (O[w] || 0) + 1; } for (const w in O) if (O[w] >= 3) { sorun++; console.log('   ağaç', u.toFixed(0), v.toFixed(0), '↔', w, O[w]); } }
}
console.log(sorun ? 'düzeltilecek: ' + sorun : 'insan ve ağaç sorunu yok');
