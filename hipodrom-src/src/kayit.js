// Oyuncunun seçimleri ve en iyi süreleri. Yalnız bu tarayıcıda durur (localStorage); okunamazsa oyun varsayılanlarla açılır.
const AD = 'hipodrom', K = { takim: 0, dortlu: 0, tur: 7, dil: '', sessiz: false, en: {}, enTur: 0, zafer: 0 };
try { const o = JSON.parse(localStorage.getItem(AD) || '{}'); for (const a in K) if (typeof o[a] === typeof K[a] && o[a] !== null) K[a] = o[a]; } catch (e) {}
if (![3, 5, 7].includes(K.tur)) K.tur = 7; K.takim = (K.takim | 0) & 3; K.dortlu = Math.min(5, Math.max(0, K.dortlu | 0)); if (!['', 'tr', 'en'].includes(K.dil)) K.dil = '';
export const kayit = K;
export const kaydet = () => { try { localStorage.setItem(AD, JSON.stringify(K)); } catch (e) {} };
/** Biten yarışı işler. Oyuncu bitirdiyse o tur sayısının en iyi süresi, en iyi tek tur ve zafer sayısı güncellenir. → yeni en iyi süre mi */
export function isle(y) {
  const b = y.B[0], n = y.turlar; if (y.oto || b.durum !== 'bitti' || !b.yer) return false;
  const eski = K.en[n], yeni = !eski || b.sure < eski.t; if (yeni) K.en[n] = { t: +b.sure.toFixed(2), y: b.yer };
  if (b.enTur && (!K.enTur || b.enTur < K.enTur)) K.enTur = +b.enTur.toFixed(2);
  if (b.yer === 1) K.zafer++; kaydet(); return yeni && !!eski;
}
