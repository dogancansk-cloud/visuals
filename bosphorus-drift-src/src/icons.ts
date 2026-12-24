// Eşya, cüzdan, kupa ve karakter resimleri: gerçek 3B modellerden açılışta bir kez basılır, kalın koyu kenar çizgisiyle çıkartma gibi durur.
import * as THREE from 'three';
import { bakeParts } from './track';
import { simitGeo, gullModel, catParts } from './models';
import { ICONS } from './hud';

type Part = [THREE.BufferGeometry, number];
const V2 = (a: number[][]) => a.map(([x, y]) => new THREE.Vector2(x, y));
const lathe = (a: number[][], s = 24) => new THREE.LatheGeometry(V2(a), s);
const ball = (r: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) => new THREE.SphereGeometry(r, 18, 14).scale(sx, sy, sz).translate(x, y, z);
const cyl = (a: number, b: number, h: number, x = 0, y = 0, z = 0, s = 20) => new THREE.CylinderGeometry(a, b, h, s).translate(x, y, z);
const N = 256;

/** saydam zeminde çiz, kenarına koyu çizgi ve altına gölge ekle */
export class Studio {
  private rt = new THREE.WebGLRenderTarget(N, N, { samples: 4, colorSpace: THREE.SRGBColorSpace } as THREE.RenderTargetOptions);
  private buf = new Uint8Array(N * N * 4); readonly a = document.createElement('canvas'); private s = document.createElement('canvas'); private o = document.createElement('canvas');
  readonly scene = new THREE.Scene(); readonly cam = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  constructor(private r: THREE.WebGLRenderer) {
    for (const c of [this.a, this.s, this.o]) c.width = c.height = N;
    this.scene.add(new THREE.HemisphereLight(0xdfe8ff, 0xc98a6a, 2.1)); const d = new THREE.DirectionalLight(0xfff0d0, 3.4); d.position.set(3, 5, 4); this.scene.add(d); const b = new THREE.DirectionalLight(0x7ab8ff, 1.6); b.position.set(-4, 1, -3); this.scene.add(b);
  }
  shot(o: THREE.Object3D, from: [number, number, number], at: [number, number, number], fov = 30, line = 7) {
    this.scene.add(o); this.cam.fov = fov; this.cam.position.set(...from); this.cam.lookAt(...at); this.cam.updateProjectionMatrix();
    const r = this.r, bg = new THREE.Color(), al = r.getClearAlpha(), sh = r.shadowMap.enabled; r.getClearColor(bg); r.shadowMap.enabled = false;
    r.setRenderTarget(this.rt); r.setClearColor(0x000000, 0); r.clear(); r.render(this.scene, this.cam); r.readRenderTargetPixels(this.rt, 0, 0, N, N, this.buf); r.setRenderTarget(null); r.setClearColor(bg, al); r.shadowMap.enabled = sh; this.scene.remove(o);
    const c = this.a.getContext('2d')!, img = c.createImageData(N, N), b = this.buf; for (let y = 0; y < N; y++) img.data.set(b.subarray((N - 1 - y) * N * 4, (N - y) * N * 4), y * N * 4); for (let i = 0; i < img.data.length; i += 4) { const al2 = img.data[i + 3]; if (al2 && al2 < 255) for (let q = 0; q < 3; q++) img.data[i + q] = Math.min(255, (img.data[i + q] * 255) / al2); } c.putImageData(img, 0, 0);
    return this.finish(line);
  }
  /** a tuvalindeki resme çizgi ekler */
  finish(line = 7) {
    const s = this.s.getContext('2d')!, o = this.o.getContext('2d')!; s.globalCompositeOperation = 'source-over'; s.clearRect(0, 0, N, N); s.drawImage(this.a, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = '#2b0d18'; s.fillRect(0, 0, N, N);
    o.clearRect(0, 0, N, N); const k = (N - 2 * line - 6) / N, m = (N - N * k) / 2; o.globalAlpha = 0.35; for (let q = 0; q < 12; q++) o.drawImage(this.s, m + Math.cos(q * 0.524) * line, m + Math.sin(q * 0.524) * line + 5, N * k, N * k); o.globalAlpha = 1;
    for (let q = 0; q < 28; q++) o.drawImage(this.s, m + Math.cos(q * 0.2244) * line, m + Math.sin(q * 0.2244) * line, N * k, N * k); o.drawImage(this.a, m, m, N * k, N * k); return this.o.toDataURL('image/webp', 0.92);
  }
  dispose() { this.rt.dispose(); }
}

/** hazır basılmış simgeler (tools/paint/icons.py üretir): açılışta yeniden çizilmez */
const READY = Object.fromEntries(Object.entries(import.meta.glob('../assets/icons/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>).map(([k, v]) => [k.split('/').pop()!.replace('.webp', ''), new URL(v, document.baseURI).href]));
const HATS = ['fes', 'kasket', 'gozluk', 'nazar', 'tac'], UI = ['simit', 'cup', 'lock', 'gift'];
const rootVars = (o: Record<string, string>) => { for (const k of UI) if (o[k]) document.documentElement.style.setProperty('--i-' + k, `url(${o[k]})`); };
export function makeIcons(r: THREE.WebGLRenderer) {
  const need = [...Object.keys(ICONS), ...HATS, ...UI]; if (!need.every((k) => READY[k])) return bakeIcons(r).hats;
  for (const k of Object.keys(ICONS) as (keyof typeof ICONS)[]) ICONS[k] = READY[k]; rootVars(READY); for (const k of new Set(need)) { const i = new Image(); i.src = READY[k]; keep.push(i); }
  return Object.fromEntries(HATS.map((k) => [k, READY[k]]));
}
const keep: HTMLImageElement[] = [];
/** simgeleri 3B modellerden basar (yalnız araç ve yedek) */
export function bakeIcons(r: THREE.WebGLRenderer) {
  const st = new Studio(r), mat = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 60, specular: 0x6a5a50 }), glass = new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, shininess: 140, specular: 0xffffff, side: THREE.FrontSide, depthWrite: false });
  const M = (p: Part[], k = 0.5) => new THREE.Mesh(bakeParts(p, { k, floor: 0.5 }), mat), G = (...o: THREE.Object3D[]) => { const g = new THREE.Group(); g.add(...o); return g; };
  // simit
  const sm = new THREE.Mesh(simitGeo(), mat); sm.rotation.set(-0.25, 0.45, 0); const simit = st.shot(sm, [0, 0, 2.05], [0, 0, 0]); ICONS.simit = simit;
  // çay: ince belli bardak, tabak, kaşık
  const prof = [[0, -0.62], [0.30, -0.62], [0.36, -0.50], [0.33, -0.28], [0.255, -0.02], [0.30, 0.26], [0.40, 0.56]], tea = lathe([[0, -0.56], [0.28, -0.56], [0.325, -0.48], [0.30, -0.27], [0.225, -0.02], [0.27, 0.24], [0.335, 0.42], [0, 0.42]]);
  const cg = new THREE.Mesh(lathe(prof), glass); cg.renderOrder = 2; const teaM = new THREE.Mesh(tea, new THREE.MeshPhongMaterial({ color: 0xe8480a, emissive: 0x8a1c00, shininess: 90, specular: 0x804020 }));
  ICONS.cay = st.shot(G(teaM, cg, M([[lathe([[0, -0.70], [0.50, -0.70], [0.72, -0.60], [0.70, -0.57], [0.48, -0.645], [0, -0.645]]), 0xe8322a], [new THREE.TorusGeometry(0.70, 0.03, 8, 32).rotateX(Math.PI / 2).translate(0, -0.585, 0), 0xffc83a], [new THREE.TorusGeometry(0.40, 0.022, 8, 28).rotateX(Math.PI / 2).translate(0, 0.56, 0), 0xffd860], [ball(0.10, 0.52, -0.52, 0.30, 1, 0.6, 1), 0xfff4e0], [ball(0.09, 0.36, -0.54, 0.44, 1, 0.7, 1), 0xffffff]])), [0.5, 1.35, 3.25], [0, -0.06, 0]);
  // nazar boncuğu
  { const g = st.a.getContext('2d')!, D = (r: number, a: string, b: string) => { const q = g.createRadialGradient(100, 88, 8, 128, 134, r); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.beginPath(); g.arc(128, 134, r, 0, 7); g.fill(); }; g.clearRect(0, 0, N, N); g.lineWidth = 13; g.strokeStyle = '#ffb81e'; g.beginPath(); g.arc(128, 22, 14, 0, 7); g.stroke(); D(106, '#3f7bff', '#0a28a0'); D(74, '#ffffff', '#c4d6f0'); D(52, '#8fe0ff', '#1f8fe0'); D(27, '#2a3570', '#070a22'); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(78, 78, 25, 13, -0.75, 0, 7); g.fill(); g.beginPath(); g.arc(112, 60, 7, 0, 7); g.fill(); ICONS.nazar = st.finish(); }
  // turbo: alevli krom egzoz
  { const g = st.a.getContext('2d')!; g.clearRect(0, 0, N, N); const fl = (k: number, a: string, b: string, y: number) => { const q = g.createLinearGradient(0, 20, 0, 240); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.beginPath(); const X = (v: number) => 128 + v * k, Y = (v: number) => y + (v - 128) * k; g.moveTo(X(14), Y(8)); g.bezierCurveTo(X(26), Y(58), X(86), Y(84), X(78), Y(160)); g.bezierCurveTo(X(74), Y(214), X(38), Y(244), X(0), Y(244)); g.bezierCurveTo(X(-42), Y(244), X(-80), Y(212), X(-80), Y(158)); g.bezierCurveTo(X(-80), Y(124), X(-60), Y(104), X(-56), Y(72)); g.bezierCurveTo(X(-40), Y(86), X(-32), Y(98), X(-30), Y(114)); g.bezierCurveTo(X(-8), Y(86), X(10), Y(56), X(14), Y(8)); g.fill(); }; fl(1, '#ff5a1a', '#e0140c', 128); fl(0.72, '#ffb01e', '#ff6a10', 158); fl(0.44, '#fff6a0', '#ffd21a', 188); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(92, 158, 9, 26, 0.35, 0, 7); g.fill(); ICONS.turbo = st.finish(); }
  // martı
  { const q = gullModel(), a = new THREE.Mesh(q.body, mat), w = new THREE.Mesh(q.wing, mat), v = new THREE.Mesh(q.wing, mat); w.rotation.x = -0.62; v.scale.z = -1; v.rotation.x = 0.62; const g = G(a, w, v); g.rotation.y = -1.15; g.rotation.z = 0.10; ICONS.marti = st.shot(g, [0, 1.0, 5.4], [0.02, 0.36, 0], 32); }
  // kedi
  { const p = catParts(0xff9a3c), g = G(new THREE.Mesh(p.body, mat)); for (const [x, z] of [[0.26, 0.15], [0.26, -0.15], [-0.26, 0.15], [-0.26, -0.15]]) { const l = new THREE.Mesh(p.leg, mat); l.position.set(x, 0.16, z); g.add(l); } const t = new THREE.Mesh(p.tail, mat); t.position.set(-0.42, 0.5, 0); g.add(t); g.rotation.y = -0.75; ICONS.kedi = st.shot(g, [0, 1.0, 3.1], [0, 0.52, 0]); }
  // vapur düdüğü: pirinç borazan
  { const h = M([[lathe([[0.07, -0.7], [0.09, -0.3], [0.13, 0.1], [0.24, 0.45], [0.50, 0.72], [0.54, 0.74], [0.50, 0.78], [0.20, 0.48], [0.02, 0.2]]), 0xffc02a], [new THREE.TorusGeometry(0.52, 0.045, 10, 32).rotateX(Math.PI / 2).translate(0, 0.75, 0), 0xffe07a], [cyl(0.115, 0.115, 0.10, 0, -0.32, 0), 0xe8322a], [cyl(0.16, 0.16, 0.09, 0, 0.12, 0), 0xe8322a], [ball(0.24, 0, -0.86, 0, 1, 0.9, 1), 0xd8301e]]); h.rotation.set(0.55, 0, -0.95); ICONS.duduk = st.shot(h, [0, 0.1, 3.9], [0.0, -0.02, 0]); }
  // arayüz simgeleri
  const star = (() => { const s = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? 0.10 : 0.23; k ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }); })();
  const cup = M([[lathe([[0, -0.1], [0.20, -0.08], [0.46, 0.18], [0.56, 0.62], [0.58, 0.80], [0.50, 0.80], [0.42, 0.3], [0, 0.1]]), 0xffc22a], [new THREE.TorusGeometry(0.55, 0.05, 10, 32).rotateX(Math.PI / 2).translate(0, 0.80, 0), 0xffe68a], [cyl(0.09, 0.14, 0.34, 0, -0.24, 0), 0xf09a1a], [cyl(0.30, 0.38, 0.14, 0, -0.46, 0), 0xffc22a], [cyl(0.44, 0.48, 0.18, 0, -0.62, 0), 0x8a3a1e], [new THREE.TorusGeometry(0.24, 0.06, 8, 20).translate(-0.66, 0.44, 0), 0xffb01e], [new THREE.TorusGeometry(0.24, 0.06, 8, 20).translate(0.66, 0.44, 0), 0xffb01e], [star.translate(0, 0.40, 0.46), 0xe8322a]], 0.35);
  const cupI = st.shot(cup, [0.5, 0.9, 3.8], [0, 0.08, 0]);
  const lock = M([[new THREE.TorusGeometry(0.34, 0.095, 10, 24, Math.PI).translate(0, 0.34, 0), 0xd4dcf0], [cyl(0.095, 0.095, 0.24, -0.34, 0.26, 0), 0xd4dcf0], [cyl(0.095, 0.095, 0.24, 0.34, 0.26, 0), 0xd4dcf0], [new THREE.CapsuleGeometry(0.30, 0.44, 6, 18).rotateZ(Math.PI / 2).scale(1, 1, 0.62).translate(0, -0.06, 0), 0xffb81e], [new THREE.CapsuleGeometry(0.30, 0.44, 6, 18).rotateZ(Math.PI / 2).scale(1, 1, 0.62).translate(0, -0.32, 0), 0xffb81e], [ball(0.10, 0, -0.10, 0.19, 1, 1, 0.3), 0x4a1c10], [new THREE.BoxGeometry(0.08, 0.22, 0.05).translate(0, -0.24, 0.19), 0x4a1c10]], 0.35); lock.rotation.y = -0.25; const lockI = st.shot(lock, [0, 0.3, 3.0], [0, -0.02, 0]);
  const gift = M([[new THREE.BoxGeometry(1, 0.7, 1).translate(0, -0.15, 0), 0xe8322a], [new THREE.BoxGeometry(1.12, 0.24, 1.12).translate(0, 0.28, 0), 0xff4a3a], [new THREE.BoxGeometry(0.24, 0.98, 1.15).translate(0, -0.05, 0), 0xffd02a], [new THREE.BoxGeometry(1.15, 0.98, 0.24).translate(0, -0.05, 0), 0xffd02a], [new THREE.TorusGeometry(0.19, 0.08, 8, 16).scale(1.2, 1, 1).rotateZ(0.5).translate(-0.22, 0.58, 0), 0xffd02a], [new THREE.TorusGeometry(0.19, 0.08, 8, 16).scale(1.2, 1, 1).rotateZ(-0.5).translate(0.22, 0.58, 0), 0xffd02a]], 0.4); const giftI = st.shot(gift, [2.0, 1.7, 3.0], [0, 0.08, 0]);
  // aksesuarlar
  const T = (p: Part[], f: [number, number, number], a: [number, number, number] = [0, 0, 0], ry = 0) => { const m = M(p, 0.4); m.rotation.y = ry; return st.shot(m, f, a); };
  const hats: Record<string, string> = {
    fes: T([[cyl(0.40, 0.52, 0.72), 0xd8201e], [cyl(0.05, 0.05, 0.10, 0, 0.40, 0), 0x2a2030], [new THREE.CapsuleGeometry(0.025, 0.55, 4, 8).rotateZ(1.2).translate(0.26, 0.36, 0.1), 0x2a2030], [new THREE.ConeGeometry(0.09, 0.42, 10).translate(0.54, 0.06, 0.14), 0x2a2030]], [0.3, 0.9, 3.1]),
    kasket: T([[ball(0.52, 0, 0, 0, 1, 0.72, 1), 0x3a6fd0], [ball(0.50, 0, -0.12, 0.38, 0.95, 0.14, 0.85), 0x24407e], [ball(0.07, 0, 0.38, 0), 0xffc83a]], [1.2, 0.9, 2.8]),
    gozluk: T([[new THREE.TorusGeometry(0.27, 0.07, 8, 24).translate(-0.34, 0, 0), 0x2a2030], [new THREE.TorusGeometry(0.27, 0.07, 8, 24).translate(0.34, 0, 0), 0x2a2030], [ball(0.26, -0.34, 0, 0, 1, 1, 0.2), 0x2f7fd8], [ball(0.26, 0.34, 0, 0, 1, 1, 0.2), 0x2f7fd8], [new THREE.BoxGeometry(0.18, 0.08, 0.08).translate(0, 0.06, 0), 0x2a2030]], [0.3, 0.3, 2.9]),
    nazar: ICONS.nazar,
    tac: T([[cyl(0.5, 0.46, 0.26, 0, -0.2, 0), 0xffc22a], ...[0, 1, 2, 3, 4, 5].flatMap((k): Part[] => { const a = (k / 6) * 6.283 + 0.3; return [[new THREE.ConeGeometry(0.17, 0.5, 4).rotateY(a).translate(Math.sin(a) * 0.42, 0.12, Math.cos(a) * 0.42), 0xffc22a], [ball(0.075, Math.sin(a) * 0.42, 0.40, Math.cos(a) * 0.42), 0xe8322a]]; })], [0, 1.0, 3.0]),
  };
  st.dispose(); mat.dispose();
  const ui = { simit, cup: cupI, lock: lockI, gift: giftI }; rootVars(ui); return { hats, all: { ...ICONS, ...hats, ...ui } as Record<string, string> };
}
