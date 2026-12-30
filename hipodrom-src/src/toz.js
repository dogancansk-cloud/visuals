import * as THREE from 'three';
import { G } from './boya.js';

// Toz: nal ve tekerlerden kalkan kum bulutları. Boyama geçişinden sonra çizilir; sahnenin arkasında kalan kısım derinlik dokusuna bakılarak elle gizlenir.
const N = 1000;
const VS = /* glsl */`
#include <packing>
attribute vec4 iYer; attribute vec4 iEk;
uniform sampler2D uGU; uniform mat4 uGUM;
varying vec2 vUv; varying float vA; varying float vDerin; varying float vIsik; varying float vTon;
void main() {
  float c = cos(iEk.x), s = sin(iEk.x); vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c) * iYer.w;
  vec4 mv = viewMatrix * vec4(iYer.xyz, 1.0); mv.xy += q;
  vUv = (position.xy * 0.5 + 0.5) * 0.5 + vec2(mod(iEk.z, 2.0), floor(iEk.z / 2.0)) * 0.5;
  vA = iEk.y; vTon = iEk.w; vDerin = -mv.z;
  vec4 g = uGUM * vec4(iYer.xyz + vec3(0.0, 0.5, 0.0), 1.0);
  vIsik = (g.x > 0.0 && g.x < 1.0 && g.y > 0.0 && g.y < 1.0) ? step(g.z - 0.0015, unpackRGBAToDepth(texture2D(uGU, g.xy))) : 1.0;
  gl_Position = projectionMatrix * mv;
}`;
const FS = /* glsl */`
uniform sampler2D tToz; uniform sampler2D tDerin; uniform vec2 uCoz; uniform vec2 uNF; uniform vec3 uRenk; uniform vec3 uGolge;
varying vec2 vUv; varying float vA; varying float vDerin; varying float vIsik; varying float vTon;
void main() {
  vec4 t = texture2D(tToz, vUv);
  float d = texture2D(tDerin, gl_FragCoord.xy / uCoz).r, zs = uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x));
  float a = t.a * min(vA, 1.0) * clamp((zs - vDerin) / 0.9, 0.0, 1.0) * clamp((vDerin - 2.2) / 5.5, 0.0, 1.0);
  gl_FragColor = vec4(mix(uGolge, uRenk, vIsik * 0.85 + 0.15) * (0.80 + 0.40 * t.r) * vTon * a, a);
}`;

export class Toz {
  constructor(doku, tuval) {
    this.sahne = new THREE.Scene(); this.n = 0; this.p = []; for (let i = 0; i < N; i++) this.p.push({});
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.aYer = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); this.aEk = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4);
    this.aYer.setUsage(THREE.DynamicDrawUsage); this.aEk.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iYer', this.aYer); g.setAttribute('iEk', this.aEk); g.instanceCount = 0; this.g = g;
    this.mal = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { tToz: { value: doku }, tDerin: { value: tuval.rtA.depthTexture }, uCoz: tuval.boyaM.uniforms.uCoz, uNF: tuval.boyaM.uniforms.uNF, uGU: G.uGU, uGUM: G.uGUM, uRenk: { value: new THREE.Vector3(1.14, 0.84, 0.52) }, uGolge: { value: new THREE.Vector3(0.40, 0.29, 0.19) } } });
    const ag = new THREE.Mesh(g, this.mal); ag.frustumCulled = false; this.sahne.add(ag);
  }
  ekle(x, y, z, vx, vy, vz, b0, b1, omur, alfa) {
    if (this.n >= N) return; const p = this.p[this.n++];
    p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.b0 = b0; p.b1 = b1; p.omur = omur; p.alfa = alfa; p.t = 0; p.rot = Math.random() * 6.28; p.rv = (Math.random() - 0.5) * 1.2; p.kare = Math.floor(Math.random() * 4); p.ton = 0.85 + Math.random() * 0.3;
  }
  /** Nal vuruşu: küçük püskürme. */
  nal(x, z, vx, vz) { const r = Math.random; this.ekle(x, 0.12, z, vx * 0.18 + (r() - 0.5) * 0.8, 0.5 + r() * 0.7, vz * 0.18 + (r() - 0.5) * 0.8, 0.25, 0.9 + r() * 0.6, 0.6 + r() * 0.5, 0.80); }
  /** Teker izi: kayarken büyür. */
  teker(x, z, vx, vz, kay) { const r = Math.random; this.ekle(x + (r() - 0.5) * 0.3, 0.18, z + (r() - 0.5) * 0.3, vx * 0.22 + (r() - 0.5), 0.5 + r() * 0.8 + kay * 0.5, vz * 0.22 + (r() - 0.5), 0.4, 1.6 + kay * 1.5 + r() * 0.8, 1.0 + r() * 0.7 + kay * 0.4, 0.85 + kay * 0.2); }
  /** Arabanın ardında kalan iri bulut. */
  bulut(x, z, vx, vz, g) { const r = Math.random; this.ekle(x + (r() - 0.5) * 1.6, 0.5 + r() * 0.5, z + (r() - 0.5) * 1.6, vx * 0.12 + (r() - 0.5) * 0.6, 0.35 + r() * 0.5, vz * 0.12 + (r() - 0.5) * 0.6, 1.0, 3.0 + r() * 1.9, 2.2 + r() * 1.4, 0.66 * g); }
  patla(x, z, vx, vz, k = 1) { const r = Math.random; for (let i = 0; i < 34 * k; i++) this.ekle(x + (r() - 0.5) * 2.5, 0.3 + r() * 1.2, z + (r() - 0.5) * 2.5, vx * 0.5 * r() + (r() - 0.5) * 5, 1 + r() * 3, vz * 0.5 * r() + (r() - 0.5) * 5, 0.7, 2.5 + r() * 2.5, 1.4 + r() * 1.6, 0.9); }
  guncelle(dt) {
    const Y = this.aYer.array, E = this.aEk.array, sur = Math.exp(-dt * 1.6); let j = 0;
    for (let i = 0; i < this.n; i++) {
      const p = this.p[i]; p.t += dt; if (p.t >= p.omur) continue;
      p.vx *= sur; p.vz *= sur; p.vy = p.vy * sur + 0.10 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rot += p.rv * dt;
      const f = p.t / p.omur, k = 1 - (1 - f) * (1 - f), o = j * 4;
      Y[o] = p.x; Y[o + 1] = p.y + (p.b0 + (p.b1 - p.b0) * k) * 0.35; Y[o + 2] = p.z; Y[o + 3] = p.b0 + (p.b1 - p.b0) * k;
      E[o] = p.rot; E[o + 1] = p.alfa * Math.min(1, f * 9) * (1 - f) * (1 - f * 0.4); E[o + 2] = p.kare; E[o + 3] = p.ton;
      if (i !== j) { this.p[i] = this.p[j]; this.p[j] = p; } j++;
    }
    this.n = j; this.g.instanceCount = j; this.aYer.needsUpdate = true; this.aEk.needsUpdate = true;
  }
}
