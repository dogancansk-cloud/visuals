// Üst çubuktaki düğmeler ve panelleri: yer listesi (src/yerler.js) ve günün saati (src/isik.js). Aynı anda tek panel açıktır.
import { yerPaneli } from './yerler.js?v=20261224a';
import { SAAT0, SAAT_MIN, SAAT_MAX } from './isik.js?v=20261224a';
const yaz = (h) => { const m = Math.round(h * 60) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
const simge = (h) => (h < 6.2 || h >= 19.6 ? '🌙' : h < 7.6 ? '🌅' : h < 18 ? '☀️' : '🌇');
const HAZIR = [['Sabah', 8], ['Öğle', 13], ['İkindi', SAAT0], ['Gün batımı', 18.75], ['Gece', 21]];

export function arayuzKur(M, bar) {
  const list = [];
  const panels = {
    kapat: () => { for (const o of list) { o.p.hidden = true; o.b.setAttribute('aria-expanded', 'false'); } },
    ekle: (b, p, ac) => { list.push({ b, p }); b.addEventListener('click', () => { const h = p.hidden; panels.kapat(); if (h) { p.hidden = false; b.setAttribute('aria-expanded', 'true'); if (ac) ac(); } }); for (const ev of ['keydown', 'keyup']) p.addEventListener(ev, (e) => { if (e.key !== 'Escape') e.stopPropagation(); }); },
  };
  const yerler = yerPaneli(M, bar, panels);
  // ---- günün saati ----
  const b = document.createElement('button'); b.type = 'button'; b.className = 'x-btn'; b.id = 'b-saat'; b.setAttribute('aria-expanded', 'false'); b.title = 'Günün saati'; bar.append(b);
  const p = document.createElement('div'); p.className = 'x-pan'; p.id = 'p-saat'; p.hidden = true;
  p.innerHTML = `<div class="s-ust"><b id="hourtxt"></b><span>Günün saati</span></div><input id="hour" type="range" min="${SAAT_MIN}" max="${SAAT_MAX}" step="0.25" aria-label="Günün saati"><div class="s-hazir"></div><p class="s-not">Güneş eylül sonundaki gibi: 06:50’de doğar, 19:05’te batar.</p>`;
  document.body.append(p);
  const r = p.querySelector('#hour'), t = p.querySelector('#hourtxt'), hz = p.querySelector('.s-hazir'); r.value = M.__saat;
  const goster = () => { const h = +r.value; t.textContent = yaz(h); b.textContent = `${simge(h)} ${yaz(h)}`; for (const e of hz.children) e.classList.toggle('sec', Math.abs(+e.dataset.h - h) < 0.01); };
  for (const [ad, h] of HAZIR) { const e = document.createElement('button'); e.type = 'button'; e.dataset.h = h; e.textContent = ad; e.onclick = () => { r.value = h; r.dispatchEvent(new Event('input')); }; hz.append(e); }
  r.addEventListener('input', () => { goster(); M.__setSaat(+r.value); });
  panels.ekle(b, p); goster();
  M.__renderer.domElement.addEventListener('pointerdown', () => { if (!list[0].p.hidden) panels.kapat(); });        // haritaya dokununca yer listesi kapanır; saat paneli açık kalır ki harita gezilirken ışık değiştirilebilsin
  addEventListener('keydown', (e) => { if (e.key === 'Escape') panels.kapat(); });
  return { yerler };
}
