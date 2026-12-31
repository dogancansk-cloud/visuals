import * as THREE from 'three';
import { bitmap, preload } from './assets.js';
import { T, num } from './dil.js';
import { clamp, mix, smooth, store } from './util.js';
import { M, LIT, IS_H3, IS_FV, KEY, CHOICE } from './maps.js';
import { loadFv, makeFv, smallSheets } from './fv.js';
import { farShore, sea, shoreField } from './coast.js';
import { START, FINISH, FALL, JOINS, PUSH, sceneAt, bestKey, makeGame } from './game.js';
import { loadWorld, farGeometry } from './world.js';
import { makeMaterials } from './matgen.js';
import { makeGround } from './ground.js';
import { makeSky } from './sky.js';
import { makePipeline } from './render.js';
import { makeQuality } from './quality.js';
import { makeEffects } from './effects.js';
import { makeSkater } from './skater.js';
import { makeRide } from './ride.js';
import { makeRival } from './rival.js';
import { makeRecorder, makePlayer, pack } from './ghost.js';
import { makeBoard } from './board.js';
import { makeLive } from './live.js';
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
  cam = new THREE.PerspectiveCamera(36, 1, 0.12, M.far || 9000),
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
  shade = null, // Iceland: the skater's outline as the sun sees it
  crew, // up to three others on the road: a ghost, or live players
  board, // the leaderboard
  live; // rooms

async function load() {
  const base = (await preload((p) => ui.progress(p * 0.9))) ? 0.9 : 0;
  let done = 0,
    all = 25, // steps of the loading bar
    far = 0;
  const tick = () => ui.progress((far = Math.max(far, base + ((1 - base) * ++done) / Math.max(all, done))));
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
    uLift: val(new THREE.Vector4()),
    uLiftZ: val(new THREE.Vector2(0, 1)),
    uLiftA: val(new THREE.Vector4()),
    uLiftB: val(new THREE.Vector4()),
    uLiftX: val(new THREE.Vector4()),
    uLiftW: val(new THREE.Vector4(0, 1, 0, 0)),
    uLiftH: val(0),
    uWarp: val(new V3()),
    uBias: val(-0.5),
    uIrr: val(null), // the sky's light by the way a surface faces, and its blurred mirror image (sky.js)
    uGls: val(null),
    uPlane: val(new THREE.Vector4(0, 1, 0, 0)), // the blowing snow (glsl.js, WISP)
    uFog: val(new THREE.Vector4(0, 0.12, 0.03, 10)),
    uWind: val(new THREE.Vector2(1, 0)),
    uPix: val(0.001),
    uDim: val(new V3(1, 1, 1)),
  };
  if (LIT) {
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
  W = IS_FV ? await loadFv() : await loadWorld();
  if (IS_H3) all = 16 + ['yol', 'yrn', 'yan', 'rnk'].reduce((n, k) => n + W.meta[k].n, 4);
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
  sky.mesh.visible = !IS_FV; // there the sky is in the pictures, and in the tunnels there is none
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
  const film = async (name, m) => pictures(name, m.n, tick, aniso),
    { meta } = W;
  let land = null;
  if (IS_H3) {
    // the Westfjords: the road and the land beside it, brightness and colour apart, and the road's own grain
    const [light, colour, fine, sideL, sideC] = [
      await film('yol', meta.yol),
      await film('yrn', meta.yrn),
      await film('ince', { n: 4 }),
      await film('yan', meta.yan),
      await film('rnk', meta.rnk),
    ];
    land = { light: sideL, colour: sideC };
    ground = makeGround(W, U, makeMaterials(gl), { light, colour, fine }, land);
  } else if (!IS_FV) ground = makeGround(W, U, makeMaterials(gl), await pictures('yol', meta.tiles, tick, aniso));
  tick();
  const rock = await tex('rock.jpg', true),
    photos = await Promise.all(M.photos.map((n) => tex(M.dir + n))),
    limit = M.photoLimit,
    shore = IS_H3 ? await tex(M.dir + 'uzak.webp') : null,
    cliff = IS_H3 ? await tex(M.dir + 'ucurum.webp') : null,
    leaves = (LIT && !IS_H3) || IS_FV ? null : await tex(M.dir + 'bitki.webp'),
    last = W.scenes.length - 1;
  if (IS_FV) {
    ground = makeFv(gl, W, U, { grain: await tex(M.dir + 'tane.avif', true), small: await smallSheets(gl, W.meta.near.length), signs: await tex(M.dir + 'nesne.avif'), aniso });
    await ground.ready(+new URLSearchParams(location.search).get('bas') || START); // bas: where a test picture begins
  } // the real road above Vassbygdevatnet: its land, road and tunnels are its own (fv.js)
  W.scenes.forEach((S, k) => {
    const g = ground.scenes[k].group;
    if (IS_FV) {
      plants[k] = { group: new THREE.Group(), update() {} };
      S.props = new THREE.Group();
    } else {
      const C = S.cam || { x: 0, y: 0, z: 0, yaw: 0, hy: 0, f: 1, roll: 0 },
        mesh = shore
          ? farShore(U, farGeometry(S), shore, cliff, W.meta.uzak, W.meta.ucurum)
          : new THREE.Mesh(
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
      plants[k] = leaves ? makePlants(W, S, U, leaves, land) : { group: new THREE.Group(), update() {} }; // nothing grows through the Icelandic snow
      S.props = buildProps(W, S, U);
      g.add(mesh, S.props, plants[k].group);
      if (shore) {
        // the wind over the water, in the world's directions: as against the road at its middle (maps.js)
        const p = S.path((START + FINISH) / 2),
          [wa, wl] = M.windDir;
        g.add(
          sea(
            U,
            shore,
            W.meta.uzak,
            W.meta.sea,
            S.meta.far.slice(3),
            shoreField(S, W.meta),
            new THREE.Vector2(Math.cos(p.th) * wa + Math.sin(p.th) * wl, Math.sin(p.th) * wa - Math.cos(p.th) * wl).normalize(),
          ),
        );
      }
    }
    for (const [at, key, on] of [
      [START + 9, 'start', k === 0],
      [FINISH, 'finish', k === last],
    ])
      if (on) {
        const gate = buildGate(W, S, U, at, key);
        gates.push(gate);
        g.add(gate);
      }
    g.visible = false;
    world.add(g);
  });
  SK = await makeSkater((n) => tex(n), U);
  ride.use(SK.falls, W.edges);
  front.add(SK.group);
  crew = [0, 1, 2].map(() => makeRival(SK, W));
  world.add(SK.shadow, ...crew.map((q) => q.shadow), fx.tracks);
  prepareSound();
  for (const t of [...photos, rock]) gl.initTexture(t);
}

const COLOUR = new Set(['yrn', 'rnk']);
async function pictures(name, n, tick, aniso) {
  // the filmed road, 82 m per layer (the Westfjords: 62 m, and the land beside it). Each picture goes straight to the graphics card: nothing of it stays behind in the page's memory
  const ext = M.roadFile || 'jpg',
    g = gl.getContext(),
    A = g.TEXTURE_2D_ARRAY,
    [inner, format] = ext === 'webp' && !COLOUR.has(name) ? [g.R8, g.RED] : [g.RGBA8, g.RGBA], // Iceland: a single channel (a quarter of the memory)
    id = g.createTexture(),
    bind = () => gl.state.bindTexture(A, id);
  for (let i = 0; i < n; i++) {
    const b = await bitmap(`${M.dir}${name}${String(i).padStart(2, '0')}.${ext}`);
    bind();
    if (!i) g.texStorage3D(A, Math.floor(Math.log2(Math.max(b.width, b.height))) + 1, inner, b.width, b.height, n);
    g.texSubImage3D(A, 0, 0, 0, i, b.width, b.height, 1, format, g.UNSIGNED_BYTE, b);
    b.close();
    tick();
  }
  g.generateMipmap(A);
  for (const [k, v] of [
    [g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR],
    [g.TEXTURE_MAG_FILTER, g.LINEAR],
    [g.TEXTURE_WRAP_S, name === 'ince' ? g.REPEAT : g.CLAMP_TO_EDGE],
    [g.TEXTURE_WRAP_T, name === 'ince' ? g.REPEAT : g.CLAMP_TO_EDGE],
  ])
    g.texParameteri(A, k, v);
  const sharp = g.getExtension('EXT_texture_filter_anisotropic');
  if (sharp) g.texParameterf(A, sharp.TEXTURE_MAX_ANISOTROPY_EXT, aniso);
  return new THREE.ExternalTexture(id);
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
  U.uAtm.value.set(m('fog'), squall * 1.45 + tail * 0.022, Math.min(1.15, (m('drift') + tail * 0.6) * (LIT ? 0.42 + 0.8 * G.gust : 1)), m('hide'));
  U.uCl.value.set(...A.cl.map((a, i) => mix(a, B.cl[i], t)));
  return { flakes: m('flakes') + tail * 1300, wind: m('wind') + tail * 7 };
}

// The snow the wind drives over the road: a plane through the road under the camera, the wind's direction on the ground, more snow in the gusts
function lowSnow(S, sc) {
  const p = S.path(sc),
    cs = Math.cos(p.th),
    sn = Math.sin(p.th),
    [k, thick, haze, speed] = M.snow;
  S.at(sc, view.d, 0, a2);
  S.at(sc + 8, view.d, 0, a3);
  a3.sub(a2).normalize();
  a4.set(cs, 0, sn).cross(a3).normalize(); // right x forward = up of the road's surface
  if (a4.y < 0) a4.negate();
  U.uPlane.value.set(a4.x, a4.y, a4.z, -a4.dot(a2));
  U.uWind.value.set(cs * M.windDir[0] + sn * M.windDir[1], sn * M.windDir[0] - cs * M.windDir[1]);
  U.uFog.value.set(k * U.uAtm.value.z * (0.4 + 0.75 * G.gust), thick * (0.85 + 0.5 * G.gust), haze, speed);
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
const notes = makeRecorder(); // this ride, written down
let noted = false, // his fall
  foeT = 0, // the other rider's clock
  gap = 0, // seconds behind him, or ahead (negative)
  foe = null, // the ride that goes along, and whose it is; next: from the next start on
  next = null;
function against(q, name) {
  next = { ride: q, name };
  if (!live?.racing && (G.mode === 'menu' || G.mode === 'count')) meet();
}
// alone, with the ghost he has chosen
function meet() {
  if (next) foe = next.ride && { name: next.name, player: makePlayer(next.ride, FALL) };
  next = null;
  crew.forEach((q, i) => q.be((!i && foe?.player) || null, foe?.name));
  along(foe ? [foe] : [], [0, 0, 0, 0]);
}
// who: [{ name, css }] the others; tint: his own jacket
function along(who, tint) {
  pipe.riders(who.length);
  ui.along(who);
  SK.mesh.material.uniforms.uTint.value.set(...tint);
}
let skyDrawn = 0,
  white = 0, // the gust that covers a fall's end
  caked = 0, // snow that sticks to him after a fall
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
    const at = SK.touching();
    fx.scrape(Math.floor(n) + (Math.random() < n % 1 ? 1 : 0), at, slide, hit ? 1.1 : 0, snow);
    if (at.length) caked = Math.min(1, caked + dt * 2.4 * snow * Math.min(1, 0.3 + v / 4) + (hit ? 0.22 * snow : 0));
    if (hit) {
      Sound.thud();
      G.shake = Math.max(G.shake, 0.3);
    }
  }
  if (!fell) caked = Math.max(0, caked - dt * (0.03 + 0.0026 * G.v)); // it crumbles off, faster in the wind
  SK.mesh.material.uniforms.uCaked.value = caked;
  was.copy(ride.at);
  white = fell ? smooth(0.85, 0.995, G.fall) : Math.max(0, white - dt / 0.8);
  fx.veil(fell ? white : white * white, !!fell);
}

// light thrown back at a rider by the ground
function groundLight(u, R) {
  if (LIT) {
    // snow in sun or shade, or the dark wet road
    const c = U.uSkyC.value,
      q = U.uSunC.value,
      e = U.uSun.value.y * U.uSunK.value,
      k = mix(0.42, 1, R.snow);
    u.uGc.value.set((c.x + q.x * e) * k, (c.y + q.y * e) * k, (c.z + q.z * e) * k);
  } else {
    const n = U.uNearSnow.value,
      k = mix(0.8, 0.98, R.snow);
    u.uGc.value.set((n.x * k) ** 2.2, (n.y * k) ** 2.2, (n.z * k) ** 2.2);
  }
}

function placeSkater(S, dt) {
  SK.update(ride.root, ride.place(G, S, G.mode === 'run' ? K.r - K.l : 0, dt, custom), ride.board);
  const fell = !!ride.falling;
  if (fell && !noted) notes.fell(G.runT - G.fall * FALL, ride.falling.no);
  noted = fell;
  groundLight(SK.mesh.material.uniforms, G);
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
  U.uLift.value.set(S.liftU.on, S.liftU.zf, 1 / S.liftU.sc, 0);
  U.uLiftZ.value.fromArray(S.liftU.zr);
  U.uLiftA.value.fromArray(S.liftU.a);
  U.uLiftB.value.fromArray(S.liftU.b);
  U.uLiftX.value.fromArray(S.liftU.x);
  U.uLiftW.value.fromArray(S.liftU.w);
  U.uLiftH.value = S.liftU.h;
  if (S.warp) U.uWarp.value.set(S.warp.u0, S.warp.c, S.warp.w);
  else U.uWarp.value.set(0, 0, 1);
  game.setBack(view.back);
  ride.camera(cam, G, S, dt, pipe.width / pipe.height, custom);
  placeSkater(S, dt);
  if (IS_FV) {
    // in the tunnels the eye opens up, and the riders stand in the lamps' light
    const q = ground.late(cam, G.s, G.v, dt, sc);
    pipe.expose(q.expo);
    U.uDim.value.copy(q.dim);
  }
  for (const q of crew) q.step(foeT, G, S, dt, groundLight);
  ui.tags(
    crew
      .map((q, i) => {
        // his name above his head, once he is some way ahead
        const on = q.player && q.alpha > 0.05 ? smooth(6, 13, q.ahead) * Math.min(1, q.alpha * 1.6) : 0,
          p = a4.set(q.head.x, q.head.y + 0.42, q.head.z).project(cam);
        return { i, on, x: p.x * 0.5 + 0.5, y: 0.5 - p.y * 0.5, far: q.ahead };
      })
      .sort((a, b) => a.far - b.far),
  );
  U.uCam.value.copy(cam.position);
  U.uTime.value = G.t;
  U.uBias.value = Math.log2(pipe.scale) - 0.35;
  if (k !== lastScene || again) {
    pipe.cut();
    lastCam.copy(cam.position);
    lastScene = k;
  }
  if (LIT) {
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
  if (!LIT || skyDrawn++ < 3) sky.update(gl); // the filmed sky never changes: its small panorama is drawn once
  if (LIT) lowSun(dt, S, sc);
  lowSnow(S, sc);
  pipe.render({
    cam,
    dt,
    shutter: M.shutter || SHUTTER,
    worldScene: world,
    skater: { scene: front, mesh: SK.mesh, parts: SK.parts, loose: !!ride.falling },
    others: crew.filter((q) => q.player),
    overlay: fx.overlay,
    sunAt: LIT ? sunScreen : null,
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
// o: a race against live players (live.js: his place at the start, his jacket, the others); none: alone
function begin(o) {
  if (!o && live.inRoom) return;
  Sound.start();
  if (fullscreen.can && store.get('tam') === '1') fullscreen.set(true); // chosen once, wanted again
  clearTimeout(goTimer);
  game.restart();
  ride.back(G);
  ride.motion.reset(G);
  if (o) {
    G.d = o.d;
    crew.forEach((q, i) => q.be(o.others[i]?.player || null, o.others[i]?.name, o.others[i]?.tint, true));
    along(o.others, o.tint);
  } else meet();
  foeT = gap = 0;
  notes.start(G);
  Object.assign(ran, { n: 0, ms: 0, slow: 0, worst: 0 });
  fx.clear();
  white = caked = 0;
  view.d = 0.4;
  paused = null;
  ui.show('hud');
  pipe.cut();
  quality.measure(9);
}
function pause() {
  if (G.mode !== 'run' && G.mode !== 'count') return;
  if (live.racing) {
    // the others ride on, and so does the clock
    thumbs.release();
    return live.show();
  }
  paused = G.mode;
  G.mode = 'pause';
  thumbs.release();
  ui.show('pause');
  Sound.quiet();
}
function sound() {
  ui.sound(Sound.toggle());
  ui.toast(T('s_' + Sound.level));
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
const bestTime = () => parseFloat(store.get(bestKey(KEY))) || (M.id === 'no' && parseFloat(store.get('best'))) || null;
const screenPx = () => Math.round(innerWidth * innerHeight * (devicePixelRatio || 1) ** 2);
function finish(r) {
  store.set('kalite.' + M.id, JSON.stringify({ ...quality.state, px: screenPx() }));
  const old = bestTime(),
    rec = r.ok && (!old || r.t < old);
  if (rec) store.set(bestKey(KEY), r.t);
  Sound.finish(r.ok);
  if (METER) ui.meter(smoothness());
  ui.end({ ...r, rec, best: rec ? r.t : old }, live.racing && live.show);
  if (live.racing) live.finish(r);
  else if (foe) gap = (r.ok ? r.t : G.runT) - (r.ok ? foe.player.total : foe.player.when(G.s));
  board.done(r, r.ok && KEEP ? notes.ride(r.t) : null);
}

// frames of this ride: how many, how long they took together, how many took longer than 30 a second would allow, the longest
const ran = { n: 0, ms: 0, slow: 0, worst: 0 };
function smoothness() {
  const q = quality.info,
    hz = 1000 / q.refresh;
  return `${T('fps', num((1000 * ran.n) / Math.max(1, ran.ms)))} · >34 ms: ${ran.slow} · max ${Math.round(ran.worst)} ms · ${pipe.width}×${pipe.height} (${q.level}${q.half ? '½' : ''}) · ${[30, 60, 90, 120].find((x) => Math.abs(x - hz) < x * 0.12) || Math.round(hz)} Hz`;
}

const WIND_ANG = Math.round((Math.atan2(...(M.windDir ?? [0.98723, 0.15932])) * 180) / Math.PI), // where the wind blows, in degrees right of straight ahead
  toMaps = () => location.assign(location.pathname); // the bare address is the map choice
const keys = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd' };
function listen() {
  thumbs = makeTouch(K);
  addEventListener('pointerdown', (e) => e.pointerType === 'touch' && touching(true), true);
  upright.addEventListener('change', () => (!covered() ? refit() : live.racing ? thumbs.release() : pause()));
  for (const e of ['pointerup', 'touchend', 'keydown']) addEventListener(e, Sound.wake, true); // a race somebody else has started: no click of his own, so no sound yet
  addEventListener('keydown', (e) => {
    if (board.busy) {
      if (e.code === 'Escape') board.close();
      return;
    }
    if (live.busy) {
      if (e.code === 'Escape' && !live.inRoom)
        live.close(); // out of a room only by the button
      else if ((e.code === 'Escape' || e.code === 'KeyP') && live.racing && (G.mode === 'run' || G.mode === 'count')) ui.show('hud');
      return;
    }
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
    else if (e.code === 'Escape' && (G.mode === 'end' || G.mode === 'menu')) toMaps();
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
    if (live.racing)
      thumbs.release(); // the others ride on
    else if (DBG !== 1) pause();
  };
  addEventListener('blur', away);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) away();
    Sound.sleep(document.hidden); // nothing is drawn in a hidden tab, so nothing would turn the wind down either (it kept blowing on the result screen)
  });
  ui.on('lang', () => {
    gates.forEach((g) => g.userData.relabel());
    board.paint();
    live.paint();
  });
  ui.on('maps', toMaps);
  ui.on('start', () => begin());
  ui.on('again', () => begin());
  ui.on('resume', resume);
  ui.on('pause', pause);
  ui.sound(Sound.level);
  ui.on('mute', () => ui.sound(Sound.toggle()));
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

// how far the ghost is from him in time; among live players the nearest one, and his own place
function apart() {
  if (!live.racing) return foe && { name: foe.name, by: gap };
  const near = crew
    .filter((q) => q.player && !q.player.gone(foeT))
    .map((q) => ({ name: q.name, by: foeT - q.player.when(G.s) }))
    .sort((a, b) => Math.abs(a.by) - Math.abs(b.by))[0];
  return near && G.mode === 'run' ? { ...near, rank: live.rank(G) } : null;
}
// back to the menu, out of a room
function home() {
  Object.assign(G, {
    mode: 'menu',
    count: 0,
    s: M.menu[0],
    d: M.menu[1],
    v: 0,
    fall: 0,
    psi: 0,
    phi: 0,
    slip: 0,
    tuck: 0,
    push: 0,
    brake: 0,
    steer: 0,
    stand: 1,
  });
  ride.back(G);
  ride.motion.reset(G);
  Object.assign(view, { back: 4.75, d: G.d * 0.72 + 0.06, yaw: 0, roll: 0, low: 0, fov: 37 });
  meet();
  foeT = 0;
  Sound.quiet();
  pipe.cut();
}

// ---------------------------------------------------------------- the loop
const DEMO = location.hash === '#demo',
  KEEP = !DEMO || /[?&]net=local\b/.test(location.search), // a ride that steers itself is nobody's time (on the make-believe board it may count, for tests)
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
    G.count = live.racing ? -live.time() : G.count - dt;
    const b = Math.ceil(G.count);
    if (b !== a) {
      if (b <= 0) G.mode = 'run';
      Sound.beep(b <= 0);
    }
    ui.count(G.mode === 'run' ? T('go') : b > 3 && live.racing ? T('l_set') : String(clamp(b, 1, 3)));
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
  if (G.mode === 'run' || G.mode === 'end') {
    const n = Math.ceil(dt * 90 - 1e-6); // steps of the same length whether the screen draws 60 or 120 pictures a second: the same ride takes the same time
    for (let i = 0; i < n; i++) {
      game.step(dt / n);
      if (G.mode === 'run') notes.note(G, G.runT);
    }
    foeT += dt;
    if (live.racing) {
      foeT = live.time();
      const late = foeT - G.runT; // a stutter, or a look at another tab: the common clock went on
      if (G.mode === 'run' && late > 0.12) {
        G.runT += late;
        G.time -= late;
      }
      live.step(G, ride.falling);
    } else if (foe && G.mode === 'run') gap = G.runT - foe.player.when(G.s);
  }
  quality.begin();
  frame(dt);
  quality.end();
  if (G.mode !== 'menu')
    ui.hud({
      time: G.runT,
      v: G.v * 3.6,
      s: (G.s - START) / (FINISH - START),
      joins: JOINS.map((j) => (j - START) / (FINISH - START)),
      push: G.v < PUSH,
      snow: G.snow,
      deep: G.deep,
      gust: G.mode === 'run' && M.gustHud(G.s) ? G.gust : 0,
      gustSoon: G.mode === 'run' && M.gustHud(G.s + G.v * 1.6) ? G.gustSoon : 0,
      windAng: WIND_ANG,
      scene: M.place ? M.place(G.s) : M.id + sceneAt(G.s),
      bend: G.mode === 'run' && !(G.fall > 0) ? G.bend : 0,
      bendV: G.bendV * 3.6,
      over: G.over,
      others: crew.filter((q) => q.player).map((q) => ({ s: (q.R.s - START) / (FINISH - START) })),
      gap: apart(),
    });
  Sound.update({
    on: G.mode === 'run' || G.mode === 'count' || G.mode === 'end',
    over: G.mode === 'end',
    v: G.v,
    snow: G.snow,
    deep: G.deep,
    wind: PAL[sceneAt(G.s)].wind / 12,
    inside: IS_FV ? 1 - W.fv.dayAt(G.s) : 0,
    gust: G.gust,
    brake: G.brake,
    fall: G.fall,
    push: G.push,
    ph: G.ph,
    tuck: G.tuck,
    steer: G.steer,
    slip: G.slip,
    s: G.s,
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
    board = makeBoard({ ui, against, begin });
    live = makeLive({ ui, askName: board.named, race: begin, back: home });
    listen();
    ui.show('menu');
    board.start();
    live.start();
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
      M,
      sceneAt,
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
      Sound,
      get ghost() {
        return crew[0];
      },
      crew,
      board,
      live,
      against,
      pack,
      foeAt: (t) => {
        foeT = t;
      },
      notes,
      fx,
      ground,
      ride,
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
