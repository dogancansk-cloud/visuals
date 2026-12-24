// One 512 px image with tiling cloud patterns: coarse, middle and fine, and in the fourth channel their sum (fbm), so that a full
// cloud costs a single read. The shaders read it as uNoise; tap() and fbm() read the same values here.
import * as THREE from 'three';
const N = 512;
let data = null;
export function noiseTexture() {
  const d = (data = new Uint8Array(N * N * 4));
  let s = 1234567;
  const R = () => (s = (s * 48271) % 2147483647) / 2147483647;
  [
    [4, 5],
    [8, 5],
    [16, 5],
  ].forEach(([f0, oct], c) => {
    const a = new Float32Array(N * N);
    let amp = 1,
      lo = 9,
      hi = -9;
    for (let o = 0, f = f0; o < oct; o++, f *= 2, amp *= 0.55) {
      const g = Float32Array.from({ length: f * f }, R);
      for (let y = 0; y < N; y++) {
        const fy = (y / N) * f,
          y0 = fy | 0,
          ty = fy - y0,
          sy = ty * ty * (3 - 2 * ty),
          y1 = (y0 + 1) % f;
        for (let x = 0; x < N; x++) {
          const fx = (x / N) * f,
            x0 = fx | 0,
            tx = fx - x0,
            sx = tx * tx * (3 - 2 * tx),
            x1 = (x0 + 1) % f;
          a[y * N + x] += amp * ((g[y0 * f + x0] * (1 - sx) + g[y0 * f + x1] * sx) * (1 - sy) + (g[y1 * f + x0] * (1 - sx) + g[y1 * f + x1] * sx) * sy);
        }
      }
    }
    for (const v of a) {
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
    for (let i = 0; i < N * N; i++) d[i * 4 + c] = ((a[i] - lo) / (hi - lo)) * 255;
  });
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const at = (k, o) => d[(((y * k + o) % N) * N + ((x * k + o) % N)) * 4];
      d[(y * N + x) * 4 + 3] = at(1, 0) * 0.55 + at(2, 87) * 0.27 + at(4, 210) * 0.18;
    }
  const t = new THREE.DataTexture(d, N, N);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}
export function tap(u, v, c) {
  u = u * N - 0.5;
  v = v * N - 0.5;
  const x = Math.floor(u),
    y = Math.floor(v),
    a = u - x,
    b = v - y,
    p = (i, j) => data[((((j % N) + N) % N) * N + (((i % N) + N) % N)) * 4 + c];
  return ((p(x, y) * (1 - a) + p(x + 1, y) * a) * (1 - b) + (p(x, y + 1) * (1 - a) + p(x + 1, y + 1) * a) * b) / 255;
}
export const fbm = (u, v) => tap(u, v, 3);
// the bytes of one texel, as texelFetch reads them in a shader
export const texel = (x, y) => data.subarray((y * N + x) * 4, (y * N + x) * 4 + 4);
