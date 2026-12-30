// Menü ve akış denemesi (gerçek fare, tuş ve dokunuşla): node tools/menu.mjs [url]   → her adımda beklenen/gerçekleşen; ekran/ma-*.png
import { chromium } from 'playwright-core';
import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
const TEST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'ekran'); fs.mkdirSync(TEST, { recursive: true });
const URL_ = process.argv[2] || 'http://127.0.0.1:5199/'; let kotu = 0; const de = (ad, ok, ek = '') => { if (!ok) kotu++; console.log((ok ? '  tamam  ' : '  HATALI ') + ad + (ek !== '' ? '  → ' + ek : '')); };
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling'] });
const bitir = `(()=>{const H=__H,y=H.yaris;y.oto=true;let n=0;while(y.B[0].durum==='yaris'&&n++<400){if(y.B[0].tur>=y.turlar-1&&y.B[0].s>560)break;H.ileri(1)}y.oto=false;return y.B[0].durum+' '+y.B[0].tur+' '+y.B[0].s.toFixed(0)})()`;
const KAY = "JSON.parse(localStorage.getItem('hipodrom'))", ANA = "document.querySelector('#mn .ana').classList.contains('gor')", AHIR = "document.querySelector('#mn .ahir').classList.contains('gor')", ACIK = "document.getElementById('mn').classList.contains('gor')";
async function sayfa(o, tel) {
  const c = await b.newContext(o); await c.route(/gc\.zgo\.at|goatcounter\.com/, r => r.abort());      // deneme ziyaret sayılmasın
  const p = await c.newPage(), hata = []; p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) hata.push(m.text().slice(0, 200)); }); p.on('pageerror', e => hata.push(e.message));
  await p.goto(URL_); await p.waitForFunction('window.__H&&__H.hazir', null, { timeout: 90000 }); await p.waitForTimeout(1600);
  const J = s => p.evaluate(s), bas = async s => { if (tel) await p.tap(s); else await p.click(s); }, bk = ms => p.waitForTimeout(ms), sat = n => `#mn nav button:nth-child(${n})`, cek = n => p.screenshot({ path: path.join(TEST, 'ma-' + (tel ? 't' : 'm') + n + '.png') });
  console.log(tel ? 'TELEFON' : 'MASAÜSTÜ');
  // ana sayfa
  de('ana sayfa açık, oyuncunun yarışı başlamadı', await J(`__H.menude&&${ACIK}&&${ANA}&&!${AHIR}`)); await cek(1);
  const z0 = await J('__H.yaris.B[0].z'); await bk(600); de('arkada yarış ağır çekimde koşuyor', await J(`(d=>d>1&&d<8)(__H.yaris.B[0].z-(${z0}))`), await J(`(__H.yaris.B[0].z-(${z0})).toFixed(2)+' m / 0,6 sn'`));
  de('sürüş düğmeleri menüde gizli', await J("!document.getElementById('dk')||getComputedStyle(document.getElementById('dk')).visibility==='hidden'"));
  de('bütün satırlar ekranda', await J("[...document.querySelectorAll('#mn nav button'),document.querySelector('#mn h1')].every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight})"));
  // ahır: at, takım, tur
  await bas(sat(2)); await bk(500); de('AHIR açıldı', await J(`${AHIR}&&!${ANA}`));
  await bas('#mn .kr button:nth-child(5)'); await bas('#mn .tk button:nth-child(1)'); await bas('#mn .tr button:nth-child(1)'); await bk(400);
  de('seçim yazıldı', await J(`(k=>k.dortlu===4&&k.takim===1&&k.tur===3)(${KAY})`), await J("document.querySelector('#mn .kr .s b').textContent+' / '+localStorage.getItem('hipodrom')")); await cek(2);
  de('kartlar, yazılar üst üste binmiyor', await J("(()=>{const r=s=>document.querySelector('#mn '+s).getBoundingClientRect(),k=r('.kr .s'),h=r('.hz'),a=r('.alt'),b=r('.ahir .yv');return k.bottom<=h.top&&h.bottom<=a.top&&a.bottom<=innerHeight&&r('.kr button').left>=0&&r('.kr button:last-child').right<=innerWidth&&b.left>=0})()"));
  de('ahırda arka sahne çizilmiyor', await J("(async()=>{const a=__H.yaris.t;await new Promise(r=>setTimeout(r,500));return __H.yaris.t===a})()"));
  if (tel) await bas('#mn .ahir .yv'); else await p.keyboard.press('Escape'); await bk(700); de('ana sayfaya dönüldü; sahnede yeni atlar ve renk', await J(`${ANA}&&!${AHIR}&&__H.yaris.B[0].dortlu===4&&__H.yaris.B[0].takim===1`));
  // küçük kartlar
  for (const [n, ad] of [[3, 'dereceler'], [4, 'nasıl oynanır'], [5, 'ayarlar']]) { await bas(sat(n)); await bk(300); de(ad + ' açıldı', await p.isVisible('#mn .kt'), await p.textContent('#mn .kt h3')); de('  ekrana sığıyor', await J("(r=>r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight)(document.querySelector('#mn .kt').getBoundingClientRect())")); if (n < 5) { await bas('#mn .kt .x'); await bk(150); de('  kapandı', !(await p.isVisible('#mn .kt'))); } }
  await bas('#mn .kt [data-e=ses][data-v="1"]'); await bk(150); de('ses kapandı', await J(`!__H.ses.acik&&${KAY}.sessiz===true&&document.querySelector('#mn .kt [data-e=ses][data-v="1"]').classList.contains('s')`)); await bas('#mn .kt [data-e=ses][data-v="0"]'); await bk(150); de('ses açıldı', await J(`__H.ses.acik&&${KAY}.sessiz===false`));
  await bas('#mn .kt [data-v=en]'); await bk(300); de('dil İngilizce', await J("document.documentElement.lang==='en'&&document.querySelector('#mn h1').textContent.startsWith('HIPPODROME')"), await J("[...document.querySelectorAll('#mn nav button')].map(e=>e.textContent).join(' ')+' | '+document.querySelector('#mn .kt').textContent"));
  await bas('#mn .kt [data-v=tr]'); await bk(300); await bas('#mn .kt .x'); await bk(150);
  // yarış
  await bas(sat(1)); await bk(900); de('YARIŞ başlattı: seçilen at, renk, tur', await J(`!__H.menude&&__H.yaris.B[0].dortlu===4&&__H.yaris.B[0].takim===1&&__H.yaris.turlar===3&&!${ACIK}`), await J("JSON.stringify(__H.yaris.B.map(b=>[b.takim,b.dortlu]))"));
  de('takımlar ikişer', await J("[0,1,2,3].every(t=>__H.yaris.B.filter(b=>b.takim===t).length===2)"));
  await bk(6200); de('geri sayım bitti, yarış başladı', await J("__H.yaris.durum==='kos'"));
  if (tel) await p.tap('#dk .dur'); else await p.keyboard.press('Escape'); await bk(400); const t1 = await J('__H.yaris.sure'); await bk(500); de('duraklatıldı', (await J('__H.yaris.sure')) === t1 && await p.isVisible('#ar .bek.gor')); await cek(3);
  await bas('#ar .bek [data-o=devam]'); await bk(500); de('sürdü', (await J('__H.yaris.sure')) > t1);
  console.log('  ', await J(bitir)); await J("__H.tus.KeyW=true"); for (let i = 0; i < 24 && !(await J("document.querySelector('#ar .son').classList.contains('gor')")); i++) await bk(500);
  await bk(1200); await cek(4); de('sonuç ekranı', await p.isVisible('#ar .son.gor'), await J("['.b','.a','.s','.i'].map(s=>document.querySelector('#ar .son '+s).textContent).join(' | ')"));
  de('süre saklandı', await J(`(k=>!!k.en[3]||__H.yaris.B[0].durum!=='bitti')(${KAY})`), await J("localStorage.getItem('hipodrom')")); await J("__H.tus.KeyW=false");
  await bas('#ar .son [data-o=menu]'); await bk(1200); de('ana sayfaya dönüldü', await J(`__H.menude&&${ACIK}&&${ANA}&&!document.querySelector('#ar .son').classList.contains('gor')`));
  await bas(sat(3)); await bk(300); await cek(5); await bas('#mn .kt .x');
  // tuşlar
  if (!tel) {
    const tus = async (k, ms = 150) => { await p.keyboard.press(k); await bk(ms); }, sec = () => J("document.querySelector('#mn nav .s').textContent");
    await p.mouse.move(900, 780); await J("__H.menu.isaret(0)"); await tus('ArrowDown'); de('aşağı ok: AHIR', await sec() === 'AHIR', await sec()); await tus('Enter', 500); de('Enter: ahır açıldı', await J(AHIR));
    await tus('ArrowRight'); de('sağ ok atı değiştirdi', await J(`${KAY}.dortlu===5`)); await tus('ArrowLeft'); await tus('ArrowLeft'); de('sol ok da', await J(`${KAY}.dortlu===3`)); await tus('Enter', 900); de('Enter yarışı başlattı', await J('!__H.menude&&__H.yaris.B[0].dortlu===3'));
    await tus('KeyR', 400); de('R yeniden kurdu', await J("__H.yaris.durum==='geri'")); await tus('Escape', 300); await bas('#ar .bek [data-o=menu]'); await bk(900); de('duraklatmadan ana sayfaya', await J(`__H.menude&&${ANA}`));
  }
  de('menüde ses ve sahne duraklamış kalmadı', await J("(async()=>{const a=__H.yaris.t;await new Promise(r=>setTimeout(r,400));return __H.yaris.t>a&&!__H.ses.dur})()"));
  // sahne döngüsü: sona gelince kararıp sıradaki sahne kurulur
  const n0 = await J('__H.afis.n'); await J('__H.ileri(Math.max(0,__H.afis.bit-1.2-__H.yaris.t))'); await bk(3600); de('arka sahne yenilendi', await J('__H.afis.n') === n0 + 1 && await J("!document.querySelector('#ar .perde').classList.contains('gor')"));
  de('hata yok', hata.length === 0, hata.join(' ; ')); await c.close();
}
await sayfa({ viewport: { width: 1440, height: 810 }, locale: 'tr-TR' }, false);
await sayfa({ viewport: { width: 852, height: 393 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'tr-TR' }, true);
console.log(kotu ? 'HATALI ADIM: ' + kotu : 'BÜTÜN ADIMLAR TAMAM'); await b.close();
