import * as THREE from 'three';
import { bitmap, preload } from './assets.js';
import { T, num } from './dil.js';
import { clamp, mix, smooth, store } from './util.js';
import { M, IS_IZ, CHOICE } from './maps.js';
import { START, FINISH, JOINS, PUSH, sceneAt, makeGame } from './game.js';
import { loadWorld, farGeometry } from './world.js';
import { makeMaterials } from './matgen.js';
import { makeGround } from './ground.js';
import { makeSky } from './sky.js';
import { makePipeline } from './render.js';
import { makeQuality } from './quality.js';
import { makeEffects } from './effects.js';
import { makeSkater } from './skater.js';
import { makeRide } from './ride.js';
import { buildProps, buildGate } from './props.js';
import { makePlants } from './plants.js';
import { noiseTexture } from './noise.js';
import * as SH from './shaders.js';
import { Sound, prepareSound } from './sound.js';
import { makeUI } from './ui.js';
import { COST, METER, touching, upright, covered, fullscreen } from './device.js';
import { makeTouch } from './touch.js';

const V3 = THREE.Vector3,
  DBG = window.__dbgMode | 0,
  /* tests: 1 = frames on demand, 2 = the normal loop with a look inside */ SHUTTER = 1 / 180;
const PAL = M.PAL;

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
  gates = [],
  shade = null; // Iceland: the skater's outline as the sun sees it

async function load() {
  const base = (await preload((p) => ui.progress(p * 0.9))) ? 0.9 : 0;
  let done = 0;
  const tick = () => ui.progress(base + ((1 - base) * ++done) / 25);
  gl = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false, depth: false });
  {
    // the picture is built in half-float buffers: a browser that cannot draw into them would show a black screen without a word
    const g = gl.getContext();
    if (!g.getExtension('EXT_color_buffer_float') && !g.getExtension('EXT_color_buffer_half_float')) throw new Error('no float render targets');
  }
  gl.autoClear = false;
  gl.toneMapping = THREE.NoToneMapping;
  THREE.ColorManagement.enabled = false;
  gl.outputColorSpace = THREE.LinearSRGBColorSpace;
  const aniso = Math.min(COST.aniso, gl.capabilities.getMaxAnisotropy()),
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
  if (IS_IZ) {
    shade = {
      rt: new THREE.WebGLRenderTarget(COST.shadow, COST.shadow, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }),
      cam: new THREE.OrthographicCamera(-1.75, 1.75, 1.75, -1.75, 0.2, 26),
    };
    shade.rt.depthTexture = new THREE.DepthTexture(COST.shadow, COST.shadow);
    shade.rt.depthTexture.minFilter = shade.rt.depthTexture.magFilter = THREE.NearestFilter; // a depth picture cannot be read smoothed
    Object.assign(U, {
      uSunC: val(new V3(...M.sunC)),
      uSkyC: val(new V3(...M.skyC)),
      uSunK: val(1),
      tShadow: val(shade.rt.depthTexture),
      uShM: val(new THREE.Matrix4()),
      uSh: val(new THREE.Vector4(25.8, 3.5, 0.8, 0)),
    });
  }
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
  game = makeGame(W, {
    // b: he loses the board here - in deep snow a cloud, on asphalt a little dust. Once he is down, his body tears up the snow (tumble)
    spray: (n, b) => ride.falling || fx.emit(b ? n * mix(0.25, 0.8, Math.max(G.snow, G.deep)) : n, b, G, W.scenes[sceneAt(G.s - view.back)]),
    thud: () => Sound.knock(),
    end: finish,
  });
  ({ G, K } = game);
  tick();
  sky = await makeSky(U, aniso);
  world.add(sky.mesh);
  fx = makeEffects(W, U);
  pipe = makePipeline(gl, U);
  quality = makeQuality(gl, resize, () => {
    // start from the fineness that held last time on this screen at this size, instead of feeling the way up again
    try {
      const s = JSON.parse(store.get('kalite.' + M.id) || 'null');
      if (s && Math.abs(s.px / screenPx() - 1) < 0.12) quality.restore(s);
    } catch {
      /* nothing kept, or not readable */
    }
  });
  ground = makeGround(W, U, makeMaterials(gl), await roadArray(tick, aniso));
  tick();
  const rock = await tex('rock.jpg', true),
    photos = await Promise.all(M.photos.map((n) => tex(M.dir + n))),
    limit = M.photoLimit,
    leaves = IS_IZ ? null : await tex(M.dir + 'bitki.webp'),
    last = W.scenes.length - 1;
  W.scenes.forEach((S, k) => {
    const g = ground.scenes[k].group,
      C = S.cam || { x: 0, y: 0, z: 0, yaw: 0, hy: 0, f: 1, roll: 0 },
      mesh = new THREE.Mesh(
        farGeometry(S),
        new THREE.ShaderMaterial({
          vertexShader: SH.farVS,
          fragmentShader: SH.farFS,
          side: THREE.DoubleSide,
          uniforms: {
            ...U,
            uRock: val(rock),
            uPhoto: val(photos[k] || null),
            uPC: val(new THREE.Vector4(C.x, C.y, C.z, C.yaw)),
            uPQ: val(new THREE.Vector4(C.hy, C.f, C.roll, (limit?.[k] || 0) / 2048)),
            uScene: val(k),
          },
        }),
      );
    mesh.frustumCulled = false;
    mesh.renderOrder = 3;
    plants[k] = leaves ? makePlants(W, S, U, leaves) : { group: new THREE.Group(), update() {} }; // nothing grows through the Icelandic snow
    S.props = buildProps(W, S, U);
    g.add(mesh, S.props, plants[k].group);
    for (const [at, key, on] of [
      [START + 9, 'start', k === 0],
      [FINISH, 'finish', k === last],
    ])
      if (on) {
        const gate = buildGate(W, S, U, at, key);
        gates.push(gate);
        g.add(gate);
      }
    g.add(driftShells(S));
    g.visible = false;
    world.add(g);
  });
  SK = await makeSkater((n) => tex(n), U);
  ride.use(SK.falls, W.edges);
  front.add(SK.group);
  world.add(SK.shadow, fx.tracks);
  prepareSound();
  for (const t of [...photos, rock]) gl.initTexture(t);
}

async function roadArray(tick, aniso) {
  // the filmed road, 82 m per layer. Each picture goes straight to the graphics card: nothing of it stays behind in the page's memory
  const n = W.meta.tiles,
    [w, h] = M.tile,
    ext = M.roadFile || 'jpg',
    g = gl.getContext(),
    A = g.TEXTURE_2D_ARRAY,
    [inner, format] = ext === 'webp' ? [g.R8, g.RED] : [g.RGBA8, g.RGBA], // Iceland: a single channel (a quarter of the memory)
    id = g.createTexture(),
    bind = () => gl.state.bindTexture(A, id);
  bind();
  g.texStorage3D(A, Math.log2(h) + 1, inner, w, h, n);
  for (let i = 0; i < n; i++) {
    const b = await bitmap(`${M.dir}yol${String(i).padStart(2, '0')}.${ext}`);
    bind();
    g.texSubImage3D(A, 0, 0, 0, i, w, h, 1, format, g.UNSIGNED_BYTE, b);
    b.close();
    tick();
  }
  g.generateMipmap(A);
  for (const [k, v] of [
    [g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR],
    [g.TEXTURE_MAG_FILTER, g.LINEAR],
    [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
    [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
  ])
    g.texParameteri(A, k, v);
  const sharp = g.getExtension('EXT_texture_filter_anisotropic');
  if (sharp) g.texParameterf(A, sharp.TEXTURE_MAX_ANISOTROPY_EXT, aniso);
  return new THREE.ExternalTexture(id);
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
    k = JOINS.length > 1 && j[1] > 0 ? 1 : 0,
    t = JOINS.length ? j[k] : 0,
    A = PAL[k],
    B = PAL[Math.min(k + 1, PAL.length - 1)],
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
  const squall = Math.max(0, ...JOINS.map((x) => Math.exp(-(((s - x + 2) / 34) ** 4)))),
    tail = Math.max(0, ...JOINS.map((x) => Math.exp(-(((s - x) / 80) ** 2)))); // a snow squall hides the change of place
  // Iceland: how much snow streams over the road follows the wind at this place and its gusts
  U.uAtm.value.set(m('fog'), squall * 1.45 + tail * 0.022, Math.min(1.15, (m('drift') + tail * 0.6) * (IS_IZ ? 0.42 + 0.8 * G.gust : 1)), m('hide'));
  U.uCl.value.set(...A.cl.map((a, i) => mix(a, B.cl[i], t)));
  return { flakes: m('flakes') + tail * 1300, wind: m('wind') + tail * 7 };
}

// Iceland: the low sun. How much of it reaches the road here (the land's own shadow, baked), the shadow the skater throws, the air full of snow.
const sunPos = new V3(),
  sunScreen = new V3();
function lowSun(dt, S, sc) {
  const k = S.sunAt(G.s);
  U.uSunK.value += (k - U.uSunK.value) * Math.min(1, dt > 0 ? dt * 2 : 1);
  const sk = U.uSunK.value;
  U.uNearSnow.value.set(mix(0.5, 0.8, sk), mix(0.6, 0.79, sk), mix(0.74, 0.76, sk)); // what the powder thrown up looks like on the finished picture
  // the shadow picture: the figure seen from the sun
  const down = ride.falling ? ride.falling.w : 0,
    wide = 1.75 + 0.85 * down; // tumbling he needs more room than standing
  a1.copy(ride.at).y += 0.9 - 0.4 * down;
  if (shade.cam.right !== wide) {
    Object.assign(shade.cam, { left: -wide, right: wide, top: wide, bottom: -wide }).updateProjectionMatrix();
    U.uSh.value.y = 2 * wide;
  }
  shade.cam.position.copy(a1).addScaledVector(U.uSun.value, 12);
  shade.cam.up.set(0, 1, 0);
  shade.cam.lookAt(a1);
  shade.cam.updateMatrixWorld(true);
  U.uShM.value.multiplyMatrices(shade.cam.projectionMatrix, shade.cam.matrixWorldInverse);
  U.uSh.value.z = 0.55 + 0.3 * sk;
  const own = SK.mesh.material;
  SK.mesh.material = SK.depthMat;
  gl.setRenderTarget(shade.rt);
  gl.clear();
  gl.render(front, shade.cam);
  SK.mesh.material = own;
  // the air: a plane through the road under the camera, the wind's direction on the ground, more snow in the gusts
  const f = pipe.fog.uniforms,
    p = S.path(sc),
    cs = Math.cos(p.th),
    sn = Math.sin(p.th);
  S.at(sc, view.d, 0, a2);
  S.at(sc + 8, view.d, 0, a3);
  a3.sub(a2).normalize();
  a4.set(cs, 0, sn).cross(a3).normalize(); // right x forward = up of the road's surface
  if (a4.y < 0) a4.negate();
  f.uPlane.value.set(a4.x, a4.y, a4.z, -a4.dot(a2));
  f.uWind.value.set(cs * M.windDir[0] + sn * M.windDir[1], sn * M.windDir[0] - cs * M.windDir[1]);
  f.uFog.value.x = 0.13 * (0.5 + 0.9 * G.gust) * PAL[0].drift; // calm: a thin veil over the ground; in a gust the far road goes under
  // where the sun stands on the screen, for the lens's reflection
  sunPos.copy(cam.position).addScaledVector(U.uSun.value, 1000);
  sunScreen.copy(sunPos).project(cam);
  const on = sunScreen.z < 1 && Math.abs(sunScreen.x) < 1.15 && Math.abs(sunScreen.y) < 1.15;
  const off = Math.hypot(sunScreen.x, sunScreen.y * 0.6); // near the middle of the picture the reflection falls back onto the sun itself (and onto the skater): none there
  sunScreen.set(sunScreen.x * 0.5 + 0.5, sunScreen.y * 0.5 + 0.5, on ? 0.55 * sk * smooth(0.16, 0.34, off) : 0);
}

// ---------------------------------------------------------------- one frame
const ride = makeRide(),
  { view } = ride,
  a1 = new V3(),
  a2 = new V3(),
  a3 = new V3(),
  a4 = new V3(),
  lastCam = new V3(),
  camV = new V3(),
  windV = new V3(),
  was = new V3(), // where he lay a frame ago
  slide = new V3();
let skyDrawn = 0,
  white = 0, // the gust that covers a fall's end
  lastScene = -1,
  custom = null; // custom: fixed camera, only for test pictures

// he is down: his body slides on, tears up the snow, and the wind covers him
function tumble(dt) {
  const fell = ride.falling;
  if (fell && dt > 0) {
    slide.copy(ride.at).sub(was).divideScalar(dt);
    if (slide.length() > 40) slide.set(0, 0, 0);
    const v = Math.hypot(slide.x, slide.z),
      snow = Math.max(G.snow, G.deep, 0.12),
      hit = ride.struck(G),
      n = v * dt * (2 + 13 * snow) + (hit ? 10 + 44 * snow : 0);
    fx.scrape(Math.floor(n) + (Math.random() < n % 1 ? 1 : 0), SK.touching(), slide, hit ? 1.1 : 0, snow);
    if (hit) {
      Sound.thud();
      G.shake = Math.max(G.shake, 0.3);
    }
  }
  was.copy(ride.at);
  white = fell ? smooth(0.85, 0.995, G.fall) : Math.max(0, white - dt / 0.8);
  fx.veil(fell ? white : white * white, !!fell);
}

function placeSkater(S, dt) {
  SK.update(ride.root, ride.place(G, S, G.mode === 'run' ? K.r - K.l : 0, dt, custom), ride.board);
  const fell = !!ride.falling;
  if (IS_IZ) {
    // light thrown back by the ground: snow in sun or shade, or the dark wet road
    const c = U.uSkyC.value,
      q = U.uSunC.value,
      e = U.uSun.value.y * U.uSunK.value,
      k = mix(0.42, 1, G.snow);
    SK.mesh.material.uniforms.uGc.value.set((c.x + q.x * e) * k, (c.y + q.y * e) * k, (c.z + q.z * e) * k);
  } else {
    const n = U.uNearSnow.value,
      k = mix(0.8, 0.98, G.snow);
    SK.mesh.material.uniforms.uGc.value.set((n.x * k) ** 2.2, (n.y * k) ** 2.2, (n.z * k) ** 2.2); // light thrown back by the ground
  }
  // the wheels leave tracks wherever there is snow under them
  {
    const th = S.path(G.s).th,
      sn = Math.sin(th),
      cs = Math.cos(th),
      [eL, eR] = W.edges(G.s);
    fx.roll(
      SK.wheels,
      SK.wheels.map((p) => {
        const x = p.x - ride.at.x,
          z = p.z - ride.at.z,
          s = G.s + sn * x - cs * z,
          d = G.d + cs * x + sn * z;
        return fell || G.mode === 'menu' ? 0 : d < eL || d > eR ? 1 : W.snowAt(s, d);
      }),
    );
  }
  SK.mesh.material.uniforms.uSnowy.value = M.snowy(G.s, smooth); // more and more snow settles on him
  ride.under(SK.shadow.matrix, SK.half());
  SK.shadow.matrixWorldNeedsUpdate = true;
  tumble(dt);
}

function frame(dt, rehearse = false) {
  const again = ride.back(G),
    sc = G.s - view.back,
    k = sceneAt(sc),
    S = W.scenes[k],
    w = weather(sc);
  ground.scenes.forEach((q, i) => {
    q.group.visible = i === k;
  });
  ground.scenes[k].update(sc, M.view[k]);
  plants[k].update(sc);
  S.props.userData.tick?.(G.s);
  U.uShear.value = S.m;
  if (S.warp) U.uWarp.value.set(S.warp.u0, S.warp.c, S.warp.w);
  else U.uWarp.value.set(0, 0, 1);
  const r0 = clamp(Math.floor((sc - 4 - S.s0) / S.step), 0, S.n - 2);
  S.shell.setDrawRange(r0 * S.shellRow, Math.min(S.n - 1 - r0, 68) * S.shellRow);
  for (const m of S.layers) m.visible = m.userData.k * U.uAtm.value.z > 0.055;
  game.setBack(view.back);
  ride.camera(cam, G, S, dt, pipe.width / pipe.height, custom);
  placeSkater(S, dt);
  U.uCam.value.copy(cam.position);
  U.uTime.value = G.t;
  U.uBias.value = Math.log2(pipe.scale) - 0.35;
  if (k !== lastScene || again) {
    pipe.cut();
    lastCam.copy(cam.position);
    lastScene = k;
  }
  if (IS_IZ) {
    const th = S.path(sc).th,
      v = w.wind * (0.8 + 0.6 * G.gust);
    const [wa, wl] = M.windDir;
    windV.set(v * (Math.cos(th) * wa + Math.sin(th) * wl), -0.25, v * (Math.sin(th) * wa - Math.cos(th) * wl)); // from behind and from the left, almost level
  } else windV.set(w.wind * (0.8 + 0.5 * G.gust), -0.9, 1.2);
  if (dt > 0) camV.copy(cam.position).sub(lastCam).divideScalar(dt);
  else camV.set(0, 0, 0);
  if (camV.length() > 40) camV.set(0, 0, 0);
  lastCam.copy(cam.position);
  fx.update(dt, cam, camV, windV, w.flakes);
  if (!IS_IZ || skyDrawn++ < 3) sky.update(gl); // the filmed sky never changes: its small panorama is drawn once
  if (IS_IZ) lowSun(dt, S, sc);
  pipe.render({
    cam,
    dt,
    shutter: SHUTTER,
    worldScene: world,
    skater: { scene: front, mesh: SK.mesh, parts: SK.parts, loose: !!ride.falling },
    overlay: fx.overlay,
    sunAt: IS_IZ ? sunScreen : null,
    rehearse,
  });
}

// ---------------------------------------------------------------- screens and keys
function resize(size = quality.now[0], detail = quality.now[1]) {
  // size: share of the screen's own pixels, detail: of the landscape within that
  const dpr = Math.min(COST.dpr, devicePixelRatio || 1);
  let w = Math.max(320, innerWidth) * dpr,
    h = Math.max(240, innerHeight) * dpr;
  const k = size * Math.min(1, Math.sqrt(COST.px / (w * h)), gl.capabilities.maxTextureSize / Math.max(w, h));
  w = Math.round(w * k);
  h = Math.round(h * k);
  if (w !== pipe.width || h !== pipe.height) {
    gl.setPixelRatio(1);
    gl.setSize(w, h, false);
    pipe.resize(w, h, detail);
    quality.pause();
  } else if (detail !== pipe.scale) pipe.setScale(detail);
}
let settling = 0;
function refit() {
  resize();
  const still = () => G.mode === 'pause' && !covered(); // nothing else draws then
  if (!still()) return;
  frame(0);
  clearTimeout(settling); // one picture alone is rough, it is gathered from several: as soon as the size stands still
  settling = setTimeout(() => {
    for (let i = 0; i < 12 && still(); i++) frame(0);
  }, 150);
}
let paused = null, // the mode to return to
  goTimer = 0,
  thumbs = null;
function begin() {
  Sound.start();
  if (fullscreen.can && store.get('tam') === '1') fullscreen.set(true); // chosen once, wanted again
  clearTimeout(goTimer);
  game.restart();
  ride.back(G);
  ride.motion.reset(G);
  Object.assign(ran, { n: 0, ms: 0, slow: 0, worst: 0 });
  fx.clear();
  white = 0;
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
  thumbs.release();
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
  Sound.start(); // a call or another app may have silenced it
  G.mode = paused;
  quality.pause();
  quality.measure(9);
  ui.show('hud');
}
// Norway's best time carries over from the first version of the game
const bestTime = () => parseFloat(store.get('best.' + M.id)) || (M.id === 'no' && parseFloat(store.get('best'))) || null;
const screenPx = () => Math.round(innerWidth * innerHeight * (devicePixelRatio || 1) ** 2);
function finish(r) {
  store.set('kalite.' + M.id, JSON.stringify({ ...quality.state, px: screenPx() }));
  const old = bestTime(),
    rec = r.ok && (!old || r.t < old);
  if (rec) store.set('best.' + M.id, r.t);
  if (r.ok) Sound.win();
  if (METER) ui.meter(smoothness());
  ui.end({ ...r, rec, best: rec ? r.t : old });
}

// frames of this ride: how many, how long they took together, how many took longer than 30 a second would allow, the longest
const ran = { n: 0, ms: 0, slow: 0, worst: 0 };
function smoothness() {
  const q = quality.info,
    hz = 1000 / q.refresh;
  return `${T('fps', num((1000 * ran.n) / Math.max(1, ran.ms)))} · >34 ms: ${ran.slow} · max ${Math.round(ran.worst)} ms · ${pipe.width}×${pipe.height} (${q.level}${q.half ? '½' : ''}) · ${[30, 60, 90, 120].find((x) => Math.abs(x - hz) < x * 0.12) || Math.round(hz)} Hz`;
}

const keys = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd' };
function listen() {
  thumbs = makeTouch(K);
  addEventListener('pointerdown', (e) => e.pointerType === 'touch' && touching(true), true);
  upright.addEventListener('change', () => (covered() ? pause() : refit()));
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || G.mode === 'load') return; // 'load' after the start: the card dropped the picture, only reloading helps
    const k = keys[e.code],
      enter = e.code === 'Enter' || e.code === 'Space';
    if (enter && e.target.closest?.('a, button')) return; // the focused button answers by itself
    if (k) {
      K[k] = 1;
      touching(false);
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
    Sound.sleep(document.hidden); // nothing is drawn in a hidden tab, so nothing would turn the wind down either (it kept blowing on the result screen)
  });
  ui.on('lang', () => gates.forEach((g) => g.userData.relabel()));
  ui.on('maps', () => (location.search = ''));
  ui.on('start', begin);
  ui.on('again', begin);
  ui.on('resume', resume);
  ui.on('pause', pause);
  ui.on('mute', () => ui.mute(Sound.toggle()));
  addEventListener('resize', refit);
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    G.mode = 'load';
    game.release();
    Sound.sleep(true);
    ui.show('load');
    ui.fail('lost');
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
  if (G.mode === 'pause' || G.mode === 'load' || covered() || quality.measuring(raw)) {
    last = now;
    return;
  }
  quality.update(raw, G.mode !== 'run');
  if (quality.skip()) return;
  if (G.mode === 'run' && raw < 1000) {
    ran.n++;
    ran.ms += raw;
    if (raw > 34.5) ran.slow++;
    ran.worst = Math.max(ran.worst, raw);
  }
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
    G.s = M.menu[0];
    G.d = M.menu[1];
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
      push: G.v < PUSH,
      snow: G.snow,
      deep: G.deep,
      gust: M.gustHud(G.s) ? G.gust : 0,
      scene: M.id + sceneAt(G.s),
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
  if (!CHOICE) return ui.choose(); // first the map
  let ok = false;
  try {
    await load();
    resize();
    G.mode = 'menu';
    G.s = M.menu[0];
    G.d = M.menu[1];
    Object.assign(view, { back: 4.75, d: G.d * 0.72 + 0.06, fov: 37 }); // where the camera would settle, as on the loading picture
    for (let i = 0; i < 12; i++) {
      // the picture is there, and sharp, before the loading screen fades
      G.t += 1 / 60;
      if (i < 3) white = 0.5; // what a fall needs is drawn once behind the loading screen: the first fall must not stutter
      if (i === 3) white = 0;
      frame(1 / 60, i < 3);
    }
    ui.best(bestTime());
    listen();
    ui.show('menu');
    ok = true;
  } catch (e) {
    console.error(e);
    ui.fail(/^\S+ \d{3}$|fetch|network|load failed/i.test(String(e?.message)) ? 'net' : ''); // a file that did not arrive is not the browser's fault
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
