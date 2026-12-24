// Turkish / English texts. ?lang=en|tr in the address wins, then the last choice, then the browser's language.
const TX = {
  load: ['Yol hazırlanıyor… %{}', 'Getting the road ready… {}%'],
  fail: [
    'Oyun açılamadı. Bu sayfayı bilgisayarda güncel Chrome, Edge ya da Safari ile aç.',
    'The game could not open. Try a current Chrome, Edge or Safari on a computer.',
  ],
  fail_net: [
    'Oyunun dosyaları indirilemedi. Bağlantını kontrol edip sayfayı yenile.',
    'The game’s files could not be downloaded. Check your connection and reload the page.',
  ],
  fail_lost: ['Ekran kartı görüntüyü bıraktı. Sürmeye devam etmek için sayfayı yenile.', 'The graphics card dropped the picture. Reload the page to ride on.'],
  reload: ['Sayfayı yenile', 'Reload the page'],
  back: ['← Projeler', '← Projects'],
  title: ['Karlı Yol 2', 'Snow Road 2'],
  pick: ['Haritanı seç', 'Choose your map'],
  maps: ['Harita seç', 'Choose map'],
  bestm: ['En iyi süren {} sn', 'Your best {} s'],
  nobest: ['Henüz süre yok', 'No time yet'],
  no_name: ['Norveç · Hemsedal', 'Norway · Hemsedal'],
  no_info: ['Rv52 · 1,0 km · kapalı hava, sonunda tipi', 'Rv52 · 1.0 km · overcast, a blizzard at the end'],
  iz_name: ['İzlanda · Vatnaleið', 'Iceland · Vatnaleið'],
  iz_info: ['56 numaralı yol · 1,9 km · alçak güneş, yerden esen kar', 'Road 56 · 1.9 km · low sun, drifting snow'],
  no_lead: [
    '{} saniye içinde bitişe ulaş. Gri asfalt tutar ve hızlandırır, beyaz kar kaydırır.',
    'Reach the finish within {} seconds. Grey asphalt grips and is fast, white snow slides.',
  ],
  iz_lead: [
    '{} saniye içinde bitişe ulaş. Islak asfalt tutar, kar kaydırır; soldan esen rüzgâr seni sağa iter.',
    'Reach the finish within {} seconds. Wet asphalt grips, snow slides; the wind from the left pushes you to the right.',
  ],
  play: ['Başla', 'Start'],
  lang: ['English', 'Türkçe'],
  phone: ['Bu oyun klavyeyle oynanıyor. Bilgisayarda aç.', 'This game is played with a keyboard. Open it on a computer.'],
  any: ['Klavyem var, aç', 'I have a keyboard, open it'],
  k1: ['Yön ver', 'Steer'],
  k2: ['Yavaşken it, hızlıyken çömel', 'Push when slow, tuck when fast'],
  k3: ['Kayarak fren', 'Slide to brake'],
  k4: ['Baştan, duraklat, ses', 'Restart, pause, sound'],
  no_credit: [
    'Yol, dağlar ve renkler Rv52 Hemsedal videolarından. Arazi: Kartverket (CC BY 4.0). Yol çizgisi: © OpenStreetMap katkıcıları. İnsan modeli: Microsoft Rocketbox (MIT).',
    'Road, mountains and colours come from videos of Rv52, Hemsedal. Terrain: Kartverket (CC BY 4.0). Road line: © OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT).',
  ],
  iz_credit: [
    'Yol, gökyüzü ve ışık Snæfellsnes’teki 56 numaralı yolun videosundan. Arazi: ArcticDEM (Polar Geospatial Center), Mapzen arazi karoları. Yol ve elektrik hattı: © OpenStreetMap katkıcıları. İnsan modeli: Microsoft Rocketbox (MIT).',
    'Road, sky and light come from a video of road 56 on Snæfellsnes. Terrain: ArcticDEM (Polar Geospatial Center), Mapzen terrain tiles. Road and power line: © OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT).',
  ],
  lic: ['Lisanslar', 'Licences'],
  tleft: ['saniye kaldı', 'seconds left'],
  kmh: ['km/sa', 'km/h'],
  no0: ['Açık vadi', 'Open valley'],
  no1: ['Plato', 'Plateau'],
  no2: ['Tipi', 'Blizzard'],
  iz0: ['Vatnaleið', 'Vatnaleið'],
  gust: ['yan rüzgâr', 'side wind'],
  grip: ['Asfalt tutuyor', 'Asphalt grips'],
  ice: ['Kar kaydırıyor', 'Snow slides'],
  deep: ['Derin kar', 'Deep snow'],
  go: ['BAŞLA', 'GO'],
  start: ['BAŞLANGIÇ', 'START'],
  finish: ['BİTİŞ', 'FINISH'],
  paused: ['Duraklatıldı', 'Paused'],
  resume: ['Devam et', 'Resume'],
  son: ['Ses açık', 'Sound on'],
  soff: ['Ses kapalı', 'Sound off'],
  rec: ['Yeni en iyi süre', 'New best time'],
  done: ['Bitişe ulaştın', 'You reached the finish'],
  late: ['Süre doldu', 'Time is up'],
  sec: ['{} sn', '{} s'],
  left: ['{} m kaldı', '{} m to go'],
  pc: ['%{}', '{}%'],
  best: ['En iyi süren {} sn', 'Your best {} s'],
  e1: ['Ortalama hız', 'Average speed'],
  e2: ['Düşüş', 'Falls'],
  e3: ['Karda geçen süre', 'Time on snow'],
  e4: ['En iyi süre', 'Best time'],
  again: ['Tekrar sür', 'Ride again'],
};
let L = new URLSearchParams(location.search).get('lang');
try {
  L ||= localStorage.getItem('karliyol.dil');
} catch {}
if (L !== 'tr' && L !== 'en') L = (navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en';
export const LANG = () => L;
export const T = (k, v) => (TX[k] || [k, k])[L === 'tr' ? 0 : 1].replace('{}', v);
export const num = (x) => {
  const s = x.toFixed(1);
  return L === 'tr' ? s.replace('.', ',') : s;
};
export function setLang(l) {
  L = l;
  try {
    localStorage.setItem('karliyol.dil', l);
  } catch {}
}
