import * as THREE from 'three';
import { O } from './olcu.js';
import { R, ton, kesit, yeniOr, orBas } from './dunya.js';
import { Or } from './geo.js';
const SAYAC = [];

// Spina: pistin ortasındaki alçak set ve üstündeki anıtlar. 540'lardaki hâli varsayıldı:
// Theodosius Dikilitaşı, üç başı yerinde Yılanlı Sütun, tunç kaplaması henüz olmayan Örme Dikilitaş,
// iki uçta üçer koni (meta), tur sayaçları (yumurtalar ve yunuslar), havuzlar ve heykeller.
const V = (x, y, z) => new THREE.Vector3(x, y, z), EKS = V(0, 1, 0);
export const yerM = (x, y, z, ry = 0, s = 1) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(EKS, ry), V(s, s, s));
const kt = f => ton(R.tas, f), km = f => ton(R.mermer, f);
export const MN = R.mermer.map(v => v / R.mermer[0]);     // gri tonlu hazır ağları mermere çevirir

function cevre() {
  const S = [], r = O.SP, NY = 16, L = O.SPG - O.SPK, NS = Math.round(L / 6); let yol = 0;
  const ek = (x, z, nx, nz) => { if (S.length) { const a = S[S.length - 1]; yol += Math.hypot(x - a.x, z - a.z); } S.push({ x, z, nx, nz, yol }); };
  for (let i = 0; i <= NS; i++) ek(-r, O.SPK + L * i / NS, 1, 0);
  for (let i = 1; i <= NY; i++) { const a = Math.PI * i / NY; ek(-Math.cos(a) * r, O.SPG + Math.sin(a) * r, Math.cos(a), -Math.sin(a)); }
  for (let i = 1; i <= NS; i++) ek(r, O.SPG - L * i / NS, -1, 0);
  for (let i = 1; i <= NY; i++) { const a = Math.PI * i / NY; ek(Math.cos(a) * r, O.SPK - Math.sin(a) * r, -Math.cos(a), Math.sin(a)); }
  return S;
}
// kesit: [yüzden içeri uzaklık, yükseklik, renk0, renk1, malzeme]
const DUVAR = [[-0.12, 0, kt(0.74), kt(0.92), 'tas'], [-0.12, 0.32, kt(1.0), null, 'tas'], [0, 0.32, kt(0.82), kt(1.0), 'tas'], [0, 1.26, kt(0.7), null, 'tas'],
  [-0.15, 1.26, km(1.02), null, 'mer'], [-0.15, O.SPY, kt(0.98), kt(0.90), 'tas'], [O.SP, O.SPY]];

function kaide(o, x, z, y, wx, wz, h) {
  o.tas.kutu(x, y + 0.11, z, wx + 0.5, 0.22, wz + 0.5, kt(0.96), { alt: 0.82 });
  o.mer.kutu(x, y + 0.22 + h / 2, z, wx, h, wz, km(1.0), { alt: 0.84 });
  o.mer.kutu(x, y + 0.22 + h + 0.07, z, wx + 0.18, 0.14, wz + 0.18, km(1.04), { alt: 0.86 });
  return y + h + 0.36;
}
function sutun(o, x, z, y, h, r = 0.3) {
  o.mer.kutu(x, y + 0.1, z, r * 2.9, 0.2, r * 2.9, km(0.95), { alt: 0.8 });
  o.mer.torna(x, y + 0.2, z, [[r * 1.15, 0], [r * 1.2, 0.08], [r, 0.2], [r * 0.97, h * 0.5], [r * 0.84, h - 0.4], [r * 0.9, h - 0.34], [r * 1.3, h - 0.1], [r * 1.35, h - 0.02]], km(1.0), 14, { duz: false });
  o.mer.kutu(x, y + 0.2 + h + 0.06, z, r * 3.0, 0.16, r * 3.0, km(1.03), { alt: 0.85 });
  return y + 0.2 + h + 0.14;
}
const heykel = (o, H, ad, mat, x, y, z, ry, s) => o[mat].ekle(H[ad], yerM(x, y, z, ry, s), mat === 'alt' ? ton(R.altin, 1.2) : mat === 'bro' ? ton(R.bronz, 1.25) : MN);

function dikilitas(o) {
  let y = O.SPY;
  o.tas.kutu(0, y + 0.16, 0, 4.7, 0.32, 4.7, kt(0.95), { alt: 0.8 }); y += 0.32;
  o.tas.kutu(0, y + 0.14, 0, 4.1, 0.28, 4.1, kt(1.0), { alt: 0.85 }); y += 0.28;
  o.mer.kare(0, y, 0, 3.5, y + 1.25, 3.44, km(0.86), { k1: km(1.0) }); y += 1.25;
  o.mer.kutu(0, y + 0.09, 0, 3.7, 0.18, 3.7, km(1.04), { alt: 0.85 }); y += 0.18;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) o.mer.kutu(sx * 1.08, y + 0.24, sz * 1.08, 0.6, 0.48, 0.6, ton(R.granit, 0.9));
  y += 0.48;
  o.kab.kare(0, y, 0, 2.9, y + 2.45, 2.86, km(0.98), { tekUv: true }); y += 2.45;          // kabartmalı kaide
  o.mer.kutu(0, y + 0.1, 0, 3.1, 0.2, 3.1, km(1.04), { alt: 0.85 }); y += 0.2;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) o.bro.kutu(sx * 0.80, y + 0.2, sz * 0.80, 0.46, 0.4, 0.46, ton(R.bronz, 0.9));
  y += 0.4;
  o.gra.kare(0, y, 0, 2.06, y + 17.6, 1.42, ton(R.granit, 0.95), { yuzUv: true, ust: false, k1: ton(R.granit, 1.05) }); y += 17.6;
  o.mer.kare(0, y, 0, 1.42, y + 1.25, 0.03, ton(R.granit, 1.0), { k1: ton(R.granit, 1.15) });
}
function orme(o, z) {
  let y = O.SPY;
  o.tas.kutu(0, y + 0.17, z, 5.0, 0.34, 5.0, kt(0.95), { alt: 0.8 }); y += 0.34;
  o.tas.kutu(0, y + 0.17, z, 4.3, 0.34, 4.3, kt(1.0), { alt: 0.85 }); y += 0.34;
  o.mer.kare(0, y, z, 3.5, y + 1.9, 3.4, km(0.86), { k1: km(1.0) }); y += 1.9;
  o.mer.kutu(0, y + 0.1, z, 3.7, 0.2, 3.7, km(1.04), { alt: 0.85 }); y += 0.2;
  o.orm.kare(0, y, z, 2.9, y + 26.2, 1.55, ton(R.tas, 0.86), { ust: false, k1: ton(R.tas, 0.98) }); y += 26.2;
  o.orm.kare(0, y, z, 1.55, y + 1.5, 0.04, ton(R.tas, 0.95));
}
/** Yılanlı Sütun: birbirine dolanan üç yılan; tepede üç baş dışarı açılır. */
function yilanli(o, z0) {
  const y0 = O.SPY;
  o.mer.torna(0, y0, z0, [[0.98, 0], [0.98, 0.24], [0.80, 0.28], [0.80, 0.50], [0.72, 0.54]], km(0.97), 20, { kapak: true, ur: 0.9 });
  const yb = y0 + 0.54, H = 5.5, TUR = 8.5, N = 170, UC = 16;
  for (let s = 0; s < 3; s++) {
    const f0 = s * 2 * Math.PI / 3, yol = []; let a = 0;
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = Math.max(0, (t - 0.85) / 0.15), g = t < 0.85 ? t : 0.85 + 0.15 * (u - u * u / 2), r = 0.19 - 0.035 * t;
      a = f0 + g * TUR * 2 * Math.PI; yol.push([Math.cos(a) * r, yb + t * H, z0 + Math.sin(a) * r]);
    }
    const cx = Math.cos(a), cz = Math.sin(a);
    const egri = new THREE.CatmullRomCurve3([[0.155, 0], [0.19, 0.36], [0.40, 0.74], [0.78, 0.88], [1.08, 0.76]].map(p => V(cx * p[0], yb + H + p[1], z0 + cz * p[0])));
    for (const p of egri.getPoints(UC).slice(1)) yol.push([p.x, p.y, p.z]);
    const fs = N / (N + UC);
    o.bro.boru(yol, f => f < fs ? 0.185 - 0.035 * f / fs : 0.15 - 0.05 * (f - fs) / (1 - fs), f => ton(R.bronz, 0.82 + 0.3 * Math.abs(Math.sin(f * 61 + s))), 7);
    const E = V(cx * 1.08, yb + H + 0.76, z0 + cz * 1.08), X = V(cx * 0.92, -0.39, cz * 0.92).normalize(), Z = V(-cz, 0, cx), Y = new THREE.Vector3().crossVectors(Z, X);
    const kafa = (ileri, asagi, sx, sy, sz, egim, r) => {
      const i0 = o.bro.isaret(); o.bro.kure(0, 0, 0, r, ton(R.bronz, 1.05), 10);
      const Xe = X.clone().applyAxisAngle(Z, egim), Ye = new THREE.Vector3().crossVectors(Z, Xe);
      o.bro.donustur(i0, new THREE.Matrix4().makeBasis(Xe.multiplyScalar(sx), Ye.multiplyScalar(sy), Z.clone().multiplyScalar(sz)).setPosition(E.clone().addScaledVector(X, ileri).addScaledVector(Y, -asagi)));
    };
    kafa(0.20, 0, 2.4, 0.62, 1.15, 0, 0.125); kafa(0.16, 0.10, 2.0, 0.36, 0.9, -0.42, 0.115);        // üst çene, açık alt çene
  }
}
function meta(o, zc, yon) {
  const y0 = O.SPY, zm = zc + yon * 0.5;
  o.mer.torna(0, y0, zm, [[2.75, 0], [2.75, 0.34], [2.6, 0.40], [2.6, 0.62]], km(0.97), 28, { kapak: true, ur: 2.7 });
  for (let i = 0; i < 3; i++) {
    const a = Math.PI / 2 * yon + i * 2 * Math.PI / 3, x = Math.cos(a) * 1.5, z = zm + Math.sin(a) * 1.5, y = y0 + 0.62;
    o.mer.torna(x, y, z, [[0.66, 0], [0.70, 0.10], [0.60, 0.22], [0.62, 0.55], [0.56, 1.6], [0.44, 3.0], [0.30, 4.2], [0.20, 4.9]], [km(0.85), km(0.95), km(0.85), km(1.0), km(1.0), km(1.02), km(1.04), km(1.0)], 14, { duz: false });
    o.alt.torna(x, y, z, [[0.20, 4.9], [0.27, 5.0], [0.24, 5.2], [0.12, 5.5], [0.0, 5.62]], R.altin, 10, { duz: false });
    o.alt.torna(x, y, z, [[0.615, 0.55], [0.65, 0.62], [0.61, 0.70]], R.altin, 14);
    o.alt.torna(x, y, z, [[0.445, 2.95], [0.48, 3.02], [0.44, 3.10]], R.altin, 14);
  }
}
function sayac(o, z0, tur) {
  const y0 = O.SPY, h = 3.3;
  for (const dz of [-2.0, 2.0]) sutun(o, 0, z0 + dz, y0, h, 0.22);
  const yk = y0 + 0.2 + h + 0.14, yt = yk + 0.26;
  o.mer.kutu(0, yk + 0.13, z0, 0.6, 0.26, 4.9, km(1.02), { alt: 0.85 });
  for (let i = 0; i < 7; i++) {
    const z = z0 - 1.8 + i * 0.6;
    const g = new Or();                                         // her yumurta / yunus ayrı ağ: tur bitince iner ya da başını eğer
    if (tur === 'yumurta') { g.torna(0, 0, 0, [[0.06, 0], [0.10, 0.05], [0.05, 0.11]], km(0.9), 8); g.kure(0, 0.31, 0, 0.16, km(1.1), 10, { sy: 1.3 }); }
    else {
      const yol = []; for (let j = 0; j <= 9; j++) { const a = -0.75 + j / 9 * 2.75; yol.push([-Math.cos(a) * 0.30, 0.28 + Math.sin(a) * 0.30, 0]); }
      g.boru(yol, t => 0.035 + 0.085 * Math.pow(Math.sin(Math.PI * (0.10 + 0.82 * t)), 0.8), ton(R.altin, 1.1), 8);
      g.torna(0, 0, 0, [[0.07, 0], [0.05, 0.16]], ton(R.altin, 0.9), 8);
    }
    SAYAC.push({ g, y: yt, z, tur });
  }
}
function havuz(o, z0, L) {
  const y0 = O.SPY, w = 4.6, h = 0.46, ys = y0 + 0.30;
  for (const [cx, cz, sx, sz] of [[-w / 2, z0, 0.32, L + 0.32], [w / 2, z0, 0.32, L + 0.32], [0, z0 - L / 2, w, 0.32], [0, z0 + L / 2, w, 0.32]]) o.mer.kutu(cx, y0 + h / 2, cz, sx, h, sz, km(1.0), { alt: 0.82 });
  o.su.dort([-w / 2, ys, z0 - L / 2], [w / 2, ys, z0 - L / 2], [w / 2, ys, z0 + L / 2], [-w / 2, ys, z0 + L / 2], R.su, [0, 1, 0]);
}

/** H: { At, Toga, Zafer } heykel ağları. */
export function spinaKur(mal, H) {
  const grup = new THREE.Group(); grup.name = 'spina'; const o = yeniOr(), S = cevre(), y0 = O.SPY, B = -Math.PI / 2, D = Math.PI / 2; let y;
  for (let i = 0; i < S.length - 1; i++) kesit(o, S[i], S[i + 1], DUVAR);
  meta(o, O.SPK, -1); meta(o, O.SPG, 1);
  dikilitas(o); yilanli(o, O.YILANLI); orme(o, O.ORME);
  y = kaide(o, 0, -45, y0, 1.5, 4.6, 1.5); heykel(o, H, 'At', 'bro', 0, y, -45, Math.PI, 1.3);
  sayac(o, -31, 'yumurta');
  y = kaide(o, 0, -17, y0, 1.5, 1.5, 1.7); heykel(o, H, 'Toga', 'bro', 0, y, -17, B, 1.4);
  y = sutun(o, 0, 15, y0, 6.2, 0.36); heykel(o, H, 'Zafer', 'alt', 0, y, 15, B, 1.3);
  havuz(o, 25.5, 8);
  y = kaide(o, 0, 50, y0, 1.5, 1.5, 1.7); heykel(o, H, 'Toga', 'alt', 0, y, 50, D, 1.4);
  y = kaide(o, 0, 61, y0, 1.5, 4.6, 1.5); heykel(o, H, 'At', 'bro', 0, y, 61, 0, 1.3);
  y = kaide(o, 0, 88, y0, 1.5, 1.5, 1.9); heykel(o, H, 'Zafer', 'bro', 0, y, 88, B, 1.45);
  havuz(o, 101, 10);
  y = sutun(o, 0, 114, y0, 5.4, 0.34); heykel(o, H, 'Toga', 'bro', 0, y, 114, B, 1.3);
  y = kaide(o, 0, 126, y0, 1.5, 4.6, 1.5); heykel(o, H, 'At', 'alt', 0, y, 126, 0, 1.3);
  sayac(o, 140, 'yunus');
  y = kaide(o, 0, 154, y0, 1.6, 1.6, 2.0); heykel(o, H, 'Zafer', 'alt', 0, y, 154, B, 1.5);
  y = kaide(o, 0, 166, y0, 1.5, 1.5, 1.6); heykel(o, H, 'Toga', 'bro', 0, y, 166, D, 1.35);
  y = sutun(o, 0, 178, y0, 6.0, 0.36); heykel(o, H, 'Zafer', 'alt', 0, y, 178, B, 1.25);
  y = kaide(o, 0, 187, y0, 1.4, 1.4, 1.4); heykel(o, H, 'Toga', 'bro', 0, y, 187, B, 1.3);
  orBas(grup, o, mal, 'spina');
  grup.userData.sayac = { yumurta: [], yunus: [] };
  for (const p of SAYAC) { const m = new THREE.Mesh(p.g.bitir(), p.tur === 'yumurta' ? mal.mermer : mal.altin); m.position.set(0, p.y, p.z); m.castShadow = true; grup.userData.sayac[p.tur].push(m); }
  SAYAC.length = 0;
  return grup;
}
