import * as THREE from 'three';
import { O } from './olcu.js';
import { Or } from './geo.js';
import { boya } from './boya.js';
import { Izler } from './iz.js';

// Renkler (doğrusal). Köşe rengi olarak yazılır; malzemenin kendi rengi 1'dir.
export const R = {
  mermer: [0.80, 0.74, 0.60], tas: [0.74, 0.66, 0.52], kizil: [0.50, 0.085, 0.07], altin: [0.80, 0.58, 0.20], kiremit: [0.62, 0.30, 0.19], ahsap: [0.34, 0.215, 0.12],
  bronz: [0.30, 0.40, 0.33], granit: [0.62, 0.37, 0.31], su: [0.22, 0.46, 0.47], kum: [0.625, 0.462, 0.322], koyu: [0.115, 0.085, 0.065], mor: [0.33, 0.10, 0.30],
  mavi: [0.13, 0.27, 0.50], yesil: [0.17, 0.38, 0.20], beyaz: [0.86, 0.82, 0.72], tugla: [0.60, 0.36, 0.26],
};
export const ton = (k, f) => [k[0] * f, k[1] * f, k[2] * f];

export function malzemeler(D, o = {}) {
  const izler = new Izler({ kucuk: o.mobil });
  return {
    izler,
    mermer: boya({ ad: 'mermer', olcek: 0.30, firca: 0.26, leke: 0.40, tarama: 0.30 }),
    tas: boya({ ad: 'tas', tur: ['BLOK'], blok: [1.9, 0.8, 0.022, 1], olcek: 0.32, firca: 0.30, leke: 0.46, tarama: 0.35 }),
    orme: boya({ ad: 'orme', tur: ['BLOK'], blok: [0.92, 0.46, 0.03, 1], olcek: 0.55, firca: 0.46, leke: 0.55, tarama: 0.40 }),
    kiremit: boya({ ad: 'kiremit', tur: ['BLOK'], blok: [0.36, 0.62, 0.045, 0], olcek: 0.40, firca: 0.40, leke: 0.50 }),
    granit: boya({ ad: 'granit', tur: ['YAZI'], yazi: D.hiyero, yaziGuc: 0.58, olcek: 0.9, firca: 0.30, leke: 0.42, tarama: 0.30 }),
    kabartma: boya({ ad: 'kabartma', tur: ['KABARTMA'], yazi: D.kabartma, olcek: 0.5, firca: 0.24, leke: 0.30, tarama: 0.30 }),
    altin: boya({ ad: 'altin', olcek: 0.9, firca: 0.30, leke: 0.30, tarama: 0.30, parlak: [1.05, 0.74, 0.30, 14] }),
    bronz: boya({ ad: 'bronz', olcek: 0.9, firca: 0.45, leke: 0.60, parlak: [0.42, 0.40, 0.22, 18] }),
    bayrak: boya({ ad: 'bayrak', tur: ['BAYRAK', 'AMBLEM'], yazi: D.amblem, cift: true, olcek: 0.7, firca: 0.30, leke: 0.35 }),
    ahsap: boya({ ad: 'ahsap', olcek: 0.8, firca: 0.5, leke: 0.4 }),
    su: boya({ ad: 'su', tur: ['SU'], olcek: 0.3, firca: 0.2, leke: 0.2, tarama: 0, parlak: [0.9, 0.8, 0.6, 40] }),
    kum: boya({ ad: 'kum', tur: ['ZEMIN'], renk: R.kum, renk2: [0.38, 0.25, 0.145], tarama: 0.15, iz: izler }),
    kalabalik: boya({ ad: 'kalabalik', tur: ['KALABALIK', 'UZAK'], olcek: 0.8, firca: 0.30, leke: 0.20, tarama: 0.35, cizgi: 0.5 }),
    kalabalikYakin: boya({ ad: 'kalabalikYakin', tur: ['KALABALIK'], cift: 'duz', olcek: 0.8, firca: 0.30, leke: 0.20, tarama: 0.35, cizgi: 0.6 }),
    uzak: boya({ ad: 'uzak', olcek: 0.05, firca: 0.30, leke: 0.40, tarama: 0.10, cizgi: 0.6 }),
  };
}

/** Tribün çevresi: m modül no (0 kuzeybatı ucu → Sfendon → kuzeydoğu ucu), f modül içinde 0..1. Podyumun iç yüzünde nokta ve dışarı bakan yön. */
export function cerceve(m, f) {
  if (m < O.NDUZ) return { x: -O.YAR, z: O.ZK + (m + f) * O.MOD, nx: -1, nz: 0, yol: (m + f) * O.MOD };
  if (m < O.NDUZ + O.NYAY) { const a = Math.PI - (m - O.NDUZ + f) * Math.PI / O.NYAY; return { x: Math.cos(a) * O.YAR, z: O.ZC + Math.sin(a) * O.YAR, nx: Math.cos(a), nz: Math.sin(a), yol: O.NDUZ * O.MOD + (m - O.NDUZ + f) * Math.PI * O.YAR / O.NYAY }; }
  return { x: O.YAR, z: O.ZC - (m - O.NDUZ - O.NYAY + f) * O.MOD, nx: 1, nz: 0, yol: O.NDUZ * O.MOD + Math.PI * O.YAR + (m - O.NDUZ - O.NYAY + f) * O.MOD };
}
export const P = (s, d, h) => [s.x + s.nx * d, h, s.z + s.nz * d];
/** Gezinti yolu (kuşak): oturma sıralarını alt ve üst kata ayıran düz yol; bu sıra ve bir üstü basamak değildir. */
export const GEZI = 12;
export const katMi = (m) => m === O.KATM || m === O.KATM + 1;
export const yayMi = (m) => m >= O.NDUZ && m < O.NDUZ + O.NYAY;
/** Kapı olan modüller (podyumda kemerli geçit). */
export const KAPILAR = [10, 24, O.NDUZ + 6, O.NDUZ + O.NYAY + 8, O.NDUZ + O.NYAY + 27];

const k = f => ton(R.mermer, f), kt = f => ton(R.tas, f);
// Kesit: [iç yüzden uzaklık, yükseklik, renk0, renk1, malzeme]. Ardışık noktalar arasına yüz kurulur; yüz kesit yönünün soluna bakar.
const ANA = (() => {
  const p = [[-0.14, 0, kt(0.78), kt(0.95), 'tas'], [-0.14, 0.45, kt(0.98), null, 'tas'], [0, 0.45, kt(0.84), kt(1.0), 'tas'], [0, O.POD - 0.30, kt(0.74), null, 'tas'], [-0.16, O.POD - 0.30, kt(1.0), null, 'tas'], [-0.16, O.POD, kt(1.02), null, 'tas'],
    [-0.05, O.POD, kt(0.95), kt(1.02), 'tas'], [-0.05, O.POD + 0.95, kt(1.04), null, 'mer'], [0.27, O.POD + 0.95, k(0.84), k(0.70), 'mer'], [0.27, O.POD, k(0.80), k(0.88), 'mer']];
  for (let r = 0; r < O.SIRA; r++) {
    const d = O.YURU + r * O.BAS, h = O.POD + r * O.YUK;
    if (r === GEZI || r === GEZI + 1) continue;                                                       // gezinti yolu: üç basamak derinliğinde düz
    if (r === GEZI + 2) { p.push([d, O.POD + GEZI * O.YUK, k(0.88), k(1.0), 'mer'], [d, h + O.YUK, k(0.80), k(0.70), 'mer']); continue; }   // kuşak duvarı: üst katın önü
    p.push([d, h, k(0.50), k(0.62), 'mer'], [d, h + O.YUK, k(0.74), k(0.66), 'mer']);
  }
  p.push([O.DER, O.TEPE, k(0.82), k(0.76), 'mer'], [O.DER + O.GAL - 0.35, O.TEPE, k(0.72), k(0.9), 'mer'], [O.DER + O.GAL - 0.35, O.TEPE + 1.0, k(1.0), null, 'mer'], [O.DER + O.GAL, O.TEPE + 1.0, kt(0.95), kt(0.60), 'tas'], [O.DER + O.GAL, -14]);
  return p;
})();
const SH = O.TEPE + O.SUT;   // sütun üstü
const kiris = (d) => [[d, SH, k(0.70), k(0.92), 'mer'], [d, SH + 0.75, k(1.0), null, 'mer'], [d + 0.6, SH + 0.75, k(0.9), k(0.78), 'mer'], [d + 0.6, SH, k(0.58), null, 'mer'], [d, SH]];
const CATI = [[O.DER - 0.30, SH + 0.78, ton(R.ahsap, 1.1), null, 'ah'], [O.DER - 0.30, SH + 0.98, ton(R.kiremit, 1.05), ton(R.kiremit, 0.92), 'kir'], [O.DER + O.GAL + 0.45, SH + 2.15, ton(R.ahsap, 0.9), null, 'ah'], [O.DER + O.GAL + 0.45, SH + 1.95, ton(R.ahsap, 0.55), ton(R.ahsap, 0.75), 'ah'], [O.DER - 0.30, SH + 0.78]];

export function kesit(ors, a, b, prof) {
  for (let i = 0; i < prof.length - 1; i++) {
    const [d0, h0, k0, k1, mat] = prof[i], [d1, h1] = prof[i + 1]; if (!mat) continue;
    const dd = d1 - d0, dh = h1 - h0, l = Math.hypot(dd, dh); if (l < 1e-6) continue;
    const nd = -dh / l, nh = dd / l, mx = (a.nx + b.nx) / 2, mz = (a.nz + b.nz) / 2, yatay = Math.abs(dh) < Math.abs(dd), v0 = yatay ? d0 : h0, v1 = yatay ? d1 : h1, kk = k1 || k0;
    ors[mat].dort(P(a, d0, h0), P(b, d0, h0), P(b, d1, h1), P(a, d1, h1), [k0, k0, kk, kk], [mx * nd, nh, mz * nd], [[a.yol, v0], [b.yol, v0], [b.yol, v1], [a.yol, v1]]);
  }
}
/** Asılı bayrak: üst kenarı sabit, aşağı doğru esner (aRenk.a = esneklik). */
export function bayrakEkle(or, st, d, ust, en, boy, renk, o = {}) {
  const tx = st.nz, tz = -st.nx, nx = 4, ny = 7, g = [];
  for (let j = 0; j <= ny; j++) {
    const row = [];
    for (let i = 0; i <= nx; i++) {
      const s = (i / nx - 0.5) * en, yt = j / ny * boy, flex = Math.pow(j / ny, 1.3) * (o.esnek ?? 1), kk = j === ny ? R.altin : renk;
      row.push(or.v(st.x + st.nx * d + tx * s, ust - yt, st.z + st.nz * d + tz * s, [kk[0], kk[1], kk[2], flex], 1 - i / nx, 1 - (yt - (o.amblemUst ?? 0.25)) / en));
    }
    g.push(row);
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) or.i.push(g[j][i], g[j + 1][i], g[j + 1][i + 1], g[j][i], g[j + 1][i + 1], g[j][i + 1]);
}
/** Duvara kemerli açıklık: koyu iç + kemer taşları. N(s, h, d): duvar yüzünde yatay s, yükseklik h, yüzden dışarı d. ip: yüzün baktığı yön. */
export function kemerEkle(ors, N, ip, W, H, o = {}) {
  const yay = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; yay.push([Math.cos(a) * W, H + Math.sin(a) * W]); }
  const kenar = [[W, 0], ...yay, [-W, 0]], d = o.d ?? 0.03, kc = o.koyu || R.koyu, t = o.kalin ?? 0.19, kr = o.tasRenk || k(1.04);
  const U = q => [q[0] * (1 + t), q[1] <= 0 ? 0 : H + (q[1] - H) * (1 + t)];
  for (let i = 0; i < kenar.length - 1; i++) {
    const a = kenar[i], b = kenar[i + 1], m0 = N(0, H * 0.62, d), ua = U(a), ub = U(b);
    if (!o.bos) ors.tas.dort(m0, N(a[0], a[1], d), N(b[0], b[1], d), m0, [ton(kc, 0.7), kc, kc, ton(kc, 0.7)], ip);
    ors.mer.dort(N(a[0], a[1], d + 0.04), N(ua[0], ua[1], d + 0.04), N(ub[0], ub[1], d + 0.04), N(b[0], b[1], d + 0.04), kr, ip);
  }
}
function kapiEkle(ors, m) {
  const st = cerceve(m, 0.5), tx = st.nz, tz = -st.nx;
  kemerEkle(ors, (s, h, d) => [st.x - st.nx * d + tx * s, h, st.z - st.nz * d + tz * s], [-st.nx, 0, -st.nz], 1.4, 1.45, { d: 0.17 });
  ors.mer.kutu(st.x - st.nx * 0.24, 1.45 + 1.4 + 0.21, st.z - st.nz * 0.24, 0.34, 0.46, 0.12, k(1.08), { ry: Math.atan2(st.nx, st.nz) });
}

/** Seyircilerin tuttuğu flamalar: sırıkta dalgalanan düz bez. Takım bölümlerinde takım renginde ve sık, öbür yerlerde seyrek. */
const FLAMA = [R.mavi, R.yesil, R.kizil, R.beyaz, [0.62, 0.42, 0.12], [0.50, 0.20, 0.10]], FLAMA_BOLUM = { 13: 0, 14: 0, 15: 0, 16: 0, 17: 2, 18: 3, 19: 1, 20: 1, 21: 1, 22: 1 };
function flamaEkle(ors, m) {
  const tk = FLAMA_BOLUM[m], n = tk !== undefined ? 7 : 2; let t = m * 12.9898;
  const rs = () => { t += 1.7; const x = Math.sin(t * 43.3) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < n; i++) {
    let r = 2 + Math.floor(rs() * (O.SIRA - 4)); if (r === GEZI || r === GEZI + 1) r += 2;
    const st = cerceve(m, 0.1 + 0.8 * (i + rs() * 0.7) / n), d = O.YURU + r * O.BAS + 0.3, y0 = O.POD + (r + 1) * O.YUK + 0.9, boy = 2.5 + rs() * 0.9, tx = st.nz, tz = -st.nx;
    const renk = tk !== undefined && rs() < 0.85 ? FLAMA[tk] : FLAMA[Math.floor(rs() * FLAMA.length)], kc = ton(renk, 0.85 + rs() * 0.3), yon = rs() < 0.5 ? 1 : -1, en = 0.85 + rs() * 0.4, yuk = 0.55 + rs() * 0.2;
    const x0 = st.x + st.nx * d, z0 = st.z + st.nz * d, pp = P(st, d, y0 + boy / 2); ors.ah.kutu(pp[0], pp[1], pp[2], 0.045, boy, 0.045, ton(R.ahsap, 0.8));
    const g = [], nx = 4, ny = 2;
    for (let j = 0; j <= ny; j++) { const row = []; for (let a = 0; a <= nx; a++) { const s = a / nx * en * yon, yy = y0 + boy - 0.04 - j / ny * yuk * (1 - 0.25 * a / nx); row.push(ors.bay.v(x0 + tx * s, yy, z0 + tz * s, [kc[0], kc[1], kc[2], Math.pow(a / nx, 1.2) * 1.4], 0, 0)); } g.push(row); }
    for (let j = 0; j < ny; j++) for (let a = 0; a < nx; a++) ors.bay.i.push(g[j][a], g[j + 1][a], g[j + 1][a + 1], g[j][a], g[j + 1][a + 1], g[j][a + 1]);
  }
}

/** Malzeme başına bir şekil kurucu; orBas hepsini ağa çevirip gruba ekler. */
export const yeniOr = () => ({ tas: new Or(), mer: new Or(), kir: new Or(), ah: new Or(), bay: new Or(), alt: new Or(), bro: new Or(), su: new Or(), gra: new Or(), kab: new Or(), orm: new Or() });
const ESLE = { tas: 'tas', mer: 'mermer', kir: 'kiremit', ah: 'ahsap', bay: 'bayrak', alt: 'altin', bro: 'bronz', su: 'su', gra: 'granit', kab: 'kabartma', orm: 'orme' };
export function orBas(grup, ors, mal, ad) {
  for (const a in ors) { if (!ors[a].n) continue; const ag = new THREE.Mesh(ors[a].bitir(), mal[ESLE[a]]); ag.name = ad + '_' + a; if (a === 'bay' || a === 'su') ag.userData.golgesiz = true; grup.add(ag); }
}

/** Sütun: kaide, hafif şişkin gövde, başlık. */
export function sutunGeo(h = O.SUT, r = 0.275) {
  const o = new Or(), c = f => ton(R.mermer, f), s = r / 0.275;
  o.kutu(0, 0.06, 0, 0.74 * s, 0.12, 0.74 * s, c(0.9), { alt: 0.7 });
  o.torna(0, 0, 0, [[0.33 * s, 0.12], [0.35 * s, 0.18], [0.30 * s, 0.24], [0.33 * s, 0.30], [r, 0.36]], [c(0.8), c(0.95), c(0.8), c(0.95), c(0.9)], 12);
  o.torna(0, 0, 0, [[r, 0.36], [r * 0.985, h * 0.45], [r * 0.855, h - 0.62]], [c(0.88), c(1.0), c(0.96)], 12, { duz: false });
  o.torna(0, 0, 0, [[r * 0.855, h - 0.62], [0.26 * s, h - 0.56], [0.25 * s, h - 0.50], [0.36 * s, h - 0.22], [0.40 * s, h - 0.15]], [c(0.8), c(1.0), c(0.85), c(1.0), c(0.9)], 12);
  o.kutu(0, h - 0.075, 0, 0.84 * s, 0.15, 0.84 * s, c(1.0), { alt: 0.75 });
  return o.bitir();
}

/** Tribünler, podyum, galeri, çatı, bayraklar, zemin. Dönen: { grup, sutunlar: [[x,y,z],...] } */
export function tribunKur(mal) {
  const grup = new THREE.Group(); grup.name = 'tribun';
  const sutunlar = [];
  let ors = yeniOr();
  for (let m = 0; m < O.NM; m++) {
    const K = yayMi(m) ? 3 : 1, kat = katMi(m);
    for (let j = 0; j < K; j++) {
      const a = cerceve(m, j / K), b = cerceve(m, (j + 1) / K);
      kesit(ors, a, b, ANA);
      if (!kat) { kesit(ors, a, b, kiris(O.DER + 0.15)); kesit(ors, a, b, kiris(O.DER + O.GAL - 0.75)); kesit(ors, a, b, CATI); }
    }
    if (!kat) {
      // merdiven: modül başında ara basamaklar
      const st = cerceve(m, 0), ry = Math.atan2(st.nx, st.nz);
      for (let r = 0; r < O.SIRA; r++) {
        if (r === GEZI || r === GEZI + 1) continue;
        if (r === GEZI + 2) { const hg = O.POD + GEZI * O.YUK, dg = O.YURU + r * O.BAS; for (const [dd, yy] of [[0.48, 1], [0.16, 2]]) { const p = P(st, dg - dd, hg + yy * O.YUK / 2); ors.mer.kutu(p[0], p[1], p[2], 0.95, yy * O.YUK, 0.32, k(0.93), { ry, alt: 0.72 }); } continue; }   // kuşak duvarına çıkan iki basamak
        const p = P(st, O.YURU + r * O.BAS - O.BAS / 4, O.POD + r * O.YUK + O.YUK / 4); ors.mer.kutu(p[0], p[1], p[2], 0.95, O.YUK / 2, O.BAS / 2, k(0.93), { ry, alt: 0.72 });
      }
      // sütunlar: ön ve arka sıra
      for (const f of [0.125, 0.375, 0.625, 0.875]) { const s = cerceve(m, f); sutunlar.push(P(s, O.DER + 0.45, O.TEPE), P(s, O.DER + O.GAL - 0.45, O.TEPE)); }
      // bayraklar: podyumda ve galeride
      if (KAPILAR.includes(m)) kapiEkle(ors, m);
      else if (m % 2 === 1) bayrakEkle(ors.bay, cerceve(m, 0.5), -0.21, O.POD + 0.82, 1.8, 2.9, ton(R.kizil, 0.9 + 0.2 * ((m * 7) % 3) / 2));
      if (m % 2 === 0) bayrakEkle(ors.bay, cerceve(m, 0.5), O.DER + 0.08, SH - 0.05, 1.3, 3.5, ton(R.kizil, 1.0), { amblemUst: 0.6 });
      flamaEkle(ors, m);
    }
    if (m % 4 === 3 || m === O.NM - 1) { orBas(grup, ors, mal, 'tribun'); ors = yeniOr(); }
  }
  // sütunlar tek çizimde
  const sg = sutunGeo(), sm = new THREE.InstancedMesh(sg, mal.mermer, sutunlar.length), M = new THREE.Matrix4();
  sutunlar.forEach((p, i) => { M.makeTranslation(p[0], p[1], p[2]); sm.setMatrixAt(i, M); }); sm.instanceMatrix.needsUpdate = true; sm.name = 'sutunlar'; sm.computeBoundingSphere(); grup.add(sm);
  // zemin: yarış kumu
  const zo = new Or(); zo.dort([-O.YAR - 1, 0, O.ZK - 1], [O.YAR + 1, 0, O.ZK - 1], [O.YAR + 1, 0, O.ZC + O.YAR + 1], [-O.YAR - 1, 0, O.ZC + O.YAR + 1], [1, 1, 1], [0, 1, 0]);
  const zemin = new THREE.Mesh(zo.bitir(), mal.kum); zemin.name = 'zemin'; zemin.userData.golgesiz = true; grup.add(zemin);
  return { grup, sutunlar };
}
