// The sky itself, and the small panorama of it that all haze is taken from
import * as THREE from 'three';
import { COMMON, SKY } from './glsl.js';
import { LIT, M } from './maps.js';
import { bitmap, buf, json } from './assets.js';

const FS =
  COMMON +
  SKY +
  /* glsl */ `varying vec2 vNdc; uniform mat4 uInv;
void main() { vec4 a = uInv * vec4(vNdc, 1., 1.); vec3 d = normalize(a.xyz / a.w - uCam);
#ifdef LIT
  gl_FragColor = vec4(skyCol(d), 0.);
#else
  float sq = 1. - exp(-uAtm.y * 4.); gl_FragColor = vec4(OUT(mix(skyCol(d), uSkyLow * 1.02, sat(sq))), 0.);
#endif
}`;
const PANO =
  '#define PANO 1\n' +
  COMMON.replace('uNoise, uPano', 'uNoise')
    .replace(/vec3 atmos\([\s\S]*?\n}\n/g, '')
    .replace(/vec3 FIN\(.*\n/g, '') +
  SKY +
  /* glsl */ `varying vec2 vNdc;
void main() { float az = vNdc.x * PI, w = vNdc.y, el = sign(w) * w * w * PI * .5; vec3 d = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)); vec3 h = normalize(vec3(d.x, max(d.y, .03), d.z));
  gl_FragColor = vec4(skyCol(h), fbm(vec2(az * 1.4 - uTime * .35, d.y * 3. + uTime * .05))); }`;
// What a surface gets from that sky, by the way it faces (azimuth across, elevation up): uK 1: the whole half of the sky before it, as on cloth; larger: a blurred mirror image, as on a glossy jacket.
// rgb: the sky's mean light over the part of the view that is sky, a: how much of the view that is
const BLUR = /* glsl */ `precision highp float; uniform sampler2D tP; uniform float uK; varying vec2 vNdc; const float PI = 3.14159265;
vec3 sky(vec3 d) { float el = asin(clamp(d.y, -1., 1.)), w = sign(el) * sqrt(abs(el) / (PI * .5)); vec3 c = texture2D(tP, vec2(atan(d.x, -d.z) / (2. * PI) + .5, w * .5 + .5)).rgb; ${LIT ? 'return c;' : 'return pow(max(c, 0.), vec3(2.2));'} }
void main() { float az = vNdc.x * PI, el = vNdc.y * PI * .5; vec3 n = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)), t = normalize(cross(vec3(0., 1., 0.), abs(n.y) > .999 ? vec3(1., 0., 0.) : n)), b = cross(n, t), s = vec3(0.); float w = 0.;
  for (int i = 0; i < 128; i++) { float u = (float(i) + .5) / 128., ph = float(i) * 2.3999632, c = pow(1. - u, 1. / (uK + 1.)), r = sqrt(max(0., 1. - c * c)); vec3 d = t * (r * cos(ph)) + b * (r * sin(ph)) + n * c; if (d.y > 0.) { s += sky(normalize(d)); w += 1.; } }
  gl_FragColor = w > 0. ? vec4(s / w, w / 128.) : vec4(sky(normalize(vec3(n.x, .02, n.z + 1e-4))), 0.); }`;
const VS = (z) => `varying vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, ${z}, 1.); }`;

// Iceland: the sky filmed on the day. gok.jpg holds the fine detail, gok.bin the smooth light (half floats) for the window and for the dome around it.
async function filmed(U, aniso) {
  const m = await json(M.dir + 'gok.json'),
    raw = new Uint16Array(await buf(M.dir + 'gok.bin')),
    [lw, lh] = m.lo,
    [dw, dh] = m.dome,
    half = (src, off, w, h) => {
      const a = new Uint16Array(w * h * 4);
      for (let i = 0; i < w * h; i++) {
        a[i * 4] = src[off + i * 3];
        a[i * 4 + 1] = src[off + i * 3 + 1];
        a[i * 4 + 2] = src[off + i * 3 + 2];
        a[i * 4 + 3] = 15360;
      }
      const t = new THREE.DataTexture(a, w, h, THREE.RGBAFormat, THREE.HalfFloatType);
      t.minFilter = t.magFilter = THREE.LinearFilter;
      t.needsUpdate = true;
      return t;
    };
  const lo = half(raw, 0, lw, lh),
    dome = half(raw, lw * lh * 3, dw, dh),
    d = new THREE.Texture(await bitmap(M.dir + 'gok.jpg'));
  dome.wrapS = THREE.RepeatWrapping;
  d.flipY = false;
  d.generateMipmaps = true;
  d.minFilter = THREE.LinearMipmapLinearFilter;
  d.anisotropy = aniso;
  d.needsUpdate = true;
  const r = Math.PI / 180;
  Object.assign(U, {
    tSkyD: { value: d },
    tSkyLo: { value: lo },
    tDome: { value: dome },
    uSkyWin: { value: new THREE.Vector4(m.win[2] * r, m.win[3] * r, m.win[4] * r, 42) },
  });
}

export async function makeSky(U, aniso) {
  if (LIT) await filmed(U, aniso);
  const tri = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)),
    uInv = { value: new THREE.Matrix4() };
  const mesh = new THREE.Mesh(
    tri,
    new THREE.ShaderMaterial({ vertexShader: VS('.99999'), fragmentShader: FS, uniforms: { ...U, uInv }, depthWrite: false, depthFunc: THREE.LessEqualDepth }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  mesh.onBeforeRender = (gl, scene, cam) => uInv.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); // with this frame's shift
  const { uPano, ...rest } = U,
    rt = new THREE.WebGLRenderTarget(512, 192, {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.RepeatWrapping,
      depthBuffer: false,
    });
  uPano.value = rt.texture;
  const pm = new THREE.Mesh(
      tri,
      new THREE.ShaderMaterial({ vertexShader: VS('0.'), fragmentShader: PANO, uniforms: rest, depthTest: false, depthWrite: false }),
    ),
    sc = new THREE.Scene(),
    cam = new THREE.Camera();
  pm.frustumCulled = false;
  sc.add(pm);
  // the same sky blurred, for the light and the reflections on the riders
  const soft = [
    [32, 17, 1, U.uIrr],
    [64, 33, 16, U.uGls],
  ].map(([w, h, k, u]) => {
    const t = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, depthBuffer: false });
    u.value = t.texture;
    return { t, m: new THREE.ShaderMaterial({ vertexShader: VS('0.'), fragmentShader: BLUR, uniforms: { tP: { value: rt.texture }, uK: { value: k } }, depthTest: false, depthWrite: false }) };
  });
  return {
    mesh,
    update(gl) {
      const own = pm.material;
      gl.setRenderTarget(rt);
      gl.render(sc, cam);
      for (const { t, m } of soft) {
        pm.material = m;
        gl.setRenderTarget(t);
        gl.render(sc, cam);
      }
      pm.material = own;
    },
  };
}
