// Ana sayfanın arkasındaki sahne: oyuncunun seçtiği atlar ve renkle, ağır çekimde koşan bir yarış. Kamera ekibin sol arkasında; ekip ekranın sağ yarısında kalır (sol yarıda liste var).
// k: kameranın, b: bakılan noktanın yeri — boyunduruğa göre [ileri, sol, yükseklik]
// en: bu en/boy oranının altındaki ekranlarda (tablet, dar pencere) kamera sağa döner ki sürücü kadrajın dışında kalmasın
export const AFIS_KAM = { k: [-6.4, 2.6, 2.5], b: [6, 1.5, 1.45], fov: 50, en: 1.78 }, AFIS_TEL = { k: [-6.4, 2.6, 2.5], b: [6, 1.9, 1.30], fov: 42, en: 2.1 }, YAVAS = 0.42;
// Dörtlü başına sahneler: [tohum, başlangıç sn, bitiş sn]. tools/afis.mjs ile seçildi: ekip güneşli batı düzlüğünde koşar, çevresinde rakip vardır, kaza olmaz, kameranın içinden kimse geçmez.
export const AFIS = [
  [[41, 12.7, 26.8], [276, 12.4, 26.2], [123, 12.6, 26.5], [74, 12.6, 26.3]],
  [[123, 12.5, 26.7], [286, 12.4, 26.6], [267, 12.4, 26.6], [291, 12.1, 26.3]],
  [[132, 12.7, 26.7], [231, 12.7, 28], [41, 12.9, 27.1], [37, 12.7, 26.6]],
  [[286, 12.8, 26.7], [41, 12.9, 27.2], [139, 12.9, 26.7], [225, 12.8, 26.9]],
  [[141, 12.3, 25.9], [21, 12.3, 25.8], [267, 12.4, 26.2], [55, 12.4, 26.6]],
  [[41, 12.7, 26.9], [4, 12.5, 26.7], [37, 12.6, 26.7], [13, 12.7, 26.7]],
];
/** Tanıtım yarışı: oyuncunun arabasını da oyun sürer, pistin ortasına yakın bir şerit tutar. Yaris: sınıf (yaris.js) */
export const afisYaris = (Yaris, tohum, takim, dortlu) => { const y = new Yaris({ oto: true, geri: 0.05, tohum, takim, dortlu, tur: 7 }); Object.assign(y.S[0].o, { duz: 12, giris: 14, tempo: 0.985 / y.B[0].k.hiz }); return y; };      // tempo: hızlı atlar da öne kaçmasın, çevresinde rakip kalsın
