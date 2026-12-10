// Ses: tamamen Web Audio ile üretilir (dosya yok). Motor, drift, turbo, efektler ve müzik (Boğaz Taksi'nin parçası)
// Boğaz Taksi müziği (bogaz_taksi.html, SONG modülü): MIDI nota numaraları, -1 = sus
const CH = [[55, 59, 62], [52, 55, 59], [52, 55, 60], [54, 57, 62]], BS = [43, 40, 36, 38];
const MA = [[71, -1, 74, -1, 76, -1, 74, 71, -1, 69, -1, 67, 69, -1, 71, -1], [67, -1, -1, 69, 71, -1, 69, -1, 67, -1, 64, -1, 67, -1, -1, -1], [72, -1, 71, -1, 69, -1, 67, -1, 69, -1, 71, 72, 74, -1, -1, -1], [74, -1, 76, -1, 74, -1, 72, 71, 69, -1, -1, -1, 62, -1, 66, -1]];
const MB = [[79, -1, -1, 76, -1, 74, 76, -1, 79, -1, 81, -1, 79, -1, 76, -1], [76, -1, 74, -1, 71, -1, 74, -1, 76, -1, -1, -1, -1, -1, 71, -1], [72, -1, 76, -1, 79, -1, 76, -1, 74, -1, 72, -1, 71, -1, 72, -1], [74, -1, -1, -1, 78, -1, -1, -1, 79, -1, -1, -1, -1, -1, -1, -1]];
const SEC = ['A', 'B', 'A', 'i'], BASS = [1, 0, 0, 2, 0, 0, 1, 0, 1, 0, 2, 0, 0, 0, 1, 0];
export class Audio {
  ctx: AudioContext | null = null;
  private master!: GainNode; private sfx!: GainNode; private musicG!: GainNode;
  private eng?: { o1: OscillatorNode; o2: OscillatorNode; g: GainNode; f: BiquadFilterNode };
  private skid?: { g: GainNode; f: BiquadFilterNode };
  private noise!: AudioBuffer;
  muted = false; musicOn = true;
  private nextNote = 0; private step = 0; private playing = false;

  start() {
    if (this.ctx) { if (this.ctx.state !== 'running') void this.ctx.resume().catch(() => { /* bir sonraki dokunuşta yeniden denenir */ }); return; } // iOS'ta arama ya da uygulama değişimi sesi keser ('interrupted')
    const C = (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext);
    const ctx = (this.ctx = new C());
    this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : 0.8; this.master.connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.gain.value = 0.7; this.sfx.connect(this.master);
    this.musicG = ctx.createGain(); this.musicG.gain.value = 0.6; this.musicG.connect(this.master);
    this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // motor
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    // yumuşak, kısık uğultu. Kazanç sıfırdan başlar: ses motoru ilk dokunuşta açılırken tam sesle uğultu patlamasın
    o1.type = 'triangle'; o2.type = 'sine'; f.type = 'lowpass'; f.frequency.value = 300; g.gain.value = 0;
    o1.connect(f); o2.connect(f); f.connect(g); g.connect(this.sfx); o1.start(); o2.start();
    this.eng = { o1, o2, g, f };
    // patinaj
    const ns = ctx.createBufferSource(); ns.buffer = this.noise; ns.loop = true;
    const sf = ctx.createBiquadFilter(); sf.type = 'bandpass'; sf.frequency.value = 1800; sf.Q.value = 3;
    const sg = ctx.createGain(); sg.gain.value = 0; ns.connect(sf); sf.connect(sg); sg.connect(this.sfx); ns.start();
    this.skid = { g: sg, f: sf };
  }
  setMuted(m: boolean) { this.muted = m; if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.05); }

  engine(speed: number, gas: number, drifting: boolean, boost: boolean, on: boolean) {
    if (!this.ctx || !this.eng) return;
    const t = this.ctx.currentTime, e = this.eng;
    if (!Number.isFinite(speed)) speed = 0; if (!Number.isFinite(gas)) gas = 0; // bozuk bir değer ses motorunu (ve oyun döngüsünü) durdurmasın
    const f0 = 46 + Math.min(80, Math.abs(speed)) * 1.5 + (boost ? 14 : 0);
    e.o1.frequency.setTargetAtTime(f0, t, 0.12); e.o2.frequency.setTargetAtTime(f0 * 0.5, t, 0.12);
    e.f.frequency.setTargetAtTime(210 + gas * 170 + (boost ? 160 : 0), t, 0.15);
    e.g.gain.setTargetAtTime(on ? 0.05 + gas * 0.035 : 0, t, 0.15);
    this.skid!.g.gain.setTargetAtTime(on && drifting ? 0.035 : 0, t, 0.05);
    this.skid!.f.frequency.setTargetAtTime(1500 + Math.min(80, Math.abs(speed)) * 20, t, 0.1);
  }

  private tone(freq: number, dur: number, type: OscillatorType = 'square', vol = 0.2, slide = 0, when = 0) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + when, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + dur + 0.02);
  }
  private burst(dur: number, freq: number, vol = 0.3, q = 1, when = 0) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + when, s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    s.buffer = this.noise; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.sfx); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  }
  simit() { this.tone(988, 0.08, 'triangle', 0.18); this.tone(1318, 0.12, 'triangle', 0.16, 0, 0.06); }
  box() { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.09, 'triangle', 0.12, 0, i * 0.04)); }
  boost(level: number) { this.burst(0.5, 900 + level * 300, 0.35, 0.8); this.tone(220 + level * 110, 0.35, 'sawtooth', 0.08, 2.2); }
  horn() { // vapur düdüğü
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const f of [146.8, 220]) { const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.06); g.gain.setValueAtTime(0.12, t + 0.7); g.gain.exponentialRampToValueAtTime(0.001, t + 0.95); o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + 1); }
  }
  meow() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(780, t + 0.12); o.frequency.linearRampToValueAtTime(430, t + 0.38);
    f.type = 'bandpass'; f.frequency.value = 1300; f.Q.value = 2;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.14, t + 0.05); g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    o.connect(f); f.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + 0.42);
  }
  throwIt() { this.burst(0.18, 1400, 0.2, 1.2); this.tone(500, 0.12, 'triangle', 0.08, 1.8); }
  private rainG?: GainNode;
  rain(level: number) {
    if (!this.ctx) return;
    if (!this.rainG) {
      const ns = this.ctx.createBufferSource(); ns.buffer = this.noise; ns.loop = true;
      const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 900;
      this.rainG = this.ctx.createGain(); this.rainG.gain.value = 0; ns.connect(f); f.connect(this.rainG); this.rainG.connect(this.sfx); ns.start();
    }
    this.rainG.gain.setTargetAtTime(level * 0.11, this.ctx.currentTime, 0.3);
  }
  thunder() { this.burst(2.2, 90, 0.7, 0.4); this.burst(1.4, 160, 0.4, 0.5, 0.15); }
  ready(lv = 1) { this.tone(1046 + lv * 262, 0.07, 'triangle', 0.1); }
  fail() { this.tone(180, 0.18, 'square', 0.1, 0.6); }
  hop() { this.tone(300, 0.08, 'triangle', 0.08, 1.6); }
  hit() { this.burst(0.35, 300, 0.5, 0.7); this.tone(160, 0.4, 'sawtooth', 0.12, 0.4); }
  wall() { this.burst(0.15, 200, 0.3, 1); }
  land() { this.burst(0.12, 150, 0.25, 1); }
  gull() { // martı çığlığı
    if (!this.ctx) return;
    for (let k = 0; k < 2; k++) {
      const t = this.ctx.currentTime + k * 0.16, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(900, t + 0.13);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + 0.16);
    }
  }
  splash() { this.burst(0.3, 700, 0.3, 0.6); }
  shield() { [880, 1108, 1318].forEach((f, i) => this.tone(f, 0.25, 'sine', 0.1, 0, i * 0.05)); }
  block() { this.tone(1318, 0.2, 'sine', 0.15, 0.5); }
  beep(hi: boolean) { this.tone(hi ? 880 : 440, hi ? 0.5 : 0.22, 'square', 0.14); }
  lap() { [659, 784, 988].forEach((f, i) => this.tone(f, 0.14, 'square', 0.1, 0, i * 0.09)); }
  finish(win: boolean) { const seq = win ? [523, 659, 784, 1046, 784, 1046] : [523, 494, 440, 392]; seq.forEach((f, i) => this.tone(f, 0.22, 'square', 0.12, 0, i * 0.14)); }
  click() { this.tone(660, 0.05, 'triangle', 0.1); }

  // ---- müzik: Boğaz Taksi'nin parçası (G majör pop-funk, 112 bpm); akorlar G–Em–C–D, bölümler A–B–A–ara ----
  music(on: boolean) { this.playing = on && this.musicOn; if (this.ctx && this.playing) this.nextNote = Math.max(this.nextNote, this.ctx.currentTime + 0.05); }
  tick() {
    if (!this.ctx || !this.playing) return;
    const F = (m: number) => 440 * Math.pow(2, (m - 69) / 12), ST = 60 / 112 / 4;
    // uzun bir takılmadan sonra geride kalan notalar topluca çalınmasın: kaldığı yerden şimdiden devam et
    if (this.nextNote < this.ctx.currentTime - 0.08) this.nextNote = this.ctx.currentTime + 0.03;
    while (this.nextNote < this.ctx.currentTime + 0.25) {
      const t = this.nextNote - this.ctx.currentTime, i = this.step % 16, bar = (this.step >> 4) % 4, sec = SEC[(this.step >> 6) % 4], ch = CH[bar];
      if (i % 4 === 0) this.mdrum(t, 90, 0.32);
      if (i === 4 || i === 12) this.mhiss(t, 1500, 0.12, 0.12);
      if (i % 4 === 2) this.mhiss(t, 7000, 0.05, 0.05); else if (i % 2 === 1) this.mhiss(t, 8000, 0.018, 0.03);
      if (BASS[i]) this.mnote(F(BS[bar] + (BASS[i] === 2 ? 12 : 0)), ST * 1.8, 'triangle', 0.2, t, 0.008);
      if (i % 4 === 2) for (const m of ch) { this.mnote(F(m + 12), 0.16, 'triangle', 0.035, t, 0.008); this.mnote(F(m + 12) * 2, 0.1, 'sine', 0.012, t, 0.008); }
      if (sec !== 'i') { const n = (sec === 'A' ? MA : MB)[bar][i]; if (n > 0) { this.mnote(F(n), ST * 2.4, 'sine', 0.07, t, 0.005); this.mnote(F(n) * 2, ST * 1.2, 'triangle', 0.018, t, 0.005); } }
      this.nextNote += ST; this.step++;
    }
  }
  private mhiss(when: number, hp: number, v: number, d: number) {
    const t = this.ctx!.currentTime + when, s = this.ctx!.createBufferSource(), fl = this.ctx!.createBiquadFilter(), g = this.ctx!.createGain();
    s.buffer = this.noise; fl.type = 'highpass'; fl.frequency.value = hp; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(fl); fl.connect(g); g.connect(this.musicG); s.start(t, Math.random() * 0.4); s.stop(t + d + 0.02);
  }
  private mnote(f: number, d: number, type: OscillatorType, v: number, when: number, att = 0) {
    const t = this.ctx!.currentTime + when, o = this.ctx!.createOscillator(), g = this.ctx!.createGain();
    o.type = type; o.frequency.value = f;
    if (att) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + att); } else g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(this.musicG); o.start(t); o.stop(t + d + 0.03);
  }
  private mdrum(when: number, f: number, v: number) {
    const t = this.ctx!.currentTime + when;
    if (f < 200) { const o = this.ctx!.createOscillator(), g = this.ctx!.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.11); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16); o.connect(g); g.connect(this.musicG); o.start(t); o.stop(t + 0.17); return; }
    const s = this.ctx!.createBufferSource(), fl = this.ctx!.createBiquadFilter(), g = this.ctx!.createGain();
    s.buffer = this.noise; fl.type = 'highpass'; fl.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    s.connect(fl); fl.connect(g); g.connect(this.musicG); s.start(t, Math.random() * 0.5); s.stop(t + 0.08);
  }
}
