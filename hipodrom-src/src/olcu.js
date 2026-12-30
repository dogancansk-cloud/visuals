// Hipodromun ölçüleri (metre). Başlangıç noktası Dikilitaş. +x doğu, +z güney (Sfendon), +y yukarı.
// Anıt aralıkları ve Sfendon yayı OpenStreetMap'ten; pist eni (≈80 m) ve tribün derinliği (≈21,5 m) Dagron'un tahmininden.
// Yarış saat yönünün tersine: batı kulvardan güneye inilir, Sfendon'da sola dönülür, doğu kulvardan kuzeye çıkılır.
export const O = {
  YAR: 40, ZC: 206, ZK: -200,              // pist yarı eni, Sfendon merkezi, carceres çizgisi
  SP: 3.6, SPK: -55, SPG: 196, SPY: 1.5,   // spina: yarı en, kuzey ucu, güney ucu, yükseklik
  YILANLI: 38, ORME: 74.6,                 // Dikilitaş'tan uzaklıklar
  BASLA: -110, BITIS: 10, RY: 20,          // başlangıç (batı), bitiş (doğu, Kathisma önü), ilerleme ölçüsünde viraj yarıçapı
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
O.LA = O.SPG - O.BASLA; O.LB = Math.PI * O.RY; O.LC = O.SPG - O.BITIS; O.UZUNLUK = O.LA + O.LB + O.LC;

/** İlerleme s ve spinadan uzaklık u için pist noktası (p) ve yön. */
export function nokta(s, u, p, yon) {
  const r = O.SP + u;
  if (s < O.LA) { p.set(-r, 0, O.BASLA + s); if (yon) yon.set(0, 0, 1); }
  else if (s < O.LA + O.LB) { const f = (s - O.LA) / O.RY; p.set(-Math.cos(f) * r, 0, O.SPG + Math.sin(f) * r); if (yon) yon.set(Math.sin(f), 0, Math.cos(f)); }
  else { p.set(r, 0, O.SPG - (s - O.LA - O.LB)); if (yon) yon.set(0, 0, -1); }
  return p;
}
/** Konumdan ilerleme (0 başlangıç çizgisi, O.UZUNLUK bitiş). */
export function ilerleme(x, z) {
  if (z <= O.SPG) return x < 0 ? z - O.BASLA : O.LA + O.LB + (O.SPG - z);
  return O.LA + Math.atan2(z - O.SPG, -x) * O.RY;
}
/** Spina yüzeyine uzaklık (eksi: içinde); n verilirse dışarı bakan yön yazılır. */
export function spinaUzak(x, z, n) {
  const zz = Math.min(Math.max(z, O.SPK), O.SPG), dx = x, dz = z - zz, u = Math.hypot(dx, dz);
  if (n) { if (u > 1e-5) n.set(dx / u, 0, dz / u); else n.set(x < 0 ? -1 : 1, 0, 0); }
  return u - O.SP;
}
/** Dış duvara (podyum) uzaklık (eksi: dışında); n verilirse içeri bakan yön yazılır. */
export function duvarUzak(x, z, n) {
  let d, nx, nz;
  if (z <= O.ZC) { d = O.YAR - Math.abs(x); nx = x > 0 ? -1 : 1; nz = 0; const dk = z - O.ZK; if (dk < d) { d = dk; nx = 0; nz = 1; } }
  else { const u = Math.hypot(x, z - O.ZC); d = O.YAR - u; nx = -x / Math.max(u, 1e-5); nz = -(z - O.ZC) / Math.max(u, 1e-5); }
  if (n) n.set(nx, 0, nz);
  return d;
}
