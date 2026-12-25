// The ground: road and snow. Near the camera a fine grid (5 cm) that really bulges with banks, clods and drifts;
// further away the coarse terrain. Both share one shader, so there is no visible border.
import * as THREE from 'three';
import { COMMON } from './glsl.js';
import { LIT, IS_IZ, IS_H3, M as MAP } from './maps.js';
import { LAND_FS, filmUniforms } from './coast.js';
import { FLORA } from './flora.js';
import { ROCK_SHADOW } from './rocks.js';
import { COST } from './device.js';

const REACH = 16.5,
  DS = 0.3,
  DW = 64,
  DHALF = 8; // reach of the fine grid; resolution of the snow-tongue map

// ---- shared by the vertex and the fragment shader
const FIELD = /* glsl */ `
uniform sampler2D tDrift; uniform float uL; varying vec4 vR; // s, d, left edge, right edge
float mapS(float s) { s = abs(s); return s > uL ? 2. * uL - s : s; }
vec2 tongue(vec2 sd) { return textureLod(tDrift, vec2((sd.y + ${DHALF}.) / ${DHALF * 2}., (sd.x / ${DS} + .5) / float(textureSize(tDrift, 0).y)), 0.).rg; } // metres inside the drift, drift length there
// where the plough left its clods: a broken band beside the asphalt
float clodBand(float s, float o, float side) {
#ifdef H3
  return 0.;
#endif
  float g = N2(vec2(s * .0061, side * .21 + .4)).r * .6 + N2(vec2(s * .023, side * .37 + .1)).g * .4; return smoothstep(.12, .45, o) * smoothstep(3.0, 1.0, o) * smoothstep(.40, .62, g) + smoothstep(1.5, 4., o) * smoothstep(.62, .74, g) * .35; }
`;
const GRID_VS =
  COMMON +
  FIELD +
  /* glsl */ `
attribute vec3 aG; // metres ahead of the grid origin, d, column in the terrain table
uniform float uS0; uniform vec3 uPT; uniform sampler2D tPath, tRel, tEdge, tCr, tCl;
varying vec3 vW, vN; varying vec2 vT; varying float vReal, vLf;
#ifdef IZ
uniform sampler2D tSun; varying float vSv;
#endif
vec4 pathAt(float s) { float x = clamp((s - uPT.x) / uPT.y, 0., uPT.z - 1.01); int i = int(x); return mix(texelFetch(tPath, ivec2(i, 0), 0), texelFetch(tPath, ivec2(i + 1, 0), 0), x - float(i)); }
float relAt(float s, float c) { float x = clamp((s - uPT.x) / uPT.y, 0., uPT.z - 1.01); int i = int(x), j = int(c); vec2 f = vec2(c - float(j), x - float(i)); return mix(mix(texelFetch(tRel, ivec2(j, i), 0).r, texelFetch(tRel, ivec2(j + 1, i), 0).r, f.x), mix(texelFetch(tRel, ivec2(j, i + 1), 0).r, texelFetch(tRel, ivec2(j + 1, i + 1), 0).r, f.x), f.y); }
vec2 edgeAt(float s) { float x = min(mapS(s), uL - .6) * 2.; int i = int(x), W = textureSize(tEdge, 0).x; ivec2 a = ivec2(i % W, i / W), b = ivec2((i + 1) % W, (i + 1) / W); return mix(texelFetch(tEdge, a, 0).rg, texelFetch(tEdge, b, 0).rg, x - float(i)); }
float bank(float s, float d, vec2 e) {
#ifdef H3
  return 0.; // the land model has the real banks
#endif
  float o = max(max(e.x - d, d - e.y), 0.); return smoothstep(0., .8, o) * .13 + smoothstep(.7, 3.2, o) * .12 * (1. - smoothstep(5., 14., o)) + smoothstep(.1, 1.5, o) * .05 * sin(s * .9 + d) * sin(s * .37 - d * 1.3); }
float pile(vec2 sd) { return smoothstep(-.05, 1.1, tongue(vec2(mapS(sd.x), sd.y)).x) * .045; }
void main() {
  float s = uS0 + aG.x, d = aG.y; vec4 p = pathAt(s); vec2 e = edgeAt(s); float cs = cos(p.z), sn = sin(p.z); vR = vec4(s, d, e); vT = vec2(cs, sn);
  float h = relAt(s, aG.z) + bank(s, d, e) + pile(vec2(s, d));
  // slope of the big shapes; the small ones get theirs from the textures in the fragment shader
  float q = .12, ss = .5, dd = (bank(s, d + q, e) + pile(vec2(s, d + q)) - bank(s, d - q, e) - pile(vec2(s, d - q))) / (2. * q) + (relAt(s, min(aG.z + .5, float(textureSize(tRel, 0).x) - 1.1)) - relAt(s, max(aG.z - .5, 0.))) / max(.4, abs(d) * .16);
  float dl = (pathAt(s + ss).w + relAt(s + ss, aG.z) + bank(s + ss, d, edgeAt(s + ss)) + pile(vec2(s + ss, d)) - pathAt(s - ss).w - relAt(s - ss, aG.z) - bank(s - ss, d, edgeAt(s - ss)) - pile(vec2(s - ss, d))) / (2. * ss);
  vN = vec3(-dd * cs - dl * sn, 1., -dd * sn + dl * cs);
  float o = max(e.x - d, d - e.y), far = 1. - smoothstep(24., 90., aG.x), lod = clamp(log2(max(aG.x, 6.) / 6.) , 0., 5.); vec2 w = vec2(d * .98723 + s * .15932, s * .98723 - d * .15932);
  float edge = 1. - smoothstep(${(REACH - 3).toFixed(1)}, ${REACH.toFixed(1)}, abs(d)), off = smoothstep(.05, .7, o);
  h += far * edge * off * ((textureLod(tCr, w / 6., 3.5 + lod).b - .45) * .085 + (textureLod(tCr, w.yx / 17.3 + .31, 3.5 + lod).b - .45) * .16 * smoothstep(.8, 3., o));
#ifdef IZ
  h += far * edge * textureLod(tCl, vec2(s, d) / 3., 2.5 + lod).b * .035 * clodBand(s, o, d < 0. ? 0. : 1.);
#else
  h += far * edge * textureLod(tCl, vec2(s, d) / 3., 2.5 + lod).b * .11 * clodBand(s, o, d < 0. ? 0. : 1.);
#endif
  vec3 P = vec3(p.x + d * cs, p.w + h, p.y + d * sn); vLf = liftAt(P); P = warpP(P); vW = P; vReal = length(P - uCam); gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
#ifdef IZ
  vSv = texture(tSun, vec2((aG.z + .5) / 62., ((s - uPT.x) / uPT.y + .5) / uPT.z)).r;
#endif
}`;
const BASE_VS =
  COMMON +
  /* glsl */ `
attribute vec4 aR; attribute vec2 aT; varying vec4 vR; varying vec3 vW, vN; varying vec2 vT; varying float vReal, vLf;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main() { vR = aR; vT = aT; vN = normal;
#ifdef IZ
  vSv = aSv;
#endif
 vLf = liftAt(position); vec3 p = warpP(position); vW = p; vReal = length(p - uCam); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`;

// the skater's long shadow, on every map with a sun
const SHADOW = /* glsl */ `uniform sampler2D tShadow; uniform mat4 uShM; uniform vec4 uSh; // range of the shadow picture in metres, its width in metres, how dark, -
float ign_(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
// the skater's long shadow: where his outline, seen from the sun, covers the ground. It softens with the distance it has travelled.
float skShadow(vec3 wp) {
  vec4 q = uShM * vec4(wp, 1.); vec3 p = q.xyz * .5 + .5; if (p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1. || uSh.z <= 0.) return 0.;
  float a = ign_(gl_FragCoord.xy + uTime * 61.) * 6.2832, zb = 0., nb = 0.; mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
  for (int i = 0; i < 5; i++) { vec2 o = i == 0 ? vec2(0.) : rot * vec2(i < 3 ? 1. : -1., i % 2 == 0 ? 1. : -1.) * .014; float z = texture(tShadow, p.xy + o).r; if (z < p.z - .003 && z < .9995) { zb += z; nb += 1.; } }
  if (nb < .5) return 0.;
  float dist = (p.z - zb / nb) * uSh.x, rad = clamp(dist * .016, .006, .10) / uSh.y, sh = 0.;
  for (int i = 0; i < 8; i++) { float t = (float(i) + .5) / 8., r = sqrt(t), th = float(i) * 2.39996; vec2 o = rot * vec2(cos(th), sin(th)) * r * rad; float z = texture(tShadow, p.xy + o).r; sh += step(z, p.z - .003) * step(z, .9995); }
  return sh / 8. * uSh.z * exp(-dist * .028);
}
`;
const FS =
  COMMON +
  FIELD +
  FLORA +
  /* glsl */ `
uniform sampler2DArray tRoad; uniform sampler2D tAs, tCr, tCl, tGr, tSc; uniform float uHalf, uBias; uniform int uScene; uniform vec3 uAsp, uPaint;
varying vec3 vW, vN; varying vec2 vT; varying float vReal;
#ifdef IZ
varying float vSv;
${SHADOW}
// the edge posts stand in pairs about every 25 m (tPost: for every metre of road the post station before it and the one after); each throws a thin shadow, twelve times its height, away from the sun
uniform sampler2D tPost;
float postShadow(float s, float d, vec2 sunSD) {
  float len = .80 / max(uSun.y, .03) * length(sunSD), k = 0.; vec2 dir = -normalize(sunSD), st = texelFetch(tPost, ivec2(clamp(int(floor(s + 48.)), 0, 2047), 0), 0).rg;
  for (int i = 0; i < 2; i++) { float sp = i == 0 ? st.x : st.y;
    for (int j = 0; j < 2; j++) { vec2 r = vec2(s - sp, d - (j == 0 ? -3.41 : 3.41)); float al = dot(r, dir), pe = abs(r.x * dir.y - r.y * dir.x);
      float w = .05 + al * .011; k = max(k, smoothstep(w * 1.9, w * .5, pe) * smoothstep(-.02, .05, al) * smoothstep(len, len * .55, al) * exp(-al * .10)); } }
  return k;
}
#endif
void main() {
  float s = vR.x, d = vR.y, ss = mapS(s); vec2 sd = vec2(s, d); vec3 V = uCam - vW; float D = length(V); V /= D;
  vec2 gx = dFdx(sd), gy = dFdy(sd); float px = min(length(gx), length(gy)); // smallest side of a pixel on the ground, metres
  vec2 w = vec2(d * .98723 + s * .15932, s * .98723 - d * .15932);           // across the wind / along it
  float n1 = fbm(sd * .021), side = d < 0. ? 0. : 1.;
  float o = max(vR.z - d, d - vR.w) + (N2(vec2(s * .045, .3 + side * .4)).r - .5) * .34 + (N2(vec2(s * .31, .7 + side * .4)).g - .5) * .16; // metres outside the asphalt
  float bias = exp2(uBias), close = smoothstep(.030, .004, px), verge = smoothstep(-.10, .55, o); // close: 1 where stones and grains are larger than a pixel
  vec3 lat = vec3(vT.x, 0., vT.y), fwd = vec3(vT.y, 0., -vT.x), N0 = normalize(vN), sBase = lin(uNearSnow) * 1.07 * (1. + (n1 - .5) * .20);
#ifdef IZ
  sBase = vec3(.96, 1.10, 1.26) * (1. + (n1 - .5) * .14); vec2 sunSD = vec2(dot(uSun, fwd), dot(uSun, lat));
  gSun = vSv; gBack = backlit(V);
#ifndef NOSH
  gSun *= (1. - skShadow(vW)) * (1. - .7 * (D < 160. ? postShadow(s, d, sunSD) : 0.));
#endif
  ${ROCK_SHADOW}
#endif

  // ---- snow surface: calm on the road's edge, rougher outside
  vec4 cr = texture(tCr, w / 6., uBias), gr = texture(tGr, sd / .4, uBias); vec2 q1 = cr.xy * 2. - 1., q4 = gr.xy * 2. - 1.;
  float open = smoothstep(.2, 1.4, o), cm = 0., clb = 0., ao = mix(1., cr.a, .55) * mix(1., .55 + .45 * gr.a, close * .8);
  vec2 sl = vec2(q1.x * .98723 - q1.y * .15932, q1.x * .15932 + q1.y * .98723) * mix(.45, 1.15, open) + q4.yx * .55 * close; // x across, y along
  if (o > -.10) {
    vec2 wx = vec2(gx.x * .98723 - gx.y * .15932, gx.y * .98723 + gx.x * .15932) * bias / 17.3, wy = vec2(gy.x * .98723 - gy.y * .15932, gy.y * .98723 + gy.x * .15932) * bias / 17.3;
    vec4 cb = textureGrad(tCr, w.yx / 17.3 + .31, wx, wy), cl = textureGrad(tCl, sd / 3., gx / 3. * bias, gy / 3. * bias); vec2 q2 = cb.xy * 2. - 1., q3 = cl.xy * 2. - 1.;
    cm = clodBand(s, o, side) * smoothstep(.05, .30, cl.b + (gr.b - .5) * .1); clb = cl.b;
#ifdef IZ
    cm *= .3;   // nobody ploughs banks up here: the wind keeps the edge clean
#endif
 ao *= mix(1., cb.a, .45 * open) * mix(1., .35 + .65 * cl.a, cm);
    sl += vec2(-q2.x * .15932 + q2.y * .98723, q2.x * .98723 + q2.y * .15932) * 1.5 * open + q3.yx * 1.15 * cm; }
#ifdef IZ
  // what the wind has carved: ridges a foot wide and some metres long that lie along it, on longer swells. In this low sun every one of them has a lit and a blue side
  float bare = 0.; if (o > .15) {
    vec2 a = w * vec2(.42, .062), b = w * vec2(.115, .021) + .37; const float e = .10, f = .5; float ha = N2(a).g, hb = N2(b).g;
    vec2 g1 = vec2(N2(a + vec2(e * .42, 0.)).g - ha, N2(a + vec2(0., e * 6. * .062)).g - ha) * vec2(1. / e, 1. / (6. * e)) * .066, g2 = vec2(N2(b + vec2(f * .115, 0.)).g - hb, N2(b + vec2(0., f * 5. * .021)).g - hb) * vec2(1. / f, 1. / (5. * f)) * .23, gg = (g1 + g2) * smoothstep(.15, 1.6, o);
    sl += vec2(gg.x * .98723 - gg.y * .15932, gg.x * .15932 + gg.y * .98723);
    // here and there it has swept the ground clean: gravel and withered grass in strips along the road
    vec2 z = vec2(s * .0062, d * .052 + side * .5); float strip = N2(z).g * .45 + N2(z * vec2(2.3, 4.6) + .3).b * .33 + N2(z * vec2(7., 13.) + .6).b * .22; bare = smoothstep(.505, .60, strip + (ha - .5) * .12) * smoothstep(1.2, 3.2, o) * smoothstep(60., 24., o); }
#endif
  vec3 Ns = normalize(N0 + lat * sl.x + fwd * sl.y);
  vec3 snow = sBase * domeLight(Ns, sat(ao * 1.12)), c = mix(snow, snow * 1.10 + .02, cm * smoothstep(.25, .8, clb));
#ifdef IZ
  if (bare > .01) { vec4 v1 = textureGrad(tSc, sd / 9., gx / 9. * bias, gy / 9. * bias); float k = smoothstep(.40, .74, bare * .78 + (v1.b - .5) * .62 + (cr.b - .5) * .45 + (N2(sd * vec2(.35, 1.9)).b - .5) * .5) * bare; vec3 earth = mix(vec3(.050, .052, .056), vec3(.115, .088, .055), smoothstep(.45, .65, n1 + (v1.a - .5) * .4)) * (.45 + 1.1 * v1.a); c = mix(c, earth * domeLight(Ns, .7) * 1.2, k * .86); }
  { // crust and crystals mirror the low sun: a sheen at a glancing angle, and single glints close by
    vec3 Hs = normalize(V + uSun); float nh = max(dot(Ns, Hs), 0.), glint = N2(sd * 3.1 + V.xz * .7).r * N2(sd * 7.7 - V.zx * .9).g;
    c += uSunC * gSun * (pow(nh, 22.) * .075 + pow(nh, 7.) * .030 + smoothstep(.62, .78, glint) * pow(nh, 14.) * 1.6 * close) * sat(ao + .2); }
#endif

  // ---- road
  if (verge < 1.) {
    float lay = floor(ss / 82.); vec3 ru = vec3(d / uHalf * .5 + .5, (ss - lay * 82. + 1.6667) / 85.3333, lay); vec2 k2 = vec2(.5 / uHalf, 1. / 85.3333) * bias; float dir = (s < 0. ? -1. : 1.) * (abs(s) > uL ? -1. : 1.);
    vec3 R = textureGrad(tRoad, ru, vec2(gx.y, gx.x * dir) * k2, vec2(gy.y, gy.x * dir) * k2).rgb; vec4 as = textureGrad(tAs, sd / 1.6, gx / 1.6 * bias, gy / 1.6 * bias);
#ifdef IZ
    // the filmed road: how much snow lies on every few centimetres of it (0 bare wet tar ... 1 as white as the verge), square-root coded so that the dark tar keeps its shades
    // (no drawn snow tongues on this map: the film shows where the snow lies)
    float crisp = R.r + ((.5 - as.b) * .42 + (gr.b - .5) * .36 + (cr.b - .45) * .10) * close * 4. * R.r * max(1. - R.r, 0.);   // close by, finer than the film: frost lies between the stones and the crust breaks off in grains
    float loose = verge, film = crisp * crisp * 1.15, fill = max(film, loose);
#else
    vec2 tg = tongue(vec2(ss, d)); float te = (N2(vec2(s * .021, d * .10)).g - .5) * 1.3 + (N2(vec2(s * .09, d * .33)).b - .5) * .7 + (cr.b - .45) * 1.5;
    float tongueK = smoothstep(-.02, .10, tg.y) * smoothstep(-.12, .34, tg.x + te * .50 * tg.y), loose = max(verge, tongueK);
    float fill = max(R.r, loose); // how much snow lies here
#endif
    float t = fill + (.5 - as.b) * .50 * close * (1. - verge) + (gr.b - .5) * .30 * close + (cr.b - .45) * .22, wd = mix(.34, .10, close);
    float cov = max(smoothstep(.56 - wd, .56 + wd, t), smoothstep(.80, 1., loose));
    vec2 na = as.xy * 2. - 1.; vec3 Nr = normalize(N0 + (lat * na.y + fwd * na.x) * .85 * close);
#ifdef IZ
    // wet, icy tar: little light of its own, but it mirrors the bright horizon, the more the flatter you look, and it throws the sun back as a glittering path
    // the darkest tar on the film is the wettest and smoothest; greyer tar carries frost and grit
    float tone = mix(.60, 1.42, smoothstep(.0, .36, film)), nv = max(dot(Nr, V), 0.), rough = clamp(mix(.27, .12, smoothstep(.75, 1.15, 2. - tone)) + (as.b - .5) * .10 * close + (N2(sd * .9).g - .5) * .10, .08, .5), a2 = rough * rough;
    vec3 asph = lin(uAsp) * mix(1., .35 + as.a * 2.55, .85 * close + .10) * mix(1., tone, .7) * domeLight(Nr, mix(1., .55 + .6 * as.b, close));
    vec3 rf = reflect(-V, Nr), env = textureLod(uPano, panoUV(normalize(vec3(rf.x, max(rf.y, .02), rf.z))), 0.).rgb; float F = .035 + .965 * pow(1. - nv, 5.);
    // the sun's path: the stones of the tar tilt every way, so the path is broad (twice the mirror's roughness and more) and made of single flashes
    float rs = clamp(rough * .55 + .12, .16, .30), s2_ = rs * rs; vec3 Hh = normalize(V + uSun); float nh = max(dot(Nr, Hh), 0.), q_ = nh * nh * (s2_ - 1.) + 1., Dg = s2_ / (PI * q_ * q_);
    float spark = .22 + 1.9 * N2(sd * 2.3 + V.xz * 1.9).r * N2(sd * 5.9 - V.zx * 1.3).b * 2.;   // ice crystals and wet grit: single flashes
    // the film looked down this road the way the game does, so its picture of the road is the light itself: that much of what the white verge throws back, grain by grain
    float grain = R.r - textureLod(tRoad, ru, 3.5).r;   // what stands out of the crust
    vec3 seen = sBase * domeLight(N0, 1.) * max(film * 2.25 / (1. + .95 * film), .045) * exp(2.5 * grain) * mix(1., .35 + as.a * 2.55, (.80 * close + .10) * smoothstep(.62, .22, film));
    asph = mix(asph + env * F * (1. - rough) * (1. - rough) * .40, seen, .85) + uSunC * gSun * (Dg * F / (4. * max(nv, .06)) * .034 * spark * exp(6. * grain)) * smoothstep(-.02, .07, dot(N0, uSun));
#else
    // the film looked down this road the way the game does: every grade between wet tar and snow is its own (measured on three frames: lightness 35 for the darkest tar, 65 for the whitest track, 73 for the verge)
    float fr = clamp(R.r + ((.5 - as.b) * .30 + (gr.b - .5) * .26) * close * 4. * R.r * (1. - R.r), 0., 1.), ra = (51. + 30. * pow(fr, .65)) / 89.;
    vec3 asph = lin(uAsp) * mix(1., .35 + as.a * 2.55, .85 * close + .10) * mix(1., R.b * 2., .9) * (domeLight(Nr, mix(1., .55 + .6 * as.b, close)) * .9 + .1),
      seen = sBase * mix(vec3(1.), domeLight(N0, 1.), .8) * ra * ra * ra * mix(vec3(1.015, 1., .985), vec3(1.), fr) * mix(1., R.b * 2., .9) * mix(1., .35 + as.a * 2.55, (.45 * close + .05) * smoothstep(.6, .1, fr));
    asph = mix(asph, seen, .88);
#endif
    asph = mix(asph, mix(lin(uPaint), vec3(dot(lin(uPaint), vec3(.3, .6, .1))), .28) * (.58 + .38 * as.b), R.g * smoothstep(.12, .40, as.b + .25 - R.r * .5) * .88);
    #ifdef IZ
    vec3 packed_ = sBase * domeLight(normalize(N0 + (lat * sl.x + fwd * sl.y) * .6), sat(ao * 1.1)) * mix(.86, .97, smoothstep(.5, 1., fill));
#else
    vec3 packed_ = sBase * mix(vec3(1.), domeLight(normalize(N0 + (lat * sl.x + fwd * sl.y) * .6), sat(ao * 1.1)), .8) * mix(.86, .97, smoothstep(.5, 1., fill)); // driven-over snow is a little greyer
#endif
    cov *= mix(.45, 1., loose);
#ifndef IZ
    float nv = max(dot(Nr, V), 0.); vec3 rf = reflect(-V, Nr); asph += lin(textureLod(uPano, panoUV(normalize(vec3(rf.x, max(rf.y, .06), rf.z))), 0.).rgb) * (.03 + .55 * pow(1. - nv, 5.)) * .07;
#endif
    c = mix(asph, mix(packed_, c, loose), cov); }

  // ---- heather and grass on the snow (the bigger plants stand on the same spots, plants.js)
#ifndef IZ
  if (o > 2.) {
    vec2 gw = growth(uScene, sd); float amt = max(gw.x, gw.y * .74);
    if (amt > .02) {
      vec4 v1 = textureGrad(tSc, sd / 12., gx / 12. * bias, gy / 12. * bias), v2 = textureGrad(tSc, sd.yx / 31. + .37, gx.yx / 31. * bias, gy.yx / 31. * bias); float tone = N2(sd * vec2(.12, .21) + .2).g, bit = N2(sd * vec2(.61, .83)).b;
      float f = v1.b * .62 + v2.b * .42, th = mix(1.02, uScene == 0 ? .34 : .16, amt) - .08 * (1. - V.y) * amt, speck = (bit - .5) * .40 + (tone - .5) * .22 + (N2(sd * vec2(1.7, 2.3) + .4).g - .5) * .22 * smoothstep(.10, .02, px), vm = smoothstep(th - .03, th + .14, f + speck) * smoothstep(.02, .12, amt) * (uScene == 0 ? .82 : .94);
      vec3 v = uScene == 0 ? (d > 0. ? mix(vec3(.28, .262, .262), vec3(.50, .458, .415), gw.x) : vec3(.27, .225, .23)) : uScene == 1 ? mix(vec3(.30, .26, .28), vec3(.235, .155, .155), gw.x) : vec3(.245, .245, .275);
      c *= 1. - .22 * smoothstep(th - .34, th, f) * smoothstep(.02, .12, amt); c = mix(c, lin(v) * (.55 + .9 * tone) * (.45 + 1.5 * mix(v2.a * .5 + bit * .3, v1.a, .35 + .65 * smoothstep(.05, .01, px))), vm * smoothstep(2., 5., o)); } }
  c = dis(c);
  gl_FragColor = vec4(OUT(atmos(c, vW, vReal)), 1.);
#else
  gl_FragColor = vec4(atmos(c, vW, vReal), 1.);
#endif
}`;

export function makeGround(W, U, M, road, side) {
  const m = W.meta,
    C = m.cols,
    near = THREE.NearestFilter;
  const tex = (a, w, h, f, t) => {
    const x = new THREE.DataTexture(a, w, h, f, t);
    x.minFilter = x.magFilter = near;
    x.needsUpdate = true;
    return x;
  };
  // snow tongues baked into a map: metres inside the drift and its local length
  const DN = Math.ceil((m.L + 40) / DS),
    dm = new Uint16Array(DN * DW * 2),
    hf = THREE.DataUtils.toHalfFloat;
  for (let i = 0; i < DN; i++)
    for (let j = 0; j < DW; j++) {
      const [f, r] = W.tongueField(i * DS, -DHALF + ((j + 0.5) * DHALF * 2) / DW);
      dm[(i * DW + j) * 2] = hf(f);
      dm[(i * DW + j) * 2 + 1] = hf(r);
    }
  const tDrift = new THREE.DataTexture(dm, DW, DN, THREE.RGFormat, THREE.HalfFloatType);
  tDrift.minFilter = tDrift.magFilter = THREE.LinearFilter;
  tDrift.needsUpdate = true;
  const en = W.edge.length / 2,
    ew = 1024,
    eh = Math.ceil(en / ew),
    ed = new Float32Array(ew * eh * 2);
  ed.set(W.edge);
  const tEdge = tex(ed, ew, eh, THREE.RGFormat, THREE.FloatType);
  // Iceland's post stations, for the posts' shadows: per metre of road (from s = -48) the station before and the one after
  const ps = (W.extra || {}).posts || [],
    pd = new Float32Array(2048 * 2);
  for (let i = 0, k = 0; i < 2048; i++) {
    const s = i - 47.5;
    while (k < ps.length && ps[k] <= s) k++;
    pd[i * 2] = k ? ps[k - 1] : -1e4;
    pd[i * 2 + 1] = k < ps.length ? ps[k] : 1e4;
  }
  const tPost = tex(pd, 2048, 1, THREE.RGFormat, THREE.FloatType);
  // ---- fine grid: rows get coarser with distance, columns too; the last row of each level snaps to the next one
  const pos = [];
  {
    let d = 0;
    const st = [];
    while (d < REACH) {
      const q = d < 2.2 ? 0.275 : (d < 5 ? 0.07 : d < 8.5 ? 0.125 : 0.25) * (COST.grid > 1 ? 1.4 : 1);
      st.push(q);
      d += q;
    }
    while (st.length % 8) st.push(0.25);
    d = 0;
    pos.push(0);
    for (const q of st) {
      d += q;
      pos.push(d);
    }
    const k = REACH / d;
    for (let i = 0; i < pos.length; i++) pos[i] *= k;
  }
  const D = [
      ...pos
        .slice(1)
        .reverse()
        .map((x) => -x),
      ...pos,
    ],
    cc = (d) => {
      let j = 0;
      while (j < C.length - 2 && C[j + 1] < d) j++;
      return j + Math.min(1, Math.max(0, (d - C[j]) / (C[j + 1] - C[j])));
    };
  const SNAP = 0.8 * COST.grid, // the grid moves on in these steps, so that its points stay where they are on the road
    levels = [
      [1.6, 12.8, SNAP / 16, 1],
      [12.8, 32, SNAP / 8, 2],
      [32, 64, SNAP / 4, 4],
      [64, 128, SNAP / 2, 8],
      [128, 256, SNAP, 8],
    ],
    g = [],
    ix = [];
  levels.forEach(([a, b, st, sk], L) => {
    const rows = Math.round((b - a) / st),
      nx = L + 1 < levels.length ? levels[L + 1][3] : sk,
      base = g.length / 3,
      id = [];
    for (let i = 0; i < D.length; i += sk) id.push(i);
    const nc = id.length;
    for (let r = 0; r <= rows; r++)
      for (const i of id) {
        const j = r === rows && i % nx ? i - (i % nx) : i;
        g.push(a + r * st, D[j], cc(D[j]));
      }
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < nc - 1; c++) {
        const q = base + r * nc + c;
        ix.push(q, q + 1, q + nc, q + 1, q + nc + 1, q + nc);
      }
  });
  const grid = new THREE.BufferGeometry();
  grid.setAttribute('aG', new THREE.BufferAttribute(new Float32Array(g), 3));
  grid.setAttribute('position', grid.getAttribute('aG'));
  grid.setIndex(new THREE.BufferAttribute(new Uint32Array(ix), 1));
  const END = 256;
  const PAINT = new THREE.Vector3(0.6, 0.42, 0.28),
    ASP = MAP.ASP,
    [across, along] = MAP.windDir,
    wind = (x) => x.replaceAll('.98723', across.toFixed(4)).replaceAll('.15932', along.toFixed(4)), // the snow's ripples and streaks lie along this map's wind
    [gridVS, baseVS, fragFS] = [GRID_VS, BASE_VS, IS_H3 ? LAND_FS(COMMON, FIELD, SHADOW) : FS].map(wind);
  const scenes = W.scenes.map((S, k) => {
    const pa = new Float32Array(S.n * 4);
    for (let i = 0; i < S.n; i++) pa.set([S.px[i], S.pz[i], S.th[i], S.yr[i]], i * 4);
    const un = {
      ...U,
      tDrift: { value: tDrift },
      uL: { value: m.L },
      uHalf: { value: W.half },
      uScene: { value: k },
      tRoad: { value: road },
      tAs: { value: M.asphalt },
      tCr: { value: M.crust },
      tCl: { value: M.clods },
      tGr: { value: M.grain },
      tSc: { value: M.scrub },
      uAsp: { value: new THREE.Vector3(...ASP[k]) },
      uPaint: { value: PAINT },
    };
    if (LIT) Object.assign(un, { tShadow: U.tShadow, uShM: U.uShM, uSh: U.uSh });
    if (IS_H3) {
      const v4 = (g) => ({ value: new THREE.Vector4(...g) });
      Object.assign(un, filmUniforms(m, side), {
        tRoad: { value: road.light },
        tRoadC: { value: road.colour },
        tFine: { value: road.fine },
        uRG: v4(m.yol.g),
        uRCG: v4(m.yrn.g),
        uHalf: { value: m.yol.half },
        uSeaY: { value: m.sea },
      });
    }
    if (IS_IZ) {
      // how much sun every point of the strip gets (the land's own shadow, baked), and the skater's shadow picture
      const sun = new THREE.DataTexture(S.sv, C.length, S.n, THREE.RedFormat, THREE.UnsignedByteType);
      sun.minFilter = sun.magFilter = THREE.LinearFilter;
      sun.unpackAlignment = 1;
      sun.needsUpdate = true;
      Object.assign(un, { tSun: { value: sun }, tPost: { value: tPost } });
    }
    const uS0 = { value: 0 };
    const gm = new THREE.ShaderMaterial({
      vertexShader: gridVS,
      fragmentShader: fragFS,
      uniforms: {
        ...un,
        uS0,
        uPT: { value: new THREE.Vector3(S.s0, S.step, S.n) },
        tPath: { value: tex(pa, S.n, 1, THREE.RGBAFormat, THREE.FloatType) },
        tRel: { value: tex(S.rel, C.length, S.n, THREE.RedFormat, THREE.FloatType) },
        tEdge: { value: tEdge },
      },
    });
    const bm = new THREE.ShaderMaterial({ vertexShader: baseVS, fragmentShader: fragFS, uniforms: un });
    const group = new THREE.Group(),
      fine = new THREE.Mesh(grid, gm);
    fine.frustumCulled = false;
    group.add(fine);
    // coarse terrain: a strip under the road (only drawn beyond the fine grid) and the open land on both sides
    const parts = [
      C.map((x, i) => [x, i]).filter((q) => Math.abs(q[0]) <= REACH),
      C.map((x, i) => [x, i]).filter((q) => q[0] <= -REACH),
      C.map((x, i) => [x, i]).filter((q) => q[0] >= REACH),
    ].map((sel, part) => {
      const nc = sel.length,
        p = new Float32Array(S.n * nc * 3),
        a = new Float32Array(S.n * nc * 4),
        t = new Float32Array(S.n * nc * 2),
        sv = IS_IZ ? new Float32Array(S.n * nc) : null,
        id = [];
      for (let r = 0; r < S.n; r++) {
        const s = S.s0 + r * S.step,
          th = S.th[r],
          [eL, eR] = W.edges(s);
        sel.forEach(([d, j], c) => {
          const o = r * nc + c;
          p.set([S.px[r] + d * Math.cos(th), S.yr[r] + S.rel[r * C.length + j] + S.bank(s, d) - (part === 0 ? 0.012 : 0), S.pz[r] + d * Math.sin(th)], o * 3);
          a.set([s, d, eL, eR], o * 4);
          t.set([Math.cos(th), Math.sin(th)], o * 2);
          if (sv) sv[o] = S.sv[r * C.length + j] / 255;
          if (r < S.n - 1 && c < nc - 1) id.push(o, o + 1, o + nc, o + 1, o + nc + 1, o + nc);
        });
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
      geo.setAttribute('aR', new THREE.BufferAttribute(a, 4));
      geo.setAttribute('aT', new THREE.BufferAttribute(t, 2));
      if (sv) geo.setAttribute('aSv', new THREE.BufferAttribute(sv, 1));
      geo.setIndex(id);
      geo.computeVertexNormals();
      const me = new THREE.Mesh(geo, bm);
      me.frustumCulled = false;
      group.add(me);
      return { me, row: (nc - 1) * 6 };
    });
    const range = (q, a, b) => {
      a = Math.min(Math.max(Math.floor(a), 0), S.n - 1);
      b = Math.min(Math.max(Math.ceil(b), a), S.n - 1);
      q.me.geometry.setDrawRange(a * q.row, (b - a) * q.row);
    };
    // sc: camera position along the road
    const update = (sc, view) => {
      uS0.value = Math.floor(sc / SNAP) * SNAP;
      const r = (x) => (x - S.s0) / S.step;
      range(parts[0], r(uS0.value + END - 0.1), r(sc + view));
      range(parts[1], r(sc - 6), r(sc + view));
      range(parts[2], r(sc - 6), r(sc + view));
    };
    return { group, update, mats: [gm, bm] };
  });
  return { scenes, verts: g.length / 3, tris: ix.length / 3 };
}
