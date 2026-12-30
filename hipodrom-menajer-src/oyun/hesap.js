// Ahırdaki değerlerden yarış gücüne: atlar, arabacı, araba parçaları → motorun okuduğu sayılar.
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// atların yeri: 0 sol dış (dönüşün içi, takımın yıldızı), 1 sol boyunduruk, 2 sağ boyunduruk, 3 sağ dış
export const PARCA = ['teker', 'dingil', 'kasa', 'kosum', 'boyunduruk'];
const ort = (L) => L.reduce((a, b) => a + b, 0) / L.length;
// atın o günkü hâli: yorgunluk ve form değerleri düşürür ya da yükseltir
export const atHal = (h) => { const k = 1 - 0.0032 * (h.yorgun || 0) - (h.sakat ? 0.18 : 0) + 0.0011 * ((h.form ?? 50) - 50); return { hiz: h.hiz * k, guc: h.guc * k, nefes: h.nefes * k, uyum: h.uyum * (1 - 0.0012 * (h.yorgun || 0)) }; };
export function atGucu(atlar) { const H = atlar.map(atHal), en = (k) => Math.min(...H.map((h) => h[k])); return { hiz: 0.62 * ort(H.map((h) => h.hiz)) + 0.38 * en('hiz'), guc: 0.32 * (H[1].guc + H[2].guc) + 0.18 * (H[0].guc + H[3].guc), nefes: 0.7 * ort(H.map((h) => h.nefes)) + 0.3 * en('nefes'), uyum: 0.46 * H[0].uyum + 0.2 * (H[1].uyum + H[2].uyum) + 0.14 * H[3].uyum }; }
// parça: { sv: 1–5, yol: 'hafif' | 'saglam', asin: 0–100 }
export function arabaGucu(P) { const s = (k) => (P[k].sv - 1) * (1 - 0.0035 * (P[k].asin || 0)), h = (k) => (P[k].yol === 'hafif' ? 1 : 0), g = (k) => 1 - h(k), as = ort(PARCA.map((k) => P[k].asin || 0)); return {
  hiz: s('teker') * (h('teker') ? 0.62 : 0.3) + s('kasa') * (h('kasa') ? 0.5 : 0.16), ivme: s('kasa') * (h('kasa') ? 0.06 : 0.02) + s('dingil') * (h('dingil') ? 0.07 : 0.035) + s('boyunduruk') * 0.045,
  tutunma: s('teker') * (g('teker') ? 0.075 : 0.03) + s('kasa') * (g('kasa') ? 0.09 : 0.025) + s('kosum') * 0.05, nefes: s('kosum') * 0.013 + s('boyunduruk') * 0.012, govde: 30 + s('kasa') * (g('kasa') ? 9 : 3) + s('teker') * (g('teker') ? 6 : 2),
  sag: clamp(100 - as * 0.42, 40, 100), kir: clamp(1.28 - s('teker') * (g('teker') ? 0.1 : 0.03) - s('dingil') * (g('dingil') ? 0.1 : 0.03) + 0.1 * (h('teker') + h('dingil') + h('kasa')) + as * 0.004, 0.5, 1.9) }; }
// e: { atlar: [4], surucu, araba } → motor değerleri. form: o günkü küçük şans (−1…1)
export function guc(e, form = 0, gizli = {}) {
  const A = atGucu(e.atlar), B = arabaGucu(e.araba), S = e.surucu, mor = ((S.moral ?? 60) - 60) * 0.06, us = clamp(S.usta + mor - (gizli.lanet || 0) * 0.35, 5, 99), so = clamp(S.soguk + mor * 1.5 - (gizli.lanet || 0), 3, 99);
  const vmax = 15.95 + (A.hiz - 50) * 0.024 + B.hiz * 0.064 + form * 0.09, acc = 3.05 + (A.guc - 50) * 0.02 + B.ivme, alat = 6.35 + (us - 50) * 0.021 + (A.uyum - 50) * 0.011 + B.tutunma, drain = clamp(1.0 - (A.nefes - 50) * 0.0062 - B.nefes, 0.55, 1.5);
  const p = { vmax, acc, alat, drain, E0: gizli.yem ? 80 : 100, E0f: 50, usta: us, cesur: S.cesur, soguk: so, uyum: A.uyum, govde: B.govde, sag: B.sag, kirC: B.kir, riskC: clamp(0.72 + (B.kir - 1) * 0.55, 0.55, 1.3) };
  p.genel = genel(e); return p; }
// 0–100 arası tek sayı (tabelalar için)
export function genel(e) { const A = atGucu(e.atlar), B = arabaGucu(e.araba), S = e.surucu; return clamp(0.27 * A.hiz + 0.13 * A.guc + 0.15 * A.nefes + 0.1 * A.uyum + 0.25 * S.usta + 0.1 * S.soguk + B.hiz * 1.1 + B.ivme * 9 + B.tutunma * 7, 0, 99); }
