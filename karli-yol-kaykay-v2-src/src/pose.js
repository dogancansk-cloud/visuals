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
// hip: pelvis position; P/C/H: pelvis, chest, head [yaw, pitch fwd, roll right]; fL/fR foot ankle [x,y,z, yaw,pitch]; hL/hR hand pos (relative to chest centre unless 'w'); c finger curl
// k: knees [left,right], e: elbows [left,right]: how far the joint is swung around the hip-foot / shoulder-hand line, 0 = as in the rest pose, + = to his left.
// Because this is an angle and not a direction, limbs and cloth never twist round on the way from one pose to the next. r: extra roll of the hands [left,right]
export const KEYS = {
  ride: {
    hip: [-9, 74, 0],
    P: [104, 12, 0],
    C: [128, 24, 0],
    H: [168, 4, 0],
    fL: [-3, DECK, -25, 128, 0],
    fR: [-5, DECK, 23, 96, 0],
    k: [-34, 24],
    hL: [2, -30, -50],
    hR: [16, -30, 46],
    e: [5, -10],
    c: 0.35,
  },
  stand: {
    hip: [-1, 86, 4],
    P: [158, 4, 0],
    C: [168, 8, 0],
    H: [180, 2, 0],
    fL: [-3, DECK, -20, 160, 0],
    fR: [22, 10.2, 14, 160, 0],
    k: [-17, -5],
    hL: [-27, -44, -8],
    hR: [27, -45, -4],
    e: [18, -30],
    c: 0.45,
  },
  tuck: {
    hip: [-3, 62, 16],
    P: [158, 62, 0],
    C: [170, 84, 0],
    H: [180, 34, 0],
    fL: [-1, DECK, -20, 150, 0],
    fR: [1, DECK + 6, 14, 158, 34],
    k: [-15, -6],
    hL: [-8, 5, 38],
    hR: [9, 8, 40],
    e: [83, -85],
    c: 0.5,
  },
  carveR: {
    hip: [18, 70, 0],
    P: [108, 10, 26],
    C: [132, 14, 30],
    H: [172, 4, 12],
    fL: [-3, DECK, -25, 126, 0],
    fR: [-5, DECK, 23, 96, 0],
    k: [-23, 33],
    hL: [-34, 22, -34],
    hR: [34, -26, 26],
    e: [-50, -30],
    c: 0.25,
  },
  carveL: {
    hip: [-36, 64, 2],
    P: [106, 26, -22],
    C: [132, 34, -20],
    H: [170, 6, -8],
    fL: [-3, DECK, -25, 126, 0],
    fR: [-5, DECK, 23, 96, 0],
    k: [-41, 23],
    hL: [10, -22, -52],
    hR: [42, -2, 34],
    e: [0, -10],
    c: 0.25,
  },
  lowR: {
    hip: [34, 50, 4],
    P: [112, 26, 40],
    C: [140, 34, 44],
    H: [174, 0, 14],
    fL: [-3, DECK, -26, 124, 0],
    fR: [-5, DECK, 24, 94, 0],
    k: [-45, 45],
    hL: [-44, 26, -16],
    hR: [96, 9, 6, 'w'],
    e: [-70, -46],
    c: 0.1,
  },
  lowL: {
    hip: [-50, 42, 6],
    P: [118, 34, -34],
    C: [146, 46, -36],
    H: [172, 2, -10],
    fL: [-3, DECK, -26, 124, 0],
    fR: [-5, DECK, 24, 94, 0],
    k: [-18, 40],
    hL: [-104, 9, -4, 'w'],
    hR: [42, 12, 18],
    e: [-10, 0],
    c: 0.1,
  },
  slide: {
    hip: [-24, 44, 18],
    P: [150, 40, -14],
    C: [172, 50, -16],
    H: [178, 4, -4],
    fL: [27, DECK, -8, 168, 0],
    fR: [-18, DECK, 4, 176, 0],
    k: [33, -45],
    hL: [-88, 8, 14, 'w'],
    hR: [54, 4, -10],
    e: [18, -30],
    c: 0.08,
    board: [62, 6],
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
    hip: [-6, 68, 8],
    P: [132, 36, 0],
    C: [150, 54, 0],
    H: [176, 18, 0],
    fL: [-2, DECK, -22, 140, 0],
    fR: [-2, DECK + 2.4, 19, 126, 13],
    k: [-24, 12],
    hL: [-36, -9, 20],
    hR: [36, -7, 30],
    e: [75, -85],
    c: 0.42,
  },
  tuckR: {
    hip: [12, 59, 15],
    P: [154, 60, 13],
    C: [168, 81, 18],
    H: [180, 34, 8],
    fL: [-1, DECK, -20, 150, 0],
    fR: [1, DECK + 6, 14, 158, 34],
    k: [-17, -8],
    hL: [-6, 8, 38],
    hR: [10, 6, 40],
    e: [94, -78],
    c: 0.5,
  },
  tuckL: {
    hip: [-19, 57, 15],
    P: [160, 62, -13],
    C: [172, 82, -18],
    H: [180, 34, -8],
    fL: [-1, DECK, -20, 150, 0],
    fR: [1, DECK + 6, 14, 158, 34],
    k: [-20, -12],
    hL: [-10, 4, 38],
    hR: [7, 11, 40],
    e: [77, -96],
    c: 0.5,
  },
  fall0: {
    hip: [10, 62, -34],
    P: [160, 58, 14],
    C: [178, 66, 10],
    H: [180, 10, 0],
    fL: [-14, 44, 10, 160, 50],
    fR: [26, 40, 24, 176, 60],
    k: [-22, 42],
    hL: [-34, -6, -56],
    hR: [34, -10, -54],
    e: [1, -14],
    c: 0.05,
  },
  fall1: {
    hip: [14, 20, -40],
    P: [205, 84, 30],
    C: [196, 86, 24],
    H: [186, 40, 10],
    fL: [-12, 26, 34, 170, 70],
    fR: [34, 15, 42, 196, 76],
    k: [-40, 60],
    hL: [-30, 9, -104, 'w'],
    hR: [52, 9, -84, 'w'],
    e: [40, -10],
    c: 0.1,
  },
};
export const NAMES = Object.keys(KEYS);
// neighbours in play; the cloth is simulated along these paths, and [a,b] pairs marked 1 also get a simulated half-way shape
export const EDGES = [
  ['ride', 'carveR'],
  ['carveR', 'lowR'],
  ['ride', 'carveL'],
  ['carveL', 'lowL'],
  ['ride', 'half'],
  ['half', 'tuck'],
  ['tuck', 'tuckL'],
  ['tuck', 'tuckR'],
  ['ride', 'slide'],
  ['stand', 'ride'],
  ['stand', 'push0'],
  ['push0', 'push1'],
  ['push1', 'push2'],
  ['push2', 'push3'],
  ['push3', 'push0'],
  ['ride', 'push0'],
  ['ride', 'fall0'],
  ['fall0', 'fall1'],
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
    wL: k.hL[3] === 'w' ? 1 : 0,
    wR: k.hR[3] === 'w' ? 1 : 0,
    c: k.c,
    by: b[0],
    br: b[1],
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
    calmHead = new Quaternion(),
    stem = new Quaternion(),
    F = V(0, 0, 1),
    Bk = V(0, -0.25, -1),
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
  function solve(w, add) {
    // w: weights per key (sum 1); add: small live offsets
    let W = 0;
    for (const n of ['hip', 'hL', 'hR', 'fL', 'fR']) cu[n].set(0, 0, 0);
    kn_.fill(0);
    el_.fill(0);
    ro_.fill(0);
    let c = 0,
      wl = 0,
      wr = 0,
      by = 0,
      br = 0;
    const qa = (q, k, x) => {
      if (W === 0) q.copy(k);
      else q.slerp(k, x / (W + x));
    };
    for (let i = 0; i < Kp.length; i++) {
      const x = w[i];
      if (x < 1e-4) continue;
      const k = Kp[i];
      for (const n of ['hip', 'fL', 'fR']) cu[n].addScaledVector(k[n], x);
      for (let j = 0; j < 2; j++) {
        kn_[j] += k.k[j] * x;
        el_[j] += k.e[j] * x;
        ro_[j] += k.r[j] * x;
      }
      qa(cu.P, k.P, x);
      qa(cu.C, k.C, x);
      qa(cu.H, k.H, x);
      qa(cu.qL, k.qL, x);
      qa(cu.qR, k.qR, x);
      W += x;
      c += k.c * x;
      wl += k.wL * x;
      wr += k.wR * x;
      by += k.by * x;
      br += k.br * x;
    }
    set.fill(false);
    out.by = by;
    out.br = br;
    calmHead.copy(cu.H);
    if (add) {
      cu.hip.add(add.hip);
      cu.P.premultiply(add.P);
      cu.C.premultiply(add.C);
      cu.H.premultiply(add.H);
      calmHead.premultiply(add.C);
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
      const x = w[i];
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
      // live offsets swing the whole arm but never change how far it is bent, or the sleeve would no longer fit
      const reach = h.distanceTo(X[iu]);
      if (add) raise(h.add(sx > 0 ? add.hL : add.hR));
      limb(s + '_UpperArm', s + '_Forearm', s + '_Hand', s + '_Clavicle', h, Bk, e, reach);
      const f = I(s + '_Forearm'),
        hd = I(s + '_Hand');
      place(hd);
      Q[hd].copy(Q[f]).multiply(q1.setFromAxisAngle(p1.copy(rest[hd]).sub(rest[f]).normalize(), rl * D2R));
      set[hd] = true;
    }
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
    out.wl = wl;
    out.wr = wr;
    return out;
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
  return { solve, mats, X, Q, rest, id, par, N, out };
}

// ---- what the skater is doing -> how much of every key pose is active
const ix = Object.fromEntries(NAMES.map((n, i) => [n, i]));
export function poseWeights(s, w) {
  w.fill(0);
  const f = s.fall;
  let r = 1;
  if (f > 0) {
    const k = sm(0, 0.11, f),
      b = sm(0.1, 0.3, f);
    w[ix.fall0] = k * (1 - b);
    w[ix.fall1] = k * b;
    r = 1 - k;
  }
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
    const u = sm(0, 1, (x - at[i]) / (at[i + 1] - at[i]));
    w[ix['push' + i]] += r * P * (1 - u);
    w[ix['push' + ((i + 1) % 4)]] += r * P * u;
    r *= 1 - P;
  }
  w[ix.stand] = r * s.stand;
  r *= 1 - s.stand;
  const L = Math.abs(s.lean),
    R = s.lean > 0,
    c = sm(0.03, 0.62, L),
    l = sm(0.62, 1.02, L + Math.abs(s.slip) * 1.15);
  const T = s.tuck,
    h = 1 - Math.abs(2 * T - 1),
    tu = Math.max(0, 2 * T - 1),
    ri = Math.max(0, 1 - 2 * T),
    C = R ? 'carveR' : 'carveL',
    TL = R ? 'tuckR' : 'tuckL';
  w[ix.half] = r * h * (1 - c);
  w[ix.tuck] = r * tu * (1 - c);
  w[ix[TL]] = r * c * (tu + h * 0.5);
  w[ix.ride] = r * ri * (1 - c);
  w[ix[C]] = r * c * (ri * (1 - l) + h * 0.5);
  w[ix[R ? 'lowR' : 'lowL']] = r * c * ri * l;
  return w;
}
