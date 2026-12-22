// ---- görüntü ----
const APP=document.getElementById('app'),CV=document.getElementById('c'),CX=CV.getContext('2d',{alpha:false});
const V={w:0,h:0,k:1,ox:0,oy:0,dpr:1,rot:false,bg:null,s:1};let SPR=new Map();
function resize(){const iw=innerWidth,ih=innerHeight;V.rot=ih>iw*1.05;V.w=V.rot?ih:iw;V.h=V.rot?iw:ih;APP.classList.toggle('rot',V.rot);APP.style.width=V.w+'px';APP.style.height=V.h+'px';V.dpr=Math.min(devicePixelRatio||1,2.5);
 CV.width=Math.round(V.w*V.dpr);CV.height=Math.round(V.h*V.dpr);V.k=Math.min(V.w/W0,V.h/H0);V.ox=(V.w-W0*V.k)/2;V.oy=(V.h-H0*V.k)/2;V.s=V.k*V.dpr;SPR=new Map();
 V.bg=document.createElement('canvas');V.bg.width=CV.width;V.bg.height=CV.height;const c=V.bg.getContext('2d');c.setTransform(V.s,0,0,V.s,V.ox*V.dpr,V.oy*V.dpr);terrain(c);
 document.documentElement.style.setProperty('--u',clamp(V.h/390,.82,1.5));if(typeof uiPlace==='function')uiPlace()}
const toW=(x,y)=>[(x-V.ox)/V.k,(y-V.oy)/V.k],toS=(x,y)=>[x*V.k+V.ox,y*V.k+V.oy];
const evXY=e=>V.rot?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
// parça önbelleği: her kare bir kez çizilir, sonra kopyalanır
function spr(key,ox,oy,w,h,fn,fl){const kk=fl?key+'*':key;let v=SPR.get(kk);if(!v){v=document.createElement('canvas');v.width=Math.ceil(w*V.s);v.height=Math.ceil(h*V.s);const c=v.getContext('2d');c.scale(V.s,V.s);c.translate(ox,oy);fn(c);if(fl){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(255,255,255,.42)';c.fillRect(0,0,v.width,v.height)}SPR.set(kk,v)}return v}
function put(c,v,x,y,ox,oy,flip,s){const w=v.width/V.s,h=v.height/V.s;if(!flip&&!s){c.drawImage(v,x-ox,y-oy,w,h);return}c.save();c.translate(x,y);c.scale((flip?-1:1)*(s||1),s||1);c.drawImage(v,-ox,-oy,w,h);c.restore()}
const BX={hu:[34,92,86,100],aga:[46,118,110,126],ota:[44,100,112,114],zir:[42,96,96,104],peh:[62,152,166,170],tep:[86,196,236,212],atl:[52,112,112,120]};
const FN={esk:(c,p)=>human(c,LOOK.esk,p),zir:(c,p)=>human(c,LOOK.zir,p),ota:(c,p)=>human(c,LOOK.ota,p),peh:pehlivan,tep:tepegoz,atl:atli,aga:(c,p)=>human(c,LOOK.aga,p),yen1:(c,p)=>human(c,LOOK.yen,p),yen2:(c,p)=>human(c,LOOK.yen2,p),yen3:(c,p)=>human(c,LOOK.yen3,p)};
const SC={esk:.98,zir:1.04,ota:1.02,peh:.9,tep:.98,atl:.94,aga:1.06,yen1:.92,yen2:.92,yen3:.95};
function chr(c,k,x,y,face,o,al){const b=BX[k]||BX.hu,p={};let tag;if(o.a>=0){const f=Math.min(11,o.a*12|0);p.a=(f+.5)/12;tag='a'+f}else if(o.w!=null){const f=(o.w*12|0)%12;p.w=f/12;tag='w'+f}else{const f=((o.i||0)*6|0)%6;p.i=f/6;tag='i'+f}
 const v=spr(k+tag,b[0],b[1],b[2],b[3],c=>FN[k](c,p),o.hit>0);if(al!=null)c.globalAlpha=al;put(c,v,x,y,b[0],b[1],face<0,SC[k]);if(al!=null)c.globalAlpha=1}
const shd=(c,x,y,r)=>{c.fillStyle='rgba(40,40,15,.28)';c.beginPath();c.ellipse(x,y+1,r,r*.36,0,0,TAU);c.fill()};
function bar(c,x,y,w,f,col){if(f>=1)return;c.fillStyle=INK;c.fillRect(x-w/2-1.4,y-1.4,w+2.8,6.4);c.fillStyle='#7d1c17';c.fillRect(x-w/2,y,w,3.6);c.fillStyle=col||'#7ed957';c.fillRect(x-w/2,y,w*clamp(f,0,1),3.6)}
let SEL={slot:-1,prev:null,mode:null,hero:0};// arayüzün seçimi
function ringD(c,x,y,r,col,fill){c.beginPath();c.ellipse(x,y,r,r*YR,0,0,TAU);if(fill){c.fillStyle=fill;c.fill()}c.lineWidth=5;c.strokeStyle='rgba(25,12,8,.35)';c.stroke();c.lineWidth=2.6;c.setLineDash([12,8]);c.lineDashOffset=-performance.now()/60;c.strokeStyle=col;c.stroke();c.setLineDash([])}
function drawTower(c,t,tm){const k=t.k,l=t.l,pp=t.pop>0?1+Math.sin(t.pop/.35*Math.PI)*.12:0,b=[60,196,120,222];c.save();c.translate(t.x,t.y);if(pp)c.scale(2-pp,pp);
 if(k==='arch'){put(c,spr('ab'+l,...b,c=>TW.archB(c,l)),0,0,60,196);const h=[56,64,72][l-1],A=(x,on)=>{const r=Math.round((t.r||0)*6)/6,f=on&&t.at>=0?Math.min(5,t.at*6|0):-1;put(c,spr('ar'+l+r+'_'+f,34,84,90,100,c=>archer(c,l>2?GOLD:l>1?TQ:0,{r,a:f>=0?(f+.5)/6*.9+.5>1?.99:.55+f*.08:null})),x*t.face,-h-1,34,84,t.face<0,.8)};A(l>1?-9:0,l<2||t.n%2);if(l>1)A(10,!(t.n%2));put(c,spr('af'+l,...b,c=>TW.archF(c,l)),0,0,60,196)}
 else if(k==='barr'){put(c,spr('ba'+l,...b,c=>TW.barr(c,l)),0,0,60,196);flag(c,l>1?-24:24,-78,l>2?34:26,20,12,tm+t.i)}
 else if(k==='can'){put(c,spr('ca'+l,...b,c=>TW.can(c,l)),0,0,60,196);const r=Math.round((t.r||-.3)*8)/8,f=t.at>=0?Math.min(7,t.at*8|0):-1;put(c,spr('gu'+l+r+'_'+f,56,66,112,90,c=>TW.gun(c,l,{r,a:f<0?null:(f+.5)/8})),0,-[26,31,36][l-1]-2,56,66,t.face<0)}
 else{put(c,spr('mb'+l,...b,c=>TW.mehB(c,l)),0,0,60,196);const f=t.beat<.5?Math.min(9,t.beat/.5*10|0):-1;put(c,spr('mm'+f,34,92,86,100,c=>human(c,LOOK.meh,f<0?{i:0}:{a:clamp(.42+f*.058,0,1)})),-3,-16,34,92,false,.82);davul(c,10,-32,9,t.beat);if(l>1){kos(c,-20,-12);kos(c,22,-10)}put(c,spr('mf'+l,...b,c=>TW.mehF(c,l)),0,0,60,196)}
 if(t.stun>0){const y=k==='arch'?-120:-90;for(let i=0;i<4;i++){const a=tm*4+i*TAU/4;starS(c,Math.cos(a)*26,y+Math.sin(a)*8,5,GOLD)}}
 else if(t.bf>0){const y=(k==='arch'?[-116,-124,-168]:k==='barr'?[-96,-104,-122]:k==='can'?[-74,-82,-90]:[-150,-150,-150])[l-1]+Math.sin(tm*4+t.i)*2;note(c,k==='barr'?-6:22,y)}
 c.restore()}
const note=(c,x,y)=>{ln(c,[x+3,y+6,x+3,y-5,x+9,y-3],INK,4.6);ell(c,x,y+6,4.4,3.6,INK);ln(c,[x+3,y+6,x+3,y-5,x+9,y-3],GOLD,1.9);ell(c,x,y+6,3,2.2,GOLD)};
function starS(c,x,y,r,f){c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-1.57,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=f;c.fill();c.lineWidth=1.6;c.strokeStyle=INK;c.lineJoin='round';c.stroke()}
function txt(c,s,x,y,sz,f,al,r){c.save();c.translate(x,y);if(r)c.rotate(r);c.globalAlpha=al==null?1:al;c.font=sz+'px Lilita,"Baloo",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=sz*.28;c.strokeStyle=INK;c.strokeText(s,0,0);c.fillStyle=f;c.fillText(s,0,0);c.restore()}
const CLOUD=[[260,60,1],[900,-20,1.3],[-160,420,1.1]];
function render(tm,demo){const c=CX,g=G;c.setTransform(1,0,0,1,0,0);let sx=0,sy=0;if(g.shake>0){sx=Math.sin(tm*70)*g.shake*14*V.s;sy=Math.cos(tm*83)*g.shake*10*V.s}c.drawImage(V.bg,sx,sy);if(sx||sy){c.drawImage(V.bg,0,0,V.bg.width,2,0,0,V.bg.width,Math.max(0,sy))}
 c.setTransform(V.s,0,0,V.s,V.ox*V.dpr+sx,V.oy*V.dpr+sy);
 // su parıltısı
 c.lineCap='round';c.lineWidth=2.2;c.strokeStyle='rgba(255,255,255,.55)';c.beginPath();for(let i=0;i<34;i++){const y=((i*37+tm*26)%1240)-300;if(Math.abs(y-BRY)<48)continue;const x=riverX(y)+((i*53)%36)-18,w=5+(i*7)%6;c.moveTo(x-w,y);c.quadraticCurveTo(x,y+3,x+w,y)}c.stroke();
 // yer işaretleri
 for(const f of g.fx){const q=Math.min(1,f.t/f.T);if(f.k==='ring'){c.globalAlpha=(1-q)*.9;c.lineWidth=7*(1-q)+1.5;c.strokeStyle='#ffe9a8';c.beginPath();c.ellipse(f.x,f.y,f.r*q,f.r*q*YR,0,0,TAU);c.stroke();c.globalAlpha=(1-q)*.16;c.fillStyle='#ffe9a8';c.fill();c.globalAlpha=1}
  else if(f.k==='hring'){c.globalAlpha=(1-q)*.8;c.lineWidth=4*(1-q)+1;c.strokeStyle='#7dea95';c.beginPath();c.ellipse(f.x,f.y,f.r*q,f.r*q*YR,0,0,TAU);c.stroke();c.globalAlpha=1}
  else if(f.k==='quake'){c.globalAlpha=1-q;c.lineWidth=9*(1-q)+2;c.strokeStyle='#7d5a2a';c.beginPath();c.ellipse(f.x,f.y,f.r*ease(q),f.r*ease(q)*YR,0,0,TAU);c.stroke();for(let i=0;i<7;i++){const a=i*TAU/7;ln(c,[f.x+Math.cos(a)*20,f.y+Math.sin(a)*14,f.x+Math.cos(a+.1)*50,f.y+Math.sin(a+.1)*32,f.x+Math.cos(a-.05)*80,f.y+Math.sin(a-.05)*52],'#4b2f17',3)}c.globalAlpha=1}
  else if(f.k==='aim'){c.globalAlpha=Math.min(1,(1-q)*3);ringD(c,f.x,f.y,f.r,'#fff','rgba(216,38,44,.16)');c.globalAlpha=1}
  else if(f.k==='mark'){c.globalAlpha=1-q;c.lineWidth=3;c.strokeStyle='#fffaf0';c.beginPath();c.ellipse(f.x,f.y,8+q*16,(8+q*16)*.5,0,0,TAU);c.stroke();c.globalAlpha=1}
  else if(f.k==='blast'){c.globalAlpha=.4*(1-q);ell(c,f.x,f.y,f.r*.6,f.r*.36,'#3a2414');c.globalAlpha=1}
  else if(f.k==='stick'){c.globalAlpha=Math.min(1,(1-q)*2);ln(c,[f.x,f.y,f.x+5,f.y-17],'#6b4526',2);ln(c,[f.x+4,f.y-13,f.x+8,f.y-19],'#fffaf0',3);c.globalAlpha=1}}
 const S=SEL;if(S.slot>=0){const t=g.tw[S.slot];let r=0;if(S.prev&&TOW[S.prev])r=TOW[S.prev].rng[0];else if(t.k)r=TOW[t.k].rng[S.prev==='up'?t.l:t.l-1];if(r)ringD(c,t.x,t.y,r,'#fffaf0','rgba(255,250,240,.14)')}
 if(S.mode==='rally'){const t=g.tw[S.slot0];ringD(c,t.x,t.y,TOW.barr.rng[t.l-1]+20,'#ffe14d','rgba(255,225,77,.16)')}
 for(const t of g.tw)if(t.sd&&(S.slot===t.i||S.mode==='rally'&&S.slot0===t.i))flag(c,t.ral.x,t.ral.y,30,16,10,tm,'#1fa3a3');
 // sıralı çizim
 const L=[];for(const d of DEC)L.push([d.y,0,d]);for(const t of g.tw)if(t.k)L.push([t.y+6,1,t]);for(const e of g.en)L.push([e.y,2,e]);for(const t of g.tw)if(t.sd)for(const s of t.sd)if(!s.dead)L.push([s.y,3,s]);if(!g.hero.dead)L.push([g.hero.y,4,g.hero]);L.push([BRY+36,5],[GATE[1]-6,6]);for(const f of g.fx)if(f.k==='fall')L.push([f.y,7,f]);L.sort((a,b)=>a[0]-b[0]);
 for(const[,k,o]of L){
  if(k===0){const a=DR[o.k],b=a[0];if(o.x<-V.ox/V.k-70||o.x>W0+V.ox/V.k+70)continue;put(c,spr('d'+o.k+o.v,...b,c=>a[1](c,o.v)),o.x,o.y,b[0],b[1],0,o.s);if(o.k==='mill')millBlades(c,o.x,o.y,tm)}
  else if(k===1)drawTower(c,o,tm);
  else if(k===2){const b=o.b;let al=null;if(o.d>PLEN-26)al=clamp((PLEN-o.d)/26,0,1);shd(c,o.x,o.y,b.r*1.15);const wk=o.at<0&&!o.bl.some(s=>s.lock);chr(c,o.k,o.x,o.y,o.face,o.at>=0?{a:o.at,hit:o.hit}:wk?{w:o.ph,hit:o.hit}:{i:tm*1.4%1,hit:o.hit},al);if(o.slow>0)for(let i=0;i<2;i++){const a=tm*5+i*3.1;note(c,o.x+Math.cos(a)*b.r,o.y-b.h-4+Math.sin(a)*4)}bar(c,o.x,o.y-b.h-9,b.boss?70:b.r*2.2,o.hp/o.mx,b.boss?'#ff8a3c':'#7ed957')}
  else if(k===3){shd(c,o.x,o.y,11);chr(c,'yen'+o.tw.l,o.x,o.y,o.face,o.at>=0?{a:o.at,hit:o.hit}:o.walk?{w:o.ph,hit:o.hit}:{i:(tm*1.2+o.j*.3)%1,hit:o.hit});bar(c,o.x,o.y-74,24,o.hp/TOW.barr.hp[o.tw.l-1],'#59c3ff')}
  else if(k===4){if(!demo||1){c.lineWidth=2.6;c.strokeStyle=S.hero>0?'#ffe14d':'rgba(255,225,77,.75)';c.beginPath();c.ellipse(o.x,o.y+1,18,7.6,0,0,TAU);c.fillStyle='rgba(40,40,15,.28)';c.fill();c.stroke();if(o.spin>0){const n=(.7-o.spin)/.7;chr(c,'aga',o.x,o.y,(n*8|0)%2?1:-1,{a:.62});c.globalAlpha=.85;for(let i=0;i<3;i++){const a=n*TAU*2.5+i*TAU/3;c.lineWidth=9-i*2;c.strokeStyle=i?'rgba(255,255,255,.6)':'#fffaf0';c.beginPath();c.ellipse(o.x,o.y-20,AB.a1.r*.78,AB.a1.r*.78*.5,0,a,a+1.5);c.stroke()}c.globalAlpha=1}
   else chr(c,'aga',o.x,o.y,o.face,o.at>=0?{a:o.at,hit:o.hit}:o.walk?{w:o.ph,hit:o.hit}:{i:tm*1.1%1,hit:o.hit});bar(c,o.x,o.y-104,36,o.hp/HERO.hp,'#59c3ff')}}
  else if(k===5){const bx=riverX(BRY);put(c,spr('brg',84,40,168,80,c=>{c.translate(-bx,-(BRY+34));bridgeFront(c)}),bx,BRY+34,84,40)}
  else if(k===6){put(c,spr('cas',146,186,292,210,c=>castleBack(c)),GATE[0],GATE[1]-4,146,186,0,CS);at(c,GATE[0],GATE[1]-4,0,c=>castleFlags(c,0,0,tm),CS)}
  else if(k===7){const q=Math.min(1,o.t/o.T);c.save();c.translate(o.x,o.y);c.rotate(-o.face*ease(Math.min(1,q*1.6))*1.4);chr(c,o.k,0,0,o.face,{i:0},1-q*q);c.restore()}}
 // mermiler
 for(const p of g.pr){const q=p.t/p.T,h=p.k==='can'?95:26,f=t=>[lerp(p.x0,p.x1,t),lerp(p.y0,p.y1,t)-Math.sin(t*Math.PI)*h],[x,y]=f(q);if(p.k==='arch'){const[a,b]=f(Math.min(1,q+.05)),r=Math.atan2(b-y,a-x);at(c,x,y,r,c=>{ln(c,[-13,0,9,0],INK,3.6);ln(c,[-13,0,9,0],'#a5652f',1.7);pth(c,'M7 -3.4 L15 0 L7 3.4Z','#e9eef1',1.2);pth(c,'M-14 0 L-18 -3.4 L-11 -2 L-11 2 L-18 3.4Z',p.l>2?GOLD:'#fffaf0',1)})}
  else{shd(c,lerp(p.x0,p.x1,q),lerp(p.y0+44,p.y1,q),7);const R=[6,7,8.4][p.l-1];ell(c,x,y,R,R,'#3c4149',LW);ell(c,x-2,y-2.4,2,2,'#9aa2ae')}}
 for(const r of g.rain)if(r.t<.3){const q=r.t/.3,x=r.x+q*60,y=r.y-q*330;at(c,x,y,1.75,c=>{ln(c,[-15,0,9,0],INK,3.8);ln(c,[-15,0,9,0],'#a5652f',1.8);pth(c,'M7 -3.4 L15 0 L7 3.4Z','#e9eef1',1.2);pth(c,'M-16 0 L-20 -3.4 L-13 -2 L-13 2 L-20 3.4Z','#e5483c',1)})}
 // efektler
 for(const f of g.fx){const q=Math.min(1,f.t/f.T);
  if(f.k==='puff'||f.k==='dust'){const R=f.k==='dust'?34:f.r,n=f.k==='dust'?9:6;c.globalAlpha=1-q*q;for(let i=0;i<n;i++){const a=i*TAU/n+f.x,d=R*(.3+ease(q)*.9);ell(c,f.x+Math.cos(a)*d,f.y-8-q*14+Math.sin(a)*d*.5,(1-q)*R*.36+1,(1-q)*R*.36+1,'#fff4dc',1.6,0,'#b79f73')}c.globalAlpha=1}
  else if(f.k==='smoke'){c.globalAlpha=1-q;for(let i=0;i<5;i++)ell(c,f.x+i*5-10+q*12,f.y-q*20-i*3,5+q*9,5+q*9,'#f1eee6',1.4,0,'#a39d90');if(q<.25)ell(c,f.x,f.y,11,8,'#ffd23c',2,0,'#e5641a');c.globalAlpha=1}
  else if(f.k==='blast'){const R=f.r*(.35+ease(Math.min(1,q*2))*.55);c.globalAlpha=1-q;for(let i=0;i<8;i++){const a=i*TAU/8+f.x;ell(c,f.x+Math.cos(a)*R*.7,f.y-10+Math.sin(a)*R*.42-q*16,R*.3*(1-q*.4),R*.3*(1-q*.4),i%2?'#ffb02e':'#f1eee6',1.8)}if(q<.35)ell(c,f.x,f.y-10,R*.6,R*.45,'#fff2b0',2.4,0,'#ff7a1a');c.globalAlpha=1}
  else if(f.k==='hit'){const R=9*(1-q)+3;for(let i=0;i<4;i++){const a=i*TAU/4+.6;ln(c,[f.x+Math.cos(a)*3,f.y+Math.sin(a)*3,f.x+Math.cos(a)*R,f.y+Math.sin(a)*R],'#fffbe0',2.6)}}
  else if(f.k==='star'){for(let i=0;i<7;i++){const a=i*TAU/7-1.5;c.globalAlpha=1-q;starS(c,f.x+Math.cos(a)*(14+q*44),f.y+Math.sin(a)*(10+q*34),7*(1-q*.5),GOLD)}c.globalAlpha=1}
  else if(f.k==='heal'){c.globalAlpha=1-q;const y=f.y-q*24;ln(c,[f.x-4,y,f.x+4,y],'#2f8f3c',5);ln(c,[f.x,y-4,f.x,y+4],'#2f8f3c',5);ln(c,[f.x-4,y,f.x+4,y],'#a6f58b',2.4);ln(c,[f.x,y-4,f.x,y+4],'#a6f58b',2.4);c.globalAlpha=1}
  else if(f.k==='coin'){c.globalAlpha=Math.min(1,(1-q)*2);const y=f.y-ease(q)*26;ell(c,f.x-13,y,6,6,GOLD,1.8);ell(c,f.x-13,y,2.6,2.6,'',1.2,0,GOLD2);txt(c,f.s,f.x+6,y+1,15,'#ffe89a',Math.min(1,(1-q)*2));c.globalAlpha=1}
  else if(f.k==='leak')txt(c,f.s,f.x,f.y-q*36,30,'#ff6a5a',1-q*q);
  else if(f.k==='word')txt(c,f.w||(f.w=pick(LANG==='tr'?['GÜM!','BAM!','GÜMBÜR!']:['BOOM!','BAM!','KABOOM!'])),f.x,f.y-q*14,24*(q<.2?.6+q*2:1),'#ffd23c',Math.min(1,(1-q)*3),-.12)}
 // erken işaret: bulut gölgesi
 for(const q of CLOUD){const x=((q[0]+tm*9)%1900)-300;c.fillStyle='rgba(30,60,40,.055)';c.beginPath();c.ellipse(x,q[1]+120,130*q[2],46*q[2],0,0,TAU);c.ellipse(x+90*q[2],q[1]+100,90*q[2],40*q[2],0,0,TAU);c.fill()}
 if(S.mode==='aim'&&S.px!=null)ringD(c,S.px,S.py,AB.a2.r,'#fff','rgba(216,38,44,.2)')}
