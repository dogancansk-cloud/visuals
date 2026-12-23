// The sky itself, and the small panorama of it that all haze is taken from
import * as THREE from 'three';
import { COMMON, SKY } from './glsl.js';

const FS =
  COMMON +
  SKY +
  /* glsl */ `varying vec2 vNdc; uniform mat4 uInv;
void main() { vec4 a = uInv * vec4(vNdc, 1., 1.); vec3 d = normalize(a.xyz / a.w - uCam); float sq = 1. - exp(-uAtm.y * 4.); gl_FragColor = vec4(mix(skyCol(d), uSkyLow * 1.02, sat(sq)), 1.); }`;
const PANO =
  COMMON.replace('uNoise, uPano', 'uNoise').replace(/vec3 atmos\([\s\S]*?\n}\n/, '') +
  SKY +
  /* glsl */ `varying vec2 vNdc;
void main() { float az = vNdc.x * PI, w = vNdc.y, el = sign(w) * w * w * PI * .5; vec3 d = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)); vec3 h = normalize(vec3(d.x, max(d.y, .03), d.z));
  gl_FragColor = vec4(skyCol(h), fbm(vec2(az * 1.4 - uTime * .35, d.y * 3. + uTime * .05))); }`;
const VS = (z) => `varying vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, ${z}, 1.); }`;

export function makeSky(U) {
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
  return {
    mesh,
    update(gl) {
      gl.setRenderTarget(rt);
      gl.render(sc, cam);
    },
  };
}
