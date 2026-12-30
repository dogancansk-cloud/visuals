// Ekran birimi. iPhone Safari'de vh, adres çubuğu gizliymiş gibi hesaplanır ve yazılar taşar; onun yerine görünen yükseklikten gelen --vh kullanılır.
const olc = () => { const e = document.documentElement.style; e.setProperty('--vh', innerHeight / 100 + 'px'); e.setProperty('--vw', innerWidth / 100 + 'px'); };
olc(); addEventListener('resize', olc); addEventListener('orientationchange', () => setTimeout(olc, 300)); if (window.visualViewport) visualViewport.addEventListener('resize', olc);
/** CSS metnindeki vh ve vw birimlerini görünen alana çevirir. */
export const boylu = css => css.replace(/(-?\d*\.?\d+)(vh|vw)\b/g, 'calc($1*var(--$2))');
