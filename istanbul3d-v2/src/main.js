// İstanbul 3D v2: sıfırdan, okunabilir motor. Veri: data/ (tools/build_data.py üretir).
import * as THREE from '../lib/three.module.min.js';
import { OrbitControls } from '../lib/OrbitControls.js';
const Q = new URLSearchParams(location.search);
const PHONE = innerWidth < 700 || (matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 820);
const NEAR = PHONE ? 1300 : 2200;        // bu mesafeden yakın parçalar tam ayrıntı (çatılar, küçük binalar)
const $ = (id) => document.getElementById(id);
const M = (window.__map2 = { __labels: [], __dirty: true, __mobile: PHONE });

const meta = await (await fetch('./data/meta.json')).json();
const terrainBuf = await (await fetch('./data/terrain.bin')).arrayBuffer();
const T = new Int16Array(terrainBuf);
function ground(x, z) {
  const fx = (x - meta.x0) / meta.step, fz = (z - meta.z0) / meta.step;
  const i = Math.max(0, Math.min(meta.nx - 2, Math.floor(fx))), j = Math.max(0, Math.min(meta.nz - 2, Math.floor(fz)));
  const u = Math.max(0, Math.min(1, fx - i)), v = Math.max(0, Math.min(1, fz - j));
  const a = T[j * meta.nx + i] / 10, b = T[j * meta.nx + i + 1] / 10, c = T[(j + 1) * meta.nx + i] / 10, d = T[(j + 1) * meta.nx + i + 1] / 10;
  return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
}

// ---------- sahne ----------
const renderer = new THREE.WebGLRenderer({ antialias: !PHONE || devicePixelRatio < 2.5, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, PHONE ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
$('app').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#f1dcc4');
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 20, 40000);
const controls = new OrbitControls(camera, renderer.domElement);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.12, maxPolarAngle: 1.3, minDistance: 120, maxDistance: 17000, screenSpacePanning: false, zoomToCursor: true });
// harita gibi: tek parmak / sol tuş gezdirir, iki parmak / sağ tuş açıyı ve yakınlığı değiştirir
controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE };
controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
const start = (Q.get('cam') || '').split(',').map(Number);
if (start.length === 6 && start.every(isFinite)) { camera.position.set(start[0], start[1], start[2]); controls.target.set(start[3], start[4], start[5]); }
else { controls.target.set(-200, 15, 1500); camera.position.set(-200 + 1500, 1900, 1500 + 2300); }
// Güneş + gölge: gökten az dolgu ışığı, güçlü ve sıcak bir güneş; gölge haritası yalnız kamera durunca yenilenir (?shadow=0 kapatır)
scene.add(new THREE.HemisphereLight('#dfe9ff', '#a58a6c', 0.5));
const sun = new THREE.DirectionalLight('#ffe9c4', 2.9), SUN = new THREE.Vector3(-0.62, 0.62, 0.48).normalize();
sun.position.copy(SUN); scene.add(sun); scene.add(sun.target);
const SHADOW = Q.get('shadow') !== '0';
if (SHADOW) {
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  sun.castShadow = true; sun.shadow.mapSize.set(PHONE ? 2048 : 4096, PHONE ? 2048 : 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.6;
}
let shT = 0, shKey = '';
const shadowFit = () => {
  if (!SHADOW) return;
  const d = camera.position.distanceTo(controls.target), S = Math.min(2600, Math.max(260, d * 0.75)), c = sun.shadow.camera;
  const tx = Math.round(controls.target.x / 8) * 8, tz = Math.round(controls.target.z / 8) * 8;
  c.left = -S; c.right = S; c.top = S; c.bottom = -S; c.near = 100; c.far = 9000; c.updateProjectionMatrix();
  sun.target.position.set(tx, 0, tz); sun.position.set(tx, 0, tz).addScaledVector(SUN, 4500); sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
  renderer.shadowMap.needsUpdate = true; M.__dirty = true;
};
const shadowSoon = (ms = 180) => { if (SHADOW) shT = performance.now() + ms; };
M.__shadowFit = shadowFit; M.__sun = sun;

// ---------- arazi ----------
{
  const { nx, nz, step, x0, z0, w, d } = meta, pos = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2), idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
  for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) { pos[3 * k] = x0 + i * step; pos[3 * k + 1] = T[k] / 10; pos[3 * k + 2] = z0 + j * step; uv[2 * k] = (i * step) / w; uv[2 * k + 1] = 1 - (j * step) / (d * (3104 / 3104)); }
  for (let j = 0, q = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, e = c + 1; idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = e; idx[q++] = b; idx[q++] = c; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeVertexNormals();
  const tex = new THREE.TextureLoader().load(PHONE ? './data/ground_s.jpg' : './data/ground.jpg', () => { M.__dirty = true; });
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = PHONE ? 2 : 8;
  // doku z ekseninde alanın tamamını kaplar (TH/TW oranı d/w'ye eşit seçildi)
  const mesh = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex })); mesh.name = 'terrain'; mesh.receiveShadow = true; scene.add(mesh);
}
// ---------- deniz ----------
{
  const pos = [], idx = [];
  for (const poly of meta.sea) {
    const rings = poly.map((r) => { const a = []; for (let i = 0; i < r.length; i += 2) a.push(new THREE.Vector2(r[i], r[i + 1])); return a; });
    const tris = THREE.ShapeUtils.triangulateShape(rings[0], rings.slice(1)), all = rings.flat(), s = pos.length / 3;
    for (const v of all) pos.push(v.x, 0.25, v.y);
    for (const t of tris) idx.push(s + t[0], s + t[1], s + t[2]);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const sea = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: '#9dbab0', side: THREE.DoubleSide })); sea.name = 'sea'; scene.add(sea);
}
// ---------- ağaçlar ----------
fetch('./data/trees.bin').then((r) => r.arrayBuffer()).then((buf) => {
  const a = new Float32Array(buf), stepN = PHONE ? 2 : 1, n = Math.floor(a.length / 4 / stepN);
  const geo = new THREE.IcosahedronGeometry(3.2, 0); geo.scale(1, 1.25, 1); geo.translate(0, 4.2, 0);
  const im = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ flatShading: true }), n), m4 = new THREE.Matrix4(), c = new THREE.Color();
  const pal = ['#7f9a3e', '#93a84a', '#6f8c3a', '#a3b356', '#86963c'];
  for (let i = 0; i < n; i++) { const k = i * stepN * 4, s = a[k + 3]; m4.makeScale(s, s, s).setPosition(a[k], a[k + 1], a[k + 2]); im.setMatrixAt(i, m4); im.setColorAt(i, c.set(pal[i % pal.length])); }
  im.name = 'trees'; im.frustumCulled = false; im.castShadow = true; scene.add(im); M.__trees = im; M.__dirty = true;
});

// ---------- binalar ve yollar: işçi + parça yöneticisi ----------
const worker = new Worker(new URL('./worker.js', import.meta.url));
worker.postMessage({ t: 'init', meta, terrain: terrainBuf.slice(0) });
const bmat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const rmat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
const chunks = new Map();   // key -> {x,z,top,mesh,lod,want,pending}
let busy = 0, regionsLeft = meta.regions.length; const stats = (M.__stats = { chunks: 0, tris: 0, builds: 0 });
const mk = (m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(m.col, 3, true)); g.setIndex(new THREE.BufferAttribute(m.idx, 1)); g.computeBoundingSphere(); return g; };
worker.onmessage = (e) => {
  const m = e.data;
  if (m.t === 'region') { for (const c of m.chunks) chunks.set(c.key, { ...c, mesh: null, lod: -1, pending: false }); regionsLeft--; progress(); schedule(); }
  else if (m.t === 'chunk') {
    busy--; const c = chunks.get(m.key); if (!c) return; c.pending = false;
    if (c.mesh) { stats.tris -= c.mesh.geometry.index.count / 3; scene.remove(c.mesh); c.mesh.geometry.dispose(); }
    c.mesh = new THREE.Mesh(mk(m), bmat); c.mesh.name = 'b'; c.lod = m.lite ? 0 : 1; c.mesh.castShadow = c.mesh.receiveShadow = true; scene.add(c.mesh); shadowSoon(400);
    stats.tris += m.idx.length / 3; stats.builds++; M.__dirty = true; progress(); schedule();
  } else if (m.t === 'roads') { const r = new THREE.Mesh(mk(m), rmat); r.name = 'roads'; r.receiveShadow = true; scene.add(r); M.__dirty = true; }
};
const byDist = (keys, f) => keys.map((k) => { const [a, b] = k.split('_').map(Number); return [k, Math.hypot(meta.x0 + (a + 0.5) * f - controls.target.x, meta.z0 + (b + 0.5) * f - controls.target.z)]; }).sort((p, q) => p[1] - q[1]).map((p) => p[0]);
(async () => { for (const k of byDist(meta.regions, meta.reg)) { const buf = await (await fetch(`./data/b_${k}.bin`)).arrayBuffer(); worker.postMessage({ t: 'region', key: k, buf }, [buf]); } })();
(async () => { for (const k of byDist(meta.roadRegions, meta.reg)) { const buf = await (await fetch(`./data/r_${k}.bin`)).arrayBuffer(); worker.postMessage({ t: 'roads', key: k, buf }, [buf]); } })();
function schedule() {
  if (busy >= 2) return;
  const t = controls.target, cand = [];
  for (const [key, c] of chunks) {
    if (c.pending) continue;
    const d = Math.hypot(c.x - t.x, c.z - t.z), dc = Math.hypot(c.x - camera.position.x, c.z - camera.position.z), near = Math.min(d, dc);
    const want = near < NEAR ? 1 : near > NEAR * 1.25 ? 0 : c.lod < 0 ? 0 : c.lod;       // eşik çevresinde gidip gelmesin
    if (want !== c.lod) cand.push([c.lod < 0 ? near * 0.5 : near, key, want]);
  }
  cand.sort((a, b) => a[0] - b[0]);
  for (const [, key, want] of cand) { if (busy >= 2) break; busy++; chunks.get(key).pending = true; worker.postMessage({ t: 'build', key, lite: want === 0 }); }
}
function progress() {
  let done = 0; for (const c of chunks.values()) if (c.mesh) done++;
  stats.chunks = done; const el = $('load'); if (!el) return;
  if (regionsLeft === 0 && done >= chunks.size) { el.remove(); M.__ready = true; } else el.textContent = `Şehir yükleniyor… ${Math.round((done / Math.max(1, chunks.size + regionsLeft * 12)) * 100)}%`;
}

// ---------- simge yapılar: eski haritadan pişirilmiş modeller (data/lm, tools/bake_landmarks) ----------
const lmMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const lmTiles = (M.__lm = []);
const LM_FAR = PHONE ? 4500 : 9000;      // bundan uzaktaki karolar çizilmez
fetch('./data/lm/index.json').then((r) => r.json()).then(async (ix) => {
  const order = ix.tiles.map((t) => [Math.hypot(t[2] - controls.target.x, t[3] - controls.target.z), t]).sort((a, b) => a[0] - b[0]);
  for (const [, t] of order) {
    try {
      const buf = await (await fetch(`./data/lm/lm_${t[0]}_${t[1]}.bin`)).arrayBuffer(), dv = new DataView(buf);
      const nv = dv.getUint32(0, true), ni = dv.getUint32(4, true), ox = dv.getFloat32(8, true), oz = dv.getFloat32(12, true);
      let o = 16; const pos = new Uint16Array(buf, o, nv * 3); o += nv * 6; const col = new Uint8Array(buf, o, nv * 3); o += nv * 3; o += (4 - (o % 4)) % 4;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3, true)); g.setIndex(new THREE.BufferAttribute(nv < 65536 ? new Uint16Array(buf, o, ni) : new Uint32Array(buf, o, ni), 1));
      const mesh = new THREE.Mesh(g, lmMat); mesh.scale.setScalar(0.05); mesh.position.set(ox, -60, oz); mesh.name = 'lm'; mesh.updateMatrixWorld(); g.computeBoundingSphere();
      mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh); shadowSoon(400); lmTiles.push({ mesh, x: t[2], z: t[3] }); stats.tris += ni / 3; M.__dirty = true;
    } catch (e) { console.warn('lm', t, e); }
  }
  M.__lmReady = true;
}).catch((e) => console.warn('lm index', e));

// ---------- döngü: yalnız bir şey değişince çiz ----------
controls.addEventListener('change', () => { M.__dirty = true; shadowSoon(); });
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); M.__dirty = true; });
let lastSched = 0, frames = 0;
function loop(now) {
  requestAnimationFrame(loop);
  controls.update();
  const t = controls.target, g = ground(t.x, t.z); if (Math.abs(t.y - Math.max(0, g)) > 0.5) t.y += (Math.max(0, g) - t.y) * 0.2;
  const minY = Math.max(0, ground(camera.position.x, camera.position.z)) + 25; if (camera.position.y < minY) camera.position.y = minY;
  if (shT && now > shT) { shT = 0; shadowFit(); }
  if (now - lastSched > 250) { lastSched = now; schedule(); for (const L of lmTiles) { const v = Math.hypot(L.x - camera.position.x, L.z - camera.position.z) < LM_FAR + camera.position.y; if (L.mesh.visible !== v) { L.mesh.visible = v; M.__dirty = true; } } if (M.__trees) { const v = camera.position.distanceTo(t) < 4200; if (M.__trees.visible !== v) { M.__trees.visible = v; M.__dirty = true; } } }
  if (!M.__dirty) return;
  M.__dirty = false; renderer.render(scene, camera); M.__frames = ++frames;
}
Object.assign(M, { __scene: scene, __camera: camera, __controls: controls, __renderer: renderer, __ground: ground, __meta: meta, __chunks: chunks });
requestAnimationFrame(loop);

// ---------- hata bildir ----------
import('./notes.js').then((n) => n.installNotes(M, $('bar'))).catch((e) => console.warn('notes', e));
