// Sultanahmet Meydanı'nın hareketli ve boyalı küçük parçaları: dikilitaş oymaları, fıskiye, güvercinler.
import * as THREE from 'three';
import { TX, lamVC } from '../look';
import { bakeParts } from '../track';
import { C, K, S, type Part } from '../world/kit';

export const BRONZE = 0x35a486;

/** Dikilitaş'ın dört yüzü: pembe granit üstüne oyulmuş işaretler (özgün çizim) */
export function obeliskMat() {
  const W = 192, H = 1536, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d')!; let sd = 5; const rn = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  const gr = c.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#ffc49c'); gr.addColorStop(0.2, '#f6a684'); gr.addColorStop(0.8, '#ec967a'); gr.addColorStop(1, '#c8705e'); c.fillStyle = gr; c.fillRect(0, 0, W, H); for (let k = 0; k < 900; k++) { c.fillStyle = ['rgba(255,226,196,.30)', 'rgba(150,64,60,.16)', 'rgba(255,190,150,.28)'][k % 3]; c.beginPath(); c.ellipse(rn() * W, rn() * H, 2 + rn() * 9, 1.5 + rn() * 5, rn() * 3, 0, 7); c.fill(); }
  type D = (g: CanvasRenderingContext2D) => void; const L = (g: CanvasRenderingContext2D, p: number[]) => { g.beginPath(); g.moveTo(p[0], p[1]); for (let k = 2; k < p.length; k += 2) g.lineTo(p[k], p[k + 1]); g.stroke(); };
  const G: D[] = [
    (g) => { g.beginPath(); g.ellipse(-4, 2, 30, 17, -0.25, 0, 7); g.fill(); g.beginPath(); g.arc(24, -20, 13, 0, 7); g.fill(); L(g, [36, -20, 48, -14]); L(g, [-6, 16, -6, 38, 6, 38]); L(g, [8, 14, 8, 38, 20, 38]); L(g, [-30, 8, -48, 20]); }, // kuş
    (g) => { for (const y of [-16, 0, 16]) L(g, [-46, y, -34, y - 9, -22, y + 9, -10, y - 9, 2, y + 9, 14, y - 9, 26, y + 9, 38, y - 9, 46, y]); }, // su
    (g) => { g.beginPath(); g.arc(0, 0, 28, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); }, // güneş
    (g) => { g.beginPath(); g.ellipse(0, -20, 14, 18, 0, 0, 7); g.stroke(); L(g, [0, -2, 0, 40]); L(g, [-26, 6, 26, 6]); }, // halkalı haç
    (g) => { g.beginPath(); g.ellipse(0, 0, 44, 20, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill(); L(g, [-40, 14, -30, 34]); L(g, [10, 20, 22, 38]); }, // göz
    (g) => { g.beginPath(); g.moveTo(-6, 40); g.quadraticCurveTo(-26, -10, 6, -42); g.quadraticCurveTo(30, -10, 6, 40); g.fill(); }, // tüy
    (g) => { g.beginPath(); g.moveTo(-46, 20); g.bezierCurveTo(-24, -14, -12, 40, 8, 14); g.bezierCurveTo(22, -6, 22, -26, 38, -26); g.stroke(); g.beginPath(); g.arc(40, -26, 8, 0, 7); g.fill(); }, // yılan
    (g) => { g.beginPath(); g.roundRect(-24, -44, 48, 88, 22); g.stroke(); g.beginPath(); g.arc(0, -22, 9, 0, 7); g.fill(); L(g, [-10, 4, 10, 4]); L(g, [0, 4, 0, 26]); }, // kartuş
    (g) => { g.beginPath(); g.arc(0, -28, 12, 0, 7); g.fill(); g.beginPath(); g.moveTo(-20, 40); g.lineTo(-12, -14); g.lineTo(14, -14); g.lineTo(34, 16); g.lineTo(34, 40); g.fill(); }, // oturan insan
  ];
  for (let y = 60, k = 0; y < H - 60; y += 104, k++) for (const [ox, oy, col] of [[-3, -3, '#ffe0c4'], [3, 4, '#8a3c3c'], [0, 0, '#c4614e']] as const) { c.save(); c.translate(W / 2 + ox, y + oy); c.scale(1.12, 1.0); c.fillStyle = c.strokeStyle = col; c.lineWidth = 9; c.lineCap = c.lineJoin = 'round'; G[(k * 4 + (k > 8 ? 1 : 0)) % G.length](c); c.restore(); }
  for (const [x, col] of [[14, 'rgba(120,46,48,.55)'], [18, 'rgba(255,226,200,.6)'], [W - 18, 'rgba(120,46,48,.55)'], [W - 14, 'rgba(255,226,200,.6)']] as const) { c.fillStyle = col; c.fillRect(x, 0, 3, H); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(4, 1); t.anisotropy = 8; return new THREE.MeshLambertMaterial({ map: t });
}

/** fıskiyeli havuz: dalgalı su yüzeyi ve kavis çizen damlalar (hareket ekran kartında hesaplanır) */
export function fountainJets(scene: THREE.Object3D, x: number, y: number, z: number, uT: { value: number }) {
  const w = new THREE.ShaderMaterial({ uniforms: { t: uT, tW: { value: TX.water } }, vertexShader: 'varying vec2 vU; void main(){ vU = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float t; uniform sampler2D tW; varying vec2 vU; void main(){ float r = length(vU), a = texture2D(tW, vU / 7.0 + vec2(t * 0.02, t * 0.013)).g, b = texture2D(tW, vU.yx / 4.6 - vec2(t * 0.017, t * 0.022)).g, q = 0.5 + 0.5 * sin(r * 5.0 - t * 5.0 + a * 4.0); vec3 c = mix(vec3(0.01, 0.34, 0.56), vec3(0.10, 0.70, 0.82), smoothstep(0.25, 0.8, a * 0.6 + b * 0.4)); c += vec3(0.7, 0.9, 1.0) * (smoothstep(0.86, 1.0, q) * 0.22 * smoothstep(6.8, 1.0, r) + smoothstep(0.62, 0.9, a * b * 1.9) * 0.4); gl_FragColor = vec4(c, 1.0); }' });
  const s = new THREE.Mesh(new THREE.CircleGeometry(6.9, 32).rotateX(-Math.PI / 2), w); s.position.set(x, y + 1.0, z); scene.add(s);
  const N = 240, g = new THREE.IcosahedronGeometry(0.13, 0), a = new Float32Array(N * 3); for (let k = 0; k < N; k++) a.set(k < 168 ? [((k % 12) / 12) * Math.PI * 2, Math.floor(k / 12) / 14 + (k % 12) * 0.017, 0] : [k * 2.399, (k - 168) / 72, 1], k * 3); g.setAttribute('iP', new THREE.InstancedBufferAttribute(a, 3));
  const m = new THREE.MeshBasicMaterial({ color: 0xe6fbff, transparent: true, opacity: 0.86, depthWrite: false }); m.onBeforeCompile = (sh) => { sh.uniforms.uT = uT; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT; attribute vec3 iP;').replace('#include <begin_vertex>', `float u = fract(uT * 0.62 + iP.y), p4 = 4.0 * u * (1.0 - u), rr, yy; if (iP.z < 0.5) { rr = mix(6.0, 2.1, u); yy = 0.2 + p4 * 2.5 + u * 1.3; } else { rr = 0.12 + u * (0.9 + 0.5 * sin(iP.x * 7.0)); yy = 3.0 + p4 * 3.6; }
      vec3 transformed = position * vec3(1.0, 1.5, 1.0) * (0.75 + 0.7 * u) + vec3(cos(iP.x) * rr, yy, sin(iP.x) * rr);`); };
  const im = new THREE.InstancedMesh(g, m, N), I = new THREE.Matrix4(); for (let k = 0; k < N; k++) im.setMatrixAt(k, I); im.position.set(x, y + 1.0, z); im.frustumCulled = false; im.userData.live = true; im.renderOrder = 3; scene.add(im);
}

/** yerde yem yiyen güvercinler: eğilip kalkar, kart yaklaşınca havalanır */
export function birds(scene: THREE.Object3D, spots: { x: number; y: number; z: number; r: number }[], uT: { value: number }, uPlayer: { value: THREE.Vector3 }) {
  if (!spots.length) return; const G = 0x9fb0c8, D = 0x64789a, P: Part[] = [[S(0.20, 0, 0.27, 0, 1.45, 0.95, 0.95, 8, 6), G], [S(0.125, 0.25, 0.48, 0, 1, 1, 1, 8, 6), 0x5f8a94], [S(0.13, 0.19, 0.38, 0, 1, 1.2, 0.95, 7, 5), 0x7a6ab0], [new THREE.ConeGeometry(0.035, 0.12, 5).rotateZ(-Math.PI / 2).translate(0.41, 0.46, 0), 0x3a3448], [K(0.26, 0.04, 0.16, -0.36, 0.27, 0, 0.01), D]]; for (const s of [-1, 1]) P.push([S(0.19, -0.05, 0.31, s * 0.15, 1.5, 0.6, 0.35, 7, 4), D], [S(0.028, 0.32, 0.52, s * 0.09, 1, 1, 1, 5, 4), 0xff8a1f], [C(0.015, 0.015, 0.14, 0.02, 0.07, s * 0.07, 4), 0xff6a5a]);
  const m = lamVC({ det: 'noise', scale: 0.8, obj: true }), prev = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { prev.call(m, sh, r); sh.uniforms.uT = uT; sh.uniforms.uPl = uPlayer; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT; uniform vec3 uPl;').replace('#include <begin_vertex>', `#include <begin_vertex>
      { vec3 o = instanceMatrix[3].xyz; float ph = o.x * 1.7 + o.z * 2.3, fly = 1.0 - smoothstep(9.0, 17.0, distance(o.xz, uPl.xz)), pk = max(0.0, sin(uT * 3.2 + ph)) * step(0.0, sin(uT * 0.7 + ph * 1.3)) * (1.0 - fly), a = pk * 0.95, c = cos(a), s = sin(a); vec2 q = transformed.xy - vec2(0.0, 0.16); transformed.xy = vec2(q.x * c + q.y * s, -q.x * s + q.y * c) + vec2(0.0, 0.16);
        transformed.y += fly * (2.4 + 1.6 * sin(ph)) + fly * abs(transformed.z) * sin(uT * 26.0 + ph) * 1.6; transformed.z *= 1.0 + fly * 1.4; }`); }; m.customProgramCacheKey = () => 'guvercin';
  const im = new THREE.InstancedMesh(bakeParts(P, { ground: 0, k: 0.4 }), m, spots.length), M = new THREE.Matrix4(); spots.forEach((s, k) => { M.makeRotationY(s.r).scale(new THREE.Vector3(1.25, 1.25, 1.25)); M.setPosition(s.x, s.y, s.z); im.setMatrixAt(k, M); }); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.userData.live = true; scene.add(im);
}
