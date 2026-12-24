import * as THREE from 'three';
import { bitmap, preload } from './assets.js';
import { T } from './dil.js';
import { clamp, mix, smooth, store } from './util.js';
import { LIMIT, START, FINISH, JOINS, sceneAt, makeGame } from './game.js';
import { loadWorld, farGeometry } from './world.js';
import { makeMaterials } from './matgen.js';
import { makeGround } from './ground.js';
import { makeSky } from './sky.js';
import { makePipeline } from './render.js';
import { makeQuality } from './quality.js';
import { makeEffects } from './effects.js';
import { makeSkater } from './skater.js';
import { buildProps, buildGate } from './props.js';
import { makePlants } from './plants.js';
import { noiseTexture } from './noise.js';
import * as SH from './shaders.js';
import { Sound, prepareSound } from './sound.js';
import { makeUI } from './ui.js';

const V3 = THREE.Vector3,
  rgb = (r, g, b) => new V3(r / 255, g / 255, b / 255),
  DBG = window.__dbgMode | 0,
  /* tests: 1 = frames on demand, 2 = the normal loop with a look inside */ SHUTTER = 1 / 180,
  MAXPX = 3840 * 2400;
// light and weather of the three parts; colours sampled from the videos
const PAL = [
  {
    top: rgb(150, 189, 228),
    mid: rgb(141, 181, 220),
    low: rgb(182, 204, 228),
    cloud: rgb(184, 206, 230),
    lit: rgb(214, 226, 240),
    shade: rgb(172, 191, 214),
    near: rgb(168, 191, 219),
    sun: new V3(0.45, 0.72, 0.28),
    cl: [0.165, 0.035, 0.05, 170],
    fog: 1 / 11000,
    drift: 0.16,
    hide: 1,
    flakes: 160,
    wind: 3,
  },
  {
    top: rgb(163, 185, 214),
    mid: rgb(172, 193, 220),
    low: rgb(182, 201, 225),
    cloud: rgb(178, 198, 224),
    lit: rgb(217, 230, 244),
    shade: rgb(168, 187, 213),
    near: rgb(160, 181, 208),
    sun: new V3(-0.25, 0.8, 0.3),
    cl: [0.9, 0.3, 0.15, 150],
    fog: 1 / 13000,
    drift: 0.42,
    hide: 0,
    flakes: 420,
    wind: 6,
  },
  {
    top: rgb(127, 153, 178),
    mid: rgb(130, 157, 182),
    low: rgb(134, 161, 186),
    cloud: rgb(130, 157, 182),
    lit: rgb(168, 190, 211),
    shade: rgb(144, 169, 194),
    near: rgb(138, 164, 190),
    sun: new V3(-0.15, 0.85, 0.35),
    cl: [0.9, 0.3, 0.05, 190],
    fog: 1 / 11000,
    drift: 1.0,
    hide: 0,
    flakes: 1500,
    wind: 12,
  },
];

// ---------------------------------------------------------------- setup
const canvas = document.getElementById('c'),
  ui = makeUI(),
  cam = new THREE.PerspectiveCamera(36, 1, 0.12, 9000),
  world = new THREE.Scene(),
  front = new THREE.Scene();
let gl,
  U,
  W,
  game,
  G,
  K,
  SK,
  fx,
  sky,
  ground,
  pipe,
  quality,
  plants = [],
  gates = [];

async function load() {
  const base = (await preload((p) => ui.progress(p * 0.9))) ? 0.9 : 0;
  let done = 0;
  const tick = () => ui.progress(base + ((1 - base) * ++done) / 25);
  gl = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false, depth: false });
  gl.autoClear = false;
  gl.toneMapping = THREE.NoToneMapping;
  THREE.ColorManagement.enabled = false;
  gl.outputColorSpace = THREE.LinearSRGBColorSpace;
  const aniso = Math.min(16, gl.capabilities.getMaxAnisotropy()),
    val = (x) => ({ value: x });
  U = {
    uCam: val(new V3()),
    uTime: val(0),
    uNoise: val(noiseTexture()),
    uPano: val(null),
    uSkyTop: val(new V3()),
    uSkyMid: val(new V3()),
    uSkyLow: val(new V3()),
    uCloud: val(new V3()),
    uLit: val(new V3()),
    uShade: val(new V3()),
    uNearSnow: val(new V3()),
    uSun: val(new V3(0, 1, 0)),
    uAtm: val(new THREE.Vector4()),
    uCl: val(new THREE.Vector4()),
    uShear: val(0),
    uWarp: val(new V3()),
    uBias: val(-0.5),
  };
  const tex = async (n, rep) => {
    const t = new THREE.Texture(await bitmap(n));
    t.flipY = false;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.anisotropy = aniso;
    if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.needsUpdate = true;
    tick();
    return t;
  };
  W = await loadWorld();
  game = makeGame(W, { spray: (n, b) => fx.emit(n, b, G, W.scenes[sceneAt(G.s - view.back)]), thud: () => Sound.thud(), end: finish });
  ({ G, K } = game);
  tick();
  sky = makeSky(U);
  world.add(sky.mesh);
  fx = makeEffects(W, U);
  pipe = makePipeline(gl);
  quality = makeQuality(gl, resize);
  ground = makeGround(W, U, makeMaterials(gl), await roadArray(tick, aniso));
  tick();
  const rock = await tex('rock.jpg', true),
    photos = await Promise.all(['photo_1680_500.jpg', 'photo_1685_1180.jpg', 'photo_1692_250.jpg'].map((n) => tex(n))),
    limit = [1851, 1330, 1538],
    leaves = await tex('bitki.webp');
  W.scenes.forEach((S, k) => {
    const g = ground.scenes[k].group,
      C = S.cam,
      mesh = new THREE.Mesh(
        farGeometry(S),
        new THREE.ShaderMaterial({
          vertexShader: SH.farVS,
          fragmentShader: SH.farFS,
          side: THREE.DoubleSide,
          uniforms: {
            ...U,
            uRock: val(rock),
            uPhoto: val(photos[k]),
            uPC: val(new THREE.Vector4(C.x, C.y, C.z, C.yaw)),
            uPQ: val(new THREE.Vector4(C.hy, C.f, C.roll, limit[k] / 2048)),
            uScene: val(k),
          },
        }),
      );
    mesh.frustumCulled = false;
    mesh.renderOrder = 3;
    plants[k] = makePlants(W, S, U, leaves);
    g.add(mesh, buildProps(W, S, U), plants[k].group);
    if (k !== 1) {
      const gate = buildGate(W, S, U, k ? FINISH : START + 9, k ? 'finish' : 'start');
      gates.push(gate);
      g.add(gate);
    }
    g.add(driftShells(S));
    g.visible = false;
    world.add(g);
  });
  SK = await makeSkater((n) => tex(n), U);
  front.add(SK.group);
  world.add(SK.shadow, fx.tracks);
  prepareSound();
  for (const t of [...photos, rock]) gl.initTexture(t);
}

async function roadArray(tick, aniso) {
  // the filmed road, 82 m per layer
  const n = W.meta.tiles,
    w = 1024,
    h = 2048,
    data = new Uint8Array(w * h * 4 * n),
    c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  for (let i = 0; i < n; i++) {
    const b = await bitmap(`yol${String(i).padStart(2, '0')}.jpg`);
    x.drawImage(b, 0, 0);
    b.close();
    data.set(x.getImageData(0, 0, w, h).data, i * w * h * 4);
    tick();
  }
  const t = new THREE.DataArrayTexture(data, w, h, n);
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

function driftShells(S) {
  // thin layers of blowing snow just above the road
  const ds = [-16, -11, -7, -4.5, -2.5, 0, 2.5, 4.5, 7, 11, 16],
    nd = ds.length,
    pos = [],
    sd = [],
    ix = [],
    g = new THREE.Group();
  for (let r = 0; r < S.n; r++) {
    const s = S.s0 + r * S.step;
    for (const d of ds) {
      pos.push(S.px[r] + d * Math.cos(S.th[r]), S.yr[r] + S.relAt(s, d) + S.bank(s, d), S.pz[r] + d * Math.sin(S.th[r]));
      sd.push(s, d);
    }
  }
  for (let r = 0; r < S.n - 1; r++)
    for (let j = 0; j < nd - 1; j++) {
      const a = r * nd + j;
      ix.push(a, a + 1, a + nd, a + 1, a + nd + 1, a + nd);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('aSD', new THREE.Float32BufferAttribute(sd, 2));
  geo.setIndex(ix);
  S.shell = geo;
  S.shellRow = (nd - 1) * 6;
  S.layers = [];
  [0.03, 0.08, 0.15, 0.24, 0.36, 0.52].forEach((h, i) => {
    const m = new THREE.Mesh(
      geo,
      new THREE.ShaderMaterial({
        vertexShader: SH.shellVS,
        fragmentShader: SH.shellFS,
        uniforms: { ...U, uH: { value: h } },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    m.frustumCulled = false;
    m.renderOrder = 5 + i;
    m.userData.k = Math.exp(-h * 5.2);
    S.layers.push(m);
    g.add(m);
  });
  return g;
}

// ---------------------------------------------------------------- light and weather along the road
function weather(s) {
  const j = JOINS.map((x) => smooth(x - 45, x + 45, s)),
    k = j[1] > 0 ? 1 : 0,
    t = j[k],
    A = PAL[k],
    B = PAL[k + 1],
    m = (n) => mix(A[n], B[n], t);
  for (const [u, n] of [
    ['uSkyTop', 'top'],
    ['uSkyMid', 'mid'],
    ['uSkyLow', 'low'],
    ['uCloud', 'cloud'],
    ['uLit', 'lit'],
    ['uShade', 'shade'],
    ['uNearSnow', 'near'],
    ['uSun', 'sun'],
  ])
    U[u].value.copy(A[n]).lerp(B[n], t);
  U.uSun.value.normalize();
  const squall = Math.max(...JOINS.map((x) => Math.exp(-(((s - x + 2) / 34) ** 4)))),
    tail = Math.max(...JOINS.map((x) => Math.exp(-(((s - x) / 80) ** 2)))); // a snow squall hides the change of place
  U.uAtm.value.set(m('fog'), squall * 1.45 + tail * 0.022, Math.min(1.15, m('drift') + tail * 0.6), m('hide'));
  U.uCl.value.set(...A.cl.map((a, i) => mix(a, B.cl[i], t)));
  return { flakes: m('flakes') + tail * 1300, wind: m('wind') + tail * 7 };
}

// ---------------------------------------------------------------- one frame
const view = { back: 4.9, d: 0.4, yaw: 0, roll: 0, fov: 36 },
  a1 = new V3(),
  a2 = new V3(),
  a3 = new V3(),
  a4 = new V3(),
  one = new V3(0.01, 0.01, 0.01),
  qa = new THREE.Quaternion(),
  qb = new THREE.Quaternion(),
  qc = new THREE.Quaternion(),
  E = new THREE.Euler(0, 0, 0, 'YXZ'),
  root = new THREE.Matrix4(),
  board = new THREE.Matrix4(),
  lastCam = new V3(),
  camV = new V3(),
  windV = new V3();
let lastScene = -1,
  custom = null; // custom: fixed camera, only for test pictures

function placeCamera(dt, S) {
  const f = (a, b, r) => a + (b - a) * Math.min(1, dt * r),
    fell = G.fall > 0;
  view.d = f(view.d, G.d * 0.72 + 0.06, 3.6);
  const done = G.mode === 'end'; // after the ride the camera drops back a little
  view.back = f(view.back, 4.75 + 0.55 * clamp(G.v / 18, 0, 1) - 0.25 * G.tuck + (fell ? 0.5 : 0) + (done ? 2 : 0), done ? 1 : 1.8);
  view.yaw = f(view.yaw, G.psi * 0.55, 3);
  view.roll = f(view.roll, -G.phi * 0.16 * (fell ? 0.7 : 1), 3);
  view.fov = f(view.fov, 37 + clamp(G.v - 8, 0, 14) * 0.5, 2);
  G.shake = Math.max(0, G.shake - dt * 0.5);
  game.setBack(view.back);
  const t = G.t,
    amp = 0.0016 * (G.v / 17) + G.shake * 0.035,
    H = custom?.h ?? 1.56,
    sc = G.s - view.back;
  S.at(sc, view.d, 0, a1);
  a1.y = Math.max(a1.y, S.at(sc, 0, 0, a2).y) + H;
  S.at(sc + 30, view.d * 0.55 + G.d * 0.2, 0, a2);
  a2.y += H - 1.08;
  cam.position.copy(a1);
  cam.up.set(0, 1, 0);
  cam.lookAt(a2);
  cam.rotateY(-view.yaw * 0.5 + (Math.sin(t * 7.3) + Math.sin(t * 12.7 + 1)) * amp);
  cam.rotateX((Math.sin(t * 8.9 + 2) + Math.sin(t * 15.1)) * amp);
  cam.rotateZ(view.roll);
  cam.aspect = pipe.width / pipe.height;
  cam.fov = custom?.fov ?? (cam.aspect < 1.2 ? view.fov * 1.25 : view.fov);
  if (custom?.free) {
    const q = custom.free;
    S.at(G.s, G.d, 0, a1);
    cam.position.set(a1.x + q[0], a1.y + q[1], a1.z + q[2]);
    cam.lookAt(a1.x + q[3], a1.y + q[4], a1.z + q[5]);
  }
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
}

function placeSkater(S) {
  const fell = G.fall > 0,
    yaw = S.path(G.s).th + G.phi,
    lean = clamp(G.steer * 0.55 * clamp(G.v / 9, 0.2, 1) + G.slip * 0.5, -1, 1) * (fell ? 0 : 1);
  S.at(G.s, G.d, 0, a1);
  S.at(G.s + 0.5, G.d, 0, a2);
  a2.sub(a1).normalize();
  const pitch = Math.asin(clamp(a2.y, -1, 1));
  qa.setFromEuler(E.set(pitch, -yaw, -lean * 0.1));
  root.compose(a1, qa, one);
  a3.copy(a1);
  qb.copy(qa);
  if (fell) {
    const f = Math.min(1, G.fall * 1.25);
    S.at(G.s + 5.5 * f * f, G.d + 1.1 * f * G.fdir, 0, a3);
    a3.y += 0.1 * smooth(0, 0.3, f);
    qb.multiply(qc.setFromEuler(E.set(0, f * 2.2 * G.fdir, smooth(0, 0.3, f) * Math.PI * 0.96)));
  }
  board.compose(a3, qb, one); // the board shoots ahead
  SK.update(
    root,
    {
      tuck: G.tuck,
      push: G.push,
      ph: G.ph,
      brake: G.brake,
      lean,
      t: G.t,
      fall: G.fall,
      fdir: G.fdir,
      slip: G.slip,
      vib: G.vib,
      roll: -G.roll,
      speed: G.v,
      stand: G.stand,
      gust: G.gust,
      look: G.steer,
      snap: custom?.snap,
      force: custom?.force,
    },
    board,
  );
  const n = U.uNearSnow.value,
    k = mix(0.8, 0.98, G.snow);
  SK.mesh.material.uniforms.uGc.value.set((n.x * k) ** 2.2, (n.y * k) ** 2.2, (n.z * k) ** 2.2); // light thrown back by the ground
  // the wheels leave tracks wherever there is snow under them
  {
    const th = S.path(G.s).th,
      sn = Math.sin(th),
      cs = Math.cos(th),
      [eL, eR] = W.edges(G.s);
    fx.roll(
      SK.wheels,
      SK.wheels.map((p) => {
        const x = p.x - a1.x,
          z = p.z - a1.z,
          s = G.s + sn * x - cs * z,
          d = G.d + cs * x + sn * z;
        return fell || G.mode === 'menu' ? 0 : d < eL || d > eR ? 1 : W.snowAt(s, d);
      }),
    );
  }
  SK.mesh.material.uniforms.uSnowy.value = mix(0.35, 0.95, smooth(500, 1000, G.s)); // more and more snow settles on him
  SK.mesh.visible = !(G.inv > 0 && G.mode === 'run' && Math.sin(G.t * 26) > 0.55);
  SK.shadow.visible = SK.mesh.visible; // blinks after a fall
  a4.copy(a1);
  a4.y += 0.012;
  SK.shadow.matrix.compose(a4, qa.setFromEuler(E.set(pitch, -yaw, 0)), a2.set(SK.meta.gr / 100, 1, SK.meta.gr / 100));
  SK.shadow.matrixWorldNeedsUpdate = true;
}

function frame(dt) {
  const sc = G.s - view.back,
    k = sceneAt(sc),
    S = W.scenes[k],
    w = weather(sc);
  ground.scenes.forEach((q, i) => {
    q.group.visible = i === k;
  });
  ground.scenes[k].update(sc, k === 2 ? 640 : 560);
  plants[k].update(sc);
  U.uShear.value = S.m;
  if (S.warp) U.uWarp.value.set(S.warp.u0, S.warp.c, S.warp.w);
  else U.uWarp.value.set(0, 0, 1);
  const r0 = clamp(Math.floor((sc - 4 - S.s0) / S.step), 0, S.n - 2);
  S.shell.setDrawRange(r0 * S.shellRow, Math.min(S.n - 1 - r0, 68) * S.shellRow);
  for (const m of S.layers) m.visible = m.userData.k * U.uAtm.value.z > 0.055;
  placeCamera(dt, S);
  placeSkater(S);
  U.uCam.value.copy(cam.position);
  U.uTime.value = G.t;
  U.uBias.value = Math.log2(pipe.scale) - 0.35;
  if (k !== lastScene) {
    pipe.cut();
    lastCam.copy(cam.position);
    lastScene = k;
  }
  windV.set(w.wind * (0.8 + 0.5 * G.gust), -0.9, 1.2);
  if (dt > 0) camV.copy(cam.position).sub(lastCam).divideScalar(dt);
  else camV.set(0, 0, 0);
  if (camV.length() > 40) camV.set(0, 0, 0);
  lastCam.copy(cam.position);
  fx.update(dt, cam, camV, windV, w.flakes);
  sky.update(gl);
  pipe.render({ cam, dt, shutter: SHUTTER, worldScene: world, skaterScene: front, overlay: fx.overlay, balls: SK.balls });
}

// ---------------------------------------------------------------- screens and keys
function resize(size = quality.now[0], detail = quality.now[1]) {
  // size: share of the screen's own pixels, detail: of the landscape within that
  let w = Math.max(320, innerWidth) * (devicePixelRatio || 1),
    h = Math.max(240, innerHeight) * (devicePixelRatio || 1);
  const k = size * Math.min(1, Math.sqrt(MAXPX / (w * h)), gl.capabilities.maxTextureSize / Math.max(w, h));
  w = Math.round(w * k);
  h = Math.round(h * k);
  if (w !== pipe.width || h !== pipe.height) {
    gl.setPixelRatio(1);
    gl.setSize(w, h, false);
    pipe.resize(w, h, detail);
    quality.pause();
  } else if (detail !== pipe.scale) pipe.setScale(detail);
}
function refit() {
  resize();
  if (G.mode === 'pause') frame(0); // nothing else draws then
}
let paused = null,
  goTimer = 0; // paused: the mode to return to
function begin() {
  Sound.start();
  clearTimeout(goTimer);
  game.restart();
  fx.clear();
  view.d = 0.4;
  paused = null;
  ui.show('hud');
  pipe.cut();
  quality.measure(9);
}
function pause() {
  if (G.mode !== 'run' && G.mode !== 'count') return;
  paused = G.mode;
  G.mode = 'pause';
  ui.show('pause');
  Sound.quiet();
}
function sound() {
  const on = Sound.toggle();
  ui.mute(on);
  ui.toast(T(on ? 'son' : 'soff'));
}
function resume() {
  if (G.mode !== 'pause') return;
  G.mode = paused;
  quality.pause();
  quality.measure(9);
  ui.show('hud');
}
function finish(r) {
  const old = parseFloat(store.get('best')) || null,
    rec = r.ok && (!old || r.t < old);
  if (rec) store.set('best', r.t);
  if (r.ok) Sound.win();
  ui.end({ ...r, rec, best: rec ? r.t : old });
}

const keys = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd' };
function listen() {
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = keys[e.code],
      enter = e.code === 'Enter' || e.code === 'Space';
    if (enter && e.target.closest?.('a, button')) return; // the focused button answers by itself
    if (k) {
      K[k] = 1;
      e.preventDefault();
      if (G.mode === 'menu' && k === 'u' && !e.repeat) begin();
      return;
    }
    if (e.repeat) return;
    if (enter) {
      e.preventDefault();
      if (G.mode === 'menu' || G.mode === 'end') begin();
      else if (G.mode === 'pause') resume();
    } else if (e.code === 'KeyR') begin();
    else if (e.code === 'KeyM') sound();
    else if (e.code === 'Escape' || e.code === 'KeyP') {
      if (G.mode === 'pause') resume();
      else pause();
    }
  });
  addEventListener('keyup', (e) => {
    const k = keys[e.code];
    if (k) K[k] = 0;
  });
  const away = () => {
    game.release();
    if (DBG !== 1) pause();
  };
  addEventListener('blur', away);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) away();
  });
  ui.on('lang', () => gates.forEach((g) => g.userData.relabel()));
  ui.on('start', begin);
  ui.on('again', begin);
  ui.on('resume', resume);
  ui.on('mute', () => ui.mute(Sound.toggle()));
  addEventListener('resize', refit);
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    G.mode = 'load';
    ui.show('load');
    ui.fail();
  });
}

// ---------------------------------------------------------------- the loop
const DEMO = location.hash === '#demo',
  screenId = () => `${screen.width},${screen.height},${screen.availLeft},${screen.availTop},${devicePixelRatio}`;
let last = 0,
  onScreen = screenId();
function tick(now) {
  requestAnimationFrame(tick);
  const raw = now - last;
  if (screenId() !== onScreen) {
    // moved to another screen: other pixels, perhaps another rhythm
    onScreen = screenId();
    refit();
    quality.measure(9);
  }
  if (G.mode === 'pause' || G.mode === 'load' || quality.measuring(raw)) {
    last = now;
    return;
  }
  quality.update(raw, G.mode !== 'run');
  if (quality.skip()) return;
  last = now;
  const dt = clamp(raw / 1000, 0.001, 0.05);
  if (G.mode === 'count') {
    const a = Math.ceil(G.count);
    G.count -= dt;
    const b = Math.ceil(G.count);
    if (b !== a) {
      if (b <= 0) G.mode = 'run';
      Sound.beep(b <= 0);
    }
    ui.count(G.mode === 'run' ? T('go') : String(clamp(b, 1, 3)));
    if (G.mode === 'run') goTimer = setTimeout(() => ui.count(''), 700);
    G.t += dt;
  } else if (G.mode === 'menu') {
    G.t += dt;
    G.s = 118;
    G.d = 0.9;
    G.v = 0;
  }
  G.stand += ((G.v < 0.5 && G.push < 0.2 && !(G.fall > 0) ? 1 : 0) - G.stand) * Math.min(1, dt * 5);
  if (DEMO && G.mode === 'run') game.demo();
  if (G.mode === 'run' || G.mode === 'end')
    for (let r = dt; r > 1e-5; ) {
      const h = Math.min(r, 1 / 90);
      game.step(h);
      r -= h;
    }
  quality.begin();
  frame(dt);
  quality.end();
  if (G.mode !== 'menu')
    ui.hud({
      time: G.time,
      v: G.v * 3.6,
      s: (G.s - START) / (FINISH - START),
      joins: JOINS.map((j) => (j - START) / (FINISH - START)),
      snow: G.snow,
      deep: G.deep,
      gust: G.s > 800 ? G.gust : 0,
      scene: sceneAt(G.s),
    });
  Sound.update({
    v: G.v,
    snow: Math.max(G.snow, G.deep),
    wind: PAL[sceneAt(G.s)].wind / 12 + U.uAtm.value.y * 0.4 + G.gust * 0.4,
    brake: G.brake,
    fall: G.fall,
    on: G.mode !== 'menu',
  });
}

(async () => {
  await ui.gate();
  let ok = false;
  try {
    await load();
    resize();
    G.mode = 'menu';
    G.s = 118;
    G.d = 0.9;
    Object.assign(view, { back: 4.75, d: G.d * 0.72 + 0.06, fov: 37 }); // where the camera would settle, as on the loading picture
    for (let i = 0; i < 12; i++) {
      // the picture is there, and sharp, before the loading screen fades
      G.t += 1 / 60;
      frame(1 / 60);
    }
    ui.best(parseFloat(store.get('best')) || null);
    listen();
    ui.show('menu');
    ok = true;
  } catch (e) {
    console.error(e);
    ui.fail(e);
  }
  if (!ok) return;
  if (DBG) {
    window.__g = {
      G,
      K,
      W,
      U,
      view,
      plants,
      frame,
      game,
      begin,
      resize,
      ui,
      pipe,
      quality,
      cam,
      gl,
      SK,
      fx,
      ground,
      set: (c) => {
        custom = c;
      },
      sceneIdx: sceneAt,
    };
    window.__ready = true;
  }
  if (DBG !== 1) {
    quality.measure(26);
    requestAnimationFrame((t) => {
      last = t;
      tick(t);
    });
  }
})();
