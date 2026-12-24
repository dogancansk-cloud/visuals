// How the body answers the steering. Knows nothing about drawing and gives nothing back to the rules.
// A rider turns from the head down: he looks where he wants to go, the shoulders open, the hips follow and load the knees, the board tips over its trucks.
// How far he leans is what the turn really pulls at him (speed times change of direction); the key held down only keeps him in it.
// So letting go is not simply standing up again: to straighten the course he leans the other way for a moment, as he must on a real board.
import { clamp, smooth } from './util.js';

const FULL = 0.61; // lean 1 = 35 degrees, as in the turning poses
const spring = () => ({ x: 0, v: 0 });
function pullTo(q, t, w, z, dt) {
  q.v += ((t - q.x) * w * w - 2 * z * w * q.v) * dt;
  q.x += q.v * dt;
  return q.x;
}

export function makeMotion() {
  const head = spring(),
    up = spring(),
    low = spring(),
    deck = spring(),
    rise = spring(),
    arm = spring(),
    open = spring(),
    deep = spring(),
    drift = spring(),
    busy = spring(),
    all = [head, up, low, deck, rise, arm, open, deep, drift, busy];
  let psi = 0,
    pull = 0,
    held = 0;
  // look: head into the turn, up / low: lean of shoulders and arms / of hips and legs, deck: tilt of the board, rise: cm up or down,
  // arm: how far the arms lag behind (cm), tuck: how folded he is, deep: crouched with a hand at the ground, drift: board turned across,
  // busy: in or just out of a turn, the arms stay out
  const m = { look: 0, up: 0, low: 0, deck: 0, rise: 0, arm: 0, tuck: 0, deep: 0, drift: 0, busy: 0 };

  // G: the state of the game, want: the steering key (-1..1), kappa: bend of the road here
  function step(G, want, kappa, dt) {
    if (!(dt > 0)) return m; // the picture drawn again while the game stands still
    const out = G.fall > 0,
      turn = clamp((G.psi - psi) / Math.max(dt, 1e-4) + kappa * G.v, -2, 2);
    psi = G.psi;
    pull += (Math.atan((G.v * turn) / 9.81) / FULL - pull) * Math.min(1, dt * 15);
    held = Math.abs(G.steer) > 0.7 ? held + dt : 0;
    const n = Math.max(1, Math.ceil(dt * 120)),
      h = dt / n,
      slip = Math.abs(G.slip),
      goal = out ? 0 : clamp(G.steer * 0.6 * clamp(G.v / 9, 0.2, 1) + pull * 0.58 + clamp(G.slip * 1.7, -0.75, 0.75), -1.25, 1.25) * (1 - 0.6 * G.brake),
      // crouched and a hand at the ground: in a long hard turn, or when the board slides away sideways on snow
      crouch = out ? 0 : Math.max(smooth(0.5, 1, held) * smooth(9, 13, G.v), smooth(0.1, 0.26, slip) * smooth(4, 8, G.v)) * (1 - G.brake),
      across = out ? 0 : smooth(0.08, 0.26, slip) * smooth(0.3, 0.7, G.snow) * smooth(4, 8, G.v) * (1 - G.brake),
      unfold = Math.max(smooth(0.45, 0.9, Math.abs(goal)), crouch); // nobody turns hard in a tuck: he comes up, opens the arms, and folds again afterwards
    for (let i = 0; i < n; i++) {
      const back = Math.abs(goal) < Math.abs(low.x) && goal * low.x >= 0 ? 0.74 : 1, // coming out of a turn takes longer than going in
        v0 = low.v;
      pullTo(head, clamp(want * 0.75 + goal * 0.45, -1, 1), 15, 1, h);
      pullTo(up, clamp(goal + want * 0.1, -1.25, 1.25), 13.5 * back, 0.82, h);
      pullTo(low, goal, 10.5 * back, 0.8, h);
      pullTo(deck, clamp(low.x * 0.6 + pull * 0.55, -1, 1), 15, 0.9, h);
      // passing from one edge to the other he is light for a moment, in the turn he is pressed into his knees
      pullTo(rise, 5.5 * clamp(Math.abs(low.v) / 4.5, 0, 1) * (1 - Math.min(1, Math.abs(low.x))) ** 2 - 4.5 * Math.min(1, Math.abs(pull)), 13, 0.8, h);
      arm.v += (clamp((low.v - v0) / h, -60, 60) * -9 - arm.x * 70 - arm.v * 8) * h; // the arms have weight of their own
      arm.x += arm.v * h;
      pullTo(open, unfold, unfold > open.x ? 9 : 3.6, 1, h);
      pullTo(deep, crouch, crouch > deep.x ? 8 : 5, 1, h);
      pullTo(drift, across * Math.sign(G.slip || 1), 8, 1, h);
      const b = smooth(0.25, 0.7, Math.abs(low.x));
      pullTo(busy, b, b > busy.x ? 9 : 2.2, 1, h);
    }
    m.look = head.x;
    m.up = up.x;
    m.low = low.x;
    m.deck = clamp(deck.x, -1.05, 1.05) * (1 - G.push);
    m.rise = rise.x;
    m.arm = clamp(arm.x, -16, 16);
    m.tuck = G.tuck * (1 - clamp(open.x, 0, 1));
    m.deep = clamp(deep.x, 0, 1);
    m.drift = clamp(drift.x, -1, 1);
    m.busy = clamp(busy.x, 0, 1);
    return m;
  }
  return {
    m,
    step,
    reset(G) {
      for (const q of all) q.x = q.v = 0;
      psi = G.psi;
      pull = held = 0;
    },
  };
}
