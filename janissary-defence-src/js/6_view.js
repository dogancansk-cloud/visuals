// ---- görüntü ----
const APP=document.getElementById('app'),CV=document.getElementById('c'),CX=CV.getContext('2d',{alpha:false});
const V={w:0,h:0,k:1,ox:0,oy:0,dpr:1,rot:false,bg:null,s:1,lv:null};let SPR=new Map(),SIL=new Map();
// görsel düzeyi: 2 tam, 1 hafif, 0 en sade (yavaş cihazda kendiliğinden iner)
let QL=Q.get('ql')!=null?+Q.get('ql'):2,QLOCK=Q.get('ql')!=null;
const mk=(w,h)=>{const v=document.createElement('canvas');v.width=Math.max(1,Math.ceil(w));v.height=Math.max(1,Math.ceil(h));return v};
function resize(){const iw=innerWidth,ih=innerHeight;V.rot=ih>iw*1.05;V.w=V.rot?ih:iw;V.h=V.rot?iw:ih;APP.classList.toggle('rot',V.rot);APP.style.width=V.w+'px';APP.style.height=V.h+'px';V.k=Math.min(V.w/W0,V.h/H0);V.dpr=Math.min(devicePixelRatio||1,QL?2.5:1.5,2.3/V.k);
 CV.width=Math.round(V.w*V.dpr);CV.height=Math.round(V.h*V.dpr);V.ox=(V.w-W0*V.k)/2;V.oy=(V.h-H0*V.k)/2;V.s=V.k*V.dpr;SPR=new Map();SIL=new Map();V.lv=null;
 document.documentElement.style.setProperty('--u',clamp(V.h/390,.82,1.5));if(typeof uiPlace==='function')uiPlace()}
const toW=(x,y)=>[(x-V.ox)/V.k,(y-V.oy)/V.k],toS=(x,y)=>[x*V.k+V.ox,y*V.k+V.oy];
const evXY=e=>V.rot?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
// parça önbelleği: her kare bir kez çizilir, sonra kopyalanır
function spr(key,ox,oy,w,h,fn){let v=SPR.get(key);if(!v){v=mk(w*V.s,h*V.s);const c=v.getContext('2d');c.scale(V.s,V.s);c.translate(ox,oy);fn(c);SPR.set(key,v)}return v}
function flash(key,v){const k=key+'*';let q=SPR.get(k);if(!q){q=mk(v.width/2,v.height/2);const c=q.getContext('2d');c.drawImage(v,0,0,q.width,q.height);c.globalCompositeOperation='source-in';c.fillStyle='rgba(255,255,255,.44)';c.fillRect(0,0,q.width,q.height);q.k2=2;SPR.set(k,q)}return q}
function put(c,v,x,y,ox,oy,flip,s){const z=(v.k2||1)/V.s,w=v.width*z,h=v.height*z;if(!flip&&!s){c.drawImage(v,x-ox,y-oy,w,h);return}c.save();c.translate(x,y);c.scale((flip?-1:1)*(s||1),s||1);c.drawImage(v,-ox,-oy,w,h);c.restore()}
// düşen gölge: parçanın karaltısı yere yatırılır
function sil(key,v){let q=SIL.get(key);if(!q){q=mk(v.width/2,v.height/2);const c=q.getContext('2d');c.drawImage(v,0,0,q.width,q.height);c.globalCompositeOperation='source-in';c.fillStyle=L.sh[0];c.fillRect(0,0,q.width,q.height);SIL.set(key,q)}return q}
function cast(c,key,v,x,y,ox,oy,s){const q=sil(key,v);c.save();c.translate(x,y);c.transform(1,0,-L.sh[2],-L.sh[3],0,0);if(s)c.scale(s,s);c.drawImage(q,-ox,-oy,q.width*2/V.s,q.height*2/V.s);c.restore()}
const decSpr=o=>{const a=DR[o.k];return spr('d'+o.k+(o.k==='sheep'?0:o.v),...a[0],c=>a[1](c,o.k==='sheep'?0:o.v))};
function buildBg(){V.lv=L.id;SPR=new Map();SIL=new Map();V.bg=mk(CV.width,CV.height);const c=V.bg.getContext('2d'),w=c=>c.setTransform(V.s,0,0,V.s,V.ox*V.dpr,V.oy*V.dpr);w(c);L.ground(c);
 const sh=mk(CV.width,CV.height),d=sh.getContext('2d');w(d);for(const o of DEC){const a=DR[o.k];if(a[2]&&a[2].ns)continue;cast(d,'d'+o.k+o.v,decSpr(o),o.x,o.y,a[0][0],a[0][1],o.s)}
 const b=L.cbox;cast(d,'cas',spr('cas',...b,L.castle),GATE[0],GATE[1]-4,b[0],b[1],CS);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=L.sh[1];c.drawImage(sh,0,0);c.restore();sh.width=sh.height=1;if(L.over)L.over(c);LM=null;if(L.night)buildLight();const vg=document.getElementById('vg');if(vg)vg.style.background=L.vg}
// ---- kare düzeni
const BX={hu:[60,120,150,150],atl:[58,116,130,126]};// yedek kutu; gerçek kutular 2z_kutu.js içinde (olc.py ölçer)
const HU=(k,L_)=>(c,p)=>human(c,LOOK[L_||k],p);
const FN={esk:HU('esk'),zir:HU('zir'),ota:HU('ota'),peh:pehlivan,tep:tepegoz,te2:(c,p)=>tepegoz(c,Object.assign({iz:1},p)),atl:atli,aga:HU('aga'),yen1:HU('yen'),yen2:HU('yen2'),yen3:HU('yen3'),usta:HU('usta'),topcu:HU('topcu'),koy:HU('koy'),kad:HU('kad'),bal:HU('bal'),meh:HU('meh'),esm:HU('esm'),bek:HU('bek'),coc:HU('coc'),co2:HU('co2'),ker:HU('ker'),dv0:(c,p)=>deve(c,p,0),dv1:(c,p)=>deve(c,p,1),dv2:(c,p)=>deve(c,p,2),hrs:(c,p)=>horse(c,p),hr2:(c,p)=>horse(c,Object.assign({nb:1,f1:'#b5763a',f2:'#8a5426',f3:'#d79a5c',f4:'#5a3418'},p)),hr3:(c,p)=>horse(c,Object.assign({nb:1,f1:'#f0e6d6',f2:'#cdbda6',f3:'#fffaf0',f4:'#b9a68c'},p))};
const SC={esm:.98,bek:.82,coc:.56,co2:.52,ker:.82,dv0:.8,dv1:.8,dv2:.8,rid:.94,esk:.98,zir:1.04,ota:1.02,peh:.9,tep:.98,te2:.98,atl:.94,hrs:.94,aga:1.06,yen1:.92,yen2:.92,yen3:.95,koy:.8,kad:.8,bal:.8,usta:.74};
function chrS(k,o){let t,f,p={};if(o.f!=null){t='f';f=clamp(o.f*14|0,0,13);p=(f+.5)/14}else if(o.c!=null){t='c';f=(o.c%1*8|0);p.c=f/8}else if(o.a>=0){t=o.v?'b':'a';f=clamp(o.a*14|0,0,13);p.a=(f+.5)/14;p.v=o.v?1:0}else if(o.s!=null){t='s';f=(o.s%1*8|0);p.s=f/8}else if(o.w!=null){t='w';f=(o.w%1*16|0);p.w=f/16}else if(o.m!=null){t='m';f=clamp(o.m*18|0,0,17);p.m=(f+.5)/18}else{t='i';f=((o.i||0)%1*12|0);p.i=f/12}
 const b=BT[k+t]||BX.hu,q=k+t+f;return[spr(q,b[0],b[1],b[2],b[3],c=>t==='f'?FALL[k](c,p):FN[k](c,p)),b,q]}
function chr(c,k,x,y,face,o,al){const[v,b,q]=chrS(k,o);if(al!=null)c.globalAlpha=al;put(c,v,x,y,b[0],b[1],face<0,SC[k]);if(o.hit>0)put(c,flash(q,v),x,y,b[0],b[1],face<0,SC[k]);if(al!=null)c.globalAlpha=1}
// kareleri boş zamanda önceden hazırla: savaşın ortasında takılmasın
let WARM=[];
function warm(){WARM=[];const ks=new Set(['aga','yen1']);for(const w of WAVES)for(const g of w)ks.add(g[0]);const add=(k,t,n,x)=>{for(let i=0;i<n;i++)WARM.push([k,Object.assign({[t]:(i+.5)/n},x)])};for(const k of ks){if(k==='tep'){const iz=WAVES.reduce((a,w)=>a+w.filter(g=>g[0]==='tep').length,0)>1;for(const q of iz?['tep','te2']:['tep']){add(q,'w',16);add(q,'a',14);if(L.ice)add(q,'s',8)}continue}if(k==='esk'&&L.night)for(const t of['w','a'])add('esm',t,t==='w'?16:14);if(L.ice)add(k,'s',8);add(k,'w',16);add(k,'a',14);add(k,'a',14,{v:1});if(k!=='atl')add(k,'f',14)}if(ks.has('atl')){add('rid','f',14);add('hrs','w',16)}}
function warmTick(){if(!WARM.length)return;const t=performance.now();while(WARM.length&&performance.now()-t<3){const[k,o]=WARM.shift();chrS(k,o)}}
const shd=(c,x,y,r)=>{c.fillStyle=L.sd||'rgba(30,28,20,.27)';c.beginPath();c.ellipse(x+r*.22,y+1.5,r*1.08,r*.36,0,0,TAU);c.fill()};
// gece: can çubukları ışık katmanından sonra çizilsin diye biriktirilir
const BQ=[];let BQf=false;
function bar(c,x,y,w,f,col){if(f>=1)return;if(L.night&&!BQf){BQ.push([x,y,w,f,col]);return}box(c,x-w/2-1.6,y-1.6,w+3.2,6.8,2.6,INK);c.fillStyle='#7d1c17';c.fillRect(x-w/2,y,w,3.6);c.fillStyle=col||'#7ed957';c.fillRect(x-w/2,y,w*clamp(f,0,1),3.6);c.fillStyle='rgba(255,255,255,.4)';c.fillRect(x-w/2,y,w*clamp(f,0,1),1.2)}
let SEL={slot:-1,prev:null,mode:null,hero:0};// arayüzün seçimi
function ringD(c,x,y,r,col,fill){c.beginPath();c.ellipse(x,y,r,r*YR,0,0,TAU);if(fill){c.fillStyle=fill;c.fill()}c.lineWidth=5;c.strokeStyle='rgba(25,12,8,.35)';c.stroke();c.lineWidth=2.6;c.setLineDash([12,8]);c.lineDashOffset=-performance.now()/60;c.strokeStyle=col;c.stroke();c.setLineDash([])}
// ---- canlı çevre parçaları
const wind=(tm,x)=>(G&&G.sto.k?G.sto.k*(2.4+Math.sin(tm*6+x*.03)*.8):0)+Math.sin(tm*1.15+x*.007)*.62+Math.sin(tm*2.6+x*.021)*.26+Math.max(0,Math.sin(tm*.31+x*.0016))**6*1.1;
function drawDec(c,o,tm){const a=DR[o.k],q=a[2]||{},b=a[0];if(o.x<-V.ox/V.k-90||o.x>W0+V.ox/V.k+90||o.y-b[1]*o.s>H0+V.oy/V.k||o.y+20<-V.oy/V.k)return;if(q.an){q.an(c,o,tm);return}const v=decSpr(o);if(q.sw&&QL>1){c.save();c.translate(o.x,o.y);c.transform(1,0,-wind(tm,o.x)*q.sw*.034,1,0,0);c.scale(o.s,o.s);c.drawImage(v,-b[0],-b[1],v.width/V.s,v.height/V.s);c.restore()}else put(c,v,o.x,o.y,b[0],b[1],0,o.s);if(o.k==='mill')millBlades(c,o.x,o.y,tm)}
function smoke(c,x,y,tm,s){for(let i=0;i<4;i++){const q=(tm*.24+i/4+x*.013+9)%1;c.globalAlpha=.55*Math.min(1,q*6)*(1-q);ell(c,x+Math.sin(q*5+i)*3+q*q*20*s,y-q*38*s,(2.6+q*7)*s,(2.4+q*6)*s,L.smk||'#f4efe6')}c.globalAlpha=1}
const BIRD={leylek:['#fffaf0','#2b2a33','#e5643c',1],marti:['#fffaf0','#a9b4bf','#f0a93a',.8],guvercin:['#e8e4f0','#a79cc0','#e98a6a',.55],kirlangic:['#3a3f5c','#2a2d44','#e98a6a',.42],kartal:['#7a4f30','#54341f','#f0a93a',1.25],akbaba:['#5b4a44','#3d302c','#e0b48a',1.15],karga:['#3b3e4c','#22242e','#4a4a55',.7],yarasa:['#4a3f66','#332b4a','#332b4a',.5]};
function bird(c,k,fl){const[a,b,g,s]=BIRD[k];c.scale(s,s);const w=fl*13;pth(c,`M-2 -1 Q-10 ${-4-w*.4} -17 ${-w} Q-10 ${2-w*.2} 0 3Z`,b,1.7);pth(c,'M-14 2 L-22 0 L-21 5 L-13 4Z',b,1.6);pth(c,'M-14 1 Q-2 -6 10 -2 Q17 -4 17 0 Q15 4 7 4 Q-4 7 -14 3Z',a,1.8);pth(c,'M17 -1 L25 1 L16 2Z',g,1.2);ell(c,13.500,-.8,1,1,INK);if(k==='leylek'){ln(c,[-13,3,-26,6],INK,3);ln(c,[-13,3,-26,6],g,1.6)}pth(c,`M3 -2 Q-3 ${-6-w*.5} -6 ${-w*1.5-2} Q-14 ${-w*1.35} -19 ${-w*1.1} Q-10 ${1-w*.2} -5 2Z`,a,1.7);pth(c,`M-6 ${-w*1.5-2} Q-14 ${-w*1.35} -19 ${-w*1.1} L-11 ${-w*.55}Z`,b,1.3)}
const birdS=(c,k,x,y,ph,flip,s)=>{const f=(ph%1*8|0);put(c,spr('kus'+k+f,34,32,68,56,c=>bird(c,k,Math.sin(f/8*TAU))),x,y,34,32,flip,s||1)};
// süzülen büyük kuş: üstten görünür, gittiği yöne döner
function suz(c,k,x,y,a,s,tm){const f=tm%6<1?tm*3%1*6|0:1;at(c,x,y,0,c=>{c.scale(s,s*.74);c.rotate(a);put(c,spr('suz'+k+f,34,48,68,96,c=>{const[A,B,H,G]={kartal:['#8a5a36','#5f3b22','#fffaf0','#f0a93a'],akbaba:['#6f5a52','#43332e','#e8bba6','#5b4a44']}[k],z=1-Math.abs(Math.sin(f/6*TAU))*.34;pth(c,'M-9 -3 L-25 -9 L-24 -4 L-29 -2 L-29 2 L-24 4 L-25 9 L-9 3Z',k==='kartal'?H:B,1.7);for(const s of[-1,1]){const Y=v=>(v*s*z).toFixed(1);pth(c,`M9 ${2*s} Q8 ${Y(18)} 1 ${Y(35)} L-4 ${Y(43)} L-5 ${Y(37)} L-11 ${Y(42)} L-11 ${Y(35)} L-17 ${Y(38)} L-15 ${Y(29)} Q-14 ${Y(14)} -11 ${2*s}Z`,A,1.8);pth(c,`M1 ${Y(35)} L-4 ${Y(43)} L-5 ${Y(37)} L-11 ${Y(42)} L-11 ${Y(35)} L-17 ${Y(38)} L-14 ${Y(20)} Q-8 ${Y(28)} 1 ${Y(35)}Z`,B)}pth(c,'M-14 0 Q-6 -6.500 8 -5.500 Q16 -4.500 17 0 Q16 4.500 8 5.500 Q-6 6.500 -14 0Z',A,1.8);pth(c,'M11 -4.500 Q20 -5.500 22.500 0 Q20 5.500 11 4.500 Q13 0 11 -4.500Z',H,1.6);pth(c,'M22 -1.900 L28 0 L22 1.900Z',G,1.1);for(const s of[-1,1])ell(c,18,2.300*s,.9,.9,INK)}),0,0,34,48)})}
// sürü: t saniyede bir geçer
function flock(c,tm,o){const span=W0+520,T=span/o.v+o.t,q=((tm+(o.p||0))%T)*o.v;if(q>span)return;const N=Math.floor((tm+(o.p||0))/T),rev=N%2,y0=o.y+((N*53)%5)*14;for(let i=0;i<o.n;i++){const r=(i+1>>1)*(i%2?1:-1),x=-260+q-Math.abs(r)*30,X=rev?W0-x:x,y=y0+r*17+Math.sin(tm*1.4+i)*4;c.fillStyle='rgba(30,40,30,.12)';c.beginPath();c.ellipse(X+46,y+150,13*(o.s||1),4,0,0,TAU);c.fill();birdS(c,o.k,X,y,tm*1.5+i*.21,rev,o.s)}}
function flutter(c,x,y,tm,k){const X=x+Math.sin(tm*.9)*26+Math.sin(tm*2.3)*8,Y=y-16+Math.cos(tm*1.3)*12,f=.3+.7*Math.abs(Math.sin(tm*8)),col=['#fffaf0','#f3c23c','#e98ab0','#7fb0e0'][(k|0)%4];for(const s of[-1,1]){ell(c,X+s*3.8*f,Y-2,4.2*f,3.6,col,1.1,-s*.5);ell(c,X+s*2.8*f,Y+2,2.8*f,2.4,col,1,s*.5)}ln(c,[X,Y-3,X,Y+3.5],INK,1.5)}
function bees(c,x,y,tm){for(let i=0;i<5;i++){const a=tm*(2.2+i*.4)+i*1.7;ell(c,x+Math.cos(a)*(12+i*4),y-14+Math.sin(a*1.6)*(8+i*2),1.7,1.4,'#f3c23c',.9)}}
function ripple(c,x,y,q,r){c.globalAlpha=Math.max(0,1-q);c.lineWidth=1.8;c.strokeStyle='#fff';c.beginPath();c.ellipse(x,y,r*q+3,(r*q+3)*.42,0,0,TAU);c.stroke();c.globalAlpha=1}
function fishJump(c,x,y,tm,T){const q=(tm%T)/1.1;if(q<1){const a=q*Math.PI,X=x-14+q*28,Y=y-Math.sin(a)*24;at(c,X,Y,-Math.cos(a)*1.05,c=>{pth(c,'M-9 0 Q-2 -6 7 -1 Q9 1 7 2 Q-1 6 -9 1 L-14 5 L-12 0 L-14 -4Z','#c9dfe8',1.5);ell(c,4,-.8,1,1,INK)})}if(q<.6)ripple(c,x-14,y+2,q/.6,15);if(q>.95&&q<1.9)ripple(c,x+14,y+2,(q-.95)/.95,18)}
// düşman ve asker duruşu (çizim ve buzdaki yansıma aynı duruşu kullanır)
const enK=o=>L.night&&o.k==='esk'&&o.id%3===0?'esm':o.no>1?'te2':o.k;
const enP=(o,tm,cheer)=>{const wk=o.at<0&&!o.bl.some(s=>s.lock);return cheer&&o.k!=='tep'&&o.k!=='peh'&&o.k!=='atl'?{c:tm*1.2+o.id*.17}:o.at>=0?{a:o.at,v:o.av,hit:o.hit}:wk&&!cheer?o.sl>.5?{s:tm*1.15+o.id*.21,hit:o.hit}:{w:o.ph,hit:o.hit}:{i:tm*.3+o.id*.13,hit:o.hit}};
const syP=(o,tm,win)=>win?{c:tm*1.15+o.j*.31}:o.at>=0?{a:o.at,v:o.av,hit:o.hit}:o.walk?o.sl>.5?{s:tm*1.3+o.j*.3,hit:o.hit}:{w:o.ph,hit:o.hit}:{i:(tm*.3+o.j*.3+o.tw.i*.17)%1,hit:o.hit};
const agP=(o,tm,win)=>{const it=o.idle||0,m=it%8>4.6?(it%8-4.6)/3.4:-1;return win?{c:tm*1.05}:o.at>=0?{a:o.at,v:o.av,hit:o.hit}:o.walk?o.sl>.5?{s:tm*1.2,hit:o.hit}:{w:o.ph,hit:o.hit}:m>=0&&!o.tg&&!(o.hit>0)?{m}:{i:tm*.3%1,hit:o.hit}};
// buzdaki yansıma: karakter ayağının altında ters çizilir, buzun dışına taşmaz
function iceRef(c,g,tm){if(!L.iceP||QL<1)return;const A=[],T=(k,o,p)=>{if(iceAt(o.x,o.y))A.push([k,o,p])};for(const e of g.en)T(enK(e),e,enP(e,tm));for(const t of g.tw)if(t.sd)for(const s of t.sd)if(!s.dead)T('yen'+t.l,s,syP(s,tm,g.over==='win'));if(!g.hero.dead)T('aga',g.hero,agP(g.hero,tm,g.over==='win'));if(!A.length)return;
 c.save();c.clip(L.iceP);c.globalAlpha=.26;for(const[k,o,p]of A){const[v,b]=chrS(k,p),z=SC[k]||1;c.save();c.translate(o.x,o.y+3);c.scale((o.face<0?-1:1)*z,-z*.72);c.drawImage(v,-b[0],-b[1],v.width/V.s,v.height/V.s);c.restore()}c.restore()}
function nefes(c,o,h,tm,k){const q=(tm*.42+(o.id||o.j||0)*.37+(o.tw?o.tw.i*.13:0))%1;if(q>.42)return;const u=q/.42;c.globalAlpha=.6*(1-u);ell(c,o.x+o.face*(9+u*13)*k,o.y-h*.74-u*6*k,(2+u*4.5)*k,(1.7+u*3.4)*k,'#fff');c.globalAlpha=1}
// alev: ocak, mangal, meşale (s boy)
function alev(c,x,y,s,tm){const a=Math.sin(tm*11+x)*.5+Math.sin(tm*17+x*2)*.3,b=Math.sin(tm*14+x*3)*.5,F=(w,h,f,k)=>pth(c,new Path2D(`M${-w} 0 Q${-w*1.35+k} ${-h*.42} ${-w*.32+a*2} ${-h*.62} Q${-w*.25+a*2} ${-h*.84} ${a*3+b} ${-h} Q${w*.5+a*2} ${-h*.72} ${w*.62} ${-h*.5} Q${w*1.35+k} ${-h*.3} ${w} 0 Q0 ${w*.45} ${-w} 0Z`),f);at(c,x,y,0,c=>{F(7.5,24+b*3,'#e5541e',b);F(5.4,17+a*3,'#ff9a2a',a);F(3,9.500+b*2,'#ffe36b',0)},s);if(QL>0)for(let i=0;i<3;i++){const q=(tm*.8+i*.34+x*.01)%1;c.globalAlpha=1-q;ell(c,x+Math.sin(q*9+i*2)*5*s,y-(16+q*30)*s,1.5*s*(1-q*.5),1.5*s*(1-q*.5),'#ffb84a')}c.globalAlpha=1}
// ---- gece ışığı: küçük ışık haritası sahneyle çarpılır, parlak kaynaklar üstüne eklenir
let LM=null,LMs=null;const LQ=7,LT=[],HL=[],GLW={};
const GC={w:'255,196,110',o:'255,138,54',b:'120,160,255',g:'150,255,170',y:'255,226,150'};
function glowS(k){let v=GLW[k];if(!v){v=GLW[k]=mk(128,128);const c=v.getContext('2d'),g=c.createRadialGradient(64,64,2,64,64,64),q=GC[k]||k;g.addColorStop(0,`rgba(${q},1)`);g.addColorStop(.28,`rgba(${q},.62)`);g.addColorStop(.62,`rgba(${q},.2)`);g.addColorStop(1,`rgba(${q},0)`);c.fillStyle=g;c.fillRect(0,0,128,128)}return v}
const glow=(c,x,y,r,k,a)=>{c.globalAlpha=Math.min(1,a);c.drawImage(glowS(k),x-r,y-r*.8,r*2,r*1.6);c.globalAlpha=1};
const lit=(x,y,r,k,a)=>{if(L.night)LT.push([x,y,r,k,a])},halo=(x,y,r,k,a)=>{if(L.night)HL.push([x,y,r,k,a])};
function buildLight(){const w=Math.ceil(CV.width/LQ),h=Math.ceil(CV.height/LQ);LMs=mk(w,h);LM=mk(w,h);const c=LMs.getContext('2d');c.fillStyle=L.night.amb;c.fillRect(0,0,w,h);c.setTransform(V.s/LQ,0,0,V.s/LQ,V.ox*V.dpr/LQ,V.oy*V.dpr/LQ);if(L.night.base)L.night.base(c);c.globalCompositeOperation='lighter';for(const q of L.night.lights())glow(c,...q)}
function nightPass(c,bx,by,z,tm){for(const q of L.night.fener)halo(q[0],q[1],(q[2]||30)*(1+Math.sin(tm*7+q[0])*.05+Math.sin(tm*13+q[0]*2)*.03),'w',.8);const d=LM.getContext('2d');d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='copy';d.drawImage(LMs,0,0);d.globalCompositeOperation='lighter';d.setTransform(V.s/LQ,0,0,V.s/LQ,V.ox*V.dpr/LQ,V.oy*V.dpr/LQ);for(const q of LT)glow(d,...q);LT.length=0;
 c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='multiply';c.drawImage(LM,bx,by,V.bg.width*z,V.bg.height*z);c.restore();c.save();c.globalCompositeOperation='lighter';for(const q of HL)glow(c,...q);HL.length=0;c.restore();
 BQf=true;for(const q of BQ)bar(c,...q);BQ.length=0;BQf=false}
// köylüler: savaş başlayınca eve kaçar
let DG=0;
function folkAt(f,tm){if(!f.L){f.L=[0];for(let i=1;i<f.pts.length;i++)f.L.push(f.L[i-1]+hyp(f.pts[i][0]-f.pts[i-1][0],f.pts[i][1]-f.pts[i-1][1]))}const len=f.L[f.L.length-1],go=len/f.v,T=2*go+13;let t=(tm+f.ph)%T,d,dir=1,mv=1;if(t<go)d=t*f.v;else if(t<go+8){d=len;mv=0}else if(t<2*go+8){d=len-(t-go-8)*f.v;dir=-1}else{d=0;mv=0;dir=1}let i=1;while(i<f.L.length-1&&f.L[i]<d)i++;const q=clamp((d-f.L[i-1])/(f.L[i]-f.L[i-1]||1),0,1),a=f.pts[i-1],b=f.pts[i];return{x:lerp(a[0],b[0],q),y:lerp(a[1],b[1],q),fc:mv?((b[0]-a[0])*dir>=0?1:-1):1,mv,home:d<2&&!mv}}
function drawFolk(c,f,tm){if(f.win){if(G.over==='win'){const u=clamp((tm-(f.w0=f.w0||tm))*1.6-f.ph*.4,0,1);shd(c,f.home[0],f.home[1],8);chr(c,f.k,f.home[0],f.home[1],f.fc||1,{c:tm*1.1+f.ph},u<1?u:null)}else f.w0=0;return}const p=folkAt(f,tm),e=ease(DG);if(e>.97||p.home&&G.over!=='win')return;const x=lerp(p.x,f.home[0],e),y=lerp(p.y,f.home[1],e),run=e>.02;if(f.k==='bek'){lit(x-(p.fc<0?-14:14),y-22,150,'w',.95);halo(x-(run?(f.home[0]>=x?1:-1):p.fc)*14,y-15,26,'w',.8)}shd(c,x,y,f.k[0]==='d'?26:8*(SC[f.k]||.8)/.8);chr(c,f.k,x,y,run?(f.home[0]>=x?1:-1):p.fc,G.over==='win'?{c:tm*1.1+f.ph}:run?{w:tm*2.4}:p.mv?f.sl?{s:tm*.55+f.ph}:{w:tm*f.v/(f.st||34)}:{i:tm*.3+f.ph})}
// ---- kuleler
const pose=(c,key,b,fn,x,y,fl,s)=>put(c,spr(key,...b,fn),x,y,b[0],b[1],fl,s);
const TB_=[66,200,132,226],TH=[56,64,72],CH=[26,31,36];
function drawTower(c,t,tm){const k=t.k,l=t.l,win=G.over==='win',con=t.con>0?1-t.con/t.conT:1,pp=t.pop>0?1+Math.sin(t.pop/.35*Math.PI)*.12:0,idle=G.t-(t.al||-9)>1.6;c.save();c.translate(t.x,t.y);if(pp)c.scale(2-pp,pp);
 if(con<1&&t.l===1){const H=k==='arch'?118:k==='meh'?140:k==='can'?66:92;c.save();c.beginPath();c.rect(-80,26-(H+40)*ease(con),160,300);c.clip()}
 if(k==='arch'){pose(c,'ab'+l,TB_,c=>TW.archB(c,l),0,0);const h=TH[l-1],cy=clamp(1-t.cd/TOW.arch.cd[l-1],0,1),A=(x,j)=>{let key,fn;if(win){const f=(tm*1.2+j*.4)%1*8|0;key='arc'+l+f;fn=c=>archer(c,l>2?GOLD:l>1?TQ:0,{c:f/8,r:0})}else if(idle){const f=(tm*.28+t.i*.3+j*.45)%1*10|0;key='ari'+l+f;fn=c=>archer(c,l>2?GOLD:l>1?TQ:0,{r:.28,i:f/10})}else{const r=Math.round((t.r||0)*4)/4,last=l<2||(t.n%2?0:1)===j,s=l<2?cy:last?cy*.5:.5+cy*.5,f=Math.min(9,s*10|0);key='ar'+l+'_'+r+'_'+f;fn=c=>archer(c,l>2?GOLD:l>1?TQ:0,{r,s:f<9?(f+.5)/10:1})}pose(c,key,BT.okcu,fn,x*t.face,-h-1,t.face<0,.8)};A(l>1?-9:0,0);if(l>1)A(10,1);pose(c,'af'+l,TB_,c=>TW.archF(c,l),0,0)}
 else if(k==='barr'){pose(c,'ba'+l,TB_,c=>TW.barr(c,l),0,0);if(t.door>0){pth(c,'M-9 10 L-9 -10 Q0 -22 9 -10 L9 10 Q0 12 -9 10Z','#1d100b');pth(c,'M-9 10 L-9 -10 L-16 -7 L-16 14Z',l>1?'#1c4a94':WD2,LW*.8);pth(c,'M9 10 L9 -10 L16 -7 L16 14Z',l>1?'#143569':WD,LW*.8)}flag(c,l>1?-24:24,-78,l>2?34:26,20,12,tm+t.i);if(l>1&&QL>0&&con>=1)smoke(c,21.500,-95,tm+t.i,.62)}
 else if(k==='can'){pose(c,'ca'+l,TB_,c=>TW.can(c,l),0,0);const h=CH[l-1],r=Math.round((t.r||-.3)*8)/8,f=t.at>=0?Math.min(11,t.at*12|0):-1,cy=t.cd/TOW.can.cd[l-1];
  let cr,ck;if(win){const q=(tm*1.15+.3)%1*8|0;ck='tpc'+q;cr={c:q/8}}else if(t.at>=0&&t.at<.62){ck='tpe';cr={hd:[-9,-47,11,-47,2.9],e:1,k:.3,nw:1}}else if(!idle&&cy<.16){ck='tpl';cr={hd:[-10,-22,17,-30,1.25]}}else{const q=(tm*.3+t.i*.2)%1*12|0;ck='tpi'+q;cr={i:q/12}}pose(c,ck,BT.topcu,c=>human(c,LOOK.topcu,cr),-22*t.face,-h-7,t.face<0,.72);
  pose(c,'gu'+l+'_'+r+'_'+f,BT.top,c=>TW.gun(c,l,{r,a:f<0?null:(f+.4)/12}),2*t.face,-h-2,t.face<0)}
 else{pose(c,'mb'+l,TB_,c=>TW.mehB(c,l),0,0);const f=t.beat<.55?Math.min(9,t.beat/.55*10|0):-1;if(win)chr(c,'meh',-3,-16,1,{c:tm*1.1});else if(f<0){const q=(tm*.3)%1*12|0;pose(c,'mmi'+q,BT.mehter,c=>human(c,LOOK.meh,{i:q/12}),-3,-16,false,.82)}else pose(c,'mm'+f,BT.mehter,c=>human(c,Object.assign({},LOOK.meh,{nt:1}),{a:clamp(.36+f*.064,0,1)}),-3,-16,false,.82);davul(c,10,-32,9,t.beat);if(l>1){const j=t.beat<.3?-Math.sin(t.beat/.3*Math.PI)*3:0;kos(c,-20,-12+j);kos(c,22,-10+j)}pose(c,'mf'+l,TB_,c=>TW.mehF(c,l),0,0)}
 if(con<1){if(t.l===1)c.restore();const H=[k==='arch'?78:k==='meh'?92:k==='can'?46:72][0],q=con>.86?(con-.86)/.14:0;c.globalAlpha=1-q;pose(c,'isk'+H,[60,130,120,150],c=>scaf(c,H),0,q*10);c.globalAlpha=1;for(const s of[-1,1]){const f=((tm*3.1+(s>0?.5:0))%1*10|0);if(q<.6)pose(c,'us'+f,BT.ustaa,c=>human(c,LOOK.usta,{a:(f+.5)/10}),s*52,9,s>0,.74)}}
 if(L.night&&con>=1){const X=k==='barr'?30:k==='arch'?25:36,Y=k==='arch'?-34:k==='meh'?-62:-22;at(c,X,Y,Math.sin(tm*1.7+t.i)*.09,c=>WP.fener(c),.8);lit(t.x,t.y-Math.max(30,-Y),k==='arch'?150:135,'w',.72);halo(t.x+X,t.y+Y+10,20,'w',.7)}
 if(t.stun>0){const y=k==='arch'?-120:-90;for(let i=0;i<4;i++){const a=tm*4+i*TAU/4;starS(c,Math.cos(a)*26,y+Math.sin(a)*8,5,GOLD)}}
 else if(t.bf>0&&con>=1&&!win){const y=(k==='arch'?[-116,-124,-168]:k==='barr'?[-96,-104,-122]:k==='can'?[-84,-92,-100]:[-150,-150,-150])[l-1]+Math.sin(tm*4+t.i)*2;note(c,k==='barr'?-6:22,y)}
 c.restore()}
const note=(c,x,y)=>{ln(c,[x+3,y+6,x+3,y-5,x+9,y-3],INK,4.6);ell(c,x,y+6,4.4,3.6,INK);ln(c,[x+3,y+6,x+3,y-5,x+9,y-3],GOLD,1.9);ell(c,x,y+6,3,2.2,GOLD)};
function starS(c,x,y,r,f){c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-1.57,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=f;c.fill();c.lineWidth=1.6;c.strokeStyle=INK;c.lineJoin='round';c.stroke()}
function txt(c,s,x,y,sz,f,al,r){c.save();c.translate(x,y);if(r)c.rotate(r);c.globalAlpha=al==null?1:al;c.font=sz+'px Lilita,"Baloo",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=sz*.28;c.strokeStyle=INK;c.strokeText(s,0,0);c.fillStyle=f;c.fillText(s,0,0);c.restore()}
// ---- kamera ve sahneler
let CUT=null,FW=[],FWt=0,FWa=0;// CUT: dev girişi; FW: havai fişek
const CLOUD=[[260,60,1],[900,-20,1.3],[-160,420,1.1]];
function headS(k){return spr('hd'+k,17,17,34,34,c=>{const a=headOf[k];c.beginPath();c.arc(0,0,16.500,0,TAU);c.save();c.clip();c.scale(a[2]*.82,a[2]*.82);c.translate(-a[0],-a[1]);FN[k](c,{i:0});c.restore()})}
// gelecek dalganın hangi koldan geleceğini gösteren baloncuk
function bubble(c,m,ks,tm,boat){const n=ks.length,w=Math.max(46,n*30+14),x=m[0],y=m[1]+Math.sin(tm*3)*2.5;pth(c,new Path2D(`M${x-7} ${y+18} L${x} ${y+30} L${x+7} ${y+18}Z`),'#fff6df',LW);box(c,x-w/2,y-18,w,37,10,'#fff6df',LW*1.1);box(c,x-w/2+3,y-15,w-6,31,7.500,'',1.6,'#d8262c');c.fillStyle='#fff6df';c.fillRect(x-5.500,y+13,11,5);ks.forEach((k,i)=>put(c,headS(k),x-(n-1)*15+i*30,y,17,17,false,.82));if(boat)at(c,x+w/2-1,y-17,0,c=>{ell(c,0,0,10,10,'#14407c',LW);pth(c,'M-7 1 Q0 8 7 1 L4.500 4.500 Q0 7 -4.500 4.500Z M-1 0 L-1 -7 L5 -1Z','#fff',.6,'#fff')})}
function render(tm){const c=CX,g=G;if(V.lv!==L.id)buildBg();warmTick();
 let z=1,tx=V.ox*V.dpr,ty=V.oy*V.dpr;const ox=tx,oy=ty;
 if(CUT){const q=CUT.t/CUT.T,u=ease(clamp(q<.5?q/.22:(1-q)/.2,0,1)),Z=CUT.z;z=lerp(1,Z,u);const e=CUT.e,fx_=e.x*V.s,fy=(e.y-86)*V.s;tx=lerp(ox,CV.width*(L.side==='r'?.62:.46)-fx_*Z,u);ty=lerp(oy,CV.height*.52-fy*Z,u);tx=clamp(tx,CV.width-(V.bg.width-ox)*z,ox*z);ty=clamp(ty,CV.height-(V.bg.height-oy)*z,oy*z)}
 let sx=0,sy=0;if(g.shake>0){const m=Math.min(.45,g.shake);sx=Math.sin(tm*70)*m*13*V.s*z;sy=Math.cos(tm*83)*m*9*V.s*z}
 c.setTransform(1,0,0,1,0,0);const bx=tx-ox*z+sx,by=ty-oy*z+sy;if(sx||sy)c.drawImage(V.bg,0,0,V.bg.width,V.bg.height,bx-sx,by-sy,V.bg.width*z,V.bg.height*z);c.drawImage(V.bg,bx,by,V.bg.width*z,V.bg.height*z);
 const S_=V.s*z;c.setTransform(S_,0,0,S_,tx+sx,ty+sy);
 L.low(c,tm);
 if(L.ice)iceRef(c,g,tm);
 // yer işaretleri
 for(const f of g.fx){const q=Math.min(1,f.t/f.T);if(L.night){if(f.k==='smoke'&&q<.35)lit(f.x,f.y,250,'o',1.1*(1-q/.35));else if(f.k==='blast'&&q<.6)lit(f.x,f.y,210,'o',1.1*(1-q/.6));else if(f.k==='ring')lit(f.x,f.y-40,170,'y',.5*(1-q))}if(f.k==='ring'){for(const d of[0,.16]){const u=q-d;if(u<=0)continue;c.globalAlpha=(1-u)*.85;c.lineWidth=7*(1-u)+1.5;c.strokeStyle='#ffe9a8';c.beginPath();c.ellipse(f.x,f.y,f.r*u,f.r*u*YR,0,0,TAU);c.stroke()}c.globalAlpha=(1-q)*.16;c.fillStyle='#ffe9a8';c.beginPath();c.ellipse(f.x,f.y,f.r*q,f.r*q*YR,0,0,TAU);c.fill();c.globalAlpha=1}
  else if(f.k==='hring'){c.globalAlpha=(1-q)*.8;c.lineWidth=4*(1-q)+1;c.strokeStyle='#7dea95';c.beginPath();c.ellipse(f.x,f.y,f.r*q,f.r*q*YR,0,0,TAU);c.stroke();c.globalAlpha=1}
  else if(f.k==='quake'){c.globalAlpha=1-q;c.lineWidth=9*(1-q)+2;c.strokeStyle='#7d5a2a';c.beginPath();c.ellipse(f.x,f.y,f.r*ease(q),f.r*ease(q)*YR,0,0,TAU);c.stroke();for(let i=0;i<7;i++){const a=i*TAU/7;ln(c,[f.x+Math.cos(a)*20,f.y+Math.sin(a)*14,f.x+Math.cos(a+.1)*50,f.y+Math.sin(a+.1)*32,f.x+Math.cos(a-.05)*80,f.y+Math.sin(a-.05)*52],'#4b2f17',3)}c.globalAlpha=1}
  else if(f.k==='aim'){c.globalAlpha=Math.min(1,(1-q)*3);ringD(c,f.x,f.y,f.r,'#fff','rgba(216,38,44,.16)');c.globalAlpha=1}
  else if(f.k==='mark'){c.globalAlpha=1-q;c.lineWidth=3;c.strokeStyle='#fffaf0';c.beginPath();c.ellipse(f.x,f.y,8+q*16,(8+q*16)*.5,0,0,TAU);c.stroke();c.globalAlpha=1}
  else if(f.k==='scar'){c.globalAlpha=.42*Math.min(1,(1-q)*2);ell(c,f.x,f.y,f.r*.52,f.r*.3,'#2a180c');ell(c,f.x,f.y,f.r*.3,f.r*.17,'#160c06');c.globalAlpha=1}
  else if(f.k==='stick'){c.globalAlpha=Math.min(1,(1-q)*2);const w=q<.12?Math.sin(q*220)*.12:0;at(c,f.x,f.y,w,c=>{ln(c,[0,0,5,-17],'#6b4526',2);ln(c,[4,-13,8,-19],'#fffaf0',3)});c.globalAlpha=1}}
 const S=SEL;if(S.slot>=0){const t=g.tw[S.slot];let r=0;if(S.prev&&TOW[S.prev])r=TOW[S.prev].rng[0];else if(t.k)r=TOW[t.k].rng[S.prev==='up'?t.l:t.l-1];if(r)ringD(c,t.x,t.y,r*((t.k||S.prev)==='barr'?1:g.rk),'#fffaf0','rgba(255,250,240,.14)')}
 if(S.mode==='rally'){const t=g.tw[S.slot0];ringD(c,t.x,t.y,TOW.barr.rng[t.l-1]+20,'#ffe14d','rgba(255,225,77,.16)')}
 for(const t of g.tw){if(t.sd&&(S.slot===t.i||S.mode==='rally'&&S.slot0===t.i))flag(c,t.ral.x,t.ral.y,30,16,10,tm,'#1fa3a3');if(t.k&&!(t.con>0)&&QL>0){const key='tam'+t.k+t.l,v=spr(key,...TB_,c=>towerFull(c,t.k,t.l));c.globalAlpha=L.sh[1]*.95;cast(c,key,v,t.x,t.y,TB_[0],TB_[1]);c.globalAlpha=1}}
 // sıralı çizim
 const D=[];for(const d of DEC)D.push([d.y,0,d]);for(const t of g.tw)if(t.k)D.push([t.y+6,1,t]);for(const e of g.en)D.push([CUT&&CUT.e===e&&CUT.t>.35&&CUT.t<CUT.T-.35?1e4:e.y,2,e]);for(const t of g.tw)if(t.sd)for(const s of t.sd)if(!s.dead)D.push([s.y,3,s]);if(!g.hero.dead)D.push([g.hero.y,4,g.hero]);D.push([GATE[1]-6,6]);for(const f of g.fx)if(f.k==='fall')D.push([f.y,7,f]);if(L.folk&&QL>0)for(const f of L.folk)D.push([f.win?f.home[1]:folkAt(f,tm).y,8,f]);if(L.act)L.act(D,tm);for(const b of g.bo)D.push([b.y+8,10,b]);D.sort((a,b)=>a[0]-b[0]);
 const win=g.over==='win',lose=g.over==='lose';
 for(const[,k,o]of D){
  if(k===0)drawDec(c,o,tm);
  else if(k===1)drawTower(c,o,tm);
  else if(k===2)drawEnemy(c,o,tm,lose);
  else if(k===3){shd(c,o.x,o.y,11);chr(c,'yen'+o.tw.l,o.x,o.y,o.face,syP(o,tm,win));if(L.cold&&QL>0)nefes(c,o,58,tm,.9);bar(c,o.x,o.y-78,24,o.hp/TOW.barr.hp[o.tw.l-1],'#59c3ff')}
  else if(k===4)drawHero(c,o,tm,win);
  else if(k===6){const b=L.cbox;put(c,spr('cas',...b,L.castle),GATE[0],GATE[1]-4,b[0],b[1],0,CS);at(c,GATE[0],GATE[1]-4,0,c=>L.cflags(c,0,0,tm),CS)}
  else if(k===7)drawFall(c,o,tm);
  else if(k===8)drawFolk(c,o,tm);
  else if(k===9)o(c,tm);
  else if(k===10)drawBoat(c,o,tm)}
 // mermiler
 for(const p of g.pr){const q=p.t/p.T,h=p.k==='can'?95:26,f=t=>[lerp(p.x0,p.x1,t),lerp(p.y0,p.y1,t)-Math.sin(t*Math.PI)*h],[x,y]=f(q);if(p.k==='arch'){const[a,b]=f(Math.min(1,q+.05)),r=Math.atan2(b-y,a-x),[ux,uy]=f(Math.max(0,q-.2));c.globalAlpha=.4;ln(c,[ux,uy,x,y],'#fffdf2',2);c.globalAlpha=1;at(c,x,y,r,c=>{ln(c,[-13,0,9,0],INK,3.6);ln(c,[-13,0,9,0],'#a5652f',1.7);pth(c,'M7 -3.4 L15 0 L7 3.4Z','#e9eef1',1.2);pth(c,'M-14 0 L-18 -3.4 L-11 -2 L-11 2 L-18 3.4Z',p.l>2?GOLD:'#fffaf0',1);if(L.night){ell(c,13,0,5.5,3.8,'#ff8a2a');ell(c,13.500,0,3,2.2,'#ffe36b')}});if(L.night){lit(x,y,70,'o',.85);halo(x+Math.cos(r)*12,y+Math.sin(r)*12,17,'o',.9)}}
  else{shd(c,lerp(p.x0,p.x1,q),lerp(p.y0+44,p.y1,q),7);for(let i=3;i>0;i--){const u=q-i*.07;if(u<0)continue;const[a,b]=f(u);c.globalAlpha=.5-i*.12;ell(c,a,b,3+i*1.8,3+i*1.8,'#e9e4d8')}c.globalAlpha=1;const R=[6,7,8.4][p.l-1];ell(c,x,y,R,R,'#3c4149',LW);ell(c,x-2,y-2.4,2,2,'#9aa2ae')}}
 for(const r of g.rain)if(r.t<.3){const q=r.t/.3,x=r.x+q*60,y=r.y-q*330;c.globalAlpha=.35;ln(c,[x+9,y-52,x+3,y-14],'#fffdf2',2.4);c.globalAlpha=1;at(c,x,y,1.75,c=>{ln(c,[-15,0,9,0],INK,3.8);ln(c,[-15,0,9,0],'#a5652f',1.8);pth(c,'M7 -3.4 L15 0 L7 3.4Z','#e9eef1',1.2);pth(c,'M-16 0 L-20 -3.4 L-13 -2 L-13 2 L-20 3.4Z','#e5483c',1)})}
 drawFx(c,g,tm,L.night?1:0);
 if(L.smoke&&QL>0)for(const q of L.smoke)smoke(c,q[0],q[1],tm,q[2]);
 if(QL>1)for(const q of CLOUD){const x=((q[0]+tm*9)%1900)-300;c.fillStyle='rgba(30,50,40,.055)';c.beginPath();c.ellipse(x,q[1]+120,130*q[2],46*q[2],0,0,TAU);c.ellipse(x+90*q[2],q[1]+100,90*q[2],40*q[2],0,0,TAU);c.fill()}
 L.hi(c,tm);
 if(L.night){for(const f of FW){const u=f.t/.42;if(u<1)lit(f.x,lerp(f.y0,f.y,ease(u)),90,'y',.6);else lit(f.x,f.y+120,430,'y',.62*Math.max(0,1-(f.t-.42)/.9))}nightPass(c,bx,by,z,tm);if(L.lumi)L.lumi(c,tm);drawFx(c,g,tm,2)}
 if(L.marks&&!CUT&&g.wave<WAVES.length&&(g.wave===0||g.next>0&&WAVES[g.wave].some(q=>q[4]!=null))&&!g.over){const by=L.marks.map(()=>new Set());for(const q of WAVES[g.wave]){if(q[4]!=null)by[q[4]]&&by[q[4]].add(q[0]);else for(let i=0;i<(L.alt||1);i++)by[i]&&by[i].add(q[0])}L.marks.forEach((m,i)=>{if(m&&by[i].size)bubble(c,m,[...by[i]],tm+i,m[2])})}
 if(S.mode==='aim'&&S.px!=null)ringD(c,S.px,S.py,AB.a2.r,'#fff','rgba(216,38,44,.2)');
 if(FWa>0){c.fillStyle=`rgba(26,16,58,${(FWa*(L.night?.12:.46)).toFixed(3)})`;c.fillRect(-V.ox/V.k-60,-V.oy/V.k-60,V.w/V.k+120,V.h/V.k+120);const w=ease(FWa);for(const f of FW)drawFw(c,f);if(w>.5&&!L.night&&g.hero&&!g.hero.dead){const h=g.hero,q=c.createRadialGradient(h.x,h.y-46,10,h.x,h.y-46,120);q.addColorStop(0,'rgba(255,214,120,.34)');q.addColorStop(1,'rgba(255,214,120,0)');c.fillStyle=q;c.fillRect(h.x-130,h.y-176,260,260)}}}
// ---- düşman, kahraman, devrilme, kayık
function drawEnemy(c,o,tm,cheer){const b=o.b;let al=null;const rem=o.R.len-o.d;if(rem<26)al=clamp(rem/26,0,1);if(o.R.gir){const u=(o.d-o.R.gir)/34;if(u<=0)return;if(u<1)al=u}
 const dp=o.R.sea&&o.d<o.R.d0-14?clamp((o.R.d0-14-o.d)/90,0,1):0;// denizden çıkış: suya gömülü
 const cut=CUT&&CUT.e===o;if(dp>0){c.save();c.beginPath();c.rect(o.x-170,o.y-260,340,260);c.clip();c.translate(0,dp*84)}else shd(c,o.x,o.y,b.r*1.15);
 if(cut){const q=CUT.t,ro=ease(clamp((q-.75)/.35,0,1))*ease(clamp((2.55-q)/.35,0,1));at(c,o.x,o.y,0,c=>{c.scale((o.face<0?-1:1)*SC.tep,SC.tep);tepegoz(c,{ro,i:.2,sw:q,iz:o.no>1})})}
 else{const k=enK(o),p=enP(o,tm,cheer);if(p.s!=null&&o.id%3===1&&o.k!=='tep'&&o.k!=='atl'&&o.k!=='peh'){const q=Math.cos(tm*8+o.id);at(c,o.x,o.y,0,c=>{c.scale(Math.abs(q)<.2?.2:q,1);chr(c,k,0,0,1,p,al)})}else chr(c,k,o.x,o.y,o.face,p,al);
  if(p.s!=null&&QL>0)for(let i=0;i<3;i++){const u=(tm*2.4+i*.33+o.id*.1)%1;c.globalAlpha=.7*(1-u);ell(c,o.x-o.face*(8+u*26)*(b.r/11),o.y+2-u*5,(1.4+u*3.4),(1.1+u*2.2),'#fff')}c.globalAlpha=1;
  if(L.cold&&QL>0)nefes(c,o,b.h,tm,b.boss?2.6:b.r>15?1.6:1);if(k==='esm'){const X=o.x-o.face*15,Y=o.y-62;lit(X,Y,150,'o',.9+Math.sin(tm*15+o.id)*.08);halo(X,Y,24,'o',.85)}}
 if(dp>0){c.restore();for(let i=0;i<2;i++)ripple(c,o.x+4,o.y,(tm*.7+i*.5)%1,64);ell(c,o.x+2,o.y,44,9,'rgba(255,255,255,.5)')}
 if(o.slow>0)for(let i=0;i<2;i++){const a=tm*5+i*3.1;note(c,o.x+Math.cos(a)*b.r,o.y-b.h-4+Math.sin(a)*4)}
 if(!cut)bar(c,o.x,o.y-b.h-9+dp*84,b.boss?70:b.r*2.2,o.hp/o.mx,b.boss?'#ff8a3c':'#7ed957')}
function drawHero(c,o,tm,win){c.lineWidth=2.6;c.strokeStyle=SEL.hero>0?'#ffe14d':'rgba(255,225,77,.75)';c.beginPath();c.ellipse(o.x,o.y+1,18,7.6,0,0,TAU);c.fillStyle='rgba(40,40,15,.28)';c.fill();c.stroke();
 if(o.spin>0&&!win){const n=(.7-o.spin)/.7;chr(c,'aga',o.x,o.y,(n*8|0)%2?1:-1,{a:.6});c.globalAlpha=.85;for(let i=0;i<3;i++){const a=n*TAU*2.5+i*TAU/3;c.lineWidth=9-i*2;c.strokeStyle=i?'rgba(255,255,255,.6)':'#fffaf0';c.beginPath();c.ellipse(o.x,o.y-20,AB.a1.r*.78,AB.a1.r*.78*.5,0,a,a+1.5);c.stroke()}c.globalAlpha=1}
 else chr(c,'aga',o.x,o.y,o.face,agP(o,tm,win));if(L.cold&&QL>0)nefes(c,o,66,tm,1);lit(o.x,o.y-34,130,'w',.55);bar(c,o.x,o.y-110,36,o.hp/HERO.hp,'#59c3ff')}
function drawFall(c,o,tm){const q=Math.min(1,o.t/o.T),k=o.k,al=q>.84?clamp((1-q)/.16,0,1):1,f=o.face<0?-1:1;
 if(k==='tep'){shd(c,o.x+f*Math.max(0,q-.6)*150,o.y,46);c.save();c.globalAlpha=al;c.translate(o.x,o.y);c.scale(f*SC.tep,SC.tep);FALL.tep(c,q,o.no>1);c.restore();return}
 if(k==='atl'){shd(c,o.x,o.y,12);const h=q<.4?null:(q-.4)/.6;if(h==null){const rr=kf(q,[0,0,.16,.58,.3,.52,.4,0]);at(c,o.x,o.y,0,c=>{c.scale(f*SC.atl,SC.atl);horse(c,{rr:Math.max(.001,rr)})})}else chr(c,'hrs',o.x+f*h*h*250,o.y-h*6,f,{w:h*5},clamp((1-h)*2.4,0,1));chr(c,'rid',o.x,o.y,f,{f:q},al);return}
 if(!FALL[k])return;shd(c,o.x+(k==='zir'||k==='peh'?1:-1)*f*Math.min(1,q*2)*22,o.y,k==='peh'?26:15);chr(c,k,o.x,o.y,f,{f:q},al);
 if(k==='aga'){for(let i=0;i<9;i++){const u=(q*2.2+i*.13)%1;c.globalAlpha=(1-u)*al;ell(c,o.x+Math.sin(i*2.4)*20,o.y-u*76,2.4,2.4,'#ffe9a0')}c.globalAlpha=1}}
// kara yelkenli kayık (p.n yolcu)
function kayikB(c){pth(c,'M-58 -16 Q-62 -30 -72 -36 Q-52 -30 -46 -22 L50 -22 Q58 -30 74 -42 Q66 -26 60 -14Z','#30323f',LW*1.1);ln(c,[-46,-20,52,-20],'#565b70',2)}
function kayikF(c){const D='M-60 -17 Q0 -8 62 -16 Q52 6 30 9 L-34 9 Q-54 6 -60 -17Z';pth(c,D,'#4a3a34',LW*1.2);clip(c,D,()=>{c.fillStyle='#2f2522';c.fillRect(-70,1,140,14);ln(c,[-60,-10,0,-2,62,-9],'#6b5548',2.4)});pth(c,'M-61 -18 Q0 -9 63 -17 L62 -12 Q0 -4 -60 -13Z','#c0392f',LW);for(const x of[-36,-12,14,38])ell(c,x,-1+Math.abs(x)*-.03,5.500,5.500,'#30323f',LW*.8),ell(c,x,-1+Math.abs(x)*-.03,2,2,'#c0392f')}
function drawBoat(c,b,tm){const al=b.st===2?clamp(1-b.q/2.6,0,1):1,yy=Math.sin(tm*2.4+b.id)*2.2,f=b.face,mv=b.st!==1;c.globalAlpha=al;
 if(mv)for(let i=0;i<3;i++){const q=(tm*.8+i/3)%1;c.globalAlpha=al*(1-q)*.8;ln(c,[b.x-f*(52+q*34),b.y+4+q*8,b.x-f*(38+q*26),b.y+7+q*9],'#fff',2.2)}c.globalAlpha=al*.35;ell(c,b.x,b.y+8,64,9,'#0d3b52');c.globalAlpha=al;
 c.save();c.translate(b.x,b.y+yy);c.rotate(Math.sin(tm*1.7+b.id)*.025);c.scale(f,1);put(c,spr('kyB',86,60,172,84,kayikB),0,0,86,60);
 ln(c,[-8,-14,-8,-104],INK,7);ln(c,[-8,-14,-8,-104],'#7d5a3a',4);const w=mv?6+Math.sin(tm*2)*2:1.5;c.save();const D=new Path2D(`M-6 -102 Q${26+w} -84 ${40+w} -40 Q10 -34 -6 -34Z`);pth(c,D,'#30323f',LW*1.1);c.clip(D);pth(c,new Path2D(`M-10 -104 L6 -104 Q${16+w} -70 ${10+w} -30 L-10 -30Z`),'#3f4354');ln(c,[-6,-62,44+w,-56],'#c0392f',4);c.restore();pth(c,`M-8 -104 L-26 ${-99+Math.sin(tm*6)*2} L-8 -94Z`,'#c0392f',LW*.8);
 b.load.forEach((k,i)=>{const X=-38+i*19+(i>1?8:0);chr(c,k==='atl'?'esk':k,X,-2,1,{i:(tm*.3+i*.2)%1})});put(c,spr('kyF',86,60,172,84,kayikF),0,0,86,60);
 const oa=mv?Math.sin(tm*4.2)*.45:.2;for(const x of[-28,2,32]){at(c,x,-10,oa+.5,c=>{ln(c,[0,0,-2,34],INK,4.6);ln(c,[0,0,-2,34],'#c08a4e',2.4);pth(c,'M-5 28 L1 28 L2 42 L-6 42Z','#c08a4e',LW*.8)})}c.restore();c.globalAlpha=1}
// ---- efektler
const LUM={smoke:1,blast:1,hit:1,star:1,heal:1,nota:1,coin:1,leak:1,word:1};
function drawFx(c,g,tm,P){for(const f of g.fx){if(P&&(P===2)!==!!LUM[f.k])continue;const q=Math.min(1,f.t/f.T);if(P===2){if(f.k==='smoke'&&q<.35)halo(f.x,f.y,60,'o',1-q/.35)}
  if(f.k==='puff'||f.k==='dust'){const R=f.k==='dust'?34:f.r,n=f.k==='dust'?9:6;c.globalAlpha=1-q*q;for(let i=0;i<n;i++){const a=i*TAU/n+f.x,d=R*(.3+ease(q)*.9);ell(c,f.x+Math.cos(a)*d,f.y-8-q*14+Math.sin(a)*d*.5,(1-q)*R*.36+1,(1-q)*R*.36+1,L.dust,1.6,0,'rgba(120,90,60,.7)')}c.globalAlpha=1}
  else if(f.k==='step'){c.globalAlpha=(1-q)*.8;for(let i=0;i<5;i++){const a=i*TAU/5+.4,d=f.r*(.4+q*.8);ell(c,f.x+Math.cos(a)*d,f.y+Math.sin(a)*d*.36-q*7,(1-q)*f.r*.3+1,(1-q)*f.r*.24+1,L.dust)}c.globalAlpha=1}
  else if(f.k==='smoke'){c.globalAlpha=1-q;for(let i=0;i<7;i++){const a=i*TAU/7;ell(c,f.x+(f.d||1)*q*26+Math.cos(a)*(4+q*13),f.y-q*16+Math.sin(a)*(4+q*11),5+q*8,5+q*8,'#f1eee6',1.4,0,'#a39d90')}if(q<.3){const r=1-q/.3;at(c,f.x,f.y,0,c=>{for(let i=0;i<8;i++){const a=i*TAU/8;pth(c,new Path2D(`M${Math.cos(a-.24)*8} ${Math.sin(a-.24)*8}L${Math.cos(a)*(16+r*14)} ${Math.sin(a)*(16+r*14)}L${Math.cos(a+.24)*8} ${Math.sin(a+.24)*8}Z`),'#ff9a2a')}ell(c,0,0,10,10,'#ffe45c',2,0,'#e5641a');ell(c,0,0,5,5,'#fffbe0')},.5+r*.6)}c.globalAlpha=1}
  else if(f.k==='blast'){const R=f.r*(.35+ease(Math.min(1,q*2))*.55);c.globalAlpha=1-q;for(let i=0;i<8;i++){const a=i*TAU/8+f.x;ell(c,f.x+Math.cos(a)*R*.7,f.y-10+Math.sin(a)*R*.42-q*16,R*.3*(1-q*.4),R*.3*(1-q*.4),i%2?'#ffb02e':'#f1eee6',1.8)}if(q<.35)ell(c,f.x,f.y-10,R*.6,R*.45,'#fff2b0',2.4,0,'#ff7a1a');c.globalAlpha=Math.min(1,(1-q)*3);for(let i=0;i<7;i++){const a=i*TAU/7+f.x*.7,d=q*f.r*(.7+i%3*.22);at(c,f.x+Math.cos(a)*d,f.y+Math.sin(a)*d*.5-Math.sin(q*Math.PI)*(24+i%4*9),q*9+i,c=>pth(c,'M-3.500 -2 L1 -4 L4 1 L-1 3.500Z',i%2?'#8d7750':'#5f4a32',1.3))}c.globalAlpha=1}
  else if(f.k==='hit'){const R=11*(1-q)+4;at(c,f.x,f.y,q*.8,c=>{pth(c,new Path2D([0,1,2,3].map(i=>{const a=i*Math.PI/2;return`${i?'L':'M'}${Math.cos(a)*R} ${Math.sin(a)*R}L${Math.cos(a+.785)*R*.32} ${Math.sin(a+.785)*R*.32}`}).join('')+'Z'),'#fffbe0',1.4,'#e0a11a')})}
  else if(f.k==='splash'){for(let i=0;i<7;i++){const a=-2.8+i*.42;c.globalAlpha=1-q;ell(c,f.x+Math.cos(a)*q*24,f.y+Math.sin(a)*q*26+q*q*22,2.4,2.8,'#dff5fb',1,0,'#5fa9c4')}ripple(c,f.x,f.y+4,q,22);c.globalAlpha=1}
  else if(f.k==='star'){for(let i=0;i<9;i++){const a=i*TAU/9-1.5;c.globalAlpha=1-q;starS(c,f.x+Math.cos(a)*(14+q*52),f.y+Math.sin(a)*(10+q*40)+q*q*18,7*(1-q*.5),i%2?GOLD:'#fffaf0')}c.globalAlpha=1}
  else if(f.k==='heal'){c.globalAlpha=1-q;const y=f.y-q*24;ln(c,[f.x-4,y,f.x+4,y],'#2f8f3c',5);ln(c,[f.x,y-4,f.x,y+4],'#2f8f3c',5);ln(c,[f.x-4,y,f.x+4,y],'#a6f58b',2.4);ln(c,[f.x,y-4,f.x,y+4],'#a6f58b',2.4);c.globalAlpha=1}
  else if(f.k==='nota'){c.globalAlpha=1-q;note(c,f.x+Math.sin(q*7+f.d)*9+f.d*q*22,f.y-q*46);c.globalAlpha=1}
  else if(f.k==='coin'){const al=Math.min(1,(1-q)*2);c.globalAlpha=al;const y=f.y-ease(q)*26-Math.sin(Math.min(1,q*2)*Math.PI)*8,w=Math.abs(Math.cos(q*9))*6+1;ell(c,f.x-13,y,w,6,GOLD,1.8);if(w>3)ell(c,f.x-13,y,w*.42,2.6,'',1.2,0,GOLD2);txt(c,f.s,f.x+6,f.y-ease(q)*26+1,15,'#ffe89a',al);c.globalAlpha=1}
  else if(f.k==='leak')txt(c,f.s,f.x,f.y-q*36,30,'#ff6a5a',1-q*q);
  else if(f.k==='word')txt(c,f.w||(f.w=pick(LANG==='tr'?['GÜM!','BAM!','GÜMBÜR!']:['BOOM!','BAM!','KABOOM!'])),f.x,f.y-q*14,24*(q<.2?.6+q*2:1),'#ffd23c',Math.min(1,(1-q)*3),-.12)}}
// ---- havai fişek
function fwTick(dt){if(G.over!=='win'){if(FW.length)FW=[];FWt=.5;FWa=0;return}FWa=Math.min(1,FWa+dt*1.1);FWt-=dt;if(FWt<=0&&FW.length<9){FWt=rnd(.22,.5);FW.push({x:rnd(180,1120),y:rnd(96,250),y0:660,t:0,h:pick(['#ffd23c','#ff6a5a','#7fe0ff','#a6f58b','#ff9ad0','#fffaf0']),n:14+Math.random()*8|0,r:rnd(74,128)});sfx('fw')}for(const f of FW)f.t+=dt;FW=FW.filter(f=>f.t<1.9)}
function drawFw(c,f){const u=f.t/.42;if(u<1){const y=lerp(f.y0,f.y,ease(u));c.globalAlpha=.5;ln(c,[f.x,y+44,f.x,y+14],f.h,2.4);c.globalAlpha=1;ln(c,[f.x,y+20,f.x,y],f.h,4);ell(c,f.x,y,4,4,'#fff');return}const q=(f.t-.42)/1.48,e=1-(1-q)**3,al=Math.max(0,1-q*q);
 if(q<.16){c.globalAlpha=.7*(1-q/.16);ell(c,f.x,f.y,f.r*(.3+q*4),f.r*(.3+q*4),f.h)}
 for(const[k,n,w]of[[1,f.n,3.6],[.58,f.n>>1,3]])for(let i=0;i<n;i++){const a=(i+(k<1?.5:0))*TAU/n,d=f.r*e*k,co=Math.cos(a),si=Math.sin(a)*.9,g1=q*q*40*k,X=f.x+co*d,Y=f.y+si*d+g1,s=Math.max(0,1-q*1.05);c.globalAlpha=al;ln(c,[lerp(f.x,X,.62),lerp(f.y,Y,.62),X,Y],k<1?'#fff6d0':f.h,w*(.35+s*.65));ell(c,X,Y,3.4*s+1,3.4*s+1,i%3?'#fff':f.h);if(q>.45){c.globalAlpha=al*(.5+.5*Math.sin(f.t*40+i*2));ell(c,X+Math.sin(i*3)*5,Y+8+Math.cos(i*5)*4,1.5,1.5,'#fff6d0')}}c.globalAlpha=1}
