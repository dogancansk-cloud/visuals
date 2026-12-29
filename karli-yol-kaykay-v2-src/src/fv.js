// Fv50, the old road from the mountain down to Vassbygdevatnet (Aurland, Norway): one continuous piece of the real world instead of a filmed strip.
// The road's line, its width, the tunnels, their lamps and the guard rails come from the road register (NVDB), the land from the laser height model (Kartverket),
// colours and surfaces from the road authority's own pictures of 26 March 2025 (Statens vegvesen). World: x east, z south, y metres above the sea.
// The road turns back on itself (hairpins, spiral tunnels), so nothing here follows the road's strip: the land is a set of square grids around the camera, each twice as coarse
// as the one inside it (heights read from three textures: 2 m near the road, 8 m around it, 40 m out to 16 km); the road, the tunnels and the rails are meshes of their own.
import * as THREE from 'three';
import { json, buf } from './assets.js';
import { M } from './maps.js';
import { COMMON, IGN } from './glsl.js';
import { PHONE } from './device.js';
import { clamp, smooth } from './util.js';

const lerpA = (a, x) => {
  const i = Math.min(Math.max(Math.floor(x), 0), a.length - 2),
    t = Math.min(Math.max(x - i, 0), 1);
  return a[i] + (a[i + 1] - a[i]) * t;
};
const val = (x) => ({ value: x });
export const TUBE = { wall: 0.6, spring: 2.3, crown: 4.7, lamp: 4.15 }; // the tunnels: metres from the tar's edge to the rock, where the arch begins, its top, how high the lamps hang
const DAY = 14; // metres of tunnel in which daylight falls to a third

export async function loadFv() {
  const m = await json(M.dir + 'world.json'),
    raw = await new Response(new Blob([await buf(M.dir + 'arazi.bin')]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),
    arr = (name, T = Float32Array) => new T(raw, m.a[name][0], m.a[name][1]),
    [px, pz, th, yr, half, bank] = ['px', 'pz', 'th', 'yr', 'half', 'bank'].map((k) => arr(k)),
    n = m.n,
    L = n - 1,
    [gn, gc, gs, gw] = m.grip,
    grip = arr('grip', Uint8Array),
    inT = new Uint8Array(n),
    depth = new Float32Array(n); // metres to the nearest mouth, inside a tunnel
  for (const t of m.tun)
    for (let i = Math.ceil(t.s0); i <= Math.min(L, Math.floor(t.s1)); i++) {
      inT[i] = 1;
      depth[i] = Math.min(t.s0 > 1 ? i - t.s0 : 1e4, t.s1 - i);
    }
  const edges = (s) => {
    const h = lerpA(half, s);
    return [-h, h];
  };
  // ice and grit on the tar, 0..1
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
    liftU: {
      on: 0,
      zf: 0,
      sc: 1,
      zr: [0, 1],
      a: [0, 0, 0, 0],
      b: [0, 0, 0, 0],
      x: [0, 0, 0, 0],
      w: [0, 1, 0, 0],
      h: 0,
    },
    lift: () => 0,
    warpZ: (z) => z,
    sunAt: () => 1,
    relAt: () => 0,
    bank: () => 0,
  };
  S.path = (s) => {
    if (s > L) {
      // past its end the road runs straight on
      const e = s - L;
      return {
        x: px[L] + Math.sin(th[L]) * e,
        z: pz[L] - Math.cos(th[L]) * e,
        th: th[L],
        y: yr[L] + (yr[L] - yr[L - 1]) * e,
      };
    }
    const x = Math.max(s, 0);
    return {
      x: lerpA(px, x),
      z: lerpA(pz, x),
      th: lerpA(th, x),
      y: lerpA(yr, x),
    };
  };
  S.kappa = (s) => (lerpA(th, s + 3) - lerpA(th, s - 3)) / 6;
  // the road's own surface: it leans into its bends; beyond the tar a hand's width down onto the gravel
  S.at = (s, d = 0, h = 0, out = new THREE.Vector3()) => {
    const p = S.path(s),
      sc = clamp(s, 0, L),
      hw = lerpA(half, sc),
      o = Math.abs(d) - hw;
    return out.set(p.x + d * Math.cos(p.th), p.y + lerpA(bank, sc) * clamp(d, -hw - 0.9, hw + 0.9) - (o > 0 ? 0.06 * smooth(0, 0.9, o) : 0) + h, p.z + d * Math.sin(p.th));
  };
  S.fall = (s) => (lerpA(yr, clamp(s - 2, 0, L)) - lerpA(yr, clamp(s + 2, 0, L))) / 4;
  const lamps = arr('lamps');
  // how much daylight reaches a place on the road (1 in the open), and the light of the tunnel's lamps on a level surface a metre above the tar there
  const dayAt = (s) => {
    const i = clamp(Math.round(s), 0, L);
    return inT[i] ? Math.exp(-depth[i] / DAY) : 1;
  };
  const lampAt = (s) => {
    let e = 0;
    for (let k = 0; k < lamps.length; k++) {
      const a = lamps[k] - s;
      if (a < -40) continue;
      if (a > 40) break;
      const h = TUBE.lamp - 1,
        r2 = a * a + h * h + 0.6;
      e += ((h / Math.sqrt(r2)) * 0.85 + 0.15) / r2;
    }
    return e;
  };
  return {
    meta: m,
    scenes: [S],
    edges,
    edge: null,
    tongueField: null,
    snowAt,
    half: 3,
    extra: null,
    fv: { m, arr, raw, inT, depth, half, bank, lamps, L, dayAt, lampAt },
  };
}

// ---------------------------------------------------------------- shaders
const GRID = /* glsl */ `
uniform sampler2D tHn, tHm, tHf, tCo; uniform vec4 uGn, uGm, uGf;   // the three height grids: x, z of their first sample and samples per metre
float fetch(sampler2D t, ivec2 i) { return texelFetch(t, clamp(i, ivec2(0), textureSize(t, 0) - 1), 0).r; }
float bil(sampler2D t, vec2 g) { vec2 fl = floor(g), f = g - fl; ivec2 i = ivec2(fl); return mix(mix(fetch(t, i), fetch(t, i + ivec2(1, 0)), f.x), mix(fetch(t, i + ivec2(0, 1)), fetch(t, i + ivec2(1, 1)), f.x), f.y); }
float inside(sampler2D t, vec2 g, float band) { vec2 s = vec2(textureSize(t, 0)) - 1.; return clamp(min(min(g.x, g.y), min(s.x - g.x, s.y - g.y)) / band, 0., 1.); }
`;
const LAND_VS =
  COMMON +
  GRID +
  /* glsl */ `
uniform vec4 uLv;      // this grid: metres per cell, x and z of its middle, half its cells
uniform vec4 uIn;      // the finer grid inside it: x0, z0, x1, z1
uniform vec2 uMorph;
varying vec3 vW; varying vec4 vCo;
void main() {
  vec2 ij = position.xz; float c = uLv.x; vec2 p = uLv.yz + (ij - uLv.w) * c;
  // towards its rim every second point slides onto its neighbour: there the grid is the coarser one around it, and no gap opens between them
  vec2 q = abs(p - uCam.xz) / (uLv.w * c); float mo = smoothstep(uMorph.x, uMorph.y, max(q.x, q.y));
  p -= fract(ij * .5) * 2. * c * mo;
  float y = bil(tHf, (p - uGf.xy) * uGf.z);
  vec2 gm = (p - uGm.xy) * uGm.z; float wm = inside(tHm, gm, 10.);
  vec4 co = vec4(60., 0., -30., 0.);   // metres to the tar's edge | the road above the land | metres past a tunnel's mouth (before it: negative) | the cut's extra width there
  if (wm > 0.) {
    y = mix(y, bil(tHm, gm), wm);
    vec2 gn = (p - uGn.xy) * uGn.z; float wn = inside(tHn, gn, 12.);
    if (wn > 0.) {
      float hn = bil(tHn, gn); y = mix(y, hn, wn);
      // the road's bed: under the tar the land lies just below it; beside it a cut may rise and a fill may fall away only so steeply. In a tunnel the mountain is left alone
      vec2 fl = floor(gn), f = gn - fl; ivec2 i = ivec2(fl), mx = textureSize(tCo, 0) - 1;
      co = mix(mix(texelFetch(tCo, clamp(i, ivec2(0), mx), 0), texelFetch(tCo, clamp(i + ivec2(1, 0), ivec2(0), mx), 0), f.x),
               mix(texelFetch(tCo, clamp(i + ivec2(0, 1), ivec2(0), mx), 0), texelFetch(tCo, clamp(i + ivec2(1, 1), ivec2(0), mx), 0), f.x), f.y);
      float ry = hn + co.g, sink = .35 + distance(vec3(p.x, ry, p.y), uCam) * .0012, open = (1. - smoothstep(.6, 2.6, co.b)) * wn;
      float lo = ry - sink - max(co.r - .9, 0.) * 1.3, hi = ry - sink + max(co.r - 1. - co.a, 0.) * 2.4;
      y = mix(y, clamp(y, lo, hi), open);
      y -= 1.1 * smoothstep(5.6, 3.3, co.r) * open;      // the road's own mesh carries the banks beside it (smooth along the road); the grid stays just under them
      co.g = ry;
    }
  }
  if (uIn.z > uIn.x && p.x > uIn.x && p.x < uIn.z && p.y > uIn.y && p.y < uIn.w) y -= 400.;   // where the finer grid lies, this one dives out of sight
  vW = vec3(p.x, y, p.y); vCo = co;
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
}`;
// what all surfaces of this map share: light in the open and in the tunnels
const LIGHT = /* glsl */ `
uniform vec3 uLampC;
// alb: a surface's own colour as the camera would show it under the open sky; day: how much of the sky's light reaches it; lamps: the tunnel's light on it
vec3 shade(vec3 alb, vec3 n, float ao, float day, vec3 lamps) { return lin(alb * domeLight(n, ao)) * day + lin(alb) * lamps; }
vec3 lamp(vec3 p, vec3 n, vec3 l) { vec3 L = l - p; float r2 = dot(L, L) + .6; return uLampC * ((max(dot(n, L) * inversesqrt(r2) * .7 + .3, 0.) * .8 + .2) / r2); }
vec3 air(vec3 c, vec3 wp, float open) { return open > 0. ? mix(c, FIN(c, wp, distance(wp, uCam)), open) : c; }
// the ground just beside the road: grit by the tar, then whatever lies beyond. e: metres from the tar's edge
vec3 vergeCol(vec2 p, float e, vec3 beyond) { float a = fbm(p * .13 + .11), b = fbm(p * .9); return mix(mix(vec3(.33, .31, .285), vec3(.41, .39, .36), a) * (.85 + .3 * b), beyond, smoothstep(.9, 2.2, e)); }
// a surface on steep land: laid on from the side it faces, not smeared down from above
vec3 slate(sampler2D t, vec3 w, vec3 an, float D, float n1, float n2) {
  // from near its cleft faces, from far its great slabs: both laid on from the side the rock faces. The fine picture is gone before its repeating shows
  float wx = an.x / (an.x + an.z + 1e-4);
  vec3 rk = mix(texture(t, w.xy * .21).rgb, texture(t, w.zy * .21).rgb, wx), rkF = mix(vec3(.2, .19, .172), mix(texture(t, w.xy * .043 + .3).rgb, texture(t, w.zy * .043 + .3).rgb, wx), .55);
  return mix(rkF, rk, smoothstep(110., 25., D) * .8) * (.95 + .5 * n1) * mix(vec3(1.), vec3(1.25, 1.22, 1.2), smoothstep(.5, .8, n2));
}
vec3 tri(sampler2D t, vec3 w, vec3 an, float s) { float wy = smoothstep(.5, .78, an.y); vec3 top = texture(t, w.xz * s).rgb; if (wy > .999) return top; return mix(mix(texture(t, w.xy * s).rgb, texture(t, w.zy * s).rgb, an.x / (an.x + an.z + 1e-4)), top, wy); }
`;
const LAND_FS =
  COMMON +
  GRID +
  LIGHT +
  /* glsl */ `
uniform sampler2D tNn, tNm, tNf, tKaya, tYosun, tOt; uniform float uLake;
varying vec3 vW; varying vec4 vCo;
void main() {
  float e = vCo.r, ry = vCo.g, tn = smoothstep(.6, 2.6, vCo.b);
  if (vCo.b > -.25 && e < 1.5 && vW.y < ry + 5.3) discard;      // a tunnel and its mouth: the tube is its own mesh
  vec2 p = vW.xz; float D = distance(vW, uCam);
  // the land's shape, how tall the wood on it stands, how far the road is
  vec2 gf = (p - uGf.xy) * uGf.z, gm = (p - uGm.xy) * uGm.z, gn = (p - uGn.xy) * uGn.z;
  vec4 l = texture(tNf, (gf + .5) / vec2(textureSize(tNf, 0))); l.b = 0.; l.a = 1.;
  float wm = inside(tHm, gm, 10.), wn = inside(tHn, gn, 12.);
  if (wm > 0.) l = mix(l, texture(tNm, (gm + .5) / vec2(textureSize(tNm, 0))), wm);
  if (wn > 0.) l = mix(l, texture(tNn, (gn + .5) / vec2(textureSize(tNn, 0))), wn);
  vec2 nxz = l.xy * 2. - 1.; vec3 n = vec3(nxz.x, sqrt(max(1. - dot(nxz, nxz), .01)), nxz.y);
  vec3 ng = normalize(cross(dFdy(vW), dFdx(vW))); if (ng.y < 0.) ng = -ng;
  n = normalize(mix(n, ng, smoothstep(14., 5., e) * smoothstep(.82, .55, ng.y)));
  float wood = l.b * 63.75, road = l.a * 255.;                   // metres
  // grain
  float n1 = fbm(p * .0031), n2 = fbm(p * .021 + .37), n3 = fbm(p * .13 + .11), n4 = D < 90. ? fbm(p * .9) : .5;
  float steep = smoothstep(.76, .56, n.y + (n2 - .5) * .22 + (n3 - .5) * .12);
  // small unevenness of the ground; on a steep face it would be drawn out into stripes down the slope: there the rock's own picture gives the relief
  vec3 nd = normalize(n + vec3(n3 - .5, 0., fbm(p * .13 + .61) - .5) * (.5 * smoothstep(400., 20., D) * (1. - .9 * steep)));
  // late winter, as the road pictures show it: last year's grass, moss on the ledges, leaves under the birches, slate where it is too steep for anything to hold
  float near = smoothstep(260., 60., D);
  vec3 an = abs(n), ot = tri(tOt, vW, an, .23), yo = tri(tYosun, vW + 1.7, an, .19);
  vec3 otF = tri(tOt, vW + 16., an, .031), yoF = tri(tYosun, vW, an, .027);                 // the same surfaces from far off: their patches, not their blades
  ot = mix(otF, ot, near * .7) * (.86 + .28 * n2); yo = mix(yoF, yo, near * .7) * (.9 + .2 * n1);
  vec3 c = mix(ot, yo, smoothstep(.40, .62, n1 * .45 + n3 * .55 + steep * .15));
  c = mix(c, c * vec3(.80, .74, .70), smoothstep(2., 6., wood) * .6);
  vec3 sl = slate(tKaya, vW, an, D, n1, n2);
  c = mix(c, sl, steep); nd = normalize(nd + (sl - .22) * (1.1 * steep));
  // woods nobody stands close to are their own grey-brown haze of twigs
  float far = smoothstep(2.5, 7., wood) * smoothstep(110., 150., road) * (1. - steep * .6);
  c = mix(c, mix(vec3(.235, .195, .185), vec3(.29, .245, .23), n3) * (.85 + .3 * n2), far * .8);
  // snow: on the heights, and what the plough left beside the road
  float snow = smoothstep(880., 1120., vW.y + (n1 - .5) * 420. + (n2 - .5) * 130.) * smoothstep(.45, .7, n.y + n3 * .15);
  float left = 0.;   // what the plough left: old, grey with grit
  // the roadside: gravel and grit
  c = mix(c, vergeCol(p, e, c), 1. - tn);
  c = mix(c, vec3(.78, .80, .82) * (.8 + .35 * n4), left * (.55 + .45 * n4));
  c = mix(c, vec3(.90, .92, .95), snow);
  vec3 col = shade(c, nd, 1., 1., vec3(0.));
  if (vW.y < uLake + .12 && n.y > .995) {
    // the lake: the sky lies on it, and it darkens where one looks down into it
    vec3 v = normalize(vW - uCam); float fr = pow(1. - max(-v.y, 0.), 5.);
    float up = max(-v.y, .02) + (n3 - .5) * .02;      // how steeply the mirrored ray climbs
    vec3 sky = lin(textureLod(uPano, panoUV(vec3(v.x, up, v.z)), 0.).rgb);
    // the mountains across the water stand in it, dark; only a steep look down finds the sky
    vec3 hills = lin(mix(vec3(.15, .15, .145), vec3(.22, .205, .19), fbm(vec2(atan(v.z, v.x) * 5., up * 8.)))), mirror = mix(hills, sky, smoothstep(.2, .42, up));
    col = mix(lin(vec3(.085, .115, .125)), mirror, .06 + .94 * fr);
  }
  gl_FragColor = vec4(air(col, vW, 1.), 1.);
}`;
// the road: tar, its worn lines, grit along the edges, ice where water runs over it; gravel beside it
const ROAD_VS =
  COMMON +
  /* glsl */ `
attribute vec3 aSD; attribute vec2 aT; attribute vec3 aL0, aL1;
varying vec3 vW, vSD, vL0, vL1; varying vec2 vT;
void main() { vW = position; vSD = aSD; vT = aT; vL0 = aL0; vL1 = aL1; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`;
const ROAD_FS =
  COMMON +
  LIGHT +
  /* glsl */ `
uniform sampler2D tGrip, tTar, tOt, tYosun, tKaya; uniform vec2 uGrip;   // rows of the ice map per metre of road, metres it spans across
varying vec3 vW, vSD, vL0, vL1; varying vec2 vT;
void main() {
  float s = vSD.x, d = vSD.y, hw = vSD.z, o = abs(d) - hw, D = distance(vW, uCam), day = vT.x, tun = vT.y;
  vec2 q = vec2(d, s);
  float n1 = fbm(q * vec2(.11, .017)), n2 = fbm(q * vec2(.9, .13) + .3), n3 = D < 60. ? fbm(q * 3.1) : .5, n4 = D < 25. ? N2(q * 17.).g : .5;
  // tar: paler where the wheels run, darker patches, a fine grain
  float wheel = exp(-pow((abs(abs(d) - hw * .46) ) / .42, 2.)) ;
  vec3 c = mix(vec3(.305, .315, .31), vec3(.395, .405, .395), wheel * .6 + (n1 - .5) * .5);
  c *= .88 + .16 * n2 + .12 * (n3 - .5) + .16 * (n4 - .5);
  c *= mix(1., texture(tTar, q * vec2(.5, .125)).r * 2., smoothstep(90., 10., D));
  // the edge lines: short strokes, worn
  float lw = fwidth(d) * .75, line = smoothstep(.065 + lw, .065 - lw, abs(abs(d) - (hw - .48))) * step(fract(s / 5.7), .58) * (1. - tun * .35);
  c = mix(c, vec3(.74, .74, .72) * (.8 + .3 * n3), line * (.55 + .4 * n2));
  // grit and ice
  float g = texture(tGrip, vec2((d / uGrip.y) * .5 + .5, (s * uGrip.x + .5) / float(textureSize(tGrip, 0).y))).r * smoothstep(.45, .1, o), grit = smoothstep(.12, .34, g) * (1. - smoothstep(.42, .6, g)), gi = g + (n2 - .5) * .22 + (n3 - .5) * .2 + (n4 - .5) * .1, ice = smoothstep(.45, .8, gi), crust = smoothstep(.66, .95, gi + (n2 - .5) * .2);
  c = mix(c, vec3(.47, .44, .40) * (.8 + .4 * n4), grit * (.55 + .45 * n3));
  c = mix(c, vec3(.33, .30, .27) * (.8 + .4 * n3), tun * smoothstep(-.5, .1, o) * .8);     // in the tunnels dust lies along the walls
  // beside the tar: gravel
  vec3 n = normalize(vec3((n3 - .5) * .12, 1., (n4 - .5) * .12));
  if (o > -.36 && tun < .5) {
    // the shoulder: pale grit by the tar; then the bank, clothed as the land around it: grass and moss, slate where it is cut steep, here and there what the plough left
    vec2 p = vW.xz; float m1 = fbm(p * .0031), m2 = fbm(p * .021 + .37), m3 = fbm(p * .13 + .11);
    vec3 ng = normalize(cross(dFdy(vW), dFdx(vW))); if (ng.y < 0.) ng = -ng; vec3 an = abs(ng);
    float steep = smoothstep(.80, .58, ng.y + (m2 - .5) * .2 + (m3 - .5) * .12) * smoothstep(.9, 1.4, o);
    vec3 ot = tri(tOt, vW, an, .23) * (.86 + .28 * m2), yo = tri(tYosun, vW + 1.7, an, .19) * (.9 + .2 * m1);
    vec3 land = mix(ot, yo, smoothstep(.40, .62, m1 * .45 + m3 * .55 + steep * .15));
    land = mix(land, slate(tKaya, vW, an, D, m1, m2), steep);
    vec3 sh = mix(mix(vec3(.40, .385, .36), vec3(.50, .49, .47), n3) * (.82 + .36 * n4), mix(vergeCol(p, o, land), land, steep), smoothstep(.15, .85, o));
    float left = smoothstep(.66, .74, m2 * .5 + m3 * .5 + smoothstep(650., 250., vW.y) * -.1) * smoothstep(3.2, 1.6, o) * smoothstep(.9, 1.4, o) * (1. - steep) * smoothstep(.7, .9, ng.y);
    sh = mix(sh, vec3(.78, .80, .82) * (.8 + .35 * n4), left * (.55 + .45 * n4));
    float w = smoothstep(-.34, -.20 + (n3 - .5) * .1, o); c = mix(c, sh, w);
    n = normalize(mix(n, ng + vec3(m3 - .5, 0., fbm(p * .13 + .61) - .5) * .4, smoothstep(.9, 1.5, o)));
  }
  vec3 lamps = tun > 0. ? lamp(vW, n, vL0) + lamp(vW, n, vL1) : vec3(0.);
  // ice: milky, blue in its depth, and the sky lies on it
  vec3 v = normalize(vW - uCam); float fr = pow(1. - max(-v.y, 0.), 4.);
  c = mix(c, c * vec3(.55, .57, .62), smoothstep(.24, .46, gi) * (1. - ice));                                  // around it the tar is wet and dark
  vec3 ic = mix(c * .55 + vec3(.16, .19, .22), mix(vec3(.50, .56, .62), vec3(.66, .71, .76), n2), smoothstep(.15, .75, ice));   // thin, the tar shows through; thick, grey and blue
  ic = mix(ic, mix(vec3(.62, .63, .63), vec3(.80, .83, .86), smoothstep(.3, .7, n2 * .5 + n3 * .5)) * (.9 + .2 * n4), crust * .9);                                        // old snow frozen onto its middle
  c = mix(c, ic, smoothstep(0., .3, ice));
  vec3 col = shade(c, n, 1., day, lamps);
  vec3 sky = lin(textureLod(uPano, panoUV(vec3(v.x, max(-v.y, .03), v.z)), 0.).rgb) * day;
  col = mix(col, sky, fr * (.10 + .55 * ice * (1. - .85 * crust)) * step(o, 0.));
  gl_FragColor = vec4(air(col, vW, smoothstep(.25, 1., day)), 1.);
}`;
// tunnels: blasted rock, a concrete ring at each mouth, lamps under the roof
const TUBE_VS =
  COMMON +
  /* glsl */ `
attribute vec3 aSD; attribute vec2 aT; attribute vec3 aL0, aL1;
varying vec3 vW, vN, vSD, vL0, vL1; varying vec2 vT;
void main() { vW = position; vN = normal; vSD = aSD; vT = aT; vL0 = aL0; vL1 = aL1; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`;
const TUBE_FS =
  COMMON +
  LIGHT +
  /* glsl */ `
uniform sampler2D tRock;
varying vec3 vW, vN, vSD, vL0, vL1; varying vec2 vT;
void main() {
  float s = vSD.x, u = vSD.y, D = distance(vW, uCam), day = vT.x, kind = vT.y;   // u: metres round the ring; kind 0 rock, 1 concrete, 2 a lamp
  vec2 q = vec2(s, u);
  if (kind > 1.5) { gl_FragColor = vec4(uLampC * 16., 0.); return; }
  float n1 = fbm(q * .045), n2 = fbm(q * .31 + .2), n3 = D < 50. ? fbm(q * 1.7) : .5;
  if (kind < -.5) {
    // the rock a mouth is cut into: the slate of the land around it
    vec3 nf = normalize(vN), rk = slate(tRock, vW, abs(nf), D, fbm(vW.xz * .0031), fbm(vW.xz * .021 + .37));
    vec3 nn = normalize(nf + (vec3(n2, n3, fbm(q * .31 + .7)) - .5) * .7 + (rk - .2) * .6);
    gl_FragColor = vec4(air(shade(rk, nn, 1., 1., vec3(0.)), vW, 1.), 0.); return;
  }
  vec3 tex = texture(tRock, q * .2).rgb;
  vec3 rock = tex * mix(vec3(1.5), vec3(2.3), smoothstep(.3, .75, n1 * .45 + n2 * .55)) * (.85 + .3 * n3);   // dustier and paler than the slate outside
  rock = mix(rock, vec3(.30, .26, .22), smoothstep(.55, .8, fbm(q * vec2(.6, .05) + .7)) * .5);                       // where water runs down, the rock rusts
  vec3 conc = vec3(.50, .50, .49) * (.86 + .2 * n2 + .1 * n3) * mix(1., .78, smoothstep(.6, .8, fbm(q * vec2(.05, .9))));
  vec3 c = mix(rock, conc, sat(kind));
  vec3 n = normalize(vN + (vec3(n2, n3, fbm(q * .31 + .7)) - .5) * (kind > .5 ? .12 : .9) + (tex - .2) * (kind > .5 ? 0. : .9));
  vec3 col = shade(c, n, 1., day * (.55 + .45 * sat(kind)), lamp(vW, n, vL0) + lamp(vW, n, vL1));
  gl_FragColor = vec4(air(col, vW, smoothstep(.6, 1., day) * sat(kind)), 0.);
}`;

// the birches: each a picture that turns to face the camera
const TREE_VS =
  COMMON +
  /* glsl */ `
attribute vec4 aI, aJ; attribute vec2 aK;   // foot and height | its picture (x, y, w, h) | width, a number of its own
varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.x, position.y * aI.w);
  q.x += (sin(uTime * 1.3 + aK.y * 40.) * .6 + sin(uTime * 3.1 + aK.y * 90.) * .4) * .004 * q.y * q.y / max(aI.w, 1.) * 8.;
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x);
  vW = w; float u = fract(aK.y * 7.3) < .5 ? position.x + .5 : .5 - position.x; vUv = aJ.xy + vec2(u, 1. - position.y) * aJ.zw; vFade = smoothstep(1.5, 4., D); vTone = .78 + .3 * fract(aK.y * 13.1);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`;
const TREE_FS =
  COMMON +
  IGN +
  LIGHT +
  /* glsl */ `
uniform sampler2D tTree; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() { vec4 t = texture(tTree, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard;
  vec3 c = lin(t.rgb * vTone * .8); gl_FragColor = vec4(air(c, vW, 1.), 0.); }`;

// guard rails: zinc-grey steel, weathered posts
const RAIL_FS =
  COMMON +
  LIGHT +
  /* glsl */ `
varying vec3 vW, vN, vSD, vL0, vL1; varying vec2 vT;
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  float post = vT.y, g = fbm(vec2(vSD.x * .7, vSD.y * 9.));
  vec3 c = mix(vec3(.50, .52, .53) * (.86 + .28 * g) * (.82 + .3 * smoothstep(-.2, .7, n.y)), vec3(.27, .235, .20) * (.8 + .4 * g), post);
  gl_FragColor = vec4(air(shade(c, n, 1., 1., vec3(0.)), vW, 1.), 0.);
}`;

// ---------------------------------------------------------------- the world
// a number 0..1 for two whole numbers, the same every time
const hash = (a, b) => {
  let h = (a * 374761393 + b * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
const vnoise = (x, y) => {
  const i = Math.floor(x),
    j = Math.floor(y),
    u = x - i,
    v = y - j,
    a = u * u * (3 - 2 * u),
    b = v * v * (3 - 2 * v);
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
};

export function makeFv(W, U, { tar, rock, moss, grass, trees }) {
  const { m, arr, raw, inT, depth, half, bank, lamps, L } = W.fv,
    S = W.scenes[0],
    group = new THREE.Group(),
    { near, mid, far } = m,
    v3 = new THREE.Vector3(),
    v4 = new THREE.Vector3();
  // ---- heights, and what the shaders need to know about the land
  const hN = Float32Array.from(arr('hn', Uint16Array), (v) => v * 0.02),
    hM = Float32Array.from(arr('hm', Uint16Array), (v) => v * 0.02),
    hF = Float32Array.from(arr('hf', Uint16Array), (v) => v * 0.04),
    cN = arr('cn', Uint8Array),
    cM = arr('cm', Uint8Array),
    NW = near.w,
    NH = near.h,
    st = near.st;
  const ftex = (data, w, h) => {
    const t = new THREE.DataTexture(data, w, h, THREE.RedFormat, THREE.FloatType);
    t.minFilter = t.magFilter = THREE.NearestFilter;
    t.needsUpdate = true;
    return t;
  };
  // where the road is, for every 8 m of the land near it: metres to the nearest stretch under the open sky (woods beyond the trees that are really drawn are painted onto the land)
  const RW = Math.ceil(NW / 4),
    RH = Math.ceil(NH / 4),
    roadD = new Float32Array(RW * RH).fill(255);
  for (let s = 0; s <= L; s += 6) {
    if (inT[s] && depth[s] > 20) continue;
    const gx = (px(s) - near.x0) / (st * 4),
      gz = (pz(s) - near.z0) / (st * 4);
    for (let j = Math.max(0, Math.floor(gz) - 21); j <= Math.min(RH - 1, Math.ceil(gz) + 21); j++)
      for (let i = Math.max(0, Math.floor(gx) - 21); i <= Math.min(RW - 1, Math.ceil(gx) + 21); i++) {
        const d = Math.hypot(i - gx, j - gz) * st * 4,
          o = j * RW + i;
        if (d < roadD[o]) roadD[o] = d;
      }
  }
  function px(s) {
    return lerpA(S.px, s);
  }
  function pz(s) {
    return lerpA(S.pz, s);
  }
  // normal (x, z), height of the wood, distance to the road
  const ntex = (h, w, hgt, step, can, road) => {
    const d = new Uint8Array(w * hgt * 4);
    for (let j = 0; j < hgt; j++)
      for (let i = 0; i < w; i++) {
        const o = j * w + i,
          hx = (h[j * w + Math.min(i + 1, w - 1)] - h[j * w + Math.max(i - 1, 0)]) / (2 * step),
          hz = (h[Math.min(j + 1, hgt - 1) * w + i] - h[Math.max(j - 1, 0) * w + i]) / (2 * step),
          k = 1 / Math.hypot(hx, 1, hz);
        d[o * 4] = Math.round((-hx * k * 0.5 + 0.5) * 255);
        d[o * 4 + 1] = Math.round((-hz * k * 0.5 + 0.5) * 255);
        d[o * 4 + 2] = can ? can[o] : 0;
        d[o * 4 + 3] = road ? road(i, j) : 255;
      }
    const t = new THREE.DataTexture(d, w, hgt, THREE.RGBAFormat, THREE.UnsignedByteType);
    t.minFilter = t.magFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    return t;
  };
  const roadNear = (i, j) => {
    const x = Math.min(i / 4, RW - 1.001),
      y = Math.min(j / 4, RH - 1.001),
      a = x | 0,
      b = y | 0,
      u = x - a,
      v = y - b;
    return Math.min(255, (roadD[b * RW + a] * (1 - u) + roadD[b * RW + a + 1] * u) * (1 - v) + (roadD[(b + 1) * RW + a] * (1 - u) + roadD[(b + 1) * RW + a + 1] * u) * v);
  };
  // ---- the road's bed in the land: for every 2 m near the road, metres to the tar's edge, how far the road lies above the land, and whether it is a tunnel's
  const E = new Float32Array(NW * NH).fill(60),
    RY = new Float32Array(NW * NH),
    TT = new Float32Array(NW * NH).fill(-30), // metres past a tunnel's mouth (the face of its concrete ring); before it, negative
    WD = new Float32Array(NW * NH), // by a tunnel's mouth the cut is wider: the concrete ring stands in it
    cost = new Float32Array(NW * NH).fill(1e9),
    R = 26,
    rc = Math.ceil(R / st);
  // the tunnels as they are built here: from the face of one mouth's ring to the other's, a step outside the register's own ends
  const TUN = m.tun.map((t) => ({ a: Math.max(0, Math.ceil(t.s0) - (t.s0 > 1 ? 1 : 0)), b: Math.min(L, Math.floor(t.s1) + 1), t })),
    faceT = (s) => {
      let out = -30;
      for (const { a, b } of TUN) {
        if (s >= a && s <= b) return Math.min(a > 0 ? s - a : 1e4, b - s, 60);
        out = Math.max(out, -Math.min(a > 0 ? Math.abs(s - a) : 1e4, Math.abs(s - b)));
      }
      return out;
    };
  for (let q = 0; q <= L * 2; q++) {
    const s = q / 2,
      T = faceT(s),
      up = 5 * smooth(3.5, 30, T); // of two stretches of road, a place belongs to the one at its own height: an open road to the land it lies on, a tunnel to the hill above it. At a mouth the two are one road: there the nearer wins
    if (T > 41) continue; // deep inside, the mountain above is none of the road's business
    const wide = clamp((12 - Math.abs(T)) / 8, 0, 1);
    const p = S.path(s),
      cs = Math.cos(p.th),
      sn = Math.sin(p.th),
      hw = lerpA(half, s),
      bk = lerpA(bank, s),
      gx = (p.x - near.x0) / st,
      gz = (p.z - near.z0) / st;
    for (let j = Math.max(0, Math.floor(gz) - rc); j <= Math.min(NH - 1, Math.ceil(gz) + rc); j++)
      for (let i = Math.max(0, Math.floor(gx) - rc); i <= Math.min(NW - 1, Math.ceil(gx) + rc); i++) {
        const dx = (i - gx) * st,
          dz = (j - gz) * st,
          dist = Math.hypot(dx, dz);
        if (dist > R) continue;
        const o = j * NW + i,
          ry = p.y + bk * clamp(dx * cs + dz * sn, -hw - 0.9, hw + 0.9),
          c = dist + 1.5 * Math.abs(hN[o] - ry - up);
        if (c < cost[o]) {
          cost[o] = c;
          E[o] = dist - hw;
          RY[o] = ry - hN[o];
          TT[o] = T;
          WD[o] = wide;
        }
      }
  }
  const co16 = new Uint16Array(NW * NH * 4),
    hf = THREE.DataUtils.toHalfFloat;
  for (let o = 0; o < NW * NH; o++) {
    co16[o * 4] = hf(clamp(E[o], -8, 60));
    co16[o * 4 + 1] = hf(clamp(RY[o], -200, 200));
    co16[o * 4 + 2] = hf(TT[o]);
    co16[o * 4 + 3] = hf(WD[o]);
  }
  const tCo = new THREE.DataTexture(co16, NW, NH, THREE.RGBAFormat, THREE.HalfFloatType);
  tCo.minFilter = tCo.magFilter = THREE.NearestFilter;
  tCo.needsUpdate = true;
  // the land as the game's own code needs it (trees, rails): the same sum the graphics card does
  const bil = (a, w, h, gx, gz) => {
    const x = clamp(gx, 0, w - 1.001),
      y = clamp(gz, 0, h - 1.001),
      i = x | 0,
      j = y | 0,
      u = x - i,
      v = y - j;
    return (a[j * w + i] * (1 - u) + a[j * w + i + 1] * u) * (1 - v) + (a[(j + 1) * w + i] * (1 - u) + a[(j + 1) * w + i + 1] * u) * v;
  };
  // cut: the road's bed is cut into the land here whatever stands above (the banks right beside a tunnel's mouth)
  const groundAt = (x, z, cut = false) => {
    const gx = (x - near.x0) / st,
      gz = (z - near.z0) / st,
      hn = bil(hN, NW, NH, gx, gz),
      e = bil(E, NW, NH, gx, gz),
      ry = hn + bil(RY, NW, NH, gx, gz),
      open = cut ? 1 : 1 - smooth(0.6, 2.6, bil(TT, NW, NH, gx, gz));
    return hn + (clamp(hn, ry - 0.35 - Math.max(e - 0.9, 0) * 1.3, ry - 0.35 + Math.max(e - 1 - bil(WD, NW, NH, gx, gz), 0) * 2.4) - hn) * open;
  };
  const landAt = (x, z) => bil(hN, NW, NH, (x - near.x0) / st, (z - near.z0) / st); // the land as the laser saw it
  const shared = {
    ...U,
    tHn: val(ftex(hN, NW, NH)),
    tHm: val(ftex(hM, mid.w, mid.h)),
    tHf: val(ftex(hF, far.w, far.h)),
    tCo: val(tCo),
    uGn: val(new THREE.Vector4(near.x0, near.z0, 1 / near.st, 0)),
    uGm: val(new THREE.Vector4(mid.x0, mid.z0, 1 / mid.st, 0)),
    uGf: val(new THREE.Vector4(far.x0, far.z0, 1 / far.st, 0)),
    tNn: val(ntex(hN, NW, NH, st, cN, roadNear)),
    tNm: val(ntex(hM, mid.w, mid.h, mid.st, cM)),
    tNf: val(ntex(hF, far.w, far.h, far.st)),
    uLake: val(m.lake),
    tKaya: val(rock),
    tYosun: val(moss),
    tOt: val(grass),
    uLampC: val(new THREE.Vector3(0.86, 0.93, 1.0).multiplyScalar(0.95)),
  };
  // ---- the land: square grids around the camera, each twice as coarse as the one inside it
  const N = PHONE ? 64 : 128,
    c0 = PHONE ? 2 : 1,
    NL = PHONE ? 8 : 9,
    grid = new THREE.BufferGeometry();
  {
    const pos = new Float32Array((N + 1) * (N + 1) * 3),
      idx = new Uint32Array(N * N * 6);
    for (let j = 0, o = 0; j <= N; j++) for (let i = 0; i <= N; i++, o += 3) ((pos[o] = i), (pos[o + 2] = j));
    for (let j = 0, o = 0; j < N; j++)
      for (let i = 0; i < N; i++, o += 6) {
        const a = j * (N + 1) + i,
          b = a + N + 1;
        idx.set([a, b + 1, a + 1, a, b, b + 1], o);
      }
    grid.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    grid.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  const levels = [];
  for (let l = 0; l < NL; l++) {
    const u = {
        ...shared,
        uLv: val(new THREE.Vector4()),
        uIn: val(new THREE.Vector4(0, 0, -1, -1)),
        uMorph: val(new THREE.Vector2(N > 100 ? 0.72 : 0.66, N > 100 ? 0.92 : 0.86)),
      },
      mesh = new THREE.Mesh(
        grid,
        new THREE.ShaderMaterial({
          vertexShader: LAND_VS,
          fragmentShader: LAND_FS,
          uniforms: u,
        }),
      );
    mesh.frustumCulled = false;
    mesh.renderOrder = 0.1 + l * 0.01; // from the finest out: what lies under a finer grid is never shaded
    levels.push({ c: c0 << l, u });
    group.add(mesh);
  }
  // ---- lamps: for every metre of road the one before and the one after
  const lampPos = Array.from(lamps, (s) => S.at(s, 0, TUBE.lamp, new THREE.Vector3())),
    none = new THREE.Vector3(0, -1e5, 0),
    lampOf = (s) => {
      let k = 0;
      while (k < lamps.length && lamps[k] <= s) k++;
      const a = k > 0 && inT[clamp(Math.round(lamps[k - 1]), 0, L)] && s - lamps[k - 1] < 60 ? lampPos[k - 1] : none,
        b = k < lamps.length && lamps[k] - s < 60 ? lampPos[k] : none;
      return [a, b];
    },
    dayOf = (i) => (inT[i] ? Math.exp(-depth[i] / DAY) : 1);
  // ---- the road
  {
    // across the road, from the tar's edge outwards: the shoulder, then the bank as the land has it (a cut rising, a fill falling away); the last point dives under the land
    const OFF = [0, 0.9, 1.7, 2.6, 3.6, 4.8, 6.0, 6.5],
      C = OFF.length * 2 + 1,
      pos = new Float32Array((L + 1) * C * 3),
      sd = new Float32Array((L + 1) * C * 3),
      tt = new Float32Array((L + 1) * C * 2),
      l0 = new Float32Array((L + 1) * C * 3),
      l1 = new Float32Array((L + 1) * C * 3),
      idx = new Uint32Array(L * (C - 1) * 6);
    for (let i = 0; i <= L; i++) {
      const hw = half[i],
        [a, b] = lampOf(i);
      for (let c = 0; c < C; c++) {
        const o = i * C + c,
          k = Math.abs(c - OFF.length), // 0 the middle, 1 the tar's edge ...
          off = k ? OFF[k - 1] : -hw,
          d = Math.sign(c - OFF.length) * (hw + (inT[i] ? Math.min(off, TUBE.wall + 0.05 + off * 0.01) : off));
        S.at(i, d, 0, v3);
        if (inT[i]) {
          if (off > 0.9) v3.y -= 0.1 * off;
        } else if (off > 0.9) {
          v3.y = groundAt(v3.x, v3.z, true) - (off > 6.2 ? 1.6 : 0);
          // a cut into rock is blasted, not planed: nothing on it is flat or straight
          const up = v3.y - S.at(i, d, 0, v4).y,
            r = (vnoise(i * 0.31, c * 1.9) - 0.5) * 0.8 * smooth(0.8, 2.4, up) * (1 - smooth(3.6, 6, off));
          v3.x += Math.sign(d) * Math.cos(S.th[i]) * r;
          v3.z += Math.sign(d) * Math.sin(S.th[i]) * r;
        }
        pos.set([v3.x, v3.y, v3.z], o * 3);
        sd.set([i, d, hw], o * 3);
        tt.set([dayOf(i), inT[i] ? 1 : 0], o * 2);
        l0.set([a.x, a.y, a.z], o * 3);
        l1.set([b.x, b.y, b.z], o * 3);
      }
      if (i < L)
        for (let c = 0; c < C - 1; c++) {
          if (inT[i] !== inT[i + 1] && (c < OFF.length - 2 || c > OFF.length + 1)) continue; // the banks end at a tunnel's mouth: the rock face stands there
          const p = i * C + c,
            q = p + C;
          idx.set([p, p + 1, q + 1, p, q + 1, q], (i * (C - 1) + c) * 6);
        }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSD', new THREE.BufferAttribute(sd, 3));
    g.setAttribute('aT', new THREE.BufferAttribute(tt, 2));
    g.setAttribute('aL0', new THREE.BufferAttribute(l0, 3));
    g.setAttribute('aL1', new THREE.BufferAttribute(l1, 3));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    const [gn, gc, gs, gw] = m.grip,
      tGrip = new THREE.DataTexture(arr('grip', Uint8Array), gc, gn, THREE.RedFormat, THREE.UnsignedByteType);
    tGrip.minFilter = tGrip.magFilter = THREE.LinearFilter;
    tGrip.needsUpdate = true;
    const mesh = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        vertexShader: ROAD_VS,
        fragmentShader: ROAD_FS,
        uniforms: {
          ...shared,
          tGrip: val(tGrip),
          tTar: val(tar),
          uGrip: val(new THREE.Vector2(1 / gs, gw)),
        },
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -2,
      }),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = 0.3;
    group.add(mesh);
  }
  // ---- the tunnels: blasted rock, the first metres from each mouth lined with concrete; a lamp under the roof wherever the register has one
  const tubes = [],
    mesh5 = (o, vs, fs, uni, order) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(o.pos, 3));
      g.setAttribute('aSD', new THREE.Float32BufferAttribute(o.sd, 3));
      g.setAttribute('aT', new THREE.Float32BufferAttribute(o.tt, 2));
      g.setAttribute('aL0', new THREE.Float32BufferAttribute(o.l0, 3));
      g.setAttribute('aL1', new THREE.Float32BufferAttribute(o.l1, 3));
      g.setIndex(o.idx);
      g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: uni, side: THREE.DoubleSide }));
      mesh.frustumCulled = false;
      mesh.renderOrder = order;
      group.add(mesh);
      return mesh;
    },
    bag = () => ({ pos: [], sd: [], tt: [], l0: [], l1: [], idx: [] }),
    // a box along the road: at s, d metres right of its middle, h above it; half sizes along, across, up
    box = (o, s, d, h, la, lc, lh, sd, tt, yaw = 0) => {
      const p = S.path(s),
        base = o.pos.length / 3,
        c = S.at(s, d, h, new THREE.Vector3()),
        th = p.th + yaw,
        fx = Math.sin(th),
        fz = -Math.cos(th),
        rx = Math.cos(th),
        rz = Math.sin(th),
        [a, b] = lampOf(s);
      for (let k = 0; k < 8; k++) {
        const u = k & 1 ? la : -la,
          v = k & 2 ? lc : -lc,
          w = k & 4 ? lh : -lh;
        o.pos.push(c.x + fx * u + rx * v, c.y + w, c.z + fz * u + rz * v);
        o.sd.push(...sd);
        o.tt.push(...tt);
        o.l0.push(a.x, a.y, a.z);
        o.l1.push(b.x, b.y, b.z);
      }
      for (const q of [0, 1, 3, 0, 3, 2, 4, 6, 7, 4, 7, 5, 0, 4, 5, 0, 5, 1, 2, 3, 7, 2, 7, 6, 0, 2, 6, 0, 6, 4, 1, 5, 7, 1, 7, 3]) o.idx.push(base + q);
    };
  for (const t of m.tun) {
    const a = Math.max(0, Math.ceil(t.s0) - (t.s0 > 1 ? 1 : 0)),
      b = Math.min(L, Math.floor(t.s1) + 1),
      K = 17,
      o = bag();
    for (let i = a; i <= b; i++) {
      const p = S.path(i),
        cs = Math.cos(p.th),
        sn = Math.sin(p.th),
        dep = Math.max(0, Math.min(t.s0 > 1 ? i - t.s0 : 1e4, t.s1 - i)), // metres from the mouth
        raw = smooth(4.5, 8, dep), // the first metres are lined with concrete
        fw = half[i] + TUBE.wall + raw * (0.12 + 0.3 * (vnoise(i * 0.07, 3.3) - 0.5)),
        hc = TUBE.crown + raw * (0.1 + 0.45 * (vnoise(i * 0.06, 9.1) - 0.5)),
        hs = TUBE.spring,
        [la, lb] = lampOf(i);
      for (let k = 0; k < K; k++) {
        // left wall from below, over the arch, down the right wall
        let u, v;
        if (k < 2) ((u = -fw), (v = k ? 1.1 : -0.45));
        else if (k > K - 3) ((u = fw), (v = k === K - 1 ? -0.45 : 1.1));
        else {
          const an = Math.PI * (1 - (k - 2) / (K - 5));
          ((u = fw * Math.cos(an)), (v = hs + (hc - hs) * Math.sin(an)));
        }
        // blasted rock: nothing is flat or straight
        const rough = raw * ((vnoise(i * 0.21, k * 0.9) - 0.5) * 0.6 + (vnoise(i * 0.09 + 7, k * 0.5) - 0.5) * 0.5),
          cy = Math.max(v - hs, 0),
          r = Math.hypot(u, cy) || 1,
          n = (i - a) * K + k;
        v += (cy / r) * rough;
        u += (u / r) * rough;
        o.pos.push(p.x + u * cs, p.y + lerpA(bank, i) * clamp(u, -half[i] - 0.9, half[i] + 0.9) + v, p.z + u * sn);
        o.sd.push(i, k * 0.72, 0);
        o.tt.push(Math.exp(-dep / DAY), 1 - raw);
        o.l0.push(la.x, la.y, la.z);
        o.l1.push(lb.x, lb.y, lb.z);
        if (i < b && k < K - 1) o.idx.push(n, n + K, n + K + 1, n, n + K + 1, n + 1);
      }
    }
    // each mouth: the lining has a thickness, a face, and an outside (it stands free of the rock for its first steps)
    for (const [i0, dir] of [
      [a, 1],
      [b, -1],
    ]) {
      if (i0 < 2) continue;
      const ring = (i, grow) => {
        const p = S.path(i),
          cs = Math.cos(p.th),
          sn = Math.sin(p.th),
          fw = half[i] + TUBE.wall + grow,
          start = o.pos.length / 3,
          [la, lb] = lampOf(i);
        for (let k = 0; k < K; k++) {
          let u, v;
          if (k < 2) ((u = -fw), (v = k ? 1.1 : -0.45));
          else if (k > K - 3) ((u = fw), (v = k === K - 1 ? -0.45 : 1.1));
          else {
            const an = Math.PI * (1 - (k - 2) / (K - 5));
            ((u = fw * Math.cos(an)), (v = TUBE.spring + (TUBE.crown + grow - TUBE.spring) * Math.sin(an)));
          }
          o.pos.push(p.x + u * cs, p.y + lerpA(bank, i) * clamp(u, -half[i] - 0.9, half[i] + 0.9) + v, p.z + u * sn);
          o.sd.push(i, k * 0.72, 0);
          o.tt.push(1, 1);
          o.l0.push(la.x, la.y, la.z);
          o.l1.push(lb.x, lb.y, lb.z);
        }
        return start;
      };
      const face = [ring(i0, 0), ring(i0, 0.42)]; // the face of the ring
      for (let k = 0; k < K - 1; k++) o.idx.push(face[0] + k, face[1] + k, face[1] + k + 1, face[0] + k, face[1] + k + 1, face[0] + k + 1);
      let prev = ring(i0, 0.42);
      for (let j = 1; j <= 9; j++) {
        const cur = ring(i0 + dir * j, 0.42);
        for (let k = 0; k < K - 1; k++) o.idx.push(prev + k, cur + k, cur + k + 1, prev + k, cur + k + 1, prev + k + 1);
        prev = cur;
      }
    }
    // the rock each mouth is cut into: from the cut's own profile at the ring up to the hillside a few steps behind it, leaning back; the ring stands in its opening
    for (const [i0, dir] of [
      [a, 1],
      [b, -1],
    ]) {
      if (i0 < 2) continue;
      const p = S.path(i0),
        cs = Math.cos(p.th),
        sn = Math.sin(p.th),
        fx = Math.sin(p.th) * dir, // into the mountain
        fz = -Math.cos(p.th) * dir,
        hw = half[i0],
        ro = hw + TUBE.wall + 0.42,
        bk = lerpA(bank, i0),
        us = [],
        NV = 6,
        [la, lb] = lampOf(i0);
      for (let k = 0; k <= 16; k++) us.push([-ro + (2 * ro * k) / 16, 1]);
      for (const side of [-1, 1]) {
        us.push([side * ro, 0]);
        for (const off of [1.7, 2.6, 3.6, 4.8, 6]) us.push([side * (hw + off), 0]);
        for (let e = 7; e <= 20; e++) us.push([side * (hw + e), 0]);
      }
      us.sort((x, y) => x[0] - y[0] || (x[0] < 0 ? x[1] - y[1] : y[1] - x[1]));
      const base = o.pos.length / 3,
        tall = us.map(([u, ring]) => {
          const x = p.x + u * cs,
            z = p.z + u * sn,
            cutY = groundAt(x, z, true),
            w = ring ? 1 : smooth(0.15, 1.5, landAt(x, z) - cutY), // where the cut does not bite, there is no face
            bot = ring ? p.y + bk * clamp(u, -hw - 0.9, hw + 0.9) + TUBE.spring + (TUBE.crown + 0.42 - TUBE.spring) * Math.sqrt(Math.max(0, 1 - (u / ro) ** 2)) : cutY,
            top = Math.max(bot, bot + (landAt(x + fx * 2.8, z + fz * 2.8) - bot) * w),
            h = top - bot;
          for (let k = 0; k <= NV; k++) {
            const f = k / NV,
              y = bot + h * f,
              back = 1.4 * f * smooth(0, 2, h) - (vnoise(u * 0.4 + i0 * 0.37, y * 0.4) - 0.5) * 0.8 * Math.sin(Math.PI * f) * smooth(0.5, 3, h);
            o.pos.push(x + fx * back, y, z + fz * back);
            o.sd.push(i0, u, 0);
            o.tt.push(1, -1);
            o.l0.push(la.x, la.y, la.z);
            o.l1.push(lb.x, lb.y, lb.z);
          }
          return h;
        });
      for (let j = 0; j < us.length - 1; j++) {
        if (tall[j] < 0.02 && tall[j + 1] < 0.02) continue;
        for (let k = 0; k < NV; k++) {
          const A = base + j * (NV + 1) + k,
            B = A + NV + 1;
          if (dir > 0) o.idx.push(A, B, B + 1, A, B + 1, A + 1);
          else o.idx.push(A, B + 1, B, A, A + 1, B + 1);
        }
      }
    }
    for (const s of lamps) if (s > t.s0 + 1 && s < t.s1 - 1) box(o, s, 0, TUBE.lamp + 0.16, 0.55, 0.09, 0.05, [s, 0, 0], [0, 2]);
    const at = [];
    for (let i = a; i <= b; i += 40) at.push(S.px[i], S.pz[i]);
    at.push(S.px[b], S.pz[b]);
    tubes.push({ mesh: mesh5(o, TUBE_VS, TUBE_FS, { ...shared, tRock: val(rock) }, 0.05), a, b, at });
  }
  // ---- guard rails: a steel beam on wooden posts, where the register has them
  {
    const o = bag();
    for (const [at, n] of m.rails) {
      const q = new Float32Array(raw, at, n * 2),
        prof = [
          [0, 0.47],
          [-0.07, 0.55],
          [-0.02, 0.62],
          [-0.07, 0.69],
          [0, 0.77],
        ]; // the beam's shape, seen along it: metres towards the road, metres up
      let rows = 0,
        base = 0;
      for (let j = 0; j < n; j++) {
        const s = q[j * 2],
          d = q[j * 2 + 1];
        if (inT[clamp(Math.round(s), 0, L)]) {
          rows = 0; // nothing in the tunnels
          continue;
        }
        if (Math.abs(d) > half[clamp(Math.round(s), 0, L)] + 2.6) {
          rows = 0; // a rail the register has somewhere else (a side road, a bridge below)
          continue;
        }
        if (j && Math.abs(s - q[j * 2 - 2]) > 6) rows = 0; // a gap: a new length of rail
        const cur = o.pos.length / 3;
        const side = Math.sign(d),
          [la, lb] = lampOf(s);
        for (const [u, v] of prof) {
          S.at(s, d - side * u, v, v3);
          o.pos.push(v3.x, v3.y, v3.z);
          o.sd.push(s, v, 0);
          o.tt.push(1, 0);
          o.l0.push(la.x, la.y, la.z);
          o.l1.push(lb.x, lb.y, lb.z);
        }
        if (rows) for (let k = 0; k < 4; k++) o.idx.push(base + k, cur + k, cur + k + 1, base + k, cur + k + 1, base + k + 1);
        base = cur;
        rows++;
        if (j % 2 === 0) box(o, s, d + side * 0.07, 0.3, 0.06, 0.06, 0.42, [s, 0, 0], [1, 1]);
      }
    }
    mesh5(o, TUBE_VS, RAIL_FS, shared, 0.4);
  }
  // ---- the birches the laser saw, within reach of the road
  const uFrame = val(0);
  {
    const T = arr('trees'),
      n = T.length / 4,
      aI = new Float32Array(n * 4),
      aJ = new Float32Array(n * 4),
      aK = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const x = T[i * 4],
        z = T[i * 4 + 2],
        r = hash(i, 17),
        h = Math.min(T[i * 4 + 3], 21) * (0.92 + 0.3 * hash(i, 5)), // the laser sees the top twigs only now and then
        kind = r < 0.05 ? 7 : h < 4.5 ? 5 : h < 8.5 ? [3, 4, 6, 4][(r * 97) & 3] : [0, 1, 2, 6][(r * 131) & 3],
        fill = [0.95, 0.9, 0.86, 0.7, 0.62, 0.42, 0.8, 0.74][kind], // how much of its cell the tree takes
        H = h / fill;
      aI.set([x, groundAt(x, z) - 0.12, z, H], i * 4);
      aJ.set([(kind & 3) / 4, kind >> 2 ? 0.5 : 0, 0.25, 0.5], i * 4);
      aK.set([H * 0.5, hash(i, 3)], i * 2);
    }
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0]), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.setAttribute('aI', new THREE.InstancedBufferAttribute(aI, 4));
    g.setAttribute('aJ', new THREE.InstancedBufferAttribute(aJ, 4));
    g.setAttribute('aK', new THREE.InstancedBufferAttribute(aK, 2));
    g.instanceCount = n;
    const mesh = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({ vertexShader: TREE_VS, fragmentShader: TREE_FS, uniforms: { ...shared, tTree: val(trees), uFrame }, side: THREE.DoubleSide }),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = 0.5;
    group.add(mesh);
  }
  // ---- what changes with the camera
  let expo = 1;
  const dim = new THREE.Vector3(1, 1, 1);
  return {
    scenes: [
      {
        group,
        mats: [],
        update() {},
      },
    ],
    groundAt,
    // cam: the camera as it stands this frame; s: where the rider is. Returns how much the "film" must be opened up (tunnels) and the light on the rider
    late(cam, s, v, dt) {
      const x = cam.position.x,
        z = cam.position.z;
      levels.forEach((q, l) => {
        const k = 2 * q.c;
        q.u.uLv.value.set(q.c, Math.floor(x / k) * k, Math.floor(z / k) * k, N / 2);
        if (l) {
          const f = levels[l - 1].u.uLv.value,
            r = (N / 2) * f.x;
          q.u.uIn.value.set(f.y - r, f.z - r, f.y + r, f.z + r);
        }
      });
      for (const t of tubes) {
        let near = 1e9;
        for (let k = 0; k < t.at.length; k += 2) near = Math.min(near, Math.hypot(t.at[k] - x, t.at[k + 1] - z));
        t.mesh.visible = near < 1500;
      }
      uFrame.value = (uFrame.value + 1) % 1024;
      // the eye in the dark: slowly wider, at the mouth quickly narrow again
      const day = W.fv.dayAt(s - 3 + v * 0.35),
        want = 1 / clamp(day + 0.12, 0.12, 1);
      expo += (want - expo) * Math.min(1, dt * (want > expo ? 1.1 : 2.6));
      const here = W.fv.dayAt(s),
        lp = W.fv.lampAt(s),
        c = shared.uLampC.value;
      dim.set(here + c.x * lp * 1.6, here + c.y * lp * 1.6, here + c.z * lp * 1.6);
      return { expo, dim };
    },
  };
}
