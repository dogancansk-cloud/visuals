// Falling snow, the powder and crumbs thrown up by the board, and the tracks the wheels leave behind
import * as THREE from 'three';
import { COMMON } from './glsl.js';

const V3 = THREE.Vector3;
const quadGeo = () => {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
};
const quadGeoPlain = () => new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const blend = {
  transparent: true,
  depthWrite: false,
  depthTest: false,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
  side: THREE.DoubleSide,
};

// a flake is drawn as the streak it leaves while the shutter is open
const FLAKE_VS =
  COMMON +
  /* glsl */ `
attribute vec4 aB; uniform vec3 uRel, uBox, uFlow; uniform float uShut, uAsp, uCount; varying float vA, vS; varying vec2 vQ;
void main() {
  vec3 p = mod(aB.xyz * uBox + uFlow - uCam, uBox) - uBox * .5; p.z -= uBox.z * .36; p.y += 1.2;
  vec3 w0 = uCam + p; w0.xy += vec2(sin(uTime * 1.7 + aB.w * 40.), cos(uTime * 1.3 + aB.w * 23.)) * .12; vec3 w1 = w0 - uRel * uShut;
  vec4 a = projectionMatrix * viewMatrix * vec4(w0, 1.), b = projectionMatrix * viewMatrix * vec4(w1, 1.);
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), dir = B - A; float L = length(dir); dir = L > 1e-5 ? dir / L : vec2(1., 0.); vec2 nn = vec2(-dir.y, dir.x);
  float D = length(p), r = (.0036 + .0034 * aB.w) * 1.7 / max(D, 1.2) * 2.2; r = max(r, .0010); vec2 q = position.xy, o = (q.x > 0. ? B : A) + dir * q.x * r + nn * q.y * r; vQ = q; vS = L / r;
  vA = smoothstep(uBox.z * .8, uBox.z * .3, D) * smoothstep(1.4, 3.2, D) * (.35 + .65 * aB.w) * clamp(r * 2.4 / (L + r * 2.), .10, 1.);
  if (a.w < .3 || b.w < .3 || float(gl_InstanceID) > uCount) vA = 0.; gl_Position = vec4(vA > 0. ? o / vec2(uAsp, 1.) : vec2(9.), 0., 1.); }`;
const FLAKE_FS = /* glsl */ `precision highp float; varying float vA, vS; varying vec2 vQ; uniform vec3 uSkyLow;
void main() { float a = vA * smoothstep(1., .15, abs(vQ.y)) * smoothstep(1., .55, abs(vQ.x)); gl_FragColor = vec4(mix(uSkyLow, vec3(1.), .72) * a, a); }`;

// powder: soft lit clouds; crumbs: small solid bits. Both stretch along their motion on screen.
const SPRAY_VS =
  COMMON +
  /* glsl */ `
attribute vec4 aP, aV, aS; uniform vec3 uCamV; uniform float uShut, uAsp; varying vec2 vQ; varying float vA, vK, vR, vH;
void main() {
  vQ = position.xy; vA = aV.w; vK = aS.x; vR = aS.y; vH = aS.z; float D = length(aP.xyz - uCam);
  vec4 a = projectionMatrix * viewMatrix * vec4(aP.xyz, 1.), b = projectionMatrix * viewMatrix * vec4(aP.xyz - (aV.xyz - uCamV) * uShut, 1.);
  if (vA <= 0. || a.w < .35 || b.w < .35) { gl_Position = vec4(9., 9., 0., 1.); return; }
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), m = (A + B) * .5, d = B - A; float L = length(d); d = L > 1e-5 ? d / L : vec2(1., 0.);
  float r = aP.w * projectionMatrix[1][1] / a.w; vA *= smoothstep(.5, 1.7, D) * r / (r + L * mix(.35, .8, vK));
  vec2 o = m + d * position.x * (r + L * .5) + vec2(-d.y, d.x) * position.y * r; gl_Position = vec4(o / vec2(uAsp, 1.), 0., 1.); }`;
const SPRAY_FS =
  COMMON +
  /* glsl */ `
varying vec2 vQ; varying float vA, vK, vR, vH; uniform vec3 uCol;
void main() {
  float r = dot(vQ, vQ); if (r > 1.) discard; float a;
  if (vK > .5) a = smoothstep(1., .35, r);
  else { float c = cos(vR * 6.28), s = sin(vR * 6.28); vec2 q = mat2(c, -s, s, c) * vQ; float n = N2(q * .11 + vR).r * .55 + N2(q * .27 + vR * 1.7).g * .30 + N2(q * .7 + vR * 2.3).b * .15; a = (1. - r) * (1. - r) * smoothstep(.22, .72, n + (1. - r) * .22); }
  a *= vA; vec3 col = uCol * mix(.90, 1.06, smoothstep(-.7, .8, vQ.y * .5 + vH)); gl_FragColor = vec4(min(col, 1.) * a, a); }`;

// a gust that hides everything for a moment: he falls in one and stands on the board again when it has blown over
const VEIL_VS = /* glsl */ `varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;
const VEIL_FS =
  COMMON +
  /* glsl */ `
varying vec2 vU; uniform float uK, uAsp; uniform vec3 uCol;
void main() {
  vec2 p = vec2(vU.x * uAsp, vU.y); p.y += .06 * sin(p.x * 2.1 + uTime * 3.);
  float n = N2(vec2(p.x * .11 - uTime * .62, p.y * .24 + uTime * .05)).r * .5 + N2(vec2(p.x * .27 - uTime * 1.25, p.y * .62 - uTime * .07)).g * .32 + N2(vec2(p.x * .6 - uTime * 2.3, p.y * 1.7)).b * .18;
  // it comes in from the left, thicker near the ground, and leaves to the right
  float side = uK < 0. ? 1. - vU.x : vU.x, k = abs(uK), a = smoothstep(0., .62, k * 2.2 - side * .62 - vU.y * .22 - n * 1.05); a = mix(a, 1., smoothstep(.88, 1., k));
  float st = N2(vec2(p.x * .33 - uTime * 2.9, p.y * 2.3 + n * .2)).g; vec3 c = mix(uCol, vec3(.95), .4) * mix(vec3(.84, .87, .91), vec3(1.03), sat(n * .9 + st * .55 - .12));
#ifdef LIT
  c *= vec3(.80, .82, .85); // under a dark sky a white screen would be a flash in the eyes
#endif
  gl_FragColor = vec4(min(c, 1.) * a, a); }`;

// wheel tracks: a ribbon per wheel, pressed snow in the middle and a small rim on both sides
const TRACK_VS =
  COMMON +
  /* glsl */ `attribute vec2 aE; varying vec2 vE; varying vec3 vW; void main() { vE = aE; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`;
const TRACK_FS =
  COMMON +
  /* glsl */ `varying vec2 vE; varying vec3 vW;
void main() { float x = abs(vE.x), n = N2(vW.xz * vec2(1.9, 1.7)).b, m = N2(vW.xz * .43 + .3).g, deep = smoothstep(.75, .25, x + (n - .5) * .5) * smoothstep(.15, .65, m + n * .4), rim = smoothstep(.55, .80, x) * smoothstep(1., .85, x) * n * .55; float a = vE.y * max(deep * .52, rim);
  
#ifdef LIT
  gl_FragColor = vec4(mix((uSkyC + uSunC * uSun.y * uSunK) * 1.12, uSkyC * .85, step(rim, deep)) * a, a);
#else
  gl_FragColor = vec4(OUT(mix(uNearSnow * 1.12, uNearSnow * vec3(.66, .73, .82), step(rim, deep))) * a, a);
#endif
}`;
const WHEELS = 4,
  STEPS = 80,
  GAP = 0.07; // samples per track, metres between them

export function makeEffects(W, U) {
  const overlay = new THREE.Scene();
  // ---- flakes
  const NF = 2600,
    fg = quadGeo();
  fg.setAttribute(
    'aB',
    new THREE.InstancedBufferAttribute(
      new Float32Array(NF * 4).map(() => Math.random()),
      4,
    ),
  );
  fg.instanceCount = NF;
  const fm = new THREE.ShaderMaterial({
    vertexShader: FLAKE_VS,
    fragmentShader: FLAKE_FS,
    uniforms: {
      ...U,
      uRel: { value: new V3() },
      uFlow: { value: new V3() },
      uBox: { value: new V3(26, 11, 30) },
      uShut: { value: 1 / 60 },
      uAsp: { value: 1 },
      uCount: { value: 300 },
    },
    ...blend,
  });
  const flakes = new THREE.Mesh(fg, fm);
  flakes.frustumCulled = false;
  flakes.renderOrder = 2;
  overlay.add(flakes);
  // ---- spray
  const NP = 900,
    sg = quadGeo(),
    attr = (n) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(NP * 4), 4);
      a.setUsage(THREE.DynamicDrawUsage);
      sg.setAttribute(n, a);
      return a;
    },
    aP = attr('aP'),
    aV = attr('aV'),
    aS = attr('aS');
  sg.instanceCount = 0;
  const sm = new THREE.ShaderMaterial({
    vertexShader: SPRAY_VS,
    fragmentShader: SPRAY_FS,
    uniforms: { ...U, uCamV: { value: new V3() }, uShut: { value: 1 / 90 }, uAsp: { value: 1 }, uCol: { value: new V3() } },
    ...blend,
  });
  const spray = new THREE.Mesh(sg, sm);
  spray.frustumCulled = false;
  spray.renderOrder = 1;
  overlay.add(spray);
  // ---- the gust
  const vm = new THREE.ShaderMaterial({
      vertexShader: VEIL_VS,
      fragmentShader: VEIL_FS,
      uniforms: { ...U, uK: { value: 0 }, uAsp: { value: 1 }, uCol: sm.uniforms.uCol },
      ...blend,
    }),
    gust = new THREE.Mesh(quadGeoPlain(), vm);
  gust.frustumCulled = false;
  gust.renderOrder = 3;
  gust.visible = false;
  overlay.add(gust);
  const P = Array.from({ length: NP }, () => ({ x: new V3(), v: new V3(), l: 0, m: 1, r: 0.1, g: 1, a: 0, k: 0, q: 0, h: 0 }));
  let next = 0;

  // n bits of snow from under the wheels; burst > 0: a tumble
  function emit(n, burst, G, S) {
    const th = S.path(G.s).th + G.phi,
      sn = Math.sin(th),
      cs = Math.cos(th),
      hard = Math.min(1, Math.abs(G.slip) * 2.2 + G.brake * 0.9 + G.deep * 0.7 + burst * 0.3);
    for (let i = 0; i < n * 2; i++) {
      const p = P[(next = (next + 1) % NP)],
        crumb = Math.random() < 0.34,
        front = Math.random() < 0.4 ? 0.36 : -0.38,
        wheel = Math.random() < 0.5 ? -0.1 : 0.1;
      S.at(G.s, G.d, 0.02, p.x);
      p.x.x += sn * front + cs * wheel;
      p.x.z += -cs * front + sn * wheel;
      const out = (Math.sign(wheel) * (0.5 + Math.random() * 1.1) - G.slip * 6.5) * (0.5 + hard) + (Math.random() - 0.5) * burst * 2.4,
        fwd = G.v * (0.3 + Math.random() * 0.42),
        up = (0.35 + Math.random() * (crumb ? 2.2 : 1.3)) * (0.5 + hard * 0.9);
      p.v.set(sn * fwd + cs * out, up, -cs * fwd + sn * out);
      p.k = crumb ? 1 : 0;
      p.q = Math.random();
      p.h = Math.random() - 0.3;
      p.m = p.l = crumb ? 0.3 + Math.random() * 0.35 : 0.45 + Math.random() * 0.75 + burst * 0.1;
      p.r = crumb ? 0.003 + Math.random() * Math.random() * 0.011 : 0.05 + Math.random() * 0.09;
      p.g = crumb ? 0 : 0.22 + hard * 0.55;
      p.a = crumb ? 0.95 : (0.13 + Math.random() * 0.2) * (0.45 + 0.75 * hard) * (burst ? 0.62 : 1);
    }
  }

  // n bits of snow torn up by the body itself. at: where it touches the ground, v: its speed over the ground (world), burst: how hard it struck, snow: how much lies there
  function scrape(n, at, v, burst, snow) {
    if (!at.length) return;
    const sp = Math.hypot(v.x, v.z);
    for (let i = 0; i < n; i++) {
      const p = P[(next = (next + 1) % NP)],
        q = at[Math.floor(Math.random() * at.length)],
        crumb = Math.random() < 0.6,
        a = Math.random() * 6.283,
        out = (0.3 + Math.random()) * (0.5 + sp * 0.07 + burst * 1.3),
        keep = 0.25 + Math.random() * 0.5;
      p.x.set(q.x + (Math.random() - 0.5) * 0.3, q.y + 0.03, q.z + (Math.random() - 0.5) * 0.3);
      p.v.set(v.x * keep + Math.cos(a) * out, (0.4 + Math.random() * (crumb ? 2 : 1.2)) * (0.45 + sp * 0.045 + burst * 0.8), v.z * keep + Math.sin(a) * out);
      p.k = crumb ? 1 : 0;
      p.q = Math.random();
      p.h = Math.random() - 0.3;
      p.m = p.l = crumb ? 0.3 + Math.random() * 0.45 : 0.5 + Math.random() * 0.8 + burst * 0.25;
      p.r = crumb ? 0.003 + Math.random() * Math.random() * 0.014 : 0.06 + Math.random() * 0.12;
      p.g = crumb ? 0 : 0.28 + burst * 0.3 + sp * 0.015;
      p.a = crumb ? 0.95 : (0.07 + Math.random() * 0.15) * (0.45 + 0.6 * snow);
    }
  }
  // k: 0 nothing, 1 all white; coming: it is on its way in, otherwise on its way out
  function veil(k, coming) {
    gust.visible = k > 0.004;
    vm.uniforms.uK.value = coming ? k : -k;
  }

  function update(dt, cam, camV, wind, count) {
    const asp = cam.aspect;
    fm.uniforms.uAsp.value = sm.uniforms.uAsp.value = vm.uniforms.uAsp.value = asp;
    fm.uniforms.uCount.value = Math.min(NF, count);
    if (dt > 0) fm.uniforms.uFlow.value.addScaledVector(wind, dt);
    fm.uniforms.uRel.value.copy(wind).sub(camV);
    sm.uniforms.uCamV.value.copy(camV);
    sm.uniforms.uCol.value.copy(U.uNearSnow.value).multiplyScalar(1.15);
    let n = 0;
    for (const p of P) {
      if (p.l <= 0) continue;
      p.l -= dt;
      if (p.l <= 0) continue;
      const t = 1 - p.l / p.m;
      if (p.k) {
        p.v.y -= 9.8 * dt;
        p.v.multiplyScalar(1 - 0.9 * dt);
      } else {
        const drag = Math.min(1, 3.4 * dt);
        p.v.x += (wind.x * 0.35 - p.v.x) * drag;
        p.v.z -= p.v.z * drag * 0.8;
        p.v.y += (0.1 - p.v.y) * drag * 0.7;
      }
      p.x.addScaledVector(p.v, dt);
      aP.array.set([p.x.x, p.x.y, p.x.z, p.r + p.g * Math.sqrt(t)], n * 4);
      aV.array.set([p.v.x, p.v.y, p.v.z, p.a * (p.k ? 1 - t * t : (1 - t) * (1 - t) * Math.min(1, t * 14))], n * 4);
      aS.array.set([p.k, p.q, p.h, 0], n * 4);
      n++;
    }
    sg.instanceCount = n;
    spray.visible = n > 0;
    aP.needsUpdate = aV.needsUpdate = aS.needsUpdate = true;
  }
  // ---- tracks
  const tg = new THREE.BufferGeometry(),
    tp = new THREE.BufferAttribute(new Float32Array(WHEELS * STEPS * 6), 3),
    te = new THREE.BufferAttribute(new Float32Array(WHEELS * STEPS * 4), 2),
    ti = [];
  tp.setUsage(THREE.DynamicDrawUsage);
  te.setUsage(THREE.DynamicDrawUsage);
  for (let w = 0; w < WHEELS; w++)
    for (let i = 0; i < STEPS - 1; i++) {
      const a = (w * STEPS + i) * 2;
      ti.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  tg.setAttribute('position', tp);
  tg.setAttribute('aE', te);
  tg.setIndex(ti);
  const tracks = new THREE.Mesh(tg, new THREE.ShaderMaterial({ vertexShader: TRACK_VS, fragmentShader: TRACK_FS, uniforms: U, ...blend }));
  tracks.frustumCulled = false;
  tracks.renderOrder = 4.3;
  const trail = Array.from({ length: WHEELS }, () => []);
  // at: ground contact of the wheels in the world, snow: how much of it there is under each wheel (0..1)
  function roll(at, snow) {
    let o = 0;
    at.forEach((p, w) => {
      const T = trail[w],
        l = T[1];
      if (!l || Math.hypot(p.x - l.x, p.z - l.z) > GAP) {
        if (l && Math.hypot(p.x - l.x, p.z - l.z) > 2.5) T.length = 0;
        T.unshift({ x: p.x, y: p.y, z: p.z, a: 0 });
        if (T.length > STEPS) T.pop();
      } // T[0] travels with the wheel
      T[0].x = p.x;
      T[0].y = p.y;
      T[0].z = p.z;
      T[0].a = snow[w];
      for (let i = 0; i < STEPS; i++, o++) {
        const q = T[Math.min(i, T.length - 1)],
          a = T[Math.min(i + 1, T.length - 1)],
          b = T[Math.max(0, Math.min(i, T.length - 1) - 1)];
        let dx = b.x - a.x,
          dz = b.z - a.z;
        const k = Math.hypot(dx, dz) || 1,
          h = 0.03;
        dx *= h / k;
        dz *= h / k;
        const v = i < T.length ? q.a * Math.min(1, (T.length - 1 - i) / 12) : 0;
        tp.array.set([q.x - dz, q.y + 0.012, q.z + dx, q.x + dz, q.y + 0.012, q.z - dx], o * 6);
        te.array.set([-1, v, 1, v], o * 4);
      }
    });
    tp.needsUpdate = te.needsUpdate = true;
  }
  return {
    overlay,
    tracks,
    roll,
    emit,
    scrape,
    veil,
    update,
    clear() {
      for (const p of P) p.l = 0;
      for (const t of trail) t.length = 0;
    },
  };
}
