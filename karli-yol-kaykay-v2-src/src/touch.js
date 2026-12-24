// Two thumbs. One steers: it may land anywhere on its half of the screen, and how far it slides from there is how hard he turns.
// The other holds the round button (push, and once he is fast, tuck); sliding over to the small one brakes.
import { clamp } from './util.js';
const $ = (id) => document.getElementById(id);

export function makeTouch(K) {
  const pad = $('pad'),
    knob = $('knob'),
    hold = $('hold'),
    up = $('bu'),
    brake = $('bd');
  let steer = null, // the finger that steers, and where its middle is
    x0 = 0,
    uses = 0, // how often he has steered: the hint goes once he has got it
    press = null; // the finger on the buttons
  const reach = () => clamp(innerWidth * 0.075, 46, 74); // pixels from straight ahead to the full turn

  function turn(x) {
    const w = reach();
    let dx = x - x0;
    if (Math.abs(dx) > w * 1.35) {
      // slid too far: the middle comes along, so that turning back answers at once
      x0 = x - Math.sign(dx) * w * 1.35;
      dx = x - x0;
    }
    const r = clamp(dx / w, -1, 1),
      a = Math.max(0, Math.abs(r) - 0.06) / 0.94,
      t = a ** 1.25; // fine in the middle
    K.r = r > 0 ? t : 0;
    K.l = r < 0 ? t : 0;
    knob.style.setProperty('--x', (r * w * 0.8).toFixed(1) + 'px');
  }
  function centre() {
    steer = null;
    K.l = K.r = 0;
    knob.classList.remove('on');
  }
  pad.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    steer = e.pointerId; // the newest finger steers: one whose leaving went unnoticed must not hold the board for ever
    x0 = e.clientX;
    const r = pad.getBoundingClientRect();
    knob.style.left = e.clientX - r.left + 'px';
    knob.style.top = e.clientY - r.top + 'px';
    knob.classList.add('on');
    grab(pad, e);
    turn(e.clientX);
    if (++uses > 6) pad.classList.add('known');
  });
  pad.addEventListener('pointermove', (e) => e.pointerId === steer && turn(e.clientX));

  const over = (el, e) => {
    const r = el.getBoundingClientRect();
    return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / (r.width / 2);
  };
  function paint(b) {
    K.u = b === up ? 1 : 0;
    K.d = b === brake ? 1 : 0;
    up.classList.toggle('on', b === up);
    brake.classList.toggle('on', b === brake);
  }
  // anywhere on this half counts for the big button, only near the small one it brakes
  const choose = (e) => paint(over(brake, e) < 1.9 && over(brake, e) < over(up, e) ? brake : up);
  hold.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    press = e.pointerId;
    grab(hold, e);
    choose(e);
  });
  hold.addEventListener('pointermove', (e) => e.pointerId === press && choose(e));

  function grab(el, e) {
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      /* the finger is gone already */
    }
  }
  for (const [el, mine, off] of [
    [pad, () => steer, centre],
    [
      hold,
      () => press,
      () => {
        press = null;
        paint(null);
      },
    ],
  ]) {
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(ev, (e) => e.pointerId === mine() && off());
    // keeps the browser's own gestures away: the swipe from the screen's edge that leaves the page, the magnifier, double-tap zoom
    el.addEventListener('touchstart', (e) => e.cancelable && e.preventDefault(), { passive: false });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  return {
    // every finger counts as lifted (pause, a call, the page in the background)
    release() {
      centre();
      press = null;
      paint(null);
    },
  };
}
