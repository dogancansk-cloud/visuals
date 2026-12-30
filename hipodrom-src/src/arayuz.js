import { Harita, ORAN } from './harita.js';
import { F } from './fizik.js';
import { ROMA, RENK, sureYaz } from './metin.js';
import { boylu } from './boy.js';

// Yarıştaki ekran yazıları: sıra, küçük harita, süre, nefes çubuğu, geri sayım; sonuç ve duraklatma ekranları (düğmeleri fareyle, tuşla ya da dokunarak).
const CSS = `
@font-face{font-family:Cinzel;src:url(yazi/Cinzel.ttf);font-weight:400 900}
@font-face{font-family:Spectral;src:url(yazi/Spectral-Regular.ttf);font-weight:400}
@font-face{font-family:Spectral;src:url(yazi/Spectral-SemiBold.ttf);font-weight:600}
#ar{position:fixed;inset:0;z-index:7;pointer-events:none;font-family:Spectral,Georgia,serif;color:#f6ecd2;text-shadow:0 1px 2px rgba(30,18,8,.9),0 0 14px rgba(30,18,8,.55);user-select:none;overflow:hidden}
#ar .c{font-family:Cinzel,'Times New Roman',serif;letter-spacing:.06em}
#ar .ust{position:absolute;top:3.2vh;left:max(3.4vh,env(safe-area-inset-left));display:flex;align-items:flex-end;gap:1.6vh;opacity:0;transition:opacity .6s}
#ar .yer{font-size:8.6vh;line-height:.9;font-weight:700;color:#f0cf79}
#ar .dort{font-size:2.5vh;opacity:.8;padding-bottom:.7vh}
#ar .dizi{display:flex;gap:.8vh;padding-bottom:1.2vh;margin-left:.8vh}
#ar .dizi i{width:1.9vh;height:1.9vh;border-radius:50%;border:.25vh solid rgba(35,22,10,.85);box-shadow:0 0 .6vh rgba(30,18,8,.6);transition:transform .3s}
#ar .dizi i.ben{transform:scale(1.35);border-color:#f0cf79}
@media (max-aspect-ratio:3/4){#ar .ust{flex-wrap:wrap;max-width:58vw}#ar .dizi{flex-basis:100%;margin-left:0;padding:.9vh 0 0 .4vh}}
#ar .hrt{position:absolute;top:15.5vh;left:calc(max(3vh,env(safe-area-inset-left)) - .4vh);height:47vh;width:calc(47vh*${ORAN.toFixed(4)});opacity:0;transition:opacity .6s}
#ar .hrt canvas{position:absolute;inset:0;width:100%;height:100%}
#ar.dk .hrt{height:42vh;width:calc(42vh*${ORAN.toFixed(4)})}
#ar .sure{position:absolute;top:3.6vh;right:max(3.6vh,env(safe-area-inset-right));font-size:3.6vh;font-weight:600;font-variant-numeric:tabular-nums;opacity:0;transition:opacity .6s;text-align:right}
#ar .sure small{display:block;font-size:2.1vh;letter-spacing:.18em;opacity:.9;margin-top:.3vh}
#ar .alt{position:absolute;left:50%;bottom:4.2vh;transform:translateX(-50%);width:min(44vh,70vw);opacity:0;transition:opacity .6s}
#ar .alt .ad{font-size:1.55vh;letter-spacing:.3em;text-align:center;margin-bottom:.7vh;opacity:.9}
#ar .cubuk{height:1.5vh;border:.22vh solid #e6c66e;border-radius:1vh;background:rgba(40,26,12,.55);box-shadow:0 0 1vh rgba(30,18,8,.5);overflow:hidden;position:relative}
#ar .dolu{position:absolute;inset:0;transform-origin:left;background:linear-gradient(#f3dc94,#c99a3a);transition:background .3s}
#ar .cubuk.y .dolu{background:linear-gradient(#d9614a,#8e2418)}
#ar .esik{position:absolute;top:0;bottom:0;width:.22vh;background:rgba(40,26,12,.6)}
#ar .not{position:absolute;left:50%;bottom:9.8vh;transform:translateX(-50%);font-size:2.2vh;font-style:italic;opacity:0;transition:opacity .5s;white-space:nowrap}
#ar .sayi{position:absolute;left:50%;top:27%;transform:translate(-50%,-50%);font-size:24vh;font-weight:700;color:#f0cf79;opacity:0}
#ar .sayi.v{animation:vur .95s ease-out both}
@keyframes vur{0%{opacity:0;transform:translate(-50%,-50%) scale(1.5)}18%{opacity:1;transform:translate(-50%,-50%) scale(1)}75%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) scale(.92)}}
#ar .tus{position:absolute;left:50%;bottom:13.5vh;transform:translateX(-50%);display:flex;gap:2.8vh;font-size:2.3vh;opacity:0;transition:opacity .8s;white-space:nowrap}
#ar .tus b{font-family:Cinzel,serif;font-weight:700;border:.2vh solid rgba(246,236,210,.85);border-radius:.6vh;padding:.15vh .9vh;margin-right:.7vh;background:rgba(40,26,12,.45)}
#ar .son,#ar .bek{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.2vh;opacity:0;transition:opacity .9s;background:radial-gradient(ellipse at center,rgba(30,18,8,.62),rgba(30,18,8,0) 66%)}
#ar .bek{transition:opacity .25s;background:rgba(24,14,7,.5);gap:2.4vh}
#ar .son .b{font-size:17vh;line-height:1;font-weight:700;color:#f0cf79}
#ar .son .a,#ar .bek .a{font-size:4.6vh;letter-spacing:.2em;margin-right:-.2em}
#ar .son .s{font-size:3vh;font-variant-numeric:tabular-nums;opacity:.92}
#ar .son .i{font-size:2.3vh;font-style:italic;opacity:.9;max-width:70vw;text-align:center;min-height:1.3em}
#ar .son .i.en{color:#f0cf79;font-style:normal;font-weight:600;font-size:2.7vh}
#ar .dg{display:flex;gap:2.4vh;margin-top:1.6vh}#ar .bek .dg{flex-direction:column;align-items:stretch;margin-top:0;gap:1.8vh}
#ar .dg button{font:700 2.9vh/1 Cinzel,serif;letter-spacing:.14em;color:#f6e3a6;text-shadow:inherit;padding:1.7vh 4.4vh;border:.3vh solid rgba(240,207,121,.8);border-radius:1.2vh;background:rgba(40,26,12,.62);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:background .15s}
#ar .dg button:hover{background:rgba(120,84,34,.8)}#ar .dg button:focus{outline:none}#ar .dg button:focus-visible{outline:2px solid #fff3cc;outline-offset:3px}
#ar .dg .ana{color:#2a190c;text-shadow:none;background:linear-gradient(#f8e3a0,#d9ac48);border-color:#fff0bf}#ar .dg .ana:hover{background:linear-gradient(#fdeab0,#e2b856)}
#ar.dk .dg button{font-size:3.6vh;padding:2.4vh 5.2vh}
#ar .gor .dg{pointer-events:auto}
#ar .kose{position:absolute;right:max(3.6vh,env(safe-area-inset-right));bottom:3.4vh;font-size:1.7vh;opacity:0;transition:opacity .4s}
#ar.men .kose{display:none}
#ar .yuk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#231810;transition:opacity 1.1s;gap:1.4vh}
#ar .yuk .c{font-size:min(9vh,9.4vw);color:#f0cf79;font-weight:700;letter-spacing:.16em;margin-right:-.16em;white-space:nowrap}
#ar .yuk .c.en{font-size:min(9vh,7.6vw)}
#ar .yuk span{font-size:max(2.2vh,2.6vmin);font-style:italic;opacity:.8}
#ar .yuk.bit .c,#ar .yuk.bit span{opacity:0;transition:opacity .25s}
#ar .perde{position:absolute;inset:0;background:#1a100a;opacity:0;transition:opacity .32s}
#ar .gor{opacity:1!important}`;

export class Arayuz {
  /** d: metinler (metin.js), olay: { yeniden(), menu(), devam() } */
  constructor(d, dokunmatik, olay) {
    this.dk = dokunmatik; this.olay = olay; this.sus = false; this.dur = false;
    const st = document.createElement('style'); st.textContent = boylu(CSS); document.head.appendChild(st);
    const k = this.k = document.createElement('div'); k.id = 'ar'; k.classList.toggle('dk', dokunmatik); document.body.appendChild(k); this.kur(d);
    k.addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (b && b.closest('.gor')) this.olay[b.dataset.o](); });
  }
  kur(d) {
    this.d = d; const yuklu = this.e && this.e.yuk.style.display === 'none', dg = (o, ad, ana) => `<button data-o="${o}"${ana ? ' class="ana"' : ''}>${ad}</button>`;
    this.k.innerHTML = `<div class="ust"><div class="yer c">I</div><div class="dort c">/ VIII</div><div class="dizi">${'<i></i>'.repeat(8)}</div></div>
<div class="hrt"></div><div class="sure c"><span>0:00.0</span><small></small></div><div class="not"></div>
<div class="alt"><div class="ad c">${d.nefes}</div><div class="cubuk"><div class="dolu"></div><div class="esik" style="left:${F.DINC * 100}%"></div></div></div>
<div class="sayi c"></div><div class="tus">${this.dk ? '' : d.tus.map(t => `<span><b>${t[0]}</b>${t[1]}</span>`).join('')}</div>
<div class="son"><div class="b c"></div><div class="a c"></div><div class="s c"></div><div class="i"></div><div class="dg">${dg('yeniden', d.yeniden, 1)}${dg('menu', d.menu)}</div></div>
<div class="bek"><div class="a c">${d.durdu}</div><div class="dg">${dg('devam', d.devam, 1)}${dg('yeniden', d.yeniden)}${dg('menu', d.menu)}</div></div>
<div class="kose"></div><div class="perde"></div><div class="yuk"${yuklu ? ' style="display:none"' : ''}><div class="c ${d.kod}">${d.baslik}</div><span>${d.yuk}</span></div>`;
    const s = c => this.k.querySelector(c); this.harita = new Harita(s('.hrt'));
    this.e = { hrt: s('.hrt'), ust: s('.ust'), yer: s('.yer'), dizi: [...this.k.querySelectorAll('.dizi i')], sure: s('.sure'), sureY: s('.sure span'), turY: s('.sure small'), alt: s('.alt'), cubuk: s('.cubuk'), dolu: s('.dolu'), not: s('.not'), sayi: s('.sayi'), tus: s('.tus'), son: s('.son'), sb: s('.son .b'), sa: s('.son .a'), ss: s('.son .s'), si: s('.son .i'), bek: s('.bek'), kose: s('.kose'), perde: s('.perde'), yuk: s('.yuk') };
    this.sifirla(); this.sessiz(this.sus);
  }
  /** Yükleme ekranı: önce yazısı söner, sonra f (menü) açılırken perdesi kalkar. */
  hazir(f) { const y = this.e.yuk; y.classList.add('bit'); setTimeout(() => { y.style.opacity = 0; f(); }, 260); setTimeout(() => { this.e.yuk.style.display = 'none'; }, 1500); }
  /** Ekran kararır, f çalışır, yeniden açılır (menü ile yarış arasında). */
  gecis(f, ms = 340) { this.e.perde.style.transitionDuration = ms - 20 + 'ms'; this.e.perde.classList.add('gor'); setTimeout(() => { f(); setTimeout(() => this.e.perde.classList.remove('gor'), 60); }, ms); }
  sifirla() { this.sn = 9; this.notT = 0; this.sonGor = false; this.yer = -1; this.tur = -1; this.e.son.classList.remove('gor'); this.e.bek.classList.remove('gor'); this.e.sayi.classList.remove('v'); this.dizi = ''; this.dur = false; for (const a of ['ust', 'hrt', 'sure', 'alt', 'tus', 'not']) this.e[a].classList.remove('gor'); }
  sessiz(v) { this.sus = v; this.e.kose.textContent = v ? this.d.sessiz : ''; this.e.kose.classList.toggle('gor', v && !this.dk); }
  durdu(v) { this.dur = v; this.e.bek.classList.toggle('gor', v); }
  /** en: bu yarış oyuncunun en iyi süresi mi (sonuç yazılırken sorulur) */
  guncelle(y, dt, en) {
    const e = this.e, d = this.d, b = y.B[0], kos = y.durum !== 'geri';
    // geri sayım: III, II, I, KOŞ!
    const sn = kos ? 0 : Math.ceil(y.geri);
    if (sn !== this.sn && sn <= 3) { this.sn = sn; e.sayi.textContent = sn > 0 ? ROMA[sn - 1] : d.kos; e.sayi.classList.remove('v'); void e.sayi.offsetWidth; e.sayi.classList.add('v'); }
    const oyun = kos && b.durum === 'yaris';
    e.ust.classList.toggle('gor', kos && !this.sonGor); e.hrt.classList.toggle('gor', kos && !this.sonGor); if (kos && !this.sonGor) this.harita.ciz(y, RENK, dt); e.sure.classList.toggle('gor', kos && !this.sonGor); e.alt.classList.toggle('gor', oyun); e.tus.classList.toggle('gor', !this.dk && (!kos || oyun && y.sure < 5));
    if (kos) {
      const sira = y.sira(), yer = sira.indexOf(0), ds = sira.join('');
      if (yer !== this.yer) { this.yer = yer; e.yer.textContent = ROMA[yer]; }
      if (ds !== this.dizi) { this.dizi = ds; sira.forEach((t, i) => { e.dizi[i].style.background = RENK[y.B[t].takim]; e.dizi[i].style.opacity = y.B[t].durum === 'kaza' ? 0.3 : 1; e.dizi[i].classList.toggle('ben', t === 0); }); }
      if (b.durum === 'yaris') e.sureY.textContent = sureYaz(y.sure);
      const tur = Math.min(y.turlar, b.tur + 1); if (tur !== this.tur) { this.tur = tur; e.turY.textContent = d.tur + ' ' + ROMA[tur - 1] + ' / ' + ROMA[y.turlar - 1]; }
      if (b.olay.includes('tur') && b.tur === y.turlar - 1 && b.durum === 'yaris') { e.not.textContent = d.sonTur; this.notT = 3; }
      e.dolu.style.transform = `scaleX(${Math.max(0.004, b.nefes).toFixed(3)})`; e.cubuk.classList.toggle('y', b.yorgun);
      if (b.olay.includes('yorgun')) { e.not.textContent = d.yorgun; this.notT = 2.6; }
    }
    this.notT -= dt; e.not.classList.toggle('gor', this.notT > 0 && oyun);
    // sonuç
    if (!this.sonGor && kos && b.durum !== 'yaris' && y.sonT > (b.durum === 'kaza' ? 2.6 : 0.9)) {
      this.sonGor = true; const yeni = !!b.yer && en(); e.si.classList.toggle('en', yeni);
      if (b.yer) { e.sb.textContent = ROMA[b.yer - 1]; e.sa.textContent = d.sira[b.yer - 1]; e.ss.textContent = sureYaz(b.sure); e.si.textContent = yeni ? d.yeniEn : b.yer > 1 ? (b.yorulma > 1 ? d.ipucu4 : d.ipucu) : ''; }
      else { const kt = b.kaza.tur; e.sb.textContent = ''; e.sa.textContent = kt === 'devrildi' ? d.devrildi : kt === 'teker' ? d.teker : d.carpti; e.ss.textContent = d.tur + ' ' + ROMA[Math.min(y.turlar, b.tur + 1) - 1] + ' / ' + ROMA[y.turlar - 1]; e.si.textContent = kt === 'teker' ? d.ipucu2 : kt === 'devrildi' ? d.ipucu : d.ipucu3; }
      e.son.classList.add('gor');
    }
  }
}
