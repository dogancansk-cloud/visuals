// All sound is made here, nothing is downloaded: four lanes of filtered noise (wind, wheels, grit, snow) and a few tones
let ctx = null,
  master,
  lanes = null,
  on = true,
  grain = null;
const SEC = 4,
  RATE = 48000;

// one long piece of soft noise that loops without a click; made while the game loads so that pressing Start costs nothing
export function prepareSound() {
  const n = SEC * RATE,
    d = new Float32Array(n),
    f = RATE * 0.2;
  let l = 0;
  for (let i = 0; i < n; i++) {
    l = l * 0.6 + (Math.random() * 2 - 1) * 0.4;
    d[i] = l;
  }
  for (let i = 0; i < f; i++) {
    const t = i / f;
    d[i] = d[i] * t + d[n - f + i] * (1 - t);
  }
  grain = d;
}
let noise = null; // the one buffer all four lanes play, each from another place
function lane(type, freq, q, offset) {
  if (!noise) {
    noise = ctx.createBuffer(1, grain.length, RATE);
    noise.copyToChannel(grain, 0);
  }
  const b = noise,
    s = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    gain = ctx.createGain();
  s.buffer = b;
  s.loop = true;
  s.loopEnd = SEC - 0.2;
  filter.type = type;
  filter.frequency.value = freq;
  filter.Q.value = q;
  gain.gain.value = 0;
  s.connect(filter).connect(gain).connect(master);
  s.start(0, offset);
  return { filter, gain };
}
function tone(type, from, to, peak, attack, length, delay = 0) {
  if (!ctx) return;
  const o = ctx.createOscillator(),
    g = ctx.createGain(),
    t = ctx.currentTime + delay;
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  if (to !== from) o.frequency.exponentialRampToValueAtTime(to, t + length * 0.6);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.001, t + length);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + length + 0.1);
}

export const Sound = {
  start() {
    // browsers allow sound only after a key or a click
    if (ctx) {
      ctx.resume();
      return;
    }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = on ? 0.8 : 0;
      // a soft ceiling: a fall at full speed in a gust stacks thud, hiss and wind
      const lim = ctx.createDynamicsCompressor();
      lim.threshold.value = -9;
      lim.knee.value = 9;
      lim.ratio.value = 12;
      lim.attack.value = 0.003;
      lim.release.value = 0.2;
      master.connect(lim).connect(ctx.destination);
      lanes = {
        wind: lane('lowpass', 300, 0.3, 0), // deep and soft: a hiss tires the ear
        roll: lane('bandpass', 180, 0.8, 0.9),
        grit: lane('bandpass', 900, 1.2, 1.7),
        hiss: lane('highpass', 2600, 0.4, 2.6),
      };
    } catch {
      ctx = null;
    }
  },
  wake() {
    if (ctx?.state === 'suspended' && !document.hidden) ctx.resume();
  },
  toggle() {
    on = !on;
    if (ctx) master.gain.setTargetAtTime(on ? 0.8 : 0, ctx.currentTime, 0.05);
    return on;
  },
  quiet() {
    if (ctx) for (const l of Object.values(lanes)) l.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
  },
  // the page went into the background (or came back): no sound from a tab nobody sees
  sleep(yes) {
    if (!ctx) return;
    if (yes) {
      Sound.quiet();
      setTimeout(() => document.hidden && ctx.suspend(), 250);
    } else ctx.resume();
  },
  update({ v, snow, wind, brake, fall, on: riding }) {
    if (!ctx) return;
    const t = ctx.currentTime,
      k = v / 18,
      up = fall > 0 ? 0 : 1,
      gust = 0.75 + 0.25 * Math.sin(t * 0.7) * Math.sin(t * 1.9);
    const set = (l, volume, freq, tc = 0.1) => {
      l.gain.gain.setTargetAtTime(riding ? volume : 0, t, tc);
      if (freq) l.filter.frequency.setTargetAtTime(freq, t, tc);
    };
    set(lanes.wind, (0.03 + wind * 0.08 + k * k * 0.12) * gust, 230 + wind * 150 + k * 230 + 50 * Math.sin(t * 0.9), 0.3);
    set(lanes.roll, k * (1 - snow) * 0.42 * up, 90 + k * 170);
    set(lanes.grit, k * (1 - snow) * 0.045 * up, 450 + k * 700);
    set(lanes.hiss, (k * snow * 0.11 + brake * k * 0.16) * up + (fall > 0 ? k * 0.2 : 0));
  },
  beep(go) {
    tone('sine', go ? 880 : 520, go ? 880 : 520, 0.22, 0.01, go ? 0.5 : 0.18);
  },
  // the board is gone from under him: wood on the road
  knock() {
    tone('triangle', 420, 170, 0.34, 0.002, 0.09);
    tone('triangle', 300, 120, 0.2, 0.002, 0.11, 0.07);
  },
  // the body strikes the ground
  thud() {
    tone('sine', 130, 38, 0.6, 0.004, 0.35);
  },
  win() {
    [523, 659, 784].forEach((f, i) => tone('triangle', f, f, 0.18, 0.02, 0.7, i * 0.13));
  },
};
