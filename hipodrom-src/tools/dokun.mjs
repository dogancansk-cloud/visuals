// Gerçek dokunma denemesi: Chrome'un kendi dokunma hattından (CDP Input.dispatchTouchEvent) parmak basar, tutar, kaydırır, kaldırır.
// İki parmak aynı anda sınanır (sağ başparmak Hızlan'da, sol başparmak dümende); yarıda kesilen dokunuş (pointercancel), sayfa kayması ve yakınlaşma sayılır.
// Kullanım:  node tools/dokun.mjs <adres>        örnek: node tools/dokun.mjs "https://dogancansk.com/visuals/hipodrom/?tohum=3&sessiz"
// Telefon gibi açar (önce dik 393×852: "Telefonu yan çevir" çıkmalı ve oyun beklemeli; sonra yan 852×393, dokunmatik); adrese ?mobil eklemeye gerek yok — oyunun dokunmatik ekranı kendisinin tanıdığı da böylece sınanır. iPhone'un kendisini sınamaz.
import { chromium } from 'playwright-core';
import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
const EKRAN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'ekran'); fs.mkdirSync(EKRAN, { recursive: true });
const url = process.argv[2]; if (!url) { console.log('kullanım: node tools/dokun.mjs <adres>'); process.exit(1); }
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
const ctx = await b.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true });   // dik açılır, sonra yan çevrilir
await ctx.route(/gc\.zgo\.at|goatcounter\.com/, r => r.abort());
const p = await ctx.newPage(), hata = [];
p.on('pageerror', e => hata.push('sayfa: ' + String(e).slice(0, 300)));
p.on('console', m => { if (m.type() === 'error' && !/gc\.zgo\.at|goatcounter/.test((m.location() || {}).url || '')) hata.push('konsol: ' + m.text().slice(0, 300)); });
await p.goto(url, { waitUntil: 'load', timeout: 60000 });
try { await p.waitForFunction('window.__H && window.__H.hazir', null, { timeout: 90000 }); } catch (e) { console.log('HAZIR OLMADI'); await b.close(); process.exit(1); }
console.log('dokunmatik tanindi:', await p.evaluate(() => !!(window.__H.dok && document.querySelector('#dk .gaz'))));
await p.evaluate(() => { window.__ol = []; for (const o of ['pointerdown', 'pointerup', 'pointercancel']) addEventListener(o, e => window.__ol.push({ o: o.slice(7), tip: e.pointerType, yer: String(((e.target && e.target.closest && e.target.closest('#dk .b')) || {}).className || '? ?').split(' ')[1] || '?', id: e.pointerId, gercek: e.isTrusted }), true); });
const c = await ctx.newCDPSession(p);
const yer = (sec, fx = 0.5, fy = 0.5) => p.evaluate(([s, x, y]) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: Math.round(r.left + r.width * x), y: Math.round(r.top + r.height * y) }; }, [sec, fx, fy]);
const dok = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(q => ({ x: q.x, y: q.y, id: q.id, radiusX: 11, radiusY: 11, force: 1 })) });
const kay = async (sabit, a, z, id) => { for (let i = 1; i <= 6; i++) { await dok('touchMove', [...sabit, { x: a.x + (z.x - a.x) * i / 6, y: a.y + (z.y - a.y) * i / 6, id }]); await p.waitForTimeout(25); } };
const dokun = async sec => { const q = await yer(sec); await dok('touchStart', [{ ...q, id: 9 }]); await p.waitForTimeout(60); await dok('touchEnd', []); await p.waitForTimeout(250); };
const durum = ad => p.evaluate(a => { const d = window.__H.dok, y = window.__H.yaris, t = y.B[0]; return a + ' ' + JSON.stringify({ gaz: d.gaz, fren: d.fren, don: d.don, v: +t.v.toFixed(1), th: +t.th.toFixed(2), yaris: y.durum }); }, ad).then(s => console.log(s));
const bak = () => p.evaluate(() => { const c = document.querySelector('canvas'), r = c.getBoundingClientRect(), y = window.__H.yaris; return { dik: window.__H.dok.dik, yazi: getComputedStyle(document.querySelector('#dk .cevir')).display !== 'none', dugme: getComputedStyle(document.querySelector('#dk .gaz')).display !== 'none', geri: y.durum === 'geri' ? +y.geri.toFixed(2) : -1, tuval: [c.width, c.height], kutu: [Math.round(r.width), Math.round(r.height)], pencere: [innerWidth, innerHeight] }; });
await p.waitForTimeout(1200); const d0 = await bak(); await p.waitForTimeout(1200); const d1 = await bak();
await p.screenshot({ path: path.join(EKRAN, 'dokun-dik.png') });
await p.setViewportSize({ width: 852, height: 393 }); await p.waitForTimeout(1500); const d2 = await bak();
console.log('0 dik acildi                    ' + JSON.stringify({ dik: d0.dik, cevirYazisi: d0.yazi, dugmeler: d0.dugme, bekledi: d0.geri > 0 && d0.geri === d1.geri, geri: d1.geri }));
console.log('0 yan cevrildi                  ' + JSON.stringify({ dik: d2.dik, cevirYazisi: d2.yazi, dugmeler: d2.dugme, sayimSurdu: d2.geri < d1.geri, geri: d2.geri, tuval: d2.tuval, kutu: d2.kutu, pencere: d2.pencere }));
try { await p.waitForFunction("window.__H.yaris.durum === 'kos'", null, { timeout: 30000 }); } catch (e) { console.log('YARIS BASLAMADI'); }
const G = { ...await yer('#dk .gaz'), id: 1 }, K = await yer('#dk .kamci'), F = await yer('#dk .fren'), SOL = await yer('#dk .dumen', 0.25), SAG = await yer('#dk .dumen', 0.75);
await dok('touchStart', [G]); await p.waitForTimeout(3000); await durum('1 Hizlan basili 3 sn            ');
await dok('touchStart', [G, { ...SOL, id: 2 }]); await p.waitForTimeout(450); await durum('2 + sol basparmak: sola         ');
await kay([G], SOL, SAG, 2); await p.waitForTimeout(450); await durum('3 sol parmak saga kaydi         ');
await p.screenshot({ path: path.join(EKRAN, 'dokun.png') });
// CDP tek parmağı kaldıramaz (touchEnd hepsini birden kaldırır); sol parmağın kalkışı, o parmağın kendi kimliğiyle yapay pointerup olarak verilir
await p.evaluate(() => { const d = window.__ol.filter(o => o.o === 'down' && o.yer === 'dumen').pop(), el = document.querySelector('#dk .dumen'), r = el.getBoundingClientRect(); el.dispatchEvent(new PointerEvent('pointerup', { pointerId: d.id, pointerType: 'touch', clientX: r.left + r.width * 0.75, clientY: r.top + r.height / 2, bubbles: true, cancelable: true })); });
await p.waitForTimeout(300); await durum('4 sol parmak kalkti (yapay)     ');
const nefes0 = await p.evaluate(() => window.__H.yaris.B[0].nefes);
await kay([{ ...SAG, id: 2 }], G, K, 1); await p.waitForTimeout(250);
console.log('5 Hizlan\'dan Kamci\'ya kaydi     ' + await p.evaluate(n => { const d = window.__H.dok, t = window.__H.yaris.B[0]; return JSON.stringify({ gaz: d.gaz, don: d.don, kamciSuresi: +t.kamci.toFixed(2), nefesDustu: t.nefes < n }); }, nefes0));
await kay([{ ...SAG, id: 2 }], K, G, 1); await dok('touchEnd', []); await p.waitForTimeout(300); await durum('6 butun parmaklar kalkti        ');
await dok('touchStart', [{ ...F, id: 1 }]); await p.waitForTimeout(1200); await durum('7 Dizgin basili 1,2 sn          '); await dok('touchEnd', []); await p.waitForTimeout(200);
const sure0 = await p.evaluate(() => window.__H.yaris.sure); await dokun('#dk .dur'); await p.waitForTimeout(700);
const sure1 = await p.evaluate(() => window.__H.yaris.sure); await dokun('#dk .dur'); await p.waitForTimeout(700);
const sure2 = await p.evaluate(() => window.__H.yaris.sure); console.log('8 duraklat / surdur             ' + JSON.stringify({ durdu: Math.abs(sure1 - sure0) < 0.4, surdu: sure2 - sure1 > 0.4, yaris: await p.evaluate(() => window.__H.yaris.durum) }));
const m0 = await p.evaluate(() => window.__H.kam.mod); await dokun('#dk .kam'); const m1 = await p.evaluate(() => window.__H.kam.mod); await dokun('#dk .kam'); await dokun('#dk .kam');
console.log('9 kamera dugmesi                ' + JSON.stringify({ once: m0, sonra: m1, ucBasistaBasaDondu: await p.evaluate(() => window.__H.kam.mod) === m0 }));
console.log('olaylar: ' + await p.evaluate(() => { const s = {}; for (const o of window.__ol) { const k = (o.gercek ? 'gercek ' : 'yapay ') + o.o + ':' + o.tip; s[k] = (s[k] || 0) + 1; } return JSON.stringify(s) + ' · sira: ' + window.__ol.map(o => o.o[0] + (o.gercek ? '' : '*') + ' ' + o.yer).join(', ') + ' · sayfa kaymasi ' + (scrollX + scrollY) + ' · yakinlasma ' + (window.visualViewport ? visualViewport.scale : 1); }));
console.log(hata.length ? 'HATA (' + hata.length + '): ' + [...new Set(hata)].slice(0, 8).join(' || ') : 'hata yok');
await b.close();
