// 500'ler: yarış günü. Sekiz araba, yedi tur; Maviler ile Yeşiller.
import { O, PI, clamp, lerp, sstep } from '../ortak.js?v=1';
import { kamYol } from '../yardim.js?v=1';
import { ortam } from '../ortam.js?v=1';
import { kosu, yarisCiz } from '../yaris.js?v=1';
import { KXM, N1, N2 } from '../hipodrom.js?v=1';
import { TARAF } from '../tribun.js?v=1';
export default (ctx) => {
  const { yeni, topluluk, sira, TR, A, EF, SES, PHONE } = ctx, or = ortam(ctx), T0 = 30;
  const y = kosu({ t0: T0, turlar: 7, kazanan: 1, kaza: { k: 4, tur: 3 }, takim: [[11, 7, 'mavi', 0.5], [10, 6, 'yesil', 0.6], [9, 5, 'beyaz', -0.1], [8, 4, 'kirmizi', 0], [7, 3, 'kirmizi', 0.1], [6, 2, 'beyaz', -0.3], [5, 1, 'yesil', 0.2], [4, 0, 'mavi', 0.4]] }), Y = yarisCiz(ctx, y, { kazanan: 1, zafer: 1 }), T = y.bitis + 46;
  // tribünler: Maviler kapılara yakın, Yeşiller kavisli uca doğru; aralarında Kırmızılar ve Beyazlar
  const taraf = (i, j, r) => { const s = i < N1 ? i / N1 : i < N1 + N2 ? 1 : 1 - (i - N1 - N2) / N1; const q = r(); if (i < N1 + N2 / 2) { if (s < 0.4) return q < 0.72 ? r.sec(TARAF.mavi) : null; if (s < 0.56) return q < 0.4 ? r.sec(TARAF.kirmizi) : null; return q < 0.72 ? r.sec(TARAF.yesil) : null; } return s > 0.72 ? (q < 0.6 ? r.sec(TARAF.yesil) : null) : q < 0.16 ? r.sec(TARAF.beyaz) : null; };
  TR.kur({ doluluk: (i, j) => (j > 23 ? 0.6 : 0.94), taraf, tohum: 5 });
  const L = or.loca({ stama: 10 }); or.galeri(['halk', 'halk2', 'halkK', 'halk', 'memur'], 46); or.yururler({ yol: 'biz', tur: ['halk', 'halk2', 'halkK', 'halk', 'isciYuk', 'rahip', 'memur', 'bohcaciK'], n: 90 });
  // yarıştan önce: cambazlar, dansçılar, borazancılar
  for (const [i, x] of [-6, 0, 6].entries()) yeni('cambazB', { t1: T0 - 3, K: [[0, KXM + x * 1.6, 27, { k: i === 1 ? 'amuda' : 'takla', yon: PI / 2 }], [T0 - 11, KXM + x * 1.6, 27, { k: 'kos' }], [T0 - 4, KXM + x * 1.4, 37.6, { k: 'selam', yon: 0 }]] }); for (let i = 0; i < 5; i++) yeni('dansci', { t1: T0 - 2, K: [[0, KXM + 12 + (i % 3) * 2.2, 29 + (i > 2 ? 2.4 : 0), { k: 'raks', yon: i }], [T0 - 11, KXM + 12 + (i % 3) * 2.2, 29 + (i > 2 ? 2.4 : 0), { k: 'kos' }], [T0 - 4, KXM + 13 + i, 38, { k: 'dur', yon: PI }]] });
  sira({ a: [KXM - 9.6, 38.6], b: [KXM - 6.6, 38.6], n: 3, tur: 'calgici', klip: 'zurna', yon: PI }); sira({ a: [KXM + 6.8, 38.6], b: [KXM + 9.8, 38.6], n: 3, tur: 'calgici', klip: 'zurna', yon: PI });
  // görevliler: dönüşlerde kum ve su, orta sette sayaçların başında
  for (const [x, z, kl] of [[-206, 36, 'bak'], [-222, 27, 'dok'], [-231, 12, 'bak'], [134, 36, 'dok'], [147, 32, 'bak'], [96, 37.4, 'bak'], [-120, 38, 'bak'], [-150, -38, 'bak'], [60, -38.2, 'bak']]) yeni('isci', { x, z, klip: kl, yaw: Math.atan2(-x + clamp(x, O.S0, O.S1), -z) }); for (const x of [69, 77, -62, -54]) yeni('halk2', { x, z: 2.6, y: 1.9, klip: 'tez', yaw: PI }); topluluk({ alan: [178, 187, -38, 38], n: 26, tur: ['halk', 'memur', 'halk2'], klip: ['bak', 'tez', 'dur'], bak: -PI / 2, y: () => 9.42 });
  EF.bayrak([-1, 1].flatMap((s) => [-30, -18, 18, 30].map((z) => ({ x: 176.4, z: z * 1, y: 14.4, yaw: PI / 2, en: 2.8, boy: 1.6, direk: 5, yer: 9.4, r1: z < 0 ? [54, 104, 190] : [56, 146, 84], tip: 0, kal: 1 })).slice(s > 0 ? 0 : 8))); EF.kus({ marti: 16, guvercin: 8, cx: 60, gy: 26 });
  const c = {}, on = {}; let kuyruk = 0; const izle = (i, t) => y.konum(i, t, on);
  // arkadan takip kamerası: yol boyunca birkaç saniyenin ortalaması
  const takip = (i, ger, yuk, yan = 0, ileri = 8) => (u, t) => { let ax = 0, az = 0, bx = 0, bz = 0; for (let q = 0; q < 6; q++) { const a = y.konum(i, t - ger / 15 + (q - 2.5) * 0.16, on); ax += a[0] / 6; az += a[1] / 6; const b = y.konum(i, t + ileri / 15 + (q - 2.5) * 0.16, on); bx += b[0] / 6; bz += b[1] / 6; } const dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz) || 1; return [ax - (dz / l) * yan, yuk, az + (dx / l) * yan, bx, 1.1, bz, 46]; };
  const kt = y.kazaT, bt = y.bitis, kz = y.kaza.surucu, ka = y.kaza.arac;
  return { T, basla: 108, acilis: [-196, 66, -128, -34, 0, 6], acilisDik: [-214, 118, -96, -30, 0, 4], yuru: [150, -30, -PI / 2],
    adim(t, dt) { const l = y.oncu(t), p = y.konum(l, t, c), yar = t > T0 && t < bt + 4; let g = 0.1, e = 0; if (yar) { g = 0.13 + 0.3 * sstep(bt - 26, bt - 3, t); e = 0.62; } if (t > kt && t < kt + 9) g = Math.max(g, 0.5 * (1 - sstep(kt + 3, kt + 9, t))); if (t >= bt) g = 0.72 - 0.5 * sstep(bt + 14, bt + 34, t); if (t > T0 - 3 && t < T0 + 9) g = Math.max(g, 0.55 - 0.4 * sstep(T0 + 3, T0 + 9, t)); TR.cos(g, e, p[0], p[1], 78); const tr = y.tur(t); if (tr !== kuyruk) { kuyruk = tr; A.turSay(tr); } Y.adim(t, dt); SES.ayar({ kalabalik: 0.55, tezahurat: clamp(g * 1.5 + e * 0.35, 0, 1), nal: yar ? 0.8 : 0, ruzgar: 0.3, marti: 0.25 }); },
    etiket: [{ a: L.im, tr: 'İmparator', en: 'The emperor', h: 1.9, uz: 70 }, { a: Y.L[1].a, tr: 'Yeşillerin arabası', en: 'Chariot of the Greens', h: 3, t1: bt + 40 }, { a: Y.L[7].a, tr: 'Mavilerin arabası', en: 'Chariot of the Blues', h: 3 }],
    film: [
      { a: 6, b: 14.5, kam: kamYol([[0, -262, 74, 86, -60, 2, 0], [1, -196, 58, 66, -20, 2, 0]]), tr: '500’ler. Yarış günü: kent Hipodrom’a akar.', en: 'The 500s. Race day: the whole city pours into the Hippodrome.' },
      { a: 15, b: 23.5, kam: kamYol([[0, KXM + 17, 13, 24, KXM, 9.4, 45, 36], [1, KXM + 0.4, 11.6, 27, KXM, 9.9, 46, 27]]), tr: 'İmparator saraydan doğrudan locasına çıkar. Beyaz bir örtü (mappa) bırakıldığında kapılar açılacaktır.', en: 'The emperor walks straight from the palace to his box. When a white cloth (the mappa) is dropped, the gates will open.' },
      { a: T0 - 2.4, b: T0 + 4.2, kam: kamYol([[0, 131, 3.4, -25, 178, 3.4, -13, 44], [1, 122, 4.4, -27, 160, 1.6, -17, 48]]), tr: 'Sekiz araba, otuz iki at.', en: 'Eight chariots, thirty-two horses.' },
      { a: T0 + 9, b: T0 + 17, kam: (u, t) => { const q = takip(6, 15, 5.4, -3.5, 14)(u, t); return q; }, tr: 'Yedi tur, beş kilometreye yakın. İçteki kulvar en kısa yoldur; herkes onu ister.', en: 'Seven laps, nearly five kilometres. The inside line is the shortest, and everyone wants it.' },
      { a: T0 + 51, b: T0 + 59, kam: kamYol([[0, 62, 6.6, -30, 92, 6.6, -47, 34], [1, 84, 6.2, -32, 110, 6.8, -47, 30]]), tr: 'Maviler bir yanda, Yeşiller öbür yanda: iki takım aynı zamanda iki siyasi güçtür.', en: 'Blues on one side, Greens on the other: the two teams are also two political forces.' },
      { a: T0 + 66, b: T0 + 73, kam: kamYol([[0, 61, 6.4, 13, 73, 7.2, 0, 40], [1, 80, 6.8, 13.4, 73, 7.2, 0, 34]]), tr: 'Orta sette yedi yumurta ve yedi yunus dizilidir. Her turda biri indirilir.', en: 'On the barrier stand seven eggs and seven dolphins. One is taken down on every lap.' },
      { a: kt - 5.2, b: kt + 5.4, kam: kamYol([[0, -225, 4.4, 24, -172, 1.5, -14, 40], [0.5, -226, 4.6, 22, -206, 1.4, -12, 44], [1, -224, 4.4, 17, ka[0] + 2, 0.8, ka[1] - 1, 44]]), tr: 'Üçüncü tur. Tekerlek dönüş direğine değer; Kırmızıların arabası devrilir.', en: 'Lap three. A wheel clips the turning post and a chariot of the Reds overturns.' },
      { a: kt + 14.5, b: kt + 22, kam: kamYol([[0, kz[0] + 8, 2.8, kz[1] + 9, kz[0], 0.6, kz[1], 42], [1, kz[0] + 10, 3, kz[1] + 5, kz[0], 0.7, kz[1], 38]]), tr: 'Görevliler sürücüye koşar. Yarış durmaz.', en: 'Attendants run to the driver. The race does not stop.' },
      { a: bt - 19, b: bt - 9, kam: (u, t) => { const p = y.konum(1, t, on), q = p[0], w = p[1]; return [lerp(-238, -160, u), 7 + 5 * u, lerp(10, 32, u), q, 1.4, w, 40]; }, tr: 'Son tur. Yeşiller son dönüşte öne geçer.', en: 'The final lap. The Greens take the lead on the last bend.' },
      { a: bt - 3.4, b: bt + 3.2, kam: (u, t) => { const p = y.konum(1, t, on); return [KXM + 26, 3.1, 30, lerp(p[0], KXM, 0.25), 1.6, lerp(p[1], 20, 0.25), 44]; }, tr: 'Locanın önünde bitiş.', en: 'The finish, in front of the imperial box.' },
      { a: bt + 17, b: bt + 27, kam: kamYol([[0, KXM - 5, 4.6, 19, KXM + 8, 2.6, 36, 42], [1, KXM - 12, 9, 12, KXM + 4, 6.6, 42, 46]]), tr: 'Kazanan arabacı imparatoru selamlar. En ünlülerinin heykelleri bu setin üstüne dikilirdi.', en: 'The winning charioteer salutes the emperor. The greatest of them had statues set up on this very barrier.' },
    ], filmSon: 108 };
};

