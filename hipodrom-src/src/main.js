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
import { Yaris, KISILIK, N } from './yaris.js';
import { Enkaz } from './enkaz.js';
import { O } from './olcu.js';
import { Kamera } from './kamera.js';
import { Toz } from './toz.js';
import { F, kazaYap } from './fizik.js';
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
  const [D, K, R] = await Promise.all([dokulariYukle(), modelleriYukle(), import('@dimforge/rapier3d-compat').then(async m => { await m.default.init(); return m.default; })]);
  G.uFirca.value = D.firca;
  const mal = malzemeler(D, { mobil });
  const sahne = new THREE.Scene(), duran = new THREE.Group(), oynak = new THREE.Group(); sahne.add(duran, oynak);
  const kamera = new THREE.PerspectiveCamera(58, 1, 0.3, 1600);
  const gok = new THREE.Mesh(new THREE.SphereGeometry(50, 24, 12), gokMalzeme()); gok.frustumCulled = false; gok.renderOrder = 999; sahne.add(gok);
  const spina = spinaKur(mal, K.H), carceres = carceresKur(mal, K.H);
  duran.add(tribunKur(mal).grup, spina, kathismaKur(mal, K.H), carceres);
  const kapilar = carceres.userData.kapilar || [], sayac = spina.userData.sayac || null; for (const k of kapilar) oynak.add(k.L, k.R); if (sayac) for (const m of [...sayac.yumurta, ...sayac.yunus]) oynak.add(m);
  const kalabalik = kalabalikKur(mal); duran.add(kalabalik.grup);
  const ortak = ortakMalzeme(), ekipler = KISILIK.map((_, i) => { const e = new Ekip(K, i, ortak, i === 0 && !mobil); oynak.add(e.kok); return e; });
  const isik = new Isik(sahne, mobil ? { yakin: 2048, orta: 1024, uzak: [4096, 1024] } : {}), tuval = new Tuval(renderer, D.kagit), toz = new Toz(D.toz, tuval), kam = new Kamera(kamera), ses = new Ses(q.has('sessiz'));
  const enkaz = new Enkaz(R, 1), izler = mal.izler || null;
  const oto = q.has('oto') || mobil, yeniYaris = () => new Yaris({ oto, geri: q.has('hizli') ? 0.4 : 5.6, tohum: q.get('tohum') ? +q.get('tohum') : 1 + Math.floor(Math.random() * 500), tur: q.get('tur') ? +q.get('tur') : undefined, enkaz });
  let yaris = yeniYaris(), sabit = q.get('kam') ? q.get('kam').split(',').map(Number) : null, durdu = false, kapiA = 0, sayacN = -1;

  // iç çözünürlük: piksel sayısı sınırlanır (Retina ekranda tam çözünürlük gereksiz); kareler gecikirse sınır düşer
  let pikselSinir = mobil ? 1.4e6 : 3.2e6;
  const boyutla = () => { const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.floor(innerWidth * dpr), h = Math.floor(innerHeight * dpr); renderer.setSize(w, h, false); kamera.aspect = w / h; kamera.updateProjectionMatrix(); tuval.boyut(w, h, q.get('ic') ? +q.get('ic') : Math.min(1, Math.sqrt(pikselSinir / (w * h)))); };
  addEventListener('resize', boyutla); boyutla();

  // tuşlar
  const tus = {}, girdi = { gaz: 0, fren: 0, don: 0, kamci: false }; let kamciIstek = false;
  const yeniden = () => { yaris = yeniYaris(); ekipler.forEach(e => e.sifirla()); kam.sifirla(); toz.n = 0; arayuz.sifirla(); ses.sifirla(); kapiA = 0; sayacN = -1; if (izler) izler.sil(); };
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

  const HZ = 1 / 120, _f = new THREE.Vector3(), _p = new THREE.Vector3(), tk = [0, 0, 0, 0], tekerT = new Float32Array(N), bulutT = new Float32Array(N), enkazT = new Float32Array(N);
  let birikim = 0, cosku = 0.3, t0 = performance.now(), sure = [], bilgi = {};
  const kamKur = () => { kamera.position.set(sabit[0], sabit[1], sabit[2]); kamera.lookAt(sabit[3], sabit[4], sabit[5]); kamera.fov = sabit[6] || 58; kamera.updateProjectionMatrix(); };
  kamera.position.set(-20, 5, -120); kamera.lookAt(0, 0, 0);
  renderer.setRenderTarget(tuval.rtA); isik.guncelle(kamera.position, new THREE.Vector3(0, 0, 1)); isik.pisir(renderer, sahne, kamera, duran, oynak);
  /** Çizim durumunu yarışa uydurur (ekipler, kapılar, tur sayacı, toz, kalabalık). */
  const sahneGuncelle = (adt) => {
    const B = yaris.B, b0 = B[0];
    // çıkış kapıları: işaretle birlikte iki kanat dışa açılır
    kapiA += ((yaris.durum === 'geri' ? 0 : 1) - kapiA) * (1 - Math.exp(-adt * 7)); for (const k of kapilar) { k.L.rotation.y = kapiA * 1.95; k.R.rotation.y = -kapiA * 1.95; }
    // tur sayacı: öndeki araba her turu bitirdiğinde bir yumurta iner, bir yunus başını eğer
    if (sayac && sayacN !== yaris.lider) { sayacN = yaris.lider; sayac.yumurta.forEach((m, i) => { m.visible = i >= sayacN; }); sayac.yunus.forEach((m, i) => { m.rotation.z = i < sayacN ? -1.2 : 0; }); }
    for (let i = 0; i < N; i++) {
      const b = B[i], e = ekipler[i], vx = Math.sin(b.th) * b.v, vz = Math.cos(b.th) * b.v, yakin = Math.abs(b.x - b0.x) + Math.abs(b.z - b0.z) < 60;
      e.guncelle(b, adt, kamera.position, G.uZaman.value, enkaz);
      for (let j = 0; j < e.nal.length; j += 2) { if (i === 0 || Math.random() < (yakin ? 0.6 : 0.25)) toz.nal(e.nal[j], e.nal[j + 1], vx, vz); if (izler && yakin) izler.nal(e.nal[j], e.nal[j + 1]); }
      if (b.durum !== 'kaza' && b.v > 2) {
        const kay = Math.min(1.5, Math.abs(b.u) / 2);
        tekerT[i] += adt * (b.v * 0.35 + kay * 14); e.tekerYer(b, tk);
        while (tekerT[i] > 1) { tekerT[i] -= 1; const s = Math.random() < 0.5 ? 0 : 2; toz.teker(tk[s], tk[s + 1], vx, vz, kay); }
        bulutT[i] += adt * b.v * 0.42; while (bulutT[i] > 1) { bulutT[i] -= 1; toz.bulut(b.ax - Math.sin(b.psi) * 1.6, b.az - Math.cos(b.psi) * 1.6, vx, vz, (i === 0 ? 0.35 : 1) * (0.6 + 0.4 * Math.min(1, b.v / 12))); }
        if (izler && b.hop < 0.03) izler.teker(i, tk[0], tk[1], tk[2], tk[3], 0.55 + 0.45 * kay);
      } else if (izler) izler.kes(i);
      if (b.olay.includes('kaza')) { toz.patla(b.ax, b.az, vx, vz, 0.4); cosku = 1; if (yakin) kam.sars = Math.max(kam.sars, i === 0 ? 1 : 0.6); }
      for (const v of b.vurus) { const g = Math.min(3, v[1]); for (let n = 0; n < 1 + g; n++) toz.teker(v[2], v[3], vx, vz, 0.6 + g * 0.4); if (g > 2.2) toz.patla(v[2], v[3], vx * 0.3, vz * 0.3, 0.2); if (i === 0) kam.sars = Math.max(kam.sars, Math.min(1, 0.2 + g * 0.22)); }
      // sürüklenen enkaz ve boşta koşan atlar toz kaldırır
      const U = enkaz.birim[i];
      if (U && U.govde) { const t = U.govde.body.translation(), w = U.govde.body.linvel(), h = Math.hypot(w.x, w.z); enkazT[i] += adt * h * 0.7; while (enkazT[i] > 1) { enkazT[i] -= 1; if (t.y < 1.6) toz.bulut(t.x, t.z, w.x, w.z, 0.4); } if (izler && h > 1 && t.y < 1.0) izler.surt(t.x, t.z); }
    }
    for (const p of enkaz.parca) if (p.vur > 0) { const t = p.body.translation(); for (let n = 0; n < 2 + Math.min(4, p.vur); n++) toz.teker(t.x, t.z, 0, 0, 1.2); }
    // kalabalık en öndeki arabalara ve oyuncuya tepki verir
    const sr = yaris.sira(), sec = [0, ...sr.filter(i => i !== 0).slice(0, 3)];
    for (let k = 0; k < 4; k++) { const b = B[sec[k]]; G.uEkip.value[k].set(b.x, 0, b.z, b.durum === 'kaza' ? 0.7 : Math.min(1, b.v / 6)); }
    toz.guncelle(adt); if (izler) izler.guncelle(renderer, adt);
  };
  const kare = (dt) => {
    // fizik: sabit adımlarla
    if (!durdu) { birikim += dt; let n = 0; while (birikim >= HZ && n < 10) { girdiOku(); yaris.adim(HZ, girdi); birikim -= HZ; n++; } if (n === 10) birikim = 0; }
    const B = yaris.B, b0 = B[0], adt = durdu ? 0 : dt;
    G.uZaman.value += adt;
    if (sabit) kamKur(); else kam.guncelle(b0, adt, yaris, B);
    sahneGuncelle(adt);
    const son = yaris.lider >= yaris.turlar - 1, hedefCosku = yaris.durum === 'geri' ? 0.45 : b0.durum === 'bitti' ? 0.95 : son ? 0.5 : 0.28;
    cosku += (hedefCosku - cosku) * (1 - Math.exp(-adt * 0.8)); G.uRuzgar.value.set(0, 0.02, -0.10 * Math.min(1, b0.v / F.VMAX), cosku);
    arayuz.guncelle(yaris, adt); ses.guncelle(yaris, enkaz, cosku, adt, kamera);
    for (const b of B) { b.olay.length = 0; b.vurus.length = 0; } for (const p of enkaz.parca) p.vur = 0;
    kalabalik.guncelle(kamera.position, mobil ? 45 : 70); kamera.getWorldDirection(_f); isik.guncelle(_p.set(b0.ax, 0, b0.az), _f);
    renderer.info.reset(); tuval.ciz(sahne, kamera, toz.sahne); bilgi = { cizim: renderer.info.render.calls, ucgen: renderer.info.render.triangles };
    if (mobil && yaris.sonT > 9) yeniden();
  };
  let yavas = 0;
  const dongu = () => {
    const t = performance.now(), ham = (t - t0) / 1000, dt = Math.min(0.05, ham); t0 = t; sure.push(ham * 1000); if (sure.length > 300) sure.shift();
    if (ham > 0.0215 && ham < 0.2) { if (++yavas > 45 && pikselSinir > 0.9e6) { pikselSinir *= 0.75; yavas = 0; boyutla(); } } else if (yavas > 0) yavas -= 0.5;
    kare(dt); requestAnimationFrame(dongu);
  };
  ses.yukle().catch(e => console.warn('ses yuklenemedi', e));
  arayuz.hazir(); dongu();

  const gl = renderer.getContext(), px = new Uint8Array(4);
  window.__H = { hazir: true, sayac, izler, G, tuval, renderer, sahne, ekipler, kam, toz, ses, tus, enkaz, O,
    get yaris() { return yaris; }, kam2(a) { sabit = a; }, yeniden, kaza(i, tur, o) { kazaYap(yaris.B[i], tur, o); },
    /** Yarışı sn saniye ileri sarar (çizmeden). */
    ileri(sn) { for (let i = 0; i < sn * 120; i++) { yaris.adim(HZ, girdi); if (i % 2 === 0) { G.uZaman.value += 1 / 60; if (!sabit) kam.guncelle(yaris.B[0], 1 / 60, yaris, yaris.B); sahneGuncelle(1 / 60); } for (const b of yaris.B) { b.olay.length = 0; b.vurus.length = 0; } } return yaris.sira().map(i => 'KMYBkmyb'[i] + yaris.B[i].durum[0] + yaris.B[i].tur + ':' + yaris.B[i].s.toFixed(0)).join(' '); },
    olc() { const s = sure.slice().sort((a, b) => a - b); return { ort: +(s.reduce((a, b) => a + b, 0) / s.length).toFixed(2), p95: +s[Math.floor(s.length * 0.95)].toFixed(2), enk: +s[s.length - 1].toFixed(1), ...bilgi }; },
    /** Art arda n kare çizip kare başına gerçek süreyi ölçer (ekran tazelemesinden bağımsız). */
    yuk(n = 60) { kare(1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const a = performance.now(); for (let i = 0; i < n; i++) kare(1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return { ms: +((performance.now() - a) / n).toFixed(2), ...bilgi }; } };
}
basla().catch(e => { console.error('BASLAMA HATASI', e && (e.stack || e)); document.body.insertAdjacentHTML('beforeend', '<pre style="position:fixed;top:0;left:0;color:#fff;background:#900;padding:8px;z-index:9;white-space:pre-wrap">' + (e.stack || e) + '</pre>'); });
