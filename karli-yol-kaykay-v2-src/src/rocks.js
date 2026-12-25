// Iceland: stones of the lava field showing through the snow. They stand on a grid laid along the sun's direction, one stone at most to a cell,
// so that each stone's long shadow stays inside its own cell: the ground shader finds the stone of a cell (and draws its shadow) with the same
// arithmetic that puts the stone itself there, here. Both read the noise image's bytes, texel by texel, so they agree exactly.
import { texel } from './noise.js';

const CX = 4.4,
  CY = 1.5; // a cell: metres along the sun, metres across
const smooth = (a, b, x) => {
  x = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return x * x * (3 - 2 * x);
};
const mod = (a, n) => ((a % n) + n) % n;

// the stone of cell (i, j): where it stands in the cell, how big it is, and the number that decides whether it is there at all
function cell(i, j) {
  const [r, g, b] = texel(mod(i * 37 + 11, 512), mod(j * 59 + 23, 512)),
    u = [
      ((31 * r + 17 * g + 7 * b) % 97) / 97,
      ((13 * r + 29 * g + 53 * b) % 89) / 89,
      ((7 * r + 3 * g + 41 * b) % 83) / 83,
      ((19 * r + 47 * g + 5 * b) % 79) / 79,
    ];
  return { u, a: CX - 0.3 - 0.55 * u[1], b: 0.3 + (CY - 0.6) * u[2], r: 0.05 + 0.14 * u[3] * u[3] };
}
// how likely a stone is at this place: a few here and there, many in patches, more on the lava at the start; none on the road or right beside it
const chance = (x, z, s, d, out) =>
  (0.035 +
    0.4 * smooth(0.56, 0.74, texel(mod(Math.floor(x * 0.11), 512), mod(Math.floor(z * 0.11), 512))[1] / 255) +
    0.3 * smooth(520, 300, s) * (d < 0 ? 1 : 0.4)) *
  smooth(1.1, 2.4, out) *
  (Math.abs(d) < 75 ? 1 : 0);

// the same in the ground shader: gSun is dimmed where a stone's shadow lies. Needs vW, s, d, lat, fwd, vR, o and D of ground.js.
export const ROCK_SHADOW = /* glsl */ `
  if (o > .2 && D < 170.) {
    const vec2 RC = vec2(${CX.toFixed(1)}, ${CY.toFixed(1)}); vec2 sg = normalize(uSun.xz), tg = vec2(-sg.y, sg.x), P = vec2(dot(vW.xz, sg), dot(vW.xz, tg)), ci = floor(P / RC);
    vec3 b = floor(texelFetch(uNoise, ivec2(mod(ci * vec2(37., 59.) + vec2(11., 23.), 512.)), 0).rgb * 255. + .5);
    vec4 u = fract(vec4(dot(b, vec3(31., 17., 7.)) / 97., dot(b, vec3(13., 29., 53.)) / 89., dot(b, vec3(7., 3., 41.)) / 83., dot(b, vec3(19., 47., 5.)) / 79.));
    vec2 c0 = vec2(RC.x - .30 - .55 * u.y, .30 + (RC.y - .60) * u.z), q = P - ci * RC - c0, wo = sg * q.x + tg * q.y, sw = sg * (ci.x * RC.x + c0.x) + tg * (ci.y * RC.y + c0.y);
    float ds = d - dot(wo, lat.xz), s_ = s - dot(wo, fwd.xz), os = max(vR.z - ds, ds - vR.w);   // the stone's own place along and across the road
    float p = (.035 + .40 * smoothstep(.56, .74, texelFetch(uNoise, ivec2(mod(floor(sw * .11), 512.)), 0).g) + .30 * smoothstep(520., 300., s_) * (ds < 0. ? 1. : .4)) * smoothstep(1.1, 2.4, os) * step(abs(ds), 75.);
    if (u.x < p) { float r = .05 + .14 * u.w * u.w, t = -q.x / (r * 10.5), wd = r * mix(1.05, .3, sat(t));
      gSun *= 1. - .92 * smoothstep(wd, wd * .4, abs(q.y)) * step(q.x, r * .5) * smoothstep(1., .7, t) * mix(1., .6, sat(t)) * smoothstep(170., 90., D); } }
`;

// every stone within 75 m of the road: [x, y, z, radius, turn, three scales, distance along the road]
export function rocks(W, S, sun) {
  const L = Math.hypot(sun.x, sun.z),
    sg = [sun.x / L, sun.z / L],
    tg = [-sg[1], sg[0]],
    s1 = S.s0 + (S.n - 4) * S.step,
    out = [];
  let lo = [1e9, 1e9],
    hi = [-1e9, -1e9];
  for (let i = 0; i < S.n; i++) {
    const p = [S.px[i] * sg[0] + S.pz[i] * sg[1], S.px[i] * tg[0] + S.pz[i] * tg[1]];
    for (const k of [0, 1]) {
      lo[k] = Math.min(lo[k], p[k] - 80);
      hi[k] = Math.max(hi[k], p[k] + 80);
    }
  }
  const p3 = { x: 0, y: 0, z: 0, set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } }; // prettier-ignore
  for (let j = Math.floor(lo[1] / CY); j <= hi[1] / CY; j++)
    for (let i = Math.floor(lo[0] / CX); i <= hi[0] / CX; i++) {
      const c = cell(i, j);
      if (c.u[0] >= 0.735) continue; // more than the chance can ever be
      const a = i * CX + c.a,
        b = j * CY + c.b,
        x = sg[0] * a + tg[0] * b,
        z = sg[1] * a + tg[1] * b;
      // nearest point of the road: coarse search, fine search, then the foot of the perpendicular
      let bi = 0,
        bd = 1e18;
      for (let k = 0; k < S.n; k += 8) {
        const q = (x - S.px[k]) ** 2 + (z - S.pz[k]) ** 2;
        if (q < bd) [bd, bi] = [q, k];
      }
      if (bd > 90 * 90) continue;
      for (let k = Math.max(0, bi - 8), e = Math.min(S.n - 1, bi + 8); k <= e; k++) {
        const q = (x - S.px[k]) ** 2 + (z - S.pz[k]) ** 2;
        if (q < bd) [bd, bi] = [q, k];
      }
      let s = S.s0 + bi * S.step,
        p = S.path(s);
      for (let k = 0; k < 3; k++) {
        s += (x - p.x) * Math.sin(p.th) - (z - p.z) * Math.cos(p.th);
        p = S.path(s);
      }
      const d = (x - p.x) * Math.cos(p.th) + (z - p.z) * Math.sin(p.th);
      if (s < S.s0 + 6 || s > s1) continue;
      const [e0, e1] = W.edges(s);
      if (c.u[0] >= chance(x, z, s, d, Math.max(e0 - d, d - e1))) continue;
      const y = S.at(s, d, 0, p3).y,
        v = c.u;
      out.push([x, y, z, c.r, v[1] * 6.283, 1 + 0.5 * v[2], 0.6 + 0.3 * v[1], 0.85 + 0.45 * v[0] * 1.36, s]);
    }
  return out;
}
