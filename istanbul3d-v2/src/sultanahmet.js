// Sultanahmet – Topkapı çevresinde elle modellenen yapılar (19 Aralık notları):
//   Bab-ı Hümayun (eski modelde açıklığı olmayan dolu bir kütleydi), Ayasofya'nın kuzeydoğusunda Hünkâr Kasrı ve sokak kapısı,
//   Soğukçeşme Kapısı (surda üstü açık kalan boşluk), Aya İrini (eski: iki kubbeli düz kutu),
//   İstanbul Arkeoloji Müzeleri: ana bina (iki alınlıklı sütunlu giriş), Çinili Köşk, Eski Şark Eserleri Müzesi.
// Yer, yön ve taban ölçüleri veriden (eski model + bina taban alanları); cephe düzenleri sadeleştirilmiş. Veri düzeltmesi: tools/notes3_patch.py
import { makeKit, mergeKits } from './kit.js?v=20261220a';
export const SULT = { ox: 170, oz: 1600 }, MUZE = { ox: 180, oz: 1310 };

// ---------- Bab-ı Hümayun: u = sur boyunca, +v = dış yüz (çeşme tarafı) ----------
function babiHumayun() {
  const T = makeKit({ ox: 208.9, oz: 1647.89, ux: 0.7284, uz: 0.6852, y0: 40.0 }), { K, quad, box, wq, archFill, archPane, faces } = T;
  const C = { MARBLE: K(246, 242, 232, 1.15), FRAME: K(204, 198, 184), STONE: K(226, 212, 182), BRICK: K(176, 62, 34), DARK: K(150, 138, 118), NICHE: K(116, 106, 92), GREEN: K(30, 70, 58), GOLD: K(228, 182, 60, 1.1), WALK: K(196, 184, 160) };
  const SK = -5, H = 14.5, HU = 11, HV = 8.8, PW = 2.7, SP = 5.6, HF = 12.5, FV = 8.4, UF = 21.9;      // eski kütlenin taban alanı: 43,8 x 17,6 m
  const rows = [[4, C.STONE], [4.6, C.BRICK], [8.6, C.STONE], [9.2, C.BRICK], [HF, C.STONE]];
  for (const s of [-1, 1]) {                       // iki yanda sur parçası: taş + tuğla hatıl, dendan
    const u0 = s < 0 ? -UF : HU, u1 = s < 0 ? -HU : UF;
    for (const f of [{ o: [u0, FV], d: [1, 0], n: [0, 1] }, { o: [u1, -FV], d: [-1, 0], n: [0, -1] }]) { let y = SK; for (const [y1, k] of rows) { wq(f, 0, u1 - u0, y, y1, 0, k); y = y1; } }
    quad([u0, HF, -FV], [u1, HF, -FV], [u1, HF, FV], [u0, HF, FV], C.WALK, [0, 1, 0]);
    for (let u = u0 + 0.9; u + 1.3 <= u1; u += 2.6) { box(u, u + 1.3, HF, HF + 1.4, FV - 0.8, FV, C.STONE, 'b'); box(u, u + 1.3, HF, HF + 1.4, -FV, -FV + 0.8, C.STONE, 'b'); }
    wq({ o: [s * UF, s * FV], d: [0, -s], n: [s, 0] }, 0, 2 * FV, SK, HF, 0, C.STONE);
  }
  const F1 = { o: [-HU, HV], d: [1, 0], n: [0, 1] }, F2 = { o: [HU, -HV], d: [-1, 0], n: [0, -1] }, L = 2 * HU, sc = HU;
  for (const [f, k] of [[F1, C.MARBLE], [F2, C.STONE]]) { wq(f, 0, sc - PW, SK, H, 0, k); wq(f, sc + PW, L, SK, H, 0, k); archFill(f, sc, PW, SP, H, k); }
  // dış yüz: kemer çerçevesi, kitabe kuşağı (yeşil zemin, altın), tuğra, iki yanda mihrabiye nişleri
  wq(F1, sc - PW - 0.7, sc - PW, 0, SP + PW + 0.9, 0.12, C.FRAME); wq(F1, sc + PW, sc + PW + 0.7, 0, SP + PW + 0.9, 0.12, C.FRAME); wq(F1, sc - PW, sc + PW, SP + PW + 0.3, SP + PW + 0.9, 0.12, C.FRAME);
  wq(F1, sc - 4.8, sc + 4.8, 10.2, 11.7, 0.12, C.GREEN); wq(F1, sc - 4.8, sc + 4.8, 11.7, 11.92, 0.14, C.GOLD); wq(F1, sc - 4.8, sc + 4.8, 9.98, 10.2, 0.14, C.GOLD); wq(F1, sc - 0.7, sc + 0.7, 12.3, 13.5, 0.14, C.GOLD);
  for (const s of [sc - 6.6, sc + 6.6]) archPane(F1, s, 1.05, 1.0, 3.9, C.NICHE, 0.1, 6, 1);
  const G = faces(-HU, HU, -HV, HV); wq(G[2], 0, 2 * HV, SK, H, 0, C.STONE); wq(G[3], 0, 2 * HV, SK, H, 0, C.STONE);
  quad([-HU, H, -HV], [HU, H, -HV], [HU, H, HV], [-HU, H, HV], C.WALK, [0, 1, 0]);
  box(-HU - 0.35, HU + 0.35, H - 0.6, H - 0.1, -HV - 0.35, HV + 0.35, C.FRAME, '');
  for (let u = -HU + 0.3; u + 1.3 <= HU; u += 2.55) { box(u, u + 1.3, H, H + 1.4, HV - 0.8, HV, C.MARBLE, 'b'); box(u, u + 1.3, H, H + 1.4, -HV, -HV + 0.8, C.STONE, 'b'); }
  for (let v = -HV + 2.2; v + 1.3 <= HV - 1.5; v += 2.55) { box(-HU, -HU + 0.8, H, H + 1.4, v, v + 1.3, C.STONE, 'b'); box(HU - 0.8, HU, H, H + 1.4, v, v + 1.3, C.STONE, 'b'); }
  passage(T, PW, SP, HV, SK, C.DARK);
  return T;
}
// kemerli geçit: yan duvarlar + beşik tonoz (v boyunca)
function passage(T, PW, SP, HV, SK, k, N = 8) {
  const { quad } = T;
  quad([-PW, SK, -HV], [-PW, SK, HV], [-PW, SP, HV], [-PW, SP, -HV], k, [1, 0, 0]); quad([PW, SK, -HV], [PW, SK, HV], [PW, SP, HV], [PW, SP, -HV], k, [-1, 0, 0]);
  for (let i = 0; i < N; i++) { const a = (Math.PI * i) / N, b = (Math.PI * (i + 1)) / N, m = (a + b) / 2; quad([-Math.cos(a) * PW, SP + Math.sin(a) * PW, -HV], [-Math.cos(b) * PW, SP + Math.sin(b) * PW, -HV], [-Math.cos(b) * PW, SP + Math.sin(b) * PW, HV], [-Math.cos(a) * PW, SP + Math.sin(a) * PW, HV], k, [Math.cos(m), -Math.sin(m), 0]); }
}

// ---------- Soğukçeşme Kapısı: u = sur boyunca, +v = cadde tarafı ----------
function sogukcesme() {
  const T = makeKit({ ox: -3.5, oz: 1433, ux: 0.574, uz: 0.819, y0: 22.3 }), { K, quad, box, hip, wq, archFill, faces } = T;
  const C = { STONE: K(226, 212, 182), BRICK: K(176, 62, 34), MARBLE: K(244, 240, 228, 1.12), DARK: K(150, 138, 118), EAVE: K(116, 88, 62), LEAD: K(124, 138, 160) };
  const SK = -4, H = 11.5, HU = 6.3, HV = 2.5, PW = 2.5, SP = 4.6, L = 2 * HU;
  for (const f of [{ o: [-HU, HV], d: [1, 0], n: [0, 1] }, { o: [HU, -HV], d: [-1, 0], n: [0, -1] }]) {
    wq(f, 0, HU - PW, SK, H, 0, C.STONE); wq(f, HU + PW, L, SK, H, 0, C.STONE); archFill(f, HU, PW, SP, H, C.STONE);
    wq(f, HU - PW - 0.6, HU - PW, 0, SP + PW + 0.7, 0.1, C.MARBLE); wq(f, HU + PW, HU + PW + 0.6, 0, SP + PW + 0.7, 0.1, C.MARBLE); wq(f, HU - PW, HU + PW, SP + PW + 0.15, SP + PW + 0.7, 0.1, C.MARBLE);
    wq(f, 0, HU - PW - 0.6, 8.6, 9.2, 0.06, C.BRICK); wq(f, HU + PW + 0.6, L, 8.6, 9.2, 0.06, C.BRICK);
  }
  const G = faces(-HU, HU, -HV, HV); wq(G[2], 0, 2 * HV, SK, H, 0, C.STONE); wq(G[3], 0, 2 * HV, SK, H, 0, C.STONE);
  box(-HU - 2.2, HU + 2.2, H, H + 0.35, -HV - 3, HV + 3, C.EAVE, ''); hip(-HU - 2.2, HU + 2.2, -HV - 3, HV + 3, H + 0.35, 2.3, C.LEAD);
  passage(T, PW, SP, HV, SK, C.DARK);
  return T;
}

// ---------- Hünkâr Kasrı + sokak kapısı: u = Ayasofya ekseni (doğu-güneydoğu), -v = sokak (kuzey-kuzeydoğu) ----------
function hunkar() {
  const T = makeKit({ ox: 155.5, oz: 1648.5, ux: 0.822, uz: 0.569, y0: 41.6 }), { K, box, hip, wq, band, winWall, archFill, archPane, pediment, faces } = T;
  const C = { WALL: K(236, 206, 150), TRIM: K(250, 246, 236, 1.18), GLASS: K(56, 68, 88), LEAD: K(124, 138, 160), DOOR: K(86, 58, 40), STONE: K(226, 212, 182), MARBLE: K(246, 242, 232, 1.15) };
  const SK = -3, H = 8.2, U0 = -6.5, U1 = 6.5, V0 = -9, V1 = 6, G = faces(U0, U1, V0, V1);
  for (const f of G) { wq(f, 0, f.L, SK, 1.0, 0, C.STONE); wq(f, 0, f.L, 1.0, H, 0, C.WALL); const n = Math.max(2, Math.round(f.L / 4.2)); for (let i = 0; i < n; i++) archPane(f, (f.L * (i + 0.5)) / n, 0.95, 2.2, 5.4, C.GLASS, 0.07, 6); band(f, 0, 0.45, 1.0, H, 0.15, C.TRIM); band(f, f.L - 0.45, f.L, 1.0, H, 0.15, C.TRIM); }
  box(U0 - 0.45, U1 + 0.45, H, H + 0.6, V0 - 0.45, V1 + 0.45, C.TRIM, ''); box(U0, U1, H + 0.6, H + 1.1, V0, V1, C.WALL, 'b'); hip(U0 + 0.5, U1 - 0.5, V0 + 0.5, V1 - 0.5, H + 1.1, 1.5, C.LEAD);
  // sokağa bakan yüzde mermer kapı çerçevesi + basamak
  box(-2.2, 2.2, 1.0, 6.6, V0 - 0.35, V0, C.MARBLE, 's'); box(-1.1, 1.1, 1.0, 5.2, V0 - 0.42, V0 - 0.35, C.DOOR, 's'); box(-3, 3, SK, 1.0, V0 - 2.4, V0, C.MARBLE, 'bs');
  // sokak kapısı (v = -21): mermer kemerli kapı + iki yanında alçak avlu duvarı
  const GV = -21, f1 = { o: [7, GV - 0.9], d: [-1, 0], n: [0, -1] }, f2 = { o: [0, GV + 0.9], d: [1, 0], n: [0, 1] };
  for (const f of [f1, f2]) { wq(f, 0, 1.9, SK, 7.4, 0, C.MARBLE); wq(f, 5.1, 7, SK, 7.4, 0, C.MARBLE); archFill(f, 3.5, 1.6, 3.6, 7.4, C.MARBLE, 0, 6); }
  wq({ o: [7, GV + 0.9], d: [0, -1], n: [1, 0] }, 0, 1.8, SK, 7.4, 0, C.MARBLE); wq({ o: [0, GV - 0.9], d: [0, 1], n: [-1, 0] }, 0, 1.8, SK, 7.4, 0, C.MARBLE);
  box(-0.4, 7.4, 7.4, 7.9, GV - 1.3, GV + 1.3, C.TRIM, ''); pediment(f1, 0.4, 6.6, 7.9, 1.5, 1.8, C.MARBLE, C.LEAD);
  box(-11, 0, SK, 3.4, GV - 0.4, GV + 0.4, C.STONE, 'b'); box(7, 15, SK, 3.4, GV - 0.4, GV + 0.4, C.STONE, 'b');
  return T;
}

// ---------- Aya İrini: u = eksen (apsis +u), v = enine ----------
function ayaIrini() {
  const T = makeKit({ ox: 178.8, oz: 1525.7, ux: 0.7604, uz: 0.6494, y0: 43.2 }), { K, tri, quad, box, hip, prism, wq, winWall, cyl, dome, faces } = T;
  const C = { WALL: K(208, 156, 132), STONE: K(236, 214, 186), GLASS: K(58, 58, 72), LEAD: K(128, 142, 164), LEAD2: K(112, 126, 150), DRUM: K(216, 170, 146) };
  const SK = -5, HA = 13.5, HR = HA + 2.2, HN = 20.5, U0 = -28.3, U1 = 21, VA = 17.1, VN = 8.8;
  const G = faces(U0, U1, -VA, VA);
  for (const f of G) { wq(f, 0, f.L, SK, 0, 0, C.WALL); winWall(f, 0, f.L, 0, HA, [[2.6, 5.8], [8.2, 11.4]], 4.6, 1.7, C.WALL, C.GLASS); for (const y of [1.2, 7, 12.6]) wq(f, 0, f.L, y, y + 0.35, 0.06, C.STONE); }
  for (const s of [-1, 1]) {                       // yan nef çatıları (kurşun) + uçlardaki üçgenler
    quad([U0, HA, s * VA], [U1, HA, s * VA], [U1, HR, s * VN], [U0, HR, s * VN], C.LEAD, [0, 1, s]);
    tri([U0, HA, s * VA], [U0, HA, s * VN], [U0, HR, s * VN], C.WALL, [-1, 0, 0]); tri([U1, HA, s * VA], [U1, HA, s * VN], [U1, HR, s * VN], C.WALL, [1, 0, 0]);
  }
  quad([U0, HR, -VN], [U0 + 4, HR, -VN], [U0 + 4, HR, VN], [U0, HR, VN], C.LEAD, [0, 1, 0]); wq(G[3], VA - VN, VA + VN, HA, HR, 0, C.WALL);
  const NF = faces(U0 + 4, U1, -VN, VN);
  for (const f of [NF[0], NF[1]]) winWall(f, 0, f.L, HR, HN, [[HR + 1.2, HN - 1.3]], 5.6, 3.0, C.WALL, C.GLASS);
  wq(NF[2], 0, NF[2].L, HA, HN, 0, C.WALL); wq(NF[3], 0, NF[3].L, HR, HN, 0, C.WALL);
  hip(U0 + 4, U1, -VN, VN, HN, 1.5, C.LEAD2);
  // ana kubbe: kare kaide, pencereli kasnak, kurşun kubbe; batıda basık ikinci kubbe
  const DU = 7.6, R = 7.9;
  box(DU - R - 0.6, DU + R + 0.6, HN, HN + 1.6, -VN, VN, C.WALL, 'b');
  cyl(DU, 0, R, HN + 1.6, HN + 5.2, C.DRUM, 20, null, C.GLASS); dome(DU, 0, R + 0.25, HN + 5.2, C.LEAD, 20, 4, 0.72);
  cyl(-10.5, 0, 7.2, HN + 0.6, HN + 2.4, C.DRUM, 16, null, null, 6.4); dome(-10.5, 0, 7.4, HN + 2.4, C.LEAD, 16, 3, 0.42, 6.6);
  // apsis: dıştan üç yüzlü, üç pencereli; üstü yarım külah
  const AP = [[U1, -7.2], [U1 + 4.2, -7.2], [U1 + 7.3, -3.4], [U1 + 7.3, 3.4], [U1 + 4.2, 7.2], [U1, 7.2]];
  prism(AP, SK, 15.5, C.LEAD, C.WALL);
  for (let i = 1; i < 4; i++) { const a = AP[i], b = AP[i + 1], d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(d[0], d[1]); wq({ o: a, d: [d[0] / L, d[1] / L], n: [d[1] / L, -d[0] / L] }, L / 2 - 0.9, L / 2 + 0.9, 4, 10.5, 0.08, C.GLASS); }
  for (let i = 0; i + 1 < AP.length; i++) tri([U1, 19.5, 0], [AP[i][0], 15.5, AP[i][1]], [AP[i + 1][0], 15.5, AP[i + 1][1]], C.LEAD, [1, 1, 0]);
  // batıda avlu (atrium): üç yanda revak, ortası açık
  const A0 = U0 - 36, AV = 15.5, IW = 4.6, HP = 6.2;
  for (const f of faces(A0, U0, -AV, AV)) winWall(f, 0, f.L, SK, HP, [[1.2, 4.4]], 4.4, 2.0, C.WALL, C.GLASS);
  quad([A0, HP, -AV], [U0, HP, -AV], [U0, HP - 1, -AV + IW], [A0 + IW, HP - 1, -AV + IW], C.LEAD, [0, 1, 1]);
  quad([A0, HP, AV], [U0, HP, AV], [U0, HP - 1, AV - IW], [A0 + IW, HP - 1, AV - IW], C.LEAD, [0, 1, -1]);
  quad([A0, HP, -AV], [A0, HP, AV], [A0 + IW, HP - 1, AV - IW], [A0 + IW, HP - 1, -AV + IW], C.LEAD, [1, 1, 0]);
  const IL = U0 - A0 - IW;
  for (const f of [{ o: [A0 + IW, -AV + IW], d: [1, 0], n: [0, 1], L: IL }, { o: [U0, AV - IW], d: [-1, 0], n: [0, -1], L: IL }, { o: [A0 + IW, AV - IW], d: [0, -1], n: [1, 0], L: 2 * (AV - IW) }]) winWall(f, 0, f.L, SK, HP - 1, [[0.3, 4.0]], 3.6, 2.4, C.STONE, C.GLASS);
  return T;
}

// ---------- Arkeoloji Müzeleri: u = ana cephe boyunca (kuzey-kuzeydoğu), v = arkaya (doğu); ön cephe -v ----------
const E1 = [0.5646, -0.8254], MO = [230.4, 1303.8];
const mframe = (u, v, y0) => ({ ox: MO[0] + E1[0] * u - E1[1] * v, oz: MO[1] + E1[1] * u + E1[0] * v, ux: E1[0], uz: E1[1], y0 });
function wing(T, C, u0, u1, v0, v1, H, draw, sp = 4.2) {       // iki katlı pencereli blok; draw: çizilecek yüzler (0:+v 1:-v 2:+u 3:-u)
  const { box, hip, wq, band, winWall, faces } = T, F = faces(u0, u1, v0, v1);
  for (const i of draw) { const f = F[i]; wq(f, 0, f.L, -6, 0.8, 0, C.BASE); winWall(f, 0, f.L, 0.8, H, [[1.9, 5.6], [8.0, 12.0]], sp, 1.9, C.STONE, C.GLASS); band(f, 0, 0.6, 0.8, H, 0.16, C.TRIM); band(f, f.L - 0.6, f.L, 0.8, H, 0.16, C.TRIM); wq(f, 0.6, f.L - 0.6, 6.6, 7.0, 0.07, C.TRIM); }
  box(u0 - 0.5, u1 + 0.5, H, H + 0.7, v0 - 0.5, v1 + 0.5, C.TRIM, ''); box(u0, u1, H + 0.7, H + 1.5, v0, v1, C.STONE, 'b'); hip(u0 + 1, u1 - 1, v0 + 1, v1 - 1, H + 1.5, 1.6, C.ROOF);
}
function arkeoloji() {
  const T = makeKit(mframe(0, 0, 35.0)), { K, box, wq, pediment } = T;
  const C = { STONE: K(238, 228, 206, 1.12), BASE: K(214, 206, 188), TRIM: K(252, 248, 238, 1.18), GLASS: K(54, 66, 86), ROOF: K(146, 154, 166), STEP: K(226, 222, 212) };
  const H = 14;
  wing(T, C, -86, 46.6, -12, 0, H, [1]); wq({ o: [4, 0], d: [1, 0], n: [0, 1] }, 0, 42.6, -6, H, 0, C.STONE);
  wing(T, C, -108, 4, 0, 25, H, [0, 2, 3]);
  wing(T, C, 46.6, 68.8, -60.2, 0, H, [0, 1, 2, 3]);
  wing(T, C, -110.5, -86, -46.7, 0, H, [1, 2, 3]);
  for (const uc of [6.2, -46.8]) {                 // iki alınlıklı giriş: basamaklar, dört sütun, saçaklık, üçgen alınlık
    box(uc - 6, uc + 6, -6, 0.7, -21.2, -12, C.STEP, 'b'); box(uc - 5.7, uc + 5.7, 0.7, 1.4, -19.8, -12, C.STEP, 'b'); box(uc - 5.4, uc + 5.4, 1.4, 2.1, -18.4, -12, C.STEP, 'b');
    for (const du of [-4.2, -1.4, 1.4, 4.2]) box(uc + du - 0.45, uc + du + 0.45, 2.1, 11.4, -17.3, -16.4, C.TRIM, 'bt');
    box(uc - 5.4, uc + 5.4, 11.4, 12.7, -17.6, -12, C.TRIM, ''); pediment({ o: [uc + 5.4, -17.6], d: [-1, 0], n: [0, -1] }, 0, 10.8, 12.7, 2.6, 5.6, C.TRIM, C.ROOF);
  }
  return T;
}
function ciniliKosk() {                             // u ±16.3, v -17.3 (arka) … 12.5 (ön yüz) + revak 17.2'ye kadar; ön = +v (ana binaya bakar)
  const T = makeKit(mframe(5, -54.5, 29.8)), { K, quad, box, hip, prism, wq, winWall, archPane, cyl, dome, faces } = T;
  const C = { WALL: K(218, 198, 170), STONE: K(238, 230, 212, 1.1), GLASS: K(56, 66, 84), TILE: K(28, 140, 160), COBALT: K(30, 62, 150), LEAD: K(124, 138, 160), MARBLE: K(246, 244, 236, 1.14), DRUM: K(222, 204, 178) };
  const SK = -5, H = 11.5, HU = 16.3, V0 = -17.3, V1 = 12.5, VP = 17.2, G = faces(-HU, HU, V0, V1);
  for (const i of [1, 2, 3]) { const f = G[i]; wq(f, 0, f.L, SK, 0, 0, C.WALL); winWall(f, 0, f.L, 0, H, [[2.4, 5.0], [7.0, 9.8]], 4.6, 1.5, C.WALL, C.GLASS); }
  // ön yüz: ortada çinili büyük eyvan, yanlarda çini kuşak ve kemerli açıklıklar
  const f = G[0]; wq(f, 0, f.L, SK, H, 0, C.WALL); archPane(f, HU, 3.3, 1.4, 6.0, C.TILE, 0.08, 8, 1); archPane(f, HU, 1.5, 1.4, 4.4, C.GLASS, 0.14, 6, 1);
  wq(f, 0.8, HU - 4.2, 8.6, 9.5, 0.08, C.COBALT); wq(f, HU + 4.2, f.L - 0.8, 8.6, 9.5, 0.08, C.COBALT);
  for (const s of [4.2, 9.2, f.L - 9.2, f.L - 4.2]) archPane(f, s, 1.2, 1.4, 4.6, C.GLASS, 0.08, 6, 1);
  // revak: yüksek kaide, 14 ince sütun, kirişleme, kurşun sundurma; ortada merdiven
  box(-HU, HU, SK, 1.4, V1, VP, C.STONE, 'bn'); box(-3.2, 3.2, SK, 0.7, VP, VP + 1.6, C.STONE, 'bn');
  for (let i = 0; i < 14; i++) { const u = -15.5 + (31 * i) / 13; box(u - 0.22, u + 0.22, 1.4, 7.6, VP - 0.75, VP - 0.3, C.MARBLE, 'bt'); }
  box(-HU, HU, 7.6, 8.6, VP - 1, VP, C.STONE, ''); quad([-HU, 8.6, VP + 0.3], [HU, 8.6, VP + 0.3], [HU, 9.9, V1], [-HU, 9.9, V1], C.LEAD, [0, 1, 1]);
  box(-HU - 0.4, HU + 0.4, H, H + 0.5, V0 - 0.4, V1 + 0.4, C.STONE, ''); hip(-HU - 0.2, HU + 0.2, V0 - 0.2, V1 + 0.2, H + 0.5, 1.5, C.LEAD);
  cyl(0, -2.4, 4.3, H + 1.2, H + 3.4, C.DRUM, 8, null); dome(0, -2.4, 4.5, H + 3.4, C.LEAD, 8, 3, 0.62);
  prism([[-4.5, V0], [-3.5, V0 - 3.2], [0, V0 - 4.7], [3.5, V0 - 3.2], [4.5, V0]], SK, 9.6, C.LEAD, C.WALL);
  return T;
}
function eskiSark() {                               // u ±27.4, v ±11.8; ön = +v (avluya bakar)
  const T = makeKit(mframe(-93, -73.8, 28.6)), { K, box, pediment } = T;
  const C = { STONE: K(234, 222, 198, 1.1), BASE: K(210, 202, 184), TRIM: K(250, 246, 236, 1.16), GLASS: K(54, 66, 86), ROOF: K(146, 154, 166), STEP: K(226, 222, 212) };
  wing(T, C, -27.4, 27.4, -11.8, 11.8, 11.6, [0, 1, 2, 3], 4.4);
  box(-5.2, 5.2, -6, 1.2, 11.8, 16, C.STEP, 'bn'); for (const du of [-3.9, -1.3, 1.3, 3.9]) box(du - 0.4, du + 0.4, 1.2, 9.6, 14.2, 15, C.TRIM, 'bt');
  box(-5.2, 5.2, 9.6, 10.7, 11.8, 15.3, C.TRIM, ''); pediment({ o: [-5.2, 15.3], d: [1, 0], n: [0, 1] }, 0, 10.4, 10.7, 2.3, 3.5, C.TRIM, C.ROOF);
  return T;
}
export const buildSultanahmet = (THREE) => mergeKits(THREE, [babiHumayun(), sogukcesme(), hunkar(), ayaIrini()]);
export const buildMuzeler = (THREE) => mergeKits(THREE, [arkeoloji(), ciniliKosk(), eskiSark()]);
