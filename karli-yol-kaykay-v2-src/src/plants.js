// Shrubs, heather and dry grass: pictures of real 3D plants (path-traced beforehand, see bitki/veg.py) that always face the camera.
// Their see-through edges are drawn as noise that the frame gathering in render.js smooths out.
import * as THREE from 'three';
import { COMMON, IGN } from './glsl.js';
import { FILM, filmUniforms } from './coast.js';
import { growth } from './flora.js';
import { IS_H3 } from './maps.js';
import { PHONE } from './device.js';

const VS =
  COMMON +
  /* glsl */ `
attribute vec4 aI, aJ, aK; // foot + size | picture (x, y, w, h) | ground slope x, z, phase, width
varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.1 + aK.z * 40.) * .6 + sin(uTime * 5.3 + aK.z * 90.) * .4; q.x += sway * (.006 + .010 * uAtm.z) * q.y * q.y;
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .12; // a little towards the viewer, so snow bumps do not cut it
  vW = w; float u = fract(aK.z * 7.3) < .5 ? position.x + .5 : .5 - position.x; vUv = aJ.xy + vec2(u, position.y) * aJ.zw; vFade = smoothstep(260., 170., D) * smoothstep(1.2, 2.6, D); vTone = .84 + .32 * fract(aK.z * 13.1);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`;
const FS =
  COMMON +
  IGN +
  /* glsl */ `
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard;
  vec3 raw = lin(t.rgb); float straw = smoothstep(.10, .30, t.g - t.b); // dry grass: under this grey sky the film shows it pale, dusted with frost, never yellow
  raw = mix(raw, mix(vec3(dot(raw, vec3(.3, .6, .1))), raw, .42) * 1.12 + .035, straw);
  vec3 c = raw * lin(uNearSnow) * 1.12 * vTone; gl_FragColor = vec4(FIN(c, vW, length(vW - uCam)), 1.); }`;

// The Westfjords' winter grass takes its light from the film: from the spot of land it stands on. aL: metres along and beside the road | how far off it is still drawn | how much of the land's colour it takes
const VS_FILM =
  COMMON +
  FILM +
  /* glsl */ `
attribute vec4 aI, aJ, aK, aL; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.3 + aK.z * 40. + aI.x * .35) * .6 + sin(uTime * 5.9 + aK.z * 90.) * .4; q.x += (sway * (.010 + .025 * uAtm.z)) * q.y * (aL.w > .5 ? 1. : q.y * .06);
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .10;
  vW = w; vUv = aJ.xy + vec2(position.x + .5, position.y) * aJ.zw; vFade = smoothstep(aL.z, aL.z * .72, D) * smoothstep(1., 2.2, D);
  vec3 F = sideAt(aL.x, aL.y); vC = (aL.w < 0. ? vec3(.92, 1., 1.06) * -aL.w : mix(vec3(1.), clamp(F / vec3(.57, .35, .155), .25, 1.7), aL.w)) * (.86 + .28 * fract(aK.z * 13.1)) * 1.4;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`;
const FS_FILM =
  COMMON +
  IGN +
  /* glsl */ `
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard; gl_FragColor = vec4(lin(t.rgb) * vC, 0.); }`;

const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
// pictures in the atlas, pixels: x, y, w, h, real width and height in metres
const cell = (c, r) => [c * 512, r * 256, 512, 256];
const KIND = {
  scrub: [
    [0, 0],
    [1, 0],
    [2, 0],
    [3, 0],
  ].map((q) => [...cell(...q), 1.7, 0.85]),
  heather: [
    [0, 1],
    [1, 1],
    [2, 1],
    [3, 1],
  ].map((q) => [...cell(...q), 1.4, 0.7]),
  straw: [
    [0, 2],
    [1, 2],
    [2, 2],
    [3, 2],
  ].map((q) => [...cell(...q), 1.2, 0.6]),
  belt: [
    [0, 768, 1024, 256, 3.4, 0.85],
    [1024, 768, 1024, 256, 3.4, 0.85],
  ],
  birch: [0, 1, 2, 3].map((i) => [i * 512, 1024, 512, 512, 2.4, 2.4]),
};

// the third map's own picture (h3/veg/bitki.py)
const KIND_H3 = {
  tuft: [0, 1, 2, 3].map((i) => [i * 512, 0, 512, 256, 1.3, 0.65]),
  sward: [0, 1].map((i) => [i * 1024, 256, 1024, 256, 3.4, 0.85]),
  poplar: [0, 1, 2, 3].map((i) => [i * 512, 512, 512, 512, 9, 9]),
  bush: [0, 1, 2].map((i) => [i * 512, 1024, 512, 512, 2.4, 2.4]),
  scrub: [0, 1].map((i) => [1536, 1024 + i * 256, 512, 256, 1.7, 0.85]),
};
const REACH = { tuft: 110, sward: 230, scrub: 700, bush: 700, poplar: 1200 },
  TINT = { scrub: 0.62, bush: 0.6, poplar: 0.5 }; // the bare trees stand dark against the sky
// how much of the ground is golden there, as the film shows it (0..1)
const grassMap = ({ ot, otData }) => {
  return (s, d) => {
    const i = Math.min(Math.max(Math.round((s - ot.t0) / ot.dt), 0), ot.n - 1),
      j = Math.round((d - ot.d0) / ot.dd);
    return j < 0 || j >= ot.m ? 0 : otData[i * ot.m + j] / 255;
  };
};
export function makePlants(W, S, U, tex, land) {
  const R = rnd(131 + S.k * 77),
    list = [],
    v = new THREE.Vector3(),
    a = new THREE.Vector3(),
    b = new THREE.Vector3(),
    AW = 2048,
    AH = 1536,
    s0 = S.s0 + 2,
    s1 = S.s0 + (S.n - 4) * S.step;
  const add = (kind, s, d, size, sink = 0.02) => {
    const k = (IS_H3 ? KIND_H3 : KIND)[kind],
      p = k[(R() * k.length) | 0];
    S.at(s, d, -sink * size, v);
    S.at(s, d - 0.6, 0, a);
    S.at(s, d + 0.6, 0, b);
    const th = S.path(s).th,
      g = (b.y - a.y) / 1.2;
    S.at(s - 0.6, d, 0, a);
    S.at(s + 0.6, d, 0, b);
    const h = (b.y - a.y) / 1.2,
      cs = Math.cos(th),
      sn = Math.sin(th);
    list.push([
      s,
      v.x,
      v.y,
      v.z,
      p[5] * size,
      p[0] / AW,
      (p[1] + p[3]) / AH,
      p[2] / AW,
      -p[3] / AH,
      g * cs + h * sn,
      g * sn - h * cs,
      R(),
      p[4] * size,
      s,
      d,
      REACH[kind],
      kind === 'tuft' || kind === 'sward' ? 0.8 : -TINT[kind],
    ]);
  };
  // one candidate per square, kept with the chance the growth map gives
  const sow = (step, d0, d1, fn) => {
    for (let s = s0; s < s1; s += step)
      for (let d = d0; d < d1; d += step) {
        const q = s + R() * step,
          e = d + R() * step;
        fn(q, e, growth(S.k, q, e), R());
      }
  };
  if (IS_H3) {
    const gold = grassMap(W.meta.grass),
      few = PHONE ? 0.6 : 1,
      field = (step, d0, d1, fn) => {
        for (const side of [-1, 1])
          for (let s = s0; s < s1; s += step)
            for (let a = d0; a < d1; a += step) {
              const q = s + R() * step,
                d = side * (a + R() * step);
              fn(q, d, gold(q, d) * few, R());
            }
      };
    field(0.8, 4.75, 9, (s, d, g, r) => r < g * 0.62 && add('tuft', s, d, 0.42 + R() * 0.45, 0.05));
    field(1.2, 9, 22, (s, d, g, r) => r < g * 0.55 && add(R() < 0.45 ? 'sward' : 'tuft', s, d, 0.5 + R() * 0.45, 0.06));
    field(2.3, 22, 58, (s, d, g, r) => r < g * 0.5 && add('sward', s, d, 0.75 + R() * 0.5, 0.07));
    for (const [kind, s, d, size] of (W.extra || {}).plants || []) add(kind, s, d, size, 0.03);
  } else if (S.k === 0) {
    sow(1.25, 8, 52, (s, d, [belt, loose], r) => {
      if (r < belt * 0.78) add(R() < 0.8 ? 'straw' : 'heather', s, d, 0.62 + R() * 0.75);
      else if (r < loose * 0.16) add('heather', s, d, 0.6 + R() * 0.5, 0.06);
    });
    sow(1.5, -84, -11, (s, d, [belt, loose], r) => {
      if (r < belt * 0.8) add(R() < 0.3 ? 'scrub' : 'heather', s, d, 0.7 + R() * 0.6);
      else if (r < loose * 0.14) add('heather', s, d, 0.55 + R() * 0.5, 0.06);
    });
    for (let s = s0; s < s1; s += 9) {
      if (R() < 0.16) add('birch', s, -(9 + R() * 34), 0.55 + R() * 0.45);
      if (R() < 0.1) add('birch', s, 14 + R() * 30, 0.5 + R() * 0.4);
    }
  } else if (S.k === 1) {
    sow(1.55, 8, 50, (s, d, [belt, loose], r) => {
      if (r < belt * 0.95) add(R() < 0.55 ? 'belt' : 'scrub', s, d, 0.72 + R() * 0.5);
      else if (r < loose * 0.3) add(R() < 0.4 ? 'scrub' : 'heather', s, d, 0.5 + R() * 0.5, 0.07);
    });
    sow(1.7, -72, -8.5, (s, d, [, loose], r) => {
      if (r < loose * 0.26) add(R() < 0.25 ? 'scrub' : 'heather', s, d, 0.55 + R() * 0.6, 0.07);
    });
    for (let s = s0; s < s1; s += 8) {
      if (R() < 0.34) add('birch', s, 15 + R() * 46, 0.6 + R() * 0.6);
      if (R() < 0.12) add('birch', s, -(12 + R() * 40), 0.5 + R() * 0.4);
    }
  } else {
    sow(1.7, -70, 70, (s, d, [, loose], r) => {
      if (Math.abs(d) > 8 && r < loose * 0.24) add(R() < 0.4 ? 'scrub' : 'heather', s, d, 0.55 + R() * 0.65, 0.05);
    });
    for (let s = s0; s < s1; s += 8) if (R() < 0.24) add('birch', s, (R() < 0.55 ? 1 : -1) * (8 + R() * 34), 0.5 + R() * 0.5);
  }
  // drawn in 40 m blocks, near ones first, so that hidden plants are skipped cheaply
  const LEN = 40,
    blocks = [],
    group = new THREE.Group(),
    uFrame = { value: 0 },
    mat = new THREE.ShaderMaterial({
      vertexShader: IS_H3 ? VS_FILM : VS,
      fragmentShader: IS_H3 ? FS_FILM : FS,
      uniforms: { ...U, uPl: { value: tex }, uFrame, ...(IS_H3 ? filmUniforms(W.meta, land) : null) },
      side: THREE.DoubleSide,
    });
  for (const p of list) (blocks[Math.floor((p[0] - S.s0) / LEN)] ??= []).push(p);
  blocks.forEach((l, i) => {
    l.sort((p, q) => p[0] - q[0]);
    const n = l.length,
      g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.instanceCount = n;
    [['aI', 1], ['aJ', 5], ['aK', 9], ...(IS_H3 ? [['aL', 13]] : [])].forEach(([k, o]) =>
      g.setAttribute(
        k,
        new THREE.InstancedBufferAttribute(
          Float32Array.from({ length: n * 4 }, (_, j) => l[j >> 2][o + (j & 3)]),
          4,
        ),
      ),
    );
    const m = new THREE.Mesh(g, mat);
    m.frustumCulled = false;
    m.renderOrder = 1 + i * 0.01;
    m.userData.s = S.s0 + i * LEN;
    group.add(m);
  });
  return {
    group,
    count: list.length,
    update(sc) {
      uFrame.value = (uFrame.value + 1) % 1024;
      for (const m of group.children) m.visible = m.userData.s + LEN > sc + 1 && m.userData.s < sc + (IS_H3 ? 900 : 262);
    },
  };
}
