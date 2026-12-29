// Where the rider, his board and the camera behind him are in the world, from the state of the game.
import * as THREE from 'three';
import { clamp, smooth } from './util.js';
import { FALL } from './game.js';
import { M } from './maps.js';
import { makeMotion } from './motion.js';

// x, but beyond lo and hi it comes to rest within m
const soft = (x, lo, hi, m) => (x < lo ? lo - m * (1 - Math.exp((x - lo) / m)) : x > hi ? hi + m * (1 - Math.exp((hi - x) / m)) : x);

export function makeRide() {
  const view = {
      back: 4.9,
      d: 0.4,
      yaw: 0,
      roll: 0,
      fov: 36,
      low: 0,
      head: null,
      s: 0,
      side: 1,
      round: 0,
      dist: 4.75,
      la: 30,
      near: 0,
      still: 1,
    },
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
    body = {
      d: 0,
      ahead: 0,
      tilt: 0,
      struck: false,
      d0: 0,
      s0: 0,
      yaw: 0,
      off: 0,
    }, // where a fall has carried him, whether he has hit the ground yet; how and where it began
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
    view.yaw = view.roll = view.low = view.round = 0;
    motion.reset(G);
    snap = true;
    return true;
  }

  // S: the part of the road he is on; custom: fixed camera, only for test pictures
  // The camera rides behind him the way a second rider with a camera in his hand would. It takes each of his turns a moment late: in a bend it swings to the inside and sees him
  // from the side, the road ahead beside him. Fast and folded up, it hangs back while its lens opens; when he brakes, slides or falls it closes in, lower, and goes round him.
  function camera(cam, G, S, dt, aspect, custom) {
    const f = (a, b, r) => a + (b - a) * Math.min(1, dt * r),
      fell = !!rec,
      d = fell ? body.d : G.d,
      s = G.s + (fell ? body.ahead * 0.92 : 0),
      done = G.mode === 'end',
      fast = smooth(5, 29, G.v),
      [swing, round, wide] = M.cam,
      kap = S.kappa(G.s),
      head = S.path(G.s).th + G.psi; // the way he is going
    if (view.head === null || Math.abs(G.s - view.s) > 25 || snap) view.head = head; // a new ride, or back on the board: straight behind him
    view.s = G.s;
    // in the menu it stands where the map's cover picture was taken (the loading screen turns into the game without a jump); during the countdown it comes down behind him
    if (G.mode !== 'pause') view.still = G.mode === 'menu' || G.mode === 'load' ? 1 : G.mode === 'count' ? smooth(0, 1, G.count / 3.2) : f(view.still, 0, 4);
    const still = view.still,
      to = (a, b) => a + (b - a) * still;
    view.head = f(view.head, head, 2.4);
    const lag = clamp(head - view.head, -swing, swing),
      slide = clamp(Math.max(G.brake, smooth(0.12, 0.3, Math.abs(G.slip)) * smooth(4, 9, G.v)) + (fell ? 0.75 : 0) + (done ? 0.6 : 0), 0, 1);
    if (Math.abs(lag) > 0.05) view.side = Math.sign(lag); // it goes round him on the side it is on already
    view.round = f(view.round, slide * round * view.side * (1 - still), 1.9);
    const beta = clamp(lag + view.round, -swing, swing) - G.psi, // where it is: this far round from straight behind him along the road, towards his right
      D = to(4.45 + 0.45 * fast * G.tuck - 1.35 * slide * (done ? 0 : 1) + (done ? 1.6 : 0), 4.75);
    view.dist = f(view.dist, D, done ? 1 : 1.9);
    view.back = view.dist * Math.cos(beta);
    const sc = s - view.back,
      [eL, eR] = edges ? edges(sc) : [-9, 9];
    view.d = f(view.d, soft(d * to(0.8, 0.72) + 0.06 * still + view.dist * Math.sin(beta), eL + 0.45, eR - 0.45, 0.5), to(5, 3.6));
    view.yaw = f(view.yaw, G.psi * 0.55, 3);
    view.roll = f(view.roll, -G.phi * 0.16 * (fell ? 0.7 : 1) - motion.m.low * 0.03 - clamp((kap * G.v * G.v) / 9.81, -0.7, 0.7) * 0.11 - lag * 0.1, 3);
    view.fov = f(view.fov, to(Math.min(wide, 40 + 20 * fast * (0.55 + 0.45 * G.tuck) - 6 * slide), 37), 2); // the faster, the wider: the road rushes past at the edges
    view.low = f(view.low, fell ? 1 : 0, 2.4);
    view.la = f(view.la, clamp(0.9 / Math.max(Math.abs(S.kappa(G.s + 5)), Math.abs(kap), 1e-4), 8, 30) * (1 - 0.45 * slide), 2.5); // how far ahead it looks: in a tight bend not past it
    view.near = f(view.near, to(0.22 + 0.3 * slide, 0), 3); // how much it looks at him instead of the road ahead
    G.shake = Math.max(0, G.shake - dt * 0.5);
    const t = G.t,
      amp = 0.0015 * (G.v / 17) ** 1.5 + G.shake * 0.035,
      buzz = 0.0007 * fast * G.vib, // the rough tar under the wheels, felt in the picture at speed
      H = custom?.h ?? to(1.24 - 0.2 * fast - 0.2 * slide * (1 - 0.5 * view.low) - 0.3 * view.low * (1 - 0.45 * fast), 1.56);
    S.at(sc, view.d, 0, a3);
    a3.y = Math.max(a3.y, S.at(sc, 0, 0, a2).y) + H;
    cam.position.copy(a3);
    // it looks along the road ahead, and a little at him: in a bend he stands to the outside of the picture
    S.at(sc + view.la, view.d * 0.55 + d * 0.2, 0, a2);
    a2.y += H - 1.08 * (view.la / 30) ** 0.5;
    a2.sub(a3).normalize();
    S.at(s, d, 0, a4);
    a4.y += 0.95 - 0.35 * view.low;
    a4.sub(a3).normalize();
    a2.lerp(a4, view.near).add(a3);
    cam.up.set(0, 1, 0);
    cam.lookAt(a2);
    cam.rotateY(-view.yaw * 0.3 + (Math.sin(t * 7.3) + Math.sin(t * 12.7 + 1)) * amp);
    cam.rotateX((Math.sin(t * 8.9 + 2) + Math.sin(t * 15.1)) * amp + Math.sin(t * 61) * Math.sin(t * 7.7) * buzz - 0.04 * view.low);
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
    const far = clamp(G.v * 1.1, 8, 26); // where his eyes are: about a second down the road
    motion.step(G, want, S.kappa(G.s), dt, ((S.kappa(G.s + far * 0.33) + S.kappa(G.s + far * 0.66) + S.kappa(G.s + far)) / 3) * far);
    if (G.fall > 0 && falls) {
      if (!rec) {
        rec = falls.begin(G);
        Object.assign(body, {
          struck: false,
          d0: G.d,
          s0: G.s,
          yaw: G.phi,
          off: Math.sin(G.psi),
        });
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
