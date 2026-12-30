import { F } from './fizik.js';
import { N } from './yaris.js';
import { SURUM } from './yukle.js';
import { duvarUzak } from './olcu.js';

// Sesler: hepsi gerçek kayıt (public/ses/*.mp3; kaynaklar lisanslar.txt'te). Kalabalık, nal, teker, kumda kayma, kamçı, çarpışma, boru.
// Döngüler (kalabalık, nal, teker…) hıza ve uzaklığa göre açılır; tek vuruşlar olaylardan (b.olay, b.vurus, enkaz parçaları) tetiklenir.
const clamp = (x, a, b) => Math.min(Math.max(x, a), b), yum = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, r = Math.random, sec = a => a[Math.floor(r() * a.length)];
const ANA = 0.85;
const GRUP = { kamci: ['kamci1', 'kamci2', 'kamci3'], kir: ['kir1', 'kir2', 'kir3', 'kir4', 'kir5'], vur: ['vur1', 'vur3', 'vur4'], tahta: ['tahta1', 'tahta2', 'tahta3', 'tahta4', 'catir1', 'catir2'],
  kisne: ['kisne1', 'kisne3', 'kisne4'], pufla: ['pufla1', 'pufla2', 'pufla3'], dusme: ['dusme1', 'dusme2', 'dusme3'], gicirti: ['gicirti1', 'gicirti2', 'gicirti3', 'gicirti4'], ooo: ['ooo1', 'ooo2'], dalga: ['dalga1', 'dalga2', 'dalga3', 'dalga4', 'dalga5'] };
const DN = { x: 0, z: 0, set(x, y, z) { this.x = x; this.z = z; } }, kar = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); }, gur = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return kar(i) * (1 - u) + kar(i + 1) * u; };      // 0..1 yumuşak rastgele

export class Ses {
  constructor(sessiz) { this.acik = !sessiz; this.ctx = null; this.dur = false; this.T = {}; this.L = null; this.hazir = false; this.d = null; this.bekle = new Float32Array(N); this.sn = 9; this.atT = 1; this.cosT = 0; this.kayit = null; this.sonDalga = -1; this.sifirla(); }
  /** Dosyaları indirir ve çözer; döngüleri başlatır. Tarayıcı ilk tuşa kadar sesi bekletir (uyan). */
  async yukle() {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}       // iPhone: sessiz anahtarı açıkken de çalsın (oyunun kendi ses düğmesi var)
    const c = this.ctx = new AC({ latencyHint: 'interactive' }); this.L = await (await fetch('ses/liste.json' + SURUM)).json();
    await Promise.all(Object.keys(this.L).map(async ad => { const ab = await (await fetch('ses/' + ad + '.mp3' + SURUM)).arrayBuffer(); this.T[ad] = await new Promise((res, rej) => c.decodeAudioData(ab, res, rej)); }));
    // ana yol: gruplar → ana → sınırlayıcı → çıkış
    this.ana = c.createGain(); this.ana.gain.value = this.acik ? ANA : 0; const s = c.createDynamicsCompressor(); s.threshold.value = -9; s.knee.value = 6; s.ratio.value = 8; s.attack.value = 0.003; s.release.value = 0.22;
    this.olcer = c.createAnalyser(); this.olcer.fftSize = 8192; this.ana.connect(s); s.connect(c.destination); s.connect(this.olcer); this.cikis = s;
    const grup = g => { const n = c.createGain(); n.gain.value = g; n.connect(this.ana); return n; };
    this.g = { kal: grup(1), at: grup(1), arb: grup(1), vur: grup(1.25), isr: grup(1) };
    const dongu = (ad, hedef, o = {}) => {
      const k = c.createBufferSource(), g = c.createGain(), b = this.L[ad]; k.buffer = this.T[ad]; k.loop = true; k.loopStart = b.bas; k.loopEnd = b.son; g.gain.value = 0; let son = g;
      const d = { k, g, p: null, f: null, kz: Math.pow(10, (-22 - b.rms) / 20) };       // kz: kayıtların düzeyini eşitler
      if (o.suz) { d.f = c.createBiquadFilter(); d.f.type = 'lowpass'; d.f.frequency.value = 18000; son.connect(d.f); son = d.f; }
      if (o.pan !== undefined) { d.p = c.createStereoPanner(); d.p.pan.value = o.pan; son.connect(d.p); son = d.p; }
      k.connect(g); son.connect(hedef); k.start(0, b.bas + r() * (b.son - b.bas)); return d;
    };
    const D = this.d = { ugultu: dongu('ugultu', this.g.kal), cosku: dongu('cosku', this.g.kal), tribun: dongu('tribun', this.g.kal, { pan: 0, suz: true }), tribun2: dongu('tribun2', this.g.kal, { pan: 0, suz: true }), tempo: dongu('tempo', this.g.kal, { pan: 0 }), nalL: dongu('nal', this.g.at, { pan: -0.25 }), nalR: dongu('nal3', this.g.at, { pan: 0.3 }), suru: dongu('suru', this.g.at),
      teker: dongu('teker', this.g.arb, { suz: true }), kayma: dongu('kayma', this.g.arb), surukle: dongu('surukle', this.g.arb), rakip: [] };
    // aynı kayıt üst üste binince nal sesi makine sesine döner: her rakip başka bir atın kaydıyla, başka hızda koşar
    for (let i = 1; i < N; i++) D.rakip.push(dongu(i % 2 ? 'nal2' : 'nal3', this.g.at, { pan: 0, suz: true }));
    D.tempo.k.playbackRate.value = 0.76;
    this.hazir = true; if (c.state === 'suspended' && !this.dur) c.resume().catch(() => {});
  }
  uyan() { if (this.ctx && this.ctx.state !== 'running' && !this.dur) this.ctx.resume().catch(() => {}); }
  sifirla() { this.sn = 9; this.bekle.fill(0); this.yer = -1; this.aday = -1; this.adayT = 0; this.srT = 0; this.gecT = 0; this.on = -1; this.canT = 14; }
  /** Tribünden bir coşku dalgası (aynısı üst üste gelmez). */
  dalga(g, sonra = 0, art = 0.4) { let i; do i = Math.floor(r() * 5); while (i === this.sonDalga); this.sonDalga = i; this.cal(GRUP.dalga[i], { g, grup: 'kal', hiz: 0.95 + r() * 0.1, sonra }); this.cosT = Math.min(1, this.cosT + art); }
  seviye() { if (!this.hazir) return null; const d = new Float32Array(8192); this.olcer.getFloatTimeDomainData(d); let k = 0, t = 0; for (const v of d) { k += v * v; t = Math.max(t, Math.abs(v)); } return { rms: +(10 * Math.log10(k / d.length + 1e-12)).toFixed(1), tepe: +(20 * Math.log10(t + 1e-9)).toFixed(1), durum: this.ctx.state }; }
  sessizDegis() { this.acik = !this.acik; if (this.ana) this.ana.gain.setTargetAtTime(this.acik ? ANA : 0, this.ctx.currentTime, 0.05); return !this.acik; }
  durdur(v) { this.dur = v; if (this.ctx) (v ? this.ctx.suspend() : this.ctx.resume()).catch(() => {}); }
  /** Çıkan sesi sn saniye kaydeder (deneme için): tek kanal Float32Array ve örnekleme hızı. */
  kaydet(sn) {
    const c = this.ctx, n = c.createScriptProcessor(4096, 2, 1), P = [], sus = c.createGain(); sus.gain.value = 0; let top = 0; this.cikis.connect(n); n.connect(sus); sus.connect(c.destination);
    return new Promise(res => { n.onaudioprocess = e => { const a = e.inputBuffer.getChannelData(0), b = e.inputBuffer.getChannelData(1), m = new Float32Array(a.length); for (let i = 0; i < a.length; i++) m[i] = (a[i] + b[i]) / 2; P.push(m); top += m.length;
      if (top >= sn * c.sampleRate) { n.onaudioprocess = null; this.cikis.disconnect(n); n.disconnect(); const o = new Float32Array(top); let k = 0; for (const p of P) { o.set(p, k); k += p.length; } res({ hiz: c.sampleRate, veri: Array.from(o.subarray(0, Math.floor(sn * c.sampleRate)), v => Math.round(v * 32767)) }); } }; });
  }
  /** Tek vuruş. o: { g (düzey), hiz (çalma hızı), x, z (yer: uzaklığa göre kısılır, yöne göre sağa-sola kayar), sonra (sn gecikme), grup } */
  cal(ad, o = {}) {
    if (!this.hazir || !this.T[ad]) return;
    const c = this.ctx, k = c.createBufferSource(), g = c.createGain(), L = this.L[ad]; let duzey = (o.g ?? 1) * clamp(Math.pow(10, (-21 - L.rms) / 20), 0.2, 1.5), pan = 0;
    if (o.x !== undefined && this.kam) { const dx = o.x - this.kam.x, dz = o.z - this.kam.z, u = Math.hypot(dx, dz); duzey *= 9 / (9 + u); pan = clamp((dx * this.sag.x + dz * this.sag.z) / Math.max(u, 4) * 0.8, -0.8, 0.8); }
    if (duzey < 0.012) return;
    k.buffer = this.T[ad]; k.playbackRate.value = o.hiz ?? 0.94 + r() * 0.12; g.gain.value = duzey; k.connect(g);
    if (pan !== 0) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(this.g[o.grup || 'vur']); } else g.connect(this.g[o.grup || 'vur']);
    k.start(c.currentTime + (o.sonra || 0));
  }
  /** Her karede: döngülerin düzeyi ve hızı; olaylardan tek vuruşlar. kamera: THREE kamerası. menu: ana sayfadaki ağır çekim yarış; yalnız tribün duyulur. */
  guncelle(y, E, cosku, dt, kamera, menu = false) {
    if (!this.hazir || this.dur) return;
    const c = this.ctx, t = c.currentTime, D = this.d, B = y.B, b = B[0], kp = kamera.position, ayar = (p, v, tau = 0.08) => p.setTargetAtTime(v, t, tau);
    const e = kamera.matrixWorld.elements; this.kam = kp; this.sag = { x: e[0], z: e[2] };
    const kos = y.durum !== 'geri', oyunda = !menu && b.durum !== 'kaza';
    // kalabalık: uğultu hep var; coşku arttıkça tezahürat yükselir. Olaylar (geçiş, kaza, önde geçiş, son tur, bitiş) coşkuyu birden yükseltir, sonra yavaş söner
    this.cosT = Math.max(0, this.cosT - dt * 0.16); const cs = clamp(cosku + this.cosT, 0, 1);
    ayar(D.ugultu.g.gain, 0.42 - 0.12 * cs, 0.4); ayar(D.cosku.g.gain, 0.10 + 0.95 * Math.pow(cs, 1.25), 0.4);
    // yakındaki tribün: duvara yaklaştıkça tek tek sesler (bağırış, el çırpma, ıslık) belirginleşir; önünden geçtikçe bölükten bölüğe değişir. Karşı tribün öbür yandan gelir.
    { const uz = Math.max(2, duvarUzak(kp.x, kp.z, DN)), yn = clamp(-(DN.x * this.sag.x + DN.z * this.sag.z), -1, 1), bol = 0.7 + 0.6 * gur(kp.z / 24 + (kp.x > 0 ? 40 : 0)), ya = 11 / (11 + uz), ka = 11 / (11 + Math.max(10, 80 - uz)), c1 = 0.35 + 0.9 * cs;
      ayar(D.tribun.g.gain, 1.15 * c1 * ya * bol, 0.15); ayar(D.tribun.p.pan, yn * 0.7, 0.15); ayar(D.tribun.f.frequency, 3500 + 14000 * ya, 0.2);
      ayar(D.tribun2.g.gain, 1.6 * c1 * ka, 0.2); ayar(D.tribun2.p.pan, -yn * 0.7, 0.15); ayar(D.tribun2.f.frequency, 2600 + 6000 * ka, 0.2);
      // tempo: kapılarda beklerken ve son turda tribün hep birlikte el çırpar
      ayar(D.tempo.g.gain, !kos && y.geri < 9 ? 0.55 : kos && oyunda && b.durum === 'yaris' && y.lider >= y.turlar - 1 ? 0.30 * (0.5 + bol) : 0, 0.5); ayar(D.tempo.p.pan, yn * 0.35, 0.3); }
    // sıra değişimleri: oyuncunun yeni yeri biraz tutununca tribün karşılık verir; öndekiler yer değiştirince de
    this.gecT -= dt; this.srT -= dt;
    this.canT -= dt; if (kos && this.canT <= 0) { this.canT = 8 + r() * 8; if (this.gecT < -4 && b.durum !== 'kaza') this.dalga(0.30 + 0.25 * r(), 0, 0.12); }      // arada bir kendiliğinden yükselen ses
    if (kos && !menu && this.srT <= 0) {
      this.srT = 0.2; const s = y.sira(), yer = s.indexOf(0);
      if (yer !== this.aday) { this.aday = yer; this.adayT = 0; } else this.adayT += 0.2;
      if (this.adayT >= 0.8 && yer !== this.yer) { if (this.yer >= 0 && yer < this.yer && b.durum === 'yaris' && y.sure > 7 && this.gecT <= 0) { this.dalga(yer === 0 ? 1.0 : 0.72, 0, yer === 0 ? 0.6 : 0.4); this.gecT = 3.5; } this.yer = yer; }
      if (this.on >= 0 && s[0] !== this.on && s[0] !== 0 && y.sure > 14 && this.gecT <= 0 && y.bitis.length === 0) { this.dalga(0.42, 0, 0.2); this.gecT = 5; } this.on = s[0];
    }
    // oyuncunun atları: iki ayrı atın nal kaydı (sağda ve solda) + sürü gümbürtüsü (hızı değişmez: hızlanınca pervane sesine döner)
    const hz = Math.min(1, b.v / F.VMAX), kosu = oyunda ? yum(1.0, 7.5, b.v) : 0, oran = (1.55 + 0.95 * hz) / 2.13;
    ayar(D.nalL.g.gain, 0.85 * kosu * D.nalL.kz); ayar(D.nalR.g.gain, 0.5 * kosu * D.nalR.kz); ayar(D.nalL.k.playbackRate, oran); ayar(D.nalR.k.playbackRate, oran * 1.07); ayar(D.suru.k.playbackRate, 0.97 + 0.05 * hz);
    // araba: teker tıkırtısı hızla, kum hışırtısı kaymayla, tahta iniltisi sürtünmeyle
    const kay = oyunda ? Math.min(1, Math.abs(b.u) / 3.2) : 0;
    ayar(D.teker.g.gain, oyunda ? 0.10 * yum(0.5, 11, b.v) : 0); ayar(D.teker.k.playbackRate, 0.72 + 0.4 * hz); ayar(D.teker.f.frequency, 1500 + 2500 * hz);
    ayar(D.kayma.g.gain, oyunda ? 0.07 * hz + 0.55 * kay : 0, 0.05);
    // oyuncunun enkazı kumda sürüklenirken
    let sur = 0; const U = E && E.birim[0]; if (U && U.govde) { const w = U.govde.body.linvel(), q = U.govde.body.translation(); if (q.y < 1.3) sur = Math.min(1, Math.hypot(w.x, w.z) / 8); }
    // aynı kayıt arabanın duvara, metaya ya da rakibe sürtünmesinde de duyulur (daha hızlı çalınır)
    const surt = oyunda ? b.kay : 0; ayar(D.surukle.g.gain, Math.max(0.7 * sur, 0.65 * surt), 0.04); ayar(D.surukle.k.playbackRate, surt > 0.05 ? 1.2 + 0.25 * hz : 1, 0.05);
    if (surt > 0.3 && r() < dt * 5) this.cal(sec(GRUP.gicirti), { g: 0.3 + 0.3 * surt });
    // rakipler: her birinin nalı uzaklığa göre; hepsinin toplamı uzaktan sürü gümbürtüsü
    let top = 0, px = 0;
    for (let i = 1; i < N; i++) {
      const d = B[i], R = D.rakip[i - 1], dx = d.x - kp.x, dz = d.z - kp.z, u = Math.hypot(dx, dz), ko = !menu && d.durum !== 'bekle' && (d.durum !== 'kaza' || d.at === 'bosta') ? yum(1.0, 7.5, d.v) : 0, yak = 7 / (7 + u), g = ko * yak;
      const pan = clamp((dx * this.sag.x + dz * this.sag.z) / Math.max(u, 4) * 0.85, -0.85, 0.85);
      R.hedef = g; ayar(R.k.playbackRate, (1.55 + 0.95 * Math.min(1, d.v / F.VMAX)) / 2.13 * (0.90 + 0.035 * i)); ayar(R.p.pan, pan, 0.1); ayar(R.f.frequency, clamp(14000 * yak * 2.2, 900, 16000), 0.1);
      top += g; px += pan * g;
    }
    // yalnız en yakın üç rakibin nalı ayrı duyulur; ötekiler uzak gümbürtüye karışır
    const sirali = D.rakip.map(R => R.hedef).sort((p, q) => q - p), esik = sirali[2] ?? 0; for (const R of D.rakip) ayar(R.g.gain, R.hedef >= esik ? 0.85 * R.hedef * R.kz : 0, 0.15);
    // sürü gümbürtüsü: oyuncunun dört atı ve yakındaki rakipler
    ayar(D.suru.g.gain, Math.min(0.6, 0.38 * kosu * (0.6 + 0.4 * hz) + 0.2 * top), 0.15);
    if (menu) return;
    // --- olaylar
    if (!kos) {                                     // kapılarda bekleyiş: atlar solur, kişner; son üç saniyede boru
      const sn = Math.ceil(y.geri); if (sn !== this.sn) { this.sn = sn; if (sn === 3) this.cal('boru2', { g: 0.55, grup: 'isr', hiz: 1 }); }
      this.atT -= dt; if (this.atT <= 0) { this.atT = 0.7 + r() * 1.6; const d = B[Math.floor(r() * N)]; this.cal(r() < 0.3 ? sec(GRUP.kisne) : r() < 0.6 ? 'soluk' : sec(GRUP.pufla), { g: 0.5, x: d.x, z: d.z }); }
    }
    for (let i = 0; i < N; i++) {
      const d = B[i], ben = i === 0, yer = { x: d.x, z: d.z }; this.bekle[i] -= dt;
      for (const o of d.olay) {
        if (o === 'kamci') this.cal(sec(GRUP.kamci), { g: ben ? 0.75 : 0.9, ...(ben ? {} : yer) });
        else if (o === 'basla' && ben) { this.cal('boru1', { g: 0.8, grup: 'isr', hiz: 1 }); this.cal('kukreme', { g: 0.8, grup: 'kal', hiz: 1, sonra: 0.15 }); this.cal('sevinc1', { g: 0.7, grup: 'kal', hiz: 1, sonra: 0.5 }); this.cosT = 0.8;
          for (let k = 0; k < 4; k++) this.cal('kapi', { g: 0.9, x: d.x + (k - 1.5) * 6, z: d.z, sonra: k * 0.03, hiz: 0.9 + k * 0.05 }); this.cal('mandal', { g: 0.7 }); this.cal(sec(GRUP.kisne), { g: 0.6, sonra: 0.25 }); }
        else if (o === 'kaza') {                    // kırılan araba, düşen sürücü, ürken atlar, kalabalığın tepkisi
          const xz = { x: d.ax, z: d.az }, kt = d.kaza.tur;
          this.cal('buyukkir', { g: 1.0, ...xz, hiz: 0.9 + r() * 0.2 }); this.cal(sec(GRUP.kir), { g: 1.0, ...xz }); this.cal(sec(GRUP.kir), { g: 0.8, ...xz, sonra: 0.09 }); this.cal('yikim', { g: 0.8, ...xz, sonra: 0.28 });
          this.cal(sec(GRUP.dusme), { g: 0.8, ...xz, sonra: 0.55 }); this.cal(sec(GRUP.kisne), { g: 0.9, ...yer, sonra: 0.15 }); if (kt === 'cakildi' || kt === 'enkaz' || kt === 'atdustu') { this.cal('vur1', { g: 1, ...yer, hiz: 0.7 }); this.cal(sec(GRUP.kisne), { g: 0.8, ...yer, sonra: 0.5, hiz: 0.9 }); }
          const u = Math.hypot(d.ax - kp.x, d.az - kp.z), yakin = ben ? 1 : 30 / (30 + u); this.cal(sec(GRUP.ooo), { g: 0.9 * yakin, grup: 'kal', hiz: 1, sonra: 0.35 }); this.dalga(0.85 * yakin, 0.9, 0.7 * yakin);
        } else if (o === 'tekerKoptu') { this.cal('kir4', { g: 1, ...yer }); this.cal('catir2', { g: 1, ...yer, sonra: 0.05 }); }
        else if (o === 'tokezle') { this.cal(sec(GRUP.pufla), { g: 0.8, ...yer }); this.cal('vur4', { g: 0.5, ...yer }); }
        else if (o === 'tur' && d.tur === y.lider && y.bitis.length === 0 && d.tur > 0 && y.B.every(q => q === d || q.tur < d.tur)) { this.dalga(ben ? 0.8 : 0.5, 0, ben ? 0.45 : 0.3); if (d.tur === y.turlar - 1) { this.cal('boru2', { g: 0.6, grup: 'isr', hiz: 1 }); this.cosT = Math.min(1, this.cosT + 0.4); } }      // öndeki araba locanın önünden geçti; son turda boru
        else if (o === 'bitis') { if (d.yer === 1) { this.cal('boru3', { g: 0.5, grup: 'isr', hiz: 1 }); this.cal('kukreme', { g: 0.9, grup: 'kal', hiz: 1 }); this.cosT = 1; } if (ben) { if (d.yer === 1) { this.cal('sevinc1', { g: 1, grup: 'kal', hiz: 1, sonra: 0.2 }); this.cal('sevinc2', { g: 0.8, grup: 'kal', hiz: 1, sonra: 1.6 }); } else if (d.yer <= 3) this.dalga(0.8, 0.1, 0.5); this.cal('alkis', { g: d.yer <= 3 ? 0.8 : 0.5, grup: 'kal', hiz: 1, sonra: 0.6 }); } }
        else if (o === 'yorgun' && ben) this.cal(sec(GRUP.pufla), { g: 0.9 });
      }
      for (const v of d.vurus) {                    // değmeler: [tür, sertlik (m/sn), x, z]
        if (this.bekle[i] > 0 && v[1] < 2.5) continue; this.bekle[i] = 0.11;
        const g = clamp(v[1] / 3.5, 0.15, 1.3) * (ben ? 1 : 1.2), xz = { x: v[2], z: v[3] };
        if (v[0] === 'at') { this.cal(sec(GRUP.dusme), { g: g * 0.6, ...xz, hiz: 1.1 }); if (v[1] > 1.6) this.cal(sec(GRUP.pufla), { g: 0.6, ...xz }); }
        else if (v[0] === 'teker') { this.cal(sec(GRUP.tahta), { g, ...xz }); this.cal(sec(GRUP.kir), { g: g * 0.5, ...xz, sonra: 0.03 }); }
        else if (v[0] === 'duvar' || v[0] === 'meta') { this.cal(sec(['vur2', 'vur1']), { g, ...xz }); this.cal(sec(GRUP.tahta), { g: g * 0.8, ...xz, sonra: 0.02 }); }
        else if (v[0] === 'inis') { this.cal('vur3', { g: g * 0.8, ...xz, hiz: 0.8 }); this.cal(sec(GRUP.gicirti), { g: g * 0.7, ...xz, sonra: 0.04 }); }
        else { this.cal(sec(GRUP.vur), { g, ...xz }); if (v[1] > 1.5) this.cal(sec(GRUP.tahta), { g: g * 0.7, ...xz, sonra: 0.03 }); }
      }
      // tıkırtı: hızlı giden arabanın tahtası ara ara gıcırdar
      if (ben && oyunda && b.v > 6 && r() < dt * (0.35 + Math.abs(b.u) * 0.5)) this.cal(sec(GRUP.gicirti), { g: 0.22 + 0.2 * kay });
    }
    if (E) for (const p of E.parca) if (p.vur > 0) {                 // enkaz parçaları yere ya da duvara vurunca
      const q = p.body.translation(), g = clamp(p.vur / 6, 0.12, 1), xz = { x: q.x, z: q.z };
      if (p.tip === 'govde') { this.cal(sec(GRUP.vur), { g, ...xz, hiz: 0.8 }); this.cal(sec(GRUP.kir), { g: g * 0.7, ...xz, sonra: 0.02 }); } else if (p.tip === 'surucu') this.cal(sec(GRUP.dusme), { g, ...xz }); else this.cal(sec(GRUP.tahta), { g: g * (p.tip === 'teker' ? 1 : 0.6), ...xz });
    }
  }
}
