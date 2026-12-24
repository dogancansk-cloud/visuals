// Ortak renkler ve kotlar (metre, deniz seviyesinden). Kotlar Doğancan'ın fotoğraflarından çözüldü (kamera yeri + bilinen taban çizgisi).
import { MZ, BASK } from './kit.js?v=20261224b';
import { HN } from './hucre.js?v=20261224b';
export const Z0 = 1.62, KAT1 = 4.8, KAT2 = 12.0, SACAK = 19.1;      // bahçe zemini, 1. kat döşemesi, 2. kat döşemesi, saçak üstü
const F = (ad, r = 212, g = 199, b = 175) => [MZ.F + HN[ad], r, g, b];      // fotoğraf dokulu yüzey: renk, dokunun ortalamasıyla çarpılır
export const R = {
  TAS: [MZ.TAS, 212, 199, 175], TAS2: [MZ.TAS, 221, 210, 188], TASK: [MZ.TAS, 194, 180, 154], BOSAJ: [MZ.BOSAJ, 206, 193, 168], SOKLE: [MZ.BOSAJ, 196, 185, 163], DENTIL: [MZ.DENTIL, 212, 201, 179], BABA: [MZ.BABA, 214, 205, 187],
  YIV: [MZ.YIV, 212, 197, 167], YIVB: [MZ.YIV, 220, 217, 208], DAMAR: [MZ.DAMAR, 212, 209, 201], MERMER: [MZ.MERMER, 208, 205, 196], MERMERG: [MZ.MERMER, 188, 187, 181], BMERMER: [MZ.MERMER, 210, 208, 201], BMTAS: [MZ.TAS, 216, 213, 204], BMBOS: [MZ.BOSAJ, 211, 208, 199],
  ALTINTAS: [MZ.TAS, 214, 188, 140], ALTINBOS: [MZ.BOSAJ, 206, 178, 138], GRI: [MZ.TAS, 168, 164, 154], GRIDUZ: [MZ.SIVA, 190, 187, 178],
  PEMBE: [MZ.SIVA, 200, 154, 137], PEMBE2: [MZ.SIVA, 188, 140, 122], DUVARP: [MZ.SIVA, 196, 156, 140], BEYAZ: [MZ.SIVA, 220, 214, 200], SARI: [MZ.SIVA, 232, 210, 166], KREM: [MZ.SIVA, 236, 226, 200], AHSAPB: [MZ.AHSAP, 218, 215, 206], AHSAPS: [MZ.AHSAP, 232, 206, 158], AHSAPP: [MZ.AHSAP, 222, 180, 164],
  PENC: [MZ.PENC, 102, 64, 40], PENCB: [MZ.PENC, 212, 208, 196], PENCK: [MZ.PENC, 84, 60, 46], PENCM: [MZ.PENC, 88, 44, 32], YELP: [MZ.YELPAZE, 102, 64, 40], YELPM: [MZ.YELPAZE, 88, 44, 32], YELPB: [MZ.YELPAZE, 226, 222, 210], YELPK: [MZ.YELPAZE, 84, 60, 46], KAFESB: [MZ.KAFESB, 214, 211, 201], YILDIZ: [MZ.YILDIZ, 218, 210, 193],
  VAZOK: [MZ.TAS, 158, 150, 134], KURSUN: [MZ.KURSUN, 146, 150, 154], KURSUN2: [MZ.KURSUN, 124, 132, 142], KURSUNA: [MZ.KURSUN, 190, 196, 200], KIREMIT: [MZ.KIREMIT, 158, 92, 66], CINKO: [MZ.KURSUN, 108, 122, 118],
  KAPIB: [MZ.AHSAP, 240, 238, 232], KAPI: [MZ.AHSAP, 96, 58, 40], KARA: [MZ.DUZ, 26, 24, 24], KARANLIK: [MZ.DUZ, 44, 40, 36], TUNC: [MZ.DEMIR, 34, 34, 36], DEMIRB: [MZ.DUZ, 208, 208, 202], DEMIR: [MZ.DEMIR, 58, 62, 62], ALTIN: [MZ.ALTIN, 238, 190, 84], YESILT: [MZ.DUZ, 44, 92, 62],
  CIM: [MZ.CIM, 88, 112, 52], CIMK: [MZ.CIM, 78, 100, 50], CAKIL: [MZ.CAKIL, 206, 194, 172], CAKILG: [MZ.CAKIL, 172, 168, 158], YOL: [MZ.ASFALT, 196, 178, 152], ASFALT: [MZ.ASFALT, 92, 92, 94], KALDIRIM: [MZ.KALDIRIM, 196, 192, 182], ARNAVUT: [MZ.ARNAVUT, 176, 173, 165], MZEMIN: [MZ.MERMER, 222, 220, 212], CIT: [MZ.CIT, 60, 82, 38], CICEKK: [MZ.CICEK, 70, 96, 46], TOPRAK: [MZ.TOPRAK, 112, 84, 62], SU: [MZ.SU, 26, 62, 50], RIHTIM: [MZ.KALDIRIM, 188, 186, 178], RIHTIMK: [MZ.KESME, 134, 130, 122],
  GIRLANT: F('girlant'), SERIT: F('serit'), AKANTUS: F('akantus'), PANO: F('pano'), ALINLIK: F('alinlik'), PALMET: F('palmet', 208, 191, 162), KEMERLI: F('kemerli', 210, 194, 165), USTALIN: F('ustalin', 210, 194, 165), KONSOLLU: F('konsollu', 208, 192, 163), PAYE: F('paye', 210, 196, 168), KOSK: F('kosk', 210, 194, 165), KOMP: F('kompozit', 212, 198, 170), KOR: F('korint', 214, 203, 181), IYON: F('iyon', 214, 203, 181),
  f: F,
};
Object.assign(BASK, { korint: R.KOR, iyon: R.IYON, kompozit: R.KOMP, korintB: F('korint', 236, 234, 228), kompozitB: F('kompozit', 236, 234, 228) });
