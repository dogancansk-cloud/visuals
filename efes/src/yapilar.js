// Efes haritasındaki yapılar, yerleşim dokusu bölgeleri, caddeler ve tekneler. Konumlar harita koordinatında (metre; x doğu, z güney),
// çoğu OpenStreetMap'teki kalıntı izlerinden (efes-src/ham/obb.json); açılar derece (u ekseninin x ile açısı).
// Ömür satırı: [yıl, durum, ayar]. Durum: 'i' inşa ediliyor (bir sonraki satıra kadar yükselir), 't' tam, 'h' hasarlı, 'r' harabe,
// 'z' yalnız temel izi, 'g' toprak altında, 'y' yok. ayar.l: ayakta kalan oran; ayar.p: parça parça oran (cephe, govde, cavea, sahne …).
import { RENK as R } from './yapi.js?v=12';

// Roma kentindeki bir yapının sık görülen ömrü: yapım → 262 depremi/Got baskını → onarım → 7. yy'da terk → gömülme → kazı
const omur = (y0, y1, o = {}) => {
  const L = [[y0, 'i'], [y1, 't']];
  if (o.d262 !== false && y1 < 262) L.push([262, 'h', { l: o.h262 ?? 0.85 }], [o.onarim ?? 320, 't']);
  if (o.ara) L.push(...o.ara);
  L.push([o.terk ?? 620, 'r', { l: o.rl ?? 0.32 }]);
  if (o.gorunur) L.push([o.iz ?? 1300, 'r', { l: o.bl ?? 0.18, p: o.bp, s: o.bs }], ...(o.son ? [] : [[1905, 'r', { l: o.bl ?? 0.18, p: o.bp, s: o.bs }]]));            // hep yer üstünde kalmış büyük kalıntılar
  else L.push([o.iz ?? 1150, 'z'], [o.gomu ?? 1400, 'g'], [o.kazi ?? 1905, 'r', { l: o.bl ?? 0.16, p: o.bp, s: o.bs }]);
  if (o.son) L.push(...o.son);
  return L;
};
// Bizans suru: Arkadiane'nin güneyinden gelir, tiyatroyu güneyden dolaşıp içeride bırakır, stadyumun doğusundan döner (Scherrer planından; çizgi yapıların üstüne binmeyecek biçimde düzeltildi)
const BIZ = [[874, 320], [1000, 350], [1160, 400], [1260, 430], [1330, 411], [1395, 419], [1440, 431], [1467, 455], [1478, 514], [1506, 526], [1546, 526], [1592, 508], [1622, 524], [1664, 590], [1760, 640], [1850, 670], [1980, 656], [2050, 610], [2040, 516], [1996, 430], [2000, 320], [2080, 240], [2110, 140], [2110, 90], [2066, 50], [1998, -60], [1990, -280], [1880, -330], [1740, -360], [1600, -360], [1520, -340], [1360, -370], [1244, -310], [1200, -30], [1080, 0], [930, -14]];

// Sur hattının Magnesia Kapısı çevresindeki parçası: sayısallaştırılan çizgi Doğu Gymnasionu'nun içinden geçiyordu; kapı ve gymnasion kalıntılarının (OSM) dışına alındı
const surDuzelt = (H) => H.map((h) => (h.some((q) => q[0] === 2241.7 && q[1] === 1139.7) ? h.flatMap((q) => (q[0] === 2245.3 ? [[2262, 1183], [2243, 1172], [2229.5, 1163.5]] : q[0] === 2241.7 ? [[2237, 1142.5], [2272, 1119], [2289, 1052], [2289, 1000]] : q[0] === 2289.6 ? [[2303, 952]] : [q])) : h));

// dış kale surunun ölçülen çizgisi Takip Kapısı'nın kulelerini de dolaşıyor; kapı ayrı kurulduğu için o parça çıkarılır
const kaleBol = (H) => H.flatMap((h) => { const a = h.findIndex((q) => q[0] === 3763.7), b = h.findIndex((q) => q[0] === 3792.7); return a > 0 && b > a ? [h.slice(0, a), h.slice(b)] : [h]; });

// YAPILAR: {id, g (grup: bilgi kartı), x, z, a, kur, p, yas, dy, duz (araziyi düzle: [L, W]), dunya (koordinatlar doğrudan dünya), H (harabe hesabı için yükseklik)}
// uçları birleşen parçalar tek çizgi yapılır (birleşim yerinde boşluk kalmasın); üç kolun buluştuğu yer ayrı kalır
const surZincir = (H) => { const L = H.map((h) => h.slice()), an = (q) => q[0].toFixed(0) + ',' + q[1].toFixed(0), say = {}; for (const h of L) for (const q of [h[0], h[h.length - 1]]) say[an(q)] = (say[an(q)] || 0) + 1;
  for (let i = 0; i < L.length; i++) for (let j = 0; j < L.length; j++) { if (i === j || !L[i] || !L[j]) continue; const a = L[i], b = L[j], u = an(a[a.length - 1]); if (say[u] !== 2) continue; const y = an(b[0]) === u ? b : an(b[b.length - 1]) === u ? b.slice().reverse() : null; if (!y) continue; L[i] = [...a, ...y.slice(1)]; L[j] = null; j = -1; }
  const K = L.filter(Boolean); for (let i = 0; i < K.length; i++) for (let j = 0; j < K.length; j++) { if (i === j || !K[i] || !K[j]) continue; const u = an(K[i][0]); if (say[u] === 2 && an(K[j][0]) === u) { K[i] = [...K[j].slice().reverse(), ...K[i].slice(1)]; K[j] = null; } } return K.filter(Boolean); };
// planda çizilmemiş kısa aralıklar: sur ayaktayken kapalı gösterilir (temsilî), kalıntıda boş bırakılır
const SUR_EK = [[[2140.7, 107.6], [2097.9, 124.6]], [[1975, 396.5], [1985, 470], [2028.8, 518.7]], [[2068.4, 528.8], [2028.8, 518.7]], [[-696.8, 214.9], [-722, 190], [-703.9, 160.6]]];

export const yapilar = (D) => { D.surHel = surZincir(surDuzelt(D.surHel)); const MUZE = D.bina.find((b) => b.length === 36 && Math.abs(b[2] - 3768.9) < 1), muzeG = Array.from({ length: 17 }, (_, i) => [MUZE[2 + 2 * i], MUZE[3 + 2 * i]]); return [
  // ---- Tarih öncesi ve Tunç Çağı ----
  { id: 'cukurici', g: 'cukurici', x: 3021, z: 1758, a: 0, kur: 'koy', p: { r: 42, n: 16, tohum: 3 }, yas: [[-6700, 't'], [-2750, 'r'], [-2400, 'y']], H: 4 },
  { id: 'apasa_ev', g: 'apasa', x: 3792, z: -1162, a: 12, kur: 'koy', p: { r: 58, n: 34, tohum: 5, tip: 'kerpic' }, yas: [[-2900, 'i'], [-2500, 't'], [-1180, 'r'], [-1040, 'y']], H: 4 },
  { id: 'apasa_sur', g: 'apasa', dunya: 1, kur: 'sur', p: { hat: [[[3722, -1100], [3745, -1215], [3800, -1262], [3850, -1215], [3860, -1120], [3835, -1070], [3760, -1065]]], kapali: true, h: 5.5, w: 3.2, kuleAra: 0, tas: R.tasK, dendan: false, ic: [3790, -1160] }, yas: [[-1700, 'i'], [-1500, 't'], [-1180, 'r', { l: 0.5 }], [-560, 'y']], H: 6 },
  // ---- Artemision ----
  { id: 'art_a', g: 'artemision', x: 3392, z: -532, a: 15.8, kur: 'tapinak', p: { L: 14, W: 8, nL: 8, nW: 4, colH: 4.6, pod: 0.6, bas: 2, ahsap: true, tas: R.kirec, duzen: 'dor' }, yas: [[-740, 'i'], [-700, 't'], [-620, 'h', { l: 0.6 }], [-570, 'y']], H: 7 },
  { id: 'art_b', g: 'artemision', x: 3392, z: -532, a: 15.8, kur: 'tapinak', p: { L: 115, W: 55, nL: 21, nW: 8, colH: 18, r: 0.95, pod: 1.2, bas: 2, dip: true, cati: R.kiremit2, duzen: 'ion', efes: 1 }, yas: [[-570, 'i'], [-460, 't'], [-356, 'r', { l: 0.5 }], [-323, 'y']], duz: [150, 80], H: 26 },
  { id: 'art_c', g: 'artemision', x: 3392, z: -532, a: 15.8, kur: 'tapinak', p: { L: 125, W: 62, nL: 21, nW: 8, colH: 18.4, r: 0.95, pod: 2.8, bas: 7, dip: true, cati: R.kiremit2, duzen: 'ion', efes: 1 }, yas: [[-323, 'i'], [-250, 't'], [262, 'h', { l: 0.82 }], [401, 'r', { l: 0.3 }], [560, 'z'], [1150, 'g']], H: 29 },
  { id: 'art_sunak', g: 'artemision', x: 3312, z: -555, a: 15.8, kur: 'avlu', p: { L: 22, W: 32, d: 3.5, h: 6, yan: 'nsw' }, yas: [[-550, 't'], [-356, 'h'], [-320, 't'], [401, 'r'], [560, 'z'], [1150, 'g'], [1965, 'z']], H: 8 },
  { id: 'art_sutun', g: 'artemision', x: 3376, z: -520, a: 0, kur: 'anit', p: { tip: 'sutun', H: 14 }, yas: [[1973, 't']], H: 15 },
  // ---- Hellenistik kuruluş ----
  { id: 'sur_hel', g: 'sur_hel', dunya: 1, kur: 'sur', p: { hat: D.surHel, ek: SUR_EK, h: 6.5, w: 2.8, kuleAra: 95, kuleH: 9.5, kuleW: 8, tas: R.tas }, yas: [[-292, 'i'], [-281, 't'], [300, 'h', { l: 0.8 }], [700, 'r', { l: 0.45 }], [1500, 'r', { l: 0.3 }]], H: 8 },
  { id: 'pavlus_kule', g: 'sur_hel', x: -700, z: -190, a: 20, kur: 'anit', p: { tip: 'kule', r: 7.5, H: 13 }, yas: [[-292, 'i'], [-281, 't'], [700, 'h', { l: 0.85 }], [1500, 'h', { l: 0.7 }]], H: 14 },
  { id: 'tiyatro_h', g: 'tiyatro', x: 1523.5, z: 437.3, a: 195.6, kur: 'tiyatro', p: { r0: 12, r1: 52, H: 19, sira: 10, kat: 2, aci: 108, sahneW: 30, sahneD: 7, sahneH: 8 }, yas: [[-250, 'i'], [-190, 't'], [40, 'y']], H: 20 },
  { id: 'tiyatro', g: 'tiyatro', x: 1523.5, z: 437.3, a: 195.6, kur: 'tiyatro', p: { r0: 12, r1: 72, H: 30, sira: 15, kat: 3, aci: 110, sahneW: 42, sahneD: 9, sahneH: 18 }, yas: [[40, 'i'], [112, 't'], [262, 'h', { l: 1, p: { sahne: 0.75 } }], [370, 't'], [620, 'h', { l: 1, p: { sahne: 0.6 } }], [1100, 'r', { l: 0.92, p: { sahne: 0.3 } }], [1500, 'r', { l: 0.8, p: { sahne: 0.2 } }], [1905, 'r', { l: 0.9, p: { sahne: 0.28 } }]], H: 32, kes: 'tiyatro' },
  { id: 'tetragonos', g: 'tetragonos', x: 1374, z: 552.5, a: 14, kur: 'avlu', p: { L: 134, W: 131, d: 11, h: 5.6, kat: 2, dukkan: 5, iki: 1, heykel: 26, saat: 1, tek: 'e', bos: [['s', 52.5, 17.4], ['w', 0, 12], ['n', 0, 12]] }, yas: omur(-285, -255, { ara: [[395, 't']], terk: 640, kazi: 1903, bl: 0.12, bs: 0.2 }), duz: [150, 150], H: 13 },
  { id: 'magnesia', g: 'magnesia', x: 2233, z: 1153, a: 20, kur: 'kapi', p: { W: 22, H: 9, D: 5, n: 3, tas: R.kirec, tip: 'kent' }, yas: [[-290, 'i'], [-280, 't'], [620, 'h'], [1100, 'r', { l: 0.25 }], [1400, 'z']], H: 11 },
  { id: 'heroon', g: 'heroon', x: 1436, z: 692, a: 129.7, kur: 'anit', p: { tip: 'heroon', r: 5, H: 10 }, yas: omur(-150, -120, { d262: false, kazi: 1904, bl: 0.3 }), H: 10 },
  // ---- Geç Hellenistik – Augustus ----
  { id: 'oktogon', g: 'oktogon', x: 1446, z: 700, a: 129.7, kur: 'anit', p: { tip: 'oktogon', r: 4.6, H: 13 }, yas: omur(-40, -25, { d262: false, kazi: 1904, bl: 0.22 }), H: 13 },
  { id: 'memmius', g: 'memmius', x: 1609, z: 859, a: 15, kur: 'anit', p: { tip: 'memmius', r: 6, H: 18 }, yas: omur(-50, -30, { d262: false, kazi: 1958, bl: 0.4 }), H: 20 },
  { id: 'devlet_agora', g: 'devlet_agora', x: 1692.5, z: 966.5, a: 15, kur: 'avlu', p: { L: 160, W: 88, d: 7, h: 5.4, yan: 'sew', iki: 1, heykel: 14, bos: [['w', -28, 26], ['w', 31, 24], ['e', 0, 12], ['s', 30, 12], ['s', -72, 18]] }, yas: omur(-60, -20, { kazi: 1958, bl: 0.08, bs: 0.08 }), duz: [180, 118], H: 8 },
  { id: 'bazilika_stoa', g: 'devlet_agora', x: 1705.6, z: 914, a: 15, kur: 'basit', p: { tip: 'bazstoa', L: 160, W: 16.5, h: 11, tas: R.mermer2, cati: R.kiremit }, yas: omur(5, 13, { kazi: 1958, bl: 0.07, bs: 0.16 }), H: 15 },
  { id: 'agora_tapinak', g: 'devlet_agora', x: 1666.3, z: 944.5, a: 15, kur: 'tapinak', p: { L: 22, W: 15, nL: 10, nW: 6, colH: 8.5, pod: 2, bas: 4, duzen: 'ion' }, yas: omur(-40, -25, { terk: 400, rl: 0.1, kazi: 1958, bl: 0.06 }), H: 14 },
  { id: 'prytaneion', g: 'prytaneion', x: 1712.5, z: 880.5, a: 105, kur: 'tapinak', p: { L: 28, W: 22, nL: 2, nW: 6, colH: 7.4, r: 0.6, pod: 1, bas: 3, prostil: true, tas: R.kirec, duzen: 'dor' }, yas: omur(-25, 5, { terk: 400, rl: 0.2, kazi: 1956, bl: 0.1, bs: 0.32 }), H: 13 },
  { id: 'temenos_roma', g: 'prytaneion', x: 1687, z: 868, a: 15, kur: 'avlu', p: { L: 20, W: 42, d: 3.5, h: 4.4, yan: 'nwe' }, yas: omur(-29, -20, { terk: 400, rl: 0.15, kazi: 1958, bl: 0.1 }), H: 6 },
  { id: 'mazeus', g: 'mazeus', x: 1408, z: 634, a: -75, kur: 'kapi', p: { W: 16.5, H: 9.5, D: 3.2, n: 3, ust: 3.2, tip: 'mazeus' }, yas: [[-5, 'i'], [-3, 't'], [1000, 'r', { l: 0.25 }], [1300, 'g'], [1903, 'r', { l: 0.2 }], [1988, 't']], H: 13 },
  { id: 'pollio_kemer', g: 'pollio_kemer', dunya: 1, kur: 'kemer', p: { hat: [[[3776, 4985], [3866, 4969]]], h: 16, aralik: 9, kalin: 3 }, yas: [[4, 'i'], [14, 't'], [700, 'h', { l: 0.9 }], [1500, 'h', { l: 0.8 }]], H: 16 },
  // ---- Roma İmparatorluk ----
  { id: 'domitian_teras', g: 'domitian', x: 1545.5, z: 941.5, a: 12.7, kur: 'basit', p: { tip: 'teras', L: 88, W: 50, h: 6, tas: R.kirec, cati: R.mermer2 }, yas: omur(82, 89, { d262: false, terk: 620, rl: 0.75, gorunur: 1, bl: 0.75 }), dy: -4, H: 6 },
  { id: 'domitian', g: 'domitian', x: 1545.5, z: 941.5, a: 192.7, kur: 'tapinak', p: { L: 34, W: 24, nL: 13, nW: 8, colH: 11, pod: 1.6, bas: 4 }, yas: omur(82, 90, { d262: false, terk: 400, rl: 0.12, kazi: 1930, bl: 0.05, bs: 0.05 }), dy: 2, H: 18 },
  { id: 'hydrekdocheion', g: 'pollio', x: 1611, z: 983, a: 195, kur: 'cesme', p: { W: 14, D: 9, H: 9, kat: 2 }, yas: omur(78, 80, { d262: false, kazi: 1958, bl: 0.25 }), H: 9 },
  { id: 'pollio', g: 'pollio', x: 1618, z: 918, a: 195, kur: 'cesme', p: { W: 16, D: 8, H: 8.5, kat: 1, apsis: true, tip: 'pollio' }, yas: omur(93, 97, { d262: false, kazi: 1958, bl: 0.45 }), H: 9 },
  { id: 'liman_hamami', g: 'liman_hamami', x: 1106, z: 138, a: -74, kur: 'hamam', p: { L: 160, W: 80, pal: 0, h: 22, salon: 3 }, yas: omur(84, 96, { ara: [[355, 't']], terk: 640, gorunur: 1, bl: 0.3 }), duz: [170, 95], H: 22 },
  { id: 'liman_gym', g: 'liman_hamami', x: 1193, z: 164, a: 16, kur: 'avlu', p: { L: 92, W: 130, d: 9, h: 6, duzen: 'kor', cim: true, heykel: 12 }, yas: omur(84, 96, { terk: 640, kazi: 1898, bl: 0.12 }), duz: [100, 140], H: 9 },
  { id: 'verulanus', g: 'liman_hamami', x: 1347, z: 195, a: 15.3, kur: 'avlu', p: { L: 200, W: 240, d: 15, h: 7.2, ara: 4.2, duzen: 'kor', iki: 1, cim: true, gom: 0.3 }, yas: omur(120, 131, { terk: 640, kazi: 1930, bl: 0.05, bs: 0.02 }), duz: [215, 255], H: 10 },
  { id: 'traian', g: 'traian', x: 1534, z: 767, a: -50, kur: 'cesme', p: { W: 17, D: 9, H: 12, kat: 2, tip: 'traian' }, yas: omur(102, 114, { h262: 0.9, kazi: 1957, bl: 0.5 }), H: 12 },
  { id: 'celsus', g: 'celsus', x: 1394.8, z: 643.3, a: 195, kur: 'celsus', p: {}, yas: [[110, 'i'], [120, 't'], [262, 'h', { l: 0.55, p: { cephe: 1 } }], [1000, 'r', { l: 0.12 }], [1300, 'g'], [1904, 'r', { l: 0.14 }], [1978, 'h', { l: 0.42, p: { cephe: 1 } }]], H: 17 },
  { id: 'hadrian_kapi', g: 'hadrian_kapi', x: 1424, z: 677, a: -50.2, kur: 'kapi', p: { W: 11.4, H: 6.6, D: 1.8, n: 3, ust: 1, kat: 3, tip: 'hadrian', hep: 1 }, yas: omur(113, 120, { d262: false, kazi: 1904, bl: 0.3, son: [[1989, 'h', { l: 0.6, p: { cephe: 1, kemer: 1, ust: 0 } }]] }), H: 17 },
  { id: 'hadrian', g: 'hadrian', x: 1487, z: 720, a: -50, kur: 'hadrian', p: {}, yas: [[117, 'i'], [119, 't'], [620, 'r', { l: 0.3 }], [1150, 'z'], [1400, 'g'], [1956, 'r', { l: 0.2 }], [1958, 'h', { l: 0.35, p: { cephe: 1 } }]], H: 9 },
  { id: 'varius', g: 'varius', x: 1505.8, z: 687.5, a: -75.9, kur: 'hamam', p: { L: 54, W: 33, pal: 0, h: 13, salon: 2 }, yas: omur(95, 110, { ara: [[400, 't']], kazi: 1926, gorunur: 1, bl: 0.35 }), dy: 2, H: 13 },
  { id: 'latrina', g: 'varius', x: 1469.6, z: 686.7, a: 15, kur: 'latrina', p: { L: 16, W: 15, d: 3.2, h: 3.4 }, yas: omur(95, 110, { d262: false, kazi: 1956, bl: 0.3 }), H: 5 },
  { id: 'yamac2', g: 'yamac', x: 1430.5, z: 753, a: 196.5, kur: 'evblok', p: { L: 54, W: 78, kat: 3, sira: 2, egim: 8 }, yas: [[-100, 'i'], [20, 't'], [270, 'r', { l: 0.5 }], [620, 'r', { l: 0.3 }], [1100, 'g'], [1975, 'r', { l: 0.35, s: 0.03 }]], dy: -9, H: 14 },
  { id: 'yamac1', g: 'yamac', x: 1480, z: 777, a: 196.5, kur: 'evblok', p: { L: 48, W: 59, kat: 2, sira: 2, egim: 8 }, yas: [[-100, 'i'], [20, 't'], [270, 'r', { l: 0.5 }], [620, 'r', { l: 0.3 }], [1100, 'g'], [1962, 'r', { l: 0.25, s: 0.06 }]], dy: -5, H: 14 },
  { id: 'yamac_cati', g: 'yamac', x: 1430.5, z: 753, a: 196.5, kur: 'basit', p: { tip: 'golgelik', L: 57, W: 82, h: 7, dus: 23 }, yas: [[1999, 'i'], [2000, 't']], dy: -12, H: 40 },
  { id: 'serapeion', g: 'serapeion', x: 1247, z: 604, a: 107.6, kur: 'tapinak', p: { L: 37, W: 29, nL: 2, nW: 8, colH: 14, r: 0.75, pod: 3, bas: 6, prostil: true }, yas: omur(140, 170, { kazi: 1913, bl: 0.2 }), H: 22 },
  { id: 'serapeion_avlu', g: 'serapeion', x: 1254, z: 579.4, a: 17.6, kur: 'avlu', p: { L: 70, W: 72, d: 6, h: 5.4, yan: 'nwe', duzen: 'kor', bos: [['n', 0, 9]] }, yas: omur(140, 170, { kazi: 1913, bl: 0.08 }), H: 8 },
  { id: 'tiyatro_gym', g: 'tiyatro_gym', x: 1474, z: 300, a: -73.9, kur: 'hamam', p: { L: 128, W: 72, pal: 0.42, h: 16, salon: 3 }, yas: omur(125, 150, { terk: 640, gorunur: 1, bl: 0.22 }), duz: [135, 80], H: 16 },
  { id: 'olympieion_temenos', g: 'olympieion', x: 1340, z: -122, a: 14.5, kur: 'avlu', p: { L: 340, W: 214, d: 10, h: 7, ara: 4.4, yan: 'nwe', duzen: 'kor', heykel: 20, gom: 0.25 }, yas: [[125, 'i'], [138, 't'], [262, 'h'], [320, 't'], [400, 'r', { l: 0.25 }], [620, 'z'], [1100, 'g'], [1990, 'z', { l: 0.05 }]], duz: [350, 230], H: 10 },
  { id: 'olympieion_stoa', g: 'olympieion', x: 1267, z: -7, a: 14.3, kur: 'basit', p: { tip: 'bazstoa', L: 262, W: 30, h: 11, tas: R.mermer2, cati: R.kiremit }, yas: [[125, 'i'], [138, 't'], [262, 'h', { l: 0.8 }], [425, 'y']], H: 14 },
  { id: 'olympieion', g: 'olympieion', x: 1344, z: -168, a: -74.8, kur: 'tapinak', p: { L: 85, W: 57, nL: 20, nW: 10, colH: 17, r: 0.9, pod: 2.4, bas: 6, dip: true }, yas: [[125, 'i'], [138, 't'], [262, 'h', { l: 0.85 }], [320, 't'], [400, 'r', { l: 0.1 }], [600, 'z'], [1100, 'g'], [1990, 'z']], H: 27 },
  { id: 'stadyum', g: 'stadyum', x: 1837, z: -134, a: 15.1, kur: 'stadyum', p: { L: 258, W: 30, d: 21, H: 10, sira: 6 }, yas: [[54, 'i'], [68, 't'], [262, 'h', { l: 0.9 }], [320, 't'], [420, 'r', { l: 0.5 }], [700, 'r', { l: 0.3 }], [1500, 'r', { l: 0.22 }]], duz: [262, 34], H: 11 },
  { id: 'vedius', g: 'vedius', x: 1802, z: -277, a: 191.1, kur: 'hamam', p: { L: 124, W: 74, pal: 0.4, h: 17, salon: 3 }, yas: omur(146, 149, { h262: 0.9, terk: 500, gorunur: 1, bl: 0.24 }), duz: [130, 80], H: 17 },
  { id: 'macellum', g: 'macellum', x: 1640, z: -203, a: 15.8, kur: 'avlu', p: { L: 56, W: 52, d: 5, h: 5 }, yas: omur(200, 215, { d262: false, terk: 500, kazi: 1985, bl: 0.08 }), H: 7 },
  { id: 'odeon', g: 'odeon', x: 1746.7, z: 908.4, a: 105, kur: 'tiyatro', p: { r0: 4.5, r1: 23, H: 10, sira: 8, kat: 2, aci: 90, sahneW: 34, sahneD: 4, sahneH: 9.4, odeon: true }, yas: omur(140, 150, { d262: false, terk: 620, gorunur: 1, bl: 0.8, bp: { sahne: 0.2, cati: 0 }, rl: 0.6 }), H: 18, kes: 'tiyatro' },
  { id: 'agora_hamam', g: 'agora_hamam', x: 1825, z: 962, a: 13.6, kur: 'hamam', p: { L: 70, W: 42, pal: 0, h: 13, salon: 2 }, yas: omur(60, 100, { kazi: 1930, gorunur: 1, bl: 0.25 }), H: 13 },
  // Koressos Kapısı: stadyum ile Vedius Gymnasionu'nun doğusundaki teras arasında (ÖAW, 2024'ten beri kazılıyor). Ölçüsü ve yapım tarihi yayımlanmadı: temsilî
  { id: 'koressos_kapi', g: 'koressos_kapi', x: 1925, z: -190, a: 105, kur: 'kapi', p: { W: 16, H: 8, D: 4, n: 3, tas: R.kirec, tip: 'kent' }, yas: [[60, 'i'], [75, 't'], [262, 'h', { l: 0.9 }], [640, 'r', { l: 0.3 }], [1100, 'g'], [2024, 'z']], H: 10 },
  // Panayırdağ Yuvarlak Yapısı (Groh: 820 numaralı ada, 75 m kotu, kare kaide 7,8 m) ve Bülbüldağ yuvarlak mezarı (528 numaralı ada, 96 m, kaide 11 × 12 m, çap 9,7 m)
  { id: 'rundbau', g: 'rundbau', x: 1644, z: 693, a: 15, kur: 'anit', p: { tip: 'rundbau', r: 3.9, rg: 3.3, H: 10 }, yas: omur(-60, -40, { d262: false, kazi: 1900, bl: 0.25 }), H: 12 },
  { id: 'rundgrab', g: 'rundbau', x: 1207, z: 888, a: 15, kur: 'anit', p: { tip: 'rundbau', r: 5.8, rg: 4.85, H: 11 }, yas: omur(-60, -40, { d262: false, kazi: 1957, bl: 0.12 }), H: 13 },
  // Liman ticaret bölgesi (Emporion): 62 ve 121 m'lik depolar yayından (Groh s. 98), tam yerleri temsilî. Kuzeyde banliyö villası (Groh s. 99, tarihi kesin değil)
  { id: 'liman_depo2', g: 'banliyo', x: 865, z: -118, a: 33, kur: 'basit', p: { tip: 'depo', L: 121, W: 16, h: 7, tas: R.kirec }, yas: omur(100, 140, { terk: 600, kazi: 3000 }), H: 10 },
  { id: 'liman_depo3', g: 'banliyo', x: 700, z: -205, a: 21, kur: 'basit', p: { tip: 'depo', L: 62, W: 14, h: 6.5, tas: R.kirec }, yas: omur(100, 140, { terk: 600, kazi: 3000 }), H: 9 },
  { id: 'banliyo_villa', g: 'banliyo', x: 560, z: -400, a: 12, kur: 'evblok', p: { L: 64, W: 46, kat: 1, sira: 2, egim: 0 }, yas: omur(120, 150, { terk: 500, kazi: 3000 }), H: 9 },
  { id: 'dogu_gym', g: 'dogu_gym', x: 2219, z: 1060, a: 100.7, kur: 'hamam', p: { L: 121, W: 94, pal: 0.4, h: 17, salon: 3 }, yas: omur(150, 180, { h262: 0.9, gorunur: 1, bl: 0.2 }), duz: [150, 115], H: 17 },
  { id: 'luka', g: 'luka', x: 1876, z: 1144, a: 0, kur: 'anit', p: { tip: 'yuvarlak', r: 8, H: 11 }, yas: omur(100, 140, { d262: false, kazi: 1908, bl: 0.2 }), H: 12 },
  { id: 'liman_kapi_g', g: 'liman', x: 962, z: 253, a: 15, kur: 'kapi', p: { W: 20, H: 9, D: 3, n: 3, tip: 'liman', duzen: 'kor' }, yas: omur(190, 210, { d262: false, terk: 900, kazi: 1898, bl: 0.2 }), H: 12 },
  { id: 'liman_kapi_o', g: 'liman', x: 947, z: 120, a: 15, kur: 'kapi', p: { W: 18, H: 9, D: 3, n: 3, tip: 'liman' }, yas: omur(120, 135, { d262: false, terk: 900, kazi: 1898, bl: 0.2 }), H: 12 },
  { id: 'liman_kapi_k', g: 'liman', x: 920, z: -5, a: 15, kur: 'kapi', p: { W: 16, H: 8, D: 3, n: 3, tip: 'liman' }, yas: omur(130, 160, { d262: false, terk: 900, kazi: 1898, bl: 0.15 }), H: 11 },
  { id: 'rihtim', g: 'liman', dunya: 1, kur: 'rihtim', p: { hat: [[968, 338], [950, 190], [942, 110], [934, 62], [914, 4], [898, -22], [877, -43], [770, -117], [700, -130]], w: 11 }, yas: [[-20, 'i'], [10, 't'], [900, 'r', { l: 0.6 }], [1400, 'g']], H: 3 },
  { id: 'liman_depo', g: 'liman', x: 990, z: 60, a: -78, kur: 'basit', p: { tip: 'depo', L: 110, W: 16, h: 7, tas: R.kirec }, yas: omur(100, 140, { terk: 800, kazi: 1898, bl: 0.1 }), H: 10 },
  { id: 'damianus', g: 'damianus', dunya: 1, kur: 'cadde', p: { hat: [[2272, 1163], [2318, 1120], [2352, 1040], [2490, 900], [2690, 500], [2755, 110], [2850, -250], [3068, -450], [3120, -498]], w: 6, colH: 4.4, ara: 6, cati: true, zemin: R.kirec }, yas: [[190, 'i'], [210, 't'], [262, 'h', { l: 0.7 }], [401, 'r', { l: 0.3 }], [700, 'g']], H: 6 },
  // ---- Caddeler ----
  { id: 'arkadiane', g: 'arkadiane', dunya: 1, kur: 'cadde', p: { hat: [[1470, 415], [1215, 335], [965, 255]], w: 11, colH: 5.6, ara: 5, cati: true, dukkan: 1, kandil: 1 }, yas: [[-90, 'i'], [-30, 't'], [262, 'h', { l: 0.8 }], [405, 't'], [900, 'r', { l: 0.4, p: { zemin: 1 } }], [1300, 'g'], [1898, 'r', { l: 0.25, p: { zemin: 1 }, s: 0.26 }]], H: 7 },
  { id: 'dort_sutun', g: 'arkadiane', x: 1215, z: 335, a: 17.5, kur: 'anit', p: { tip: 'dortSutun', r: 6.5, H: 15 }, yas: [[540, 'i'], [560, 't'], [1000, 'r', { l: 0.3 }], [1300, 'g'], [1899, 'r', { l: 0.25 }]], H: 16 },
  { id: 'mermer_cad', g: 'mermer_cad', dunya: 1, kur: 'cadde', p: { hat: [[1489.9, 426.8], [1480.7, 476.1], [1434.2, 662.4], [1432, 671]], w: 8, colH: 5, ara: 5, yan: [-1], cati: false, duzen: 'ion', heykel: 4 }, yas: [[-280, 't', { p: { sutun: 0 } }], [60, 't'], [620, 'r', { l: 0.3, p: { zemin: 1 } }], [1200, 'g'], [1905, 'r', { l: 0.25, p: { zemin: 1 }, s: 0.3 }]], H: 6 },
  { id: 'kuretler', g: 'kuretler', dunya: 1, kur: 'cadde', p: { hat: [[1426, 662], [1476, 716], [1536, 782], [1588, 838], [1589, 858]], w: 7.5, colH: 4.6, ara: 5, cati: false, heykel: 2, kari: 1 }, yas: [[-285, 't', { p: { sutun: 0 } }], [100, 't'], [620, 'r', { l: 0.3, p: { zemin: 1 } }], [1200, 'g'], [1957, 'r', { l: 0.4, p: { zemin: 1 }, s: 0.42 }]], H: 6 },
  { id: 'herkul', g: 'kuretler', x: 1580, z: 829.5, a: -46.5, kur: 'kapi', p: { W: 9, H: 6, D: 1.6, n: 1, ust: 1.2, tip: 'herkul', hep: 1 }, yas: [[400, 'i'], [420, 't'], [700, 'r', { l: 0.45 }], [1200, 'g'], [1957, 'r', { l: 0.12, p: { ayak: 1, cephe: 0.12 } }]], H: 8 },
  { id: 'stadyum_cad', g: 'stadyum', dunya: 1, kur: 'cadde', p: { hat: [[1489.9, 426.8], [1494, 402], [1560, 130], [1640, -60], [1705, -205]], w: 9, colH: 5, ara: 6 }, yas: [[-280, 't', { p: { sutun: 0 } }], [100, 't'], [620, 'r', { l: 0.3, p: { zemin: 1 } }], [1100, 'g'], [1930, 'z', { p: { zemin: 1 } }]], H: 6 },
  { id: 'guney_cad', g: 'devlet_agora', dunya: 1, kur: 'cadde', p: { hat: [[1588.7, 852], [1589.3, 860], [1596, 885], [1603, 916], [1600, 945], [1590, 982], [1587, 1003], [1660, 1024], [1760, 1051], [1900, 1080], [2190, 1140], [2236, 1154]], w: 7, sutun: 0, zemin: R.kirec }, yas: [[-285, 't'], [650, 'r', { l: 1 }], [1200, 'g']], H: 1 },
  { id: 'guney_cad_b', g: 'devlet_agora', dunya: 1, kur: 'cadde', p: { hat: [[1588.7, 852], [1589.3, 860], [1596, 885], [1603, 916], [1600, 945], [1590, 982], [1587, 1003], [1660, 1024], [1760, 1051], [1806, 1060]], w: 7, sutun: 0, zemin: R.kirec }, yas: [[1958, 't']], H: 1 },      // bugün açıkta olan bölümü (Üst Kapı'ya kadar)
  // ---- Geç Antik Çağ ----
  { id: 'meryem', g: 'meryem', x: 1290, z: -1.2, a: 14.3, kur: 'bazilika', p: { L: 96, W: 30, h: 15, atrium: 40, narteks: 5 }, yas: [[425, 'i'], [431, 't'], [500, 't'], [640, 'h', { l: 0.85 }], [900, 'r', { l: 0.5 }], [1300, 'r', { l: 0.3 }], [1500, 'z'], [1904, 'r', { l: 0.3 }]], duz: [160, 40], H: 19 },
  { id: 'vaftizhane', g: 'meryem', x: 1235, z: -38, a: 14.3, kur: 'kubbeli', p: { W: 12, L: 12, kubbe: 1, h: 7, tas: R.tugla }, yas: [[431, 'i'], [450, 't'], [900, 'r'], [1500, 'z'], [1904, 'r', { l: 0.4 }]], H: 11 },
  { id: 'bizans_saray', g: 'bizans_saray', x: 1533, z: 16, a: -78.3, kur: 'kubbeli', p: { L: 60, W: 32, kubbe: 3, h: 9, tas: R.tugla }, yas: [[420, 'i'], [460, 't'], [640, 'h'], [900, 'r', { l: 0.4 }], [1500, 'r', { l: 0.25 }]], H: 14 },
  { id: 'yedi_uyurlar', g: 'yedi_uyurlar', x: 2520, z: 139, a: -76, kur: 'bazilika', p: { L: 32, W: 16, h: 9, narteks: 3, kubbe: 0 }, yas: [[430, 'i'], [460, 't'], [1304, 'h'], [1500, 'r', { l: 0.4 }]], H: 12 },
  { id: 'luka_kilise', g: 'luka', x: 1876, z: 1144, a: 0, kur: 'kubbeli', p: { L: 13, W: 13, kubbe: 1, h: 7, tas: R.kirec }, yas: [[440, 'i'], [470, 't'], [650, 'r'], [1200, 'g'], [1908, 'z']], H: 10 },
  { id: 'stjean_1', g: 'stjean', x: 3766, z: -840, a: -6.5, kur: 'kubbeli', p: { L: 18, W: 18, kubbe: 1, h: 8, tas: R.kirec, tugla: true }, yas: [[300, 'i'], [330, 't'], [400, 'y']], H: 12 },
  { id: 'stjean_2', g: 'stjean', x: 3752, z: -839, a: -6.5, kur: 'bazilika', p: { L: 70, W: 30, h: 13, narteks: 4, tas: R.kirec }, yas: [[400, 'i'], [450, 't'], [535, 'y']], H: 17 },
  { id: 'stjean_3', g: 'stjean', x: 3775, z: -842, a: -6.5, kur: 'stjean', p: {}, yas: [[535, 'i'], [565, 't'], [1368, 'r', { l: 0.3 }], [1700, 'r', { l: 0.15 }], [1930, 'r', { l: 0.14 }], [1975, 'r', { l: 0.2, s: 0.3 }]], duz: [140, 80], H: 26 },
  { id: 'bizans_kemer', g: 'bizans_kemer', dunya: 1, kur: 'kemer', p: { hat: [[[4310, -295], [3962, -640], [3850, -742]]], h: 12, aralik: 8.5, kalin: 2.6, tas: R.kirec }, yas: [[540, 'i'], [565, 't'], [1500, 'h', { l: 0.8 }], [1700, 'r', { l: 0.55 }], [1900, 'r', { l: 0.5 }]], H: 13 },
  // ---- Bizans Orta Çağı ----
  { id: 'sur_biz', g: 'sur_biz', dunya: 1, kur: 'sur', p: { hat: [BIZ], kapali: true, ic: [1650, 100], h: 7.5, w: 2.6, kuleAra: 60, kuleH: 10.5, kuleW: 7, tas: R.kirec }, yas: [[612, 'i'], [630, 't'], [1100, 'h', { l: 0.75 }], [1350, 'r', { l: 0.4 }], [1700, 'r', { l: 0.25 }]], H: 9 },
  { id: 'kale_dis', g: 'kale', dunya: 1, kur: 'sur', p: { ic: [3765, -900], hat: [...kaleBol(D.kaleDis), [[3800, -735], [3812, -800], [3800, -900], [3806, -1000], [3832, -1088]], [[3745, -728], [3692, -768]], [[3790, -728], [3800, -735]]], h: 8, w: 2.6, kuleAra: 48, kuleH: 11.5, kuleW: 7, tas: R.kirec }, yas: [[650, 'i'], [700, 't'], [1500, 'h', { l: 0.85 }], [1750, 'r', { l: 0.5 }], [1960, 'h', { l: 0.75 }]], H: 10 },
  { id: 'takip_kapi', g: 'takip_kapi', x: 3778, z: -729, a: 84.3, kur: 'kapi', p: { W: 10, H: 10, D: 5, n: 1, ust: 2.5, tas: R.mermer2, tip: 'takip' }, yas: [[650, 'i'], [700, 't'], [1750, 'h', { l: 0.85 }], [1960, 't']], H: 13 },
  { id: 'takip_kule1', g: 'takip_kapi', x: 3767, z: -727, a: -5.7, kur: 'anit', p: { tip: 'kule', r: 4.6, H: 13.5 }, yas: [[650, 'i'], [700, 't'], [1750, 'h', { l: 0.8 }], [1960, 't']], H: 14 },
  { id: 'takip_kule2', g: 'takip_kapi', x: 3789, z: -729, a: -5.7, kur: 'anit', p: { tip: 'kule', r: 4.6, H: 13.5 }, yas: [[650, 'i'], [700, 't'], [1750, 'h', { l: 0.8 }], [1960, 't']], H: 14 },
  { id: 'kale_ic', g: 'kale', dunya: 1, kur: 'sur', p: { hat: [D.kaleIc.slice(0, 91)], ic: [3785, -1150], kapali: true, h: 10, w: 3, kuleAra: 34, kuleH: 14, kuleW: 8, tas: R.kirec }, yas: [[660, 'i'], [720, 't'], [1340, 't'], [1750, 'h', { l: 0.8 }], [2015, 't']], H: 12 },
  // ---- Aydınoğulları ve Osmanlı ----
  { id: 'kale_cami', g: 'kale', x: 3779, z: -1140, a: -38, kur: 'kubbeli', p: { L: 9, W: 9, kubbe: 1, h: 6, minare: 15 }, yas: [[1330, 'i'], [1345, 't'], [1750, 'r', { l: 0.5, p: { minare: 0.4 } }]], H: 10 },
  { id: 'isabey', g: 'isabey', x: 3589.8, z: -797.8, a: 11.8, kur: 'isabey', p: {}, yas: [[1373, 'i'], [1375, 't'], [1668, 'h', { l: 0.8, p: { minare: 0.72, minare2: 0.35, avlu: 0.7 } }], [1900, 'h', { l: 0.65, p: { minare: 0.72, minare2: 0.3, avlu: 0.6 } }], [1975, 'h', { l: 1, p: { minare: 0.72, minare2: 0.3, avlu: 0.97 } }]], duz: [64, 56], H: 30 },
  { id: 'isabey_hamam', g: 'isabey_hamam', x: 3550, z: -677, a: 78, kur: 'kubbeli', p: { L: 30, W: 20, kubbe: 6, h: 6, tas: R.moloz, tugla: true }, yas: [[1360, 'i'], [1364, 't'], [1700, 'h', { l: 0.8 }], [1850, 'r', { l: 0.55 }]], H: 10 },
  ...[['alpaslan', 3768, -681, -6, 8], ['akincilar', 3952, -619, 0, 7], ['kilicaslan', 3604, -582, 0, 11], ['ishakbey', 3840, -488, 73, 9], ['aydinoglu', 3816, -263, 62, 9], ['karakolyani', 3680, -560, 10, 8], ['hamam2', 3916, -506, 20, 13], ['hamam3', 3698, -405, -45, 12], ['turbe1', 3460, -500, 15, 6], ['turbe2', 3498, -470, 30, 6]].map(([id, x, z, a, w], i) =>
    ({ id, g: 'aydinoglu_yapi', x, z, a, kur: 'kubbeli', p: { L: w, W: w * (id.startsWith('hamam') ? 0.7 : 1), kubbe: id.startsWith('hamam') ? 4 : 1, h: 5.5, minare: i < 5 && i !== 0 ? 13 : 0, tas: R.moloz, tugla: id.startsWith('hamam') }, yas: [[1340 + i * 6, 'i'], [1350 + i * 6, 't'], [1700, 'h', { l: 0.8, p: { minare: 0.5 } }], [1850, 'r', { l: 0.5, p: { minare: 0.3 } }]], H: 9 })),
  { id: 'meryemana', g: 'meryemana', x: 791, z: 3713, a: 0, kur: 'basit', p: { tip: 'sapel', L: 9, W: 7.5, h: 4.6, tas: R.moloz }, yas: [[550, 'i'], [600, 't'], [1300, 'r', { l: 0.45 }], [1951, 't']], H: 7 },
  // ---- 19. yüzyıl ve bugün ----
  { id: 'istasyon', g: 'demiryolu', x: 4168, z: -560, a: 85, kur: 'basit', p: { tip: 'istasyon', L: 34, W: 10, h: 6.5, tas: R.siva }, yas: [[1860, 'i'], [1862, 't']], H: 9 },
  { id: 'muze', g: 'muze', x: 3738, z: -430, a: -45.1, kur: 'muze', p: { g: muzeG, x: 3738, z: -430, a: -45.1, orta: [[-18, 9, -12, 1], [18, 36, -14, 3]], isik: [[-22, -8, 4, 9], [-2, 12, 4, 9], [18, 32, 6, 11], [-52, -36, 5, 9]], giris: [6, 11.9, Math.PI] }, yas: [[1962, 'i'], [1964, 't']], duz: [100, 48], H: 8 },
  // ---- 23 Aralık 2026 eklemeleri ----
  // Artemision çevre duvarı: Augustus'un MÖ 5 tarihli yazıtıyla belgeli; duvarın tam hattı bilinmediği için dikdörtgen şematiktir.
  { id: 'art_peribolos', g: 'artemision', dunya: 1, kur: 'sur', p: { hat: [[[3482, -414], [3530, -584], [3242, -666], [3194, -496]]], kapali: true, ic: [3390, -530], h: 4.2, w: 1.6, kuleAra: 0, tas: R.kirec, dendan: false }, yas: [[-6, 'i'], [-5, 't'], [262, 'h', { l: 0.8 }], [401, 'r', { l: 0.35 }], [620, 'r', { l: 0.12 }], [1100, 'y']], H: 5 },
  { id: 'hydreion', g: 'memmius', x: 1600, z: 855, a: 194, kur: 'cesme', p: { W: 11, D: 5, H: 6.5, kat: 1, tip: 'hydreion' }, yas: [[280, 'i'], [300, 't'], [620, 'r', { l: 0.4 }], [1150, 'z'], [1400, 'g'], [1958, 'r', { l: 0.4 }]], H: 7 },
  { id: 'tiyatro_cesme', g: 'tiyatro', x: 1507, z: 398, a: 195, kur: 'cesme', p: { W: 7, D: 4.5, H: 5.5, kat: 1, tip: 'antis' }, yas: [[-180, 'i'], [-150, 't'], [620, 'r', { l: 0.5 }], [1150, 'z'], [1400, 'g'], [1905, 'r', { l: 0.5 }]], H: 6 },
  { id: 'ask_evi', g: 'ask_evi', x: 1465, z: 644, a: 194, kur: 'evblok', p: { L: 38, W: 50, kat: 2, sira: 2, egim: 0 }, yas: omur(95, 110, { kazi: 1956, bl: 0.2 }), H: 9 },
  // Pavlus Mağarası: Bülbüldağ'ın kuzey yamacında; kesin koordinatı bulunamadı, yeri yaklaşık (yalnız giriş gösterilir)
  { id: 'pavlus_magara', g: 'pavlus_magara', x: 1180, z: 820, a: 105, kur: 'basit', p: { tip: 'sapel', L: 5, W: 4, h: 3, tas: R.moloz }, yas: [[440, 'i'], [480, 't']], H: 4 },
  // Su yollarının bugün görülen köprü kalıntıları (yerler ve doğrultular OSM'deki kalıntı izlerinden; boyları kısa tutuldu, asıl köprülerin uzunluğu bilinmiyor)
  { id: 'sirince_kemer', g: 'su_yollari', dunya: 1, kur: 'kemer', p: { hat: [[[6352, -1766], [6351, -1726]]], h: 8, aralik: 8, kalin: 2.6, ust: 61 }, yas: [[100, 'i'], [113, 't'], [700, 'h', { l: 0.85 }], [1500, 'r', { l: 0.55 }]], H: 12 },
  { id: 'degirmendere_kemer1', g: 'su_yollari', dunya: 1, kur: 'kemer', p: { hat: [[[-38, 1491], [-60, 1547]]], h: 6, aralik: 7.5, kalin: 2.2 }, yas: [[123, 'i'], [127, 't'], [700, 'h', { l: 0.8 }], [1500, 'r', { l: 0.4 }]], H: 6 },
  { id: 'degirmendere_kemer2', g: 'su_yollari', dunya: 1, kur: 'kemer', p: { hat: [[[-3810, 3609], [-3762, 3623]]], h: 8, aralik: 8, kalin: 2.6 }, yas: [[123, 'i'], [127, 't'], [700, 'h', { l: 0.85 }], [1500, 'r', { l: 0.5 }]], H: 12 },
  // ---- 23 Aralık 2026 (akşam): bugünkü ören yeri ----
  { id: 'art_golet', g: 'artemision', x: 3398, z: -526, a: 15.8, kur: 'golet', p: { L: 78, W: 36, Lt: 132, Wt: 66, n: 120, tohum: 5, iz: [122, 58] }, yas: [[1874, 't']], H: 2 },      // kazı çukuru suyla dolu; biçimi temsilî
  { id: 'deneyim', g: 'deneyim', x: 1374.3, z: 453.5, a: 13.6, kur: 'deneyim', p: { L: 61, W: 29.5, h: 5 }, yas: [[2021, 'i'], [2023, 't']], duz: [64, 34], H: 6 },
  { id: 'gise_ust', g: 'oren_yeri', x: 1816, z: 1010, a: 105, kur: 'gise', p: { L: 20, W: 8 }, yas: [[1985, 't']], H: 4 },
  { id: 'gise_alt', g: 'oren_yeri', x: 1440, z: 172, a: 6, kur: 'gise', p: { L: 22, W: 9 }, yas: [[1985, 't']], H: 4 },
  // ---- 23 Aralık 2026 (gece): haritada eksik olan kalıntılar ----
  // Neron Salonu: yeri ve boyu OSM'deki kalıntı izinden (≈ 158 × 8 m), sütun ölçüleri Prytaneion yayınından (Plattner)
  { id: 'neron_salonu', g: 'neron_salonu', x: 1449.2, z: 569.2, a: 104, kur: 'basit', p: { tip: 'neron', L: 156, W: 8, h: 6.3, tas: R.kirec }, yas: omur(54, 59, { h262: 0.7, onarim: 390, terk: 620, kazi: 1903, bl: 0.12, bs: 0.16 }), dy: 1.9, H: 9 },
  // Batı Caddesi ve Medusa Kapısı: Ticaret Agorası'nın batı kapısından limana doğru; ≈ 160 m, revaklarıyla 24 m
  { id: 'bati_cadde', g: 'bati_cadde', dunya: 1, kur: 'cadde', p: { hat: [[1299, 533], [1150, 495.8]], w: 13, colH: 5.4, ara: 4.4, cati: true, dukkan: 1, duzen: 'dor' }, yas: [[20, 'i'], [40, 't'], [262, 'h', { l: 0.8 }], [390, 't'], [640, 'r', { l: 0.3, p: { zemin: 1 } }], [1100, 'g'], [1990, 'r', { l: 0.12, p: { zemin: 1 }, s: 0.08 }]], H: 6 },
  { id: 'medusa_kapi', g: 'bati_cadde', x: 1145, z: 494.6, a: 14, kur: 'kapi', p: { W: 16, H: 8, D: 3, n: 3, tip: 'liman', duzen: 'dor' }, yas: omur(20, 45, { terk: 640, kazi: 1990, bl: 0.12 }), H: 11 },
  { id: 'agora_bati_kapi', g: 'bati_cadde', x: 1303.5, z: 534.8, a: 14, kur: 'kapi', p: { W: 17, H: 8, D: 3.4, n: 3, tip: 'liman', duzen: 'ion' }, yas: omur(24, 45, { terk: 640, kazi: 1903, bl: 0.3 }), H: 11 },
  // Prytaneion'un batısındaki ziyafet evi (hestiatorion): yeri ve taban ölçüsü OSM; plan şematik
  { id: 'ziyafet_evi', g: 'ziyafet_evi', x: 1650.7, z: 870, a: 15, kur: 'evblok', p: { L: 44, W: 26, kat: 1, sira: 1, egim: 0 }, yas: omur(20, 60, { d262: false, terk: 560, kazi: 1960, bl: 0.22 }), H: 8 },
  { id: 'khalkidikon', g: 'devlet_agora', x: 1619, z: 892.5, a: 15, kur: 'basit', p: { tip: 'salon', L: 19, W: 17.5, h: 9.5, tas: R.kirec }, yas: omur(54, 68, { terk: 600, kazi: 1958, bl: 0.2 }), H: 12 },
  // Panayırdağ'ın kuzeydoğu eteğindeki erken yerleşimin suru: Scherrer'in haritasından (Şek. 2) sayısallaştırıldı, ± 30 m. Kazı MÖ 400 dolayına tarihliyor; ≈ 9 hektarı çeviriyordu
  { id: 'erken_sur', g: 'erken_yerlesim', dunya: 1, kur: 'sur', p: { hat: [[[2317, -136], [2331, -153], [2353, -143], [2371, -122], [2390, -102], [2410, -91], [2431, -79], [2450, -72], [2490, -61], [2530, -52]]], h: 5.2, w: 2.2, kuleAra: 78, kuleH: 7.6, kuleW: 6, tas: R.tasK, ic: [2420, 20] }, yas: [[-410, 'i'], [-400, 't'], [-280, 'h', { l: 0.6 }], [-100, 'r', { l: 0.4 }], [500, 'z']], H: 7 },
  { id: 'meter', g: 'meter', x: 2556, z: -74, a: 72, kur: 'meter', p: { L: 44, H: 6 }, yas: [[-350, 'i'], [-335, 't'], [-250, 'h', { l: 0.7 }], [600, 'r', { l: 0.6 }]], H: 9 },
  { id: 'meryem_heykel', g: 'meryemana', x: 1749, z: 1571, a: 60, kur: 'anitHeykel', p: { r: 5 }, yas: [[1995, 't']], duz: [16, 16], H: 7 },
  // Ayasuluk iç kalesindeki kazılmış yapılar (köşk, sarnıç, evler): taban izleri OSM'den, planları şematik
  ...[[3831, -1146, -75, 42, 12], [3789, -1097, -4, 42, 17], [3790, -1124, -2, 34, 15], [3766, -1169, -68, 28, 22]].map(([x, z, a, L, W], i) => ({ id: 'kale_yapi' + i, g: 'kale', x, z, a, kur: 'evblok', p: { L, W, kat: 1, sira: Math.max(2, Math.round(L / 17)), egim: 0, mozaik: false }, yas: [[1340 + i * 8, 'i'], [1350 + i * 8, 't'], [1700, 'r', { l: 0.4 }], [1850, 'z'], [2010, 'r', { l: 0.2 }]], H: 6 })),
]; };

// Pazar yerleri ve satıcı tezgâhları (pazar.js). alan: düzgün sıralar; yol + w: yolun iki kenarı; orta: alandaki sokakların kenarı; rihtim: rıhtım boyunca yığınlar. y0–y1: yıllar.
// Pazarların varlığı genel olarak belgeli, tek tek tezgâhların yeri temsilî. Yol, ev, yapı ve ağaçla çakışan yer kullanılmaz.
export const PAZAR = [
  { tip: 'antik', alan: [[1326, 512], [1424, 536], [1408, 604], [1310, 580]], n: 60, y0: -250, y1: 610, yon: 14, yapi: 'tetragonos' },        // Ticaret Agorası'nın avlusu
  { tip: 'antik', alan: [[1466, 384], [1506, 394], [1500, 446], [1452, 440]], n: 10, y0: 40, y1: 600, yon: 15 },                                    // tiyatro önü
  { tip: 'rihtim', yol: [[966, 326], [950, 192], [942, 112], [934, 64], [914, 6], [898, -20], [877, -42], [772, -116]], n: 70, y0: 0, y1: 640 }, // liman rıhtımı: amforalar, denkler
  { tip: 'antik', alan: [[1619, -219], [1656, -209], [1649, -183], [1612, -193]], n: 16, y0: 205, y1: 480, yon: 16, yapi: 'macellum' },            // Macellum (yiyecek pazarı)
  { tip: 'antik', alan: [[3236, -656], [3296, -640], [3282, -590], [3222, -606]], n: 18, y0: -540, y1: 390, yon: 16 },                              // Artemision önü: adak ve gümüş tapınak satanlar (Elçilerin İşleri 19)
  { tip: 'orta', alan: [[3640, -672], [3776, -672], [3776, -556], [3640, -556]], n: 40, y0: 1320, y1: 1500 },                                       // Aydınoğulları çarşısı
  { tip: 'orta', alan: [[3815, -600], [3905, -600], [3905, -500], [3815, -500]], n: 12, y0: 1720, y1: 1920 },                                       // Osmanlı köy pazarı
  { tip: 'bugun', alan: [[4017, -294], [3962, -307], [3972, -350], [4028, -337]], n: 48, y0: 1975, y1: 9999, yon: 13.3 },                           // Cumartesi pazarı: Şahabettin Dede Caddesi ve yanındaki alan (OSM)
  { tip: 'bugun', yol: [[4128, -256], [4087, -266], [4017, -283], [3950, -302]], w: 7, n: 60, y0: 1975, y1: 9999 },
  { tip: 'hediye', yol: [[1459, 90], [1454, 106], [1443, 147], [1441, 160]], w: 5, n: 18, y0: 1985, y1: 9999, yapi: 'verulanus' },                                     // Alt Kapı yolundaki hediyelikçiler (OSM: otoparktan kapıya giden yol)
  { tip: 'hediye', yol: [[1823, 1034], [1832, 1047], [1838, 1056]], w: 4, n: 6, y0: 1985, y1: 9999 },                                               // Üst Kapı
];

// Yerleşim dokusu: bölge çokgeni içinde sıradan evler. t: [ilk ev, doluluk, boşalma başı, son ev]; tip: kerpic | ege | roma | bizans | turk
// tip 'roma' = planlı kent (sokak ızgarası, main.js içinde IZG); izg: o mahallenin ızgara farkı (liman ovasında adalar 136 m). Ötekiler plansız.
export const BOLGE = [
  { id: 'koressos', poly: [[1740, -330], [2040, -330], [2080, -150], [1900, -70], [1750, -120]], a: 15, tip: 'ege', sik: 0.3, t: [-1040, -750, -300, -270], oz: [1880, -200] },
  { id: 'pion_kd', poly: [[2335, -140], [2400, -88], [2535, -42], [2525, 25], [2400, 20], [2325, -70]], a: 15, tip: 'ege', sik: 0.42, t: [-690, -600, -330, -285], oz: [2430, -30] },      // Panayırdağ'ın kuzeydoğu terasındaki erken yerleşim (ÖAW)
  { id: 'smyrna', poly: [[1330, 515], [1490, 560], [1480, 690], [1385, 705], [1320, 620]], a: 14, tip: 'ege', sik: 0.6, t: [-760, -700, -570, -540], oz: [1400, 610] },
  { id: 'ayasuluk_demir', poly: [[3690, -1000], [3850, -1000], [3880, -780], [3810, -720], [3680, -760]], a: 5, tip: 'kerpic', sik: 0.4, t: [-1050, -900, -600, -540], oz: [3770, -850] },
  { id: 'kroisos', poly: [[3180, -430], [3560, -560], [3640, -250], [3480, -60], [3200, -130]], a: 15.8, tip: 'ege', sik: 0.45, t: [-560, -520, -300, -270], oz: [3420, -330] },
  // Roma kenti. Ölçü (Groh 2006): ızgarada ≈ 300 yapı adası, 200-250'si konut ve iş yeri, ada başına 10 parsel → ≈ 2000-2500 parsel; ızgaralı alan ≈ 185 ha
  // (konut 108, liman ticaret bölgesi 34, kamu 43). dus: merkezden uzaklaştıkça seyrelme, ymax: bu kotun (m) üstüne ev konmaz.
  { id: 'hel_cekirdek', poly: [[1300, 440], [1500, 470], [1600, 560], [1700, 800], [1800, 1010], [1620, 1060], [1450, 900], [1300, 700]], a: 15, tip: 'roma', sik: 0.85, dus: 0.2, t: [-290, -90, 600, 640], oz: [1480, 640] },
  { id: 'ust_kent', poly: [[1620, 1060], [1800, 1010], [2000, 1000], [2260, 1110], [2230, 1290], [1950, 1330], [1680, 1250], [1500, 1100], [1450, 900]], a: 15, tip: 'roma', sik: 0.85, dus: 0.3, t: [-260, 60, 400, 640], oz: [1700, 1000] },
  { id: 'pion_yamac', poly: [[1600, 540], [1760, 520], [1900, 300], [1975, 40], [1960, -90], [1760, -70], [1640, 120], [1570, 380]], a: 15, tip: 'roma', sik: 0.85, dus: 0.25, ymax: 88, t: [-250, 80, 500, 1150], oz: [1640, 300] },          // evler 86 m kotuna dek (Groh s. 90)
  { id: 'pion_guney', poly: [[1690, 780], [1760, 740], [1880, 800], [2000, 830], [2180, 850], [2320, 930], [2260, 1110], [2000, 1000], [1800, 1010]], a: 15, tip: 'roma', sik: 0.75, dus: 0.35, ymax: 90, t: [-150, 90, 255, 620], oz: [1900, 960] },   // Panayırdağ'ın güney yamacı (708-710 numaralı adalar)
  { id: 'guney_ust', poly: [[1500, 1100], [1680, 1250], [1950, 1330], [2230, 1290], [2260, 1200], [2380, 1290], [2400, 1430], [2360, 1560], [2260, 1640], [2050, 1555], [1950, 1650], [1800, 1610], [1650, 1500], [1560, 1330]], a: 15, tip: 'roma', sik: 0.62, dus: 0.42, ymax: 100, t: [-120, 100, 250, 570], oz: [1850, 1330] },   // yukarı kentin güneyi: 111-115 varlıklı evler, 107-111 ve 206-211 atölyeler
  { id: 'bati_kent', poly: [[560, 405], [760, 375], [965, 335], [1300, 410], [1300, 700], [1190, 690], [1060, 640], [900, 600], [700, 520]], a: 15, tip: 'roma', sik: 0.85, dus: 0.3, ymax: 54, t: [-180, 110, 262, 660], oz: [1250, 560] },          // Bülbüldağ'ın kuzey eteği: yapılaşma sınırı 48-54 m (Groh s. 99)
  { id: 'bulbul_yamac', poly: [[1190, 690], [1300, 700], [1450, 900], [1500, 1100], [1560, 1330], [1480, 1300], [1380, 1130], [1100, 880], [1000, 640]], a: 15, tip: 'roma', sik: 0.8, dus: 0.35, ymax: 96, t: [-200, 100, 450, 640], oz: [1330, 760] },
  { id: 'asagi_kent', poly: [[960, 340], [1460, 440], [1530, 160], [1660, -190], [1700, -480], [1190, -480], [1080, -210], [985, -60], [925, 120]], a: 15, tip: 'roma', sik: 0.9, dus: 0.15, t: [-60, 125, 900, 1320], oz: [1300, 200], izg: { bv: 136, v0: 8 } },
  { id: 'koressos_roma', poly: [[1690, -480], [2110, -480], [2300, -330], [2280, -140], [2060, -60], [1975, -90], [1690, -190]], a: 15, tip: 'roma', sik: 0.75, dus: 0.35, ymax: 70, t: [40, 150, 262, 660], oz: [1950, -300], izg: { bv: 136, v0: 8 } },          // 2. yy ortasında yapılaşma buraya ulaşır (Scherrer s. 337)
  // Surların dışındaki mahalleler (Avusturya Arkeoloji Enstitüsü, kent çevresi araştırması). Varlıkları jeofizik ve yüzey buluntusuyla belgeli, sınırları yaklaşık. dok: düzensiz sokak
  { id: 'ban_liman', poly: [[255, -300], [420, -245], [600, -222], [760, -158], [880, -78], [985, -60], [1080, -210], [1190, -480], [1180, -590], [760, -620], [420, -580], [260, -460]], a: 15, tip: 'roma', dok: 1, sik: 0.8, t: [20, 150, 255, 590], oz: [900, -260] },
  { id: 'ban_kanal', poly: [[-560, -690], [-300, -640], [-60, -560], [170, -500], [200, -330], [60, -345], [-180, -440], [-420, -530]], a: 15, tip: 'roma', dok: 1, sik: 0.42, t: [30, 160, 255, 580], oz: [60, -440] },
  { id: 'ban_magnesia', poly: [[2290, 1215], [2420, 1230], [2620, 1330], [2780, 1470], [2660, 1620], [2480, 1580], [2450, 1420], [2400, 1280]], a: 20, tip: 'roma', dok: 1, sik: 0.5, t: [-60, 130, 255, 580], oz: [2430, 1330] },
  { id: 'ayasuluk_biz', poly: [[3650, -1040], [3690, -1090], [3830, -1080], [3900, -780], [3830, -690], [3700, -700], [3640, -820]], a: 0, tip: 'bizans', sik: 0.55, t: [400, 560, 1450, 1680], oz: [3770, -880] },
  { id: 'ayasuluk_turk', poly: [[3350, -900], [3600, -960], [3640, -680], [3960, -620], [4040, -250], [3720, -140], [3420, -280], [3300, -600]], a: 8, tip: 'turk', sik: 0.5, t: [1305, 1380, 1480, 1690], oz: [3650, -620] },
  { id: 'koy', poly: [[3690, -700], [3960, -660], [3990, -420], [3730, -440]], a: 5, tip: 'turk', sik: 0.3, t: [1690, 1720, 1925, 1965], oz: [3820, -560] },
];

// Kent dışı yollar: yıl aralığında arazide şerit (tip: 'tas' döşeli, 'toprak'). Güzergâhlar yaklaşık: Kutsal Yol'un güney kolu Damianus Stoası'nın hattı,
// kuzey kolu Panayırdağ'ın kuzey eteği; Magnesia yolu ve kuzey yolu bugünkü karayolunun izinde (Pollio köprüsü Magnesia yolunun üstündedir).
const KUTSAL_K = [[1705, -205], [1730, -330], [1900, -390], [2150, -400], [2450, -380], [2760, -420], [3050, -500], [3190, -533], [3262, -550]];
const KUTSAL_G = [[3146, -522.5], [3068, -450], [2850, -250], [2755, 110], [2690, 500], [2490, 900], [2352, 1040], [2318, 1120], [2276, 1168], [2226, 1150.4]];
const MAGNESIA = [[2262, 1163.5], [2335, 1184], [2410, 1224], [2600, 1360], [2950, 1560], [3234, 1873], [3280, 2364], [3303, 2561], [3343, 2964], [3408, 3419], [3465, 3834], [3514, 4260], [3664, 4731], [3756, 4947], [3790, 5000]];
const KUZEY = [[3236, -544], [3290, -556], [3318, -488], [3440, -450], [3512, -462], [3620, -470], [3811, -400], [3890, -536], [3990, -760], [4084, -1063], [4134, -1546], [4231, -2015], [4375, -2744], [4427, -3125], [4564, -3336], [4775, -3448], [5664, -3312], [6400, -3500], [6580, -3800]];
export const YOL = [
  { id: 'kk0', hat: KUTSAL_K.slice(1), w: 5, y0: -650, y1: -290, tip: 'toprak' }, { id: 'kk1', hat: KUTSAL_K, w: 7, y0: -290, y1: 700, tip: 'tas' }, { id: 'kk2', hat: KUTSAL_K, w: 4, y0: 700, y1: 1950, tip: 'toprak' },
  { id: 'kg0', hat: KUTSAL_G, w: 5, y0: -650, y1: -290, tip: 'toprak' }, { id: 'kg1', hat: KUTSAL_G, w: 7, y0: -290, y1: 700, tip: 'tas' }, { id: 'kg2', hat: KUTSAL_G, w: 4, y0: 700, y1: 1950, tip: 'toprak' },
  { id: 'kk3', hat: [[1705, -205], [1800, -211], [1925, -188], [2030, -222], [2140, -330], [2230, -392]], w: 6, y0: 50, y1: 640, tip: 'tas' },      // Koressos Kapısı'ndan geçen yol (yaklaşık)
  { id: 'mg1', hat: MAGNESIA, w: 6, y0: -290, y1: 700, tip: 'tas' }, { id: 'mg2', hat: MAGNESIA, w: 4, y0: 700, y1: 1955, tip: 'toprak' },
  { id: 'kz0', hat: KUZEY, w: 4.5, y0: -650, y1: -290, tip: 'toprak' }, { id: 'kz1', hat: KUZEY, w: 6, y0: -290, y1: 700, tip: 'tas' }, { id: 'kz2', hat: KUZEY, w: 4.5, y0: 700, y1: 1955, tip: 'toprak' },
  { id: 'ay1', hat: [[3778, -735], [3700, -743], [3620, -738], [3530, -722], [3470, -690], [3400, -640], [3310, -606], [3283, -546]], w: 4, y0: 560, y1: 1950, tip: 'toprak' },      // Ayasuluk kapısı – Artemision – eski kent
  { id: 'ay2', hat: [[3778, -735], [3860, -640], [3890, -536]], w: 4, y0: 560, y1: 1950, tip: 'toprak' },
];
// kır yollarının keskin dirsekleri yuvarlatılır
for (const y of YOL) y.hat = y.hat.flatMap((b, i, L) => { const a = L[i - 1], c = L[i + 1]; if (!a || !c) return [b]; const la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]), t = Math.min(34, la * 0.42, lc * 0.42), p = [b[0] + ((a[0] - b[0]) / la) * t, b[1] + ((a[1] - b[1]) / la) * t], q = [b[0] + ((c[0] - b[0]) / lc) * t, b[1] + ((c[1] - b[1]) / lc) * t]; return [0, 0.25, 0.5, 0.75, 1].map((s) => [(1 - s) ** 2 * p[0] + 2 * s * (1 - s) * b[0] + s * s * q[0], (1 - s) ** 2 * p[1] + 2 * s * (1 - s) * b[1] + s * s * q[1]]); });

// Yol boyu mezarlar (mezar evleri ve lahitler). Nekropollerin varlığı belgeli (Kutsal Yol / Damianus Stoası boyu, liman kanalının iki yakası:
// kentte en az 90 ha, 1200'den fazla mezar yapısı; mezar evleri ortalama 8 m); tek tek mezarların yeri temsilîdir.
// hat: çizgi, n: sayı, yan: yoldan uzaklık aralığı, y0–y1: kullanım, lahit: lahit oranı
export const NEKROPOL = [
  { hat: [[2326, 1112], [2352, 1040], [2490, 900], [2690, 500], [2755, 110], [2850, -250], [3068, -450]], n: 120, yan: [9, 34], y0: -80, y1: 520 },
  { hat: [[2000, -395], [2150, -400], [2450, -380], [2760, -420], [3050, -500]], n: 70, yan: [9, 30], y0: -80, y1: 520 },
  { hat: [[2490, 215], [2560, 150], [2600, 90]], n: 26, yan: [4, 30], y0: 200, y1: 700, lahit: 0.15 },
  { hat: [[150, -128], [0, -176], [-150, -256], [-300, -336], [-450, -384], [-600, -448], [-750, -496], [-900, -544]], n: 150, yan: [44, 98], y0: 60, y1: 560 },
  { hat: [[2285, 1168], [2335, 1184], [2410, 1224], [2600, 1360], [2950, 1560]], n: 40, yan: [9, 28], y0: -50, y1: 500 },
];

// Meydanlar: sıradan ev konmayan açıklıklar
export const MEYDAN = [[[1880, -222], [1975, -232], [1985, -186], [1890, -158]], [[1392, 628], [1446, 640], [1456, 700], [1408, 712]], [[1452, 372], [1516, 392], [1506, 462], [1446, 448]], [[1590, 866], [1612, 874], [1609, 985], [1588, 990]], [[1572, 822], [1622, 836], [1620, 872], [1580, 866]], [[930, 200], [1010, 215], [1000, 300], [925, 290]]];

// Tekneler: [x, z, yön°, ilk yıl, son yıl, boy]
export const TEKNE = [
  [3560, -1560, 20, -1500, -1180, 11], [3480, -1380, 110, -1500, -1180, 9],
  [3260, -640, 60, -1000, -330, 12], [3180, -560, 100, -700, -330, 14], [3050, -470, 30, -650, -330, 11], [2700, -420, 200, -600, -320, 12],
  [1840, -480, 80, -1000, -300, 12], [1700, -470, 130, -800, -290, 10],
  [1210, 380, 100, -700, -200, 11], [1080, 470, 60, -290, -120, 14], [1160, 200, 350, -290, -150, 16], [980, 380, 200, -290, -60, 13],
  [860, 250, 15, -100, 640, 20], [820, 150, 80, -50, 640, 17], [700, 60, 200, 0, 800, 22], [560, 140, 300, 20, 640, 18], [640, 230, 120, 50, 500, 16], [470, -20, 60, 80, 640, 19], [380, 80, 250, 100, 450, 15], [760, -40, 160, 60, 640, 14],
  [-150, -260, 115, 150, 640, 16], [-620, -470, 115, 180, 640, 14], [-1500, -600, 95, 450, 900, 15],
  [-1100, -900, 40, 120, 300, 24], [-1400, -1300, 200, 150, 330, 22], [-2300, -700, 60, 500, 800, 20], [-2500, -1200, 250, 550, 900, 18],
  [-3350, -500, 30, 900, 1200, 18], [-3500, -1000, 190, 950, 1250, 16], [-4000, -300, 20, 1310, 1480, 22], [-4150, -700, 200, 1320, 1480, 20], [-4050, 200, 300, 1340, 1450, 18],
  [-4750, 300, 15, 1600, 1900, 12],
];
