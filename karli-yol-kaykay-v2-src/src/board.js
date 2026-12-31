// The leaderboard and the opponent: whom he rides against, the name he goes by, where his time stands, and the link that challenges a friend.
import { T, LANG, num } from './dil.js';
import { store } from './util.js';
import { M, MAPS, KEY } from './maps.js';
import { RULES } from './game.js';
import { pack, unpack } from './ghost.js';
import { net, online } from './net.js';
import { tidy, wrong } from './names.js';
import { thumbed } from './device.js';

const $ = (id) => document.getElementById(id),
  KINDS = ['up', 'top', 'me', 'off'],
  sec = (ms) => num(ms / 1000, 2),
  asked = new URLSearchParams(location.search).get('hayalet'); // a friend's link: his ghost first

// ui: the screens; against(ride, name): this ride goes along from the next start on (null: none); begin(): start riding
export function makeBoard({ ui, against, begin }) {
  let want = online ? store.get('rakip') || 'up' : 'me', // up: next one up, top: first place, me: his own best, off: nobody, or #number: this rider
    foe = null, // who it has turned out to be: { id, n, t, me }
    turn = 0, // only the latest wish counts
    sending = false,
    after = null; // what follows once he has a name
  if (!KINDS.includes(want)) want = 'up';
  if (asked && online) want = '#' + asked;

  // his best ride on this map under the present rules: { t (ms), d (falls), k (the packed ride), s (the name it was sent under, '' not yet) }
  const mine = () => {
      try {
        const o = JSON.parse(store.get('kayit.' + KEY) || 'null');
        return o && o.v === RULES && o.t > 0 && o.k ? o : null;
      } catch {
        return null;
      }
    },
    keep = (o) => store.set('kayit.' + KEY, JSON.stringify({ v: RULES, ...o })),
    name = () => store.get('ad') || '';

  // ---------------------------------------------------------------- the opponent
  const rides = new Map(); // already fetched
  async function rideOf(e) {
    const key = e.id + e.t;
    if (!rides.has(key)) {
      const r = await unpack(e.k || (await net.ghost(e.id, e.t)) || '');
      rides.set(key, r && Math.abs(r.t * 1000 - e.t) < 2 ? r : null); // a ride that does not take the time it claims is no ride
    }
    return rides.get(key);
  }
  async function find() {
    const own = mine(),
      self = own && { id: 'me', n: T('g_you'), t: own.t, k: own.k, me: true };
    if (want === 'off') return null;
    if (want === 'me' || !online) return self;
    try {
      if (want[0] === '#') {
        const id = want.slice(1);
        if (id === net.id) return self;
        return (await net.top()).find((e) => e.id === id) || (await net.one(id)) || self;
      }
      const others = (await net.top()).filter((e) => e.id !== net.id),
        faster = own ? others.filter((e) => e.t < own.t) : others;
      return (want === 'top' ? faster[0] : faster.at(-1)) || self;
    } catch {
      return self; // no connection: his own best is here
    }
  }
  async function pick() {
    const my = ++turn;
    paintFoe(true);
    let e = await find(),
      ride = null;
    try {
      ride = e && (await rideOf(e));
    } catch {
      /* no connection after all */
    }
    if (my !== turn) return false;
    if (e && !ride && !e.me) {
      const own = mine();
      e = own && { id: 'me', n: T('g_you'), t: own.t, k: own.k, me: true };
      ride = e && (await rideOf(e));
      if (my !== turn) return false;
    }
    foe = ride ? e : null;
    against(ride, foe && (foe.me ? T('g_you') : foe.n));
    paintFoe();
    return !!ride;
  }
  function paintFoe(wait) {
    const kind = want[0] === '#' ? '' : T('g_' + want);
    $('riv').hidden = !online && !mine(); // nobody to choose from yet
    $('riv').textContent = T(
      'g_vs',
      wait
        ? T('g_wait')
        : !foe
          ? T('g_off')
          : foe.me
            ? `${T('g_me')} · ${T('sec', sec(foe.t))}`
            : `${foe.n} · ${T('sec', sec(foe.t))}${kind ? ` (${kind})` : ''}`,
    );
  }
  $('riv').addEventListener('click', async (e) => {
    e.currentTarget.blur();
    // on to the next kind that means somebody else than now
    const now = foe?.id;
    for (let i = 0; i < KINDS.length; i++) {
      want = KINDS[(KINDS.indexOf(want) + 1) % KINDS.length];
      if ((await find())?.id !== now) break;
    }
    store.set('rakip', want);
    pick();
  });

  // ---------------------------------------------------------------- his time
  const say = (text) => ($('erank').textContent = text);
  function offer() {
    const own = mine();
    $('esave').hidden = !online || !own || !!own.s || !!name();
    $('share').hidden = !online || !own?.s;
  }
  async function send(quiet) {
    const own = mine();
    if (!online || !own || !name() || sending) return;
    sending = true;
    if (!quiet) say(T('r_send'));
    const n = name();
    try {
      await net.send({ n, t: own.t, falls: own.d, k: own.k });
      keep({ ...mine(), s: n });
      say(T('r_place', await net.place(own.t)));
    } catch {
      say(quiet ? '' : T('r_fail'));
    }
    sending = false;
    offer();
    pick();
  }
  // a ride is over. r: what the result card says, ride: his notes (null: not to be kept)
  async function done(r, ride) {
    say('');
    offer();
    let own = mine();
    if (r.ok && ride) {
      const t = Math.round(r.t * 1000);
      if (!own || t < own.t) {
        keep((own = { t, d: r.falls, k: await pack(ride), s: '' }));
        rides.delete('me' + t);
        offer();
        if (name()) return send();
        return pick();
      }
    }
    if (!online || !own) return;
    if (!own.s) return send();
    net.place(own.t).then(
      (p) => say(T('r_place', p)),
      () => {},
    );
  }

  // ---------------------------------------------------------------- the board itself
  let from = 'menu';
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const day = (ms) => (ms ? new Date(ms).toLocaleDateString(LANG(), { day: 'numeric', month: 'short' }) : '');
  function row(e, place) {
    const self = e.id === net.id,
      li = el('li', self ? 'me' : ''),
      go = el('button', 'quiet', T('b_race')),
      bad = wrong(e.n) === 'n_bad';
    li.append(
      el('b', '', String(place)),
      el('span', 'nm', self ? T('b_you', e.n) : bad ? '•••' : e.n),
      el('span', 'tm', sec(e.t)),
      el('span', 'x', e.falls ? (e.falls === 1 ? T('b_fall1') : T('b_falls', e.falls)) : T('b_fall0')),
      el('span', 'x', day(e.at)),
      go,
    );
    go.addEventListener('click', async () => {
      go.textContent = '…';
      want = self ? 'me' : '#' + e.id;
      if (await pick()) begin();
      else {
        ui.toast(T('g_gone'));
        go.textContent = T('b_race');
      }
    });
    return li;
  }
  async function fill() {
    const box = $('rows'),
      note = $('bnote'),
      own = mine();
    $('bname').textContent = T(name() ? 'n_edit' : 'n_new');
    $('bname').hidden = !name() && !own;
    $('bdel').hidden = !own?.s;
    $('bdel').textContent = T('n_del');
    if (!box.children.length) note.textContent = T('b_wait');
    try {
      const l = await net.top(true),
        rows = l.map((e, i) => row(e, i + 1));
      if (own?.s && !l.some((e) => e.id === net.id)) {
        const e = await net.one(net.id);
        if (e) rows.push(row(e, await net.place(e.t)));
      }
      note.textContent = l.length ? '' : T('b_none');
      box.replaceChildren(...rows);
      box.querySelector('.me')?.scrollIntoView({ block: 'center' });
    } catch {
      note.textContent = T('b_off');
      box.replaceChildren();
    }
  }
  const self = {
    open() {
      from = document.documentElement.dataset.scr;
      $('rows').replaceChildren();
      ui.show('board');
      fill();
    },
    close() {
      if (naming()) return leave();
      ui.show(from);
    },
    get busy() {
      return naming() || document.documentElement.dataset.scr === 'board';
    },
    done,
    pick,
    // once the game is there: what could not be sent last time, and the opponent
    // then: what needs a name; without one he is asked first
    named: (then) => (name() ? then() : askName(then)),
    async start() {
      const own = mine();
      if (own && !own.s && name()) await send(true);
      else if ((await pick()) && asked && foe && !foe.me) ui.toast(T('g_call', foe.n));
      offer();
    },
    paint() {
      paintFoe();
      say('');
    },
  };
  $('tab1').hidden = $('tab2').hidden = !online;
  $('tab1').addEventListener('click', self.open);
  $('tab2').addEventListener('click', self.open);
  $('bclose').addEventListener('click', self.close);
  $('bdel').addEventListener('click', async (e) => {
    const b = e.currentTarget;
    if (b.textContent !== T('n_del2')) return (b.textContent = T('n_del2'));
    try {
      await net.erase();
      keep({ ...mine(), s: '' }); // his own ghost stays with him
      store.set('ad', '');
      ui.toast(T('n_gone'));
    } catch {
      ui.toast(T('b_off'));
    }
    offer();
    fill();
    pick();
  });

  // ---------------------------------------------------------------- his name
  const naming = () => $('name').classList.contains('on');
  function askName(then) {
    after = then;
    $('nin').value = name();
    $('nin').placeholder = thumbed() ? T('n_title') : ''; // above a phone's keyboard there is no room for a heading
    $('nerr').textContent = '';
    $('name').classList.add('on');
    $('nin').focus();
  }
  function leave() {
    $('nin').blur();
    $('name').classList.remove('on');
    setTimeout(() => scrollTo(0, 0), 80); // an iPhone pushes the page up for its keyboard and may leave it there
  }
  $('name').addEventListener('submit', async (e) => {
    e.preventDefault();
    const n = tidy($('nin').value),
      bad = wrong(n);
    if (bad) return ($('nerr').textContent = T(bad));
    const old = name();
    store.set('ad', n);
    leave();
    if (old && old !== n) {
      // the lines that already carry the old name
      const maps = Object.keys(MAPS).filter((m) => {
        try {
          const o = JSON.parse(store.get('kayit.' + m) || 'null');
          return o?.s && o.v === RULES; // a line written under older rules stays as it is
        } catch {
          return false;
        }
      });
      try {
        if (maps.length) await net.rename(n, maps);
      } catch {
        ui.toast(T('b_off'));
        store.set('ad', old);
      }
    }
    after?.();
  });
  $('ncancel').addEventListener('click', leave);
  $('esave').addEventListener('click', () => askName(() => send()));
  $('bname').addEventListener('click', () =>
    askName(async () => {
      if (mine() && !mine().s) await send();
      fill();
    }),
  );

  // ---------------------------------------------------------------- a friend
  $('share').addEventListener('click', (e) => {
    e.currentTarget.blur();
    const own = mine(),
      url = `${location.origin}${location.pathname}?h=${M.id}&hayalet=${net.id}`;
    ui.share(T('sharet', T(M.id + '_name'), sec(own.t)), url);
  });
  offer();
  return self;
}
