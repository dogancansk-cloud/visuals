// A ride written down: ten times a second where he was, where the board pointed and what he was doing. Three or four kilobytes, small enough to be
// kept and sent, and enough to have the same body ride it again (rival.js). Knows nothing about drawing.
import { mix } from './util.js';
import { FINISH } from './game.js';
import { M } from './maps.js';

const RATE = M.ghostRate || 10, // notes a second (a road that takes minutes is noted more sparsely, so its ride stays as small)
  COLS = [
    ['s', 100],
    ['d', 100],
    ['phi', 250],
    ['psi', 250],
    ['steer', 50],
    ['push', 15],
    ['tuck', 15],
    ['brake', 15],
  ], // what is noted, and in how many steps per unit
  N = COLS.length,
  FORMAT = 1;

export function makeRecorder() {
  const rows = [], // whole numbers, N per moment
    falls = []; // [when (seconds), which of the recorded falls]
  let was = null,
    t0 = 0;
  const now = (G) => COLS.map(([k]) => G[k]);
  return {
    start(G) {
      rows.length = falls.length = 0;
      t0 = 0;
      was = now(G);
      was.forEach((x, i) => rows.push(Math.round(x * COLS[i][1])));
    },
    // after every step of the rules; t: seconds since the start. The moment noted lies between two steps.
    note(G, t) {
      const is = now(G);
      for (let k = rows.length / N; k / RATE <= t; k++) {
        const u = t > t0 ? (k / RATE - t0) / (t - t0) : 1;
        is.forEach((x, i) => rows.push(Math.round(mix(was[i], x, u) * COLS[i][1])));
      }
      was = is;
      t0 = t;
    },
    fell(t, no) {
      falls.push([Math.max(0, t), no]);
    },
    // the finished ride, t: its exact time
    ride: (t) => ({ t, rows: Int32Array.from(rows), falls: falls.map((f) => [...f]) }),
  };
}

// ---------------------------------------------------------------- packing: differences from moment to moment, one column after the other, squeezed; written in letters a web address may hold
async function squeeze(bytes, Stream) {
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new Stream('deflate'))).arrayBuffer());
}
export async function pack({ t, rows, falls }) {
  const out = [FORMAT],
    n = rows.length / N;
  const put = (x) => {
    x = x < 0 ? -2 * x - 1 : 2 * x; // small numbers of either sign: one byte
    for (; x > 127; x = Math.floor(x / 128)) out.push((x % 128) + 128);
    out.push(x);
  };
  put(Math.round(t * 1000));
  put(n);
  put(falls.length);
  for (const [at, no] of falls) {
    put(Math.round(at * 100));
    put(no);
  }
  for (let c = 0; c < N; c++)
    for (let i = 0, v = 0; i < n; i++) {
      put(rows[i * N + c] - v);
      v = rows[i * N + c];
    }
  let s = '';
  for (const b of await squeeze(Uint8Array.from(out), CompressionStream)) s += String.fromCharCode(b);
  return btoa(s).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}
// null: not a ride that can be ridden again (damaged, or of another make)
export async function unpack(text) {
  try {
    const a = await squeeze(
      Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), (x) => x.charCodeAt(0)),
      DecompressionStream,
    );
    let o = 0;
    const get = () => {
      let x = 0,
        k = 1;
      for (;;) {
        const b = a[o++];
        if (b === undefined) throw 0;
        x += (b % 128) * k;
        if (b < 128) break;
        k *= 128;
      }
      return x % 2 ? -(x + 1) / 2 : x / 2;
    };
    if (a[o++] !== FORMAT) return null;
    const t = get() / 1000,
      n = get(),
      falls = Array.from({ length: Math.min(99, get()) }, () => [get() / 100, get()]);
    if (!(n > 10 && n < 6100) || Math.abs(n / RATE - t) > 0.25) return null;
    const rows = new Int32Array(n * N);
    for (let c = 0; c < N; c++) for (let i = 0, v = 0; i < n; i++) rows[i * N + c] = v += get();
    for (let i = 1; i < n; i++) if (rows[i * N] < rows[i * N - N]) return null; // nobody rides backwards
    return rows[(n - 1) * N] / COLS[0][1] > FINISH - 5 ? { t, rows, falls } : null; // the last note may lie a tenth of a second before the line: more than 3 m at full speed
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- riding it again
export function makePlayer({ t: total, rows, falls }, FALL) {
  const n = rows.length / N,
    at = (i, c) => rows[Math.min(n - 1, Math.max(0, i)) * N + c] / COLS[c][1];
  return {
    total,
    // the state of the rules at time t, into R (s, d, v and the rest). Past the end he rolls on.
    read(t, R) {
      const x = Math.max(0, t * RATE),
        i = Math.min(Math.floor(x), n - 2),
        u = Math.min(x - i, 1);
      COLS.forEach(([k], c) => {
        const b = at(i, c),
          d = at(i + 1, c);
        if (c > 1) R[k] = mix(b, d, u);
        else {
          // the way itself as a smooth curve through the four nearest notes
          const e = d - b,
            p = i > 0 ? (d - at(i - 1, c)) / 2 : e,
            q = i + 2 < n ? (at(i + 2, c) - b) / 2 : e;
          R[k] = b + u * (p + u * (3 * e - 2 * p - q + u * (p + q - 2 * e)));
          if (!c) R.v = Math.max(0, ((p + u * (2 * (3 * e - 2 * p - q) + 3 * u * (p + q - 2 * e))) * RATE) / Math.cos(R.psi || 0));
        }
      });
      if (x > n - 1) R.s += (R.v * (x - n + 1)) / RATE; // over the line
      R.slip = R.phi - R.psi;
      R.fall = 0;
      R.which = -1;
      for (const [t0, no] of falls)
        if (t > t0 && t < t0 + FALL) {
          R.fall = (t - t0) / FALL;
          R.which = no;
        }
      return R;
    },
    // when he came past this place
    when(s) {
      let a = 0,
        b = n - 1;
      if (s >= at(b, 0)) return total;
      while (b - a > 1) {
        const m = (a + b) >> 1;
        if (at(m, 0) <= s) a = m;
        else b = m;
      }
      const w = at(b, 0) - at(a, 0);
      return (a + (w > 0 ? Math.min(1, Math.max(0, (s - at(a, 0)) / w)) : 0)) / RATE;
    },
  };
}
