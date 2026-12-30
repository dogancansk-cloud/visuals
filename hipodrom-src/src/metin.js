// Oyundaki bütün yazılar: Türkçe ve İngilizce.
export const METIN = {
  tr: {
    kod: 'tr', baslik: 'HİPODROM', alt: 'KONSTANTİNOPOLİS · 540', liste: ['YARIŞ', 'AHIR', 'DERECELER', 'NASIL OYNANIR', 'AYARLAR'], geri: 'Geri', renk: ['Kırmızı', 'Mavi', 'Yeşil', 'Beyaz'], sesAd: 'SES', dilAd: 'DİL', acik: 'AÇIK', kapali: 'KAPALI', yuk: 'hazırlanıyor…', kos: 'KOŞ!', nefes: 'NEFES', yorgun: 'Atlar yoruldu', tur: 'TUR', sonTur: 'SON TUR', sessiz: 'ses kapalı',
    tus: [['W', 'hızlan'], ['S', 'dizginle'], ['A D', 'yön'], ['Boşluk', 'kamçı'], ['C', 'kamera']],
    sira: ['BİRİNCİ', 'İKİNCİ', 'ÜÇÜNCÜ', 'DÖRDÜNCÜ', 'BEŞİNCİ', 'ALTINCI', 'YEDİNCİ', 'SEKİZİNCİ'],
    devrildi: 'DEVRİLDİN', carpti: 'ÇARPTIN', teker: 'TEKERİN KIRILDI', ipucu: 'Viraja girmeden yavaşla, içeriden dön.', ipucu2: 'Tekerini duvara, metaya ve rakiplere sürtme.', ipucu3: 'Duvara, enkaza ve rakiplerin atlarına hızla çarpma.', ipucu4: 'Hep son hız koşma: nefesi yarışa yay.',
    yeniEn: 'En iyi süren!', yeniden: 'YENİDEN', menu: 'MENÜ', devam: 'DEVAM', durdu: 'DURAKLADI',
    hizlan: 'HIZLAN', dizgin: 'DİZGİN', kamci: 'KAMÇI', cevir: 'Telefonu yan çevir',
    basla: 'BAŞLA', takim: 'TAKIM', turlar: 'TUR', huy: ['HIZ', 'NEFES', 'DÖNÜŞ', 'GÜÇ'], dereceler: 'EN İYİ SÜRELERİM', enTur: 'En iyi tur', zafer: 'Zafer', nasil: 'NASIL OYNANIR',
    nMasa: [['W ↑', 'hızlan'], ['S ↓', 'dizginle'], ['A D ← →', 'yön'], ['Boşluk', 'kamçı'], ['C', 'kamera'], ['P', 'duraklat'], ['R', 'yeniden']],
    nTel: [['◀ ▶', 'yön: sol başparmak'], ['HIZLAN', 'basılı tut'], ['DİZGİN', 'yavaşla'], ['KAMÇI', 'kısa atak, nefes yer']],
    nKural: ['Hep son hız koşarsan atlar yorulur. Nefesi bütün turlara yay.', 'Viraja girmeden yavaşla, metanın dibinden dön.', 'Tekerini duvara, metaya ve rakiplere sürtme.'],
  },
  en: {
    kod: 'en', baslik: 'HIPPODROME', alt: 'CONSTANTINOPLE · 540', liste: ['RACE', 'STABLE', 'BEST TIMES', 'HOW TO PLAY', 'SETTINGS'], geri: 'Back', renk: ['Red', 'Blue', 'Green', 'White'], sesAd: 'SOUND', dilAd: 'LANGUAGE', acik: 'ON', kapali: 'OFF', yuk: 'getting ready…', kos: 'GO!', nefes: 'STAMINA', yorgun: 'The horses are spent', tur: 'LAP', sonTur: 'FINAL LAP', sessiz: 'sound off',
    tus: [['W', 'speed up'], ['S', 'rein in'], ['A D', 'steer'], ['Space', 'whip'], ['C', 'camera']],
    sira: ['FIRST', 'SECOND', 'THIRD', 'FOURTH', 'FIFTH', 'SIXTH', 'SEVENTH', 'EIGHTH'],
    devrildi: 'OVERTURNED', carpti: 'CRASHED', teker: 'WHEEL BROKEN', ipucu: 'Slow down before the turn, take it on the inside.', ipucu2: 'Keep your wheels off the wall, the turning posts and your rivals.', ipucu3: 'Do not run hard into the wall, a wreck or a rival team.', ipucu4: 'Do not gallop flat out all the time: spread the stamina over the race.',
    yeniEn: 'Your best time!', yeniden: 'AGAIN', menu: 'MENU', devam: 'RESUME', durdu: 'PAUSED',
    hizlan: 'GO', dizgin: 'REIN', kamci: 'WHIP', cevir: 'Rotate your phone',
    basla: 'START', takim: 'TEAM', turlar: 'LAPS', huy: ['SPEED', 'STAMINA', 'TURNING', 'POWER'], dereceler: 'MY BEST TIMES', enTur: 'Best lap', zafer: 'Victories', nasil: 'HOW TO PLAY',
    nMasa: [['W ↑', 'speed up'], ['S ↓', 'rein in'], ['A D ← →', 'steer'], ['Space', 'whip'], ['C', 'camera'], ['P', 'pause'], ['R', 'restart']],
    nTel: [['◀ ▶', 'steer: left thumb'], ['GO', 'hold down'], ['REIN', 'slow down'], ['WHIP', 'short burst, costs stamina']],
    nKural: ['Galloping flat out tires the horses. Spread their stamina over every lap.', 'Slow down before the turn and pass close round the post.', 'Keep your wheels off the wall, the posts and your rivals.'],
  },
};
export const dilSec = (...k) => METIN[k.find(d => METIN[d])] || METIN[(navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en'];
export const ROMA = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'], RENK = ['#b3271d', '#2c5cae', '#2f8040', '#f1ead8'];
export const sureYaz = t => { const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 9.95 ? '0' : '') + s.toFixed(1); };
