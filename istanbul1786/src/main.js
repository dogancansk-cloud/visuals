// İstanbul 1786 — Kauffer–Lechevalier haritasından kurulan 3B şehir. Veri: data/ (istanbul1786-src/tools üretir).
import * as THREE from '../lib/three.module.min.js';
import { OrbitControls } from '../lib/OrbitControls.js';
import { buildSurlar } from './surlar.js?v=20261223c';
import { buildKizKulesi, KIZ } from './kizkulesi.js?v=20261223c';
import { PLACES, AREAS, INFO } from './places.js?v=20261223c';
const DV = '?v=20261223c';   // veri sürümü: data/ değişince artır
const Q = new URLSearchParams(location.search), $ = (id) => document.getElementById(id);
const PHONE = innerWidth < 700 || (matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 820);
const M = (window.__map = { __labels: [], __dirty: true, __mobile: PHONE }), NEAR = PHONE ? 620 : 1100, MID = PHONE ? 2300 : 4200;
const [meta, tb] = await Promise.all([fetch('./data/meta.json' + DV).then((r) => r.json()), fetch('./data/terrain.bin' + DV).then((r) => r.arrayBuffer())]), T = new Int16Array(tb);
function ground(x, z) {
  const fx = (x - meta.x0) / meta.step, fz = (z - meta.z0) / meta.step, i = Math.max(0, Math.min(meta.nx - 2, Math.floor(fx))), j = Math.max(0, Math.min(meta.nz - 2, Math.floor(fz))), u = Math.max(0, Math.min(1, fx - i)), v = Math.max(0, Math.min(1, fz - j));
  const a = T[j * meta.nx + i] / 10, b = T[j * meta.nx + i + 1] / 10, c = T[(j + 1) * meta.nx + i] / 10, d = T[(j + 1) * meta.nx + i + 1] / 10;
  return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
}
// ---------- sahne ----------
const renderer = new THREE.WebGLRenderer({ antialias: !PHONE || devicePixelRatio < 2.5, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, PHONE ? 1.5 : 2)); renderer.setSize(innerWidth, innerHeight); $('app').appendChild(renderer.domElement);
const SKY = new THREE.Color('#d5e3e6'), scene = new THREE.Scene(); scene.background = SKY; scene.fog = new THREE.Fog(SKY, 9000, 26000);
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 12, 42000), controls = new OrbitControls(camera, renderer.domElement);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.12, maxPolarAngle: 1.36, minDistance: 70, maxDistance: 19000, screenSpacePanning: false, zoomToCursor: true });
controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE }; controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
const cam0 = (Q.get('cam') || '').split(',').map(Number), narrow = Math.min(1.7, Math.max(1, 0.9 / (innerWidth / innerHeight)));
if (cam0.length === 6 && cam0.every(isFinite)) { camera.position.set(cam0[0], cam0[1], cam0[2]); controls.target.set(cam0[3], cam0[4], cam0[5]); }
else { controls.target.set(-330, 30, 900); camera.position.set(-330 + 1500 * narrow, 30 + 1060 * narrow, 900 + 1500 * narrow); }
// ---------- malzemeler: canlılık + "Kaynak" görünümü (uSrc) ----------
const uSrc = { value: 0 }, SRCC = ['#2f6f9f', '#d9a02c', '#d96a3a'].map((c) => new THREE.Color(c));
// kind: 'v' köşe alfasındaki sınıf, 'd' hep belgeli, 'g' zemin, 't' ağaç/deniz
const mat = (m, kind) => { m.onBeforeCompile = (sh) => {
  Object.assign(sh.uniforms, { uSrc, uA: { value: SRCC[0] }, uB: { value: SRCC[1] }, uC: { value: SRCC[2] } });
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSrc; uniform vec3 uA, uB, uC;').replace('#include <color_fragment>', kind === 'g' ? `#include <color_fragment>\n float gL = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.32 + gL * 0.75), uSrc * 0.85);`
    : kind === 't' ? `#include <color_fragment>\n diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.54, 0.5), uSrc * 0.75);`
    : `#include <color_fragment>\n { float sL = 0.55 + 0.9 * dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)); vec3 sC = ${kind === 'd' ? 'uA' : '(vColor.a > 0.83 ? uA : vColor.a > 0.5 ? uB : uC)'}; diffuseColor.rgb = mix(diffuseColor.rgb, sC * sL, uSrc * 0.92); }`)
    .replace('#include <tonemapping_fragment>', 'float vL = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(vL), gl_FragColor.rgb, 0.94));\n#include <tonemapping_fragment>');
}; m.customProgramCacheKey = () => 'k' + kind; return m; };
scene.add(new THREE.HemisphereLight('#e2ecff', '#b8a486', 0.95));
const sun = new THREE.DirectionalLight('#ffecd0', 2.55), SUN = new THREE.Vector3(-0.6, 0.6, 0.52).normalize(); sun.position.copy(SUN); scene.add(sun, sun.target);
const fill = new THREE.DirectionalLight('#f1e6d6', 0.5); fill.position.set(0.6, 0.4, -0.5); scene.add(fill);
const SHADOW = Q.get('shadow') !== '0';
if (SHADOW) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; sun.castShadow = true; sun.shadow.mapSize.setScalar(PHONE ? 2048 : 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.5; }
let shT = 0; const shadowSoon = (ms = 180) => { if (SHADOW) shT = performance.now() + ms; };
const shadowFit = () => { const d = camera.position.distanceTo(controls.target), S = Math.min(1900, Math.max(170, d * 0.72)), c = sun.shadow.camera, tx = Math.round(controls.target.x / 8) * 8, tz = Math.round(controls.target.z / 8) * 8;
  c.left = c.bottom = -S; c.right = c.top = S; c.near = 100; c.far = 9000; c.updateProjectionMatrix(); sun.target.position.set(tx, 0, tz); sun.position.set(tx, 0, tz).addScaledVector(SUN, 4500); sun.target.updateMatrixWorld(); sun.updateMatrixWorld(); renderer.shadowMap.needsUpdate = true; M.__dirty = true; };
// ---------- arazi: 1,6 km'lik karolar; yakında kendi dokusu, uzakta ortak doku ----------
const tex = new THREE.TextureLoader(), tload = (f, cb) => { const t = tex.load(f, () => { M.__dirty = true; cb && cb(); }); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = PHONE ? 2 : 8; return t; };
const farMat = mat(new THREE.MeshLambertMaterial({ map: tload('./data/g/far.jpg' + DV) }), 'g'), tiles = [];
{
  const { nx, nz, step, x0, z0, w, d } = meta, N = meta.gts / step, H = (i, j) => T[Math.min(nz - 1, Math.max(0, j)) * nx + Math.min(nx - 1, Math.max(0, i))] / 10, has = new Set(meta.gt);
  for (let j0 = 0; j0 < nz - 1; j0 += N) for (let i0 = 0; i0 < nx - 1; i0 += N) {
    const key = `${i0 / N}_${j0 / N}`; if (!has.has(key)) continue;
    const mk = (q) => { const cw = Math.ceil(Math.min(N, nx - 1 - i0) / q), ch = Math.ceil(Math.min(N, nz - 1 - j0) / q), P = [], R = [], U = [], I = [];
      for (let j = 0; j <= ch; j++) for (let i = 0; i <= cw; i++) { const a = Math.min(nx - 1, i0 + i * q), b = Math.min(nz - 1, j0 + j * q); P.push(x0 + a * step, H(a, b), z0 + b * step); const gx = H(a - 1, b) - H(a + 1, b), gz = H(a, b - 1) - H(a, b + 1), l = Math.hypot(gx, 2 * step, gz); R.push(gx / l, 2 * step / l, gz / l); U.push(a, b); }
      for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) { const a = j * (cw + 1) + i, b = a + 1, c = a + cw + 1, e = c + 1; if (Math.max(P[3 * a + 1], P[3 * b + 1], P[3 * c + 1], P[3 * e + 1]) < 0) continue; I.push(a, c, b, e, b, c); }
      const edge = []; for (let i = 0; i <= cw; i++) edge.push(i); for (let j = 1; j <= ch; j++) edge.push(j * (cw + 1) + cw); for (let i = cw - 1; i >= 0; i--) edge.push(ch * (cw + 1) + i); for (let j = ch - 1; j >= 0; j--) edge.push(j * (cw + 1));
      const s = P.length / 3; for (const e of edge) { P.push(P[3 * e], P[3 * e + 1] - 14, P[3 * e + 2]); R.push(R[3 * e], R[3 * e + 1], R[3 * e + 2]); U.push(U[2 * e], U[2 * e + 1]); }
      for (let k = 0; k + 1 < edge.length; k++) if (P[3 * edge[k] + 1] > 0.3 || P[3 * edge[k + 1] + 1] > 0.3) I.push(edge[k], edge[k + 1], s + k, edge[k + 1], s + k + 1, s + k);
      const near = new Float32Array(U.length), far = new Float32Array(U.length); for (let k = 0; k < U.length; k += 2) { near[k] = (U[k] - i0) / N; near[k + 1] = 1 - (U[k + 1] - j0) / N; far[k] = U[k] * step / w; far[k + 1] = 1 - U[k + 1] * step / d; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(R, 3)); g.setIndex(I); const n = new THREE.BufferAttribute(near, 2), f = new THREE.BufferAttribute(far, 2); g.setAttribute('uv', f); g.computeBoundingSphere(); return { g, n, f }; };
    const hi = mk(1), lo = mk(4), m = new THREE.Mesh(lo.g, farMat); m.name = 'terrain'; m.receiveShadow = true; m.matrixAutoUpdate = false; scene.add(m);
    tiles.push({ key, m, hi, lo, x: x0 + (i0 + N / 2) * step, z: z0 + (j0 + N / 2) * step, map: null, state: 0 });
  }
}
const nearMats = []; const TN = PHONE ? 9 : 20;
function tileStep() {
  const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z, L = tiles.map((t) => [Math.hypot(Math.max(0, Math.abs(t.x - cx) - 800), Math.max(0, Math.abs(t.z - cz) - 800), cy * 0.8), Math.hypot(t.x - controls.target.x, t.z - controls.target.z), t]);
  L.sort((a, b) => a[0] * 0.5 + a[1] - b[0] * 0.5 - b[1]); const D = PHONE ? 3400 : 5600;
  L.forEach(([d, , t], r) => {
    const g = d < 5200 ? t.hi : t.lo; if (t.m.geometry !== g.g) { t.m.geometry = g.g; M.__dirty = true; }
    const want = r < TN && d < D;
    if (want && !t.map) { t.state = 1; t.map = tload(`./data/g/g_${t.key}.jpg${DV}`, () => { t.state = 2; }); t.mat = mat(new THREE.MeshLambertMaterial({ map: t.map }), 'g'); }
    if (!want && t.map && (r > TN + 3 || d > D * 1.2)) { t.m.material = farMat; t.map.dispose(); t.mat.dispose(); t.map = null; t.state = 0; M.__dirty = true; }
    const near = t.state === 2; if (near && t.m.material !== t.mat) { t.m.material = t.mat; M.__dirty = true; }
    for (const q of [t.hi, t.lo]) { const a = near ? q.n : q.f; if (q.g.attributes.uv !== a) { q.g.setAttribute('uv', a); M.__dirty = true; } }
  });
}
// maket kenarı
{
  const { nx, nz, step, x0, z0 } = meta, ring = [], pos = [], col = [], lin = (v) => Math.pow(v / 255, 2.2);
  for (let i = 0; i < nx; i++) ring.push([i, 0]); for (let j = 1; j < nz; j++) ring.push([nx - 1, j]); for (let i = nx - 2; i >= 0; i--) ring.push([i, nz - 1]); for (let j = nz - 2; j >= 0; j--) ring.push([0, j]);
  const P = ring.map(([i, j]) => { const h = T[j * nx + i] / 10; return [x0 + i * step, Math.max(h, 0.25), z0 + j * step, h < 0.25]; });
  for (let k = 0; k + 1 < P.length; k++) { const a = P[k], b = P[k + 1], s = a[3] && b[3], c = s ? [88, 142, 152] : [164, 136, 96], e = s ? [54, 96, 108] : [116, 92, 64]; for (const v of [[a, a[1], c], [a, -70, e], [b, b[1], c], [b, b[1], c], [a, -70, e], [b, -70, e]]) { pos.push(v[0][0], v[1], v[0][2]); col.push(...v[2].map(lin)); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));
}
// ---------- deniz ----------
{
  const pos = [], idx = []; for (const poly of meta.sea) { const R = poly.map((r) => { const a = []; for (let i = 0; i < r.length; i += 2) a.push(new THREE.Vector2(Math.max(meta.x0, Math.min(meta.x0 + meta.w, r[i])), Math.max(meta.z0, Math.min(meta.z0 + meta.d, r[i + 1])))); return a; }), tr = THREE.ShapeUtils.triangulateShape(R[0], R.slice(1)), all = R.flat(), s = pos.length / 3; for (const v of all) pos.push(v.x, 0.25, v.y); for (const t of tr) { const [a, b, c] = t.map((q) => all[q]), up = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) < 0; idx.push(s + t[0], s + t[up ? 1 : 2], s + t[up ? 2 : 1]); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, mat(new THREE.MeshLambertMaterial({ color: '#6fa9b8' }), 't')); m.name = 'sea'; m.receiveShadow = true; scene.add(m); { const alt = new THREE.Mesh(new THREE.PlaneGeometry(meta.w, meta.d).rotateX(-Math.PI / 2), m.material); alt.position.set(meta.x0 + meta.w / 2, -0.9, meta.z0 + meta.d / 2); alt.name = 'sea-alt'; scene.add(alt); }
}
// ---------- evler ----------
const worker = new Worker(new URL('./worker.js?v=20261223c', import.meta.url)); worker.postMessage({ t: 'init', meta: { x0: meta.x0, z0: meta.z0, reg: meta.reg } });
const hm = mat(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 'v'), hmW = mat(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 'v');
{ const prev = hmW.onBeforeCompile; hmW.onBeforeCompile = (sh) => { prev(sh);
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 wd;\nvarying vec4 vWd;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWd = wd * 0.02;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vWd;').replace('#include <color_fragment>', `#include <color_fragment>
  if (vWd.w > 1.5 && vWd.z > 1.3) { float nf = max(1.0, floor(vWd.w / 2.7 + 0.4)), nb = max(1.0, floor(vWd.z / 1.65 + 0.3)); vec2 g = vec2(vWd.x * nb / vWd.z, vWd.y * nf / vWd.w), w = max(fwidth(g), vec2(1e-4)), q = (abs(fract(g) - vec2(0.5, 0.5)) - vec2(0.26, 0.27)) / w, fr = (abs(fract(g) - vec2(0.5, 0.5)) - vec2(0.33, 0.31)) / w;
    float lod = 1.0 - smoothstep(0.12, 0.35, max(w.x, w.y)), wm = mix(0.28, clamp(0.5 - max(q.x, q.y), 0.0, 1.0), lod), fm = lod * clamp(0.5 - max(fr.x, fr.y), 0.0, 1.0);
    diffuseColor.rgb = mix(mix(diffuseColor.rgb, diffuseColor.rgb * 1.25 + 0.03, fm), vec3(0.045, 0.04, 0.042), wm * 0.86); }`); }; hmW.customProgramCacheKey = () => 'kvw'; }
const chunks = new Map(), stats = (M.__stats = { houses: meta.nh, tris: 0 }); let busy = 0, left = Object.keys(meta.houses).length;
worker.onmessage = (e) => {
  const m = e.data;
  if (m.t === 'region') { for (const c of m.chunks) { const o = chunks.get(c.key); if (o) o.lod = -1; else chunks.set(c.key, { ...c, mesh: null, lod: -1, pending: false }); } left--; progress(); schedule(); return; }
  busy--; const c = chunks.get(m.key); c.pending = false; if (c.mesh) { stats.tris -= c.mesh.geometry.index.count / 3; scene.remove(c.mesh); c.mesh.geometry.dispose(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(m.col, 4, true)); if (m.wd) g.setAttribute('wd', new THREE.BufferAttribute(m.wd, 4)); g.setIndex(new THREE.BufferAttribute(m.idx, 1)); g.computeBoundingSphere();
  c.mesh = new THREE.Mesh(g, m.wd ? hmW : hm); c.mesh.name = 'h' + m.lod; c.lod = m.lod; c.mesh.castShadow = m.lod > 0; c.mesh.receiveShadow = true; c.mesh.matrixAutoUpdate = false; scene.add(c.mesh); stats.tris += m.idx.length / 3; M.__dirty = true; if (m.lod) shadowSoon(350); progress(); schedule();
};
function schedule() {
  const cand = []; for (const [k, c] of chunks) { if (c.pending) continue; const d = Math.hypot(c.x - camera.position.x, c.z - camera.position.z, camera.position.y * 0.9), t = Math.hypot(c.x - controls.target.x, c.z - controls.target.z) + Math.max(0, camera.position.distanceTo(controls.target) - (PHONE ? 500 : 900)), n = Math.min(d, t), h = c.lod < 0 ? 1 : 1.18;
    let w = n < NEAR ? 2 : n < MID ? 1 : 0; if (c.lod > w && n < (c.lod === 2 ? NEAR : MID) * h) w = c.lod; if (w !== c.lod) cand.push([c.lod < 0 ? n * 0.4 : n, k, w]); }
  cand.sort((a, b) => a[0] - b[0]); for (const [, k, w] of cand) { if (busy >= 3) break; busy++; chunks.get(k).pending = true; worker.postMessage({ t: 'build', key: k, lod: w }); }
}
const byDist = (K) => K.map((k) => { const [a, b] = k.split('_').map(Number); return [k, Math.hypot(meta.x0 + (a + 0.5) * meta.reg - controls.target.x, meta.z0 + (b + 0.5) * meta.reg - controls.target.z)]; }).sort((p, q) => p[1] - q[1]).map((p) => p[0]);
{ const q = byDist(Object.keys(meta.houses)), get = async () => { while (q.length) { const k = q.shift(), buf = await (await fetch(`./data/h_${k}.bin${DV}`)).arrayBuffer(); worker.postMessage({ t: 'region', key: k, buf }, [buf]); } }; for (let i = 0; i < 6; i++) get(); }
function progress() { let n = 0, h = 0; let nn = 0, hn = 0; for (const c of chunks.values()) { const v = Math.hypot(c.x - controls.target.x, c.z - controls.target.z) < 2600; n++; nn += v; if (c.mesh) { h++; hn += v; } } if (!left && h >= n && !lmBusy && M.__lmIndex) M.__ready = true; const el = $('load'); if (!el) return; const p = left ? 0.25 * (1 - left / Object.keys(meta.houses).length) : 0.25 + 0.55 * hn / Math.max(1, nn); if (!left && hn >= nn * 0.98) { el.remove(); M.__firstMs = Math.round(performance.now()); } else el.textContent = `Şehir yükleniyor… %${Math.min(99, Math.round(p * 125))}`; }
// ---------- anıtlar ----------
const lmMat = mat(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }), 'v'), wallMat = mat(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 'd'), lms = [], lmQ = []; let lmBusy = 0; const LMF = PHONE ? 5200 : 11000;
async function lmLoad(t) { lmBusy++;
  try { const buf = await (await fetch(`./data/lm/lm_${t[0]}_${t[1]}.bin${DV}`)).arrayBuffer(), dv = new DataView(buf), nv = dv.getUint32(0, true), ni = dv.getUint32(4, true); let o = 16; const p = new Uint16Array(buf, o, nv * 3); o += nv * 6; o += (4 - o % 4) % 4; const c = new Uint8Array(buf, o, nv * 4).slice(); o += nv * 4;
    for (let i = 0; i < c.length; i += 4) { for (let q = 0; q < 3; q++) c[i + q] = Math.round(255 * Math.pow(c[i + q] / 255, 2.2)); c[i + 3] = [255, 170, 85][c[i + 3]]; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 4, true)); g.setIndex(new THREE.BufferAttribute(nv < 65536 ? new Uint16Array(buf, o, ni) : new Uint32Array(buf.slice(o)), 1)); g.computeBoundingSphere();
    const m = new THREE.Mesh(g, lmMat); m.name = 'lm'; m.scale.setScalar(0.05); m.position.set(dv.getFloat32(8, true), -60, dv.getFloat32(12, true)); m.castShadow = m.receiveShadow = true; scene.add(m); lms.push({ m, x: t[2], z: t[3], far: LMF }); stats.tris += ni / 3; M.__dirty = true; shadowSoon(350);
  } catch (e) { console.warn('lm', t, e); } lmBusy--; lmPump(); progress(); }
function lmPump() { while (lmBusy < 6) { let b = -1, bd = LMF + camera.position.y; lmQ.forEach((t, k) => { const d = Math.hypot(t[2] - controls.target.x, t[3] - controls.target.z); if (d < bd) { bd = d; b = k; } }); if (b < 0) break; lmLoad(lmQ.splice(b, 1)[0]); } }
fetch('./data/lm/index.json' + DV).then((r) => r.json()).then((L) => { lmQ.push(...L); M.__lmIndex = true; lmPump(); });
{ const m = new THREE.Mesh(buildKizKulesi(THREE), wallMat); m.castShadow = true; scene.add(m); lms.push({ m, x: KIZ.ox, z: KIZ.oz, far: 9000 }); }
fetch('./data/walls.json' + DV).then((r) => r.json()).then((W) => { for (const c of buildSurlar(THREE, W, ground)) for (const [g, far] of [[c.base, 16000], [c.detail, PHONE ? 1300 : 2600]]) if (g) { const m = new THREE.Mesh(g, wallMat); m.name = 'sur'; m.castShadow = far > 9000; m.receiveShadow = true; scene.add(m); lms.push({ m, x: c.x, z: c.z, far }); stats.tris += g.attributes.position.count / 3; } M.__dirty = true; shadowSoon(350); });
// ---------- ağaçlar ----------
fetch('./data/trees.bin' + DV).then((r) => r.arrayBuffer()).then((b) => {
  const a = new Float32Array(b), gs = [new THREE.IcosahedronGeometry(3, 0), new THREE.ConeGeometry(1.7, 13, 5)]; gs[0].scale(1, 1.05, 1); gs[0].translate(0, 4, 0); gs[1].translate(0, 6.8, 0);
  const tm = mat(new THREE.MeshLambertMaterial({ flatShading: true }), 't'), B = new Map(), pal = [['#6d8f3c', '#5d8033', '#7d9a45', '#8a9f4c', '#547a34'], ['#3f5f34', '#37562f', '#48683a']].map((l) => l.map((c) => new THREE.Color(c))), m4 = new THREE.Matrix4(), st = PHONE ? 2 : 1;
  for (let i = 0; i < a.length / 4; i += st) { const cy = a[4 * i + 3] < 0 ? 1 : 0, k = `${Math.floor((a[4 * i] - meta.x0) / 1600)}_${Math.floor((a[4 * i + 2] - meta.z0) / 1600)}_${cy}`; let L = B.get(k); if (!L) B.set(k, (L = [])); L.push(i); }
  for (const [k, L] of B) { const cy = +k.split('_')[2], im = new THREE.InstancedMesh(gs[cy], tm, L.length); let sx = 0, sz = 0; L.forEach((i, n) => { const s = Math.abs(a[4 * i + 3]) * (PHONE ? 1.12 : 1); m4.makeScale(s, s, s).setPosition(a[4 * i], a[4 * i + 1] - 0.4, a[4 * i + 2]); im.setMatrixAt(n, m4); im.setColorAt(n, pal[cy][(i * 7) % pal[cy].length]); sx += a[4 * i]; sz += a[4 * i + 2]; }); im.name = 'trees'; im.castShadow = true; im.computeBoundingSphere(); scene.add(im); lms.push({ m: im, x: sx / L.length, z: sz / L.length, far: PHONE ? 3600 : 11000 }); }
  M.__dirty = true; shadowSoon(350);
});
// ---------- tekneler (temsilî): kayıklar ve yelkenliler ----------
{
  const lin = (h) => new THREE.Color(h), G = (parts) => { const p = [], c = []; for (const [tri, h] of parts) { const k = lin(h); for (const v of tri) { p.push(...v); c.push(k.r, k.g, k.b); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return g; };
  const hull = (L, W, H, col, deck) => { const a = [-L / 2, H * 1.25, 0], b = [L / 2, H * 1.35, 0], l0 = [-L * 0.22, H, -W / 2], l1 = [L * 0.2, H, -W / 2], r0 = [-L * 0.22, H, W / 2], r1 = [L * 0.2, H, W / 2], k0 = [-L * 0.3, -0.4, 0], k1 = [L * 0.3, -0.4, 0]; return [[[a, l0, k0, l0, l1, k0, l1, k1, k0, l1, b, k1, a, k0, r0, r0, k0, r1, r1, k0, k1, r1, k1, b], col], [[a, r0, l0, l0, r0, r1, l0, r1, l1, l1, r1, b], deck]]; };
  const box = (x0, x1, y0, y1, z0, z1, h) => { const v = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], f = [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [3, 2, 6, 7]]; return [f.flatMap(([a, b, c, d]) => [v[a], v[b], v[c], v[a], v[c], v[d]]), h]; };
  const sail = (x, w, y0, y1, h = '#f1e8d2') => [[[x, y0, -w], [x + 0.8, y0, w], [x + 0.5, y1, w * 0.8], [x, y0, -w], [x + 0.5, y1, w * 0.8], [x, y1, -w * 0.8]], h];
  const kayik = G([...hull(9, 1.7, 0.7, '#7a4a2c', '#b98a58'), box(-1.2, -0.8, 0.7, 1.6, -0.3, 0.3, '#8c3a2a'), box(0.9, 1.3, 0.7, 1.6, -0.3, 0.3, '#3c5470')]);
  const gemi = G([...hull(34, 9, 3.4, '#5a3a26', '#a57c50'), box(-17, -9, 3.4, 6, -3, 3, '#6b4630'), ...[-8, 2, 11].flatMap((x, i) => [box(x - 0.25, x + 0.25, 3, 25 - i * 2 % 5, -0.25, 0.25, '#4a3524'), sail(x + 0.4, 7, 7, 14), sail(x + 0.4, 5.4, 15, 21)])]);
  const lat = G([...hull(17, 4.6, 1.5, '#6b4630', '#b08656'), box(-0.2, 0.2, 1, 13, -0.2, 0.2, '#4a3524'), [[[-6, 3, 0.4], [7, 5, 0.4], [3, 16, 0.4]], '#efe4cb']]);
  let sd = 1786; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, water = (x, z, r) => { for (let k = 0; k < 6; k++) if (ground(x + r * Math.cos(k), z + r * Math.sin(k)) > -2.5) return false; return ground(x, z) < -2.5; };
  const bm = mat(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }), 't'), put = (g, n, r, boxes) => { const im = new THREE.InstancedMesh(g, bm, n), m = new THREE.Matrix4(); let i = 0, q = 0; while (i < n && q++ < n * 60) { const b = boxes[Math.floor(rnd() * boxes.length)], x = b[0] + rnd() * (b[2] - b[0]), z = b[1] + rnd() * (b[3] - b[1]); if (!water(x, z, r)) continue; m.makeRotationY(rnd() * 6.28).setPosition(x, 0.25, z); im.setMatrixAt(i++, m); } im.count = i; im.name = 'boats'; im.computeBoundingSphere(); scene.add(im); };
  put(kayik, PHONE ? 180 : 320, 26, [[-1300, -100, 700, 800], [-3000, -2200, -1000, 100], [600, -500, 3000, 1500], [1500, -2600, 5000, 0], [5000, -7000, 7300, -3500]]); put(gemi, 34, 60, [[-900, 100, 300, 560], [100, -300, 1700, 900], [-2100, -1050, -950, -300]]); put(lat, 60, 40, [[-1200, 100, 900, 800], [600, 300, 3200, 3600], [-3500, 2700, 0, 4200], [2000, -2500, 4500, -600]]);
}
// ---------- yer adları ve bilgi kartı ----------
const box = document.createElement('div'); box.id = 'labels'; document.body.appendChild(box); const labels = [], TAG = ['Belgeli', 'Kısmen belgeli', 'Tahmini'], card = $('card');
for (const [n, x, z, h, sub, cls, pr] of [...PLACES, ...AREAS]) { const el = document.createElement(cls === undefined || typeof cls === 'number' ? 'button' : 'div'), area = typeof cls === 'string'; el.className = 'lab' + (area ? ' area ' + cls : ''); el.textContent = n; if (area) el.setAttribute('aria-hidden', 'true'); box.appendChild(el);
  const l = { el, area, sea: cls === 'sea', n, p: new THREE.Vector3(x, Math.max(0, ground(x, z)) + h, z), w: n.length * (area ? 9.5 : 6.6) + 14, on: false, pr: pr || 1 }; labels.push(l); if (!area) el.onclick = () => { card.hidden = false; $('sheet').hidden = true; card.querySelector('h2').textContent = n; const t = card.querySelector('.tag'); t.textContent = TAG[cls || 0]; t.style.setProperty('--k', ['var(--a)', 'var(--b)', 'var(--c)'][cls || 0]); card.querySelector('p').textContent = sub || ''; }; }
M.__labels = labels; const lv = new THREE.Vector3();
const drawLabels = () => { const W = innerWidth, H = innerHeight, placed = [], cand = [];
  for (const l of labels) { lv.copy(l.p).project(camera); const d = camera.position.distanceTo(l.p), ok = lv.z < 1 && Math.abs(lv.x) < 1.02 && Math.abs(lv.y) < 1.02 && (l.area ? d > (l.sea ? 1200 : 1300) && d < 17000 : d < (PHONE ? 4200 : 6000) * l.pr); if (ok) cand.push([d * (l.area ? 0.45 : 1) / l.pr, l, (lv.x + 1) * W / 2, (1 - lv.y) * H / 2]); else if (l.on) { l.on = false; l.el.style.display = 'none'; } }
  cand.sort((a, b) => a[0] - b[0]); for (const [, l, x, y] of cand) { if (y < 58 || placed.some((q) => Math.abs(q[0] - x) < (q[2] + l.w) / 2 + 4 && Math.abs(q[1] - y) < 23)) { if (l.on) { l.on = false; l.el.style.display = 'none'; } continue; } placed.push([x, y, l.w]); if (!l.on) { l.on = true; l.el.style.display = 'block'; } l.el.style.transform = `translate(-50%,-100%) translate(${x.toFixed(1)}px,${(y - 9).toFixed(1)}px)`; } };
// ---------- arayüz ----------
let fly = null; const go = (x, z, dist) => { const t = new THREE.Vector3(x, Math.max(0, ground(x, z)), z), k = narrow * dist; fly = { t0: performance.now(), a: controls.target.clone(), b: t, c: camera.position.clone(), d: new THREE.Vector3(x + 0.5 * k, t.y + 0.55 * k, z + 0.67 * k) }; };
const sheet = $('sheet'), body = $('sheetBody'), openSheet = (h) => { card.hidden = true; const same = !sheet.hidden && sheet.dataset.k === h; sheet.hidden = same; sheet.dataset.k = h; if (!same) sheet.scrollTop = 0; return !same; };
$('bPlaces').onclick = () => { if (!openSheet('p')) return; body.innerHTML = '<h2>Yerler</h2><div id="places"></div>'; for (const [n, x, z, d] of INFO.jumps) { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.onclick = () => { sheet.hidden = true; go(x, z, d); }; $('places').append(b); } };
$('bInfo').onclick = () => { if (openSheet('i')) body.innerHTML = INFO.html; };
$('bSrc').onclick = (e) => { const on = uSrc.value ? 0 : 1; uSrc.value = on; e.currentTarget.setAttribute('aria-pressed', !!on); $('legend').hidden = !on; card.hidden = true; M.__dirty = true; }; if (Q.get('src') === '1') $('bSrc').click();
for (const b of document.querySelectorAll('.close')) b.onclick = () => { b.parentElement.hidden = true; }; addEventListener('keydown', (e) => { if (e.key === 'Escape') sheet.hidden = card.hidden = true; });
// ---------- döngü: yalnız bir şey değişince çiz ----------
controls.addEventListener('change', () => { M.__dirty = true; shadowSoon(); }); controls.addEventListener('start', () => { fly = null; });
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); M.__dirty = true; });
let last = 0, frames = 0;
function loop(now) {
  requestAnimationFrame(loop);
  if (fly) { let k = Math.min(1, (now - fly.t0) / 1400); if (matchMedia('(prefers-reduced-motion:reduce)').matches) k = 1; const e = k * k * (3 - 2 * k); controls.target.lerpVectors(fly.a, fly.b, e); camera.position.lerpVectors(fly.c, fly.d, e); camera.position.y += Math.sin(Math.PI * e) * fly.a.distanceTo(fly.b) * 0.22; M.__dirty = true; if (k >= 1) { fly = null; shadowSoon(); } }
  controls.update(); const t = controls.target; t.x = Math.max(meta.x0, Math.min(meta.x0 + meta.w, t.x)); t.z = Math.max(meta.z0, Math.min(meta.z0 + meta.d, t.z)); const g = Math.max(0, ground(t.x, t.z)); if (!fly && Math.abs(t.y - g) > 0.5) t.y += (g - t.y) * 0.2;
  const mn = Math.max(0, ground(camera.position.x, camera.position.z)) + 18; if (camera.position.y < mn) camera.position.y = mn;
  if (shT && now > shT && !fly) { shT = 0; shadowFit(); }
  if (now - last > 220) { last = now; schedule(); lmPump(); tileStep(); for (const L of lms) { const v = Math.hypot(L.x - camera.position.x, L.z - camera.position.z, L.far < 4000 ? camera.position.y : 0) < L.far + (L.far < 4000 ? 0 : camera.position.y); if (L.m.visible !== v) { L.m.visible = v; M.__dirty = true; } } }
  if (!M.__dirty) return; M.__dirty = false; renderer.render(scene, camera); drawLabels(); M.__frames = ++frames;
}
Object.assign(M, { __scene: scene, __camera: camera, __controls: controls, __renderer: renderer, __ground: ground, __meta: meta, __chunks: chunks, __go: go }); requestAnimationFrame(loop);
import('./notes.js?v=20261223c').then((n) => n.installNotes(M, $('bar'))).catch((e) => console.warn('notes', e));
