// Everything that is not the 3D picture: screens, numbers, buttons
import { LANG, T, num, setLang } from './dil.js';
import { M, MAPS, CHOICE, IS_H3, IS_FV } from './maps.js';
import { store } from './util.js';
import { bestKey } from './game.js';
import { flip, flipped, fullscreen, standalone, thumbed } from './device.js';
const $ = (id) => document.getElementById(id),
  SCREENS = ['load', 'menu', 'pause', 'end', 'maps', 'board', 'room'];

// Enter starts it at once; where thumbs do the work a ringed button would only look odd
const ready = (id) => thumbed() || $(id).focus({ preventScroll: true });

export function makeUI() {
  const handlers = {},
    wide = [0, 0, 0]; // how wide the names above the others' heads are
  let shown = '',
    windy = false,
    bendSide = 1,
    windAng = null,
    loud = 'on', // on, low, off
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
      $('hud').hidden = ['load', 'menu', 'maps', 'board', 'room'].includes(name);
      $('bl').hidden = name === 'end' || name === 'pause';
      if (name === 'menu') ready('go');
    },
    // no map chosen yet: two cards, each with the best time ridden on it
    choose() {
      for (const id of Object.keys(MAPS)) {
        const t = parseFloat(store.get(bestKey(MAPS[id].key || id))) || (id === 'no' && parseFloat(store.get('best'))) || null;
        const e = $('b-' + id); // a closed map has no card
        if (e) e.dataset.best = t ? num(t) : '';
      }
      paint();
      ui.show('maps');
    },
    best(t) {
      best = t;
      $('best').textContent = t ? T('best', num(t)) : '';
    },
    sound(level) {
      loud = level;
      $('snd').textContent = T('s_' + level);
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
      const t = Math.max(0, h.time), // seconds since the start
        k = h.deep > 0.1 ? 'deep' : h.snow > 0.5 ? 'ice' : 'grip',
        put = (id, v) => {
          const e = $(id);
          if (e.textContent !== v) e.textContent = v;
        };
      put('time', num(t));
      put('spd', String(Math.round(h.v)));
      put('grip', T(k === 'deep' && (IS_H3 || IS_FV) ? 'h3deep' : k === 'ice' && IS_FV ? 'fvice' : k));
      put('bu', T(h.push ? 'b_push' : 'b_tuck'));
      $('grip').className = k;
      put('where', T(h.scene));
      // the wind warning under the clock: it comes on a moment before a strong gust, shows where the wind blows (up is ahead), and stays while it blows
      const g = Math.max(h.gust, h.gustSoon),
        w = $('wind');
      windy = windy ? g > 0.3 : g > 0.5;
      if (w.hidden === windy) w.hidden = !windy;
      if (windy) {
        const c = h.gust > 0.42 ? 'now' : 'soon';
        if (w.className !== c) w.className = c;
        put('windt', T(g > 0.8 ? 'gust2' : 'gust'));
        if (windAng !== h.windAng) w.style.setProperty('--wa', (windAng = h.windAng) + 'deg');
      }
      // the real road: a sharp bend he is too fast for is announced with its side and the speed it can be taken at; it turns red while the board runs wide
      const bd = $('bend'),
        wide = h.over > 0.04,
        on = !!h.bend || wide;
      if (bd.hidden === on) bd.hidden = !on;
      if (on) {
        if (h.bend) bendSide = h.bend;
        const c = (wide ? 'now' : 'soon') + (bendSide < 0 ? ' l' : '');
        if (bd.className !== c) bd.className = c;
        put('bendt', wide ? T('wide') : T('bend') + ' · ' + Math.max(20, Math.round(h.bendV / 5) * 5) + ' ' + T('kmh'));
      }
      $('fill').style.width = Math.min(100, Math.max(0, h.s * 100)).toFixed(1) + '%';
      // the others: their places on the line, and how far away they are in time
      for (let i = 0; i < 3; i++) {
        const e = $('gm' + i),
          q = h.others[i];
        e.hidden = !q;
        if (q) e.style.left = Math.min(100, Math.max(0, q.s * 100)).toFixed(1) + '%';
      }
      $('gap').hidden = !h.gap;
      if (h.gap) {
        const g = Math.round(h.gap.by * 10) / 10;
        put('gap', `${h.gap.rank ? h.gap.rank.join('/') + '  ' : ''}${h.gap.name} ${g > 0 ? '+' : g < 0 ? '−' : ''}${num(Math.abs(g))}`);
        $('gap').className = g > 0 ? 'late' : '';
      }
      ['j1', 'j2'].forEach((id, i) => {
        $(id).hidden = h.joins[i] === undefined;
        if (h.joins[i] !== undefined) $(id).style.left = h.joins[i] * 100 + '%';
      });
    },
    // the others' names above their heads, the nearest first: { i, on: how visible, x, y: where on the screen (0..1) }. No name is written over another, the farther one moves up
    tags(list) {
      const put = [];
      for (const q of list) {
        const e = $('tag' + q.i);
        e.style.opacity = q.on.toFixed(2);
        if (!(q.on > 0)) continue;
        const x = q.x * innerWidth,
          w = (wide[q.i] ||= e.firstChild.offsetWidth) / 2 + 3;
        let y = q.y * innerHeight;
        for (const o of put) if (Math.abs(o.x - x) < o.w + w && Math.abs(o.y - y) < 19) y = o.y - 19;
        put.push({ x, y, w });
        e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      }
    },
    // who rides along: [{ name, css }]
    along(who) {
      for (let i = 0; i < 3; i++) {
        const e = $('tag' + i);
        e.firstChild.textContent = who[i]?.name || '';
        wide[i] = 0;
        e.style.opacity = 0;
        for (const q of [e, $('gm' + i)]) q.style.setProperty('--c', who[i]?.css || '#8fcaff');
      }
    },
    // a message with a link: the phone's own sheet, on a computer the clipboard
    async share(text, url) {
      try {
        if (navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ title: T('title'), text, url });
        else {
          await navigator.clipboard.writeText(`${text} ${url}`);
          ui.toast(T('shared'));
        }
      } catch {
        /* he thought better of it */
      }
    },
    meter(text) {
      $('olc').textContent = text;
    },
    // instead: another screen than the card (a race in a room)
    end(r, instead) {
      $('etitle').textContent = T(r.ok ? (r.rec ? 'rec' : 'done') : 'late');
      $('ebig').textContent = r.ok ? T('sec', num(r.t, 2)) : T('left', Math.round(r.left));
      $('e1').textContent = Math.round(r.avg) + ' ' + T('kmh');
      $('e2').textContent = String(r.falls);
      $('e3').textContent = Math.round(r.top) + ' ' + T('kmh');
      $('e4').textContent = r.best ? T('sec', num(r.best, 2)) : '–';
      endTimer = setTimeout(
        () => {
          if (instead) return instead();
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
    for (const e of document.querySelectorAll('[data-t]')) e.textContent = T(e.dataset.t.replace('@', M.id + '_'));
    for (const e of document.querySelectorAll('[data-best]')) e.textContent = e.dataset.best ? T('bestm', e.dataset.best) : T('nobest');
    $('bp').ariaLabel = T('pause');
    $('bu').textContent = T('b_push');
    $('how1').textContent = T(flipped() ? 'how1r' : 'how1');
    for (const id of ['side', 'side2']) $(id).textContent = T('side' + +flipped());
    for (const id of ['full', 'full2']) {
      $(id).textContent = T(fullscreen.on ? 'full1' : 'full');
      $(id).hidden = standalone;
    }
    ui.sound(loud);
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
  $('time').textContent = num(0);
  return ui;
}
