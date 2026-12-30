// Haritadaki 500'ler sahnesinin dünyası: Hipodrom, anıtlar, kent, tribün kalabalığı, imparator locası, hava. Harita dosyalarına dokunmadan kurulur.
import * as THREE from 'three';
import { clamp, lerp, O, PI, DENIZ } from '../harita/src/ortak.js';
import { havaKur, U, denizMalzeme, iskeletMalzeme } from '../harita/src/malzeme.js';
import { Kadro } from '../harita/src/iskelet.js';
import { insanIskelet } from '../harita/src/klip.js';
import { giydir, KIYAFET } from '../harita/src/kiyafet.js';
import { hayvanKur } from '../harita/src/hayvan.js';
import { cevreKur } from '../harita/src/cevre.js';
import { hipodromKur, profil, SPY, KXM, N1, N2 } from '../harita/src/hipodrom.js';
import { anitKur } from '../harita/src/anit.js';
import { yapilarKur } from '../harita/src/yapilar.js';
import { tribunKur, TARAF } from '../harita/src/tribun.js';
import { efektKur } from '../harita/src/efekt.js';
import { yardim } from '../harita/src/yardim.js';
import { ortam } from '../harita/src/ortam.js';
import { DURAK } from '../harita/src/donem.js';
import { pistKur, uGunY } from './zemin.js';
import { GUNLER } from './hava.js';
import { Toz } from './toz.js';

// telefonda kenar yumuşatma: güçlü ekran kartlarında açık (beyaz sayfada atların kenarı tırtıklı durmasın), eskilerinde kapalı
const guclu = () => { try { const g = document.createElement('canvas').getContext('webgl2'), e = g.getExtension('WEBGL_debug_renderer_info'), s = e ? String(g.getParameter(e.UNMASKED_RENDERER_WEBGL)) : ''; g.getExtension('WEBGL_lose_context')?.loseContext(); return !/Mali-(4|T|G31|G5\d)|Adreno \(TM\) [345]\d\d|PowerVR/i.test(s); } catch { return false; } };
export async function dunyaKur({ kap, PHONE, DENE, yukle = () => {} }) {
  const nefes = () => new Promise((r) => setTimeout(r, 0));
  const gc = !PHONE || guclu(), renderer = new THREE.WebGLRenderer({ antialias: !PHONE || devicePixelRatio < 2 || gc, powerPreference: 'high-performance', preserveDrawingBuffer: DENE }); renderer.toneMapping = THREE.CustomToneMapping; /* renk derecesi: film.js */ renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(innerWidth, innerHeight); kap.append(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.3, 7000); cam.position.set(-196, 66, -128); cam.lookAt(-34, 0, 6);
  const HV = havaKur(scene, renderer, PHONE); { const sec = HV.sec; HV.sec = (ad, anlik) => { const h = typeof ad === 'string' ? GUNLER[ad] : ad; HV.pusG = h.ek ? h.ek.pusG : 0.42; HV.pusR = h.ek ? new THREE.Color(h.ek.pusR) : null; return sec(h, anlik); }; } const deniz = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000).rotateX(-PI / 2), denizMalzeme()); deniz.position.y = DENIZ; scene.add(deniz); yukle(6);
  const C = await cevreKur({ scene, PHONE, renderer, V: '' }); yukle(20); await nefes(); const HP = hipodromKur({ scene, PHONE }); yukle(32); await nefes(); const A = anitKur({ scene, PHONE }); yukle(42); await nefes();
  const Y = await yapilarKur({ scene, PHONE, V: '' }), isk = iskeletMalzeme(insanIskelet()), K = new Kadro(scene, { zemin: C.zeminY, detay: PHONE ? 0.62 : 1 }), G = giydir(K, isk), HY = hayvanKur(K), TR = tribunKur({ scene, isk, PHONE }), EF = efektKur({ scene, PHONE, zeminY: C.zeminY }); yukle(56); await nefes();
  const SG = new THREE.Group(); scene.add(SG); const ctx = { THREE, scene, cam, K, G, HY, TR, EF, C, HP, A, Y, SG, O, SPY, KIYAFET, PHONE, az: PHONE ? 0.42 : 1, zemin: C.zeminY, agac: [] }; Object.assign(ctx, yardim(ctx));
  const d = DURAK.find((q) => q.yil === 500), uyg = await Y.hal(500, { dolgu: 0 }); C.S.dolgu = 0; C.S.kiyi = 0; C.araziYaz(); C.meydan.position.y = 0; C.delik(false); C.boya(500); C.evler(500, null); C.uGec.value = 1; C.uYan.value = 0; uyg(); HP.hal(d.hip); A.hal(d.anit); A.turSay(0); HV.sec('yaz', true); C.agaclar(500, null, Y.bahce(500), [], [], []); yukle(70); await nefes();
  const pist = pistKur({ scene, renderer, C, PHONE }), toz = new Toz(scene, HV, PHONE);
  // tribün: Maviler kapılara yakın, Yeşiller kavisli uca doğru; aralarında Kırmızılar ve Beyazlar
  const taraf = (i, j, r) => { const s = i < N1 ? i / N1 : i < N1 + N2 ? 1 : 1 - (i - N1 - N2) / N1, q = r(); if (i < N1 + N2 / 2) { if (s < 0.4) return q < 0.72 ? r.sec(TARAF.mavi) : null; if (s < 0.56) return q < 0.4 ? r.sec(TARAF.kirmizi) : null; return q < 0.72 ? r.sec(TARAF.yesil) : null; } return s > 0.72 ? (q < 0.6 ? r.sec(TARAF.yesil) : null) : q < 0.16 ? r.sec(TARAF.beyaz) : null; };
  const or = ortam(ctx); let L = null;
  // dolu: 1 yarış günü, 0 boş tribün (talim)
  function kalabalik(dolu = 1) { K.temizle(); TR.bosalt(); EF.temizle(); toz.sil(); if (dolu > 0.5) { TR.kur({ doluluk: (i, j) => (j > 23 ? 0.6 : 0.94) * dolu, taraf, tohum: 5 }); L = or.loca({ stama: 10 }); or.galeri(['halk', 'halk2', 'halkK', 'halk', 'memur'], PHONE ? 22 : 46); or.yururler({ yol: 'biz', tur: ['halk', 'halk2', 'halkK', 'halk', 'isciYuk', 'rahip', 'memur', 'bohcaciK'], n: 70 }); gorevli(); bayraklar(); } else { /* talim: bedava izlemeye gelenler, aşağı sıralarda öbek öbek */ TR.kur({ doluluk: (i, j) => (j < 12 ? 0.5 : j < 22 ? 0.24 : 0.08) * (0.35 + 0.65 * (Math.sin(i * 0.31) * Math.sin(i * 0.113 + 2) > -0.15 ? 1 : 0.2)), taraf, tohum: 9 }); or.yururler({ yol: 'biz', tur: ['halk', 'halk2', 'halkK', 'halk', 'isciYuk', 'rahip'], n: 40 }); gorevli(); } EF.kus({ marti: 16, guvercin: 8, cx: 60, gy: 26 }); return L; }
  const yer = [[-206, 36, 'bak'], [-222, 27, 'dok'], [-231, 12, 'bak'], [134, 36, 'dok'], [147, 32, 'bak'], [96, 37.4, 'bak'], [-120, 38, 'bak'], [-150, -38, 'bak'], [60, -38.2, 'bak']];
  function gorevli() { for (const [x, z, kl] of yer) ctx.yeni('isci', { x, z, klip: kl, yaw: Math.atan2(-x + clamp(x, O.S0, O.S1), -z) }); for (const x of [69, 77, -62, -54]) ctx.yeni('halk2', { x, z: 2.6, y: 1.9, klip: 'tez', yaw: PI }); ctx.topluluk({ alan: [178, 187, -38, 38], n: 26, tur: ['halk', 'memur', 'halk2'], klip: ['bak', 'tez', 'dur'], bak: -PI / 2, y: () => 9.42 }); }
  function bayraklar() { const B = []; for (const z of [-30, -18, 18, 30]) B.push({ x: 176.4, z, y: 14.4, yaw: PI / 2, en: 2.8, boy: 1.6, direk: 5, yer: 9.4, r1: z < 0 ? [54, 104, 190] : [56, 146, 84], tip: 0, kal: 1 }); if (!PHONE) for (let i = 0; i < 9; i++) { const x = 150 - i * 40; for (const s of [-1, 1]) { if (s > 0 && x > KXM - 24 && x < KXM + 24) continue; const k = [[52, 98, 186], [184, 52, 46], [56, 142, 82], [240, 234, 220]][(i + (s > 0 ? 2 : 0)) % 4]; B.push({ x, z: s * 58.4, y: 19.2, yaw: 0.2 * s, en: 3.4, boy: 1.7, direk: 5.4, yer: 13.9, r1: k, tip: 0 }); } } EF.bayrak(B); }
  let golgeR = 0; const _t = new THREE.Vector3(), odak = new THREE.Vector3();
  // her kare: gölge kutusu odağa oturur. hedef: bakılan nokta, R: yarıçap
  function golge(hedef, R, atla) { if (golgeR && Math.abs(R / golgeR - 1) < 0.12) R = golgeR; golgeR = R; HV.golge(hedef.x, hedef.y, hedef.z, R); HV.gun.shadow.autoUpdate = false; if (atla !== false) HV.gun.shadow.needsUpdate = true; }
  let sT = 0; function adim(dt, t) { U.uZ.value += dt; sT = t; uGunY.value.set(...HV.cur.yon).normalize(); K.adim(t, cam); TR.adim(cam); HV.adim(dt); EF.adim(t, cam, scene.fog, HV.gun, HV.hemi, renderer.toneMappingExposure); toz.adim(); }
  return { THREE, renderer, scene, cam, ctx, C, HP, A, Y, K, TR, EF, HV, U, SG, pist, toz, kalabalik, golge, adim, odak, or, profil, KXM, guclu: gc, get loca() { return L; }, get t() { return sT; } };
}
void lerp;
