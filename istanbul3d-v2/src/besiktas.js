// Beşiktaş İskelesi — elle modellenmiş: rıhtımın üstünde, kıyıya dik uzanan iki katlı tarihî iskele binası (sivri kemerli açıklıklar,
// çini kuşağı, geniş saçaklı kiremit kırma çatı), deniz ucunda biniş sundurması; yanında alçak rıhtım + motor iskelesi sundurması.
// Eski pişirilmiş modelde iskele 27 m'lik düz bir kutunun içinde kalıyordu (kutular çıkarıldı: tools/notes2_patch.py).
// Yerel eksen: u = denize doğru (güney), v = batı, y = rıhtım üstünden yukarı. Yer ve yön eski rıhtımın taban alanından.
import { makeKit } from './kit.js?v=20261223d';
export const ISK = { ox: 2382.2, oz: -1939.2, ux: 0.2079, uz: 0.9781, y0: 2.3 };
export function buildIskele(THREE) {
  const T = makeKit(ISK), { K, box, hip, wq, band, winWall, faces } = T;
  const C = { WALL: K(244, 236, 216, 1.15), TRIM: K(254, 250, 240, 1.2), GLASS: K(50, 64, 86), TILE: K(196, 88, 56), EAVE: K(112, 82, 58), CINI: K(38, 150, 170), QUAY: K(196, 186, 164), WHITE: K(246, 246, 242, 1.1), POST: K(90, 96, 106) };
  const U0 = -17, U1 = 15, VW = 8, H = 9.2, F = faces(U0, U1, -VW, VW);
  // yan yüzler: altta sivri kemerli büyük açıklıklar, üstte pencere sırası
  for (const f of [F[0], F[1]]) { winWall(f, 0.8, f.L - 0.8, 0, H, [[0.5, 4.3], [5.9, 8.0]], 3.8, 2.2, C.WALL, C.GLASS); wq(f, 0, 0.8, 0, H, 0, C.TRIM); wq(f, f.L - 0.8, f.L, 0, H, 0, C.TRIM); band(f, 0, f.L, 4.8, 5.3, 0.12, C.CINI); }
  // kara ve deniz yüzleri: ortada yüksek kapı, iki yanda kemerli açıklık
  for (const f of [F[3], F[2]]) {
    const col = (s0, s1, parts) => { let y = 0; for (const [y1, k] of parts) { wq(f, s0, s1, y, y1, 0, k); y = y1; } };
    col(0, 1.6, [[H, C.TRIM]]); col(1.6, 4.6, [[0.5, C.WALL], [4.3, C.GLASS], [5.9, C.WALL], [8.0, C.GLASS], [H, C.WALL]]); col(4.6, 6.2, [[H, C.WALL]]);
    col(6.2, 9.8, [[5.4, C.GLASS], [6.2, C.WALL], [8.2, C.GLASS], [H, C.WALL]]);
    col(9.8, 11.4, [[H, C.WALL]]); col(11.4, 14.4, [[0.5, C.WALL], [4.3, C.GLASS], [5.9, C.WALL], [8.0, C.GLASS], [H, C.WALL]]); col(14.4, 16, [[H, C.TRIM]]);
    band(f, 0, 6.2, 4.8, 5.3, 0.12, C.CINI); band(f, 9.8, 16, 4.8, 5.3, 0.12, C.CINI);
  }
  box(U0 - 1.4, U1 + 1.4, H, H + 0.35, -VW - 1.4, VW + 1.4, C.EAVE, ''); hip(U0 - 1.4, U1 + 1.4, -VW - 1.4, VW + 1.4, H + 0.35, 3.4, C.TILE);
  // deniz ucunda biniş sundurması
  box(U1, U1 + 9, 4.4, 4.7, -VW - 1, VW + 1, C.WHITE, ''); for (const v of [-VW, 0, VW]) box(U1 + 8.3, U1 + 8.6, 0, 4.4, v - 0.15, v + 0.15, C.POST, 'bt');
  // yandaki alçak rıhtım + motor iskelesi sundurması (yerel: u 16..34, v -64..-10 dolayı)
  const q = (wx, wz) => { const dx = wx - ISK.ox, dz = wz - ISK.oz; return [dx * ISK.ux + dz * ISK.uz, -dx * ISK.uz + dz * ISK.ux]; };
  const [cu, cv] = q(2417.6, -1964.2);
  box(cu - 9, cu + 9, -6, -0.7, cv - 26, cv + 26, C.QUAY, 'b'); box(cu - 4, cu + 4, 2.4, 2.7, cv - 16, cv + 16, C.WHITE, '');
  for (const dv of [-15, -5, 5, 15]) for (const du of [-3.4, 3.4]) box(cu + du - 0.15, cu + du + 0.15, -0.7, 2.4, cv + dv - 0.15, cv + dv + 0.15, C.POST, 'bt');
  box(cu - 2.5, cu + 2.5, -0.7, 2.0, cv - 3, cv + 3, C.WALL, 'b');
  return T.geometry(THREE);
}
