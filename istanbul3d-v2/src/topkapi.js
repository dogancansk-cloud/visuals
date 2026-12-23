// Topkapı Sarayı: ../../topkapi/ sayfasındaki modelin harita hâli. Aynı yapı kodu az ayrıntıyla (q = 1) çalışır; fotoğraf dokularının yerine ortalama renkleri konur.
// Saray çerçevesi (u, v) → harita (x, z): x = 400 + u·cos − v·sin, z = 1230 + u·sin + v·cos (28,2°). Eski model karolardan tools/topkapi2_patch.py ile çıkarıldı.
import { Kit, SARAY, MZ } from '../../topkapi/src/kit.js?v=20261223b';
import { YAPI } from '../../topkapi/src/veri.js?v=20261223b';
import { avlu2Zemin, avlu3Zemin, avlu4Zemin, altBahceler } from '../../topkapi/src/zemin.js?v=20261223b';
// malzeme → [r, g, b] çarpanı (dokulu malzemeler beyaz verilir) ya da sabit renk (s)
const M = { [MZ.CAM]: { s: [52, 60, 70] }, [MZ.CINI_S]: { s: [150, 172, 192] }, [MZ.BORDUR]: { s: [70, 104, 150] }, [MZ.CINI_B]: { s: [128, 168, 176] }, [MZ.CINI_H]: { s: [160, 182, 184] }, [MZ.CINI_V]: { s: [150, 172, 176] }, [MZ.CINI_C]: { s: [150, 172, 176] }, [MZ.HALI]: { s: [120, 60, 52] }, [MZ.SEBEKE]: { s: [126, 104, 54] }, [MZ.KITABE]: { s: [92, 78, 46] }, [MZ.SEDEF]: { s: [112, 84, 60] }, [MZ.LEVHA]: { s: [70, 58, 46] }, [MZ.KAFES]: { m: 0.8 }, [MZ.CIM]: { s: [122, 150, 78] }, [MZ.CIT]: { s: [74, 104, 52] }, [MZ.CICEK]: { s: [168, 104, 104] }, [MZ.SU]: { s: [58, 92, 98] }, [MZ.KESME]: { m: 0.98 }, [MZ.MOLOZ]: { m: 1.02 } };
export function topkapiGeo(THREE) {
  const k = new Kit(THREE, 1); for (const y of YAPI) y.fn(k); for (const f of [avlu2Zemin, avlu3Zemin, avlu4Zemin, altBahceler]) f(k);
  const n = k.P.length / 3, P = new Float32Array(n * 3), C = new Float32Array(n * 3), a = (SARAY.aci * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), L = new Float32Array(256); for (let i = 0; i < 256; i++) L[i] = Math.pow(i / 255, 2.2);
  for (let i = 0; i < n; i++) { const o = i * 3, u = k.P[o], v = k.P[o + 2], m = M[k.C[i * 4 + 3]], f = m && m.m ? m.m : 1; P[o] = SARAY.ox + u * c - v * s; P[o + 1] = k.P[o + 1]; P[o + 2] = SARAY.oz + u * s + v * c; for (let j = 0; j < 3; j++) C[o + j] = L[Math.min(255, Math.round((m && m.s ? m.s[j] : k.C[i * 4 + j]) * f))]; }
  return { P, C, I: k.I };
}
export function buildTopkapi(THREE) { const { P, C, I } = topkapiGeo(THREE), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(P.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(I), 1) : new THREE.BufferAttribute(new Uint16Array(I), 1)); g.computeBoundingSphere(); return g; }
