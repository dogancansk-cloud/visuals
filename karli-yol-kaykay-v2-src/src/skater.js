// The skater. His clothes were simulated offline for every key pose, for the half-way shapes between neighbours and all through the recorded falls;
// each vertex carries an offset from the plain skeleton, a normal and how much sky and snow it sees. The vertex shader blends those shapes over the live skeleton.
import * as THREE from 'three';
import { json, buf } from './assets.js';
import { makeSolver, NAMES, KEYS, poseWeights } from './pose.js';
import { makeFalls } from './fall.js';
import { balance } from './denge.js';
import { smooth } from './util.js';
import { skVS, skFS, gshVS, gshFS } from './shaders.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  D2R = Math.PI / 180,
  SHAPES = 12; // SHAPES: how many shapes are blended at most
const TYPES = { int8: Int8Array, uint8: Uint8Array, int16: Int16Array, uint16: Uint16Array, uint32: Uint32Array };

// sk.gz: every column stored as byte planes of differences
async function unpack(parts) {
  const raw = new Uint8Array(await new Response(new Blob([await buf('sk.gz')]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),
    out = {};
  let o = 0;
  for (const [name, [type, shape]] of Object.entries(parts)) {
    const T = TYPES[type],
      b = T.BYTES_PER_ELEMENT,
      n = shape[0],
      c = shape.slice(1).reduce((a, x) => a * x, 1),
      a = new T(n * c);
    for (let j = 0; j < c; j++, o += n * b) {
      // one loop for every width: this runs over 30 million bytes while the player waits
      const o1 = o + n,
        o2 = o1 + n,
        o3 = o2 + n;
      let v = 0;
      if (b === 1) for (let i = 0, k = j; i < n; i++, k += c) a[k] = v = (v + raw[o + i]) | 0;
      else if (b === 2) for (let i = 0, k = j; i < n; i++, k += c) a[k] = v = (v + (raw[o + i] | (raw[o1 + i] << 8))) | 0;
      else for (let i = 0, k = j; i < n; i++, k += c) a[k] = v = (v + (raw[o + i] | (raw[o1 + i] << 8) | (raw[o2 + i] << 16) | (raw[o3 + i] << 24))) | 0;
    }
    out[name] = a;
  }
  return out;
}
// every shape is stored as the difference from one it resembles, or from the mean of the two it lies between; parents come first in `order`
function addParents(a, comps, { order, from }) {
  const nk = order.length;
  for (const k of order) {
    const [p, q = p] = from[k];
    if (p === undefined) continue;
    for (let o = 0; o < a.length; o += nk * comps) for (let c = 0; c < comps; c++) a[o + k * comps + c] += (a[o + p * comps + c] + a[o + q * comps + c]) >> 1;
  }
}
function octahedral(P, n) {
  // two bytes -> unit vector
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    let x = P[i * 2] / 127,
      y = P[i * 2 + 1] / 127;
    const z = 1 - Math.abs(x) - Math.abs(y);
    if (z < 0) {
      const a = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1),
        b = (1 - Math.abs(x)) * (y >= 0 ? 1 : -1);
      x = a;
      y = b;
    }
    const l = Math.hypot(x, y, z);
    out.set([x / l, y / l, z / l], i * 3);
  }
  return out;
}
function layers(data, w, h, n, o) {
  const t = new THREE.DataArrayTexture(data, w, h, n);
  Object.assign(t, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false, unpackAlignment: 1 }, o);
  t.needsUpdate = true;
  t.onUpdate = () => (t.image.data = null); // it is on the graphics card now
  return t;
}

export async function makeSkater(tex, common) {
  const m = await json('sk.json'),
    P = await unpack(m.parts),
    n = m.n,
    ng = m.ng,
    nk = m.keys.length, // n vertices, the first ng are cloth; nk shapes, the last of them (from ff on) for the falls
    ff = nk - m.falls.shapes;
  addParents(P.d, 3, m);
  addParents(P.dn, 2, m);
  addParents(P.sg, 2, m);
  // ---- mesh
  const g = new THREE.BufferGeometry(),
    attr = (name, a, size, norm) => g.setAttribute(name, new THREE.BufferAttribute(a, size, norm));
  attr(
    'position',
    Float32Array.from(P.pos, (x) => x / 150),
    3,
  );
  attr('normal', octahedral(P.nor, n), 3);
  attr('uv', P.uv, 2, true);
  attr('aMat', Float32Array.from(P.mat), 1);
  attr('aSI', Float32Array.from(P.si), 4);
  attr('aSW', P.sw, 4, true);
  g.setIndex(new THREE.BufferAttribute(P.idx, 1));
  // ---- shapes as texture layers, 1024 vertices per row
  const W = 1024,
    hg = Math.ceil(ng / W),
    ha = Math.ceil(n / W),
    D = new Int16Array(W * hg * nk * 4),
    SG = new Uint8Array(W * ha * nk * 2),
    FL = new Int8Array(W * hg * 4 * 4);
  for (let k = 0; k < nk; k++) {
    for (let i = 0, o = k * W * hg * 4; i < ng; i++, o += 4) {
      const q = i * nk + k;
      D[o] = P.d[q * 3];
      D[o + 1] = P.d[q * 3 + 1];
      D[o + 2] = P.d[q * 3 + 2];
      D[o + 3] = (P.dn[q * 2] * 2 + 128) | ((P.dn[q * 2 + 1] * 2 + 128) << 8);
    }
    for (let i = 0, o = k * W * ha * 2; i < n; i++, o += 2) {
      const q = i * nk + k;
      SG[o] = P.sg[q * 2] * 5.1; // stored in fiftieths
      SG[o + 1] = P.sg[q * 2 + 1] * 5.1;
    }
  }
  for (let k = 0; k < 4; k++) for (let i = 0; i < ng; i++) for (let c = 0; c < 3; c++) FL[(k * W * hg + i) * 4 + c] = P.fl[i * 12 + k * 3 + c]; // flutter: two shapes and their normals
  const tD = layers(D, W, hg, nk, { format: THREE.RGBAIntegerFormat, type: THREE.ShortType, internalFormat: 'RGBA16I' }),
    tS = layers(SG, W, ha, nk, { format: THREE.RGFormat, type: THREE.UnsignedByteType }),
    tF = layers(FL, W, hg, 4, { format: THREE.RGBAIntegerFormat, type: THREE.ByteType, internalFormat: 'RGBA8I' });
  const tG = layers(P.ga, m.gn, m.gn, ff, {
    format: THREE.RedFormat,
    type: THREE.UnsignedByteType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
  }); // how open the ground round him is
  const [aA, aN, bA, bN] = await Promise.all(['A_alb.jpg', 'A_nor.jpg', 'B_alb.jpg', 'B_nor.jpg'].map((q) => tex(q))),
    val = (x) => ({ value: x }),
    NB = m.bones,
    uFF = val(ff),
    LIMBS = [
      ['Pelvis', 'Spine2', 0.17],
      ['Spine2', 'Neck', 0.18],
      ['Head', 'Head', 0.11],
      ['L_UpperArm', 'L_Forearm', 0.075],
      ['R_UpperArm', 'R_Forearm', 0.075],
      ['L_Forearm', 'L_Hand', 0.065],
      ['R_Forearm', 'R_Hand', 0.065],
      ['L_Thigh', 'L_Calf', 0.1],
      ['R_Thigh', 'R_Calf', 0.1],
      ['L_Calf', 'L_Foot', 0.08],
      ['R_Calf', 'R_Foot', 0.08],
    ],
    layer = NAMES.map((q) => m.keys.indexOf(q)),
    folded = ['tuck', 'tuckL', 'tuckR'].map((q) => NAMES.indexOf(q)),
    upright = ['ride', 'cross'].map((q) => NAMES.indexOf(q)),
    grounded = ['hL', 'hR'].map((h) => NAMES.map((q) => (KEYS[q][h][3] === 'w' ? 1 : 0))), // the poses in which this hand lies on the road
    halfway = m.keys.flatMap((k, l) => (k.includes('+') ? [[...k.split('+').map((q) => NAMES.indexOf(q)), l]] : []));

  // One figure on the road. Mesh, cloth and pictures are the same for all; pose, place and look are his own.
  // look.tint: [r, g, b, how much] another colour for the jacket; look.away: he is not the one the camera follows, so the air lies between
  function person(look = {}) {
    const bones = new Float32Array(NB * 4 * 4),
      tB = new THREE.DataTexture(bones, NB, 4, THREE.RGBAFormat, THREE.FloatType),
      uK = val(new Int32Array(SHAPES)),
      uWk = val(new Float32Array(SHAPES * 2)), // two weights per shape: for hips and legs, for chest and arms
      uFl = val(new THREE.Vector2()),
      uA = val(1); // how dark the soft shadow under him is
    const mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: skVS,
      fragmentShader: skFS,
      side: THREE.DoubleSide,
      uniforms: {
        ...common,
        tD: val(tD),
        tS: val(tS),
        tF: val(tF),
        tB: val(tB),
        uK,
        uWk,
        uFl,
        uFF,
        uNG: val(ng),
        uDS: val(m.ds),
        aA: val(aA),
        aN: val(aN),
        bA: val(bA),
        bN: val(bN),
        uGc: val(V(0.3, 0.33, 0.38)),
        uSnowy: val(0.5),
        uCaked: val(0),
        uTint: val(new THREE.Vector4(...(look.tint || [0, 0, 0, 0]))),
        uAir: val(look.away ? 1 : 0),
        uRip: val(0),
      },
    });
    // the same figure as the sun sees it: only its outline matters (the long shadow, Iceland)
    const depthMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: skVS,
      fragmentShader: 'precision highp float; out vec4 oC; void main() { oC = vec4(1.); }',
      side: THREE.DoubleSide,
      uniforms: mat.uniforms,
    });
    const mesh = new THREE.Mesh(g, mat),
      group = new THREE.Group();
    mesh.frustumCulled = false;
    mesh.matrixAutoUpdate = group.matrixAutoUpdate = false;
    group.add(mesh);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2),
      new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: gshVS,
        fragmentShader: gshFS,
        uniforms: { ...common, tG: val(tG), uK, uWk, uA },
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
      }),
    );
    const uCa = val(Array.from({ length: LIMBS.length + 1 }, () => new THREE.Vector4())), // his limbs and the board as capsules, metres from the ground under him
      uCb = val(Array.from({ length: LIMBS.length + 1 }, () => new THREE.Vector4())),
      uHalf = val(m.gr / 100);
    Object.assign(mat.uniforms, { uCa, uCb });
    Object.assign(shadow.material.uniforms, { uCa, uCb, uHalf, uFF, uGR: val(m.gr / 100) });
    shadow.matrixAutoUpdate = false;
    shadow.renderOrder = 4.5;
    shadow.frustumCulled = false;

    // ---- live pose
    const S = makeSolver(m.names.map((q, i) => ({ n: q, p: m.parent[i], w: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ...m.rest[i], 1] }))),
      falls = makeFalls(P.fm, m.falls),
      turn = Object.fromEntries(m.falls.parts.map((q) => [q, new THREE.Quaternion()])),
      hip = V();
    const aim = new Float32Array(NAMES.length),
      now = [new Float32Array(NAMES.length), new Float32Array(NAMES.length)], // what each key pose weighs now: below, above
      shape = [new Float32Array(nk), new Float32Array(nk)];
    let first = true,
      last = 0;
    const add = { hip: V(), P: new THREE.Quaternion(), C: new THREE.Quaternion(), H: new THREE.Quaternion(), hL: V(), hR: V(), k: [0, 0], deck: 0, yaw: 0 },
      E = new THREE.Euler(0, 0, 0, 'YXZ'),
      M1 = new THREE.Matrix4(),
      M2 = new THREE.Matrix4(),
      M3 = new THREE.Matrix4(),
      Mb = new THREE.Matrix4(), // the deck, and the same without its tilt; the trucks
      Mf = new THREE.Matrix4(),
      Mt = [new THREE.Matrix4(), new THREE.Matrix4()],
      q1 = new THREE.Quaternion(),
      p1 = V(),
      one = V(1, 1, 1),
      sc = V();
    // where he is, as balls round the joints: decides which part of the screen is drawn for him
    const reach = [
        ['Pelvis', 0.36],
        ['Spine2', 0.38],
        ['Head', 0.38],
        ['L_Hand', 0.26],
        ['R_Hand', 0.26],
        ['L_Forearm', 0.2],
        ['R_Forearm', 0.2],
        ['L_Calf', 0.22],
        ['R_Calf', 0.22],
        ['L_Foot', 0.28],
        ['R_Foot', 0.28],
      ].map(([b, r]) => [S.id[b], r]),
      balls = Array.from({ length: reach.length + 4 }, () => new THREE.Vector4()),
      wheels = m.wheels.map(() => V());
    const sway = new Array(9).fill(0);
    const noise = (t, a, b, c) => Math.sin(t * a + c) * 0.6 + Math.sin(t * b + c * 1.7) * 0.4;
    function setBone(i, M, q) {
      const e = M.elements;
      for (let r = 0; r < 3; r++) bones.set([e[r], e[4 + r], e[8 + r], e[12 + r]], (r * NB + i) * 4);
      bones.set([q.x, q.y, q.z, q.w], (3 * NB + i) * 4);
    }

    const TILT = 12, // degrees the deck tips at full lean, and the trucks turn
      STEER = 10;
    // root: his place in the world, board: that of the board, s: what he is doing, s.m: how his body answers the steering (motion.js), s.fall: the recorded fall going on
    function update(root, s, board) {
      const dt = Math.min(0.05, Math.max(0, s.t - last)),
        jump = first || s.snap,
        t = s.t,
        B = s.m,
        v = Math.min(1, s.speed / 17),
        rec = s.fall,
        calm = 1 - (rec ? rec.w : 0);
      last = s.t;
      for (let j = 0; j < 2; j++) {
        const n = now[j];
        poseWeights(
          { ...s, lean: j ? B.up : B.low, tuck: j ? B.tuckU : B.tuckL, brake: j ? B.brakeU : B.brakeL, push: B.push, stand: B.stand, deep: B.deep, drift: B.drift, busy: B.busy },
          aim,
        );
        if (s.force) {
          aim.fill(0);
          for (const [k, w] of Object.entries(s.force)) aim[NAMES.indexOf(k)] = w;
        }
        let sum = 0;
        for (let i = 0; i < aim.length; i++) {
          n[i] = jump ? aim[i] : n[i] + (aim[i] - n[i]) * Math.min(1, dt * 30);
          if (n[i] < 0.002) n[i] = 0;
          sum += n[i];
        }
        for (let i = 0; i < n.length; i++) n[i] /= sum;
      }
      first = false;
      // never quite still: the balance of real riders (denge.js), breathing, the road's vibration, and all that motion.js knows of his weight
      const bump = s.vib * (Math.sin(t * 58) * 0.22 + Math.sin(t * 31 + 1) * 0.3 + Math.sin(t * 11.3) * 0.5) + s.brake * v * (Math.sin(t * 47) * 0.35 + Math.sin(t * 29 + 1) * 0.5), // a slide chatters
        lead = Math.max(-0.6, Math.min(0.6, B.up - B.low)) * calm, // the shoulders open before the hips turn
        fold = Math.min(
          1,
          folded.reduce((a, k) => a + now[1][k], 0),
        ), // hands resting on the back keep still
        up = upright.reduce((a, k) => a + now[0][k], 0), // only the plain riding stance is pressed down by speed
        fast = smooth(9, 29, s.speed) * (1 - fold) * (1 - 0.8 * B.sail) * calm, // the faster, the lower he goes and the further he leans into the wind
        tall = Math.min(1.5, 1 - smooth(3.5, 12, s.speed) + 1.3 * B.sail) * (1 - fold) * (1 - (s.stand || 0)) * (1 - (s.push || 0)) * calm, // rolling slowly he stands easy; braking with his body in the wind he stands tall
        k =
          (0.3 + 0.85 * Math.min(1, s.speed / 14)) * (1 - 0.62 * fold) * (1 - 0.35 * Math.min(1, Math.abs(B.low))) * (1 - 0.8 * (s.stand || 0)) * (1 - 0.7 * (s.push || 0)) * calm,
        q = balance(t + (look.beat || 0), sway),
        breath = Math.sin(t * 1.9 + 0.6 * Math.sin(t * 0.23)) * calm, // slower when he stands, but it never stops
        still = (s.stand || 0) * calm,
        [onL, onR] = grounded.map((g) =>
          Math.min(
            1,
            g.reduce((a, x, i) => a + x * now[1][i], 0),
          ),
        );
      add.hip.set(
        q[3] * k * 0.8 + B.sway * calm,
        q[4] * k * 0.8 + (noise(t, 1.35, 2.9, 2) * 0.5 + bump + B.rise + B.bob + breath * 0.35) * calm - (6 * fast - 4.5 * tall) * up,
        noise(t, 1.1, 2.3, 4) * 1.2 * v + 2 * fast + B.fore * calm,
      );
      add.P.setFromEuler(
        E.set((noise(t, 1.5, 3.3, 1) - q[2] * k * 0.3 - B.pitch * 0.3 * calm) * D2R, -B.twist * 0.3 * calm * D2R, (-q[0] * k * 0.55 + B.sway * 0.45 * calm) * D2R),
      );
      add.C.setFromEuler(
        E.set(
          (noise(t, 1.4, 3.1, 5) + bump * 0.5 - q[2] * k * 0.6 - (8 * fast - 7 * tall) * up - (B.pitch + breath * 0.7 * (1 - fold)) * calm) * D2R,
          (noise(t, 0.9, 2.1, 1) * 2.2 - lead * 16 - B.twist * calm) * D2R,
          (-(q[0] + q[1] * 0.6) * k - B.roll * calm) * D2R,
        ),
      );
      // the head stays level while the body works under it, and looks where the road goes
      add.H.setFromEuler(
        E.set(
          (noise(t, 0.8, 1.9, 2) * 1.2 - q[2] * k * 0.15 - B.nod * calm) * D2R,
          Math.max(-0.66, Math.min(0.66, (noise(t, 0.5, 1.3, 8) * 3 - B.look * 20) * D2R - B.gaze)) * calm,
          (-q[0] * k * 0.25 + B.roll * 0.4 * calm) * D2R,
        ),
      );
      add.deck = B.deck * TILT * calm + q[3] * k * 0.22;
      add.yaw = B.yaw * calm;
      add.k[0] = B.kL * calm;
      add.k[1] = B.kR * calm;
      // the hands: a hand lying on the road stays there
      const free = (1 - 0.8 * fold) * calm;
      add.hL
        .set(q[5] * k * 0.85 + B.hL[0], (q[6] * k * 0.85 + bump + B.hL[1]) * (1 - onL), noise(t, 1.3, 3.8, 3) * 2.2 + B.hL[2] + still * breath * 0.6)
        .multiplyScalar(free * (1 - 0.7 * onL));
      add.hR
        .set(q[7] * k * 0.85 + B.hR[0], (q[8] * k * 0.85 + bump + B.hR[1]) * (1 - onR), noise(t, 1.5, 3.4, 9) * 2.2 + B.hR[2] - still * breath * 0.6)
        .multiplyScalar(free * (1 - 0.7 * onR));
      const o = calm > 0 ? S.solve(now[0], add, now[1]) : S.out;
      if (rec) {
        // out of the pose he was in into the recorded motion
        hip.set(0, rec.up, 0);
        if (calm > 0) {
          hip.lerp(S.X[S.id.Pelvis], calm);
          for (const q in turn) turn[q].copy(S.Q[S.id[q]]).slerp(rec.turn[q], rec.w);
        }
        S.play(hip, calm > 0 ? turn : rec.turn, 0.25);
      }
      for (let i = 0; i < S.N; i++) {
        M1.makeTranslation(-S.rest[i].x, -S.rest[i].y, -S.rest[i].z);
        M2.compose(S.X[i], S.Q[i], one).multiply(M1);
        setBone(i, M2, S.Q[i]);
      }
      // the board: the deck tips to the inside, the trucks steer, the wheels stay flat on the road
      const flat = Mf.copy(root)
        .invert()
        .multiply(board)
        .multiply(M1.makeRotationY(-(o.by * calm + add.yaw) * D2R));
      M1.makeTranslation(0, 6.5, 0)
        .multiply(M2.makeRotationZ(-(o.br * calm + add.deck) * D2R))
        .multiply(M3.makeTranslation(0, -6.5, 0));
      Mb.multiplyMatrices(flat, M1);
      Mb.decompose(p1, q1, sc);
      setBone(S.N, Mb, q1);
      for (let e = 0; e < 2; e++) {
        // front and rear truck turn against each other
        const z = e ? 37 : -37;
        M1.makeTranslation(0, 0, z)
          .multiply(M2.makeRotationY(((e ? 1 : -1) * add.deck * STEER * D2R) / TILT))
          .multiply(M3.makeTranslation(0, 0, -z));
        Mt[e].multiplyMatrices(flat, M1);
        Mt[e].decompose(p1, q1, sc);
        setBone(S.N + 5 + e, Mt[e], q1);
      }
      m.wheels.forEach((w, i) => {
        M1.makeTranslation(w[0], w[1], w[2])
          .multiply(M2.makeRotationX(s.roll))
          .multiply(M3.makeTranslation(-w[0], -w[1], -w[2]));
        M2.multiplyMatrices(Mt[w[2] > 0 ? 1 : 0], M1);
        M2.decompose(p1, q1, sc);
        setBone(S.N + 1 + i, M2, q1);
      });
      tB.needsUpdate = true;
      // shapes: every key pose by its weight, and where two of them share the pose, the shape simulated half-way between them takes over (a curve through three points)
      for (let j = 0; j < 2; j++) {
        const n = now[j],
          q = shape[j];
        q.fill(0);
        for (let i = 0; i < n.length; i++) q[layer[i]] += n[i];
        for (const [a, b, l] of halfway) {
          const c = 4 * n[a] * n[b];
          if (c) {
            q[l] += c;
            q[layer[a]] -= c / 2;
            q[layer[b]] -= c / 2;
          }
        }
        if (rec) {
          for (let i = 0; i < ff; i++) q[i] *= calm;
          rec.shape.forEach((x, i) => (q[ff + i] = x * rec.w));
        }
      }
      const big = (i) => Math.abs(shape[0][i]) + Math.abs(shape[1][i]),
        used = Array.from(shape[0], (_, i) => i)
          .filter((i) => big(i) > 0.006)
          .sort((a, b) => big(b) - big(a))
          .slice(0, SHAPES),
        total = [0, 1].map((j) => used.reduce((a, i) => a + shape[j][i], 0));
      for (let i = 0; i < SHAPES; i++) {
        const k = used[i];
        uK.value[i] = k ?? 0;
        for (let j = 0; j < 2; j++) uWk.value[i * 2 + j] = k === undefined ? 0 : shape[j][k] / total[j];
      }
      // cloth flapping in the wind
      const f = (0.1 + 0.62 * v * v) * calm + (s.gust || 0) * 0.3,
        slow = 0.45 * noise(t, 6.1, 9.7, 2);
      uFl.value.set(f * (noise(t, 23, 37, 0) * 0.6 + slow), f * (noise(t, 27, 33, 3) * 0.6 - slow));
      group.matrix.copy(root);
      group.matrixWorldNeedsUpdate = true;
      reach.forEach(([b, r], i) => {
        p1.copy(S.X[b]).applyMatrix4(root);
        balls[i].set(p1.x, p1.y, p1.z, r);
      });
      uHalf.value = rec ? 2.4 : m.gr / 100;
      mat.uniforms.uRip.value = (0.05 + 0.4 * smooth(6, 29, s.speed) + 0.14 * (s.gust || 0)) * calm; // cm
      if (rec)
        LIMBS.forEach(([a, b, r], i) => {
          const p = S.X[S.id[a]],
            q = S.X[S.id[b]];
          uCa.value[i].set(p.x / 100, p.y / 100, p.z / 100, r);
          uCb.value[i].set(q.x / 100, q.y / 100 + 1e-3, q.z / 100, r);
        });
      for (const [u, z] of [
        [uCa, 44],
        [uCb, -44],
      ]) {
        p1.set(0, 10.8, z).applyMatrix4(Mf).multiplyScalar(0.01);
        u.value[LIMBS.length].set(p1.x, p1.y, p1.z, 0.1);
      }
      M1.copy(root).multiply(Mf);
      m.wheels.forEach((w, i) => wheels[i].set(w[0], 0, w[2]).applyMatrix4(M1));
      for (let i = 0; i < 4; i++) {
        p1.set(i & 1 ? 14 : -14, 8, i & 2 ? 52 : -52).applyMatrix4(M1);
        balls[reach.length + i].set(p1.x, p1.y, p1.z, 0.16);
      }
    }
    return {
      group,
      mesh,
      shadow,
      update,
      falls,
      // body and board: where they are, and which triangles they are made of
      parts: [
        { balls: balls.slice(0, reach.length), from: 0, count: m.ni },
        { balls: balls.slice(reach.length), from: m.ni, count: m.nt * 3 - m.ni },
      ],
      half: () => uHalf.value, // reach of the soft shadow under him, metres
      // tumbling: the points where he touches the ground (world)
      touching: () =>
        uCa.value.slice(0, LIMBS.length).flatMap((a, i) => [a, uCb.value[i]].filter((p) => p.y - p.w < 0.09).map((p) => V(p.x * 100, 0, p.z * 100).applyMatrix4(group.matrix))),
      wheels,
      depthMat,
      weights: () =>
        Object.fromEntries(
          NAMES.map((q, i) => [q, +now[0][i].toFixed(2), +now[1][i].toFixed(2)])
            .filter((a) => a[1] || a[2])
            .map((a) => [a[0], [a[1], a[2]]]),
        ),
      meta: m,
      another: person,
      dark: uA,
    };
  }
  return person();
}
