// Yol donanımı (kodla üretilir): koni, bariyer, reflektör. Araç modelleri fleet.ts'tedir.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { part, boxp } from './carmodel';
import { nightU } from '../world/night';

const PAINT = new THREE.Color(1, 1, 1), TRIM = new THREE.Color('#131416'), HEAD = new THREE.Color('#fff1c8'), TAIL = new THREE.Color('#c8160c'), AMBER = new THREE.Color('#ffa726');
const same = (r: number, g: number, b: number, c: THREE.Color) => Math.abs(r - c.r) < 0.004 && Math.abs(g - c.g) < 0.004 && Math.abs(b - c.b) < 0.004;

/** parçaları birleştirir; aFx = (boyanır mı, ışır mı) köşe özniteliğini renklerden çıkarır */
export function finish(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const g = mergeGeometries(parts.map((q) => { const o = q.index ? q.toNonIndexed() : q; o.deleteAttribute('uv'); o.deleteAttribute('aMat'); return o; }))!;
  const c = g.attributes.color, n = c.count, fx = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { const r = c.getX(i), gg = c.getY(i), b = c.getZ(i); fx[2 * i] = same(r, gg, b, PAINT) ? 1 : 0; fx[2 * i + 1] = same(r, gg, b, HEAD) || same(r, gg, b, TAIL) || same(r, gg, b, AMBER) ? 1 : 0; }
  g.setAttribute('aFx', new THREE.BufferAttribute(fx, 2)); return g;
}
/** malzemeye "yalnız boyalı yüzeyleri renklendir, farları ışıt" davranışı ekler (Lambert ve Standard ile çalışır) */
export function fxPatch<T extends THREE.Material>(m: T): T {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uNight = nightU;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aFx; varying float vGlow;')
      .replace('#include <color_vertex>', 'vColor = color;\n#ifdef USE_INSTANCING_COLOR\n vColor *= mix(vec3(1.0), instanceColor.xyz, aFx.x);\n#endif\n vGlow = aFx.y;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlow; uniform float uNight;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vGlow * (0.5 + 1.8 * uNight);');
  };
  return m;
}
export function coneGeom() {
  const OR = new THREE.Color('#f26a1b'), WH = new THREE.Color('#f2f0ea');
  return finish([part(new THREE.CylinderGeometry(0.035, 0.15, 0.62, 10).translate(0, 0.33, 0), OR), part(new THREE.CylinderGeometry(0.075, 0.1, 0.14, 10).translate(0, 0.36, 0), WH), boxp(0.38, 0.03, 0.38, 0, 0.015, 0, OR)]);
}
export function barrierGeom() {
  const RD = new THREE.Color('#d3261c'), WH = new THREE.Color('#f2f0ea'), parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 6; i++) parts.push(boxp(0.3, 0.22, 0.05, -0.75 + i * 0.3, 0.92, 0, i % 2 ? WH : RD));
  for (const s of [-1, 1]) parts.push(boxp(0.05, 1.0, 0.05, s * 0.78, 0.5, 0, TRIM), boxp(0.06, 0.04, 0.5, s * 0.78, 0.02, 0, TRIM));
  parts.push(boxp(0.14, 0.14, 0.08, 0.6, 1.12, 0, AMBER)); // uyarı lambası
  return finish(parts);
}
export function triangleGeom() {
  const RD = new THREE.Color('#e02a1c'), sh = new THREE.Shape(); sh.moveTo(-0.24, 0); sh.lineTo(0.24, 0); sh.lineTo(0, 0.42); sh.closePath();
  const hole = new THREE.Path(); hole.moveTo(-0.14, 0.06); hole.lineTo(0, 0.3); hole.lineTo(0.14, 0.06); hole.closePath(); sh.holes.push(hole);
  return finish([part(new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }).translate(0, 0.05, -0.01), RD), boxp(0.3, 0.04, 0.2, 0, 0.02, 0, TRIM)]);
}
