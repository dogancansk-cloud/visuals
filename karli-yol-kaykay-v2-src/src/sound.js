// What he hears. The wind, the wheels on tar, steps and falls are recordings from life that their makers gave to the public domain; the rest was computed. Here the ride mixes them.
// Loops: the open wind, the air past his ears, the wheels on tar and on snow, the board thrown across, snow pushed aside, the jacket, the sea.
// Single sounds: steps, sleeves in a turn, cracks in the tar, a fall, countdown and finish.
// Noise that never changes tires the ear, so nothing here stands still: gusts come and go, crouching shuts the wind out, a board at rest is almost silent.
import { M } from './maps.js';
import { buf, json } from './assets.js';
import { clamp, smooth, store } from './util.js';

const LOOPS = ['ruzgar', 'hava', 'asfalt', 'kar', 'kayma', 'savrulma', 'mont'].map((n) => ['ses/' + n, n]);
if (M.id === 'h3') LOOPS.push(['h3/deniz', 'deniz']);
const RATE = 24000, // enough for sounds without hiss, and half the memory
  LEVEL = { on: 0.5, low: 0.17, off: 0 },
  NEXT = { on: 'low', low: 'off', off: 'on' };
let level = LEVEL[store.get('ses')] === undefined ? 'on' : store.get('ses'),
  ctx = null,
  master,
  echo = null, // what the rock of a tunnel gives back (only on the map that has tunnels)
  ready = null, // the decoded files
  lanes = null, // the loops, once he may hear them
  single, // all single sounds in one file, and where each begins
  at,
  shift = 0,
  live = false,
  turn = 0,
  leant = 0,
  low = false,
  hush = 0,
  step = 0,
  crack = 0,
  seen = -1,
  news = 1, // how much is going on: what stays the same fades a little, as it does in the ear
  was = 0;

// read while the game loads, so that pressing Start costs nothing
export function prepareSound() {
  const Quiet = window.OfflineAudioContext || window.webkitOfflineAudioContext,
    decode = async (n) => new Quiet(2, 1, RATE).decodeAudioData(await buf(n + '.mp3'));
  ready = (async () => {
    const list = await json('ses/liste.json'),
      [one, ...loops] = await Promise.all([decode('ses/tek'), ...LOOPS.map(([file]) => decode(file))]);
    single = one;
    at = list.ones;
    // decoders put a little silence of their own before the sound: the spike at the beginning tells how much
    const d = one.getChannelData(0);
    let i = 0;
    while (i < RATE && Math.abs(d[i]) < 0.35) i++;
    shift = i < RATE ? i / RATE : 0;
    return LOOPS.map(([, n], k) => [n, loops[k], list.loops[n].P]);
  })();
  ready.catch(() => {}); // a silent ride is still a ride
}

const node = (n, to) => (n.connect(to), n);
function filter(type, f, q, to, gain = 0) {
  const n = node(ctx.createBiquadFilter(), to);
  n.type = type;
  n.frequency.value = f;
  n.Q.value = q;
  n.gain.value = gain;
  return n;
}
function pan(x, to) {
  if (!x || !ctx.createStereoPanner) return to;
  const n = node(ctx.createStereoPanner(), to);
  n.pan.value = x;
  return n;
}
// every loop runs from the start, turned down; the ride turns it up
function build(loops) {
  lanes = {};
  for (const [n, buffer, P] of loops) {
    const gain = node(ctx.createGain(), n === 'deniz' ? pan(0.45, master) : master), // the sea lies to his right
      src = ctx.createBufferSource();
    let into = gain,
      cut = null;
    if (n === 'ruzgar' || n === 'hava' || n === 'deniz') into = cut = filter('lowpass', 800, 0.4, gain);
    gain.gain.value = 0;
    src.buffer = buffer;
    src.loop = true;
    src.loopStart = 0.12; // the file is a little longer than one round, so any stretch of that length closes without a seam
    src.loopEnd = 0.12 + P;
    src.connect(into);
    src.start(0, 0.12 + Math.random() * P);
    if (echo && (n === 'asfalt' || n === 'kayma' || n === 'kar' || n === 'hava')) gain.connect(echo);
    lanes[n] = { gain: gain.gain, rate: src.playbackRate, cut: cut?.frequency };
  }
}
function hit(name, gain, rate = 1, delay = 0, side = 0) {
  if (!ctx || !at || level === 'off') return;
  const [from, length] = at[name],
    s = ctx.createBufferSource(),
    g = node(ctx.createGain(), pan(side, master));
  s.buffer = single;
  s.playbackRate.value = rate;
  g.gain.value = gain;
  s.connect(g);
  if (echo) g.connect(echo);
  s.start(ctx.currentTime + delay, shift + from, length + 0.02);
}
const any = (n) => Math.floor(Math.random() * n),
  about = (x, by) => x * (1 + (Math.random() * 2 - 1) * by);
const set = (param, x, tc) => param && param.setTargetAtTime(x, ctx.currentTime, tc);
// how rough the tar is here (0..1): long smooth stretches and coarse ones, always the same at the same place
const spot = (i) => (Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1,
  wave = (x) => {
    const i = Math.floor(x),
      f = x - i;
    return Math.abs(spot(i)) + (Math.abs(spot(i + 1)) - Math.abs(spot(i))) * f * f * (3 - 2 * f);
  },
  rough = (s) => 0.6 * wave(s / 62) + 0.4 * wave(s / 15 + 40);

export const Sound = {
  get level() {
    return level;
  },
  start() {
    // browsers allow sound only after a key or a click
    if (ctx) {
      ctx.resume();
      return;
    }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      // a soft ceiling: a fall at full speed in a gust stacks everything at once
      const lim = node(ctx.createDynamicsCompressor(), ctx.destination);
      lim.threshold.value = -10;
      lim.knee.value = 10;
      lim.ratio.value = 10;
      lim.attack.value = 0.004;
      lim.release.value = 0.22;
      master = node(ctx.createGain(), lim);
      master.gain.value = LEVEL[level];
      if (M.id === 'fv') {
        // a tunnel blasted out of rock: a few hard first returns from the walls, then a second and a half of dull rumble
        const n = Math.floor(ctx.sampleRate * 1.6),
          ir = ctx.createBuffer(2, n, ctx.sampleRate);
        for (let c = 0; c < 2; c++) {
          const d = ir.getChannelData(c);
          let lp = 0;
          for (let i = 0; i < n; i++) {
            const s = i / ctx.sampleRate;
            lp += (Math.random() * 2 - 1 - lp) * (0.55 - 0.4 * Math.min(1, s / 0.8)); // the longer it rings, the duller
            d[i] = lp * Math.exp(-s / 0.42) * (s < 0.012 ? s / 0.012 : 1);
          }
          for (let k = 0; k < 3; k++) d[Math.floor(([0.017, 0.039, 0.071][k] + 0.004 * c * (k + 1)) * ctx.sampleRate)] += [0.5, 0.35, 0.23][k]; // the walls: the left one is not as far as the right
        }
        echo = ctx.createGain();
        echo.gain.value = 0;
        const conv = node(ctx.createConvolver(), master);
        conv.buffer = ir;
        echo.connect(conv);
      }
      ready?.then(build).catch(() => {});
    } catch {
      ctx = null;
    }
  },
  ready: () => ready?.then(() => new Promise((r) => setTimeout(r))),
  // for tests: what is running and how loud each loop is just now
  get state() {
    return { ctx: ctx?.state, level, lanes: lanes && Object.fromEntries(Object.entries(lanes).map(([n, l]) => [n, +l.gain.value.toFixed(3)])) };
  },
  wake() {
    if (ctx?.state === 'suspended' && !document.hidden) ctx.resume();
  },
  // full, low, off
  toggle() {
    level = NEXT[level];
    store.set('ses', level);
    if (ctx) set(master.gain, LEVEL[level], 0.05);
    return level;
  },
  quiet() {
    live = false;
    if (lanes) for (const l of Object.values(lanes)) set(l.gain, 0, 0.12);
  },
  // the page went into the background (or came back): no sound from a tab nobody sees
  sleep(yes) {
    if (!ctx) return;
    if (yes) {
      Sound.quiet();
      setTimeout(() => document.hidden && ctx.suspend(), 250);
    } else ctx.resume();
  },
  // once per picture. wind: how windy the place is, gust: what blows just now (0..1); tuck: how folded he is; ph: where he is in a push
  update({ on, over, v, snow, deep, wind, gust, brake, fall, push, ph, tuck, steer, slip, s, inside = 0 }) {
    if (!lanes) return;
    if (!on) {
      if (live) Sound.quiet();
      return;
    }
    live = true;
    const t = ctx.currentTime,
      down = fall > 0,
      sn = clamp(Math.max(snow, deep), 0, 1),
      k = clamp(v / 22, 0, 1.35), // 1 at about 80 km/h
      rest = over && v < 1 ? 0.45 : 1, // behind the result card only the wind goes on, further away
      blow = clamp(0.3 * wind + 0.7 * gust, 0, 1),
      rush = clamp(v / 26, 0, 1.15) ** 2,
      flow = smooth(0.8, 12, v), // how much snow is on the move
      lean = Math.min(1, Math.abs(turn)),
      L = lanes;
    const mark = v * 0.12 + sn * 1.2 + turn * 0.7;
    news += (clamp(Math.abs(mark - was) * 30, 0, 1) - news) * (Math.abs(mark - was) * 30 > news ? 0.12 : 0.0035);
    was = mark;
    set(L.ruzgar.gain, (0.2 + 0.95 * blow) * rest * (1 - 0.8 * inside), 0.35); // inside: how far into a tunnel he is (0..1): the open wind stays outside, the rock answers the wheels
    if (echo) set(echo.gain, inside * 0.5, 0.3);
    set(L.ruzgar.cut, 600 + 2600 * blow, 0.35);
    set(L.hava.gain, rush * (1 - 0.4 * tuck), 0.18);
    set(L.hava.cut, 380 + 2000 * rush * (1 - 0.45 * tuck), 0.18);
    set(L.mont.gain, smooth(7, 26, v) * 0.5 * (1 - 0.6 * tuck) + (v > 0.5 ? 0.2 : 0.08) * gust, 0.25);
    set(L.mont.rate, 0.75 + 0.3 * k, 0.3);
    set(
      L.asfalt.gain,
      down ? 0 : (1 - sn) ** 1.2 * k ** 1.1 * (0.5 + 0.75 * rough(s)) * (0.72 + 0.28 * news) * (1 - 0.6 * brake) * (1 + 0.1 * tuck + 0.2 * lean),
      0.06,
    );
    set(L.asfalt.rate, 0.4 + 0.6 * k, 0.08);
    set(L.kar.gain, down ? 0 : sn * k ** 0.9 * 0.8 * (1 - 0.4 * brake), 0.07);
    set(L.kar.rate, 0.6 + 0.5 * k, 0.1);
    set(L.kayma.gain, down ? 0 : (brake * smooth(1.5, 10, v) * 0.75 + 0.16 * lean ** 2 * smooth(11, 24, v)) * (1 - sn), 0.05); // in a hard turn the wheels begin to give
    set(L.kayma.rate, 0.78 + 0.25 * k, 0.1);
    set(L.savrulma.gain, flow * (down ? 0.3 + 0.45 * sn : sn * Math.max(brake * 0.8, smooth(0.06, 0.24, Math.abs(slip)) * 0.75, deep * 0.6)), 0.06);
    set(L.savrulma.rate, 0.85 + 0.2 * k, 0.1);
    if (L.deniz) {
      const near = smooth(200, 1500, s); // the road comes down to the shore
      set(L.deniz.gain, (0.5 + 0.5 * near) * (1 - 0.35 * clamp(k, 0, 1)) * rest, 0.5);
      set(L.deniz.cut, 900 + 2600 * near, 0.5);
    }
    // a foot pushes off: once in every round of the push
    const p = ph % 1;
    if (push > 0.3 && !down && step < 0.06 && p >= 0.06 && p < 0.5) hit((sn > 0.45 ? 'kadim' : 'adim') + any(3), about(0.55, 0.25), about(1, 0.1), 0, 0.12);
    step = p;
    // sleeves and trouser legs, when he throws himself from one side to the other, crouches or comes up
    turn += (steer - turn) * 0.12;
    const folded = low ? tuck > 0.35 : tuck > 0.65;
    if (!down && v > 4 && t > hush && (Math.abs(turn - leant) > 0.75 || folded !== low)) {
      hit('hisirti' + any(3), about(0.35 + 0.45 * k, 0.2), about(1, 0.1), 0, clamp(turn, -1, 1) * 0.3);
      hush = t + 0.5;
      leant = turn;
      low = folded;
    } else if (Math.abs(turn) < 0.15) leant *= 0.95;
    // now and then a crack in the tar: front wheels, then the rear ones
    if (Math.abs(s - seen) > 30) crack = s + 8; // a new start
    seen = s;
    if (s > crack) {
      crack = s + 18 + 60 * Math.random() ** 1.6;
      if (sn < 0.5 && !down && v > 2.5) {
        const g = about(0.45, 0.35) * clamp(v / 16, 0.3, 1.1),
          r = about(1, 0.08),
          side = (Math.random() - 0.5) * 0.4;
        hit('ek' + any(3), g, r, 0, side);
        hit('ek' + any(3), g * 0.8, r * 0.97, 0.62 / v, side);
      }
    }
  },
  beep(go) {
    hit(go ? 'basla' : 'say', 1);
  },
  // the board is gone from under him: wood on the road, again and again, each time less
  knock() {
    let t = 0.02,
      g = 0.9;
    for (let i = 0, a = any(3); i < 5; i++) {
      hit('tahta' + ((a + i) % 3), g, about(1, 0.09), t, (Math.random() - 0.5) * 0.7);
      t += about(0.1 + 0.05 * i, 0.3);
      g *= about(0.55, 0.15);
    }
  },
  // the body strikes the ground
  thud() {
    hit('govde' + any(2), 0.8, about(1, 0.07));
    hit('hisirti' + any(3), 1.1, 0.85, 0.09);
  },
  // the ride is over: did he make it?
  finish(made) {
    hit(made ? 'bitis' : 'sure', 1, 1, 0.12);
  },
};
