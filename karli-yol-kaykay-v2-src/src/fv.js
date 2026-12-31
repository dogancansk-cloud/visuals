// Fv50, the old road from the mountain down to Vassbygdevatnet (Aurland, Norway), made out of the road authority's own 360-degree pictures of 26 March 2025 (Statens vegvesen).
// Three layers, the farther ones drawn first:
//   far   every ten metres one real picture of the road ahead, bent over the shape of the land (laser heights, Kartverket): from there it is the photograph itself, in between it shifts as the land does,
//         and one picture melts into the next. Everything beyond the verge is this: trees, rock, mountains, lake, sky
//   near  the road, its verges and the foot of the rock as ground one can stand on: the same pictures laid out flat, 51 m to a sheet; it thins out into the far picture sideways and ahead
//   tube  the tunnels: their real walls the same way, without the light they were taken in; the lamps under the roof light them
// The pictures are fetched while riding, a few hundred metres ahead. World: x east, z south, y metres above the sea. Everything is prepared in the workshop (fv2/, see README).
import * as THREE from 'three';
import { json, buf, bitmap } from './assets.js';
import { M } from './maps.js';
import { COMMON, IGN } from './glsl.js';
import { PHONE } from './device.js';
import { clamp, smooth } from './util.js';

const lerpA = (a, x) => {
  const i = Math.min(Math.max(Math.floor(x), 0), a.length - 2),
    t = Math.min(Math.max(x - i, 0), 1);
  return a[i] + (a[i + 1] - a[i]) * t;
};
const val = (x) => ({ value: x }),
  V3 = THREE.Vector3;
const DAY = 3.6, // metres of tunnel in which daylight falls to a third
  MIX = [0.35, 0.9], // where on the way from one picture to the next it changes over: late, the one behind has everything in it that comes past
  LEAD = '.045', // the most a tree is led, in shares of a picture's width
  AXIS = 1.7, // the tunnels' shape is measured round a line this high above the tar
  SEE = PHONE ? [38, 58] : [52, 80]; // metres ahead at which the ground one can stand on gives way to the far picture

export async function loadFv() {
  const m = await json(M.dir + 'yol.json'),
    raw = await new Response(new Blob([await buf(M.dir + 'yol.bin')]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),
    arr = (name) => {
      const [at, n, t] = m.a[name];
      return new { f4: Float32Array, u1: Uint8Array, u2: Uint16Array, i2: Int16Array }[t](raw, at, n);
    },
    [px, pz, th, yr, eL, eR, bank] = ['px', 'pz', 'th', 'yr', 'eL', 'eR', 'bank'].map(arr),
    n = m.n,
    L = n - 1,
    [gn, gc, gs, gw] = m.grip,
    grip = arr('grip'),
    lamps = arr('lamps'),
    lampH = arr('lampH'), // how high each hangs above the tar
    inT = new Uint8Array(n),
    depth = new Float32Array(n); // metres to the nearest mouth, inside a tunnel
  for (const [a, b] of m.tun)
    for (let i = Math.ceil(a); i <= Math.min(L, Math.floor(b)); i++) {
      inT[i] = 1;
      depth[i] = Math.min(i - a, b - i);
    }
  const edges = (s) => [lerpA(eL, s), lerpA(eR, s)];
  // snow, ice and grit on the tar, 0..1
  const snowAt = (s, d) => {
    const x = clamp(s / gs, 0, gn - 1.001),
      y = ((d + gw) / (2 * gw)) * gc - 0.5;
    if (y < -0.5 || y > gc - 0.5) return 0;
    const i = x | 0,
      j = clamp(Math.floor(y), 0, gc - 2),
      u = x - i,
      v = clamp(y - j, 0, 1),
      g = (a, b) => grip[a * gc + b];
    return ((g(i, j) * (1 - v) + g(i, j + 1) * v) * (1 - u) + (g(i + 1, j) * (1 - v) + g(i + 1, j + 1) * v) * u) / 255;
  };
  const S = {
    k: 0,
    meta: m,
    m: 0,
    s0: 0,
    step: 1,
    n,
    px,
    pz,
    th,
    yr,
    cam: null,
    warp: null,
    liftU: { on: 0, zf: 0, sc: 1, zr: [0, 1], a: [0, 0, 0, 0], b: [0, 0, 0, 0], x: [0, 0, 0, 0], w: [0, 1, 0, 0], h: 0 },
    lift: () => 0,
    warpZ: (z) => z,
    sunAt: () => 1,
    relAt: () => 0,
    bank: () => 0,
  };
  S.path = (s) => {
    const x = clamp(s, 0, L);
    return { x: lerpA(px, x), z: lerpA(pz, x), th: lerpA(th, x), y: lerpA(yr, x) };
  };
  S.kappa = (s) => (lerpA(th, s + 3) - lerpA(th, s - 3)) / 6;
  // the road's own surface: it leans into its bends
  S.at = (s, d = 0, h = 0, out = new V3()) => {
    const p = S.path(s),
      sc = clamp(s, 0, L);
    return out.set(p.x + d * Math.cos(p.th), p.y + lerpA(bank, sc) * clamp(d, lerpA(eL, sc) - 0.6, lerpA(eR, sc) + 0.6) + h, p.z + d * Math.sin(p.th));
  };
  S.fall = (s) => (lerpA(yr, clamp(s - 2, 0, L)) - lerpA(yr, clamp(s + 2, 0, L))) / 4;
  // how much daylight reaches a place on the road (1 in the open), and the light of the tunnel's lamps on a level surface a metre above the tar there
  const dayAt = (s) => {
    const i = clamp(Math.round(s), 0, L);
    return inT[i] ? 0.8 * Math.exp(-depth[i] / DAY) + 0.05 * Math.exp(-depth[i] / 22) + 0.15 * Math.exp(-depth[i] * 2) : 1;
  };
  const lampAt = (s) => {
    let e = 0;
    for (let k = 0; k < lamps.length; k++) {
      const a = lamps[k] - s;
      if (a < -40) continue;
      if (a > 40) break;
      const h = lampH[k] - 1,
        r2 = a * a + h * h + 0.6;
      e += ((h / Math.sqrt(r2)) * 0.85 + 0.15) / r2;
    }
    return e;
  };
  return { meta: m, scenes: [S], edges, edge: null, tongueField: null, snowAt, half: 3, extra: null, fv: { m, arr, raw, inT, depth, lamps, lampH, L, dayAt, lampAt } };
}

// ---------------------------------------------------------------- pictures that come and go: a few places on the graphics card, filled again and again
function makeShelf(gl, w, h, n, mips, aniso) {
  const g = gl.getContext(),
    T = g.TEXTURE_2D,
    levels = mips ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1,
    STRIPS = PHONE ? 2 : 4,
    sharp = g.getExtension('EXT_texture_filter_anisotropic');
  const slots = Array.from({ length: n }, () => {
    const id = g.createTexture();
    gl.state.bindTexture(T, id);
    g.texStorage2D(T, levels, g.RGBA8, w, h);
    g.texParameteri(T, g.TEXTURE_MIN_FILTER, mips ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR);
    g.texParameteri(T, g.TEXTURE_MAG_FILTER, g.LINEAR);
    g.texParameteri(T, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(T, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    if (mips && sharp) g.texParameterf(T, sharp.TEXTURE_MAX_ANISOTROPY_EXT, aniso);
    return { id, tex: new THREE.ExternalTexture(id), name: null, ready: false, todo: [], since: 0 };
  });
  let busy = 0,
    clock = 0;
  async function fill(q, name) {
    q.name = name;
    q.ready = false;
    q.todo = [];
    busy++;
    try {
      const b = await bitmap(name),
        part = [];
      for (let i = 0; i < STRIPS; i++) {
        const y0 = Math.round((b.height * i) / STRIPS),
          y1 = Math.round((b.height * (i + 1)) / STRIPS);
        part.push([y0, await createImageBitmap(b, 0, y0, b.width, y1 - y0)]);
      }
      b.close();
      if (q.name === name) q.todo = part;
    } catch {
      if (q.name === name) q.name = null; // a dropped connection: asked for again as long as it is wanted
    }
    busy--;
  }
  return {
    slots,
    // names, the most needed first: whatever is missing is fetched into the place of something no longer wanted
    want(names) {
      clock++;
      for (const x of names) {
        const q = slots.find((s) => s.name === x);
        if (q) q.since = clock;
      }
      for (const x of names) {
        if (busy >= 2) break;
        if (slots.some((s) => s.name === x)) continue;
        const free = slots.filter((s) => s.since !== clock).sort((a, b) => a.since - b.since)[0];
        if (!free) break;
        free.since = clock;
        fill(free, x);
      }
    },
    get: (name) => slots.find((q) => q.name === name && q.ready) || null,
    // one strip of one picture a frame goes to the card: nobody notices
    tick(all) {
      do {
        const q = slots.find((s) => s.todo.length);
        if (!q) return;
        const [y, b] = q.todo.shift();
        gl.state.bindTexture(T, q.id);
        g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false);
        g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        g.texSubImage2D(T, 0, 0, y, g.RGBA, g.UNSIGNED_BYTE, b);
        b.close();
        if (!q.todo.length) {
          if (mips) g.generateMipmap(T);
          q.ready = true;
        }
      } while (all);
    },
    async wait(names) {
      for (;;) {
        this.want(names);
        this.tick(true);
        if (names.every((x) => this.get(x))) return;
        await new Promise((r) => setTimeout(r, 30));
      }
    },
  };
}

// all sheets once more, small (128 x 256 each, eight to a row of one picture): what a tunnel shows until its own sheet has come, and far down the bore
export async function smallSheets(gl, n) {
  const w = 128,
    h = 256,
    g = gl.getContext(),
    A = g.TEXTURE_2D_ARRAY,
    b = await bitmap(M.dir + 'kucuk.avif'),
    id = g.createTexture();
  const part = await Promise.all(Array.from({ length: n }, (_, i) => createImageBitmap(b, (i % 8) * w, Math.floor(i / 8) * h, w, h)));
  b.close();
  gl.state.bindTexture(A, id);
  g.texStorage3D(A, 9, g.RGBA8, w, h, n);
  g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false);
  part.forEach((p, i) => {
    g.texSubImage3D(A, 0, 0, 0, i, w, h, 1, g.RGBA, g.UNSIGNED_BYTE, p);
    p.close();
  });
  g.generateMipmap(A);
  for (const [k, v] of [
    [g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR],
    [g.TEXTURE_MAG_FILTER, g.LINEAR],
    [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
    [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
  ])
    g.texParameteri(A, k, v);
  return new THREE.ExternalTexture(id);
}

// ---------------------------------------------------------------- shaders
const FAR_VS =
  COMMON +
  /* glsl */ `
attribute vec2 aUv, aIj; uniform sampler2D tDist, tFlow; uniform vec3 uAt; uniform vec2 uTurn, uCell; uniform vec4 uLead; varying vec2 vUv; varying vec3 vW;
// how the pictures are laid out: finest straight ahead, coarser to the sides and up (workshop: demir.py)
vec3 dirOf(vec2 p) {
  float t = 2. * p.x - 1., g = abs(t) * 67.022, az = radians(sign(t) * (g < 35. ? g : 35. + 25. * (exp((g - 35.) / 25.) - 1.))), h = (1. - p.y) * 63.3528 - 23.5551,
    el = radians(h > 24. ? 24. + 15. * (exp((h - 24.) / 15.) - 1.) : h < -14. ? -14. - 10. * (exp((-14. - h) / 10.) - 1.) : h);
  return vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el)); }
void main() {
  vUv = aUv; float r = exp2(texelFetch(tDist, ivec2(aIj + uCell + .5), 0).r);
  vec2 q = aUv; if (uLead.z > 0.) q += (texture(tFlow, (uLead.xy + clamp(aUv * vec2(FW, FH), vec2(.5), vec2(FW, FH) - .5)) / vec2(textureSize(tFlow, 0))).rg * 255. - 128.) / 127. * ${LEAD} * uLead.z;   // trees and poles, led towards where the other picture has them
  vec3 a = dirOf(q), d = vec3(a.x * uTurn.x + a.z * uTurn.y, a.y, a.x * uTurn.y - a.z * uTurn.x);
  vW = uAt + d * r; if (aIj.y > GHF - 1.5) vW.y -= 3.;   // the lowest edge hangs down like a skirt: no gap at the foot of a wall close by
  vec4 e = viewMatrix * vec4(vW, 1.); gl_Position = projectionMatrix * vec4(e.xyz * 1.09 + normalize(e.xyz) * 2.2, 1.);   // farther than it is: whatever can be stood on wins
}`;
const FAR_FS =
  COMMON +
  /* glsl */ `
uniform sampler2D tFar; uniform vec3 uGain; uniform float uMix, uRing[64]; uniform mat4 uHole; uniform float uHoleOn; varying vec2 vUv; varying vec3 vW;
void main() {
  if (uHoleOn > .5) { // the way into the mountain: an opening of the tunnel's own shape
    vec3 a = (uHole * vec4(uCam, 1.)).xyz, b = (uHole * vec4(vW, 1.)).xyz;
    if (a.z < 0. && b.z > a.z * .4) { vec2 p = a.xy + (b.xy - a.xy) * (-a.z / (b.z - a.z)); float f = (atan(p.x, p.y) / (2. * PI) + .5) * 64. - .5; int i = int(floor(f)); float r = mix(uRing[(i + 64) & 63], uRing[(i + 1) & 63], fract(f)); if (length(p) < r - .05) discard; }
  }
  gl_FragColor = vec4(lin(texture(tFar, vUv).rgb * uGain), uMix);
}`;
const NEAR_VS =
  COMMON +
  /* glsl */ `
attribute vec2 aUv; attribute float aFade; varying vec2 vUv; varying vec3 vW; varying float vFade;
void main() { vUv = aUv; vFade = aFade; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const NEAR_FS =
  COMMON +
  /* glsl */ `
uniform sampler2D tSheet, tGrain; uniform vec2 uSee; uniform vec3 uGain; varying vec2 vUv; varying vec3 vW; varying float vFade;
void main() {
  float D = distance(vW, uCam), a = vFade * smoothstep(uSee.y, uSee.x, D); if (a < .004) discard;
  vec3 c = texture(tSheet, vUv).rgb;
  float k = smoothstep(16., 3., D); if (k > 0.) c *= 1. + (texture(tGrain, vW.xz * .25).r - .5) * k * 1.1;   // the grit of the tar, finer than the pictures show it
  gl_FragColor = vec4(lin(c * uGain), a);
}`;
const TUBE_VS =
  COMMON +
  /* glsl */ `
attribute vec2 aUv; attribute vec3 aSide, aL0, aL1; varying vec2 vUv; varying vec3 vW, vN, vS; flat varying vec3 vL0, vL1;   // the lamps before and behind: the same for a whole strip of wall
void main() { vUv = aUv; vS = aSide; vL0 = aL0; vL1 = aL1; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }`;
const TUBE_FS =
  COMMON +
  IGN +
  /* glsl */ `
uniform sampler2D tSheet, tGrain; uniform highp sampler2DArray tSmall; uniform float uK, uFull; uniform vec3 uLampC; varying vec2 vUv; varying vec3 vW, vN, vS; flat varying vec3 vL0, vL1;   // vS: daylight here, how rough (0 tar .. 1 rock), -
vec3 sheet(vec2 p) { vec3 lo = texture(tSmall, vec3(p, uK)).rgb; return uFull > 0. ? mix(lo, texture(tSheet, p).rgb, uFull) : lo; }
vec3 lamp(vec3 p, vec3 n, vec3 l) { vec3 L = l - p; float r2 = dot(L, L) + .5; return uLampC * ((max(dot(n, L) * inversesqrt(r2) * .8 + .2, 0.) * .85 + .15) / r2); }
void main() {
  vec3 n = normalize(vN), v = vW - uCam; float D = length(v); vec3 c = sheet(vUv);
  // the stone's relief out of its own light and dark
  vec3 dx = dFdx(vW), dy = dFdy(vW); vec2 ux = dFdx(vUv), uy = dFdy(vUv); float h = dot(c, vec3(.33)), hx = dot(sheet(vUv + ux * 1.5), vec3(.33)) - h, hy = dot(sheet(vUv + uy * 1.5), vec3(.33)) - h;
  vec3 r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1); vec3 g = sign(det) * (hx * r1 + hy * r2) / max(abs(det), 1e-6); float gl = length(g) * .10 * vS.y; if (gl > 0.) n = normalize(n - g * (.10 * vS.y) / (1. + gl * .8));
  float k = smoothstep(16., 3., D); if (k > 0. && vS.y < .5) c *= 1. + (texture(tGrain, vW.xz * .25).r - .5) * k * 1.1;
  vec3 l = lamp(vW, n, vL0) + lamp(vW, n, vL1); float day = vS.x;
  gl_FragColor = vec4(lin(c) * (l + uLampC * .0035 + vec3(.96, .99, 1.03) * (day * mix(.5, 1.02, n.y * .5 + .5))), 1.);
}`;

// guard rails: weathered zinc under a white sky; aKind 0 the beam, 1 a post
const RAIL_VS =
  COMMON +
  /* glsl */ `
attribute vec3 aSd; varying vec3 vW, vN, vS; void main() { vS = aSd; vN = normal; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const RAIL_FS =
  COMMON +
  /* glsl */ `
varying vec3 vW, vN, vS; // vS: metres along, metres above the ground, kind
void main() {
  vec3 v = normalize(vW - uCam), n = normalize(vN); if (dot(n, v) > 0.) n = -n;
  float up = n.y * .5 + .5, g = fbm(vec2(vS.x * .31, vS.y * 2.3)), f = fbm(vec2(vS.x * .021 + .4, vS.y * .4)), D = distance(vW, uCam);
  vec3 r = reflect(v, n); float sky = smoothstep(-.12, .30, r.y);   // it mirrors the sky softly: a bright line along the top of each fold
  vec3 c = vS.z < .5 ? vec3(.355, .385, .400) * (.42 + .72 * up) + vec3(.40, .43, .45) * (sky * (.22 + .5 * pow(1. - abs(dot(n, v)), 3.))) : vec3(.205, .190, .170) * (.5 + .7 * up);
  c *= .80 + .24 * g + .16 * f; if (vS.z < .5) c = mix(c, c * vec3(.80, .74, .66), smoothstep(.56, .80, g * .6 + f * .4) * .5);
  float seam = abs(fract(vS.x / 4.) - .5) * 4.; if (vS.z < .5) c *= 1. - .35 * smoothstep(.022, .006, abs(seam - .06)) * smoothstep(40., 12., D);   // four-metre lengths, lapped and bolted
  gl_FragColor = vec4(lin(c), 1.);
}`;
const BEAM = [
  [0, 0.44],
  [0.045, 0.462],
  [0.08, 0.495],
  [0.08, 0.53],
  [0.028, 0.565],
  [0.008, 0.595],
  [0.028, 0.625],
  [0.08, 0.66],
  [0.08, 0.695],
  [0.045, 0.728],
  [0, 0.75],
]; // its shape, seen along it: metres towards the road, metres up

function rails(W, S, U) {
  const { m, arr } = W.fv,
    q = arr('rails'),
    pos = [],
    sd = [],
    ix = [],
    v = new V3(),
    N = BEAM.length;
  for (const [at, n, side] of m.rails) {
    const len = q[(at + n - 1) * 2] - q[at * 2];
    let base = 0;
    const line = (s) => {
      const x = clamp(s - q[at * 2], 0, len),
        i = Math.min(Math.floor(x), n - 2);
      return q[(at + i) * 2 + 1] + (q[(at + i + 1) * 2 + 1] - q[(at + i) * 2 + 1]) * Math.min(x - i, 1);
    };
    for (let j = 0; j <= len; j++) {
      const s = q[at * 2] + j,
        d = line(s),
        end = Math.min(j, len - j),
        sink = -0.62 * (1 - smooth(0, 3.2, end)); // the ends run down into the ground
      const cur = pos.length / 3;
      for (const [u, h] of BEAM) {
        S.at(s, d - side * u, h + sink, v);
        pos.push(v.x, v.y, v.z);
        sd.push(s, h, 0);
      }
      if (j) for (let k = 0; k < N - 1; k++) ix.push(base + k, cur + k, base + k + 1, base + k + 1, cur + k, cur + k + 1);
      base = cur;
      if (j % 4 === 2 && end > 1.5) {
        // a post behind the beam
        const w = 0.045,
          t = 0.05,
          d0 = d + side * 0.012,
          d1 = d + side * (0.012 + 2 * t),
          P = (a, b, h) => {
            S.at(s + a, b, h, v);
            pos.push(v.x, v.y, v.z);
            sd.push(s, h, 1);
            return pos.length / 3 - 1;
          };
        for (const [a, b] of [
          [
            [-w, d0],
            [w, d0],
          ],
          [
            [w, d0],
            [w, d1],
          ],
          [
            [w, d1],
            [-w, d1],
          ],
          [
            [-w, d1],
            [-w, d0],
          ],
        ]) {
          const k = [P(...a, -0.5), P(...b, -0.5), P(...b, 0.72 + sink), P(...a, 0.72 + sink)];
          ix.push(k[0], k[1], k[2], k[0], k[2], k[3]);
        }
      }
    }
  }
  const o = [S.px[Math.round(m.near[0].s0)], S.yr[Math.round(m.near[0].s0)], S.pz[Math.round(m.near[0].s0)]],
    P = new Float32Array(pos.length);
  for (let i = 0; i < P.length; i++) P[i] = pos[i] - o[i % 3];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('aSd', new THREE.BufferAttribute(new Float32Array(sd), 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: RAIL_VS, fragmentShader: RAIL_FS, side: THREE.DoubleSide, uniforms: { ...U } }));
  mesh.position.set(...o);
  mesh.frustumCulled = false;
  mesh.renderOrder = -4;
  return mesh;
}

// signs and power poles beside the road: cut out of the pictures along their outlines and set up where they stand (the far pictures are without them)
const THING_VS =
  COMMON +
  /* glsl */ `
attribute vec2 aUv; attribute vec3 aGain; varying vec2 vUv; varying vec3 vG; void main() { vUv = aUv; vG = aGain; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); }`;
const THING_FS =
  COMMON +
  /* glsl */ `
uniform sampler2D tThings; varying vec2 vUv; varying vec3 vG; void main() { gl_FragColor = vec4(lin(texture(tThings, vUv).rgb * vG), 1.); }`;
function things(W, U, tex) {
  const { m, arr } = W.fv,
    g = new THREE.BufferGeometry(),
    uv = Float32Array.from(arr('thU'), (x) => x / 65535);
  g.setAttribute('position', new THREE.BufferAttribute(arr('thV'), 3));
  g.setAttribute('aUv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('aGain', new THREE.BufferAttribute(arr('thG'), 3));
  g.setIndex(new THREE.BufferAttribute(arr('thI'), 1));
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: THING_VS, fragmentShader: THING_FS, side: THREE.DoubleSide, uniforms: { ...U, tThings: val(tex) } }));
  mesh.position.set(...m.thO);
  mesh.frustumCulled = false;
  mesh.renderOrder = -4;
  return mesh;
}

// what hangs and stands in the tunnels: lamps under the roof, the ladder the cables lie on, black and white posts beside the tar. aSd: x, y on the thing (metres), kind: 0 steel box, 1 the lamp's glass, 2 ladder, 3 post, 4 cable
const PROP_VS =
  COMMON +
  /* glsl */ `
attribute vec3 aSd, aL0, aL1; attribute float aDay; varying vec3 vW, vN, vS; flat varying vec3 vL0, vL1; varying float vD;
void main() { vS = aSd; vN = normal; vL0 = aL0; vL1 = aL1; vD = aDay; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vL0 += modelMatrix[3].xyz; vL1 += modelMatrix[3].xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const PROP_FS =
  COMMON +
  /* glsl */ `
uniform vec3 uLampC; varying vec3 vW, vN, vS; flat varying vec3 vL0, vL1; varying float vD;
vec3 lamp(vec3 p, vec3 n, vec3 l) { vec3 L = l - p; float r2 = dot(L, L) + .25; return uLampC * (max(dot(n, L) * inversesqrt(r2), 0.) * .7 + .3) / r2; }
void main() {
  if (vS.z > .5 && vS.z < 1.5) { gl_FragColor = vec4(uLampC * 1.5, 1.); return; }
  vec3 v = normalize(vW - uCam), n = normalize(vN), c = vec3(.30, .31, .31); if (dot(n, v) > 0.) n = -n;
  if (vS.z > 1.5 && vS.z < 2.5) { float r = abs(fract(vS.x * 4.) - .5); if (abs(vS.y) < .125 && r > .09 && abs(vS.y + .05) > .035) discard; if (abs(vS.y + .05) <= .035 && r > .09) c = vec3(.05); }
  else if (vS.z > 2.5 && vS.z < 3.5) { float b = step(.5, fract(vS.y * 3.1 + vS.x * 4. + .1)); c = mix(vec3(.05), vec3(.86), b); }
  else if (vS.z > 3.5) c = vec3(.04);
  vec3 l = lamp(vW, n, vL0) + lamp(vW, n, vL1) + uLampC * .004; gl_FragColor = vec4(lin(c) * (l + vec3(.95, .98, 1.03) * vD * .8), 1.);
}`;
function furniture(W, S, U, uLampC, lampOf) {
  const { m, lamps, lampH } = W.fv,
    pos = [],
    sd = [],
    l0 = [],
    l1 = [],
    dy = [],
    ix = [],
    v = new V3(),
    o = S.at((m.tun[0][0] + m.tun[4][1]) / 2, 0, 0, new V3()),
    P = (s, d, h, a, b, k) => {
      S.at(s, d, h, v);
      const [p, q] = lampOf(s);
      pos.push(v.x - o.x, v.y - o.y, v.z - o.z);
      sd.push(a, b, k);
      l0.push(p.x - o.x, p.y - o.y, p.z - o.z);
      l1.push(q.x - o.x, q.y - o.y, q.z - o.z);
      dy.push(W.fv.dayAt(s));
      return pos.length / 3 - 1;
    },
    quad = (a, b, c, d) => ix.push(a, b, c, a, c, d),
    // a box: middle (s, d, h), half sizes; under: what its underside is
    box = (s, d, h, a, b, c, k, under = k) => {
      const q = (x, y, z, kk) => P(s + x * a, d + y * b, h + z * c, x * a, z * c, kk);
      for (const [f, kk] of [
        [[[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1]], under],
        [[[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], k],
        [[[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], k],
        [[[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]], k],
        [[[-1, -1, -1], [-1, 1, -1], [-1, 1, 1], [-1, -1, 1]], k],
        [[[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], k],
      ])
        quad(...f.map((e) => q(...e, kk)));
    };
  for (let i = 0; i < lamps.length; i++) box(lamps[i], 0, lampH[i] + 0.07, 0.3, 0.13, 0.06, 0, 1);
  m.tun.forEach(([a, b], t) => {
    const roof = (s) => {
        let i = 0;
        while (i < lamps.length - 1 && lamps[i + 1] <= s) i++;
        const j = Math.min(i + 1, lamps.length - 1),
          f = clamp((s - lamps[i]) / Math.max(1, lamps[j] - lamps[i]), 0, 1);
        return lampH[i] + (lampH[j] - lampH[i]) * f + 0.16;
      },
      ladder = t === 0 || t === 2 || t === 3,
      w = ladder ? 0.16 : 0.018;
    let p = null;
    for (let s = a + 1.5; s < b - 1; s += 2) {
      const h = roof(s) + (ladder ? 0.05 : 0.03 * Math.cos(s * 1.57)),
        d = ladder ? 0.2 : 0.16,
        q = [P(s, d - w, h, s, -w, ladder ? 2 : 4), P(s, d + w, h, s, w, ladder ? 2 : 4)];
      if (p) quad(p[0], q[0], q[1], p[1]);
      p = q;
    }
    for (let s = a + 6, k = 0; s < b - 3; s += 12.5, k++) {
      // now left, now right: a flat post turned towards whoever comes
      const [l, r] = W.edges(s),
        d = k & 1 ? r + 0.42 : l - 0.42;
      quad(P(s, d - 0.06, 0, -0.06, 0, 3), P(s, d + 0.06, 0, 0.06, 0, 3), P(s, d + 0.06, 0.98, 0.06, 0.98, 3), P(s, d - 0.06, 0.98, -0.06, 0.98, 3));
    }
  });
  const g = new THREE.BufferGeometry();
  for (const [k, a, n] of [
    ['position', pos, 3],
    ['aSd', sd, 3],
    ['aL0', l0, 3],
    ['aL1', l1, 3],
    ['aDay', dy, 1],
  ])
    g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), n));
  g.setIndex(ix);
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: PROP_VS, fragmentShader: PROP_FS, side: THREE.DoubleSide, uniforms: { ...U, uLampC } }));
  mesh.position.copy(o);
  mesh.frustumCulled = false;
  mesh.renderOrder = -4;
  return mesh;
}

export function makeFv(gl, W, U, { grain, small, signs, aniso }) {
  const { m, arr, lamps, lampH } = W.fv,
    S = W.scenes[0],
    group = new THREE.Group(),
    lampC = new V3(1.0, 0.97, 0.88).multiplyScalar(0.95),
    none = new V3(0, -9999, 0);
  // ---- the far pictures
  const A = m.far.map((a, k) => ({ ...a, k })).sort((a, b) => a.s - b.s), // [{ s, x, y, z, th, k: its number among the files and tables }]
    [GW, GH] = m.farGrid,
    dist = (() => {
      // ten pictures to a row
      const q = arr('dist'),
        rows = Math.ceil(A.length / 10),
        f = new Float32Array(GW * 10 * GH * rows);
      m.far.forEach((_, k) => {
        for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) f[(Math.floor(k / 10) * GH + j) * GW * 10 + (k % 10) * GW + i] = q[(k * GH + j) * GW + i] / 256;
      });
      const t = new THREE.DataTexture(f, GW * 10, GH * rows, THREE.RedFormat, THREE.FloatType);
      t.internalFormat = 'R32F';
      t.needsUpdate = true;
      return t;
    })(),
    [FW, FH] = m.flowGrid,
    flow = (() => {
      // two tables under each other: the way to the next picture, and to the one before
      const q = arr('flow'),
        rows = Math.ceil(A.length / 10),
        f = new Uint8Array(FW * 10 * FH * rows * 2 * 2);
      m.far.forEach((_, k) => {
        for (let r = 0; r < 2; r++)
          for (let j = 0; j < FH; j++) f.set(q.subarray(((k * 2 + r) * FH + j) * FW * 2, ((k * 2 + r) * FH + j + 1) * FW * 2), ((r * rows * FH + Math.floor(k / 10) * FH + j) * FW * 10 + (k % 10) * FW) * 2);
      });
      const t = new THREE.DataTexture(f, FW * 10, FH * rows * 2, THREE.RGFormat, THREE.UnsignedByteType);
      t.minFilter = t.magFilter = THREE.LinearFilter;
      t.needsUpdate = true;
      return t;
    })(),
    FAR = PHONE ? 4 : 5, // pictures on the card at once; two more stay: those of the start, for whoever begins again
    NEAR = PHONE ? 6 : 9,
    farShelf = makeShelf(gl, m.farSize[PHONE ? 1 : 0][0], m.farSize[PHONE ? 1 : 0][1], FAR + 2, false, 1),
    nearShelf = makeShelf(gl, m.nearSize[PHONE ? 1 : 0][0], m.nearSize[PHONE ? 1 : 0][1], NEAR + 2, true, aniso),
    farName = (i) => `${M.dir}uz/${String(A[i].k).padStart(3, '0')}.avif`,
    nearName = (i) => `${M.dir}yer/${String(i).padStart(3, '0')}.avif`;
  const farGeo = new THREE.BufferGeometry();
  {
    const P = new Float32Array(GW * GH * 3), // (only so that there is one)
      Q = new Float32Array(GW * GH * 2),
      I = new Float32Array(GW * GH * 2),
      ix = [];
    for (let j = 0; j < GH; j++)
      for (let i = 0; i < GW; i++) {
        const k = j * GW + i;
        Q.set([(i + 0.5) / GW, (j + 0.5) / GH], k * 2);
        I.set([i, j], k * 2);
        if (i < GW - 1 && j < GH - 1) ix.push(k, k + GW, k + 1, k + 1, k + GW, k + GW + 1);
      }
    farGeo.setAttribute('position', new THREE.BufferAttribute(P, 3));
    farGeo.setAttribute('aUv', new THREE.BufferAttribute(Q, 2));
    farGeo.setAttribute('aIj', new THREE.BufferAttribute(I, 2));
    farGeo.setIndex(ix);
  }
  const hole = { uHole: val(new THREE.Matrix4()), uHoleOn: val(0), uRing: val(new Array(64).fill(3)) },
    farMesh = [0, 1].map((b) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: FAR_VS.replaceAll('GHF', GH + '.').replaceAll('FW', FW + '.').replaceAll('FH', FH + '.'),
        fragmentShader: FAR_FS,
        side: THREE.DoubleSide,
        uniforms: { ...U, ...hole, tDist: val(dist), tFlow: val(flow), uLead: val(new THREE.Vector4()), tFar: val(null), uAt: val(new V3()), uTurn: val(new THREE.Vector2()), uCell: val(new THREE.Vector2()), uMix: val(1), uGain: val(new V3(1, 1, 1)) },
      });
      if (b) Object.assign(mat, { blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, depthFunc: THREE.AlwaysDepth, depthWrite: false });
      const mesh = new THREE.Mesh(farGeo, mat);
      mesh.frustumCulled = false;
      mesh.renderOrder = -10 + b;
      mesh.visible = false;
      group.add(mesh);
      return mesh;
    });
  // ---- the sheets of ground, and the tunnels' walls
  const lampPos = Array.from(lamps, (s, i) => S.at(s, 0, lampH[i] - 0.06, new V3())),
    lampOf = (s) => {
      let k = 0;
      while (k < lamps.length && lamps[k] <= s) k++;
      return [k > 0 && s - lamps[k - 1] < 60 ? lampPos[k - 1] : none, k < lamps.length && lamps[k] - s < 60 ? lampPos[k] : none];
    };
  const xyz = arr('xyz'),
    uvs = arr('uv'),
    fade = arr('fade'),
    tubeU = { uLampC: val(lampC), tSmall: val(small), tGrain: val(grain) },
    sheets = m.near.map((c, no) => {
      // c: { s0, s1, tube, rows, cols, at (first corner), o: [x, y, z] }
      const n = c.rows * c.cols,
        g = new THREE.BufferGeometry(),
        P = new Float32Array(n * 3),
        Q = new Float32Array(n * 2),
        ix = [];
      for (let i = 0; i < n; i++) {
        for (let k = 0; k < 3; k++) P[i * 3 + k] = xyz[(c.at + i) * 3 + k] / 200;
        for (let k = 0; k < 2; k++) Q[i * 2 + k] = uvs[(c.at + i) * 2 + k] / 65535;
      }
      for (let i = 0; i < c.rows - 1; i++)
        for (let j = 0; j < c.cols - 1; j++) {
          const k = i * c.cols + j;
          if (c.tube)
            ix.push(k, k + 1, k + c.cols, k + 1, k + c.cols + 1, k + c.cols); // seen from inside
          else ix.push(k, k + c.cols, k + 1, k + 1, k + c.cols, k + c.cols + 1);
        }
      g.setAttribute('position', new THREE.BufferAttribute(P, 3));
      g.setAttribute('aUv', new THREE.BufferAttribute(Q, 2));
      g.setIndex(ix);
      let mat;
      if (c.tube) {
        g.computeVertexNormals();
        const s3 = new Float32Array(n * 3),
          l0 = new Float32Array(n * 3),
          l1 = new Float32Array(n * 3);
        for (let i = 0; i < c.rows; i++) {
          const s = c.s0 + ((c.s1 - c.s0) * i) / (c.rows - 1),
            [a, b] = lampOf(s),
            day = W.fv.dayAt(s),
            [t0, t1, k0, k1] = m.tun.find((t) => s >= t[0] - 0.1 && s <= t[1] + 0.1), // the tar carries on as light as it is outside, and darkens from there
            tar = 1 + (k0 - 1) * Math.exp((t0 - s) / 2.5) + (k1 - 1) * Math.exp((s - t1) / 2.5);
          for (let j = 0; j < c.cols; j++) {
            const k = (i * c.cols + j) * 3;
            const rough = fade[c.at + i * c.cols + j] / 255;
            s3.set([day * (tar + (1 - tar) * rough), rough, 0], k);
            l0.set([a.x - c.o[0], a.y - c.o[1], a.z - c.o[2]], k);
            l1.set([b.x - c.o[0], b.y - c.o[1], b.z - c.o[2]], k);
          }
        }
        for (const [k, v] of [
          ['aSide', s3],
          ['aL0', l0],
          ['aL1', l1],
        ])
          g.setAttribute(k, new THREE.BufferAttribute(v, 3));
        mat = new THREE.ShaderMaterial({
          vertexShader: TUBE_VS.replace('vL0 = aL0; vL1 = aL1;', 'vL0 = aL0 + modelMatrix[3].xyz; vL1 = aL1 + modelMatrix[3].xyz;'),
          fragmentShader: TUBE_FS,
          side: THREE.FrontSide,
          uniforms: { ...U, ...tubeU, tSheet: val(null), uK: val(c.small), uFull: val(0) },
        });
      } else {
        const f = new Float32Array(n);
        for (let i = 0; i < n; i++) f[i] = fade[c.at + i] / 255;
        g.setAttribute('aFade', new THREE.BufferAttribute(f, 1));
        mat = new THREE.ShaderMaterial({
          vertexShader: NEAR_VS,
          fragmentShader: NEAR_FS,
          side: THREE.DoubleSide,
          blending: THREE.CustomBlending,
          blendSrc: THREE.SrcAlphaFactor,
          blendDst: THREE.OneMinusSrcAlphaFactor,
          uniforms: { ...U, tSheet: val(null), tGrain: val(grain), uSee: val(new THREE.Vector2(...SEE)), uGain: val(new V3(1, 1, 1)) },
        });
      }
      const mesh = new THREE.Mesh(g, mat);
      mesh.position.set(...c.o);
      mesh.frustumCulled = false;
      mesh.renderOrder = c.tube ? -5 : -6;
      mesh.visible = false;
      group.add(mesh);
      return { ...c, no, mesh, full: 0 };
    });
  // behind everything: the tone of the rock, where a picture taken just outside a tunnel does not reach round the corner of its mouth
  const back = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({ vertexShader: 'void main() { gl_Position = vec4(position.xy, 1., 1.); }', fragmentShader: COMMON + 'void main() { gl_FragColor = vec4(lin(vec3(.25, .22, .19)), 1.); }', depthTest: false, depthWrite: false, uniforms: { ...U } }),
  );
  back.frustumCulled = false;
  back.renderOrder = -20;
  group.add(back);
  group.add(rails(W, S, U), things(W, U, signs), furniture(W, S, U, tubeU.uLampC, lampOf));
  // ---- the mouths: where the open road goes into the mountain
  const mouths = m.mouths.map((q) => {
    // q: { s, ring: how far the rock is round the axis, 64 ways }
    const o = S.at(q.s, 0, AXIS, new V3()),
      a = S.at(q.s - 0.5, 0, AXIS, new V3()),
      f = o.clone().sub(a).normalize(),
      r = new V3(Math.cos(S.path(q.s).th), 0, Math.sin(S.path(q.s).th)),
      u = r.clone().cross(f).normalize(),
      mat = new THREE.Matrix4().makeBasis(r, u, f).setPosition(o).invert();
    return { s: q.s, ring: q.ring, mat };
  });

  // ---- which pictures the eye needs from s on
  const pair = (s) => {
      // the last picture taken before s, the next one, and how far the way between them is gone
      let i = 0;
      while (i < A.length - 1 && A[i + 1].s <= s) i++;
      if (s <= A[0].s || i === A.length - 1) return [i, i, 0];
      const gap = A[i + 1].s - A[i].s;
      if (gap > 45) return s - A[i].s > 12 || W.fv.inT[Math.round(s)] ? [i + 1, i + 1, 0] : [i, i, 0]; // a tunnel lies between
      return [i, i + 1, smooth(MIX[0], MIX[1], (s - A[i].s) / gap)];
    },
    needs = (s) => {
      const [i, j] = pair(s),
        far = [...new Set([i, j, i + 1, i + 2, i + 3])].filter((k) => k < A.length).slice(0, FAR),
        near = sheets.filter((c) => c.s1 > s - 12 && c.s0 < s + (PHONE ? 110 : 190)).slice(0, NEAR);
      return [far.map(farName), near.map((c) => nearName(c.no))];
    },
    atStart = needs(M.START - 5).map((a) => a.slice(0, 2));
  // the bright end of a tunnel already fills part of the view before one is there
  const glare = (s) => {
    const t = m.tun.find(([a, b]) => s > a && s < b);
    return t ? 16 / ((t[1] - s) ** 2 + 60) : 0;
  };
  let expo = 1,
    shown = null;
  const dim = new V3(1, 1, 1),
    late = (cam, s, v, dt, sc = s) => {
      farShelf.tick();
      nearShelf.tick();
      const [fw, nw] = needs(sc);
      farShelf.want([...fw, ...atStart[0]]);
      nearShelf.want([...nw, ...atStart[1]]);
      // the far picture: if the one that belongs here has not come yet, the last one stays
      let [i, j, t] = pair(sc);
      if (!farShelf.get(farName(i))) [i, t] = farShelf.get(farName(j)) ? [j, 0] : [shown ?? i, 0];
      else if (!farShelf.get(farName(j))) t = 0;
      if (t > 0.995) [i, t] = [j, 0];
      shown = i;
      [
        [i, 1],
        [j, t],
      ].forEach(([k, w], b) => {
        const q = farShelf.get(farName(k)),
          mesh = farMesh[b],
          u = mesh.material.uniforms,
          a = A[k];
        mesh.visible = !!q && w > 0.004;
        if (!mesh.visible) return;
        u.tFar.value = q.tex;
        u.uAt.value.set(a.x, a.y, a.z);
        u.uTurn.value.set(Math.cos(a.th), Math.sin(a.th));
        u.uCell.value.set((a.k % 10) * GW, Math.floor(a.k / 10) * GH);
        u.uMix.value = w;
        u.uLead.value.set((a.k % 10) * FW, (b * Math.ceil(A.length / 10) + Math.floor(a.k / 10)) * FH, i === j ? 0 : b ? 1 - t : t, 0);
        u.uGain.value.fromArray(a.g);
      });
      const q = mouths.find((x) => x.s > sc - 1 && x.s < sc + 420);
      hole.uHoleOn.value = q ? 1 : 0;
      if (q) {
        hole.uHole.value.copy(q.mat);
        hole.uRing.value = q.ring;
      }
      for (const c of sheets) {
        const near = c.s1 > sc - 14 && c.s0 < sc + (c.tube ? 700 : SEE[1] + 6);
        c.mesh.visible = near;
        if (!near) continue;
        const p = nearShelf.get(nearName(c.no)),
          u = c.mesh.material.uniforms;
        c.full = p ? Math.min(1, c.full + dt * 3 + (dt ? 0 : 1)) : 0;
        if (c.tube) u.uFull.value = c.full;
        else c.mesh.visible = !!p;
        u.tSheet.value = p?.tex || null;
      }
      // the eye in the dark: slowly wider, at the mouth quickly narrow again
      const day = W.fv.dayAt(s - 3 + v * 0.35),
        want = 1 / clamp(day + 0.042 + glare(s), 0.042, 1);
      expo += (want - expo) * Math.min(1, dt * (want > expo ? 1.1 : 2.6));
      const here = W.fv.dayAt(s),
        lp = W.fv.lampAt(s);
      dim.set(here + lampC.x * lp * 1.6, here + lampC.y * lp * 1.6, here + lampC.z * lp * 1.6);
      return { expo, dim };
    };
  return {
    scenes: [{ group, mats: [], update() {} }],
    late,
    // the first pictures have to be there before anything is shown
    async ready(s) {
      const [a, b] = needs(s);
      await farShelf.wait(a.slice(0, 2));
      await nearShelf.wait(b.slice(0, 2));
    },
    shelves: [farShelf, nearShelf],
    sheets,
    farMesh,
  };
}
