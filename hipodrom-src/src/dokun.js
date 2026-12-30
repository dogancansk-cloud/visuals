// Telefon ve tablet kontrolleri (yatay tutuş). Sol başparmak: dümen (◀ ▶, parmak kaldırmadan kaydırılabilir).
// Sağ başparmak: Hızlan (basılı tut), Dizgin, Kamçı. Hızlan'dan Kamçı'ya kaydırınca gaz bırakılmadan kamçı vurulur.
// Üstte üç küçük düğme: duraklat, kamera, ses. Dik tutuşta "telefonu yan çevir" uyarısı çıkar.
import { boylu } from './boy.js';
const CSS = `
#dk{position:fixed;inset:0;pointer-events:none;z-index:6;font-family:Cinzel,'Times New Roman',serif;color:#f6ecd2;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;opacity:0;transition:opacity .5s}
#dk.gor{opacity:1}
#dk .b{position:absolute;pointer-events:auto;touch-action:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4vh;border-radius:50%;border:.55vh solid rgba(240,207,121,.72);background:rgba(40,26,12,.34);box-shadow:0 0 2.2vh rgba(30,18,8,.45);-webkit-tap-highlight-color:transparent;transition:background .08s,transform .08s;font-size:2.7vh;font-weight:700;letter-spacing:.08em;text-shadow:0 1px 2px rgba(30,18,8,.9)}
#dk .b.bas{background:rgba(240,207,121,.46);transform:scale(.95)}
#dk svg{width:42%;height:42%;fill:none;stroke:#f6e3a6;stroke-width:9;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 1px 2px rgba(30,18,8,.8))}
#dk .dumen{left:calc(env(safe-area-inset-left) + 4vh);bottom:calc(env(safe-area-inset-bottom) + 6vh);width:56vh;height:26vh;border-radius:13vh;flex-direction:row;gap:0;padding:0;overflow:hidden}
#dk .dumen i{flex:1;height:100%;display:flex;align-items:center;justify-content:center;transition:background .08s}
#dk .dumen i+i{border-left:.3vh solid rgba(240,207,121,.4)}
#dk .dumen i.bas{background:rgba(240,207,121,.46)}
#dk .dumen svg{width:38%;height:60%}
#dk .gaz{right:calc(env(safe-area-inset-right) + 4vh);bottom:calc(env(safe-area-inset-bottom) + 5vh);width:28vh;height:28vh}
#dk .kamci{right:calc(env(safe-area-inset-right) + 7vh);bottom:calc(env(safe-area-inset-bottom) + 37vh);width:21vh;height:21vh}
#dk .fren{right:calc(env(safe-area-inset-right) + 36vh);bottom:calc(env(safe-area-inset-bottom) + 5vh);width:21vh;height:21vh}
#dk .ust{position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 2.2vh);transform:translateX(-50%);display:flex;gap:3vh;opacity:.62}
#dk .ust .b{position:static;width:10.5vh;height:10.5vh;border-width:.35vh}
#dk .ust svg{width:50%;height:50%;stroke-width:10}
#cv{position:fixed;inset:0;z-index:20;display:none;font-family:Cinzel,'Times New Roman',serif;color:#f6ecd2;flex-direction:column;align-items:center;justify-content:center;gap:3vh;background:#231810;pointer-events:auto;font-size:2.6vh;letter-spacing:.12em;text-align:center}
#cv svg{width:22vw;height:22vw;fill:none;stroke:#f6e3a6;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
#cv.dik{display:flex}
#dk.dik .b,#dk.dik .ust{display:none}`;
const OK = d => `<svg viewBox="0 0 100 100"><path d="${d}"/></svg>`;
const SVG = {
  sol: OK('M62 18 L30 50 L62 82'), sag: OK('M38 18 L70 50 L38 82'), gaz: OK('M20 52 L50 22 L80 52 M20 82 L50 52 L80 82'), fren: OK('M20 18 L50 48 L80 18 M20 48 L50 78 L80 48'),
  kamci: OK('M14 86 L44 56 M44 56 C58 42 46 22 64 16 C82 10 90 28 78 38'), dur: OK('M36 22 L36 78 M64 22 L64 78'), oyna: OK('M34 20 L76 50 L34 80 Z'),
  kam: OK('M12 34 H60 V74 H12 Z M60 46 L88 32 V76 L60 62'), ses: OK('M14 40 H32 L54 22 V78 L32 60 H14 Z M68 38 C76 46 76 54 68 62 M78 28 C92 42 92 58 78 72'), sus: OK('M14 40 H32 L54 22 V78 L32 60 H14 Z M68 38 L90 62 M90 38 L68 62'),
  cevir: OK('M30 12 H70 Q76 12 76 18 V82 Q76 88 70 88 H30 Q24 88 24 82 V18 Q24 12 30 12 Z M6 40 C2 60 8 76 20 84 M20 84 L8 84 M20 84 L18 72'),
};

export class Dokun {
  /** d: metinler { hizlan, dizgin, kamci, cevir }; olay: { duraklat(), kamera(), ses() → kapalı mı } */
  constructor(d, olay) {
    this.gaz = false; this.fren = false; this.don = 0; this.kamciIstek = false; this.dik = false; this.P = new Map();
    const st = document.createElement('style'); st.textContent = boylu(CSS); document.head.appendChild(st);
    const k = this.kok = document.createElement('div'); k.id = 'dk'; document.body.appendChild(k);
    k.innerHTML = `<div class="b dumen"><i>${SVG.sol}</i><i>${SVG.sag}</i></div>
<div class="b gaz">${SVG.gaz}<span></span></div><div class="b fren">${SVG.fren}<span></span></div><div class="b kamci">${SVG.kamci}<span></span></div>
<div class="ust"><div class="b dur">${SVG.dur}</div><div class="b kam">${SVG.kam}</div><div class="b ses">${SVG.ses}</div></div>`;
    this.cv = document.createElement('div'); this.cv.id = 'cv'; this.cv.innerHTML = SVG.cevir + '<div></div>'; document.body.appendChild(this.cv);
    const s = c => k.querySelector(c); this.e = { dumen: s('.dumen'), yon: [...k.querySelectorAll('.dumen i')], gaz: s('.gaz'), fren: s('.fren'), kamci: s('.kamci'), dur: s('.dur'), kam: s('.kam'), ses: s('.ses') };
    const dur = e => { e.preventDefault(); e.stopPropagation(); };
    // dümen: parmağın yastığın hangi yarısında olduğuna bakılır
    const dumen = e => { const r = this.e.dumen.getBoundingClientRect(); this.P.set(e.pointerId, { tur: 'd', yon: e.clientX < r.left + r.width / 2 ? 1 : -1 }); this.topla(); };
    this.e.dumen.addEventListener('pointerdown', e => { dur(e); try { this.e.dumen.setPointerCapture(e.pointerId); } catch (h) {} dumen(e); });
    this.e.dumen.addEventListener('pointermove', e => { if (this.P.has(e.pointerId)) { dur(e); dumen(e); } });
    // sağ düğmeler: parmak hangi düğmenin üstündeyse o basılıdır; Hızlan'da başlayan parmak Kamçı'ya kayarsa gaz sürer
    const SAG = ['gaz', 'fren', 'kamci'], ustunde = e => { let en = null, enU = 1e9; for (const ad of SAG) { const r = this.e[ad].getBoundingClientRect(), u = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) / (r.width / 2); if (u < 1.3 && u < enU) { en = ad; enU = u; } } return en; };
    const sag = (e, bas) => { const p = this.P.get(e.pointerId) || { tur: 's', bas, simdi: null }, yeni = ustunde(e); if (yeni === 'kamci' && p.simdi !== 'kamci') this.kamciIstek = true; p.simdi = yeni; this.P.set(e.pointerId, p); this.topla(); };
    for (const ad of SAG) {
      this.e[ad].addEventListener('pointerdown', e => { dur(e); try { this.e[ad].setPointerCapture(e.pointerId); } catch (h) {} sag(e, ad); });
      this.e[ad].addEventListener('pointermove', e => { if (this.P.has(e.pointerId)) { dur(e); sag(e); } });
    }
    const birak = e => { if (this.P.delete(e.pointerId)) this.topla(); };
    for (const ad of ['dumen', ...SAG]) for (const o of ['pointerup', 'pointercancel', 'lostpointercapture']) this.e[ad].addEventListener(o, birak);
    // küçük düğmeler
    const tik = (el, f) => el.addEventListener('pointerdown', e => { dur(e); el.classList.add('bas'); setTimeout(() => el.classList.remove('bas'), 160); f(); });
    tik(this.e.dur, () => olay.duraklat()); tik(this.e.kam, () => olay.kamera()); tik(this.e.ses, () => olay.ses()); this.yazi(d);
    // sayfa kaymasın, büyümesin
    for (const o of ['touchmove', 'gesturestart', 'gesturechange', 'dblclick', 'contextmenu']) document.addEventListener(o, e => e.preventDefault(), { passive: false });
    addEventListener('blur', () => this.bosalt()); document.addEventListener('visibilitychange', () => { if (document.hidden) this.bosalt(); });
    this.yon();
  }
  /** Düğme yazıları (dil değişince yeniden). */
  yazi(d) { this.e.gaz.lastChild.textContent = d.hizlan; this.e.fren.lastChild.textContent = d.dizgin; this.e.kamci.lastChild.textContent = d.kamci; this.cv.lastChild.textContent = d.cevir; }
  /** Üstteki küçük düğmelerin simgeleri: durdu mu, ses kapalı mı */
  simge(durdu, sessiz) { this.e.dur.innerHTML = durdu ? SVG.oyna : SVG.dur; this.e.ses.innerHTML = sessiz ? SVG.sus : SVG.ses; }
  bosalt() { this.P.clear(); this.topla(); }
  topla() {
    let gaz = false, fren = false, don = 0;
    for (const p of this.P.values()) { if (p.tur === 'd') don += p.yon; else { if (p.simdi === 'gaz' || p.bas === 'gaz' && p.simdi === 'kamci') gaz = true; if (p.simdi === 'fren') fren = true; } }
    this.gaz = gaz && !fren; this.fren = fren; this.don = Math.max(-1, Math.min(1, don));
    const e = this.e; e.gaz.classList.toggle('bas', this.gaz); e.fren.classList.toggle('bas', fren); e.yon[0].classList.toggle('bas', this.don > 0); e.yon[1].classList.toggle('bas', this.don < 0);
    let kamci = false; for (const p of this.P.values()) if (p.simdi === 'kamci') kamci = true; e.kamci.classList.toggle('bas', kamci);
  }
  /** Kamçı isteği bir kez okunur. */
  kamciAl() { const k = this.kamciIstek; this.kamciIstek = false; return k; }
  /** Dik mi tutuluyor? (dikse uyarı çıkar, oyun bekler) */
  yon() { this.dik = innerHeight > innerWidth * 1.05; this.kok.classList.toggle('dik', this.dik); this.cv.classList.toggle('dik', this.dik); if (this.dik) this.bosalt(); return this.dik; }
  goster(v) { this.kok.classList.toggle('gor', v); this.kok.style.visibility = v ? 'visible' : 'hidden'; if (!v) this.bosalt(); }
}
