// Pose library + solver. Units cm, degrees. Character frame: forward -Z, right +X, up +Y. Shared by the game and by the cloth bake.
import { Vector3, Quaternion, Matrix4, Euler } from 'three';
const V = (x, y, z) => new Vector3(x, y, z),
  D2R = Math.PI / 180;
export const mix = (a, b, t) => a + (b - a) * t,
  sm = (a, b, x) => {
    x = Math.min(Math.max((x - a) / (b - a), 0), 1);
    return x * x * (3 - 2 * x);
  };
const rot = (y, p = 0, r = 0) => new Quaternion().setFromEuler(new Euler(p * D2R, y * D2R, r * D2R, 'YXZ'));
// roll about world forward axis applied after yaw/pitch: positive = tilt to the right
const wrot = (y, p = 0, roll = 0) => new Quaternion().setFromAxisAngle(V(0, 0, 1), -roll * D2R).multiply(rot(y, p, 0));
const DECK = 21.8;
// feet on a board turned `b` degrees to the right under him: [x, z, toe direction] as they stand on the straight board
const turned = (b, x, z, yaw) => {
  const c = Math.cos(b * D2R),
    q = Math.sin(b * D2R);
  return [x * c - z * q, DECK, x * q + z * c, yaw - b, 0];
};
// hip: pelvis position; P/C/H: pelvis, chest, head [yaw, pitch fwd, roll right]; fL/fR foot ankle [x,y,z, yaw,pitch]; hL/hR hand pos (relative to chest centre unless 'w'); c finger curl
// k: knees [left,right], e: elbows [left,right]: how far the joint is swung around the hip-foot / shoulder-hand line, 0 = as in the rest pose, + = to his left.
// Because this is an angle and not a direction, limbs and cloth never twist round on the way from one pose to the next. r: extra roll of the hands [left,right]
// gL/gR: this hand lies flat on the ground, fingers pointing [x,y,z]
export const KEYS = {
  ride: {
    hip: [-6, 75, 10],
    P: [126, 36, 0],
    C: [156, 57, 0],
    H: [175, 12, 0],
    fL: [-3, DECK, -25, 130, 0],
    fR: [-5, DECK, 23, 98, 0],
    k: [-26, 18],
    hL: [-32, -42, -24],
    hR: [32, -44, -4],
    e: [22, -34],
    c: 0.4,
  },
  // between two turns: light on the board, arms out
  cross: {
    hip: [-4, 82, 6],
    P: [128, 26, 0],
    C: [158, 42, 0],
    H: [176, 8, 0],
    fL: [-3, DECK, -25, 129, 0],
    fR: [-5, DECK, 23, 97, 0],
    k: [-26, 20],
    hL: [-47, -30, -24],
    hR: [45, -33, 6],
    e: [8, -22],
    c: 0.32,
  },
  stand: {
    hip: [7, 86, 6],
    P: [150, 6, -3],
    C: [163, 10, 3],
    H: [181, 4, -2],
    fL: [-3, DECK, -20, 150, 0],
    fR: [22, 10.2, 14, 146, 0],
    k: [-24, -6],
    hL: [-26, -42, -15],
    hR: [25, -45, -7],
    e: [10, -20],
    c: 0.6,
  },
  tuck: {
    hip: [-2, 80, 21],
    P: [158, 72, 0],
    C: [172, 92, 0],
    H: [180, 40, 0],
    fL: [-1, DECK, -20, 151, 0],
    fR: [1, DECK + 6, 14, 158, 34],
    k: [-12, -8],
    hL: [-7, 7, 33],
    hR: [8, 10, 35],
    e: [84, -86],
    c: 0.5,
  },
  carveR: {
    hip: [30, 71, 5],
    P: [120, 26, 26],
    C: [156, 44, 33],
    H: [170, 10, 12],
    fL: [-3, DECK, -25, 128, 0],
    fR: [-5, DECK, 23, 97, 0],
    k: [-24, -20],
    hL: [-55, -3, -16],
    hR: [34, -48, -10],
    e: [-14, -34],
    c: 0.25,
  },
  carveL: {
    hip: [-37, 60, 10],
    P: [128, 34, -22],
    C: [160, 50, -30],
    H: [186, 10, -10],
    fL: [-3, DECK, -25, 128, 0],
    fR: [-5, DECK, 23, 98, 0],
    k: [-34, 24],
    hL: [-42, -40, 12],
    hR: [52, -10, -26],
    e: [14, -8],
    c: 0.25,
  },
  lowR: {
    hip: [36, 46, 4],
    P: [118, 16, 33],
    C: [162, 40, 44],
    H: [162, 2, 12],
    fL: [-3, DECK, -26, 124, 0],
    fR: [-5, DECK, 24, 94, 0],
    k: [-45, -32],
    hL: [-50, 12, -14],
    hR: [92, 6, -3, 'w'],
    e: [-22, -46],
    c: 0.14,
    gR: [0.55, 0, 0.8],
  },
  lowL: {
    hip: [-52, 36, 11],
    P: [126, 34, -35],
    C: [166, 40, -47],
    H: [194, 4, -10],
    fL: [-3, DECK, -26, 124, 0],
    fR: [-5, DECK, 24, 94, 0],
    k: [-18, 40],
    hL: [-92, 6, -2, 'w'],
    hR: [53, 8, -20],
    e: [-10, -8],
    c: 0.14,
    gL: [-0.5, 0, 0.85],
  },
  // sliding on snow: the board across, the body still looking down the road
  driftR: {
    hip: [39, 45, 4],
    P: [112, 16, 34],
    C: [164, 40, 44],
    H: [171, 2, 12],
    fL: turned(38, -3, -26, 126),
    fR: turned(38, -5, 24, 96),
    k: [-45, -20],
    hL: [-48, 16, -16],
    hR: [96, 6, -1, 'w'],
    e: [-22, -46],
    c: 0.14,
    board: [38, 0],
    gR: [0.45, 0, 0.9],
  },
  driftL: {
    hip: [-52, 37, 9],
    P: [134, 34, -34],
    C: [170, 40, -47],
    H: [189, 4, -10],
    fL: turned(-38, -3, -26, 126),
    fR: turned(-38, -5, 24, 96),
    k: [-18, 40],
    hL: [-93, 6, 0, 'w'],
    hR: [53, 9, -20],
    e: [-10, -8],
    c: 0.14,
    board: [-38, 0],
    gL: [-0.4, 0, 0.9],
  },
  slide: {
    hip: [-40, 37, 14],
    P: [148, 34, -30],
    C: [174, 42, -50],
    H: [184, 2, -8],
    fL: [27, DECK, -8, 168, 0],
    fR: [-18, DECK, 4, 176, 0],
    k: [33, -45],
    hL: [-88, 6, 6, 'w'],
    hR: [56, 14, -14],
    e: [18, -30],
    c: 0.08,
    board: [62, 6],
    gL: [-0.35, 0, 0.9],
  },
  push0: {
    hip: [1, 78, -6],
    P: [172, 20, 2],
    C: [176, 26, 0],
    H: [180, 6, 0],
    fL: [-2, DECK, -20, 172, 0],
    fR: [21, 12, -30, 176, -8],
    k: [-8, 1],
    hL: [-26, -34, -26],
    hR: [30, -34, 16],
    e: [17, -40],
    c: 0.5,
  },
  push1: {
    hip: [3, 74, -4],
    P: [174, 24, 3],
    C: [174, 28, 0],
    H: [180, 6, 0],
    fL: [-2, DECK, -20, 172, 0],
    fR: [22, 10.2, 6, 176, 4],
    k: [-7, 6],
    hL: [-28, -38, -8],
    hR: [30, -38, -8],
    e: [20, -30],
    c: 0.5,
  },
  push2: {
    hip: [1, 75, -8],
    P: [178, 32, 2],
    C: [170, 36, 0],
    H: [180, 8, 0],
    fL: [-2, DECK, -20, 172, 0],
    fR: [21, 20, 52, 176, 48],
    k: [-1, 15],
    hL: [-28, -30, 20],
    hR: [26, -30, -30],
    e: [32, -21],
    c: 0.5,
  },
  push3: {
    hip: [0, 77, -8],
    P: [178, 28, 0],
    C: [173, 32, 0],
    H: [180, 8, 0],
    fL: [-2, DECK, -20, 172, 0],
    fR: [19, 38, 40, 176, 62],
    k: [-2, 27],
    hL: [-28, -34, 4],
    hR: [27, -34, -16],
    e: [23, -26],
    c: 0.5,
  },
  half: {
    hip: [-4, 78, 14],
    P: [142, 50, 0],
    C: [162, 70, 0],
    H: [177, 24, 0],
    fL: [-2, DECK, -22, 141, 0],
    fR: [-2, DECK + 2.4, 19, 128, 13],
    k: [-20, 6],
    hL: [-36, -16, 22],
    hR: [36, -14, 28],
    e: [46, -52],
    c: 0.42,
  },
  // coming up out of the tuck into a turn: the hands leave the back, the elbows open first
  halfR: {
    hip: [17, 72, 13],
    P: [138, 44, 17],
    C: [160, 62, 23],
    H: [170, 18, 9],
    fL: [-2, DECK, -22, 141, 0],
    fR: [-2, DECK + 2.4, 19, 128, 13],
    k: [-22, -8],
    hL: [-50, -8, 6],
    hR: [38, -36, 14],
    e: [18, -44],
    c: 0.36,
  },
  halfL: {
    hip: [-23, 70, 14],
    P: [144, 46, -16],
    C: [164, 64, -20],
    H: [186, 18, -8],
    fL: [-2, DECK, -22, 141, 0],
    fR: [-2, DECK + 2.4, 19, 128, 13],
    k: [-25, 8],
    hL: [-42, -30, 16],
    hR: [50, -20, 2],
    e: [32, -42],
    c: 0.36,
  },
  tuckR: {
    hip: [17, 75, 20],
    P: [152, 70, 15],
    C: [165, 89, 20],
    H: [173, 40, 8],
    fL: [-1, DECK, -20, 151, 0],
    fR: [1, DECK + 6, 14, 158, 34],
    k: [-14, -9],
    hL: [-5, 8, 33],
    hR: [10, 8, 35],
    e: [84, -80],
    c: 0.5,
  },
  tuckL: {
    hip: [-22, 74, 20],
    P: [166, 70, -15],
    C: [183, 89, -19],
    H: [189, 40, -8],
    fL: [-1, DECK, -20, 151, 0],
    fR: [1, DECK + 6, 14, 158, 34],
    k: [-16, -12],
    hL: [-12, 5, 33],
    hR: [5, 9, 35],
    e: [78, -82],
    c: 0.5,
  },
};
export const NAMES = Object.keys(KEYS);
// neighbours in play; the cloth is simulated along these paths, and [a,b] pairs marked 1 also get a simulated half-way shape
export const EDGES = [
  ['ride', 'carveR'],
  ['carveR', 'lowR'],
  ['ride', 'carveL'],
  ['carveL', 'lowL'],
  ['ride', 'cross'],
  ['cross', 'carveR'],
  ['cross', 'carveL'],
  ['ride', 'half'],
  ['half', 'tuck'],
  ['tuck', 'tuckL'],
  ['tuck', 'tuckR'],
  ['half', 'halfR'],
  ['half', 'halfL'],
  ['halfR', 'tuckR'],
  ['halfL', 'tuckL'],
  ['halfR', 'carveR'],
  ['halfL', 'carveL'],
  ['lowR', 'driftR'],
  ['lowL', 'driftL'],
  ['ride', 'slide'],
  ['stand', 'ride'],
  ['stand', 'push0'],
  ['push0', 'push1'],
  ['push1', 'push2'],
  ['push2', 'push3'],
  ['push3', 'push0'],
  ['ride', 'push0'],
];
const Kp = NAMES.map((n) => {
  const k = KEYS[n],
    b = k.board || [0, 0];
  return {
    hip: V(...k.hip),
    P: wrot(...k.P),
    C: wrot(...k.C),
    H: wrot(...k.H),
    fL: V(...k.fL),
    fR: V(...k.fR),
    qL: rot(k.fL[3], k.fL[4]),
    qR: rot(k.fR[3], k.fR[4]),
    k: k.k,
    e: k.e,
    r: k.r || [0, 0],
    hL: V(...k.hL),
    hR: V(...k.hR),
    gL: k.gL && V(...k.gL).normalize(),
    gR: k.gR && V(...k.gR).normalize(),
    wL: k.hL[3] === 'w' ? 1 : 0,
    wR: k.hR[3] === 'w' ? 1 : 0,
    c: k.c,
    by: b[0],
    br: b[1],
    on: [k.fL, k.fR].map((f) => (f[1] >= DECK - 1 && f[1] <= DECK + 7 ? 1 : 0)), // which foot stands on the board
  };
});
function basis(dir, pole) {
  const e1 = dir.clone().normalize(),
    e3 = pole.clone().addScaledVector(e1, -pole.dot(e1)).normalize(),
    e2 = new Vector3().crossVectors(e3, e1);
  return new Matrix4().makeBasis(e1, e2, e3);
}
export function makeSolver(bones) {
  // bones: [{n,p,w}]
  const rest = bones.map((q) => V(q.w[12], q.w[13], q.w[14])),
    par = bones.map((q) => q.p),
    id = Object.fromEntries(bones.map((q, i) => [q.n.replace('Bip01_', ''), i])),
    N = bones.length;
  const Q = bones.map(() => new Quaternion()),
    X = bones.map(() => V(0, 0, 0)),
    set = new Array(N).fill(false),
    I = (n) => id[n],
    M4 = new Matrix4();
  const order = [];
  {
    const seen = new Set();
    const go = (i) => {
      if (seen.has(i)) return;
      if (par[i] >= 0) go(par[i]);
      seen.add(i);
      order.push(i);
    };
    for (let i = 0; i < N; i++) go(i);
  }
  const place = (i) => {
    const p = par[i];
    X[i].copy(rest[i]).sub(rest[p]).applyQuaternion(Q[p]).add(X[p]);
  };
  // each hand at rest: which way its fingers point and its palm looks
  const palm = ['L', 'R'].map((q, j) => {
    const f = (n) => rest[I(q + '_Finger' + n)].clone(),
      along = f(2)
        .sub(rest[I(q + '_Hand')])
        .normalize(),
      side = f(4).sub(f(1)).normalize();
    return basis(along, side.cross(along).multiplyScalar(j ? -1 : 1)).transpose();
  });
  // two-bone limb: a hinge in the plane of hip-knee-foot (shoulder-elbow-hand), that plane swung by `sw` degrees
  // reach: how far the target is taken to be, when that must not follow the target
  function limb(a, b, c, parent, target, poleRest, sw, reach) {
    const ia = I(a),
      ib = I(b),
      ic = I(c),
      qp = Q[I(parent)];
    place(ia);
    const r1 = rest[ib].clone().sub(rest[ia]),
      r2 = rest[ic].clone().sub(rest[ib]),
      l1 = r1.length(),
      l2 = r2.length();
    const v = target.clone().sub(X[ia]),
      d = Math.max(Math.min(reach || v.length(), (l1 + l2) * 0.996), Math.abs(l1 - l2) + 1);
    v.normalize();
    const ca = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d),
      h = l1 * Math.sqrt(Math.max(0, 1 - ca * ca));
    const rc = rest[ic].clone().sub(rest[ia]).normalize(),
      pole = poleRest
        .clone()
        .addScaledVector(rc, -poleRest.dot(rc))
        .normalize()
        .applyQuaternion(q1.setFromUnitVectors(rc, p1.copy(v).applyQuaternion(q2.copy(qp).invert())))
        .applyQuaternion(qp)
        .applyAxisAngle(v, sw * D2R);
    const n = pole.clone().cross(v),
      kn = X[ia]
        .clone()
        .addScaledVector(v, ca * l1)
        .addScaledVector(pole, h),
      en = X[ia].clone().addScaledVector(v, d);
    const q = (i, dir, rd) => {
      const e1 = dir.normalize();
      M4.makeBasis(e1, n, new Vector3().crossVectors(e1, n)).multiply(basis(rd, poleRest).transpose());
      Q[i].setFromRotationMatrix(M4);
      set[i] = true;
    };
    q(ia, kn.clone().sub(X[ia]), r1);
    place(ib);
    q(ib, en.sub(kn), r2);
    place(ic);
  }
  const q1 = new Quaternion(),
    q2 = new Quaternion(),
    p1 = V(0, 0, 0),
    p2 = V(0, 0, 0),
    kn_ = [0, 0],
    el_ = [0, 0],
    ro_ = [0, 0],
    on_ = [0, 0],
    axle = V(0, 6.5, 0), // the board tips about this height
    calmHead = new Quaternion(),
    stem = new Quaternion(),
    F = V(0, 0, 1),
    Bk = V(0, -0.25, -1),
    Down = V(0, -1, 0),
    out = { by: 0, br: 0 };
  const cu = {
    hip: V(),
    hL: V(),
    hR: V(),
    fL: V(),
    fR: V(),
    P: new Quaternion(),
    C: new Quaternion(),
    H: new Quaternion(),
    qL: new Quaternion(),
    qR: new Quaternion(),
  };
  function solve(w, add, wu = w) {
    // w: weights per key for hips and legs, wu: for chest, head and arms, which run ahead in a turn (each sums to 1); add: small live offsets
    let W = 0,
      Wu = 0;
    for (const n of ['hip', 'hL', 'hR', 'fL', 'fR']) cu[n].set(0, 0, 0);
    kn_.fill(0);
    el_.fill(0);
    ro_.fill(0);
    on_.fill(0);
    let c = 0,
      wl = 0,
      wr = 0,
      by = 0,
      br = 0;
    const qa = (q, k, x, W) => {
      if (W === 0) q.copy(k);
      else q.slerp(k, x / (W + x));
    };
    for (let i = 0; i < Kp.length; i++) {
      const x = w[i],
        y = wu[i],
        k = Kp[i];
      if (x > 1e-4) {
        for (const n of ['hip', 'fL', 'fR']) cu[n].addScaledVector(k[n], x);
        for (let j = 0; j < 2; j++) {
          kn_[j] += k.k[j] * x;
          on_[j] += k.on[j] * x;
        }
        qa(cu.P, k.P, x, W);
        qa(cu.qL, k.qL, x, W);
        qa(cu.qR, k.qR, x, W);
        W += x;
        by += k.by * x;
        br += k.br * x;
      }
      if (y > 1e-4) {
        for (let j = 0; j < 2; j++) {
          el_[j] += k.e[j] * y;
          ro_[j] += k.r[j] * y;
        }
        qa(cu.C, k.C, y, Wu);
        qa(cu.H, k.H, y, Wu);
        Wu += y;
        c += k.c * y;
        wl += k.wL * y;
        wr += k.wR * y;
      }
    }
    set.fill(false);
    out.by = by;
    out.br = br;
    calmHead.copy(cu.H);
    if (add) {
      if (add.k) {
        kn_[0] += add.k[0];
        kn_[1] += add.k[1];
      }
      cu.hip.add(add.hip);
      cu.P.premultiply(add.P);
      cu.C.premultiply(add.C);
      cu.H.premultiply(add.H);
      calmHead.premultiply(add.C);
      if (add.yaw) {
        // the feet go round with a board that turns a little more or less across
        q1.setFromAxisAngle(p1.set(0, 1, 0), -add.yaw * D2R);
        for (const [f, q, j] of [
          [cu.fL, cu.qL, 0],
          [cu.fR, cu.qR, 1],
        ]) {
          if (on_[j] < 0.5) continue;
          f.applyQuaternion(q1);
          q.premultiply(q1);
        }
      }
      if (add.deck) {
        // the feet tip with the board, about its long axis
        const a = (by + (add.yaw || 0)) * D2R;
        for (const [f, q, j] of [
          [cu.fL, cu.qL, 0],
          [cu.fR, cu.qR, 1],
        ]) {
          q1.setFromAxisAngle(p1.set(Math.sin(a), 0, -Math.cos(a)), add.deck * on_[j] * D2R);
          f.sub(axle).applyQuaternion(q1).add(axle);
          q.premultiply(q1);
        }
      }
    }
    const ip = I('Pelvis');
    X[ip].copy(cu.hip);
    Q[ip].copy(cu.P);
    set[ip] = true;
    ['Spine', 'Spine1', 'Spine2'].forEach((n, k) => {
      const i = I(n);
      place(i);
      Q[i].copy(cu.P).slerp(cu.C, [0.3, 0.7, 1][k]);
      set[i] = true;
    });
    {
      const i = I('Neck');
      place(i);
      Q[i].copy(cu.C).slerp(cu.H, 0.5);
      set[i] = true;
      const h = I('Head');
      place(h);
      Q[h].copy(cu.H);
      set[h] = true;
    }
    limb('L_Thigh', 'L_Calf', 'L_Foot', 'Pelvis', cu.fL, F, kn_[0]);
    limb('R_Thigh', 'R_Calf', 'R_Foot', 'Pelvis', cu.fR, F, kn_[1]);
    for (const [n, q] of [
      ['L_Foot', cu.qL],
      ['R_Foot', cu.qR],
    ]) {
      const i = I(n);
      place(i);
      Q[i].copy(q);
      set[i] = true;
    }
    const ch = X[I('Spine2')]; // hands: blend between chest-relative and world targets
    for (let i = 0; i < Kp.length; i++) {
      const x = wu[i];
      if (x < 1e-4) continue;
      const k = Kp[i];
      for (const [h, q, world] of [
        [cu.hL, k.hL, k.wL],
        [cu.hR, k.hR, k.wR],
      ]) {
        p2.copy(q);
        if (!world) {
          if (add) p2.applyQuaternion(add.C); // the arms go along when the chest sways
          p2.add(ch);
        }
        h.addScaledVector(p2, x);
      }
    }
    for (const [s, h, e, sx, rl] of [
      ['L', cu.hL, el_[0], 1, ro_[0]],
      ['R', cu.hR, el_[1], -1, ro_[1]],
    ]) {
      const iu = I(s + '_UpperArm'),
        i = I(s + '_Clavicle'),
        raise = (h) => {
          // the shoulder follows the hand a little
          const sh = X[I('Spine2')].clone().add(rest[iu].clone().sub(rest[I('Spine2')]).applyQuaternion(cu.C)),
            d = h.clone().sub(sh).normalize(),
            r = V(sx, 0, 0).applyQuaternion(cu.C),
            ax = new Vector3().crossVectors(r, V(0, 1, 0).applyQuaternion(cu.C)).normalize();
          Q[i].copy(cu.C).premultiply(new Quaternion().setFromAxisAngle(ax, (d.y * 14 + 4) * D2R));
          place(iu);
        };
      // the collar bones hang from the neck; a turning head must not drag them along
      X[i].copy(rest[i]).sub(rest[par[i]]).applyQuaternion(stem.copy(cu.C).slerp(calmHead, 0.5)).add(X[par[i]]);
      set[i] = true;
      raise(h);
      // live offsets swing the whole arm but never change how far it is bent, or the sleeve would no longer fit.
      // And between two poses the hand goes round the shoulder: the arm is as long as the poses have it, where a straight line from hand to hand would fold the elbow on the way
      let reach = 0;
      for (let i = 0; i < Kp.length; i++) {
        const x = wu[i];
        if (x < 1e-4) continue;
        const q = sx > 0 ? Kp[i].hL : Kp[i].hR;
        p2.copy(q);
        if (!(sx > 0 ? Kp[i].wL : Kp[i].wR)) {
          if (add) p2.applyQuaternion(add.C);
          p2.add(ch);
        }
        reach += x * p2.distanceTo(X[iu]);
      }
      reach /= Wu;
      if (add) raise(h.add(sx > 0 ? add.hL : add.hR));
      limb(s + '_UpperArm', s + '_Forearm', s + '_Hand', s + '_Clavicle', h, Bk, e, reach);
      const f = I(s + '_Forearm'),
        hd = I(s + '_Hand');
      place(hd);
      Q[hd].copy(Q[f]).multiply(q1.setFromAxisAngle(p1.copy(rest[hd]).sub(rest[f]).normalize(), rl * D2R));
      let flat = 0;
      p1.set(0, 0, 0);
      for (let i = 0; i < Kp.length; i++) {
        const g = sx > 0 ? Kp[i].gL : Kp[i].gR;
        if (!g || wu[i] < 1e-4) continue;
        p1.addScaledVector(g, wu[i]);
        flat += wu[i];
      }
      if (flat) Q[hd].slerp(q1.setFromRotationMatrix(M4.multiplyMatrices(basis(p1, Down), palm[sx > 0 ? 0 : 1])), sm(0.35, 1, flat));
      set[hd] = true;
    }
    rest_(c);
    out.wl = wl;
    out.wr = wr;
    return out;
  }
  // whatever has no turn of its own follows its parent; the fingers curl
  function rest_(c) {
    for (const i of order) {
      if (set[i] || par[i] < 0) continue;
      place(i);
      const m = /^Bip01_([LR])_Finger(\d)(\d?)$/.exec(bones[i].n);
      Q[i].copy(Q[par[i]]);
      if (m) {
        const L = m[1] === 'L',
          f = +m[2],
          j = m[3] === '' ? 0 : +m[3];
        if (f > 0) {
          const kn = rest[I(m[1] + '_Finger' + f + '1')]
              .clone()
              .sub(rest[I(m[1] + '_Finger' + f)])
              .normalize(),
            side = rest[I(m[1] + '_Finger4')]
              .clone()
              .sub(rest[I(m[1] + '_Finger1')])
              .normalize();
          const ax = side.addScaledVector(kn, -side.dot(kn)).normalize();
          const a = (c * (j === 0 ? 62 : j === 1 ? 78 : 48) + (f - 2.5) * 3 * c) * D2R * (L ? 1 : -1);
          Q[i].multiply(new Quaternion().setFromAxisAngle(ax, a));
        }
      }
    }
  }
  // a recorded moment instead of a pose. turn: bone name -> quaternion, for pelvis, chest, head and the limbs
  function play(hip, turn, curl) {
    set.fill(false);
    const put = (n, q) => {
      const i = I(n);
      if (n === 'Pelvis') X[i].copy(hip);
      else place(i);
      Q[i].copy(q);
      set[i] = true;
    };
    put('Pelvis', turn.Pelvis);
    ['Spine', 'Spine1', 'Spine2'].forEach((n, k) => put(n, q1.copy(turn.Pelvis).slerp(turn.Spine2, [0.3, 0.7, 1][k])));
    put('Neck', q1.copy(turn.Spine2).slerp(turn.Head, 0.5));
    put('Head', turn.Head);
    for (const s of ['L_', 'R_']) {
      put(s + 'Clavicle', turn.Spine2);
      for (const n of ['UpperArm', 'Forearm', 'Hand', 'Thigh', 'Calf', 'Foot']) put(s + n, turn[s + n]);
    }
    rest_(curl);
  }
  const S1 = V(1, 1, 1),
    T = new Matrix4(),
    A = new Matrix4();
  const mats = (arr) => {
    for (let i = 0; i < N; i++) {
      T.makeTranslation(-rest[i].x, -rest[i].y, -rest[i].z);
      A.compose(X[i], Q[i], S1).multiply(T);
      A.toArray(arr, i * 16);
    }
    return arr;
  }; // rest space -> character space (skin matrices)
  return { solve, play, mats, X, Q, rest, id, par, N, out };
}

// ---- what the skater is doing -> how much of every key pose is active
const ix = Object.fromEntries(NAMES.map((n, i) => [n, i])),
  PACE = [0.4, 1.3, 0.6, 0.95]; // how fast the pushing foot passes each of its four keys (1: steadily)
export function poseWeights(s, w) {
  w.fill(0);
  let r = 1;
  const B = s.brake;
  w[ix.slide] = r * B;
  r *= 1 - B;
  const P = s.push;
  if (P > 0) {
    const q = ((s.ph % 1) + 1) % 1,
      at = [0.05, 0.3, 0.56, 0.8, 1.05];
    let i = 0;
    const x = q < 0.05 ? q + 1 : q;
    while (i < 3 && x >= at[i + 1]) i++;
    // the foot does not stop at every key: it only slows where it turns round (far forward, far back) and is quickest on the ground
    const f = (x - at[i]) / (at[i + 1] - at[i]),
      s0 = PACE[i],
      s1 = PACE[(i + 1) % 4],
      u = Math.min(1, Math.max(0, (f * f * f - 2 * f * f + f) * s0 + (3 - 2 * f) * f * f + (f * f * f - f * f) * s1));
    w[ix['push' + i]] += r * P * (1 - u);
    w[ix['push' + ((i + 1) % 4)]] += r * P * u;
    r *= 1 - P;
  }
  w[ix.stand] = r * s.stand;
  r *= 1 - s.stand;
  // how far into the turn (straight, turning, crouched, board across) against how folded he is (upright, half, tuck): only neighbours are ever mixed.
  // busy: just out of a turn, arms still out
  // the turning pose itself is the hardest turn there is: what he usually rides is on the way to it. And passing from one side to the other he does not stop in the middle:
  // close to upright a little of both sides is in him, so the way through is a curve and not a corner
  const part = (x) => {
      const L = Math.min(1, (0.5 * (x + Math.sqrt(x * x + 0.012))) / 1.12);
      return 0.62 * L + 0.38 * sm(0, 1, L);
    },
    cR = part(s.lean),
    cL = part(-s.lean),
    c0 = Math.max(0, 1 - cR - cL),
    T = s.tuck,
    h = 1 - Math.abs(2 * T - 1),
    tu = Math.max(0, 2 * T - 1),
    ri = Math.max(0, 1 - 2 * T),
    dp = s.deep || 0;
  w[ix.ride] = r * ri * c0 * (1 - s.busy);
  w[ix.cross] = r * ri * c0 * s.busy;
  w[ix.half] = r * h * c0;
  w[ix.tuck] = r * tu * c0;
  for (const [X, c, dr] of [
    ['R', cR, Math.min(1, Math.max(0, s.drift || 0))],
    ['L', cL, Math.min(1, Math.max(0, -(s.drift || 0)))],
  ]) {
    w[ix['half' + X]] = r * h * c;
    w[ix['tuck' + X]] = r * tu * c;
    w[ix['carve' + X]] = r * ri * c * (1 - dp);
    w[ix['low' + X]] = r * ri * c * dp * (1 - dr);
    w[ix['drift' + X]] = r * ri * c * dp * dr;
  }
  return w;
}
