// Where heather, scrub and dry grass grow. The ground shader paints the small and distant growth, plants.js stands the bigger plants
// on exactly the same places: both use the two functions below (once in GLSL, once in JavaScript - keep them equal).
import { smooth } from './util.js';
import { fbm, tap } from './noise.js';

export const FLORA = /* glsl */ `
// x: dense patches (scrub belt, straw), y: scattered growth. 0..1
vec2 growth(int k, vec2 sd) {
  float d = sd.y, a = abs(d), m = fbm(sd * vec2(.0085, .026) + .6), n = N2(sd * vec2(.021, .034) + .13).g, belt = 0., loose = 0.;
  if (k == 0) { belt = d > 0. ? smoothstep(8., 12., d) * smoothstep(50., 26., d) * smoothstep(.50, .62, m) : smoothstep(11., 17., a) * smoothstep(80., 34., a) * smoothstep(.555, .64, m); loose = smoothstep(13., 34., a) * smoothstep(.40, .72, n * .7 + m * .3) * .62; }
  else if (k == 1) { belt = smoothstep(8.5, 11.5, d) * smoothstep(48., 28., d) * smoothstep(.43, .53, m); loose = smoothstep(9., 26., a) * smoothstep(.36, .70, n * .7 + m * .3) * (d > 0. ? .74 : .60); }
  else loose = smoothstep(9., 24., a) * smoothstep(.38, .74, n * .65 + m * .35) * .66;
  return vec2(belt, loose);
}
`;
export function growth(k, s, d) {
  const a = Math.abs(d),
    m = fbm(s * 0.0085 + 0.6, d * 0.026 + 0.6),
    n = tap(s * 0.021 + 0.13, d * 0.034 + 0.13, 1);
  let belt = 0,
    loose = 0;
  const sm = (e0, e1, x) => (e0 < e1 ? smooth(e0, e1, x) : 1 - smooth(e1, e0, x));
  if (k === 0) {
    belt = d > 0 ? sm(8, 12, d) * sm(50, 26, d) * sm(0.5, 0.62, m) : sm(11, 17, a) * sm(80, 34, a) * sm(0.555, 0.64, m);
    loose = sm(13, 34, a) * sm(0.4, 0.72, n * 0.7 + m * 0.3) * 0.62;
  } else if (k === 1) {
    belt = sm(8.5, 11.5, d) * sm(48, 28, d) * sm(0.43, 0.53, m);
    loose = sm(9, 26, a) * sm(0.36, 0.7, n * 0.7 + m * 0.3) * (d > 0 ? 0.74 : 0.6);
  } else loose = sm(9, 24, a) * sm(0.38, 0.74, n * 0.65 + m * 0.35) * 0.66;
  return [belt, loose];
}
