// The skater. His clothes were simulated offline for every key pose and for the half-way shapes between neighbours; each vertex carries
// an offset from the plain skeleton, a normal and how much sky and snow it sees. The vertex shader blends those shapes over the live skeleton.
import * as THREE from 'three';
import { json, buf } from './assets.js';
import { makeSolver, NAMES, poseWeights } from './pose.js';
import { skVS, skFS, gshVS, gshFS } from './shaders.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  D2R = Math.PI / 180,
  SHAPES = 8; // SHAPES: how many shapes are blended at most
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
    for (let j = 0; j < c; j++) {
      let v = 0;
      for (let i = 0; i < n; i++) {
        let q = 0;
        for (let y = 0; y < b; y++) q |= raw[o + (j * b + y) * n + i] << (8 * y);
        v = (v + q) | 0;
        a[i * c + j] = v;
      }
    }
    o += n * c * b;
    out[name] = a;
  }
  return out;
}
// half-way shapes are stored as the difference from the mean of the two poses they lie between
function addParents(a, comps, keys) {
  const nk = keys.length;
  keys.forEach((name, k) => {
    if (!name.includes('+')) return;
    const [p, q] = name.split('+').map((x) => keys.indexOf(x));
    for (let o = 0; o < a.length; o += nk * comps) for (let c = 0; c < comps; c++) a[o + k * comps + c] += (a[o + p * comps + c] + a[o + q * comps + c]) >> 1;
  });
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
  return t;
}

export async function makeSkater(tex, common) {
  const m = await json('sk.json'),
    P = await unpack(m.parts),
    n = m.n,
    ng = m.ng,
    nk = m.keys.length; // n vertices, the first ng are cloth; nk shapes
  addParents(P.d, 3, m.keys);
  addParents(P.dn, 2, m.keys);
  addParents(P.sg, 2, m.keys);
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
      D[o + 3] = (P.dn[q * 2] + 128) | ((P.dn[q * 2 + 1] + 128) << 8);
    }
    for (let i = 0, o = k * W * ha * 2; i < n; i++, o += 2) {
      const q = i * nk + k;
      SG[o] = P.sg[q * 2];
      SG[o + 1] = P.sg[q * 2 + 1];
    }
  }
  for (let k = 0; k < 4; k++) for (let i = 0; i < ng; i++) for (let c = 0; c < 3; c++) FL[(k * W * hg + i) * 4 + c] = P.fl[i * 12 + k * 3 + c]; // flutter: two shapes and their normals
  const tD = layers(D, W, hg, nk, { format: THREE.RGBAIntegerFormat, type: THREE.ShortType, internalFormat: 'RGBA16I' }),
    tS = layers(SG, W, ha, nk, { format: THREE.RGFormat, type: THREE.UnsignedByteType }),
    tF = layers(FL, W, hg, 4, { format: THREE.RGBAIntegerFormat, type: THREE.ByteType, internalFormat: 'RGBA8I' });
  const tG = layers(P.ga, m.gn, m.gn, nk, {
    format: THREE.RedFormat,
    type: THREE.UnsignedByteType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
  }); // how open the ground round him is
  const NB = m.bones,
    bones = new Float32Array(NB * 4 * 4),
    tB = new THREE.DataTexture(bones, NB, 4, THREE.RGBAFormat, THREE.FloatType);
  const [aA, aN, bA, bN] = await Promise.all(['A_alb.jpg', 'A_nor.jpg', 'B_alb.jpg', 'B_nor.jpg'].map((q) => tex(q))),
    uK = { value: new Int32Array(SHAPES) },
    uWk = { value: new Float32Array(SHAPES) },
    uFl = { value: new THREE.Vector2() },
    val = (x) => ({ value: x });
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
      uNG: val(ng),
      uDS: val(m.ds),
      aA: val(aA),
      aN: val(aN),
      bA: val(bA),
      bN: val(bN),
      uGc: val(V(0.3, 0.33, 0.38)),
      uSnowy: val(0.5),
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
      uniforms: { ...common, tG: val(tG), uK, uWk },
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
    }),
  );
  shadow.matrixAutoUpdate = false;
  shadow.renderOrder = 4.5;
  shadow.frustumCulled = false;

  // ---- live pose
  const S = makeSolver(m.names.map((q, i) => ({ n: q, p: m.parent[i], w: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ...m.rest[i], 1] }))),
    layer = NAMES.map((q) => m.keys.indexOf(q)),
    folded = ['tuck', 'tuckL', 'tuckR'].map((q) => NAMES.indexOf(q)),
    halfway = m.keys.flatMap((k, l) => (k.includes('+') ? [[...k.split('+').map((q) => NAMES.indexOf(q)), l]] : []));
  const aim = new Float32Array(NAMES.length),
    now = new Float32Array(NAMES.length),
    shape = new Float32Array(nk);
  let first = true,
    last = 0,
    lean = 0,
    leanV = 0,
    look = 0;
  const add = { hip: V(), P: new THREE.Quaternion(), C: new THREE.Quaternion(), H: new THREE.Quaternion(), hL: V(), hR: V() },
    E = new THREE.Euler(0, 0, 0, 'YXZ'),
    M1 = new THREE.Matrix4(),
    M2 = new THREE.Matrix4(),
    M3 = new THREE.Matrix4(),
    Mb = new THREE.Matrix4(),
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
  const noise = (t, a, b, c) => Math.sin(t * a + c) * 0.6 + Math.sin(t * b + c * 1.7) * 0.4;
  function setBone(i, M, q) {
    const e = M.elements;
    for (let r = 0; r < 3; r++) bones.set([e[r], e[4 + r], e[8 + r], e[12 + r]], (r * NB + i) * 4);
    bones.set([q.x, q.y, q.z, q.w], (3 * NB + i) * 4);
  }

  // root: his place in the world, board: that of the board, s: what he is doing
  function update(root, s, board) {
    const dt = Math.min(0.05, Math.max(0, s.t - last)),
      jump = first || s.snap,
      t = s.t,
      v = Math.min(1, s.speed / 17),
      calm = 1 - Math.min(1, s.fall * 8);
    last = s.t;
    // the body follows the board with a little spring, so every change has a start, a swing and a settle
    leanV += ((s.lean - lean) * 95 - leanV * 13.5) * dt;
    lean += leanV * dt;
    if (jump) {
      lean = s.lean;
      leanV = 0;
    }
    poseWeights(s.fall > 0 ? s : { ...s, lean: Math.max(-1.1, Math.min(1.1, lean)) }, aim);
    if (s.force) {
      aim.fill(0);
      for (const [k, w] of Object.entries(s.force)) aim[NAMES.indexOf(k)] = w;
    }
    let sum = 0;
    for (let i = 0; i < aim.length; i++) {
      const rate = s.fall > 0 ? 26 : NAMES[i].startsWith('push') ? 30 : 11;
      now[i] = jump ? aim[i] : now[i] + (aim[i] - now[i]) * Math.min(1, dt * rate);
      if (now[i] < 0.002) now[i] = 0;
      sum += now[i];
    }
    for (let i = 0; i < now.length; i++) now[i] /= sum;
    first = false;
    // never quite still: breathing, balance, the road's vibration
    look += ((s.look || 0) - look) * Math.min(1, dt * 5);
    const bump = s.vib * (Math.sin(t * 58) * 0.22 + Math.sin(t * 31 + 1) * 0.3 + Math.sin(t * 11.3) * 0.5);
    add.hip.set(noise(t, 1.7, 3.9, 0) * 1.1 * v, (noise(t, 1.35, 2.9, 2) + bump) * calm, noise(t, 1.1, 2.3, 4) * 1.2 * v);
    add.P.setFromEuler(E.set(noise(t, 1.5, 3.3, 1) * 1.2 * D2R, 0, noise(t, 1.9, 4.1, 3) * 1.4 * v * D2R));
    add.C.setFromEuler(E.set((noise(t, 1.4, 3.1, 5) * 1.5 + bump * 0.5) * D2R, noise(t, 0.9, 2.1, 1) * 2.2 * D2R, noise(t, 1.6, 3.7, 6) * 1.8 * v * D2R));
    add.H.setFromEuler(E.set(noise(t, 0.8, 1.9, 2) * 1.6 * D2R, (noise(t, 0.5, 1.3, 8) * 3 - look * 13) * D2R * calm, 0));
    const free = 1 - 0.8 * folded.reduce((a, k) => a + now[k], 0); // hands resting on the back keep still
    add.hL.set(noise(t, 2.1, 4.7, 1) * 2.4, noise(t, 1.8, 5.1, 2) * 3 * (0.4 + v) + bump, noise(t, 1.3, 3.8, 3) * 2.2).multiplyScalar(free);
    add.hR.set(noise(t, 1.9, 4.3, 7) * 2.4, noise(t, 2.2, 4.9, 5) * 3 * (0.4 + v) + bump, noise(t, 1.5, 3.4, 9) * 2.2).multiplyScalar(free);
    const o = S.solve(now, add);
    for (let i = 0; i < S.N; i++) {
      M1.makeTranslation(-S.rest[i].x, -S.rest[i].y, -S.rest[i].z);
      M2.compose(S.X[i], S.Q[i], one).multiply(M1);
      setBone(i, M2, S.Q[i]);
    }
    // board and wheels
    M1.makeRotationFromEuler(E.set(0, -o.by * D2R, -o.br * D2R));
    Mb.copy(root).invert().multiply(board).multiply(M1);
    Mb.decompose(p1, q1, sc);
    setBone(S.N, Mb, q1);
    m.wheels.forEach((w, i) => {
      M1.makeTranslation(w[0], w[1], w[2])
        .multiply(M2.makeRotationX(s.roll))
        .multiply(M3.makeTranslation(-w[0], -w[1], -w[2]));
      M2.multiplyMatrices(Mb, M1);
      M2.decompose(p1, q1, sc);
      setBone(S.N + 1 + i, M2, q1);
    });
    tB.needsUpdate = true;
    // shapes: every key pose by its weight, and where two of them share the pose, the shape simulated half-way between them takes over (a curve through three points)
    shape.fill(0);
    for (let i = 0; i < now.length; i++) shape[layer[i]] = now[i];
    for (const [a, b, l] of halfway) {
      const c = 4 * now[a] * now[b];
      if (c) {
        shape[l] += c;
        shape[layer[a]] -= c / 2;
        shape[layer[b]] -= c / 2;
      }
    }
    const used = [...shape]
        .map((w, i) => [w, i])
        .filter((a) => Math.abs(a[0]) > 0.004)
        .sort((a, b) => Math.abs(b[0]) - Math.abs(a[0]))
        .slice(0, SHAPES),
      total = used.reduce((a, b) => a + b[0], 0);
    for (let i = 0; i < SHAPES; i++) {
      uK.value[i] = used[i] ? used[i][1] : 0;
      uWk.value[i] = used[i] ? used[i][0] / total : 0;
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
    M1.copy(root).multiply(Mb);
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
    balls,
    wheels,
    depthMat,
    weights: () => Object.fromEntries(NAMES.map((q, i) => [q, +now[i].toFixed(2)]).filter((a) => a[1])),
    meta: m,
  };
}
