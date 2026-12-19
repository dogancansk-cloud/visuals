// Çırağan Sarayı — elle modellenmiş: kıyıya paralel 122 m'lik mermer gövde; ortada yüksek orta bölüm, iki uçta köşk çıkmaları,
// aralarında iki kanat. İki kat yüksek pencere sırası, pencereler arasında beyaz sütunlar, kat silmeleri, korkuluklu saçak,
// korkuluğun arkasında alçak kurşun çatılar, önde mermer rıhtım ve iki deniz kapısı.
// Yerel eksen: u = kıyı boyunca (doğu-kuzeydoğu), v = denize doğru, y = zemin kat döşemesinden yukarı. Yer ve yön eski modelden.
import { makeKit } from './kit.js?v=20261219b';
export const CIR = { ox: 3050.0, oz: -2206.3, ux: 0.9171, uz: -0.3987, y0: 2.6 };
export function buildCiragan(THREE) {
  const T = makeKit(CIR), { K, quad, box, hip, wq, band, winWall, faces } = T;
  const C = { MARBLE: K(250, 243, 226, 1.24), WING: K(246, 236, 212, 1.22), TRIM: K(255, 252, 244, 1.27), PLINTH: K(214, 206, 190), GLASS: K(56, 70, 92), DOOR: K(92, 66, 48), LEAD: K(124, 144, 176), QUAY: K(234, 226, 208, 1.1), STONE: K(196, 188, 172), IRON: K(60, 72, 70) };
  const BASE = -5;
  // korkuluk: dış yüz + iç yüz + üst
  const parapet = (u0, u1, v0, v1, y0, y1, k) => {
    for (const f of faces(u0, u1, v0, v1)) { wq(f, 0, f.L, y0, y1, 0, k); wq({ o: f.o, d: f.d, n: [-f.n[0], -f.n[1]] }, 0.5, f.L - 0.5, y0, y1, 0.5, k);
      quad(T.FP(f, 0, y1, 0), T.FP(f, f.L, y1, 0), T.FP(f, f.L - 0.5, y1, -0.5), T.FP(f, 0.5, y1, -0.5), k, [0, 1, 0]); }
  };
  // gövde bloğu: uzun yüzlerde (deniz ve kara) pencere sıraları + sütunlar; yan yüzler sade
  const block = (u0, u1, v0, v1, H, rows, sp, ww, kw, sides) => {
    const F = faces(u0, u1, v0, v1);
    for (const f of [F[0], F[1]]) {
      wq(f, 0, f.L, BASE, 1.2, 0, C.PLINTH); winWall(f, 0, f.L, 1.2, H, rows, sp, ww, kw, C.GLASS);
      const n = Math.max(1, Math.round(f.L / sp)), bw = f.L / n;
      for (let i = 0; i <= n; i++) { const s = Math.min(f.L - 0.34, Math.max(0, i * bw - 0.17)); band(f, s, s + 0.34, 1.2, H - 0.6, 0.32, C.TRIM); }
      band(f, 0, f.L, 1.2, 1.6, 0.25, C.TRIM); band(f, 0, f.L, 8.5, 9.0, 0.3, C.TRIM); band(f, 0, f.L, H - 0.6, H + 0.15, 0.6, C.TRIM);
    }
    if (sides) for (const f of [F[2], F[3]]) { wq(f, 0, f.L, BASE, 1.2, 0, C.PLINTH); winWall(f, 2.5, f.L - 2.5, 1.2, H, rows, sp, ww, kw, C.GLASS); wq(f, 0, 2.5, 1.2, H, 0, kw); wq(f, f.L - 2.5, f.L, 1.2, H, 0, kw); band(f, 0, f.L, 8.5, 9.0, 0.3, C.TRIM); band(f, 0, f.L, H - 0.6, H + 0.15, 0.6, C.TRIM); }
    parapet(u0, u1, v0, v1, H + 0.15, H + 1.25, C.TRIM);
    hip(u0 + 0.5, u1 - 0.5, v0 + 0.5, v1 - 0.5, H + 0.35, 1.5, C.LEAD);
  };
  const R2 = [[2.2, 7.6], [10.0, 15.8]], R3 = [[2.2, 7.6], [10.0, 15.8], [18.6, 22.4]];
  const HW = 18.4, HP = 24.6, HC = 25.2;
  block(-43, -17.5, -19, 15, HW, R2, 3.64, 1.75, C.WING, false); block(17.5, 43, -19, 15, HW, R2, 3.64, 1.75, C.WING, false);       // kanatlar
  block(-61, -43, -20.8, 16.8, HP, R3, 3.6, 1.75, C.MARBLE, true); block(43, 61, -20.8, 16.8, HP, R3, 3.6, 1.75, C.MARBLE, true);    // uç köşkler
  block(-17.5, 17.5, -21.5, 17.5, HC, [[1.8, 8.0], [10.0, 16.6], [18.8, 22.8]], 5.0, 2.7, C.MARBLE, true);                          // orta bölüm
  // orta bölümün tacı ve deniz tarafındaki kapı
  box(-9, 9, HC + 1.25, HC + 3.4, -14, 12, C.MARBLE, 'b'); hip(-9.6, 9.6, -14.6, 12.6, HC + 3.4, 1.8, C.LEAD);
  { const f = faces(-17.5, 17.5, -21.5, 17.5)[0]; band(f, 14.6, 20.4, 0.2, 8.0, 0.5, C.TRIM); wq(f, 15.4, 19.6, 0.2, 7.2, 0.56, C.DOOR); }
  // rıhtım: mermer teras, deniz kenarında babalar ve iki deniz kapısı
  box(-66, 66, BASE, -1.1, 15, 33.5, C.QUAY, 'bn');
  box(-66, 66, BASE, -1.1, -26, 15, C.STONE, 'bs');                                                   // gövdenin altı ve kara tarafı kaidesi
  for (let u = -64; u <= 64.01; u += 6.4) {
    const gate = Math.abs(Math.abs(u) - 19.2) < 0.1, h = gate ? 3.6 : 1.5, r = gate ? 0.75 : 0.36;
    box(u - r, u + r, -1.1, -1.1 + h, 32.6 - r, 32.6 + r, C.TRIM, 'b'); if (gate) box(u - 1.0, u + 1.0, -1.1 + h, -1.1 + h + 0.45, 31.6, 33.6, C.TRIM, '');
  }
  for (const sg of [1, -1]) { const f = { o: [-64, 32.6], d: [1, 0], n: [0, sg] }; wq(f, 0, 128, -0.75, 0.15, sg * 0.05, C.IRON); }
  return T.geometry(THREE);
}
