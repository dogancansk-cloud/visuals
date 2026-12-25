// ---- giriş ekranı ve ana döngü ----
let TB=null,TBk='';
function titleBg(){const k=CV.width+'x'+CV.height;if(TBk===k)return TB;TBk=k;TB=document.createElement('canvas');TB.width=CV.width;TB.height=CV.height;const c=TB.getContext('2d'),W=V.w/V.h*640;c.scale(TB.height/640,TB.height/640);
 let g=c.createLinearGradient(0,0,0,470);g.addColorStop(0,'#2f8fc0');g.addColorStop(.55,'#8fd0dc');g.addColorStop(1,'#ffe3a6');c.fillStyle=g;c.fillRect(0,0,W,640);const m=W/2;
 c.save();c.translate(m,330);for(let i=0;i<18;i++){c.rotate(TAU/18);c.fillStyle='rgba(255,245,205,.17)';c.beginPath();c.moveTo(0,0);c.lineTo(900,-78);c.lineTo(900,78);c.fill()}c.restore();
 const hill=(a,f,s,r,h)=>{c.beginPath();c.moveTo(-10,640);for(let x=-10;x<=W+10;x+=10)c.lineTo(x,a+Math.sin(x/r+s)*h+Math.sin(x/r*2.3+s*2)*h*.4);c.lineTo(W+10,640);c.closePath();c.fillStyle=f;c.fill()};
 const r=rng(9);for(const[n,w,hh,f,f2]of[[7,210,120,'#a9cdd6','#dcecec'],[8,170,86,'#86b3c0','#a4c8cf']])for(let i=0;i<=n;i++){const x=W*i/n+(r()-.5)*50,h=hh*(.75+r()*.5),y=452-h;pth(c,`M${x-w} 470 Q${x-w*.3} ${y+h*.35} ${x-10} ${y+3} Q${x} ${y-4} ${x+10} ${y+4} Q${x+w*.35} ${y+h*.4} ${x+w} 470Z`,f);pth(c,`M${x-30} ${y+24} Q${x-14} ${y+6} ${x} ${y} Q${x+14} ${y+7} ${x+32} ${y+27} L${x+15} ${y+21} L${x+4} ${y+30} L${x-10} ${y+20}Z`,f2)}
 hill(425,'#7fb58d',1,190,22);hill(462,'#79ae48',2.4,240,16);
 for(let i=0;i<26;i++){const x=r()*W,y=458+r()*24;if(Math.abs(x-m)<190)continue;const k=r()<.6?'cyp':'pine';at(c,x,y,0,c=>DR[k][1](c,0),.62+r()*.2)}
 at(c,m,508,0,c=>castleBack(c),1.32);
 c.beginPath();c.moveTo(m-34,512);c.quadraticCurveTo(m-60,560,m-220,650);c.lineTo(m+220,650);c.quadraticCurveTo(m+60,560,m+34,512);c.closePath();c.fillStyle='#dfbd80';c.fill();c.lineWidth=5;c.strokeStyle='#a97c42';c.stroke();
 for(const s of[-1,1]){c.beginPath();c.moveTo(m+s*(W/2+10),540);c.quadraticCurveTo(m+s*300,528,m+s*150,650);c.lineTo(m+s*(W/2+10),650);c.closePath();c.fillStyle='#8fc152';c.fill();c.lineWidth=4;c.strokeStyle='#5f8f2f';c.stroke()}
 for(let i=0;i<60;i++){const x=r()*W,y=566+r()*74;if(Math.abs(x-m)<190)continue;ln(c,[x-3,y,x-5,y-8],'#6a9c36',2.6);ln(c,[x,y,x,y-11],'#b2dc74',2.6);ln(c,[x+3,y,x+6,y-7],'#6a9c36',2.6)}
 return TB}
function renderTitle(tm){const c=CX;c.setTransform(1,0,0,1,0,0);c.drawImage(titleBg(),0,0);const q=CV.height/640,W=V.w/V.h*640,m=W/2,wd=clamp((W-1100)/300,0,1),s=lerp(.82,1,wd);c.setTransform(q,0,0,q,0,0);
 for(const[x,y,z,v]of[[.12,90,1.1,7],[.33,56,.8,5],[.7,66,.9,6],[.9,120,1.2,8]]){const X=((W*x+tm*v+160)%(W+320))-160;at(c,X,y,0,c=>{pth(c,'M-60 14 Q-74 -6 -46 -10 Q-38 -32 -10 -24 Q8 -40 28 -22 Q58 -24 58 -2 Q72 12 52 16 Q0 24 -60 14Z','#fffaf0');pth(c,'M-60 14 Q0 6 60 12 Q60 17 52 16 Q0 24 -60 14Z','#cfe6ea')},z)}
 for(let i=0;i<5;i++){const q=(tm*42+i*31)%(W+900)-200,r=(i+1>>1)*(i%2?1:-1);at(c,q-Math.abs(r)*22,236+r*13+Math.sin(tm*1.3+i)*5,0,c=>bird(c,'leylek',Math.sin(tm*9+i*1.3)))}
 at(c,m,508,0,c=>castleFlags(c,0,0,tm),1.32);
 const L=m-lerp(330,440,wd),R=m+lerp(330,440,wd),I=k=>({i:(tm*.3+k)%1}),mq=tm%9>5.4?(tm%9-5.4)/3.6:-1;
 at(c,L-92*s,596,0,c=>human(c,LOOK.yen2,I(.3)),2.1*s);at(c,L+100*s,602,0,c=>human(c,LOOK.yen,I(.6)),2.1*s);shd(c,L,628,80*s);at(c,L-4,630,0,c=>human(c,LOOK.aga,mq>=0?{m:mq}:I(0)),4.1*s);
 c.save();c.translate(R+6,612);c.scale(-1,1);shd(c,0,4,110*s);c.scale(2.12*s,2.12*s);{const u=(tm+3)%11,ro=ease(clamp((u-8.4)/.4,0,1))*ease(clamp((10.2-u)/.4,0,1));tepegoz(c,Object.assign(I(.2),{ro,sw:tm}))}c.restore();
 for(const[k,x,y,z,j]of[['zir',122,600,2.1,.7],['esk',-150,614,2.15,.4]]){c.save();c.translate(R+x*s,y);c.scale(-z*s,z*s);human(c,LOOK[k],I(j));c.restore()}
 // yazı
 const b=1+Math.sin(tm*1.6)*.006;c.save();c.translate(m,118);c.scale(b*s,b*s);
 at(c,0,86,0,c=>{for(const e of[-1,1])pth(c,`M${e*150} -20 L${e*252} -8 L${e*226} 14 L${e*250} 38 L${e*150} 28Z`,'#8f161d',5);pth(c,'M-190 -30 Q0 -46 190 -30 L190 30 Q0 14 -190 30Z','#d8262c',5);pth(c,'M-182 -22 Q0 -38 182 -22 M-182 21 Q0 5 182 21','',2.4,'#f3c23c');c.font='54px Lilita,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.letterSpacing='5px';c.lineWidth=11;c.strokeStyle=INK;c.strokeText('DEFENCE',2,-6);c.fillStyle='#fffaf0';c.fillText('DEFENCE',2,-6);c.letterSpacing='0px'});
 c.font='112px Lilita,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=26;c.strokeStyle=INK;c.strokeText('JANISSARY',0,-6);c.lineWidth=11;c.strokeStyle='#14407c';c.strokeText('JANISSARY',0,-6);const g=c.createLinearGradient(0,-60,0,40);g.addColorStop(0,'#fff6cf');g.addColorStop(.5,'#ffd94f');g.addColorStop(1,'#f09a1e');c.fillStyle=g;c.fillText('JANISSARY',0,-6);c.restore()}
function pointer(tm){const c=CX;c.setTransform(V.s,0,0,V.s,V.ox*V.dpr,V.oy*V.dpr);const a=(x,y)=>at(c,x,y+Math.sin(tm*5)*6,0,c=>pth(c,'M-9 -30 L9 -30 L9 -14 L19 -14 L0 8 L-19 -14 L-9 -14Z','#ffd23c',3.4));if(TUT===0&&SEL.slot<0)for(const i of[1,4])a(SLOTS[i][0],SLOTS[i][1]-24);if(TUT===2)a(646,410)}
// hız ölçümü: kare süresi uzarsa görsel düzeyi iner
let pfT=-3,pfN=0,pfW=0,pfB=0;
function perf(dt,w){pfT+=dt;if(pfT<0)return;pfN++;pfW+=w;if(pfT<2)return;const iv=pfT/pfN*1000,wk=pfW/pfN;pfT=pfN=pfW=0;if(QLOCK||!QL)return;if(iv>25&&wk>9||iv>42){if(++pfB>1){pfB=0;QL--;pfT=-2;if(!QL)resize()}}else pfB=0}
let lastT=0,acc=0,TM=0;const DT=1/60;
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.1,Math.max(0,(t-lastT)/1000)),w0=performance.now();lastT=t;if(SCR!=='game'){TM+=dt;SCR==='map'?renderMap(TM):renderTitle(TM);return}
 if(!PAUSE){TM+=dt;if(CUT){cutTick(dt);for(const f of G.fx)f.t+=dt*.4}else{acc+=dt*SPEED;let n=0;while(acc>=DT&&n++<14&&!CUT){step(DT);acc-=DT;if(G.ev.length)pump()}if(acc>DT*2)acc=0}if(G.over){for(const f of G.fx)f.t+=dt;G.fx=G.fx.filter(f=>f.t<f.T);G.shake=Math.max(0,G.shake-dt)}pump();DG=clamp(DG+(G.en.length||G.over==='lose'?dt:-dt)*.45,0,1);fwTick(dt)}
 render(TM);if(TUT<9&&!PAUSE)pointer(TM);uiTick(PAUSE||CUT?0:dt);perf(dt,performance.now()-w0)}
setLevel('derbent');newGame();resize();addEventListener('resize',resize);addEventListener('orientationchange',()=>setTimeout(resize,250));icons();langUI();
if(document.fonts)Promise.all([document.fonts.load('40px Lilita'),document.fonts.load('800 20px Baloo'),document.fonts.load('600 16px Baloo')]).catch(()=>{});
requestAnimationFrame(frame);
window.__jd={get MX(){return MX},set MX(v){MX=mcl(v);MXT=null},LORD,MP,secMap,open_,kahraman,get KH(){return KH},hurtT:(e,d)=>hurt(e,d,'m'),yardim,uyut,it,spawn,render,get DEC(){return DEC},CV,ART:{FN,FALL,LOOK,human,archer,TW,TQ,GOLD},get G(){return G},get L(){return L},get R(){return ROUTES},get SLOTS(){return SLOTS},get WAVES(){return WAVES},get QL(){return QL},set QL(v){QL=v},get CUT(){return CUT},V,SEL,LV,SV,SPR:()=>SPR,start,step,build,upg,callWave,abil1,abil2,heroGo,openSlot,choose,tut,ending,setPause,showMap,setLevel,near1,nearPath,inR,TOW,cost,ev:()=>{G.ev.length=0},nocut:()=>{G.ev=G.ev.filter(e=>e[0]!=='intro')}};
