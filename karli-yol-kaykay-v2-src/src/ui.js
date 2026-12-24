// Everything that is not the 3D picture: screens, numbers, buttons
import { LANG, T, num, setLang } from './dil.js';
import { M, MAPS, CHOICE } from './maps.js';
import { store } from './util.js';
import { flip, flipped, fullscreen, standalone, thumbed } from './device.js';
const $ = (id) => document.getElementById(id),
  SCREENS = ['load', 'menu', 'pause', 'end', 'maps'];

// Enter starts it at once; where thumbs do the work a ringed button would only look odd
const ready = (id) => thumbed() || $(id).focus({ preventScroll: true });

export function makeUI() {
  const handlers = {};
  let shown = '',
    muted = false,
    best = null,
    endTimer = 0,
    fadeTimer = 0,
    toastTimer = 0;
  for (const [id, ev] of [
    ['go', 'start'],
    ['resume', 'resume'],
    ['again', 'again'],
    ['snd', 'mute'],
    ['maps1', 'maps'],
    ['maps2', 'maps'],
    ['bp', 'pause'],
    ['again2', 'again'],
    ['maps3', 'maps'],
  ])
    $(id).addEventListener('click', (e) => {
      handlers[ev]?.();
      e.currentTarget.blur();
    });
  $('retry').addEventListener('click', () => location.reload());
  const ui = {
    on(ev, f) {
      handlers[ev] = f;
    },
    progress(p) {
      p = Math.min(1, p); // a map with more loading steps than the count assumed must not read 102 %
      $('bar').style.width = Math.round(p * 100) + '%';
      $('pct').textContent = T('load', Math.round(p * 100));
    },
    // kind: '' the browser or the graphics card cannot draw the game, 'net' a file did not arrive, 'lost' the card dropped the picture while playing
    fail(kind = '') {
      $('pct').textContent = T(kind ? 'fail_' + kind : 'fail');
      $('retry').hidden = !kind;
    },
    show(name) {
      clearTimeout(endTimer);
      clearTimeout(fadeTimer);
      const load = $('load'),
        fade = name === 'menu' && !load.hidden;
      for (const s of SCREENS) $(s).hidden = s !== name;
      document.documentElement.dataset.scr = name;
      load.classList.toggle('out', fade);
      if (fade) {
        load.hidden = false;
        fadeTimer = setTimeout(() => (load.hidden = true), 700);
      }
      $('hud').hidden = name === 'load' || name === 'menu' || name === 'maps';
      $('bl').hidden = name === 'end' || name === 'pause';
      if (name === 'menu') ready('go');
    },
    // no map chosen yet: two cards, each with the best time ridden on it
    choose() {
      for (const id of Object.keys(MAPS)) {
        const t = parseFloat(store.get('best.' + id)) || (id === 'no' && parseFloat(store.get('best'))) || null;
        $('b-' + id).dataset.best = t ? num(t) : '';
      }
      paint();
      ui.show('maps');
    },
    best(t) {
      best = t;
      $('best').textContent = t ? T('best', num(t)) : '';
    },
    mute(on) {
      muted = !on;
      $('snd').textContent = T(on ? 'son' : 'soff');
      $('snd').setAttribute('aria-pressed', String(!on));
    },
    toast(text) {
      const e = $('toast');
      e.textContent = text;
      e.classList.add('on');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => e.classList.remove('on'), 1300);
    },
    count(text) {
      if (text === shown) return;
      shown = text;
      const e = $('count');
      e.textContent = text;
      e.classList.remove('pop');
      void e.offsetWidth;
      if (text) e.classList.add('pop');
    },
    hud(h) {
      const t = Math.max(0, h.time),
        k = h.deep > 0.1 ? 'deep' : h.snow > 0.5 ? 'ice' : 'grip',
        put = (id, v) => {
          const e = $(id);
          if (e.textContent !== v) e.textContent = v;
        };
      put('time', num(t));
      $('time').classList.toggle('low', t < 12);
      put('spd', String(Math.round(h.v)));
      put('grip', T(k));
      put('bu', T(h.push ? 'b_push' : 'b_tuck'));
      $('grip').className = k;
      put('where', T(h.scene) + (h.gust > 0.45 ? ' · ' + T('gust') : ''));
      $('fill').style.width = Math.min(100, Math.max(0, h.s * 100)).toFixed(1) + '%';
      ['j1', 'j2'].forEach((id, i) => {
        $(id).hidden = h.joins[i] === undefined;
        if (h.joins[i] !== undefined) $(id).style.left = h.joins[i] * 100 + '%';
      });
    },
    meter(text) {
      $('olc').textContent = text;
    },
    end(r) {
      $('etitle').textContent = T(r.ok ? (r.rec ? 'rec' : 'done') : 'late');
      $('ebig').textContent = r.ok ? T('sec', num(r.t)) : T('left', Math.round(r.left));
      $('e1').textContent = Math.round(r.avg) + ' ' + T('kmh');
      $('e2').textContent = String(r.falls);
      $('e3').textContent = T('pc', Math.round(r.snow * 100));
      $('e4').textContent = r.best ? T('sec', num(r.best)) : '–';
      endTimer = setTimeout(
        () => {
          ui.show('end');
          ready('again');
        },
        r.ok ? 1100 : 300,
      );
    },
  };
  const paint = () => {
    document.documentElement.lang = LANG();
    document.title = T('title') + (CHOICE ? ' · ' + T(M.id + '_name') : '');
    for (const e of document.querySelectorAll('[data-t]')) e.textContent = T(e.dataset.t.replace('@', M.id + '_'), M.LIMIT);
    for (const e of document.querySelectorAll('[data-best]')) e.textContent = e.dataset.best ? T('bestm', e.dataset.best) : T('nobest');
    $('bp').ariaLabel = T('pause');
    $('bu').textContent = T('b_push');
    $('how1').textContent = T(flipped() ? 'how1r' : 'how1');
    for (const id of ['side', 'side2']) $(id).textContent = T('side' + +flipped());
    for (const id of ['full', 'full2']) {
      $(id).textContent = T(fullscreen.on ? 'full1' : 'full');
      $(id).hidden = standalone;
    }
    ui.mute(!muted);
    ui.best(best);
  };
  paint();
  // ---- only where it is played with the thumbs: which one steers, and the whole screen
  for (const id of ['side', 'side2'])
    $(id).addEventListener('click', () => {
      flip();
      paint();
    });
  const card = (yes) => $('inst').classList.toggle('on', yes);
  for (const id of ['full', 'full2'])
    $(id).addEventListener('click', () => {
      if (!fullscreen.can) return card(true); // iPhone: how to put the game on the home screen
      store.set('tam', fullscreen.on ? 0 : 1);
      fullscreen.set(!fullscreen.on);
    });
  $('instok').addEventListener('click', () => card(false));
  for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(ev, paint);
  for (const id of ['lang', 'lang2'])
    $(id).addEventListener('click', (e) => {
      setLang(LANG() === 'tr' ? 'en' : 'tr');
      paint();
      handlers.lang?.();
      e.currentTarget.blur();
    });
  $('time').textContent = num(M.LIMIT);
  return ui;
}
