// Parçacıklar, çatlak, yıldırım, savaşçı kartları, ses
// ---------- ses (dosyasız, tarayıcıda üretilir) ----------
let AC=null,master,noiseB,sesOn=true;
function sesAc(){if(AC){AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)();const c=AC.createDynamicsCompressor();master=AC.createGain();master.gain.value=.55;master.connect(c);c.connect(AC.destination);noiseB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){AC=null}}
function nois(v,d,type,f0,f1,q=1,at=0,att=.005){if(!AC||!sesOn)return;const t=AC.currentTime+at,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseB;s.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+d+.05)}
function ton(v,d,type,f0,f1,at=0){if(!AC||!sesOn)return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.05)}
const SES={
  vin:()=>nois(.25,.28,'bandpass',400,1600,1.2,0,.1),
  vur:p=>{ton(.7,.16+.1*p,'sine',170-30*p,42);nois(.5,.12+.08*p,'lowpass',2600,300);if(p>1){ton(1,.6,'sine',88,28);nois(.8,.7,'lowpass',900,70);for(let i=0;i<7;i++)nois(.22,.06,'bandpass',rnd(700,2400),500,2,.05+i*rnd(.03,.07))}},
  tik:()=>nois(.2,.05,'bandpass',1500,700,2),
  yay:()=>{ton(.22,.12,'triangle',240,110);nois(.18,.22,'bandpass',2600,900,3)},
  sap:()=>{ton(.4,.09,'triangle',300,90);nois(.4,.06,'bandpass',1800,600,1.5)},
  gok:()=>{nois(1,.09,'highpass',5000,1200,.7);nois(.9,1.7,'lowpass',2200,60,.7,.03);ton(.7,1.1,'sine',70,26,.04)},
  civ:()=>nois(.16,.35,'highpass',5200,3000,6),
  ates:()=>nois(.4,.65,'bandpass',500,1500,.8,0,.2),
  pat:()=>{ton(.9,.5,'sine',120,30);nois(.9,.8,'lowpass',1800,90)},
  buz:()=>{for(let i=0;i<9;i++){ton(.1,.25,'sine',rnd(1700,4200),rnd(1500,3600),i*.035);nois(.15,.05,'highpass',3500,5000,1,i*.045)}},
  cam:()=>{nois(.5,.12,'highpass',3000,6000);for(let i=0;i<12;i++)ton(.09,rnd(.15,.45),'sine',rnd(1900,5600),rnd(1800,5000),rnd(.22))},
  guc:()=>{ton(.12,.35,'triangle',440,880);ton(.07,.4,'sine',880,1320,.05)},altin:()=>{ton(.12,.12,'square',1320,1300);ton(.1,.3,'square',1760,1740,.06)},koy:()=>{ton(.6,.13,'sine',190,60);nois(.3,.09,'lowpass',1800,300)},kart:()=>nois(.22,.12,'bandpass',900,2600,1.4),yuksel:()=>[392,523,659,784].forEach((f,i)=>ton(.14,.5,'triangle',f,f,i*.09)),ucle:()=>[523,659,784,1047,1319].forEach((f,i)=>ton(.13,.9,'triangle',f,f,i*.08)),hayir:()=>ton(.18,.18,'square',160,120),davul:()=>{for(let i=0;i<3;i++){ton(.8,.25,'sine',110,48,i*.13);nois(.25,.08,'lowpass',900,200,1,i*.13)}},olum:()=>{ton(.12,.6,'sine',300,90);ton(.1,.6,'sine',226,70)},
  can:()=>[523,659,784,1047].forEach((f,i)=>ton(.13,.7,'sine',f,f*.995,i*.07)),
  ruh:()=>{ton(.14,.9,'sine',330,880);ton(.1,.9,'sine',334,890)}
};

// ---------- parçacık ----------
const parts=[];
function P(o){if(parts.length>900)parts.shift();parts.push(Object.assign({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,drag:0,t:0,life:.6,s0:10,s1:0,rot:0,vr:0,s:'glow',c:WHITE,c1:null,a:1,add:1,fl:0,bounce:0,asp:1,ay:.5,fin:0},o));return parts[parts.length-1]}
function runParts(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.t+=dt;if(p.t>=p.life){parts.splice(i,1);continue}if(p.t<0)continue;
  const d=Math.exp(-p.drag*dt);p.vx*=d;p.vy*=d;p.vz=p.vz*d-p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rot+=p.vr*dt;
  if(p.g>0&&p.z<0){p.z=0;if(p.bounce&&p.vz<-60){p.vz*=-p.bounce;p.vx*=.55;p.vy*=.55;p.vr*=.5}else{p.vx=p.vy=p.vz=p.vr=0}}}}
const CT=[0,0,0];
function drawParts(ground){for(const p of parts){if(p.t<0||!!p.flat!==ground)continue;const k=p.t/p.life,s=lerp(p.s0,p.s1,p.fl===2?ease.out3(k):k),a=p.a*(p.fin&&k<p.fin?k/p.fin:1)*(k>.6?(1-k)/.4:1);let c=p.c;if(p.c1){CT[0]=lerp(c[0],p.c1[0],k);CT[1]=lerp(c[1],p.c1[1],k);CT[2]=lerp(c[2],p.c1[2],k);c=CT}
  if(p.flat)flat(SP[p.s],p.x,p.y,s,s*p.asp,p.rot,c,a,p.add,.5);
  else if(p.str){beam(SP.spark,p.x-p.vx*p.str,p.y-p.vy*p.str,p.z-p.vz*p.str,p.x+p.vx*p.str,p.y+p.vy*p.str,p.z+p.vz*p.str,s,s,c,a,p.add)}
  else{if(p.sh&&p.z>1)flat(SP.shadow,p.x+p.z*.2,p.y+p.z*.3,s*1.4,s*1.2,0,WHITE,a*.45);bill(SP[p.s],p.x,p.y,p.z,s,s*p.asp,p.rot,c,a,p.add,.5,p.ay)}}}
const sparks=(x,y,z,n,c,sp=520,ux=0,uy=0)=>{for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(.25,1)*sp;P({x,y,z,vx:Math.cos(a)*v+ux*sp*.5,vy:Math.sin(a)*v*.8+uy*sp*.5,vz:rnd(60,sp*.8),g:900,drag:1.6,life:rnd(.25,.65),s0:rnd(4,9),s1:1,str:.022,c,s:'spark'})}};
const dust=(x,y,n,r,big=1)=>{for(let i=0;i<n;i++){const a=i/n*TAU+rnd(.4),v=rnd(.6,1.1)*r*3.2;P({s:'duman'+(i%3),x:x+Math.cos(a)*r*.25,y:y+Math.sin(a)*r*.2,z:4,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.85,vz:rnd(20,90)*big,drag:4.2,life:rnd(.6,1.25),s0:24*big,s1:rnd(66,108)*big,rot:rnd(TAU),vr:rnd(-1,1),add:0,a:.5,c:[.93,.8,.62],fin:.08})}};
const rocks=(x,y,n,v=1)=>{for(let i=0;i<n;i++){const a=rnd(TAU),q=rnd(90,330)*v,s=rnd(9,27);P({s:'tas'+(i%4),x:x+Math.cos(a)*20,y:y+Math.sin(a)*16,z:6,vx:Math.cos(a)*q,vy:Math.sin(a)*q*.85,vz:rnd(260,680)*v,g:1500,bounce:.36,life:rnd(1.3,2.4),s0:s,s1:s,rot:rnd(TAU),vr:rnd(-11,11),add:0,sh:1})}};
const embers=(x,y,n,r,c=[1,.55,.15])=>{for(let i=0;i<n;i++)P({x:x+rnd(-r,r),y:y+rnd(-r,r)*.8,z:rnd(4,40),vx:rnd(-40,40),vy:rnd(-30,30),vz:rnd(60,230),drag:.7,life:rnd(.7,1.8),s0:rnd(5,11),s1:1,c,t:-rnd(.35)})};
const ringFx=(x,y,r,c,life=.5,a=.9,add=1)=>P({s:'ring',flat:1,x,y,s0:20,s1:r*2.5,fl:2,life,c,a,add});
const glowFx=(x,y,z,s,c,life=.3,a=1)=>P({x,y,z,s0:s,s1:s*.6,c,life,a});

// ---------- çatlak: yarıklar + kalkan taş levhalar ----------
const cracks=[],marks=[];
function crack(x,y,R,o={}){
  const n=o.n||Math.round(6+R/70),rays=[],seg=[];const a0=rnd(TAU);
  for(let i=0;i<n;i++){let a=a0+(i+rnd(-.28,.28))/n*TAU,d=0,px=x,py=y;const L=R*rnd(.62,1.08),pt=[[x,y,0]];
    while(d<L){const st=rnd(12,25),na=a+rnd(-.55,.55),qx=px+Math.cos(na)*st,qy=py+Math.sin(na)*st*.92,w=k=>Math.max(2.3,(1-k/L)*R*.082);seg.push([px,py,qx,qy,w(d),w(d+st),d,d+st]);
      if(Math.random()<.33&&d>R*.16){let bx=qx,by=qy,b=na+pick([-1,1])*rnd(.5,1.05),e=d+st,m=rnd(2,5)|0;while(m--){const t=rnd(9,19),cx=bx+Math.cos(b)*t,cy=by+Math.sin(b)*t*.92;seg.push([bx,by,cx,cy,w(e)*.62,w(e+t)*.5,e,e+t]);bx=cx;by=cy;e+=t;b+=rnd(-.5,.5)}}
      px=qx;py=qy;d+=st;pt.push([px,py,d])}rays.push({a,L,pt})}
  const at=(r,d)=>{for(let i=1;i<r.pt.length;i++)if(r.pt[i][2]>=d){const p=r.pt[i-1],q=r.pt[i],k=(d-p[2])/(q[2]-p[2]);return[lerp(p[0],q[0],k),lerp(p[1],q[1],k)]}const e=r.pt[r.pt.length-1];return[e[0],e[1]]};
  const plates=[];
  if(o.plates!==0)for(let i=0;i<n;i++){const A=rays[i],B=rays[(i+1)%n];for(const[r0,r1,h]of[[.07,.3,1],[.32,.56,.5]]){if(h<1&&Math.random()<.35)continue;const q=[at(A,R*r0),at(B,R*r0),at(B,R*r1*rnd(.9,1.1)),at(A,R*r1*rnd(.9,1.1))];const mx=(q[2][0]+q[3][0])/2-x,my=(q[2][1]+q[3][1])/2-y,m=Math.hypot(mx,my)||1,H=R*.17*h*rnd(.55,1.15);plates.push({q,H,h:0,b:(mx/m*.6+my/m*.75),d:R*r0*.004,cx:(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,cy:(q[0][1]+q[1][1]+q[2][1]+q[3][1])/4});
      const p=q[2],s=q[3];seg.push([s[0],s[1],p[0],p[1],3.5*h+1,3.5*h+1,R*r1,R*r1])}}
  cracks.push({x,y,R,seg,plates,t:0,life:o.life||5.5,hot:o.hot||[1,.42,.1],ha:o.ha??1});if(cracks.length>5)cracks.shift()}
function gtri(a,b,c,za,zb,zc,sh,al){for(const[p,z]of[[a,za],[b,zb],[c,zc]]){proj(p[0],p[1],z);V(pX,pY,pW,p[0]/GW+.5,p[1]/GW+.5,sh,al,0,0)}}
let texG,texA;
function drawCracks(dt){
  for(let i=cracks.length-1;i>=0;i--){const c=cracks[i];c.t+=dt;if(c.t>c.life){cracks.splice(i,1);continue}
    const rev=ease.out3(clamp(c.t/.22))*c.R*1.15,al=clamp((c.life-c.t)/1.1),hot=c.ha*Math.exp(-c.t*1.9)*al;
    useTex(texA);
    for(const p of c.plates){const q=p.q,al2=al*clamp(c.t/.05);for(const[a,b,d]of[[0,1,2],[0,2,3]])for(const j of[a,b,d]){proj(q[j][0],q[j][1],0);V(pX,pY,pW,SP.px.u0,SP.px.v0,[.09,.055,.05],al2,0,0)}}
    for(const s of c.seg){if(s[6]>rev)continue;const k=clamp((rev-s[6])/(s[7]-s[6]+.1)),ex=lerp(s[0],s[2],k),ey=lerp(s[1],s[3],k);beam(SP.line,s[0]+1.8,s[1]+2.4,0,ex+1.8,ey+2.4,0,s[4]+1,s[5]+1,[1,.88,.66],al*.42,0)}
    for(const s of c.seg){if(s[6]>rev)continue;const k=clamp((rev-s[6])/(s[7]-s[6]+.1)),ex=lerp(s[0],s[2],k),ey=lerp(s[1],s[3],k);beam(SP.line,s[0],s[1],0,ex,ey,0,s[4]*1.25,s[5]*1.25,[.07,.04,.04],al*.95,0)}
    if(hot>.01)for(const s of c.seg){if(s[6]>rev)continue;const f=1-s[6]/(c.R*1.2);beam(SP.beam,s[0],s[1],0,s[2],s[3],0,s[4]*4.5,s[5]*4.5,c.hot,hot*.55*f,1);beam(SP.line,s[0],s[1],0,s[2],s[3],0,s[4]*.75,s[5]*.75,[1,.93,.75],hot*f,1)}
    const sink=ease.in2(clamp((c.t-(c.life-1.4))/1.1));
    c.plates.sort((a,b)=>a.cy-b.cy);
    for(const p of c.plates){const k=clamp((c.t-.02-p.d)/.3);p.h=p.H*(k<1?ease.back(k)*(1+.5*Math.sin(k*PI)):1)*(1-sink)*(1-.42*clamp((c.t-.35)/.5));const h=p.h,q=p.q;if(h<.4)continue;const b=1+p.b*.42*Math.min(1,h/14),T=[b,b,b*.97],D=[.36,.27,.23];
      useTex(texG);gtri(q[3],q[2],q[2],0,0,h,D,al);gtri(q[3],q[2],q[3],0,h,h,D,al);const g1=(m,n,o,zm,zn,zo)=>gtri(m,n,o,zm,zn,zo,D,al);g1(q[1],q[2],q[2],0,0,h);g1(q[0],q[3],q[3],0,0,h);
      gtri(q[0],q[1],q[2],h*.12,h*.12,h,T,al);gtri(q[0],q[2],q[3],h*.12,h,h,T,al);
      useTex(texA);beam(SP.line,q[3][0],q[3][1],h,q[2][0],q[2][1],h,2.4,2.4,[1,.9,.7],al*.6*clamp(h/6),0)}
  }
  useTex(texA);
  for(let i=marks.length-1;i>=0;i--){const m=marks[i];m.t+=dt;if(m.t>m.life){marks.splice(i,1);continue}const a=m.a*clamp((m.life-m.t)/1.2);if(m.arrow){const q=Math.sin(m.t*55)*Math.exp(-m.t*7)*.14;flat(SP.shadow,m.x+9,m.y+8,38,12,.5,WHITE,a*.6);bill(SP.ok,m.x,m.y,0,62,11,m.r+q,WHITE,a,0,1,.5)}else flat(SP[m.s],m.x,m.y,m.w,m.w*.92,m.r,m.c||WHITE,a,m.add||0)}
}
const scorch=(x,y,w,life=5)=>marks.push({s:'yanik',x,y,w,r:rnd(TAU),t:0,life,a:1});

// ---------- yıldırım ----------
const bolts=[];
function zig(a,b,rough,lv=5){let p=[a,b];for(let i=0;i<lv;i++){const q=[p[0]];for(let j=1;j<p.length;j++){const m=p[j-1],n=p[j];q.push([(m[0]+n[0])/2+rnd(-rough,rough),(m[1]+n[1])/2+rnd(-rough,rough)*.5,(m[2]+n[2])/2+rnd(-rough,rough)*.6],n)}p=q;rough*=.54}return p}
const bolt=(a,b,o={})=>bolts.push(Object.assign({a,b,t:0,life:.36,w:1,rough:60,br:3,c:[.45,.75,1],next:0,paths:[]},o));
function drawBolts(dt){for(let i=bolts.length-1;i>=0;i--){const b=bolts[i];b.t+=dt;if(b.t>b.life){bolts.splice(i,1);continue}
  if(b.t>=b.next){b.next=b.t+.055;const m=zig(b.a,b.b,b.rough);b.paths=[[m,1]];for(let j=0;j<b.br;j++){const s=m[rnd(4,m.length-6)|0],L=b.rough*rnd(1.2,2.4),a=rnd(TAU);b.paths.push([zig(s,[s[0]+Math.cos(a)*L,s[1]+Math.sin(a)*L*.5,Math.max(0,s[2]-L*rnd(.3,1.3))],b.rough*.4,3),.45])}}
  const k=b.t/b.life,al=(k<.55?1:(1-k)/.45)*(Math.sin(b.t*90)*.18+.82);
  for(const[p,w]of b.paths)for(const[W,c,a]of[[46,b.c,.34],[17,b.c,.8],[6,[1,1,1],1]])for(let j=1;j<p.length;j++){const u=p[j-1],v=p[j];beam(SP.beam,...u,...v,W*w*b.w,W*w*b.w,c,al*a,1)}}}

// ---------- savaşçılar ----------
const units=[],heroes=[],shards=[],texts=[];
const kick=(c,ux,uy,f)=>{c.vkx+=ux*f;c.vky+=uy*f;c.vwx+=uy*f*.012;c.vwy+=-ux*f*.012};
const hopAll=(x,y,f,ex)=>{for(const c of units){if(c.dead||c===ex||c.mes)continue;const d=Math.hypot(c.x-x,c.y-y),k=Math.max(0,1-d/520);c.vh=Math.max(c.vh,f*k*rnd(.8,1.15));c.vwx+=rnd(-4,4)*k;c.vwy+=rnd(-5,5)*k}};
function runUnits(dt){for(const c of units){if(c.dead)continue;c.b+=(c.tb-c.b)*Math.min(1,dt*9);if(!c.mes){const k=Math.min(1,dt*11);c.x+=(c.hx-c.x)*k;c.y+=(c.hy-c.y)*k}c.pa=Math.max(0,c.pa-dt*3.2);c.pc=Math.max(0,c.pc-dt*3.2);
  c.vkx+=(-c.kx*260-c.vkx*17)*dt;c.vky+=(-c.ky*260-c.vky*17)*dt;c.kx+=c.vkx*dt;c.ky+=c.vky*dt;
  c.vwx+=(-c.wx*300-c.vwx*13)*dt;c.vwy+=(-c.wy*300-c.vwy*13)*dt;c.wx+=c.vwx*dt;c.wy+=c.vwy*dt;
  if(c.hop>0||c.vh>0){c.vh-=2300*dt;c.hop+=c.vh*dt;if(c.hop<=0){c.hop=0;if(c.vh<-170&&!c.dead){dust(c.hx,c.hy+60,3,26,.5);SES.tik()}c.vh=c.vh<-120?-c.vh*.28:0}}
  c.fl=Math.max(0,c.fl-dt*5.5);
  if(c.burn>0&&!c.dead){c.burn-=dt;if(Math.random()<dt*38)P({s:'alev'+(Math.random()*3|0),x:c.x+rnd(-50,50),y:c.y+rnd(-40,66),z:c.z+8,vz:rnd(40,120),life:rnd(.3,.6),s0:rnd(20,38),s1:8,asp:1.3,ay:.9,c:[1,.48,.1],c1:[.75,.06,.02],a:.85,add:.1,fin:.2})}
  if(c.zap>0&&!c.dead){c.zap-=dt;if(Math.random()<dt*22){const p=()=>[c.x+rnd(-58,58),c.y+rnd(-70,70),c.z+rnd(6,34)];bolt(p(),p(),{life:.12,w:.32,rough:20,br:0});c.kx+=rnd(-3,3)}}
  for(const a of c.stuck)a.t+=dt;while(c.stuck.length&&c.stuck[0].t>2.4)c.stuck.shift()}}
const LP=[0,0,0],DIMW=[.88,.87,.85];
function loc(c,lx,ly,lz){const q=c.sc*(c.b||1);lx*=q;ly*=q;lz*=q;const ry=c.ry+c.wy,rx=c.rx+c.wx,cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx),cz=Math.cos(c.rz),sz=Math.sin(c.rz);let x=lx*cy+lz*sy,z=-lx*sy+lz*cy,y=ly*cx-z*sx;z=ly*sx+z*cx;LP[0]=c.x+c.kx+x*cz-y*sz;LP[1]=c.y+c.ky+x*sz+y*cz;LP[2]=c.z+c.hop+z}
function cq(c,s,lx,ly,w,h,lz,col,a,add,fl){const X=[lx-w/2,lx+w/2,lx+w/2,lx-w/2],Y=[ly-h/2,ly-h/2,ly+h/2,ly+h/2];for(let i=0;i<4;i++){loc(c,X[i],Y[i],lz);setQ(i,LP[0],LP[1],LP[2])}emit(s,col,a,add,fl)}
function num(c,n,x,y,h,lz,col,fl=0){const t=String(n),k=h/48;let W=0;for(const q of t)W+=SP['a'+q]*k;let px=x-W/2;for(const q of t){const s=SP['n'+q],w=SP['a'+q]*k;cq(c,s,px+w/2,y,s.w*k,h,lz,col,c.a,0,fl);px+=w}}
function drawUnit(c,t){if(c.dead)return;const z=c.z+c.hop,q=c.sc*c.b;flat(SP.cshadow,c.x+c.kx+5+z*.26,c.y+c.ky+9+z*.38,150*q*(1+z/900),180*q*(1+z/900),c.rz,WHITE,.85*c.a*clamp(1-z/700,.25,1))}
const YESIL=[.62,1,.5],KIRMIZI=[1,.55,.5];
function drawUnitTop(c,t){if(c.dead)return;const col=c.zap>0&&Math.sin(t*70)>0?[1.5,1.7,2]:c.golge?[.42,.36,.5]:c.tint;
  if(c.aura){const p=.6+.4*Math.sin(t*6);cq(c,SP.glow,0,0,215,245,-4,c.aura,c.auraA*.62*p,1,0)}
  if(c.siper)cq(c,SP.siper,0,3,172,200,-5,c.tint,c.a,0,c.fl*.4);
  for(let i=3;i>0;i--)cq(c,SP[c.sp],0,0,136,168,-i*2.6,[.16,.09,.08],c.a,0,0);
  cq(c,SP[c.sp],0,0,136,168,0,col,c.a,0,c.fl*.72);
  if(c.al){const k=(t*.35+c.no*.13)%1.6;if(k<1)cq(c,SP.glow,-50+100*k,-60+120*k,70,70,1,[1,.9,.5],.35*Math.sin(k*PI),1,0)}
  if(c.ice>0)cq(c,SP.don,0,0,136,168,2,WHITE,c.ice,0,0);
  for(const a of c.stuck){loc(c,a.x,a.y,3);const q=Math.sin(a.t*60)*Math.exp(-a.t*7)*.16;bill(SP.ok,LP[0],LP[1],LP[2],66*c.b,11.5*c.b,a.r+q,WHITE,clamp((2.4-a.t)/.5)*c.a,0,.94,.5)}
  if(c.shield>0){const p=1+.015*Math.sin(t*3.2);cq(c,SP.nazar,0,0,158*p,186*p,10,WHITE,.92*c.shield,0,c.sfl||0);cq(c,SP.glow,-22,-30,120,130,12,[.5,.75,1],.22*c.shield,1,0)}
  const n=c.rz_.length;for(let i=0;i<n;i++)cq(c,SP['rz_'+c.rz_[i]],(i-(n-1)/2)*25+2,64,25,25,12,WHITE,c.a,0,0);
  num(c,c.atk,-40,61.5,32*(1+.7*c.pa),13,c.atk>c.atk0?YESIL:WHITE);num(c,Math.max(0,c.hp),44.5,61.5,32*(1+.7*c.pc),13,c.hp<c.hp0?KIRMIZI:c.hp>c.hp1?YESIL:WHITE,c.fl*.6)}
function drawHero(h,t){flat(SP.shadow,h.x+7,h.y+12,h.w*1.6,h.w*1.6,0,WHITE,.8);cq(h,SP[h.sp],0,0,h.w,h.w,2,DIMW,1,0,h.fl);num(h,Math.max(0,h.hp),h.w*.306,h.w*.29,h.w*.25,4,WHITE)}

// kırılma: kartı üçgen parçalara böler
function shatter(c){const n=[],B=c.b,W=136*B,H=168*B,gx=3,gy=4;for(let j=0;j<=gy;j++)for(let i=0;i<=gx;i++)n.push([(i/gx-.5)*W+(i%gx?rnd(-15,15):0),(j/gy-.5)*H+(j%gy?rnd(-14,14):0)]);const s=SP[c.sp];
  for(let j=0;j<gy;j++)for(let i=0;i<gx;i++){const a=j*(gx+1)+i,b=a+1,d=a+gx+1,e=d+1;for(const t of Math.random()<.5?[[a,b,e],[a,e,d]]:[[a,b,d],[b,e,d]]){const p=t.map(q=>n[q]),mx=(p[0][0]+p[1][0]+p[2][0])/3,my=(p[0][1]+p[1][1]+p[2][1])/3;
    shards.push({p:p.map(q=>[q[0]-mx,q[1]-my]),uv:p.map(q=>[lerp(s.u0,s.u1,q[0]/W+.5),lerp(s.v0,s.v1,q[1]/H+.5)]),x:c.x+mx,y:c.y+my,z:c.z+4,vx:mx*rnd(1.6,4)+rnd(-40,40),vy:my*rnd(1.2,3)+rnd(-40,40),vz:rnd(180,520),ax:rnd(TAU),r:0,vr:rnd(-9,9),t:0,life:rnd(.9,1.5),ice:c.ice>0})}}}
function drawShards(dt){for(let i=shards.length-1;i>=0;i--){const s=shards[i];s.t+=dt;if(s.t>s.life){shards.splice(i,1);continue}s.vz-=1350*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;if(s.z<2){s.z=2;s.vz*=-.3;s.vx*=.6;s.vy*=.6;s.vr*=.5}s.r+=s.vr*dt;const cr=Math.cos(s.r),a=clamp((s.life-s.t)/.4),b=.75+.45*Math.abs(cr),col=s.ice?[b*.8,b*1.05,b*1.25]:[b,b,b],C=Math.cos(s.ax),S=Math.sin(s.ax);
  for(let j=0;j<3;j++){const[x,y]=s.p[j],u=x*C+y*S,v=(-x*S+y*C);const vv=v*cr;proj(s.x+u*C-vv*S,s.y+u*S+vv*C,s.z+v*Math.sin(s.r));V(pX,pY,pW,s.uv[j][0],s.uv[j][1],col,a,0,s.ice?.25:0)}}}
const YAZI=(s,x,y,z,h,c,a)=>{const q=h/48;let W=0;for(const ch of s)W+=SP['a'+ch]*q;let u=-W/2;for(const ch of s){const p=SP['n'+ch],w=SP['a'+ch]*q;bill(p,x,y,z,p.w*q,h,0,c,a,0,.5-(u+w/2)/(p.w*q),.5);u+=w}};
function drawTexts(dt){for(let i=texts.length-1;i>=0;i--){const t=texts[i];t.t+=dt;if(t.t>t.life){texts.splice(i,1);continue}const k=t.t/t.life,p=t.t<.16?ease.back(t.t/.16)*1.18:1.18-.18*clamp((t.t-.16)/.15),a=clamp((t.life-t.t)/.3),y=t.y-20*k,z=60+30*k,S=t.s*p;
  if(t.g){YAZI(t.n,t.x,y-26*k,z+10,40*S,t.g,a);continue}bill(SP.patla,t.x,y,z,112*S,112*S,t.r,WHITE,a,0);YAZI(t.n,t.x,y,z,54*S,WHITE,a)}}
