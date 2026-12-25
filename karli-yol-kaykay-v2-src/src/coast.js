// The Westfjords map (?h=h3): a road under a hill of winter grass, beside the sea. Here the film itself is the picture of the land: every spot was taken
// from the frame that saw it best (road: yolNN, land beside it: yanNN, far shore: uzak), already lit by that day's sun. The shaders only add what a picture
// from above cannot hold: grain close by, the skater's shadow, water that mirrors the sky.
import * as THREE from 'three';
import { COMMON, DRIFT, SKY } from './glsl.js';

// ---- the filmed land. Brightness (one channel, sharp) and colour (coarse) lie in pictures of their own; both square-root coded, 1.7 at the most
export const FILM = /* glsl */ `
uniform sampler2DArray tSide, tSideC; uniform vec4 uSG, uSCG; // of each: rows a metre, metres a layer, rows of overlap, rows
uniform vec4 uSide;                                           // columns left of the road, columns in all, first distance
uniform vec2 uSideR;                                          // furthest distance left, right
uniform vec4 uLast;                                           // the last layer of the road's pictures (brightness, colour) and of the land's
const vec3 LW = vec3(.27, .67, .06);
vec2 rowOf(float s, vec4 g, float last) { float lay = clamp(floor(s / g.y), 0., last); return vec2(((s - lay * g.y) * g.x + g.z) / g.w, lay); }
vec3 lit(float l, vec3 c) { c *= c; return c * (min(l * l / max(dot(c, LW), 1e-3), 6.) * 1.7); }
float sideU(float d, out float k) { // the column of a place d metres beside the road; k: picture widths a metre there
  float a = max(abs(d), uSide.z), l = log(a / uSide.z), L = log(uSideR.x / uSide.z), R = log(uSideR.y / uSide.z), n = uSide.y - uSide.x;
  k = (d < 0. ? (uSide.x - 1.) / L : (n - 1.) / R) / a / uSide.y; float x = d < 0. ? (uSide.x - 1.) * (1. - l / L) + .5 : uSide.x + (n - 1.) * l / R + .5; return clamp(x, .5, uSide.y - .5) / uSide.y; }
vec3 sideAt(float s, float d) { float k; vec2 r = rowOf(max(s, 0.), uSCG, uLast.w); vec3 c = textureLod(tSideC, vec3(sideU(d, k), r), 1.5).rgb; return c * c * 1.7; }
`;
export const filmUniforms = (m, side) => {
  const v4 = (a) => ({ value: new THREE.Vector4(...a) }),
    y = m.yan;
  return {
    tSide: { value: side.light },
    tSideC: { value: side.colour },
    uSG: v4(y.g),
    uSCG: v4(m.rnk.g),
    uSide: v4([y.left, y.w, y.d0, 0]),
    uSideR: { value: new THREE.Vector2(y.dl, y.dr) },
    uLast: v4([m.yol.n - 1, m.yrn.n - 1, y.n - 1, m.rnk.n - 1]),
  };
};
export const LAND_FS = (COMMON_, FIELD, SHADOW) =>
  COMMON_ +
  DRIFT +
  FIELD +
  FILM +
  /* glsl */ `
uniform sampler2DArray tRoad, tRoadC, tFine; uniform sampler2D tCr, tGr; uniform vec4 uRG, uRCG; uniform float uHalf, uBias, uSeaY;
varying vec3 vW, vN; varying vec2 vT; varying float vReal, vLf;
${SHADOW}
// the film's own grain, finer than its pictures of the road can hold: four squares from bare tar to snow, chosen by how bright the place is
float grain(vec2 sd, vec2 gx, vec2 gy, float lum) {
  float x = clamp(log(max(lum, .02) / .055) / .95, 0., 2.999), i = floor(x), f = smoothstep(.15, .85, x - i); const vec2 z = vec2(2.4, 8.); vec2 q = sd.yx / z, a = gx.yx / z, b = gy.yx / z;
  float A = textureGrad(tFine, vec3(q, i), a, b).r, B = textureGrad(tFine, vec3(q, i + 1.), a, b).r; return mix(A * A, B * B, f) * 4.; }
void main() {
  float s = vR.x, d = vR.y, ss = mapS(s), ad = abs(d); vec2 sd = vec2(s, d); vec3 V = uCam - vW; float D = length(V); V /= D;
  vec2 gx = dFdx(sd), gy = dFdy(sd); float px = min(length(gx), length(gy)), bias = exp2(uBias), near = smoothstep(.20, .03, px);
  float wr = 1. - smoothstep(4.95, 5.4, ad); vec3 F = vec3(0.);
  if (wr > 0.) { // the road and its edges
    float u = d / uHalf * .5 + .5, dir = (s < 0. ? -1. : 1.) * (abs(s) > uL ? -1. : 1.); vec2 r = rowOf(ss, uRG, uLast.x), rc = rowOf(ss, uRCG, uLast.y), kx = vec2(.5 / uHalf, dir * uRG.x / uRG.w), kc = vec2(kx.x, dir * uRCG.x / uRCG.w);
    F = lit(textureGrad(tRoad, vec3(u, r), gx.yx * kx * bias, gy.yx * kx * bias).r, textureGrad(tRoadC, vec3(u, rc), gx.yx * kc, gy.yx * kc).rgb) * wr; }
  if (wr < 1.) { // the land beside it
    float k, u = sideU(d, k), t = max(s, -1.2); vec2 r = rowOf(t, uSG, uLast.z), rc = rowOf(t, uSCG, uLast.w), kx = vec2(k, uSG.x / uSG.w), kc = vec2(k, uSCG.x / uSCG.w);
    F += lit(textureGrad(tSide, vec3(u, r), gx.yx * kx * bias, gy.yx * kx * bias).r, textureGrad(tSideC, vec3(u, rc), gx.yx * kc, gy.yx * kc).rgb) * (1. - wr); }
  // powder blown across the lanes (maps.js): the film's own snow, taken from the white edge 420 m along
  { vec2 tg = tongue(vec2(ss, d)); if (tg.x > -1. && ad < 7.) {
      float n1 = N2(vec2(d * .55, s * .065)).g, n2 = N2(vec2(d * 1.9, s * .21) + .4).b, n3 = N2(vec2(d * 5.3, s * .8) + .7).r, cv = smoothstep(-.12, .40, tg.x + (n1 - .5) * .8 + (n2 - .5) * .7 + (n3 - .5) * .5) * (.80 + .20 * smoothstep(.2, 1.2, tg.x)) * smoothstep(6.6, 5., ad + (n2 - .5) * 1.5 + (n3 - .5) * .7);
      if (cv > .003) { float sq = 421. + abs(mod(s, 56.) - 28.), dq = 3.5 + abs(mod(d, 1.7) - .85); vec2 kx = vec2(.5 / uHalf, uRG.x / uRG.w), kc = vec2(kx.x, uRCG.x / uRCG.w); float u = dq / uHalf * .5 + .5;
        vec3 sn = lit(textureGrad(tRoad, vec3(u, rowOf(sq, uRG, uLast.x)), gx.yx * kx * bias, gy.yx * kx * bias).r, textureGrad(tRoadC, vec3(u, rowOf(sq, uRCG, uLast.y)), gx.yx * kc, gy.yx * kc).rgb); F = mix(F, sn * mix(.96, .80, smoothstep(900., 1300., s)), cv); } } }
  // the shore: black rock and seaweed as far as the tide reaches
  if (d > 40.) { float h = vW.y - vLf - uSeaY, w1 = N2(sd * vec2(.021, .043)).g, w2 = N2(sd * vec2(.11, .19) + .3).b, far = smoothstep(90., 170., d), wet = smoothstep(mix(2.3, 7.5, far), mix(1.1, 4.5, far), h + (w1 - .5) * 1.6); F = mix(F, vec3(.034, .030, .025) * (.4 + 1.5 * w2) + F * .06, wet); }
  // what is it? Grass is golden, snow bright, tar dark
  float lum = dot(F, LW), gold = (F.r - F.b) / (F.r + .03), grass = smoothstep(.36, .60, gold) * smoothstep(3.6, 4.8, ad); vec3 c = F;
  if (px < .09 && grass < .99) c *= mix(1., max(1. + (grain(sd, gx, gy, lum) - 1.) * 1.55, .06), (1. - grass) * smoothstep(.09, .05, px) * smoothstep(60., 24., ad));
  if (grass > .01) { // stalks and tussocks
    vec4 c1 = texture(tCr, sd.yx / vec2(2.3, 3.1), uBias), g2 = texture(tGr, sd.yx / vec2(.55, 1.9) + .2, uBias); c *= exp(grass * ((c1.b - .45) * .8 * near + (g2.b - .5) * .7 * smoothstep(.034, .005, px))); }
  float sh = skShadow(vW); c *= mix(vec3(1.), vec3(.36, .40, .49), sh);
  // a little powder runs over the tar
  float dr = drift(sd, 0.) * uAtm.z * (1. - smoothstep(3.8, 5.2, ad)), graze = max(dot(V, normalize(vN)), .035); c = mix(c, uSkyC * 1.2 + uSunC * .16, (1. - exp(-dr * .05 / graze)) * .8);
  gl_FragColor = vec4(c, 1.);
}`;

// ---- the far shore: a strip of the film in directions, seen from near the end of the road, laid on the land model
const FAR_VS =
  COMMON +
  /* glsl */ `uniform vec3 uEye; uniform vec4 uWin; varying vec2 vF; varying vec3 vW, vN, vO; void main() { vO = position; vec3 v = position - uEye; float az = degrees(atan(v.x, -v.z)), el = degrees(atan(v.y, length(v.xz)));
  vF = vec2((az - uWin.x) / (uWin.y - uWin.x), (uWin.w - el) / (uWin.w - uWin.z)); vW = warpP(position); vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`;
const FAR_FS =
  COMMON +
  /* glsl */ `uniform sampler2D tFar, tCliff; uniform vec4 uCl0[3]; varying vec2 vF; varying vec3 vW, vN, vO;
void main() {
  vec3 R = texture(tFar, clamp(vF, vec2(.001, .004), vec2(.999, .996))).rgb, c = R * R * 1.7; float o = max(max(-vF.x, vF.x - 1.) * 30., 0.);
  if (o > 0.) { // land the strip does not hold: dark rock in layers, snow on its ledges, grass lower down
    vec3 n = normalize(vN); float g = fbm(vO.xz * .004), r = fbm(vO.xz * .031), e = N2(vec2(vO.y * .021, g * .6)).g, k = .55 + 1.1 * max(dot(n, uSun), 0.);
    vec3 l = mix(vec3(.13, .115, .10) * (.5 + e), vec3(.80, .84, .82), smoothstep(.45, .68, e * .55 + r * .35 + n.y * .18)); l = mix(vec3(.52, .37, .17) * (.7 + .6 * r), l, smoothstep(60., 130., vO.y + (g - .5) * 90.)); c = mix(c, l * k, min(o, 1.)); }
  // the cliffs above the road's end: a frame of the film, thrown back from where it was taken
  vec4 w = vec4(vO, 1.); vec3 q = vec3(dot(uCl0[0], w), dot(uCl0[1], w), dot(uCl0[2], w));
  if (q.z > 250.) { vec2 u = q.xy / q.z; float f = smoothstep(-.02, .03, u.x) * smoothstep(1., .90, u.x) * smoothstep(-.03, .01, u.y) * smoothstep(1., .93, u.y); if (f > 0.) { vec3 K = texture(tCliff, clamp(u, vec2(.002), vec2(.998))).rgb; c = mix(c, K * K * 1.7, f); } }
  gl_FragColor = vec4(c, 1.); }`;
// ---- the sea. Far off it is the film's own picture; nearer, water: wind waves running down the fjord with the swell under them, the filmed sky mirrored in their
// slopes (the flatter one looks, the more sky), the dark of deep water seen from above, paler shallows and a thin broken line of foam along the shore.
const SEA_FS =
  COMMON +
  /* glsl */ `uniform sampler2D tFar, tShore; uniform vec4 uWin, uShoreBox; uniform vec2 uWindW; varying vec3 vW;
// one train of waves: which way it runs, its length, how steep. Adds its slope; what is too fine to be seen from here goes into r, the roughness
void train(vec2 p, vec2 dir, float len, float steep, float t, float fp, float jit, inout vec2 sl, inout float r) {
  float k = 6.2832 / len, a = steep, f = exp(-fp * fp * k * k * .5), ph = dot(p, dir) * k - sqrt(9.81 * k) * t + jit; sl += dir * (a * cos(ph) * f); r += a * a * .5 * (1. - f * f); }
void main() {
  vec3 v = vW - uCam; float D = length(v); v /= D; float az = degrees(atan(v.x, -v.z)), el = degrees(asin(v.y)); vec2 u = vec2((az - uWin.x) / (uWin.y - uWin.x), (uWin.w - el) / (uWin.w - uWin.z));
  vec3 R = textureLod(tFar, clamp(u, vec2(.002, .02), vec2(.998, .985)), 3. * smoothstep(-.35, -1., el)).rgb, film = R * R * 1.7;
  float t = uTime; vec2 p = vW.xz, w = uWindW, x = vec2(-w.y, w.x); float fp = max(length(dFdx(p)), length(dFdy(p)));
  // the wind does not blow evenly: wide slicks of nearly smooth water lie between the ruffled patches, and the trains are bent a little so no row of crests is ruler-straight
  vec4 big = textureLod(uNoise, p * vec2(.0019, .0011) + t * vec2(.0005, .0002), 0.); float calm = smoothstep(.36, .68, big.a), ruf = mix(1., .46, calm);
  vec4 bend = textureLod(uNoise, p * .0043 + .31, 0.), bend2 = textureLod(uNoise, p * .0127 + .73, 0.); vec2 q = p + (bend.gb - .5) * 26. + (bend2.bg - .5) * 7.; float j1 = bend.a * 9., j2 = bend2.a * 7.; // the crests wander: no row of them is ruler-straight
  vec2 sl = vec2(0.); float r = 0.;
  train(q, normalize(w + x * .10), 47., .014, t, fp, j1, sl, r);            // swell from the fjord's mouth
  train(q, normalize(w - x * .32), 21., .024 * ruf, t, fp, j2 - j1, sl, r);
  train(q, normalize(w + x * .46), 8.3, .046 * ruf, t, fp, j1 * 1.7, sl, r); // the wind's own waves
  train(q, normalize(w - x * .07), 4.9, .056 * ruf, t, fp, j2 * 2.3, sl, r);
  train(q, normalize(w + x * .78), 2.7, .062 * ruf, t, fp, j1 * 3.1 + j2, sl, r);
  train(q, normalize(w - x * .61), 1.6, .060 * ruf, t, fp, j2 * 4.3 - j1, sl, r);
  { float f = exp(-fp * fp * 9.); vec2 c = p * vec2(1.9, 1.3) + t * w * .9; vec4 n = texture(uNoise, c * .11), m = texture(uNoise, c * .29 + .4); sl += (vec2(n.g - .5, n.b - .5) * .10 + vec2(m.b - .5, m.g - .5) * .07) * ruf * f; r += .0042 * ruf * ruf * (1. - f * f) + .0011 * ruf * ruf; } // ripples
  vec3 n = normalize(vec3(-sl.x, 1., -sl.y)); float nv = max(dot(-v, n), 0.), rs = sqrt(r);
  // what the water mirrors: rough water seen flat shows sky from higher up, and a blurred one
  vec3 rf = reflect(v, n); rf.y = abs(rf.y) + .02 + rs * .9; rf = normalize(rf); vec3 sky = textureLod(uPano, panoUV(rf), min(rs * 16., 4.)).rgb;
  float F = .02 + .98 * pow(1. - max(dot(-v, normalize(n + vec3(0., rs * 1.4, 0.))), 0.), 5.) * mix(.78, .62, min(rs * 5., 1.));
  // the sun on the water: every slope that happens to stand right flashes, so the rougher the water the wider and dimmer its path
  vec3 hv = normalize(uSun - v); float hn = max(dot(hv, n), 1e-3), s2 = r * 2. + .0005, tn = (1. - hn * hn) / (hn * hn); vec3 glit = uSunC * (exp(-tn / s2) / (3.1416 * s2 * hn * hn * hn * hn) * F / (4. * max(nv, .08)) * .012 * uSunK);
  // seen from above the water's own colour shows: near-black green over the deep, paler and browner where the bottom is close
  float sd = texture(tShore, (p - uShoreBox.xy) * uShoreBox.zw).r, shal = exp(-sd / 26.) * smoothstep(0., 3., sd + 1.5);
  vec3 body = mix(vec3(.020, .046, .056), vec3(.070, .098, .082), shal) * (uSkyC.g * .9 + .25) * (1. + dot(sl, v.xz) * 2.2);  // slopes turned to the eye let more of it out
  vec3 c = mix(body, sky, F) + min(glit, vec3(2.5));
  // foam: where the small waves run up the shore, broken and coming and going
  { vec4 fn = texture(uNoise, p * .071 + t * vec2(.004, -.003)), fo = texture(uNoise, p * .23 - t * vec2(.006, .002)); float lap = sin(sd * .85 - t * 1.25 + fn.a * 9.) * .5 + .5, edge = 1.3 + 2.4 * lap * fn.g + (fo.b - .5) * 1.6;
    float foam = smoothstep(edge, edge - 1.1, sd) * smoothstep(.30, .62, fo.g + fn.b * .5 + lap * .25) + smoothstep(7., 2.5, sd) * smoothstep(.70, .86, fo.a + lap * .12) * .5;
    c = mix(c, (uSkyC * 1.05 + uSunC * .22) * (.74 + .3 * fo.r), clamp(foam, 0., 1.) * .9); }
  c = mix(c, film * (1. + dot(sl, vec2(1.)) * 1.6), smoothstep(-2.6, -.7, el)); gl_FragColor = vec4(c, 1.); }`;

// how far every place of the water is from the shore beside the road, in metres (up to FAR): for the shallows and the foam. The shore is where the land model dips under the sea.
const FAR = 160;
export function shoreField(S, m) {
  const C = m.cols,
    Wd = C.length,
    pts = [];
  for (let i = 0; i < S.n; i += 2) {
    const s = S.s0 + i * S.step,
      p = S.path(s);
    for (let j = 1; j < Wd; j++) {
      if (C[j] < 12) continue;
      const a = S.yr[i] + S.rel[i * Wd + j - 1] - m.sea - 0.25,
        b = S.yr[i] + S.rel[i * Wd + j] - m.sea - 0.25;
      if (b < 0) {
        const d = a > 0 ? C[j - 1] + ((C[j] - C[j - 1]) * a) / (a - b) : C[j];
        pts.push(p.x + d * Math.cos(p.th), p.z + d * Math.sin(p.th));
        break;
      }
    }
  }
  if (pts.length < 4)
    return {
      tex: new THREE.DataTexture(new Uint16Array([THREE.DataUtils.toHalfFloat(FAR)]), 1, 1, THREE.RedFormat, THREE.HalfFloatType),
      box: new THREE.Vector4(0, 0, 0, 0),
    };
  let x0 = 1e9,
    x1 = -1e9,
    z0 = 1e9,
    z1 = -1e9;
  for (let i = 0; i < pts.length; i += 2) {
    x0 = Math.min(x0, pts[i]);
    x1 = Math.max(x1, pts[i]);
    z0 = Math.min(z0, pts[i + 1]);
    z1 = Math.max(z1, pts[i + 1]);
  }
  x0 -= FAR + 12;
  z0 -= FAR + 12;
  const cell = 3,
    nx = Math.ceil((x1 + FAR + 12 - x0) / cell),
    nz = Math.ceil((z1 + FAR + 12 - z0) / cell),
    dist = new Float32Array(nx * nz).fill(FAR * FAR),
    reach = Math.ceil(FAR / cell);
  for (let i = 0; i + 3 < pts.length; i += 2) {
    const ax = pts[i],
      az = pts[i + 1],
      bx = pts[i + 2] - ax,
      bz = pts[i + 3] - az,
      L2 = bx * bx + bz * bz;
    if (L2 > 60 * 60) continue; // a gap in the shore (a spit, a river mouth): no line across it
    const cx = Math.round((ax + bx / 2 - x0) / cell),
      cz = Math.round((az + bz / 2 - z0) / cell);
    for (let k = Math.max(cz - reach, 0); k <= Math.min(cz + reach, nz - 1); k++)
      for (let j = Math.max(cx - reach, 0); j <= Math.min(cx + reach, nx - 1); j++) {
        const qx = x0 + (j + 0.5) * cell - ax,
          qz = z0 + (k + 0.5) * cell - az,
          t = Math.min(Math.max((qx * bx + qz * bz) / (L2 || 1), 0), 1),
          ex = qx - bx * t,
          ez = qz - bz * t,
          d2 = ex * ex + ez * ez;
        if (d2 < dist[k * nx + j]) dist[k * nx + j] = d2;
      }
  }
  const half = new Uint16Array(nx * nz);
  for (let i = 0; i < half.length; i++) half[i] = THREE.DataUtils.toHalfFloat(Math.sqrt(dist[i]));
  const tex = new THREE.DataTexture(half, nx, nz, THREE.RedFormat, THREE.HalfFloatType);
  tex.minFilter = tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return { tex, box: new THREE.Vector4(x0, z0, 1 / (nx * cell), 1 / (nz * cell)) };
}

export function farShore(U, geo, tex, cliff, m, cm) {
  const mesh = new THREE.Mesh(
    geo,
    new THREE.ShaderMaterial({
      vertexShader: FAR_VS,
      fragmentShader: FAR_FS,
      side: THREE.DoubleSide,
      uniforms: {
        ...U,
        tFar: { value: tex },
        tCliff: { value: cliff },
        uCl0: { value: [0, 4, 8].map((i) => new THREE.Vector4(...cm.slice(i, i + 4))) },
        uEye: { value: new THREE.Vector3(...m.eye) },
        uWin: { value: new THREE.Vector4(...m.win) },
      },
    }),
  );
  return mesh;
}
export function sea(U, tex, m, level, [cx, cz], shore, wind) {
  const R = [],
    NA = 180,
    pos = [],
    ix = [];
  for (let r = 40; r < 23000; r *= 1.12) R.push(r);
  R.forEach((r) => {
    for (let j = 0; j <= NA; j++) {
      const a = (j / NA) * Math.PI * 2;
      pos.push(cx + r * Math.sin(a), level - (r * r) / 2 / 7.4e6, cz - r * Math.cos(a));
    }
  });
  for (let i = 0; i < R.length - 1; i++)
    for (let j = 0; j < NA; j++) {
      const a = i * (NA + 1) + j,
        b = a + NA + 1;
      ix.push(a, a + 1, b, a + 1, b + 1, b);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(ix);
  return new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      vertexShader: COMMON + 'varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
      fragmentShader: SEA_FS,
      side: THREE.DoubleSide,
      uniforms: {
        ...U,
        tFar: { value: tex },
        uWin: { value: new THREE.Vector4(...m.win) },
        tShore: { value: shore.tex },
        uShoreBox: { value: shore.box },
        uWindW: { value: wind },
      },
    }),
  );
}
