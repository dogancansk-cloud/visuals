// Kontroller: klavye, dokunmatik (sol: direksiyon, sağ: drift/eşya/fren, GAZ düğmesi), oyun kolu.
import type { Ctl } from './kart';

export class Input {
  readonly c: Ctl = { gas: 0, brake: 0, steer: 0, drift: false, item: false };
  touch = false;
  onKey: ((k: string) => void) | null = null;
  private keys = new Set<string>();
  private kSteer = 0; private tSteer = 0; private steerId: number | null = null; private steerX0 = 0;
  private tDrift = false; private tItem = false; private tBrake = false; private tGas = false;
  // çok kısa dokunuşlar kaçmasın: basış anı bir sonraki karede mutlaka görülür
  private dTap = false; private iTap = false;
  private gpPrev: boolean[] = [];
  constructor(ui: HTMLElement) {
    addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase();
      if (!this.keys.has(k)) { this.onKey?.(k); if (k === ' ' || k === 'shift') this.dTap = true; if (['e', 'enter', 'control', 'f'].includes(k)) this.iTap = true; }
      this.keys.add(k);
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    });
    addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()));
    addEventListener('blur', () => this.keys.clear());
    const steer = ui.querySelector<HTMLElement>('#tSteer')!, knob = ui.querySelector<HTMLElement>('#tKnob')!;
    this.knob = knob;
    const W = () => Math.min(innerWidth * 0.13, 72);
    const cap = (el: HTMLElement, id: number) => { try { el.setPointerCapture(id); } catch { /* parmak çoktan kalkmış */ } };
    steer.addEventListener('pointerdown', (e) => { this.touch = true; this.steerId = e.pointerId; this.steerX0 = e.clientX; cap(steer, e.pointerId); this.tSteer = 0; const r = steer.getBoundingClientRect(); knob.style.left = e.clientX - r.left + 'px'; knob.style.top = e.clientY - r.top + 'px'; knob.style.setProperty('--dx', '0px'); knob.classList.add('on'); e.preventDefault(); });
    steer.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.steerId) return;
      // yumuşak eğri: ortada hassas, kenarda tam kilit; parmak çok kayarsa merkez de onunla kayar
      let dx = e.clientX - this.steerX0; const w = W();
      if (Math.abs(dx) > w * 1.4) { this.steerX0 = e.clientX - Math.sign(dx) * w * 1.4; dx = e.clientX - this.steerX0; }
      const r = Math.max(-1, Math.min(1, dx / w)), a = Math.max(0, Math.abs(r) - 0.06) / 0.94;
      this.tSteer = Math.sign(r) * Math.pow(a, 1.35);
      knob.style.setProperty('--dx', r * 40 + 'px');
    });
    const end = (e: PointerEvent) => { if (e.pointerId === this.steerId) { this.steerId = null; this.tSteer = 0; knob.classList.remove('on'); knob.style.setProperty('--dx', '0px'); } };
    steer.addEventListener('pointerup', end); steer.addEventListener('pointercancel', end); steer.addEventListener('lostpointercapture', end);
    // GAZ ve DRİFT: her düğmeyi hangi parmağın tuttuğu izlenir. Tek başparmak GAZ'dan DRİFT'e (ve geri) kayabilir;
    // iki parmakla oynayan biri DRİFT'i bırakınca GAZ basılı kalır.
    const gasEl = (this.gasEl = ui.querySelector<HTMLElement>('#tGas')!), drEl = (this.drEl = ui.querySelector<HTMLElement>('#tDrift')!);
    const inside = (el: HTMLElement, e: PointerEvent, pad = 10) => { const r = el.getBoundingClientRect(); return e.clientX > r.left - pad && e.clientX < r.right + pad && e.clientY > r.top - pad && e.clientY < r.bottom + pad; };
    const paint = () => { this.tGas = this.gasBy !== null; this.tDrift = this.driftBy !== null; gasEl.classList.toggle('on', this.tGas); drEl.classList.toggle('on', this.tDrift); };
    const setDrift = (id: number | null) => { if (id !== null && this.driftBy === null) this.dTap = true; this.driftBy = id; };
    for (const el of [gasEl, drEl]) {
      el.addEventListener('pointerdown', (e) => { this.touch = true; cap(el, e.pointerId); if (el === gasEl) this.gasBy = e.pointerId; else setDrift(e.pointerId); paint(); e.preventDefault(); e.stopPropagation(); });
      el.addEventListener('pointermove', (e) => {
        const id = e.pointerId; if (this.gasBy !== id && this.driftBy !== id) return;
        const onD = inside(drEl, e), onG = inside(gasEl, e, 4);
        if (onD) { if (this.driftBy === null) setDrift(id); }                       // parmak DRİFT'in üstüne kaydı (gaz da tutulur)
        else if (onG) { if (this.driftBy === id) this.driftBy = null; this.gasBy ??= id; } // DRİFT'ten GAZ'a geri kaydı: drift bırakılır, turbo gelir
        paint();
      });
      const up = (e: PointerEvent) => { if (this.gasBy === e.pointerId) this.gasBy = null; if (this.driftBy === e.pointerId) this.driftBy = null; paint(); };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
    }
    const hold = (sel: string, set: (v: boolean) => void) => {
      const el = ui.querySelector<HTMLElement>(sel)!; this.holds.push(el);
      el.addEventListener('pointerdown', (e) => { this.touch = true; set(true); el.classList.add('on'); cap(el, e.pointerId); e.preventDefault(); e.stopPropagation(); });
      const off = () => { set(false); el.classList.remove('on'); };
      el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); el.addEventListener('lostpointercapture', off);
    };
    hold('#tItem', (v) => { this.tItem = v; if (v) this.iTap = true; }); hold('#tBrake', (v) => (this.tBrake = v));
  }
  private knob!: HTMLElement; private gasEl!: HTMLElement; private drEl!: HTMLElement; private holds: HTMLElement[] = [];
  private gasBy: number | null = null; private driftBy: number | null = null;
  /** yarış başında ve dokunmatik düğmeler gizlenince: basılı kalmış bir şey olmasın (parmak kalkışı kaçtıysa direksiyon ya da gaz takılı kalmasın) */
  reset() {
    this.keys.clear(); this.kSteer = 0; this.tSteer = 0; this.steerId = null; this.gasBy = null; this.driftBy = null;
    this.tGas = this.tDrift = this.tItem = this.tBrake = false; this.dTap = this.iTap = false;
    this.knob.classList.remove('on'); this.knob.style.setProperty('--dx', '0px');
    for (const el of [this.gasEl, this.drEl, ...this.holds]) el.classList.remove('on');
  }
  private has(...k: string[]) { return k.some((x) => this.keys.has(x)); }
  update(dt: number) {
    const c = this.c;
    const kd = (this.has('d', 'arrowright') ? 1 : 0) - (this.has('a', 'q', 'arrowleft') ? 1 : 0);
    this.kSteer += (kd - this.kSteer) * Math.min(1, dt * (kd !== 0 ? 9 : 14));
    let steer = this.steerId !== null ? this.tSteer : this.kSteer;
    let gas = this.has('w', 'z', 'arrowup') || ((this.tGas || this.tDrift) && !this.tBrake) ? 1 : 0;
    let brake = this.has('s', 'arrowdown') || this.tBrake ? 1 : 0;
    let drift = this.has(' ', 'shift') || this.tDrift;
    let item = this.has('e', 'enter', 'control', 'f') || this.tItem;
    const gp = navigator.getGamepads ? [...navigator.getGamepads()].find((g) => g) : null;
    if (gp) {
      const ax = gp.axes[0] ?? 0; if (Math.abs(ax) > 0.15) steer = ax;
      if (gp.buttons[14]?.pressed) steer = -1; if (gp.buttons[15]?.pressed) steer = 1;
      gas = Math.max(gas, gp.buttons[0]?.pressed ? 1 : 0, gp.buttons[7]?.value ?? 0);
      brake = Math.max(brake, gp.buttons[2]?.pressed ? 1 : 0, gp.buttons[6]?.value ?? 0);
      drift = drift || !!gp.buttons[5]?.pressed;
      item = item || !!gp.buttons[4]?.pressed || !!gp.buttons[1]?.pressed;
      const st = !!gp.buttons[9]?.pressed; if (st && !this.gpPrev[9]) this.onKey?.('escape');
      this.gpPrev[9] = st;
    }
    c.steer = steer; c.gas = gas; c.brake = brake; c.drift = drift || this.dTap; c.item = item || this.iTap;
    this.dTap = false; this.iTap = false;
  }
}
