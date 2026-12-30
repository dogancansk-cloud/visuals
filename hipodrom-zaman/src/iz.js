// Hipodrom'un izi: yapı toprağın altında kaldıktan sonra (1611'den bugüne) yerini gösteren kesik çizgi. Haritaya konmuş bir işarettir; o yıllarda görünen bir şey değildir.
import * as THREE from 'three';
import { O, PI, clamp } from './ortak.js?v=4';
import { tOf } from './zaman.js?v=4';
export function izKur(scene) {
  const P = [], A = [], serit = (L, w, a, kap) => { let s = 0; const n = L.length; for (let i = 0; i + 1 < n; i++) { const [x0, z0] = L[i], [x1, z1] = L[i + 1], d = Math.hypot(x1 - x0, z1 - z0) || 1, nx = (-(z1 - z0) / d) * w * 0.5, nz = ((x1 - x0) / d) * w * 0.5, q = [[x0 + nx, z0 + nz, s], [x0 - nx, z0 - nz, s], [x1 - nx, z1 - nz, s + d], [x1 + nx, z1 + nz, s + d]]; for (const k of [0, 1, 2, 0, 2, 3]) { P.push(q[k][0], 0, q[k][1]); A.push(q[k][2], a); } s += d; } void kap; };
  const U_ = (r, x1) => { const L = [[x1, -r]]; for (let x = x1 - 12; x > O.US; x -= 12) L.push([x, -r]); for (let i = 0; i <= 40; i++) { const a = -PI / 2 - (PI * i) / 40; L.push([O.US + Math.cos(a) * r, Math.sin(a) * r]); } for (let x = O.US + 12; x < x1; x += 12) L.push([x, r]); L.push([x1, r]); return L; };
  serit(U_(O.DIS, O.UK), 1.5, 1); serit(U_(O.AR, O.UK), 1.0, 0.75); serit([[O.UK, -O.DIS], [O.UK, O.DIS]], 1.5, 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(A, 2));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8, side: THREE.DoubleSide, uniforms: { uA: { value: 0 } }, vertexShader: 'attribute vec2 aS; varying vec2 vS; void main(){ vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec2 vS; uniform float uA; void main(){ float f = fract(vS.x / 9.0), w = fwidth(vS.x / 9.0) + 0.001, k = smoothstep(0.0, w, f) * (1.0 - smoothstep(0.58, 0.58 + w, f)); if (k < 0.02) discard; gl_FragColor = vec4(0.70, 0.20, 0.11, k * uA * vS.y); }' });
  const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = 30; me.visible = false; scene.add(me); const t0 = tOf(1611), t1 = tOf(1617.5); let kx = 0;
  return { acik: true, t0, adim(t, dt, y, gizli, uzak) { const h = this.acik && !gizli ? clamp((t - t0) / (t1 - t0), 0, 1) * 0.62 * clamp((uzak - 150) / 130, 0, 1) : 0; kx += (h - kx) * Math.min(1, dt * 6); if (Math.abs(h - kx) < 0.004) kx = h; me.visible = kx > 0.004; m.uniforms.uA.value = kx; me.position.y = y + 0.25; } };
}
