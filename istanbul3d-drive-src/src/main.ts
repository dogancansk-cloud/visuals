// İstanbul 3D Sürüş — giriş noktası: yükleme, sahne, döngü, arayüz.
import * as THREE from 'three';
import { gor, OU, sehirYukle, UzakGolge } from './ortak'; // bütün malzemelerden önce gelmeli
import './style.css';
import { Ground, GroundView, groundUniforms, groundFx, KIND_PLAZA } from './world/ground';
import { makeRoadPainter, patikaOku } from './world/roadpaint';
import { Roads } from './world/roads';
import { Buildings } from './world/buildings';
import { UzakSehir } from './world/uzaksehir';
import { loadSurfaces, yuzFx } from './world/yuzey';
import { Props, windU } from './world/props';
import { Post, postSupported } from './post';
import { Env, WEATHER_TR, type Weather } from './env';
import { Input } from './game/input';
import { Notes } from './game/notes';
import { Audio } from './game/audio';
import { Car, Walls, LEVEL, type PropHit } from './game/car';
import { COCKPIT } from './game/interior';
import { LITE } from './game/carmodel';
import { carU } from './game/carmat';
import { fleetRemote } from './game/fleetload';
import { facadeFx } from './world/buildings';
import { CrashFx } from './game/crashfx';
import { StreetEvents } from './game/events';
import { Signals } from './game/signals';
import { Traffic } from './game/traffic';
import { Crowd } from './game/crowd';
import { loadFigures } from './game/figures';
import { Spots } from './game/spots';
import { Minimap } from './game/minimap';
import { SkidFx, Spray } from './game/fx';
import { RearView } from './game/herocar';
import { Explore, type LM } from './game/explore';
import { CarFerry, type Terminal } from './game/carferry';
import { CityLife, fuelLots, type CityData } from './world/citylife';
import { TramLine, bedIndex, type TramData } from './world/tramline';
import { TramFleet } from './game/trams';
import { galataLower, type KopruBilgi } from './world/galata';
import { NightLights, type NightData } from './world/nightlights';
import { Sea } from './world/sea';
import { Ferries } from './world/ferries';
import { SeaTraffic } from './world/seatraffic';
import { Furniture } from './world/furniture';
import { Shore, type ShoreData, QW } from './world/shore';
import { Ponds, type PondData } from './world/ponds';
import { Gulls, simitCarts, anglers, teaGardens, Pigeons, type Spread } from './world/life';
import { BirdFlocks, Leaves, Splashes, Airliner, flagPoles } from './world/alive';
import { LandmarkTiles } from './world/lm';
import { getBin, getBinGz, getJson, wait } from './net';
import { IsikHaritasi } from './world/isik';
import { nightU } from './world/night';

const QS = new URLSearchParams(location.search);
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const DATA = new URL('./data/', location.href).href; // harita verisi
const DOKU = new URL('./doku/', location.href).href; // yüzey dokuları, gökyüzü fotoğrafları, şehir ışık haritası
const MAP = new URL('../istanbul3d/', location.href).href; // modeller haritanın kendi klasöründen

// ---------- kalite ----------
const PHONE = (matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 820) || innerWidth < 700;
type QName = 'dusuk' | 'orta' | 'yuksek';
const QUAL: Record<QName, { pr: number; shadows: boolean; near: number; far: number; groundNear: number; /** şehrin göründüğü en uzak nokta (m): yakın binaların ötesi uzaksehir.ts */ fog: number; trees: number; lamps: number; detail: number; mask: number; park: number; cars: number; peds: number; lights: boolean }> = {
  dusuk: { park: 50, mask: 512, detail: 90, pr: 1.25, shadows: true, near: 330, far: 900, groundNear: 500, fog: 3500, trees: 600, lamps: 120, cars: 24, peds: 45, lights: false },
  orta: { park: 90, mask: 1024, detail: 160, pr: 1.5, shadows: true, near: 450, far: 1300, groundNear: 700, fog: 6500, trees: 1400, lamps: 220, cars: 42, peds: 90, lights: true },
  yuksek: { park: 150, mask: 1024, detail: 280, pr: 2, shadows: true, near: 650, far: 1900, groundNear: 950, fog: 10000, trees: 2600, lamps: 360, cars: 70, peds: 150, lights: true },
};
/** sayfa yeniden açılınca kalınan yer (kalite değişince, görüntü kesilince): x,z,yön,yükseklik,saat,hava. Bir kez kullanılır */
const resume = (() => { try { const v = sessionStorage.getItem('drv2_yer'); sessionStorage.removeItem('drv2_yer'); return v || ''; } catch { return ''; } })();
const qStored = (() => { try { return localStorage.getItem('drv2_q'); } catch { return null; } })();
const qAuto = !QS.get('q') && (!qStored || qStored === 'oto');
/** güçlü bilgisayar: Oto kalite Yüksek'ten başlar (yetişmezse iç çözünürlük, sonra efektler kendiliğinden azalır) */
const GUCLU = !PHONE && (() => { try { const c = document.createElement('canvas').getContext('webgl2'); if (!c) return false; const e = c.getExtension('WEBGL_debug_renderer_info'), n = String(e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : c.getParameter(c.RENDERER)); c.getExtension('WEBGL_lose_context')?.loseContext(); return /Apple M\d|RTX|GTX 1[06]\d\d|RX [5-9]\d{2,3}|Radeon Pro|Arc/i.test(n) || (/Apple GPU/i.test(n) && (navigator.hardwareConcurrency || 0) >= 8); } catch { return false; } })();
let qName: QName = (QS.get('q') as QName) || (qStored && qStored !== 'oto' ? (qStored as QName) : GUCLU ? 'yuksek' : 'orta');
if (!QUAL[qName]) qName = 'orta';
const Q = QUAL[qName]; const PRMAX = PHONE && qName !== 'dusuk' ? 2 : Q.pr; // telefonda ekran çözünürlüğü yüksek tutulur, sahne daha düşük çözünürlükte çizilip zamansal yumuşatmayla tamamlanır
/** bilgisayarda gelişmiş görüntü (kamera efektleri, ayrıntılı zemin, yapraklı ağaç); telefonda ve Düşük kalitede kapalı */
const FX = !PHONE && qName !== 'dusuk' && QS.get('fx') !== '0';
const HI = FX && qName === 'yuksek';
const FXP = QS.get('fx') !== '0' && qName !== 'dusuk' && (QS.get('hafif') !== '0' || !PHONE) && postSupported(); // kamera hattı: bilgisayarda tam, telefonda hafif sürüm (zamansal yumuşatma, hareket bulanıklığı, ışıma)
gor.post = gor.gurultu = FXP;
/** iç çözünürlük oranı: sahne bu oranda çizilir, zamansal yumuşatma ekranın tam çözünürlüğüne tamamlar */
const OLCEK0 = devicePixelRatio >= 1.75 ? (PHONE ? 0.75 : HI ? 0.75 : 0.85) : devicePixelRatio > 1.2 ? 0.85 : 1;

// ---------- yükleme ----------
const lbar = $('lbar'), ltext = $('ltext');
let loaded = 0, failed = false; const TOTAL = 8;
const tick = (t: string) => { if (failed) return; loaded++; lbar.style.width = `${(loaded / (TOTAL + 1)) * 100}%`; ltext.textContent = t; }; // açılış başarısızsa hata yazısının üstüne yazılmaz
/** veri dosyası. label yoksa dosya isteğe bağlıdır (sayaca girmez) */
async function get<T>(name: string, kind: 'json' | 'bin' | 'gz', label = ''): Promise<T> { const v = await (kind === 'json' ? getJson(DATA + name) : kind === 'gz' ? getBinGz(DATA + name) : getBin(DATA + name)); if (label) tick(label); return v as T; }

async function main() {
  const figs = loadFigures(DATA + 'people/figures.bin'); // araçların içindeki insanlar
  let treeBuf: ArrayBuffer; const [meta, groundBuf, roadsData, bldBuf, treeBuf0, shoreData, furnData, cityData, nightData, tramData, pondData, patikaBuf] = await Promise.all([
    get<{ grid: { x0: number; z0: number; step: number; nx: number; nz: number }; look: { oldZ: number; sa: number[]; gk: number[] }; chunk: number; chunks: number[][]; spawns: { id: string; x: number; z: number; yaw: number; road: string }[]; landmarks: LM[] }>('meta.json', 'json', 'Bilgiler'),
    get<ArrayBuffer>('ground.bin', 'gz', 'Zemin'),
    get<{ ways: (number | number[])[][]; names: Record<string, string>; lamps: number[][] }>('roads.json', 'json', 'Yollar'),
    get<ArrayBuffer>('buildings.bin', 'gz', 'Binalar'),
    get<ArrayBuffer>('trees.bin', 'bin', 'Ağaçlar'),
    get<ShoreData>('shore.json', 'json', 'Kıyı'),
    get<{ items: number[] }>('furniture.json', 'json', 'Sokaklar').catch(() => ({ items: [] as number[] })),
    get<CityData>('citylife.json', 'json').catch(() => ({ stations: [], fuel: [] }) as unknown as CityData),
    get<NightData>('nightlights.json', 'json').catch(() => ({ minarets: [], mahya: [], bridge: [] }) as unknown as NightData),
    get<TramData>('trams.json', 'json', 'Tramvay'),
    get<PondData>('ponds.json', 'json').catch(() => ({ ponds: [] })),
    get<ArrayBuffer>('patika.bin', 'bin').catch(() => new ArrayBuffer(0)),
  ]);
  treeBuf = treeBuf0; ltext.textContent = 'Şehir kuruluyor…';
  await Promise.all([figs, wait(30)]);

  // ---------- çizici ----------
  const renderer = new THREE.WebGLRenderer({ antialias: !FXP, powerPreference: 'high-performance' }); // efektler açıkken kenar yumuşatma ara görüntüde yapılır
  let pr = Math.min(devicePixelRatio, PRMAX); renderer.setPixelRatio(pr);
  const PR_MIN = Math.min(devicePixelRatio, 1.1);
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = Q.shadows; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  $('app').appendChild(renderer.domElement);
  { // o an hiç örneği olmayan toplu çizimler (boş koni, kuş, yalnız gölge için duran araç…) ekran kartına hiç gönderilmez
    const go = renderer.renderBufferDirect; renderer.renderBufferDirect = (c, s, g, m, o, gr) => { if ((o as THREE.InstancedMesh).count === 0 || g.drawRange.count === 0) return; go.call(renderer, c, s, g, m, o, gr); }; }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.3, 14000);
  const post = FXP ? new Post(renderer, { samples: +(QS.get('ms') || 0), hafif: PHONE }) : null; let olcek = parseFloat(QS.get('olcek') || '') || OLCEK0; if (post) post.olcek = olcek;
  const draw = (dt = 1 / 60) => { if (post) post.render(scene, camera, dt); else renderer.render(scene, camera); };
  /** kalite basamakları: [ekran çözünürlüğü payı, sahnenin iç çözünürlüğü]. Sık pikselli ekranda ikisi birlikte, sıradan ekranda yalnız iç çözünürlük azalır */
  const PR0 = pr, KAD: [number, number][] = devicePixelRatio >= 1.5 ? [[1, OLCEK0], [0.92, OLCEK0 * 1.03], [0.85, OLCEK0 * 1.05], [0.78, OLCEK0 * 1.05], [0.71, OLCEK0], [0.64, OLCEK0 * 0.95], [0.57, OLCEK0 * 0.9]] : [[1, OLCEK0], [1, OLCEK0 * 0.9], [1, OLCEK0 * 0.8], [1, OLCEK0 * 0.71], [0.9, OLCEK0 * 0.68], [0.8, OLCEK0 * 0.66]];
  let kad = 0, kadTaban = 0; const basamak = (k: number) => { kad = k; const [p, o] = KAD[k]; olcek = Math.max(0.5, o); if (post) post.olcek = olcek; const q = Math.max(Math.min(devicePixelRatio, 0.9), PR0 * p); if (Math.abs(q - pr) > 0.01) { pr = q; renderer.setPixelRatio(pr); } };
  let vw = innerWidth, vh = innerHeight;
  const fit = () => { if (innerWidth === vw && innerHeight === vh) return; vw = innerWidth; vh = innerHeight; if (!vw || !vh) return; camera.aspect = vw / vh; camera.updateProjectionMatrix(); renderer.setSize(vw, vh); }; // telefon yan çevrilince olay eski ölçüyle gelebiliyor: döngüde de bakılır
  addEventListener('resize', fit);

  // ---------- dünya ----------
  const G = new Ground(meta.grid, groundBuf);
  groundFx.on = FX; yuzFx.hafif = PHONE || qName === 'dusuk'; LITE.on = !FX; facadeFx.room = qName !== 'dusuk'; facadeFx.hq = facadeFx.room && !PHONE;
  const groundView = new GroundView(G); scene.add(groundView.group);
  const onTram = bedIndex(tramData); // ray yatağı ve peronlar: çizgi, ağaç, lamba, mobilya konmaz
  const roads = new Roads(roadsData, G, (x, z) => onTram(x, z, 0.15)); scene.add(roads.group);
  groundView.painter = makeRoadPainter(roads, Math.min(8, renderer.capabilities.getMaxAnisotropy()), fuelLots(cityData.fuel), patikaOku(patikaBuf)); groundView.res = [Q.mask, 192];
  const blds = new Buildings(bldBuf, meta.chunks, meta.look, meta.chunk, { grid: meta.grid, gh: groundBuf.slice(0, meta.grid.nx * meta.grid.nz * 2) }, (meta as unknown as { zones?: (string | number)[][] }).zones); scene.add(blds.group); blds.prepass = !PHONE;
  const uzakS = new UzakSehir(G, PHONE || qName === 'dusuk', PHONE ? Math.min(Q.fog, 5000) : Q.fog, blds.dolu, (meta as unknown as { asya?: [number, number][] }).asya); scene.add(uzakS.group);
  // köprü lambaları (yalnız ışık noktası): 35 m'de bir, iki yanda
  const kopru = (meta as unknown as { kopru?: KopruBilgi }).kopru || {}, bridgeLights: number[] = [...(kopru.lamba || [])]; // köprü modellerinin kendi lambaları
  for (const w of roads.ways) { if (!w.bridge || w.solid || !w.ys || w.code > 6) continue; for (let k = 3; k < w.pts.length / 2 - 1; k += 7) { if (w.model && w.cum[k] > w.model[0] && w.cum[k] < w.model[1]) continue; const dx = w.pts[2 * k + 2] - w.pts[2 * k], dz = w.pts[2 * k + 3] - w.pts[2 * k + 1], l = Math.hypot(dx, dz) || 1; for (const s of [-1, 1]) bridgeLights.push(w.pts[2 * k] - dz / l * (w.width / 2 + 0.6) * s, w.ys[k] + 6.5, w.pts[2 * k + 1] + dx / l * (w.width / 2 + 0.6) * s); } }
  { const dv = new DataView(treeBuf); let w = 0; const n = treeBuf.byteLength / 10, u8 = new Uint8Array(treeBuf); for (let i = 0; i < n; i++) { if (onTram(dv.getFloat32(i * 10, true), dv.getFloat32(i * 10 + 4, true), 1.3)) continue; if (w !== i) u8.copyWithin(w * 10, i * 10, i * 10 + 10); w++; } if (w < n) treeBuf = treeBuf.slice(0, w * 10); }
  roads.lamps = roads.lamps.filter((q) => !onTram(q[0], q[1], 0.9)); { const it = furnData.items, o: number[] = []; for (let i = 0; i < it.length; i += 5) if (!onTram(it[i + 1] / 10, it[i + 2] / 10, 0.8)) for (let q = 0; q < 5; q++) o.push(it[i + q]); furnData.items = o; }
  const props = new Props(treeBuf, roads.lamps, G, Q.trees, Q.lamps, bridgeLights, FX || (PHONE && qName !== 'dusuk')); scene.add(props.group);
  const sea = new Sea(PHONE, DOKU); scene.add(sea.mesh);
  const ponds = new Ponds(pondData, G, sea.still); scene.add(ponds.group);
  const cfTerms = (meta as unknown as { carferry?: Terminal[] }).carferry || []; // arabalı vapur iskeleleri
  const shore = new Shore(shoreData, G, Math.min(8, renderer.capabilities.getMaxAnisotropy()), cfTerms.map((q) => ({ x: q.x, z: q.z }))); scene.add(shore.group);
  const ferries = new Ferries(G, shoreData.piers, roads.ways.filter((w) => w.bridge).map((w) => w.pts), CarFerry.blocked(cfTerms)); scene.add(ferries.group);
  const seaTraffic = new SeaTraffic(G, ferries.nav, shoreData.piers, Q.cars > 50 ? 1.3 : Q.cars > 30 ? 1 : 0.6); scene.add(seaTraffic.group);
  const furniture = new Furniture(furnData.items, (x, z) => { const g = G.H(x, z); return g < 4 ? Math.max(g, shore.topAt(x, z)) : g; }, Q.cars > 50 ? 330 : Q.cars > 30 ? 260 : 190); scene.add(furniture.group);
  const city = new CityLife(cityData, (x, z) => { const g = G.H(x, z); return g < 4 ? Math.max(g, shore.topAt(x, z)) : g; }); scene.add(city.group);
  const galata = galataLower(kopru.galata); if (galata) scene.add(galata.group);
  const nightLights = new NightLights(nightData); scene.add(nightLights.group); // şerefe kandilleri, mahya, boğaz köprüsü ışıkları
  const env = new Env(scene, Q.shadows, Q.fog, PHONE, renderer, { shadowMap: HI ? 4096 : PHONE ? 1024 : 2048, shadowExt: HI ? 150 : 90 }); // yansımalar gökyüzünden üretilir
  const walls = new Walls(); blds.onCollidersChanged = () => { wallsDirty = true; }; let wallsDirty = false;

  // ---------- oyun ----------
  const input = new Input($('wheel'), $('steerzone'), $('gas'), $('brake'), $('hb'), $('horn'));
  const audio = new Audio();
  const car = new Car(G, roads, walls, Q.lights); scene.add(car.obj, car.groundFx);
  car.extraGround = (x, z) => shore.topAt(x, z); car.paved = (x, z) => G.kindAt(x, z) === KIND_PLAZA || shore.topAt(x, z) > -1e8 || city.paved(x, z);
  car.obj.traverse((o) => { const m = (o as THREE.Mesh).material; for (const q of Array.isArray(m) ? m : m ? [m] : []) q.userData.hareket = 1; }); const heroOnce = new THREE.Matrix4(); let heroVar = false; // oyuncu arabasının kendi hareketi: hareket bulanıklığında net kalır
  const signals = new Signals(roads, G, scene); signals.solid = (x, z) => blds.solidAt(x, z);
  const traffic = new Traffic(roads, G, signals, scene, Q.cars, Q.peds, Q.park, HI, fleetRemote(DATA + 'people/figures.bin')); traffic.cam = camera;
  const texReady = loadSurfaces(DOKU, MAP + 'basis/', renderer, PHONE ? 512 : 1024, HI ? 1024 : 512);
  const skyReady = env.loadSky(DOKU); let uzak: UzakGolge | null = null; const sehirReady = sehirYukle(DOKU, PHONE, meta.grid, G.h).then((y) => { if (y && QS.get('uzak') !== '0') { const k = OU.uGokK.value; uzak = new UzakGolge(renderer, y, { x0: k.x, z0: k.y, w: 1 / k.z, h: 1 / k.w }, PHONE); } });
  // insanlar: iskeletli gerçekçi modeller. Yürüyenler trafikte, yerinde duranlar (satıcı, oltacı, oturan) spots'ta
  const seatN = PHONE ? 22 : qName === 'dusuk' ? 26 : HI ? 80 : 50, crowd = new Crowd({ phone: PHONE, low: !PHONE && qName === 'dusuk', hi: HI, base: DATA + 'people/', basis: MAP + 'basis/', after: texReady, rows: Q.peds + seatN + 8 }, renderer), spots = new Spots(crowd, seatN, HI ? 170 : PHONE ? 90 : 130); spots.solid = (x, z) => blds.solidAt(x, z); scene.add(crowd.group);
  traffic.folk = crowd; spots.sources.push((x, z, r, out) => furniture.people(x, z, r, out)); const crowdFar = HI ? 230 : PHONE ? 130 : 180;
  const minimap = new Minimap($<HTMLCanvasElement>('minimap'), roads, G, pondData.ponds, PHONE); car.dash.setNav($<HTMLCanvasElement>('minimap'));
  const toast = (t: string, ms = 1800) => { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout((toast as unknown as { h: number }).h); (toast as unknown as { h: number }).h = window.setTimeout(() => el.classList.remove('on'), ms); };
  const carFerry = new CarFerry(cfTerms, ferries, (x, z) => Math.max(G.H(x, z), shore.topAt(x, z))); scene.add(carFerry.group);
  carFerry.onToast = toast; carFerry.onHorn = () => audio.ferryHorn(0.9);
  city.onToast = toast; city.onRepair = () => { car.repair(); audio.chime(); }; const mapPins = carFerry.pins.concat(city.pins);
  $('b-ferry').onclick = () => { audio.start(); carFerry.board(car); };
  let shake = 0, camKx = 0, camKz = 0; // çarpınca kamera sarsılır ve darbenin yönünde itilir
  const skid = new SkidFx(); scene.add(skid.group); const spray = new Spray(PHONE ? 160 : FX ? 520 : 260); scene.add(spray.points); let rear: RearView | null = null; // dikiz aynası (bilgisayarda, sürücü kamerasında)
  const groundAt = (x: number, z: number) => { const g = G.H(x, z); return g < 4 ? Math.max(g, shore.topAt(x, z)) : g; };
  const floorAt = (x: number, z: number) => { const g = groundAt(x, z), d = roads.deckAt(x, z, car.y + 3); return d !== null && d > g - 0.5 ? d : g; }; // köprüdeyken güverte
  const crashFx = new CrashFx(floorAt); scene.add(crashFx.group);
  const buzz = (ms: number) => { try { if (document.body.classList.contains('touch')) navigator.vibrate?.(ms); } catch { /* */ } };
  const CAR_PAINT = '#24497f';
  car.onHit = (p, info) => {
    shake = Math.min(1, shake + 0.3 + p * 0.8);
    if (!info) { audio.bump(p); return; }
    // ses: sac ezilmesi (araç, duvar, direk), boğuk darbe (devrilen nesne, yere iniş), cam
    if (info.kind === 'soft' || info.kind === 'land') audio.bump(p); else audio.crash(info.kind === 'wall' ? p * 0.9 : p);
    if (info.glass) audio.glass(Math.min(1, 0.5 + p * 0.6));
    const k = Math.min(0.7, info.dv * 0.04); camKx += info.nx * k; camKz += info.nz * k;
    if (info.kind !== 'land' && info.dv > 2.2) {
      crashFx.burst(info.x, info.y, info.z, -info.nx, -info.nz, Math.min(1, info.dv / 14), CAR_PAINT, info.glass);
      if (info.dv > 5) for (let i = 0; i < 3; i++) skid.puff(info.x + (Math.random() - 0.5), info.y + 0.2 + Math.random() * 0.5, info.z + (Math.random() - 0.5), 0.62); // toz
    }
    buzz(Math.round(20 + p * 90));
  };
  car.onPart = (what, x, y, z, dx, dz) => {
    if (what !== 'lamp') crashFx.part(what, x, y, z, dx * 2.5 + car.vx * 0.55, 1.4, dz * 2.5 + car.vz * 0.55, car.yaw + (dx * car.fwd[0] + dz * car.fwd[1] < 0 ? Math.PI : 0), what === 'hub' ? 0x9a9da2 : CAR_PAINT);
    else for (let i = 0; i < 5; i++) crashFx.piece(x, y, z, dx * 2 + (Math.random() - 0.5) * 3 + car.vx * 0.5, 1 + Math.random() * 2, dz * 2 + (Math.random() - 0.5) * 3 + car.vz * 0.5, 0.05, 0.03, 0.05, 0xe9e2cf, 4);
    audio.clatter(0.8);
  };
  const explore = new Explore(roads, meta.landmarks, { chip: $('explore'), card: $('card'), cardTitle: $('card-title'), cardText: $('card-text'), chime: () => audio.chime() });
  car.onSplash = () => { audio.splash(); toast('Denize düştün!\nYola geri alınıyorsun', 1600); };
  traffic.onMeow = () => audio.meow(1);
  // trafik ve yayaların oyuncuya dönük etkileri: sesler (uzaklığa göre), çarpışma parçaları, duman
  const heard = (x: number, z: number, r: number) => { const d = Math.hypot(x - car.x, z - car.z); return d >= r ? 0 : Math.pow(1 - d / r, 1.6); };
  traffic.sights = (meta.landmarks as { x: number; z: number }[]).map((l) => [l.x, l.z, 130]);
  const streetThings = (x: number, z: number, out: PropHit[]) => { furniture.query(x, z, out); props.query(x, z, out); city.query(x, z, out); signals.query(x, z, out); };
  traffic.obstAt = (x, z, out) => { streetThings(x, z, out as PropHit[]); tramLine.query(x, z, out as PropHit[]); spots.near2(x, z, out); };
  /** arabaya değebilecek yol kenarı nesneleri; köprüdeyken aşağıdaki sokağın nesneleri sayılmaz */
  const thingsAt = (x: number, z: number, y: number, out: PropHit[]) => { out.length = 0; tramLine.query(x, z, out); if (y - groundAt(x, z) < 2.2) { streetThings(x, z, out); events.query(x, z, out); } return out; };
  car.freeAt = (x, z, y) => traffic.free(x, z, y) && !walls.push(x, z, 1.2, y) && !thingsAt(x, z, y, []).some((o) => o.solid && Math.hypot(o.x - x, o.z - z) < o.r + 1.5);
  traffic.extras = carFerry.cars.concat(city.cars); traffic.setStops(furniture.stops()); traffic.wallPush = (x, z, r, y) => walls.push(x, z, r, y); traffic.wallRay = (x0, z0, x1, z1, y) => walls.ray(x0, z0, x1, z1, y);
  traffic.onSound = (type, x, z, v) => {
    if (type === 'honk') audio.honk(0, heard(x, z, 150)); else if (type === 'honk1') audio.honk(1, heard(x, z, 170)); else if (type === 'bip') audio.honk(2, heard(x, z, 120)); else if (type === 'air') audio.honk(3, heard(x, z, 200));
    else if (type === 'door') audio.door(heard(x, z, 60) * v); else if (type === 'alarm') audio.alarm(heard(x, z, 110)); else if (type === 'shout') audio.shout(heard(x, z, 45), v); else if (type === 'crash') { const k = heard(x, z, 160); if (k > 0.02) audio.crash(k * v); }
  };
  traffic.onCrash = (x, y, z, nx, nz, power, col, glass) => { if (Math.hypot(x - car.x, z - car.z) > 160) return; crashFx.burst(x, y, z, nx, nz, power, col, glass); if (glass) audio.glass(heard(x, z, 90)); if (power > 0.6 && glass) crashFx.part('bumper', x, y - 0.1, z, nx * 3, 1.6, nz * 3, Math.atan2(nx, nz), col); if (power > 0.3) for (let i = 0; i < 2; i++) skid.puff(x + (Math.random() - 0.5), y + 0.3, z + (Math.random() - 0.5), 0.62); };
  traffic.onPuff = (x, y, z, shade) => skid.puff(x, y, z, shade); traffic.onSpray = (x, y, z, vx, vz, kind, amt) => spray.emit(x, y, z, vx, vz, kind, amt * (PHONE ? 0.35 : 0.7));
  // sokak olayları: kaza, yol çalışması, arızalı araç
  const events = new StreetEvents(roads, G, traffic, Q.cars > 30 ? 2 : 1); scene.add(events.group);
  props.onLamp = (x, z) => { audio.crash(0.85); audio.clatter(1); crashFx.spark(x, G.H(x, z) + 0.6, z, car.vx, car.vz, 18, 6); };
  traffic.onPedHit = (speed, pitch) => { audio.thud(Math.min(1, 0.4 + speed / 20)); audio.shout(0.9, pitch); shake = Math.min(1, shake + 0.2 + speed * 0.012); car.vx *= 0.975; car.vz *= 0.975; buzz(40); };
  // sokak hayatı: tramvaylar, martılar, simitçiler
  const tramLine = new TramLine(tramData, G, !FX); scene.add(tramLine.group); car.tramDeck = (x, z, ref) => tramLine.deckAt(x, z, ref); tramLine.onKnock = (v) => { audio.clatter(Math.min(1, 0.4 + v / 25)); };
  const trams = new TramFleet(tramLine, tramData, G, renderer, qName === 'dusuk' ? 0 : PHONE ? 42 : 105); scene.add(trams.group);
  // gece: sokak lambaları, tramvay direkleri, farlar ve tepe lambaları çevreyi gerçekten aydınlatır
  const isik = post ? new IsikHaritasi(renderer, PHONE) : null;
  if (isik) { isik.ekle(props.poolMesh, 'lamba', [1, 0.68, 0.38], 6.6, 17, 1.8); isik.ekle(tramLine.pool, 'lamba', [1, 0.72, 0.43], 6.9, 17, 1.6); isik.ekle(traffic.beamMesh, 'far', [1, 0.94, 0.82], 0.68, 34, 3.5, 1.9); isik.ekle(trams.beam, 'far', [1, 0.95, 0.86], 0.95, 38, 4.2, 0.4); isik.ekle(traffic.flashMesh, 'cakar', [1, 1, 1], 2.1, 14, 1.4); if (car.headlight) car.groundFx.layers.disableAll(); }
  const gulls = new Gulls(G, Q.cars > 50 ? 34 : Q.cars > 30 ? 24 : 14); scene.add(gulls.mesh);
  const spreads: Spread[] = []; // simit arabaları, çay bahçeleri
  { const spots: number[][] = [], flagSpots: number[][] = [];
    for (const p of shoreData.piers) { const x = p.x + p.ox * (QW - 5) - p.oz * 15, z = p.z + p.oz * (QW - 5) + p.ox * 15; spots.push([x, Math.max(G.H(x, z), shore.topAt(x, z)), z, Math.atan2(-p.ox, -p.oz)]); }
    for (const L of meta.landmarks as { x: number; z: number }[]) { const n = roads.nearest(L.x, L.z, 170, (w) => w.code >= 3 && w.code <= 7 && !w.bridge); if (!n) continue; const s = (L.x - n.px) * -n.dz + (L.z - n.pz) * n.dx > 0 ? 1 : -1, off = roads.halfAt(n.w, n.k, n.t) + 1.9, x = n.px - n.dz * s * off, z = n.pz + n.dx * s * off; spots.push([x, G.H(x, z), z, Math.atan2(n.dz * s, -n.dx * s)]); { const fx = x + n.dx * 4.5, fz = z + n.dz * 4.5; flagSpots.push([fx, G.H(fx, fz), fz, 0.9]); } }
    spreads.push(simitCarts(spots)); scene.add(flagPoles(flagSpots, windU));
    // çay bahçeleri (iskelelerin öbür yanında) ve Galata Köprüsü'nde oltacılar
    spreads.push(teaGardens(shoreData.piers.map((p) => { const x = p.x + p.ox * (QW - 6.5) + p.oz * 19, z = p.z + p.oz * (QW - 6.5) - p.ox * 19; return [x, Math.max(G.H(x, z), shore.topAt(x, z)), z, Math.atan2(-p.oz, p.ox)]; })));
    scene.add(anglers(kopru.galata)); for (const q of spreads) scene.add(q.mesh); }
  const pigeons = new Pigeons(G, roads); scene.add(pigeons.mesh); pigeons.onFlush = () => audio.flutter(1);
  const pigeons2 = new Pigeons(G, roads, true); scene.add(pigeons2.mesh); pigeons2.onFlush = () => audio.flutter(0.8);
  // yaşayan dünya: sokak üstünden geçen kuş sürüleri, dökülen yapraklar, yağmur sıçraması, gökte uçak
  const flocks = new BirdFlocks(G, Q.cars > 50 ? 60 : Q.cars > 30 ? 42 : 24); scene.add(flocks.mesh); flocks.onLaunch = (d, crow) => { if (d < 90) { if (crow) audio.caw(1 - d / 110); else audio.flutter(0.5); } };
  const leaves = new Leaves(floorAt, Q.cars > 50 ? 150 : Q.cars > 30 ? 90 : 50); scene.add(leaves.mesh);
  { const cells = new Set<number>(), T = props.trees, n = props.nTrees; for (let i = 0; i < n; i++) cells.add(Math.floor(T[i * 4] / 16) * 100003 + Math.floor(T[i * 4 + 1] / 16)); leaves.hasTree = (x, z) => cells.has(Math.floor(x / 16) * 100003 + Math.floor(z / 16)); }
  const splashes = new Splashes(floorAt, PHONE ? 60 : 160); scene.add(splashes.mesh);
  const airliner = new Airliner(); scene.add(airliner.group);
  trams.blocked = (x, z, y) => (Math.hypot(car.x - x, car.z - z) < 2.6 && Math.abs(car.y - y) < LEVEL) || traffic.near(x, z, 2.1, y);
  trams.setSignals(signals.list, (n, dx, dz) => signals.stateDir(n, dx, dz));
  trams.onBell = (d) => audio.tramBell(Math.max(0.15, 1 - d / 170));
  { // yaya kalabalığı: İstiklal Caddesi boyunca ve çarşılarda (çarşı yerleri tools/prep.mjs'teki tezgâh bölgeleriyle aynı)
    const MK = [[3823, 3649, 240], [2215, -2190, 175], [-700, 760, 300], [-800, 1150, 260], [-126, -1194, 135], [3151, -299, 155], [3990, -2660, 100]], IST = [[495, -1447], [-90, -1137], [-143, -1111], [-395, -550]];
    const dIst = (x: number, z: number) => { let m = 1e9; for (let i = 0; i + 1 < IST.length; i++) { const [ax, az] = IST[i], [bx, bz] = IST[i + 1], l2 = (bx - ax) ** 2 + (bz - az) ** 2, t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / l2)); m = Math.min(m, Math.hypot(x - ax - (bx - ax) * t, z - az - (bz - az) * t)); } return m; };
    traffic.crowd = { near: (x, z) => dIst(x, z) < 230 || MK.some(([a, b, r]) => Math.hypot(x - a, z - b) < r + 190), in: (x, z) => dIst(x, z) < 16 || MK.some(([a, b, r]) => Math.hypot(x - a, z - b) < r) }; }
  gulls.follow = () => (ferries.group.children as { position: { x: number; z: number } }[]).concat(carFerry.hulls);
  ferries.onHorn = (x, z) => { const d = Math.hypot(x - car.x, z - car.z); if (d < 900) audio.ferryHorn(Math.max(0.12, 1 - d / 900)); };
  let gullT = 4, chirpT = 6, hornT = 15, hornHold = 0;

  const spawn: { x: number; z: number; yaw: number; y?: number } = meta.spawns.find((s) => s.id === (QS.get('spawn') || 'eminonu')) || meta.spawns[0];
  let hour0 = parseFloat(QS.get('hour') || '');
  { const [ax, az, ay, h0, hr] = (resume || QS.get('at') || '').split(',').map(Number); if (Number.isFinite(ax) && Number.isFinite(az)) { spawn.x = ax; spawn.z = az; spawn.yaw = ay || 0; if (Number.isFinite(h0)) spawn.y = h0; if (hr >= 0) hour0 = hr; }
  else { const n = roads.nearest(spawn.x, spawn.z, 8, (w) => w.code <= 7 || w.code === 9), w = n?.w; // hazır başlangıç yerleri yolun orta çizgisinde: arabayı sağ şeridin ortasına al (tramvay caddesinde yeri zaten kenarda)
    if (n && w && w.code !== 9) { const dir = w.oneway || Math.sin(spawn.yaw) * n.dx + Math.cos(spawn.yaw) * n.dz >= 0 ? 1 : -1, s = w.cum[n.k] + (w.cum[n.k + 1] - w.cum[n.k]) * n.t, p = roads.pose(w, dir === 1 ? s : w.len - s, dir, roads.laneAt(w, 0)); spawn.x = p.x; spawn.z = p.z; spawn.yaw = Math.atan2(p.dx, p.dz); spawn.y = p.y + 0.5; } } }
  car.place(spawn.x, spawn.z, spawn.yaw, spawn.y);

  // landmark modelleri arka planda
  // simge yapılar: İstanbul 3D v2 haritasının modelleri (yakındaki karolar)
  const monuments = new LandmarkTiles(DATA + 'lm/', Q.far + 500, PHONE ? 3600 : qName === 'dusuk' ? 2600 : 7000, (x, z) => roads.deckOver(x, z, 2.5)); scene.add(monuments.group); monuments.onWalls = () => { wallsDirty = true; };

  // ---------- arayüz ----------
  if (matchMedia('(pointer:coarse)').matches) document.body.classList.add('touch');
  addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') document.body.classList.add('touch'); audio.start(); }, { capture: true });
  addEventListener('keydown', () => audio.start(), { capture: true });
  let camMode = 0; const CAMS = ['Takip', 'Uzak', 'Sürücü'];
  const weathers: Weather[] = ['acik', 'bulutlu', 'yagmur', 'sis'];
  const wIcon: Record<Weather, string> = { acik: '🌤', bulutlu: '☁︎', yagmur: '🌧', sis: '🌫' };
  const nextWeather = () => { const w = weathers[(weathers.indexOf(env.weather) + 1) % weathers.length]; env.setWeather(w); $('b-weather').textContent = wIcon[w]; toast(`Hava: ${WEATHER_TR[w]}`); };
  env.onWeather = (w) => { $('b-weather').textContent = wIcon[w]; toast(`Hava değişiyor: ${WEATHER_TR[w]}`, 2200); };
  env.onThunder = (delay) => { window.setTimeout(() => audio.thunder(1.2 - delay * 0.22), delay * 1000); };
  env.auto = !QS.get('weather') && QS.get('auto') !== '0';
  // saat düğmesi: sabah → öğle → gün batımı → gece
  const TIMES: [number, string, string][] = [[8, 'Sabah', '🌅'], [14, 'Öğle', '☀️'], [18.3, 'Gün batımı', '🌇'], [22, 'Gece', '🌙']];
  const timeIcon = () => { const h = env.hour; $('b-time').textContent = h >= 19.2 || h < 6.5 ? '🌙' : h >= 17.5 ? '🌇' : h < 10 ? '🌅' : '☀️'; };
  const nextHour = () => { const h = env.hour; const nx = TIMES.find(([t]) => t > h + 0.4) || TIMES[0]; env.hour = nx[0]; timeIcon(); toast(`${nx[1]} · ${env.hourText()}`, 1100); };
  const nextCam = () => { camMode = (camMode + 1) % CAMS.length; toast(`Kamera: ${CAMS[camMode]}`, 900); };
  $('b-weather').onclick = nextWeather; $('b-time').onclick = nextHour; $('b-cam').onclick = nextCam;
  $('b-reset').onclick = () => { if (!carFerry.active) car.resetToRoad(); };
  { // hareket bulanıklığı: açık / kapalı (seçim saklanır)
    const b = $('b-mb'); if (!post) b.hidden = true; else { const P0 = post.perde; let on = true; try { on = localStorage.getItem('drv2_mb') !== '0'; } catch { /* */ } if (QS.has('mb')) on = QS.get('mb') !== '0'; const uy = () => { post.perde = on ? P0 : 0; b.classList.toggle('kapali', !on); }; uy();
      b.onclick = () => { on = !on; try { localStorage.setItem('drv2_mb', on ? '1' : '0'); } catch { /* */ } uy(); toast(`Hareket bulanıklığı: ${on ? 'açık' : 'kapalı'}`, 1100); }; } }
  // hata notu: o anın görüntüsü (yalnız 3B sahne, en çok 1280 px JPEG) + konum, saat, hava
  const notes = new Notes(() => {
    draw(); const src = renderer.domElement, k = Math.min(1, 1280 / src.width), c = document.createElement('canvas');
    c.width = Math.round(src.width * k); c.height = Math.round(src.height * k); c.getContext('2d')!.drawImage(src, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', 0.72);
  }, () => ({ x: car.x, y: car.y, z: car.z, yaw: car.yaw, hour: env.hour, hourText: env.hourText(), weather: env.weather, quality: qAuto ? 'oto' : qName, street: $('street').textContent || '', speed: car.speed, spawn: QS.get('spawn') || '' }), toast);
  notes.onOpen = (on) => { input.release(); audio.pause('not', on); }; // pencere açıkken oyun durur, ses susar
  $('b-sound').onclick = () => { audio.start(); audio.setMuted(!audio.muted); $('b-sound').textContent = audio.muted ? '🔇' : '🔊'; };
  const qLabels: Record<string, string> = { oto: 'Oto', dusuk: 'Düşük', orta: 'Orta', yuksek: 'Yüksek' };
  $('b-q').textContent = qAuto ? 'Oto' : qLabels[qName];
  /** sayfayı yeniden açar; oyun aynı yerden sürer */
  const restart = () => { if (!carFerry.active) try { sessionStorage.setItem('drv2_yer', [...[car.x, car.z, car.yaw, car.y, env.hour].map((v) => v.toFixed(2)), env.weather].join(',')); } catch { /* */ } location.reload(); };
  $('b-q').onclick = () => {
    const order = ['oto', 'dusuk', 'orta', 'yuksek']; const cur = qAuto ? 'oto' : qName; const nx = order[(order.indexOf(cur) + 1) % order.length];
    try { localStorage.setItem('drv2_q', nx); } catch { /* */ }
    if (QS.has('q')) { QS.delete('q'); const rest = QS.toString(); history.replaceState(null, '', location.pathname + (rest && '?' + rest)); } // adresteki kalite düğmeyi geçersiz kılmasın
    toast(`Kalite: ${qLabels[nx]} — yeniden yükleniyor`, 1200); setTimeout(restart, 700);
  };
  $('minimap').onclick = () => $('minimap').classList.toggle('big');
  input.onKey = (k) => {
    if (notes.open) return; // not yazılırken oyunun kısayolları çalışmaz
    if (k === 'n') { notes.take(); return; }
    if (k === 'e' || k === 'enter') { carFerry.board(car); return; }
    if (carFerry.active) { if (k === 'c') nextCam(); else if (k === 't') nextHour(); else if (k === 'y') nextWeather(); return; } // vapurdayken yola dönülmez
    if (k === 'c') nextCam(); else if (k === 'r') car.resetToRoad(); else if (k === 't') nextHour(); else if (k === 'y') nextWeather(); else if (k === 'm') $('minimap').classList.toggle('big');
  };
  if (hour0 >= 0) env.hour = hour0 % 24;
  timeIcon();
  { const w = (resume.split(',')[5] || QS.get('weather')) as Weather; if (weathers.includes(w)) { env.setWeather(w); env.rainAmt = w === 'yagmur' ? 1 : 0; $('b-weather').textContent = wIcon[w]; } }

  // sisin ötesinde kalan parça zaten seçilmez: hiç çizilmez (açık havada 1-2 km, siste 260 m)
  const box = new THREE.Box3(), farAway = (o: THREE.Object3D, x: number, z: number, r: number, m = 1e9) => { o.visible = Math.hypot(x - camera.position.x, z - camera.position.z) - r < Math.min(m, env.fog.far); };
  const cullFar = () => {
    for (const g of [shore.group, blds.group]) for (const o of g.children) if (!(o as THREE.InstancedMesh).isInstancedMesh) { const s: THREE.Sphere = (o.userData.far ??= box.setFromObject(o).getBoundingSphere(new THREE.Sphere())); farAway(o, s.center.x, s.center.z, s.radius, Q.far + 700); }
    for (const g of [ferries.group, seaTraffic.group, carFerry.group]) for (const o of g.children) if (!(o as THREE.InstancedMesh).isInstancedMesh) farAway(o, o.position.x, o.position.z, 70);
  };
  // ---------- ilk yükleme: çevre hazır olana kadar bekle ----------
  // gölgelendiriciler önceden hazırlanır (ekran kartı bunu arka planda yapar): yağmur, gece, çarpma ya da yeni bir araç ilk göründüğünde oyun takılmasın
  const prepare = () => { if (post) renderer.setRenderTarget(post.view); const p = renderer.extensions.has('KHR_parallel_shader_compile') ? renderer.compileAsync(scene, camera) : renderer.compile(scene, camera); renderer.setRenderTarget(null); return p; };
  env.update(0, camera.position, car.obj.position); void prepare();
  const warm = async () => {
    for (let i = 0; i < 60; i++) {
      const left = groundView.update(car.x, car.z, Q.groundNear, Q.far + 400, 40);
      blds.update(car.x, car.z, Q.near, Q.far, Q.detail);
      monuments.update(car.x, car.z);
      if (!left && !blds.busy && !monuments.loading && i > 3) break;
      ltext.textContent = 'Binalar kuruluyor…'; lbar.style.width = `${(7 + Math.min(1, i / 20)) / 8 * 100}%`;
      await wait(60);
    }
    walls.rebuild([...blds.colliders.values(), ...monuments.segs, tramLine.segs, roads.rails, ponds.segs]); wallsDirty = false;
    car.place(spawn.x, spawn.z, spawn.yaw, spawn.y);
  };
  await warm(); await Promise.race([Promise.all([texReady, skyReady, sehirReady, prepare()]), wait(9000)]);
  props.update(car.x, car.z, 260, 300); furniture.update(car.x, car.z); tramLine.update(car.x, car.z, Q.far, renderer); for (const q of spreads) q.update(car.x, car.z);
  $('loading').classList.add('done'); void blds.uzak().then((k) => uzakS.kur(k));
  toast(PHONE || document.body.classList.contains('touch') ? 'Sağda gaz/fren, solda sürükle: direksiyon' : 'W A S D ile sür', 3500);

  // ---------- kamera ----------
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(); let camInit = false;
  let camYaw = 0, camY = 0, camLookY = 0, camPull = 1, vSm = 0, laS = 0, shakeT = 0, ferryK = 0, aSm = 0, camRoll = 0; const fV = new THREE.Vector3();
  /** kameranın baktığı yönde (900 m) su var mı: yoksa kuru havada ekran yansıması hiç hesaplanmaz */
  let suT = 0; const suVar = () => { const p = camera.position, d = camera.getWorldDirection(fV), l = Math.hypot(d.x, d.z) || 1, fx = d.x / l, fz = d.z / l; for (const r of [15, 40, 80, 140, 220, 330, 480, 680, 900]) for (let k = -4; k <= 4; k++) { const a = k * 0.2, c = Math.cos(a), s = Math.sin(a); if (G.kindAt(p.x + (fx * c - fz * s) * r, p.z + (fz * c + fx * s) * r) === 1) return true; } return false; };
  const updateCamera = (dt: number) => {
    const [fx, fz] = car.rfwd; const v = car.speed; const cx = car.rx, cy = car.ry, cz = car.rz;
    let dist = 6.3, h = 2.05, look = 1.1; // alçak ve yakın takip: yol kameranın altından akar, hız hissedilir
    if (camMode === 1) { dist = 14; h = 5.5; look = 1.2; }
    car.inside = camMode === 2 && !carFerry.active; { const nr = car.inside ? 0.1 : 0.3; if (camera.near !== nr) { camera.near = nr; camera.updateProjectionMatrix(); } }
    const tallScreen = camera.aspect < 0.8; if (tallScreen) { dist *= 1.25; h *= 1.25; } // dik telefon: biraz geriden, geniş açı
    vSm += (v - vSm) * (1 - Math.exp(-dt * 3)); aSm += (car.aLong - aSm) * (1 - Math.exp(-dt * 3.5));
    if (camMode === 2) {
      // sürücü gözü: soldaki koltuktan, ön panel ve direksiyonla birlikte. Gövdeyle birlikte eğilir; gaz ve frende baş hafifçe geri/ileri gider
      const nod = THREE.MathUtils.clamp(aSm * 0.01, -0.08, 0.06), E = COCKPIT.eye; car.obj.updateMatrixWorld(true);
      camPos.set(E[0], E[1] + Math.abs(nod) * 0.1, E[2] - nod); car.shellToWorld(camPos); camLook.set(E[0] - laS * 0.55, E[1] - 1.05 - nod * 5, E[2] + 20); car.shellToWorld(camLook);
      { const la = THREE.MathUtils.clamp(car.yawRate * 9, -7, 7) * Math.min(1, v / 6); laS += (la - laS) * (1 - Math.exp(-dt * 4)); } camInit = false;
    } else {
      // arkadan takip: kamera arabaya sabit uzaklıkta kalır, yalnız yönü gecikmeyle döner (araba ekranda ileri geri oynamaz)
      const useV = car.vLong > 0 ? 0.5 * THREE.MathUtils.smoothstep(v, 3, 9) : 0, vy = Math.atan2(car.vx, car.vz);
      const dirYaw = Math.atan2(fx * (1 - useV) + Math.sin(vy) * useV, fz * (1 - useV) + Math.cos(vy) * useV);
      const tgtY = cy + h + vSm * 0.02;
      if (!camInit) { camYaw = dirYaw; camY = tgtY; camLookY = cy + look; camPull = 1; laS = 0; camInit = true; }
      let dy = dirYaw - camYaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); camYaw += dy * (1 - Math.exp(-dt * 4.8));
      // ağırlık hissi: hızlanırken araba kameradan uzaklaşır, frende kamera arabaya yaklaşır
      const D = dist + Math.min(2.2, vSm * 0.055) + THREE.MathUtils.clamp(aSm * 0.07, -0.6, 0.55), wx = cx - Math.sin(camYaw) * D, wz = cz - Math.cos(camYaw) * D;
      // kamera binanın içine girmesin: arabadan geriye doğru duvar varsa yaklaş (yumuşak geçişle)
      let f = 1; for (let k = 1; k <= 8; k++) { const q = k / 8; if (walls.push(cx + (wx - cx) * q, cz + (wz - cz) * q, 0.6, cy + h - 0.6)) { f = Math.max(0.25, (k - 1) / 8); break; } }
      camPull += (f - camPull) * (1 - Math.exp(-dt * (f < camPull ? 14 : 2.5)));
      const px = cx + (wx - cx) * camPull, pz = cz + (wz - cz) * camPull;
      // yükseklik: arabayı yumuşak izler, zeminin içine girmez
      camY += (Math.max(tgtY, G.H(px, pz) + 1.2) - camY) * (1 - Math.exp(-dt * 7));
      camPos.set(px, camY, pz);
      // viraja doğru bak: dönüş hızına göre bakış noktası içe kayar
      const la = THREE.MathUtils.clamp(car.yawRate * 2.2, -3, 3) * Math.min(1, v / 8); laS += (la - laS) * (1 - Math.exp(-dt * 5));
      camLookY += (cy + look - camLookY) * (1 - Math.exp(-dt * 10));
      camLook.set(cx + fx * 4 + fz * laS, camLookY, cz + fz * 4 - fx * laS);
    }
    // arabalı vapurda: kamera vapuru izler (takip kamerasından yumuşak geçiş)
    ferryK = THREE.MathUtils.clamp(ferryK + (carFerry.active ? dt / 1.2 : -dt / 1.4), 0, 1);
    if (ferryK > 0) { const k = ferryK * ferryK * (3 - 2 * ferryK), fc = carFerry.cam; camPos.lerp(fV.set(fc.x, fc.y, fc.z), k); camLook.lerp(fV.set(fc.lx, fc.ly, fc.lz), k); }
    camera.position.copy(camPos); camera.lookAt(camLook);
    // darbe: kamera çarpmanın yönünde itilir, geri gelir; virajda gövdeyle birlikte hafifçe yatar
    { const kd = Math.exp(-dt * 6.5); camKx *= kd; camKz *= kd; if (camMode !== 2) { camera.position.x += camKx; camera.position.z += camKz; }
      camRoll += (THREE.MathUtils.clamp(car.yawRate * car.vLong * 0.0022, -0.028, 0.028) - camRoll) * (1 - Math.exp(-dt * 4)); camera.rotation.z += camRoll * (1 - ferryK); }
    // sarsıntı: çarpma (söner) + yol dışında hafif titreme (rastgele değil, dalgalı: görüntü kırpışmaz)
    shake *= Math.exp(-dt * 5); shakeT += dt; const buzz = THREE.MathUtils.smoothstep(v, 16, 46) * (car.airborne ? 0 : 1), sk = shake * 0.22 + car.offroad * Math.min(1, v / 10) * 0.02 + buzz * 0.011; // hız arttıkça yol titreşimi kameraya geçer
    if (sk > 0.002) { camera.position.x += Math.sin(shakeT * 53) * sk * 0.5; camera.position.y += Math.sin(shakeT * 41 + 1.3) * sk * 0.5; camera.rotation.z += Math.sin(shakeT * 37 + 0.6) * sk * 0.03; }
    const fov = (camMode === 2 ? 60 : 55) + (tallScreen ? 16 : 0) + Math.min(19, vSm * 0.4) + THREE.MathUtils.clamp(aSm * 0.3, -2.2, 3); if (Math.abs(camera.fov - fov) > 0.05) { camera.fov += (fov - camera.fov) * Math.min(1, dt * 3); camera.updateProjectionMatrix(); }
  };

  // telefon belleği başka uygulamaya verince görüntü kesilir (siyah ekran): dokununca aynı yerden yeniden açılır
  let stopped = false;
  renderer.domElement.addEventListener('webglcontextlost', (e) => {
    e.preventDefault(); stopped = true; audio.pause('görüntü', true);
    const L = $('loading'); L.classList.remove('done'); ltext.textContent = 'Görüntü kesildi. Devam etmek için dokun.'; lbar.style.width = '0';
    L.onclick = restart;
  });

  // ---------- döngü ----------
  let acc = 0, lastNow = 0, dtS = 1 / 60; const FIX = 1 / 120;
  const propHits: PropHit[] = []; let brokenT = 0, smokeT = 0, sparkT = 0; const dmgEl = $('dmg');
  let cap: '' | 'dene' | 'kilitli' | 'yok' = '', capN = 0, ftAvg = 16, adaptT = 0, lodT = 0, hudT = 0, t = 0, raiseT = post ? 99 : 0, dropT = 99, prCeil = 9, slowN = 0;
  const kmh = $('kmh'), gearEl = $('gear'), clockEl = $('clock'), streetEl = $('street'), ferryBtn = $('b-ferry');
  const IDLE = { throttle: 0, brake: 0, steer: 0, handbrake: false, horn: false };
  const frame = (now: number) => {
    if (stopped) return; requestAnimationFrame(frame); // sıradaki kare önce istenir: bu karede bir hata çıksa bile oyun donup kalmaz
    if (notes.open) { lastNow = 0; return; }
    // kare süresi: ekranın yenileme zamanından alınır ve hafifçe süzülür (ölçüm titremesi görüntüye yansımasın); gerçek takılmada ham değer kullanılır
    const dtRaw = Math.min(0.1, lastNow ? Math.max(0.001, (now - lastNow) / 1000) : 1 / 60); lastNow = now;
    if (Math.abs(dtRaw - dtS) > dtS * 0.6) dtS = dtRaw; else dtS += (dtRaw - dtS) * 0.12;
    const dt = dtS; t += dt;
    input.update(dt); gor.kare++;
    acc += dt; let n = 0; const obstacles = trams.obstacles.length ? traffic.obstacles.concat(trams.obstacles) : traffic.obstacles;
    // yol kenarı nesneleri (mobilya, ağaç, direk): arabanın çevresindekiler
    thingsAt(car.x, car.z, car.y, propHits);
    const riding = carFerry.update(dt, t, car), ctl = riding ? IDLE : input.c; // vapurdayken araba vapurun elinde: fizik durur
    if (riding) { acc = 0; if (carFerry.phase === 'sail') env.hour = (env.hour + dt * (14 / 60) / 24) % 24; } // yol gerçekte 20 dakika sürer: saat de ilerler
    else { while (acc >= FIX && n < 12) { car.step(FIX, input.c, obstacles, propHits); acc -= FIX; n++; } // yavaş cihazda da araba gerçek hızında gitsin
      if (n === 12) acc = 0; car.interp(Math.min(1, acc / FIX)); }
    car.wet = env.wet; car.rain = env.rainAmt; skid.amb = spray.amb = 1 - 0.86 * env.night;
    if (wallsDirty) { walls.rebuild([...blds.colliders.values(), ...monuments.segs, tramLine.segs, roads.rails, ponds.segs]); wallsDirty = false; }
    signals.update(dt, car);
    trams.update(dt, car.x, car.z, PHONE ? Math.min(Q.far, 800) : Q.far); city.update(dt, car); traffic.blockers = trams.carPos; { // saate göre yoğunluk: sabah ve akşam kalabalık, gece yarısı tenha
      const h = env.hour, bump = (c: number, w: number) => Math.max(0, 1 - Math.abs(h - c) / w), day = THREE.MathUtils.smoothstep(h, 5.5, 8) * (1 - THREE.MathUtils.smoothstep(h, 20.5, 24));
      traffic.dens.car = Math.min(1, 0.3 + 0.52 * day + 0.22 * Math.max(bump(8.5, 1.6), bump(18, 2))); traffic.dens.ped = Math.min(1, 0.2 + 0.8 * THREE.MathUtils.smoothstep(h, 6.5, 10) * (1 - THREE.MathUtils.smoothstep(h, 21, 24.5))); }
    if (input.c.horn && !riding) { hornHold -= dt; if (hornHold <= 0) { hornHold = 0.7; traffic.horn(car); } } else hornHold = 0;
    events.update(dt, car); traffic.eye.x = car.inside ? 1e9 : camera.position.x; traffic.eye.y = camera.position.y; traffic.eye.z = camera.position.z; traffic.rain = env.rainAmt; traffic.wet = env.wet; traffic.cam2 = car.inside && rear ? rear.cam : null; traffic.update(dt, car, env.night); spots.update(dt, car.x, car.z, car, traffic.dens.ped, env.rainAmt, traffic.actors);
    { // en yakın siren: uzaklığa göre ses, yaklaşırken tizleşir, uzaklaşırken pesleşir
      let best = -1, bd = 1e9; traffic.sirens.forEach((q, i) => { const d = Math.hypot(q.x - car.x, q.z - car.z); if (d < bd) { bd = d; best = i; } });
      if (best >= 0 && bd < 330) { const q = traffic.sirens[best], ux = (car.x - q.x) / Math.max(1, bd), uz = (car.z - q.z) / Math.max(1, bd), vr = (q.vx - car.vx) * ux + (q.vz - car.vz) * uz; audio.siren(q.type, Math.pow(1 - bd / 330, 1.5), 1 + THREE.MathUtils.clamp(vr / 340, -0.08, 0.08), t); } else audio.siren(0, 0, 1, t); } gulls.update(dt, t, car.x, car.z, env.night); pigeons.update(dt, t, car, env.night); pigeons2.update(dt, t, car, env.night);
    { // ortam sesleri
      const day = 1 - env.night; audio.city(0.35 + 0.65 * day, t);
      gullT -= dt; if (gullT < 0) { gullT = 5 + Math.random() * 9; if (gulls.nearest.d < 260 && day > 0.3) audio.gull(Math.max(0.2, 1 - gulls.nearest.d / 260) * (gulls.nearest.sea ? 1 : 0.5)); }
      chirpT -= dt; if (chirpT < 0) { chirpT = 3 + Math.random() * 7; if (day > 0.5 && env.rainAmt < 0.2 && [0, 25, -25].some((o) => G.kindAt(car.x + o, car.z + o) === 2 || G.kindAt(car.x - o, car.z + o) === 2)) audio.chirp(car.speed < 8 ? 1 : 0.5); }
      hornT -= dt; if (hornT < 0) { hornT = 14 + Math.random() * 30; if (day > 0.2) audio.farHorn(0.5 + Math.random() * 0.5); }
    }
    env.update(dt, camera.position, car.obj.position.set(car.rx, car.ry, car.rz));
    flocks.update(dt, t, car, env.night, env.rainAmt); leaves.update(dt, t, camera.position, car, env.wind, env.windDir[0], env.windDir[1], 1 - env.night); splashes.update(dt, camera.position, car.fwd, env.rainAmt); (splashes.mesh.material as THREE.MeshBasicMaterial).color.setScalar(0.62 - 0.52 * env.night); airliner.update(dt, camera.position, env.night, env.cover);
    sea.update(t, env, camera.position); props.night(env.night); ferries.update(dt, t); seaTraffic.update(dt, t, ferries.group.children); furniture.night(env.night); tramLine.night(env.night); city.night(env.night); galata?.night(env.night); nightLights.night(env.night, t); shore.update(car.x, car.z, t); shore.night(env.night);
    car.sync(ctl, env.night, dt); scene.environmentIntensity = env.ortam * (1 - 0.22 * (1 - env.night)); /* gündüz gök ışığı biraz kısık: gölgede kalan yüz ile güneş alan yüz ayrışsın */ groundUniforms.uRain.value = env.rainAmt; if (env.sun.shadow.intensity > 0.01) uzak?.update(car.rx, car.rz, env.isikYon);
    { // lastik izi ve duman: arka tekerlekler kayarken
      const [fx, fz] = car.fwd, rx = -fz, rz = fx, amt = car.airborne ? 0 : THREE.MathUtils.clamp((car.slip - 3.2) / 5, 0, 1) * Math.min(1, car.speed / 5);
      const wl = [car.x - fx * 1.36 - rx * 0.8, 0, car.z - fz * 1.36 - rz * 0.8], wr = [car.x - fx * 1.36 + rx * 0.8, 0, car.z - fz * 1.36 + rz * 0.8];
      wl[1] = car.groundY(wl[0], wl[2], car.y); wr[1] = car.groundY(wr[0], wr[2], car.y);
      skid.update(dt, amt * (1 - car.offroad), [wl, wr], rx, rz);
    }
    { // su, toz: arka tekerleklerin ardında
      const v = car.speed, [fx, fz] = car.rfwd, x = car.rx - fx * 1.9, z = car.rz - fz * 1.9; if (!car.airborne && !riding) { if (car.offroad > 0.4 && v > 4 && env.wet < 0.4) spray.emit(x, car.ry + 0.15, z, car.vx, car.vz, 2, dt * 46 * Math.min(1, v / 14) * car.offroad); else if (env.wet > 0.2 && v > 5) spray.emit(x, car.ry + 0.15, z, car.vx, car.vz, 0, dt * 80 * env.wet * Math.min(1.4, v / 14)); } spray.update(dt); }
    furniture.tick(dt, car.x, car.z); props.tick(dt); tramLine.tick(dt, car.x, car.z, Q.far, renderer);
    // duvara sürtünme: kıvılcım
    if (car.scrape > 0.2) { sparkT += dt * car.scrape * 60; while (sparkT > 1) { sparkT -= 1; crashFx.spark(car.scrapeX, car.y + 0.35 + Math.random() * 0.5, car.scrapeZ, -car.vx, -car.vz, 1, 2 + car.speed * 0.25); } }
    crashFx.update(dt);
    { // hasar: %55'ten sonra kaputtan duman; %100'de araba durur, 3 sn sonra onarılıp yola konur
      const dm = car.damage;
      if (dm > 55 && !car.inWater) { smokeT += dt * (dm - 45) * 0.35; while (smokeT > 1) { smokeT -= 1; const [hx, hz] = car.rfwd; skid.puff(car.rx + hx * 1.7 + (Math.random() - 0.5) * 0.5, car.ry + 0.95, car.rz + hz * 1.7 + (Math.random() - 0.5) * 0.5, dm > 80 ? 0.16 : 0.4); } }
      if (dm >= 100 && !car.broken) { car.broken = true; brokenT = 3.2; toast('Araba hurdaya döndü!\nOnarılıp yola konuyor…', 3000); }
      if (car.broken) { brokenT -= dt; if (brokenT <= 0) { car.broken = false; car.repair(); car.resetToRoad(); toast('Araba onarıldı', 1400); } }
    }
    explore.update(dt, car, riding);
    updateCamera(dt);
    // dünya parçaları (her karede biraz)
    lodT += dt; if (lodT > 0.15) { lodT = 0; groundView.update(car.x, car.z, Q.groundNear, Q.far + 400, 3); blds.update(car.x, car.z, Q.near, Q.far, Q.detail); uzakS.update(car.x, car.z, Q.far + 400, env.fog.far); roads.update(car.x, car.z, Q.far); props.update(car.x, car.z, Q.trees > 1000 ? 380 : 260, Q.lamps > 200 ? 320 : 230); furniture.update(car.x, car.z); monuments.update(car.x, car.z); tramLine.update(car.x, car.z, Q.far, renderer); for (const q of spreads) q.update(car.x, car.z); cullFar(); }
    roads.asphalt.color.setScalar(1 - env.wet * 0.3); groundUniforms.uWet.value = env.wet; groundUniforms.uTime.value = t; carU.uWet.value = env.wet; carU.uTime.value = t;
    audio.update({ rpm: car.rpm, throttle: ctl.throttle, load: Math.max(0, Math.min(1, ctl.throttle * (0.45 + car.aLong * 0.12))), scrape: riding ? 0 : car.scrape, speed: car.speed, slip: car.slip, horn: input.c.horn, rain: env.rainAmt, sea: G.kindAt(car.x + car.fwd[0] * 30, car.z + car.fwd[1] * 30) === 1 ? 1 : 0, t });
    hudT += dt; if (hudT > 0.1) {
      hudT = 0; fit(); { const dm = Math.round(car.damage); if (dm > 0) { dmgEl.hidden = false; dmgEl.textContent = `🔧 ${dm}%`; dmgEl.classList.toggle('bad', dm >= 70); } else dmgEl.hidden = true; }
      kmh.textContent = String(Math.round(car.speed * 3.6)); gearEl.textContent = car.vLong < -0.5 ? 'G' : String(car.gear); clockEl.textContent = env.hourText(); timeIcon();
      minimap.draw(car, traffic, explore.markers, mapPins);
      const nr = roads.nearest(car.x, car.z, 12, undefined, car.y); streetEl.textContent = carFerry.active ? carFerry.label : nr?.w.name || '';
      { const pr = carFerry.prompt; if (ferryBtn.hidden !== !pr) ferryBtn.hidden = !pr; if (pr && ferryBtn.dataset.t !== pr.label) { ferryBtn.dataset.t = pr.label; ferryBtn.firstChild!.textContent = pr.label; } }
    }
    if (post) { const N = env.night; post.bloomThreshold = 1.35 - 0.85 * N; post.bloomStrength = 0.055 + 0.05 * N + 0.02 * env.wet; post.wet = env.wet; post.night = N; post.sun = env.sun; if ((suT -= dt) < 0) { suT = 0.4; post.su = suVar(); } }
    if (HI && (car.inside || rear)) { rear ??= new RearView(car.hero, car.obj); rear.render(renderer, scene, car.inside); }
    camera.updateMatrixWorld(); crowd.draw(traffic.actors, camera, crowdFar);
    car.obj.updateMatrixWorld(true); { const g = car.hero.shell.matrixWorld; if (heroVar) OU.uHero.value.copy(g).invert().premultiply(heroOnce); heroOnce.copy(g); heroVar = true; }
    OU.uIsH.value = car.inside ? 0.18 : 0.38; isik?.update(car.rx + car.rfwd[0] * 60, car.rz + car.rfwd[1] * 60, nightU.value); draw(dt);
    // telefon akıcılığı: kare süresine göre çözünürlük
    ftAvg += (dtRaw * 1000 - ftAvg) * 0.05; adaptT += dtRaw; raiseT += dtRaw; dropT += dtRaw;
    if (qAuto && adaptT > 1.5) {
      adaptT = 0;
      // 45 kare/sn'nin altına düşerse çözünürlük azalır (görüntü asla bloklaşacak kadar düşmez); rahatsa yavaşça geri yükselir.
      // En düşük çözünürlükte de kare süresi tam 1/30 sn ise ekran 30 kareye kilitli olabilir (telefonda düşük güç modu): çözünürlük geri verilip denenir, yavaşlamıyorsa öyle kalır
      const at30 = ftAvg > 31 && ftAvg < 35.5, top = Math.min(devicePixelRatio, PRMAX);
      if (post) { // kamera hattı varken ekran ve sahne çözünürlüğü birlikte, basamak basamak iner çıkar; en altta da yetişmezse efektler kapanır
        const son = KAD.length - 1;
        if (t > 4 && ((ftAvg > 18.8 && kad < 4) || ftAvg > 22.5)) { if (kad < son) { if (raiseT < 6) kadTaban = Math.min(son, kad + 1); basamak(kad + 1); dropT = 0; } else if (++slowN >= 2 && post.level > 1) { slowN = 0; post.level--; } } // yükselttikten hemen sonra yetişemediyse o basamak bir süre denenmez
        else if (ftAvg < 17.3 && raiseT > 9 && dropT > 9 && kad > kadTaban) { basamak(kad - 1); raiseT = 0; }
        else if (raiseT > 60 && dropT > 60 && kadTaban > 0) { kadTaban--; raiseT = 8; }
      } else
      if (cap === 'dene') { if (ftAvg > 37) { cap = 'yok'; pr = PR_MIN; renderer.setPixelRatio(pr); } else if (raiseT > 4) cap = 'kilitli'; }
      else if (cap === '' && at30 && pr <= PR_MIN && top > PR_MIN) { if (++capN >= 2) { cap = 'dene'; pr = top; raiseT = 0; renderer.setPixelRatio(pr); } }
      else if (cap === 'kilitli' && ftAvg < 37) { if (ftAvg < 25) cap = ''; }
      else if (ftAvg > 22.5 && pr > PR_MIN) { if (raiseT < 6) prCeil = Math.max(PR_MIN, pr - 0.15); pr = Math.max(PR_MIN, pr - 0.15); renderer.setPixelRatio(pr); }
      else if (ftAvg < 18.2 && raiseT > 8 && pr < Math.min(prCeil, devicePixelRatio, PRMAX)) { pr = Math.min(prCeil, devicePixelRatio, PRMAX, pr + 0.15); renderer.setPixelRatio(pr); raiseT = 0; }
    }
  };
  (window as unknown as Record<string, unknown>).__drv2 = { isik, crowd, spots, flocks, leaves, splashes, airliner, pigeons2, nightLights, carFerry, city, tramLine, seaTraffic, furniture, props, skid, trams, gulls, pigeons, monuments, shore, groundView, explore, ferries, car, env, crashFx, audio, input, events, walls, roads, G, traffic, signals, blds, camera, renderer, scene, post, sea, gor, OU, setCam: (m: number) => (camMode = m), get ft() { return ftAvg; }, get pr() { return pr; }, get olcek() { return olcek; }, get kad() { return kad; } };
  requestAnimationFrame(frame);
}

main().catch((e: Error) => { console.error(e); failed = true; ltext.textContent = /webgl/i.test(e.message) ? 'Bu cihazda 3B görüntü açılamadı.' : `Harita yüklenemedi. Bağlantını kontrol edip sayfayı yenile. (${e.message})`; });
