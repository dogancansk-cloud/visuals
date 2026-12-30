import { F } from './fizik.js';

// Sesler kayıt değil, kodla üretilir: nal, teker, kalabalık, kamçı, çarpma, boru. M ile kapanır.
const yumus = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export class Ses {
  constructor(sessiz) { this.acik = !sessiz; this.ctx = null; this.dur = false; this.bozuk = false; this.sonSn = 9; }
  uyan() {
    if (this.bozuk) return;
    if (!this.ctx) { try { this.kur(); } catch (e) { console.warn('ses kurulamadı', e); this.bozuk = true; this.ctx = null; } }
    else if (this.ctx.state === 'suspended' && !this.dur) this.ctx.resume();
  }
  sifirla() { this.sonSn = 9; }
  /** Çıkış düzeyi (deneme için): [etkin değer, tepe] */
  seviye() { if (!this.ctx) return null; const d = new Float32Array(8192); this.olcer.getFloatTimeDomainData(d); let k = 0, t = 0; for (const v of d) { k += v * v; t = Math.max(t, Math.abs(v)); } return [+Math.sqrt(k / d.length).toFixed(4), +t.toFixed(3)]; }
  sessizDegis() { this.acik = !this.acik; if (this.ctx) this.ana.gain.setTargetAtTime(this.acik ? 0.55 : 0, this.ctx.currentTime, 0.05); return !this.acik; }
  durdur(v) { this.dur = v; if (this.ctx) { if (v) this.ctx.suspend(); else this.ctx.resume(); } }
  kur() {
    const C = this.ctx = new (window.AudioContext || window.webkitAudioContext)(), sr = C.sampleRate;
    const sik = C.createDynamicsCompressor(); sik.threshold.value = -14; sik.ratio.value = 6; sik.attack.value = 0.004; sik.release.value = 0.2;
    this.ana = C.createGain(); this.ana.gain.value = this.acik ? 0.55 : 0; this.ana.connect(sik); sik.connect(C.destination); this.olcer = C.createAnalyser(); this.olcer.fftSize = 8192; sik.connect(this.olcer);
    const tampon = (sn, f) => { const b = C.createBuffer(1, Math.floor(sr * sn), sr); f(b.getChannelData(0)); return b; };
    this.beyaz = tampon(2, d => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; });
    const kahve = tampon(4, d => { let y = 0; for (let i = 0; i < d.length; i++) { y = (y + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = y * 3.5; } });
    const dongu = (buf, hiz = 1) => { const s = C.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = hiz; s.start(); return s; };
    this.suz = (tur, f, Q = 0.7) => { const b = C.createBiquadFilter(); b.type = tur; b.frequency.value = f; b.Q.value = Q; return b; };
    this.kaz = v => { const g = C.createGain(); g.gain.value = v; return g; };
    const zincir = (...n) => { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); return n[n.length - 1]; };
    this.zincir = zincir;
    // kalabalık uğultusu
    this.kal = this.kaz(0); zincir(dongu(kahve), this.suz('bandpass', 520, 0.5), this.kal); zincir(dongu(this.beyaz, 0.7), this.suz('bandpass', 1500, 0.7), this.kaz(0.2), this.kal); this.kal.connect(this.ana);
    // teker hışırtısı ve kayma
    this.tek = this.kaz(0); zincir(dongu(kahve, 1.6), this.suz('lowpass', 700, 0.5), this.tek, this.ana);
    this.kay = this.kaz(0); zincir(dongu(this.beyaz, 1.1), this.suz('bandpass', 1900, 1.4), this.kay, this.ana);
    // nal: bir dörtnal adımı (dört at × dört vuruş), döngü
    const NAL = 0.5, nal = tampon(NAL, d => {
      const vur = (t0, g) => { const n0 = Math.floor(t0 * sr), L = Math.floor(0.085 * sr); let y = 0; for (let i = 0; i < L; i++) { const t = i / sr; y += 0.25 * ((Math.random() * 2 - 1) - y); d[(n0 + i) % d.length] += g * Math.exp(-t * 55) * (y * 1.4 + 0.9 * Math.sin(2 * Math.PI * (95 - 380 * t) * t)); } };
      for (const f of [0, 0.33, 0.61, 0.17]) for (const [o, g] of [[0, 0.8], [0.10, 0.7], [0.22, 1.0], [0.31, 0.9]]) vur(((f + o) % 1) * NAL, g * (0.75 + Math.random() * 0.4));
      let en = 0; for (let i = 0; i < d.length; i++) en = Math.max(en, Math.abs(d[i])); for (let i = 0; i < d.length; i++) d[i] *= 0.9 / en;
    });
    this.nalK = dongu(nal); this.nalG = this.kaz(0); zincir(this.nalK, this.suz('lowpass', 1800, 0.5), this.nalG, this.ana);
    this.nalK2 = dongu(nal, 1.08); this.nalG2 = this.kaz(0); zincir(this.nalK2, this.suz('lowpass', 900, 0.5), this.nalG2, this.ana);
  }
  /** Kısa gürültü patlaması. */
  gurultu(tur, f, Q, g, sure, gecik = 0) {
    const C = this.ctx, t = C.currentTime + gecik, s = C.createBufferSource(), k = this.kaz(0); s.buffer = this.beyaz; s.loop = true;
    k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(g, t + 0.004); k.gain.exponentialRampToValueAtTime(0.0008, t + sure);
    this.zincir(s, this.suz(tur, f, Q), k, this.ana); s.start(t, Math.random()); s.stop(t + sure + 0.05);
  }
  /** Kayan tonlu vuruş. */
  ton(dalga, f0, f1, g, sure, gecik = 0, suzF = 0) {
    const C = this.ctx, t = C.currentTime + gecik, o = C.createOscillator(), k = this.kaz(0); o.type = dalga;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + sure);
    k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(g, t + 0.012); k.gain.exponentialRampToValueAtTime(0.0008, t + sure);
    if (suzF) this.zincir(o, this.suz('lowpass', suzF, 0.8), k, this.ana); else this.zincir(o, k, this.ana);
    o.start(t); o.stop(t + sure + 0.05);
  }
  vurus(ad, g = 1) {
    if (!this.ctx || this.dur) return;
    if (ad === 'kamci') { this.gurultu('highpass', 2400, 0.7, 0.14 * g, 0.09); this.gurultu('highpass', 3200, 0.7, 0.32 * g, 0.035, 0.11); }
    else if (ad === 'kaza') { this.ton('sine', 85, 30, 0.9 * g, 0.6); this.gurultu('lowpass', 900, 0.5, 0.7 * g, 0.45); for (let i = 0; i < 4; i++) this.gurultu('bandpass', 900 + Math.random() * 900, 2, 0.5 * g, 0.07, 0.05 + Math.random() * 0.45); }
    else if (ad === 'teker') { this.ton('sine', 130, 55, 0.5 * g, 0.16); this.gurultu('bandpass', 520, 1, 0.45 * g, 0.12); }
    else if (ad === 'surtme') this.gurultu('bandpass', 1400, 1.2, 0.22 * g, 0.22);
    else if (ad === 'davul') this.ton('sine', 150, 55, 0.5 * g, 0.22);
    else if (ad === 'boru' || ad === 'bitis') { const n = ad === 'boru' ? [392, 523.3, 659.3, 784] : [523.3, 659.3, 784, 1046.5, 784, 1046.5]; n.forEach((f, i) => { const son = i === n.length - 1, s = son ? 0.75 : 0.2; this.ton('sawtooth', f, f, 0.24 * g, s, i * 0.17, 1900); this.ton('sawtooth', f * 1.006, f * 1.006, 0.16 * g, s, i * 0.17, 1500); }); }
  }
  guncelle(y, ekipler, cosku, dt) {
    if (!this.ctx || this.dur || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime, b = y.B[0], hz = Math.min(1, b.v / F.VMAX), kos = b.durum !== 'kaza', ayar = (p, v, s = 0.08) => p.setTargetAtTime(v, t, s);
    ayar(this.kal.gain, 0.18 + 0.75 * cosku + 0.05 * hz, 0.3);
    ayar(this.tek.gain, kos ? 0.20 * hz : 0); ayar(this.kay.gain, kos ? Math.min(0.3, Math.abs(b.u) * 0.09) : 0);
    ayar(this.nalG.gain, 0.7 * yumus(2.2, 5.5, b.v) * (0.5 + 0.5 * hz)); ayar(this.nalK.playbackRate, (1.55 + 0.95 * hz) / 2, 0.1);
    let enY = 99, vR = 0; for (let i = 1; i < 4; i++) { const r = y.B[i]; if (r.durum === 'kaza') continue; const d = Math.hypot(r.x - b.x, r.z - b.z); if (d < enY) { enY = d; vR = r.v; } }
    ayar(this.nalG2.gain, 0.5 * yumus(2.2, 5.5, vR) * Math.max(0, 1 - enY / 45)); ayar(this.nalK2.playbackRate, (1.55 + 0.95 * Math.min(1, vR / F.VMAX)) / 2 * 1.08, 0.1);
    for (const e of b.olay) { if (e === 'basla') this.vurus('boru'); else if (e === 'carpma') this.vurus('kaza', 0.8); else if (e !== 'yorgun') this.vurus(e); }
    for (let i = 1; i < 4; i++) { const r = y.B[i], d = Math.hypot(r.ax - b.ax, r.az - b.az); if (d < 50) for (const e of r.olay) if (e === 'kaza' || e === 'teker' || e === 'kamci') this.vurus(e, 0.6 * (1 - d / 50)); }
    const sn = y.durum === 'geri' ? Math.ceil(y.geri) : 0; if (sn !== this.sonSn) { this.sonSn = sn; if (sn >= 1 && sn <= 3) this.vurus('davul'); }
  }
}
