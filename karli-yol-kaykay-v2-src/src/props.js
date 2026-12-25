// Things beside the road: lamp posts, red snow stakes, reflector posts, power line, cabins, start and finish banners
import * as THREE from 'three';
import { T } from './dil.js';
import { COMMON } from './glsl.js';
import { HOUSES } from './world.js';
import { IS_IZ, IS_H3, M } from './maps.js';
import { wireVS, wireFS, flagVS, flagFS } from './shaders.js';
import { rocks } from './rocks.js';
import { buildCoast } from './coastside.js';

// colour and material: 0 paint, 1 galvanised steel, 2 wooden pole, 3 snow, 4 light source, 5 cabin wall, 6 thin plastic, 7 basalt
const STEEL = [0.66, 0.69, 0.72, 1],
  STEEL2 = [0.6, 0.635, 0.665, 1],
  LAMP = [0.4, 0.43, 0.46, 1],
  RED = [0.93, 0.17, 0.15, 0],
  WHITE = [0.98, 0.98, 0.98, 0],
  WOOD = [0.43, 0.39, 0.37, 2],
  STONE = [0.4, 0.4, 0.41, 5],
  POST = [0.29, 0.32, 0.35, 0],
  BLACK = [0.09, 0.1, 0.12, 0],
  BASALT = [0.2, 0.185, 0.17, 7];

const VS =
  COMMON +
  /* glsl */ `
attribute vec4 color; varying vec4 vC; varying vec3 vW, vN, vO;
void main() {
  vC = color; vO = position; vec4 w = vec4(position, 1.); mat3 m = mat3(modelMatrix);
  vec3 n = normal;
  #ifdef USE_INSTANCING
    mat3 im = mat3(instanceMatrix); w = instanceMatrix * w; n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));   // right for stretched things too
  #endif
  vN = m * n; w = modelMatrix * w; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const FS =
  COMMON +
  /* glsl */ `
varying vec4 vC; varying vec3 vW, vN, vO;
void main() {
  vec3 N = normalize(vN), V = uCam - vW; float D = length(V), k = vC.a; V /= D; vec3 sun = lin(uNearSnow) * 1.07;
#ifdef LIT
  sun = vec3(1.); gSun = uSunK; vec3 windward = vec3(-.375, .05, .927);
  if (k > 3.5 && k < 4.5) { gl_FragColor = vec4(atmos(lin(vC.rgb) * (uSkyC * 2.6 + uSunC * uSunK * .10), vW, D), 1.); return; }
#else
  vec3 windward = vec3(-.985, .05, -.16);
  if (k > 3.5 && k < 4.5) { gl_FragColor = vec4(OUT(atmos(vC.rgb, vW, D)), 1.); return; }
#endif
  vec2 q = vec2(vW.x * 1.3 + vW.z * 1.1, vW.y); float n1 = N2(q * vec2(.9, .11)).r, n2 = N2(q * vec2(2.7, .9) + .3).g, n3 = N2(q * vec2(6.1, 5.3) + .7).b; vec3 al = lin(vC.rgb);
  if (k > .5 && k < 1.5) al *= .80 + .26 * n1 + .22 * (n3 - .5);                 // zinc: long stains, fine crystals
  else if (k > 1.5 && k < 2.5) al *= .55 + .95 * N2(q * vec2(4.3, .06)).g;        // weathered grain
  else if (k > 4.5 && k < 5.5) al *= (.72 + .5 * n1) * mix(1., smoothstep(.0, .22, abs(fract(vO.y * 5.) - .5)), smoothstep(90., 25., D)); // boards
  else if (k > 6.5) al *= .5 + 1.2 * n3;                                         // basalt: dull, pitted
  vec3 c = al * domeLight(N, .9) * sun * 1.18;
#ifdef LIT
#ifdef H3
  if (k > 5.5 && k < 6.5) c = al * (uSkyC * .55 + uSunC * (.16 + .34 * max(dot(N, uSun), 0.)));   // the posts: thin bright plastic that the sun fills with light from any side
#else
  if (k > 5.5) c += al * uSunC * (gSun * .10 * max(dot(-N, uSun), 0.));          // backlit plastic glows
#endif
#endif
  if (k > .5 && k < 1.5) { vec3 r = reflect(-V, N), e = textureLod(uPano, panoUV(normalize(vec3(r.x, max(r.y, .02), r.z))), 0.).rgb;
#ifndef LIT
    e = lin(e);
#endif
    c = mix(c, e * (.5 + .5 * n1), .16 + .5 * pow(1. - max(dot(N, V), 0.), 4.)); }
  // snow blown against the windward side, lying on top and splashed round the foot
  float wind = dot(N, windward) + (n1 - .5) * .9 + (n2 - .5) * .8 + (n3 - .5) * .5 + uAtm.z * .22, s = smoothstep(.72, 1.02, wind) * (k > 6.5 ? .85 : k > 4.5 ? 0. : k > 1.5 ? .35 : .92);
#ifdef H3
  s *= .12; k = 5.;   // hardly any snow stays on things here
#endif
  s = max(s, smoothstep(.55, .82, N.y + (n3 - .5) * .3)); s = max(s, smoothstep(.42, .05, vO.y + (n2 - .5) * .5) * step(-.45, vO.y) * step(k, 4.5) * .9); if (k > 2.5 && k < 3.5) s = 1.;
#ifdef H3
  s *= .25;
#endif
  c = mix(c, sun * domeLight(N, .92) * (.94 + .12 * n3), s);
  gl_FragColor = vec4(FIN(c, vW, D), 0.); }`; // 0: not the ground itself (the layer of blowing snow asks)

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  random = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const paint = (g, c) => {
  const n = g.attributes.position.count,
    a = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) a.set(c, i * 4);
  g.setAttribute('color', new THREE.BufferAttribute(a, 4));
  return g;
};
const tube = (r0, r1, h, y, c, seg = 10) => {
  const g = new THREE.CylinderGeometry(r1, r0, h, seg, 1);
  g.translate(0, y + h / 2, 0);
  return paint(g, c);
};
const box = (w, h, d, x, y, z, c) => {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(x, y, z);
  return paint(g, c);
};
const disc = (r, y, z, c) => {
  const g = new THREE.CylinderGeometry(r, r, 0.012, 18);
  g.rotateX(Math.PI / 2);
  g.translate(0, y, z);
  return paint(g, c);
};
function merge(list) {
  let nv = 0,
    ni = 0;
  for (const g of list) {
    nv += g.attributes.position.count;
    ni += g.index ? g.index.count : g.attributes.position.count;
  }
  const at = { position: new Float32Array(nv * 3), normal: new Float32Array(nv * 3), color: new Float32Array(nv * 4) },
    ix = new Uint32Array(ni);
  let a = 0,
    b = 0;
  for (const g of list) {
    const n = g.attributes.position.count;
    for (const k in at) at[k].set(g.attributes[k].array, a * (k === 'color' ? 4 : 3));
    if (g.index) for (const i of g.index.array) ix[b++] = i + a;
    else for (let i = 0; i < n; i++) ix[b++] = i + a;
    a += n;
  }
  const r = new THREE.BufferGeometry();
  for (const k in at) r.setAttribute(k, new THREE.BufferAttribute(at[k], k === 'color' ? 4 : 3));
  r.setIndex(new THREE.BufferAttribute(ix, 1));
  return r;
}
const material = (U) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { ...U } });

const lampPost = (arm) =>
  merge([
    tube(0.112, 0.105, 0.06, -0.02, STEEL2, 16),
    tube(0.092, 0.082, 4.62, -0.4, STEEL, 16),
    tube(0.082, 0.064, 0.1, 4.22, STEEL2, 16),
    tube(0.064, 0.048, 3.9, 4.3, STEEL2, 14),
    box(0.1, 0.36, 0.05, arm * 0.02, 0.98, 0.075, STEEL2),
    box(0.62, 0.045, 0.05, arm * 0.3, 8.15, 0, STEEL2),
    box(0.5, 0.055, 0.21, arm * 0.66, 8.145, 0, LAMP),
    box(0.34, 0.05, 0.15, arm * 0.6, 8.19, 0, LAMP),
    box(0.4, 0.012, 0.16, arm * 0.68, 8.112, 0, [0.8, 0.82, 0.8, 0]),
    tube(0.095, 0.095, 0.1, 0.55, WHITE, 16),
  ]);
const stake = () =>
  merge([
    tube(0.021, 0.021, 0.78, -0.1, RED, 8),
    tube(0.0225, 0.0225, 0.07, 0.68, WHITE, 8),
    tube(0.02, 0.02, 0.62, 0.75, RED, 8),
    tube(0.0215, 0.0215, 0.07, 1.37, WHITE, 8),
    tube(0.018, 0.016, 0.36, 1.44, RED, 8),
  ]);
const reflector = (dots) =>
  merge([
    tube(0.032, 0.03, 2.75, -0.3, POST),
    tube(0.036, 0.036, 0.1, 0.46, WHITE),
    ...(dots
      ? [box(0.17, 0.46, 0.03, 0, 2.6, 0.045, BLACK), disc(0.052, 2.71, 0.064, WHITE), disc(0.052, 2.49, 0.064, WHITE)]
      : [box(0.17, 0.5, 0.03, 0, 2.62, 0.045, BLACK), box(0.082, 0.36, 0.012, 0, 2.62, 0.064, WHITE)]),
  ]);
function cabin(w, d, h, lit) {
  const wall = [0.23, 0.195, 0.19, 5],
    trim = [0.78, 0.78, 0.76, 0],
    pane = [0.4, 0.46, 0.53, 0],
    glow = [1.02, 0.76, 0.44, 4],
    rise = d * 0.24,
    g = [
      box(w, h + 0.15, d, 0, h / 2 - 0.075, 0, wall),
      box(w - 0.3, 6, d - 0.3, 0, -3.1, 0, STONE),
      box(0.5, 1.2, 0.5, w * 0.2, h + rise + 0.1, 0, [0.3, 0.28, 0.29, 0]),
    ];
  // gable, roof boards, and the snow on top; each a profile drawn from left to right and stretched along the house
  const along = (points, length, c) => {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    g.push(paint(new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false }).translate(0, h, -length / 2).rotateY(Math.PI / 2), c));
  };
  const o = d / 2 + 0.45,
    e = -0.45 * (rise / (d / 2)); // overhang of the eaves and how low they hang
  along(
    [
      [-d / 2, 0],
      [0, rise],
      [d / 2, 0],
    ],
    w,
    wall,
  );
  along(
    [
      [-o, e],
      [0, rise],
      [o, e],
      [o, e + 0.12],
      [0, rise + 0.12],
      [-o, e + 0.12],
    ],
    w + 0.9,
    wall,
  );
  along(
    [
      [-o - 0.06, e + 0.1],
      [0, rise + 0.1],
      [o + 0.06, e + 0.1],
      [o, e + 0.4],
      [0, rise + 0.46],
      [-o, e + 0.4],
    ],
    w + 1,
    [0.85, 0.9, 0.95, 3],
  );
  const pane3 = (x, z, turn, on) => {
    for (const q of [box(1.16, 1.12, 0.05, 0, 0, 0, trim), box(0.96, 0.92, 0.07, 0, 0, 0, on ? glow : pane), box(0.06, 0.92, 0.09, 0, 0, 0, trim)])
      g.push(q.rotateY(turn).translate(x, h * 0.55, z));
  };
  for (let x = -w / 2 + 1.4; x < w / 2 - 1; x += 2.6) for (const z of [-d / 2, d / 2]) pane3(x, z, 0, lit && x < -w / 2 + 3);
  pane3(-w / 2, 0, Math.PI / 2, lit);
  return merge(g);
}

// ---- Iceland, road 56: orange edge posts every 25 m, the 66 kV line on its wooden H-frames, a weather mast, the road-conditions board, a speed sign, a sheep fence
const YELLOW = [0.93, 0.74, 0.12, 0],
  DARKWOOD = [0.3, 0.26, 0.24, 2];
// Iceland's edge posts: a flat orange slat, 12 cm wide, 80 cm of it above the snow, its top cut at a slant (higher on the side away from the road), the top fifth a dull reflector.
// Colours from the film, where they stand against the light: olive brown under the reflector, warmer towards the snow that lights them from below
const edgePost = () => {
  const slat = (w, d, lo, hi, foot, tones) => {
    const g = new THREE.BoxGeometry(w, 1, d, 1, 6, 1),
      p = g.attributes.position,
      c = new Float32Array(p.count * 4);
    for (let i = 0; i < p.count; i++) {
      const v = p.getY(i) + 0.5,
        x = Math.min(0.999, v) * (tones.length - 1),
        j = Math.floor(x);
      p.setY(i, lo + (hi - lo) * v + (p.getX(i) / w) * 0.055 * (foot + (1 - foot) * v));
      for (let k = 0; k < 3; k++) c[i * 4 + k] = tones[j][k] + (tones[j + 1][k] - tones[j][k]) * (x - j);
      c[i * 4 + 3] = 6;
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 4));
    return g;
  };
  return merge([
    slat(0.118, 0.022, -0.12, 0.8, 0, [
      [0.56, 0.4, 0.29],
      [0.54, 0.4, 0.29],
      [0.49, 0.41, 0.32],
      [0.52, 0.47, 0.39],
    ]),
    slat(0.121, 0.026, 0.655, 0.803, 1, [
      [0.49, 0.52, 0.56],
      [0.52, 0.55, 0.59],
    ]),
  ]);
};
const hFrame = () => {
  const g = [box(4.6, 0.16, 0.16, 0, 8.3, 0, DARKWOOD)];
  for (const x of [-1.75, 1.75]) g.push(tube(0.15, 0.11, 9.6, -0.6, DARKWOOD, 9).translate(x, 0, 0));
  // the three insulators hang under the crossarm (the frames in the video have no cross braces)
  for (const x of [-2.15, 0, 2.15]) g.push(tube(0.05, 0.06, 0.5, 7.72, [0.42, 0.33, 0.3, 0], 8).translate(x, 0, 0));
  return merge(g);
};
const signPost = (kind) => {
  const g = [tube(0.03, 0.03, 2.85, -0.4, STEEL, 10)];
  if (kind === 'limit') {
    // speed limit and, under it, the priority-road diamond
    g.push(disc(0.36, 2.05, 0.04, RED), disc(0.275, 2.05, 0.052, WHITE), box(0.22, 0.045, 0.012, 0, 2.05, 0.058, BLACK));
    g.push(
      box(0.4, 0.4, 0.02, 0, 0, 0, WHITE)
        .rotateZ(Math.PI / 4)
        .translate(0, 1.32, 0.04),
      box(0.3, 0.3, 0.02, 0, 0, 0, YELLOW)
        .rotateZ(Math.PI / 4)
        .translate(0, 1.32, 0.052),
    );
  } else {
    // the road-conditions board of the pass, as on the film: a dark case on two legs, a lit strip for the name, the display below it, a cabinet at the right leg, an aerial and a lamp on top
    const CASE = [0.2, 0.21, 0.23, 0],
      GLASS = [0.05, 0.055, 0.06, 0],
      STRIP = [0.42, 0.43, 0.4, 0];
    g.length = 0;
    for (const x of [-0.85, 0.85]) g.push(tube(0.06, 0.06, 2.2, -0.4, STEEL, 10).translate(x, 0, 0));
    g.push(
      box(3.0, 1.25, 0.14, 0, 2.38, 0, CASE),
      box(2.76, 0.2, 0.02, 0, 2.82, 0.075, STRIP),
      box(1.98, 0.46, 0.02, -0.38, 2.38, 0.075, GLASS),
      box(0.56, 0.46, 0.02, 1.02, 2.38, 0.075, GLASS),
      box(2.76, 0.22, 0.02, 0, 1.94, 0.075, [0.24, 0.25, 0.27, 0]),
    );
    g.push(
      box(0.34, 0.46, 0.26, 0.85, 0.42, 0.02, STEEL2),
      tube(0.012, 0.012, 0.28, 3.0, STEEL, 6).translate(-0.82, 0, 0),
      tube(0.016, 0.016, 0.16, 3.0, STEEL, 6).translate(0.72, 0, 0),
      box(0.09, 0.09, 0.09, 0.72, 3.2, 0, STEEL2),
    );
  }
  return merge(g);
};
// a stone: a ball of 80 faces (20 for the small ones), dented here and there, with smooth sides (one shape; every stone turns and stretches it its own way)
const roundStone = (detail) => {
  const g = new THREE.IcosahedronGeometry(1, detail),
    p = g.attributes.position,
    v = V3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + 0.16 * Math.sin(v.x * 3.1 + 1.3) * Math.sin(v.y * 2.3 + 0.4) + 0.12 * Math.sin(v.z * 4.3 + v.x * 1.7); // the same dent for a corner whichever face it belongs to
    p.setXYZ(i, v.x * k, v.y * k, v.z * k);
  }
  const n = g.attributes.normal; // smooth: a corner's normal points away from the middle
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
};
const weatherMast = () =>
  merge([
    tube(0.055, 0.04, 10.2, -0.3, STEEL, 8),
    box(1.2, 0.04, 0.04, 0, 9.4, 0, STEEL2),
    tube(0.06, 0.06, 0.16, 9.42, BLACK, 8).translate(-0.58, 0, 0),
    box(0.05, 0.26, 0.3, 0.58, 9.55, 0, WHITE),
    box(0.62, 0.5, 0.05, 0, 2.5, 0.12, [0.1, 0.12, 0.2, 0]),
    box(0.4, 0.5, 0.24, 0, 1.6, 0.14, STEEL2),
  ]);
function buildIz(W, S, U, at, put, group) {
  const R = random(4711),
    posts = [],
    s1 = S.s0 + (S.n - 4) * S.step;
  // the posts stand where the film shows them (about every 25 m, in pairs; the same slats all the way)
  for (const s of (W.extra || {}).posts || [])
    if (s > S.s0 + 6 && s < s1) for (const side of [-1, 1]) posts.push(at(s, side * 3.41, -0.02, side > 0 ? 0 : Math.PI, (R() - 0.5) * 0.07));
  put(edgePost(), posts);
  put(signPost('limit'), [at(372, 5.4, 0, 0, 0.02)]);
  put(signPost('board'), [at(228, 9.5, 0, 0, 0)]);
  // the stones of the lava field: each a squat lump, half sunk, turned and stretched its own way (rocks.js says where they stand)
  // They are drawn in stretches of 80 m, and only the stretches near the rider (there are several thousand stones); the small ones are simpler shapes.
  const lumps = [paint(roundStone(0), BASALT), paint(roundStone(1), BASALT)],
    q7 = new THREE.Quaternion(),
    up = V3(0, 1, 0),
    parts = new Map(),
    first = group.children.length;
  for (const [x, y, z, r, turn, sx, sy, sz, s] of rocks(W, S, M.PAL[0].sun.clone().normalize())) {
    const key = Math.floor(s / 80) * 2 + (r > 0.085 ? 1 : 0);
    if (!parts.has(key)) parts.set(key, []);
    parts.get(key).push(new THREE.Matrix4().compose(V3(x, y + r * (0.86 - sy), z), q7.setFromAxisAngle(up, turn), V3(r * sx, r * sy, r * sz)));
  }
  for (const [key, list] of parts) {
    put(lumps[key & 1], list);
    group.children[group.children.length - 1].userData.from = Math.floor(key / 2) * 80;
  }
  const stretches = group.children.slice(first);
  group.userData.tick = (s) => {
    for (const m of stretches) m.visible = m.userData.from > s - 110 && m.userData.from < s + 300;
  };
  const X = W.extra || {};
  for (const m of X.mast || []) put(weatherMast(), [at(m.s, m.d, 0, 0.6, 0)]);
  // sheep fence on the right-hand side
  const fence = [],
    wire = [],
    fd = (s) => 15 + 2.5 * Math.sin(s * 0.011),
    top = [];
  for (let s = 938; s < 1570; s += 4) {
    fence.push(at(s, fd(s), 0, 0, (R() - 0.5) * 0.08));
    top.push([s, fd(s)]);
  }
  put(tube(0.045, 0.04, 1.35, -0.3, WOOD, 7), fence);
  for (let i = 0; i < top.length - 1; i++)
    for (const h of [0.34, 0.66, 0.98]) {
      const a = S.at(top[i][0], top[i][1], h, V3()),
        b = S.at(top[i + 1][0], top[i + 1][1], h, V3());
      wire.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  // the power line: frames where the map and the video have them, three cables hanging between.
  // In the video the frames are about 13.8 m to the crossarm and 4 m between the poles: the model (8.3 m, 3.5 m) is stretched to that.
  const T = (X.towers || []).map((t) => {
    const d = Math.abs(t.d) < 11 ? (t.d < 0 ? -11.5 : 11.5) : t.d;
    return Math.abs(d) < 168 && t.s > S.s0 + 6 && t.s < s1 ? S.at(t.s, d, 0, V3()) : V3(t.x, t.y + S.m * t.z + S.lift(t.x, t.y, t.z), t.z);
  });
  const frames = [],
    q4 = new THREE.Quaternion(),
    FW = 1.17,
    FH = 1.6,
    one = V3(FW, FH, FW);
  T.forEach((p, i) => {
    const a = T[Math.max(0, i - 1)],
      b = T[Math.min(T.length - 1, i + 1)];
    p.yaw = Math.atan2(b.x - a.x, b.z - a.z); // the crossarm (the model's x axis) stands square to the line
    frames.push(new THREE.Matrix4().compose(p, q4.setFromEuler(new THREE.Euler(0, p.yaw, 0)), one));
  });
  put(hFrame(), frames);
  for (let i = 0; i < T.length - 1; i++)
    for (const o of [-2.15, 0, 2.15]) {
      const end = (p) => V3(p.x + o * FW * Math.cos(p.yaw), p.y + 7.72 * FH, p.z - o * FW * Math.sin(p.yaw)),
        a = end(T[i]),
        b = end(T[i + 1]),
        sag = a.distanceTo(b) * 0.022;
      for (let k = 0; k < 12; k++)
        for (const e of [k, k + 1]) {
          const t = e / 12,
            q = a.clone().lerp(b, t);
          wire.push(q.x, q.y - 4 * t * (1 - t) * sag, q.z);
        }
    }
  const lines = new THREE.BufferGeometry();
  lines.setAttribute('position', new THREE.Float32BufferAttribute(wire, 3));
  const lm = new THREE.LineSegments(
    lines,
    new THREE.ShaderMaterial({ vertexShader: wireVS, fragmentShader: wireFS, uniforms: { ...U }, transparent: true, depthWrite: false }),
  );
  lm.frustumCulled = false;
  group.add(lm);
  return group;
}
export function buildProps(W, S, U) {
  const group = new THREE.Group(),
    R = random(77 + S.k * 991),
    mat = material(U),
    p = V3(),
    s0 = S.s0 + 4,
    s1 = S.s0 + (S.n - 4) * S.step;
  const at = (s, d, h = 0, turn = 0, tilt = 0) => {
    S.at(s, d, h, p);
    return new THREE.Matrix4().compose(
      p,
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, turn - S.path(s).th, 0)).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), tilt)),
      V3(1, 1, 1),
    );
  };
  const put = (geo, list) => {
    if (!list.length) return;
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((q, i) => m.setMatrixAt(i, q));
    m.frustumCulled = false;
    group.add(m);
  };
  const every = (gap, shift, f) => {
    for (let s = Math.ceil(s0 / gap) * gap + shift; s < s1; s += gap) f(s, W.edges(s));
  };
  if (IS_IZ) return buildIz(W, S, U, at, put, group);
  if (IS_H3) return buildCoast({ W, S, U, at, put, group, random, tools: { tube, box, merge, paint, roundStone } });
  const lamps = [],
    stakes = [],
    right = [],
    left = [];
  if (S.k < 2) {
    every(43, 12, (s, e) => lamps.push(at(s, S.k === 0 ? Math.max(e[1], 2.6) + 2.15 : Math.min(e[0], -2.9) - 1.7))); // right side in the first video, left in the second
    every(20.5, 0, (s, e) => {
      const j = (R() - 0.5) * 2;
      stakes.push(
        at(s + j, Math.max(e[1], 2.5) + 0.85 + R() * 0.25, 0, 0, -0.1 - R() * 0.1),
        at(s + 6 + j, Math.min(e[0], -2.6) - 0.95 - R() * 0.3, 0, 0, 0.13 + R() * 0.13),
      );
    });
  } else {
    every(25, 0, (s, e) => {
      if (R() > 0.55) stakes.push(at(s + R() * 6, Math.min(W.edges(s)[0], -2.6) - 1.5, 0, 0, 0.05 + R() * 0.16));
    });
    every(12.5, 0, (s, e) => {
      right.push(at(s, Math.max(e[1], 2.8) + 0.95, 0, 0, (R() - 0.5) * 0.02));
      left.push(at(s + 4, Math.min(e[0], -2.8) - 1.05, 0, 0, (R() - 0.5) * 0.03));
    });
  }
  put(lampPost(S.k === 0 ? -1 : 1), lamps);
  put(stake(), stakes);
  put(reflector(false), right);
  put(reflector(true), left);
  if (S.k === 0) {
    // power line up the right-hand slope
    const poles = [],
      tops = [],
      seg = [];
    for (let s = -40; s < s1; s += 46) {
      const d = 33 + 3 * Math.sin(s * 0.02);
      poles.push(at(s, d));
      tops.push(S.at(s, d, 6.75, V3()));
    }
    put(
      merge([
        tube(0.11, 0.08, 7.4, -0.4, WOOD, 9),
        box(1.5, 0.1, 0.1, 0, 6.7, 0, WOOD),
        tube(0.03, 0.03, 0.16, 6.75, POST, 6).translate(-0.65, 0, 0),
        tube(0.03, 0.03, 0.16, 6.75, POST, 6).translate(0.65, 0, 0),
      ]),
      poles,
    );
    for (let i = 0; i < tops.length - 1; i++)
      for (const o of [-0.65, 0.65])
        for (let k = 0; k < 8; k++)
          for (const e of [k, k + 1]) {
            const t = e / 8,
              q = tops[i].clone().lerp(tops[i + 1], t);
            seg.push(q.x + o, q.y + 0.12 - 4 * t * (1 - t) * 0.9, q.z);
          }
    const lines = new THREE.BufferGeometry();
    lines.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
    group.add(
      new THREE.LineSegments(
        lines,
        new THREE.ShaderMaterial({ vertexShader: wireVS, fragmentShader: wireFS, uniforms: { ...U }, transparent: true, depthWrite: false }),
      ),
    );
  }
  for (const [s, d, lift, turn, w, depth, h, lit] of HOUSES[S.k]) put(cabin(w, depth, h, lit), [at(s, d, -0.12, turn)]);
  return group;
}

export function buildGate(W, S, U, s, key) {
  // banner between two poles
  const g = new THREE.Group(),
    e = W.edges(s),
    dL = e[0] - 1.3,
    dR = e[1] + 1.3,
    w = dR - dL,
    mat = material(U),
    pole = tube(0.06, 0.06, 4.6, -0.3, RED, 12);
  for (const d of [dL, dR]) {
    const m = new THREE.Mesh(pole, mat);
    S.at(s, d, 0, m.position);
    g.add(m);
  }
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 160;
  const x = c.getContext('2d'),
    t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  const draw = () => {
    x.fillStyle = '#b3202a';
    x.fillRect(0, 0, 1024, 160);
    x.fillStyle = '#f3f6fa';
    x.font = '700 118px "Barlow Condensed","Arial Narrow",Arial,sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(T(key), 512, 86);
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 4; j++)
        if ((i + j) % 2) {
          x.fillRect(i * 27, j * 40, 27, 40);
          x.fillRect(1024 - (i + 1) * 27, j * 40, 27, 40);
        }
    t.needsUpdate = true;
  };
  draw();
  const b = new THREE.Mesh(
    new THREE.PlaneGeometry(w, w * 0.155, 40, 1),
    new THREE.ShaderMaterial({ vertexShader: flagVS, fragmentShader: flagFS, uniforms: { ...U, uFl: { value: t } }, side: THREE.DoubleSide }),
  );
  S.at(s, (dL + dR) / 2, 3.85, b.position);
  b.rotation.y = -S.path(s).th;
  g.add(b);
  g.userData.relabel = draw;
  return g;
}
