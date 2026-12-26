// Ton eşleme: sahne ışımasından ekran rengine giden tek eğri. Kamera hattının çıkışı (post.ts) GLSL hâlini kullanır; gökyüzü ve deniz (gok.ts) ise tersini:
// İstanbul haritasının ekranda görünen renkleri, bu eğriden geçince aynı çıksın diye sahne ışımasına çevrilir.
/** orta gri çevresinde: gölge koyulaşır, güneş alan açık duvar kısılır (sıvanın dokusu beyaza boğulmaz); doygunluk; gölgeler hafif soğuk, aydınlıklar sıcak; ACES.
 *  Yalnız ACES parlak renkleri beyaza çeker: krem duvar, kiremit ve mavi gök solar. Sonuç, rengin oranını koruyan eğriyle yarı yarıya karıştırılır. */
export const TON_GLSL = `
      vec3 aces(vec3 c){ const mat3 I = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777), O = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602); c = I * (c / 0.6); c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.4329510) + 0.238081); return clamp(O * c, 0.0, 1.0); }
      vec3 ton(vec3 c){ c = max(c, vec3(0.0)); float lk = max(dot(c, LW), 1e-4); c *= pow(lk / 0.19, lk < 0.19 ? 0.15 : -0.13); float lg = dot(c, LW); c = max(mix(vec3(lg), c, 1.1) * mix(vec3(0.975, 1.0, 1.035), vec3(1.03, 1.0, 0.965), smoothstep(0.04, 1.4, lg)), vec3(0.0));
        float m = max(c.r, max(c.g, c.b)); return mix(aces(c), c * (aces(vec3(m)).g / max(m, 1e-4)), 0.5); }`;

const LW = [0.2126, 0.7152, 0.0722];
const aces = (c: number[]) => {
  const x = c.map((v) => v / 0.6), a = [0.59719 * x[0] + 0.35458 * x[1] + 0.04823 * x[2], 0.076 * x[0] + 0.90834 * x[1] + 0.01566 * x[2], 0.0284 * x[0] + 0.13383 * x[1] + 0.83777 * x[2]].map((v) => (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081));
  return [1.60475 * a[0] - 0.53108 * a[1] - 0.07367 * a[2], -0.10208 * a[0] + 1.10813 * a[1] - 0.00605 * a[2], -0.00327 * a[0] - 0.07276 * a[1] + 1.07602 * a[2]].map((v) => Math.min(1, Math.max(0, v)));
};
const dot = (c: number[]) => c[0] * LW[0] + c[1] * LW[1] + c[2] * LW[2];
export function ton(c0: number[]): number[] {
  let c = c0.map((v) => Math.max(0, v)); const lk = Math.max(dot(c), 1e-4), k = Math.pow(lk / 0.19, lk < 0.19 ? 0.15 : -0.13); c = c.map((v) => v * k); const lg = dot(c), t = Math.min(1, Math.max(0, (lg - 0.04) / 1.36)), s = t * t * (3 - 2 * t), A = [0.975, 1, 1.035], B = [1.03, 1, 0.965];
  c = c.map((v, i) => Math.max(0, (lg + (v - lg) * 1.1) * (A[i] + (B[i] - A[i]) * s))); const m = Math.max(...c), a = aces(c), q = aces([m, m, m])[1] / Math.max(m, 1e-4); return a.map((v, i) => (v + c[i] * q) / 2);
}
const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
/** ekranda görünmesi istenen renk (sRGB, 0-1) → sahne ışıması */
export function isima(srgb: number[]): number[] {
  const h = srgb.map((v) => Math.min(0.94, lin(Math.max(0, v)))); let c = h.slice();
  for (let i = 0; i < 60; i++) { const o = ton(c); c = c.map((v, k) => Math.max(1e-5, v * Math.pow(Math.min(4, Math.max(0.25, h[k] / Math.max(o[k], 1e-4))), 0.7))); }
  return c;
}
