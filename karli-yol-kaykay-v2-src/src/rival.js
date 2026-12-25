// Somebody else on the road: a ride written down earlier (a ghost, ghost.js) or another player (stream.js).
// The same body as the player's own, moved by the same code; only where he is comes from the notes.
import { Scene } from 'three';
import { clamp, mix, smooth } from './util.js';
import { START, FALL } from './game.js';
import { M } from './maps.js';
import { makeRide } from './ride.js';

export const D0 = 0.55; // where one stands at the start, metres right of the middle
// how solid he is near and far away, how dark his shadow; from how near on he fades (riding in each other he would only hide the board under the player's feet)
const GHOST = { near: 0.68, far: 0.92, shadow: 0.5, fade: [0.45, 2.1], least: 0, back: [-0.9, 0.5] },
  LIVE = { near: 1, far: 1, shadow: 0.9, fade: [0.15, 0.85], least: 0.3, back: [-2.6, -1.4] };

// SK: the skater, W: the road
export function makeRival(SK, W) {
  const who = SK.another({ away: true }),
    ride = makeRide(),
    scene = new Scene(),
    u = who.mesh.material.uniforms,
    R = { s: START, d: D0, v: 0, phi: 0, psi: 0, steer: 0, push: 0, tuck: 0, brake: 0, slip: 0, snow: 0, fall: 0, which: -1, t: 0, ph: 0.7, vib: 0, roll: 0, stand: 1, gust: 0 },
    self = { R, scene, who, shadow: who.shadow, balls: who.parts.flatMap((q) => q.balls), head: who.parts[0].balls[2], ahead: 0, alpha: 0, player: null, name: '' };
  let shown = 0, // comes and goes softly
    snap = true,
    look = GHOST;
  ride.use(who.falls, W.edges);
  scene.add(who.group);
  who.shadow.visible = false;

  // player: what tells where he is (null: nobody), tint: the colour of his jacket
  self.be = (player, name = '', tint = M.ghost, live = false) => {
    self.player = player;
    self.name = name;
    look = live ? LIVE : GHOST;
    u.uTint.value.set(...tint);
    self.reset();
  };
  self.reset = () => {
    R.fall = 0;
    Object.assign(R, { s: START, d: D0, v: 0, phi: 0, psi: 0, steer: 0, push: 0, tuck: 0, brake: 0, slip: 0, which: -1, ph: 0.7, stand: 1 });
    ride.back(R);
    ride.motion.reset(R);
    shown = 0;
    snap = true;
  };
  // t: seconds since the start, G: the player, S: the part of the road the camera is on, light(uniforms, R): how the ground here lights him
  self.step = (t, G, S, dt, light) => {
    self.alpha = 0;
    who.shadow.visible = false;
    if (!self.player) return;
    const fell = R.fall > 0;
    self.player.read(t, R);
    if (fell && !(R.fall > 0)) {
      ride.back(R); // up again, at another place
      ride.motion.reset(R);
      shown = 0;
      snap = true;
    }
    const [eL, eR] = W.edges(R.s),
      on = R.s > S.s0 + 1 && R.s < S.s0 + (S.n - 3) * S.step, // this part of the road
      ahead = R.s - G.s,
      side = R.d - G.d;
    R.snow += ((R.d < eL || R.d > eR ? 1 : W.snowAt(R.s, R.d)) - R.snow) * Math.min(1, dt * 14);
    R.t = G.t + 3.7;
    R.ph = R.push > 0.05 ? R.ph + dt * 1.28 : 0.7;
    R.vib = clamp(R.v / 18, 0, 1) * mix(1, 0.35, R.snow);
    R.roll += (R.v * dt) / 0.037;
    R.gust = G.gust;
    R.stand += ((R.v < 0.5 && R.push < 0.2 && !(R.fall > 0) ? 1 : 0) - R.stand) * Math.min(1, dt * 5);
    // nobody may stand between the camera and the player
    const room = mix(look.least, 1, smooth(...look.fade, Math.hypot(ahead * 0.7, side))) * smooth(...look.back, ahead),
      over = 1 - smooth(self.player.total + 0.4, self.player.total + 1.8, t),
      down = 1 - smooth(0.86, 0.99, R.fall);
    shown += ((on ? 1 : 0) - shown) * Math.min(1, dt * 4);
    const a = shown * room * over * down * (1 - smooth(210, 260, ahead));
    self.ahead = ahead;
    if (!on || ahead < look.back[0]) return;
    who.update(ride.root, ride.place(R, S, R.steer, dt, snap ? { snap: true } : null), ride.board);
    snap = false;
    ride.under(who.shadow.matrix, who.half());
    who.shadow.matrixWorldNeedsUpdate = true;
    light(u, R, S);
    u.uSnowy.value = M.snowy(R.s, smooth);
    self.alpha = a * mix(look.near, look.far, smooth(12, 60, ahead)); // small and far away a ghost must not get lost in the snow
    who.dark.value = a * look.shadow * (1 - smooth(30, 55, ahead));
    who.shadow.visible = who.dark.value > 0.01;
  };
  return self;
}
