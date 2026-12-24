// Close-up surface textures, drawn once by the graphics card while loading (nothing to download):
// asphalt with real stone chips, wind-packed snow, ploughed clods and snow grain. All tile without a seam.
// Result of each: RG normal, B height, A = brightness (asphalt) or openness to the sky (snow).
import * as THREE from 'three';
import { COST } from './device.js';

const LIB = /* glsl */ `
precision highp float; precision highp int; in vec2 vUv; out vec4 oC;
uvec3 pcg(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v; }
vec3 h3(ivec2 p, int per, int seed) { p = ivec2(p.x - per * int(floor(float(p.x) / float(per))), p.y - per * int(floor(float(p.y) / float(per)))); return vec3(pcg(uvec3(p, seed))) / 4294967295.; }
float vn(vec2 u, int per, int seed) { vec2 p = u * float(per), i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.); ivec2 c = ivec2(i);
  return mix(mix(h3(c, per, seed).x, h3(c + ivec2(1, 0), per, seed).x, f.x), mix(h3(c + ivec2(0, 1), per, seed).x, h3(c + ivec2(1, 1), per, seed).x, f.x), f.y); }
float fb(vec2 u, int per, int oct, int seed) { float a = .5, s = 0., t = 0.; for (int i = 0; i < oct; i++) { s += a * vn(u, per, seed + i); t += a; a *= .5; per *= 2; } return s / t; }
// closest chip of a jittered grid: each chip is a random convex polygon. returns 0 in its middle, 1 on its rim
float chip(vec2 u, int per, int seed, float density, vec2 rad, out vec3 id) { vec2 p = u * float(per), i = floor(p), f = p - i; float best = 9.; id = vec3(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 c = ivec2(i) + ivec2(x, y); vec3 r = h3(c, per, seed), q = h3(c, per, seed + 71); if (r.z > density) continue; vec2 v = vec2(x, y) + .5 + (r.xy - .5) * .8 - f; float R = mix(rad.x, rad.y, q.x), m = 0., a0 = q.y * 6.2832;
    for (int k = 0; k < 6; k++) { float a = a0 + (float(k) + (fract(q.z * 13.7 + float(k) * .618) - .5) * .8) * 1.0472; m = max(m, dot(v, vec2(cos(a), sin(a))) / (R * (.72 + .5 * fract(q.x * 7.3 + float(k) * .414)))); }
    if (m < best) { best = m; id = q; } } return best; }
`;
const ASPHALT =
  LIB +
  /* glsl */ `
void main() { vec2 u = vUv; float n1 = fb(u, 24, 4, 11), n2 = vn(u, 900, 5), n3 = vn(u, 420, 6);
  float h = .16 + .12 * n3 + .06 * n2, al = .115 + .05 * n3 + .05 * n2; vec3 id; vec2 w = u + (vec2(vn(u, 300, 1), vn(u, 300, 2)) - .5) * .0016;
  for (int L = 0; L < 3; L++) { int per = L == 0 ? 430 : L == 1 ? 215 : 128; float den = L == 0 ? .85 : L == 1 ? .80 : .66; float m = chip(w, per, 100 + L * 9, den, L == 2 ? vec2(.36, .62) : vec2(.34, .60), id); float k = smoothstep(1.04, .86, m); if (k <= 0.) continue;
    float tone = .20 + .15 * id.z + .035 * (n1 - .5); if (id.x > .90) tone = .46 + .18 * id.y; if (id.y < .12) tone = .11; tone *= .90 + .20 * n2; float top = (L == 0 ? .40 : L == 1 ? .58 : .78) + .16 * (id.y - .5) - .10 * pow(min(m, 1.), 4.) + .05 * (n2 - .5);
    h = mix(h, top, k); al = mix(al, tone, k); al *= 1. - .45 * smoothstep(.10, .0, abs(m - 1.03)) * step(1., float(L) + .5); }
  oC = vec4(h, al, 0., 1.); }`;
const CRUST =
  LIB +
  /* glsl */ `
float ridge(vec2 u, int px, int py, int seed) { float a = 0., t = 0., w = .55; for (int i = 0; i < 4; i++) { vec2 q = u; int per = px; vec2 p = q * vec2(float(px), float(py)), I = floor(p), f = p - I; f = f * f * (3. - 2. * f); ivec2 c = ivec2(I);
    #define H(o) h3(ivec2((c.x + o.x) - px * ((c.x + o.x) / px), (c.y + o.y) - py * ((c.y + o.y) / py)), 4096, seed + i).x
    float v = mix(mix(H(ivec2(0)), H(ivec2(1, 0)), f.x), mix(H(ivec2(0, 1)), H(ivec2(1)), f.x), f.y); v = 1. - abs(2. * v - 1.); a += w * v * v; t += w; w *= .5; px *= 2; py *= 2; } return a / t; }
void main() { vec2 u = vUv; vec2 wv = (vec2(fb(u, 5, 3, 3), fb(u, 5, 3, 4)) - .5); float big = fb(u, 4, 4, 21); vec2 q = fract(u + wv * .045);
  float sas = ridge(q, 5, 14, 40), rip = ridge(fract(q + .37), 12, 46, 60); float soft = fb(u + wv * .02, 22, 4, 30), rough = fb(u, 150, 4, 33), patchy = smoothstep(.42, .62, fb(u, 6, 3, 50));
  float h = .30 * big + .30 * sas * (.35 + .65 * (1. - patchy)) + .10 * rip * (1. - .5 * patchy) + .16 * soft + .075 * rough * (.35 + patchy) ; vec3 id; float c = chip(u, 46, 300, .10 + .10 * patchy, vec2(.10, .34), id); h += .10 * sqrt(max(0., 1. - min(c, 1.) * min(c, 1.))) * (.5 + .5 * id.z);
  oC = vec4(h, 1., 0., 1.); }`;
const CLODS =
  LIB +
  /* glsl */ `
void main() { vec2 u = vUv; float h = 0.; vec2 w = u + (vec2(fb(u, 40, 3, 1), fb(u, 40, 3, 2)) - .5) * .020; vec3 id; float gate = smoothstep(.40, .60, fb(u, 5, 3, 9));
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 13 : L == 1 ? 29 : L == 2 ? 62 : 130; float sz = L == 0 ? 1. : L == 1 ? .52 : L == 2 ? .27 : .13; float den = (L == 0 ? .30 : L == 1 ? .42 : L == 2 ? .52 : .60) * (.25 + .75 * gate);
    float m = chip(w + float(L) * .137, per, 400 + L * 17, den, vec2(.16, .52), id); float b = sqrt(max(0., 1. - min(m, 1.) * min(m, 1.))); float n = fb(u, per * 5, 3, 500 + L); b *= .72 + .5 * n; h = max(h, h * .45 + sz * b * (.45 + .55 * id.z)); }
  h += .05 * fb(u, 160, 3, 77); oC = vec4(h, 1., 0., 1.); }`;
const GRAIN =
  LIB +
  /* glsl */ `
void main() { vec2 u = vUv; vec3 id; float c = chip(u, 96, 5, .9, vec2(.35, .62), id); float c2 = chip(u, 190, 8, .9, vec2(.35, .62), id); float h = .42 * fb(u, 34, 4, 3) + .30 * (1. - min(c, 1.)) + .22 * (1. - min(c2, 1.)) + .06 * vn(u, 256, 2); oC = vec4(h, 1., 0., 1.); }`;
// growth seen from above: clumps of twigs. B = how readily a spot is covered, A = brightness of the twigs
const SCRUB =
  LIB +
  /* glsl */ `
void main() { vec2 u = vUv, w = u + (vec2(fb(u, 60, 4, 1), fb(u, 60, 4, 2)) - .5) * .030; float h = 0., fine = fb(u, 170, 3, 40), fib = vn(u, 420, 41); vec3 id;
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 9 : L == 1 ? 17 : L == 2 ? 33 : 61; float m = chip(w + float(L) * .211, per, 600 + L * 13, L == 0 ? .55 : .62, vec2(.30, .72), id); float b = max(0., 1. - m * m) * (.35 + .65 * id.z) * (L == 0 ? 1. : L == 1 ? .92 : L == 2 ? .80 : .66); h = max(h, b); }
  h = clamp(h * (.72 + .56 * fine) + (fib - .5) * .16 * smoothstep(.02, .2, h), 0., 1.); oC = vec4(h, clamp(.10 + .55 * fine * fine + .55 * fib * fib, 0., 1.), 0., 1.); }`;
// height -> normal, height, openness (how much higher the surroundings are)
const FINISH = /* glsl */ `
precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tH; uniform float uStr, uMode; uniform vec2 uCav;
void main() { ivec2 s = textureSize(tH, 0), p = ivec2(gl_FragCoord.xy); 
  #define T(x, y) texelFetch(tH, (p + ivec2(x, y) + s) % s, 0).r
  float l = T(-1, 0), r = T(1, 0), d = T(0, -1), u = T(0, 1), a = T(-1, -1), b = T(1, -1), c = T(-1, 1), e = T(1, 1); vec2 g = vec2((r - l) * 2. + (b + e - a - c), (u - d) * 2. + (c + e - a - b)) / 8. * uStr; vec3 n = normalize(vec3(-g, 1.));
  vec2 ha = texelFetch(tH, p, 0).rg; float cav = 0.; for (int i = 0; i < 4; i++) { float L = uCav.x + float(i) * uCav.y; cav += textureLod(tH, vUv, L).r - ha.x; } cav *= .25; oC = vec4(n.xy * .5 + .5, ha.x, uMode > .5 ? ha.y : clamp(1. - max(cav, 0.) * 4.5 + min(cav, 0.) * -.6 - .12, 0., 1.)); }`;
const VS = 'out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';

export function makeMaterials(gl) {
  const quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))),
    sc = new THREE.Scene(),
    cam = new THREE.Camera();
  quad.frustumCulled = false;
  sc.add(quad);
  const run = (mat, rt) => {
    quad.material = mat;
    gl.setRenderTarget(rt);
    gl.render(sc, cam);
  };
  const fin = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: VS,
    fragmentShader: FINISH,
    uniforms: { tH: { value: null }, uStr: { value: 1 }, uMode: { value: 0 }, uCav: { value: new THREE.Vector2(3, 1) } },
    depthTest: false,
    depthWrite: false,
  });
  const make = (fs, size, str, mode, cav, aniso) => {
    const wrap = { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, depthBuffer: false };
    const a = new THREE.WebGLRenderTarget(size, size, { ...wrap, type: THREE.HalfFloatType, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true }),
      b = new THREE.WebGLRenderTarget(size, size, { ...wrap, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: aniso });
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: fs, depthTest: false, depthWrite: false });
    run(m, a);
    fin.uniforms.tH.value = a.texture;
    fin.uniforms.uStr.value = str;
    fin.uniforms.uMode.value = mode;
    fin.uniforms.uCav.value.set(...cav);
    run(fin, b);
    m.dispose();
    a.dispose();
    return b.texture;
  };
  const an = (x) => Math.min(x, COST.aniso, gl.capabilities.getMaxAnisotropy()); // sharper filtering than this costs a lot and is not visible once frames are gathered
  // strength = height amplitude in metres * pixels per metre
  const out = {
    asphalt: make(ASPHALT, COST.stone, (0.0035 * COST.stone) / 1.6, 1, [2, 1], an(8)),
    crust: make(CRUST, COST.crust, (0.085 * COST.crust) / 6, 0, [4, 1.2], an(6)),
    clods: make(CLODS, 1024, (0.11 * 1024) / 3, 0, [3, 1], an(4)),
    grain: make(GRAIN, 512, (0.0045 * 512) / 0.4, 0, [2, 1], an(4)),
    scrub: make(SCRUB, 1024, (0.25 * 1024) / 12, 1, [2, 1], an(4)),
  };
  gl.setRenderTarget(null);
  fin.dispose();
  quad.geometry.dispose();
  return out;
}
