// Keeps the picture as fine as the graphics card allows without missing the screen's rhythm.
// First the landscape is drawn a little coarser per frame (the gathered picture still has every pixel of the screen). If that is not
// enough, fast screens (90-120 Hz) go to an even half rate, and slow machines get a smaller picture that the browser enlarges.
const LADDER = [
    [0.5, 0.6],
    [0.6, 0.6],
    [0.75, 0.6],
    [1, 0.5],
    [1, 0.6],
    [1, 0.7],
    [1, 0.78],
    [1, 0.88],
    [1, 1],
  ],
  NATIVE = 3,
  FIRST = 6; // [picture, landscape]
const cost = (l) => LADDER[l][0] ** 2 * (4.5 + 3.9 * LADDER[l][1] ** 2); // measured shape of the cost

export function makeQuality(gl, apply) {
  // apply(picture size, landscape detail)
  const g = gl.getContext(),
    ext = g.getExtension('EXT_disjoint_timer_query_webgl2'),
    pending = [],
    late = [];
  let query = null;
  let level = FIRST,
    hold = 60,
    avg = 0,
    seen = 0,
    refresh = 0,
    half = false,
    odd = false,
    calm = 0,
    ceiling = LADDER.length,
    tries = 0;
  const set = (l) => {
    level = l;
    hold = 40;
    avg = seen = calm = 0;
    late.length = 0;
    apply(...LADDER[l]);
  };
  const down = () => {
    ceiling = level;
    if (level > (refresh < 13 && !half ? NATIVE : 0)) set(level - 1);
    else if (!half && refresh < 13) {
      half = true;
      ceiling = LADDER.length;
      tries = 0;
      set(FIRST + 1);
    }
  };
  return {
    get info() {
      return { level, scale: LADDER[level], gpu: +avg.toFixed(2), refresh: +refresh.toFixed(2), half, timer: !!ext };
    },
    get now() {
      return LADDER[level];
    },
    // the screen's own rhythm, measured while nothing is being drawn
    probe: () =>
      new Promise((ok) => {
        const d = [];
        let l = 0;
        const f = (t) => {
          if (l) d.push(t - l);
          l = t;
          if (d.length < 26) requestAnimationFrame(f);
          else {
            d.sort((a, b) => a - b);
            refresh = Math.max(4, d[8]);
            ok();
          }
        };
        requestAnimationFrame(f);
      }),
    skip() {
      return half && (odd = !odd);
    }, // true: leave this screen refresh out
    begin() {
      if (ext && !query && pending.length < 4) {
        query = g.createQuery();
        g.beginQuery(ext.TIME_ELAPSED_EXT, query);
      }
    },
    end() {
      if (query) {
        g.endQuery(ext.TIME_ELAPSED_EXT);
        pending.push(query);
        query = null;
      }
    },
    // raw: milliseconds since the last screen refresh; quiet: nobody is riding, a good moment to try something finer
    update(raw, quiet) {
      if (ext)
        while (pending.length && g.getQueryParameter(pending[0], g.QUERY_RESULT_AVAILABLE)) {
          const q = pending.shift();
          if (!g.getParameter(ext.GPU_DISJOINT_EXT)) {
            const ms = g.getQueryParameter(q, g.QUERY_RESULT) / 1e6;
            avg = seen ? avg + (ms - avg) * 0.06 : ms;
            seen++;
          }
          g.deleteQuery(q);
        }
      if (hold > 0) {
        hold--;
        return;
      }
      if (!refresh || raw < 3 || raw > 120) return;
      // what counts is refreshes that came too late; the clock on the card only tells whether there is plenty of room
      const T = refresh * (half ? 2 : 1);
      late.push(raw > T * 1.45);
      if (late.length > 60) late.shift();
      const missed = late.filter(Boolean).length;
      calm = missed < 2 ? calm + 1 : 0;
      if (late.length > 40 && missed > 7) {
        down();
        return;
      }
      if (level >= LADDER.length - 1 || calm < 90) return;
      const room = ext && seen > 20 && (avg * cost(level + 1)) / cost(level) < T * 0.7,
        probe = quiet && calm > 150 && tries < 5;
      if ((room || probe) && (level + 1 < ceiling || calm > 1500)) {
        if (!room) tries++;
        set(level + 1);
      }
    },
    pause() {
      late.length = 0;
      hold = Math.max(hold, 40);
      calm = 0;
    },
  };
}
