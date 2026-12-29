// Rules and movement. Knows nothing about drawing.
import { clamp, mix, smooth } from './util.js';
import { M } from './maps.js';

export const { LIMIT, START, FINISH, JOINS } = M,
  RULES = 3, // goes up whenever a change here makes a ride faster or slower: times of different rules are not compared (leaderboard)
  FALL = 1.75, // seconds a fall costs
  PUSH = 9.5, // m/s: slower than this he pushes, faster he tucks
  GRADE = 0.075, // the slope the top speeds below are right for: 7.5 m down in 100 m of road
  SOON = 1.6; // seconds a strong gust is announced ahead
// where the browser keeps a map's best time: one for every set of rules, since a time ridden under faster rules could never be beaten again
const HOLD = M.hold; // metres a second squared the wheels hold sideways: on dry tar, on ice. Only the map of the real road has it (the filmed roads hardly bend)
// the speed a bend of this curvature can just be ridden at on dry tar
export const bendSpeed = (k) => (HOLD ? Math.sqrt((HOLD[0] * 0.9) / (0.88 * Math.max(Math.abs(k), 1e-4))) : 99);
export const bestKey = (id) => 'best.' + (RULES > 2 ? RULES + '.' : '') + id;
export const sceneAt = (s) => {
  let k = 0;
  while (k < JOINS.length && s >= JOINS[k]) k++;
  return k;
};

const FRESH = {
  s: START,
  d: 0.55,
  v: 0,
  psi: 0,
  phi: 0,
  steer: 0,
  time: LIMIT,
  tuck: 0,
  push: 0,
  ph: 0,
  brake: 0,
  fall: 0,
  slip: 0,
  vib: 0,
  inv: 0,
  falls: 0,
  snow: 0,
  wasSnow: 0,
  deep: 0,
  gust: 0,
  gustSoon: 0,
  grade: GRADE,
  windV: 0,
  wob: 0,
  over: 0,
  bend: 0,
  bendV: 0,
  shake: 0,
  snowT: 0,
  runT: 0,
  vmax: 0,
};

// on: { spray(n, burst), thud(), end(result) }
export function makeGame(W, on) {
  // s: metres along the road, d: metres right of the middle, phi: where the board points, psi: where it really goes
  const G = { ...FRESH, mode: 'load', t: 0, roll: 0, fdir: 1, stand: 1, count: 0 };
  const K = { l: 0, r: 0, u: 0, d: 0 };
  let back = 4.9; // how far the camera is behind; decides which of the three scenes counts

  function fall(dir) {
    if (G.inv > 0 || G.fall > 0) return;
    G.fall = 0.0001;
    G.fdir = dir || 1;
    G.falls++;
    G.shake = 0.35;
    on.thud();
    on.spray(46, 2.6);
  }

  function falling(dt, eL, eR) {
    G.fall += dt / FALL;
    G.v = Math.max(0, G.v - 8.5 * dt);
    G.s += G.v * dt;
    G.d = mix(G.d, clamp(G.d, eL + 0.5, eR - 0.5), Math.min(1, dt * 2.2));
    G.phi *= 1 - dt * 3;
    G.psi *= 1 - dt * 3;
    if (Math.random() < G.v * dt * 5) on.spray(2, 1.2);
    if (G.fall < 1) return;
    // back on the board, on the cleanest line nearby
    G.fall = 0;
    G.inv = 1.4;
    G.v = 3.2;
    G.psi = G.phi = G.slip = 0;
    let best = 0,
      cost = 9;
    for (let q = eL + 0.5; q < eR - 0.4; q += 0.15) {
      const c = W.snowAt(G.s + 3, q) + W.snowAt(G.s + 8, q) + Math.abs(q - G.d) * 0.25;
      if (c < cost) {
        cost = c;
        best = q;
      }
    }
    G.d = mix(G.d, best, 0.8);
  }

  // side wind: how strong depends on the place, the gusts come and go
  const gustAt = (t, s) => clamp(M.wind(s, smooth), 0, 1.2) * smooth(0.25, 0.85, 0.5 + 0.5 * Math.sin(t * 0.95 + 1.2) * Math.sin(t * 0.37 + 0.4));

  function step(dt) {
    const S = W.scenes[sceneAt(G.s - back)],
      run = G.mode === 'run';
    G.t += dt;
    if (run) {
      G.time -= dt; // what is left of the longest ride allowed; the clock he sees counts up and never stops, not even while he lies on the road
      G.runT += dt;
    }
    if (G.inv > 0) G.inv -= dt;
    const [eL, eR] = W.edges(G.s),
      out = Math.max(eL - G.d, G.d - eR),
      deep = (G.deep = clamp((out - 0.12) / 0.75, 0, 1));
    G.snow += ((out > 0 ? 1 : W.snowAt(G.s, G.d)) - G.snow) * Math.min(1, dt * 14);
    const snow = G.snow;
    if (G.fall > 0) {
      falling(dt, eL, eR);
      if (run) judge();
      return;
    }

    // what the keys ask for
    const turn = run ? K.r - K.l : 0;
    G.steer += clamp(turn - G.steer, -dt * 5.5, dt * 5.5);
    const up = run && K.u,
      braking = run && K.d,
      pushing = up && !braking && G.v < PUSH;
    G.brake += ((braking && G.v > 0.4 ? 1 : 0) - G.brake) * Math.min(1, dt * 7);
    G.push += ((pushing ? 1 : 0) - G.push) * Math.min(1, dt * 6);
    G.tuck += ((up && !pushing && !braking ? 1 : 0) - G.tuck) * Math.min(1, dt * 4.5);
    if (G.push > 0.05) G.ph += dt * 1.28;
    else G.ph = 0.7;

    // board heading, then the direction it really travels: asphalt holds, snow lets it slide
    const maxA = mix(0.42, 0.185, clamp(G.v / 14, 0, 1)) * Math.min(1, 19 / Math.max(G.v, 1)) ** 0.7 * mix(1, 2.1, snow) * (1 - 0.25 * G.tuck); // the faster he goes, the less the board may turn: at 100 km/h a full lean still crosses the road in about two seconds
    const wobble = G.wob > 0 ? Math.sin(G.t * 38) * 0.05 * G.wob : 0;
    G.wob = Math.max(0, G.wob - dt * 1.4);
    G.phi += (G.steer * maxA + wobble - G.phi) * Math.min(1, dt * mix(5.2, 3.0, snow));
    G.psi += (G.phi - G.psi) * Math.min(1, dt * mix(7.5, 1.05, snow) * (0.35 + 0.65 * Math.min(1, 9 / Math.max(3, G.v))));
    G.psi -= S.kappa(G.s) * G.v * dt * mix(0.12, 0.85, snow); // the road bends away underneath
    if (HOLD) {
      // a real road with real bends: the wheels hold only so much. Faster than that through a bend the board runs wide and scrubs off speed; much faster, he is thrown off
      const k = S.kappa(G.s),
        need = G.v * G.v * Math.abs(k) * (1 - mix(0.12, 0.85, snow)), // what the bend asks of the wheels; the rest is his own steering
        hold = mix(HOLD[0], HOLD[1], snow),
        over = (G.over = need / hold - 1);
      if (over > 0) {
        G.psi -= Math.sign(k) * ((need - hold) / Math.max(G.v, 4)) * dt;
        G.v = Math.max(0, G.v - dt * (1.5 + 5 * Math.min(over, 1.5)));
        G.shake = Math.max(G.shake, 0.06 * Math.min(1, over));
        if (run && Math.random() < dt * 30 * Math.min(1, over)) on.spray(1, 0);
        if (over > 1.1 && G.v > 9) fall(-Math.sign(k));
      }
      // what the display warns of: the next bend he is too fast for, its side, and the speed it can be taken at
      G.bend = 0;
      for (let x = 6; x < Math.max(70, G.v * 4.5); x += 4) {
        const kx = S.kappa(G.s + x),
          vx = bendSpeed(kx);
        if (vx < 26 && G.v * G.v > vx * vx + 2 * 4.2 * Math.max(0, x - G.v * 0.6)) {
          G.bend = Math.sign(kx);
          G.bendV = Math.min(vx, bendSpeed(S.kappa(G.s + x + 6)), bendSpeed(S.kappa(G.s + x + 12)));
          break;
        }
      }
    }
    // sliding sideways from snow onto grippy asphalt: a wobble, or a fall if it was too much
    const before = G.slip;
    G.slip = G.phi - G.psi;
    if (Math.abs(before) > 0.2 && snow < 0.35 && G.wasSnow > 0.6 && G.v > 9) {
      G.wob = Math.min(1.4, Math.abs(before) * 4);
      G.shake = Math.max(G.shake, 0.12);
      G.v *= 0.95;
      if (Math.abs(before) > 0.37) fall(Math.sign(before));
    }
    G.wasSnow = mix(G.wasSnow, snow, Math.min(1, dt * 6));

    G.gust = gustAt(G.t, G.s);
    G.gustSoon = Math.max(gustAt(G.t + SOON / 2, G.s + (G.v * SOON) / 2), gustAt(G.t + SOON, G.s + G.v * SOON)); // what the display warns of
    G.windV += ((run ? G.gust * mix(M.windPush[0], M.windPush[1], snow) * smooth(0.4, 3.5, G.v) : 0) - G.windV) * Math.min(1, dt * 3); // it carries a rolling board sideways, not one that stands

    // speed: it is the hill that drives him. Where the road falls away more he gets faster and ends up faster, where it flattens he loses speed
    G.grade += (S.fall(G.s) - G.grade) * Math.min(1, dt * 2.5);
    const hill = Math.sqrt(clamp((G.grade - 0.012) / (GRADE - 0.012), 0.12, 1.25)), // as the speed at which the air holds a rolling board does: with the root of the slope, less what the wheels eat
      top = (mix(21.5, 13, snow) + mix(7.5, 3, snow) * G.tuck) * hill * (1 - 0.7 * deep); // on a 7.5 % slope: standing up in the wind 77 km/h on dry tar, folded up 104
    let a = (top - G.v) * (G.v < top ? 0.075 + 0.05 * G.tuck : 0.42);
    if (!run) a = G.mode === 'end' ? -G.v * 0.55 : 0;
    if (G.push > 0.3) {
      const q = G.ph % 1;
      if (q > 0.06 && q < 0.56) a += mix(5.6, 3.0, snow) * G.push;
    }
    a -= G.brake * mix(6.8, 3.0, snow) * (G.v > 0.2 ? 1 : 0) + deep * (2.5 * smooth(0.3, 2.5, G.v) + G.v * 0.75); // deep snow stops a rolling board, but one can always push on at walking pace and get back to the road
    G.v = Math.max(0, G.v + a * dt);
    if (run && G.v < 0.6 && !up && !braking) G.v += 0.5 * dt;
    G.s += G.v * Math.cos(G.psi) * dt;
    G.d += (G.v * Math.sin(G.psi) + G.windV) * dt;
    G.roll += (G.v * dt) / 0.037;
    G.vib = clamp(G.v / 18, 0, 1) * mix(1, 0.35, snow);
    if (run && G.v > G.vmax) G.vmax = G.v;

    // the verge
    if (deep > 0.62 && G.v > 6.5) fall(Math.sign(G.d));
    if (out > 1.05) {
      G.d += (G.d > 0 ? -1 : 1) * (out - 1.05);
      G.psi *= 0.6;
      if (G.v > 4) G.v *= 1 - dt * 3;
    }

    if (run) {
      if (snow > 0.5) G.snowT += dt;
      judge();
    }
    if ((snow > 0.45 && G.v > 4) || deep > 0.1 || (G.brake > 0.5 && G.v > 2)) {
      const n = G.v * dt * (snow * 3.2 + deep * 8 + G.brake * 3 + Math.abs(G.slip) * 14);
      on.spray(Math.floor(n) + (Math.random() < n % 1 ? 1 : 0), 0);
    }
  }

  function judge() {
    if (G.s >= FINISH) finish(true);
    else if (G.time <= 0) finish(false);
  }
  function finish(ok) {
    G.mode = 'end';
    const over = ok ? (G.s - FINISH) / Math.max(1, G.v * Math.cos(G.psi)) : 0, // the line lay somewhere within the last step
      t = Math.min(LIMIT, G.runT - over);
    on.end({
      ok,
      t,
      falls: G.falls,
      snow: G.runT ? G.snowT / G.runT : 0,
      avg: ((Math.min(G.s, FINISH) - START) / Math.max(1, t)) * 3.6,
      top: G.vmax * 3.6,
      left: Math.max(0, FINISH - G.s),
    });
  }

  // the board steers itself down the asphalt; used to check a whole run
  const auto = { aim: 0.4, next: 0 };
  function demo() {
    K.u = 1;
    K.d = 0;
    if (HOLD) {
      // brake in time for what comes: no faster than each bend ahead allows, given the room left to slow down in
      const S = W.scenes[0];
      let most = 99;
      for (let x = 0; x < 150; x += 3) most = Math.min(most, Math.sqrt(bendSpeed(S.kappa(G.s + x)) ** 2 * 0.86 + 2 * 4.6 * Math.max(0, x - 6)));
      if (G.v > most) {
        K.u = 0;
        K.d = 1;
      } else if (G.v > most - 1.2) K.u = 0;
    }
    if (G.t > auto.next) {
      auto.next = G.t + 0.25;
      const [a, b] = W.edges(G.s + G.v * 0.8);
      let best = 1e9;
      for (let q = a + 0.35; q < b - 0.35; q += 0.12) {
        let c = Math.abs(q - G.d) * 0.35 + Math.max(0, 0.7 - (q - a)) * 2 + Math.max(0, 0.7 - (b - q)) * 2;
        for (const l of [0.35, 0.7, 1.1, 1.6]) c += W.snowAt(G.s + G.v * l, q);
        if (c < best) {
          best = c;
          auto.aim = q;
        }
      }
    }
    const e = auto.aim - G.d - Math.sin(G.psi) * G.v * 0.4;
    K.r = e > 0.1 ? 1 : 0;
    K.l = e < -0.1 ? 1 : 0;
  }

  return {
    G,
    K,
    step,
    demo,
    restart() {
      Object.assign(G, FRESH, { count: 3.2, mode: 'count' });
      auto.next = 0;
    },
    release() {
      K.l = K.r = K.u = K.d = 0;
    },
    setBack(b) {
      back = b;
    },
  };
}
