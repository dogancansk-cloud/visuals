// Süfera Salonu'nun içi. Tavan, pervaz, ayna, perde ve halı dokuları Sergey A.'nın 2026 karelerinden, kamera çözümüyle düzleme oturtularak alındı; ölçüler aynı çözümden.
// Yerel eksen: x salonun eni (yarısı 9,13 m), z boyu (yarısı 12,1 m; +z denize bakan cumba). Giriş ucundaki duvar fotoğraflarda görünmüyor, karşı duvara benzetildi.
import { MZ } from './kit.js?v=20261224b';
import { KAT2 } from './ortak.js?v=20261224b';
import { F, FI, K, PI, TAU, yuz, panel, cita, halka, kristalAyak } from './icort.js?v=20261224b';
const X = 9.13, Z = 12.1, XT = 5.37, ZT = 8.51, YB = 6.92, YT = 7.78, CX = 5.2, CZ = 17.1, KOV = 0.45, N = [0, -1];
const DUV = [MZ.SIVA, 142, 128, 98], PIL = [MZ.YIV, 178, 160, 120], KAI = [MZ.SIVA, 150, 134, 102], MAV = [MZ.SIVA, 150, 156, 150], KREM = [MZ.SIVA, 206, 194, 164];
export const SUFERA = { u: -117, v: 2 };
export function suferaIc(k0) {
  k0.at(SUFERA.u, SUFERA.v, 0, KAT2, (k) => {
    k.alan([[-X, -Z], [X, -Z], [X, Z], [-X, Z]], 0, [MZ.PARKE, 112, 72, 44]); k.alan([[-CX, Z], [CX, Z], [CX, CZ], [-CX, CZ]], 0, [MZ.PARKE, 112, 72, 44]); tavan(k);
    // duvarlar: 0 deniz ucu (cumbalı), 180 giriş ucu, -90 kapılı uzun duvar, 90 pencereli uzun duvar
    k.at(0, 0, 0, 0, (q) => { for (const s of [-1, 1]) yanKapi(q, s); }); k.at(0, 0, 180, 0, (q) => { for (const s of [-1, 1]) yanKapi(q, s); girisUcu(q); });
    for (const g of [90, -90]) k.at(0, 0, g, 0, (q) => uzun(q, g < 0)); cumba(k); saçak(k);
    // halı: çeyreği fotoğraftan, dört yana aynalanır
    const H = F('suhali', 1.0), hx = 3.55, hz = 5.2, hc = -0.4; for (const s of [-1, 1]) for (const t of [-1, 1]) k.quad([s * hx, 0.02, hc + t * hz], [0, 0.02, hc + t * hz], [0, 0.02, hc], [s * hx, 0.02, hc], H, [0, 1, 0], [[0, 1], [1, 1], [1, 0], [0, 0]]);
    masa(k, 0, 0); avize(k, 0, 0); for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) k.nesne('sandalye', s * 4.12, -5.35 + i * 1.16, 0, -s * 90, 1.12); for (const t of [-1, 1]) kristalAyak(k, s * 4.75, t * 9.35, 1.16); }
    // cumba: iki kanepe, iki koltuk, küçük masa, küçük avize
    for (const s of [-1, 1]) { k.nesne('sandalye', s * 3.9, 14.6, 0, -s * 90, 1.12, 1.12, 3.4); k.nesne('sandalye', s * 1.55, 16.2, 0, 0, 1.12, 1.12, 2.5); vazo(k, s * 4.6, 12.75, [52, 74, 122]); vazo(k, s * 8.2, -11.3, [112, 58, 44]); }
    k.torna(0, 14.6, [[0.3, 0], [0.12, 0.1], [0.08, 0.5], [0.3, 0.68], [0.5, 0.72], [0.5, 0.77]], K.ALTIN, 14); k.torna(0, 14.6, [[0.5, 0.77], [0.01, 0.775]], [MZ.MERMER, 214, 206, 190], 14); halka(k, 0, 14.6, 3.55, 0.55, 10, { s: 1.1, prizma: 'prizma', ry: 3.7 }); halka(k, 0, 14.6, 3.95, 0.3, 6, { s: 1.0, ry: 4.0 }); k.torna(0, 14.6, [[0.02, 3.1], [0.16, 3.3], [0.1, 3.6], [0.14, 3.9], [0.05, 4.3], [0.02, 6.1]], K.KRISTALS, 10, { sm: false });
    const w = (a, b, c, d) => [SUFERA.u + a, SUFERA.u + b, SUFERA.v + c, SUFERA.v + d, KAT2, KAT2 + 1.5]; k.engel = [w(-4.6, -3.75, -5.9, 4.5), w(3.75, 4.6, -5.9, 4.5), ...[-1, 1].flatMap((s) => [...[-1, 1].map((t) => w(s * 4.75 - 0.5, s * 4.75 + 0.5, t * 9.35 - 0.5, t * 9.35 + 0.5)), w(s * 3.9 - 0.4, s * 3.9 + 0.4, 13.6, 15.6), w(s * 1.55 - 0.8, s * 1.55 + 0.8, 15.8, 16.8)])];
  });
}
// kavisli tavan eteği ile düz tavan; dokuda kaburga yerleri u = .177, .532, .711
function tavan(k) {
  const T = F('sutavan', 1.12), C = F('sukubbe', 1.12), wz = Z - KOV - ZT, wx = X - KOV - XT, E = (s) => { const a = (1 - s) * PI / 2; return [Math.sin(a), YB + (YT - YB) * Math.cos(a)]; };
  for (const s of [-1, 1]) for (const t of [-1, 1]) {
    k.quad([s * XT, YT, 0], [0, YT, 0], [0, YT, t * ZT], [s * XT, YT, t * ZT], T, [0, -1, 0], [[0, 1], [1, 1], [1, 0], [0, 0]]);
    const kv = (L, uzun_) => { for (const [a, b, u0, u1, kose] of L) yuz(k, kose ? 6 : 2, 8, (p, q) => { const [e, y] = E(q), m = kose ? a + (b - a) * e * p : a + (b - a) * p; return uzun_ ? [s * (XT + wx * e), y, t * m] : [s * m, y, t * (ZT + wz * e)]; }, C, () => (uzun_ ? [-s, -1, 0] : [0, -1, -t]), (p, q) => [u0 + (u1 - u0) * p * (kose ? E(q)[0] : 1), q]); };
    kv([[0, 2.695, 0, 0.177], [2.695, 6.56, 0.177, 0.532], [6.56, ZT, 0.532, 0.711], [ZT, ZT + wz, 0.711, 1, 1]], true); kv([[0, 1.5, 0.62, 0.711], [1.5, XT, 0.177, 0.532], [XT, XT + wx, 0.711, 1, 1]], false);
  }
}
// duvar üstü saçağı: içe doğru büyüyen silmeler, köşeleri gönyeli
function saçak(k) { const P = [[0.1, 6.3], [0.16, 6.36], [0.16, 6.46], [0.26, 6.52], [0.26, 6.64], [0.4, 6.74], [0.4, 6.82], [0.47, 6.86], [KOV, 6.93]], M = [K.ALTIN, KREM, K.ALTINK, KREM, K.ALTIN, KREM, K.ALTIN, KREM]; for (let i = 0; i + 1 < P.length; i++) { const [o, y] = P[i], [p, z] = P[i + 1], a = X - o, b = Z - o, c = X - p, d = Z - p, n = p > o + 0.01 ? -1.2 : 0; for (const s of [-1, 1]) { k.quad([s * a, y, -b], [s * a, y, b], [s * c, z, d], [s * c, z, -d], M[i], [-s, n, 0]); k.quad([-a, y, s * b], [a, y, s * b], [c, z, s * d], [-c, z, s * d], M[i], [0, n, -s]); } } }
// yivli plastır: kaide, gövde, fotoğraftan başlık
function plaster(q, u, V, w = 0.31) { q.box(u - w * 1.25, u + w * 1.25, 0, 0.98, V - 0.2, V, KAI, 'bs'); cita(q, [u, V - 0.2], [1, 0], N, -w * 0.9, w * 0.9, 0.16, 0.84, 0.035, 0.02, K.ALTINK); q.box(u - w * 1.35, u + w * 1.35, 0.98, 1.06, V - 0.24, V, K.ALTINK, 's'); q.quad([u - w, 1.06, V - 0.13], [u + w, 1.06, V - 0.13], [u + w, 4.62, V - 0.13], [u - w, 4.62, V - 0.13], PIL, [0, 0, -1], [[0, 1.06], [6, 1.06], [6, 4.62], [0, 4.62]]); for (const s of [-1, 1]) q.quad([u + s * w, 1.06, V], [u + s * w, 1.06, V - 0.13], [u + s * w, 4.62, V - 0.13], [u + s * w, 4.62, V], DUV, [s, 0, 0]); q.box(u - w * 1.1, u + w * 1.1, 1.06, 1.2, V - 0.17, V, K.ALTIN, 's'); q.quad([u - w * 1.05, 4.6, V - 0.14], [u + w * 1.05, 4.6, V - 0.14], [u + w * 1.4, 5.2, V - 0.26], [u - w * 1.4, 5.2, V - 0.26], F('sukap', 1.15), [0, 0, -1], [[0.12, 0], [0.82, 0], [1, 1], [0, 1]]); for (const s of [-1, 1]) q.quad([u + s * w * 1.05, 4.6, V], [u + s * w * 1.05, 4.6, V - 0.14], [u + s * w * 1.4, 5.2, V - 0.26], [u + s * w * 1.4, 5.2, V], K.ALTINK, [s, 0, 0]); }
// saçak altı kuşağı (friz): t0..t1 döşem sayısı
const friz = (q, a, b, V, t0, t1) => { panel(q, [a, V - 0.1], [b, V - 0.1], 5.36, 6.32, F('sufriz', 1.15), N, [t0, 0, t1, 1]); q.box(Math.min(a, b), Math.max(a, b), 5.2, 5.3, V - 0.3, V, K.ALTINK, 's'); q.box(Math.min(a, b), Math.max(a, b), 5.3, 5.37, V - 0.22, V, KREM, 's'); };
const etek = (q, a, b, V) => { q.box(a, b, 0, 0.16, V - 0.09, V, KAI, 'bs'); q.box(a, b, 0.92, 0.99, V - 0.08, V, K.ALTINK, 's'); if (b - a > 0.7) cita(q, [a, V - 0.01], [1, 0], N, 0.14, b - a - 0.14, 0.26, 0.82, 0.035, 0.03, K.ALTINK); };
const cift = (q, u, V, w, y0, y1, M, t = 0.03) => { for (const s of [-1, 1]) panel(q, [u, V - t], [u + s * w, V - t], y0, y1, M, N, [0, 0, 1, 1]); };
// uzun duvarlar: ortada üç kemer, uçlarda yaldızlı aynalı kapı
function uzun(q, kapi) {
  const V = X; panel(q, [-Z, V], [Z, V], 0, 6.4, DUV, N); for (const u of [-1.95, 1.95, -5.85, 5.85, -11.35, 11.35]) plaster(q, u, V); for (const c of [-3.9, 0, 3.9]) { cift(q, c, V, 1.36, 0, 5.02, kapi ? F('sukapi', 1.25) : FI('superde', 1.0), kapi ? 0.03 : 0.12); friz(q, c - 1.95, c + 1.95, V, 0, 1); }
  for (const s of [-1, 1]) { const c = s * 8.6; panel(q, [c - 2.2, V - 0.05], [c + 2.2, V - 0.05], 0, 5.15, F('suayna', 1.15), N, [0, 0, 1, 1]); friz(q, s * 5.85, s * 11.35, V, 0, 1); friz(q, s * 11.35, s * Z, V, 0, 0.14); for (const [a, b] of [[5.85, 6.4], [10.8, Z]]) etek(q, s > 0 ? a : -b, s > 0 ? b : -a, V); }
  if (!kapi) for (const c of [-3.9, 0, 3.9]) for (const s of [-1, 1]) q.box(c + s * 1.36 - 0.05, c + s * 1.36 + 0.05, 0, 4.2, V - 0.12, V, DUV, 'bs');
}
// kısa duvarların yan parçaları: alınlıklı maun kapı, iki yanında plastır
function yanKapi(q, s) { const V = Z, c = s * 7.15; panel(q, [s * CX, V], [s * X, V], 0, 6.4, DUV, N); plaster(q, s * 5.52, V); plaster(q, s * 8.78, V); friz(q, s * CX, s * X, V, 0, 1); cift(q, c, V, 1.22, 3.42, 4.95, F('sualin', 1.2)); panel(q, [c - 0.86, V - 0.07], [c + 0.86, V - 0.07], 0, 3.3, F('suayna', 0.95), N, [0.335, 0, 0.69, 0.66]); cita(q, [c, V], [1, 0], N, -1.0, 1.0, 0, 3.42, 0.14, 0.12, [MZ.DUZ, 104, 52, 30]); for (const t of [-1, 1]) { const a = c + t * 1.0, b = c + t * 1.32; etek(q, Math.min(a, b), Math.max(a, b), V); } }
// giriş ucu: ortada büyük ayna ve iki kemer
function girisUcu(q) { const V = Z; panel(q, [-CX, V], [CX, V], 0, 6.4, DUV, N); for (const s of [-1, 1]) { plaster(q, s * 2.2, V); friz(q, s * 2.2, s * CX, V, 0, 1); cift(q, s * 3.75, V, 1.2, 0, 4.9, F('sukapi', 1.25)); } friz(q, -2.2, 2.2, V, 0, 1); panel(q, [-1.82, V - 0.05], [1.82, V - 0.05], 0.95, 5.15, F('suayna', 1.1), N, [0, 0, 1, 1]); q.box(-1.7, 1.7, 0, 0.9, V - 0.5, V, [MZ.MERMER, 206, 198, 182], 's'); q.box(-1.8, 1.8, 0.9, 1.0, V - 0.58, V, [MZ.MERMER, 222, 216, 204], 's'); q.box(-0.75, 0.75, 0, 0.72, V - 0.52, V - 0.3, [MZ.DUZ, 26, 22, 20], 'bs'); cita(q, [0, V - 0.5], [1, 0], N, -0.88, 0.88, 0, 0.8, 0.08, 0.05, K.ALTIN); }
// cumba: denize bakan üç perdeli pencere, boyalı yan duvarlar, kasetli tavan
function cumba(k) {
  for (const s of [-1, 1]) { const n = [-s, 0], o = [s * CX, Z], d = [0, 1]; panel(k, [s * CX, Z], [s * CX, CZ], 0, 6.3, MAV, n); for (const [a, b] of [[0.25, 2.35], [2.65, 4.75]]) { cita(k, o, d, n, a, b, 1.15, 4.95, 0.07, 0.05, K.ALTIN); cita(k, o, d, n, a + 0.2, b - 0.2, 1.4, 4.7, 0.03, 0.03, K.ALTINK); cita(k, o, d, n, a, b, 0.24, 0.92, 0.05, 0.03, K.ALTINK); } k.quad([s * (CX - 0.08), 5.3, Z], [s * (CX - 0.08), 5.3, CZ], [s * (CX - 0.08), 6.2, CZ], [s * (CX - 0.08), 6.2, Z], F('sufriz', 1.25), n.length && [-s, 0, 0], [[0, 0], [1.25, 0], [1.25, 1], [0, 1]]); k.box(Math.min(s * CX, s * (CX - 0.2)), Math.max(s * CX, s * (CX - 0.2)), 5.18, 5.3, Z, CZ, K.ALTINK, ''); 
    k.box(Math.min(s * CX, s * (CX - 0.3)), Math.max(s * CX, s * (CX - 0.3)), 0, 6.3, Z - 0.02, Z + 0.34, KAI, 'b'); }
  panel(k, [-CX, CZ], [CX, CZ], 0, 6.3, MAV, N); for (const c of [-3.45, 0, 3.45]) cift(k, c, CZ, 1.34, 0, 5.0, FI('superde', 1.0), 0.12); for (const c of [-1.72, 1.72, -5.0, 5.0]) { cita(k, [c, CZ], [1, 0], N, -0.3, 0.3, 1.15, 4.95, 0.05, 0.05, K.ALTIN); cita(k, [c, CZ], [1, 0], N, -0.3, 0.3, 0.24, 0.92, 0.04, 0.03, K.ALTINK); } friz(k, -CX, CX, CZ, 0, 3);
  k.quad([-CX, 6.3, Z], [CX, 6.3, Z], [CX, 6.3, CZ], [-CX, 6.3, CZ], [MZ.SIVA, 196, 184, 152], [0, -1, 0]); for (let i = 0; i <= 5; i++) { const u = -CX + (i * CX * 2) / 5; k.box(u - 0.1, u + 0.1, 6.14, 6.3, Z, CZ, K.ALTINK, 't'); } for (let i = 0; i <= 3; i++) { const v = Z + (i * 5) / 3; k.box(-CX, CX, 6.16, 6.3, v - 0.1, v + 0.1, K.ALTINK, 't'); }
}
// kırmızı camlı büyük avize
function avize(k, x, z) {
  const M = K.KRISTAL, R = [MZ.KRISTAL, 150, 30, 38], y = 3.5; k.torna(x, z, [[0.02, y - 0.1], [0.08, y], [0.2, y + 0.16], [0.24, y + 0.34], [0.12, y + 0.46]], R, 14, { sm: false }); k.torna(x, z, [[0.12, y + 0.46], [0.5, y + 0.6], [0.62, y + 0.78], [0.22, y + 0.9], [0.18, y + 1.5], [0.34, y + 1.62], [0.4, y + 1.8], [0.16, y + 1.95], [0.12, y + 2.3], [0.42, y + 2.55], [0.46, y + 2.7], [0.14, y + 2.86], [0.1, y + 3.2]], M, 16, { sm: false }); k.torna(x, z, [[0.1, y + 3.2], [0.26, y + 3.3], [0.28, y + 3.5], [0.08, y + 3.6], [0.05, y + 3.8]], R, 14, { sm: false });
  for (const [r, h, n, s] of [[1.3, 0.78, 22, 1.35], [1.06, 1.22, 18, 1.3], [0.76, 1.62, 12, 1.25]]) halka(k, x, z, y + h, r, n, { r0: 0.2, ry: y + h - 0.1, s, sars: 1.25, prizma: 'prizmak', kr: 0.017, kol: K.KRISTAL }); halka(k, x, z, y + 0.42, 0.86, 20, { kr: 0, lamba: 'kandils', s: 0.6, sars: 1.7, prizma: 'prizma' }); halka(k, x, z, y + 2.66, 0.46, 12, { kr: 0, lamba: 'kandils', s: 0.6, sars: 1.2, prizma: 'prizmak' }); for (let h = y + 3.75, i = 0; h < YT - 0.02; h += 0.13, i++) k.at(x, z, i % 2 ? 90 : 0, 0, (q) => { for (const e of [-1, 1]) q.cubuk([e * 0.035, h, 0], [e * 0.035, h + 0.15, 0], 0.013, K.KARA); });
}
// yaldızlı orta masası ve vazosu
function masa(k, x, z) {
  const G = K.ALTIN, sv = 0.66; k.torna(x, z, [[1.12, 0.62], [1.18, 0.7], [1.14, 0.8], [1.22, 0.83]], G, 28, { sv }); k.torna(x, z, [[1.22, 0.83], [1.24, 0.87], [1.2, 0.9], [0.01, 0.9]], [MZ.MERMER, 206, 196, 178], 28, { sv, sm: false }); for (const a of [-1, 1]) for (const b of [-1, 1]) { const P = [[0.82, 0.64, 0.5], [0.9, 0.46, 0.55], [0.76, 0.24, 0.46], [0.84, 0.05, 0.52]]; for (let i = 0; i < 3; i++) k.cubuk([x + a * P[i][0], P[i][1], z + b * P[i][2]], [x + a * P[i + 1][0], P[i + 1][1], z + b * P[i + 1][2]], 0.085 - i * 0.015, G); k.box(x + a * 0.84 - 0.09, x + a * 0.84 + 0.09, 0, 0.08, z + b * 0.52 - 0.09, z + b * 0.52 + 0.09, G); k.cubuk([x + a * 0.78, 0.22, z + b * 0.47], [x, 0.3, z], 0.04, G); } k.torna(x, z, [[0.05, 0.2], [0.2, 0.3], [0.16, 0.42], [0.05, 0.62]], G, 10);
  k.torna(x, z, [[0.2, 0.9], [0.22, 0.96], [0.12, 1.02], [0.16, 1.1], [0.32, 1.34], [0.33, 1.48], [0.2, 1.68], [0.1, 1.82], [0.1, 2.06], [0.21, 2.24]], [MZ.MERMER, 104, 58, 40], 18); k.torna(x, z, [[0.105, 1.8], [0.13, 1.83], [0.105, 1.86]], K.ALTIN, 12);
}
function vazo(k, x, z, c) { const M = [MZ.MERMER, ...c]; k.box(x - 0.3, x + 0.3, 0, 0.42, z - 0.3, z + 0.3, K.MAUNK); k.torna(x, z, [[0.16, 0.42], [0.2, 0.5], [0.34, 0.86], [0.33, 1.1], [0.18, 1.34], [0.13, 1.46], [0.22, 1.64]], M, 16); }
