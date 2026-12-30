import * as THREE from 'three';
import { O } from './olcu.js';
import { Or, rastgele } from './geo.js';
import { cerceve, katMi, yayMi, GEZI } from './dunya.js';

// Seyirciler: her tribün modülü tek çizim; yakındakiler ayrıntılı, uzaktakiler yalın.
// Oturan kişi basamağa gömülü durur; arabalar yaklaşınca onlara döner, ayağa kalkar, kol ve mendil sallar (bkz. boya.js KALABALIK).
// Köşe rengi: rgb ton, a parça (0 giysi, 1 ten, 2 saç ya da baş örtüsü, 3 pelerin, 4 mendil). aKol: kol kalkınca köşenin ötelemesi.

/** Ayakta duran insan. lod 0: yakın (gövde, pelerin, baş, kollar, mendil), lod 1: uzak (yalın gövde, baş, iki kol şeridi). */
function kisiGeo(lod) {
  const o = new Or(), P = (f, p) => [f, f, f, p], ez = new THREE.Matrix4().makeScale(1, 1, 0.62); let k0 = 0, k1 = 0, m0 = 0;
  if (lod === 0) {
    const i0 = o.isaret();
    o.torna(0, 0, 0, [[0.17, 0.40], [0.20, 0.62], [0.168, 0.90], [0.212, 1.12], [0.245, 1.335], [0.15, 1.44], [0.07, 1.485]], [P(0.5, 0), P(0.6, 0), P(0.7, 0), P(0.88, 0), P(1.0, 0), P(1.0, 0), P(0.95, 0)], 7, { duz: false });
    o.torna(0, 0, 0, [[0.19, 0.84], [0.232, 1.12], [0.262, 1.345], [0.16, 1.455]], [P(0.62, 3), P(0.85, 3), P(1.0, 3), P(0.95, 3)], 5, { duz: false, a0: -0.5, a1: 2.3 });   // pelerin: bir omuzdan inen yarım kabuk
    o.donustur(i0, ez);
    o.kutu(0, 0.21, 0.02, 0.26, 0.42, 0.17, P(0.72, 1), { alt: 0.8 });           // bacaklar (ayağa kalkınca görünür)
    o.kure(0, 1.585, 0.008, 0.112, P(1.0, 1), 6, { sy: 1.16, halka: 3 });        // baş
    o.kure(0, 1.618, -0.032, 0.121, P(1.0, 2), 5, { sy: 1.05, halka: 3 });      // saç ya da örtü
    k0 = o.isaret();
    for (const s of [-1, 1]) { o.kare(s * 0.268, 1.07, 0, 0.085, 1.36, 0.105, P(0.86, 0), { ust: false }); o.kare(s * 0.272, 0.80, 0.02, 0.062, 1.07, 0.078, P(0.92, 1), { ust: false }); }
    k1 = o.isaret();
    m0 = o.isaret(); for (const [u, w] of [[-0.02, 0.0], [0.24, 0.02], [0.26, 0.20], [0.0, 0.17]]) o.v(-0.272, 0.82, 0.02, P(1.0, 4), u, w);     // mendil: elde toplu durur, kol kalkınca açılır (uv: açılım)
    o.i.push(m0, m0 + 1, m0 + 2, m0, m0 + 2, m0 + 3);
  } else return uzakGeo();
  const g = o.bitir(), A = g.attributes.position, kol = new Float32Array(A.count * 3);
  for (let i = k0; i < A.count; i++) { if (i >= k1 && i < m0) continue; const w = i >= m0 ? 1 : THREE.MathUtils.clamp((1.40 - A.getY(i)) / 0.56, 0, 1); kol[i * 3] = Math.sign(A.getX(i)) * 0.10 * w; kol[i * 3 + 1] = 1.12 * w; kol[i * 3 + 2] = 0.06 * w; }
  g.setAttribute('aKol', new THREE.Float32BufferAttribute(kol, 3));
  for (let i = m0; i < A.count; i++) g.attributes.normal.setXYZ(i, 0, 0.35, 0.94);     // mendil elde topluyken yüzü yoktur; normali elle
  return g;
}
/** Uzaktaki yalın insan: 36 köşe, 38 üçgen. Köşeler paylaşılır (on binlerce kişide köşe sayısı kadar hesap yapılır); köşeli gövde ışıkta yuvarlak dursun diye normaller yuvarlaktır. */
function uzakGeo() {
  const p = [], c = [], n = [], kol = [], idx = [], t = new THREE.Vector3();
  const v = (x, y, z, f, parca, k, nx, ny, nz) => { t.set(nx, ny, nz).normalize(); p.push(x, y, z); c.push(f, f, f, parca); n.push(t.x, t.y, t.z); kol.push(Math.sign(x) * 0.10 * k, 1.12 * k, 0.06 * k); return p.length / 3 - 1; };
  const halka = (w, d, y, f, parca, ny) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => v(a * w, y, b * d, f, parca, 0, a * w, ny, b * d * 1.7));
  const bag = (a, b) => { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; idx.push(a[i], b[i], b[j], a[i], b[j], a[j]); } };
  const g0 = halka(0.18, 0.112, 0.04, 0.55, 0, 0.04), g1 = halka(0.23, 0.143, 1.36, 1.0, 0, 0.10), g2 = halka(0.08, 0.05, 1.47, 1.0, 0, 0.30); bag(g0, g1); bag(g1, g2);             // gövde, omuz
  const b0 = halka(0.095, 0.095, 1.47, 0.95, 1, -0.10), b1 = halka(0.095, 0.095, 1.69, 0.95, 1, 0.06); bag(b0, b1);                                                             // baş
  const s0 = halka(0.108, 0.108, 1.685, 1.0, 2, 0.02), s1 = halka(0.09, 0.09, 1.765, 1.0, 2, 0.22); bag(s0, s1); idx.push(s1[0], s1[2], s1[1], s1[0], s1[3], s1[2]);            // saç ya da örtü
  for (const s of [-1, 1]) {                                                                                                                                                     // kollar: öne bakan iki şerit
    const a = v(s * 0.215, 0.82, 0.10, 0.9, 1, 1, 0, 0.2, 1), b = v(s * 0.305, 0.82, 0.10, 0.9, 1, 1, 0, 0.2, 1), e = v(s * 0.31, 1.34, 0.06, 0.9, 0, 0.107, 0, 0.2, 1), d = v(s * 0.225, 1.34, 0.06, 0.9, 0, 0.107, 0, 0.2, 1);
    if (s > 0) idx.push(a, b, e, a, e, d); else idx.push(a, e, b, a, d, e);
  }
  const g = new THREE.BufferGeometry(), F = (a, k) => new THREE.Float32BufferAttribute(a, k);
  g.setAttribute('position', F(p, 3)); g.setAttribute('normal', F(n, 3)); g.setAttribute('aRenk', F(c, 4)); g.setAttribute('aKol', F(kol, 3)); g.setAttribute('uv', F(new Array(p.length / 3 * 2).fill(0), 2)); g.setIndex(idx);
  return g;
}

// Giysi renkleri (doğrusal): boyasız yün ve keten çoğunlukta; aşı sarısı, safran, kiremit, kök boya kırmızısı, çivit, çimen yeşili, mor araya serpilir.
const PAL = [[0.60, 0.55, 0.44], [0.70, 0.67, 0.58], [0.52, 0.44, 0.32], [0.42, 0.33, 0.23], [0.30, 0.215, 0.14], [0.36, 0.34, 0.31],        // 0-5 boyasız: yün, keten, deve tüyü, kahve, koyu kahve, kül
  [0.55, 0.40, 0.16], [0.60, 0.39, 0.11], [0.48, 0.22, 0.12], [0.46, 0.11, 0.085], [0.33, 0.065, 0.07], [0.52, 0.31, 0.27],                         // 6-11 aşı sarısı, safran, kiremit, kök kırmızısı, şarap, gül kurusu
  [0.27, 0.40, 0.52], [0.12, 0.185, 0.36], [0.15, 0.33, 0.31], [0.20, 0.35, 0.17], [0.31, 0.33, 0.16], [0.28, 0.15, 0.29]];                         // 12-17 gök mavisi, çivit, yeşim, çimen, zeytin, mor
const AGIR = [6, 6, 4, 3, 2, 1.6, 2.2, 1.2, 2.2, 2.0, 1.0, 1.0, 1.7, 1.1, 0.7, 1.4, 1.0, 0.35], TOP = AGIR.reduce((a, b) => a + b, 0);
const CANLI = [1, 1, 0, 6, 7, 8, 9, 9, 10, 11, 12, 12, 13, 14, 15, 16];              // pelerin ve örtüde ağır basan renkler (beyaz örtü çok)
/** Batı tribünde, Kathisma'nın karşısında takım bölümleri: mavi, kırmızı, beyaz, yeşil. */
const BOLUM = { 13: 0, 14: 0, 15: 0, 16: 0, 17: 2, 18: 3, 19: 1, 20: 1, 21: 1, 22: 1 };
const TAKIM = [[0.10, 0.205, 0.43], [0.12, 0.32, 0.15], [0.45, 0.08, 0.06], [0.76, 0.73, 0.64]];

export function kalabalikKur(mal) {
  const rnd = rastgele(11), grup = new THREE.Group(); grup.name = 'kalabalik';
  const g0 = kisiGeo(0), g1 = kisiGeo(1), parca = [], ARA = 0.50; let toplam = 0;
  const sec = () => { let r = rnd() * TOP; for (let i = 0; i < PAL.length; i++) { r -= AGIR[i]; if (r <= 0) return PAL[i]; } return PAL[0]; };
  for (let m = 0; m < O.NM; m++) {
    if (katMi(m)) continue;
    const yer = [], renk = [], renk2 = [], ek = [], yay = yayMi(m), tk = BOLUM[m];
    const koy = (f, d, y, dus) => {
      const s = cerceve(m, f), tak = tk !== undefined, c = tak && rnd() < 0.22 ? TAKIM[tk] : sec(), p = 0.80 + rnd() * 0.40, p2 = 0.85 + rnd() * 0.3;
      // ikinci renk: pelerin, baş örtüsü ve mendil. Takım bölümünde çoğu kez takım rengi; pelerinsizde giysiyle aynı (görünmez).
      const c2 = tak && rnd() < 0.34 ? TAKIM[tk] : rnd() < 0.42 ? PAL[CANLI[Math.floor(rnd() * CANLI.length)]] : c;
      yer.push(s.x + s.nx * d, y, s.z + s.nz * d, Math.atan2(-s.nx, -s.nz) + (rnd() - 0.5) * 0.6);
      renk.push(c[0] * p, c[1] * p, c[2] * p, rnd()); const cocuk = rnd() < 0.06, ayak = dus > 0 && rnd() < 0.05;                // yüzde altısı çocuk; birkaçı yarışı ayakta izler
      renk2.push(c2[0] * p2, c2[1] * p2, c2[2] * p2, rnd() < 0.30 ? 1 : 0); ek.push(rnd() * rnd(), cocuk ? 0.66 + rnd() * 0.14 : 0.90 + rnd() * 0.18, ayak ? 0.18 : cocuk ? dus * 0.72 : dus, 0);
    };
    const boy = d => yay ? Math.PI * (O.YAR + d) / O.NYAY : O.MOD;
    for (let r = 0; r < O.SIRA; r++) {
      if (r === GEZI || r === GEZI + 1) continue;                                 // gezinti yolunda oturulmaz
      const d = O.YURU + r * O.BAS + 0.17, y = O.POD + (r + 1) * O.YUK, L = boy(d), n = Math.floor((L - 1.1) / ARA);
      for (let i = 0; i < n; i++) if (rnd() > 0.09) koy((0.55 + (i + 0.5 + (rnd() - 0.5) * 0.3) * (L - 1.1) / n) / L, d + (rnd() - 0.5) * 0.06, y, 0.80);
    }
    for (const [d, y, dolu, ar] of [[O.DER + 1.15, O.TEPE, 0.8, 0.6], [O.DER + 2.05, O.TEPE, 0.6, 0.6], [0.68, O.POD, 0.4, 0.6], [O.YURU + (GEZI + 0.9) * O.BAS, O.POD + GEZI * O.YUK, 0.22, 0.7], [O.YURU + (GEZI + 1.6) * O.BAS, O.POD + GEZI * O.YUK, 0.16, 0.7]]) {          // galeride, korkuluk önünde ve gezinti yolunda ayaktakiler
      const L = boy(d), n = Math.floor(L / ar);
      for (let i = 0; i < n; i++) if (rnd() < dolu) koy((i + 0.5 + (rnd() - 0.5) * 0.4) / n, d + (rnd() - 0.5) * 0.2, y, 0);
    }
    const n = yer.length / 4, I = a => new THREE.InstancedBufferAttribute(new Float32Array(a), 4), aY = I(yer), aR = I(renk), aR2 = I(renk2), aE = I(ek);
    const c = cerceve(m, 0.5), kure = new THREE.Sphere(new THREE.Vector3(c.x + c.nx * 10, 9, c.z + c.nz * 10), 17);
    const yap = (g, malz) => {
      const ig = new THREE.InstancedBufferGeometry(); ig.index = g.index;
      for (const a of ['position', 'normal', 'aRenk', 'aKol', 'uv']) ig.setAttribute(a, g.attributes[a]);
      ig.setAttribute('iYer', aY); ig.setAttribute('iRenk', aR); ig.setAttribute('iRenk2', aR2); ig.setAttribute('iEk', aE); ig.instanceCount = n; ig.boundingSphere = kure;
      const ag = new THREE.Mesh(ig, malz); ag.userData.golgesiz = true; ag.matrixAutoUpdate = false; grup.add(ag); return ag;
    };
    parca.push({ m: kure.center, yakin: yap(g0, mal.kalabalikYakin), uzak: yap(g1, mal.kalabalik) }); toplam += n;
  }
  /** Kameraya göre ayrıntı düzeyini seçer. */
  const guncelle = (kam, sinir = 70) => { for (const p of parca) { const y = p.m.distanceToSquared(kam) < sinir * sinir; p.yakin.visible = y; p.uzak.visible = !y; } };
  return { grup, guncelle, toplam };
}
