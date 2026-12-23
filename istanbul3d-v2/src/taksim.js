// Atatürk Kültür Merkezi (Taksim Meydanı'nın doğusu) — elle modellenmiş: meydana bakan cam ön blok ve camın ardındaki kırmızı küre,
// arkada yüksek sahne bloğu ve alçak arka blok. Taban alanı veriden (üç kademe). Yerel eksen: u = meydandan içeri (doğu), v = güney.
// Veri düzeltmesi: tools/notes2_patch.py (düz kutu çıkarıldı; The Marmara oteli kaide + kule olarak ikiye ayrıldı)
import { makeKit } from './kit.js?v=20261223c';
export const AKM = { ox: 719.95, oz: -1461.7, ux: 0.9657, uz: 0.2595, y0: 78.0 };
export function buildAKM(THREE) {
  const T = makeKit(AKM), { K, tri, quad, box, wq, winWall, faces } = T;
  const C = { FRAME: K(238, 238, 234, 1.1), PANEL: K(214, 214, 210), GLASS: K(44, 58, 84), FIN: K(170, 176, 186), RED: K(206, 44, 34), RED2: K(160, 28, 24), ROOF: K(110, 114, 122), DARK: K(84, 88, 96) };
  const SK = -4, HF = 30, HH = 38, HR = 24, W2 = 27.75;
  // ön blok: meydan yüzü cam + dikey kayıtlar, çevresinde açık renk çerçeve
  const f = { o: [0, W2], d: [0, -1], n: [-1, 0], L: 2 * W2 };
  wq(f, 0, f.L, SK, 3.2, 0, C.DARK); wq(f, 0, 1.6, 3.2, HF, 0, C.FRAME); wq(f, f.L - 1.6, f.L, 3.2, HF, 0, C.FRAME); wq(f, 1.6, f.L - 1.6, HF - 1.8, HF, 0, C.FRAME);
  winWall(f, 1.6, f.L - 1.6, 3.2, HF - 1.8, [[3.2, HF - 1.8]], 2.4, 2.05, C.FIN, C.GLASS);
  // kırmızı küre: camın önünde iki halkalı daire
  const cy = 15.4, R = 10.2, N = 24, U = -0.3, disc = (r, k, u) => { for (let i = 0; i < N; i++) { const a = (2 * Math.PI * i) / N, b = (2 * Math.PI * (i + 1)) / N; tri([u, cy, 0], [u, cy + r * Math.sin(a), r * Math.cos(a)], [u, cy + r * Math.sin(b), r * Math.cos(b)], k, [-1, 0, 0]); } };
  disc(R, C.RED2, U); disc(R * 0.78, C.RED, U - 0.25);
  // ön bloğun yan yüzleri ve çatısı
  const F = faces(0, 49, -W2, W2);
  for (const g of [F[0], F[1]]) { wq(g, 0, g.L, SK, 3.2, 0, C.DARK); winWall(g, 0, g.L, 3.2, HF, [[6, 12], [15, 21], [24, 27.6]], 4.1, 2.6, C.PANEL, C.GLASS); }
  quad([0, HF, -W2], [49, HF, -W2], [49, HF, W2], [0, HF, W2], C.FRAME, [0, 1, 0]); box(1.5, 47.5, HF, HF + 0.5, -W2 + 1.5, W2 - 1.5, C.ROOF, 'b');
  // sahne bloğu + arka blok
  box(49, 94.5, SK, HH, -37.9, 37.7, C.PANEL, 'b'); box(50.5, 93, HH, HH + 0.5, -36.4, 36.2, C.ROOF, 'b'); box(60, 84, HH + 0.5, HH + 5, -22, 22, C.PANEL, 'b');
  box(94.5, 113, SK, HR, -20, 22, C.PANEL, 'b'); box(95.5, 112, HR, HR + 0.4, -19, 21, C.ROOF, 'b');
  return T.geometry(THREE);
}
