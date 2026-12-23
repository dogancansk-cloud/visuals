// Sultanahmet pisti: Doğancan'ın harita üzerine çizdiği rota (kuzey yukarı, saat yönünün tersine), yaklaşık yarı ölçekte.
// Start (Divanyolu köşesi, meydanın batısı) → Alman Çeşmesi'nin yanından güneye → Hipodrom: dikilitaşların (spina) çevresinde
// batı kulvardan in, Sfendon'da firkete, doğu kulvardan çık → doğuya kıvrıl → Sultanahmet Camii'nin doğusundan kuzeye (sıçrama) →
// Sultanahmet Meydanı parkında S virajı → Ayasofya Meydanı → Ayasofya'nın doğusundan tırmanış → Bâb-ı Hümayun →
// Soğukçeşme Sokağı (ahşap evler, yokuş aşağı) → Yerebatan Sarnıcı'nın içinden geçiş, çıkışta sıçrama → start.
// Koordinat: +x doğu, +z güney, metre. Haritadaki piksel → metre: (px - 300, py - 1050) × 0,27.
import { F_RAMP, type TrackData } from '../trackpath';

export const F_CIST = 16;    // sarnıcın içi (üstü kapalı)
export const F_TRENCH = 32;  // sarnıca iniş ve çıkış (zemin seviyesinin altında, üstü açık)
export const F_SGAP = 64;    // sıçrama boşluğu: yol çizilmez
export const F_PARK = 128;   // Sultanahmet Meydanı parkı

export const GROUND_Y = 9, CIST_DEPTH = 6.5; // zemin denizden yüksek: sarnıç tabanı su seviyesinin üstünde kalır

type R = [number, number];
export interface SaMarks { west: R; hippo: R; east: R; park: R; square: R; climb: R; sogukcesme: R; trench0: R; cist: R; trench1: R; jump: number; mosque: { x: number; z: number }; sophia: { x: number; z: number }; gate: { x: number; z: number }; fountain: { x: number; z: number }; german: { x: number; z: number }; spina: { x: number; z: number }[] }
const px = (x: number, y: number) => ({ x: (x - 300) * 0.27, z: (y - 1050) * 0.27 });
export const SA_MARKS: SaMarks = {
  west: [0, 0], hippo: [0, 0], east: [0, 0], park: [0, 0], square: [0, 0], climb: [0, 0], sogukcesme: [0, 0], trench0: [0, 0], cist: [0, 0], trench1: [0, 0], jump: 0,
  mosque: { x: 58, z: 93 }, sophia: px(700, 325), gate: px(985, 105), fountain: px(585, 925), german: px(345, 1235),
  spina: [{ x: 6.5, z: 160 }, { x: 7, z: 186 }, { x: 7.5, z: 210 }],
};

/** kontrol noktaları (harita pikseli), genişlik ve etiket */
const CPS: [number, number, number, string?][] = [
  [300, 1050, 15, 'start'], [266, 1190, 14], [250, 1370, 14], [228, 1520, 13, 'hp0'], [220, 1700, 13], [228, 1850, 13],
  [258, 1925, 13], [325, 1968, 13], [392, 1925, 13], [422, 1850, 13], [428, 1730, 13], [450, 1640, 13, 'hp1'],
  [520, 1600, 14], [595, 1562, 14], [640, 1480, 15, 'ea0'], [652, 1350, 15, 'j1'], [650, 1200, 15], [630, 1070, 14, 'pk0'],
  [560, 1005, 13], [482, 940, 13], [457, 870, 13], [490, 800, 13], [590, 745, 14, 'pk1'],
  [720, 712, 16, 'am'], [860, 670, 16, 'sq1'], [950, 570, 15], [985, 440, 15, 'ne'], [980, 310, 15], [930, 200, 14], [830, 135, 11, 'top'],
  [700, 110, 10.5], [570, 115, 10.5], [480, 168, 10.5], [428, 268, 11, 'yb'], [397, 400, 11], [371, 560, 11], [346, 720, 11], [324, 880, 12], [309, 985, 14],
];

export function buildSultanahmetTrack(): TrackData {
  const cp = CPS.map(([x, y, w, tag]) => ({ ...px(x, y), w, tag })), N = cp.length;
  // kapalı Catmull-Rom eğrisi
  const raw: { x: number; z: number; k: number }[] = [];
  for (let k = 0; k < N; k++) {
    const p0 = cp[(k - 1 + N) % N], p1 = cp[k], p2 = cp[(k + 1) % N], p3 = cp[(k + 2) % N], seg = Math.max(6, Math.round(Math.hypot(p2.x - p1.x, p2.z - p1.z)));
    for (let q = 0; q < seg; q++) {
      const t = q / seg, t2 = t * t, t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      raw.push({ x: f(p0.x, p1.x, p2.x, p3.x), z: f(p0.z, p1.z, p2.z, p3.z), k: k + t });
    }
  }
  const cum = [0];
  for (let i = 1; i < raw.length; i++) cum.push(cum[i - 1] + Math.hypot(raw[i].x - raw[i - 1].x, raw[i].z - raw[i - 1].z));
  const total = cum[cum.length - 1] + Math.hypot(raw[0].x - raw[raw.length - 1].x, raw[0].z - raw[raw.length - 1].z);
  const n = Math.round(total), step = total / n;
  /** etiketli kontrol noktasının pist metresi */
  const S = (tag: string) => { const k = cp.findIndex((c) => c.tag === tag); const i = raw.findIndex((r) => r.k >= k); return cum[i]; };
  const ease = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  // --- yükseklik ve bölüm profili ---
  const j1 = S('j1'), am = S('am'), ne = S('ne'), top = S('top'), yb = S('yb');
  const tr0 = yb + 8, ci0 = tr0 + 42, ci1 = ci0 + 76, rp0 = ci1 + 26, rp1 = rp0 + 12, gp1 = rp1 + 11;
  const prof = (s: number): { y: number; f: number } => {
    if (s >= j1 - 11 && s < j1) return { y: GROUND_Y + ((s - (j1 - 11)) / 11) * 2.3, f: F_RAMP };
    if (s >= j1 && s < j1 + 11) return { y: GROUND_Y, f: F_SGAP };
    if (s >= am + 20 && s < yb) { const up = ease((s - am - 20) / (ne - am - 20)), dn = ease((s - top) / (yb - top - 4)); return { y: GROUND_Y + 6 * up * (1 - dn), f: 0 }; }
    if (s >= tr0 && s < ci0) return { y: GROUND_Y - CIST_DEPTH * ease((s - tr0) / 42), f: F_TRENCH };
    if (s >= ci0 && s < ci1) return { y: GROUND_Y - CIST_DEPTH, f: F_CIST };
    if (s >= ci1 && s < rp0) return { y: GROUND_Y - CIST_DEPTH + (CIST_DEPTH - 1.2) * ease((s - ci1) / 26), f: F_TRENCH };
    if (s >= rp0 && s < rp1) return { y: GROUND_Y - 1.2 + ((s - rp0) / 12) * 2.9, f: F_TRENCH | F_RAMP };
    if (s >= rp1 && s < gp1) return { y: GROUND_Y, f: F_SGAP };
    return { y: GROUND_Y, f: s >= S('pk0') && s < S('pk1') ? F_PARK : 0 };
  };
  const T: TrackData = { n, length: total, x: new Float32Array(n), y: new Float32Array(n), z: new Float32Array(n), tx: new Float32Array(n), tz: new Float32Array(n), w: new Float32Array(n), bank: new Float32Array(n), flags: new Uint8Array(n), tower: { x: SA_MARKS.mosque.x, z: SA_MARKS.mosque.z, y0: GROUND_Y, y1: GROUND_Y + 40, r: 30 } };
  let j = 0;
  for (let i = 0; i < n; i++) {
    const s = i * step;
    while (j < raw.length - 1 && cum[j + 1] < s) j++;
    const a = raw[j], b = raw[(j + 1) % raw.length], segL = (j + 1 < raw.length ? cum[j + 1] : total) - cum[j], t = segL > 0 ? (s - cum[j]) / segL : 0;
    T.x[i] = a.x + (b.x - a.x) * t; T.z[i] = a.z + (b.z - a.z) * t;
    const kk = a.k + ((j + 1 < raw.length ? b.k : N) - a.k) * t, k0 = Math.floor(kk) % N, k1 = (k0 + 1) % N, kt = kk - Math.floor(kk);
    T.w[i] = cp[k0].w + (cp[k1].w - cp[k0].w) * kt;
    const p = prof(s); T.y[i] = p.y; T.flags[i] = p.f;
  }
  const sm = (arr: Float32Array, r: number) => { const c = arr.slice(); for (let i = 0; i < n; i++) { let s = 0; for (let q = -r; q <= r; q++) s += c[(i + q + n) % n]; arr[i] = s / (2 * r + 1); } };
  sm(T.x, 2); sm(T.z, 2); sm(T.w, 4);
  for (let i = 0; i < n; i++) { const a = (i - 1 + n) % n, b = (i + 1) % n, ddx = T.x[b] - T.x[a], ddz = T.z[b] - T.z[a], l = Math.hypot(ddx, ddz) || 1; T.tx[i] = ddx / l; T.tz[i] = ddz / l; }
  const I = (s: number) => Math.max(0, Math.min(n - 1, Math.round(s / step)));
  Object.assign(SA_MARKS, {
    west: [I(20), I(S('hp0'))], hippo: [I(S('hp0')), I(S('hp1'))], east: [I(S('ea0')), I(S('pk0'))], park: [I(S('pk0')), I(S('pk1'))], square: [I(S('pk1')), I(S('sq1'))],
    climb: [I(S('sq1')), I(top)], sogukcesme: [I(top) - 8, I(yb) - 4], trench0: [I(tr0), I(ci0)], cist: [I(ci0), I(ci1)], trench1: [I(ci1), I(rp1)], jump: I(j1),
  });
  return T;
}
