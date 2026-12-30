// Bir yapının (ya da Hipodrom'un tek bir gözünün) ömrü: art arda gelen işler. Her iş τ üstünde bir aralıktır ve durumu bir hâlden ötekine götürür.
// durum: h kesim (0–1 oran ya da metre), s is, w ahşap, k iç toprak, o ot, r pürüz; iş sürerken: tur ('yap', 'onar', 'yan', 'cok', 'sok', 'bak'), p (0–1)
import { clamp, lerp } from './ortak.js?v=1';
import { tOf } from './zaman.js?v=1';
const YUM = { duz: (f) => f, yum: (f) => f * f * (3 - 2 * f), cok: (f) => (f < 0.35 ? 0.06 * (f / 0.35) : 0.06 + 0.94 * Math.min(1, ((f - 0.35) / 0.4) ** 2)) };
export class Serit {
  constructor(d) { this.S = []; this.d = { h: 0, s: 0, w: 0, k: 0, o: 0, r: 0, ...d }; this.ilk = { ...this.d }; }
  // t0–t1 arasında yeni hâle geç. o: { tur, r: iş sürerken pürüz, yum }
  is(t0, t1, yeni, o = {}) { const son = this.S[this.S.length - 1]; if (son && t0 < son.t1) { t0 = son.t1; if (t1 <= t0) t1 = t0 + 0.05; } const a = this.d, b = { ...a, ...yeni }; this.S.push({ t0, t1: Math.max(t1, t0 + 0.02), a, b, tur: o.tur === undefined ? 'yap' : o.tur || null, r: o.r ?? 0, f: YUM[o.yum || 'duz'], ad: o.ad }); this.d = b; return this; }
  y(ya, yb, yeni, o) { return this.is(tOf(ya), tOf(yb), yeni, o); }
  // t anındaki durum c içine yazılır
  at(t, c) {
    const S = this.S; let i = this.j | 0; if (i >= S.length) i = S.length - 1; while (i >= 0 && S[i].t0 > t) i--; while (i + 1 < S.length && S[i + 1].t0 <= t) i++; this.j = Math.max(0, i);
    if (i < 0) { Object.assign(c, this.ilk); c.tur = null; c.p = 0; c.i = -1; return c; }
    const q = S[i]; c.i = i; if (t >= q.t1) { Object.assign(c, q.b); c.tur = null; c.p = 1; return c; }
    const f = clamp((t - q.t0) / (q.t1 - q.t0), 0, 1), e = q.f(f), a = q.a, b = q.b; c.h = a.h > 90 && b.h < 90 ? lerp(q.ust ?? a.hu ?? 25, b.h, e) : b.h > 90 && a.h < 90 ? lerp(a.h, b.hu ?? 25, e) : lerp(a.h, b.h, e); c.s = lerp(a.s, b.s, e); c.w = f < 0.5 ? a.w : b.w; c.k = lerp(a.k, b.k, e); c.o = lerp(a.o, b.o, e); c.r = q.r; c.tur = q.tur; c.p = f; return c;
  }
}
