// Duraklar: her yılın fiziksel hâli (zemin dolgusu, Hipodrom'un kesimi, anıtlar, hava, ağaçlar). Olaylar ve kişiler sahne dosyalarında.
import { TAM } from './hipodrom.js?v=2';
const S = (a, b, c) => ({ parca: [...a, ...b, ...c] }), YOK7 = Array(7).fill(-99);
// anıt hâlleri
const A0 = { dikilitas: 0, yilan: 0, kazan: 0, orme: 0, heykel: 0, sayac: 0, dortat: 0, teras: 0 }, BIZ = { dikilitas: 1, yilan: 1, kazan: 0, orme: 1, heykel: 1, sayac: 1, dortat: 1, teras: 1 }, ERKEN = { ...BIZ, orme: 2 } /* yaldızlı levhalar 10. yüzyılda, VII. Konstantinos'un onarımında */, OSM = { ...A0, dikilitas: 1, yilan: 1, orme: 2 }, YENI = { ...OSM, yilan: 2 };
const SON = { ...S(YOK7, [5.6, 5.3, 5.0], YOK7), kapi: -99, loca: -99, spina: -99, puruz: 0.7 };
export const DURAK = [
  { yil: 203, dolgu: 0, hip: { ...S([8.6, 8.6, 8.4, 6.6, 4.6, 3.2, 1.8], [-3, -6, -4], [1.6, 2.6, 4.2, 6.4, 8.6, 8.6, 8.6]), kapi: 6.6, loca: -99, spina: 0.5, susuz: 1, puruz: 0.5, dolgu: 'yapim' }, anit: A0, hava: 'sabah' },
  { yil: 330, dolgu: 0, hip: TAM(), anit: { ...BIZ, dikilitas: 0, orme: 0 }, hava: 'yaz' },
  { yil: 390, dolgu: 0, hip: TAM(), anit: ERKEN, hava: 'yaz' },
  { yil: 500, dolgu: 0, hip: TAM(), anit: ERKEN, hava: 'yaz' },
  { yil: 532, dolgu: 0, hip: TAM({ is: 0.0 }), anit: ERKEN, hava: 'duman', yapi: { gizle: ['ayasofya', 'ayairini'], goster: { ayasofya2: { s: 'r', l: 0.5, p: {}, is: 0.85 }, ayairini1: { s: 'r', l: 0.5, p: {}, is: 0.85 }, zeuxippos: { s: 'r', l: 0.55, p: {}, is: 0.85 }, tetrastoon: { s: 'r', l: 0.6, p: {}, is: 0.7 } } } },
  { yil: 706, dolgu: 0, hip: TAM(), anit: ERKEN, hava: 'kis' },
  { yil: 1162, dolgu: 0, hip: TAM(), anit: { ...BIZ, kazan: 0 }, hava: 'yaz' },
  { yil: 1204, dolgu: 0, hip: TAM({ is: 0.1 }), anit: { ...BIZ, kazan: 0, teras: 0, dortat: 0, heykel: 0 }, hava: 'duman' },
  { yil: 1453, dolgu: 0.3, hip: { ...S([7.5, 5.4, 4.4, 5, 4.2, 6, 11], [23.0, 22.7, 22.4], [13, 6.5, 4.6, 5.4, 7, 5.2, 6.4]), kapi: 7.6, loca: 9, spina: 1.35, susuz: 1, puruz: 2.2, dolgu: 'yikinti', kot: 1.3 }, anit: OSM, hava: 'aksam' },
  { yil: 1524, dolgu: 0.42, hip: { ...S([3.4, 3, 2.6, 2.6, 2.6, 3.4, 7], [22.8, 22.4, 13.5], [8, 4.8, 3.8, 4.2, 4.8, 4, 4.4]), kapi: -99, loca: 4.4, spina: -99, puruz: 1.6, dolgu: 'yikinti', kot: 1.8 }, anit: OSM, hava: 'ikindi' },
  { yil: 1530, dolgu: 0.44, hip: { ...S([3.4, 3, 2.6, 2.6, 2.6, 3.4, 7], [22.8, 22.4, 13.5], [8, 4.8, 3.8, 4.2, 4.8, 4, 4.4]), kapi: -99, loca: 4.4, spina: -99, puruz: 1.6, dolgu: 'yikinti', kot: 1.9 }, anit: OSM, hava: 'ogle' },
  { yil: 1582, dolgu: 0.55, hip: { ...S([2.6, 2.6, 2.4, 2.4, 2.4, 3, 5], [13.2, 11.4, 9.5], [6.4, 4.2, 3.4, 3.6, 4, 3.6, 3.6]), kapi: -99, loca: 3.4, spina: -99, puruz: 1.4, dolgu: 'yikinti', kot: 2.4 }, anit: OSM, hava: 'ikindi' },
  { yil: 1612, dolgu: 0.92, hip: SON, anit: OSM, hava: 'sabah' }, { yil: 1656, dolgu: 1, hip: SON, anit: OSM, hava: 'sis' }, { yil: 1660, dolgu: 1, hip: SON, anit: OSM, hava: 'geceYangin' }, { yil: 1826, dolgu: 1, hip: SON, anit: YENI, hava: 'ogle' },
  { yil: 1863, dolgu: 1, hip: SON, anit: YENI, hava: 'sabah' }, { yil: 1901, dolgu: 1, hip: SON, anit: YENI, hava: 'kis' }, { yil: 1912, dolgu: 1, hip: SON, anit: YENI, hava: 'duman' }, { yil: 1919, dolgu: 1, hip: SON, anit: YENI, hava: 'ikindi' }, { yil: 2026, dolgu: 1, hip: SON, anit: YENI, hava: 'ogle', kiyi: 1 },
];
