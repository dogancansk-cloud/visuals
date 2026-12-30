// Deneme sayfası: atlar ve arabalar yakın çekim
import { dunyaKur } from './dunya.js'; import { modelYukle } from './suru.js'; import { Ekipler } from './ekip.js';
const Q = new URLSearchParams(location.search), PHONE = Q.has('tel'); const D = await dunyaKur({ kap: document.getElementById('app'), PHONE, DENE: true }); const M = await modelYukle(); const E = new Ekipler({ scene: D.scene, M, PHONE, EF: D.EF, zemin: D.C.zeminY }); D.kalabalik(+(Q.get('dolu') ?? 1));
E.kur([{ takim: 'mavi', don: ['doru', 'doru', 'koyudoru', 'doru'] }, { takim: 'yesil', don: ['kir', 'demirkir', 'kir', 'beyaz'] }, { takim: 'kirmizi', don: ['yagiz', 'karayagiz', 'yagiz', 'yagiz'] }, { takim: 'beyaz', don: ['al', 'kula', 'izabella', 'al'] }]);
let t = 0; const V = { v: 16, yan: 0, on: 0.6, cek: 0, kir: 0.4, ter: 0.5, yor: 0.2, bakis: 0, zafer: 0, ofke: 0, sevinc: 0 };
window.D = D; window.E = E; window.V = V;
window.kos = (sure, dt = 1 / 30) => { const n = Math.max(1, Math.round(sure / dt)); for (let i = 0; i < n; i++) { t += dt; [0, 1, 2, 3].forEach((k) => { const x0 = 60 - k * 1.5, z0 = -9 - k * 5.2; E.ver(k, { x: x0 - ((V.v * t) % 170) * (V.v > 0.1 ? 1 : 0), z: z0, th: -Math.PI / 2, ...V }); }); D.adim(dt, t); E.adim(dt, D.cam); D.pist.yaz(); } return t; };
window.bak = (ex, ey, ez, tx = 0, ty = 1, tz = 0, fov = 42) => { const e = E.L[0]; D.cam.position.set(e.x + ex, ey, e.z + ez); D.cam.lookAt(e.x + tx, ty, e.z + tz); D.cam.fov = fov; D.cam.updateProjectionMatrix(); D.cam.updateMatrixWorld(); kos(0.0001, 0.0001); D.golge({ x: e.x, y: 0, z: e.z }, 22); D.renderer.render(D.scene, D.cam); return JSON.stringify(D.renderer.info.render); };
kos(2); window.hazir = 1;
