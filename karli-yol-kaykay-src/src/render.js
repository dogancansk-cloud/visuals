// How a frame is made:
//   world  -> a smaller buffer, shifted by a fraction of a pixel each frame
//   gather -> those shifted frames are collected into one full-resolution picture (temporal upsampling), which also removes every jagged edge
//   skater -> drawn at full resolution on his own, 4x smoothed, only the part of the screen he covers
//   final  -> motion blur, skater on top, light grading, to the screen; snow flakes and spray last
import * as THREE from 'three';
import { IGN } from './glsl.js';

const VS = 'out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
const GATHER = /* glsl */ `
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tC, tH, tD; uniform mat4 uM; uniform vec2 uIn, uOut, uJ; uniform float uReset;
vec3 ycc(vec3 c) { return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0., -.5)), dot(c, vec3(-.25, .5, -.25))); }
vec3 rgb(vec3 c) { float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }
vec4 cubic(vec2 uv) { // Catmull-Rom in five reads
  vec2 p = uv * uOut, t1 = floor(p - .5) + .5, f = p - t1, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w12 = w1 + w2;
  vec2 a = (t1 - 1.) / uOut, b = (t1 + w2 / w12) / uOut, c = (t1 + 2.) / uOut;
  vec4 r = texture(tH, vec2(b.x, a.y)) * w12.x * w0.y + texture(tH, vec2(a.x, b.y)) * w0.x * w12.y + texture(tH, b) * w12.x * w12.y + texture(tH, vec2(c.x, b.y)) * w3.x * w12.y + texture(tH, vec2(b.x, c.y)) * w12.x * w3.y;
  return r / (w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y); }
void main() {
  vec2 P = vUv * uIn; ivec2 c0 = ivec2(floor(P + uJ)), hi = ivec2(uIn) - 1; float r = uIn.y / uOut.y, k = 1.9 / (r * r);
  vec3 sum = vec3(0.), m1 = vec3(0.), m2 = vec3(0.), lo = vec3(9.), up = vec3(-9.); float ws = 0., best = 0., z = 1.;
  for (int i = 0; i < 5; i++) { // the nearest drawn pixel and its four neighbours
    int x = i == 1 ? -1 : i == 2 ? 1 : 0, y = i == 3 ? -1 : i == 4 ? 1 : 0; ivec2 q = clamp(c0 + ivec2(x, y), ivec2(0), hi); vec3 c = ycc(texelFetch(tC, q, 0).rgb); vec2 d = vec2(c0 + ivec2(x, y)) + .5 - uJ - P; float w = exp(-dot(d, d) * k) + 1e-4;
    sum += c * w; ws += w; best = max(best, w); m1 += c; m2 += c * c; lo = min(lo, c); up = max(up, c); z = min(z, texelFetch(tD, q, 0).r); }
  vec3 cur = sum / ws; vec4 h = uM * vec4(vUv * 2. - 1., z * 2. - 1., 1.); vec2 pu = h.xy / h.w * .5 + .5; float vel = length((vUv - pu) * uOut);
  bool ok = uReset < .5 && h.w > 0. && all(greaterThan(pu, vec2(0.))) && all(lessThan(pu, vec2(1.)));
  if (!ok) { oC = vec4(max(rgb(cur), 0.), best); return; }
  vec4 H = cubic(pu); vec3 hy = ycc(max(H.rgb, 0.)); m1 /= 5.; vec3 sd = sqrt(max(m2 / 5. - m1 * m1, 0.)); float g = mix(1.9, 1.25, clamp(vel / 24., 0., 1.));
  vec3 a = max(m1 - sd * g - .002, lo - .004), b = min(m1 + sd * g + .002, up + .004), ce = (a + b) * .5, ex = (b - a) * .5 + 1e-5, v = hy - ce, u = abs(v / ex); float mu = max(u.x, max(u.y, u.z)); if (mu > 1.) hy = ce + v / mu;
  float cap = mix(18., 3.5, clamp(vel / 40., 0., 1.)), n = min(H.a / (1. + .25 * clamp(mu - 1., 0., 4.)) + best, cap);
  oC = vec4(max(rgb(mix(hy, cur, clamp(best / n, 0., 1.))), 0.), n);
}`;
const FINAL = /* glsl */ `
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tT, tD, tS; uniform mat4 uM; uniform vec2 uOut, uSkFit; uniform vec4 uBox; uniform float uShut, uFr, uSharp;
${IGN}
float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main() {
  float z = texture(tD, vUv).r; vec4 q = uM * vec4(vec3(vUv, z) * 2. - 1., 1.); vec2 v = q.w > 0. ? (vUv - (q.xy / q.w * .5 + .5)) * uShut : vec2(0.); float l = length(v * uOut); float cap = uOut.y * .085; if (l > cap) { v *= cap / l; l = cap; }
  vec3 c; int n = int(clamp(l * .40, 0., 16.));
  if (n < 2) { // still enough to be sharp: restore the crispness the collecting took away
    vec2 e = 1. / uOut; c = texture(tT, vUv).rgb; vec3 a = texture(tT, vUv + vec2(e.x, 0.)).rgb, b = texture(tT, vUv - vec2(e.x, 0.)).rgb, d = texture(tT, vUv + vec2(0., e.y)).rgb, f = texture(tT, vUv - vec2(0., e.y)).rgb;
    vec3 mn = min(c, min(min(a, b), min(d, f))), mx = max(c, max(max(a, b), max(d, f))); c = clamp(c + (c * 4. - a - b - d - f) * uSharp * (1. - l * .25 * step(1., l)), mn, mx); }
  else { float j = ign(gl_FragCoord.xy + uFr * 5.588) - .5; c = vec3(0.); for (int i = 0; i < n; i++) c += texture(tT, vUv + v * ((float(i) + .5 + j) / float(n) - .5)).rgb; c /= float(n); }
  vec2 s = gl_FragCoord.xy - uBox.xy; if (s.x > 0. && s.y > 0. && s.x < uBox.z && s.y < uBox.w) { vec4 k = texture(tS, s * uSkFit); c = c * (1. - k.a) + k.rgb; }
  vec2 w = vUv - .5; c *= 1. - dot(w, w) * .20; float L = dot(c, vec3(.3, .59, .11)); c = mix(vec3(L), c, 1.07); c = mix(c, c * c * (3. - 2. * c), .16);
  c += (h1(gl_FragCoord.xy + fract(uFr * .137) * 91.) - .5) * .014; oC = vec4(c, 1.);
}`;

export function makePipeline(gl) {
  const tri = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)),
    quad = new THREE.Mesh(tri),
    qs = new THREE.Scene(),
    qc = new THREE.Camera();
  quad.frustumCulled = false;
  qs.add(quad);
  const V2 = () => new THREE.Vector2(),
    mat = (fs, u) =>
      new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false });
  const gM = mat(GATHER, {
    tC: { value: null },
    tH: { value: null },
    tD: { value: null },
    uM: { value: new THREE.Matrix4() },
    uIn: { value: V2() },
    uOut: { value: V2() },
    uJ: { value: V2() },
    uReset: { value: 1 },
  });
  const fM = mat(FINAL, {
    tT: { value: null },
    tD: { value: null },
    tS: { value: null },
    uM: { value: new THREE.Matrix4() },
    uOut: { value: V2() },
    uSkFit: { value: V2() },
    uBox: { value: new THREE.Vector4() },
    uShut: { value: 0.5 },
    uFr: { value: 0 },
    uSharp: { value: 0.22 },
  });
  const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, type: THREE.HalfFloatType, generateMipmaps: false };
  let W = 1,
    H = 1,
    r = 1,
    world,
    hist = [],
    sk,
    fr = 0,
    reset = true;
  const VP = new THREE.Matrix4(),
    iVP = new THREE.Matrix4(),
    prev = new THREE.Matrix4(),
    p4 = new THREE.Vector4(),
    size = V2();
  const halton = (i, b) => {
    let f = 1,
      x = 0;
    while (i > 0) {
      f /= b;
      x += f * (i % b);
      i = Math.floor(i / b);
    }
    return x;
  };
  const pass = (m, rt) => {
    quad.material = m;
    gl.setRenderTarget(rt);
    gl.render(qs, qc);
  };
  const P = {
    get scale() {
      return r;
    },
    get width() {
      return W;
    },
    get height() {
      return H;
    },
    get inner() {
      return [world.width, world.height];
    },
    final: fM,
    gather: gM,
    resize(w, h, s) {
      W = w;
      H = h;
      for (const t of hist) t.dispose();
      sk?.dispose();
      hist = [0, 1].map(() => new THREE.WebGLRenderTarget(W, H, { ...o, depthBuffer: false }));
      sk = new THREE.WebGLRenderTarget(Math.min(W, Math.ceil(H * 0.64)), Math.ceil(H * 0.6), { ...o, type: THREE.UnsignedByteType, samples: 4 });
      reset = true;
      P.setScale(s ?? r);
    },
    setScale(s) {
      r = s;
      world?.dispose();
      const w = Math.max(16, Math.round(W * r)),
        h = Math.max(16, Math.round(H * r));
      world = new THREE.WebGLRenderTarget(w, h, o);
      world.depthTexture = new THREE.DepthTexture(w, h, THREE.FloatType);
    },
    cut() {
      reset = true;
    },
    // balls: where the skater is (x, y, z, radius); shutter: seconds the "film" is exposed
    render({ cam, dt, shutter, worldScene, skaterScene, overlay, balls }) {
      cam.updateMatrixWorld();
      VP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      iVP.copy(VP).invert();
      if (reset) prev.copy(VP);
      fr++;
      const iw = world.width,
        ih = world.height,
        n = Math.max(8, Math.min(32, Math.round(8 / (r * r)))),
        i = (fr % n) + 1,
        jx = halton(i, 2) - 0.5,
        jy = halton(i, 3) - 0.5,
        pm = cam.projectionMatrix.elements,
        e8 = pm[8],
        e9 = pm[9];
      pm[8] = e8 - (2 * jx) / iw;
      pm[9] = e9 - (2 * jy) / ih;
      gl.setRenderTarget(world);
      gl.clear();
      gl.render(worldScene, cam);
      pm[8] = e8;
      pm[9] = e9;
      const g = gM.uniforms,
        f = fM.uniforms,
        a = hist[fr & 1],
        b = hist[1 - (fr & 1)];
      g.tC.value = world.texture;
      g.tD.value = world.depthTexture;
      g.tH.value = b.texture;
      g.uM.value.multiplyMatrices(prev, iVP);
      g.uIn.value.set(iw, ih);
      g.uOut.value.set(W, H);
      g.uJ.value.set(jx, jy);
      g.uReset.value = reset ? 1 : 0;
      pass(gM, a);
      // the skater: only the rectangle he covers
      let x0 = 9,
        y0 = 9,
        x1 = -9,
        y1 = -9;
      for (const b of balls) {
        p4.set(b.x, b.y, b.z, 1).applyMatrix4(VP);
        const w = Math.max(p4.w, 0.2),
          rx = (b.w * pm[0]) / w,
          ry = (b.w * pm[5]) / w;
        x0 = Math.min(x0, p4.x / w - rx);
        x1 = Math.max(x1, p4.x / w + rx);
        y0 = Math.min(y0, p4.y / w - ry);
        y1 = Math.max(y1, p4.y / w + ry);
      }
      const X = Math.max(0, Math.floor((x0 * 0.5 + 0.5) * W) - 8),
        Y = Math.max(0, Math.floor((y0 * 0.5 + 0.5) * H) - 8),
        w = Math.min(W, Math.ceil((x1 * 0.5 + 0.5) * W) + 8) - X,
        h = Math.min(H, Math.ceil((y1 * 0.5 + 0.5) * H) + 8) - Y;
      if (w > 0 && h > 0) {
        // larger than his buffer (only when he tumbles): drawn a little coarser instead of cut off
        const q = Math.min(1, sk.width / w, sk.height / h),
          vw = Math.min(sk.width, Math.ceil(w * q)),
          vh = Math.min(sk.height, Math.ceil(h * q));
        cam.setViewOffset(W * q, H * q, X * q, H * q - Y * q - vh, vw, vh);
        sk.viewport.set(0, 0, vw, vh);
        sk.scissor.set(0, 0, vw, vh);
        sk.scissorTest = true;
        gl.setRenderTarget(sk);
        gl.setClearColor(0, 0);
        gl.clear();
        gl.render(skaterScene, cam);
        cam.clearViewOffset();
        f.uBox.value.set(X, Y, w, h);
        f.uSkFit.value.set(q / sk.width, q / sk.height);
      } else f.uBox.value.set(0, 0, 0, 0);
      f.tT.value = a.texture;
      f.tD.value = world.depthTexture;
      f.tS.value = sk.texture;
      f.uM.value.copy(g.uM.value);
      f.uOut.value.set(W, H);
      f.uShut.value = dt > 0 && !reset ? Math.min(1, shutter / dt) : 0;
      f.uFr.value = fr % 1024;
      pass(fM, null);
      if (overlay) gl.render(overlay, cam);
      prev.copy(VP);
      reset = false;
    },
  };
  return P;
}
