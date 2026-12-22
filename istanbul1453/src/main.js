// İstanbul 1453: motor. Veri: data/ (istanbul1453-src/tools/build_1453.py üretir). Görünüm ve kumanda İstanbul 3D v2 ile aynı.
import * as THREE from '../../istanbul3d-v2/lib/three.module.min.js';
import { OrbitControls } from '../../istanbul3d-v2/lib/OrbitControls.js';
import { buildSurlar } from './sur.js?v=20261222a';
import { buildYapilar } from './yapi.js?v=20261222a';
import { buildKusatma } from './kusatma.js?v=20261222a';
const Q = new URLSearchParams(location.search), DV = '?v=20261222a';
const PHONE = innerWidth < 700 || (matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 820);
const $ = (id) => document.getElementById(id);
const M = (window.__map1453 = { __labels: [], __dirty: true, __mobile: PHONE });
const [C, tbuf, hbuf, trbuf] = await Promise.all([fetch('./data/city.json' + DV).then((r) => r.json()), ...['terrain', 'houses', 'trees'].map((f) => fetch(`./data/${f}.bin${DV}`).then((r) => r.arrayBuffer()))]);
const { x0: X0, z0: Z0, step: ST, nx: NX, nz: NZ, core: CORE } = C, X1 = X0 + (NX - 1) * ST, Z1 = Z0 + (NZ - 1) * ST;

// ---------- arazi: çekirdek (şehir) 25 m, dışı 50 m. Dış bölgede ara düğümler kaba üçgenlerin üstüne oturtulur ki ground() çizilen yüzeyle aynı olsun.
const T = new Float32Array(NX * NZ); { const s = new Int16Array(tbuf); for (let k = 0; k < T.length; k++) T[k] = s[k] / 10; }
const inCore = (i, j) => i >= CORE.i0 && i < CORE.i1 && j >= CORE.j0 && j < CORE.j1;        // hücre (sol üst düğümü) çekirdekte mi
for (let j = 0; j < NZ - 1; j += 2) for (let i = 0; i < NX - 1; i += 2) {
  if (inCore(i, j)) continue;
  const a = T[j * NX + i], b = T[j * NX + i + 2], c = T[(j + 2) * NX + i], e = T[(j + 2) * NX + i + 2];
  T[j * NX + i + 1] = (a + b) / 2; T[(j + 1) * NX + i] = (a + c) / 2; T[(j + 1) * NX + i + 1] = (b + c) / 2; T[(j + 1) * NX + i + 2] = (b + e) / 2; T[(j + 2) * NX + i + 1] = (c + e) / 2;
}
function ground(x, z) {
  const fx = (x - X0) / ST, fz = (z - Z0) / ST, i = Math.max(0, Math.min(NX - 2, Math.floor(fx))), j = Math.max(0, Math.min(NZ - 2, Math.floor(fz)));
  const u = Math.max(0, Math.min(1, fx - i)), v = Math.max(0, Math.min(1, fz - j)), a = T[j * NX + i], b = T[j * NX + i + 1], c = T[(j + 1) * NX + i], d = T[(j + 1) * NX + i + 1];
  return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
}
M.ground = ground;

// ---------- sahne ----------
const renderer = new THREE.WebGLRenderer({ antialias: !PHONE || devicePixelRatio < 2.5, powerPreference: 'high-performance', preserveDrawingBuffer: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, PHONE ? 1.5 : 2)); renderer.setSize(innerWidth, innerHeight); $('app').appendChild(renderer.domElement);
const BG = '#ecdcc4', scene = new THREE.Scene(); scene.background = new THREE.Color(BG); scene.fog = new THREE.Fog(BG, 14000, 34000);
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 20, 45000);
const controls = new OrbitControls(camera, renderer.domElement);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.12, maxPolarAngle: 1.3, minDistance: 110, maxDistance: 24000, screenSpacePanning: false, zoomToCursor: true });
controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE };                       // harita gibi: tek parmak gezdirir, iki parmak açı ve yakınlık
controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
const start = (Q.get('cam') || '').split(',').map(Number);
if (start.length === 6 && start.every(isFinite)) { camera.position.set(start[0], start[1], start[2]); controls.target.set(start[3], start[4], start[5]); }
else { const k = Math.min(1.7, Math.max(1, 0.62 / (innerWidth / innerHeight))); controls.target.set(-1150, 20, 1150); camera.position.set(-1150 + 3500 * k, 20 + 2500 * k, 1150 + 2700 * k); }   // açılış: doğudan, Ayasofya önde, surlar ufukta
Object.assign(M, { __renderer: renderer, __scene: scene, __camera: camera, __controls: controls, THREE });
const SAT = parseFloat(Q.get('sat') || '1.3'), CON = 1.07;
const vivid = (m) => { m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <tonemapping_fragment>', `float vL = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(vL), gl_FragColor.rgb, ${SAT.toFixed(3)})); gl_FragColor.rgb = max(vec3(0.0), (gl_FragColor.rgb - 0.18) * ${CON.toFixed(3)} + 0.18);\n#include <tonemapping_fragment>`); }; return m; };
scene.add(new THREE.HemisphereLight('#dfe9ff', '#b89a78', 0.66));
const sun = new THREE.DirectionalLight('#ffe9c4', 2.9), SUN = new THREE.Vector3(-0.62, 0.62, 0.48).normalize(); sun.position.copy(SUN); scene.add(sun); scene.add(sun.target);
const fill = new THREE.DirectionalLight('#f4e8d4', 0.55); fill.position.set(0.62, 0.38, -0.48); scene.add(fill);
const SHADOW = Q.get('shadow') !== '0';
if (SHADOW) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; sun.castShadow = true; sun.shadow.mapSize.set(PHONE ? 2048 : 4096, PHONE ? 2048 : 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.6; }
let shT = 0;
const shadowFit = () => {
  if (!SHADOW) return;
  const d = camera.position.distanceTo(controls.target), S = Math.min(2600, Math.max(260, d * 0.75)), c = sun.shadow.camera, tx = Math.round(controls.target.x / 8) * 8, tz = Math.round(controls.target.z / 8) * 8;
  c.left = -S; c.right = S; c.top = S; c.bottom = -S; c.near = 100; c.far = 9000; c.updateProjectionMatrix();
  sun.target.position.set(tx, 0, tz); sun.position.set(tx, 0, tz).addScaledVector(SUN, 4500); sun.target.updateMatrixWorld(); sun.updateMatrixWorld(); renderer.shadowMap.needsUpdate = true; M.__dirty = true;
};
const shadowSoon = (ms = 180) => { if (SHADOW) shT = performance.now() + ms; };
const stats = (M.stats = { tris: 0 });
const add = (mesh, shadow = true) => { mesh.castShadow = mesh.receiveShadow = shadow; scene.add(mesh); const g = mesh.geometry; stats.tris += (g.index ? g.index.count : g.attributes.position.count) / 3 * (mesh.count || 1); M.__dirty = true; return mesh; };

// ---------- arazi ağı ----------
{
  const tex = (f) => { const t = new THREE.TextureLoader().load(f + DV, () => { M.__dirty = true; }); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = PHONE ? 2 : 8; return t; };
  const mk = (i0, i1, j0, j1, step, skip, file, name) => {         // [i0..i1] x [j0..j1] düğüm aralığı, step düğüm adımı
    const ni = (i1 - i0) / step + 1, nj = (j1 - j0) / step + 1, pos = new Float32Array(ni * nj * 3), uv = new Float32Array(ni * nj * 2), idx = [];
    for (let b = 0, k = 0; b < nj; b++) for (let a = 0; a < ni; a++, k++) { const i = i0 + a * step, j = j0 + b * step; pos[3 * k] = X0 + i * ST; pos[3 * k + 1] = T[j * NX + i]; pos[3 * k + 2] = Z0 + j * ST; uv[2 * k] = a / (ni - 1); uv[2 * k + 1] = 1 - b / (nj - 1); }
    for (let b = 0; b < nj - 1; b++) for (let a = 0; a < ni - 1; a++) { if (skip && skip(i0 + a * step, j0 + b * step)) continue; const p = b * ni + a, q = p + 1, r = p + ni, s = r + 1; idx.push(p, r, q, s, q, r); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, vivid(new THREE.MeshLambertMaterial({ map: tex(file) }))); m.name = name; add(m); m.castShadow = false; return m;
  };
  mk(0, NX - 1, 0, NZ - 1, 2, inCore, './data/ground.jpg', 'arazi');
  mk(CORE.i0, CORE.i1, CORE.j0, CORE.j1, 1, null, './data/ground_c.jpg', 'arazi-sehir');
  const sg = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0); sg.rotateX(-Math.PI / 2); sg.translate((X0 + X1) / 2, 0, (Z0 + Z1) / 2);
  const sea = add(new THREE.Mesh(sg, vivid(new THREE.MeshLambertMaterial({ color: '#7fc8dc' })))); sea.castShadow = false; sea.name = 'deniz';
}

// ---------- evler ----------
const lin = (v) => Math.pow(v / 255, 2.2), hex = (h) => [lin(parseInt(h.slice(1, 3), 16)), lin(parseInt(h.slice(3, 5), 16)), lin(parseInt(h.slice(5, 7), 16))];
const WALLS = [['#d9c7a4', '#cdb590', '#e3d6bb', '#c9a77f', '#d6bfa0', '#e8dcc4'], ['#cfc5b0', '#d8cdb8', '#bcae96', '#e0d8c6', '#c7b79c', '#d2c2a6']].map((r) => r.map(hex));
const ROOFS = ['#b5553a', '#c0603f', '#a84e36', '#c46a45', '#b05f44', '#9d4a35'].map(hex), RUINK = hex('#b9ad98');
{
  const H = new Int16Array(hbuf), n = H.length / 7, cells = new Map(), CH = 900;
  for (let k = 0; k < n; k++) { const key = Math.floor(H[7 * k] / 2 / CH) + ',' + Math.floor(H[7 * k + 1] / 2 / CH); (cells.get(key) || cells.set(key, []).get(key)).push(k); }
  const mat = vivid(new THREE.MeshLambertMaterial({ vertexColors: true }));
  for (const list of cells.values()) {
    const P = [], K = [];
    const tri = (a, b, c, k) => { P.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); K.push(k[0], k[1], k[2], k[0], k[1], k[2], k[0], k[1], k[2]); };
    const quad = (a, b, c, d, k) => { tri(a, b, c, k); tri(a, c, d, k); };
    for (const k of list) {
      const x = H[7 * k] / 2, z = H[7 * k + 1] / 2, w = H[7 * k + 2] / 10, d = H[7 * k + 3] / 10, h = H[7 * k + 4] / 10, a = (H[7 * k + 5] / 10) * Math.PI / 180, st = H[7 * k + 6];
      const kind = st >> 8, ruin = (st >> 7) & 1, hipR = (st >> 6) & 1, kw = ruin ? RUINK : WALLS[kind === 1 || kind === 3 ? 1 : 0][st & 7] || WALLS[0][0], kr = ROOFS[(st >> 3) & 7] || ROOFS[0];
      const c = Math.cos(a), s = Math.sin(a), L = (u, v, y) => [x + c * u - s * v, y, z + s * u + c * v], hw = w / 2, hd = d / 2;
      let g0 = 1e9, g1 = -1e9; for (const [u, v] of [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]]) { const g = ground(x + c * u - s * v, z + s * u + c * v); g0 = Math.min(g0, g); g1 = Math.max(g1, g); }
      const yb = g0 - 0.6, ye = g1 + h, cs = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
      for (let q = 0; q < 4; q++) { const A = cs[q], B = cs[(q + 1) % 4]; quad(L(B[0], B[1], yb), L(A[0], A[1], yb), L(A[0], A[1], ye - (ruin ? (q % 2) * h * 0.5 : 0)), L(B[0], B[1], ye - (ruin ? ((q + 1) % 2) * h * 0.5 : 0)), q % 2 ? [kw[0] * 0.93, kw[1] * 0.93, kw[2] * 0.93] : kw); }
      if (ruin) continue;
      const o = 0.45, rh = hd * 0.62, e = hipR ? hd * 0.9 : 0, r1 = L(-hw + e, 0, ye + rh), r2 = L(hw - e, 0, ye + rh), a1 = L(-hw - o, -hd - o, ye), a2 = L(hw + o, -hd - o, ye), a3 = L(hw + o, hd + o, ye), a4 = L(-hw - o, hd + o, ye);
      quad(a2, a1, r1, r2, kr); quad(a4, a3, r2, r1, [kr[0] * 0.9, kr[1] * 0.9, kr[2] * 0.9]);
      tri(a1, a4, r1, hipR ? kr : kw); tri(a3, a2, r2, hipR ? kr : kw);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(K), 3)); g.computeVertexNormals(); g.computeBoundingSphere();
    const m = add(new THREE.Mesh(g, mat)); m.name = 'evler';
  }
}

// ---------- ağaçlar (karo başına çoğaltmalı ağ) ----------
{
  const R = new Int16Array(trbuf), n = R.length / 4, cells = new Map(), CH = 1500, dummy = new THREE.Object3D();
  for (let k = 0; k < n; k++) { const ty = R[4 * k + 3] === 1 ? 1 : 0, key = Math.floor(R[4 * k] / 2 / CH) + ',' + Math.floor(R[4 * k + 1] / 2 / CH) + ',' + ty; (cells.get(key) || cells.set(key, []).get(key)).push(k); }
  const round = new THREE.OctahedronGeometry(1, 0); round.scale(4.4, 4.8, 4.4); round.translate(0, 4.4, 0);                       // 8 üçgen
  const cone = new THREE.BufferGeometry(); { const r = 2.3, h = 11, v = [[r, 0, 0], [0, 0, r], [-r, 0, 0], [0, 0, -r]], p = []; for (let i = 0; i < 4; i++) p.push(...v[i], 0, h, 0, ...v[(i + 1) % 4]); cone.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); cone.computeVertexNormals(); }   // 4 üçgen
  const mr = vivid(new THREE.MeshLambertMaterial({ color: '#5e8f4a', flatShading: true })), mc = vivid(new THREE.MeshLambertMaterial({ color: '#3f6b45', flatShading: true }));
  M.__trees = [];
  for (const [key, list] of cells) {
    const ty = +key.split(',')[2], im = new THREE.InstancedMesh(ty ? cone : round, ty ? mc : mr, list.length), col = new THREE.Color();
    let cx = 0, cz = 0;
    list.forEach((k, q) => { const x = R[4 * k] / 2, z = R[4 * k + 1] / 2, s = R[4 * k + 2] / 100, small = R[4 * k + 3] === 2; dummy.position.set(x, ground(x, z) - 0.3, z); dummy.scale.setScalar(small ? s * 0.62 : s); dummy.rotation.y = k * 1.7; dummy.updateMatrix(); im.setMatrixAt(q, dummy.matrix); const f = 0.82 + ((k * 37) % 40) / 110; im.setColorAt(q, small ? col.setRGB(0.42 * f, 0.5 * f, 0.26 * f) : col.setRGB(f * (ty ? 0.75 : 0.9), f, f * 0.85)); cx += x; cz += z; });
    im.computeBoundingSphere(); add(im); im.receiveShadow = false; im.name = 'agac'; M.__trees.push({ mesh: im, x: cx / list.length, z: cz / list.length });
  }
}

// ---------- surlar, yapılar, kuşatma ----------
const lmMat = vivid(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
const far = [];                                                         // uzakta gizlenen ayrıntılar: {mesh, x, z, d}
for (const s of buildSurlar(THREE, C, ground)) { const m = add(new THREE.Mesh(s.g, lmMat)); m.name = s.name; if (s.far) far.push({ mesh: m, x: s.x, z: s.z, d: s.far }); }
for (const y of buildYapilar(THREE, C, ground)) { y.g.computeVertexNormals(); const m = add(new THREE.Mesh(y.g, lmMat)); m.name = 'y-' + y.id; }
const siege = new THREE.Group(), peace = new THREE.Group(); siege.visible = false; scene.add(siege, peace);
let siegeBuilt = false;
async function buildSiege() {
  if (siegeBuilt) return; siegeBuilt = true;
  const tents = new Int16Array(await (await fetch('./data/tents.bin' + DV)).arrayBuffer());
  for (const o of buildKusatma(THREE, C, ground, tents, vivid, lmMat)) { o.mesh.castShadow = true; o.mesh.receiveShadow = !o.mesh.isInstancedMesh; (o.both ? scene : o.peace ? peace : siege).add(o.mesh); const g = o.mesh.geometry; stats.tris += (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.mesh.count || 1); }
  M.__dirty = true; shadowSoon(200);
}

// ---------- etiketler ve bilgi kartları ----------
const labels = [], LB = $('labels'), v3 = new THREE.Vector3();
let MODE = Q.get('hour') === '1' || Q.get('mod') === 'kusatma' ? 1 : 0;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
for (const p of C.places) {
  if (p.t === 'batarya' && !p.kart) continue;
  const el = document.createElement('div'), sav = p.id.startsWith('s_'), osm = p.s === 1 && !sav && p.t !== 'kopru';
  el.className = 'lab' + (p.t === 'alan' ? ' area' : '') + (osm ? ' osm' : '') + (sav ? ' sav' : '');
  el.innerHTML = esc(p.ad) + (p.bugun && p.t !== 'alan' && p.lv < 2 ? `<small>${esc(p.bugun)}</small>` : p.bugun && p.t === 'alan' ? `<small>${esc(p.bugun)}</small>` : '');
  el.addEventListener('click', (e) => { e.stopPropagation(); openCard(p); });
  LB.appendChild(el);
  const hgt = { ayasofya: 62, sutun: (p.p.h || 20) + 8, kemer: 34, hisar: 50, kule: 45, hipodrom: 22, altinkapi: 30, saray: 26, otag: 22, kilise: (p.p.h || 12) + 12, manastir: 22 }[p.t] || 14;
  labels.push({ el, p: new THREE.Vector3(p.x, Math.max(0, ground(p.x, p.z)) + hgt, p.z), d: p, _s: 0, w: 0, h: 0, max: [26000, 9000, 3400][p.lv] * (PHONE ? 0.8 : 1) });
}
M.__labels = labels;
function drawLabels() {
  const w = innerWidth, h = innerHeight, used = [];
  for (const L of labels) {
    const s = L.d.s; let on = !(s === 1 && !MODE) && !(s === 2 && MODE);
    if (on) { const dist = camera.position.distanceTo(L.p); on = dist < L.max; if (on) { v3.copy(L.p).project(camera); on = v3.z < 1 && Math.abs(v3.x) < 1.05 && Math.abs(v3.y) < 1.05; } }
    if (on) {
      const x = (v3.x * 0.5 + 0.5) * w, y = (-v3.y * 0.5 + 0.5) * h; if (!L.w) { L.el.style.display = 'block'; L.w = L.el.offsetWidth; L.h = L.el.offsetHeight; L.el.style.display = 'none'; L._s = 0; }
      const r = [x - L.w / 2 - 3, y - L.h - 12, x + L.w / 2 + 3, y]; on = !used.some((u) => r[0] < u[2] && r[2] > u[0] && r[1] < u[3] && r[3] > u[1]);
      if (on) { used.push(r); L.el.style.left = x + 'px'; L.el.style.top = y + 'px'; L.el.style.transform = `translate(-50%, calc(-100% - ${L.d.t === 'alan' ? 0 : 10}px))`; L.sx = x; L.sy = y; }
    }
    if (on !== (L._s === 1)) { L.el.style.display = on ? 'block' : 'none'; L._s = on ? 1 : 0; }
  }
}
labels.sort((a, b) => a.d.lv - b.d.lv);
function openCard(p) {
  if (!p.kart) return;
  $('cardh').textContent = p.ad; $('cardb').textContent = p.bugun ? 'Bugün: ' + p.bugun : '';
  $('cardt').innerHTML = `<p>${esc(p.kart)}</p>` + (p.q ? '<p><span class="dv">doğrulanmadı</span> Bu kayıttaki yer, biçim ya da ad kesin değil.</p>' : '');
  $('srcs').hidden = true; $('card').hidden = false;
}
$('cardx').onclick = () => { $('card').hidden = true; }; $('srcx').onclick = () => { $('srcs').hidden = true; };
$('src').onclick = () => { $('card').hidden = true; $('srcs').hidden = !$('srcs').hidden; };
// yapıya dokununca: ekranda en yakın etiketli yerin kartı
let down = null;
renderer.domElement.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7 || performance.now() - down.t > 450) return;
  let best = null, bd = 46;
  for (const L of labels) { if (!L.d.kart || (L.d.s === 1 && !MODE) || (L.d.s === 2 && MODE)) continue; v3.set(L.p.x, Math.max(0, ground(L.p.x, L.p.z)) + 6, L.p.z).project(camera); if (v3.z > 1) continue; const d = Math.hypot((v3.x * 0.5 + 0.5) * innerWidth - e.clientX, (-v3.y * 0.5 + 0.5) * innerHeight - e.clientY); if (d < bd) { bd = d; best = L.d; } }
  if (best) openCard(best); else $('card').hidden = true;
});

// ---------- kuşatma düğmesi ----------
function setMode(m) {
  MODE = m ? 1 : 0; $('mod').textContent = MODE ? 'Kuşatma: açık' : 'Kuşatma: kapalı'; $('mod').classList.toggle('on', !!MODE); $('ttl').textContent = MODE ? 'İstanbul · Mayıs 1453 · taslak' : 'İstanbul · Mart 1453 · taslak';
  $('hour').value = String(MODE); $('hourtxt').textContent = MODE ? 'Kuşatma sırasında' : 'Kuşatma öncesi';
  siege.visible = !!MODE; peace.visible = !MODE; buildSiege(); M.__dirty = true; shadowSoon(100);
}
$('mod').onclick = () => setMode(!MODE);
$('hour').addEventListener('input', () => setMode($('hour').value === '1'));
M.setMode = setMode;

// ---------- döngü ----------
controls.addEventListener('change', () => { M.__dirty = true; shadowSoon(); });
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); M.__dirty = true; });
let frames = 0, lastFar = 0;
const TREE_FAR = PHONE ? 5200 : 9000;
function tick(now) {
  requestAnimationFrame(tick); controls.update();
  if (shT && now > shT) { shT = 0; shadowFit(); }
  if (now - lastFar > 300) {
    lastFar = now; const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
    for (const f of far) { const v = Math.hypot(f.x - cx, f.z - cz, cy) < f.d * (PHONE ? 0.7 : 1); if (v !== f.mesh.visible) { f.mesh.visible = v; M.__dirty = true; } }
    for (const t of M.__trees) { const v = Math.hypot(t.x - cx, t.z - cz, cy) < TREE_FAR; if (v !== t.mesh.visible) { t.mesh.visible = v; M.__dirty = true; } }
  }
  if (!M.__dirty) return;
  M.__dirty = false; renderer.render(scene, camera); drawLabels(); M.__frames = ++frames; M.__info = renderer.info.render.triangles;
}
setMode(MODE); shadowFit(); requestAnimationFrame(tick);
$('load').remove(); M.__ready = true;
import('./notes.js?v=20261222a').then((n) => n.installNotes(M, $('bar'))).catch((e) => console.warn('notes', e));
