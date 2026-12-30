// Altı hazır dörtlü: geç Roma'nın yarış atı yetiştiren bölgeleri. Her birinin huyu ve donu ayrı.
// Huylar kaynaklardan: Oppianus (Kynegetika I): İspanyol atı kısa koşuda en hızlıdır, uzun koşuda geri kalır; Mağrip atı uzun koşuya en dayanıklısı ve beneklidir;
// Libya atı iri ve göğüslü, hücumda güçlüdür; Nisa atı uysal, gemi dinler, yelesi sarıdır; Sicilya atı çok hızlıdır. Vegetius: arena için en iyisi Kapadokya, ona yakın İspanya, Sicilya da geri kalmaz.
// goster: menüdeki beş üzerinden notlar [hız, nefes, dönüş, güç]. k: sürüşe etkisi (fizik.js) — hiz: tepe hızı, esik: yorulmadan koşabildiği yük, harca/dolum: nefesin harcanması ve dolması,
// don: viraj tutunması, kuv: kalkış ve itişme gücü. Katsayılar tools/denge.mjs ve sim2.mjs ile ayarlandı: iyi bir sürücünün altısıyla da kazanma şansı birbirine yakındır; fark sürüş biçimindedir.
export const DORTLU = [
  { id: 'kapadokya', ad: ['KAPADOKYA', 'CAPPADOCIA'], huy: ['Dengeli', 'Balanced'], goster: [3, 3, 3, 3], k: { hiz: 1, esik: 0.52, harca: 1, dolum: 1, don: 1, kuv: 1 }, don: { g: [0.455, 0.455, 0.48], k: [0.105, 0.10, 0.108], b: 1, y: [1.55, 1.5, 1.6] } },
  { id: 'ispanya', ad: ['İSPANYA', 'SPAIN'], huy: ['Hızlı, nefesi kısa', 'Fast, short of breath'], goster: [5, 1, 3, 3], k: { hiz: 1.04, esik: 0.465, harca: 1.15, dolum: 0.88, don: 1, kuv: 1.02 }, don: { g: [0.168, 0.089, 0.052], k: [0.040, 0.032, 0.029], b: 0, y: [0.75, 0.62, 0.58] } },
  { id: 'magrip', ad: ['MAĞRİP', 'MAURETANIA'], huy: ['Dayanıklı', 'Enduring'], goster: [3, 5, 2, 2], k: { hiz: 0.985, esik: 0.535, harca: 0.87, dolum: 1.18, don: 0.985, kuv: 0.95 }, don: { g: [0.62, 0.60, 0.55], k: [0.17, 0.155, 0.145], b: 1.7, y: [3.6, 3.4, 3.2] } },
  { id: 'nisa', ad: ['NİSA', 'NISAEA'], huy: ['Uysal, iyi döner', 'Obedient, turns well'], goster: [2, 3, 5, 2], k: { hiz: 0.975, esik: 0.583, harca: 1, dolum: 1, don: 1.06, kuv: 0.95 }, don: { g: [0.52, 0.365, 0.205], k: [0.37, 0.255, 0.145], b: 0.35, y: [10.5, 9.0, 6.5] } },
  { id: 'libya', ad: ['LİBYA', 'LIBYA'], huy: ['Güçlü, ağır', 'Strong, heavy'], goster: [2, 4, 1, 5], k: { hiz: 0.98, esik: 0.524, harca: 0.9, dolum: 1.1, don: 0.955, kuv: 1.14 }, don: { g: [0.075, 0.056, 0.047], k: [0.03, 0.026, 0.026], b: 0.2, y: [0.6, 0.55, 0.55] } },
  { id: 'sicilya', ad: ['SİCİLYA', 'SICILY'], huy: ['Çevik, atak', 'Nimble, bold'], goster: [4, 2, 4, 2], k: { hiz: 1.03, esik: 0.480, harca: 1.12, dolum: 0.95, don: 1.03, kuv: 0.96 }, don: { g: [0.305, 0.140, 0.070], k: [0.17, 0.080, 0.042], b: 0, y: [7.0, 4.1, 2.1] } },
];
