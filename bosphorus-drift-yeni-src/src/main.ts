// Bosphorus Drift — ana döngü, oyun durumu, kamera, menüler.
import logoUrl from '../assets/tex/ui_logo.webp';
import * as THREE from 'three';
import { Track, Textures, type Frame } from './track';
import { World, WorldData, SUN_DIR, DATA_BASE } from './world/world';
import { Props } from './props';
import { Ink } from './post';
import { Painted } from './post2';
import { NEW, loadLook, patchLighting } from './look';
import { Trails } from './trails';
import { Life } from './life';
import { Weather } from './weather';
import { Kart, DRIFT_LV } from './kart';
import { AI } from './ai';
import { Items, GALATA_ITEMS, type ItemLayout } from './items';
import { buildBazaarTrack, F_HALL } from './kc/kcpath';
import { Bazaar } from './kc/bazaar';
import { buildBosphorusTrack, F_WOOD, F_GAP, BG_MARKS } from './bg/bgpath';
import { buildSultanahmetTrack, F_CIST, F_TRENCH, F_SGAP, SA_MARKS } from './sa/sapath';
import { Sultanahmet, SA_SUN } from './sa/sultanahmet';
import { F_RAMP, F_BRIDGE, F_TUNNEL, F_SPIRAL } from './trackpath';
import { F_SEA } from './bg/bgpath';
import { F_GATE } from './kc/kcpath';
import { Crowd } from './crowd';
import { Street, TRAM, inTram } from './street';
import { connect, type Backend } from './net';
import { ev } from './stats';
import { Podium } from './podium';
import { Tod, Lamps, TOD_NAME, type TodMode } from './tod';
import { Room, pack, type Meta, type NetEvent, type PlayerInfo } from './online';
import { Bosphorus, BG_SUN } from './bg/bosphorus';
import { Particles } from './fx';
import { Input } from './input';
import { Audio } from './audio';
import { CHARS, buildKart, charU, PAINTS, HATS, TRAILS, type Look } from './characters';
import { shop, PLACE_BONUS } from './shop';
import { adsAvailable, rewarded, interstitial, buyNoAds, restoreNoAds, noAdsPrice } from './ads';
import { ICONS, ITEM_NAME, MiniMap, Msg, fmt, gt, ic, setT } from './hud';
import { makeIcons, Studio } from './icons';
import { cullCells, splitInstanced } from './cells';

const LAPS = 3;
const Q = new URLSearchParams(location.search);
const store0 = (() => { try { return localStorage.getItem('bd.pist'); } catch { return null; } })();
const PIST: 'galata' | 'kc' | 'bg' | 'sa' = Q.get('pist') === 'kc' ? 'kc' : Q.get('pist') === 'bg' ? 'bg' : Q.get('pist') === 'sa' ? 'sa' : 'galata'; // açılış her zaman Galata; pist ana ekrandan seçilir
void store0;
export const PISTS = { galata: 'Galata Kulesi', kc: 'Kapalıçarşı', bg: 'Boğaz', sa: 'Sultanahmet' } as const;
const mobile = matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const store = { get(k: string) { try { return localStorage.getItem('bd.' + k); } catch { return null; } }, set(k: string, v: string) { try { localStorage.setItem('bd.' + k, v); } catch { /* yok */ } } };

// ---------- görüntü ----------
const canvas = $<HTMLCanvasElement>('#view');
let renderer: THREE.WebGLRenderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: 'high-performance' }); }
catch { $('#ltxt').textContent = 'Bu cihazda 3B görüntü başlatılamadı.'; throw new Error('webgl'); }
// pil tasarrufu: çözünürlük 1.25x, parlama kapalı, yarış 30 kare/sn
const saver = () => store.get('saver') === '1';
let PR = Number(Q.get('pr')) || Math.min(devicePixelRatio, saver() ? 1.25 : 2); // ?pr= yalnızca test için (düşük çözünürlükte hızlı çizim)
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
patchLighting();
const ink: Ink | Painted = NEW ? new Painted(renderer, mobile ? 0 : 4) : new Ink(renderer, mobile ? 0 : 4);
ink.mat.uniforms.vivid.value = NEW ? 1 : PIST === 'bg' || PIST === 'sa' ? 0.7 : 1.05; // canlı renkler
ink.bloomStrength = PIST === 'kc' ? 0.7 : 0.5;
if (saver()) ink.bloom = false;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.3, 2000);
let hemi: THREE.HemisphereLight, sun: THREE.DirectionalLight;
if (PIST === 'galata') {
  // yeni tarz: sıcak altın güneş, gölgelerde mor-mavi gök ışığı
  scene.fog = NEW ? new THREE.Fog(0xb8dcff, 160, 1350) : new THREE.Fog(0xcdeaff, 260, 1500);
  hemi = new THREE.HemisphereLight(0xa9c2ff, 0xc98a5c, 1.75);
  sun = new THREE.DirectionalLight(0xffdca6, 3.9);
} else if (PIST === 'sa') {
  scene.fog = new THREE.Fog(0xcfe9ff, 300, 1600);
  hemi = new THREE.HemisphereLight(0xe8f3ff, 0xd9c8a4, 2.3);
  sun = new THREE.DirectionalLight(0xfff2d6, 2.8);
} else if (PIST === 'bg') {
  // Boğaz: parlak öğle, masmavi gök
  { // gök: tepede koyu mavi, ufka doğru açılır
    const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const c = cv.getContext('2d')!;
    const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#1f86ff'); g.addColorStop(0.45, '#5cc0ff'); g.addColorStop(0.62, '#c9efff'); g.addColorStop(1, '#c9efff');
    c.fillStyle = g; c.fillRect(0, 0, 4, 256);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; scene.background = t;
  }
  scene.fog = new THREE.Fog(0xc4e8ff, 320, 1750);
  hemi = new THREE.HemisphereLight(0xe6f4ff, 0xa8d49a, 2.3);
  sun = new THREE.DirectionalLight(0xfff4dc, 2.7);
} else {
  // çarşı içi: sıcak fener ışığı, tepe pencerelerinden gelen yumuşak ışık
  scene.background = new THREE.Color(0x5a4a44);
  scene.fog = new THREE.Fog(0x9a8478, 70, 320);
  hemi = new THREE.HemisphereLight(0xfff3e0, 0x8a7066, 2.5);
  sun = new THREE.DirectionalLight(0xfff0dc, 1.5);
}
scene.add(hemi);
sun.castShadow = true;
sun.shadow.mapSize.set(mobile ? 1536 : 2048, mobile ? 1536 : 2048);
Object.assign(sun.shadow.camera, { left: -55, right: 55, top: 55, bottom: -55, near: 1, far: 400 });
sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.06;
if (NEW) { sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -72, right: 72, top: 72, bottom: -72, near: 1, far: 460 }); sun.shadow.normalBias = 0.10; }
scene.add(sun, sun.target);
const SUN_FROM = PIST === 'galata' ? SUN_DIR : PIST === 'bg' ? BG_SUN : PIST === 'sa' ? SA_SUN : new THREE.Vector3(0.25, 1, 0.15).normalize();

const loadBar = $('#loading .lbar i'), loadPct = $('#lpct'), loadTxt = $('#ltxt');
let loadShown = 0;
const setLoad = (p: number, t?: string) => { loadShown = Math.max(loadShown, p); loadBar.style.width = loadShown * 100 + '%'; loadPct.textContent = `%${Math.round(loadShown * 100)}`; if (t) loadTxt.textContent = t; };
const frameWait = () => new Promise((r) => requestAnimationFrame(() => r(0)));
const tex = new Textures();
await loadLook((p) => setLoad(0.02 + p * 0.18, 'Boyalar karıştırılıyor…'));
await document.fonts?.load('40px "BD Display"', 'BOSPHORUS DRİFT ŞĞIİ').catch(() => { /* yazı tipi yoksa yedek */ });
interface Ground { hAt(x: number, z: number): number; update(t: number): void; skyMats: THREE.ShaderMaterial[] }
let track: Track, world: Ground, props: { update(dt: number, t: number): void; uPlayer: { value: THREE.Vector3 } };
let street: Street | null = null;
let itemLayout: ItemLayout = GALATA_ITEMS, lifeCfg = { cats: 30, vendors: [120, 446, 880, 1290], gulls: 24, ferries: true };
if (PIST === 'galata') {
  setLoad(0.02, 'Harita indiriliyor…');
  const data = await WorldData.load(DATA_BASE, (p) => setLoad(0.2 + p * 0.2));
  setLoad(0.42, 'Pist çiziliyor…'); await frameWait();
  track = new Track(data.H);
  track.build(scene, tex);
  setLoad(0.48, 'Arazi ve sokaklar…'); await frameWait();
  const w = new World(scene, data, track, mobile);
  await w.build((m, f) => setLoad(0.5 + f * 0.44, m));
  world = w;
  setLoad(0.95, 'Seyirciler yerleşiyor…'); await frameWait();
  props = new Props(scene, track, w, tex, mobile);
  street = new Street(scene, track, w, tex, mobile);
} else if (PIST === 'bg') {
  setLoad(0.1, 'Vapurlar iskeleye yanaşıyor…'); await frameWait();
  track = new Track(buildBosphorusTrack());
  const T = track.T;
  track.build(scene, tex, { hide: (i) => !!(T.flags[i] & (F_WOOD | F_GAP)), supports: false, under: 0xd9dfe8 });
  setLoad(0.4, 'Boğaz dolduruluyor…'); await frameWait();
  const bg = new Bosphorus(scene, track, tex, mobile);
  world = bg; props = bg;
  {
    // eşya düzeni işaret noktalarından hesaplanır; sıçrama boşluklarına bir şey konmaz
    const M = BG_MARKS, free = (q: number) => { for (let k = -10; k <= 10; k++) if (T.flags[track.wrap(Math.round(q) + k)] & (F_GAP | F_RAMP)) return false; return true; };
    const sim: [number, number, number][] = [];
    for (let q = 30, k = 0; q < track.L - 20; q += 74, k++) if (free(q) && free(q + 20)) sim.push([q, [0, 3, -3, 0, -2, 2][k % 6], 5]);
    itemLayout = {
      boxes: [50, (M.pier[0] + M.pier[1]) / 2 - 20, M.ferries[1][1] + 34, M.galata[1] + 60, M.ortakoy - 30, M.big[1] - 30, M.yali[0] + 70, M.yali[1] - 40].filter(free),
      simits: sim,
      pads: [M.pier[0] - 30, M.galata[0] + 6, M.dolma, M.big[0] + 30, M.big[1] + 50, M.yali[1] + 20].map((q) => ({ s0: q, s1: q + 7, d: 0, w: 6 })),
    };
    lifeCfg = { cats: 22, vendors: [34, M.ferries[1][1] + 46, M.galata[1] + 30, M.dolma + 20, M.yali[0] + 14], gulls: 34, ferries: false };
  }
  setLoad(0.9, 'Martılar havalanıyor…'); await frameWait();
} else if (PIST === 'sa') {
  setLoad(0.1, 'Meydan süpürülüyor…'); await frameWait();
  track = new Track(buildSultanahmetTrack());
  const T = track.T, M = SA_MARKS;
  const cobble = tex.make(256, 256, (c, w, h) => { c.fillStyle = '#a9a297'; c.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let k = 0; k < 16; k++) { c.fillStyle = ['#c2bbb0', '#b3aca1', '#bab3a8', '#c9c2b6', '#aea79c'][(r * 3 + k * 7 + (r * k) % 3) % 5]; c.fillRect(k * 16 + (r % 2) * 8 + 1, r * 16 + 1, 14, 14); } }, true);
  const marble = tex.make(64, 64, (c, w, h) => { c.fillStyle = '#f4efe4'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8473a'; c.fillRect(0, 0, w, h / 2); }, true);
  const parapet = tex.make(128, 64, (c, w, h) => { c.fillStyle = '#eadfc8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#cdbf9f'; c.lineWidth = 3; for (let k = 0; k < 4; k++) c.strokeRect(k * 32, 0, 32, h); c.fillStyle = '#d6c8aa'; c.fillRect(0, 0, w, 8); }, true);
  track.build(scene, tex, { road: cobble, curb: marble, wall: parapet, rail: parapet, under: 0x8a6a56, hide: (i) => !!(T.flags[i] & F_SGAP), supports: false });
  setLoad(0.4, 'Kubbeler yerleştiriliyor…'); await frameWait();
  const sa = new Sultanahmet(scene, track, tex, mobile);
  world = sa; props = sa;
  {
    const free = (q: number) => { for (let k = -10; k <= 10; k++) if (T.flags[track.wrap(Math.round(q) + k)] & (F_SGAP | F_RAMP)) return false; return true; };
    const sim: [number, number, number][] = [];
    for (let q = 24, k = 0; q < track.L - 30; q += 62, k++) if (free(q) && free(q + 20)) sim.push([q, [0, 3, -3, 0, -2, 2][k % 6], 5]);
    const mid = (r: [number, number], t = 0.5) => r[0] + (r[1] - r[0]) * t;
    itemLayout = {
      boxes: [mid(M.west, 0.6), mid(M.hippo, 0.72), mid(M.east, 0.75), mid(M.square), mid(M.climb, 0.7), mid(M.sogukcesme, 0.6), mid(M.cist, 0.45)].filter(free),
      simits: sim,
      pads: [mid(M.hippo, 0.12), mid(M.east, 0.12), mid(M.square, 0.2), mid(M.climb, 0.35), mid(M.cist, 0.1)].map((q) => ({ s0: q, s1: q + 7, d: 0, w: 5.5 })),
    };
    lifeCfg = { cats: 22, vendors: [mid(M.west, 0.3), mid(M.east, 0.5), mid(M.square, 0.3), mid(M.climb, 0.3)], gulls: 26, ferries: false };
  }
  setLoad(0.9, 'Güvercinler yemleniyor…'); await frameWait();
} else {
  setLoad(0.1, 'Çarşı kapıları açılıyor…'); await frameWait();
  track = new Track(buildBazaarTrack());
  const stone = tex.make(256, 256, (c, w, h) => { c.fillStyle = '#d6c8b4'; c.fillRect(0, 0, w, h); c.strokeStyle = '#b3a48e'; c.lineWidth = 4; for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) c.strokeRect(k * 64 + (r % 2) * 32, r * 64, 64, 64); c.fillStyle = 'rgba(255,240,210,0.18)'; for (let k = 0; k < 30; k++) c.fillRect((k * 71) % w, (k * 37) % h, 18, 6); c.fillStyle = '#e8d9bf'; c.fillRect(w * 0.035, 0, w * 0.02, h); c.fillRect(w * 0.945, 0, w * 0.02, h); }, true);
  const carpet = tex.make(64, 64, (c, w, h) => { c.fillStyle = '#9e2b25'; c.fillRect(0, 0, w, h); c.fillStyle = '#e6c15a'; c.fillRect(0, h / 2 - 4, w, 8); c.fillStyle = '#1f3f6e'; c.fillRect(w / 2 - 6, 0, 12, h); }, true);
  const counter = tex.make(256, 64, (c, w, h) => { c.fillStyle = '#7a4a32'; c.fillRect(0, 0, w, h); ['#c8302c', '#2a5fa8', '#e6a82c', '#2a8a6a', '#8a3a7a', '#e8e0d0'].forEach((col, k) => { c.fillStyle = col; c.fillRect(6 + k * 42, 12, 36, h - 18); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(6 + k * 42, 12 + (k % 3) * 9, 36, 4); }); c.fillStyle = '#e6c15a'; c.fillRect(0, 0, w, 7); }, true);
  track.build(scene, tex, { road: stone, curb: carpet, wall: counter, rail: counter, under: 0x6a4a3a });
  setLoad(0.45, 'Dükkânlar kuruluyor…'); await frameWait();
  const bz = new Bazaar(scene, track, tex, mobile);
  world = bz; props = bz;
  itemLayout = {
    boxes: [60, 250, 600, 830, 1010, 1240],
    simits: [[20, 0, 6], [120, 3, 6], [200, -2, 4], [300, 0, 5], [380, 0, 5], [445, 0, 4], [510, -3, 5], [545, 3, 5], [620, 2, 5], [690, -2, 5], [745, 3, 5], [860, 0, 6], [940, -3, 4], [1060, 2, 5], [1140, -2, 5], [1300, 0, 6]],
    pads: [{ s0: 150, s1: 157, d: 0, w: 5 }, { s0: 745, s1: 752, d: 0, w: 6 }, { s0: 1050, s1: 1057, d: 0, w: 5 }, { s0: 1260, s1: 1267, d: 2, w: 5 }],
  };
  lifeCfg = { cats: 20, vendors: [100, 350, 650, 940, 1180], gulls: 0, ferries: false };
  setLoad(0.9, 'Esnaf yerini alıyor…'); await frameWait();
}
// pist kenarındaki insanlar: seyirciler ve yürüyenler
const crowd = (() => {
  const F = track.T.flags;
  if (PIST === 'sa') return new Crowd(scene, track, { ok: (i) => !(F[i] & (F_CIST | F_TRENCH | F_SGAP | F_RAMP)) && !(i > SA_MARKS.sogukcesme[0] - 6 && i < SA_MARKS.sogukcesme[1] + 16), near: 2.4, far: 5.5, every: 2, walkers: 50 }, mobile);
  if (PIST === 'bg') return new Crowd(scene, track, { ok: (i) => !(F[i] & (F_SEA | F_BRIDGE | F_GAP)), near: 2.4, far: 6.0, every: 2, walkers: 44 }, mobile);
  if (PIST === 'kc') return new Crowd(scene, track, { ok: (i) => !(F[i] & (F_BRIDGE | F_GATE)), near: 2.0, far: 3.0, every: 2, walkers: 72, carriers: true }, mobile);
  return new Crowd(scene, track, { ok: (i) => !(F[i] & (F_BRIDGE | F_TUNNEL | F_SPIRAL)), near: 2.5, far: 4.1, every: 3, walkers: 34, yAt: (x, z) => world.hAt(x, z), okSide: (i, sd) => !(sd === TRAM.side && inTram(i, 10)) }, mobile);
})();
const fx = new Particles(scene, mobile ? 600 : 1000);
const trails = new Trails(scene);
const podium = new Podium(scene, fx);
const blinking = new Set<Kart>();
const audio = new Audio();
const input = new Input($('#ui'));
const msg = new Msg($('#msg'));
const mini = new MiniMap($<HTMLCanvasElement>('#mini'), track);

// ---------- durum ----------
type State = 'title' | 'select' | 'count' | 'race' | 'done';
let state: State = 'title', paused = false;
let charIdx = Math.max(0, Math.min(CHARS.length - 1, Number(Q.get('char') ?? store.get('char') ?? 0) || 0));
if (!shop.charOpen(charIdx) && !Q.has('char')) charIdx = 0;
const myLook = () => shop.look(CHARS[charIdx].id);
let diff = (store.get('diff') as 'kolay' | 'normal' | 'zor') || 'normal';
audio.muted = store.get('mute') === '1';
// ---- kupa: üç pist art arda, sıraya göre puan. Pist değişimi sayfayı yenilediği için durum oturumda saklanır.
interface Cup { order: string[]; i: number; pts: number[]; char: number; diff: string; done: number; last: number[]; rivals: number[] }
const CUP_PTS = [10, 8, 6, 5, 4, 3, 2, 1];
const cupStore = { get(): Cup | null { try { return JSON.parse(sessionStorage.getItem('bd.cup') || 'null'); } catch { return null; } }, set(c: Cup | null) { try { if (c) sessionStorage.setItem('bd.cup', JSON.stringify(c)); else sessionStorage.removeItem('bd.cup'); } catch { /* yok */ } } };
let cup: Cup | null = Q.has('cup') ? cupStore.get() : null;
if (cup && (cup.order[cup.i] !== PIST || !Array.isArray(cup.rivals) || cup.rivals.length !== 7)) cup = null;
if (cup) { charIdx = cup.char; diff = cup.diff as typeof diff; }
let mode: 'tek' | 'kupa' = 'tek';
// ---- rekorlar (pist başına en iyi yarış ve tur süresi)
const rec: { lap?: number; race?: number } = (() => { try { return JSON.parse(store.get('rec.' + PIST) || '{}'); } catch { return {}; } })();
let lapStartT = 0, myBestLap = 0, newRec = false, newLapRec = false, tutStep = store.get('tut') === '1' ? 9 : 0;
let karts: Kart[] = [], ais: AI[] = [], player!: Kart, playerAI: AI | null = null;
let raceT = 0, countT = 0, doneT = 0, lastBeep = 4, gasEdgeT = -9, prevGas = false, startBoostGiven = false;
const auto = Q.has('auto');

const items = new Items(scene, track, tex, fx, {
  onPickup(k, kind) { if (k === player) kind === 'simit' ? (audio.simit(), k.simit === 10 && msg.show('SİMİT DOLU!', 't2')) : audio.box(); },
  onUse(k, it) {
    if (it === 'marti') { if (near(k)) audio.gull(); return; }
    if (it === 'duduk') { if (near(k)) audio.horn(); return; }
    if (it === 'kedi') { audio.meow(); return; }
    if (k !== player) return;
    if (it === 'nazar') k.shieldT > 0 ? audio.shield() : audio.throwIt();
    if (it === 'turbo') audio.boost(3); if (it === 'cay') audio.splash(); if (it === 'simit') audio.throwIt();
  },
  onTarget(v, by) { if (v === player) { msg.show(by === 'marti' ? 'Martı geliyor!' : 'Dikkat, kediler!', 'bad'); if (by === 'marti') audio.gull(); } },
  onHit(v, by, owner) { hitNote(v, by, owner); if (onMeta && room && !v.remote) room.send({ k: 'hit', v: v.netId, by, o: owner?.netId || '' }); },
  onBlock(k) { if (k === player) { audio.block(); msg.show('Nazar korudu!', 't1'); } },
  onPad(k) { if (k === player) audio.boost(2); },
}, itemLayout);
const near = (k: Kart) => k === player || k.pos.distanceTo(player.pos) < 35;
const life = new Life(scene, track, world, items, fx, mobile, lifeCfg);
const weather = new Weather(scene, sun, hemi, world.skyMats, mobile);
weather.onStart = () => msg.show('Yağmur başladı!', 't1');
if (PIST === 'kc') weather.onStart = null;
weather.onThunder = () => audio.thunder();
// günün saati: her yarışta rastgele (çarşı kapalı mekân, hep aynı)
const tod = new Tod(scene, hemi, sun, SUN_FROM, ink, PIST === 'kc');
const lamps = (() => {
  const F = track.T.flags, every = Math.max(4, Math.round(17 / (track.L / track.T.n)));
  if (PIST === 'kc') return new Lamps(scene, track, null, mobile);
  if (PIST === 'sa') return new Lamps(scene, track, { every, off: 0.8, ok: (i) => !(F[i] & (F_CIST | F_TRENCH | F_SGAP | F_RAMP)) }, mobile);
  if (PIST === 'bg') return new Lamps(scene, track, { every, off: 0.7, ok: (i) => !(F[i] & (F_GAP | F_WOOD)), color: (i) => (F[i] & F_BRIDGE || F[i] & F_SEA ? [0xff5ad0, 0x6fb8ff, 0xb48cff][Math.floor(i / every) % 3] : 0xffd9a0) }, mobile);
  return new Lamps(scene, track, { every, off: 0.9, ok: (i) => !(F[i] & F_TUNNEL) }, mobile);
})();
let todNow: TodMode = 0;
function setTod(m: TodMode) { todNow = m; tod.set(m); lamps.set(tod.mode); weather.dim = tod.mode === 2 ? 0.28 : tod.mode === 1 ? 0.75 : 1; weather.rebase(); }
const pickTod = (r: number): TodMode => (Q.has('tod') ? (Number(Q.get('tod')) as TodMode) : r < 0.4 ? 0 : r < 0.72 ? 1 : 2);

/** oyuncu dışındaki karakterlerden rastgele 7 rakip */
function pickRivals(me: number) {
  const a = CHARS.map((_, i) => i).filter((i) => i !== me);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, 7);
}
function setupRace() {
  for (const k of karts) scene.remove(k.model.root);
  items.reset(); trails.reset();
  karts = []; ais = [];
  // rakipler: kalan karakterlerden rastgele 7'si (kilitli yeni karakterler de rakip olarak çıkabilir); kupada dört yarışta da aynı 7 rakip
  const order = cup ? cup.rivals : pickRivals(charIdx);
  const grid = [0, 1, 2, 3, 4, 5, 6, 7]; const pSlot = 5;
  const skills = diff === 'kolay' ? [0.2, 0.25, 0.3, 0.34, 0.38, 0.42, 0.45] : diff === 'zor' ? [0.8, 0.83, 0.86, 0.9, 0.93, 0.96, 1.0] : [0.5, 0.53, 0.56, 0.6, 0.64, 0.7, 0.75];
  let ai = 0;
  for (const slot of grid) {
    const isP = slot === pSlot, ci = isP ? charIdx : order[ai];
    const k = new Kart(track, ci, isP, kartEvents, isP ? myLook() : undefined);
    const row = Math.floor(slot / 2), side = slot % 2 ? 3.2 : -3.2;
    k.place0(track.L - 8 - row * 7.5, side);
    k.model.root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
    const st = CHARS[ci].stats; k.stat = { spd: (st[0] - 3) / 2, acc: (st[1] - 3) / 2, han: (st[2] - 3) / 2 };
    scene.add(k.model.root); karts.push(k);
    if (isP) player = k; else { const a = new AI(k, track, skills[ai]); a.catchUp = diff === 'kolay' ? 0.4 : diff === 'zor' ? 1.2 : 1; a.ease = diff === 'kolay' ? 1.5 : diff === 'zor' ? 0.45 : 1; ais.push(a); ai++; }
  }
  if (Q.has('at')) { player.place0(Number(Q.get('at')), 0); }
  playerAI = auto ? new AI(player, track, 1) : null;
  raceT = 0; doneT = 0; lastBeep = 4; gasEdgeT = -9; startBoostGiven = false; lapStartT = 0; myBestLap = 0; newRec = false; newLapRec = false;
  setTod(pickTod(Math.random()));
  weather.plan(); if (Q.has('rain')) weather.startAt = 0.1;
  if (PIST === 'kc') weather.clear(); // çarşının içinde yağmur yok
  for (const k of karts) k.sync(0, 0);
}

const kartEvents = {
  onBoost(k: Kart, level: number) {
    burst(k, k.trail ? k.trail[0] : level >= 3 ? C.l3 : level === 2 ? C.l2 : C.l1, 10 + level * 8, 7);
    if (k !== player) return;
    fovKick = 4 + level * 3; shake = Math.max(shake, 0.1 + level * 0.07); flashV = 0.1 + level * 0.07;
    audio.boost(level);
    msg.show(['', 'TURBO!', 'SÜPER TURBO!', 'ULTRA TURBO!'][level], 't' + level);
  },
  onDriftFail(k: Kart, late: boolean) { if (k === player) { audio.fail(); msg.show(late ? 'Geç kaldın!' : 'Erken!', 'bad'); } },
  onDriftStart(k: Kart) { if (k === player) audio.hop(); },
  onDriftLevel(k: Kart, lv: number) { burst(k, lv >= 3 ? C.l3 : lv === 2 ? C.l2 : C.l1, 16, 5); if (k === player) { audio.ready(lv); try { navigator.vibrate?.(14); } catch { /* yok */ } } },
  onLand(k: Kart, v: number) { if (k === player && v > 5) audio.land(); dust(k, v > 9 ? 14 : 6); },
  onWall(k: Kart) { if (k === player) { audio.wall(); shake = Math.max(shake, 0.22); } sparks(k.pos.x + Math.cos(k.yaw) * 0.9, k.pos.y + 0.5, k.pos.z + Math.sin(k.yaw) * 0.9, 9); },
  onHit() { /* items olayında */ },
};

// ---------- kamera ----------
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
let camFov = 70, camInit = false, camYaw = 0, shake = 0, fovKick = 0, flashV = 0, warpV = 0;
const selTmp = new THREE.Vector3(), selUp = new THREE.Vector3();
const camF: Frame = { i: 0, t: 0, s: 0, d: 0, h: 0, w: 12, tx: 1, tz: 0, flags: 0 };
/** seçim ve garaj ekranında kartın görüneceği boş alan (CSS pikseli); menü yeniden çizilince ve ekran boyutu değişince sıfırlanır */
let selFree: { cx: number; cy: number; w: number; h: number; wk: number } | null = null;
function measureSel() {
  const W = innerWidth, H = innerHeight, rc = (q: string) => menu.querySelector<HTMLElement>(q)?.getBoundingClientRect() || null;
  const cs = getComputedStyle(menu), sl = parseFloat(cs.paddingLeft) || 0, sr = parseFloat(cs.paddingRight) || 0, st = parseFloat(cs.paddingTop) || 0;
  const bot = rc('.selBottom'), pan = rc('.selInfo') || rc('.garPanel');
  const x0 = sl, x1 = W - sr, y0 = st, y1 = Math.max(y0 + 60, (bot ? bot.top : H) - 6);
  // panelin solunda, sağında, üstünde ya da altında kalan bölgelerden kartın en büyük sığdığı seçilir
  let best = { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, wk: x1 - x0 }, fit = -1;
  const tryR = (a: number, b: number, c: number, d: number) => { const w = b - a, h = d - c, k = Math.min(w / 6.3, h / 4.5); if (w > 40 && h > 40 && k > fit) { fit = k; best = { cx: (a + b) / 2, cy: (c + d) / 2, w, h, wk: w }; } };
  if (pan) { tryR(pan.right + 6, x1, y0, y1); tryR(x0, pan.left - 6, y0, y1); tryR(x0, x1, pan.bottom + 6, y1); tryR(x0, x1, y0, pan.top - 6); } else tryR(x0, x1, y0, y1);
  // oklar boş alanın iki yanında, kartla aynı hizada
  const aw = menu.querySelector<HTMLElement>('.selArrow')?.offsetWidth || 0;
  for (const [q, side] of [['.selArrow.l', 'left'], ['.selArrow.r', 'right']] as const) {
    const el = menu.querySelector<HTMLElement>(q); if (!el) continue;
    el.style.top = Math.round(best.cy - aw / 2 + best.h * 0.06) + 'px'; el.style.bottom = 'auto';
    el.style[side] = Math.round((side === 'left' ? best.cx - best.w / 2 : W - (best.cx + best.w / 2)) + 8) + 'px'; el.style[side === 'left' ? 'right' : 'left'] = 'auto';
  }
  if (aw) best = { ...best, wk: best.w - 2 * (aw + 12) };
  return (selFree = best);
}
function updateCamera(dt: number, time: number) {
  if (podium.on) {
    podium.update(dt, time, camera);
    // alttaki özet çubuğu kürsünün önünü kapatmasın: sahne çubuğun üstünde kalan alana ortalanır
    const pb = menu.querySelector<HTMLElement>('.podbar')?.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    if (pb && pb.top > H * 0.35) camera.setViewOffset(W, H, 0, (H - pb.top) * 0.5, W, H); else if (camera.view) camera.clearViewOffset();
    camInit = false; ink.mat.uniforms.speed.value = 0; ink.mat.uniforms.warp.value = 0; ink.mat.uniforms.flash.value = 0; return; }
  if (state === 'select') {
    // kart, arayüzün örtmediği boş alanın ortasına ve o alana sığacak uzaklığa yerleşir (dikey, yatay, garaj: hepsi aynı kural)
    const f = selFree || measureSel(), W = innerWidth, H = innerHeight, tanV = Math.tan((50 * Math.PI) / 360);
    const ppm = Math.max(8, Math.min(f.w / 5.5, f.wk / 4.3, f.h / 4.5)); // kaide 5,2 m (okların altına taşabilir), kart ~3,8 m (okların arasına sığar), yükseklik ~3,7 m
    const dist = Math.max(6.2, Math.min(34, H / (2 * tanV * ppm)));
    const tgt = selTmp.set(SR.x, SR.y + 1.75, SR.z);
    camera.position.copy(tgt).addScaledVector(srRight, dist * 0.985).add(selUp.set(0, dist * 0.17, 0));
    camera.lookAt(tgt); camera.fov = 50; camera.setViewOffset(W, H, W / 2 - f.cx, H / 2 - f.cy, W, H); camInit = false;
    if (srKart) { srKart.root.rotation.y = time * 0.6; srKart.root.position.y = 0.52 + Math.abs(Math.sin(time * 3)) * 0.04; srKart.wheels.forEach((w) => (w.rotation.z -= 0.05)); for (const a of srKart.anim) a(time, 14, Math.sin(time * 0.8) * 0.5); }
    ink.mat.uniforms.speed.value = 0; ink.mat.uniforms.warp.value = 0; ink.mat.uniforms.flash.value = 0; return;
  }
  if (camera.view) camera.clearViewOffset();
  if (state === 'title' && PIST === 'kc') {
    const s = (time * 9) % track.L, p = track.point(s, 0), q = track.point(s + 14, 0);
    camera.position.set(p.x, p.y + 3.4, p.z); camera.lookAt(q.x, q.y + 2.2, q.z); camera.fov = 62; camera.updateProjectionMatrix(); camInit = false; return;
  }
  if (state === 'title') {
    const tw = track.T.tower, a = time * 0.06 + 2.2;
    const far = camera.aspect < 1 ? 150 / Math.max(0.5, camera.aspect) : 150;
    camera.position.set(tw.x + Math.cos(a) * far, tw.y0 + 52 + (far - 150) * 0.25, tw.z + Math.sin(a) * far);
    camera.lookAt(tw.x, tw.y0 + 26, tw.z); camera.fov = 50; camera.updateProjectionMatrix(); camInit = false;
    // kule logonun arkasında kalmasın: geniş ekranda sağa, dik ekranda düğmelerin altına kayar
    if (menu.querySelector('.title')) { const W = innerWidth, H = innerHeight, a2 = W / H; a2 > 1.25 ? camera.setViewOffset(W, H, -W * 0.30, -H * 0.02, W, H) : camera.setViewOffset(W, H, 0, -H * 0.30, W, H); } return;
  }
  const k = player;
  // kamera yönü kartı biraz geriden izler: driftte kayış görünür
  const lag = k.drifting ? 3.2 : k.spinT > 0 ? 1.5 : 6.5;
  if (!camInit) camYaw = k.yaw;
  let dy = k.yaw - camYaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); camYaw += dy * Math.min(1, dt * lag);
  const fx0 = Math.cos(camYaw), fz0 = Math.sin(camYaw);
  const sp = Math.max(0, k.speed), back = 5.9 + Math.min(1.2, sp * 0.03), up = 2.95 + Math.min(0.5, sp * 0.012);
  const want = new THREE.Vector3(k.pos.x - fx0 * back, k.pos.y + up, k.pos.z - fz0 * back);
  const look = new THREE.Vector3(k.pos.x + fx0 * 7, k.pos.y + 1.0, k.pos.z + fz0 * 7);
  if (!camInit) { camPos.copy(want); camLook.copy(look); camInit = true; }
  const kp = 1 - Math.exp(-dt * 14), kl = 1 - Math.exp(-dt * 16);
  camPos.lerp(want, kp); camLook.lerp(look, kl);
  // kamera pist koridorunun dışına çıkmaz: savrulmada ya da keskin virajda duvarın, direklerin ve seyircilerin içinden geçip arkasını göstermesin
  track.frame(camPos.x, camPos.y, camPos.z, k.f.i, camF, 26);
  { const lim = camF.w / 2 - 0.3, over = Math.abs(camF.d) - lim; if (over > 0) { const sd = Math.sign(camF.d); camPos.x += camF.tz * sd * over; camPos.z -= camF.tx * sd * over; } }
  if (camPos.y < k.f.h + 1.3) camPos.y = k.f.h + 1.3;
  shake = Math.max(shake * Math.exp(-dt * 7), k.squash * 0.35, k.boostT > 0 ? 0.04 : 0);
  camera.position.copy(camPos).add(new THREE.Vector3((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake));
  camera.lookAt(camLook);
  camera.rotateZ(-k.driftVis * 0.035);
  fovKick *= Math.exp(-dt * 4); flashV *= Math.exp(-dt * 7);
  const tf = 70 + Math.min(9, Math.max(0, sp - 18) * 0.45) + (k.boostT > 0 ? 9 : 0) + fovKick;
  camFov += (tf - camFov) * Math.min(1, dt * 5);
  camera.fov = camera.aspect < 1 ? Math.min(100, (2 * Math.atan(Math.tan((camFov * Math.PI) / 360) / camera.aspect * 0.62) * 180) / Math.PI) : camFov; camera.updateProjectionMatrix();
  ink.mat.uniforms.speed.value = state === 'race' ? Math.min(1, Math.max(0, (sp - 30) / 9) + (k.boostT > 0 ? 0.6 : 0)) : 0;
  ink.mat.uniforms.time.value = time;
  warpV += ((state === 'race' && k.boostT > 0 ? 1 : 0) - warpV) * Math.min(1, dt * (k.boostT > 0 ? 9 : 3.5));
  ink.mat.uniforms.warp.value = warpV; ink.mat.uniforms.flash.value = flashV;
}

// ---------- efektler ----------
const C = { white: new THREE.Color(0xffffff), grey: new THREE.Color(0xd9d4d0), pink: new THREE.Color(0xff7aa8), l1: new THREE.Color(0x3aaeff), l2: new THREE.Color(0xff8a1a), l3: new THREE.Color(0xb060ff), flame: new THREE.Color(0xff8a2a), flame2: new THREE.Color(0xffcf3a), dust: new THREE.Color(0xeadfce), spray: new THREE.Color(0xdfe6f5) };
const tmp = new THREE.Vector3();
function local(k: Kart, lx: number, ly: number, lz: number) {
  const c = Math.cos(k.yaw), s = Math.sin(k.yaw);
  return tmp.set(k.pos.x + lx * c - lz * s, k.pos.y + ly, k.pos.z + lx * s + lz * c);
}
function kartFx(k: Kart) {
  const close = k.pos.distanceToSquared(camera.position) < 70 * 70; if (!close) return;
  if (k.drifting && k.grounded) {
    const ready = k.boosts > 0;
    const col = k.trail && k.boosts > 0 ? k.trail[Math.floor(Math.random() * k.trail.length)] : k.boosts >= 3 ? C.l3 : k.boosts === 2 ? C.l2 : k.boosts === 1 ? C.l1 : C.grey;
    for (const sd of [-1, 1]) {
      const p = local(k, -0.8, 0.15, sd * 0.85);
      if (ready || k.boosts > 0) fx.emit(p.x, p.y, p.z, (Math.random() - 0.5) * 4, Math.random() * 3 + 1, (Math.random() - 0.5) * 4, col, 1, 0.22, 0.35, 12);
      // lastik dumanı: hıza göre yoğunlaşır, arkaya ve dışa savrulur
      if (Math.random() < 0.35 + Math.min(0.5, k.speed / 60)) fx.emit(p.x, p.y + 0.15, p.z, -Math.cos(k.yaw) * 2 + (Math.random() - 0.5) * 1.5, 0.9 + Math.random() * 0.9, -Math.sin(k.yaw) * 2 + (Math.random() - 0.5) * 1.5, k.trail ? k.trail[(Math.random() * k.trail.length) | 0] : C.white, k.trail ? 0.5 : 0.34, 0.75 + Math.random() * 0.55, 0.55 + Math.random() * 0.3);
    }
  }
  if (k.boostT > 0) for (const e of k.model.exhaust) {
    const p = local(k, e.x, e.y, e.z), b = -12;
    fx.emit(p.x, p.y, p.z, Math.cos(k.yaw) * b * 0.3 + (Math.random() - 0.5), Math.random(), Math.sin(k.yaw) * b * 0.3 + (Math.random() - 0.5), k.trail ? k.trail[(Math.random() * k.trail.length) | 0] : Math.random() < 0.5 ? C.flame : C.flame2, 1, 0.55, 0.22);
  } else if (k.speed > 2 && k.speed < 20 && Math.random() < 0.1) {
    const e = k.model.exhaust[0], p = local(k, e.x, e.y, e.z);
    fx.emit(p.x, p.y, p.z, 0, 0.8, 0, C.white, 0.2, 0.3, 0.4);
  }
  if (weather.level > 0.4 && k.grounded && k.speed > 8) for (const sd of [-1, 1]) {
    const p = local(k, -0.9, 0.2, sd * 0.75);
    fx.emit(p.x, p.y, p.z, -Math.cos(k.yaw) * 3 + (Math.random() - 0.5) * 2, 1.5 + Math.random() * 2, -Math.sin(k.yaw) * 3 + (Math.random() - 0.5) * 2, C.spray, 0.3 * weather.level, 0.26, 0.4, 10);
  }
  if (k.spinT > 0 && Math.random() < 0.6) { const p = local(k, 0, 1.6, 0); fx.emit(p.x, p.y, p.z, (Math.random() - 0.5) * 3, 2, (Math.random() - 0.5) * 3, C.flame2, 1, 0.3, 0.5); }
}
/** halka şeklinde kıvılcım patlaması (drift kademesi, turbo) */
function burst(k: Kart, col: THREE.Color, n: number, sp: number) {
  if (k.pos.distanceToSquared(camera.position) > 60 * 60) return;
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + Math.random() * 0.3, v = sp * (0.6 + Math.random() * 0.6); fx.emit(k.pos.x - Math.cos(k.yaw) * 0.7, k.pos.y + 0.3, k.pos.z - Math.sin(k.yaw) * 0.7, Math.cos(a) * v, 1.5 + Math.random() * 3.5, Math.sin(a) * v, col, 1, 0.24, 0.4 + Math.random() * 0.25, 9); }
}
/** çarpışma kıvılcımı */
function sparks(x: number, y: number, z: number, n: number) {
  if (camera.position.distanceToSquared(tmp.set(x, y, z)) > 50 * 50) return;
  for (let i = 0; i < n; i++) fx.emit(x, y, z, (Math.random() - 0.5) * 9, 1 + Math.random() * 5, (Math.random() - 0.5) * 9, Math.random() < 0.5 ? C.flame : C.flame2, 1, 0.17, 0.3 + Math.random() * 0.2, 16);
}
function dust(k: Kart, n: number) { for (let i = 0; i < n; i++) fx.emit(k.pos.x + (Math.random() - 0.5) * 2, k.pos.y + 0.2, k.pos.z + (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 5, Math.random() * 2, (Math.random() - 0.5) * 5, C.dust, 0.8, 1.2, 0.7); }

// ---------- HUD ----------
const hud = { spd: $('#spd b'), pos: $('#pos b'), lap: $('#lap'), time: $('#time'), item: $('#item'), itembox: $('#itembox'), simit: $('#simit b'), simitBox: $('#simit'), drift: $('#drift'), fill: $('#drift .fill'), zone: $('#drift .zone'), pips: [...document.querySelectorAll<HTMLElement>('#drift .pips i')], wrong: $('#wrong'), count: $('#count') };
hud.zone.style.display = "none";
let rollIcon = 0, lastLap = 0, spdQ = -1;
function updateHud(dt: number) {
  const k = player;
  if (hud.pos.textContent !== String(k.place)) { const up = Number(hud.pos.textContent) > k.place; setT(hud.pos, String(k.place)); hud.pos.parentElement!.dataset.p = String(Math.min(4, k.place)); if (state === 'race') { const el = hud.pos.parentElement!; el.classList.remove('up', 'down'); void el.offsetWidth; el.classList.add(up ? 'up' : 'down'); } }
  const kmh = Math.max(0, Math.round(k.speed * 3.6 * 1.65)); hud.spd.textContent = String(kmh);
  const nq = Math.min(100, Math.round(kmh / 2.6)); if (nq !== spdQ) { spdQ = nq; hud.spd.parentElement!.style.setProperty('--v', String(nq / 100)); }
  hud.spd.parentElement!.classList.toggle('boost', k.boostT > 0);
  hud.lap.textContent = `TUR ${Math.min(LAPS, Math.max(1, k.lap))}/${LAPS}`;
  hud.time.textContent = fmt(k.finished ? k.finishTime : raceT);
  hud.simit.textContent = String(k.simit); hud.simitBox.classList.toggle('full', k.simit >= 10);
  hud.itembox.classList.toggle('juiced', k.simit >= 10);
  if (k.rollT > 0) { rollIcon += dt * 14; const keys = Object.keys(ICONS) as (keyof typeof ICONS)[]; hud.item.style.backgroundImage = `url(${ICONS[keys[Math.floor(rollIcon) % keys.length]]})`; hud.item.style.opacity = '0.7'; }
  else if (k.shieldT > 0) { hud.item.style.backgroundImage = `url(${ICONS.nazar})`; hud.item.style.opacity = String(k.shieldT < 3 ? 0.35 + Math.abs(Math.sin(raceT * 10)) * 0.5 : 0.75 + Math.sin(raceT * 6) * 0.2); hud.item.title = 'Nazarı fırlat'; }
  else if (k.item) { hud.item.style.backgroundImage = `url(${ICONS[k.item]})`; hud.item.style.opacity = '1'; hud.item.title = ITEM_NAME[k.item]; }
  else hud.item.style.backgroundImage = 'none';
  hud.drift.classList.toggle('hide', !k.drifting);
  if (k.drifting) {
    hud.fill.style.width = Math.min(100, (k.charge / DRIFT_LV[2]) * 100) + '%';
    hud.drift.classList.toggle('ready', k.boosts > 0);
    hud.fill.style.background = ['linear-gradient(#fff,#d8d2e8)', 'linear-gradient(#8fe4ff,#1d8cff)', 'linear-gradient(#ffd25a,#ff6a10)', 'linear-gradient(#e9a8ff,#8a2be8)'][k.boosts];
    hud.pips.forEach((p, i) => p.classList.toggle('on', i < k.boosts));
  }
  hud.wrong.classList.toggle('hide', !(k.wrongT > 1.2 && !k.finished));
  mini.draw(karts, player);
}

// ---------- oyun adımı ----------
function updatePlaces() {
  const sorted = [...karts].sort((a, b) => (a.finished && b.finished ? a.finishTime - b.finishTime : a.finished ? -1 : b.finished ? 1 : b.progress - a.progress));
  sorted.forEach((k, i) => (k.place = i + 1));
}
function step(dt: number) {
  const raceOn = state === 'race' || state === 'done';
  input.update(dt);
  // başlangıç turbosu: "BAŞLA"dan hemen önce gaza basmak
  const g = input.c.gas > 0;
  if (state === 'count' && g && !prevGas) gasEdgeT = countT;
  prevGas = g;
  const pc = playerAI ? (playerAI.update(dt, karts, player, true), playerAI.ctl) : input.c;
  player.step(dt, pc, raceOn);
  for (const a of ais) { a.update(dt, karts, player); a.k.step(dt, a.ctl, raceOn); }
  // kart-kart çarpışması
  for (let i = 0; i < karts.length; i++) for (let j = i + 1; j < karts.length; j++) {
    const a = karts[i], b = karts[j], dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d2 = dx * dx + dz * dz;
    if (d2 < 2.4 && d2 > 1e-4 && Math.abs(a.pos.y - b.pos.y) < 1.6) {
      if (a.remote && b.remote || a.gone || b.gone) continue;
      // uzaktaki kartlar itilmez: yalnızca bu cihazın sürdüğü kart yer değiştirir
      const d = Math.sqrt(d2), o = (1.55 - d) / (a.remote || b.remote ? 1 : 2), nx = dx / d, nz = dz / d;
      if (!a.remote) { a.pos.x -= nx * o; a.pos.z -= nz * o; } if (!b.remote) { b.pos.x += nx * o; b.pos.z += nz * o; }
      const rv = (b.vel.x - a.vel.x) * nx + (b.vel.z - a.vel.z) * nz;
      if (rv < -5) { sparks((a.pos.x + b.pos.x) / 2, a.pos.y + 0.6, (a.pos.z + b.pos.z) / 2, 7); if (a === player || b === player) shake = Math.max(shake, 0.2); }
      if (rv < 0) { if (!a.remote) { a.vel.x += nx * rv * 0.6; a.vel.z += nz * rv * 0.6; } if (!b.remote) { b.vel.x -= nx * rv * 0.6; b.vel.z -= nz * rv * 0.6; } }
    }
  }
  if (!raceOn) return;
  items.update(dt, karts, raceT);
  for (const k of karts) if (!k.remote && k.wantItem && (k.item || k.shieldT > 0) && k.rollT <= 0 && k.spinT <= 0) {
    if (onMeta && room) room.send({ k: 'use', id: k.netId, it: k.shieldT > 0 ? 'throw' : k.item!, j: k.juiced ? 1 : 0 });
    items.use(k, karts);
  }
  updatePlaces();
  // tur ve bitiş
  for (const k of karts) {
    if (!k.finished && !k.remote && k.lap > LAPS) {
      k.finished = true; k.finishTime = raceT;
      if (k === player) onPlayerFinish();
    }
  }
  if (player.lap !== lastLap && state === 'race') {
    if (lastLap >= 1 && player.lap > lastLap) lapDone();
    if (player.lap === LAPS) { msg.show('SON TUR!', 'big'); audio.lap(); }
    else if (player.lap > 1 && player.lap < LAPS) { msg.show(`${player.lap}. TUR`, 'big'); audio.lap(); }
    lastLap = player.lap;
  }
  tutorial();
  if (!playerAI && (player.stuckT > 3 || player.wrongT > 5)) { player.respawn(); player.stuckT = 0; player.wrongT = 0; }
}

/** oyuncu bir turu bitirdi: süreyi göster, en iyi turu kaydet */
function lapDone() {
  const t = raceT - lapStartT; lapStartT = raceT;
  if (t < 5) return;
  if (!myBestLap || t < myBestLap) myBestLap = t;
  const best = !auto && !Q.has('at') && (!rec.lap || t < rec.lap);
  if (best) { const had = !!rec.lap; rec.lap = t; store.set('rec.' + PIST, JSON.stringify(rec)); newLapRec = had; }
  hint(`Tur süresi ${fmt(t)}${best && newLapRec ? ' · en iyi turun!' : ''}`, 3);
}
let hintEl: HTMLElement | null = null, hintT = 0;
function hint(text: string, secs: number) {
  if (!hintEl) { hintEl = document.createElement('div'); hintEl.id = 'hint'; $('#hud').appendChild(hintEl); }
  hintEl.textContent = text; hintEl.classList.add('on'); hintT = secs;
}
/** ilk yarışta üç kısa ipucu */
function tutorial() {
  if (tutStep > 2 || auto || onMeta || state !== 'race') return;
  const touch = mobile || input.touch, at = [0.4, 8, 17][tutStep];
  if (raceT < at) return;
  hint([touch ? `${flipped() ? 'Sağda' : 'Solda'} parmağını kaydırarak dön, GAZ’a basılı tut` : 'Ok tuşları ya da WASD ile sür', touch ? 'Virajda DRİFT’e basılı tut. Bırakınca turbo gelir' : 'Virajda Boşluk’a basılı tut. Bırakınca turbo gelir', touch ? '? kutularından eşya al, EŞYA ile kullan' : '? kutularından eşya al, E ile kullan'][tutStep], 5.5);
  if (++tutStep > 2) store.set('tut', '1');
}
function onPlayerFinish() {
  state = 'done'; doneT = 0;
  if (lastLap >= 1) { const t = raceT - lapStartT; if (t > 5 && (!myBestLap || t < myBestLap)) myBestLap = t; if (t > 5 && !auto && !Q.has('at') && (!rec.lap || t < rec.lap)) rec.lap = t; }
  if (!auto && !Q.has('at') && !onMeta) { newRec = !!rec.race && raceT < rec.race; if (!rec.race || raceT < rec.race) rec.race = raceT; }
  store.set('rec.' + PIST, JSON.stringify(rec)); msg.show('BİTTİ!', 'big');
  if (onMeta && room) room.setMe({ fin: onMeta.race });
  // simit ödülü: yarışta elde tutulan simitler + sıra bonusu (otomatik sürüşte verilmez)
  earned = auto && !Q.has('ads') ? 0 : player.simit + (PLACE_BONUS[player.place - 1] || 5); doubled = false; shop.add(earned);
  if (shop.raceDone() % 6 === 0) adDue = true;
  ev(onMeta ? 'online_finish' : 'finish', { pist: PIST, place: player.place }); if (player.place === 1) ev(onMeta ? 'online_win' : 'win');
  playerAI = new AI(player, track, 0.7);
  const win = player.place === 1;
  audio.finish(win);
  msg.show(win ? 'BİRİNCİSİN!' : `${player.place}. oldun!`, 'big');
  life.fireworks(track.point(0, 0));
  $('#touch').classList.add('hide'); input.reset();
}

// ---------- tam ekran ----------
type FsEl = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
type FsDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };
const fsEl = document.documentElement as FsEl, fsDoc = document as FsDoc;
const fsCan = !!(fsEl.requestFullscreen || fsEl.webkitRequestFullscreen);
/** ana ekrandan uygulama gibi açılmış mı (adres çubuğu yok) */
/** App Store uygulamasının içinde mi (Capacitor) */
const isApp = location.protocol === 'capacitor:' || 'Capacitor' in window;
const standalone = isApp || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
const fsOn = () => !!(document.fullscreenElement || fsDoc.webkitFullscreenElement);
async function setFull(on: boolean) {
  try {
    if (on && !fsOn()) {
      await (fsEl.requestFullscreen ? fsEl.requestFullscreen({ navigationUI: 'hide' }) : fsEl.webkitRequestFullscreen?.());
    } else if (!on && fsOn()) await (document.exitFullscreen ? document.exitFullscreen() : fsDoc.webkitExitFullscreen?.());
  } catch { /* izin verilmedi */ }
}
const fsBtnHtml = (id: string) => standalone ? '' : `<button class="btn ghost" id="${id}">${fsOn() ? 'Tam ekrandan çık' : '⛶ Tam ekran'}</button>`;
function bindFs(id: string, back: () => void) {
  const b = document.getElementById(id); if (!b) return;
  b.onclick = async () => {
    audio.start(); audio.click();
    if (!fsCan) { showInstall(back); return; }
    const on = !fsOn(); store.set('fs', on ? '1' : '0'); await setFull(on); back();
  };
}
/** iPhone: Safari sitelere tam ekran izni vermez; ana ekrana ekleyince adres çubuğu olmadan açılır */
function showInstall(back: () => void) {
  menu.innerHTML = `<div class="panel"><h2>${gt('Tam ekran oyna')}</h2><div class="help"><p>iPhone’da Safari, sitelerin tam ekran olmasına izin vermiyor. Oyunu ana ekrana eklersen uygulama gibi, adres çubuğu olmadan açılır:</p>
    <ol><li>Safari’de alttaki <b>Paylaş</b> düğmesine dokun (kare ve yukarı ok).</li><li>Listeden <b>Ana Ekrana Ekle</b>’yi seç.</li><li>Ana ekrandaki <b>Bosphorus Drift</b> simgesinden aç.</li></ol>
    <p>Telefonu yan çevirirsen ekran daha da genişler.</p></div><div class="row"><button class="btn" id="iOk">Tamam</button></div></div>`;
  $('#iOk').onclick = () => { audio.click(); back(); };
}
for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(ev, () => { resize(); if (state === 'title') { view === 'lobby' ? showLobby() : view === 'online' ? showOnline() : showTitle(); } else if (paused) showPause(); });

// ---------- menüler ----------
const menu = $('#menu');
let portraits: string[] = [];
function makePortraits() {
  const st = new Studio(renderer);
  for (const d of CHARS) { const m = buildKart(d); m.root.rotation.y = -0.62; const box = PORTRAIT[d.id] || [1.62, 5.2]; portraits.push(st.shot(m.root, [box[1] * 0.93, box[0] + 0.55, box[1] * 0.40], [-0.12, box[0], 0.12], 20, 6)); }
  st.dispose();
}
/** karakter resminde bakış yüksekliği ve uzaklık (şapkası uzun olanlar için) */
const PORTRAIT: Record<string, [number, number]> = {};
let hatIcons: Record<string, string> = {};

/** Reklamsız satın alma paneli */
async function showNoAds() {
  const price = await noAdsPrice();
  menu.innerHTML = `<div class="panel"><h2>${gt('Reklamsız')}</h2>
    <p>Tek seferlik <b>${price}</b>. Ara reklamlar kalkar; simit ikiye katlama ve günlük hediye reklam izlemeden gelir.</p>
    <div class="row col"><button class="btn" id="naBuy">Satın al · ${price}</button><button class="btn alt" id="naRes">Satın almayı geri yükle</button><button class="btn ghost" id="naBack">Geri</button></div><div class="note" id="naNote"></div></div>`;
  const note = $('#naNote');
  $('#naBuy').onclick = async () => { note.textContent = 'Bekleniyor…'; if (await buyNoAds()) { ev('iap_noads'); showTitle(); } else note.textContent = 'Satın alma tamamlanmadı.'; };
  $('#naRes').onclick = async () => { note.textContent = 'Kontrol ediliyor…'; if (await restoreNoAds()) showTitle(); else note.textContent = 'Bu Apple hesabında satın alma bulunamadı.'; };
  $('#naBack').onclick = () => { audio.click(); showTitle(); };
}
function showTitle() {
  if (cup) endCup();
  state = 'title'; view = 'title'; paused = false; setHud(false); podium.hide(); setTod(0); weather.clear(); audio.rain(0); audio.music(true);
  menu.innerHTML = `<div class="title"><div class="logo"><img src="${logoUrl}" alt="Bosphorus Drift"><small>${PISTS[PIST].toLocaleUpperCase("tr")}</small></div>
    <div class="seg pist tpist">${(Object.keys(PISTS) as (keyof typeof PISTS)[]).map((k) => `<button data-p="${k}" class="${k === PIST ? 'sel' : ''}">${PISTS[k]}</button>`).join('')}</div>
    <div class="row"><button class="btn" id="bPlay">Yarış</button><button class="btn on" id="bOn">Online</button><button class="btn alt" id="bHow">Nasıl oynanır</button></div>
    ${adsAvailable && shop.giftReady() ? `<div class="row"><button class="btn gift" id="bGift">${ic('gift')}Günlük hediye: 100 simit${shop.noAds ? '' : ' (reklam)'}</button></div>` : ''}
    </div><div class="wallet t">${ic('simit')}<b>${shop.simit}</b></div><div class="corner l"><button class="btn ghost" id="bMute">${audio.muted ? 'Ses: kapalı' : 'Ses: açık'}</button></div><div class="corner r">${adsAvailable && !shop.noAds ? '<button class="btn ghost" id="bNoAds">Reklamsız</button>' : ''}${fsBtnHtml('bFs')}</div>`;
  bindFs('bFs', showTitle);
  const gf = document.getElementById('bGift'); if (gf) gf.onclick = async () => { gf.setAttribute('disabled', ''); audio.start(); if (await rewarded('gift')) { shop.takeGift(100); ev('ad_gift'); audio.boost(2); } showTitle(); };
  const na = document.getElementById('bNoAds'); if (na) na.onclick = () => { audio.start(); audio.click(); void showNoAds(); };
  $('#bPlay').onclick = () => { audio.start(); audio.click(); if (mobile && fsCan && store.get('fs') === '1') void setFull(true); showSelect(); };
  $('#bHow').onclick = () => { audio.start(); audio.click(); showHelp(showTitle); };
  $('#bOn').onclick = () => { audio.start(); audio.click(); if (mobile && fsCan && store.get('fs') === '1') void setFull(true); showOnline(); };
  $('#bMute').onclick = () => { toggleMute(); showTitle(); };
  menu.querySelectorAll<HTMLElement>('.tpist button[data-p]').forEach((b) => (b.onclick = () => {
    const p = b.dataset.p!; if (p === PIST) return; audio.click();
    const u = new URL(location.href); u.search = ''; if (p !== 'galata') u.searchParams.set('pist', p); location.href = u.toString();
  }));
}

// ---------- online: oda, lobi, eşleşme ----------
let net: Backend | null = null, room: Room | null = null, onMeta: Meta | null = null;
let view: 'title' | 'online' | 'lobby' = 'title', lobbyT = 0, sendAcc = 0, lobbyBusy = false;
const botSkill = new Map<string, number>();
const nm = (k: Kart) => k.label || k.def.name;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const myName = () => (store.get('name') || '').trim();
/** sunucu 12 sn içinde yanıt vermezse vazgeç */
const within = <T,>(p: Promise<T>, ms = 12000) => Promise.race([p, new Promise<T>((_, rej) => setTimeout(() => rej(new Error('zaman aşımı')), ms))]);
async function ensureNet() { if (!net) net = await connect(Q.get('net') === 'local' ? 'local' : 'firebase'); return net; }
function showOnline(note = '') {
  state = 'title'; view = 'online'; audio.music(true);
  menu.innerHTML = `<div class="panel online"><h2>${gt('Online yarış')}</h2>
    <label class="fld">Takma adın<input id="oName" maxlength="12" autocomplete="off" value="${esc(myName())}" placeholder="Adını yaz"></label>
    <div class="row"><button class="btn" id="oQuick">Rastgele eşleş</button><button class="btn alt" id="oNew">Oda kur</button></div>
    <div class="row join"><input id="oCode" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="KOD" value="${esc((Q.get('oda') || '').toLocaleUpperCase('en').slice(0, 4))}"><button class="btn ghost" id="oJoin">Kodla katıl</button></div>
    <div class="note" id="oMsg">${note}</div>
    <div class="row"><button class="btn ghost" id="oBack">Geri</button></div></div>`;
  const say = (t: string) => { const m = document.getElementById('oMsg'); if (m) m.textContent = t; };
  const me = (): PlayerInfo | null => {
    const n = ($<HTMLInputElement>('#oName').value || '').trim().slice(0, 12);
    if (n.length < 2) { say('Önce en az 2 harfli bir takma ad yaz.'); return null; }
    store.set('name', n); return { name: n, char: charIdx, t: 0, look: myLook() };
  };
  const go = async (how: 'quick' | 'new' | 'join') => {
    audio.start(); audio.click(); const p = me(); if (!p) return;
    const code = ($<HTMLInputElement>('#oCode').value || '').trim();
    if (how === 'join' && code.length !== 4) { say('Oda kodu 4 harf.'); return; }
    say('Bağlanıyor…');
    try {
      const n = await within(ensureNet());
      const r = await within(how === 'quick' ? Room.quick(n, p, PIST) : how === 'new' ? Room.create(n, p, PIST, false) : Room.join(n, code, p));
      if (r === 'none') { say('Bu kodla bir oda yok.'); return; }
      if (r === 'full') { say('Oda dolu (8 kişi).'); return; }
      ev(how === 'quick' ? 'room_quick' : how === 'new' ? 'room_create' : 'room_join');
      enterRoom(r);
    } catch (e) { console.warn(e); ev('online_fail'); say('Bağlanılamadı. İnternetini kontrol edip tekrar dene.'); }
  };
  $('#oQuick').onclick = () => void go('quick'); $('#oNew').onclick = () => void go('new'); $('#oJoin').onclick = () => void go('join');
  $('#oBack').onclick = () => { audio.click(); showTitle(); };
}
function enterRoom(r: Room) {
  room = r;
  r.onChange = () => {
    const m = r.meta; if (!m) return;
    // pist bu sayfadakinden farklıysa o pisti yükleyip odaya geri dön
    if (m.pist !== PIST && PISTS[m.pist as keyof typeof PISTS] && !onMeta) { const u = new URL(location.href); u.search = ''; if (m.pist !== 'galata') u.searchParams.set('pist', m.pist); u.searchParams.set('oda', r.code); if (Q.get('net')) u.searchParams.set('net', Q.get('net')!); location.href = u.toString(); return; }
    if (view === 'lobby') showLobby();
  };
  r.onStart = (m) => startOnlineRace(m);
  r.onEvent = (e) => onNetEvent(e);
  r.onGone = () => { leaveRoom('Oda kapandı.'); };
  showLobby();
}
function leaveRoom(note = '') {
  room?.leave(); room = null; onMeta = null; botSkill.clear(); podium.hide();
  for (const k of karts) k.model.root.visible = false;
  setHud(false);
  if (note) showOnline(note); else showTitle();
}
function showLobby() {
  const r = room; if (!r || !r.meta) return;
  audio.music(true);
  state = 'title'; view = 'lobby'; paused = false; setHud(false); podium.hide(); if (todNow) setTod(0);
  if (!portraits.length) makePortraits();
  if (onMeta) { const race = onMeta.race; onMeta = null; for (const k of karts) k.model.root.visible = false; r.setMe({ fin: race }); }
  const m = r.meta, ids = Object.keys(r.players).sort((a, b) => r.players[a].t - r.players[b].t), host = r.isHost;
  const left = m.autoAt ? Math.max(0, Math.ceil((m.autoAt - r.net.now()) / 1000)) : 0, busy = r.racing();
  const status = m.state === 'race' ? 'Yarış sürüyor. Bitince yeni yarış başlar.'
    : busy.length ? `${busy.map((id) => esc(r.players[id].name)).join(', ')} hâlâ yarışıyor. Bitirince (en çok ${Math.max(1, Math.ceil(((m.holdTo || 0) - r.net.now()) / 1000))} sn) yeni yarış başlayabilir.`
    : m.pub ? (ids.length < 2 ? 'Rakip bekleniyor… Biri gelince yarış başlar.' : `Yarış ${left} sn sonra başlıyor`)
    : host ? (ids.length < 2 ? 'Kodu arkadaşlarına gönder. Hazır olunca başlat.' : 'Herkes hazırsa başlat.') : 'Oda sahibinin başlatması bekleniyor…';
  menu.innerHTML = `<div class="panel lobby"><h2>${m.pub ? gt('Rastgele eşleşme') : `${gt('Oda kodu')} <span class="code">${r.code}</span>`}</h2>
    <div class="lcols"><div class="lcol">${m.pub ? '' : '<div class="row"><button class="btn ghost" id="lShare">Kodu paylaş</button></div>'}
    <div class="plist">${ids.map((id) => { const p = r.players[id]; return `<div class="pl${id === r.uid ? ' me' : ''}"><img src="${portraits[p.char] || ''}" alt=""><b>${esc(p.name)}</b>${id === m.host ? '<i>oda sahibi</i>' : ''}</div>`; }).join('')}<div class="pl empty">${ids.length}/8 oyuncu</div></div></div>
    <div class="lcol"><div class="lbl">Karakterin</div>
    <div class="chips small">${CHARS.map((ch, i) => `<button class="chip${i === charIdx ? ' sel' : ''}${shop.charOpen(i) ? '' : ' locked'}" data-i="${i}" style="--c:#${ch.color.toString(16).padStart(6, '0')}"><img src="${portraits[i]}" alt="${ch.name}"></button>`).join('')}</div>
    <div class="lbl">Pist${host ? '' : `: ${PISTS[PIST]}`} · Bilgisayar rakipler${host ? '' : `: ${m.bots ? 'var' : 'yok'}`}</div>
    ${host ? `<div class="selRow"><div class="seg pist">${(Object.keys(PISTS) as (keyof typeof PISTS)[]).map((k) => `<button data-p="${k}" class="${k === m.pist ? 'sel' : ''}">${PISTS[k]}</button>`).join('')}</div>
      <div class="seg"><button data-b="1" class="${m.bots ? 'sel' : ''}">Rakip var</button><button data-b="0" class="${m.bots ? '' : 'sel'}">Yok</button></div></div>` : ''}</div></div>
    <div class="note">${status}</div>
    <div class="row">${host && !m.pub && m.state === 'lobby' ? `<button class="btn" id="lGo"${busy.length ? ' disabled' : ''}>Başlat</button>` : ''}<button class="btn ghost" id="lLeave">Odadan çık</button></div></div>`;
  menu.querySelectorAll<HTMLElement>('.chip').forEach((b) => (b.onclick = () => { if (!shop.charOpen(Number(b.dataset.i))) return; charIdx = Number(b.dataset.i); store.set('char', String(charIdx)); audio.click(); r.setMe({ char: charIdx, look: myLook() }); showLobby(); }));
  menu.querySelectorAll<HTMLElement>('.seg button[data-p]').forEach((b) => (b.onclick = () => { audio.click(); r.setMeta({ pist: b.dataset.p! }); }));
  menu.querySelectorAll<HTMLElement>('.seg button[data-b]').forEach((b) => (b.onclick = () => { audio.click(); r.setMeta({ bots: b.dataset.b === '1' }); }));
  const sh = document.getElementById('lShare');
  if (sh) sh.onclick = async () => {
    audio.click(); const u = new URL(isApp ? 'https://dogancansk.com/visuals/bosphorus-drift/' : location.href); u.search = ''; u.searchParams.set('oda', r.code);
    const text = `Bosphorus Drift'te yarışalım! Oda kodu: ${r.code}`;
    try { if (navigator.share) await navigator.share({ title: 'Bosphorus Drift', text, url: u.toString() }); else { await navigator.clipboard.writeText(`${text} ${u}`); sh.textContent = 'Kopyalandı'; } } catch { /* vazgeçti */ }
  };
  const go = document.getElementById('lGo'); if (go) go.onclick = () => { audio.start(); audio.click(); r.start(); };
  $('#lLeave').onclick = () => { audio.click(); leaveRoom(); };
}
function nameTag(text: string) {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; const c = cv.getContext('2d')!;
  c.font = '32px "BD Display", ui-rounded, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  const w = Math.min(244, c.measureText(text).width + 30); c.beginPath(); c.roundRect(128 - w / 2, 7, w, 50, 14); c.fillStyle = '#2b0d18'; c.fill(); c.beginPath(); c.roundRect(131 - w / 2, 10, w - 6, 44, 11); c.fillStyle = '#ffb81e'; c.fill(); c.beginPath(); c.roundRect(135 - w / 2, 14, w - 14, 36, 8); c.fillStyle = '#8a4a22'; c.fill();
  c.lineJoin = 'round'; c.lineWidth = 7; c.strokeStyle = '#2b0d18'; c.strokeText(text, 128, 34, 216); c.fillStyle = '#fff'; c.fillText(text, 128, 34, 216);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); s.scale.set(4.4, 1.1, 1); s.position.y = 3.7; s.renderOrder = 5; return s;
}
function startOnlineRace(m: Meta) {
  const r = room; if (!r || !m.grid) return;
  onMeta = m; view = 'title'; menu.innerHTML = ''; paused = false; showroom.visible = false; podium.hide();
  ev('online_start', { players: m.grid.filter((g) => !g.bot).length }); ev('pist_' + PIST); ev('char_' + CHARS[charIdx].id);
  for (const k of karts) scene.remove(k.model.root);
  items.reset(); trails.reset(); karts = []; ais = []; botSkill.clear();
  m.grid.forEach((g, slot) => {
    const mine = g.id === r.uid, k = new Kart(track, g.char, mine, kartEvents, g.look);
    k.netId = g.id; k.label = g.bot ? '' : g.name; k.remote = !mine && !(g.bot && r.isHost);
    k.place0(track.L - 8 - Math.floor(slot / 2) * 7.5, slot % 2 ? 3.2 : -3.2);
    k.model.root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
    const st = CHARS[g.char].stats; k.stat = { spd: (st[0] - 3) / 2, acc: (st[1] - 3) / 2, han: (st[2] - 3) / 2 };
    if (!g.bot && !mine) k.model.root.add(nameTag(g.name));
    if (g.bot) botSkill.set(g.id, g.skill);
    scene.add(k.model.root); karts.push(k);
    if (mine) player = k; else if (!k.remote) ais.push(new AI(k, track, g.skill));
  });
  playerAI = auto ? new AI(player, track, 1) : null;
  raceT = 0; doneT = 0; lastBeep = 4; gasEdgeT = -9; startBoostGiven = false; lastLap = 0; camInit = false; sendAcc = 0;
  setTod(pickTod(((m.startAt % 1000) / 1000 + m.race * 0.37) % 1)); weather.clear();
  for (const k of karts) k.sync(0, 0);
  state = 'count'; countT = (m.startAt - r.net.now()) / 1000 + 0.6; input.reset();
  setHud(true); audio.start(); audio.music(true);
}
/** her karede: uzak kartları konumla, kendi durumunu 10 Hz gönder, oda işlerini yürüt */
function onlineFrame(rawDt: number) {
  const r = room; if (!r) return;
  r.tick(rawDt);
  if (view === 'lobby') { lobbyT += rawDt; if (lobbyT > 1 && (r.meta?.autoAt || r.racing().length || lobbyBusy)) { lobbyT = 0; lobbyBusy = r.racing().length > 0; if (!document.activeElement || document.activeElement === document.body) showLobby(); } }
  if (!onMeta) return;
  const now = r.net.now();
  for (const k of karts) {
    if (!k.remote) continue;
    // oda sahibi ayrıldıysa botları devral
    const g = r.ghosts.get(k.netId);
    // botları oda sahibi sürer; sahip ayrıldıysa ya da lobiye döndüyse (2,5 sn haber yok) bu cihaz devralır
    if (botSkill.has(k.netId) && (r.isHost || (g && g.has && state !== 'count' && performance.now() - g.lastAt > 2500))) { k.remote = false; ais.push(new AI(k, track, botSkill.get(k.netId)!)); continue; }
    if (!g || !g.has) continue;
    g.apply(k, now);
    if (!k.finished && !k.gone && state !== 'count' && performance.now() - g.lastAt > 7000) { k.gone = true; k.model.root.visible = false; if (k.label) msg.show(`${k.label} ayrıldı`, 'bad'); }
  }
  sendAcc += rawDt;
  if (sendAcc >= 0.1) {
    sendAcc = 0; const o: Record<string, number[]> = { [r.uid]: pack(player, now) };
    for (const a of ais) o[a.k.netId] = pack(a.k, now);
    r.sendStates(o);
  }
}
function onNetEvent(e: NetEvent) {
  if (!onMeta) return;
  if (e.k === 'use') {
    const k = karts.find((x) => x.netId === e.id); if (!k || !k.remote) return;
    if (e.it === 'throw') k.shieldT = 1; else { k.shieldT = 0; k.item = e.it; }
    k.simit = e.j ? Math.max(10, k.simit) : Math.min(9, k.simit);
    items.use(k, karts);
  } else {
    const v = karts.find((x) => x.netId === e.v); if (!v || !v.remote) return;
    hitNote(v, e.by, karts.find((x) => x.netId === e.o) || null);
  }
}
const HIT_TEXT: Record<string, [string, (n: string) => string]> = {
  marti: ['Martı saldırısı!', (n) => `Martı ${n}’i yakaladı!`], cay: ['Çaya bastın!', (n) => `${n} çayda kaydı!`],
  simit: ['Simit isabet!', (n) => `Simit ${n}’e çarptı!`], nazar: ['Nazar değdi!', (n) => `Nazar ${n}’e değdi!`],
  duduk: ['Vapur düdüğü!', (n) => `${n} düdükle savruldu!`], kedi: ['Kediler kartına bindi!', (n) => `Kediler ${n}’in kartına bindi!`],
};
function hitNote(v: Kart, by: string, owner: Kart | null) {
  if (near(v)) by === 'kedi' ? audio.meow() : audio.hit();
  const t = HIT_TEXT[by] || ['Vuruldun!', (n: string) => `${n} vuruldu!`];
  if (v === player) { shake = Math.max(shake, 0.45); flashV = Math.max(flashV, 0.12); }
  if (v === player) msg.show(t[0] + (v.lastLoss ? ` −${v.lastLoss} simit` : ''), 'bad'); else if (owner === player) msg.show(t[1](nm(v)), 't1');
}

// ---------- karakter seçimi: kule önünde döner kaide ----------
const showroom = new THREE.Group(); scene.add(showroom); showroom.visible = false;
const SR_S = PIST === 'galata' ? 698 : PIST === 'bg' ? 70 : PIST === 'sa' ? 60 : 300, SR = track.point(SR_S, 0);
// Galata: kule çıkışındaki köprü, arkada kule · Kapalıçarşı: Sandal Bedesteni salonu
const srRight = PIST === 'galata' ? new THREE.Vector3(SR.x - track.T.tower.x, 0, SR.z - track.T.tower.z).normalize() : new THREE.Vector3(track.T.tx[track.idxOf(SR_S)], 0, track.T.tz[track.idxOf(SR_S)]);
{
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 0.5, 40), new THREE.MeshLambertMaterial({ color: 0x3f6fd6 })); ped.position.y = 0.25; ped.receiveShadow = true; showroom.add(ped);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.12, 8, 48), new THREE.MeshLambertMaterial({ color: 0xf2c94c })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.5; showroom.add(rim);
  const top = new THREE.Mesh(new THREE.CircleGeometry(2.3, 40), new THREE.MeshLambertMaterial({ map: tex.make(256, 256, (c, w, h) => { for (const [r, col] of [[128, '#2f6fb3'], [92, '#ffffff'], [64, '#7ec0f0'], [34, '#191e2d']] as const) { c.fillStyle = col; c.beginPath(); c.arc(w / 2, h / 2, r, 0, 7); c.fill(); } }) }));
  top.rotation.x = -Math.PI / 2; top.position.y = 0.51; showroom.add(top);
  showroom.position.copy(SR);
}
let srKart: ReturnType<typeof buildKart> | null = null, srIdx = -1;
function setShowroomKart(i: number, force = false) {
  if (srIdx === i && !force) return; srIdx = i;
  if (srKart) showroom.remove(srKart.root);
  srKart = buildKart(CHARS[i], shop.look(CHARS[i].id)); srKart.root.position.y = 0.52; srKart.root.scale.setScalar(1.25);
  srKart.root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
  showroom.add(srKart.root);
}
const STAT_NAMES = ['Hız', 'İvme', 'Yol tutuş'];
function showSelect() {
  state = 'select'; podium.hide(); if (todNow) setTod(0); if (!portraits.length) makePortraits(); audio.music(true);
  showroom.visible = true; setShowroomKart(charIdx, true);
  for (const k of karts) k.model.root.visible = false;
  const c = CHARS[charIdx], open = shop.charOpen(charIdx);
  const pistKeys = Object.keys(PISTS) as (keyof typeof PISTS)[];
  menu.innerHTML = `<div class="cs" style="--n:${CHARS.length};--half:${Math.ceil(CHARS.length / 2)}">
    <div class="wallet">${ic('simit')}<b>${shop.simit}</b></div>
    <div class="selInfo"><small>KARAKTER ${charIdx + 1}/${CHARS.length}</small>
      <div class="siL"><h1>${gt(c.name)}${open ? '' : ' '+ic('lock')}</h1><p>${c.blurb}</p>${rec.race ? `<div class="recs">${PISTS[PIST]} rekorun <b>${fmt(rec.race)}</b>${rec.lap ? ` · tur <b>${fmt(rec.lap)}</b>` : ''}</div>` : ''}</div>
      <div class="siR">${c.stats.map((v, i) => `<div class="stat"><span>${STAT_NAMES[i]}</span><div class="bars">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= v ? 'on' : ''}"></i>`).join('')}</div></div>`).join('')}</div>
    </div>
    <button class="selArrow l" id="sPrev" aria-label="Önceki">‹</button><button class="selArrow r" id="sNext" aria-label="Sonraki">›</button>
    <div class="selBottom">
      <div class="chips">${CHARS.map((ch, i) => `<button class="chip${i === charIdx ? ' sel' : ''}${shop.charOpen(i) ? '' : ' locked'}" data-i="${i}" aria-label="${ch.name}" style="--c:#${ch.color.toString(16).padStart(6, '0')}"><img src="${portraits[i]}" alt="${ch.name}"></button>`).join('')}</div>
      <div class="selCtl">
        <div class="selOpts"><div class="seg">${(['tek', 'kupa'] as const).map((m) => `<button data-m="${m}" class="${m === mode ? 'sel' : ''}">${m === 'tek' ? 'Tek yarış' : `${ic('cup')}Kupa`}</button>`).join('')}</div>${mode === 'kupa' ? `<div class="cupnote">4 pist art arda${store.get('cup.' + diff) ? ` · en iyin ${store.get('cup.' + diff)}.` : ''}</div>` : `<div class="seg pist wide">${pistKeys.map((k) => `<button data-p="${k}" class="${k === PIST ? 'sel' : ''}">${PISTS[k]}</button>`).join('')}</div><div class="seg narrow"><button data-p="${pistKeys[(pistKeys.indexOf(PIST) + 1) % pistKeys.length]}" class="sel">${PISTS[PIST]} ▸</button></div>`}<div class="seg">${(['kolay', 'normal', 'zor'] as const).map((d) => `<button data-d="${d}" class="${d === diff ? 'sel' : ''}">${d[0].toUpperCase() + d.slice(1)}</button>`).join('')}</div></div>
        <div class="selBtns"><button class="btn ghost" id="bBack">Geri</button><button class="btn alt" id="bGar">Garaj</button>${open ? '<button class="btn" id="bGo">Başla</button>' : `<button class="btn" id="bUnlock"${shop.simit < (c.price || 0) ? ' disabled' : ''}>Aç ${ic('simit')}${c.price}</button>`}</div>
      </div>
    </div></div>`;
  selFree = null;
  const pick = (i: number) => { charIdx = (i + CHARS.length) % CHARS.length; store.set('char', String(charIdx)); audio.click(); showSelect(); };
  menu.querySelectorAll<HTMLElement>('.chip').forEach((b) => (b.onclick = () => pick(Number(b.dataset.i))));
  $('#sPrev').onclick = () => pick(charIdx - 1); $('#sNext').onclick = () => pick(charIdx + 1);
  menu.querySelectorAll<HTMLElement>('.seg button[data-d]').forEach((b) => (b.onclick = () => { diff = b.dataset.d as typeof diff; store.set('diff', diff); audio.click(); showSelect(); }));
  menu.querySelectorAll<HTMLElement>('.seg button[data-p]').forEach((b) => (b.onclick = () => {
    const p = b.dataset.p!; if (p === PIST) return;
    store.set('pist', p); audio.click();
    const u = new URL(location.href); u.searchParams.set('pist', p); u.searchParams.set('sel', '1'); location.href = u.toString();
  }));
  $('#bBack').onclick = () => { audio.click(); showroom.visible = false; showTitle(); };
  menu.querySelectorAll<HTMLElement>('.seg button[data-m]').forEach((b) => (b.onclick = () => { mode = b.dataset.m as typeof mode; audio.click(); showSelect(); }));
  const go = document.getElementById('bGo'); if (go) go.onclick = () => { audio.click(); if (mode === 'kupa') startCup(); else void raceWithAd(startCountdown); };
  const un = document.getElementById('bUnlock'); if (un) un.onclick = () => { if (shop.buy('char:' + c.id, c.price || 0)) { audio.boost(3); ev('shop_char_' + c.id); showSelect(); } };
  $('#bGar').onclick = () => { audio.click(); showGarage('paint'); };
}
// ---------------------------------------------------------------- Garaj
type GTab = 'paint' | 'hat' | 'trail';
let garPreview: Look | null = null;
function showGarage(tab: GTab, sel?: string) {
  state = 'select'; showroom.visible = true;
  const ch = CHARS[charIdx], cur = shop.look(ch.id), prev: Look = { ...cur };
  if (sel !== undefined) prev[tab] = sel || undefined;
  garPreview = prev;
  if (srKart) showroom.remove(srKart.root);
  srKart = buildKart(ch, prev); srKart.root.position.y = 0.52; srKart.root.scale.setScalar(1.25); srIdx = -1;
  srKart.root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; }); showroom.add(srKart.root);
  const list: { id: string; name: string; price: number; sw: string; key: string }[] =
    tab === 'paint' ? PAINTS.map((p) => ({ id: p.id, name: p.name, price: p.price, key: `paint:${ch.id}:${p.id}`, sw: `linear-gradient(135deg,#${hex(p.color)} 55%,#${hex(p.accent)} 55%)` }))
    : tab === 'hat' ? HATS.map((h) => ({ id: h.id, name: h.name, price: h.price, key: `hat:${h.id}`, sw: '' }))
    : TRAILS.map((t) => ({ id: t.id, name: t.name, price: t.price, key: `trail:${t.id}`, sw: `linear-gradient(90deg,${t.colors.map((c) => '#' + hex(c)).join(',')})` }));
  const pick = sel !== undefined ? sel : cur[tab] || '';
  const it = list.find((x) => x.id === pick), owned = !it || shop.owns(it.key), equipped = (cur[tab] || '') === pick;
  const hatI = (id: string) => (hatIcons[id] ? `<img src="${hatIcons[id]}" alt="">` : '');
  selFree = null;
  const oldList = menu.querySelector<HTMLElement>('.glist'), keepScroll = oldList && oldList.dataset.tab === tab ? oldList.scrollTop : -1;
  menu.innerHTML = `<div class="cs gar">
    <div class="wallet">${ic('simit')}<b>${shop.simit}</b></div>
    <div class="garPanel"><small>GARAJ · ${ch.name}</small>
      <div class="seg gtabs">${(['paint', 'hat', 'trail'] as GTab[]).map((t) => `<button data-t="${t}" class="${t === tab ? 'sel' : ''}">${{ paint: 'Renk', hat: 'Aksesuar', trail: 'İz' }[t]}</button>`).join('')}</div>
      <div class="glist" data-tab="${tab}">
        <button class="gi${pick === '' ? ' sel' : ''}" data-id=""><i class="sw none"></i><span>${tab === 'paint' ? 'Orijinal' : 'Yok'}</span><em>${(cur[tab] || '') === '' ? '✓' : ''}</em></button>
        ${list.map((x) => `<button class="gi${x.id === pick ? ' sel' : ''}" data-id="${x.id}"><i class="sw" style="${x.sw ? `background:${x.sw}` : ''}">${tab === 'hat' ? hatI(x.id) : ''}</i><span>${x.name}</span><em>${(cur[tab] || '') === x.id ? '✓' : shop.owns(x.key) ? '' : ic('simit') + x.price}</em></button>`).join('')}
      </div>
      ${tab === 'paint' ? '<p class="gnote">Renk bu karaktere özel; aksesuar ve iz bütün karakterlerde kullanılır.</p>' : ''}
      <div class="garBtns"><button class="btn ghost" id="gBack">Geri</button>
        ${equipped ? '<button class="btn" disabled>Kullanılıyor</button>' : owned ? '<button class="btn" id="gUse">Kullan</button>' : `<button class="btn" id="gBuy"${shop.simit < it!.price ? ' disabled' : ''}>Satın al ${ic('simit')}${it!.price}</button>`}</div>
      ${!owned && shop.simit < it!.price ? `<div class="gnote c">${it!.price - shop.simit} simit daha lazım. Yarışlarda topla.</div>` : ''}
    </div>
  </div>`;
  { // liste: kaydırma konumu korunur (seçilen öğe gözden kaybolmasın); altta devamı varsa kenarı solar
    const gl = menu.querySelector<HTMLElement>('.glist')!;
    const more = () => gl.classList.toggle('more', gl.scrollHeight - gl.clientHeight - gl.scrollTop > 6);
    if (keepScroll >= 0) gl.scrollTop = keepScroll; else gl.querySelector<HTMLElement>('.gi.sel')?.scrollIntoView({ block: 'nearest' });
    gl.addEventListener('scroll', more, { passive: true }); more(); requestAnimationFrame(more);
  }
  menu.querySelectorAll<HTMLElement>('.gtabs button').forEach((b) => (b.onclick = () => { audio.click(); showGarage(b.dataset.t as GTab); }));
  menu.querySelectorAll<HTMLElement>('.gi').forEach((b) => (b.onclick = () => { audio.click(); showGarage(tab, b.dataset.id!); }));
  const use = () => { const l = shop.look(ch.id); if (pick) l[tab] = pick; else delete l[tab]; shop.setLook(ch.id, l); audio.lap(); showGarage(tab); };
  const ub = document.getElementById('gUse'); if (ub) ub.onclick = use;
  const bb = document.getElementById('gBuy'); if (bb) bb.onclick = () => { if (it && shop.buy(it.key, it.price)) { ev('shop_' + tab + '_' + it.id); use(); } };
  $('#gBack').onclick = () => { audio.click(); garPreview = null; setShowroomKart(charIdx, true); showSelect(); };
}
const hex = (c: number) => c.toString(16).padStart(6, '0');
/** her 6 bitirilen yarışta bir, sıradaki yarıştan önce ara reklam (uygulamada; Reklamsız'da yok) */
let adDue = false, earned = 0, doubled = false;
async function raceWithAd(start: () => void) { if (adDue && adsAvailable) { adDue = false; await interstitial(); } start(); }
// ---------------------------------------------------------------- kupa
function startCup() {
  cup = { order: ['galata', 'kc', 'sa', 'bg'], i: 0, pts: CHARS.map(() => 0), char: charIdx, diff, done: -1, last: CHARS.map(() => 0), rivals: pickRivals(charIdx) };
  cupStore.set(cup); ev('cup_start'); cupGo();
}
function endCup() { cup = null; cupStore.set(null); }
/** kupanın sıradaki pistine geç (başka pistse sayfa o pistle yeniden açılır) */
function cupGo() {
  if (!cup) return;
  const p = cup.order[cup.i];
  if (p === PIST) { startCountdown(); return; }
  const u = new URL(location.href); u.search = ''; if (p !== 'galata') u.searchParams.set('pist', p); u.searchParams.set('cup', '1'); location.href = u.toString();
}
/** puan sırası; eşitlikte son yarışta önde biten üstte */
function cupRank(c: Cup) { return [c.char, ...c.rivals].sort((a, b) => c.pts[b] - c.pts[a] || c.last[a] - c.last[b]); }
function cupTable(c: Cup) { return `<table class="res">${cupRank(c).map((ci, n) => `<tr class="${ci === c.char ? 'me' : ''}"><td class="n">${n + 1}</td><td>${CHARS[ci].name}${ci === c.char ? ' (sen)' : ''}</td><td class="t">${c.pts[ci]} puan</td></tr>`).join('')}</table>`; }
/** sayfa yeni pistle açıldığında: sıradaki yarışın tanıtımı */
function showCupIntro() {
  if (!cup) return showTitle();
  state = 'title'; view = 'title'; setHud(false);
  menu.innerHTML = `<div class="panel"><h2>${ic('cup')}${gt(`${cup.i + 1}/${cup.order.length} · ${PISTS[PIST]}`)}</h2>${cupTable(cup)}
    <div class="row"><button class="btn" id="cGo">Başla</button><button class="btn ghost" id="cQuit">Kupadan çık</button></div></div>`;
  $('#cGo').onclick = () => { audio.start(); audio.click(); startCountdown(); };
  $('#cQuit').onclick = () => { audio.start(); audio.click(); endCup(); showTitle(); };
}
/** bu yarışın puanlarını işle (bir kez) */
function cupCommit() {
  if (!cup || cup.done >= cup.i) return;
  for (const k of karts) { const ci = CHARS.indexOf(k.def); cup.pts[ci] += CUP_PTS[k.place - 1] || 0; cup.last[ci] = k.place; }
  cup.done = cup.i; cupStore.set(cup);
}
function showCupFinal() {
  if (!cup) return;
  const c = cup, rank = cupRank(c), me = rank.indexOf(c.char) + 1;
  const best = Number(store.get('cup.' + c.diff) || 9); if (me < best) store.set('cup.' + c.diff, String(me));
  ev('cup_finish', { place: me }); if (me === 1) ev('cup_win');
  podium.show(SR, srRight, rank.slice(0, 3), me > 3 ? c.char : null, me, rank.slice(0, 3).map((ci) => (ci === c.char ? myLook() : undefined)), myLook()); life.fireworks(SR);
  menu.innerHTML = `<div class="podbar"><h2>${me === 1 ? ic('cup') + gt('Kupa senin!') : gt(`Kupa bitti: ${me}. oldun`)}</h2>
    <div class="podnames">${rank.slice(0, 3).map((ci, i) => `<span class="${ci === c.char ? 'me' : ''}"><b>${i + 1}</b>${CHARS[ci].name} · ${c.pts[ci]}</span>`).join('')}</div>
    <div class="row"><button class="btn" id="cEnd">Bitir</button></div></div>`;
  $('#cEnd').onclick = () => { audio.click(); endCup(); showTitle(); };
}
function showHelp(back: () => void) {
  const it = (k: keyof typeof ICONS, t: string) => `<div><img src="${ICONS[k]}" alt=""><span><b>${ITEM_NAME[k]}</b><br>${t}</span></div>`;
  menu.innerHTML = `<div class="panel help"><h2>${gt('Nasıl oynanır')}</h2>
    <div class="setrow">${mobile ? flipBtn('hFlip') : ''}${saverBtn('hSaver')}</div>
    <p>${PISTS[PIST]} pistinde <b>3 tur</b>. İlk bitiren kazanır.</p>
    <table>
      <tr><td>Gaz / fren</td><td><kbd>W</kbd> <kbd>↑</kbd> / <kbd>S</kbd> <kbd>↓</kbd> · telefonda <b>GAZ</b> ve <b>FREN</b> düğmeleri</td></tr>
      <tr><td>Direksiyon</td><td><kbd>A</kbd> <kbd>D</kbd> <kbd>←</kbd> <kbd>→</kbd> · telefonda ${flipped() ? 'sağ' : 'sol'} yarıda parmağını kaydır</td></tr>
      <tr><td>Drift</td><td><kbd>Boşluk</kbd> / <kbd>Shift</kbd> ya da <b>DRİFT</b> düğmesi · virajda dönerken <b>basılı tut</b>, kart kayar. Telefonda DRİFT gazı da tutar: parmağını GAZ’dan DRİFT’e kaydırman yeter, kart yavaşlamaz.</td></tr>
      <tr><td>Drift turbosu</td><td>Ne kadar uzun kayarsan çubuk o kadar dolar: mavi, turuncu, mor. <b>Bırakınca</b> o kademenin turbosu gelir. Zamanlama yok.</td></tr>
      <tr><td>Eşya</td><td><kbd>E</kbd> veya <kbd>Enter</kbd></td></tr>
      <tr><td>Diğer</td><td>Mavi oklu pedler ve çıkardığın turbo seni hızlandırır · <kbd>R</kbd> piste dön · <kbd>Esc</kbd> duraklat · <kbd>M</kbd> ses · oyun kolu da çalışır</td></tr>
    </table>
    <div class="items">${it('marti', 'Öndeki karta kilitlenir.')}${it('cay', 'Arkana çay dökersin, basan kayar.')}${it('nazar', '10 saniye kalkan olur. Tekrar basarsan öndekine fırlatırsın.')}${it('turbo', 'Anında hız.')}${it('simit', 'Düz gider, duvardan seker. 10 simitle üçlü.')}${it('duduk', 'Yakındaki kartları savurur.')}${it('kedi', 'Kediler öndekilerin kartına atlayıp oturur; 2 saniye yalpalar ve yavaşlarlar. Kimse ezilmez.')}</div>
    <p>Yoldaki <b>simitleri</b> topla: her biri biraz hız verir. 10 simitte eşyalar da güçlenir. Vurulursan ya da çaya basarsan 4 simit düşer. Mavi oklu pedler ve sürpriz kutuları <b>?</b> pistin her yerinde.</p>
    <div class="row sticky"><button class="btn" id="bOk">Tamam</button></div></div>`;
  $('#bOk').onclick = () => { audio.click(); back(); };
  bindFlip('hFlip', () => showHelp(back)); bindSaver('hSaver', () => showHelp(back));
}
/** dokunmatik düzen: varsayılan direksiyon solda, düğmeler sağda; ters ayarda yer değiştirir */
function flipped() { return store.get('flip') === '1'; }
function applyFlip() { document.body.classList.toggle('flipc', flipped()); const h = document.querySelector('#tSteer .hint'); if (h) h.textContent = '← sürükle →'; }
function saverBtn(id: string) { return `<button class="btn ghost" id="${id}">${saver() ? 'Pil tasarrufu: açık' : 'Pil tasarrufu: kapalı'}</button>`; }
function bindSaver(id: string, redraw: () => void) { const b = document.getElementById(id); if (b) b.onclick = () => { audio.click(); store.set('saver', saver() ? '0' : '1'); PR = Math.min(devicePixelRatio, saver() ? 1.25 : 2); ink.bloom = !saver(); resize(); redraw(); }; }
function flipBtn(id: string) { return `<button class="btn ghost" id="${id}">${flipped() ? 'Kontrol: gaz solda' : 'Kontrol: gaz sağda'}</button>`; }
function bindFlip(id: string, redraw: () => void) { const b = document.getElementById(id); if (b) b.onclick = () => { audio.click(); store.set('flip', flipped() ? '0' : '1'); applyFlip(); redraw(); }; }
function showPause() {
  paused = true; input.reset();
  menu.innerHTML = `<div class="panel pause"><h2>${gt('Duraklatıldı')}</h2><div class="row col">
    <button class="btn" id="pRes">Devam</button><button class="btn alt" id="pRe">Yeniden başla</button><button class="btn ghost" id="pHow">Nasıl oynanır</button><button class="btn ghost" id="pMute">${audio.muted ? 'Ses: kapalı' : 'Ses: açık'}</button>${mobile ? flipBtn('pFlip') : ''}${saverBtn('pSaver')}${fsBtnHtml('pFs')}<button class="btn ghost" id="pMenu">Ana menü</button></div></div>`;
  bindFs('pFs', showPause); bindFlip('pFlip', showPause); bindSaver('pSaver', showPause);
  $('#pRes').onclick = resume;
  $('#pRe').onclick = () => { paused = false; startCountdown(); };
  if (onMeta) { $('#pRe').style.display = 'none'; $('#pMenu').textContent = 'Odadan çık'; }
  if (cup) $('#pMenu').textContent = 'Kupadan çık';
  $('#pHow').onclick = () => showHelp(showPause);
  $('#pMute').onclick = () => { toggleMute(); showPause(); };
  $('#pMenu').onclick = () => { paused = false; if (room) leaveRoom(); else showTitle(); };
  audio.music(false);
}
function resume() { paused = false; menu.innerHTML = ''; audio.music(true); last = performance.now(); }
/** yarış bitince: kürsü sahnesi, altta kısa özet; "Sonuçlar" ile tablo açılır */
/** yarış sonu simit satırı ve "ikiye katla" düğmesi */
function rewardHtml() {
  if (!earned) return '';
  const can = adsAvailable && !doubled;
  return `<div class="reward">${ic('simit')}<b>+${doubled ? earned * 2 : earned}</b> simit${can ? ` <button class="btn mini" id="x2">${shop.noAds ? 'İkiye katla' : '▶ Reklam izle, ikiye katla'}</button>` : doubled ? ' <span class="x2ok">ikiye katlandı</span>' : ''}</div>`;
}
function bindReward(redraw: () => void) {
  const b = document.getElementById('x2'); if (!b) return;
  b.onclick = async () => { b.setAttribute('disabled', ''); audio.click(); if (await rewarded()) { shop.add(earned); doubled = true; ev('ad_x2'); audio.boost(2); } redraw(); };
}
function showPodium() {
  $('#hud').classList.add('hide');
  const order = [...karts].sort((a, b) => a.place - b.place), top = order.slice(0, 3), me = player.place;
  podium.show(SR, srRight, top.map((k) => CHARS.indexOf(k.def)), me > 3 ? CHARS.indexOf(player.def) : null, me, top.map((k) => k.look), player.look);
  if (me <= 3) life.fireworks(SR);
  menu.innerHTML = `<div class="podbar"><h2>${me === 1 ? ic('cup') + gt('Kazandın!') : gt(me <= 3 ? `Kürsüdesin: ${me}. oldun!` : `${me}. oldun`)}</h2>
    <div class="podnames">${top.map((k, i) => `<span class="${k === player ? 'me' : ''}"><b>${i + 1}</b>${esc(nm(k))}</span>`).join('')}</div>
    ${rewardHtml()}<div class="row"><button class="btn" id="pdRes">Sonuçlar</button>${onMeta ? '' : '<button class="btn ghost" id="pdMenu">Ana menü</button>'}</div></div>`;
  const pm = document.getElementById('pdMenu'); if (pm) pm.onclick = () => { audio.click(); toMenu(); };
  $('#pdRes').onclick = () => { audio.click(); showResults(); resLast = ''; };
  bindReward(() => { podium.hide(); showPodium(); });
}
/** yarış bitince ana menüye dön */
function toMenu() { podium.hide(); showroom.visible = false; for (const k of karts) k.model.root.visible = false; showTitle(); }
function showResults() {
  $('#hud').classList.add('hide');
  const recLine = onMeta ? '' : `<div class="recline">${newRec ? '<b class="nr">Yeni rekor!</b> ' : ''}Süren <b>${fmt(player.finishTime)}</b>${myBestLap ? ` · en iyi turun <b>${fmt(myBestLap)}</b>` : ''}${rec.race && !newRec && rec.race < player.finishTime - 0.005 ? ` · rekorun ${fmt(rec.race)}` : ''}</div>`;
  if (cup && !onMeta) {
    const last = cup.i >= cup.order.length - 1;
    menu.innerHTML = `<div class="panel"><h2>${ic('cup')}${gt(`${cup.i + 1}/${cup.order.length} · ${PISTS[PIST]}`)}</h2><table class="res" id="resT">${resRows()}</table>${recLine}${rewardHtml()}
      <div class="row"><button class="btn" id="cNext">${last ? 'Kupa töreni' : `Sonraki: ${PISTS[cup.order[cup.i + 1] as keyof typeof PISTS]}`}</button><button class="btn ghost" id="cQuit">Kupadan çık</button></div></div>`;
    $('#cNext').onclick = () => { audio.click(); cupCommit(); if (!cup) return; if (last) showCupFinal(); else { cup.i++; cupStore.set(cup); void raceWithAd(cupGo); } };
    $('#cQuit').onclick = () => { audio.click(); endCup(); showTitle(); };
    bindReward(showResults);
    return;
  }
  menu.innerHTML = `<div class="panel"><h2>${player.place === 1 ? ic('cup') + gt('Kazandın!') : gt('Yarış bitti')}</h2><table class="res" id="resT">${resRows()}</table>${recLine}${rewardHtml()}
    <div class="row">${onMeta ? '<button class="btn" id="rLobby">Lobiye dön</button><button class="btn ghost" id="rLeave">Odadan çık</button>' : '<button class="btn" id="rAgain">Tekrar yarış</button><button class="btn alt" id="rSel">Karakter seç</button><button class="btn ghost" id="rMenu">Ana menü</button>'}</div><div class="credit">© 2026 Doğancan Işık · Bosphorus Drift · 1.1</div></div>`;
  if (onMeta) { bindReward(showResults); $('#rLobby').onclick = () => { audio.click(); room?.backToLobby(); showLobby(); }; $('#rLeave').onclick = () => { audio.click(); leaveRoom(); }; return; }
  bindReward(showResults);
  $('#rAgain').onclick = () => { audio.click(); void raceWithAd(startCountdown); };
  $('#rSel').onclick = () => { audio.click(); showSelect(); };
  $('#rMenu').onclick = () => { audio.click(); toMenu(); };
}
/** sonuç tablosu: diğerleri bitirdikçe dereceleri yazılır, yoldakiler kalan turu gösterir */
function resRows() {
  const c = cup && !onMeta && cup.done < cup.i ? cup : null; // kupada: bu yarışın puanı ve toplam
  return [...karts].sort((a, b) => a.place - b.place).map((k) => `<tr class="${k === player ? 'me' : ''}"><td class="n">${k.place}</td><td>${esc(nm(k))}${k === player ? ' (sen)' : ''}</td>${c ? `<td class="pt">+${CUP_PTS[k.place - 1] || 0} → <b>${c.pts[CHARS.indexOf(k.def)] + (CUP_PTS[k.place - 1] || 0)}</b></td>` : ''}<td class="t">${k.finished ? fmt(k.finishTime) : k.gone ? '<span class="ongoing">ayrıldı</span>' : `<span class="ongoing">${Math.min(LAPS, Math.max(1, k.lap))}. tur…</span>`}</td></tr>`).join('');
}
let resLast = '';
function startCountdown() {
  onMeta = null; menu.innerHTML = ''; paused = false; showroom.visible = false; podium.hide();
  setupRace(); state = 'count'; countT = 3.6; lastLap = 0; camInit = false; input.reset();
  ev('start'); ev('pist_' + PIST); ev('char_' + CHARS[charIdx].id);
  setHud(true); audio.start(); audio.music(true);
}
function setHud(on: boolean) {
  $('#hud').classList.toggle('hide', !on);
  $('#touch').classList.toggle('hide', !(on && (mobile || input.touch)));
  if (!on) input.reset();
}
function toggleMute() { audio.setMuted(!audio.muted); store.set('mute', audio.muted ? '1' : '0'); }

// Telefonda yakınlaştırmayı engelle: iki parmak, çift dokunma, iOS jestleri. Menü paneli kaydırılabilir kalır.
for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(ev, (e) => e.preventDefault(), { passive: false } as AddEventListenerOptions);
document.addEventListener('touchmove', (e) => { const inPanel = (e.target as HTMLElement)?.closest?.('.panel'); if (e.touches.length > 1 || !inPanel) e.preventDefault(); }, { passive: false });
let lastTap = 0;
document.addEventListener('touchend', (e) => { const now = performance.now(); if (now - lastTap < 350 && !(e.target as HTMLElement)?.closest?.('button')) e.preventDefault(); lastTap = now; }, { passive: false });
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });

input.onKey = (k) => {
  audio.start();
  if (k === 'escape' || k === 'p') { if (state === 'race' || state === 'count') paused ? resume() : showPause(); }
  if (k === 'm') toggleMute();
  if (k === 'r' && state === 'race' && !paused) player.respawn();
};
$('#pauseBtn').addEventListener('click', () => { if (state === 'race' || state === 'count') paused ? resume() : showPause(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden && (state === 'race' || state === 'count') && !paused) showPause();
  // arka planda ses motoru dursun
  const c = audio.ctx; if (c) { if (document.hidden) void c.suspend(); else void c.resume(); }
});

// ---------- döngü ----------
/** küçük ekranlarda sonuç, lobi, duraklatma gibi paneller kaydırma gerektirmeden sığsın: taşan panel oranla küçültülür */
function fitPanels() {
  for (const p of menu.querySelectorAll<HTMLElement>('.panel:not(.help)')) {
    p.style.removeProperty('zoom'); p.style.removeProperty('--z');
    // en büyük yükseklik --z ile telafi edilir: panel küçülünce görünen alanı aynı kalır, içerik sığar
    for (let n = 0, z = 1; n < 4; n++) {
      const over = p.scrollHeight - p.clientHeight; if (over <= 1) break;
      z = Math.max(0.64, z * (p.clientHeight / p.scrollHeight) - 0.01); p.style.setProperty('zoom', z.toFixed(3)); p.style.setProperty('--z', z.toFixed(3));
      if (z <= 0.64) break;
    }
  }
}
new MutationObserver(fitPanels).observe(menu, { childList: true });
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(Math.floor(w * PR), Math.floor(h * PR), false); canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  camera.aspect = w / h; camera.updateProjectionMatrix(); ink.setSize(w, h, PR);
  fx.setScale(h * PR); selFree = null; fitPanels();
}
addEventListener('resize', resize); resize();
// telefon çevrilince tarayıcı yeni ölçüyü gecikmeli bildirebilir: kısa aralıklarla yeniden ölç
addEventListener('orientationchange', () => { for (const ms of [60, 250, 600]) setTimeout(resize, ms); });
window.visualViewport?.addEventListener('resize', resize);

let last = performance.now(), lastRaw = last, time = 0, pausedCls = false;
// otomatik kalite: çözünürlük hiç düşmez (Doğancan'ın tercihi). Yarış yavaşlarsa sırayla köşe gölgesi, sonra parlama kapanır;
// yine yetişmezse kare hızı sabitlenir (120 Hz ekranda 40, 60 Hz ekranda 30): dalgalanan hızdan daha düzgün görünür
let qAcc = 0, qN = 0, qSlow = 0, capFps = 60;
function qualityTick(raw: number) {
  if (state !== 'race' || paused || raw > 0.2) return;
  qAcc += raw; qN++;
  if (qN < 100) return;
  const avg = qAcc / qN; qAcc = 0; qN = 0;
  if (capFps < 60) return;
  if (avg <= 1 / 43) { qSlow = 0; return; }
  qSlow++;
  if (NEW && (ink as Painted).ao) { (ink as Painted).ao = false; qSlow = 0; } else if (ink.bloom) { ink.bloom = false; qSlow = 0; } else if (qSlow >= 3) capFps = 40;
}
const ts = Number(Q.get('t') || 1), fast = Number(Q.get('fast') || 0), noRender = Q.has('norender'); // yalnızca test: hızlı benzetim
// kare sınırı: 120 Hz ekranlarda bile yarış en çok 60 (pil tasarrufunda 30), menüler 30 kare/sn
let lastDraw = 0;
function frame(now: number) {
  requestAnimationFrame(frame);
  if (!fast) {
    const racing = (state === 'race' || state === 'count') && !paused;
    const minMs = 1000 / (racing ? (saver() ? 30 : capFps) : 30);
    if (now - lastDraw < minMs - 2) return;
    lastDraw = now;
  }
  if (!fast && !Q.has('noq') && !saver()) qualityTick((now - last) / 1000);
  // tarayıcının kare zamanı az geriden gelebilir (uzun bir işten sonraki ilk kare): süre asla eksi olmaz
  let dt = Math.max(0, Math.min(0.05, (now - last) / 1000)) * ts; last = now;
  if (fast) dt = fast / 60;
  const rawDt = Math.max(0, Math.min(0.25, (now - lastRaw) / 1000)); lastRaw = now;
  if (simHold) return; // yalnızca test: benzetim elle ilerletilirken kareler oyunu ilerletmez
  advance(dt, rawDt);
  if (!noRender) ink.render(scene, camera);
}
/** oyunu bir adım ilerletir (çizim hariç her şey) */
let simHold = false;
const shF = new THREE.Vector3(), shR = new THREE.Vector3(), shU = new THREE.Vector3();
function advance(dt: number, rawDt: number) {
  if (paused && !onMeta) dt = 0;
  if (paused !== pausedCls) { pausedCls = paused; document.body.classList.toggle('paused', paused); }
  time += dt;
  if (room) onlineFrame(rawDt);
  if (state === 'count') {
    countT -= dt; if (onMeta && room) countT = (onMeta.startAt - room.net.now()) / 1000 + 0.6;
    const n = Math.ceil(countT - 0.6);
    if (n < lastBeep && n >= 1 && n <= 3) { lastBeep = n; hud.count.innerHTML = `<div class="gt n${n}" data-t="${n}">${n}</div>`; audio.beep(false); }
    if (countT <= 0.6 && lastBeep > 0) {
      lastBeep = 0; hud.count.innerHTML = '<div class="gt go" data-t="BAŞLA!">BAŞLA!</div>'; audio.beep(true);
      if (tod.mode) msg.show(tod.mode === 2 ? 'Gece yarışı' : 'Gün batımı yarışı', 't1');
      state = 'race'; raceT = 0;
      // başlangıç turbosu: son 0.45 sn içinde basıldıysa
      if (gasEdgeT <= 1.05 && gasEdgeT > 0.6 && !startBoostGiven) { startBoostGiven = true; player.boost(7, 1.3); msg.show('Süper kalkış!', 't2'); }
      for (const a of ais) if (Math.random() < a.skill * 0.7) a.k.boost(6, 1.1);
    }
  }
  if (state === 'race' || state === 'done') raceT += dt;
  if (onMeta && room && state !== 'count') raceT = Math.max(0, (room.net.now() - onMeta.startAt) / 1000);
  if (state !== 'title' && state !== 'select') {
    const sub = Math.max(2, Math.ceil(dt / 0.009));
    for (let i = 0; i < sub; i++) step(dt / sub);
    for (const k of karts) {
      k.sync(dt, time);
      if (podium.on) { k.model.root.visible = false; continue; }
      // dokunulmazlık sırasında kart yanıp söner
      if (k.invT > 0 && k.spinT <= 0) { k.model.root.visible = Math.floor(time * 12) % 2 === 0; blinking.add(k); } else if (blinking.has(k)) { blinking.delete(k); if (!k.gone) k.model.root.visible = true; }
      kartFx(k);
    }
    if (hintT > 0) { hintT -= rawDt; if (hintT <= 0 && hintEl) hintEl.classList.remove('on'); }
    if (dt > 0 && !podium.on) trails.update(karts, camera.position);
    if (state === 'race' || state === 'count') updateHud(dt);
    audio.engine(player.speed, playerAI ? 1 : input.c.gas, player.drifting && player.grounded, player.boostT > 0, !paused && state !== 'done');
    if (state === 'done') {
      doneT += dt; if (doneT > 3 && doneT - dt <= 3) showPodium();
      const rt = document.getElementById('resT'); if (rt && Math.floor(doneT * 4) !== Math.floor((doneT - dt) * 4)) { const h = resRows(); if (h !== resLast) { rt.innerHTML = h; resLast = h; } }
    }
  } else audio.engine(0, 0, false, false, false);
  audio.tick();
  fx.update(dt);
  world.update(time); props.update(dt, time); crowd.update(dt, time, player && state !== 'title' && state !== 'select' ? player.pos : null);
  street?.update(dt, time, player && state !== 'title' && state !== 'select' ? player.pos : null);
  const racing = state === 'race' || state === 'done';
  if (dt > 0) {
    weather.update(dt, racing ? raceT : -1, camera.position);
    life.update(dt, time, karts, state === 'title' || state === 'select' ? null : player, state === 'race');
    for (const k of karts) k.grip = weather.level > 0.5 ? 0.88 : 1;
    audio.rain(paused ? 0 : weather.level);
    if (player && (racing || state === 'count')) props.uPlayer.value.copy(player.pos);
  }
  lamps.update(karts, player || null, (state === 'count' || racing) && !podium.on);
  if (podium.on) lamps.focus(SR.x + srRight.x * 5, SR.y + 4.5, SR.z + srRight.z * 5);
  updateCamera(dt, time); if (NEW) cullCells(camera.position); charU.sun.value.copy(SUN_FROM); charU.env.value = (tod.mode === 2 ? 0.42 : tod.mode === 1 ? 0.85 : 1) * (1 - weather.level * 0.4) * (PIST === 'kc' ? 0.7 : 1);
  // gölge kamerası oyuncuyu izler
  const focus = state === 'title' ? (PIST === 'kc' ? camera.position : new THREE.Vector3(track.T.tower.x, track.T.tower.y0 + 10, track.T.tower.z)) : state === 'select' || podium.on ? SR : player.pos;
  if (NEW) { // gölge alanı kartın önüne kaydırılır; doku adımına oturtulur ki gölge kenarı titremesin
    if (player && state !== 'title' && state !== 'select' && !podium.on) { shF.set(Math.cos(camYaw), 0, Math.sin(camYaw)).multiplyScalar(38).add(player.pos); } else shF.copy(focus);
    shR.set(0, 1, 0).cross(SUN_FROM).normalize(); shU.copy(SUN_FROM).cross(shR); const st = 144 / 2048, a = Math.round(shF.dot(shR) / st) * st - shF.dot(shR), b = Math.round(shF.dot(shU) / st) * st - shF.dot(shU); shF.addScaledVector(shR, a).addScaledVector(shU, b); sun.position.copy(shF).addScaledVector(SUN_FROM, 230); sun.target.position.copy(shF);
    const pk = ink as Painted; pk.sunDir.copy(SUN_FROM); pk.sunK = (1 - weather.level) * (tod.mode === 2 ? 0 : tod.mode === 1 ? 1.25 : 0.8); pk.mat.uniforms.sunC.value.setHex(tod.mode === 1 ? 0xff9a4a : 0xffdca0);
  } else { sun.position.copy(focus).addScaledVector(SUN_FROM, 220); sun.target.position.copy(focus); }
}

setLoad(0.98, 'Eşyalar hazırlanıyor…'); await frameWait(); if (NEW) splitInstanced(scene); hatIcons = makeIcons(renderer);
setLoad(1, 'Hazır!');
setTimeout(() => $('#loading').remove(), 250);
applyFlip();
// tarayıcı sesi ilk dokunuşta açar: menüdeyken müzik hemen başlasın. Her dokunuşta denenir: arama ya da uygulama değişimi sesi kestiyse geri gelir.
for (const evn of ['pointerdown', 'pointerup', 'touchend', 'click']) addEventListener(evn, () => audio.start(), { capture: true, passive: true });
if (Q.has('sel')) { audio.start(); showSelect(); } else if (cup) showCupIntro(); else if (Q.has('oda')) showOnline(myName() ? '' : 'Odaya katılmak için takma adını yaz, sonra “Kodla katıl”a dokun.'); else showTitle();
// pist değişimi sonrası odaya kendiliğinden geri dön
if (Q.has('oda') && myName()) void (async () => { try { const n = await within(ensureNet()), r = await within(Room.join(n, Q.get('oda')!, { name: myName(), char: charIdx, t: 0, look: myLook() })); if (r instanceof Room) { ev('room_link'); enterRoom(r); } else showOnline(r === 'full' ? 'Oda dolu (8 kişi).' : 'Bu kodla bir oda yok.'); } catch { showOnline('Bağlanılamadı. İnternetini kontrol edip tekrar dene.'); } })();
if (Q.has('skip')) { audio.muted = true; startCountdown(); }
requestAnimationFrame(frame);
(window as unknown as Record<string, unknown>).__bd = { items, ink, get q() { return { capFps, PR }; }, get room() { return room; }, get player() { return player; }, get karts() { return karts; }, get state() { return state; }, track, camera, scene, renderer, get raceT() { return raceT; }, get srKart() { return srKart; }, get podium() { return podium; }, weather, get cup() { return cup; },
  /** yalnızca test: kareleri durdurup oyunu n adım elle ilerletir (hızlı benzetim) */
  sim(n: number, dt = 1 / 60) { simHold = true; for (let i = 0; i < n; i++) advance(dt, dt); }, simEnd() { simHold = false; last = lastRaw = performance.now(); }, render() { ink.render(scene, camera); },
  /** yalnızca test: ekrandaki bir noktanın (−1..1) altındaki ilk nesneler */
  pick(nx: number, ny: number, n = 3) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(nx, ny), camera); return rc.intersectObjects(scene.children, true).slice(0, n).map((h) => { const o = h.object as THREE.Mesh, m = o.material as THREE.MeshLambertMaterial; return { d: +h.distance.toFixed(2), p: h.point.toArray().map((v) => +v.toFixed(2)), type: o.geometry?.type, name: o.name, parent: o.parent?.name || o.parent?.type, inst: h.instanceId, col: m?.color?.getHexString?.(), map: m?.map?.image ? [m.map.image.width, m.map.image.height] : null, verts: o.geometry?.attributes?.position?.count }; }); } };
