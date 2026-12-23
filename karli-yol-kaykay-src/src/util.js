export const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => {
  x = clamp((x - a) / (b - a), 0, 1);
  return x * x * (3 - 2 * x);
};
export const ease = (a, b, rate, dt) => a + (b - a) * Math.min(1, dt * rate); // move a towards b
export const store = {
  get(k) {
    try {
      return localStorage.getItem('karliyol.' + k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('karliyol.' + k, String(v));
    } catch {
      /* private window */
    }
  },
};
