// Where the rider, his board and the camera behind him are in the world, from the state of the game.
import * as THREE from 'three';
import { clamp, smooth } from './util.js';
import { FALL } from './game.js';
import { makeMotion } from './motion.js';

// x, but beyond lo and hi it comes to rest within m
const soft = (x, lo, hi, m) => (x < lo ? lo - m * (1 - Math.exp((x - lo) / m)) : x > hi ? hi + m * (1 - Math.exp((hi - x) / m)) : x);

export function makeRide() {
  const view = { back: 4.9, d: 0.4, yaw: 0, roll: 0, fov: 36, low: 0 },
    motion = makeMotion(),
    root = new THREE.Matrix4(),
    board = new THREE.Matrix4(),
    at = new THREE.Vector3(), // the ground under him
    a2 = new THREE.Vector3(),
    a3 = new THREE.Vector3(),
    a4 = new THREE.Vector3(),
    one = new THREE.Vector3(0.01, 0.01, 0.01),
    qa = new THREE.Quaternion(), // how he and the board stand on the road
    qb = new THREE.Quaternion(),
    E = new THREE.Euler(0, 0, 0, 'YXZ'),
    body = { d: 0, ahead: 0, tilt: 0, struck: false, d0: 0, s0: 0, yaw: 0, off: 0 }, // where a fall has carried him, whether he has hit the ground yet; how and where it began
    pose = {};
  let falls = null, // recorded falls
    edges = null, // the sides of the road
    rec = null, // the one going on
    snap = false; // take the new pose at once

  // how the road runs under a point: turned by `yaw`, tipped along and across it
  function lie(q, S, s, d, yaw, across) {
    S.at(s, d, 0, a3);
    S.at(s + 0.5, d, 0, a2);
    return q.setFromEuler(E.set(Math.asin(clamp(a2.sub(a3).normalize().y, -1, 1)), -yaw, across));
  }

  // true once, when he is back on the board after a fall: the camera goes straight behind him again (the snow hides it)
  function back(G) {
    if (!rec || G.fall > 0) return false;
    rec = null;
    body.ahead = body.tilt = 0;
    view.back = 4.85;
    view.d = G.d * 0.72 + 0.06;
    view.yaw = view.roll = view.low = 0;
    motion.reset(G);
    snap = true;
    return true;
  }

  // S: the part of the road he is on; custom: fixed camera, only for test pictures
  function camera(cam, G, S, dt, aspect, custom) {
    const f = (a, b, r) => a + (b - a) * Math.min(1, dt * r),
      fell = !!rec,
      d = fell ? body.d : G.d,
      done = G.mode === 'end', // after the ride the camera drops back a little
      fast = smooth(5, 29, G.v);
    view.d = f(view.d, fell ? d * 0.9 : d * 0.72 + 0.06, fell ? 5 : 3.6);
    // he slides on ahead of the place the rules keep for him: the camera follows him, lower and looking down a little
    view.back = f(
      view.back,
      4.75 - 0.95 * fast - 0.2 * G.tuck + (fell ? -0.25 - body.ahead * 0.92 : 0) + (done ? 2 : 0), // at speed it closes in while the lens opens: he stays as large, the road and its sides stretch and rush
      done ? 1 : fell ? 3.2 : 1.8,
    );
    view.yaw = f(view.yaw, G.psi * 0.55, 3);
    view.roll = f(view.roll, -G.phi * 0.16 * (fell ? 0.7 : 1) - motion.m.low * 0.03, 3);
    view.fov = f(view.fov, 37 + 17 * fast, 2); // the faster, the wider: the road rushes past at the edges
    view.low = f(view.low, fell ? 1 : 0, 2.4);
    G.shake = Math.max(0, G.shake - dt * 0.5);
    const t = G.t,
      amp = 0.0015 * (G.v / 17) ** 1.5 + G.shake * 0.035,
      buzz = 0.0007 * fast * G.vib, // the rough tar under the wheels, felt in the picture at speed
      H = custom?.h ?? 1.56 - 0.2 * fast - 0.44 * view.low * (1 - 0.45 * fast),
      sc = G.s - view.back;
    S.at(sc, view.d, 0, a3);
    a3.y = Math.max(a3.y, S.at(sc, 0, 0, a2).y) + H;
    S.at(sc + 30, view.d * 0.55 + d * 0.2, 0, a2);
    a2.y += H - 1.08;
    cam.position.copy(a3);
    cam.up.set(0, 1, 0);
    cam.lookAt(a2);
    cam.rotateY(-view.yaw * 0.5 + (Math.sin(t * 7.3) + Math.sin(t * 12.7 + 1)) * amp);
    cam.rotateX((Math.sin(t * 8.9 + 2) + Math.sin(t * 15.1)) * amp + Math.sin(t * 61) * Math.sin(t * 7.7) * buzz - 0.06 * view.low);
    cam.rotateZ(view.roll);
    cam.aspect = aspect;
    cam.fov = custom?.fov ?? (aspect < 1.2 ? view.fov * 1.25 : view.fov);
    if (custom?.free) {
      const q = custom.free;
      S.at(G.s + (fell ? body.ahead : 0), d, 0, a3);
      cam.position.set(a3.x + q[0], a3.y + q[1], a3.z + q[2]);
      cam.lookAt(a3.x + q[3], a3.y + q[4], a3.z + q[5]);
      if (q[6]) cam.rotateZ(q[6]); // tilted camera (the film's)
    }
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);
  }

  // want: the steering key as it is held now (-1..1). Returns what the skater needs to know to move his body.
  function place(G, S, want, dt, custom) {
    motion.step(G, want, S.kappa(G.s), dt);
    if (G.fall > 0 && falls) {
      if (!rec) {
        rec = falls.begin(G);
        Object.assign(body, { struck: false, d0: G.d, s0: G.s, yaw: G.phi, off: Math.sin(G.psi) });
      }
      falls.read(G.fall * FALL);
    }
    const w = rec ? rec.w : 0,
      [eL, eR] = rec ? edges(G.s) : [0, 0],
      base = body.d0 + body.off * (G.s - body.s0), // on in the direction he was going
      side = (d) => soft(d, Math.min(body.d0, eL - 0.5), Math.max(body.d0, eR + 0.5), 0.9); // nobody slides far into the deep snow
    if (rec) {
      body.ahead = w * rec.ahead;
      body.d = side(base + w * rec.side);
      const s = G.s + body.ahead,
        [l, r] = [-0.5, 0.5].map((x) => S.at(s, body.d + x, 0, a2).y);
      body.tilt += (w * Math.atan(r - l) - body.tilt) * Math.min(1, dt * 9); // he lies on the slope beside the road
      S.at(s, body.d, 0, at);
      lie(qa, S, s, body.d, S.path(s).th + body.yaw, body.tilt);
    } else {
      S.at(G.s, G.d, 0, at);
      lie(qa, S, G.s, G.d, S.path(G.s).th + G.phi, 0);
    }
    root.compose(at, qa, one);
    board.copy(root);
    if (rec) {
      // the board goes its own way
      const b = rec.board,
        s = G.s + b.ahead,
        d = side(base + b.side);
      lie(qb, S, s, d, S.path(s).th + body.yaw, 0).multiply(b.turn);
      S.at(s, d, b.up / 100, a4).add(a2.set(0, -0.108, 0).applyQuaternion(qb)); // recorded is the middle of the deck
      S.at(G.s, base, 0, a3);
      board.compose(a3.lerp(a4, w), qa.clone().slerp(qb, w), one);
    }
    const now = snap || custom?.snap;
    snap = false;
    return Object.assign(pose, {
      push: G.push,
      ph: G.ph,
      brake: G.brake,
      m: motion.m,
      t: G.t,
      fall: rec,
      vib: G.vib,
      roll: -G.roll,
      speed: G.v,
      stand: G.stand,
      gust: G.gust,
      snap: now,
      force: custom?.force,
    });
  }
  // true once per fall, when the body strikes the ground
  function struck(G) {
    if (!rec || body.struck || G.fall * FALL < rec.hit) return false;
    return (body.struck = true);
  }
  // the ground plane under him, for his soft shadow
  function under(matrix, half) {
    a3.copy(at).y += 0.012;
    matrix.compose(a3, qa, a2.set(half, 1, half));
  }
  return {
    view,
    motion,
    root,
    board,
    at,
    body,
    camera,
    place,
    under,
    back,
    struck,
    get falling() {
      return rec;
    },
    use(f, e) {
      falls = f;
      edges = e;
    },
  };
}
