// İstanbul 3D v2: sıfırdan, okunabilir motor. Veri: data/ (tools/build_data.py üretir).
import * as THREE from '../lib/three.module.min.js';
import { OrbitControls } from '../lib/OrbitControls.js';
import { buildDolmabahce, DOLMA } from './dolmabahce.js?v=20261223b';
import { buildSelimiye, SELIM } from './selimiye.js?v=20261223b';
import { buildKizKulesi, KIZ } from './kizkulesi.js?v=20261223b';
import { buildStadyum, STAD } from './stadyum.js?v=20261223b';
import { buildCiragan, CIR } from './ciragan.js?v=20261223b';
import { buildSirkeci, SIRK } from './sirkeci.js?v=20261223b';
import { buildPatrikhane, PATR } from './patrikhane.js?v=20261223b';
import { buildSurlar } from './surlar.js?v=20261223b';
import { buildIhlamur, buildPazar, IHL, PAZAR } from './ihlamur.js?v=20261223b';
import { buildFenerbahce, FB } from './fenerbahce.js?v=20261223b';
import { buildAKM, AKM } from './taksim.js?v=20261223b';
import { buildIskele, ISK } from './besiktas.js?v=20261223b';
import { buildSultanahmet, buildMuzeler, SULT, MUZE } from './sultanahmet.js?v=20261223b';
import { agacKit } from './agaclar.js?v=20261223b';
import { pusKur, gokKur, denizMat, HAZE, ISIK } from './atmosfer.js?v=20261223b';
import { arayuzKur } from './arayuz.js?v=20261223b';
import { saatKur, geceli, SAAT0, SAAT_MIN, SAAT_MAX } from './isik.js?v=20261223b';
import { cepheKur } from './cephe.js?v=20261223b';
import { buildBeyoglu1, buildBeyoglu2, buildBeyoglu3, BEY1, BEY2, BEY3 } from './beyoglu.js?v=20261223b';
const Q = new URLSearchParams(location.search);
const PHONE = innerWidth < 700 || (matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 820);
const NEAR = PHONE ? 1300 : 2200;        // bu mesafeden yakın parçalar tam ayrıntı (çatılar, küçük binalar)
const $ = (id) => document.getElementById(id);
const M = (window.__map2 = { __labels: [], __dirty: true, __mobile: PHONE });
const DV = '?v=20261223b';                  // veri sürümü: data/ değişince artır ki tarayıcı eski dosyayı kullanmasın

const meta = await (await fetch('./data/meta.json' + DV)).json();
// Kuzey şeridi (meta.north, Levent'e kadar): arazi satırları eski arazinin kuzeyine eklenir. Bölge numaraları eski kökene (meta.z0) göre kalır;
// kuzey bölgelerinin satır numarası eksidir (b_3_-1.bin). Arazi ızgarasının kendi kökeni TZ0, satır sayısı TNZ'dir.
const NORTH = meta.north || null;
const [terrainOld, terrainN] = await Promise.all([fetch('./data/terrain.bin' + DV).then((r) => r.arrayBuffer()), NORTH ? fetch('./data/terrain_n.bin' + DV).then((r) => r.arrayBuffer()) : null]);
const NN = NORTH ? NORTH.nz : 0, TZ0 = NORTH ? NORTH.z0 : meta.z0, TNZ = meta.nz + NN;
let detail_ = null;       // zemin ayrıntı dokusu; cepheler de kullanır
const T = new Int16Array(meta.nx * TNZ); if (NORTH) T.set(new Int16Array(terrainN), 0); T.set(new Int16Array(terrainOld), meta.nx * NN);
function ground(x, z) {
  const fx = (x - meta.x0) / meta.step, fz = (z - TZ0) / meta.step;
  const i = Math.max(0, Math.min(meta.nx - 2, Math.floor(fx))), j = Math.max(0, Math.min(TNZ - 2, Math.floor(fz)));
  const u = Math.max(0, Math.min(1, fx - i)), v = Math.max(0, Math.min(1, fz - j));
  const a = T[j * meta.nx + i] / 10, b = T[j * meta.nx + i + 1] / 10, c = T[(j + 1) * meta.nx + i] / 10, d = T[(j + 1) * meta.nx + i + 1] / 10;
  return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
}

// ---------- sahne ----------
const renderer = new THREE.WebGLRenderer({ antialias: !PHONE || devicePixelRatio < 2.5, powerPreference: 'high-performance' });
M.__renderer = renderer;
renderer.setPixelRatio(Math.min(devicePixelRatio, PHONE ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
$('app').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color().setRGB(HAZE[0], HAZE[1], HAZE[2], THREE.SRGBColorSpace);
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 20, 40000);
const controls = new OrbitControls(camera, renderer.domElement);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.12, maxPolarAngle: 1.3, minDistance: 120, maxDistance: 22000, screenSpacePanning: false, zoomToCursor: true });
// harita gibi: tek parmak / sol tuş gezdirir, iki parmak / sağ tuş açıyı ve yakınlığı değiştirir
controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE };
controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
const start = (Q.get('cam') || '').split(',').map(Number);
if (start.length === 6 && start.every(isFinite)) { camera.position.set(start[0], start[1], start[2]); controls.target.set(start[3], start[4], start[5]); }
else { const k = Math.min(1.6, Math.max(1, 0.593 / (innerWidth / innerHeight))); controls.target.set(-75, 35, 1820); camera.position.set(-75 + 207 * k, 35 + 869 * k, 1820 + 756 * k); }     // açılış: Sultanahmet – Ayasofya (dar ekranda biraz geriden, ikisi de sığsın)
// Açılış önceliği: önce açılış görünümünün çevresi (FIRST_R) yüklenir; yükleme yazısı o bitince kalkar, geri kalan arkadan gelir.
const FIRST_R = 1400, FIRST = { x: controls.target.x, z: controls.target.z };
// Renk ayarı: bütün malzemelerde doygunluk ve kontrast çarpanı. Gerçekçi görünümde ikisi de 1 (dokunulmaz); ?sat=1.35&con=1.08 eski canlı görünümü verir.
const SAT = parseFloat(Q.get('sat') || '1'), CON = parseFloat(Q.get('con') || '1');
const vivid = (m) => { if (SAT === 1 && CON === 1) return m; m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <tonemapping_fragment>', `float vL = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(vL), gl_FragColor.rgb, ${SAT.toFixed(3)})); gl_FragColor.rgb = max(vec3(0.0), (gl_FragColor.rgb - 0.18) * ${CON.toFixed(3)} + 0.18);\n#include <tonemapping_fragment>`); }; return m; };
// Güneş + gölge: gökten az dolgu ışığı, güçlü ve sıcak bir güneş; gölge haritası yalnız kamera durunca yenilenir (?shadow=0 kapatır)
// Gerçekçi ışık: sıcak beyaz güneş + mavimsi gök ışığı (gölgeler mavimsi kalır); ton eşleme parlak yüzeyleri yumuşatır. ?tm=neutral|aces|agx|none, ?exp=1.0
const TM = { none: THREE.NoToneMapping, aces: THREE.ACESFilmicToneMapping, agx: THREE.AgXToneMapping, neutral: THREE.NeutralToneMapping }[Q.get('tm') || 'neutral'];
renderer.toneMapping = TM; renderer.toneMappingExposure = parseFloat(Q.get('exp') || '1');
const hemi = new THREE.HemisphereLight('#bfd6ff', '#a39680', parseFloat(Q.get('hemi') || '1.05')); scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff1dc', parseFloat(Q.get('sun') || '2.75')), SUN = new THREE.Vector3(-0.62, 0.62, 0.48).normalize();      // SUN: ışığın yönü; saat değişince saatKur yeniler
pusKur(THREE, scene, { density: parseFloat(Q.get('fog') || '0.00009') }); const sky = gokKur(THREE, scene, { clouds: Q.get('cloud') !== '0', phone: PHONE });
sun.position.copy(SUN); scene.add(sun); scene.add(sun.target);
// dolgu ışığı: güneşin karşı yönünden, gölgesiz. Gölgede kalan cepheler (kuzey ve doğu yüzleri) kapkara gri kalmasın diye.
const fill = new THREE.DirectionalLight('#e6ecf4', parseFloat(Q.get('fill') || '0.22')); fill.position.set(0.62, 0.38, -0.48); scene.add(fill);
// Günün saati (src/isik.js): açılış 15:30; ?saat=20.5 ile başka saatte açılır. Işık, gök, deniz, pus ve gece aydınlatması tek yerden değişir.
const LIGHTS = { sun, hemi, fill, scene, YON: SUN, kat: { sun: sun.intensity / 2.75, hemi: hemi.intensity / 1.05, fill: fill.intensity / 0.22 } };
M.__saat = Math.min(SAAT_MAX, Math.max(SAAT_MIN, parseFloat(Q.get('saat') || Q.get('hour')) || SAAT0)); saatKur(THREE, LIGHTS, M.__saat);
M.__setSaat = (h) => { M.__saat = h; const r = saatKur(THREE, LIGHTS, h); M.__dirty = true; shadowSoon(60); return r; };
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
// Arazi 1,6 km'lik karolara bölünür: ekranda olmayan karolar çizilmez (tek parça ağ, bir ucu görününce tamamı çiziliyordu).
// Işık yönleri bütün ızgaradan bir kez hesaplanır, karo kenarında iz kalmaz. Kuzey şeridinin zemin dokusu ayrıdır (ground_n).
{
  const { nx, step, x0, w, d } = meta, nz = TNZ, pos = new Float32Array(nx * nz * 3), idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
  for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) { pos[3 * k] = x0 + i * step; pos[3 * k + 1] = T[k] / 10; pos[3 * k + 2] = TZ0 + j * step; }
  for (let j = 0, q = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, e = c + 1; idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = e; idx[q++] = b; idx[q++] = c; }
  const all = new THREE.BufferGeometry(); all.setAttribute('position', new THREE.BufferAttribute(pos, 3)); all.setIndex(new THREE.BufferAttribute(idx, 1)); all.computeVertexNormals();
  const nor = all.attributes.normal.array, load = (f) => { const t = new THREE.TextureLoader().load(f, () => { M.__dirty = true; }); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = PHONE ? 2 : 8; return t; };
  // zemin ayrıntısı: doku 3 m/piksel olduğu için yakından düz ve bulanık durur; küçük, kendini yineleyen bir gürültü dokusu iki ölçekte (43 m ve 7 m)
  // parlaklığı oynatır (yeşil alanda daha çok). Uzakta kendiliğinden ortalamaya döner. Telefonda tek ölçek.
  const DET = 256, dd = new Uint8Array(DET * DET * 4), blur = (a, r) => { const o = new Float32Array(a.length); for (let p = 0; p < 2; p++) { for (let y = 0; y < DET; y++) for (let x = 0; x < DET; x++) { let v = 0; for (let k = -r; k <= r; k++) v += p ? a[((y + k + DET) % DET) * DET + x] : a[y * DET + ((x + k + DET) % DET)]; o[y * DET + x] = v / (2 * r + 1); } a.set(o); } return a; };
  { let sd = 12345; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296), mk = (r) => { const a = blur(Float32Array.from({ length: DET * DET }, rnd), r); let mn = 1, mx = 0; for (const v of a) { mn = Math.min(mn, v); mx = Math.max(mx, v); } return a.map((v) => (v - mn) / (mx - mn)); }, A = mk(3), B = mk(1); for (let i = 0; i < DET * DET; i++) { dd[4 * i] = A[i] * 255; dd[4 * i + 1] = B[i] * 255; dd[4 * i + 3] = 255; } }
  const detTex = new THREE.DataTexture(dd, DET, DET, THREE.RGBAFormat); detTex.wrapS = detTex.wrapT = THREE.RepeatWrapping; detTex.generateMipmaps = true; detTex.minFilter = THREE.LinearMipmapLinearFilter; detTex.magFilter = THREE.LinearFilter; detTex.anisotropy = PHONE ? 2 : 4; detTex.needsUpdate = true;
  detail_ = detTex; const detail = (m) => { const prev = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { prev.call(m, sh, r); sh.uniforms.uDet = { value: detTex }; sh.uniforms.uGece = ISIK.uGece;
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uDet; uniform float uGece;').replace('#include <map_fragment>', `#include <map_fragment>
  { float dg = clamp((diffuseColor.g / max(max(diffuseColor.r, diffuseColor.b), 0.02) - 1.04) * 4.0, 0.0, 1.0);
    float dn = (texture2D(uDet, vFogWorld.xz / 43.0).r - 0.5) * (0.16 + 0.22 * dg)${PHONE ? '' : ' + (texture2D(uDet, vFogWorld.xz / 7.3 + 0.37).g - 0.5) * (0.12 + 0.2 * dg)'};
    diffuseColor.rgb *= 1.0 + dn; totalEmissiveRadiance += diffuseColor.rgb * vec3( 1.0, 0.62, 0.32 ) * ( uGece * 0.11 * ( 1.0 - dg ) ); }`); }; m.customProgramCacheKey = () => 'zemin'; return m; };
  const matOld = detail(vivid(new THREE.MeshLambertMaterial({ map: load((PHONE ? './data/ground_s.jpg' : './data/ground.jpg') + DV) }))), matN = NORTH ? detail(vivid(new THREE.MeshLambertMaterial({ map: load((PHONE ? './data/ground_n_s.jpg' : './data/ground_n.jpg') + DV) }))) : null;
  const TS = 64; let nt = 0;
  // blok: [ilk satır, son satır, malzeme, dokunun v'si]; dikiş satırı (j = NN) iki blokta da vardır, dokuları ayrı olduğu için
  for (const [ja, jb, mat, vOf] of [[0, NN, matN, (j) => 1 - (j * step) / (NORTH ? NORTH.d : 1)], [NN, nz - 1, matOld, (j) => 1 - ((j - NN) * step) / d]]) {
    for (let j0 = ja; j0 < jb; j0 += TS) for (let i0 = 0; i0 < nx - 1; i0 += TS) {
      const cw = Math.min(TS, nx - 1 - i0), chh = Math.min(TS, jb - j0), n = (cw + 1) * (chh + 1), p = new Float32Array(n * 3), nn = new Float32Array(n * 3), uv = new Float32Array(n * 2), ix = new Uint16Array(cw * chh * 6);
      for (let j = 0, k = 0; j <= chh; j++) for (let i = 0; i <= cw; i++, k++) { const s = (j0 + j) * nx + i0 + i; p.set(pos.subarray(3 * s, 3 * s + 3), 3 * k); nn.set(nor.subarray(3 * s, 3 * s + 3), 3 * k); uv[2 * k] = ((i0 + i) * step) / w; uv[2 * k + 1] = vOf(j0 + j); }
      for (let j = 0, q = 0; j < chh; j++) for (let i = 0; i < cw; i++) { const a = j * (cw + 1) + i, b = a + 1, c = a + cw + 1, e = c + 1; ix[q++] = a; ix[q++] = c; ix[q++] = b; ix[q++] = e; ix[q++] = b; ix[q++] = c; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, mat); mesh.name = 'terrain'; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; scene.add(mesh); nt++;
    }
  }
  all.dispose(); M.__terrainTiles = nt;
}
// ---------- kenar eteği: harita boşlukta bitmesin, maket tabanı gibi dursun ----------
{
  const { nx, step, x0 } = meta, nz = TNZ, z0 = TZ0, pos = [], col = [], lin = (v) => Math.pow(v / 255, 2.2), BASE = -70;
  const ring = [];
  for (let i = 0; i < nx; i++) ring.push([i, 0]); for (let j = 1; j < nz; j++) ring.push([nx - 1, j]); for (let i = nx - 2; i >= 0; i--) ring.push([i, nz - 1]); for (let j = nz - 2; j > 0; j--) ring.push([0, j]);
  const P = ring.map(([i, j]) => { const h = T[j * nx + i] / 10; return [x0 + i * step, h < 0.25 ? 0.25 : h, z0 + j * step, h < 0.25]; });
  for (let k = 0; k < P.length; k++) {
    const a = P[k], b = P[(k + 1) % P.length], c = a[3] && b[3] ? [96, 148, 152] : [168, 132, 92], c2 = a[3] && b[3] ? [58, 98, 108] : [112, 86, 60];
    for (const v of [[a[0], a[1], a[2], c], [a[0], BASE, a[2], c2], [b[0], b[1], b[2], c], [b[0], b[1], b[2], c], [a[0], BASE, a[2], c2], [b[0], BASE, b[2], c2]]) { pos.push(v[0], v[1], v[2]); col.push(lin(v[3][0]), lin(v[3][1]), lin(v[3][2])); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3)); g.computeVertexNormals();
  const skm = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }); skm.defines = { FOG_FRAG: 1 }; LIGHTS.etek = skm; saatKur(THREE, LIGHTS, M.__saat);      // etek üçgenleri kilometrelerce uzun: pus piksel başına
  const sk = new THREE.Mesh(g, skm); sk.name = 'skirt'; scene.add(sk);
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
  const shore = new THREE.TextureLoader().load('./data/sea_d.png' + DV, () => { M.__dirty = true; }); shore.colorSpace = THREE.NoColorSpace; shore.minFilter = shore.magFilter = THREE.LinearFilter; shore.generateMipmaps = false;
  const seaMat = denizMat(THREE, { phone: PHONE, shoreTex: shore, rect: [meta.x0, TZ0, meta.w, meta.z0 + meta.d - TZ0] }); M.__seaU = seaMat.userData.U;
  const sea = new THREE.Mesh(g, seaMat); sea.name = 'sea'; sea.receiveShadow = true; scene.add(sea);
}
// ---------- ağaçlar: biçimler ve türler src/agaclar.js'te, yerleri ve türleri tools/trees_patch.py ile düzenlenir ----------
// Ağaçlar 1 km'lik öbeklere ayrılır. Her öbeğin iki hâli var: yakın (gövdeli, türe göre üç biçim) ve uzak (gövdesiz, 8 üçgenlik tek biçim).
// Kameraya TREE_NEAR'dan yakın öbekler ayrıntılı, ötekiler sade çizilir; ekranda olmayan öbek hiç çizilmez. Telefonda iki ağaçtan biri alınır.
const TREE_NEAR = PHONE ? 650 : 1200, groves = (M.__groves = []);
{
  const A = agacKit(THREE, vivid), m4 = new THREE.Matrix4(), stepN = PHONE ? 2 : 1;
  const add = (a) => {      // a: [x, y, z, ölçek + tür] dörtlüleri; biçim ve renk ağacın dosyadaki sırasına bağlıdır
    const B = new Map(), N = Math.floor(a.length / 4), mk = (geo, L, fn) => { const im = new THREE.InstancedMesh(geo, A.mat, L.length); L.forEach((t, i) => { const q = t * 4, ci = Math.floor(t / stepN); im.setMatrixAt(i, fn(m4, ci, a[q], a[q + 1], a[q + 2], a[q + 3])); im.setColorAt(i, A.color(ci, a[q + 3])); }); im.name = 'trees'; im.castShadow = true; im.visible = false; im.computeBoundingSphere(); scene.add(im); return im; };
    for (let t = 0; t < N; t += stepN) { const k = Math.floor((a[4 * t] - meta.x0) / 1000) + '_' + Math.floor((a[4 * t + 2] - TZ0) / 1000); let L = B.get(k); if (!L) B.set(k, (L = [])); L.push(t); }
    for (const L of B.values()) {
      const far = mk(A.far, L, A.placeFar), near = [0, 1, 2].map((g) => L.filter((t) => A.TUR[A.tur(a[4 * t + 3])].g === g)).map((Lg, g) => (Lg.length ? mk(A.geo[g], Lg, A.place) : null)).filter(Boolean), s = far.boundingSphere;
      groves.push({ far, near, x: s.center.x, y: s.center.y, z: s.center.z, r: s.radius }); M.__treeCount = (M.__treeCount || 0) + L.length;
    }
    M.__dirty = true; shadowSoon(400);
  };
  const loadTrees = (f) => fetch(f + DV).then((r) => r.arrayBuffer()).then((buf) => add(new Float32Array(buf)));
  loadTrees('./data/trees.bin'); if (NORTH) loadTrees('./data/trees_n.bin');
}
// öbeklerin görünürlüğü: ağaçlar 4,2 km'den uzaktan bakınca çizilmez; yakın / uzak hâl kameraya uzaklığa göre seçilir
const treeLod = (on) => { for (const G of groves) { const nr = on && Math.hypot(G.x - camera.position.x, G.y - camera.position.y, G.z - camera.position.z) - G.r < TREE_NEAR, fr = on && !nr; if (G.far.visible !== fr) { G.far.visible = fr; M.__dirty = true; } for (const im of G.near) if (im.visible !== nr) { im.visible = nr; M.__dirty = true; } } };

// ---------- binalar ve yollar: işçi + parça yöneticisi ----------
const worker = new Worker(new URL('./worker.js?v=20261223b', import.meta.url));
worker.postMessage({ t: 'init', meta: { ...meta, tz0: TZ0, tnz: TNZ }, terrain: T.buffer.slice(0) });
const bmat = geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), 'uzak', { k: 2.3 });
const bmatW = cepheKur(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), detail_, PHONE);       // yakın parçalar: pencere, kapı, sıva, kiremit gölgelendiricide (src/cephe.js)
const rmat = geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })), 'yol', { k: 1.9 });
const chunks = new Map();   // key -> {x,z,top,mesh,lod,want,pending}
const roads2 = [], ROAD_FAR = PHONE ? 7000 : 11000;     // sokak ağları (bölge başına bir tane): kameraya bundan uzak olan çizilmez; ana yollar hep çizilir
let busy = 0, regionsLeft = meta.regions.length; const stats = (M.__stats = { chunks: 0, tris: 0, builds: 0 });
const mk = (m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(m.col, 3, true)); if (m.wd) g.setAttribute('wd', new THREE.BufferAttribute(m.wd, 4)); g.setIndex(new THREE.BufferAttribute(m.idx, 1)); g.computeBoundingSphere(); return g; };
worker.onmessage = (e) => {
  const m = e.data;
  if (m.t === 'region') { for (const c of m.chunks) { const o = chunks.get(c.key); if (o) { o.top = Math.max(o.top, c.top); o.lod = -1; } else chunks.set(c.key, { ...c, mesh: null, lod: -1, pending: false }); } regionsLeft--; firstRegions.delete(m.key); progress(); schedule(); }
  else if (m.t === 'chunk') {
    busy--; const c = chunks.get(m.key); if (!c) return; c.pending = false;
    if (c.mesh) { stats.tris -= c.mesh.geometry.index.count / 3; scene.remove(c.mesh); c.mesh.geometry.dispose(); }
    c.mesh = new THREE.Mesh(mk(m), m.wd ? bmatW : bmat); c.mesh.name = 'b'; c.lod = m.lite ? 0 : 1; c.mesh.castShadow = c.mesh.receiveShadow = true; scene.add(c.mesh); shadowSoon(400);
    stats.tris += m.idx.length / 3; stats.builds++; M.__dirty = true; progress(); schedule();
  } else if (m.t === 'roads' && m.idx.length) {
    const r = new THREE.Mesh(mk(m), rmat); r.name = 'roads'; r.receiveShadow = true; scene.add(r); M.__dirty = true;
    if (m.minor) { const [a, b] = m.key.split('_').map(Number); r.name = 'roads2'; roads2.push({ mesh: r, x: meta.x0 + (a + 0.5) * meta.reg, z: meta.z0 + (b + 0.5) * meta.reg }); }
  }
};
const byDist = (keys, f) => keys.map((k) => { const [a, b] = k.split('_').map(Number); return [k, Math.hypot(meta.x0 + (a + 0.5) * f - controls.target.x, meta.z0 + (b + 0.5) * f - controls.target.z)]; }).sort((p, q) => p[1] - q[1]).map((p) => p[0]);
(async () => { for (const k of byDist(meta.regions, meta.reg)) { const buf = await (await fetch(`./data/b_${k}.bin${DV}`)).arrayBuffer(); worker.postMessage({ t: 'region', key: k, buf }, [buf]); } })();
(async () => { for (const k of byDist(meta.roadRegions, meta.reg)) { const buf = await (await fetch(`./data/r_${k}.bin${DV}`)).arrayBuffer(); worker.postMessage({ t: 'roads', key: k, buf }, [buf]); } })();
const firstRegions = new Set(meta.regions.filter((k) => { const [a, b] = k.split('_').map(Number), x0 = meta.x0 + a * meta.reg, z0 = meta.z0 + b * meta.reg;
  return Math.hypot(Math.max(x0 - FIRST.x, 0, FIRST.x - x0 - meta.reg), Math.max(z0 - FIRST.z, 0, FIRST.z - z0 - meta.reg)) < FIRST_R + 300; }));
const nearFirst = (x, z) => Math.hypot(x - FIRST.x, z - FIRST.z) < FIRST_R;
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
  stats.chunks = done; if (regionsLeft === 0 && done >= chunks.size) M.__ready = true;
  const el = $('load'); if (!el) return;
  let need = 0, have = 0; for (const c of chunks.values()) if (nearFirst(c.x, c.z)) { need++; if (c.mesh) have++; }
  const lmNeed = M.__lmIndex ? lmQueue.filter((t) => nearFirst(t[2], t[3])).length + lmBusy : 9;
  if (!firstRegions.size && have >= need && lmNeed === 0) { el.remove(); M.__first = true; M.__firstMs = Math.round(performance.now()); lmPump(); yapiStart(); }
  else el.textContent = `Şehir yükleniyor… ${Math.min(99, Math.round(((have + (M.__lmIndex ? 6 - Math.min(6, lmNeed) : 0)) / Math.max(1, need + firstRegions.size * 20 + 6)) * 100))}%`;
}

// ---------- simge yapılar: eski haritadan pişirilmiş modeller (data/lm, tools/bake_landmarks) ----------
const lmMat = geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), 'anit', { k: 1.0 }), surMat = geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), 'anit', { k: 0.42 });      // gece aydınlatılmış anıtlar; surlar daha loş
const lmMat2 = geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide })), 'anit', { k: 1.0 });   // sürüş oyunundan aktarılan modeller (karo no >= 400): yüz yönleri karışık, iki yüzlü çizilir
const lmTiles = (M.__lm = []);
const LM_FAR = PHONE ? 4500 : 9000;      // bundan uzaktaki karolar çizilmez
// Karolar gerektikçe yüklenir: kameraya en yakın olan önce, görüş uzaklığının dışındakiler oraya gidilince (telefonda veri ve bellek az harcanır).
const lmQueue = []; let lmBusy = 0;
async function lmLoad(t) {
  lmBusy++;
  try {
    const buf = await (await fetch(`./data/lm/lm_${t[0]}_${t[1]}.bin${DV}`)).arrayBuffer(), dv = new DataView(buf);
    const nv = dv.getUint32(0, true), ni = dv.getUint32(4, true), ox = dv.getFloat32(8, true), oz = dv.getFloat32(12, true);
    let o = 16; const pos = new Uint16Array(buf, o, nv * 3); o += nv * 6; const col = new Uint8Array(buf, o, nv * 3); o += nv * 3; o += (4 - (o % 4)) % 4;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3, true)); g.setIndex(new THREE.BufferAttribute(nv < 65536 ? new Uint16Array(buf, o, ni) : new Uint32Array(buf, o, ni), 1));
    const mesh = new THREE.Mesh(g, lmMat2); mesh.scale.setScalar(0.05); mesh.position.set(ox, -60, oz); mesh.name = 'lm'; mesh.updateMatrixWorld(); g.computeBoundingSphere();
    mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh); shadowSoon(400); lmTiles.push({ mesh, x: t[2], z: t[3] }); stats.tris += ni / 3; M.__dirty = true;
  } catch (e) { console.warn('lm', t, e); }
  lmBusy--; lmPump(); progress();
}
function lmPump() {
  if (!M.__lmIndex) return;
  while (lmBusy < 3) {
    let bi = -1, bd = M.__first ? LM_FAR + camera.position.y + 900 : FIRST_R;      // açılışta yalnız açılış görünümünün çevresi
    for (let k = 0; k < lmQueue.length; k++) { const t = lmQueue[k], d = M.__first ? Math.hypot(t[2] - camera.position.x, t[3] - camera.position.z) : Math.hypot(t[2] - FIRST.x, t[3] - FIRST.z); if (d < bd) { bd = d; bi = k; } }
    if (bi < 0) break;
    lmLoad(lmQueue.splice(bi, 1)[0]);
  }
  M.__lmReady = lmBusy === 0;
}
// Sonradan eklenen elle modeller (src/yapilar.js): kod ve taban çizgileri açılıştan sonra gelir; kameraya en yakın olan önce, her seferinde bir tane kurulur (takılma olmasın)
let yapiQ = null, yapiD = null;
function yapiStart() {
  if (yapiQ) return; yapiQ = [];
  Promise.all([import('./yapilar.js?v=20261223b'), fetch('./data/yapi.json' + DV).then((r) => r.json())]).then(([m, d]) => { yapiD = d; yapiQ = m.LISTE.map((e) => ({ ...e, x: e.x ?? d[e.id]?.ox, z: e.z ?? d[e.id]?.oz })).filter((e) => e.x !== undefined); M.__yapi = 0; M.__yapiLeft = yapiQ.length; }).catch((e) => console.warn('yapilar', e));
}
function yapiPump() {
  if (!yapiQ || !yapiQ.length) return; let bi = -1, bd = LM_FAR + camera.position.y + 900;
  yapiQ.forEach((e, i) => { const d = Math.hypot(e.x - camera.position.x, e.z - camera.position.z); if (d < bd) { bd = d; bi = i; } });
  M.__yapiIdle = bi < 0; if (bi < 0) return; const e = yapiQ.splice(bi, 1)[0]; M.__yapiLeft = yapiQ.length;
  try { const m = new THREE.Mesh(e.build(THREE, yapiD, ground), lmMat); m.name = 'y-' + e.ad; m.castShadow = m.receiveShadow = true; scene.add(m); lmTiles.push({ mesh: m, x: e.x, z: e.z, far: e.far ? (PHONE ? e.far * 0.6 : e.far) : undefined }); stats.tris += m.geometry.attributes.position.count / 3; M.__yapi++; M.__dirty = true; shadowSoon(400); } catch (x) { console.warn('yapi', e.ad, x); }
}
fetch('./data/lm/index.json' + DV).then((r) => r.json()).then((ix) => { lmQueue.push(...ix.tiles, ...(ix.extra || [])); M.__lmIndex = true; lmPump(); }).catch((e) => console.warn('lm index', e));

// ---------- Dolmabahçe Sarayı: elle modellenir (src/dolmabahce.js) ----------
{
  const m = new THREE.Mesh(buildDolmabahce(THREE, ground), lmMat); m.name = 'dolmabahce'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: DOLMA.ox, z: DOLMA.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__dolma = m;
}
// ---------- Selimiye Kışlası: elle modellenir (src/selimiye.js) ----------
{
  const m = new THREE.Mesh(buildSelimiye(THREE), lmMat); m.name = 'selimiye'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: SELIM.ox, z: SELIM.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__selim = m;
}
// ---------- Kız Kulesi: elle modellenir (src/kizkulesi.js) ----------
{
  const m = new THREE.Mesh(buildKizKulesi(THREE), lmMat); m.name = 'kizkulesi'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: KIZ.ox, z: KIZ.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__kiz = m;
}
// ---------- Beşiktaş Stadyumu: elle modellenir (src/stadyum.js) ----------
{
  const m = new THREE.Mesh(buildStadyum(THREE), lmMat); m.name = 'stadyum'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: STAD.ox, z: STAD.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__stad = m;
}
// ---------- Çırağan Sarayı: elle modellenir (src/ciragan.js) ----------
{
  const m = new THREE.Mesh(buildCiragan(THREE), lmMat); m.name = 'ciragan'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: CIR.ox, z: CIR.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__cir = m;
}
// ---------- Sirkeci Garı: elle modellenir (src/sirkeci.js) ----------
{
  const m = new THREE.Mesh(buildSirkeci(THREE), lmMat); m.name = 'sirkeci'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: SIRK.ox, z: SIRK.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__sirk = m;
}
// ---------- Fener Rum Patrikhanesi (Aya Yorgi): elle modellenir (src/patrikhane.js) ----------
{
  const m = new THREE.Mesh(buildPatrikhane(THREE), lmMat); m.name = 'patrikhane'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: PATR.ox, z: PATR.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__patr = m;
}
// ---------- Ihlamur Kasrı (Merasim + Maiyet köşkleri, havuz) ve pazar alanı / otopark: elle modellenir (src/ihlamur.js) ----------
{
  const m = new THREE.Mesh(buildIhlamur(THREE), lmMat); m.name = 'ihlamur'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: IHL.ox, z: IHL.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__ihl = m;
  const p = new THREE.Mesh(buildPazar(THREE, ground), lmMat); p.name = 'pazar'; p.castShadow = p.receiveShadow = true;
  scene.add(p); lmTiles.push({ mesh: p, x: PAZAR.ox, z: PAZAR.oz, far: PHONE ? 2600 : 5000 }); stats.tris += p.geometry.attributes.position.count / 3; M.__pazar = p;
}
// ---------- Fenerbahçe Şükrü Saracoğlu Stadyumu: elle modellenir (src/fenerbahce.js) ----------
{
  const m = new THREE.Mesh(buildFenerbahce(THREE), lmMat); m.name = 'fenerbahce'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: FB.ox, z: FB.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__fb = m;
}
// ---------- Atatürk Kültür Merkezi (Taksim): elle modellenir (src/taksim.js) ----------
{
  const m = new THREE.Mesh(buildAKM(THREE), lmMat); m.name = 'akm'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: AKM.ox + 50, z: AKM.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__akm = m;
}
// ---------- Beşiktaş İskelesi: elle modellenir (src/besiktas.js) ----------
{
  const m = new THREE.Mesh(buildIskele(THREE), lmMat); m.name = 'iskele'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: ISK.ox, z: ISK.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__isk = m;
}
// ---------- Sultanahmet: Bab-ı Hümayun, Hünkâr Kasrı, Soğukçeşme Kapısı, Aya İrini; Arkeoloji Müzeleri (src/sultanahmet.js) ----------
// Beyoğlu: Galatasaray Lisesi, Odakule, Pera House; Pera Palas, Osmanlı Bankası, Mevlevihane; Alman Konsolosluğu, Taksim Maksemi (src/beyoglu.js)
for (const [build, c, name] of [[buildSultanahmet, SULT, 'sultanahmet'], [buildMuzeler, MUZE, 'muzeler'], [buildBeyoglu1, BEY1, 'beyoglu1'], [buildBeyoglu2, BEY2, 'beyoglu2'], [buildBeyoglu3, BEY3, 'beyoglu3']]) {
  const m = new THREE.Mesh(build(THREE), lmMat); m.name = name; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: c.ox, z: c.oz }); stats.tris += m.geometry.attributes.position.count / 3;
}
// ---------- Kara ve deniz surları: veriden işlemsel kurulur (src/surlar.js); dendanlar yalnız yakından çizilir ----------
fetch('./data/walls.json' + DV).then((r) => r.json()).then((W) => {
  let n = 0;
  for (const c of buildSurlar(THREE, W, ground)) {
    if (c.base) { const m = new THREE.Mesh(c.base, surMat); m.name = 'sur'; m.castShadow = m.receiveShadow = true; scene.add(m); lmTiles.push({ mesh: m, x: c.x, z: c.z }); n += c.base.attributes.position.count / 3; }
    if (c.detail) { const m = new THREE.Mesh(c.detail, surMat); m.name = 'sur-d'; m.receiveShadow = true; m.visible = false; scene.add(m); lmTiles.push({ mesh: m, x: c.x, z: c.z, far: PHONE ? 1700 : 3200 }); n += c.detail.attributes.position.count / 3; }
  }
  stats.tris += n; M.__sur = n; shadowSoon(400); M.__dirty = true;
}).catch((e) => console.warn('surlar', e));

// ---------- Boğaz Köprüsü: gerçek yol ekseninde basit asma köprü ----------
{
  const P = [4197, -3000], Qp = [4992, -1998], len = Math.hypot(Qp[0] - P[0], Qp[1] - P[1]), ux = (Qp[0] - P[0]) / len, uz = (Qp[1] - P[1]) / len, nx = -uz, nz = ux;
  const pos = [], col = [], lin = (v) => Math.pow(v / 255, 2.2);
  const box = (cx, cy, cz, ax, az, hl, hw, hh, c) => {       // eksen (ax,az) boyunca yarı uzunluk hl, yana hw, dikey hh
    const bx = -az, bz = ax, v = [];
    for (const sy of [-1, 1]) for (const sw of [-1, 1]) for (const sl of [-1, 1]) v.push([cx + ax * hl * sl + bx * hw * sw, cy + hh * sy, cz + az * hl * sl + bz * hw * sw]);
    for (const f of [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]]) for (const i of [0, 1, 2, 0, 2, 3]) { pos.push(...v[f[i]]); col.push(lin(c[0]), lin(c[1]), lin(c[2])); }
  };
  const at = (t, off = 0) => [P[0] + ux * len * t + nx * off, P[1] + uz * len * t + nz * off];
  const yP = Math.max(ground(...P), 40) + 0.6, yQ = Math.max(ground(...Qp), 40) + 0.6, deckY = (t) => yP + (yQ - yP) * t + Math.max(0, 64 - (yP + yQ) / 2) * Math.sin(Math.PI * t);
  let t0 = 0.12, t1 = 0.88;                                    // kuleler kıyıda: suyun başladığı ve bittiği yer
  for (let t = 0; t <= 1; t += 0.005) if (ground(...at(t)) < 0.3) { t0 = t - 0.012; break; }
  for (let t = 1; t >= 0; t -= 0.005) if (ground(...at(t)) < 0.3) { t1 = t + 0.012; break; }
  const DECK = [86, 88, 94], ASPH = [120, 112, 104], STEEL = [196, 200, 206], N = 48;
  for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, m = (a + b) / 2, [x, z] = at(m); box(x, deckY(m) - 1.6, z, ux, uz, len / N / 2 + 0.3, 16.5, 1.6, DECK); box(x, deckY(m) + 0.15, z, ux, uz, len / N / 2 + 0.3, 14, 0.15, ASPH); }
  const TOP = 165;
  for (const t of [t0, t1]) for (const o of [-17.5, 17.5]) { const [x, z] = at(t, o), g = Math.min(0, ground(x, z)) - 4; box(x, (TOP + g) / 2, z, ux, uz, 3.5, 2.6, (TOP - g) / 2, STEEL); }
  for (const t of [t0, t1]) for (const y of [deckY(t) - 6, 110, TOP - 4]) { const [x, z] = at(t); box(x, y, z, nx, nz, 17.5, 2.8, 2.2, STEEL); }
  for (const o of [-17.5, 17.5]) {
    const M2 = 40, sag = (t) => { const k = (t - t0) / (t1 - t0), low = deckY(0.5) + 5; return low + (TOP - low) * (2 * k - 1) * (2 * k - 1); };
    for (let i = 0; i < M2; i++) {
      const a = t0 + (t1 - t0) * i / M2, b = t0 + (t1 - t0) * (i + 1) / M2, [x1, z1] = at(a, o), [x2, z2] = at(b, o), y1 = sag(a), y2 = sag(b), d = Math.hypot(x2 - x1, z2 - z1, y2 - y1);
      // eğik halat parçası: yatay kutuyu iki uç yüksekliğine göre kaydır
      const s0 = pos.length; box((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, ux, uz, d / 2, 0.55, 0.55, STEEL);
      for (let q = s0; q < pos.length; q += 3) { const along = (pos[q] - (x1 + x2) / 2) * ux + (pos[q + 2] - (z1 + z2) / 2) * uz; pos[q + 1] += (along / (d / 2)) * (y2 - y1) / 2; }
      const m = (a + b) / 2, [hx, hz] = at(m, o), hy = sag(m), dy = deckY(m); if (hy - dy > 3) box(hx, (hy + dy) / 2, hz, ux, uz, 0.22, 0.22, (hy - dy) / 2, STEEL);
    }
    for (const [ta, tb] of [[0.0, t0], [t1, 1.0]]) {             // yan halatlar: kule tepesinden tabliye ucuna
      const K = 10; for (let i = 0; i < K; i++) { const a = ta + (tb - ta) * i / K, b = ta + (tb - ta) * (i + 1) / K, yy = (t) => (ta === 0 ? deckY(0) + 2 + (TOP - deckY(0) - 2) * (t / t0) : TOP + (deckY(1) + 2 - TOP) * ((t - t1) / (1 - t1)));
        const [x1, z1] = at(a, o), [x2, z2] = at(b, o), y1 = yy(a), y2 = yy(b), d = Math.hypot(x2 - x1, z2 - z1), s0 = pos.length; box((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, ux, uz, d / 2, 0.55, 0.55, STEEL);
        for (let q = s0; q < pos.length; q += 3) { const along = (pos[q] - (x1 + x2) / 2) * ux + (pos[q + 2] - (z1 + z2) / 2) * uz; pos[q + 1] += (along / (d / 2)) * (y2 - y1) / 2; } }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3));
  const br = new THREE.Mesh(g, geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide })), 'anit', { k: 1.7, c: [1.0, 0.13, 0.16] })); br.name = 'bosphorus-bridge'; br.castShadow = br.receiveShadow = true; scene.add(br); M.__bridge = br;
}

// ---------- Galata Köprüsü: iki katlı, ortası açılır kapanır (1994) ----------
{
  const S = [-600, 587], N = [-376, 178], len0 = Math.hypot(N[0] - S[0], N[1] - S[1]), ux = (N[0] - S[0]) / len0, uz = (N[1] - S[1]) / len0, nx = -uz, nz = ux;
  const pos = [], col = [], lin = (v) => Math.pow(v / 255, 2.2);
  const box = (cx, cy, cz, ax, az, hl, hw, hh, c) => {
    const bx = -az, bz = ax, v = [];
    for (const sy of [-1, 1]) for (const sw of [-1, 1]) for (const sl of [-1, 1]) v.push([cx + ax * hl * sl + bx * hw * sw, cy + hh * sy, cz + az * hl * sl + bz * hw * sw]);
    for (const f of [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]]) for (const i of [0, 1, 2, 0, 2, 3]) { pos.push(...v[f[i]]); col.push(lin(c[0]), lin(c[1]), lin(c[2])); }
  };
  // kıyıdan kıyıya: suyun başladığı ve bittiği yer (biraz karaya taşır)
  let a0 = 0, a1 = len0;
  for (let d = 0; d < len0; d += 3) if (ground(S[0] + ux * d, S[1] + uz * d) < 0.3) { a0 = d - 14; break; }
  for (let d = len0; d > 0; d -= 3) if (ground(S[0] + ux * d, S[1] + uz * d) < 0.3) { a1 = d + 14; break; }
  const L = a1 - a0, mid = (a0 + a1) / 2, at = (d, off = 0) => [S[0] + ux * d + nx * off, S[1] + uz * d + nz * off];
  const sm = (e0, e1, x) => { const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
  const deckY = (d) => { const t = (d - a0) / L; return 3.4 + 2.9 * sm(0, 0.2, t) * sm(1, 0.8, t); };
  const CONC = [176, 172, 164], ASPH = [112, 108, 104], TRAM = [150, 140, 126], WALK = [206, 198, 182], RAIL = [70, 104, 130], PIER = [150, 146, 140], SHOP = [226, 214, 190], GLASS = [70, 86, 96], TOWER = [196, 190, 178], ROOF = [86, 100, 112];
  const AWN = [[196, 60, 44], [226, 150, 40], [40, 110, 150], [236, 226, 204], [150, 60, 50], [60, 130, 90]];
  const HW = 21, SEG = 10, n = Math.round(L / SEG);
  for (let i = 0; i < n; i++) {
    const d = a0 + (i + 0.5) * L / n, y = deckY(d), hl = L / n / 2 + 0.2, [x, z] = at(d), op = Math.abs(d - mid) < 40;      // op: açılır orta bölüm
    box(x, y - 0.7, z, ux, uz, hl, HW, op ? 0.55 : 0.7, CONC);
    for (const [off, hw, c] of [[0, 4, TRAM], [-9, 5, ASPH], [9, 5, ASPH], [-17.5, 3.5, WALK], [17.5, 3.5, WALK]]) { const [px, pz] = at(d, off); box(px, y + 0.08, pz, ux, uz, hl, hw, 0.08, c); }
    for (const off of [-HW + 0.2, HW - 0.2]) { const [px, pz] = at(d, off); box(px, y + 0.7, pz, ux, uz, hl, 0.12, 0.55, RAIL); }
    if (i % 2 === 0 && !op) { const [px, pz] = at(d); box(px, (y - 1.4 - 3) / 2, pz, nx, nz, HW - 3, 1.1, (y - 1.4 + 3) / 2, PIER); }   // ayak duvarı
    // alt kat: iki yanda lokantalar, orta açıklıkta yok
    if (!op && y > 5.6) for (const sgn of [-1, 1]) {
      const [fx, fz] = at(d, sgn * 17); box(fx, 1.5, fz, ux, uz, hl, 7.5, 0.3, WALK);                           // alt kat döşemesi + yürüme yolu
      const [sx, sz] = at(d, sgn * 13.5); box(sx, (1.8 + y - 1.4) / 2, sz, ux, uz, hl - 0.25, 3.6, (y - 1.4 - 1.8) / 2, SHOP);   // dükkân gövdesi
      const [gx, gz] = at(d, sgn * 17.2); box(gx, 3.0, gz, ux, uz, hl - 0.8, 0.12, 0.9, GLASS);                    // vitrin
      const [wx, wz] = at(d, sgn * 18.6); box(wx, y - 1.75, wz, ux, uz, hl - 0.4, 1.5, 0.12, AWN[(i * 5 + (sgn > 0 ? 2 : 0)) % AWN.length]);   // tente
      const [rx, rz] = at(d, sgn * 24.3); box(rx, 2.3, rz, ux, uz, hl, 0.1, 0.5, RAIL);
    }
  }
  // orta açıklığın dört köşesinde kuleler
  for (const dd of [-42, 42]) for (const sgn of [-1, 1]) {
    const [x, z] = at(mid + dd, sgn * (HW + 1.5)), y = deckY(mid + dd);
    box(x, (y + 8 - 3) / 2, z, ux, uz, 3.4, 3.4, (y + 8 + 3) / 2, TOWER); box(x, y + 5.2, z, ux, uz, 3.5, 3.5, 0.9, GLASS); box(x, y + 8.5, z, ux, uz, 4.1, 4.1, 0.5, ROOF); box(x, y + 11.5, z, ux, uz, 0.15, 0.15, 2.6, RAIL);
    const [px, pz] = at(mid + dd); box(px, (y - 1.2 - 3) / 2, pz, nx, nz, HW, 2.4, (y - 1.2 + 3) / 2, PIER);       // açıklık ayağı
  }
  // iki uçta kıyı ayakları
  for (const d of [a0 + 2, a1 - 2]) { const [x, z] = at(d); box(x, (deckY(d) - 3) / 2, z, nx, nz, HW, 3, (deckY(d) + 3) / 2, PIER); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3));
  const gb = new THREE.Mesh(g, geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), 'anit', { k: 1.1 })); gb.name = 'galata-bridge'; gb.castShadow = gb.receiveShadow = true; scene.add(gb); M.__galata = gb;
}

// ---------- Atatürk (Unkapanı) Köprüsü: dubalar üstünde yüzen çelik köprü (1940), ortada tekne geçidi için hafif kambur ----------
{
  const A = [-948.5, -210], B = [-1381.5, 55.5], len0 = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / len0, uz = (B[1] - A[1]) / len0, nx = -uz, nz = ux;
  const pos = [], col = [], lin = (v) => Math.pow(v / 255, 2.2);
  const put = (p, c) => { pos.push(p[0], p[1], p[2]); col.push(lin(c[0]), lin(c[1]), lin(c[2])); };
  const quad = (a, b, c, d, k, n) => {            // n: yüzün bakacağı yön; sarım ona göre çevrilir
    const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2];
    const f = (y1 * z2 - z1 * y2) * n[0] + (z1 * x2 - x1 * z2) * n[1] + (x1 * y2 - y1 * x2) * n[2] < 0;
    for (const p of f ? [a, c, b, a, d, c] : [a, b, c, a, c, d]) put(p, k);
  };
  const box = (cx, cy, cz, ax, az, hl, hw, hh, c) => {
    const bx = -az, bz = ax, v = [];
    for (const sy of [-1, 1]) for (const sw of [-1, 1]) for (const sl of [-1, 1]) v.push([cx + ax * hl * sl + bx * hw * sw, cy + hh * sy, cz + az * hl * sl + bz * hw * sw]);
    const m = [cx, cy, cz];
    for (const f of [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]]) { const q = f.map((i) => v[i]), e = [0, 1, 2].map((k) => (q[0][k] + q[1][k] + q[2][k] + q[3][k]) / 4 - m[k]); quad(q[0], q[1], q[2], q[3], c, e); }
  };
  let a0 = 0, a1 = len0;
  for (let d = 0; d < len0; d += 3) if (ground(A[0] + ux * d, A[1] + uz * d) < 0.3) { a0 = d - 12; break; }
  for (let d = len0; d > 0; d -= 3) if (ground(A[0] + ux * d, A[1] + uz * d) < 0.3) { a1 = d + 12; break; }
  const L = a1 - a0, mid = (a0 + a1) / 2, at = (d, off = 0) => [A[0] + ux * d + nx * off, A[1] + uz * d + nz * off];
  const sm = (e0, e1, x) => { const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
  const yA = Math.max(1.6, ground(...at(a0)) + 0.35), yB = Math.max(1.6, ground(...at(a1)) + 0.35), FLAT = 4.3, HUMP = 2.3;
  const deckY = (d) => { const e = d - a0 < L / 2 ? yA + (FLAT - yA) * sm(0, 48, d - a0) : yB + (FLAT - yB) * sm(0, 48, a1 - d); return Math.max(e + HUMP * (1 - sm(20, 72, Math.abs(d - mid))), ground(...at(d)) + 0.3); };
  const STEEL = [158, 176, 168], GIRD = [118, 134, 130], RAIL = [104, 168, 146], ASPH = [116, 116, 120], WALK = [208, 200, 184], LINE = [236, 232, 218], HULL = [140, 148, 156], RUST = [176, 88, 60], CONC = [182, 178, 170], POST = [84, 94, 98];
  const HW = 12.5, RW = 8.6, n = Math.round(L / 9.5), UP = [0, 1, 0], st = [];
  for (let i = 0; i <= n; i++) { const d = a0 + i * L / n; st.push({ d, y: deckY(d) }); }
  const P = (s, off, dy) => { const [x, z] = at(s.d, off); return [x, s.y + dy, z]; };
  for (let i = 0; i < n; i++) {
    const a = st[i], b = st[i + 1], gap = Math.abs((a.d + b.d) / 2 - mid) < 26, dp = gap ? 3.0 : 2.2;
    const top = (o0, o1, dy, k) => quad(P(a, o0, dy), P(b, o0, dy), P(b, o1, dy), P(a, o1, dy), k, UP);
    const side = (off, y0, y1, k, sg) => quad(P(a, off, y0), P(b, off, y0), P(b, off, y1), P(a, off, y1), k, [nx * sg, 0, nz * sg]);
    top(-HW, -RW, 0.22, WALK); top(RW, HW, 0.22, WALK); top(-RW, -0.22, 0.05, ASPH); top(0.22, RW, 0.05, ASPH); top(-0.22, 0.22, 0.05, i % 2 ? ASPH : LINE);
    quad(P(a, -HW, -0.9), P(b, -HW, -0.9), P(b, HW, -0.9), P(a, HW, -0.9), GIRD, [0, -1, 0]);
    for (const sg of [-1, 1]) { side(sg * HW, -dp, 0.22, STEEL, sg); side(sg * HW, -dp, -0.9, GIRD, -sg); side(sg * (HW - 0.3), 0.22, 1.3, RAIL, sg); side(sg * (HW - 0.3), 0.22, 1.3, RAIL, -sg); side(sg * RW, 0.05, 0.22, WALK, -sg); }
    if (i % 4 === 2) for (const sg of [-1, 1]) { const [x, z] = at(a.d, sg * (HW - 0.8)), [hx, hz] = at(a.d, sg * (HW - 1.9)); box(x, a.y + 2.9, z, ux, uz, 0.11, 0.11, 2.7, POST); box(hx, a.y + 5.55, hz, nx, nz, 1.2, 0.16, 0.09, POST); }
  }
  // dubalar: köprü eksenine dik, iki yandan taşan çelik sandıklar; ortadaki tekne geçidinde yok
  const np = Math.max(2, Math.round((L - 70) / 19));
  for (let i = 0; i < np; i++) {
    const d = a0 + 35 + (L - 70) * i / (np - 1), [x, z] = at(d), y = deckY(d);
    if (Math.abs(d - mid) < 22 || ground(x, z) > 0.3) continue;
    box(x, -0.35, z, ux, uz, 4.6, HW + 3.6, 0.85, RUST); box(x, 1.1, z, ux, uz, 4.6, HW + 3.6, 0.6, HULL);
    box(x, (1.7 + y - 0.9) / 2, z, ux, uz, 2.8, HW - 1.6, (y - 0.9 - 1.7) / 2, GIRD);
  }
  for (const d of [a0 + 6, a1 - 6]) { const [x, z] = at(d), y = deckY(d); box(x, (y - 0.9 - 3) / 2, z, ux, uz, 6, HW, (y - 0.9 + 3) / 2, CONC); }   // kıyı ayakları
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3));
  const ab = new THREE.Mesh(g, geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), 'anit', { k: 0.9 })); ab.name = 'ataturk-bridge'; ab.castShadow = ab.receiveShadow = true; scene.add(ab); M.__ataturk = ab;
  stats.tris += pos.length / 9;
}

// ---------- yer adları (tür: 0 yapı, 1 semt, 2 ayrıntı: yalnız yakından ve öbürlerinden sonra) ----------
const arayuz = arayuzKur(M, $('bar')), labels = [], labBox = document.createElement('div'); labBox.id = 'labels'; document.body.appendChild(labBox);
fetch('./data/labels.json' + DV).then((r) => r.json()).then((L) => {
  for (const [name, x, z, tip] of L) { const area = tip === 1, el = document.createElement('div'); el.className = 'lab' + (area ? ' area' : ''); el.textContent = name; labBox.appendChild(el); labels.push({ el, area, yakin: tip === 2, p: new THREE.Vector3(x, Math.max(0, ground(x, z)) + (area ? 20 : 48), z), w: name.length * 6.6 + 14, on: false }); }
  M.__labels = labels; M.__dirty = true; arayuz.yerler(L);
}).catch(() => {});
const lv = new THREE.Vector3();
const drawLabels = () => {
  const W = innerWidth, H = innerHeight, placed = [], cand = [];
  for (const l of labels) {
    lv.copy(l.p).project(camera); const d = camera.position.distanceTo(l.p);
    const ok = lv.z < 1 && lv.z > -1 && Math.abs(lv.x) < 1.05 && Math.abs(lv.y) < 1.05 && (l.sec ? d < 9000 : l.area ? d > 1500 && d < 14000 : d < (l.yakin ? 1300 : PHONE ? 4200 : 6500));
    if (ok) cand.push([l.sec ? 0 : d * (l.area ? 0.5 : l.yakin ? 1.5 : 1), l, (lv.x * 0.5 + 0.5) * W, (-lv.y * 0.5 + 0.5) * H]); else if (l.on) { l.on = false; l.el.style.display = 'none'; }
  }
  cand.sort((a, b) => a[0] - b[0]);
  for (const [, l, x, y0] of cand) {
    const y = l.sec ? Math.max(y0, 78) : y0, hit = y < 52 || placed.some((q) => Math.abs(q[0] - x) < (q[2] + l.w) / 2 + 4 && Math.abs(q[1] - y) < 20);
    if (hit) { if (l.on) { l.on = false; l.el.style.display = 'none'; } continue; }
    placed.push([x, y, l.w]); if (!l.on) { l.on = true; l.el.style.display = 'block'; }
    l.el.style.transform = `translate(-50%,-100%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  }
};

// ---------- yere uçma: yer listesinden seçilen yere kamera yay çizerek gider; haritaya dokununca durur ----------
let ucus = null;
M.__git = (y, sure) => {
  const g = Math.max(0, ground(y.x, y.z)), k = innerWidth < innerHeight ? 1.25 : 1, e = Math.max(y.yuk, 16) * Math.PI / 180, a = y.yon * Math.PI / 180, d = y.uz * k, t1 = new THREE.Vector3(y.x, g, y.z);
  const p1 = new THREE.Vector3(y.x + Math.sin(a) * Math.cos(e) * d, g + Math.sin(e) * d + 12, y.z - Math.cos(a) * Math.cos(e) * d), p0 = camera.position.clone(), t0 = controls.target.clone(), yol = p0.distanceTo(p1);
  for (const l of labels) { l.sec = l.el.textContent === y.ad; l.el.classList.toggle('sec', l.sec); }
  ucus = { p0, p1, t0, t1, yay: Math.min(1600, yol * 0.16), b: performance.now(), s: sure ?? Math.min(3200, 900 + yol * 0.45) };
};
const ucusAdim = (now) => {
  const u = ucus, t = Math.min(1, (now - u.b) / u.s), k = t * t * t * (t * (6 * t - 15) + 10);
  camera.position.lerpVectors(u.p0, u.p1, k); camera.position.y += u.yay * Math.sin(Math.PI * k); controls.target.lerpVectors(u.t0, u.t1, k); if (t >= 1) ucus = null; M.__dirty = true; shadowSoon(120);
};
for (const ev of ['pointerdown', 'wheel']) renderer.domElement.addEventListener(ev, () => { ucus = null; }, { passive: true });

// ---------- döngü: yalnız bir şey değişince çiz ----------
controls.addEventListener('change', () => { M.__dirty = true; shadowSoon(); });
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); M.__dirty = true; });
let lastSched = 0, frames = 0, sonCiz = 0, dokundu = false; controls.addEventListener('start', () => { dokundu = true; });
function loop(now) {
  requestAnimationFrame(loop);
  if (ucus) ucusAdim(now);
  controls.update();
  const t = controls.target, g = ground(t.x, t.z); if (Math.abs(t.y - Math.max(0, g)) > 0.5) t.y += (Math.max(0, g) - t.y) * 0.2;
  const minY = Math.max(0, ground(camera.position.x, camera.position.z)) + 25; if (camera.position.y < minY) camera.position.y = minY;
  if (shT && now > shT) { shT = 0; shadowFit(); }
  if (now - lastSched > 250) { lastSched = now; schedule(); lmPump(); yapiPump(); for (const L of lmTiles) { const v = L.far ? Math.hypot(L.x - camera.position.x, L.z - camera.position.z, camera.position.y) < L.far : Math.hypot(L.x - camera.position.x, L.z - camera.position.z) < LM_FAR + camera.position.y; if (L.mesh.visible !== v) { L.mesh.visible = v; M.__dirty = true; } } for (const L of roads2) { const v = Math.hypot(L.x - camera.position.x, L.z - camera.position.z, camera.position.y) < ROAD_FAR + 1400; if (L.mesh.visible !== v) { L.mesh.visible = v; M.__dirty = true; } } treeLod(camera.position.distanceTo(t) < 4200); }
  if (!M.__dirty) return;
  if (!M.__first && !dokundu && sonCiz && now - sonCiz < 450) return; sonCiz = now;       // açılışta her gelen parça için yeniden çizilmez (yükleme hızlansın); dokununca hemen çizilir
  M.__dirty = false; sky.position.copy(camera.position); sky.updateMatrix(); if (M.__seaU) M.__seaU.uTime.value = (now / 1000) % 3600; renderer.render(scene, camera); drawLabels(); M.__frames = ++frames;
}
Object.assign(M, { __scene: scene, __camera: camera, __controls: controls, __renderer: renderer, __ground: ground, __meta: meta, __chunks: chunks });
requestAnimationFrame(loop);

// ---------- hata bildir ----------
import('./notes.js?v=20261223b').then((n) => n.installNotes(M, $('bar'))).catch((e) => console.warn('notes', e));
