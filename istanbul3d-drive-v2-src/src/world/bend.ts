// Yol geometrisi: yol 5 m'lik parçalara bölünür; çatallarda uçlar yana kaydırılır ki ayrılan ve birleşen yolların şeritleri yan yana gelsin
// (haritada iki yolun orta çizgisi aynı noktada buluşur, üst üste binerlerdi). Kayma değerleri: tools/forks.mjs → roads.json. Oyun ve araçlar (tools) aynı hesabı kullanır.

/** 5 m'ye böl: şerit zemini izlesin (daraltılmış yolun noktaları zaten sık, yalnız uzun kalan parçası bölünür). hw: noktalardaki yarı genişlik */
export function refine(raw: number[], hw: number[] | null = null): { pts: number[]; hw: number[] | null } {
  const pts: number[] = [], to: number[] = [];
  for (let k = 0; k + 2 < raw.length; k += 2) {
    const L = Math.hypot(raw[k + 2] - raw[k], raw[k + 3] - raw[k + 1]), m = hw && L < 8 ? 1 : Math.max(1, Math.ceil(L / 5));
    for (let q = 0; q < m; q++) { pts.push(raw[k] + (raw[k + 2] - raw[k]) * q / m, raw[k + 1] + (raw[k + 3] - raw[k + 1]) * q / m); if (hw) to.push(hw[k / 2] + (hw[k / 2 + 1] - hw[k / 2]) * q / m); }
  }
  pts.push(raw[raw.length - 2], raw[raw.length - 1]); if (hw) to.push(hw[hw.length - 1]);
  return { pts, hw: hw && to };
}
/** off m'lik kaymanın yol boyunca yayıldığı uzunluk */
export const reach = (off: number, len: number, both: boolean) => Math.min(both ? len / 2 : len, Math.max(14, Math.abs(off) * 8));
/** a, b: yolun başındaki ve sonundaki kayma (m, noktaların gidiş yönünün sağına) */
export function bend(p: number[], a: number, b: number): number[] {
  const n = p.length / 2, cum = [0]; for (let k = 1; k < n; k++) cum.push(cum[k - 1] + Math.hypot(p[2 * k] - p[2 * k - 2], p[2 * k + 1] - p[2 * k - 1]));
  const L = cum[n - 1], A = reach(a, L, b !== 0), B = reach(b, L, a !== 0), f = (t: number) => (t <= 0 ? 0 : t * t * (3 - 2 * t)), out: number[] = [];
  for (let k = 0; k < n; k++) {
    const o = a * f(1 - cum[k] / A) + b * f(1 - (L - cum[k]) / B), i = Math.max(0, k - 1), j = Math.min(n - 1, k + 1), dx = p[2 * j] - p[2 * i], dz = p[2 * j + 1] - p[2 * i + 1], l = Math.hypot(dx, dz) || 1;
    out.push(p[2 * k] - (dz / l) * o, p[2 * k + 1] + (dx / l) * o);
  }
  return out;
}
