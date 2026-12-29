// How the body answers the steering, the road and its own weight. Knows nothing about drawing and gives nothing back to the rules.
// A rider turns from the head down: he looks where he wants to go, the shoulders open, the hips follow and load the knees, the board tips over its trucks.
// How far he leans is what the turn really pulls at him (speed times change of direction); the key held down only keeps him in it.
// So letting go is not simply standing up again: to straighten the course he leans the other way for a moment, as he must on a real board.
// And he is never a statue: nothing starts or stops all at once (legs, trunk and arms each in their own time), the arms hang from the shoulders and swing on after them,
// every gain and loss of speed rocks him, the road knocks at his knees, and he keeps catching a balance that is never quite there.
import { clamp, smooth } from './util.js';

const FULL = 0.61; // lean 1 = 35 degrees, as in the turning poses
const spring = () => ({ x: 0, v: 0 });
function pullTo(q, t, w, z, dt) {
  q.v += ((t - q.x) * w * w - 2 * z * w * q.v) * dt;
  q.x += q.v * dt;
  return q.x;
}
// the same number between -1 and 1 for the same n; and a soft wave through such numbers that never repeats (about -1..1, mostly well inside)
const dice = (n) => {
  const x = Math.sin(n * 12.9898 + 4.1414) * 43758.5453;
  return 2 * (x - Math.floor(x)) - 1;
};
const fade = (f) => f * f * f * (f * (f * 6 - 15) + 10);
const one = (t, k) => {
  const i = Math.floor(t),
    f = t - i,
    u = fade(f),
    o = k * 71.7;
  return 2 * ((1 - u) * dice(i + o) * f + u * dice(i + 1 + o) * (f - 1));
};
const wave = (t, k) => one(t, k) + 0.5 * one(t * 2.17 + 3.1, k + 0.37);

export function makeMotion() {
  const head = spring(),
    up = spring(),
    low = spring(),
    quick = spring(),
    deck = spring(),
    rise = spring(),
    open = spring(),
    deep = spring(),
    drift = spring(),
    busy = spring(),
    tuckL = spring(),
    tuckU = spring(),
    brakeL = spring(),
    brakeU = spring(),
    push = spring(),
    stand = spring(),
    surge = spring(),
    bob = spring(),
    bal = spring(),
    fore = spring(),
    twist = spring(),
    gaze = spring(),
    wing = spring(),
    sail = spring(),
    aL = [spring(), spring(), spring()], // the hands: to his right, up, back (cm from where the pose has them)
    aR = [spring(), spring(), spring()],
    all = [head, up, low, quick, deck, rise, open, deep, drift, busy, tuckL, tuckU, brakeL, brakeU, push, stand, surge, bob, bal, fore, twist, gaze, wing, sail, ...aL, ...aR];
  stand.x = 1; // he begins standing by the road
  let psi = 0,
    pull = 0,
    held = 0,
    speed = 0,
    acc = 0,
    turnT = 0,
    slot = -1,
    hop = -1;
  // look: head into the turn, up / low: lean of shoulders and arms / of hips and legs, deck: tilt of the board, rise: cm up or down,
  // tuckL / tuckU, brakeL / brakeU: how folded he is, how far into the slide, legs and trunk each in their own time; push, stand: the same, begun softly,
  // deep: crouched with a hand at the ground, drift: board turned across, busy: in or just out of a turn, the arms stay out,
  // gaze: where the road ahead takes his eyes (radians to the right), sail: up out of the tuck and faster than a standing man can go, he stands tall with the arms wide and lets the wind brake him,
  // sway, fore, bob: the hips to his right, back, up (cm); roll, pitch, twist: the chest to the right, forward, turned right (degrees); nod: the head down (degrees);
  // hL, hR: the hands (cm: right, up, back); kL, kR: the knees swung out (degrees); yaw: the board turned a little under him (degrees)
  const m = {
    look: 0,
    up: 0,
    low: 0,
    deck: 0,
    rise: 0,
    tuck: 0,
    tuckL: 0,
    tuckU: 0,
    brakeL: 0,
    brakeU: 0,
    push: 0,
    stand: 1,
    deep: 0,
    drift: 0,
    busy: 0,
    gaze: 0,
    sail: 0,
    sway: 0,
    fore: 0,
    bob: 0,
    roll: 0,
    pitch: 0,
    twist: 0,
    nod: 0,
    hL: [0, 0, 0],
    hR: [0, 0, 0],
    kL: 0,
    kR: 0,
    yaw: 0,
  };

  // G: the state of the game, want: the steering key (-1..1), kappa: bend of the road here, ahead: how far the road turns in the next metres (radians to the right)
  function step(G, want, kappa, dt, ahead = 0) {
    if (!(dt > 0)) return m; // the picture drawn again while the game stands still
    const out = G.fall > 0,
      t = G.t,
      turn = clamp((G.psi - psi) / Math.max(dt, 1e-4) + kappa * G.v, -2, 2);
    psi = G.psi;
    pull += (Math.atan((G.v * turn) / 9.81) / FULL - pull) * Math.min(1, dt * 15);
    held = Math.abs(G.steer) > 0.7 ? held + dt : 0;
    // how the board is driven on or held back under him, m/s² (put back on the road after a fall it does not count)
    const dv = G.v - speed;
    acc += ((Math.abs(dv) > 3 ? 0 : clamp(dv / Math.max(dt, 1e-4), -12, 12)) - acc) * Math.min(1, dt * 10);
    speed = G.v;
    const n = Math.max(1, Math.ceil(dt * 120)),
      h = dt / n,
      slip = Math.abs(G.slip),
      snow = G.snow || 0,
      vib = G.vib || 0,
      gust = G.gust || 0,
      still = G.stand ?? 0,
      moving = smooth(1.5, 7, G.v),
      wake = smooth(0.6, 4, t), // none of this in the first moments: the game fades in from a still picture of him
      // how much he has to do to stay on: the rough road, snow under the wheels, a board that slides, the wind, the scrubbing of a slide
      rough = clamp(0.3 + 0.45 * vib + 1.3 * snow * moving + 3 * slip + 0.5 * gust * moving + (G.wob || 0) + 0.7 * G.brake * moving, 0, 2.4),
      // how freely he moves: folded up small or standing by the road he keeps still, pushing he has other things to do
      free = out ? 0 : wake * (1 - 0.62 * G.tuck) * (1 - 0.45 * still) * (1 - 0.4 * G.push),
      act = free * (0.55 + 0.45 * moving) * (0.75 + 0.5 * rough),
      goal0 = out ? 0 : clamp(G.steer * 0.6 * clamp(G.v / 9, 0.2, 1) + pull * 0.58 + clamp(G.slip * 1.7, -0.75, 0.75), -1.25, 1.25) * (1 - 0.6 * G.brake),
      // crouched and a hand at the ground: in a long hard turn, or when the board slides away sideways on snow
      crouch = out ? 0 : Math.max(smooth(0.5, 1, held) * smooth(9, 13, G.v), smooth(0.1, 0.26, slip) * smooth(4, 8, G.v)) * (1 - G.brake),
      across = out ? 0 : smooth(0.08, 0.26, slip) * smooth(0.3, 0.7, snow) * smooth(4, 8, G.v) * (1 - G.brake),
      unfold = Math.max(smooth(0.5, 1, Math.abs(up.x)), crouch); // nobody turns hard in a tuck: he comes up, opens the arms, and folds again afterwards (a tap of the key does not bring him up)
    // a turn is not one pose held: he settles into it, leans a little further the longer it lasts, and the outside arm comes up like a wing
    turnT = Math.abs(goal0) > 0.4 ? turnT + dt : Math.max(0, turnT - dt * 3);
    const long = smooth(0.1, 1.0, turnT),
      inTurn = smooth(0.3, 0.8, Math.abs(goal0)),
      // going straight he is never dead straight: the weight wanders from edge to edge, shoulders first
      wLow = act * (1 - 0.6 * inTurn) * 0.11 * wave(t * 0.29, 1),
      wUp = act * (1 - 0.5 * inTurn) * (0.15 * wave(t * 0.29 + 0.35, 1) + 0.06 * wave(t * 0.71, 2)),
      breath = 0.04 * inTurn * Math.sin(t * 4.4 + 1.3 * wave(t * 0.4, 3)),
      goal = goal0 * (0.9 + 0.1 * long) + wLow + breath,
      goalUp = goal0 * (0.9 + 0.13 * long) + want * 0.22 * clamp(G.v / 9, 0.3, 1) * (1 - 0.6 * G.brake) + wUp + breath * 1.6 - gust * 0.07 * moving * (1 - inTurn), // the shoulders commit before the board has turned
      side = low.x >= 0 ? 1 : -1;
    // now and then his balance slips a little and is caught at once: the hips go, the shoulders answer, the arms swing out and settle
    const k = Math.floor(t / 0.31);
    if (k !== slot) {
      slot = k;
      const r = dice(k * 3 + 1),
        r2 = dice(k * 3 + 2),
        r3 = dice(k * 3 + 3);
      if (Math.abs(r) < 0.07 + 0.17 * Math.min(rough, 1.6)) {
        const s = Math.sign(r2) * (0.55 + 0.45 * Math.abs(r3)) * (0.5 + 0.9 * rough) * free * (0.4 + 0.6 * moving);
        bal.v += 17 * s;
        twist.v += 30 * s * r3;
        aL[0].v -= 62 * s * (r3 > 0 ? 1 : 0.5);
        aR[0].v -= 62 * s * (r3 > 0 ? 0.5 : 1);
        aL[1].v += 48 * Math.abs(s) * (s < 0 ? 1 : 0.35);
        aR[1].v += 48 * Math.abs(s) * (s > 0 ? 1 : 0.35);
      }
    }
    // the road is not a table: every so often it knocks at his knees, and the hands come after
    const kb = Math.floor(t / 0.17);
    if (kb !== hop) {
      hop = kb;
      if (!out && Math.abs(dice(kb * 5 + 0.5)) < 0.26 * vib) {
        const a = (0.5 + Math.abs(dice(kb * 5 + 1.5))) * wake;
        bob.v -= 22 * a;
        aL[1].v -= 9 * a;
        aR[1].v -= 11 * a;
        fore.v += 5 * dice(kb * 5 + 2.5) * a;
      }
    }
    const sailTo = out ? 0 : smooth(0.5, 1.8, -acc) * (1 - G.brake) * (1 - G.tuck) * smooth(9, 14, G.v) * (1 - inTurn);
    const drift3 = [0, 1].map((j) => [act * (4.2 * wave(t * 0.27, 21 + j) + 1.6 * wave(t * 0.9, 23 + j)), act * 3.4 * wave(t * 0.33, 25 + j), act * 3.8 * wave(t * 0.25, 27 + j)]), // where each hand wanders to by itself
      balTo = act * 2.3 * wave(t * 0.37, 11),
      foreTo = act * 1.7 * wave(t * 0.31, 12),
      twistTo = act * 4.5 * wave(t * 0.33, 13),
      gazeTo = out ? 0 : clamp(ahead * 0.6, -0.6, 0.6) + free * (0.08 + 0.2 * still) * wave(t * 0.23, 14); // standing by the road he looks about
    const wingTo = out ? 0 : long * smooth(0.3, 0.9, Math.abs(low.x)) * (1 - clamp(deep.x, 0, 1)) * (1 - G.tuck);
    for (let i = 0; i < n; i++) {
      const back = Math.abs(goal) < Math.abs(low.x) && goal * low.x >= 0 ? 0.74 : 1, // coming out of a turn takes longer than going in
        v0 = up.v;
      pullTo(head, clamp(want * 0.75 + goal0 * 0.45, -1, 1), 12, 1, h);
      pullTo(up, clamp(goalUp, -1.25, 1.25), 7.2 * back, 0.72, h);
      pullTo(low, clamp(goal, -1.25, 1.25), 5.4 * back, 0.8, h); // a quick tap of the key is a shift of weight, not a whole turn
      pullTo(quick, goal0, 10.5 * back, 0.8, h); // the board itself answers as fast as ever
      pullTo(deck, clamp(quick.x * 0.6 + pull * 0.55, -1, 1), 15, 0.9, h);
      // passing from one edge to the other he is light for a moment, in the turn he is pressed into his knees
      pullTo(rise, 5.5 * clamp(Math.abs(low.v) / 2.6, 0, 1) * (1 - Math.min(1, Math.abs(low.x))) ** 2 - 4.5 * Math.min(1, Math.abs(pull)), 13, 0.8, h);
      pullTo(open, unfold, unfold > open.x ? 9 : 3.6, 1, h);
      pullTo(deep, crouch, crouch > deep.x ? 5 : 3.5, 1, h);
      pullTo(drift, across * Math.sign(G.slip || 1), 8, 1, h);
      const b = Math.max(smooth(0.25, 0.7, Math.abs(low.x)), out ? 0 : smooth(0.95, 1.7, rough) * moving * (1 - G.tuck)); // on snow, or with the board sliding, the arms are out as well
      pullTo(busy, b, b > busy.x ? 9 : 2.2, 1, h);
      // folding up: the knees give first, the trunk and the hands follow; coming up the arms and the trunk open first. Into a slide the hand goes down before the board comes round
      pullTo(tuckL, G.tuck, G.tuck > tuckL.x ? 11 : 6.5, 1, h);
      pullTo(tuckU, G.tuck, G.tuck > tuckU.x ? 6.5 : 12, 1, h);
      pullTo(brakeU, G.brake, G.brake > brakeU.x ? 9.5 : 6, 1, h);
      pullTo(brakeL, G.brake, G.brake > brakeL.x ? 6.8 : 10, 1, h);
      pullTo(push, G.push, 11, 1, h);
      pullTo(stand, still, 7, 1, h);
      pullTo(surge, out ? 0 : clamp(acc / 7, -1, 1), 7.5, 0.5, h);
      pullTo(bob, 0, 14, 0.33, h);
      pullTo(bal, balTo, 5.5, 0.5, h);
      pullTo(fore, foreTo, 5, 0.55, h);
      pullTo(twist, twistTo, 6, 0.5, h);
      pullTo(gaze, gazeTo, 6, 1, h);
      pullTo(wing, wingTo, wingTo > wing.x ? 4.5 : 5, 0.75, h);
      pullTo(sail, sailTo, sailTo > sail.x ? 4.5 : 2.2, 0.9, h);
      // the arms have weight of their own: they hang back when the shoulders go, swing through and settle; each a little differently
      const sh = clamp((up.v - v0) / h, -60, 60),
        w = wing.x,
        tx = (j) => drift3[j][0] - (j ? -1 : 1) * (2.5 * Math.max(0, -bob.x) + 6 * sail.x) + (side > 0 ? (j ? 0 : -8) : j ? 8 : 0) * w,
        ty = (j) => drift3[j][1] + (side > 0 === !j ? 21 : -7) * w + 0.5 * bob.x + (j ? 8 : 10) * sail.x,
        tz = (j) => drift3[j][2] + surge.x * 7 * (j ? 1 : 0.8);
      [aL, aR].forEach((a, j) => {
        const kx = j ? 74 : 56,
          cx = j ? 8 : 6.6;
        a[0].v += (sh * -13 + (tx(j) - a[0].x) * kx - a[0].v * cx) * h;
        a[0].x += a[0].v * h;
        pullTo(a[1], ty(j) + Math.abs(a[0].x) * 0.3, j ? 7.4 : 8.1, 0.5, h);
        pullTo(a[2], tz(j), j ? 6.9 : 6.2, 0.52, h);
      });
    }
    const o = 1 - clamp(open.x, 0, 1),
      slow = 0.35 + 0.65 * smooth(1, 6, G.v); // the slower the slide, the more he is up again
    m.look = head.x;
    m.up = up.x;
    m.low = low.x;
    m.deck = clamp(deck.x, -1.05, 1.05) * (1 - G.push);
    m.rise = rise.x;
    m.tuckL = m.tuck = clamp(tuckL.x, 0, 1) * o;
    m.tuckU = clamp(tuckU.x, 0, 1) * o;
    m.brakeL = clamp(brakeL.x, 0, 1) * slow;
    m.brakeU = clamp(brakeU.x, 0, 1) * slow;
    m.push = clamp(push.x, 0, 1);
    m.stand = clamp(stand.x, 0, 1);
    m.deep = clamp(deep.x, 0, 1);
    m.drift = clamp(drift.x, -1, 1);
    m.sail = clamp(sail.x, 0, 1);
    m.busy = clamp(Math.max(busy.x, m.sail) + act * 0.32 * Math.max(0, wave(t * 0.19, 15)) * (1 - inTurn) + 0.45 * free * (1 - smooth(6, 15, G.v)) * (1 - still), 0, 1); // rolling slowly the arms are out as well
    m.gaze = gaze.x;
    m.sway = clamp(bal.x, -6, 6);
    m.fore = clamp(fore.x + surge.x * 2.2, -6, 6);
    m.bob = clamp(bob.x, -4, 3);
    m.roll = clamp(-bal.x * 1.25, -8, 8);
    m.pitch = clamp(surge.x * -6.5 - fore.x * 1.1, -9, 9);
    m.twist = clamp(twist.x, -10, 10);
    m.nod = clamp(surge.x * 3 - bob.x * 0.8, -6, 6);
    for (let j = 0; j < 3; j++) {
      m.hL[j] = clamp(aL[j].x, -22, 22);
      m.hR[j] = clamp(aR[j].x, -22, 22);
    }
    m.kL = clamp(bal.x * 1.3 + act * 2.2 * wave(t * 0.41, 31), -7, 7);
    m.kR = clamp(bal.x * 1.3 + act * 2.2 * wave(t * 0.36, 32), -7, 7);
    m.yaw = out ? 0 : G.brake * moving * 3.2 * wave(t * 2.1, 33);
    return m;
  }
  return {
    m,
    step,
    reset(G) {
      for (const q of all) q.x = q.v = 0;
      stand.x = G.stand ?? 0;
      push.x = G.push || 0;
      psi = G.psi;
      speed = G.v;
      pull = held = acc = turnT = 0;
    },
  };
}
