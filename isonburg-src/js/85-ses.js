/* ---------- ses: bütün sesler ve geçici müzik kodla üretilir (ses dosyası yok) ---------- */
var AC=null, OUT=null, SES_KEY='isonburg.ses', ses={fx:1,mu:1}, sndLog={}, sndPlayed={}, sndLast={}, sndAny=-9, noiseBuf=null, ksBuf={};
try{ var _s=JSON.parse(localStorage.getItem(SES_KEY)||'{}'); if(_s.fx===0) ses.fx=0; if(_s.mu===0) ses.mu=0; }catch(e){}
function sesSet(k,v){ ses[k]=v?1:0; try{ localStorage.setItem(SES_KEY,JSON.stringify(ses)); }catch(e){} audioOn(); }
function audioGraph(ac){ // efekt, ortam ve müzik kanalları; sonda sıkıştırıcı (patlamayı önler)
  var o={cmp:ac.createDynamicsCompressor(),fx:ac.createGain(),am:ac.createGain(),mu:ac.createGain()};
  o.cmp.threshold.value=-12; o.cmp.knee.value=10; o.cmp.ratio.value=5; o.cmp.attack.value=0.004; o.cmp.release.value=0.2; o.cmp.connect(ac.destination);
  o.fx.gain.value=0.9; o.am.gain.value=0.6; o.mu.gain.value=0.45; o.fx.connect(o.cmp); o.am.connect(o.cmp); o.mu.connect(o.cmp); return o;
}
function audioOn(){ // tarayıcılar sesi ancak ilk dokunuştan sonra açar
  if(!ses.fx&&!ses.mu){ if(AC&&AC.state==='running'&&!mus.mode) AC.suspend(); return; }
  if(!AC){ var C=window.AudioContext||window.webkitAudioContext; if(!C) return; try{ AC=new C(); OUT=audioGraph(AC); }catch(e){ AC=null; return; } }
  if(AC.state!=='running'&&!document.hidden) try{ AC.resume(); }catch(e){}
}
['pointerdown','touchend','keydown'].forEach(function(n){ window.addEventListener(n,audioOn,true); });
window.addEventListener('click',function(e){ audioOn(); if(e.target&&e.target.closest&&e.target.closest('button')) snd('tap'); },true);
document.addEventListener('visibilitychange',function(){ if(!AC) return; if(document.hidden){ if(AC.state==='running') AC.suspend(); } else audioOn(); });

/* ---- yapı taşları ---- */
function nbuf(){ if(!noiseBuf||noiseBuf.sampleRate!==AC.sampleRate){ var n=AC.sampleRate*2, b=AC.createBuffer(1,n,AC.sampleRate), d=b.getChannelData(0); for(var i=0;i<n;i++) d[i]=Math.random()*2-1; noiseBuf=b; } return noiseBuf; }
function env(g,t,a,d,v){ g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002,v),t+a); g.gain.exponentialRampToValueAtTime(0.0001,t+a+d); }
function tone(dst,t,f,d,v,type,f2,a){ a=a||0.005; var o=AC.createOscillator(), g=AC.createGain(); o.type=type||'sine'; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+a+d); env(g,t,a,d,v); o.connect(g); g.connect(dst); o.start(t); o.stop(t+a+d+0.03); }
function hiss(dst,t,d,v,type,f,q,f2,a){ a=a||0.004; var s=AC.createBufferSource(), fl=AC.createBiquadFilter(), g=AC.createGain(); s.buffer=nbuf(); s.loop=true; fl.type=type||'bandpass'; fl.frequency.setValueAtTime(f,t); if(f2) fl.frequency.exponentialRampToValueAtTime(f2,t+a+d); fl.Q.value=q||0.8; env(g,t,a,d,v); s.connect(fl); fl.connect(g); g.connect(dst); s.start(t,Math.random()*1.5); s.stop(t+a+d+0.03); }
function saw(dst,t,f,d,v,cut,a){ a=a||0.02; var o=AC.createOscillator(), fl=AC.createBiquadFilter(), g=AC.createGain(); o.type='sawtooth'; o.frequency.value=f; fl.type='lowpass'; fl.frequency.value=cut; fl.Q.value=0.6; g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(v,t+a); g.gain.setValueAtTime(v,t+Math.max(a,d-0.07)); g.gain.linearRampToValueAtTime(0.0001,t+d); o.connect(fl); fl.connect(g); g.connect(dst); o.start(t); o.stop(t+d+0.03); }
function panTo(dst,p){ if(!AC.createStereoPanner) return dst; var s=AC.createStereoPanner(); s.pan.value=Math.max(-1,Math.min(1,p)); s.connect(dst); return s; }
function bells(d,t,L,gap,dur,v,type){ L.forEach(function(f,i){ tone(d,t+i*gap,f,dur,v,type||'sine',0,0.004); }); }

/* ---- efektler ---- */
var SFX={
  tap:function(d,t){ tone(d,t,1500,0.035,0.24,'triangle',1050,0.002); },
  place:function(d,t){ tone(d,t,150,0.13,0.55,'sine',62); hiss(d,t,0.07,0.30,'lowpass',900); [0.13,0.25].forEach(function(o){ tone(d,t+o,520,0.045,0.20,'triangle',400,0.002); hiss(d,t+o,0.03,0.22,'bandpass',2400,2); }); },
  stone:function(d,t){ tone(d,t,120,0.10,0.4,'sine',70); hiss(d,t,0.06,0.24,'bandpass',1300,1.2); hiss(d,t+0.05,0.05,0.15,'highpass',3000); },
  demo:function(d,t){ hiss(d,t,0.5,0.5,'lowpass',1500,0.7,220,0.01); tone(d,t,95,0.3,0.4,'sine',42); [0.08,0.17,0.24,0.36].forEach(function(o){ hiss(d,t+o,0.04,0.22,'bandpass',1800+o*3000,2); }); },
  crash:function(d,t){ hiss(d,t,0.8,0.6,'lowpass',1800,0.7,160,0.01); tone(d,t,80,0.5,0.5,'sine',36); [0.1,0.2,0.33,0.5].forEach(function(o){ hiss(d,t+o,0.05,0.25,'bandpass',1500+o*2500,2); tone(d,t+o,240,0.05,0.14,'triangle',130); }); },
  err:function(d,t){ tone(d,t,196,0.08,0.22,'triangle',185); tone(d,t+0.11,147,0.14,0.22,'triangle',139); },
  ok:function(d,t){ bells(d,t,[784,1175],0.09,0.22,0.16,'triangle'); },
  bell:function(d,t){ tone(d,t,784,0.6,0.14,'sine',0,0.004); tone(d,t,1568,0.35,0.05,'sine',0,0.004); tone(d,t,2352,0.2,0.025,'sine',0,0.004); },
  warn:function(d,t){ tone(d,t,440,0.22,0.16,'triangle'); tone(d,t+0.2,349,0.4,0.16,'triangle'); },
  coin:function(d,t){ tone(d,t,1568,0.06,0.15,'triangle',0,0.002); tone(d,t+0.065,2093,0.22,0.15,'triangle',0,0.002); },
  drop:function(d,t){ tone(d,t,330,0.07,0.28,'sine',196); hiss(d,t,0.04,0.2,'bandpass',1500,1.5); },
  chop:function(d,t){ hiss(d,t,0.05,0.38,'bandpass',1700,1.3); tone(d,t,230,0.08,0.32,'triangle',118,0.002); },
  pick:function(d,t){ tone(d,t,2300,0.05,0.16,'triangle',1750,0.002); hiss(d,t,0.04,0.26,'highpass',2800); tone(d,t,180,0.05,0.2,'sine',110); },
  reap:function(d,t){ hiss(d,t,0.16,0.20,'bandpass',3600,0.9,1700,0.03); },
  splash:function(d,t){ hiss(d,t,0.26,0.5,'bandpass',800,0.9,2600,0.01); tone(d,t,480,0.1,0.18,'sine',900); },
  arrow:function(d,t){ hiss(d,t,0.15,0.75,'bandpass',1100,3,4600,0.01); },
  hit:function(d,t){ tone(d,t,170,0.07,0.30,'triangle',92,0.002); hiss(d,t,0.05,0.22,'bandpass',2600,2); },
  clang:function(d,t){ tone(d,t,1244,0.16,0.10,'triangle',1205,0.002); tone(d,t,1865,0.10,0.06,'triangle',0,0.002); hiss(d,t,0.03,0.2,'highpass',4000); },
  bash:function(d,t){ tone(d,t,112,0.13,0.5,'sine',52); hiss(d,t,0.08,0.32,'lowpass',720); },
  horn:function(d,t){ saw(d,t,146.8,0.55,0.22,700,0.08); saw(d,t,147.6,0.55,0.12,500,0.08); saw(d,t+0.6,220,1.3,0.24,820,0.1); saw(d,t+0.6,110,1.3,0.14,500,0.1); },
  win:function(d,t){ bells(d,t,[587,740,880,1175],0.1,0.4,0.17,'triangle'); tone(d,t+0.4,1175,0.7,0.08,'sine'); },
  fanfare:function(d,t){ [[294,0,0.22],[294,0.24,0.22],[440,0.48,0.4],[587,0.95,1.5]].forEach(function(n){ saw(d,t+n[1],n[0],n[2],0.2,1100,0.03); saw(d,t+n[1],n[0]*1.5,n[2],0.07,900,0.03); }); bells(d,t+0.95,[1175,1480,1760],0.12,0.9,0.08); },
  lose:function(d,t){ [[440,0,0.5],[349,0.5,0.5],[294,1.0,1.4]].forEach(function(n){ saw(d,t+n[1],n[0],n[2],0.16,600,0.06); tone(d,t+n[1],n[0]/2,n[2],0.2,'sine',0,0.05); }); },
  mystery:function(d,t){ bells(d,t,[880,1320,1760,2640],0.08,1.0,0.09); bells(d,t+0.02,[884,1326,1766,2650],0.08,1.0,0.05); },
  up:function(d,t){ bells(d,t,[523,659,784,1047],0.07,0.2,0.15,'triangle'); tone(d,t+0.28,2093,0.5,0.05,'sine'); },
  morning:function(d,t){ [[587,0,0.16],[740,0.17,0.16],[880,0.34,0.5]].forEach(function(n){ flute(d,t+n[1],n[0],n[2],0.12); }); },
  owl:function(d,t){ tone(d,t,365,0.2,0.2,'sine',330,0.05); tone(d,t+0.34,335,0.5,0.22,'sine',300,0.06); },
  star:function(d,t){ tone(d,t,2800,0.7,0.12,'sine',700,0.01); bells(d,t+0.7,[1319,1976,2637],0.05,0.9,0.1); }
};
function snd(n,x,y,gap,solo){ // x,y verilirse: yalnız ekrandaysa, yakınlığa göre çalar
  sndLog[n]=(sndLog[n]||0)+1;
  if(!AC||!ses.fx||AC.state!=='running'||!SFX[n]) return; var now=AC.currentTime, v=1, p=0;
  if(gap&&sndLast[n]!==undefined&&now-sndLast[n]<gap) return; if(solo&&now-sndAny<0.12) return;
  if(x!==undefined){ if(G.mode==='demo') return; var q=toScreen(x,y); if(q.x<-30||q.x>W+30||q.y<-30||q.y>H+30) return; v=Math.max(0.12,Math.min(1,(cam.z-0.35)/1.8)); p=(q.x/W-0.5)*1.3; }
  sndLast[n]=now; sndAny=now; sndPlayed[n]=(sndPlayed[n]||0)+1; var g=AC.createGain(); g.gain.value=v; g.connect(p?panTo(OUT.fx,p):OUT.fx); SFX[n](g,now+0.012);
}

/* ---- ortam: gündüz kuşlar, gece cırcır böcekleri ---- */
var ambT=1.5, wasNight=null;
function isNight(){ var p=phase(); return p>0.63&&p<0.955; }
function bird(d,t){ var n=2+((Math.random()*4)|0), f=2500+Math.random()*1900, i; for(i=0;i<n;i++) tone(d,t+i*(0.085+Math.random()*0.05),f*(0.9+Math.random()*0.25),0.06,0.09,'sine',f*(1.1+Math.random()*0.5),0.012); }
function cricket(d,t){ var f=4100+Math.random()*500, i; for(i=0;i<3;i++) tone(d,t+i*0.05,f,0.028,0.075,'sine',0,0.004); }
function ambTick(dt){
  if(!AC||!ses.fx||AC.state!=='running') return; var n=isNight(), t=AC.currentTime+0.02, p=phase();
  if(wasNight===false&&n&&G.mode!=='demo') SFX.owl(OUT.am,t+0.4); wasNight=n;
  ambT-=dt; if(ambT>0) return;
  if(G.mode!=='demo'&&G.waveOn){ ambT=1; return; }
  if(n){ ambT=0.5+Math.random()*0.6; cricket(panTo(OUT.am,Math.random()*1.6-0.8),t); if(Math.random()<0.02) SFX.owl(panTo(OUT.am,Math.random()-0.5),t+0.3); }
  else if(p>0.04&&p<0.57){ ambT=1.4+Math.random()*4.6; bird(panTo(OUT.am,Math.random()*1.6-0.8),t); }
  else ambT=1;
}

/* ---- müzik: re dorian, gündüz lavta ve flüt, gece arp, saldırıda davul ---- */
function mf(m){ return 440*Math.pow(2,(m-69)/12); }
var mus={mode:null,g:null,next:0,bar:0,mel:7,seed:11};
function mr(){ mus.seed=(mus.seed*1103515245+12345)&0x7fffffff; return mus.seed/0x7fffffff; }
function ks(f,dur,ring){ // tel sesi (Karplus-Strong); ring: bir saniye sonra kalan ses
  var sr=AC.sampleRate, key=Math.round(f*10)+'|'+sr+'|'+dur+'|'+ring; if(ksBuf[key]) return ksBuf[key];
  var bl=Math.max(0.1,Math.min(0.5,110/f)), p=Math.max(2,Math.round(sr/f+bl)), n=Math.floor(sr*dur), b=AC.createBuffer(1,n,sr), d=b.getChannelData(0), i, k, s=Math.round(f*7)+1, pk=0, dec=Math.pow(ring,1/f), m=0;
  for(i=0;i<p;i++){ s=(s*1103515245+12345)&0x7fffffff; d[i]=s/0x3fffffff-1; m+=d[i]; } m/=p; for(i=0;i<p;i++) d[i]-=m;
  for(k=0;k<2;k++){ var pv=d[p-1]; for(i=0;i<p;i++){ var c=d[i]; d[i]=(c+pv)*0.5; pv=c; } }
  for(i=p;i<n;i++) d[i]=((1-bl)*d[i-p]+bl*d[i-p+1])*dec;
  for(i=0;i<n;i++) if(Math.abs(d[i])>pk) pk=Math.abs(d[i]);
  var fo=Math.floor(n*0.2); for(i=0;i<n;i++){ d[i]/=pk; if(i>n-fo) d[i]*=(n-i)/fo; if(i<30) d[i]*=i/30; }
  ksBuf[key]=b; return b;
}
function pluck(dst,t,m,v,ring){ var s=AC.createBufferSource(), g=AC.createGain(); s.buffer=ks(mf(m),ring>0.3?3.2:1.8,ring||0.2); g.gain.value=v; s.connect(g); g.connect(dst); s.start(t); }
function flute(dst,t,f,d,v){ var o=AC.createOscillator(), o2=AC.createOscillator(), g=AC.createGain(), g2=AC.createGain(), l=AC.createOscillator(), lg=AC.createGain(); o.frequency.value=f; o2.frequency.value=f*2; g2.gain.value=0.2; l.frequency.value=5.2; lg.gain.setValueAtTime(0,t); lg.gain.linearRampToValueAtTime(f*0.006,t+Math.min(0.45,d));
  l.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency); g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(v,t+0.07); g.gain.setValueAtTime(v,t+Math.max(0.08,d-0.1)); g.gain.linearRampToValueAtTime(0.0001,t+d+0.09); o.connect(g); o2.connect(g2); g2.connect(g); g.connect(dst);
  hiss(dst,t,d*0.8,v*0.12,'bandpass',f*2,2,0,0.05); [o,o2,l].forEach(function(x){ x.start(t); x.stop(t+d+0.14); }); }
function pad(dst,t,m,d,v){ [0,7].forEach(function(iv,i){ var o=AC.createOscillator(), g=AC.createGain(); o.frequency.value=mf(m+iv); g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(i?v*0.5:v,t+0.9); g.gain.setValueAtTime(i?v*0.5:v,t+Math.max(1,d-0.9)); g.gain.linearRampToValueAtTime(0.0001,t+d+0.4); o.connect(g); g.connect(dst); o.start(t); o.stop(t+d+0.45); }); }
function drum(dst,t,v){ tone(dst,t,108,0.17,v,'sine',46,0.003); hiss(dst,t,0.05,v*0.45,'lowpass',420,0.7); }
var CH={d:[50,3,[0,2,4]],g:[55,4,[3,5,0]],c:[48,4,[6,1,3]],a:[45,3,[4,6,1]],f:[53,4,[2,4,6]]};   // kök, üçlü aralığı, dizideki basamaklar
var DOR=[0,2,3,5,7,9,10], DAYP='dgdcdgadfcdafgad', NIGHTP='ddcdfcdd', WARP='ddfc';
function sn(i){ return 62+12*Math.floor(i/7)+DOR[((i%7)+7)%7]; }
function nearCh(i,deg){ var best=i, bd=99, j; for(j=i-3;j<=i+3;j++) if(deg.indexOf(((j%7)+7)%7)>=0){ var q=Math.abs(j-i)+mr()*0.4; if(q<bd){ bd=q; best=j; } } return best; }
var BAR={
  day:function(dst,t,n){ // 6/8, 32 ölçülük döngü
    var e=0.36, k=DAYP[n%16], c=CH[k], r=c[0], P=[r,r+7,r+12,r+12+c[1],r+12,r+7], i, sec=Math.floor(n/8)%4, x=0;
    for(i=0;i<6;i++) pluck(dst,t+i*e,P[i],i===0?0.30:(i===3?0.22:0.17));
    if(n%2===0) pad(dst,t,38,e*12,0.045);
    if(sec===1||sec===3||(sec===2&&n%8>=4)){
      var rh=n%8===7?[6]:[[3,3],[2,1,3],[2,1,2,1],[3,2,1]][(mr()*4)|0];
      rh.forEach(function(len){ var strong=x===0||x===3; mus.mel=n%8===7?nearCh(mus.mel,[0,4]):(strong?nearCh(mus.mel+((mr()*5)|0)-2,c[2]):mus.mel+(mr()<0.5?1:-1)); mus.mel=Math.max(2,Math.min(11,mus.mel)); flute(dst,t+x*e,mf(sn(mus.mel)),len*e*0.9,0.10); x+=len; });
    }
    return e*6;
  },
  night:function(dst,t,n){
    var L=3.2, c=CH[NIGHTP[n%8]], r=c[0], hi=[r+12,r+12+c[1],r+19,r+24], k=1+((mr()*2)|0), i;
    pluck(dst,t,r,0.30,0.5); pluck(dst,t+L*0.5,r+7,0.16,0.5); pad(dst,t,38,L,0.05);
    for(i=0;i<k;i++) pluck(dst,t+L*(0.18+0.3*i+mr()*0.2),hi[(mr()*4)|0],0.13,0.5);
    if(n%4===2) flute(dst,t+L*0.25,mf(sn(nearCh(2+((mr()*4)|0),c[2]))),L*0.6,0.05);
    return L;
  },
  war:function(dst,t,n){ // 4/4
    var b=0.536, c=CH[WARP[(n>>1)%4]], r=c[0]-12, i;
    [0,1.5,2,3,3.5].forEach(function(x,j){ drum(dst,t+x*b,j===0||j===2?0.55:0.34); }); [1,3].forEach(function(x){ hiss(dst,t+x*b,0.04,0.16,'bandpass',1900,2); });
    [0,0,7,0,0,0,7,5].forEach(function(o,j){ saw(dst,t+j*b/2,mf(r+o),b*0.42,0.13,520,0.01); });
    if(n%4===0){ saw(dst,t,mf(57),b,0.085,950,0.05); saw(dst,t+b,mf(62),b*2.8,0.095,950,0.05); } else if(n%4===2){ saw(dst,t,mf(65),b*1.9,0.085,950,0.05); saw(dst,t+b*2,mf(64),b*1.9,0.085,950,0.05); }
    return b*4;
  }
};
function musWant(){ if(!ses.mu) return null; return (G.mode!=='demo'&&G.waveOn)?'war':(isNight()?'night':'day'); }
function musTick(){
  if(!AC||AC.state!=='running') return; var now=AC.currentTime, w=musWant();
  if(w!==mus.mode){
    if(mus.g){ var o=mus.g; o.gain.cancelScheduledValues(now); o.gain.setValueAtTime(o.gain.value,now); o.gain.linearRampToValueAtTime(0.0001,now+1.6); setTimeout(function(){ try{ o.disconnect(); }catch(e){} },7000); mus.g=null; }
    mus.mode=w; if(w){ mus.g=AC.createGain(); mus.g.gain.setValueAtTime(0.0001,now); mus.g.gain.linearRampToValueAtTime(1,now+(w==='war'?0.3:2)); mus.g.connect(OUT.mu); mus.next=now+(w==='war'?0.12:0.8); mus.bar=0; } else if(!ses.fx) AC.suspend();
  }
  if(!mus.mode) return; if(mus.next<now) mus.next=now+0.1;
  while(mus.next<now+0.5) mus.next+=BAR[mus.mode](mus.g,mus.next,mus.bar++);
}
function sesTick(dt){ musTick(); ambTick(dt); }
function sesRender(kind,name,secs){ // deneme: sesi çevrimdışı üretip ölçer (tepe, ortalama, dolu kısım)
  var C=window.OfflineAudioContext||window.webkitOfflineAudioContext, rA=AC, rO=OUT, off=new C(2,Math.ceil(44100*secs),44100), t=0.05, b=0; AC=off; OUT=audioGraph(off);
  try{ if(kind==='fx') SFX[name](OUT.fx,0.02); else if(kind==='amb'){ for(;t<secs-0.5;t+=name==='bird'?1.1:0.55) (name==='bird'?bird:cricket)(OUT.am,t); } else { var g=off.createGain(); g.connect(OUT.mu); mus.seed=11; mus.mel=7; while(t<secs) t+=BAR[name](g,t,b++); } } finally { AC=rA; OUT=rO; }
  return off.startRendering().then(function(buf){ var d=buf.getChannelData(0), pk=0, sq=0, nz=0, bad=0, i; for(i=0;i<d.length;i++){ var a=Math.abs(d[i]); if(!(a>=0)) bad++; if(a>pk) pk=a; sq+=a*a; if(a>0.004) nz++; } return {peak:+pk.toFixed(3),rms:+Math.sqrt(sq/d.length).toFixed(4),on:+(nz/d.length).toFixed(2),bad:bad,bars:b,buf:buf}; });
}
