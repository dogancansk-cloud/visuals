import * as THREE from 'three';
import { O } from './olcu.js';
import { Or, rastgele } from './geo.js';
import { cerceve, katMi, yayMi } from './dunya.js';

// Seyirciler: her tribün modülü tek çizim; yakındakiler ayrıntılı, uzaktakiler yalın.
// Oturan kişi basamağa gömülü durur, coşunca (arabalar yaklaşınca) ayağa kalkıp kol sallar (bkz. boya.js KALABALIK).

/** Ayakta duran yalın insan. aRenk: rgb ton, a parça (0 giysi, 1 ten, 2 saç). aKol: kol kalkınca köşenin ötelemesi. */
function kisiGeo(lod) {
  const o = new Or(), Gi = f => [f, f, f, 0], T = f => [f, f, f, 1], S = [1, 1, 1, 2], ez = new THREE.Matrix4().makeScale(1, 1, 0.62); let k0 = 0, k1 = 0;
  if (lod === 0) {
    o.kutu(0, 0.225, 0, 0.24, 0.45, 0.15, T(0.7), { alt: 0.8 });
    const i0 = o.isaret();
    o.torna(0, 0, 0, [[0.19, 0.42], [0.21, 0.62], [0.165, 0.90], [0.205, 1.12], [0.235, 1.33], [0.15, 1.44], [0.06, 1.48]], [Gi(0.5), Gi(0.6), Gi(0.68), Gi(0.86), Gi(1.0), Gi(1.0), Gi(0.95)], 6, { duz: false });
    o.donustur(i0, ez);
    o.kure(0, 1.585, 0.005, 0.118, T(1.0), 6, { sy: 1.15, halka: 3 });
    o.kure(0, 1.62, -0.035, 0.124, S, 6, { halka: 3 });
    k0 = o.isaret(); for (const s of [-1, 1]) o.kutu(s * 0.275, 1.12, 0, 0.085, 0.56, 0.095, T(0.9), { alt: 0.9 }); k1 = o.isaret();
  } else {
    const i0 = o.isaret();
    o.kare(0, 0.04, 0, 0.36, 1.36, 0.46, Gi(0.55), { k1: Gi(1.0), ust: false }); o.kare(0, 1.36, 0, 0.46, 1.47, 0.16, Gi(1.0));
    o.donustur(i0, ez);
    o.kutu(0, 1.59, 0, 0.20, 0.25, 0.20, T(0.95)); o.kutu(0, 1.735, -0.012, 0.22, 0.06, 0.22, S);
  }
  const g = o.bitir(), P = g.attributes.position, kol = new Float32Array(P.count * 3);
  for (let i = k0; i < k1; i++) { const w = THREE.MathUtils.clamp((1.40 - P.getY(i)) / 0.56, 0, 1); kol[i * 3] = Math.sign(P.getX(i)) * 0.10 * w; kol[i * 3 + 1] = 1.12 * w; kol[i * 3 + 2] = 0.06 * w; }
  g.setAttribute('aKol', new THREE.Float32BufferAttribute(kol, 3));
  return g;
}

const PAL = [[0.55, 0.50, 0.40], [0.47, 0.40, 0.30], [0.40, 0.31, 0.21], [0.32, 0.22, 0.14], [0.40, 0.19, 0.12], [0.28, 0.13, 0.09], [0.46, 0.36, 0.20], [0.21, 0.195, 0.17], [0.30, 0.32, 0.25], [0.25, 0.27, 0.34]];
const AGIR = [5, 5, 4, 3, 2.2, 1.2, 2, 1.5, 1.2, 0.9], TOP = AGIR.reduce((a, b) => a + b, 0);
/** Batı tribünde, Kathisma'nın karşısında takım bölümleri: mavi, kırmızı, beyaz, yeşil. */
const BOLUM = { 13: 0, 14: 0, 15: 0, 16: 0, 17: 2, 18: 3, 19: 1, 20: 1, 21: 1, 22: 1 };
const TAKIM = [[0.11, 0.22, 0.44], [0.14, 0.33, 0.17], [0.46, 0.09, 0.07], [0.74, 0.70, 0.60]];

export function kalabalikKur(mal) {
  const rnd = rastgele(11), grup = new THREE.Group(); grup.name = 'kalabalik';
  const g0 = kisiGeo(0), g1 = kisiGeo(1), parca = [], ARA = 0.50; let toplam = 0;
  const sec = () => { let r = rnd() * TOP; for (let i = 0; i < PAL.length; i++) { r -= AGIR[i]; if (r <= 0) return PAL[i]; } return PAL[0]; };
  for (let m = 0; m < O.NM; m++) {
    if (katMi(m)) continue;
    const yer = [], renk = [], ek = [], yay = yayMi(m), tk = BOLUM[m];
    const koy = (f, d, y, dus) => {
      const s = cerceve(m, f), c = tk !== undefined && rnd() < 0.72 ? TAKIM[tk] : sec(), p = 0.78 + rnd() * 0.44;
      yer.push(s.x + s.nx * d, y, s.z + s.nz * d, Math.atan2(-s.nx, -s.nz) + (rnd() - 0.5) * 0.6);
      renk.push(c[0] * p, c[1] * p, c[2] * p, rnd()); ek.push(rnd() * rnd(), 0.92 + rnd() * 0.16, dus, 0);
    };
    const boy = d => yay ? Math.PI * (O.YAR + d) / O.NYAY : O.MOD;
    for (let r = 0; r < O.SIRA; r++) {
      const d = O.YURU + r * O.BAS + 0.17, y = O.POD + (r + 1) * O.YUK, L = boy(d), n = Math.floor((L - 1.1) / ARA);
      for (let i = 0; i < n; i++) if (rnd() > 0.06) koy((0.55 + (i + 0.5 + (rnd() - 0.5) * 0.3) * (L - 1.1) / n) / L, d + (rnd() - 0.5) * 0.06, y, 0.80);
    }
    for (const [d, y, dolu, ar] of [[O.DER + 1.15, O.TEPE, 0.8, 0.6], [O.DER + 2.05, O.TEPE, 0.6, 0.6], [0.68, O.POD, 0.4, 0.6]]) {          // galeride ve korkuluk önünde ayaktakiler
      const L = boy(d), n = Math.floor(L / ar);
      for (let i = 0; i < n; i++) if (rnd() < dolu) koy((i + 0.5 + (rnd() - 0.5) * 0.4) / n, d + (rnd() - 0.5) * 0.2, y, 0);
    }
    const n = yer.length / 4, aY = new THREE.InstancedBufferAttribute(new Float32Array(yer), 4), aR = new THREE.InstancedBufferAttribute(new Float32Array(renk), 4), aE = new THREE.InstancedBufferAttribute(new Float32Array(ek), 4);
    const c = cerceve(m, 0.5), kure = new THREE.Sphere(new THREE.Vector3(c.x + c.nx * 10, 9, c.z + c.nz * 10), 17);
    const yap = (g, malz) => {
      const ig = new THREE.InstancedBufferGeometry(); ig.index = g.index;
      for (const a of ['position', 'normal', 'aRenk', 'aKol', 'uv']) ig.setAttribute(a, g.attributes[a]);
      ig.setAttribute('iYer', aY); ig.setAttribute('iRenk', aR); ig.setAttribute('iEk', aE); ig.instanceCount = n; ig.boundingSphere = kure;
      const ag = new THREE.Mesh(ig, malz); ag.userData.golgesiz = true; ag.matrixAutoUpdate = false; grup.add(ag); return ag;
    };
    parca.push({ m: kure.center, yakin: yap(g0, mal.kalabalikYakin), uzak: yap(g1, mal.kalabalik) }); toplam += n;
  }
  /** Kameraya göre ayrıntı düzeyini seçer. */
  const guncelle = (kam, sinir = 70) => { for (const p of parca) { const y = p.m.distanceToSquared(kam) < sinir * sinir; p.yakin.visible = y; p.uzak.visible = !y; } };
  return { grup, guncelle, toplam };
}
