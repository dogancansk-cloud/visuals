// ---- ses: hepsi tarayıcıda üretilir, dosya yok ----
const AU={c:null,on:store.get('snd',true),mu:store.get('mus',true),last:{},nt:0,st:0};
function auInit(){if(AU.c){if(AU.c.state==='suspended')AU.c.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{const c=AU.c=new A(),cp=c.createDynamicsCompressor();cp.connect(c.destination);AU.m=c.createGain();AU.m.gain.value=AU.on?.8:0;AU.m.connect(cp);AU.g=c.createGain();AU.g.gain.value=AU.mu?.3:0;AU.g.connect(cp);
 const n=AU.nb=c.createBuffer(1,c.sampleRate,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.nt=c.currentTime+.2}catch(e){AU.c=null}}
function env(g,t,a,p,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function osc(ty,f0,f1,t,d,p,out,a){const c=AU.c,o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+d);env(g,t,a||.004,p,d);o.connect(g).connect(out||AU.m);o.start(t);o.stop(t+d+.1)}
function noi(ty,f0,f1,q,t,d,p,out){const c=AU.c,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.nb;s.loop=true;f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);env(g,t,.003,p,d);s.connect(f).connect(g).connect(out||AU.m);s.start(t,Math.random()*.8);s.stop(t+d+.1)}
const GAP={arrow:.05,hit:.05,clang:.08,thud:.09,bite:.12,gold:.1,die:.05,drum:.2,boom:.06,blast:.06};
const SF={
 arrow:t=>noi('bandpass',2600,900,2,t,.09,.16),hit:t=>{noi('lowpass',1400,300,1,t,.06,.18)},
 clang:t=>{const f=rnd(1500,2300);osc('triangle',f,f*.97,t,.14,.1);osc('square',f*1.51,f*1.48,t,.07,.025);noi('highpass',4000,3000,1,t,.04,.08)},
 thud:t=>{osc('sine',150,70,t,.1,.25);noi('lowpass',700,200,1,t,.08,.14)},bite:t=>noi('bandpass',900,380,4,t,.13,.3),
 boom:t=>{osc('sine',150,42,t,.38,.65);noi('lowpass',1500,160,.8,t,.34,.5)},blast:t=>{osc('sine',95,34,t,.4,.5);noi('lowpass',900,90,.8,t,.45,.42)},
 drum:t=>{osc('sine',120,52,t,.3,.55);noi('lowpass',420,120,1,t,.1,.25);osc('sine',150,64,t+.16,.2,.32)},
 die:t=>{osc('square',300,90,t,.11,.05);noi('lowpass',900,200,1,t,.1,.12)},coin:t=>{osc('sine',1320,1320,t,.08,.07);osc('sine',1760,1760,t+.06,.14,.07)},gold:t=>SF.coin(t),
 build:t=>{for(const d of[0,.11,.22]){osc('triangle',220,140,t+d,.07,.3);noi('bandpass',1800,900,2,t+d,.05,.22)}},up:t=>{SF.build(t);[587,740,880,1175].forEach((f,i)=>osc('triangle',f,f,t+.22+i*.07,.18,.13))},sell:t=>{SF.coin(t);SF.coin(t+.12)},
 wave:t=>{for(const[f,d,l]of[[196,0,.28],[294,.3,.7]])for(const k of[1,1.005,2])osc('sawtooth',f*k,f*k,t+d,l,k===2?.03:.08,0,.05)},boss:t=>{osc('sawtooth',70,45,t,1.2,.3,0,.15);noi('lowpass',300,80,1,t,1.2,.4)},
 new:t=>{osc('triangle',440,440,t,.1,.12);osc('triangle',587,587,t+.1,.2,.12)},leak:t=>{osc('sawtooth',260,120,t,.35,.16);osc('sine',120,60,t,.35,.4)},slam:t=>{osc('sine',90,26,t,.7,.8);noi('lowpass',600,60,.7,t,.7,.6)},
 spin:t=>{for(const d of[0,.13,.26,.4])noi('bandpass',900,3200,3,t+d,.14,.35);osc('triangle',1900,1700,t+.3,.25,.1)},rain:t=>{for(let i=0;i<10;i++)noi('bandpass',3000,900,2,t+i*.07,.1,.12)},
 go:t=>osc('sine',620,520,t,.05,.08),tap:t=>osc('triangle',520,420,t,.05,.12),no:t=>{osc('square',170,150,t,.09,.07);osc('square',140,120,t+.1,.12,.07)},hdead:t=>osc('sawtooth',330,90,t,.7,.14),hback:t=>{[392,523,659].forEach((f,i)=>osc('triangle',f,f,t+i*.09,.2,.13))},
 win:t=>{[392,392,523,659,523,659,784].forEach((f,i)=>{for(const k of[1,1.004,.5])osc('sawtooth',f*k,f*k,t+[0,.16,.32,.5,.68,.86,1.04][i],i===6?1.1:.17,.06,0,.02)});for(let i=0;i<7;i++)SF.drum(t+i*.17)},lose:t=>{[392,370,311,196].forEach((f,i)=>osc('sawtooth',f,f*.98,t+i*.3,i===3?1:.3,.1,0,.03))}};
function sfx(k){if(!AU.c||!AU.on||!SF[k])return;const t=AU.c.currentTime;if(t-(AU.last[k]||-9)<(GAP[k]||.02))return;AU.last[k]=t;SF[k](t+.001)}
// mehter havasında özgün bir döngü: hicaz dizisi, 4/4, 16 ölçü
const HZ={d:293.66,e:311.13,f:369.99,g:392,a:440,b:466.16,c:523.25,D:587.33,E:622.25};
const MEL=['d3 e1 f2 g2','a4 g2 f2','g2 f1 e1 f2 e2','d6 .2','a3 b1 a2 g2','f2 g2 a4','b2 a1 g1 f2 e2','d6 .2','.8','.8','D3 c1 b2 a2','b4 a2 g2','a2 g1 f1 g2 f2','e6 .2','f2 g1 a1 g2 e2','d6 .2'];
const SEQ=[];{let p=0;for(const m of MEL)for(const n of m.split(' ')){const l=+n.slice(1);if(n[0]!=='.')SEQ.push([p,HZ[n[0]],l]);p+=l}}
function musTick(){const c=AU.c;if(!c||!AU.mu||document.hidden)return;const S8=.27;if(AU.nt<c.currentTime-.5)AU.nt=c.currentTime+.05;while(AU.nt<c.currentTime+.35){const s=AU.st%128,b=s%8,t=AU.nt;
 if(b===0||b===3)osc('sine',105,48,t,.32,.6,AU.g);if(b===4){osc('sine',105,48,t,.3,.5,AU.g)}if(b===2||b===6||b===7)noi('bandpass',1900,1300,2.5,t,.05,b===6?.3:.2,AU.g);if(b===4&&(s>>3)%4===3)noi('highpass',5200,4200,.6,t,.5,.12,AU.g);
 for(const n of SEQ)if(n[0]===s){const d=n[2]*S8*.94,o=c.createOscillator(),o2=c.createOscillator(),v=c.createOscillator(),vg=c.createGain(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o2.type='square';f.type='bandpass';f.frequency.value=1500;f.Q.value=.8;v.frequency.value=5.6;vg.gain.value=n[1]*.011;v.connect(vg);vg.connect(o.frequency);o.frequency.setValueAtTime(n[1]*.96,t);o.frequency.linearRampToValueAtTime(n[1],t+.05);o2.frequency.value=n[1]/2;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.2,t+.03);g.gain.setValueAtTime(.17,t+d*.7);g.gain.linearRampToValueAtTime(.0001,t+d);const g2=c.createGain();g2.gain.value=.25;o.connect(f);o2.connect(g2).connect(f);f.connect(g).connect(AU.g);for(const x of[o,o2,v]){x.start(t);x.stop(t+d+.05)}}
 AU.nt+=S8;AU.st++}}
setInterval(()=>{try{musTick()}catch(e){console.warn('müzik',e)}},120);
function setSnd(v){AU.on=v;store.set('snd',v);if(AU.m)AU.m.gain.value=v?.8:0}
function setMus(v){AU.mu=v;store.set('mus',v);if(AU.g)AU.g.gain.value=v?.3:0}
