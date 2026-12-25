// What the game is played on, decided once, before anything is downloaded. ?tel=1 or ?tel=0 in the address overrules it (tests).
import { store } from './util.js';
const q = new URLSearchParams(location.search).get('tel'),
  root = document.documentElement;
// phones and tablets: a lighter picture, smaller textures, two thumbs instead of keys
export const PHONE = q ? q === '1' : matchMedia('(hover:none) and (pointer:coarse)').matches;

// What a picture may cost. On a small screen the difference would not be seen, only felt: in the hand, and in the battery.
// dpr, px: finest picture (dots per point of the screen, and all in all); aniso: sharpness of slanted surfaces; fog: steps through the blowing snow; grid: how coarse the ground's mesh is;
// shadow: size of the skater's shadow picture; stone, crust: size of the drawn surfaces
export const COST = PHONE
  ? { dpr: 2.2, px: 2.4e6, aniso: 4, fog: 5, grid: 1.6, shadow: 512, stone: 1024, crust: 2048 }
  : { dpr: 99, px: 3840 * 2400, aniso: 16, fog: 12, grid: 1, shadow: 1024, stone: 2048, crust: 2048 };

// the buttons for the thumbs come and go with the way it is really being played: a keyboard on a tablet, a finger on a laptop's screen
export const touching = (on) => root.classList.toggle('touch', on);
export const thumbed = () => root.classList.contains('touch');
touching(PHONE);
if (PHONE) document.querySelector('meta[name=theme-color]')?.setAttribute('content', '#16222e'); // a dark bar above the picture instead of a glaring one

// steering under the left thumb, or under the right one
export const flipped = () => root.classList.contains('flip');
export function flip(on = !flipped()) {
  root.classList.toggle('flip', on);
  store.set('ters', on ? 1 : 0);
}
root.classList.toggle('flip', store.get('ters') === '1');

export const upright = matchMedia('(orientation:portrait)');
export const covered = () => upright.matches && thumbed(); // held upright, a phone only shows "turn me"

// ?olc in the address: how smoothly it ran is written on the result card (for a try on somebody's own phone); it stays on until the tab is closed
export const METER = (() => {
  try {
    if (new URLSearchParams(location.search).has('olc')) sessionStorage.setItem('karliyol.olc', '1');
    return sessionStorage.getItem('karliyol.olc') === '1';
  } catch {
    return false;
  }
})();

// ---- the whole screen. An iPhone's browser does not give it to a page; there the game has to be opened from the home screen.
export const standalone = matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches || navigator.standalone === true;
export const fullscreen = {
  can: !!(root.requestFullscreen || root.webkitRequestFullscreen),
  get on() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  },
  async set(yes) {
    try {
      if (yes && !this.on) {
        await (root.requestFullscreen ? root.requestFullscreen({ navigationUI: 'hide' }) : root.webkitRequestFullscreen());
        await screen.orientation?.lock?.('landscape');
      } else if (!yes && this.on) await (document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen());
    } catch {
      /* not allowed here: the game goes on as it was */
    }
  },
};
