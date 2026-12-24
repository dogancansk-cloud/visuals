// Dolmabahçe Sarayı: ../../dolmabahce/ sayfasındaki modelin harita hâli. Aynı yapı kodu az ayrıntıyla (q = 1) çalışır; fotoğraf dokularının yerine ortalama renkleri konur.
// Saray çerçevesi (u, v) → harita (x, z): x = 1809,6 + u·cos − v·sin, z = −1726,5 + u·sin + v·cos (−20,613°). Araziyi ve veriyi tools/dolmabahce2_patch.py hazırlar; D = data/yapi.json → dolma.
import { Kit, SARAY, MZ } from '../../dolmabahce/src/kit.js?v=20261224c';
import { YAPI, PEMBE } from '../../dolmabahce/src/veri.js?v=20261224c';
import { R, Z0 } from '../../dolmabahce/src/ortak.js?v=20261224c';
import { duvarlar, parmaklik } from '../../dolmabahce/src/rihtim.js?v=20261224c';
import { kuguCesme } from '../../dolmabahce/src/bahce.js?v=20261224c';
const UP = 0.28, PI = Math.PI;      // harita arazisi 1,6 m'de; döşemeler onun üstünde kalsın
// malzeme → çarpan (m) ya da sabit renk (s)
const M = { [MZ.TAS]: { m: 1.13 }, [MZ.BOSAJ]: { m: 1.12 }, [MZ.SIVA]: { m: 1.12 }, [MZ.MERMER]: { m: 1.08 }, [MZ.KESME]: { m: 1.05 }, [MZ.DAMAR]: { m: 1.1 }, [MZ.CAM]: { s: [52, 60, 70] }, [MZ.PENC]: { s: [84, 78, 74] }, [MZ.YELPAZE]: { s: [92, 88, 84] }, [MZ.KAFESB]: { m: 0.62 }, [MZ.YILDIZ]: { m: 0.82 }, [MZ.BABA]: { m: 0.8 }, [MZ.YIV]: { m: 1.05 }, [MZ.DENTIL]: { m: 0.96 }, [MZ.CIM]: { s: [118, 146, 74] }, [MZ.CIT]: { s: [74, 104, 52] }, [MZ.CICEK]: { s: [176, 96, 84] }, [MZ.SU]: { s: [70, 128, 134] }, [MZ.ASFALT]: { m: 1.0 }, [MZ.ALTIN]: { s: [206, 172, 96] } };
const YOK = new Set(['rihtim', 'duvarlar', 'selamlikBahcesi', 'denizBahcesi', 'haremBahcesi', 'kuslukBahcesi', 'veliahtBahcesi', 'eskiAcik', 'saatKulesi', 'cami', 'muvakkithane']);      // bunlar burada sadeleştirilir ya da haritada zaten var
// tekrar eden parçaların sade hâlleri: [x, y, z, açı, s, sy, su]
const T = [MZ.TAS, 218, 210, 194], TB = [MZ.TAS, 224, 221, 212], DM = [MZ.DUZ, 206, 206, 200], ku = (k, r, y0, r1, y1, K) => k.torna(0, 0, [[r, y0], [r1, y1]], K, 4, { sm: false, a0: PI / 4, a1: PI / 4 + 2 * PI });
const vazo = (K) => (k) => { ku(k, 0.3, 0, 0.18, 0.3, K); ku(k, 0.2, 0.3, 0.5, 0.75, K); ku(k, 0.5, 0.75, 0.12, 1.75, K); };
const SADE = {
  vazo: vazo([MZ.TAS, 176, 168, 152]), vazoB: vazo(TB), babav: (k) => k.at(0, 0, 0, 5.4, vazo(TB)), babak: (k) => { ku(k, 0.16, 5.4, 0.16, 6.1, TB); ku(k, 0.1, 6.1, 0.4, 6.42, [MZ.DUZ, 240, 236, 220]); ku(k, 0.4, 6.42, 0.06, 6.8, [MZ.DUZ, 240, 236, 220]); },
  baba: (k) => { k.box(-0.62, 0.62, -0.2, 1.1, -0.62, 0.62, R.GRI); k.box(-0.46, 0.46, 1.1, 4.4, -0.46, 0.46, TB); k.box(-0.66, 0.66, 4.4, 4.75, -0.66, 0.66, TB, ''); ku(k, 0.66, 4.75, 0.3, 5.4, TB); },
  panel: (k) => { for (const y of [0.1, 0.5]) k.box(-4, 4, y, y + 0.08, -0.04, 0.04, DM, 'bwe'); const N = 10, h = (s) => 1.5 + 1.1 * (2 * Math.abs(s / 4) - 1) ** 2; for (let i = 0; i < N; i++) { const a = -4 + (8 * i) / N, b = a + 8 / N; for (const z of [-1, 1]) k.quad([a, h(a) - 0.07, 0.03 * z], [b, h(b) - 0.07, 0.03 * z], [b, h(b) + 0.07, 0.03 * z], [a, h(a) + 0.07, 0.03 * z], DM, [0, 0, z]); k.box(a - 0.035, a + 0.035, 0.5, h(a), -0.03, 0.03, DM, 'tb'); } k.box(-0.06, 0.06, 0, 3.0, -0.06, 0.06, DM); },
  kapak: (k) => { for (const z of [-1, 1]) k.quad([-0.5, 0, 0.03 * z], [0.5, 0, 0.03 * z], [0.5, 3.96, 0.03 * z], [-0.5, 3.96, 0.03 * z], [MZ.DUZ, 172, 172, 166], [0, 0, z]); },
  tac: (k) => { const P = [[-0.5, 0], [0.5, 0], [0.42, 0.12], [0.16, 0.2], [0, 0.42], [-0.16, 0.2], [-0.42, 0.12]]; for (const z of [-1, 1]) for (let i = 1; i + 1 < P.length; i++) k.face([P[0], P[i], P[i + 1]].map((p) => [...p, 0.03 * z]), DM, [0, 0, z]); },
  arma: (k) => { k.box(-1.15, 1.15, 0, 0.3, -0.45, 0.45, T); for (const z of [-1, 1]) k.face([[-0.95, 0.3], [0.95, 0.3], [0.7, 1.4], [0, 2.4], [-0.7, 1.4]].map((p) => [...p, 0.3 * z]), T, [0, 0, z]); for (const s of [-1, 1]) { k.quad([s * 0.95, 0.3, -0.3], [s * 0.95, 0.3, 0.3], [s * 0.7, 1.4, 0.3], [s * 0.7, 1.4, -0.3], T, [s, 0, 0]); k.quad([s * 0.7, 1.4, -0.3], [s * 0.7, 1.4, 0.3], [0, 2.4, 0.3], [0, 2.4, -0.3], T, [s, 1, 0]); } },
};
// bahçe zemini: açık renk yollar, OpenStreetMap çim tarhları, havuzlar; denize bakan rıhtım
function zemin(k, D) {
  k.alan([[-326, -61.5], [-281, -69], [-264, -68.7], [-185, -69.5], [-146, -69.8], [-61.4, -66.5], [-54, -152], [30, -150], [181, -144.3], [334, -141], [334, 52.4], [-358, 52.4], [-358, 44], [-326, 30]], Z0, [MZ.ASFALT, 196, 182, 158]);
  D.cim.forEach((P, i) => { let mu = 0, mv = 0; for (const p of P) { mu += p[0] / P.length; mv += p[1] / P.length; } if (mu < -326 || (mv < -100 && (mu < -55 || mu > 100)) || (mu < -270 && mv < -60)) return; k.alan(P, Z0 + 0.12, i === 55 ? R.CIMK : R.CIM); });
  for (const [u0, u1, v0, v1] of [[168, 190, -52, -18.6], [198.6, 229, -52, -18.6], [158, 178, 33, 47.6], [210, 223, 33, 47.6]]) k.alan([[u0, v0], [u1, v0], [u1, v1], [u0, v1]], Z0 + 0.12, R.CIM);
  for (const [, P0] of D.su) { const P = P0, n = P.length; let cu = 0, cv = 0; for (const p of P) { cu += p[0] / n; cv += p[1] / n; } const ic = P.map((p) => { const l = Math.hypot(p[0] - cu, p[1] - cv) || 1, f = Math.max(0.4, (l - 0.6) / l); return [cu + (p[0] - cu) * f, cv + (p[1] - cv) * f]; }), y = Z0 + 0.5; for (let i = 0; i < n; i++) { const j = (i + 1) % n, m = [(P[i][0] + P[j][0]) / 2 - cu, 0, (P[i][1] + P[j][1]) / 2 - cv]; k.quad([P[i][0], Z0, P[i][1]], [P[j][0], Z0, P[j][1]], [P[j][0], y, P[j][1]], [P[i][0], y, P[i][1]], R.MERMER, m); k.quad([P[i][0], y, P[i][1]], [P[j][0], y, P[j][1]], [ic[j][0], y, ic[j][1]], [ic[i][0], y, ic[i][1]], R.MERMER, [0, 1, 0]); } k.alan(ic, y - 0.1, R.SU); }
  const S = (D.su.find((s) => /Kuğulu/.test(s[0])) || D.su[0])[1]; let cu = 0, cv = 0; for (const p of S) { cu += p[0] / S.length; cv += p[1] / S.length; } kuguCesme(k, cu, cv, Z0 + 0.2);
  const QY = 1.42, U = [-358, 334]; k.alan([[U[0], 52.4], [U[1], 52.4], [U[1], 57.6], [U[0], 57.6]], QY, R.RIHTIM); k.duvar([U[1], 57.6], [U[0], 57.6], -4, QY, R.RIHTIMK); k.duvar([U[0], 57.6], [U[0], 40], -4, QY, R.RIHTIMK); k.duvar([U[1], 30], [U[1], 57.6], -4, QY, R.RIHTIMK); k.box(U[0], U[1], QY, QY + 0.2, 56.9, 57.6, R.MERMER, 'b');
}
export function dolmabahceGeo(THREE, D) {
  const k = new Kit(THREE, 1); for (const y of YAPI) if (y.fn && !YOK.has(y.id)) y.fn(k, D); zemin(k, D); parmaklik(k); duvarlar(k, PEMBE.filter(([P]) => P[0][0] > -330)); const O = k.O; k.O = {};
  for (const ad in O) if (SADE[ad]) for (const [x, y, z, a, s, sy, su] of O[ad]) k.at(x, z, (a * 180) / PI, y, (q) => { const n = q.P.length, f = q.f; q.f = [0, 0, 0, 1, 0]; SADE[ad](q); q.f = f; for (let i = n; i < q.P.length; i += 3) { const u = q.P[i] * su, v = q.P[i + 2] * s; q.P[i] = f[0] + u * f[3] - v * f[4]; q.P[i + 1] = f[1] + q.P[i + 1] * sy; q.P[i + 2] = f[2] + u * f[4] + v * f[3]; } });
  const n = k.P.length / 3, P = new Float32Array(n * 3), C = new Float32Array(n * 3), a = (SARAY.aci * PI) / 180, c = Math.cos(a), s = Math.sin(a), L = new Float32Array(256); for (let i = 0; i < 256; i++) L[i] = Math.pow(i / 255, 2.2);
  for (let i = 0; i < n; i++) { const o = i * 3, u = k.P[o], v = k.P[o + 2], m = M[k.C[i * 4 + 3]], f = m ? m.m || 1 : k.C[i * 4 + 3] >= MZ.F ? 1.13 : 1; P[o] = SARAY.ox + u * c - v * s; P[o + 1] = k.P[o + 1] + UP; P[o + 2] = SARAY.oz + u * s + v * c; for (let j = 0; j < 3; j++) C[o + j] = L[Math.min(255, Math.round((m && m.s ? m.s[j] : k.C[i * 4 + j]) * f))]; }
  return { P, C, I: k.I };
}
export function buildDolmabahce(THREE, D) { const { P, C, I } = dolmabahceGeo(THREE, D), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(P.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(I), 1) : new THREE.BufferAttribute(new Uint16Array(I), 1)); g.computeBoundingSphere(); return g; }
