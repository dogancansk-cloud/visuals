// Sirkeci Garı (1890) — elle modellenmiş: doğu-batı uzanan 96 m'lik gar binası; ortada yüksek giriş bölümü (büyük kemerli kapı,
// üstünde gül pencere, iki yanında saat kuleleri, dik arduvaz çatı), iki yanda alçak kanatlar, uçlarda köşk çıkmaları.
// Pembe tuğla + beyaz taş şeritler. Yerel eksen: u = doğu, v = güney (peronlar); anıtsal cephe kuzeye (-v) bakar. Taban alanı veriden.
import { makeKit } from './kit.js?v=20261223d';
export const SIRK = { ox: -183, oz: 915, ux: 1, uz: 0, y0: 6.0 };
export function buildSirkeci(THREE) {
  const T = makeKit(SIRK), { K, box, hip, frustum, wq, band, winWall, faces } = T;
  const C = { BRICK: K(238, 166, 146, 1.12), BRICK2: K(232, 156, 136, 1.1), WHITE: K(252, 246, 234, 1.22), PLINTH: K(206, 196, 180), GLASS: K(54, 66, 86), DOOR: K(90, 62, 44), SLATE: K(98, 112, 136), GOLD: K(214, 176, 84), CLOCK: K(250, 250, 244, 1.2) };
  const BASE = -3, stripes = (f, s0, s1, ys) => { for (const y of ys) band(f, s0, s1, y, y + 0.32, 0.12, C.WHITE); };
  // kanatlar: yüksek pencereler, beyaz şeritler, arduvaz kırma çatı
  for (const [u0, u1] of [[-38, -11], [11, 38]]) {
    const F = faces(u0, u1, -9.5, 9.5);
    for (const f of [F[0], F[1]]) { wq(f, 0, f.L, BASE, 0.9, 0, C.PLINTH); winWall(f, 0, f.L, 0.9, 9.4, [[1.7, 6.3], [7.3, 8.5]], 4.5, 2.1, C.BRICK, C.GLASS); stripes(f, 0, f.L, [0.9, 6.6, 8.9]); }
    hip(u0 - 0.4, u1 + 0.4, -10.1, 10.1, 9.4, 2.8, C.SLATE);
  }
  // uç köşkler
  for (const [u0, u1] of [[-48, -38], [38, 48]]) {
    for (const f of faces(u0, u1, -11, 11)) { wq(f, 0, f.L, BASE, 0.9, 0, C.PLINTH); winWall(f, 0.8, f.L - 0.8, 0.9, 12, [[1.7, 6.6], [7.8, 10.6]], 4.2, 2.0, C.BRICK, C.GLASS); wq(f, 0, 0.8, 0.9, 12, 0, C.WHITE); wq(f, f.L - 0.8, f.L, 0.9, 12, 0, C.WHITE); stripes(f, 0, f.L, [0.9, 7.0, 11.5]); }
    hip(u0 - 0.5, u1 + 0.5, -11.5, 11.5, 12, 3.4, C.SLATE);
  }
  // orta bölüm
  { const HC = 15.5, F = faces(-11, 11, -12.5, 10.5), N = F[1];
    for (const f of [F[0], F[2], F[3]]) { wq(f, 0, f.L, BASE, 0.9, 0, C.PLINTH); winWall(f, 1, f.L - 1, 0.9, HC, [[1.7, 7.0], [9.0, 13.4]], 4.6, 2.2, C.BRICK2, C.GLASS); wq(f, 0, 1, 0.9, HC, 0, C.WHITE); wq(f, f.L - 1, f.L, 0.9, HC, 0, C.WHITE); stripes(f, 0, f.L, [0.9, 7.8, 14.9]); }
    // kuzey cephe: büyük kemerli kapı, üstünde gül pencere (aynı düzlemde şeritler halinde)
    wq(N, 0, 22, BASE, 0.9, 0, C.PLINTH);
    wq(N, 0, 7.2, 0.9, HC, 0, C.BRICK2); wq(N, 14.8, 22, 0.9, HC, 0, C.BRICK2);
    wq(N, 7.2, 14.8, 0.9, 9.4, 0, C.GLASS); wq(N, 7.2, 14.8, 9.4, 10.4, 0, C.WHITE); wq(N, 7.2, 9.3, 10.4, 13.8, 0, C.BRICK2); wq(N, 12.7, 14.8, 10.4, 13.8, 0, C.BRICK2); wq(N, 9.3, 12.7, 10.4, 13.8, 0, C.GLASS); wq(N, 7.2, 14.8, 13.8, HC, 0, C.BRICK2);
    band(N, 6.4, 7.2, 0.9, 10.4, 0.35, C.WHITE); band(N, 14.8, 15.6, 0.9, 10.4, 0.35, C.WHITE); band(N, 6.4, 15.6, 10.4, 11.0, 0.35, C.WHITE); wq(N, 9.6, 12.4, 0.9, 5.4, 0.2, C.DOOR);
    for (const [a, b] of [[0, 6.4], [15.6, 22]]) stripes(N, a, b, [0.9, 3.4, 5.9, 8.4, 10.9, 13.4]);
    stripes(N, 0, 22, [14.9]);
    hip(-11.6, 11.6, -13.1, 11.1, HC, 5.6, C.SLATE);
    // saat kuleleri
    for (const su of [-1, 1]) {
      const uc = su * 12.4, vc = -13.4, r = 1.9, HT = 21.5;
      for (const f of faces(uc - r, uc + r, vc - r, vc + r)) { wq(f, 0, 2 * r, BASE, 0.9, 0, C.PLINTH); wq(f, 0, 2 * r, 0.9, HT, 0, C.BRICK); stripes(f, 0, 2 * r, [0.9, 3.4, 5.9, 8.4, 10.9, 13.4, 15.9]); band(f, 0, 2 * r, HT - 0.5, HT + 0.2, 0.4, C.WHITE);
        wq(f, 0.6, 2 * r - 0.6, 17.2, 19.8, 0.14, C.CLOCK); wq(f, 1.3, 2 * r - 1.3, 17.9, 19.1, 0.2, C.GLASS); }
      frustum(uc, vc, r + 0.4, HT + 0.2, r - 0.7, HT + 2.4, C.SLATE); frustum(uc, vc, r - 0.7, HT + 2.4, 0, HT + 5.6, C.SLATE);
      box(uc - 0.1, uc + 0.1, HT + 5.4, HT + 7.2, vc - 0.1, vc + 0.1, C.GOLD);
    }
  }
  return T.geometry(THREE);
}
