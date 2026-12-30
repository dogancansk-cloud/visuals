import { O } from './olcu.js';

// Ekran yazıları: sıra, süre, nefes çubuğu, geri sayım, sonuç. Türkçe / İngilizce (?dil=en ya da tarayıcı dili).
const M = {
  tr: { baslik: 'HİPODROM', yuk: 'hazırlanıyor…', kos: 'KOŞ!', nefes: 'NEFES', yorgun: 'Atlar yoruldu', tus: [['W', 'hızlan'], ['S', 'dizginle'], ['A D', 'yön'], ['Boşluk', 'kamçı'], ['C', 'kamera']], sira: ['BİRİNCİ', 'İKİNCİ', 'ÜÇÜNCÜ', 'DÖRDÜNCÜ', 'BEŞİNCİ', 'ALTINCI', 'YEDİNCİ', 'SEKİZİNCİ'], tur: 'TUR', sonTur: 'SON TUR', teker: 'TEKERİN KIRILDI', ipucu2: 'Tekerini duvara, metaya ve rakiplere sürtme.',
    devrildi: 'DEVRİLDİN', carpti: 'ÇARPTIN', yeniden: 'yeniden', durdu: 'DURAKLADI', sessiz: 'ses kapalı', hizlan: 'HIZLAN', dizgin: 'DİZGİN', kamci: 'KAMÇI', cevir: 'Telefonu yan çevir', ipucu: 'Viraja girmeden yavaşla, içeriden dön.', ipucu3: 'Duvara, enkaza ve rakiplerin atlarına hızla çarpma.' },
  en: { baslik: 'HIPPODROME', yuk: 'getting ready…', kos: 'GO!', nefes: 'STAMINA', yorgun: 'The horses are spent', tus: [['W', 'speed up'], ['S', 'rein in'], ['A D', 'steer'], ['Space', 'whip'], ['C', 'camera']], sira: ['FIRST', 'SECOND', 'THIRD', 'FOURTH', 'FIFTH', 'SIXTH', 'SEVENTH', 'EIGHTH'], tur: 'LAP', sonTur: 'FINAL LAP', teker: 'WHEEL BROKEN', ipucu2: 'Keep your wheels off the wall, the turning posts and your rivals.',
    devrildi: 'OVERTURNED', carpti: 'CRASHED', yeniden: 'again', durdu: 'PAUSED', sessiz: 'sound off', hizlan: 'GO', dizgin: 'REIN', kamci: 'WHIP', cevir: 'Rotate your phone', ipucu: 'Slow down before the turn, take it on the inside.', ipucu3: 'Do not run hard into the wall, a wreck or a rival team.' },
};
const ROMA = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'], RENK = ['#b3271d', '#2c5cae', '#2f8040', '#f1ead8'];
const CSS = `
@font-face{font-family:Cinzel;src:url(yazi/Cinzel.ttf);font-weight:400 900}
@font-face{font-family:Spectral;src:url(yazi/Spectral-Regular.ttf);font-weight:400}
@font-face{font-family:Spectral;src:url(yazi/Spectral-SemiBold.ttf);font-weight:600}
#ar{position:fixed;inset:0;pointer-events:none;font-family:Spectral,Georgia,serif;color:#f6ecd2;text-shadow:0 1px 2px rgba(30,18,8,.9),0 0 14px rgba(30,18,8,.55);user-select:none;overflow:hidden}
#ar .c{font-family:Cinzel,'Times New Roman',serif;letter-spacing:.06em}
#ar .ust{position:absolute;top:3.2vh;left:3.4vh;display:flex;align-items:flex-end;gap:1.6vh;opacity:0;transition:opacity .6s}
#ar .yer{font-size:8.6vh;line-height:.9;font-weight:700;color:#f0cf79}
#ar .dort{font-size:2.5vh;opacity:.8;padding-bottom:.7vh}
#ar .dizi{display:flex;gap:.8vh;padding-bottom:1.2vh;margin-left:.8vh}
#ar .dizi i{width:1.9vh;height:1.9vh;border-radius:50%;border:.25vh solid rgba(35,22,10,.85);box-shadow:0 0 .6vh rgba(30,18,8,.6);transition:transform .3s}
#ar .dizi i.ben{transform:scale(1.35);border-color:#f0cf79}
@media (max-aspect-ratio:3/4){#ar .ust{flex-wrap:wrap;max-width:58vw}#ar .dizi{flex-basis:100%;margin-left:0;padding:.9vh 0 0 .4vh}}
#ar .sure{position:absolute;top:3.6vh;right:3.6vh;font-size:3.6vh;font-weight:600;font-variant-numeric:tabular-nums;opacity:0;transition:opacity .6s;text-align:right}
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
#ar .tus.dk{white-space:normal;width:86vw;justify-content:center;text-align:center;font-style:italic}
#ar .tus b{font-family:Cinzel,serif;font-weight:700;border:.2vh solid rgba(246,236,210,.85);border-radius:.6vh;padding:.15vh .9vh;margin-right:.7vh;background:rgba(40,26,12,.45)}
#ar .son{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.2vh;opacity:0;transition:opacity .9s;background:radial-gradient(ellipse at center,rgba(30,18,8,.55),rgba(30,18,8,0) 62%)}
#ar .son .b{font-size:17vh;line-height:1;font-weight:700;color:#f0cf79}
#ar .son .a{font-size:4.6vh;letter-spacing:.2em}
#ar .son .s{font-size:3vh;font-variant-numeric:tabular-nums;opacity:.92}
#ar .son .i{font-size:2.1vh;font-style:italic;opacity:.85;max-width:70vw;text-align:center}
#ar .son .r{font-size:2.1vh;margin-top:1.6vh}
#ar .son .dkr{font-size:3.6vh;font-weight:700;letter-spacing:.16em;text-transform:uppercase;margin-top:3vh;padding:1.8vh 7vh;border:.5vh solid rgba(240,207,121,.8);border-radius:6vh;background:rgba(40,26,12,.5)}
#ar .son.gor .dkr{pointer-events:auto;touch-action:none}
#ar .kose{position:absolute;right:3.6vh;bottom:3.4vh;font-size:1.7vh;opacity:0;transition:opacity .4s}
#ar .yuk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#231810;transition:opacity 1.1s;gap:1.4vh}
#ar .yuk .c{font-size:9vh;color:#f0cf79;font-weight:700;letter-spacing:.16em}
#ar .yuk span{font-size:2.2vh;font-style:italic;opacity:.8}
#ar .gor{opacity:1!important}`;

export class Arayuz {
  constructor(dil, dokunmatik = false) {
    this.dk = dokunmatik;
    this.d = M[dil] || M[(navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en']; const d = this.d;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const k = document.createElement('div'); k.id = 'ar'; document.body.appendChild(k);
    k.innerHTML = `<div class="ust"><div class="yer c">I</div><div class="dort c">/ VIII</div><div class="dizi"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
<div class="sure c"><span>0:00.0</span><small></small></div><div class="not"></div>
<div class="alt"><div class="ad c">${d.nefes}</div><div class="cubuk"><div class="dolu"></div><div class="esik" style="left:22%"></div></div></div>
<div class="sayi c"></div><div class="tus">${dokunmatik ? '' : d.tus.map(t => `<span><b>${t[0]}</b>${t[1]}</span>`).join('')}</div>
<div class="son"><div class="b c"></div><div class="a c"></div><div class="s c"></div><div class="i"></div>${dokunmatik ? `<div class="r dkr c">${d.yeniden}</div>` : `<div class="r"><b class="c" style="border:.2vh solid;border-radius:.6vh;padding:.1vh .9vh;margin-right:.8vh">R</b>${d.yeniden}</div>`}</div>
<div class="kose"></div><div class="yuk"><div class="c">${d.baslik}</div><span>${d.yuk}</span></div>`;
    const s = c => k.querySelector(c);
    this.e = { ust: s('.ust'), yer: s('.yer'), dizi: [...k.querySelectorAll('.dizi i')], sure: s('.sure'), sureY: s('.sure span'), turY: s('.sure small'), alt: s('.alt'), cubuk: s('.cubuk'), dolu: s('.dolu'), not: s('.not'), sayi: s('.sayi'), tus: s('.tus'), son: s('.son'), sb: s('.son .b'), sa: s('.son .a'), ss: s('.son .s'), si: s('.son .i'), kose: s('.kose'), yuk: s('.yuk') };
    this.sifirla(); this.sus = false; this.dur = false;
  }
  /** Dokunmatikte sonuç ekranındaki "yeniden" düğmesi. */
  yenidenBagla(f) { const r = this.e.son.querySelector('.dkr'); if (r) r.addEventListener('pointerdown', e => { e.preventDefault(); if (this.sonGor) f(); }); }
  hazir() { this.e.yuk.style.opacity = 0; setTimeout(() => { this.e.yuk.style.display = 'none'; }, 1200); }
  sifirla() { this.sn = 9; this.notT = 0; this.sonGor = false; this.yer = -1; this.tur = -1; this.e.son.classList.remove('gor'); this.e.sayi.classList.remove('v'); this.dizi = ''; }
  koseYaz() { const y = [this.dur ? this.d.durdu : '', this.sus ? this.d.sessiz : ''].filter(Boolean).join(' · '); this.e.kose.textContent = y; this.e.kose.classList.toggle('gor', !!y); }
  sessiz(v) { this.sus = v; this.koseYaz(); }
  durdu(v) { this.dur = v; this.koseYaz(); }
  static sureYaz(t) { const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); }
  guncelle(y, dt) {
    const e = this.e, d = this.d, b = y.B[0], kos = y.durum !== 'geri';
    // geri sayım: III, II, I, KOŞ!
    const sn = kos ? 0 : Math.ceil(y.geri);
    if (sn !== this.sn && sn <= 3) { this.sn = sn; e.sayi.textContent = sn > 0 ? ROMA[sn - 1] : d.kos; e.sayi.classList.remove('v'); void e.sayi.offsetWidth; e.sayi.classList.add('v'); }
    const oyun = kos && b.durum === 'yaris';
    e.ust.classList.toggle('gor', kos && !this.sonGor); e.sure.classList.toggle('gor', kos && !this.sonGor); e.alt.classList.toggle('gor', oyun); e.tus.classList.toggle('gor', !this.dk && (!kos || oyun && y.sure < 5));
    if (kos) {
      const sira = y.sira(), yer = sira.indexOf(0), ds = sira.join('');
      if (yer !== this.yer) { this.yer = yer; e.yer.textContent = ROMA[yer]; }
      if (ds !== this.dizi) { this.dizi = ds; sira.forEach((t, i) => { e.dizi[i].style.background = RENK[t % 4]; e.dizi[i].style.opacity = y.B[t].durum === 'kaza' ? 0.3 : 1; e.dizi[i].classList.toggle('ben', t === 0); }); }
      if (b.durum === 'yaris') e.sureY.textContent = Arayuz.sureYaz(y.sure);
      const tur = Math.min(y.turlar, b.tur + 1); if (tur !== this.tur) { this.tur = tur; e.turY.textContent = d.tur + ' ' + ROMA[tur - 1] + ' / ' + ROMA[y.turlar - 1]; }
      if (b.olay.includes('tur') && b.tur === y.turlar - 1 && b.durum === 'yaris') { e.not.textContent = d.sonTur; this.notT = 3; }
      e.dolu.style.transform = `scaleX(${Math.max(0.004, b.nefes).toFixed(3)})`; e.cubuk.classList.toggle('y', b.yorgun);
      if (b.olay.includes('yorgun')) { e.not.textContent = d.yorgun; this.notT = 2.6; }
    }
    this.notT -= dt; e.not.classList.toggle('gor', this.notT > 0 && oyun);
    // sonuç
    if (!this.sonGor && kos && b.durum !== 'yaris' && y.sonT > (b.durum === 'kaza' ? 2.6 : 0.9)) {
      this.sonGor = true;
      if (b.yer) { e.sb.textContent = ROMA[b.yer - 1]; e.sa.textContent = d.sira[b.yer - 1]; e.ss.textContent = Arayuz.sureYaz(b.sure); e.si.textContent = b.yer > 1 ? d.ipucu : ''; }
      else { const kt = b.kaza.tur; e.sb.textContent = ''; e.sa.textContent = kt === 'devrildi' ? d.devrildi : kt === 'teker' ? d.teker : d.carpti; e.ss.textContent = d.tur + ' ' + ROMA[Math.min(y.turlar, b.tur + 1) - 1] + ' / ' + ROMA[y.turlar - 1]; e.si.textContent = kt === 'teker' ? d.ipucu2 : kt === 'devrildi' ? d.ipucu : d.ipucu3; }
      e.son.classList.add('gor');
    }
  }
}
