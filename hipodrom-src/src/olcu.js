// Hipodromun ölçüleri (metre). Başlangıç noktası Dikilitaş. +x doğu, +z güney (Sfendon), +y yukarı.
// Anıt aralıkları ve Sfendon yayı OpenStreetMap'ten; pist eni (≈80 m) ve tribün derinliği (≈21,5 m) Dagron'un tahmininden.
// Yarış saat yönünün tersine: carceres'ten çıkılır, batı kulvardan güneye inilir, Sfendon'da sola dönülür, doğu kulvardan kuzeye çıkılır, kuzey metasında yine sola.
export const O = {
  YAR: 40, ZC: 206, ZK: -200,              // pist yarı eni, Sfendon merkezi, carceres çizgisi
  SP: 3.6, SPK: -55, SPG: 196, SPY: 1.5,   // spina: yarı en, kuzey ucu, güney ucu, yükseklik
  YILANLI: 38, ORME: 74.6,                 // Dikilitaş'tan uzaklıklar
  BITIS: 10, RY: 20,                       // bitiş (doğu, Kathisma önü), ilerleme ölçüsünde viraj yarıçapı
  POD: 3.2, YURU: 1.4, SIRA: 25, BAS: 0.64, YUK: 0.42, GAL: 3.6, SUT: 5.2,   // podyum, yürüme yolu, oturma sıraları, galeri, sütun
  NDUZ: 34, NYAY: 13,                      // düzlükte ve yayda modül sayısı
  KATM: 62,                                // Kathisma'nın oturduğu iki modülden ilki (doğu tribün)
};
O.TEPE = O.POD + O.SIRA * O.YUK;           // oturma yerinin üstü (galeri zemini)
O.DER = O.YURU + O.SIRA * O.BAS;           // oturma yerinin derinliği
O.MOD = (O.ZC - O.ZK) / O.NDUZ;
O.NM = 2 * O.NDUZ + O.NYAY;                // toplam modül
O.KATG = O.MOD;                            // Kathisma yarı genişliği
O.KATZ = O.ZC - (O.KATM - O.NDUZ - O.NYAY + 1) * O.MOD;   // Kathisma merkezi
O.BITIS = O.KATZ;                          // bitiş çizgisi imparator locasının önünde
// Tur ölçüsü: bitiş çizgisinden (doğu kulvar, Kathisma önü) başlar, yarış yönünde artar.
// Doğu düzlüğü (kuzeye) → kuzey metası çevresinde dönüş → batı düzlüğü (güneye) → Sfendon dönüşü → doğu düzlüğü.
O.LE1 = O.BITIS - O.SPK; O.LN = Math.PI * O.RY; O.LW = O.SPG - O.SPK; O.LS = Math.PI * O.RY; O.LE2 = O.SPG - O.BITIS;
O.SN = O.LE1; O.SW = O.SN + O.LN; O.SS = O.SW + O.LW; O.SE = O.SS + O.LS; O.TUR = O.SE + O.LE2;
O.TURLAR = 7;                              // yarış yedi tur
O.KAPI = [-37, -31, -25, -19, -13, -7, 7, 13, 19, 25, 31, 37]; O.KAPIEN = 1.9; O.KAPIDER = 9.4;   // carceres: çıkış gözlerinin ortası, yarı eni, derinliği
export const turFark = (s, m) => ((s - m + O.TUR * 1.5) % O.TUR) - O.TUR / 2;      // s'nin m'ye göre işaretli uzaklığı (tur boyunca sarılır)

/** İlerleme s (0..TUR) ve spinadan uzaklık u için pist noktası (p) ve yön. */
export function nokta(s, u, p, yon) {
  const r = O.SP + u; s = ((s % O.TUR) + O.TUR) % O.TUR;
  if (s < O.SN) { p.set(r, 0, O.BITIS - s); if (yon) yon.set(0, 0, -1); }
  else if (s < O.SW) { const f = (s - O.SN) / O.RY; p.set(Math.cos(f) * r, 0, O.SPK - Math.sin(f) * r); if (yon) yon.set(-Math.sin(f), 0, -Math.cos(f)); }
  else if (s < O.SS) { p.set(-r, 0, O.SPK + (s - O.SW)); if (yon) yon.set(0, 0, 1); }
  else if (s < O.SE) { const f = (s - O.SS) / O.RY; p.set(-Math.cos(f) * r, 0, O.SPG + Math.sin(f) * r); if (yon) yon.set(Math.sin(f), 0, Math.cos(f)); }
  else { p.set(r, 0, O.SPG - (s - O.SE)); if (yon) yon.set(0, 0, -1); }
  return p;
}
/** Konumdan tur içi ilerleme (0 bitiş çizgisi … TUR). */
export function ilerleme(x, z) {
  if (z < O.SPK) return O.SN + Math.atan2(O.SPK - z, x) * O.RY;
  if (z > O.SPG) return O.SS + Math.atan2(z - O.SPG, -x) * O.RY;
  if (x < 0) return O.SW + (z - O.SPK);
  return z <= O.BITIS ? O.BITIS - z : O.TUR - (z - O.BITIS);
}
/** Spina yüzeyine uzaklık (eksi: içinde); n verilirse dışarı bakan yön yazılır. */
export function spinaUzak(x, z, n) {
  const zz = Math.min(Math.max(z, O.SPK), O.SPG), dx = x, dz = z - zz, u = Math.hypot(dx, dz);
  if (n) { if (u > 1e-5) n.set(dx / u, 0, dz / u); else n.set(x < 0 ? -1 : 1, 0, 0); }
  return u - O.SP;
}
/** Hangi çıkış gözünün önünde/içinde: gözün ortası (x) ya da null. */
export function kapiBul(x, pay = 0) { for (const c of O.KAPI) if (Math.abs(x - c) < O.KAPIEN + pay) return c; return null; }
/** Dış duvara (podyum, carceres) uzaklık (eksi: dışında); n verilirse içeri bakan yön yazılır. Çıkış gözlerinin içi boştur. */
export function duvarUzak(x, z, n) {
  let d, nx, nz;
  if (z <= O.ZC) {
    d = O.YAR - Math.abs(x); nx = x > 0 ? -1 : 1; nz = 0;
    const dk = z - O.ZK, c = dk < d ? kapiBul(x) : null;
    if (c !== null && dk > -O.KAPIDER) { if (dk < 0) { d = O.KAPIEN - Math.abs(x - c); nx = x > c ? -1 : 1; } }      // gözün içinde yalnız yan duvarlar
    else if (dk < d) { d = dk; nx = 0; nz = 1; }
  } else { const u = Math.hypot(x, z - O.ZC); d = O.YAR - u; nx = -x / Math.max(u, 1e-5); nz = -(z - O.ZC) / Math.max(u, 1e-5); }
  if (n) n.set(nx, 0, nz);
  return d;
}
