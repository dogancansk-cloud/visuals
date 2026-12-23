// Shrubs, heather and dry grass: pictures of real 3D plants (path-traced beforehand, see bitki/veg.py) that always face the camera.
// Their see-through edges are drawn as noise that the frame gathering in render.js smooths out.
import * as THREE from 'three';
import { COMMON, IGN } from './glsl.js';
import { growth } from './flora.js';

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
  vec3 c = lin(t.rgb) * lin(uNearSnow) * 1.12 * vTone; gl_FragColor = vec4(atmos(dis(c), vW, length(vW - uCam)), 1.); }`;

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

export function makePlants(W, S, U, tex) {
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
    const k = KIND[kind],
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
    list.push([s, v.x, v.y, v.z, p[5] * size, p[0] / AW, (p[1] + p[3]) / AH, p[2] / AW, -p[3] / AH, g * cs + h * sn, g * sn - h * cs, R(), p[4] * size]);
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
  if (S.k === 0) {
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
    mat = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { ...U, uPl: { value: tex }, uFrame }, side: THREE.DoubleSide });
  for (const p of list) (blocks[Math.floor((p[0] - S.s0) / LEN)] ??= []).push(p);
  blocks.forEach((l, i) => {
    l.sort((p, q) => p[0] - q[0]);
    const n = l.length,
      g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.instanceCount = n;
    [
      ['aI', 1],
      ['aJ', 5],
      ['aK', 9],
    ].forEach(([k, o]) =>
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
      for (const m of group.children) m.visible = m.userData.s + LEN > sc + 1 && m.userData.s < sc + 262;
    },
  };
}
