// Parçacıklar: drift kıvılcımı, egzoz dumanı, turbo alevi, toz, çay sıçraması. Boyalı resimlerden (duman topu, alev, yıldız...).
import * as THREE from 'three';
import { TX } from './look';

/** resim karoları: 0 duman · 1 yıldız kıvılcım · 2 alev · 3 yumuşak ışık · 4 top · 5 yaprak/konfeti · 6 halka · 7 damla */
export const FX = { smoke: 0, star: 1, flame: 2, glow: 3, ball: 4, leaf: 5, ring: 6, drop: 7 } as const;
export class Particles {
  readonly points: THREE.Points;
  private n: number; private head = 0;
  private pos: Float32Array; private vel: Float32Array; private col: Float32Array; private life: Float32Array; private max: Float32Array; private size: Float32Array; private s0: Float32Array; private grav: Float32Array; private kind: Float32Array; private rot: Float32Array; private spin: Float32Array;
  private g: THREE.BufferGeometry;
  constructor(scene: THREE.Scene, n = 900) {
    this.n = n;
    this.pos = new Float32Array(n * 3); this.vel = new Float32Array(n * 3); this.col = new Float32Array(n * 4);
    this.life = new Float32Array(n); this.max = new Float32Array(n).fill(1); this.size = new Float32Array(n); this.s0 = new Float32Array(n); this.grav = new Float32Array(n); this.kind = new Float32Array(n); this.rot = new Float32Array(n); this.spin = new Float32Array(n);
    const g = (this.g = new THREE.BufferGeometry()), at = (k: string, a: Float32Array, s: number) => g.setAttribute(k, new THREE.BufferAttribute(a, s).setUsage(THREE.DynamicDrawUsage));
    at('position', this.pos, 3); at('color', this.col, 4); at('size', this.size, 1); at('kind', this.kind, 1); at('rot', this.rot, 1);
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { scale: { value: 600 }, t: { value: TX.fx } },
      vertexShader: 'attribute float size, kind, rot; attribute vec4 color; varying vec4 vC; varying vec4 vK; uniform float scale; void main(){ vC = color; vK = vec4(mod(kind, 4.0), 1.0 - floor(kind / 4.0), cos(rot), sin(rot)); vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = min(size * scale / -mv.z, 700.0); gl_Position = projectionMatrix * mv; }',
      fragmentShader: `uniform sampler2D t; varying vec4 vC; varying vec4 vK;
        void main(){ vec2 p = gl_PointCoord - 0.5; p = vec2(p.x * vK.z - p.y * vK.w, p.x * vK.w + p.y * vK.z); if (max(abs(p.x), abs(p.y)) > 0.49) discard; vec2 uv = (vec2(vK.x, vK.y) + vec2(p.x + 0.5, 0.5 - p.y)) / vec2(4.0, 2.0); vec2 k = texture2D(t, uv).rg; if (k.g * vC.a < 0.01) discard;
          float kd = vK.x + (1.0 - vK.y) * 4.0; vec3 c = vC.rgb; float sat = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
          if (kd < 0.5) c *= mix(vec3(0.62, 0.56, 0.80), vec3(1.08, 1.04, 0.98), k.r); else if (kd < 1.5) c = mix(c * 1.6, vec3(1.8, 1.7, 1.4), smoothstep(0.75, 1.0, k.r)); else if (kd < 2.5) c = mix(c * vec3(1.05, 0.42, 0.22), c * vec3(1.35, 1.25, 0.85) + vec3(0.18, 0.12, 0.0), smoothstep(0.25, 0.95, k.r)); else c *= mix(0.7, 1.0, k.r) * (1.0 + sat);
          gl_FragColor = vec4(c, vC.a * k.g); }`,
    });
    this.points = new THREE.Points(g, m); this.points.frustumCulled = false; this.points.renderOrder = 6; scene.add(this.points);
  }
  setScale(h: number) { (this.points.material as THREE.ShaderMaterial).uniforms.scale.value = h * 0.9; }
  /** kind verilmezse büyüklük, yerçekimi ve renkten seçilir */
  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, c: THREE.Color, a: number, size: number, life: number, grav = 0, kind = -1) {
    const i = this.head; this.head = (this.head + 1) % this.n; if (kind < 0) { const sat = Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b); kind = grav >= 8 ? (sat < 0.25 ? FX.smoke : size < 0.3 ? FX.star : FX.ball) : sat > 0.45 && life < 0.3 ? FX.flame : FX.smoke; }
    const k = kind === FX.smoke ? 1.3 : kind === FX.star ? 2.0 : kind === FX.flame ? 1.25 : 1.25; if (kind === FX.smoke) a *= 0.72;
    this.pos.set([x, y, z], i * 3); this.vel.set([vx, vy, vz], i * 3); this.col.set([c.r, c.g, c.b, a], i * 4);
    this.life[i] = life; this.max[i] = life; this.size[i] = this.s0[i] = size * k; this.grav[i] = grav; this.kind[i] = kind; this.rot[i] = kind === FX.flame ? (Math.random() - 0.5) * 0.8 : Math.random() * 6.28; this.spin[i] = kind === FX.flame ? 0 : (Math.random() - 0.5) * (kind === FX.smoke ? 2 : 9);
  }
  update(dt: number) {
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] <= 0) { this.size[i] = 0; continue; }
      this.life[i] -= dt;
      const k = i * 3;
      this.vel[k + 1] -= this.grav[i] * dt;
      this.pos[k] += this.vel[k] * dt; this.pos[k + 1] += this.vel[k + 1] * dt; this.pos[k + 2] += this.vel[k + 2] * dt;
      const t = Math.max(0, this.life[i] / this.max[i]);
      this.col[i * 4 + 3] = Math.min(this.col[i * 4 + 3], t * 1.2); this.rot[i] += this.spin[i] * dt;
      this.size[i] = this.life[i] <= 0 ? 0 : this.s0[i] * (this.kind[i] === 0 ? 0.65 + 0.75 * (1 - t) : this.kind[i] === 2 ? 0.4 + 0.6 * t : this.kind[i] === 1 ? 0.35 + 0.65 * t : 1);
    }
    for (const n of ['position', 'color', 'size', 'kind', 'rot']) this.g.attributes[n].needsUpdate = true;
  }
}
