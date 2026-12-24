// Sonradan eklenen elle modellerin listesi. Açılıştan sonra yüklenir; her model kamera yaklaşınca kurulur (main.js: yapiPump), açılışı yavaşlatmaz.
// build(THREE, D, ground): D = data/yapi.json (taban çizgileri, tools/yapi_patch.py). far: bundan uzakta çizilmez (verilmezse simge yapı uzaklığı).
import { buildHisar, buildKuleli, buildCevahir, buildAkmerkez, buildAdliye, buildLevent } from './kuzey.js?v=20261224e';
import { buildPasajlar, buildSaraylar, buildTophane } from './pera2.js?v=20261224e';
import { buildKislalar, buildTaksimOteller, buildSahilSaraylari } from './taksim2.js?v=20261224e';
import { buildHaydarpasa, buildUniversite, buildTurbeler, buildSurKapilari, buildGulhane, buildDenizMuzesi } from './tarihi2.js?v=20261224e';
import { buildBeylerbeyi, buildFenerLisesi, buildPostane, buildDivanhane, buildIbrahimPasa, buildCemberlitas, buildAlmanCesmesi, buildTekfur, buildTibbiye } from './tarihi3.js?v=20261224e';
import { buildOsmanli, buildHurrem, MERKEZ } from './osmanli.js?v=20261224e';
import { buildYildiz, buildMisir, buildAlman, buildSureyya, buildSepetciler, buildSultanahmetKamu, buildAdile, buildKempinski } from './kosk.js?v=20261224e';
import { buildTopkapi } from './topkapi.js?v=20261224e';
import { buildDolmabahce } from './dolmabahce.js?v=20261224e';
import { ISKELELER } from './iskeleler.js?v=20261224e';
const at = (id, fn) => ({ ad: id, id, build: (T, D, g) => fn(T, D[id], g) });
export const LISTE = [
  { ad: 'topkapi', x: 430, z: 1180, build: (T) => buildTopkapi(T) },      // ../../topkapi/ sayfasının modeli
  { ad: 'dolmabahce', x: 1809.6, z: -1726.5, build: (T, D) => buildDolmabahce(T, D.dolma) },      // ../../dolmabahce/ sayfasının modeli
  { ad: 'hisar', x: 6480, z: -6780, build: (T, D, g) => buildHisar(T, g) },
  at('kuleli', buildKuleli), at('cevahir', buildCevahir), at('akmerkez', buildAkmerkez), at('adliye', buildAdliye),
  { ad: 'levent', x: 2400, z: -6600, build: (T, D) => buildLevent(T, D) },
  { ad: 'pasajlar', x: -300, z: -850, build: (T, D) => buildPasajlar(T, D) }, { ad: 'saraylar', x: -200, z: -800, build: (T, D) => buildSaraylar(T, D) }, { ad: 'tophane', x: 60, z: -400, build: (T, D) => buildTophane(T, D) },
  { ad: 'kislalar', x: 1040, z: -2150, build: (T, D) => buildKislalar(T, D) }, { ad: 'taksimoteller', x: 880, z: -2300, build: (T, D) => buildTaksimOteller(T, D) }, { ad: 'sahil', x: 3500, z: -2500, build: (T, D) => buildSahilSaraylari(T, D) },
  { ad: 'haydarpasa', x: 3320, z: 3028, build: (T) => buildHaydarpasa(T) }, at('universite', buildUniversite), { ad: 'turbe-eyup', x: -3700, z: -2680, build: (T, D) => buildTurbeler(T, D, (x, z) => z < -2000) }, { ad: 'turbe-fatih', x: -2350, z: 200, build: (T, D) => buildTurbeler(T, D, (x, z) => z > -2000 && x < -1500) }, { ad: 'turbe-divanyolu', x: -400, z: 1500, build: (T, D) => buildTurbeler(T, D, (x, z) => x >= -1500 && x < 1500) }, { ad: 'turbe-uskudar', x: 2760, z: 460, build: (T, D) => buildTurbeler(T, D, (x) => x >= 1500) },
  { ad: 'surkapi', x: -4830, z: 1850, build: (T, D, g) => buildSurKapilari(T, D, g) }, { ad: 'gulhane', x: 440, z: 1720, build: (T, D) => buildGulhane(T, D) }, { ad: 'denizmuzesi', x: 2235, z: -1940, build: (T, D, g) => buildDenizMuzesi(T, D, g) },
  at('beylerbeyi', buildBeylerbeyi), at('fenerlisesi', buildFenerLisesi), at('postane', buildPostane), at('divanhane', buildDivanhane), at('ibrahimpasa', buildIbrahimPasa), at('cemberlitas', buildCemberlitas), at('almancesme', buildAlmanCesmesi), { ad: 'tekfur', x: -3237, z: -1140, build: (T) => buildTekfur(T) }, at('tibbiye', buildTibbiye),
  at('hurrem', buildHurrem), { ad: 'yildiz', x: 2760, z: -3070, build: (T, D) => buildYildiz(T, D) }, at('misirk', buildMisir), at('almank', buildAlman), at('sureyya', buildSureyya), at('sepetci', buildSepetciler), { ad: 'sultanahmetkamu', x: -390, z: 1500, build: (T, D) => buildSultanahmetKamu(T, D) }, at('adilesultan', buildAdile), at('kempinski', buildKempinski),
  ...ISKELELER,
  // medrese, imaret, han ve hamamlar: semt semt tek parça
  ...MERKEZ.map(([x, z], i) => ({ ad: 'osmanli' + i, x, z, far: 6000, build: (T, D) => buildOsmanli(T, D, i) })),
];
