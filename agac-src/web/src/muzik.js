// Boğaz Taksi'nin yılbaşı modu müziği: aynı notalar, tempo ve tınılar (bogaz_taksi.html içindeki SONG, XMAS açık).
// Ses dosyası yok, kodla üretilir. 16 ölçü Jingle Bells nakaratı (telifsiz halk şarkısı), 16 ölçü oyunun kendi şarkısı, sırayla.
// Oyundan farkı: Jingle Bells ile başlar; notalar 1,4 sn önceden sıraya konur, sahne bir an takılsa da müzik aksamaz.
const F=m=>440*Math.pow(2,(m-69)/12),ST=60/112/4,ILERI=1.4;
const CH=[[55,59,62],[52,55,59],[52,55,60],[54,57,62]],BS=[43,40,36,38];
const A=[[71,-1,74,-1,76,-1,74,71,-1,69,-1,67,69,-1,71,-1],[67,-1,-1,69,71,-1,69,-1,67,-1,64,-1,67,-1,-1,-1],[72,-1,71,-1,69,-1,67,-1,69,-1,71,72,74,-1,-1,-1],[74,-1,76,-1,74,-1,72,71,69,-1,-1,-1,62,-1,66,-1]];
const B=[[79,-1,-1,76,-1,74,76,-1,79,-1,81,-1,79,-1,76,-1],[76,-1,74,-1,71,-1,74,-1,76,-1,-1,-1,-1,-1,71,-1],[72,-1,76,-1,79,-1,76,-1,74,-1,72,-1,71,-1,72,-1],[74,-1,-1,-1,78,-1,-1,-1,79,-1,-1,-1,-1,-1,-1,-1]];
const SEC=['A','B','A','i'],BASS=[1,0,0,2,0,0,1,0,1,0,2,0,0,0,1,0];
const JM=[[[71,4],[71,4],[71,8]],[[71,4],[71,4],[71,8]],[[71,4],[74,4],[67,6],[69,2]],[[71,16]],[[72,4],[72,4],[72,6],[72,2]],[[72,4],[71,4],[71,4],[71,2],[71,2]],[[71,4],[69,4],[69,4],[71,4]],[[69,8],[74,8]],
  [[71,4],[71,4],[71,8]],[[71,4],[71,4],[71,8]],[[71,4],[74,4],[67,6],[69,2]],[[71,16]],[[72,4],[72,4],[72,6],[72,2]],[[72,4],[71,4],[71,4],[71,2],[71,2]],[[74,4],[74,4],[72,4],[69,4]],[[67,16]]];
const JMS=JM.map(b=>{const a=new Array(16).fill(null);let k=0;for(const [n,l] of b){a[k]=[n,l];k+=l;}return a;});
const G=[55,59,62],Cc=[52,55,60],A7=[57,61,64],D=[54,57,62],D7=[54,57,60];
const JC=[G,G,G,G,Cc,G,A7,D,G,G,G,G,Cc,G,D7,G],JB=[43,43,43,43,36,43,45,38,43,43,43,43,36,43,38,43];

export function muzik(ac,guc=.55){
  let bus=null,nb=null,next=0,step=0,z=0;
  const pl=(f,t,d,type,v,att)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(att||.008));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.03);};
  const bell=(f,t,v,d)=>{pl(f,t,d||.45,'sine',v,.003);pl(f*2.76,t,(d||.45)*.4,'sine',v*.35,.002);};
  const kick=t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(48,t+.11);g.gain.setValueAtTime(.32,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.18);};
  const hiss=(t,hp,v,d)=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(bus);s.start(t,Math.random()*.4);s.stop(t+d+.02);};
  function nota(t,step){const i=step%16,jb=!((step>>8)&1),bar=jb?(step>>4)%16:(step>>4)%4,sec=SEC[(step>>6)%4],ch=jb?JC[bar]:CH[bar];
    if(i%4===0)kick(t);if(i===4||i===12)hiss(t,1500,.12,.12);if(i%4===2)hiss(t,7000,.05,.05);else if(i%2===1)hiss(t,8000,.018,.03);
    if(i%2===0)hiss(t,9500,i%4===2?.07:.035,.07);if(i===4||i===12)hiss(t,6500,.05,.18); // kizak cani
    if(BASS[i])pl(F((jb?JB[bar]:BS[bar])+(BASS[i]===2?12:0)),t,ST*1.8,'triangle',.2);
    if(i%4===2)ch.forEach(m=>{pl(F(m+12),t,.16,'triangle',.035);pl(F(m+12)*2,t,.1,'sine',.012);});
    if(jb){const q=JMS[bar][i];if(q){pl(F(q[0]),t,Math.min(ST*q[1]*.92,.9),'sine',.075,.005);pl(F(q[0])*2,t,ST*1.3,'triangle',.02,.005);bell(F(q[0]+12),t,.022,.35);}}
    else if(sec!=='i'){const n=(sec==='A'?A:B)[bar][i];if(n>0){pl(F(n),t,ST*2.4,'sine',.07,.005);pl(F(n)*2,t,ST*1.2,'triangle',.018,.005);}}}
  function sira(){if(ac.state!=='running')return;const t0=ac.currentTime;if(next<t0+.02)next=t0+.08;while(next<t0+ILERI){nota(next,step);next+=ST;step++;}}
  return {
    calar:()=>!!z,adim:()=>step,
    basla(){if(z)return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.5|0,ac.sampleRate);const d=nb.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1;}
      const t=ac.currentTime;bus=ac.createGain();bus.gain.setValueAtTime(.0001,t);bus.gain.linearRampToValueAtTime(guc,t+.9);bus.connect(ac.destination);next=t+.12;step=0;z=setInterval(sira,300);sira();},
    dur(){if(!z)return;clearInterval(z);z=0;const b=bus,t=ac.currentTime;b.gain.cancelScheduledValues(t);b.gain.setTargetAtTime(0,t,.05);setTimeout(()=>b.disconnect(),300);}
  };
}
