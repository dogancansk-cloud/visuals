import { DORTLU } from './dortlu.js';
import { kayit, kaydet } from './kayit.js';
import { RENK, ROMA, sureYaz } from './metin.js';
import { SURUM } from './yukle.js';
import { boylu } from './boy.js';

// Menü. Ana sayfa: arkada ağır çekim bir yarış (main.js çizer), solda beş satırlık liste. AHIR: altı dörtlünün mozaik kartları, takım, tur ve BAŞLA.
// Dereceler, nasıl oynanır ve ayarlar ana sayfanın üstünde küçük birer kart. Ölçüler --b birimiyle: bilgisayarda ekran boyunun %1'i, telefonda biraz büyüğü.
const S = (d, w = 7) => `<svg viewBox="0 0 100 100" style="stroke-width:${w}"><path d="${d}"/></svg>`;
const IKON = { geri: S('M62 18L30 50L62 82', 11), kapat: S('M24 24L76 76 M76 24L24 76', 10), nefes: S('M12 36H88Q96 36 96 44V58Q96 66 88 66H12Q4 66 4 58V44Q4 36 12 36Z M16 51H56 M33 26V76'), viraj: S('M88 88V46C88 22 70 12 50 12C30 12 12 24 12 46V88 M50 88V50 M40 50C40 38 60 38 60 50'), teker: S('M50 12A38 38 0 1 0 50.1 12Z M50 12V88 M12 50H88 M23 23L77 77 M77 23L23 77 M50 42A8 8 0 1 0 50.1 42Z') };
const SATIR = ['yaris', 'ahir', 'sure', 'nasil', 'ayar'];
const CSS = `
#mn{--b:min(1vh,.56vw);--k:var(--b);position:fixed;inset:0;z-index:8;font-family:Spectral,Georgia,serif;color:#f6ecd2;user-select:none;-webkit-user-select:none;opacity:0;pointer-events:none;transition:opacity .45s;overflow:hidden;--sol:max(calc(8*var(--b)),calc(env(safe-area-inset-left) + 5*var(--b)));--bos:max(0px,calc(100vh - 100*var(--k)))}
#mn.gor{opacity:1;pointer-events:auto}
#mn.tel{--b:min(1.16vh,.56vw);--k:min(1.10vh,.505vw);--bos:max(0px,calc(100vh - 91*var(--k)));--cz:max(0px,calc(env(safe-area-inset-bottom) - 3*var(--k) - .2*var(--bos)))}      /* cz: iPhone'un alt çizgisi için pay */
#mn svg{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;display:block}
#mn button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:inherit;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#mn button:focus{outline:none}#mn button:focus-visible{outline:2px solid #fff3cc;outline-offset:3px}
#mn .say{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .35s,visibility .35s}#mn .say.gor{opacity:1;visibility:visible}
/* ana sayfa */
#mn .ana{text-shadow:0 1px 3px rgba(20,10,4,.95),0 0 18px rgba(20,10,4,.7)}
#mn .ana:before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(26,15,8,.93) 0,rgba(26,15,8,.82) 24%,rgba(26,15,8,.28) 46%,transparent 62%)}
#mn .ana h1{position:absolute;left:var(--sol);top:calc(12*var(--b) + .3*var(--bos));margin:0;font:700 calc(10*var(--b))/1 Cinzel,serif;letter-spacing:.05em;color:#f0cf79;white-space:nowrap}#mn.en .ana h1{font-size:calc(8.6*var(--b))}
#mn .ana h1 small{display:block;font:600 calc(2.1*var(--b))/1 Cinzel,serif;letter-spacing:.3em;color:#f6ecd2;margin-top:calc(1.7*var(--b))}
#mn .ana nav{position:absolute;left:var(--sol);top:calc(33*var(--b) + .4*var(--bos));display:flex;flex-direction:column;min-width:calc(44*var(--b))}
#mn .ana nav button{position:relative;font:600 calc(4*var(--b))/1 Cinzel,serif;letter-spacing:.1em;padding:calc(1.95*var(--b)) calc(4*var(--b)) calc(1.95*var(--b)) 0;opacity:.88;transition:color .15s,opacity .15s,transform .18s}
#mn .ana nav button:before{content:'';position:absolute;left:calc(-3.5*var(--b));top:50%;width:calc(1.5*var(--b));height:calc(1.5*var(--b));background:#e9c765;transform:translateY(-50%) rotate(45deg) scale(0);transition:transform .18s}
#mn .ana nav button.s{color:#f0cf79;opacity:1;font-weight:700;transform:translateX(calc(.6*var(--b)))}#mn .ana nav button.s:before{transform:translateY(-50%) rotate(45deg) scale(1)}
/* ahır: b yerine k birimi (telefonda altı kart yan yana sığsın) */
#mn .ahir{background:radial-gradient(ellipse at 50% 38%,#5a3a2a 0,#33211a 46%,#1b120e 100%)}
#mn .ahir h2{position:absolute;left:0;right:0;top:calc(3.8*var(--k) + .15*var(--bos));margin:0;text-align:center;font:700 calc(4.6*var(--k))/1 Cinzel,serif;letter-spacing:.14em;color:#f0cf79}
#mn .yv{width:calc(7*var(--k));height:calc(7*var(--k));border-radius:50%;border:calc(.24*var(--k)) solid rgba(240,207,121,.75)!important;background:rgba(36,23,13,.55)!important;display:grid;place-items:center;color:#f6e3a6!important;transition:background .15s}#mn .yv:hover{background:rgba(120,84,34,.75)!important}#mn .yv svg{width:46%}
#mn .ahir .yv{position:absolute;z-index:2;top:calc(2.8*var(--k));left:max(calc(4*var(--k)),calc(env(safe-area-inset-left) + 1*var(--k)))}
#mn .kr{position:absolute;left:0;right:0;top:calc(12.5*var(--k) + .4*var(--bos));display:flex;justify-content:center;align-items:flex-start;gap:calc(2*var(--k))}
#mn .kr button{display:block;width:calc(24.5*var(--k));padding-top:calc(6.2*var(--k));text-align:center;opacity:.86;transition:width .22s,padding .22s,opacity .22s}
#mn .kr button:hover{opacity:1}
#mn .kr i{display:block;aspect-ratio:3/4;border-radius:calc(.5*var(--k));background:#d9ccae center/cover;box-shadow:0 calc(.8*var(--k)) calc(2.6*var(--k)) rgba(0,0,0,.55)}
#mn .kr b{display:block;font:600 calc(2.1*var(--k))/1.15 Cinzel,serif;letter-spacing:.08em;margin-top:calc(1.4*var(--k))}
#mn .kr small{display:block;font:italic 400 calc(1.95*var(--k))/1.2 Spectral,serif;opacity:.85;margin-top:calc(.3*var(--k))}
#mn .kr .s{width:calc(37*var(--k));padding-top:0;opacity:1}#mn .kr .s i{box-shadow:0 0 0 calc(.55*var(--k)) #f0cf79,0 0 calc(5*var(--k)) rgba(240,207,121,.45),0 calc(1*var(--k)) calc(3*var(--k)) rgba(0,0,0,.6)}
#mn .kr .s b{font-size:calc(2.9*var(--k));color:#f0cf79}#mn .kr .s small{font-size:calc(2.3*var(--k));opacity:1}
#mn .hz{position:absolute;left:0;right:0;bottom:calc(18.8*var(--k) + .3*var(--bos));display:flex;justify-content:center;gap:calc(3.6*var(--k))}
#mn .hz div{font:600 calc(1.75*var(--k))/1 Cinzel,serif;letter-spacing:.14em}#mn .hz span{display:flex;gap:calc(.95*var(--k));margin-top:calc(1.2*var(--k));padding-left:calc(.3*var(--k))}
#mn .hz u{width:calc(1.55*var(--k));height:calc(1.55*var(--k));border:calc(.2*var(--k)) solid #e9c765;transform:rotate(45deg);box-sizing:border-box;transition:background .2s}#mn .hz u.d{background:#e9c765}
#mn .alt{position:absolute;left:0;right:0;bottom:calc(4*var(--k) + .2*var(--bos));display:flex;justify-content:center;align-items:flex-end;gap:calc(7.4*var(--k))}
#mn .et{font:600 calc(1.7*var(--k))/1 Cinzel,serif;letter-spacing:.24em;margin-bottom:calc(1.3*var(--k));opacity:.92}
#mn .tk{display:flex;gap:calc(1.9*var(--k));height:calc(6.4*var(--k));align-items:center}
#mn .tk button{width:calc(5.4*var(--k));height:calc(5.4*var(--k));border-radius:50%;border:calc(.42*var(--k)) solid rgba(35,22,10,.85);box-shadow:0 2px 8px rgba(20,10,4,.55);transition:transform .15s}
#mn .tk button.s{box-shadow:0 0 0 calc(.42*var(--k)) #f0cf79,0 2px 10px rgba(20,10,4,.6);transform:scale(1.1)}
#mn .sg{display:inline-flex;height:calc(6.4*var(--k));border:calc(.24*var(--k)) solid rgba(240,207,121,.75);border-radius:calc(1*var(--k));overflow:hidden;background:rgba(36,23,13,.58);box-sizing:border-box}
#mn .sg button{min-width:calc(7.6*var(--k));padding:0 calc(1.6*var(--k));text-align:center;font:600 calc(2.6*var(--k))/1 Cinzel,serif;color:#f0dfb4}#mn .sg button+button{border-left:calc(.2*var(--k)) solid rgba(240,207,121,.5)}#mn .sg button.s{background:#e9c765;color:#2a190c;font-weight:700}
#mn .bas{font:700 calc(4.5*var(--k))/1 Cinzel,serif;letter-spacing:.12em;color:#2a190c;background:linear-gradient(#f8e3a0,#d9ac48);border:calc(.35*var(--k)) solid #fff0bf;border-radius:calc(1.4*var(--k));padding:calc(2.1*var(--k)) calc(5.2*var(--k));box-shadow:0 calc(.5*var(--k)) calc(2.4*var(--k)) rgba(20,10,4,.6);transition:transform .12s,filter .12s}
#mn .bas:hover{filter:brightness(1.07)}#mn .bas:active{transform:scale(.97)}
/* telefon: seçili kart biraz küçük, yazılar ve dokunma alanları büyük */
#mn.tel .ana nav button{padding-top:calc(2.3*var(--b));padding-bottom:calc(2.3*var(--b))}#mn.tel .ana nav{top:calc(31.5*var(--b) + .4*var(--bos))}
#mn.tel .kr{top:calc(11.5*var(--k) + .4*var(--bos));gap:calc(1.6*var(--k))}#mn.tel .kr button{width:calc(25.5*var(--k));padding-top:calc(3.2*var(--k))}#mn.tel .kr .s{width:calc(32*var(--k));padding-top:0}
#mn.tel .kr b{font-size:calc(2.5*var(--k));letter-spacing:.05em}#mn.tel .kr small{font-size:calc(2.35*var(--k))}#mn.tel .kr .s b{font-size:calc(3.2*var(--k))}#mn.tel .kr .s small{font-size:calc(2.7*var(--k))}
#mn.tel .hz{bottom:calc(17.8*var(--k) + .3*var(--bos) + .7*var(--cz));gap:calc(4.4*var(--k))}#mn.tel .hz div{font-size:calc(2.3*var(--k));letter-spacing:.1em}#mn.tel .hz span{margin-top:calc(1.1*var(--k))}#mn.tel .hz u{width:calc(1.7*var(--k));height:calc(1.7*var(--k))}
#mn.tel .alt{bottom:calc(3*var(--k) + .2*var(--bos) + var(--cz))}#mn.tel .et{font-size:calc(2.3*var(--k));letter-spacing:.18em}#mn.tel .tk{height:calc(7.4*var(--k));gap:calc(2.6*var(--k))}#mn.tel .tk button{position:relative;width:calc(6.2*var(--k));height:calc(6.2*var(--k))}
#mn.tel .alt .sg{height:calc(7.4*var(--k))}#mn.tel .alt .sg button{min-width:calc(9.4*var(--k));font-size:calc(3*var(--k))}#mn .kt .x:after,#mn.tel .tk button:after{content:'';position:absolute;inset:calc(-1.4*var(--b))}
/* küçük kartlar */
#mn .pnl{position:absolute;inset:0;display:none;place-items:center;background:rgba(18,10,5,.55)}#mn .pnl.gor{display:grid}
#mn .kt{position:relative;box-sizing:border-box;padding:calc(4.4*var(--b)) calc(5.4*var(--b)) calc(4.6*var(--b));max-width:92vw;background:radial-gradient(ellipse at 50% 20%,#4a3022,#2b1b12 78%);border:calc(.3*var(--b)) solid rgba(240,207,121,.75);border-radius:calc(1.4*var(--b));box-shadow:0 calc(1.4*var(--b)) calc(6*var(--b)) rgba(0,0,0,.6);--k:calc(1.1*var(--b))}
#mn .kt h3{margin:0 calc(8*var(--b)) calc(3*var(--b)) 0;font:700 calc(3.6*var(--b))/1 Cinzel,serif;letter-spacing:.1em;color:#f0cf79}
#mn .kt .x{position:absolute;top:calc(2.6*var(--b));right:calc(2.8*var(--b));width:calc(6*var(--b));height:calc(6*var(--b));border-radius:50%;border:calc(.2*var(--b)) solid rgba(240,207,121,.6);display:grid;place-items:center;color:#f6e3a6}#mn .kt .x svg{width:46%}
#mn table{border-collapse:collapse;font-size:calc(3*var(--b));min-width:calc(56*var(--b))}#mn td{padding:calc(1.5*var(--b)) 0;border-top:1px solid rgba(240,207,121,.28);font-variant-numeric:tabular-nums}#mn tr:first-child td{border-top:0}
#mn td:first-child{font-family:Cinzel,serif;font-weight:600;letter-spacing:.06em}#mn td:nth-child(2){text-align:right;font-weight:600;color:#f0cf79;padding-left:calc(6*var(--b))}#mn td:nth-child(3){text-align:right;padding-left:calc(4*var(--b));opacity:.85;font-style:italic;font-size:calc(2.5*var(--b))}
#mn .ay{min-width:calc(46*var(--b))}#mn .ay td{padding:calc(1.9*var(--b)) 0}#mn .ay td:nth-child(2){padding-left:calc(5*var(--b))}
#mn .no{display:grid;grid-template-columns:auto 1fr;gap:calc(4.6*var(--b)) calc(6*var(--b));align-items:start}
#mn .ts{display:grid;grid-template-columns:auto auto;gap:calc(1.35*var(--b)) calc(1.8*var(--b));align-items:center;font-size:calc(2.5*var(--b));line-height:1.1}
#mn .ts b{justify-self:start;font:700 calc(2.1*var(--b))/1 Cinzel,serif;border:calc(.2*var(--b)) solid rgba(246,236,210,.8);border-radius:calc(.7*var(--b));padding:calc(.7*var(--b)) calc(1.1*var(--b));background:rgba(20,12,6,.5);white-space:nowrap}
#mn .ku{display:grid;gap:calc(2.6*var(--b));width:calc(52*var(--b));max-width:46vw}#mn .ku div{display:grid;grid-template-columns:calc(7*var(--b)) 1fr;gap:calc(2.4*var(--b));align-items:center;font-size:calc(2.75*var(--b));line-height:1.28}#mn .ku svg{width:100%;color:#f0cf79}`;

export class Menu {
  /** o: { d (metinler), tel, basla(), sayfa(ad), degis(), ses() → kapalı mı, dil(kod) } */
  constructor(o) {
    this.o = o; this.acik = false; this.panel = ''; this.yer = 'ana'; this.sira = 0;
    const st = document.createElement('style'); st.textContent = boylu(CSS); document.head.appendChild(st);
    const k = this.k = document.createElement('div'); k.id = 'mn'; k.classList.toggle('tel', o.tel); document.body.appendChild(k); this.kur(o.d);
    k.addEventListener('click', e => { const b = e.target.closest('[data-e]'); if (b && SATIR.includes(b.dataset.e) && b.closest('nav')) this.isaret(SATIR.indexOf(b.dataset.e)); if (b) this.yap(b.dataset.e, b.dataset.v); else if (e.target.classList.contains('pnl')) this.yap('kapat'); });
    k.addEventListener('pointerover', e => { const b = e.target.closest('nav button'); if (b && e.pointerType === 'mouse') this.isaret([...b.parentNode.children].indexOf(b)); });
    addEventListener('keydown', e => {
      if (!this.acik || e.repeat || e.metaKey || e.ctrlKey) return; const c = e.code, gir = c === 'Enter' || c === 'NumpadEnter' || c === 'Space';
      if (this.panel) { if (c === 'Escape' || gir && !e.target.closest?.('.kt')) { this.yap('kapat'); e.preventDefault(); } return; }
      if (this.yer === 'ana') { if (c === 'ArrowDown' || c === 'KeyS') this.isaret((this.sira + 1) % 5); else if (c === 'ArrowUp' || c === 'KeyW') this.isaret((this.sira + 4) % 5); else if (gir) this.yap(SATIR[this.sira]); else return; }
      else if (c === 'ArrowRight' || c === 'KeyD') this.yap('at', (kayit.dortlu + 1) % 6); else if (c === 'ArrowLeft' || c === 'KeyA') this.yap('at', (kayit.dortlu + 5) % 6);
      else if (gir) this.yap('yaris'); else if (c === 'Escape' || c === 'Backspace') this.yap('ana'); else if (c >= 'Digit1' && c <= 'Digit4') this.yap('takim', [1, 2, 0, 3][+c[5] - 1]); else return;
      e.preventDefault();
    });
  }
  kur(d) {
    this.d = d; const i = d.kod === 'tr' ? 0 : 1; this.k.classList.toggle('en', d.kod === 'en');
    this.k.innerHTML = `<div class="say ana"><h1>${d.baslik}<small>${d.alt}</small></h1><nav>${SATIR.map((s, n) => `<button data-e="${s}">${d.liste[n]}</button>`).join('')}</nav></div>
<div class="say ahir"><button class="yv" data-e="ana" aria-label="${d.geri}">${IKON.geri}</button><h2>${d.liste[1]}</h2>
<div class="kr">${DORTLU.map((a, n) => `<button data-e="at" data-v="${n}"><i style="background-image:url(dortlu/${a.id}.jpg${SURUM})"></i><b>${a.ad[i]}</b><small>${a.huy[i]}</small></button>`).join('')}</div>
<div class="hz">${d.huy.map(h => `<div>${h}<span>${'<u></u>'.repeat(5)}</span></div>`).join('')}</div>
<div class="alt"><div><div class="et">${d.takim}</div><div class="tk">${[1, 2, 0, 3].map(n => `<button data-e="takim" data-v="${n}" aria-label="${d.renk[n]}" style="background:${RENK[n]}"></button>`).join('')}</div></div>
<div><div class="et">${d.turlar}</div><div class="sg tr">${[3, 5, 7].map(n => `<button data-e="tur" data-v="${n}">${ROMA[n - 1]}</button>`).join('')}</div></div><button class="bas" data-e="yaris">${d.basla}</button></div></div><div class="pnl"></div>`;
    this.git(this.yer); this.isaret(this.sira); this.yenile(); if (this.panel) this.yap(this.panel);
  }
  isaret(n) { this.sira = n; [...this.k.querySelectorAll('nav button')].forEach((b, i) => b.classList.toggle('s', i === n)); }
  git(yer) { this.yer = yer; for (const s of ['ana', 'ahir']) this.k.querySelector('.' + s).classList.toggle('gor', s === yer); }
  /** Seçimleri ekrana yazar. */
  yenile() {
    const a = DORTLU[kayit.dortlu], q = s => [...this.k.querySelectorAll(s)];
    q('.kr button').forEach((b, n) => b.classList.toggle('s', n === kayit.dortlu)); q('.tk button').forEach(b => b.classList.toggle('s', +b.dataset.v === kayit.takim)); q('.tr button').forEach(b => b.classList.toggle('s', +b.dataset.v === kayit.tur));
    if (this.panel === 'ayar') this.yap('ayar');
    q('.hz span').forEach((s, n) => [...s.children].forEach((e, j) => e.classList.toggle('d', j < a.goster[n])));
  }
  yap(e, v) {
    const o = this.o;
    if (e === 'yaris') { if (this.acik) { this.acik = false; o.basla(); } }
    else if (e === 'ahir' || e === 'ana') { this.git(e); o.sayfa(e); }
    else if (e === 'at') { kayit.dortlu = +v; kaydet(); this.yenile(); o.degis(); } else if (e === 'takim') { kayit.takim = +v; kaydet(); this.yenile(); o.degis(); } else if (e === 'tur') { kayit.tur = +v; kaydet(); this.yenile(); }
    else if (e === 'ses') { if (kayit.sessiz !== (v === '1')) o.ses(); this.yap('ayar'); } else if (e === 'dil') { if (v !== this.d.kod) o.dil(v); }
    else if (e === 'sure' || e === 'nasil' || e === 'ayar') { this.panel = e; const p = this.k.querySelector('.pnl'); p.innerHTML = `<div class="kt">${this[e]()}<button class="x" data-e="kapat" aria-label="${this.d.geri}">${IKON.kapat}</button></div>`; p.classList.add('gor'); }
    else if (e === 'kapat') { this.panel = ''; this.k.querySelector('.pnl').classList.remove('gor'); }
  }
  sure() {
    const d = this.d, s = n => { const e = kayit.en[n]; return `<tr><td>${ROMA[n - 1]} ${d.tur}</td><td>${e ? sureYaz(e.t) : '–'}</td><td>${e ? d.sira[e.y - 1].toLocaleLowerCase(d.kod) : ''}</td></tr>`; };
    return `<h3>${d.dereceler}</h3><table>${[3, 5, 7].map(s).join('')}<tr><td>${d.enTur}</td><td>${kayit.enTur ? sureYaz(kayit.enTur) : '–'}</td><td></td></tr><tr><td>${d.zafer}</td><td>${kayit.zafer}</td><td></td></tr></table>`;
  }
  nasil() {
    const d = this.d, t = this.o.tel ? d.nTel : d.nMasa;
    return `<h3>${d.nasil}</h3><div class="no"><div class="ts">${t.map(a => `<b>${a[0]}</b><span>${a[1]}</span>`).join('')}</div><div class="ku">${['nefes', 'viraj', 'teker'].map((a, n) => `<div>${IKON[a]}<span>${d.nKural[n]}</span></div>`).join('')}</div></div>`;
  }
  ayar() {
    const d = this.d, sg = (e, L, s) => `<div class="sg">${L.map(([v, ad]) => `<button data-e="${e}" data-v="${v}"${v === s ? ' class="s"' : ''}>${ad}</button>`).join('')}</div>`;
    return `<h3>${d.liste[4]}</h3><table class="ay"><tr><td>${d.sesAd}</td><td>${sg('ses', [['0', d.acik], ['1', d.kapali]], kayit.sessiz ? '1' : '0')}</td></tr><tr><td>${d.dilAd}</td><td>${sg('dil', [['tr', 'TÜRKÇE'], ['en', 'ENGLISH']], d.kod)}</td></tr></table>`;
  }
  goster(v) { this.acik = v; this.k.classList.toggle('gor', v); if (v) { this.git('ana'); this.isaret(0); this.yenile(); } else this.yap('kapat'); }
}
