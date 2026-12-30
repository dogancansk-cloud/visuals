// Zaman çizelgesi: Hipodrom'un her gözünün ve çevredeki her yapının ne zaman yapıldığı, yandığı, yıkıldığı, onarıldığı, söküldüğü.
// Yılların kaynağı veri.js'teki metinlerde. Yangının hangi gözleri tuttuğu, bir işin yıl içindeki sırası ve ara yükseklikler canlandırmadır.
import { Serit } from './serit.js?v=3';
import { tOf, egri } from './zaman.js?v=3';
import { hash, lerp, clamp } from './ortak.js?v=3';
import { N1, N2, NG, KB0, KB1, parcaNo } from './hipodrom.js?v=3';

// ---------- Hipodrom: gözler. A yanı 0–55 (kuzeybatı, Mese yönü; 0 başlangıç kapılarında), kavis 56–80, B yanı 81–136 (saray yönü; 136 başlangıç kapılarında) ----------
export const GOZ = Array.from({ length: NG }, () => new Serit({ h: -99, r: 0.4, w: 1 })), KAV = (i) => i >= N1 && i < N1 + N2, LOCA_ = (i) => i >= KB0 && i < KB1;
const TAB = (i) => (KAV(i) ? -17 : 0), her = (a, b, f) => { for (let i = a; i <= b; i++) if (!LOCA_(i)) f(GOZ[i], i); };
export const ATES = [];                                                                    // {x, z, y, r, h, d, t0, t1…}: alevler (gözler için {goz: i})
const yan = (a, b, y0, y1, o = {}) => { const t0 = tOf(y0), t1 = tOf(y1), D = t1 - t0; her(a, b, (g, i) => { if (o.pay && hash(i, o.pay) > (o.oran ?? 0.6)) return; const u = o.ters ? (b - i) / Math.max(1, b - a) : (i - a) / Math.max(1, b - a), s = t0 + D * 0.34 * u, e = s + D * 0.62; g.is(s, e, { h: o.h === undefined ? 8.6 + 1.6 * hash(i, 5) : o.h, s: o.s ?? 0.85, r: 0.8 }, { tur: 'yan', r: 0.8, yum: 'cok' }); if (i % 2 === 0 || !o.seyrek) ATES.push({ goz: i, t0: s - 0.1, t1: e + D * 0.5, h: o.ah ?? 6 + 3 * hash(i, 6), d: 34, r: 3 }); }); };
const onar = (a, b, y0, y1, o = {}) => { const t0 = tOf(y0), t1 = tOf(y1), D = t1 - t0; her(a, b, (g, i) => { const u = o.ters ? (b - i) / Math.max(1, b - a) : (i - a) / Math.max(1, b - a), s = t0 + D * 0.5 * u; g.is(s, s + D * 0.5, { h: 99, s: 0, w: o.w ?? g.d.w, r: 0 }, { tur: 'onar', r: -1 }); }); };
// 196–203: Severus. Bir yanı bitirdiği, ötekinin yarım kaldığı anlatılır (Patria); galeri, kavis ve başlangıç kapıları Konstantinos'un
{ const t0 = tOf(196.2), t1 = tOf(203), D = t1 - t0; her(0, N1 - 1, (g, i) => { const u = i / (N1 - 1), s = t0 + u * (D - 4.4), son = i > 45 ? lerp(13.95, 3.2, (i - 45) / 10) + 0.6 * hash(i, 3) : 13.95; g.is(s, s + 0.03, { h: 0 }); g.is(s + 0.03, s + 4.4 - 1.2 * u, { h: son, r: i > 45 ? 0.5 : 0.05 }, { r: -1 }); });
  her(104, 136, (g, i) => { const u = (136 - i) / 32, s = lerp(t0 + D * 0.42, t1 - 2, u); g.is(s, s + 0.03, { h: 0 }); g.is(s + 0.03, Math.min(t1, s + 3.6), { h: 5.8 * (1 - u) + 0.7 + 0.8 * hash(i, 4), r: 0.5 }, { r: -1 }); }); }
// yarım kalan yapıda ot biter
{ const t0 = tOf(215), t1 = tOf(322); her(0, NG - 1, (g) => { if (g.d.h > -40) g.is(t0, t1, { o: 0.45, k: 0.1 }, { tur: 'bak', r: g.d.r }); }); }
// 324–330: Konstantinos öteki yanı, kavisi, galerileri bitirir
{ const t0 = tOf(324.1), t1 = tOf(330.35); her(0, N1 - 1, (g, i) => { if (g.d.h < 13.9) g.is(t0 + 0.5 + 1.2 * hash(i, 2), t0 + 4.6, { h: 13.95, r: 0.05, o: 0, k: 0 }, { r: -1 }); else g.is(t0 + 0.2, t0 + 1.4, { o: 0, k: 0 }, { tur: null, r: 0.05 }); });
  her(N1, NG - 1, (g, i) => { const kv = KAV(i), u = kv ? (80 - i) / 24 : (136 - i) / 55, s = t0 + 0.2 + (kv ? 1.6 + 2.2 * u : 4.2 * u), sr = kv ? 6 : 4.6; if (g.d.h < -40) g.is(s, s + 0.03, { h: TAB(i) }); g.is(s + 0.03, s + sr, { h: 13.95, r: 0.05, o: 0, k: 0 }, { r: -1 }); });
  her(0, NG - 1, (g, i) => { const w = i < N1 ? i / 55 : KAV(i) ? 1 : (136 - i) / 55, s = Math.max(t0 + 9.4 + 3.2 * w, g.S[g.S.length - 1].t1 + 0.05); g.is(s, Math.min(t1 - 0.2, s + 3.4), { h: 99, r: 0 }, { r: -1 }); }); }
// 25 Ekim 406: giriş yönü ve sıraların bir bölümü. 407: Arkadios'un onarımı
yan(0, 5, 406.81, 406.87); yan(130, 136, 406.81, 406.87, { ters: 1 }); onar(0, 5, 407, 409.6); onar(130, 136, 407, 409.6, { ters: 1 });
// 491, 498, 507: Mavi ve Yeşillerin ateşe verdiği ahşap sıralar; 507'de bir kemer de çöker
yan(14, 30, 491.01, 491.11); onar(14, 30, 492, 496.6);
yan(116, 136, 497.92, 498.04, { ters: 1 }); onar(116, 136, 499, 505, { ters: 1 });
yan(34, 47, 506.93, 507.08); her(38, 42, (g, i) => g.is(tOf(507.08), tOf(507.4), { h: 2.4 + 1.4 * hash(i, 1) }, { tur: 'cok', r: 1, yum: 'cok' })); onar(34, 47, 508.5, 516);
// Ocak 532: Nika. Sıralar ve sütunlu galerinin bir bölümü yanar; sonra ahşap sıraların yerine taş
yan(0, 18, 532.034, 532.058); yan(112, 136, 532.032, 532.056, { ters: 1 }); { const t0 = tOf(533), t1 = tOf(537.2), D = t1 - t0; her(0, NG - 1, (g, i) => { const w = i < N1 ? i / 55 : KAV(i) ? 1 : (136 - i) / 55; if (g.d.h < 90) { const s = t0 + D * 0.3 * w; g.is(s, s + D * 0.42, { h: 99, s: 0, w: 0, r: 0 }, { tur: 'onar', r: -1 }); } else { const s = t0 + D * (0.2 + 0.68 * w); g.is(s, s + D * 0.1, { w: 0, h: 99 }, { tur: 'onar', r: 0 }); } }); }
// Ağustos 1203: batı yanı. Khoniates "demoslara bakan yan" yandı der; ne kadarının yandığı tartışmalı
yan(16, 55, 1203.636, 1203.656, { h: 22.3, s: 0.6, pay: 9, oran: 0.62, ah: 5, seyrek: 1 });
// 1204–1453: terk. Önce çatılar ve sütunlar, sonra taş taş sökülen sıralar
const H53 = [7.5, 5.4, 4.4, 5, 4.2, 6, 11, 22.9, 22.6, 22.3, 13, 6.5, 4.6, 5.4, 7, 5.2, 6.4], H24 = [3.4, 3, 2.6, 2.6, 2.6, 3.4, 6, 22.7, 22.3, 13.5, 8, 4.8, 3.8, 4.2, 4.8, 4, 4.4], H82 = [2.6, 2.6, 2.4, 2.4, 2.4, 3, 4.6, 13.2, 11.4, 9.5, 6.4, 4.2, 3.4, 3.6, 4, 3.6, 3.6], pr = (L, i, v = 0.5) => L[parcaNo(i)] * (1 - v / 2 + v * hash(i, 31));
her(0, NG - 1, (g, i) => { const a = tOf(1206), b = tOf(1450), D = b - a, h = (n) => hash(i, 40 + n); if (KAV(i)) { const s = a + D * (0.15 + 0.4 * h(1)); g.is(s, s + 1.2, { h: h(2) < 0.2 ? 15 + 3 * h(4) : 22.35, s: 0, r: 0.12, o: 0.15 }, { tur: 'bak', r: 0.12 }); g.is(s + 1.3, b, { o: 0.55, k: 0.9 }, { tur: 'bak', r: 0.12 }); return; }
  const s1 = a + D * (0.02 + 0.3 * h(1)), cok = h(2) < 0.45, son = pr(H53, i, 0.7), ara = lerp(13.8, son, 0.35 + 0.3 * h(5)); g.is(s1, s1 + (cok ? 0.7 : 2), { h: 13.4 + 0.6 * h(3), s: 0.15, r: 0.8, o: 0.2, k: 0.3 }, { tur: cok ? 'cok' : 'sok', r: cok ? 1.6 : -1, yum: cok ? 'cok' : 'duz' }); const s2 = a + D * (0.38 + 0.2 * h(4)); g.is(s2, s2 + 1.6, { h: ara, s: 0, r: 1.4, o: 0.5, k: 0.7 }, { tur: 'sok', r: 1.4 }); const s3 = a + D * (0.66 + 0.16 * h(6)); g.is(s3, s3 + 1.8, { h: son, r: 1.8, o: 0.8, k: 1.3 }, { tur: 'sok', r: 1.8 }); });
// 1453–1520: taşlar yeni yapılara gider
her(0, NG - 1, (g, i) => { const a = tOf(1455), b = tOf(1519), D = b - a, s = a + D * 0.7 * hash(i, 51); if (KAV(i)) { if (i > 72) { const q = tOf(1509.695); g.is(q + 0.1 * hash(i, 3), q + 1.2, { h: 13.6 + hash(i, 4), r: 0.9 }, { tur: 'cok', r: 1, yum: 'cok' }); } return; } g.is(s, s + D * 0.3, { h: Math.min(g.d.h, pr(H24, i, 0.4)), k: 1.8, o: 0.85, r: 1.4 }, { tur: 'sok', r: 1.4 }); });
// 1549–1552: kavisli ucun son sütunları indirilir
her(N1, N1 + N2 - 1, (g, i) => { const s = tOf(1549.1) + 0.1 * (i - 56); g.is(s, s + 1.7, { h: Math.min(g.d.h, pr(H82, i, 0.15)), r: 0.8, k: 1.6, o: 0.6 }, { tur: 'sok', r: -1 }); });
her(0, NG - 1, (g, i) => { if (KAV(i)) return; const s = tOf(1556) + 6 * hash(i, 61); g.is(s, s + 3, { h: Math.min(g.d.h, pr(H82, i, 0.3)), k: 2.4 }, { tur: 'sok', r: 1.2 }); });
// 1609–1617: doğu yanı caminin altında kalır, meydan toprakla yükselir; yalnız kavisli ucun altyapısı görünür
her(0, NG - 1, (g, i) => { const t = tOf(1609.75); if (KAV(i)) { g.is(t + 3 + 0.1 * (i - 56), t + 8, { h: i < 64 ? 5.6 : i < 73 ? 5.3 : 5.0, r: 0.12, o: 0.35, k: 0 }, { tur: 'sok', r: -1 }); return; } if (i > N1 + N2 - 1) { const s = t + 4 * hash(i, 71); g.is(s, s + 2.4, { h: 1.4 + hash(i, 72), k: 1.5, o: 0.2 }, { tur: 'sok', r: 1 }); } g.is(tOf(1617), tOf(1617.45), { h: -99 }, { tur: null }); });

// ---------- loca, başlangıç kapıları, orta set (metre) ----------
const m = (L, d) => { const S = new Serit({ h: -99, ...d }); for (const [tur, y0, y1, yeni, o = {}] of L) { const t0 = tOf(y0), t1 = tOf(y1); if (S.d.h < -40 && yeni.h > -40) S.is(t0, t0 + 0.02, { h: o.t ?? 0 }); const R = { yap: -1, onar: -1, sok: -1, yan: 1, cok: 1.6, bak: 1.6 }[tur] ?? 0; S.is(t0, t1, yeni, { tur, r: o.r ?? R, yum: tur === 'cok' || tur === 'yan' ? 'cok' : 'duz' }); } return S; };
export const LOCAS = m([['yap', 325.6, 329.8, { h: 99 }], ['yan', 532.036, 532.06, { h: 12.5, s: 0.7 }], ['onar', 533, 536.4, { h: 99, s: 0 }], ['cok', 1215, 1224, { h: 13.5, r: 1.5, o: 0.3 }], ['sok', 1290, 1330, { h: 9, r: 1.6, o: 0.6 }, { r: 1.5 }], ['sok', 1470, 1512, { h: 4.4, r: 1.4 }, { r: 1.4 }], ['sok', 1560, 1580, { h: 3.4 }, { r: 1.2 }], ['sok', 1609.8, 1611.5, { h: 0.6 }, { r: 0.8 }], ['', 1612, 1612.1, { h: -99 }]]);
export const KAPIS = m([['yap', 326, 330.2, { h: 99 }], ['yan', 406.8, 406.86, { h: 7.2, s: 0.85 }], ['onar', 407, 409.8, { h: 99, s: 0 }], ['yan', 532.04, 532.062, { h: 9.2, s: 0.6 }], ['onar', 533.2, 536.6, { h: 99, s: 0 }], ['bak', 1206, 1260, { h: 15.2, r: 1.2, o: 0.2 }], ['sok', 1300, 1420, { h: 7.6, r: 2, o: 0.5 }, { r: 2 }], ['sok', 1456, 1486, { h: 1.6, r: 1 }, { r: 1.2 }], ['', 1492, 1493, { h: -99 }]]);
export const SPINAS = m([['yap', 198, 203, { h: 0.55, r: 0.1 }], ['yap', 326.2, 328.8, { h: 99, r: 0 }], ['sok', 1205.2, 1230, { h: 1.6, r: 0.3 }, { r: -1 }], ['bak', 1260, 1440, { h: 1.35, r: 0.4, o: 0.6 }, { r: 0.4 }], ['', 1518, 1519, { h: -99 }]]);
export const SU = [tOf(329.6), tOf(1204.4)];
// zemin: pistin üstüne yığılan toprak (0: Roma zemini, 1: bugünkü, +4,4 m). Kıyı: 1957–59 sahil yolu dolgusu
export const DOLGU = egri([[1204.3, 0], [1261, 0.06], [1453.4, 0.3], [1524, 0.42], [1582.4, 0.55], [1609.7, 0.62], [1611, 0.66], [1617.4, 1]]), KIYI = egri([[1957, 0], [1959.6, 1]]);

// ---------- çevredeki yapılar. [iş, yıl, yıl, { h: kalan oran, s: is, o: ot }] ----------
export const YAPI = {
  tetrastoon: [['yap', 198, 203], ['yan', 532.034, 532.06, { h: 0.35 }], ['onar', 533, 536], ['bak', 1215, 1400, { h: 0.25, o: 0.6 }], ['sok', 1456, 1480, { h: 0 }]],
  zeuxippos: [['yap', 197, 203], ['yan', 532.035, 532.06, { h: 0.3 }], ['onar', 533, 537.4], ['bak', 1100, 1400, { h: 0.34, o: 0.7 }], ['sok', 1460, 1476, { h: 0 }]],
  forum: [['yap', 325, 330.2], ['yan', 475.03, 475.12, { h: 0.8 }], ['onar', 476, 481], ['yan', 532.045, 532.062, { h: 0.75 }], ['onar', 533.4, 537], ['yan', 603.03, 603.13, { h: 0.8 }], ['onar', 604, 616], ['yan', 1203.638, 1203.658, { h: 0.35 }], ['bak', 1206, 1440, { h: 0.1, o: 0.6 }], ['sok', 1456, 1484, { h: 0 }]],
  cemberlitas: [['yap', 327.5, 330], ['', 1779, 1779.1, { h: 0 }]], cemberlitas2: [['gel', 1779, 1779.1]], 'cemberlitas-heykel': [['yap', 329.7, 330.3], ['cok', 1106.2, 1108, { h: 0 }]], 'cemberlitas-hac': [['yap', 1150, 1154], ['sok', 1453.5, 1456, { h: 0 }]],
  milion: [['yap', 328, 330.3], ['yan', 532.038, 532.06, { h: 0.8 }], ['onar', 533, 535], ['bak', 1206, 1440, { h: 0.6, o: 0.4 }], ['sok', 1484, 1502, { h: 0 }]],
  mese1: [['yap', 327, 330.3], ['yan', 475.02, 475.12, { h: 0.4 }], ['onar', 476, 482], ['yan', 497.94, 498.045, { h: 0.45 }], ['onar', 499, 504], ['yan', 532.04, 532.062, { h: 0.35 }], ['onar', 533, 537], ['yan', 603.03, 603.13, { h: 0.4 }], ['onar', 604, 614], ['yan', 1203.637, 1203.657, { h: 0.2 }], ['bak', 1206, 1400, { h: 0.05, o: 0.5 }], ['', 1440, 1441, { h: 0 }]],
  buyuksaray: { ana: [['yap', 325, 331], ['bak', 1085, 1200, { h: 0.86, o: 0.2 }], ['bak', 1206, 1290, { h: 0.45, o: 0.5 }], ['bak', 1300, 1450, { h: 0.15, o: 0.8 }], ['sok', 1458, 1488, { h: 0 }]], khalke: [['yap', 325, 330.4], ['yan', 532.033, 532.056, { h: 0.3 }], ['onar', 533, 536], ['bak', 1206, 1290, { h: 0.5, o: 0.5 }], ['bak', 1300, 1450, { h: 0.2, o: 0.8 }], ['sok', 1458, 1480, { h: 0 }]], asagi: [['yap', 566, 578], ['bak', 1085, 1200, { h: 0.86, o: 0.2 }], ['bak', 1206, 1290, { h: 0.45, o: 0.5 }], ['bak', 1300, 1450, { h: 0.15, o: 0.8 }], ['sok', 1458, 1488, { h: 0 }]] },
  sarayon: [['yap', 325.4, 330.6], ['bak', 1090, 1200, { h: 0.86, o: 0.2 }], ['bak', 1206, 1290, { h: 0.45, o: 0.5 }], ['bak', 1300, 1450, { h: 0.12, o: 0.8 }], ['sok', 1456, 1478, { h: 0 }]],
  antiokhos: [['yap', 430, 433.4], ['bak', 1300, 1452, { h: 0.72, o: 0.4 }], ['sok', 1462, 1516, { h: 0 }]],
  lausos: [['yap', 420, 424], ['yan', 475.01, 475.11, { h: 0.35 }], ['onar', 477, 484], ['yan', 532.045, 532.063, { h: 0.6 }], ['onar', 534, 537.5], ['yan', 603.02, 603.13, { h: 0.5 }], ['onar', 605, 616], ['bak', 1080, 1200, { h: 0.6, o: 0.3 }], ['yan', 1203.636, 1203.656, { h: 0.35 }], ['bak', 1206, 1440, { h: 0.1, o: 0.7 }], ['sok', 1456, 1476, { h: 0 }]],
  ayasofya1: [['yap', 346, 360.1], ['yan', 404.47, 404.58, { h: 0.28 }], ['sok', 405, 406.7, { h: 0 }]],
  ayasofya2: [['yap', 407.4, 415.8], ['yan', 532.035, 532.062, { h: 0.24 }], ['sok', 532.1, 532.6, { h: 0 }]],
  ayasofya: { ana: [['yap', 532.62, 537.99], ['cok', 558.345, 558.366, { h: 0.9 }], ['onar', 558.6, 562.98], ['cok', 989.808, 989.835, { h: 0.89 }], ['onar', 990, 994.4], ['cok', 1346.376, 1346.396, { h: 0.9 }], ['onar', 1347, 1354]], m3: [['yap', 1478.5, 1481]], m1: [['yap', 1494, 1499], ['cok', 1509.695, 1509.722, { h: 0.12 }], ['onar', 1511, 1516]], m0: [['yap', 1573, 1577]], m2: [['yap', 1573.6, 1577]] },
  ayairini1: [['yap', 330.6, 337], ['yan', 532.042, 532.063, { h: 0.3 }], ['sok', 532.3, 533, { h: 0 }]],
  ayairini: [['yap', 534, 548], ['cok', 740.806, 740.826, { h: 0.62 }], ['onar', 742, 753]],
  khalkoprateia: [['yap', 443, 450], ['bak', 1206, 1300, { h: 0.5, o: 0.4 }], ['bak', 1310, 1450, { h: 0.14, o: 0.7 }], ['sok', 1484, 1500, { h: 0 }]],
  iustinianos: { ana: [['yap', 541, 543.6], ['cok', 1509.695, 1509.723, { h: 0.07 }], ['sok', 1510, 1515, { h: 0 }]], heykel: [['yap', 543.6, 543.9], ['sok', 1453.6, 1455.4, { h: 0 }]] },
  nea: [['yap', 876, 880.3], ['bak', 1210, 1450, { h: 0.94, o: 0.15 }], ['patla', 1490.505, 1490.525, { h: 0.16, s: 0.7 }], ['sok', 1491, 1494, { h: 0 }]],
  bukoleon: [['yap', 838, 842], ['bak', 1206, 1450, { h: 0.5, o: 0.4 }], ['sok', 1870, 1873, { h: 0.16 }]],
  'marmara-sur': [['yap', 435, 439], ['sok', 1869, 1873, { h: 0.72, r: 1.3 }], ['sok', 1957, 1959, { h: 0.58, r: 1.6 }]],
  mangana: [['yap', 1042, 1047], ['bak', 1206, 1450, { h: 0.4, o: 0.5 }], ['sok', 1466, 1478, { h: 0 }]],
  kucukayasofya: { ana: [['yap', 527, 536]], m1: [['yap', 1503, 1506]] },
  topkapi: [['yap', 1459, 1478]], surisultani: [['yap', 1465, 1478]], firuzaga: [['yap', 1489.6, 1491.4]], sokolluk: [['yap', 1569, 1572]], haseki: [['yap', 1555, 1557]],
  ibrahimpasa: [['yap', 1520.6, 1523.6], ['yan', 1652.89, 1652.94, { h: 0.74 }], ['onar', 1653.2, 1657], ['yan', 1741.01, 1741.08, { h: 0.72 }], ['bak', 1742, 1760, { h: 0.78, s: 0.12, o: 0.2 }], ['onar', 1966, 1983.4]],
  iparka: [['yap', 1521, 1524.3], ['yan', 1652.89, 1652.94, { h: 0.5 }], ['onar', 1653.2, 1658], ['yan', 1741.01, 1741.08, { h: 0.55 }], ['bak', 1742, 1780, { h: 0.52, s: 0.15, o: 0.5 }], ['sok', 1939.05, 1940.1, { h: 0 }]],
  sultanahmet: [['yap', 1609.8, 1617.2]], hunkar: [['yap', 1614.6, 1617.1]], disavlu: [['yap', 1615.4, 1617.5]], turbe: [['yap', 1617.6, 1619.9]], cevrikalfa: [['yap', 1817, 1819]],
  sergi: [['yap', 1862.9, 1863.16], ['sok', 1866.52, 1867.1, { h: 0 }]], sergiek: [['yap', 1863.12, 1863.34], ['sok', 1866.5, 1866.9, { h: 0 }]],
  orman: [['yap', 1896.4, 1900.6]], almancesme: [['yap', 1899.8, 1901.07]], defterhane: [['yap', 1904, 1908.4]], adliye: [['yap', 1951.2, 1955.5]], localar: [['yap', 1582.4, 1582.43], ['sok', 1582.55, 1582.7, { h: 0 }]],
  // sayfada kurulanlar (ekyapi.js)
  darulfunun: [['yap', 1845.4, 1854.4], ['yan', 1933.914, 1933.938, { h: 0.55 }], ['sok', 1934.3, 1937, { h: 0 }]],
  konaklar: [['yap', 1524, 1545], ['sok', 1609.05, 1609.72, { h: 0 }]],
  imaret: [['yap', 1616, 1619.9], ['sok', 1866.5, 1867, { h: 0 }]], mektep: [['yap', 1866.9, 1868.7], ['cok', 1894.508, 1894.536, { h: 0.72 }], ['sok', 1895, 1896.4, { h: 0 }]],
  arasta: [['yap', 1616.2, 1617.5], ['yan', 1912.421, 1912.438, { h: 0.45 }], ['bak', 1914, 1950, { h: 0.45, s: 0.2, o: 0.5 }], ['onar', 1981, 1985]], pavyon: [['yap', 1853.4, 1854.4], ['sok', 1898, 1899, { h: 0 }]],
};
const RP = { yap: -1, onar: -1, sok: -1, gel: 0 };
export function yapiSerit(L) { const S = new Serit({ h: 0 }); for (const [tur, y0, y1, yeni = {}] of L) { const b = tur === 'yap' || tur === 'onar' || tur === 'gel' ? { h: 1, s: 0, o: 0, ...yeni } : tur === 'yan' ? { s: 0.88, ...yeni } : yeni; S.y(y0, y1, { r: tur === 'yan' || tur === 'cok' || tur === 'patla' || tur === 'bak' ? 1 : 0, ...b }, { tur: tur || null, r: RP[tur] ?? 1, yum: ['yan', 'cok', 'patla'].includes(tur) ? 'cok' : 'duz' }); } return S; }

// ---------- Hipodrom'un ne kadarı ayakta (%): gözlerin yüksekliği + loca, kapılar, orta set ----------
const c = {}; export function ayakta(t) { let a = 0, b = 0; for (let i = 0; i < NG; i++) { if (LOCA_(i)) continue; const t0 = TAB(i), top = 24.7 - t0, h = GOZ[i].at(t, c).h; b += top; if (h > -40) a += clamp(Math.min(h, 24.7) - t0, 0, top); } for (const [S, top, w] of [[LOCAS, 23.4, 160], [KAPIS, 18, 190], [SPINAS, 3, 90]]) { const h = S.at(t, c).h; b += w; if (h > -40) a += w * clamp(h / top, 0, 1); } return a / b; }
