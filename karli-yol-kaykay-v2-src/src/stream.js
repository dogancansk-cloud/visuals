// Where another player is at this moment. His notes come ten times a second and a little late: from the last one he is carried on to now at his own speed,
// and when the next one puts him somewhere slightly different, the difference is taken back softly. So both see the same distance between them.
import { clamp } from './util.js';
import { START, FINISH, FALL } from './game.js';

const share = (x) => Math.round(clamp(x, 0, 1) * 15);
// t: seconds since the start; which, fell: the fall that is going on (-1: none) and when it began
export const write = (t, G, which, fell) =>
  [t * 1000, G.s * 100, G.d * 100, G.v * 50, G.phi * 250, G.psi * 250, G.steer * 50, share(G.push) + 16 * share(G.tuck) + 256 * share(G.brake), which, fell * 100]
    .map(Math.round)
    .join();

export function makeStream(d0) {
  let q = null, // his last note
    es = 0, // how far the picture still is from what the notes say: along the road, across it
    ed = 0,
    last = -1;
  const log = [], // [when, how far]
    soft = { phi: 0, psi: 0, steer: 0, push: 0, tuck: 0, brake: 0 };
  // where note n puts him at time t
  const carried = (n, t) => {
    const h = clamp(t - n.t, 0, 0.9);
    return [n.s + n.v * Math.cos(n.psi) * h, n.d + n.v * Math.sin(n.psi) * Math.min(h, 0.4)];
  };
  return {
    // until when he is to be seen: whoever falls silent fades away
    get total() {
      return q ? q.t + 2.6 : 1e9;
    },
    get heard() {
      return q ? q.t : -1;
    },
    // nothing more from him, and he had not reached the finish
    gone: (t) => !!q && t - q.t > 3 && q.s < FINISH,
    push(text) {
      const a = String(text).split(',').map(Number);
      if (a.length !== 10 || !a.every(Number.isFinite)) return;
      const n = {
        t: a[0] / 1000,
        s: clamp(a[1] / 100, 0, 1e4),
        d: clamp(a[2] / 100, -12, 12),
        v: clamp(a[3] / 50, 0, 30),
        phi: clamp(a[4] / 250, -1.5, 1.5),
        psi: clamp(a[5] / 250, -1.5, 1.5),
        steer: clamp(a[6] / 50, -1, 1),
        push: (a[7] & 15) / 15,
        tuck: ((a[7] >> 4) & 15) / 15,
        brake: ((a[7] >> 8) & 15) / 15,
        which: a[8],
        fell: a[9] / 100,
      };
      if (q && n.t <= q.t) return; // overtaken by a newer one
      if (q && last >= 0) {
        const [a0, b0] = carried(q, last),
          [a1, b1] = carried(n, last);
        es += a0 - a1;
        ed += b0 - b1;
        if (Math.hypot(es, ed) > 9) es = ed = 0; // too far off to slide there: he simply is there
      }
      q = n;
      log.push([n.t, n.s]);
    },
    read(t, R) {
      const dt = last < 0 ? 1 : clamp(t - last, 0, 0.25);
      last = t;
      if (!q) return Object.assign(R, { s: START, d: d0, v: 0, phi: 0, psi: 0, slip: 0, steer: 0, push: 0, tuck: 0, brake: 0, fall: 0, which: -1 });
      const k = Math.exp(-dt / 0.16),
        m = 1 - Math.exp(-dt * 15),
        [s, d] = carried(q, t);
      es *= k;
      ed *= k;
      R.s = s + es;
      R.d = d + ed;
      R.v = t - q.t > 1 ? 0 : q.v; // silence: he stands where he was last heard of
      for (const c in soft) R[c] = soft[c] += (q[c] - soft[c]) * m;
      R.slip = R.phi - R.psi;
      const f = q.which >= 0 ? (t - q.fell) / FALL : 0;
      R.fall = f > 0 && f < 1 ? f : 0;
      R.which = q.which;
      return R;
    },
    // when he came past this place, or will come
    when(s) {
      if (!q) return 0;
      if (s > q.s) return q.t + (s - q.s) / Math.max(q.v, 4);
      let i = log.length - 1;
      while (i > 0 && log[i][1] > s) i--;
      const [t0, s0] = log[i],
        [t1, s1] = log[i + 1] || log[i];
      return s1 > s0 ? t0 + (clamp((s - s0) / (s1 - s0), 0, 1) || 0) * (t1 - t0) : t0;
    },
  };
}
