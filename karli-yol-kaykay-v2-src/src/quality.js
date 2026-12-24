// Keeps the picture as fine as the graphics card allows without missing the screen's rhythm.
// First the landscape is drawn a little coarser per frame (the gathered picture still has every pixel of the screen). If that is not
// enough, fast screens (90-120 Hz) go to an even half rate, and slow machines get a smaller picture that the browser enlarges.
// Phones start in the middle and stop where more would only warm the hand; if even the smallest picture stutters, they go to an even half rate (30 a second).
import { PHONE } from './device.js';
const LADDER = PHONE
    ? [
        [0.45, 0.6],
        [0.55, 0.6],
        [0.65, 0.6],
        [0.75, 0.62],
        [0.87, 0.65],
        [1, 0.68],
        [1, 0.8],
      ]
    : [
        [0.5, 0.6],
        [0.6, 0.6],
        [0.75, 0.6],
        [1, 0.5],
        [1, 0.6],
        [1, 0.7],
        [1, 0.78],
        [1, 0.88],
        [1, 1],
      ], // [picture, landscape]
  NATIVE = 3, // fast screens go to half rate before the picture gets smaller than the screen
  FIRST = PHONE ? 3 : 6,
  DAY = 864e5;
const cost = (l) => LADDER[l][0] ** 2 * (4.5 + 3.9 * LADDER[l][1] ** 2); // measured shape of the cost

export function makeQuality(gl, apply, onRhythm) {
  // apply(picture size, landscape detail); onRhythm(): the screen's rhythm has just been measured (first time, or another screen)
  const g = gl.getContext(),
    ext = g.getExtension('EXT_disjoint_timer_query_webgl2'),
    pending = [],
    late = [],
    beat = [];
  let query = null;
  let level = FIRST,
    wanted = 0,
    hold = 60,
    avg = 0,
    seen = 0,
    refresh = 0,
    half = false,
    odd = false,
    calm = 0,
    ceiling = LADDER.length,
    tries = 0,
    trial = 0,
    fails = 0;
  const set = (l) => {
    trial = l > level ? 360 : 0; // a finer step is on trial for a while: it goes back at the first sign of stutter
    level = l;
    hold = 40;
    avg = seen = calm = 0;
    late.length = 0;
    apply(...LADDER[l]);
  };
  const down = () => {
    ceiling = level;
    fails = trial > 0 ? fails + 1 : 1; // a finer step that did not hold counts; getting slower for another reason starts the count anew
    if (level > (refresh < 13 && !half ? NATIVE : 0)) set(level - 1);
    else if (!half && (refresh < 13 || PHONE)) {
      half = true;
      ceiling = LADDER.length;
      tries = fails = 0;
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
    // the screen's own rhythm, measured over n refreshes in which nothing is drawn
    measure(n) {
      beat.length = 0;
      wanted = n;
    },
    measuring(raw) {
      if (!wanted) return false;
      if (beat.push(raw) <= wanted) return true;
      const r = beat.slice(1).sort((a, b) => a - b)[(wanted / 3) | 0]; // the first one still belongs to the last picture
      wanted = 0;
      hold = Math.max(hold, 20);
      if (r > 45 || Math.abs(r - refresh) < refresh * 0.15) return false; // a window in the background only gets a refresh per second
      refresh = Math.max(4, r);
      half = PHONE && r < 13; // sixty a second are plenty on a phone
      ceiling = LADDER.length;
      tries = fails = late.length = 0;
      onRhythm?.();
      return false;
    },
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
      if (half && !odd) return; // at half rate only the refreshes that are drawn count
      if (hold > 0) {
        hold--;
        return;
      }
      if (!refresh || raw < 3 || raw > 120) return;
      // what counts is refreshes that came too late; the clock on the card only tells whether there is plenty of room
      const T = refresh * (half ? 2 : 1);
      late.push(raw > T * 1.45);
      if (late.length > 300) late.shift();
      const n = late.length;
      let missed = 0,
        slow = 0; // late ones among the last 60 and among the last 300
      for (let i = 0; i < n; i++)
        if (late[i]) {
          slow++;
          if (i >= n - 60) missed++;
        }
      calm = missed < 2 ? calm + 1 : 0;
      if (trial > 0 && --trial === 0) {
        // the finer step held: whatever stood in the way earlier is gone
        tries = fails = 0;
        ceiling = LADDER.length;
      }
      // too coarse a rhythm at once, a slight stutter that does not go away (more than one late picture a second, five seconds long), or a finer step that does not hold
      if ((n > 40 && missed > 7) || (n >= 300 && slow > 5) || (trial > 0 && n > 24 && missed > 3)) {
        down();
        return;
      }
      if (level >= LADDER.length - 1 || calm < 90) return;
      const room = ext && seen > 20 && (avg * cost(level + 1)) / cost(level) < T * 0.7,
        probe = (quiet && calm > 150 && tries < 5) || (calm > 360 && tries < 9); // the card's clock is not always to be trusted: after six calm seconds a finer step is simply tried
      if ((room || probe) && (level + 1 < ceiling || calm > 1500 * Math.min(4, fails))) {
        // a step that failed is tried again after 25 s, then 50, 75, 100
        if (!room) tries++;
        set(level + 1);
      }
    },
    // what held last time on this screen: start there (it is on trial like any finer step)
    get state() {
      return { level, half, hz: refresh ? Math.round(1000 / refresh) : 0, at: Date.now() };
    },
    restore(s) {
      if (!refresh || !s || !(s.level >= 0 && s.level < LADDER.length) || Math.abs(s.hz - 1000 / refresh) > 6) return false;
      half = refresh < 13 ? !!s.half || PHONE : !!s.half && PHONE && Date.now() - s.at < DAY; // a phone that was only hot gets the full rate again tomorrow
      if (!half && refresh < 13 && s.level < NATIVE) return false;
      ceiling = LADDER.length;
      tries = fails = 0;
      set(s.level);
      trial = 360;
      return true;
    },
    pause() {
      late.length = 0;
      hold = Math.max(hold, 40);
      calm = 0;
    },
  };
}
