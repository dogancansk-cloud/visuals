// How a frame is made:
//   world  -> a smaller buffer, shifted by a fraction of a pixel each frame
//   snow   -> the blowing snow over the ground, worked out for every second pixel each way, then laid over the world
//   gather -> those shifted frames are collected into one full-resolution picture (temporal upsampling), which also removes every jagged edge
//   skater -> drawn at full resolution on his own, 4x smoothed, only the part of the screen he covers; other riders the same way, each in his own corner of one picture
//   final  -> motion blur, riders on top, light grading, to the screen; snow flakes and spray last
import * as THREE from 'three';
import { IGN, CODE, COMMON, WISP } from './glsl.js';
import { M } from './maps.js';
import { COST, PHONE } from './device.js';

const RIDERS = 3; // other people on the road at once, at most
const VS = 'out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
const GATHER =
  /* glsl */ `
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tC, tH, tD; uniform mat4 uM; uniform vec2 uIn, uOut, uJ; uniform float uReset;` +
  CODE +
  /* glsl */ `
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
    int x = i == 1 ? -1 : i == 2 ? 1 : 0, y = i == 3 ? -1 : i == 4 ? 1 : 0; ivec2 q = clamp(c0 + ivec2(x, y), ivec2(0), hi); vec3 c = ycc(enc(texelFetch(tC, q, 0).rgb)); vec2 d = vec2(c0 + ivec2(x, y)) + .5 - uJ - P; float w = exp(-dot(d, d) * k) + 1e-4;
    sum += c * w; ws += w; best = max(best, w); m1 += c; m2 += c * c; lo = min(lo, c); up = max(up, c); z = min(z, texelFetch(tD, q, 0).r); }
  vec3 cur = sum / ws; vec4 h = uM * vec4(vUv * 2. - 1., z * 2. - 1., 1.); vec2 pu = h.xy / h.w * .5 + .5; float vel = length((vUv - pu) * uOut);
  bool ok = uReset < .5 && h.w > 0. && all(greaterThan(pu, vec2(0.))) && all(lessThan(pu, vec2(1.)));
  if (!ok) { oC = vec4(max(rgb(cur), 0.), best); return; }
  vec4 H = cubic(pu); vec3 hy = ycc(max(H.rgb, 0.)); m1 /= 5.; vec3 sd = sqrt(max(m2 / 5. - m1 * m1, 0.)); float g = mix(1.9, 1.25, clamp(vel / 24., 0., 1.));
  vec3 a = max(m1 - sd * g - .002, lo - .004), b = min(m1 + sd * g + .002, up + .004), ce = (a + b) * .5, ex = (b - a) * .5 + 1e-5, v = hy - ce, u = abs(v / ex); float mu = max(u.x, max(u.y, u.z)); if (mu > 1.) hy = ce + v / mu;
  float cap = mix(18., 3.5, clamp(vel / 40., 0., 1.)), n = min(H.a / (1. + .25 * clamp(mu - 1., 0., 4.)) + best, cap);
  oC = vec4(max(rgb(mix(hy, cur, clamp(best / n, 0., 1.))), 0.), n);
}`;
// Blowing snow as a layer of lit air that hugs the ground: how much light it adds along the line of sight, and how much it lets through
const SNOW =
  COMMON +
  IGN +
  WISP +
  /* glsl */ `
in vec2 vUv; out vec4 oC; uniform sampler2D tC, tD; uniform mat4 uIVP; uniform float uFr;
void main() {
  float z = textureLod(tD, vUv, 0.).r, a = textureLod(tC, vUv, 0.).a; vec4 q = uIVP * vec4(vec3(vUv, z) * 2. - 1., 1.); vec3 v = q.xyz / q.w - uCam; float D = length(v); v /= D; if (z >= 1.) D = 4000.;
  float hc = max(dot(uPlane.xyz, uCam) + uPlane.w, .05), he = (dot(uPlane.xyz, uCam + v * D) + uPlane.w) * (1. - a * smoothstep(420., 110., D)); // near ground follows the road's plane exactly; far land is wherever it is. Heights above the ground: of the camera, and where the ray ends (0 on the ground itself)
  hc += max(-he, 0.); he = max(he, 0.); // land that lies below the road (the lake plain) has its own layer hugging it: seen from higher above, through less of it
  float H = uFog.y, top = H * 9., t0 = 0., t1 = 1.; if (he > hc) t1 = min(1., (top - hc) / (he - hc)); else if (hc > top) t0 = min(1., (hc - top) / max(hc - he, 1e-4));
  float tau = 0.;
  if (t1 > t0) {
    float ha = mix(hc, he, t0), hb = mix(hc, he, t1), L = D * (t1 - t0), j = ign(gl_FragCoord.xy + uFr * 5.588), wa = exp(-ha / H), wb = exp(-hb / H), sum = 0.; bool slope = abs(hb - ha) > .02;
    const int N = ${COST.fog};
    for (int i = 0; i < N; i++) { // more steps where the snow is densest
      float u = (float(i) + j) / float(N), h = slope ? -H * log(max(mix(wa, wb, u), 1e-5)) : ha, t = slope ? mix(t0, t1, (h - ha) / (hb - ha)) : mix(t0, t1, u);
      sum += streamers((uCam + v * (D * t)).xz, h, D * t); }
    float dense = sum / float(N) * (slope ? H * L / abs(hb - ha) * abs(wb - wa) : wa * L); tau = uFog.x * (dense + uFog.z * L * slab(ha, hb, H * 6.));
#ifdef LIT
    tau *= exp(-max(D * t1 - 40., 0.) / 90.); // on clear days the far plains lie still, and in the shade of the mountains: the films show no veil over them
#endif
  }
  float T = exp(-tau); oC = vec4(snowLight(v) * (1. - T), T);
}`;
// back to every pixel: of the four values round it, those count that belong to something equally far away
const LAY = /* glsl */ `
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tC, tD, tF; uniform vec2 uLens;
float far(vec2 p) { return uLens.y / (textureLod(tD, p, 0.).r * 2. - 1. + uLens.x); }
void main() {
  vec2 n = vec2(textureSize(tF, 0)), p = vUv * n - .5, f = fract(p); ivec2 i = ivec2(floor(p)), hi = ivec2(n) - 1; vec4 c = textureLod(tC, vUv, 0.), s = vec4(0.); float z = far(vUv), w = 0.;
  for (int k = 0; k < 4; k++) { ivec2 o = ivec2(k & 1, k >> 1), t = clamp(i + o, ivec2(0), hi); float e = far((vec2(t) + .5) / n), g = (o.x == 1 ? f.x : 1. - f.x) * (o.y == 1 ? f.y : 1. - f.y) / (.04 + abs(e - z) / min(abs(e), abs(z))) + 1e-5; s += texelFetch(tF, t, 0) * g; w += g; }
  s /= w; oC = vec4(c.rgb * s.a + s.rgb, c.a);
}`;
const DOWN = /* glsl */ `
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tT; uniform vec2 uPx; uniform float uFirst;
${'' /* first step also turns the stored frame back into light and tames single glowing pixels */}
vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
vec3 tap(vec2 o) { vec3 c = texture(tT, vUv + o * uPx).rgb; if (uFirst > .5) { c = min(dec(c), vec3(40.)); c /= 1. + max(c.r, max(c.g, c.b)) * .04; } return c; }
void main() { oC = vec4((tap(vec2(-1., -1.)) + tap(vec2(1., -1.)) + tap(vec2(-1., 1.)) + tap(vec2(1., 1.))) * .25, 1.); } // 4 x 4 pixels into one`;
const HALO = /* glsl */ `
  vec3 bl = vec3(0.); vec2 gp = 1. / vec2(textureSize(tBl, 0)), gr = vec2(cos(ga), sin(ga));
  for (int i = 0; i < 5; i++) { float lv = float(i) + .6, r = exp2(lv) * .55; vec2 o = gr * r * gp;
    bl += (textureLod(tBl, vUv + o, lv).rgb + textureLod(tBl, vUv - o, lv).rgb + textureLod(tBl, vUv + vec2(-o.y, o.x), lv).rgb + textureLod(tBl, vUv - vec2(-o.y, o.x), lv).rgb) * (.035 + .0075 * float(i)); }`;
// phones: the same sum, made once on the quarter-size picture instead of for every pixel of the screen
const SOFT = 'precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tBl; void main() { float ga = .6;' + HALO + ' oC = vec4(bl, 1.); }';
const FINAL =
  /* glsl */ `
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tT, tD, tS, tS2, tBl; uniform mat4 uM; uniform vec2 uOut, uSkFit, uSkFit2; uniform vec4 uBox, uBox2, uTone, uGhost; uniform vec3 uGrade; uniform float uShut, uFr, uSharp;
uniform sampler2D tO; uniform vec4 uBoxO[${RIDERS}], uFitO[${RIDERS}]; uniform vec2 uO[${RIDERS}], uLens; uniform ivec2 uNO;   // the other riders: how solid and how far away; how many of them stand behind the skater, and how many there are
${IGN}` +
  CODE +
  /* glsl */ `
void rider(int i, inout vec3 c, vec3 bl, float far) { // shown wherever nothing stands nearer than he does
  vec2 s = gl_FragCoord.xy - uBoxO[i].xy; if (s.x <= 0. || s.y <= 0. || s.x >= uBoxO[i].z || s.y >= uBoxO[i].w) return;
  vec4 k = texture(tO, s * uFitO[i].xy + uFitO[i].zw) * (uO[i].x * smoothstep(-1.5, -.7, far - uO[i].y)); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * mix(.3, 1., min(uO[i].y / 60., 1.)) * k.a); }
float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main() {
  float z = texture(tD, vUv).r; vec4 q = uM * vec4(vec3(vUv, z) * 2. - 1., 1.); vec2 v = q.w > 0. ? (vUv - (q.xy / q.w * .5 + .5)) * uShut : vec2(0.); float l = length(v * uOut); float cap = uOut.y * .085; if (l > cap) { v *= cap / l; l = cap; }
  vec3 c; int n = int(clamp(l * .40, 0., 16.));
  if (n < 2) { // still enough to be sharp: restore the crispness the collecting took away
    vec2 e = 1. / uOut; c = texture(tT, vUv).rgb; vec3 a = texture(tT, vUv + vec2(e.x, 0.)).rgb, b = texture(tT, vUv - vec2(e.x, 0.)).rgb, d = texture(tT, vUv + vec2(0., e.y)).rgb, f = texture(tT, vUv - vec2(0., e.y)).rgb;
    vec3 mn = min(c, min(min(a, b), min(d, f))), mx = max(c, max(max(a, b), max(d, f))); c = clamp(c + (c * 4. - a - b - d - f) * uSharp * (1. - l * .25 * step(1., l)), mn, mx); }
  else { float j = ign(gl_FragCoord.xy + uFr * 5.588) - .5; c = vec3(0.); for (int i = 0; i < n; i++) c += texture(tT, vUv + v * ((float(i) + .5 + j) / float(n) - .5)).rgb; c /= float(n); }
  c = dec(c);
  // the glow of everything bright: the quarter-size picture and its ever smaller copies, each read a little spread out so no squares show
${PHONE ? '  vec3 bl = texture(tBl, vUv).rgb;' : '  float ga = ign(gl_FragCoord.xy + uFr * 3.31) * 1.5708;' + HALO}
  c = mix(c, bl, uTone.z); float far = uLens.y / (z * 2. - 1. + uLens.x);
  for (int i = 0; i < uNO.x; i++) rider(i, c, bl, far);
  // the skater stands in front of most of that glow; after a fall his board is a picture of its own, in front of him or behind
  vec2 s = gl_FragCoord.xy - uBox.xy; if (s.x > 0. && s.y > 0. && s.x < uBox.z && s.y < uBox.w) { vec4 k = texture(tS, s * uSkFit); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  s = gl_FragCoord.xy - uBox2.xy; if (s.x > 0. && s.y > 0. && s.x < uBox2.z && s.y < uBox2.w) { vec4 k = texture(tS2, s * uSkFit2); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  for (int i = uNO.x; i < uNO.y; i++) rider(i, c, bl, far);

  if (uGhost.z > 0.) { vec2 g = (vUv - uGhost.xy) * vec2(uOut.x / uOut.y, 1.); float r = length(g); c += vec3(.10, .95, .50) * uGhost.z * (smoothstep(.0105, .0085, r) * .55 + .45 * exp(-r * r * 9000.)); } // the lens's own reflection of the sun
${M.ootf ? `  c *= pow(max(dot(c, vec3(.27, .67, .06)), 1e-4) / .45, ${M.ootf.toFixed(2)}); // the film's own system gamma: what makes the phone's picture look crisp\n` : ''}  c *= uTone.x; vec3 over = max(c - uTone.y, 0.) / (1. - uTone.y); c = min(c, vec3(uTone.y)) + (1. - uTone.y) * (1. - exp(-over));   // exposure, and a soft shoulder instead of clipping
  c = pow(c, vec3(1. / 2.2));
  vec2 w = vUv - .5; c *= 1. - dot(w, w) * uGrade.z; float L = dot(c, vec3(.3, .59, .11)); c = mix(vec3(L), c, uGrade.x); c = mix(c, c * c * (3. - 2. * c), uGrade.y);
  c += (h1(gl_FragCoord.xy + fract(uFr * .137) * 91.) - .5) * .014; oC = vec4(c, 1.);
}`;

export function makePipeline(gl, U) {
  const tri = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)),
    quad = new THREE.Mesh(tri),
    qs = new THREE.Scene(),
    qc = new THREE.Camera();
  quad.frustumCulled = false;
  qs.add(quad);
  const V2 = () => new THREE.Vector2(),
    val = (value) => ({ value }),
    mat = (fs, u) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false });
  const gM = mat(GATHER, { tC: val(null), tH: val(null), tD: val(null), uM: val(new THREE.Matrix4()), uIn: val(V2()), uOut: val(V2()), uJ: val(V2()), uReset: val(1) });
  const fM = mat(FINAL, {
    tT: val(null),
    tD: val(null),
    tS: val(null),
    tS2: val(null),
    tBl: val(null),
    uM: val(new THREE.Matrix4()),
    uOut: val(V2()),
    uSkFit: val(V2()),
    uSkFit2: val(V2()),
    uBox: val(new THREE.Vector4()),
    uBox2: val(new THREE.Vector4()),
    uTone: val(new THREE.Vector4(M.exposure, M.knee, M.bloom, 0)),
    uGhost: val(new THREE.Vector4()),
    uGrade: val(new THREE.Vector3(...M.grade)),
    uShut: val(0.5),
    uFr: val(0),
    uSharp: val(0.22),
    tO: val(null),
    uBoxO: val(Array.from({ length: RIDERS }, () => new THREE.Vector4())),
    uFitO: val(Array.from({ length: RIDERS }, () => new THREE.Vector4())),
    uO: val(Array.from({ length: RIDERS }, V2)),
    uLens: val(V2()),
    uNO: val(V2()),
  });
  const air = { tC: val(null), tD: val(null), uIVP: val(new THREE.Matrix4()), uFr: val(0) },
    snowM = mat(SNOW, { ...U, ...air }),
    layM = mat(LAY, { tC: air.tC, tD: air.tD, tF: val(null), uLens: val(V2()) });
  const sM = PHONE ? mat(SOFT, { tBl: val(null) }) : null;
  const dM = mat(DOWN, { tT: val(null), uPx: val(V2()), uFirst: val(1) });
  const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, type: THREE.HalfFloatType, generateMipmaps: false };
  let W = 1,
    H = 1,
    r = 1,
    world,
    snow,
    fog,
    hist = [],
    glow = null,
    soft = null,
    sk = [],
    crowd = null, // the other riders, side by side
    seats = 0,
    seat = 0, // width of one of them
    fr = 0,
    reset = true;
  const VP = new THREE.Matrix4(),
    iVP = new THREE.Matrix4(),
    prev = new THREE.Matrix4(),
    p4 = new THREE.Vector4();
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
    if (rt) gl.clear(true, false, false); // every pixel is written anyway: saying so spares the card from fetching the old picture first
    gl.render(qs, qc);
  };
  // the rectangle a few balls cover on the picture (pixels), and how far away they are
  function frame(balls, cam, pm) {
    let x0 = 9,
      y0 = 9,
      x1 = -9,
      y1 = -9,
      far = 0;
    for (const b of balls) {
      p4.set(b.x, b.y, b.z, 1).applyMatrix4(VP);
      far += p4.w / balls.length;
      if (p4.w < 0.15) continue; // behind the camera
      const w = p4.w,
        rx = (b.w * pm[0]) / w,
        ry = (b.w * pm[5]) / w;
      x0 = Math.min(x0, p4.x / w - rx);
      x1 = Math.max(x1, p4.x / w + rx);
      y0 = Math.min(y0, p4.y / w - ry);
      y1 = Math.max(y1, p4.y / w + ry);
    }
    return {
      x0: Math.max(0, Math.floor((x0 * 0.5 + 0.5) * W) - 8),
      y0: Math.max(0, Math.floor((y0 * 0.5 + 0.5) * H) - 8),
      x1: Math.min(W, Math.ceil((x1 * 0.5 + 0.5) * W) + 8),
      y1: Math.min(H, Math.ceil((y1 * 0.5 + 0.5) * H) + 8),
      w: far,
    };
  }
  // left, room: the part of the buffer that is his
  function draw(scene, cam, { x0, y0, x1, y1 }, rt, box, fit, left = 0, room = rt.width) {
    const w = x1 - x0,
      h = y1 - y0;
    if (w <= 0 || h <= 0) return box.set(0, 0, 0, 0);
    // larger than the buffer (only close to the camera): drawn a little coarser instead of cut off
    const q = Math.min(1, room / w, rt.height / h),
      vw = Math.min(room, Math.ceil(w * q)),
      vh = Math.min(rt.height, Math.ceil(h * q));
    cam.setViewOffset(W * q, H * q, x0 * q, H * q - y0 * q - vh, vw, vh);
    rt.viewport.set(left, 0, vw, vh);
    rt.scissor.set(left, 0, vw, vh);
    rt.scissorTest = true;
    gl.setRenderTarget(rt);
    gl.setClearColor(0, 0);
    gl.clear();
    gl.render(scene, cam);
    cam.clearViewOffset();
    box.set(x0, y0, w, h);
    fit.set(q / rt.width, q / rt.height, left / rt.width, 0);
  }
  function seatsFor(n) {
    seats = n;
    crowd?.dispose();
    seat = Math.min(W, Math.ceil(H * 0.46));
    crowd = n ? new THREE.WebGLRenderTarget(seat * n, Math.ceil(H * 0.46), { ...o, samples: 4 }) : null;
  }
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
    snow: snowM,
    off: { fog: false, glow: false }, // for measuring what each step costs
    resize(w, h, s) {
      W = w;
      H = h;
      for (const t of hist) t.dispose();
      glow?.dispose();
      soft?.dispose();
      for (const t of sk) t.dispose();
      hist = [0, 1].map(() => new THREE.WebGLRenderTarget(W, H, { ...o, depthBuffer: false }));
      // the glow: a quarter-size copy whose smaller and smaller versions the card makes itself
      glow = new THREE.WebGLRenderTarget(Math.ceil(W / 4), Math.ceil(H / 4), {
        ...o,
        depthBuffer: false,
        generateMipmaps: true,
        minFilter: THREE.LinearMipmapLinearFilter,
      });
      soft = sM ? new THREE.WebGLRenderTarget(glow.width, glow.height, { ...o, depthBuffer: false }) : null;
      // the skater, and his board when it has left him
      sk = [
        [0.64, 0.7],
        [0.3, 0.2],
      ].map(([a, b]) => new THREE.WebGLRenderTarget(Math.min(W, Math.ceil(H * a)), Math.ceil(H * b), { ...o, samples: 4 }));
      seatsFor(seats);
      reset = true;
      P.setScale(s ?? r);
    },
    // room for so many other riders (none: no memory either)
    riders(n) {
      if (n !== seats) seatsFor(Math.min(n, RIDERS));
    },
    setScale(s) {
      r = s;
      world?.dispose();
      fog?.dispose();
      snow?.dispose();
      const w = Math.max(16, Math.round(W * r)),
        h = Math.max(16, Math.round(H * r));
      world = new THREE.WebGLRenderTarget(w, h, o);
      world.depthTexture = new THREE.DepthTexture(w, h, THREE.FloatType);
      fog = new THREE.WebGLRenderTarget(w, h, { ...o, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
      snow = new THREE.WebGLRenderTarget(Math.ceil(w / 2), Math.ceil(h / 2), { ...o, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
    },
    cut() {
      reset = true;
    },
    // k: how much wider the "film" is opened than the map's own setting (in a tunnel)
    expose(k) {
      fM.uniforms.uTone.value.x = M.exposure * k;
    },
    // others: [{ scene, balls, alpha }] the other riders, drawn with the haze already on them
    // skater: { scene, mesh, parts: [{ balls (x, y, z, radius: where it is), from, count (its triangles) }], loose: the board may have left him }; shutter: seconds the "film" is exposed; sunAt: where the sun stands on the screen (0..1), or null;
    // rehearse: draw body and board apart although they are together, so that the card has done it once before the first fall
    render({ cam, dt, shutter, worldScene, skater, others = [], overlay, sunAt, rehearse }) {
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
      gl.setClearColor(0, 0);
      gl.clear();
      gl.render(worldScene, cam);
      const foggy = !P.off.fog && U.uFog.value.x > 0.002;
      if (foggy) {
        air.uIVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); // with this frame's shift
        air.tC.value = world.texture;
        air.tD.value = world.depthTexture;
        air.uFr.value = fr % 1024;
        U.uPix.value = 2 / pm[5] / snow.height;
        pass(snowM, snow);
        layM.uniforms.tF.value = snow.texture;
        layM.uniforms.uLens.value.set(pm[10], pm[14]);
        pass(layM, fog);
      }
      pm[8] = e8;
      pm[9] = e9;
      const g = gM.uniforms,
        f = fM.uniforms,
        a = hist[fr & 1],
        b = hist[1 - (fr & 1)];
      g.tC.value = (foggy ? fog : world).texture;
      g.tD.value = world.depthTexture;
      g.tH.value = b.texture;
      g.uM.value.multiplyMatrices(prev, iVP);
      g.uIn.value.set(iw, ih);
      g.uOut.value.set(W, H);
      g.uJ.value.set(jx, jy);
      g.uReset.value = reset ? 1 : 0;
      pass(gM, a);
      if (!P.off.glow) {
        dM.uniforms.tT.value = a.texture;
        dM.uniforms.uPx.value.set(1 / W, 1 / H);
        pass(dM, glow);
        if (sM) {
          sM.uniforms.tBl.value = glow.texture;
          pass(sM, soft);
        }
      }
      // the skater: only the rectangle he covers. When the board has gone its own way, body and board get a rectangle each: only then, for so nobody asks which part of the one hides the other
      const [b0, b1] = skater.parts.map((q) => frame(q.balls, cam, pm)),
        both = { x0: Math.min(b0.x0, b1.x0), y0: Math.min(b0.y0, b1.y0), x1: Math.max(b0.x1, b1.x1), y1: Math.max(b0.y1, b1.y1) },
        apart = rehearse || (skater.loose && Math.min(sk[0].width / (both.x1 - both.x0), sk[0].height / (both.y1 - both.y0)) < 0.85),
        geo = skater.mesh.geometry;
      f.uBox2.value.set(0, 0, 0, 0);
      f.tS.value = f.tS2.value = sk[0].texture;
      if (!apart) draw(skater.scene, cam, both, sk[0], f.uBox.value, f.uSkFit.value);
      else {
        const nearer = b1.w < b0.w; // the board is in front of him
        skater.parts.forEach((q, i) => {
          const last = nearer === (i === 1);
          geo.setDrawRange(q.from, q.count);
          draw(skater.scene, cam, i ? b1 : b0, sk[i], (last ? f.uBox2 : f.uBox).value, (last ? f.uSkFit2 : f.uSkFit).value);
          (last ? f.tS2 : f.tS).value = sk[i].texture;
        });
        geo.setDrawRange(0, Infinity);
      }
      const seen = crowd
        ? others
            .filter((q) => q.alpha > 0.01)
            .slice(0, seats)
            .map((q) => ({ q, b: frame(q.balls, cam, pm) }))
            .filter(({ b }) => b.w > 0.5 && b.x1 > b.x0 && b.y1 > b.y0)
            .sort((x, y) => y.b.w - x.b.w)
        : [];
      seen.forEach(({ q, b }, i) => {
        draw(q.scene, cam, b, crowd, f.uBoxO.value[i], f.uFitO.value[i], i * seat, seat);
        f.uO.value[i].set(q.alpha, b.w);
      });
      f.uNO.value.set(seen.filter(({ b }) => b.w >= b0.w).length, seen.length);
      f.uLens.value.set(pm[10], pm[14]);
      f.tO.value = crowd?.texture || sk[0].texture;
      f.tT.value = a.texture;
      f.tD.value = world.depthTexture;
      f.tBl.value = (soft || glow).texture;
      f.uM.value.copy(g.uM.value);
      f.uOut.value.set(W, H);
      f.uShut.value = dt > 0 && !reset ? Math.min(1, shutter / dt) : 0;
      f.uFr.value = fr % 1024;
      // the lens throws a small green image of the sun to the opposite side of the picture
      if (sunAt) f.uGhost.value.set(1 - sunAt.x, 1 - sunAt.y, sunAt.z, 0);
      else f.uGhost.value.z = 0;
      pass(fM, null);
      if (overlay) gl.render(overlay, cam);
      prev.copy(VP);
      reset = false;
    },
  };
  return P;
}
