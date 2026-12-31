// Riding together: a room with a code of four letters, one start for all of them, and the places in the end.
// A room below oda/<code>:  b: { h map, s who may start, y number of the last race, t its start on the server's clock, z }
//                           k/<player>: { n name, r seat (colour and place at the start), z since when, h the race he rides in, b his result "race:milliseconds:falls" (-1: not finished) }
//                           p/<player>: where he is (stream.js)
import { T, num } from './dil.js';
import { M, MAPS, KEY } from './maps.js';
import { store } from './util.js';
import { LIMIT, FALL } from './game.js';
import { online } from './net.js';
import { openWire } from './wire.js';
import { wrong } from './names.js';
import { makeStream, write } from './stream.js';
import { D0 } from './rival.js';

const $ = (id) => document.getElementById(id),
  LETTERS = 'ABCDEFGHJKLMNPRSTUVYZ', // none that is easily taken for another
  LEAD = 4600, // milliseconds from "start" to the first metre: the word has to get round
  EACH = 0.1, // seconds between two notes about where he is
  // jackets, by seat: as the shader wants them (red is the cloth's own colour) and as the page does
  JACKETS = [
    [[0, 0, 0, 0], '#e0404a'],
    [[0.12, 0.42, 1.9, 1], '#5b8cff'],
    [[1.7, 0.85, 0.05, 1], '#f5b02e'],
    [[0.25, 1.3, 0.35, 1], '#3ecb74'],
  ],
  SEATS = JACKETS.length;

// ui: the screens; askName(then): asks for a name first if he has none; race({ d, tint, others }): off they go; back(): home to the menu
export function makeLive({ ui, askName, race, back }) {
  let wire = null,
    code = '',
    base = null, // the room itself
    men = {}, // who is in it
    offs = [], // what we listen to
    seen = 0, // the last race we know of
    riding = 0, // the race he rides in himself (0: none)
    t0 = 0, // its start
    streams = new Map(),
    sent = -1,
    fall = [-1, 0],
    over = 0, // when he himself was through
    working = 0, // coming in just now (0: no); whoever closes the card meanwhile does not come in
    tries = 0,
    left = new Map(), // who has gone home since the last race, with his time
    trouble = '';

  const list = () =>
      Object.entries(men)
        .map(([id, m]) => ({ id, ...m, me: id === wire?.uid }))
        .sort((a, b) => a.z - b.z || (a.id < b.id ? -1 : 1)),
    name = () => store.get('ad') || '',
    seat = (m) => Math.min(SEATS - 1, Math.max(0, m.r | 0)),
    result = (m, y) => {
      const [n, ms, falls] = String(m.b || '')
        .split(':')
        .map(Number);
      return n === y ? { ms, falls } : null;
    },
    shown = (m) => (wrong(m.n) === 'n_bad' ? '•••' : m.n),
    mine = () => !!base && base.s === wire?.uid,
    // is the last race still going on?
    running = () => !!base?.y && !!base.t && wire.now() < base.t + (LIMIT + 6) * 1000 && list().some((m) => m.h === base.y && !result(m, base.y)),
    time = () => (wire.now() - t0) / 1000;

  // ---------------------------------------------------------------- coming and going
  const soon = (p) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('no answer')), 12000))]);
  async function enter(want) {
    if (working || code) return;
    const my = (working = ++tries),
      still = () => {
        if (my !== working) throw 'gone';
      };
    trouble = '';
    paint();
    let c = '';
    try {
      wire ??= await soon(openWire());
      still();
      const id = wire.uid,
        me = { n: name(), z: wire.stamp };
      if (want) {
        const r = await soon(wire.get(want)),
          there = Object.entries(r?.k || {}).filter(([k]) => k !== id);
        still();
        if (!there.length || !r.b) throw 'l_none';
        if (r.b.h !== KEY) {
          if (!MAPS[r.b.h]) throw 'l_none';
          wire.close();
          location.search = `?h=${r.b.h}&oda=${want}${/[?&]net=local\b/.test(location.search) ? '&net=local' : ''}`; // the room rides on another map
          return;
        }
        if (there.length >= SEATS) throw 'l_full';
        me.r = free(there.map(([, m]) => m.r));
        seen = r.b.y;
        c = want;
        await soon(arrive(c));
        await soon(wire.set(`${c}/k/${id}`, me));
      } else {
        for (let i = 0; i < 9 && !c; i++) {
          const q = Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');
          if (!(await soon(wire.get(q + '/k')))) c = q;
        }
        still();
        if (!c) throw 'l_off';
        seen = 0;
        await soon(arrive(c));
        await soon(wire.update(c, { b: { h: KEY, s: id, y: 0, t: 0, z: wire.stamp }, ['k/' + id]: { ...me, r: 0 } }));
      }
      still();
      code = c;
      left.clear();
      listen();
    } catch (e) {
      if (my !== working) return working || code || drop(); // he closed the card: what there was is cleared away with the wire
      trouble = typeof e === 'string' ? e : 'l_off';
      if (typeof e !== 'string') console.warn(e);
      drop();
    }
    working = 0;
    paint();
  }
  const free = (taken) => [0, 1, 2, 3].find((r) => !taken.includes(r)) ?? SEATS - 1;
  // should this browser vanish, the server clears up after it
  const arrive = (c) => Promise.all([wire.whenGone(`${c}/k/${wire.uid}`), wire.whenGone(`${c}/p/${wire.uid}`)]);
  function drop() {
    for (const f of offs) f();
    offs = [];
    wire?.close();
    wire = null;
    base = null;
    men = {};
    streams.clear();
    riding = 0;
  }
  async function leave() {
    const w = wire,
      c = code,
      id = wire?.uid,
      last = mine() && list().length < 2; // the last one turns off the light
    code = '';
    working = 0;
    if (w && c)
      try {
        for (const f of offs) f();
        offs = [];
        await Promise.race([
          Promise.all([w.update(c, { ['k/' + id]: null, ['p/' + id]: null, ...(last && { b: null }) }), w.stay(`${c}/k/${id}`), w.stay(`${c}/p/${id}`)]),
          new Promise((r) => setTimeout(r, 1500)),
        ]);
      } catch {
        /* the server will notice */
      }
    if (wire === w) drop();
    paint();
  }

  function listen() {
    const id = wire.uid,
      lost = () => {
        trouble = 'l_off';
        code = '';
        drop();
        paint();
      };
    let was = true;
    offs = [
      wire.on(
        `${code}/k`,
        (v) => {
          for (const [k, m] of Object.entries(men)) if (!v?.[k] && base?.y && result(m, base.y)) left.set(k, m);
          men = v || {};
          const all = list();
          if (!men[id]) return paint(); // the line was cut and is being mended (below)
          // two on one seat: the later one moves
          const m = men[id];
          if (all.some((q) => !q.me && q.r === m.r && (q.z < m.z || (q.z === m.z && q.id < id))))
            wire.update(`${code}/k/${id}`, { r: free(all.filter((q) => !q.me).map((q) => q.r)) });
          // whoever may start is gone: the one who has been here longest takes over
          if (base && !men[base.s] && all[0]?.me) wire.update(`${code}/b`, { s: id, z: wire.stamp });
          ready();
          paint();
        },
        lost,
      ),
      wire.on(
        `${code}/b`,
        (v) => {
          base = v;
          ready();
          paint();
        },
        lost,
      ),
      wire.each(`${code}/p`, (who, text) => who !== id && streams.get(who)?.push(text), lost),
      wire.connected(async (yes) => {
        if (yes && !was && code) {
          // back again: the server had cleared our place away
          const m = men[id] || { n: name(), r: free(list().map((q) => q.r)) };
          await arrive(code);
          await wire.set(`${code}/k/${id}`, { ...m, n: name(), z: wire.stamp });
        }
        was = yes;
      }),
    ];
  }

  // ---------------------------------------------------------------- the race
  // a start we have not seen yet, and we know who is there. Whoever came in after the start waits for the next one: the others do not have him on their road
  const early = (m) => m.z <= base.z;
  function ready() {
    const me = men[wire?.uid];
    if (!base || !me || base.y <= seen) return;
    seen = base.y;
    if (early(me) && base.t > wire.now() - LIMIT * 1000) go();
  }
  async function start() {
    if (!mine() || running()) return;
    await wire.update(`${code}/b`, { y: base.y + 1, t: Math.round(wire.now()) + LEAD, z: wire.stamp });
  }
  function go() {
    const all = list()
      .filter(early)
      .sort((a, b) => a.r - b.r);
    left.clear();
    riding = base.y;
    t0 = base.t;
    sent = -1;
    over = 0;
    fall = [-1, 0];
    streams = new Map();
    const place = (i) => D0 + (i - (all.length - 1) / 2) * 1.5; // side by side
    const others = all.flatMap((m, i) => {
      if (m.me) return [];
      const s = makeStream(place(i));
      streams.set(m.id, s);
      return [{ name: shown(m), tint: JACKETS[seat(m)][0], css: JACKETS[seat(m)][1], player: s }];
    });
    const i = Math.max(
      0,
      all.findIndex((m) => m.me),
    );
    wire.update(`${code}/k/${wire.uid}`, { h: riding, b: null });
    race({ d: place(i), tint: JACKETS[seat(all[i] || { r: 0 })][0], css: JACKETS[seat(all[i] || { r: 0 })][1], others: others.slice(0, SEATS - 1) });
  }
  // every frame of the race; f: the fall going on, or null
  function step(G, f) {
    if (!riding || !wire) return;
    const t = time();
    if (f && fall[0] < 0) fall = [f.no, t - G.fall * FALL];
    if (!f) fall = [-1, 0];
    if (t < sent + EACH || (over && t > over + 3)) return;
    sent = t;
    wire.set(`${code}/p/${wire.uid}`, write(t, G, ...fall));
  }
  function finish(r) {
    if (!riding || !wire) return;
    over = time();
    wire.update(`${code}/k/${wire.uid}`, { b: `${riding}:${r.ok ? Math.round(r.t * 1000) : -1}:${Math.min(99, r.falls)}` });
  }

  // ---------------------------------------------------------------- the screen
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  // the finished ones by their time, then those on the road, then those who did not make it
  const those = () => [...left].filter(([id, m]) => !men[id] && result(m, base?.y)).map(([id, m]) => ({ id, ...m, left: true }));
  function order() {
    const y = base?.y || 0;
    return [...list(), ...those()].map((m) => ({ ...m, res: y ? result(m, y) : null, on: y > 0 && m.h === y })).sort((a, b) => key(a) - key(b) || a.z - b.z);
  }
  const key = (m) => (m.res ? (m.res.ms > 0 ? m.res.ms : 2e9) : m.on ? 1e9 : 3e9);
  let shownKey = '';
  function paint() {
    const inside = !!code,
      run = inside && running(),
      me = inside && order().find((m) => m.me);
    $('lout').hidden = inside;
    $('lin').hidden = !inside;
    $('lerr').textContent = working ? T('b_wait') : trouble ? T(trouble) : '';
    $('lmake').disabled = !!working;
    $('lclose').textContent = T(inside ? 'l_leave' : 'close');
    $('lback').hidden = !(inside && riding && !over && run);
    if (!inside) return;
    $('lkod').textContent = code;
    const rows = order().map((m, i) => {
      const li = el('li', m.me ? 'me' : ''),
        dot = el('i');
      dot.style.background = JACKETS[seat(m)][1];
      li.append(
        el('b', '', m.res?.ms > 0 ? String(i + 1) : ''),
        dot,
        el('span', 'nm', m.me ? T('b_you', m.n) : shown(m)),
        el('span', 'x', m.left ? T('l_left') : m.id === base?.s ? T('l_host') : ''),
        el('span', 'tm', m.res ? (m.res.ms > 0 ? num(m.res.ms / 1000, 2) : T('l_late')) : m.on ? T('l_riding') : T('l_ready')),
      );
      return li;
    });
    const k = rows.map((r) => r.outerHTML).join('');
    if (k !== shownKey) $('lmen').replaceChildren(...rows);
    shownKey = k;
    const alone = list().length < 2,
      host = list().find((m) => m.id === base?.s);
    $('lgo').hidden = !mine() || run;
    $('lgo').disabled = alone;
    $('lgo').textContent = T(base?.y ? 'l_again' : 'l_go');
    $('lnote').textContent = run ? (me?.on && !me.res ? '' : T('l_wait')) : alone ? T('l_alone') : mine() ? '' : T('l_host2', host ? shown(host) : '…');
  }
  setInterval(() => code && document.documentElement.dataset.scr === 'room' && paint(), 1000);

  const self = {
    open() {
      trouble = '';
      ui.show('room');
      paint();
    },
    // the close button and Escape: out of the room, or home
    async close() {
      if (code || working) await leave();
      ui.show('menu');
      back();
    },
    get busy() {
      return document.documentElement.dataset.scr === 'room';
    },
    // he rides in a race now
    get racing() {
      return riding > 0 && !!code;
    },
    get inRoom() {
      return !!code;
    },
    time,
    step,
    finish,
    paint,
    // his place among those on the road: [place, how many]
    rank(G) {
      const all = [...list().filter((m) => m.h === riding || m.me), ...those()],
        t = time();
      let n = 1;
      for (const m of all) {
        if (m.me) continue;
        const r = result(m, riding);
        if (r ? r.ms > 0 && r.ms < t * 1000 : (streams.get(m.id)?.heard ?? -1) >= 0 && streams.get(m.id).when(G.s) < t) n++;
      }
      return [n, all.length];
    },
    // the card after the race
    show() {
      ui.show('room');
      paint();
    },
    renamed() {
      if (code) wire.update(`${code}/k/${wire.uid}`, { n: name() });
    },
    // a link into a room
    async start() {
      const q = new URLSearchParams(location.search).get('oda');
      if (!online || !/^[A-Za-z]{4}$/.test(q || '')) return;
      self.open();
      askName(() => enter(q.toUpperCase()));
    },
  };
  $('live1').hidden = !online;
  $('live1').addEventListener('click', self.open);
  $('lclose').addEventListener('click', self.close);
  $('lback').addEventListener('click', () => ui.show('hud'));
  $('lmake').addEventListener('click', () => askName(() => enter()));
  $('lgo').addEventListener('click', (e) => {
    e.currentTarget.blur();
    start();
  });
  $('lform').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = $('lcode').value.trim().toUpperCase();
    $('lcode').blur();
    if (/^[A-Z]{4}$/.test(q)) askName(() => enter(q));
    else {
      trouble = 'l_bad';
      paint();
    }
  });
  $('lshare').addEventListener('click', (e) => {
    e.currentTarget.blur();
    ui.share(T('l_text', T(M.id + '_name'), code), `${location.origin}${location.pathname}?h=${M.id}&oda=${code}`);
  });
  addEventListener('pagehide', () => code && wire?.close());
  addEventListener('pageshow', (e) => e.persisted && code && wire?.open()); // the page was only put aside
  return self;
}
