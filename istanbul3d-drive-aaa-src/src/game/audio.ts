// Sesler: tamamen sentez (dosya yok) — motor, lastik, rüzgâr, korna, çarpma, yağmur, deniz.
export class Audio {
  ctx: AudioContext | null = null; muted = false;
  private master!: GainNode;
  private eng1!: OscillatorNode; private eng2!: OscillatorNode; private engF!: BiquadFilterNode; private engG!: GainNode;
  private tireG!: GainNode; private windG!: GainNode; private windF!: BiquadFilterNode; private rainG!: GainNode; private seaG!: GainNode;
  private hornG!: GainNode; private noise!: AudioBuffer; private cityG!: GainNode;
  private scrapeG!: GainNode; private sirenO!: OscillatorNode; private sirenG!: GainNode; private sirenO2!: OscillatorNode; private engSub!: OscillatorNode;
  /** sesin durması için nedenler (sekme arkada, not penceresi açık); hiçbiri kalmayınca sürer */
  private held = new Set<string>();
  pause(why: string, on: boolean) { if (on) this.held.add(why); else this.held.delete(why); if (this.ctx) void (this.held.size ? this.ctx.suspend() : this.ctx.resume()); }
  constructor() { document.addEventListener('visibilitychange', () => this.pause('sekme', document.hidden)); }
  start() {
    if (this.held.size) return;
    if (this.ctx) { if (this.ctx.state !== 'running') void this.ctx.resume(); return; }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext; if (!AC) return;
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : 0.7; this.master.connect(ctx.destination);
    const len = ctx.sampleRate * 2; this.noise = ctx.createBuffer(1, len, ctx.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const noiseSrc = () => { const s = ctx.createBufferSource(); s.buffer = this.noise; s.loop = true; s.start(); return s; };
    // motor: iki osilatör + hafif bozulma + alçak geçiren süzgeç
    this.eng1 = ctx.createOscillator(); this.eng1.type = 'sawtooth'; this.eng2 = ctx.createOscillator(); this.eng2.type = 'square';
    const shaper = ctx.createWaveShaper(); const curve = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 128 - 1; curve[i] = Math.tanh(x * 2.2); } shaper.curve = curve;
    this.engF = ctx.createBiquadFilter(); this.engF.type = 'lowpass'; this.engF.Q.value = 2;
    this.engG = ctx.createGain(); this.engG.gain.value = 0;
    const g2 = ctx.createGain(); g2.gain.value = 0.5;
    this.eng1.connect(shaper); this.eng2.connect(g2).connect(shaper); shaper.connect(this.engF).connect(this.engG).connect(this.master);
    this.eng1.start(); this.eng2.start();
    // motorun alt tonu (gövdeli, ağır ses)
    this.engSub = ctx.createOscillator(); this.engSub.type = 'triangle'; const sg = ctx.createGain(); sg.gain.value = 0.55; this.engSub.connect(sg).connect(this.engG); this.engSub.start();
    // sac sürtünmesi (duvara sürtünürken)
    { const f1 = ctx.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 2300; f1.Q.value = 1.4; const f2 = ctx.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = 260; const g2b = ctx.createGain(); g2b.gain.value = 1.6;
      this.scrapeG = ctx.createGain(); this.scrapeG.gain.value = 0; const n1 = noiseSrc(); n1.connect(f1).connect(this.scrapeG); n1.connect(f2).connect(g2b).connect(this.scrapeG); this.scrapeG.connect(this.master); }
    // siren (polis, ambulans, itfaiye): iki osilatör, perde her karede dışarıdan verilir
    { this.sirenO = ctx.createOscillator(); this.sirenO.type = 'sawtooth'; this.sirenO2 = ctx.createOscillator(); this.sirenO2.type = 'square'; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; const g3 = ctx.createGain(); g3.gain.value = 0.35;
      this.sirenG = ctx.createGain(); this.sirenG.gain.value = 0; this.sirenO.connect(lp); this.sirenO2.connect(g3).connect(lp); lp.connect(this.sirenG).connect(this.master); this.sirenO.start(); this.sirenO2.start(); }
    // lastik sürtünmesi
    const tf = ctx.createBiquadFilter(); tf.type = 'bandpass'; tf.frequency.value = 1100; tf.Q.value = 6; this.tireG = ctx.createGain(); this.tireG.gain.value = 0;
    noiseSrc().connect(tf).connect(this.tireG).connect(this.master);
    // rüzgâr
    this.windF = ctx.createBiquadFilter(); this.windF.type = 'lowpass'; this.windF.frequency.value = 400; this.windG = ctx.createGain(); this.windG.gain.value = 0;
    noiseSrc().connect(this.windF).connect(this.windG).connect(this.master);
    // yağmur
    const rf = ctx.createBiquadFilter(); rf.type = 'highpass'; rf.frequency.value = 2500; this.rainG = ctx.createGain(); this.rainG.gain.value = 0;
    noiseSrc().connect(rf).connect(this.rainG).connect(this.master);
    // deniz (dalga: yavaş dalgalanan alçak gürültü)
    const sf = ctx.createBiquadFilter(); sf.type = 'lowpass'; sf.frequency.value = 500; this.seaG = ctx.createGain(); this.seaG.gain.value = 0;
    noiseSrc().connect(sf).connect(this.seaG).connect(this.master);
    // şehir uğultusu (uzak trafik): alçak, yavaş dalgalanan gürültü
    const cf = ctx.createBiquadFilter(); cf.type = 'lowpass'; cf.frequency.value = 170; this.cityG = ctx.createGain(); this.cityG.gain.value = 0; noiseSrc().connect(cf).connect(this.cityG).connect(this.master);
    // korna
    this.hornG = ctx.createGain(); this.hornG.gain.value = 0; const hf = ctx.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 2200;
    for (const f of [415, 494]) { const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = f; o.connect(hf); o.start(); }
    hf.connect(this.hornG).connect(this.master);
  }
  setMuted(m: boolean) { this.muted = m; if (this.master) this.master.gain.value = m ? 0 : 0.7; }
  update(s: { rpm: number; throttle: number; speed: number; slip: number; horn: boolean; rain: number; sea: number; t: number; scrape?: number; load?: number }) {
    if (!this.ctx) return; const t = this.ctx.currentTime, k = 0.05;
    const f = (s.rpm / 60) * 2; // 4 silindir: devir başına 2 ateşleme
    this.eng1.frequency.setTargetAtTime(f, t, k); this.eng2.frequency.setTargetAtTime(f * 0.5, t, k);
    this.engSub.frequency.setTargetAtTime(f * 0.25, t, k);
    const load = s.load ?? s.throttle; // yük: gaza basılı ve araba hızlanıyorken motor daha dolgun ve parlak
    this.engF.frequency.setTargetAtTime(260 + load * 1500 + s.rpm * 0.24, t, k);
    this.engG.gain.setTargetAtTime(0.06 + load * 0.11 + Math.min(0.03, s.rpm * 0.000004), t, k);
    this.scrapeG.gain.setTargetAtTime(Math.min(0.3, (s.scrape ?? 0) * 0.3), t, 0.03);
    this.tireG.gain.setTargetAtTime(Math.min(0.35, Math.max(0, s.slip - 2.5) * 0.06), t, 0.04);
    this.windF.frequency.setTargetAtTime(300 + s.speed * 18, t, 0.1); this.windG.gain.setTargetAtTime(Math.min(0.25, s.speed * s.speed * 0.00018), t, 0.1);
    this.rainG.gain.setTargetAtTime(s.rain * 0.12, t, 0.3);
    this.seaG.gain.setTargetAtTime(s.sea * (0.05 + 0.04 * Math.sin(s.t * 0.7)), t, 0.3);
    this.hornG.gain.setTargetAtTime(s.horn ? 0.12 : 0, t, 0.01);
  }
  /** ortam: şehir uğultusu düzeyi 0..1 */
  city(level: number, t: number) { if (this.ctx) this.cityG.gain.setTargetAtTime(level * (0.1 + 0.03 * Math.sin(t * 0.31)), this.ctx.currentTime, 0.5); }
  private tone(type: OscillatorType, f: [number, number][], dur: number, vol: number, at = 0, bp = 0) {
    const ctx = this.ctx!, t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type;
    f.forEach(([tt, fr], i) => (i ? o.frequency.linearRampToValueAtTime(fr, t + tt * dur) : o.frequency.setValueAtTime(fr, t)));
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.04, dur * 0.2)); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    let node: AudioNode = o; if (bp) { const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = bp; b.Q.value = 2.5; o.connect(b); node = b; }
    node.connect(g).connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  /** martı çığlığı: inen-çıkan kısa bağırışlar */
  gull(vol: number) { if (!this.ctx) return; const n = 2 + Math.floor(Math.random() * 4), base = 1500 + Math.random() * 500; this.tone('sawtooth', [[0, base * 0.8], [0.25, base * 1.25], [1, base * 0.9]], 0.55, vol * 0.09, 0, 2200); for (let i = 0; i < n; i++) this.tone('sawtooth', [[0, base], [0.3, base * 1.2], [1, base * 0.75]], 0.17, vol * 0.08, 0.62 + i * 0.21, 2400); }
  /** vapur düdüğü: uzun, pes */
  ferryHorn(vol: number) { if (!this.ctx) return; for (const fr of [147, 185]) this.tone('sawtooth', [[0, fr], [1, fr * 0.995]], 2.2, vol * 0.11, 0, 420); }
  /** tramvay zili */
  tramBell(vol: number) { if (!this.ctx) return; for (const at of [0, 0.32]) { this.tone('sine', [[0, 2090], [1, 2085]], 0.5, vol * 0.1, at); this.tone('sine', [[0, 3140], [1, 3130]], 0.3, vol * 0.05, at); } }
  /** miyav */
  meow(vol: number) { if (!this.ctx) return; const b = 620 + Math.random() * 160; this.tone('sawtooth', [[0, b], [0.3, b * 1.45], [1, b * 0.85]], 0.55, vol * 0.09, 0, 1500); }
  /** kuş cıvıltısı (parklar) */
  chirp(vol: number) { if (!this.ctx) return; const b = 3200 + Math.random() * 1500; for (let i = 0; i < 3 + Math.floor(Math.random() * 3); i++) this.tone('sine', [[0, b], [0.5, b * 1.3], [1, b * 0.9]], 0.07, vol * 0.05, i * 0.11 + Math.random() * 0.03); }
  /** kanat sesi: güvercinler havalanırken */
  flutter(vol: number) { if (!this.ctx) return; const ctx = this.ctx, t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = this.noise; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = 0.8; const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); for (let i = 0; i < 14; i++) { g.gain.linearRampToValueAtTime(vol * 0.16 * (1 - i / 14), t + i * 0.07 + 0.02); g.gain.linearRampToValueAtTime(vol * 0.02, t + i * 0.07 + 0.06); } g.gain.linearRampToValueAtTime(0.0001, t + 1.1); s.connect(f).connect(g).connect(this.master); s.start(t); s.stop(t + 1.2); }
  /** uzaktan korna */
  farHorn(vol: number) { if (!this.ctx) return; const f = 380 + Math.random() * 120; this.tone('square', [[0, f], [1, f]], 0.25 + Math.random() * 0.3, vol * 0.035, 0, 700); }
  /** çarpma sesi, şiddet 0..1 */
  bump(power: number) {
    if (!this.ctx) return; const ctx = this.ctx, t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noise; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600 + power * 900;
    const g = ctx.createGain(); g.gain.setValueAtTime(Math.min(0.8, 0.15 + power * 0.7), t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    s.connect(f).connect(g).connect(this.master); s.start(t, Math.random()); s.stop(t + 0.4);
    const o = ctx.createOscillator(); o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.25); const og = ctx.createGain(); og.gain.setValueAtTime(0.5 * power, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    o.connect(og).connect(this.master); o.start(t); o.stop(t + 0.3);
  }
  /** kısa melodi: görev başarı/başarısız, para */
  chime() {
    if (!this.ctx) return; const ctx = this.ctx, t = ctx.currentTime;
    [660, 880, 1320].forEach((fr, i) => { const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = fr; const g = ctx.createGain(); g.gain.setValueAtTime(0, t + i * 0.11); g.gain.linearRampToValueAtTime(0.18, t + i * 0.11 + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.11 + 0.3); o.connect(g).connect(this.master); o.start(t + i * 0.11); o.stop(t + i * 0.11 + 0.35); });
  }
  splash() {
    if (!this.ctx) return; const ctx = this.ctx, t = ctx.currentTime; const s = ctx.createBufferSource(); s.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(3000, t); f.frequency.exponentialRampToValueAtTime(200, t + 1.2);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.6, t); g.gain.exponentialRampToValueAtTime(0.001, t + 1.4); s.connect(f).connect(g).connect(this.master); s.start(t); s.stop(t + 1.5);
  }

  /** siren: type 0 polis (hızlı inip çıkan), 1 ambulans (iki ton), 2 itfaiye (ağır inip çıkan). vol 0 = sus. pitch: uzaklaşma/yaklaşma kayması (1 = yok) */
  siren(type: number, vol: number, pitch: number, time: number) {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    if (vol <= 0.001) { this.sirenG.gain.setTargetAtTime(0, t, 0.1); return; }
    let f = 800;
    if (type === 0) { const u = (time * 2.6) % 1; f = 640 + 760 * (u < 0.5 ? u * 2 : 2 - u * 2); }
    else if (type === 1) f = Math.floor(time * 1.7) % 2 ? 880 : 660;
    else { const u = (time * 0.42) % 1; f = 480 + 640 * (u < 0.45 ? u / 0.45 : 1 - (u - 0.45) / 0.55); }
    f *= pitch; this.sirenO.frequency.setTargetAtTime(f, t, type === 1 ? 0.012 : 0.03); this.sirenO2.frequency.setTargetAtTime(f * 1.004, t, 0.03);
    this.sirenG.gain.setTargetAtTime(Math.min(0.16, vol * 0.16), t, 0.08);
  }
  /** süzülmüş gürültü patlaması */
  private burst(type: BiquadFilterType, freq: number, q: number, dur: number, vol: number, at = 0, freqEnd = 0) {
    const ctx = this.ctx!, t = ctx.currentTime + at, s = ctx.createBufferSource(); s.buffer = this.noise; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q; if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f).connect(g).connect(this.master); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
  }
  /** araç çarpması: boğuk darbe + ezilen sac (art arda kısa çıtırtılar). power 0-1 */
  crash(power: number) {
    if (!this.ctx) return; const p = Math.min(1, power);
    this.bump(Math.min(1, p * 1.1));
    const n = Math.round(2 + p * 6); for (let i = 0; i < n; i++) this.burst('bandpass', 700 + Math.random() * 2600, 1.2 + Math.random() * 2, 0.05 + Math.random() * 0.12, (0.1 + p * 0.3) * (1 - i / (n + 2)), i * 0.028 + Math.random() * 0.02);
    if (p > 0.35) this.burst('lowpass', 900, 0.7, 0.5 + p * 0.4, 0.2 * p, 0.05, 140); // uzayan gövde uğultusu
  }
  /** cam kırılması */
  glass(vol: number) {
    if (!this.ctx) return; this.burst('highpass', 3200, 0.7, 0.28, vol * 0.3);
    for (let i = 0; i < 9; i++) { const f = 2600 + Math.random() * 4200; this.tone('sine', [[0, f], [1, f * 0.97]], 0.06 + Math.random() * 0.14, vol * 0.05, 0.02 + Math.random() * 0.4); }
  }
  /** gök gürültüsü: önce çatırtı, ardından uzayan alçak uğultu */
  thunder(vol: number) { if (!this.ctx) return; this.burst('bandpass', 900, 0.5, 0.25, vol * 0.5, 0, 200); this.burst('lowpass', 220, 0.6, 2.8, vol * 1.1, 0.05, 60); this.burst('lowpass', 120, 0.7, 4.2, vol * 0.8, 0.5, 40); }
  /** karga sesi */
  caw(vol: number) { if (!this.ctx) return; const b = 520 + Math.random() * 120; for (let i = 0; i < 2 + Math.floor(Math.random() * 2); i++) this.tone('sawtooth', [[0, b * 1.15], [0.3, b], [1, b * 0.8]], 0.2, vol * 0.05, i * 0.3, 1300); }
  /** yumuşak darbe (yaya, çöp torbası) */
  thud(vol: number) { if (!this.ctx) return; this.burst('lowpass', 420, 0.8, 0.18, vol * 0.5); this.tone('sine', [[0, 120], [1, 55]], 0.16, vol * 0.3); }
  /** kopan parçanın yere düşmesi (ayna, far) */
  clatter(vol: number) { if (!this.ctx) return; for (let i = 0; i < 4; i++) this.burst('bandpass', 1800 + Math.random() * 2500, 3, 0.04 + Math.random() * 0.05, vol * 0.16 * (1 - i * 0.2), 0.12 + i * 0.11 + Math.random() * 0.04); }
  /** başka aracın kornası: kind 0 otomobil, 1 uzun (öfkeli), 2 dolmuş (iki kısa), 3 otobüs/kamyon (havalı korna) */
  honk(kind: number, vol: number) {
    if (!this.ctx || vol < 0.01) return;
    if (kind === 3) { for (const f of [233, 294]) this.tone('sawtooth', [[0, f], [1, f]], 0.55, vol * 0.1, 0, 800); return; }
    const f = 390 + Math.random() * 110, one = (at: number, d: number) => { this.tone('square', [[0, f], [1, f]], d, vol * 0.055, at, 900); this.tone('square', [[0, f * 1.26], [1, f * 1.26]], d, vol * 0.045, at, 1100); };
    if (kind === 2) { one(0, 0.11); one(0.17, 0.11); } else one(0, kind === 1 ? 0.75 + Math.random() * 0.5 : 0.2 + Math.random() * 0.18);
  }
  /** bağıran yaya: kısa, insan sesine benzer iki heceli ünlem. pitch: 1 erkek, 1.6 kadın/çocuk */
  shout(vol: number, pitch = 1) {
    if (!this.ctx || vol < 0.01) return; const ctx = this.ctx, t0 = ctx.currentTime, b = (125 + Math.random() * 35) * pitch;
    const syl = (at: number, dur: number, f0: number, f1: number, form: number[]) => {
      const t = t0 + at, o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f1, t + dur * 0.35); o.frequency.linearRampToValueAtTime(f0 * 0.82, t + dur);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * 0.5, t + 0.03); g.gain.exponentialRampToValueAtTime(0.001, t + dur); g.connect(this.master);
      for (const fr of form) { const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fr; bp.Q.value = 6; o.connect(bp).connect(g); }
      o.start(t); o.stop(t + dur + 0.05);
    };
    if (Math.random() < 0.5) { syl(0, 0.16, b * 1.5, b * 1.9, [650, 1900]); syl(0.17, 0.3, b * 1.3, b * 1.6, [520, 1000]); } // "hey-oop"
    else syl(0, 0.42, b * 1.25, b * 1.85, [760, 1250]); // "aaa!"
  }
  /** araba alarmı: birkaç saniye öten iki tonlu bip */
  alarm(vol: number) { if (!this.ctx || vol < 0.01) return; for (let i = 0; i < 12; i++) this.tone('square', [[0, i % 2 ? 1150 : 880], [1, i % 2 ? 1150 : 880]], 0.2, vol * 0.05, i * 0.25, 1400); }
  /** otobüs kapısı: havalı tıslama */
  door(vol: number) { if (!this.ctx || vol < 0.01) return; this.burst('highpass', 2600, 0.6, 0.55, vol * 0.14); this.tone('sine', [[0, 180], [1, 90]], 0.12, vol * 0.1, 0.5); }
}
