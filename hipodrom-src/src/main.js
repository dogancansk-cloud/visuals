import * as THREE from 'three';
import { G, gokMalzeme } from './boya.js';
import { Isik } from './isik.js';
import { Tuval } from './tuval.js';
import { malzemeler, tribunKur } from './dunya.js';
import { spinaKur } from './spina.js';
import { kathismaKur, carceresKur } from './yapilar.js';
import { modelleriYukle, dokulariYukle } from './yukle.js';
import { kalabalikKur } from './kalabalik.js';
import { Ekip, ortakMalzeme } from './ekip.js';
import { Yaris } from './yaris.js';
import { Kamera } from './kamera.js';
import { Toz } from './toz.js';
import { F } from './fizik.js';
import { Arayuz } from './arayuz.js';
import { Ses } from './ses.js';

const q = new URLSearchParams(location.search);
const el = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas: el, antialias: false, powerPreference: 'high-performance', alpha: false, depth: false, stencil: false });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.setPixelRatio(1); renderer.info.autoReset = false;
// telefonda oynanmaz (klavye gerekir): yarış kendi kendine koşar, görüntü hafifletilir
const mobil = q.has('mobil') || (matchMedia('(pointer: coarse)').matches && !matchMedia('(hover: hover)').matches);
const arayuz = new Arayuz(q.get('dil'), mobil);

async function basla() {
  const [D, K] = await Promise.all([dokulariYukle(), modelleriYukle()]);
  G.uFirca.value = D.firca;
  const mal = malzemeler(D);
  const sahne = new THREE.Scene(), duran = new THREE.Group(), oynak = new THREE.Group(); sahne.add(duran, oynak);
  const kamera = new THREE.PerspectiveCamera(58, 1, 0.3, 1600);
  const gok = new THREE.Mesh(new THREE.SphereGeometry(50, 24, 12), gokMalzeme()); gok.frustumCulled = false; gok.renderOrder = 999; sahne.add(gok);
  duran.add(tribunKur(mal).grup, spinaKur(mal, K.H), kathismaKur(mal, K.H), carceresKur(mal, K.H));
  const kalabalik = kalabalikKur(mal); duran.add(kalabalik.grup);
  const ortak = ortakMalzeme(), ekipler = [0, 1, 2, 3].map(i => { const e = new Ekip(K, i, ortak, i === 0 && !mobil); oynak.add(e.kok); return e; });
  const isik = new Isik(sahne, mobil ? { yakin: 2048, orta: 1024, uzak: [4096, 1024] } : {}), tuval = new Tuval(renderer, D.kagit), toz = new Toz(D.toz, tuval), kam = new Kamera(kamera), ses = new Ses(q.has('sessiz'));
  const oto = q.has('oto') || mobil, yeniYaris = () => new Yaris({ oto, geri: q.has('hizli') ? 0.4 : 3.6, tohum: 1 + Math.floor(Math.random() * 50) });
  let yaris = yeniYaris(), sabit = q.get('kam') ? q.get('kam').split(',').map(Number) : null, durdu = false;

  // iç çözünürlük: piksel sayısı sınırlanır (Retina ekranda tam çözünürlük gereksiz); kareler gecikirse sınır düşer
  let pikselSinir = mobil ? 1.4e6 : 3.2e6;
  const boyutla = () => { const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.floor(innerWidth * dpr), h = Math.floor(innerHeight * dpr); renderer.setSize(w, h, false); kamera.aspect = w / h; kamera.updateProjectionMatrix(); tuval.boyut(w, h, q.get('ic') ? +q.get('ic') : Math.min(1, Math.sqrt(pikselSinir / (w * h)))); };
  addEventListener('resize', boyutla); boyutla();

  // tuşlar
  const tus = {}, girdi = { gaz: 0, fren: 0, don: 0, kamci: false }; let kamciIstek = false;
  const yeniden = () => { yaris = yeniYaris(); ekipler.forEach(e => e.sifirla()); kam.th = null; kam.p.set(0, 0, 0); kam.kazaA = 0; toz.n = 0; arayuz.sifirla(); ses.sifirla(); };
  addEventListener('keydown', e => {
    if (e.repeat) return; tus[e.code] = true; ses.uyan();
    if (e.code === 'Space') { kamciIstek = true; e.preventDefault(); }
    else if (e.code === 'KeyR') yeniden(); else if (e.code === 'KeyF') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); } else if (e.code === 'KeyC') kam.degis(); else if (e.code === 'KeyM') arayuz.sessiz(ses.sessizDegis());
    else if (e.code === 'Escape' || e.code === 'KeyP') { durdu = !durdu; arayuz.durdu(durdu); ses.durdur(durdu); }
    if (e.code.startsWith('Arrow')) e.preventDefault();
  });
  addEventListener('keyup', e => { tus[e.code] = false; });
  addEventListener('pointerdown', () => ses.uyan());
  addEventListener('blur', () => { for (const k in tus) tus[k] = false; });
  const girdiOku = () => {
    girdi.gaz = tus.KeyW || tus.ArrowUp ? 1 : 0; girdi.fren = tus.KeyS || tus.ArrowDown ? 1 : 0;
    girdi.don = (tus.KeyA || tus.ArrowLeft ? 1 : 0) - (tus.KeyD || tus.ArrowRight ? 1 : 0); girdi.kamci = kamciIstek; kamciIstek = false;
  };

  const HZ = 1 / 120, _f = new THREE.Vector3(), _p = new THREE.Vector3(), tk = [0, 0, 0, 0], tekerT = [0, 0, 0, 0], bulutT = [0, 0, 0, 0];
  let birikim = 0, cosku = 0.3, t0 = performance.now(), sure = [], bilgi = {};
  const kamKur = () => { kamera.position.set(sabit[0], sabit[1], sabit[2]); kamera.lookAt(sabit[3], sabit[4], sabit[5]); kamera.fov = sabit[6] || 58; kamera.updateProjectionMatrix(); };
  kamera.position.set(-20, 5, -120); kamera.lookAt(0, 0, 0);
  renderer.setRenderTarget(tuval.rtA); isik.guncelle(kamera.position, new THREE.Vector3(0, 0, 1)); isik.pisir(renderer, sahne, kamera, duran, oynak);

  const kare = (dt) => {
    // fizik: sabit adımlarla
    if (!durdu) { birikim += dt; let n = 0; while (birikim >= HZ && n < 10) { girdiOku(); yaris.adim(HZ, girdi); birikim -= HZ; n++; } if (n === 10) birikim = 0; }
    const B = yaris.B, b0 = B[0], adt = durdu ? 0 : dt;
    G.uZaman.value += adt;
    if (sabit) kamKur(); else kam.guncelle(b0, adt, yaris.durum === 'geri' ? Math.min(1, Math.max(0, 1 - (yaris.geri - 0.5) / 3.0)) : 1, B);
    for (let i = 0; i < 4; i++) {
      const b = B[i], e = ekipler[i], vx = Math.sin(b.th) * b.v, vz = Math.cos(b.th) * b.v;
      e.guncelle(b, adt, kamera.position, G.uZaman.value);
      for (let j = 0; j < e.nal.length; j += 2) if (i === 0 || Math.random() < 0.6) toz.nal(e.nal[j], e.nal[j + 1], vx, vz);
      if (b.durum !== 'kaza' && b.v > 2) {
        const kay = Math.min(1.5, Math.abs(b.u) / 2);
        tekerT[i] += adt * (b.v * 0.35 + kay * 14); e.tekerYer(b, tk);
        while (tekerT[i] > 1) { tekerT[i] -= 1; const s = Math.random() < 0.5 ? 0 : 2; toz.teker(tk[s], tk[s + 1], vx, vz, kay); }
        bulutT[i] += adt * b.v * 0.42; while (bulutT[i] > 1) { bulutT[i] -= 1; toz.bulut(b.ax - Math.sin(b.psi) * 1.6, b.az - Math.cos(b.psi) * 1.6, vx, vz, (i === 0 ? 0.35 : 1) * (0.6 + 0.4 * Math.min(1, b.v / 12))); }
      }
      if (b.olay.includes('kaza')) { toz.patla(b.ax, b.az, vx, vz); cosku = 1; if (i === 0) kam.sars = 1; }
      if (b.olay.includes('teker') || b.olay.includes('surtme')) { toz.teker(b.ax, b.az, vx, vz, 1.2); if (i === 0) kam.sars = Math.max(kam.sars, 0.5); }
      G.uEkip.value[i].set(b.x, 0, b.z, b.durum === 'kaza' ? 0.7 : Math.min(1, b.v / 6));
    }
    toz.guncelle(adt);
    const hedefCosku = yaris.durum === 'geri' ? 0.4 : b0.durum === 'bitti' ? 0.95 : 0.22;
    cosku += (hedefCosku - cosku) * (1 - Math.exp(-adt * 0.8)); G.uRuzgar.value.set(0, 0.02, -0.10 * Math.min(1, b0.v / F.VMAX), cosku);
    arayuz.guncelle(yaris, adt); ses.guncelle(yaris, ekipler, cosku, adt);
    for (const b of B) b.olay.length = 0;
    kalabalik.guncelle(kamera.position, mobil ? 45 : 70); kamera.getWorldDirection(_f); isik.guncelle(_p.set(b0.ax, 0, b0.az), _f);
    renderer.info.reset(); tuval.ciz(sahne, kamera, toz.sahne); bilgi = { cizim: renderer.info.render.calls, ucgen: renderer.info.render.triangles };
    if (mobil && yaris.sonT > 7) yeniden();
  };
  let yavas = 0;
  const dongu = () => {
    const t = performance.now(), ham = (t - t0) / 1000, dt = Math.min(0.05, ham); t0 = t; sure.push(ham * 1000); if (sure.length > 300) sure.shift();
    if (ham > 0.0215 && ham < 0.2) { if (++yavas > 45 && pikselSinir > 0.9e6) { pikselSinir *= 0.75; yavas = 0; boyutla(); } } else if (yavas > 0) yavas -= 0.5;
    kare(dt); requestAnimationFrame(dongu);
  };
  arayuz.hazir(); dongu();

  const gl = renderer.getContext(), px = new Uint8Array(4);
  window.__H = { hazir: true, G, tuval, renderer, sahne, ekipler, kam, toz, ses, tus,
    get yaris() { return yaris; }, kam2(a) { sabit = a; }, yeniden,
    /** Yarışı sn saniye ileri sarar (çizmeden). */
    ileri(sn) { for (let i = 0; i < sn * 120; i++) { yaris.adim(HZ, girdi); if (i % 2 === 0) { for (let j = 0; j < 4; j++) ekipler[j].guncelle(yaris.B[j], 1 / 60, kamera.position, G.uZaman.value); G.uZaman.value += 1 / 60; if (!sabit) kam.guncelle(yaris.B[0], 1 / 60, 1, yaris.B); } for (const b of yaris.B) b.olay.length = 0; } return yaris.B.map(b => [b.durum, +b.s.toFixed(0), +b.v.toFixed(1)]); },
    olc() { const s = sure.slice().sort((a, b) => a - b); return { ort: +(s.reduce((a, b) => a + b, 0) / s.length).toFixed(2), p95: +s[Math.floor(s.length * 0.95)].toFixed(2), enk: +s[s.length - 1].toFixed(1), ...bilgi }; },
    /** Art arda n kare çizip kare başına gerçek süreyi ölçer (ekran tazelemesinden bağımsız). */
    yuk(n = 60) { kare(1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const a = performance.now(); for (let i = 0; i < n; i++) kare(1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return { ms: +((performance.now() - a) / n).toFixed(2), ...bilgi }; } };
}
basla().catch(e => { console.error('BASLAMA HATASI', e && (e.stack || e)); document.body.insertAdjacentHTML('beforeend', '<pre style="position:fixed;top:0;left:0;color:#fff;background:#900;padding:8px;z-index:9;white-space:pre-wrap">' + (e.stack || e) + '</pre>'); });
