// Tarih boyunca Hipodrom (yıl çubuklu sayfa): ne zaman ne kadarı yapıldı, yandı, yıkıldı, yeniden yapıldı.
// Çubuk τ (saniye) üstündedir; sayfadaki her yapının, evin, ağacın, ateşin hâli yalnız τ'nun işlevidir. İnsanların, alevlerin, bayrakların kıpırtısı ise gerçek saatle akar.
import * as THREE from 'three';
import { OrbitControls } from '../../istanbul3d-v2/lib/OrbitControls.js';
import { clamp, lerp, sstep, PI, O, DENIZ } from './ortak.js?v=4';
import { havaKur, U, denizMalzeme, iskeletMalzeme } from './malzeme.js?v=4';
import { Kadro } from './iskelet.js?v=4';
import { insanIskelet } from './klip.js?v=4';
import { giydir, KIYAFET } from './kiyafet.js?v=4';
import { hayvanKur } from './hayvan.js?v=4';
import { cevreKur } from './cevre.js?v=4';
import { hipodromKur, profil, SPY, GD, GN, KB0, KB1 } from './hipodrom.js?v=4';
import { anitKur } from './anit.js?v=4';
import { yapilarKur } from './yapilar.js?v=4';
import { ekYapilar } from './ekyapi.js?v=4';
import { avluKur, avluKot, ufakOnarim } from './onarim.js?v=4';
import { tribunKur } from './tribun.js?v=4';
import { efektKur } from './efekt.js?v=4';
import { yardim } from './yardim.js?v=4';
import { GOZ, LOCAS, KAPIS, SPINAS, SU, DOLGU, KIYI, ayakta } from './olay.js?v=4';
import { TOP, tOf, yilOf } from './zaman.js?v=4';
import { sesKur } from './ses.js?v=4';
import { insaatKur } from './insaat.js?v=4';
import { yasamKur } from './yasam.js?v=4';
import { havaCizelge } from './havacizelge.js?v=4';
import { arayuzKur } from './arayuz.js?v=4';
import { izKur } from './iz.js?v=4';
import { sahilKur } from './sahil.js?v=4';
const Q = new URLSearchParams(location.search), $ = (id) => document.getElementById(id), V = '?v=4', PHONE = Q.has('tel') || matchMedia('(pointer:coarse)').matches || innerWidth < 760, DENE = Q.has('dene');
const yukle = (f) => $('load').querySelector('i').style.setProperty('--y', f + '%'), nefes = () => new Promise((r) => setTimeout(r, 0));

// ---------- sahne, kamera ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: DENE }); renderer.toneMapping = THREE.NeutralToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; const KADEME = (PHONE ? [1.75, 1.45, 1.2, 1] : [2, 1.65, 1.35, 1.1, 0.9]).map((k) => Math.min(k, devicePixelRatio || 1)).filter((k, i, L) => L.indexOf(k) === i); let PR = KADEME[0]; renderer.setPixelRatio(PR); renderer.setSize(innerWidth, innerHeight); $('app').append(renderer.domElement);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.4, 7000), ctl = new OrbitControls(cam, renderer.domElement); Object.assign(ctl, { enableDamping: true, dampingFactor: 0.09, minDistance: 5, maxDistance: 1200, maxPolarAngle: 1.53, zoomSpeed: 0.9, rotateSpeed: 0.6, screenSpacePanning: false });
const HAVA_ = havaKur(scene, renderer, PHONE), deniz = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000).rotateX(-PI / 2), denizMalzeme()); deniz.position.y = DENIZ; scene.add(deniz); yukle(6);
const C = await cevreKur({ scene, PHONE, renderer, V }); yukle(22); await nefes(); const HP = hipodromKur({ scene, PHONE }); yukle(34); await nefes(); const A = anitKur({ scene, PHONE, KS: HP.KS }); yukle(42); await nefes();
const Y = await yapilarKur({ scene, V }); await Promise.all([Y.yukle('biz'), Y.yukle('aya')]); yukle(58); const EY = ekYapilar({ scene, C, Y, PHONE }); await nefes(); const kalan = Promise.all(['osm', 'uzak', 'mod'].map(Y.yukle));
const isk = iskeletMalzeme(insanIskelet()), K = new Kadro(scene, { zemin: C.zeminY, detay: PHONE ? 0.62 : 1 }), G = giydir(K, isk), HY = hayvanKur(K), TR = tribunKur({ scene, isk, PHONE, HP }), EF = efektKur({ scene, PHONE, zeminY: C.zeminY }), SES = sesKur(); yukle(70); await nefes();
const SG = new THREE.Group(); scene.add(SG); const ctx = { THREE, scene, cam, K, G, HY, TR, EF, C, HP, A, Y, SG, O, SPY, KIYAFET, PHONE, SES, az: PHONE ? 0.42 : 1, zemin: C.zeminY, agac: [] }; Object.assign(ctx, yardim(ctx));

// ---------- durum ----------
const S = { t: 0, hedef: 0, oyna: false, hiz: 1, plan: null, bitis: null, surukle: false, saat: 0, yuru: { on: false, x: 0, z: 0, yaw: 0, pitch: -0.02 }, akis: 0 };
await kalan; avluKur(Y, scene, PHONE); ufakOnarim(Y, scene); yukle(82); const IN = insaatKur(ctx); yukle(90); await nefes(); const YS = yasamKur(ctx); C.agacEkle([...Y.bahce(), ...ctx.agac]); yukle(96); await nefes();
const c0 = {}, IZ = izKur(scene), SH = sahilKur({ scene, C }); let dt_ = 0;
// τ anını kur
function kur(t, dt) {
  const dg = DOLGU(t); C.adim(t, dg, KIYI(t), S.oyna || DENE === false); for (let i = 0; i < GN; i++) { const b = i * 4, e = (GN + i) * 4; if (i >= KB0 && i < KB1) { const l = LOCAS.at(t, c0); GD[b] = l.h > -40 && l.h < 20 ? l.h : 99; GD[b + 1] = 0.5; GD[b + 2] = l.s; GD[e] = l.k; GD[e + 1] = l.o; continue; } const c = GOZ[i].at(t, c0); GD[b] = c.h; GD[b + 1] = c.r < 0 && c.h < 90 ? -1 : c.r; GD[b + 2] = c.s; GD[b + 3] = c.w; GD[e] = c.k; GD[e + 1] = c.o; } HP.yaz();
  for (const [q, D, top] of [[HP.loca, LOCAS, 23.4], [HP.kapi, KAPIS, 20.7], [HP.sp, SPINAS, 3]]) { const c = D.at(t, c0), v = c.h > -40; q.m.visible = v; if (v) q.ot.value = c.o; if (v) q.kes.set(c.h > 90 ? 999 : c.h, c.h > 90 ? 0 : c.r < 0 ? -1 : c.r, 0, c.s); void top; } HP.su.visible = t > SU[0] && t < SU[1];
  A.adim(t); Y.adim(t, dg); EY.adim(t); IN.adim(t, dt, S); YS.adim(t, dt, S); SH.adim(t); IZ.adim(t, dt, dg * O.DOLGU, S.yuru.on, cam.position.distanceTo(ctl.target));
}
// ---------- kamera: yalnız kullanıcı oynatır ----------
// boş alan: kartın sağı, alt şeridin üstü. Sahnenin ortası pencerenin değil bu alanın ortasıdır; kart kapanınca yavaşça ortalanır
const bos = { x: 0, y: 0, hx: 0, hy: 0, w: 1, h: 1 }; function bosAlan(anlik) { const W = innerWidth, H = innerHeight, kr = $('kart').getBoundingClientRect(), dr = $('dock').getBoundingClientRect(), yan = !S.yuru.on && W > 760 && !$('kart').classList.contains('kapali'), sol = yan ? kr.right : 0, ust = W > 760 ? 48 : Math.min(kr.bottom, H * 0.3), alt = H - dr.top; Object.assign(bos, { w: W - sol, h: H - ust - alt, hx: S.yuru.on ? 0 : sol / 2, hy: S.yuru.on ? 0 : (ust - alt) / 2 }); document.body.style.setProperty('--sol', sol + 'px'); if (anlik) { bos.x = bos.hx; bos.y = bos.hy; bos.e = null; } }
const bosYaz = (dt) => { const f = 1 - Math.exp(-dt * 5); bos.x += (bos.hx - bos.x) * f; bos.y += (bos.hy - bos.y) * f; const e = innerWidth + '|' + innerHeight + '|' + bos.x.toFixed(1) + '|' + bos.y.toFixed(1); if (e !== bos.e) { bos.e = e; cam.setViewOffset(innerWidth, innerHeight, -bos.x, -bos.y, innerWidth, innerHeight); } };
// açılış bakışı: Hipodrom'un tamamı boş alana sığacak uzaklık hesaplanır
const EVN = (() => { const P = []; for (const z of [-62, 62]) for (const y of [0, 22]) P.push([188, y, z], [-199, y, z]); for (let i = 1; i < 8; i++) { const a = -PI / 2 - (PI * i) / 8; for (const y of [-17, 25]) P.push([-199 + Math.cos(a) * 62, y, Math.sin(a) * 62]); } return P.map((p) => new THREE.Vector3(...p)); })();
function evHesap() { const a = bos.w / bos.h, yn = new THREE.Vector3(...(a > 1.25 ? [-0.64, 0.52, -0.57] : a > 0.85 ? [-0.74, 0.62, -0.42] : [-0.86, 0.74, -0.24])).normalize(), c = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 1, 9000), T = new THREE.Vector3(-36, 0, 0), v = new THREE.Vector3(), sag = new THREE.Vector3(), ile = new THREE.Vector3(-yn.x, 0, -yn.z).normalize(); let D = 500; sag.crossVectors(ile, c.up).normalize(); for (let k = 0; k < 30; k++) { c.position.copy(T).addScaledVector(yn, D); c.lookAt(T); c.updateMatrixWorld(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const p of EVN) { v.copy(p).project(c); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); } const m = Math.tan((21 * PI) / 180) * D; T.addScaledVector(sag, ((x0 + x1) / 2) * m * c.aspect * 0.8).addScaledVector(ile, (((y0 + y1) / 2) * m * 0.8) / yn.y); D *= lerp(1, Math.max(((x1 - x0) / 2) * innerWidth / (bos.w - 44), ((y1 - y0) / 2) * innerHeight / (bos.h - 26)), 0.7); D = clamp(D, 200, 1100); } { const gen = a > 1.25 ? 1.34 : 1.05; D *= gen; T.addScaledVector(ile, a > 1.25 ? 0.12 * D : 0); c.position.copy(T).addScaledVector(yn, D); } return [c.position.x, c.position.y, c.position.z, T.x, T.y, T.z]; }
const kamKoy = (k) => { cam.position.set(k[0], k[1], k[2]); ctl.target.set(k[3], k[4], k[5]); if (!S.yuru.on) { cam.fov = 42; cam.updateProjectionMatrix(); } ctl.update(); };
let ucus = null; const uc = (k, ms = 900) => { ucus = { c0: cam.position.clone(), t0: ctl.target.clone(), c1: new THREE.Vector3(k[0], k[1], k[2]), t1: new THREE.Vector3(k[3], k[4], k[5]), s: performance.now(), ms }; }; let kamOyn = false; for (const e of ['pointerdown', 'wheel']) renderer.domElement.addEventListener(e, () => { ucus = null; kamOyn = true; }, { passive: true });
// yakından bakış: yalnız düğmeyle. Dar ekranda biraz geri çekilir
const yakin = (k) => { const f = clamp(1.3 / (bos.w / bos.h), 1, 1.8); kamOyn = true; uc([k[3] + (k[0] - k[3]) * f, k[4] + (k[1] - k[4]) * f, k[5] + (k[2] - k[5]) * f, k[3], k[4], k[5]], 1500); };
// ---------- yürüyüş ----------
const Yw = S.yuru, tus = {}, joy = { x: 0, y: 0, id: null };
const yuruY = (x, z) => { const y0 = C.zeminY(x, z), av = S.t > tOf(1616.6) ? avluKot(x, z) : null; if (av !== null) return av; if (Math.abs(z) < O.SW && x > O.S0 && x < O.S1 && SPINAS.at(S.t, c0).h > 1.5) return Math.max(y0, SPY); const r = x > O.US ? (x < O.UC ? Math.abs(z) : 0) : Math.hypot(x - O.US, z); if (r > O.AR && r < O.DIS && x < O.UC) { const i = x > O.US ? (z < 0 ? Math.floor((O.UC - x) / 6.7) : 81 + Math.floor((x - O.US) / 6.7)) : 68; if (GD[clamp(i, 0, GN - 1) * 4] >= 90) return Math.max(y0, profil(r)); } return y0; };
function yuruAc() { const t = ctl.target; Yw.on = true; Yw.x = clamp(t.x, -230, 330); Yw.z = clamp(t.z, -160, 160); if (Math.abs(Yw.z) < 7) Yw.z = -18; Yw.yaw = Math.atan2(t.x - cam.position.x, t.z - cam.position.z); Yw.pitch = 0.04; Yw.y = null; ctl.enabled = false; ucus = null; cam.fov = 62; cam.updateProjectionMatrix(); document.body.classList.add('yuru'); bosAlan(); UI.yuruIpucu(PHONE); UI.olay('yuru'); }
function yuruKapat(sus) { Yw.on = false; ctl.enabled = true; cam.fov = 42; cam.updateProjectionMatrix(); document.body.classList.remove('yuru'); bosAlan(); UI.cipYenile(); if (!sus) { const y = C.zeminY(Yw.x, Yw.z); kamKoy([Yw.x - Math.sin(Yw.yaw) * 90, y + 60, Yw.z - Math.cos(Yw.yaw) * 90, Yw.x + Math.sin(Yw.yaw) * 20, y + 3, Yw.z + Math.cos(Yw.yaw) * 20]); } }
function yuruAdim(dt) { const ileri = (tus.KeyW || tus.ArrowUp ? 1 : 0) - (tus.KeyS || tus.ArrowDown ? 1 : 0) - joy.y, yan = (tus.KeyD ? 1 : 0) - (tus.KeyA ? 1 : 0) + joy.x, don = (tus.ArrowLeft ? 1 : 0) - (tus.ArrowRight ? 1 : 0), h = (tus.ShiftLeft || tus.ShiftRight ? 16 : 5.5) * dt; if (don) Yw.yaw += don * dt * 1.6; if (ileri || yan) { Yw.x = clamp(Yw.x + (Math.sin(Yw.yaw) * ileri - Math.cos(Yw.yaw) * yan) * h, -420, 560); Yw.z = clamp(Yw.z + (Math.cos(Yw.yaw) * ileri + Math.sin(Yw.yaw) * yan) * h, -420, 420); }
  const y = yuruY(Yw.x, Yw.z) + 1.68; Yw.y = Yw.y === null ? y : lerp(Yw.y, y, 1 - Math.exp(-dt * 9)); cam.position.set(Yw.x, Yw.y, Yw.z); const c = Math.cos(Yw.pitch); ctl.target.set(Yw.x + Math.sin(Yw.yaw) * c * 10, Yw.y + Math.sin(Yw.pitch) * 10, Yw.z + Math.cos(Yw.yaw) * c * 10); cam.lookAt(ctl.target); }
{ const j = $('joy'), kn = $('joy-k'), set = (e) => { const r = j.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2), L = Math.max(1, Math.hypot(dx, dy)); joy.x = dx / L; joy.y = dy / L; kn.style.transform = `translate(${joy.x * 34}px,${joy.y * 34}px)`; }; j.addEventListener('pointerdown', (e) => { joy.id = e.pointerId; j.setPointerCapture(e.pointerId); set(e); e.stopPropagation(); }); j.addEventListener('pointermove', (e) => { if (joy.id === e.pointerId) set(e); }); const bit = (e) => { if (joy.id === e.pointerId) { joy.id = null; joy.x = joy.y = 0; kn.style.transform = ''; } }; j.addEventListener('pointerup', bit); j.addEventListener('pointercancel', bit);
  let bak = null; const el = renderer.domElement; el.addEventListener('pointerdown', (e) => { if (Yw.on) bak = { id: e.pointerId, x: e.clientX, y: e.clientY }; }); el.addEventListener('pointermove', (e) => { if (Yw.on && bak && bak.id === e.pointerId) { Yw.yaw += (e.clientX - bak.x) * 0.0042; Yw.pitch = clamp(Yw.pitch + (e.clientY - bak.y) * 0.0034, -1.1, 1.2); bak.x = e.clientX; bak.y = e.clientY; } }); const birak = (e) => { if (bak && bak.id === e.pointerId) bak = null; }; el.addEventListener('pointerup', birak); el.addEventListener('pointercancel', birak); }
// ---------- zaman ----------
const TABAN = TOP / 330;                                                         // 1× hızda baştan sona 5,5 dakika
const git = (t, anlik) => { S.hedef = clamp(t, 0, TOP); if (anlik) S.t = S.hedef; };
const oynat = (v) => { S.oyna = v ?? !S.oyna; S.plan = S.bitis = null; if (S.oyna && S.t >= TOP - 0.05) S.t = 0; S.hedef = S.t; UI.oynaYaz(); };
const durdur = () => { S.plan = S.bitis = null; if (S.oyna) { S.oyna = false; S.hedef = S.t; UI.oynaYaz(); } };
const olaya = (a, b) => { S.oyna = false; S.bitis = null; S.hedef = clamp(a, 0, TOP); S.plan = { b }; UI.oynaYaz(); };                       // önce a'ya sar, sonra oynat, b'de dur (b yoksa sona kadar)
const UI = arayuzKur({ S, C, Y, HP, YS, cam, ctl, renderer, scene, SES, PHONE, DENE, Q, git, oynat, olaya, durdur, taban: TABAN, yanma: C.yanma, IZ, bosAlan, evKam: () => { if (Yw.on) yuruKapat(true); kamOyn = false; uc(evHesap()); }, yuruAc, yuruKapat, yakin, tus, uc, THREE });
addEventListener('keydown', (e) => { if (/INPUT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range') return; tus[e.code] = true; if (e.code === 'Escape') { if (Yw.on) yuruKapat(); else UI.sec(null); } if (e.code === 'Space') { e.preventDefault(); if (e.target.blur && e.target.tagName === 'BUTTON') e.target.blur(); if (!e.repeat) oynat(); } if (Yw.on || e.target.type === 'range') return; if (e.code === 'ArrowRight') UI.adimla(1); if (e.code === 'ArrowLeft') UI.adimla(-1); }); addEventListener('keyup', (e) => { tus[e.code] = false; if (e.code === 'Space' && !/INPUT|TEXTAREA/.test(e.target.tagName)) e.preventDefault(); }); addEventListener('blur', () => { for (const k in tus) tus[k] = false; });

// ---------- döngü ----------
let son = performance.now(), kareN = 0, golgeAra = PHONE ? 2 : 1, golgeR = 0, gunes = 0; const _t = new THREE.Vector3(), HC = havaCizelge();
function ciz(dt) {
  kareN++; U.uZ.value += dt; S.saat += dt; const t0 = S.t; if (S.oyna) { const son = S.bitis ?? TOP; S.t = Math.min(son, S.t + dt * S.hiz); S.hedef = S.t; if (S.t >= son) oynat(false); } else if (Math.abs(S.hedef - S.t) > 1e-4) { const d = S.hedef - S.t; S.t = Math.abs(d) < 0.004 ? S.hedef : S.t + d * (1 - Math.exp(-dt * (S.surukle ? 11 : 5.5))); } if (S.plan && Math.abs(S.hedef - S.t) < 0.1) { const b = S.plan.b; oynat(true); S.bitis = b; } S.akis = (S.t - t0) / Math.max(dt, 1e-3); dt_ = dt;
  kur(S.t, dt);
  if (ucus) { const f = clamp((performance.now() - ucus.s) / ucus.ms, 0, 1), e = f * f * (3 - 2 * f); cam.position.lerpVectors(ucus.c0, ucus.c1, e); ctl.target.lerpVectors(ucus.t0, ucus.t1, e); cam.lookAt(ctl.target); if (f >= 1) ucus = null; } else if (Yw.on) yuruAdim(dt); else { ctl.target.x = clamp(ctl.target.x, -460, 1060); ctl.target.z = clamp(ctl.target.z, -640, 700); ctl.target.y = clamp(ctl.target.y, -20, 60); ctl.update(); const y = Math.max(C.zeminY(cam.position.x, cam.position.z), DENIZ) + 1.4; if (cam.position.y < y) cam.position.y = y; }
  bosYaz(dt); cam.updateMatrixWorld(); K.adim(S.saat, cam, S.t); TR.adim(cam, S.t); gunes += S.oyna ? dt * Math.min(2, S.hiz) : 0; { const h = HC(S.t, gunes); HAVA_.karis(h.L, h.az, h.yk); } EF.adim(S.t, cam, scene.fog, HAVA_.gun, HAVA_.hemi, renderer.toneMappingExposure); SES.adim(dt, cam, S);
  const d = cam.position.distanceTo(ctl.target), nr = Yw.on ? 0.3 : clamp(d * 0.022, 0.4, 9); if (Math.abs(nr / cam.near - 1) > 0.15) { cam.near = nr; cam.updateProjectionMatrix(); } let R, g = ctl.target; if (Yw.on) { R = 62; g = _t.set(Yw.x + Math.sin(Yw.yaw) * 40, C.zeminY(Yw.x, Yw.z), Yw.z + Math.cos(Yw.yaw) * 40); } else { R = clamp(d * 0.85, 34, 340); cam.getWorldDirection(_t); const k = clamp(d * 0.12, 0, 40); g = _t.multiplyScalar(k).add(ctl.target); g.y = 4; } if (golgeR && Math.abs(R / golgeR - 1) < 0.12) R = golgeR; golgeR = R; HAVA_.golge(g.x, g.y, g.z, R); HAVA_.gun.shadow.autoUpdate = false; { const ara = PHONE && !S.oyna && Math.abs(S.akis) < 0.01 && !Yw.on ? golgeAra * 2 : golgeAra; if (kareN % ara === 0) HAVA_.gun.shadow.needsUpdate = true; }
  renderer.render(scene, cam); UI.adim(kareN, dt);
}
// adresin sonuna #olcum yazılınca köşede hız görünür (yalnız deneme için)
const OLC = location.hash === '#olcum' ? document.body.appendChild(Object.assign(document.createElement('div'), { style: 'position:fixed;right:10px;top:60px;z-index:60;background:#000c;color:#fff;font:600 13px monospace;padding:6px 9px;border-radius:8px;white-space:pre' })) : null; let olcN = 0, olcT = 0, olcE = 0;
function olcum(ham) { olcN++; olcT += ham; olcE = Math.max(olcE, ham); if (olcT < 1000) return; OLC.textContent = `${(1000 / (olcT / olcN)).toFixed(0)} kare/sn  en uzun ${olcE.toFixed(0)} ms\nçözünürlük ${PR.toFixed(2)}  gölge 1/${golgeAra}\nüçgen ${(renderer.info.render.triangles / 1e6).toFixed(2)} M  çağrı ${renderer.info.render.calls}\nyıl ${yilOf(S.t).toFixed(2)}`; olcN = olcT = olcE = 0; }
function kare(now) { requestAnimationFrame(kare); const ham = now - son; son = now; if (document.hidden || ham <= 0) return; if (OLC) olcum(ham); ciz(Math.min(0.06, ham / 1000)); if (ham < 250) kalite(now, ham); }
// kalite: kareler uzarsa çözünürlük bir kademe iner. İnmek işe yaramadıysa (pil tasarrufu ya da tarayıcının 30 kare sınırı) geri alınır, yerine gölge ve figür ayrıntısı seyreltilir
let kd = 0, kdOnce = 0, kdKilit = 0, kdT = performance.now() + 2500, kdN = []; const kdKoy = (k) => { kd = k; PR = KADEME[k]; renderer.setPixelRatio(PR); };
function kalite(now, ham) { if (now < kdT) return; kdN.push(ham); if (kdN.length < 24 || now - kdT < 2400) return; const o = kdN.sort((a, b) => a - b)[kdN.length >> 1]; kdN = []; kdT = now + 200; if (kdOnce && o > kdOnce * 0.9) { kdKoy(kd - 1); kdKilit = now + 600000; } else if (o > 29 && now > kdKilit && kd < KADEME.length - 1) { kdOnce = o; kdKoy(kd + 1); return; } else if (o > 38 && golgeAra < 4) { golgeAra++; K.detay = Math.max(0.45, K.detay * 0.8); } kdOnce = 0; }
addEventListener('resize', () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); UI.boyut(); bosAlan(true); if (!kamOyn && !Yw.on) kamKoy(evHesap()); });
{ const y = parseFloat(Q.get('yil')), c = (Q.get('cam') || '').split(',').map(Number); git(isFinite(y) ? tOf(y) : tOf(596), true); UI.basla(); bosAlan(true); if (c.length === 6 && c.every(isFinite)) { kamOyn = true; kamKoy(c); } else kamKoy(evHesap()); }
yukle(100); const L_ = $('load'); L_.style.opacity = 0; L_.style.pointerEvents = 'none'; setTimeout(() => L_.remove(), DENE ? 0 : 700);
if (DENE) Object.assign(window, { S, K, G, HY, TR, EF, HP, A, C, Y, IN, YS, UI, ctx, cam, ctl, renderer, scene, U, HAVA_, GOZ, tOf, yilOf, ayakta, kos: (y, o = {}) => { S.oyna = false; git(o.tau ? y : tOf(y), true); C.tazele(); for (let i = 0; i < (o.n ?? 2); i++) ciz(o.dt ?? 0.05); return `τ ${S.t.toFixed(2)} yıl ${yilOf(S.t).toFixed(2)} ev ${C.evSay} figür ${K.say}/${K.L.length} üçgen ${renderer.info.render.triangles} çağrı ${renderer.info.render.calls} ayakta ${(100 * ayakta(S.t)).toFixed(0)}%`; }, bak: (...k) => { kamKoy(k); if (k[6]) { cam.fov = k[6]; cam.updateProjectionMatrix(); } }, ev: () => { bosAlan(true); kamKoy(evHesap()); return evHesap().map((v) => +v.toFixed(0)); }, ciz, oynat, git }), (window.hazir = 1); else requestAnimationFrame(kare);
void sstep;
