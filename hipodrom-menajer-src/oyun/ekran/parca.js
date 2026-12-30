// Ekranların ortak parçaları: arma, kemerli kart, madalya, mühür, fiyat, sayı, tarih sözleri
import * as Z from '../sezon.js'; import { _, dil, say, yuzde, Takim } from '../dil.js';
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// t: takım rengi, t2: açığı, k: koyusu, z: takım rengindeki tam sayfaların zemini, y: o zeminde yazı
export const RENKLER = { mavi: { t: '#1f5fd0', t2: '#cfe0ff', k: '#14327f', z: '#1f5fd0', y: '#ffffff' }, yesil: { t: '#157a45', t2: '#c4ead2', k: '#0b4527', z: '#157a45', y: '#ffffff' }, kirmizi: { t: '#cb2c1d', t2: '#ffd5cd', k: '#7a150b', z: '#c62a1b', y: '#ffffff' }, beyaz: { t: '#8f6a24', t2: '#f3e6c8', k: '#4b3710', z: '#f3e6c8', y: '#17151a' } };
// at kartının rengi atındır, yer değiştirse de değişmez. Açık renk atların zemini daha koyu
const KART = ['#d9d0f2', '#f4b3a3', '#ffd166', '#a7dcc4', '#f7b7a3', '#bfe0f7', '#8fd0b0', '#cfe6a8', '#f9c9dc', '#ffe2b0'], KART2 = ['#a895e6', '#ee7f66', '#ffbd3b', '#5fbf94', '#ee8a70', '#76b6ee', '#4aa981', '#9cc958', '#ec83ad', '#ffb347'];
export const no = (id) => +id.slice(1), kartRengi = (h) => (['beyaz', 'izabella', 'kir', 'kula'].includes(h.don) ? KART2 : KART)[no(h.id) % 10];
export const surRengi = (s) => KART[(no(s.id) * 3 + 2) % 10];

export const arma = (t, c = '') => `<svg class="arma ${c}" viewBox="0 0 38 42" aria-hidden="true"><path d="M2 3h34v20c0 9-7 14-17 17C9 37 2 32 2 23z" fill="${t === 'beyaz' ? '#fffdf6' : RENKLER[t].t}" ${t === 'beyaz' ? 'stroke="#8f6a24" stroke-width="2.4"' : ''}/><path d="m19 9 2.3 6.6 6.900-1.900-3.700 6 3.700 6-6.900-1.900L19 30.500l-2.300-6.700-6.900 1.900 3.700-6-3.700-6 6.900 1.900z" fill="${t === 'beyaz' ? '#8f6a24' : '#fff'}"/></svg>`;
export const muhur = (c = '', r = ['#d8331f', '#f58270', '#c42a18', '#96200f', '#8b1c0d']) => `<svg class="muhur ${c}" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3c8-2 13 4 20 7s6 11 8 18-3 12-5 19-10 7-17 11-13-1-20-3S7 46 4 39s2-13 2-21S14 10 20 7s5-2 12-4z" fill="${r[0]}"/><path d="M32 7c7-2 11 3 17 6s6 9 7 15" fill="none" stroke="${r[1]}" stroke-width="2.500" stroke-linecap="round"/><circle cx="32" cy="32" r="20" fill="${r[2]}" stroke="${r[3]}" stroke-width="1.5"/><path d="m32 17 3.400 9.700 10-2.800-5.400 8.900 5.400 8.900-10-2.800L32 48.600l-3.400-9.700-10 2.800 5.400-8.900-5.400-8.900 10 2.800z" fill="${r[4]}"/></svg>`;
export const altin = (n) => `${say(n)}\u00a0${_('altın', 'gold')}`;

// ---------- portreler (vitrin.js doldurur) ----------
const yorK = (h) => (h.sakat ? 1 : h.yorgun > 74 ? 0.9 : h.yorgun > 58 ? 0.62 : h.yorgun > 36 ? 0.3 : 0);
export const atP = (t, h) => `<canvas class="pr" data-p='${JSON.stringify({ tip: 'bas', takim: t, don: h.don, ton: no(h.id), yor: yorK(h) })}'></canvas>`;
export const surP = (t, s, tip = 'yarim') => `<canvas class="pr ${tip}" data-p='${JSON.stringify({ tip, takim: t, ten: s.ten || 0 })}'></canvas>`;
export const yuz = (t, s, c = '', st = '') => `<span class="yuz ${c}" style="background:${t === 'beyaz' ? '#cdb98a' : RENKLER[t].t};${st}">${surP(t, s)}</span>`;
export const atBilgi = (S, h) => ({ tip: 'bas', takim: S.takim, don: h.don, ton: no(h.id), yor: yorK(h) });

// ---------- madalya ----------
// yer: 1-8, 9 kaza, 0 sıradaki, -1 henüz gelmedi
export const madalya = (yer, c = '') => (yer === 0 ? `<span class="md sd ${c}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 2.700 7.300L22 7.300 18 12l4 4.700-7.300-2L12 22l-2.700-7.300-7.300 2L6 12 2 7.300l7.300 2z" fill="currentColor"/></svg></span>` : yer < 0 ? `<span class="md bs ${c}"></span>` : `<span class="md m${Math.min(yer, 4)} ${yer === 9 ? 'kz' : ''} ${c}">${yer === 9 ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>' : yer}</span>`);
// bu sezonun h numaralı yarışında takımın en iyi yeri (9: ikisi de kaza)
export const enIyi = (S, h, t = S.takim) => { const y = S.sonuclar.find((q) => q.sezon === S.sezon && q.h === h); return y ? Math.min(...y.L.filter((q) => q.t === t).map((q) => (q.kaza ? 9 : q.yer))) : null; };

// ---------- sözler ----------
const KISA = { adak: ['Adak', 'Vows'], luper: ['Lupercalia', 'Lupercalia'], taht: ['Tahta Çıkış', 'Accession'], dogum: ['Doğum Günü', 'Birthday'], yaz: ['Yaz', 'Summer'], bag: ['Bağbozumu', 'Vintage'], bruma: ['Brumalia', 'Brumalia'], buyuk: ['Kapanış', 'Finale'] };
export const yarisKisa = (id) => KISA[id][dil() === 'tr' ? 0 : 1];
const AYK = [['Oca', 'Jan'], ['Şub', 'Feb'], ['Mar', 'Mar'], ['Nis', 'Apr'], ['May', 'May'], ['Haz', 'Jun'], ['Tem', 'Jul'], ['Ağu', 'Aug'], ['Eyl', 'Sep'], ['Eki', 'Oct'], ['Kas', 'Nov'], ['Ara', 'Dec']], AYDA = ['Ocak’ta', 'Şubat’ta', 'Mart’ta', 'Nisan’da', 'Mayıs’ta', 'Haziran’da', 'Temmuz’da', 'Ağustos’ta', 'Eylül’de', 'Ekim’de', 'Kasım’da', 'Aralık’ta'], AYEN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const tarihKisa = (T) => T.gun + ' ' + AYK[T.ay][dil() === 'tr' ? 0 : 1], tarihte = (T) => (dil() === 'tr' ? T.gun + ' ' + AYDA[T.ay] : 'on ' + T.gun + ' ' + AYEN[T.ay]);
const SIRA = [['birinci', 'first'], ['ikinci', 'second'], ['üçüncü', 'third'], ['dördüncü', 'fourth'], ['beşinci', 'fifth'], ['altıncı', 'sixth'], ['yedinci', 'seventh'], ['sekizinci', 'eighth']];
export const kacinci = (n) => SIRA[n - 1][dil() === 'tr' ? 0 : 1], SAYI = (n) => _(['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on'][n] || String(n), ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] || String(n));
export const buyukHarf = (s) => s.charAt(0).toLocaleUpperCase(dil() === 'tr' ? 'tr' : 'en') + s.slice(1);
// ligdeki durum tek cümlede: “Ligde ikincisin, Yeşiller 2 puan önde.”
export const ligSozu = (S) => { const L = Z.siralama(S), i = L.findIndex((q) => q.t === S.takim), ben = L[i], o = i ? L[i - 1] : L[1], f = Math.abs(o.puan - ben.puan); if (!S.sonuclar.some((q) => q.sezon === S.sezon)) return _('Sezonun ilk yarışı, herkes sıfırdan başlıyor.', 'First race of the season, everyone starts from zero.'); const e = ['birincisin', 'ikincisin', 'üçüncüsün', 'sonuncusun'][i]; if (!f) return _(`Ligde ${e}, ${Takim(o.t)} ile puanın aynı.`, `You are ${i === 3 ? 'last' : kacinci(i + 1)}, level with the ${Takim(o.t)}.`); return i ? _(`Ligde ${e}, ${Takim(o.t)} ${f} puan önde.`, `You are ${i === 3 ? 'last' : kacinci(i + 1)}, the ${Takim(o.t)} are ${f} ahead.`) : _(`Ligde birincisin, ${Takim(o.t)} ${f} puan geride.`, `You lead the league, the ${Takim(o.t)} are ${f} behind.`); };
// yüzde zaten kartın üstündeyse yalnız hâli söyler
export const yorKisa = (h) => (h.sakat ? _('sakat', 'injured') : h.yorgun < 20 ? _('dinç', 'fresh') : h.yorgun > 62 ? _('bitkin', 'spent') : h.yorgun > 36 ? _('yorgun', 'tired') : _('iyi', 'fine'));
export const yorSoz = (h) => (h.sakat ? _(`sakat, ${h.sakat} yarış`, `injured, ${h.sakat} race${h.sakat > 1 ? 's' : ''}`) : h.yorgun < 20 ? _('dinç', 'fresh') : h.yorgun > 62 ? _('bitkin ', 'spent ') + yuzde(h.yorgun) : _('yorgun ', 'tired ') + yuzde(h.yorgun));
export const sg = (L, sec, is) => `<div class="sg" role="group">${L.map(([k, ad, ik]) => `<button data-is="${is}|${k}" aria-pressed="${k === String(sec)}" class="${k === String(sec) ? 'on' : ''}">${ik || ''}<span>${ad}</span></button>`).join('')}</div>`;
