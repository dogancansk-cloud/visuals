// Savaş ekranı: kuralların tuttuğu kaydı (log) sırayla canlandırır. Burada hiçbir kural hesabı yok.
let BIR={},sira=[[],[]],atla=false,savasta=false,sonAgir=0;
const TINT=[.93,.92,.91];
const bul=no=>BIR[no];
const say=t=>{$('yazi').textContent=t||'';$('yazi').hidden=!t};
const ROZET=['zehir','yd','cv','savurma'];
function rozetle(c){c.rz_=ROZET.filter(k=>c.an[k]);if(Oyun.K[c.id].vasiyet)c.rz_.push('vasiyet');c.siper=c.an.siper?1:0}
const spAdi=(k,s,al)=>`k${s?'r':'b'}${al?'a':''}_${k}`;
function birim(u,s){const c={no:u.no,id:u.k,al:u.al,yan:s,s:s?-1:1,sp:spAdi(u.k,s,u.al),an:u.an,golge:u.golge,atk:u.a,atk0:Oyun.K[u.k].a*(u.al?2:1),hp:u.c,hp0:u.c,hp1:Oyun.K[u.k].c*(u.al?2:1),hx:0,hy:0,x:0,y:0,z:0,rx:0,ry:0,rz:0,sc:1,b:1,tb:1,a:1,fl:0,tint:TINT,kx:0,ky:0,vkx:0,vky:0,hop:0,vh:0,wx:0,wy:0,vwx:0,vwy:0,top:0,dead:false,mes:0,shield:u.an.nazar?1:0,ice:0,burn:0,zap:0,stuck:[],aura:null,auraA:0,pa:0,pc:0};rozetle(c);units.push(c);BIR[u.no]=c;return c}
let guvenli=0;
function sahneOlcu(){cam.S=Math.min(cam.H/430,cam.W/930);cam.y=0}
function yerles(hemen){
  const vis=cam.W/cam.S,n=Math.max(sira[0].length,sira[1].length,1),b=clamp((vis-250-guvenli*2)/(n*134),.6,1.04);
  sira.forEach((l,s)=>l.forEach((c,i)=>{c.hx=(i-(l.length-1)/2)*136*b;c.hy=(s?-1:1)*(80*b+10);c.tb=b;if(hemen){c.b=b;c.x=c.hx;c.y=c.hy}}));
  heroes.forEach((h,s)=>{h.x=(s?1:-1)*(vis/2-72-guvenli);h.y=s?-104:104})}

const hurtTxt=(x,y,n,s=1)=>texts.push({n:'-'+n,x,y,t:0,life:1.15,s,r:rnd(-.2,.2)});
const gucTxt=(c,a,d)=>texts.push({n:`+${a}/+${d}`,x:c.x,y:c.y-18*c.b,t:0,life:.95,s:.62,g:[.62,1,.45]});
function breakShield(t,ux,uy){t.shield=0;t.an.nazar=0;SES.cam();freeze=.04;kick(t,ux,uy,160);glowFx(t.x,t.y,30,300*t.b,[.3,.6,1],.35,.55);ringFx(t.x,t.y,150*t.b,[.4,.75,1]);wave(t.x,t.y,10,.02);shake(.25);
  for(let i=0;i<30;i++){const a=rnd(TAU),r=rnd(30,84)*t.b,v=rnd(120,460);P({s:'cam'+(i%3),x:t.x+Math.cos(a)*r,y:t.y+Math.sin(a)*r*1.1,z:rnd(14,40),vx:Math.cos(a)*v+ux*140,vy:Math.sin(a)*v+uy*140,vz:rnd(120,460),g:1250,bounce:.4,life:rnd(.8,1.6),s0:rnd(13,30),s1:12,asp:1.1,rot:rnd(TAU),vr:rnd(-14,14),add:0})}
  sparks(t.x,t.y,26,14,[.6,.85,1],420)}
// hasar listesini uygular
function isle(l,ux=0,uy=0,f=300){for(const d of l){const t=d&&bul(d.no);if(!t||t.dead)continue;if(d.nz){breakShield(t,ux,uy);continue}t.hp=d.c;t.fl=1;t.pc=1;kick(t,ux,uy,f);hurtTxt(t.x+rnd(-6,6),t.y-12,d.n,(.72+Math.min(.6,d.n*.035))*Math.max(.8,t.b));if(d.z)zehirFx(t)}}
function zehirFx(t){glowFx(t.x,t.y,24,260*t.b,[.35,1,.2],.5,.7);for(let i=0;i<16;i++)P({x:t.x+rnd(-46,46),y:t.y+rnd(-50,50),z:rnd(5,30),vz:rnd(60,190),life:rnd(.5,1.1),s0:rnd(10,24),s1:2,c:[.45,1,.25],a:.8,t:-rnd(.15)})}
function die(c){shatter(c);c.dead=true;glowFx(c.x,c.y,20,250*c.b,c.ice>0?[.5,.85,1]:[1,.6,.25],.35,.8);embers(c.x,c.y,16,50*c.b,c.ice>0?[.6,.9,1]:[1,.55,.15]);dust(c.x,c.y+20,5,50*c.b,.8);
  for(let i=0;i<3;i++)P({s:'ruh',x:c.x+rnd(-8,8),y:c.y,z:20,vz:rnd(130,190),vx:rnd(-14,14),life:1.1+i*.12,s0:(58-i*9)*c.b,s1:24,asp:1.33,c:[.55,.95,.88],a:.5,fin:.2,t:-i*.09})}
const toward=(a,t)=>{const dx=t.x-a.x,dy=t.y-a.y,L=Math.hypot(dx,dy)||1;return[dx/L,dy/L]};
const home=async(a,d=.3)=>{const p=[a.x,a.y,a.z,a.rx,a.ry,a.rz,a.sc];await tween(d,k=>{a.x=lerp(p[0],a.hx,k);a.y=lerp(p[1],a.hy,k);a.rx=lerp(p[3],0,k);a.ry=lerp(p[4],0,k);a.rz=lerp(p[5],0,k);a.sc=lerp(p[6],1,k);a.z=lerp(p[2],0,k)+Math.sin(k*PI)*46},ease.io);a.top=0;a.mes=0;dust(a.x,a.y+58*a.b,2,24,.5);SES.tik();a.vwx+=1.6*a.s};
const lift=async(a,c,d=.2,z=34)=>{if(a.dead)return;a.mes=1;a.top=1;a.aura=c;a.auraA=0;await tween(d,k=>{a.z=z*k;a.sc=1+.07*k;a.auraA=.9*k;a.rx=-.12*a.s*k},ease.out3)};
const drop=async(a,d=.18)=>{if(a.dead)return;const z=a.z,r=a.rx,q=a.sc;await tween(d,k=>{a.z=lerp(z,0,k);a.sc=lerp(q,1,k);a.auraA=.9*(1-k);a.rx=lerp(r,0,k)},ease.in2);a.aura=null;a.top=0;a.mes=0};
const donus=a=>a.hp<=0?wait(.06):home(a);

// ---------- saldırılar ----------
async function vurus(a,t,e){
  const n=e.a,p=n>=12?1.6:n>=7?1.35:n>=4?1:.65,[ux,uy]=toward(a,t);a.top=1;a.mes=1;SES.vin();const b=a.b;
  await tween(.2,k=>{a.z=(60+50*p)*k;a.x=a.hx-ux*26*k;a.y=a.hy-uy*30*k;a.rx=-.34*a.s*k;a.sc=1+.09*k;a.rz=-ux*.12*k},ease.out3);await wait(.04);
  const q=[a.x,a.y,a.z,a.rx],cx=t.x-ux*62*b,cy=t.y-uy*84*b;
  await tween(.105,k=>{a.x=lerp(q[0],cx,k);a.y=lerp(q[1],cy,k);a.z=lerp(q[2],16,k);a.rx=lerp(q[3],.42*a.s,k);a.rz=ux*.16*k},ease.in3);
  const mx=t.x-ux*30*b,my=t.y-uy*58*b;SES.vur(Math.min(p,1.5)>1.4?2:p);freeze=.03+.03*p;shake(.2*p+.08,ux*12*p,uy*14*p);wave(mx,my,20,.011*p,1.2,.45);
  glowFx(mx,my,30,160*p,[1,.78,.4],.18,.6);P({s:'patla',x:mx,y:my,z:26,s0:50*p,s1:115*p,life:.13,add:1,c:[1,.8,.5],a:.8,rot:rnd(TAU)});sparks(mx,my,24,8+p*10|0,[1,.8,.4],420+180*p,ux,uy);dust(mx,my,4+p*3|0,40*p,.7);
  if(n>=12)crack(mx,my,60+Math.min(70,n*2),{plates:0,life:2.6,ha:.5});
  if(e.st==='savur'){SES.sap();for(const d of e.l){const h=bul(d.no);if(!h||h===t)continue;const m=Math.sign(h.x-t.x)||1;P({s:'savur',x:(h.x+t.x)/2,y:h.y,z:40,s0:120*b,s1:210*b,asp:.6,rot:m>0?0:PI,life:.26,c:[1,.92,.75],a:1});sparks(h.x,h.y,20,7,[1,.85,.55],380,m,0)}}
  isle(e.l,ux,uy,300*p+100);if(e.g)isle([e.g],-ux,-uy,120);
  await wait(.05);await donus(a)}
function yer(x,y,R,p=1,hot){SES.vur(2);freeze=.08;shake(.8*p,0,20*p);wave(x,y,0,.032*p,1.15,.75);flashScr([1,.9,.7],.18*p);crack(x,y,R,{hot,life:4.2});rocks(x,y,13*p|0,p);dust(x,y,13,110*p,1.2);ringFx(x,y,R*1.1,[1,.72,.36],.5,.7);ringFx(x,y,R*.7,[1,.9,.7],.3,.45);sparks(x,y,14,18,[1,.7,.3],760);glowFx(x,y,20,R*1.5,[1,.55,.18],.2,.42);embers(x,y,14,70)}
async function agir(a,t,e){
  const [ux]=toward(a,t);a.top=2;a.mes=1;a.aura=[1,.62,.2];a.auraA=0;SES.vin();
  await tween(.34,k=>{a.z=310*k;a.x=lerp(a.hx,lerp(a.hx,t.x,.55),k);a.y=lerp(a.hy,lerp(a.hy,t.y+40*a.s,.5),k);a.rx=-.5*a.s*k;a.sc=1+.22*k;a.auraA=.6*k;a.rz=Math.sin(k*PI)*.2},ease.out3);
  await tween(.1,k=>{a.z=310+14*Math.sin(k*PI)});
  const q=[a.x,a.y,a.z],Y=t.y+62*a.s*a.b,X=t.x+(ux>0?-10:10);
  await tween(.12,k=>{a.x=lerp(q[0],X,k);a.y=lerp(q[1],Y,k);a.z=lerp(q[2],6,k);a.rx=lerp(-.5,.24,k)*a.s;a.sc=lerp(1.22,1.02,k);P({s:'glow',x:a.x+rnd(-30,30),y:a.y+rnd(-30,30),z:a.z,s0:60,s1:10,life:.2,c:[1,.6,.2],a:.28})},ease.in3);
  yer(X,lerp(Y,0,.6),e.st==='yar'?330:270,1);a.aura=null;const ana=e.l.filter(d=>d.no===t.no),yan=e.l.filter(d=>d.no!==t.no);isle(ana,ux*.4,-a.s,700);t.fl=Math.min(t.fl,.6);if(e.g)isle([e.g],-ux,a.s,80);hopAll(X,Y,560,a);
  if(yan.length){await wait(.09);isle(yan,0,-a.s,220)}await wait(.26);await donus(a)}
const boul={on:0,x:0,y:0,z:0,r:0,s:1};
async function kaya(a,t,e){
  await lift(a,[1,.5,.2],.2,30);Object.assign(boul,{on:1,x:a.x,y:a.y+20*a.s,z:0,r:0,s:.2});shake(.2);rocks(a.x,a.y+20*a.s,5,.5);dust(a.x,a.y+20*a.s,6,50,.7);SES.vur(1);
  await tween(.28,k=>{boul.z=165*k;boul.s=lerp(.3,1.1*a.b+.1,k);boul.r=k*.7;a.rx=-.3*a.s*k},ease.back);await wait(.05);SES.vin();
  const x0=boul.x,y0=boul.y,z0=boul.z;tween(.12,k=>{a.rx=lerp(-.3,.3,k)*a.s},ease.in2);
  await tween(.34,k=>{boul.x=lerp(x0,t.x,k);boul.y=lerp(y0,t.y-14*a.s,k);boul.z=lerp(z0,18,k*k)+Math.sin(k*PI)*150;boul.r=.7+k*5.5;if(Math.random()<.6)P({s:'duman'+(Math.random()*3|0),x:boul.x,y:boul.y,z:boul.z,s0:44,s1:70,life:.4,add:0,a:.3,c:[.9,.8,.65],rot:rnd(TAU)})});
  boul.on=0;yer(t.x,t.y-24*a.s,280,1);rocks(t.x,t.y,10,1.1);isle(e.l,0,-a.s,600);hopAll(t.x,t.y,560,null);if(e.g)isle([e.g],0,a.s,90);await wait(.28);await drop(a)}
async function saldir(e){const a=bul(e.no),t=bul(e.h);if(!a||!t||a.dead||t.dead)return;
  sonAgir++;if(e.st==='kaya')return kaya(a,t,e);
  const enb=Math.max(...units.filter(c=>!c.dead).map(c=>c.atk));
  if(e.st==='yar'||(e.st==='vur'&&e.a>=8&&e.a>=enb*.85&&sonAgir>3)){sonAgir=0;return agir(a,t,e)}
  return vurus(a,t,e)}

// ---------- savaş başı ve ölüm etkileri ----------
const arrows=[];
function drawArrows(){for(const A of arrows){const at=k=>[lerp(A.x0,A.x1,k),lerp(A.y0,A.y1,k),lerp(A.z0,A.z1,k)+Math.sin(k*PI)*A.arc],p=at(A.k),b=at(Math.max(0,A.k-.42)),d=at(Math.max(0,A.k-.03)),e=at(Math.max(.03,A.k));flat(SP.shadow,p[0]+p[2]*.2,p[1]+p[2]*.3,50,16,0,WHITE,.4);
  if(A.gulle){beam(SP.trail,...b,...p,24,24,[1,.7,.4],.5,1);bill(SP.gulle,...p,34,34,A.k*9);continue}
  beam(SP.trail,...b,...p,15,15,[1,.86,.5],.75,1);const[u,v]=toPx(...d),[m,n]=toPx(...e);bill(SP.ok,...p,74,12.5,Math.atan2(n-v,m-u),WHITE,1,0,.9,.5)}}
const ucur=async(x0,y0,z0,x1,y1,z1,d,arc,o={})=>{const A=Object.assign({x0,y0,z0,x1,y1,z1,k:0,arc},o);arrows.push(A);await tween(d,k=>{A.k=k});arrows.splice(arrows.indexOf(A),1);return A};
const BUYU={
  async ok(a,l){const hd=l.map(d=>bul(d.no)).filter(Boolean),all=[];
    l.forEach((d,i)=>{const t=bul(d.no);if(!t)return;all.push(wait(i*.1).then(()=>{const[ux,uy]=toward(a,t);SES.yay();a.kx-=ux*10;a.ky-=uy*12;glowFx(a.x+ux*50,a.y+uy*60,50,70,[1,.85,.4],.18);return ucur(a.x+ux*40,a.y+uy*50,46,t.x+rnd(-18,18),t.y+rnd(-20,20),16,.2,34)}).then(A=>{SES.sap();const[p,q]=toPx(A.x0,A.y0,A.z0),[u,v]=toPx(A.x1,A.y1,A.z1);if(!d.nz)t.stuck.push({x:(A.x1-t.x)/t.b,y:(A.y1-t.y)/t.b,r:Math.atan2(v-q,u-p),t:0});sparks(A.x1,A.y1,24,10,[1,.85,.5],380,0,-a.s);isle([d],0,-a.s,260);shake(.14)}))});
    for(let i=0;i<6;i++){const c=pick(hd);if(!c)break;const x=c.x+rnd(-90,90),y=c.y+rnd(30,95)*(c.s);all.push(wait(.1+i*.04).then(()=>ucur(x-150*a.s,y+220*a.s,560,x,y,0,.26,0)).then(A=>{const[p,q]=toPx(A.x0,A.y0,A.z0),[u,v]=toPx(x,y,0);marks.push({arrow:1,x,y,r:Math.atan2(v-q,u-p),t:0,life:3,a:1});dust(x,y,2,18,.4)}))}
    await Promise.all(all)},
  async gulle(a,l){for(const d of l){const t=bul(d.no);if(!t)continue;const[ux,uy]=toward(a,t);SES.pat();a.kx-=ux*16;a.ky-=uy*18;glowFx(a.x+ux*50,a.y+uy*60,44,120,[1,.7,.3],.2);for(let i=0;i<4;i++)P({s:'duman'+(i%3),x:a.x+ux*55,y:a.y+uy*66,z:40,vx:ux*rnd(40,150),vy:uy*rnd(40,150),vz:rnd(10,60),life:.7,s0:30,s1:80,add:0,a:.45,c:[.85,.85,.85],rot:rnd(TAU)});
    await ucur(a.x+ux*50,a.y+uy*60,44,t.x,t.y,16,.24,60,{gulle:1});SES.vur(1.5);freeze=.03;shake(.34,ux*9,uy*10);crack(t.x,t.y,80,{plates:0,life:2.6,ha:.6});rocks(t.x,t.y,4,.6);dust(t.x,t.y,6,56,.8);sparks(t.x,t.y,20,12,[1,.75,.35],520,ux,uy);glowFx(t.x,t.y,24,190,[1,.62,.25],.22,.7);isle([d],ux,uy,420)}},
  async yildirim(a,l){const st=[a.x,a.y+24,a.z+10],t=bul(l[0].no);tween(.25,k=>{post.dim=.5*k});for(let i=0;i<2;i++){SES.civ();for(let j=0;j<2;j++){const r=rnd(TAU);bolt(st,[st[0]+Math.cos(r)*78,st[1]+Math.sin(r)*78,rnd(6,50)],{life:.13,w:.4,rough:22,br:0})}glowFx(...st,120+i*40,[.5,.85,1],.2,.6);await wait(.1)}
    const hit=(d,from,w)=>{const c=bul(d.no);if(!c)return;bolt(from,[c.x,c.y,18],{w,rough:from[2]>300?92:34,br:from[2]>300?5:2,life:from[2]>300?.42:.3});c.zap=.7;sparks(c.x,c.y,20,w*20|0,[.6,.88,1],640*w);glowFx(c.x,c.y,26,300*w,[.45,.75,1],.32,.8);scorch(c.x,c.y+8,170*w,3);isle([d],rnd(-.4,.4),-a.s*.6,340*w)};
    SES.gok();flashScr([.82,.93,1],.5);freeze=.05;shake(.65,0,15);wave(t.x,t.y,0,.024);hit(l[0],[t.x+60,t.y-120,760],1.1);crack(t.x,t.y+10,120,{hot:[.35,.7,1],plates:0,life:3.5});ringFx(t.x,t.y,160,[.5,.8,1],.45);
    await wait(.13);for(const d of l.slice(1)){SES.civ();shake(.18);hit(d,[t.x,t.y,26],.6);await wait(.08)}tween(.4,k=>{post.dim=.5*(1-k)});await wait(.2)},
  async ates(a,l,kucuk){const at=async(d,i)=>{const t=bul(d.no);if(!t)return;const q=kucuk?.55:1,[ux,uy]=toward(a,t),s=[a.x+ux*30+(kucuk?rnd(-40,40):0),a.y+uy*40,56],yay=kucuk?rnd(60,190):110;if(!kucuk||i%2===0)SES.ates();
      await tween(kucuk?.3:.34,k=>{const x=lerp(s[0],t.x,k),y=lerp(s[1],t.y,k),z=lerp(s[2],22,k)+Math.sin(k*PI)*yay;for(let j=0;j<(kucuk?1:3);j++)P({s:'alev'+(j%3),x:x+rnd(-11,11)*q,y:y+rnd(-11,11)*q,z:z+rnd(-8,8),vx:rnd(-30,30),vy:rnd(-30,30),vz:rnd(0,60),life:rnd(.2,.42),s0:rnd(40,62)*q,s1:8,asp:1.2,rot:rnd(TAU),c:[1,.47,.1],c1:[.75,.05,.02],a:.8,add:.1});P({x,y,z,s0:150*q,s1:90*q,life:.07,c:[1,.42,.08],a:.4});P({x,y,z,s0:52*q,s1:36*q,life:.05,c:[1,.95,.7],a:.8})},ease.in2);
      SES[kucuk?'vur':'pat'](1);if(!kucuk)freeze=.04;flashScr([1,.55,.2],kucuk?.05:.16);shake(kucuk?.16:.45,ux*10*q,uy*12*q);if(!kucuk)wave(t.x,t.y,10,.022);glowFx(t.x,t.y,26,340*q,[1,.42,.1],.34,.6);ringFx(t.x,t.y,170*q,[1,.5,.15]);scorch(t.x,t.y,210*q,3);
      for(let j=0;j<(kucuk?8:22);j++){const r=rnd(TAU),v=rnd(90,400)*q;P({s:'alev'+(j%3),x:t.x,y:t.y,z:20,vx:Math.cos(r)*v,vy:Math.sin(r)*v*.8,vz:rnd(30,300),drag:3.4,life:rnd(.35,.7),s0:rnd(56,96)*q,s1:12,asp:1.2,rot:rnd(-.6,.6),vr:rnd(-3,3),c:[1,.5,.1],c1:[.7,.04,.02],a:.88,add:.08})}
      sparks(t.x,t.y,20,kucuk?5:16,[1,.65,.2],700*q);if(!kucuk)embers(t.x,t.y,18,70);t.burn=kucuk?.5:1;isle([d],ux,uy,460*q)};
    if(kucuk)await Promise.all(l.map((d,i)=>wait(i*.11).then(()=>at(d,i))));else for(const d of l)await at(d,0);await wait(.12)},
  alevler:(a,l)=>BUYU.ates(a,l,1),
  async zehir(a,l){for(const d of l){const t=bul(d.no);if(!t)continue;const[ux,uy]=toward(a,t);nois(.25,.2,'bandpass',900,2600,4);await tween(.24,k=>{const x=lerp(a.x+ux*40,t.x,k),y=lerp(a.y+uy*50,t.y,k),z=lerp(50,20,k)+Math.sin(k*PI)*60;P({x,y,z,s0:60,s1:12,life:.25,c:[.4,1,.2],a:.9});P({x,y,z,s0:24,s1:10,life:.06,c:[.9,1,.7]})},ease.in2);SES.sap();zehirFx(t);sparks(t.x,t.y,20,8,[.5,1,.3],320);shake(.12);isle([d],ux,uy,220)}}
};
const RENK={ok:[.95,.8,.35],gulle:[1,.6,.3],yildirim:[.4,.75,1],ates:[1,.35,.1],alevler:[1,.35,.1],zehir:[.4,1,.25]};
const spikes=[];
function drawSpikes(dt){spikes.sort((a,b)=>a.y-b.y);for(let i=spikes.length-1;i>=0;i--)if((spikes[i].t+=dt)>spikes[i].life)spikes.splice(i,1);for(const s of spikes){if(s.t<0)continue;const k=ease.back(clamp(s.t/.13)),a=clamp((s.life-s.t)/.25),h=s.h*k;flat(SP.shadow,s.x+12,s.y+6,46,24,.3,WHITE,.5*a);bill(SP['buz'+s.k],s.x,s.y,0,h*.42,h,s.r,WHITE,a,0,.5,1)}}
const NAD={ok:'ok yağdırıyor',gulle:'gülle atıyor',yildirim:'yıldırım çağırıyor',ates:'ateş atıyor',alevler:'alev püskürtüyor',zehir:'zehir tükürüyor'};

const OYNAT={
  async saldir(e){say('');await saldir(e)},
  async buyu(e){const a=bul(e.src);if(!a)return;say(`${Oyun.K[a.id].ad} ${NAD[e.tip]}`);await lift(a,RENK[e.tip]);await BUYU[e.tip](a,e.l);await drop(a)},
  async guc(e){let g=0;for(const d of e.l){const t=bul(d.no);if(!t||t.dead)continue;if(d.da)t.pa=1;if(d.dc)t.pc=1;t.atk=d.a;t.hp=d.c;if(d.dc>0)t.hp0=Math.max(t.hp0,d.c);if(!e.sessiz&&(d.da>0||d.dc>0)){g=1;gucTxt(t,d.da,d.dc);glowFx(t.x,t.y,14,190*t.b,[.5,1,.35],.4,.45);for(let i=0;i<5;i++)P({x:t.x+rnd(-46,46),y:t.y+rnd(-40,60),z:6,vz:rnd(120,260),life:rnd(.4,.7),s0:12,s1:2,c:[.6,1,.4]})}}
    if(!g)return;if(e.tip==='mehter'){const a=bul(e.src);SES.davul();if(a){a.vh=260;for(let i=0;i<3;i++)P({s:'ring',flat:1,x:a.x,y:a.y,s0:30,s1:320,fl:2,life:.6,c:[1,.75,.35],a:.8,t:-i*.12})}await wait(.3)}else SES.guc();await wait(.17)},
  async anahtar(e){SES.can();const l=e.l.map(bul).filter(t=>t&&!t.dead);for(const t of l){t.an[e.k]=1;rozetle(t);const c=e.k==='nazar'?[.35,.65,1]:e.k==='yd'?[.35,1,.88]:[.45,1,.3];ringFx(t.x,t.y,120*t.b,c);glowFx(t.x,t.y,26,240*t.b,c,.4,.6);t.vh=180}
    if(e.k==='nazar')await tween(.28,k=>{for(const t of l){t.shield=k;t.sfl=.7*(1-k)}},ease.out3);else await wait(.24)},
  async don(e){const a=bul(e.src),l=e.l.map(bul).filter(t=>t&&!t.dead);if(!a)return;say(`${Oyun.K[a.id].ad} ayaz salıyor`);await lift(a,[.55,.88,1],.2,60);await tween(.09,k=>{a.z=lerp(60,0,k);a.rx=.15*a.s*k},ease.in3);SES.vur(1);shake(.3);ringFx(a.x,a.y,150,[.6,.9,1]);dust(a.x,a.y,6,60,.7);
    await Promise.all(l.map(async t=>{const[ux,uy]=toward(a,t),L=Math.hypot(t.x-a.x,t.y-a.y),N=Math.max(3,Math.min(7,L/45|0));for(let i=0;i<N;i++){const d=60+(L-90)*i/(N-1),x=a.x+ux*d+rnd(-9,9),y=a.y+uy*d+rnd(-6,6);nois(.15,.09,'highpass',2600,5200);for(let j=0;j<2;j++)spikes.push({x:x+rnd(-20,20),y:y+rnd(-14,14),h:(rnd(44,70)+i*5)*t.b,r:rnd(-.34,.34),t:0,life:.85,k:j});for(let j=0;j<3;j++)P({s:'kar',x,y,z:10,vx:rnd(-90,90),vy:rnd(-70,70),vz:rnd(80,240),g:300,life:rnd(.4,.9),s0:rnd(9,17),s1:5,vr:rnd(-4,4),c:[.85,.97,1],a:.9});await wait(.032)}
      SES.buz();shake(.35,ux*10,uy*12);flashScr([.75,.93,1],.16);glowFx(t.x,t.y,24,280,[.4,.75,1],.3,.55);for(let i=0;i<9;i++){const r=i/9*TAU;spikes.push({x:t.x+Math.cos(r)*66*t.b,y:t.y+(Math.sin(r)*78+18)*t.b,h:rnd(60,100)*t.b,r:Math.cos(r)*.42,t:-rnd(.05),life:.8,k:i%2})}t.ice=1;t.tint=[.72,.92,1.12];kick(t,ux,uy,200)}));
    await wait(.35);await drop(a,.12)},
  async coz(e){const t=bul(e.no);if(!t)return;say(`${Oyun.K[t.id].ad} donmuş, vuramadı`);t.kx=rnd(-8,8);SES.cam();shake(.2);t.fl=.5;for(let i=0;i<16;i++){const r=rnd(TAU),v=rnd(80,330);P({s:'cam2',x:t.x+Math.cos(r)*50*t.b,y:t.y+Math.sin(r)*60*t.b,z:20,vx:Math.cos(r)*v,vy:Math.sin(r)*v,vz:rnd(100,360),g:1100,bounce:.3,life:rnd(.5,1.1),s0:rnd(10,22),s1:6,rot:rnd(TAU),vr:rnd(-12,12),add:0,c:[.8,.96,1]})}t.ice=0;t.tint=TINT;await wait(.4)},
  async olum(e){await wait(.07);const l=e.l.map(bul).filter(c=>c&&!c.dead);if(!l.length)return;SES.vur(1);SES.olum();for(const c of l){die(c);const s=sira[c.yan],i=s.indexOf(c);if(i>=0)s.splice(i,1)}await wait(.26);yerles()},
  async vasiyet(e){const c=bul(e.no);if(!c)return;P({s:'ring',flat:1,x:c.x,y:c.y,s0:30,s1:190,fl:2,life:.5,c:[.75,.45,1],a:.9});P({s:'rz_vasiyet',x:c.x,y:c.y,z:20,vz:120,life:.7,s0:40,s1:64,add:0,a:1,fin:.15});SES.ruh();await wait(.16)},
  async cagir(e){const c=birim(e.u,e.s);sira[e.s].splice(e.x,0,c);yerles();c.b=c.tb;c.x=c.hx;c.y=c.hy;
    if(e.tip==='anka'){SES.ates();c.a=0;for(let i=0;i<46;i++){const r=i/46*TAU*3;P({s:'alev'+(i%3),x:c.x+Math.cos(r)*(70-i),y:c.y+Math.sin(r)*(60-i),z:i*3,vz:rnd(60,240),life:rnd(.4,.8),s0:rnd(40,80),s1:10,asp:1.2,c:[1,.5,.1],c1:[.8,.06,.02],a:.85,add:.1,t:-i*.009})}await wait(.36);SES.can();flashScr([1,.6,.2],.2);c.fl=1;ringFx(c.x,c.y,190,[1,.6,.2]);await tween(.22,k=>{c.a=k;c.z=160*(1-k);c.sc=1.3-.3*k},ease.out3);return}
    if(e.tip==='dogus'||e.tip==='diril'){SES.ruh();const m=e.tip==='dogus'?[.35,1,.88]:[.7,.45,1];P({s:'tug',flat:1,x:c.x,y:c.y,s0:40,s1:210,fl:2,life:.8,c:m,a:.95,vr:1.6});c.a=0;await wait(.2);for(let i=0;i<4;i++)P({s:'glow',x:c.x,y:c.y,z:i*100,s0:130,s1:190,asp:1.7,life:.6,c:m,a:.5,fin:.2});c.fl=1;await tween(.22,k=>{c.z=360*(1-k);c.a=clamp(k*3);c.sc=1.2-.2*k;c.rz=(1-k)*.5},ease.in2);SES.vur(1);shake(.22);dust(c.x,c.y,7,70*c.b,.8);ringFx(c.x,c.y,140*c.b,m);return}
    c.a=0;SES.koy();await tween(.18,k=>{c.z=140*(1-k);c.a=k;c.sc=.6+.4*k},ease.in2);dust(c.x,c.y+40*c.b,5,50*c.b,.6);if(e.tip==='golge')ringFx(c.x,c.y,130,[.6,.4,.9])},
  async son(){}
};

// ---------- akış ----------
function savasTemizle(){units.length=heroes.length=parts.length=shards.length=texts.length=bolts.length=arrows.length=spikes.length=cracks.length=marks.length=0;boul.on=0;post.dim=0;BIR={};sira=[[],[]];cam.trauma=0}
async function savasOynat(x){
  savasTemizle();atla=false;sonAgir=2;const ilk=x.log[0],gor=new Map();
  for(const e of x.log){const l=e.t==='bas'?[...e.y[0].map(u=>[u,0]),...e.y[1].map(u=>[u,1])]:e.t==='cagir'?[[e.u,e.s]]:[];for(const[u,s]of l){const n=spAdi(u.k,s,u.al);if(!gor.has(n))gor.set(n,[n,u.k,s,u.al])}}
  atlasKartlar([...gor.values()],[['hb',x.foto.kh,0],['hr',x.foto.rkh,1]]);
  heroes.push({sp:'hb',hp:x.foto.can,w:104},{sp:'hr',hp:x.foto.rcan,w:104});for(const h of heroes)Object.assign(h,{x:0,y:0,z:0,rx:0,ry:0,rz:0,sc:1,b:1,a:1,fl:0,kx:0,ky:0,wx:0,wy:0,hop:0});
  ilk.y.forEach((l,s)=>l.forEach(u=>sira[s].push(birim(u,s))));yerles(true);savasta=true;
  for(const c of units){c.a=0;c.z=260}SES.davul();
  await Promise.all(units.slice().map((c,i)=>wait(.05+.045*(i%7)).then(()=>tween(.24,k=>{c.z=260*(1-k);c.a=clamp(k*3)},ease.in2)).then(()=>{dust(c.x,c.y+50*c.b,2,30,.5);SES.tik();shake(.05)})));
  say(`Rakip: ${Oyun.H[x.foto.rkh].ad}${x.hayalet?' (hayaleti)':''}`);await wait(.5);
  for(const e of x.log.slice(1)){if(atla)break;await OYNAT[e.t](e)}
  say('');
  const son=x.log[x.log.length-1];
  if(atla){ // son hâle geç
    parts.length=shards.length=texts.length=bolts.length=arrows.length=spikes.length=0;boul.on=0;post.dim=0;for(const c of units){c.mes=c.top=c.z=c.rx=c.rz=0;c.sc=1;c.aura=null;c.stuck.length=0}
    const sag=new Set(son.kalan),dur={};for(const e of x.log){const f=u=>dur[u.no]={a:u.a,c:u.c,an:Object.assign({},u.an)};if(e.t==='bas')e.y.flat().forEach(f);if(e.t==='cagir')f(e.u);if(e.t==='guc')for(const d of e.l){dur[d.no].a=d.a;dur[d.no].c=d.c}if(e.t==='anahtar')for(const n of e.l)dur[n].an[e.k]=1;for(const d of[...(e.t==='saldir'||e.t==='buyu'?e.l:[]),...(e.g?[e.g]:[])]){if(d.nz)dur[d.no].an.nazar=0;else dur[d.no].c=d.c}}
    for(const c of units)c.dead=!sag.has(c.no);for(const e of x.log)if(e.t==='cagir'&&sag.has(e.u.no)&&!bul(e.u.no))birim(e.u,e.s);
    sira=[[],[]];for(const n of son.kalan){const c=bul(n),d=dur[n];c.dead=false;c.a=1;c.hp=d.c;c.atk=d.a;c.an=d.an;c.shield=d.an.nazar?1:0;c.ice=0;c.tint=TINT;rozetle(c);sira[c.yan].push(c)}yerles(true);atla=false}
  if(window.__em){const k=sira.flat().filter(c=>!c.dead).map(c=>c.no).sort((a,b)=>a-b).join(),q=son.kalan.slice().sort((a,b)=>a-b).join();window.__em.savas=(window.__em.savas||0)+1;if(k!==q)window.__em.fark=(window.__em.fark||[]).concat(`${k} | ${q}`)}
  // sonuç
  const kz=son.kazanan;if(kz<0){$('sonucyazi').textContent='Berabere';$('sonucyazi').className='';SES.tik()}
  else{const W=sira[kz].filter(c=>!c.dead),h=heroes[1-kz];$('sonucyazi').textContent=kz?'Bu turu kaybettin':'Meydan senin!';$('sonucyazi').className=kz?'kotu':'iyi';kz?SES.olum():SES.can();$('sonucyazi').hidden=false;
    for(const c of W){c.aura=[1,.82,.35];c.auraA=.9;c.vh=260}await wait(.35);
    await Promise.all(W.map((c,j)=>wait(j*.07).then(async()=>{const q=[c.x,c.y];await tween(.38,k=>{const X=lerp(q[0],h.x,k),Y=lerp(q[1],h.y,k),z=40+Math.sin(k*PI)*170;P({x:X,y:Y,z,s0:80,s1:14,life:.28,c:[1,.75,.3],a:.8});P({x:X,y:Y,z,s0:34,s1:20,life:.08})},ease.in2)})));
    if(!(x.hayalet&&!kz)){h.hp-=x.n;h.fl=1;yer(h.x,h.y,150,.85);hurtTxt(h.x,h.y-10,x.n,1.25);hopAll(h.x,h.y,380,null)}}
  $('sonucyazi').hidden=false;await wait(1)}

let kirli=true;
function frame(dt,real){
  if(resize()){sahneOlcu();if(savasta)yerles(true);kirli=true}
  if(freeze>0){freeze-=real;dt*=.05}
  runClock(dt);if(!savasta&&!kirli&&!parts.length&&!cracks.length&&cam.trauma<=0)return;kirli=false;
  runCam(dt,real);for(let r=dt;r>0;r-=1/40){const q=Math.min(r,1/40);runUnits(q)}runParts(dt);for(const h of heroes)h.fl=Math.max(0,h.fl-dt*4);
  begin();useTex(texG);const m=GW/2;setQ(0,-m,-m,0);setQ(1,m,-m,0);setQ(2,m,m,0);setQ(3,-m,m,0);emit({u0:0,v0:0,u1:1,v1:1},WHITE,1,0,0);
  drawCracks(dt);drawParts(true);
  if(savasta){for(const h of heroes)drawHero(h,now);
    const o=units.filter(c=>!c.dead).sort((a,b)=>(a.top-b.top)||(a.z+a.hop-b.z-b.hop)||(a.y-b.y));for(const c of o)drawUnit(c,now);for(const c of o)drawUnitTop(c,now)}
  if(post.dim>.01){for(let i=0;i<4;i++){Q[i*3]=[-1,1,1,-1][i];Q[i*3+1]=[1,1,-1,-1][i];Q[i*3+2]=1}emit(SP.px,[.02,.04,.12],post.dim,0,0)}
  drawSpikes(dt);drawShards(dt);
  if(boul.on){flat(SP.shadow,boul.x+boul.z*.26,boul.y+boul.z*.38+10,150*boul.s,130*boul.s,0,WHITE,.8);bill(SP.kaya,boul.x,boul.y,boul.z,112*boul.s,112*boul.s,boul.r)}
  drawParts(false);drawArrows();drawBolts(dt);drawTexts(dt);finish()}
