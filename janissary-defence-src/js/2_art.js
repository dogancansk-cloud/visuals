// ---- karakter ve kule çizimleri (hepsi vektör, kodla) ----
const INK='#2b1710',P2={};let LW=2.1;
const P=d=>typeof d==='string'?(P2[d]||(P2[d]=new Path2D(d))):d;
function pth(c,d,f,w,s){d=P(d);if(f){c.fillStyle=f;c.fill(d)}if(w){c.lineWidth=w;c.strokeStyle=s||INK;c.lineJoin=c.lineCap='round';c.stroke(d)}}
function ell(c,x,y,rx,ry,f,w,r,s){c.beginPath();c.ellipse(x,y,rx,ry,r||0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(w){c.lineWidth=w;c.strokeStyle=s||INK;c.stroke()}}
function box(c,x,y,w,h,r,f,lw,s){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=s||INK;c.lineJoin='round';c.stroke()}}
function clip(c,d,fn){c.save();c.clip(P(d));fn();c.restore()}
function limb(c,x1,y1,x2,y2,w,f,mx,my){c.lineCap='round';for(const[k,s]of[[w+LW*2,INK],[w,f]]){c.beginPath();c.moveTo(x1,y1);mx==null?c.lineTo(x2,y2):c.quadraticCurveTo(mx,my,x2,y2);c.lineWidth=k;c.strokeStyle=s;c.stroke()}}
function ln(c,a,s,w){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()}
const at=(c,x,y,r,fn,s)=>{c.save();c.translate(x,y);if(r)c.rotate(r);if(s)c.scale(s,s);fn(c);c.restore()};
const SK='#f2bd90',SK2='#d8945f',GOLD='#f3c23c',GOLD2='#c98a1b';
// silahlar: el (0,0), yukarı doğru
const WP={
 kilic(c){pth(c,'M-2 -3 Q-1 -18 4 -27 Q9 -35 17 -38 Q13 -26 8 -18 Q4 -10 2.5 -3Z','#eef3f6',LW);pth(c,'M3.5 -8 Q7 -20 14 -33','',1.4,'#a9bac6');box(c,-6,-4.5,12,4,2,GOLD,LW*.8);box(c,-2,-1,4,7,2,'#7a3b20',LW*.8)},
 yatagan(c){pth(c,'M-2 -3 Q-5 -13 -1 -20 Q2 -26 7 -30 Q8 -19 4 -12 Q2 -8 2.5 -3Z','#eef3f6',LW);pth(c,'M1 -8 Q0 -16 5 -25','',1.2,'#a9bac6');box(c,-3.5,-4,7,3.5,1.5,GOLD,LW*.8);box(c,-2,-1,4,6,2,'#f4ead2',LW*.8)},
 sopa(c){pth(c,'M-2 5 L-4.5 -20 Q-6 -29 1 -30 Q8 -29 5.5 -20 L2 5Z','#9b6a3c',LW);ln(c,[-3,-24,-1,-22],'#5e3a1c',1.5);ell(c,2.5,-22,1.4,1.4,'#dfe4e8',1);ell(c,-1.5,-27,1.4,1.4,'#dfe4e8',1)},
 gurz(c){box(c,-1.8,-20,3.6,26,1.5,'#7b5230',LW*.8);for(let i=0;i<6;i++)at(c,0,-25,i*TAU/6,c=>pth(c,'M-2.6 -5 L0 -11 L2.6 -5Z','#8e9aa4',LW*.7));ell(c,0,-25,6.5,6.5,'#a7b3bc',LW);ell(c,-2,-27,2,2,'#dbe4ea')},
 asa(c){pth(c,'M-2 26 L-2.5 -40 Q-10 -50 -2 -58 Q8 -62 10 -52 Q9 -46 4 -47 Q5 -52 1 -51 Q-1 -48 2.5 -40 L2.5 26Z','#7a5a3a',LW)},
 kutuk(c){pth(c,'M-5 10 L-10 -48 Q-14 -66 0 -68 Q15 -66 11 -48 L5 10Z','#8a5f38',LW*1.2);ln(c,[-4,-10,-6,-40],'#5f3d20',2);ln(c,[3,-20,5,-50],'#5f3d20',2);pth(c,'M10 -52 L20 -60 L14 -44Z','#8a5f38',LW);pth(c,'M-10 -40 L-19 -46 L-9 -31Z','#8a5f38',LW);ell(c,0,-62,7,3.4,'#caa06a',LW*.8)},
 pala(c){pth(c,'M-2.4 -3 L-3.4 -20 Q-3 -29 7 -33 Q8 -22 4.6 -14 L2.6 -3Z','#c3ccd4',LW);pth(c,'M1.4 -7 Q2 -18 5 -28','',1.3,'#eef3f6');box(c,-5,-4.5,10,3.8,1.6,'#6b7280',LW*.8);box(c,-2,-1,4,7,2,'#4a2a18',LW*.8)},
 otaasa(c){box(c,-1.9,-34,3.8,58,1.8,'#6b4a33',LW*.9);pth(c,'M-7 -36 Q-10 -48 0 -52 Q10 -48 7 -36 Q3 -32 0 -33 Q-3 -32 -7 -36Z','#4a3323',LW*.9);ell(c,0,-43,5.2,5.6,'#59d67a',LW*.8);ell(c,-1.6,-45,1.6,1.8,'#d8ffe0')},
 balta(c){box(c,-2.6,-52,5.2,74,2.2,'#6b4a33',LW);const D='M2 -56 Q20 -66 27 -52 Q31 -38 22 -26 Q14 -34 2 -34Z';pth(c,D,'#8b95a1',LW*1.1);clip(c,D,()=>pth(c,'M24 -66 Q36 -44 20 -22 L34 -22 L36 -66Z','#dfe6ec'));pth(c,D,'',LW*1.1);pth(c,'M-2 -52 L-14 -46 L-2 -38Z','#6b7480',LW);box(c,-3.6,-34,7.2,4,1.4,'#c0392f',LW*.7)},
 tokmak(c){box(c,-1.5,-14,3,18,1.5,'#caa06a',LW*.7);ell(c,0,-15,4,4,'#f4ead2',LW*.8)}
};
const HAT={
 bork(c,o){pth(c,'M-7 -22 Q-20 -22 -19 -2 Q-17 5 -10 3 Q-9 -6 -8 -10Z','#e4dcc6',LW);pth(c,'M-10.5 -5 Q-12 -15 -9 -26 Q0 -32 9 -26 Q12 -15 10.5 -5Z','#fffaf0',LW);clip(c,'M-10.5 -5 Q-12 -15 -9 -26 Q0 -32 9 -26 Q12 -15 10.5 -5Z',()=>{c.fillStyle='#e4dcc6';c.fillRect(-13,-34,8,34)});pth(c,'M-11 -9 Q0 -5 11 -9 L11 -3.5 Q0 .5 -11 -3.5Z',o.trim||GOLD,LW*.8);box(c,2.6,-19,3.4,12,1.6,o.trim||GOLD,LW*.7)},
 aga(c){pth(c,'M-9 -22 Q-27 -24 -25 1 Q-22 10 -13 5 Q-12 -6 -9 -12Z','#e4dcc6',LW);pth(c,'M4 -26 Q0 -48 14 -54 Q26 -52 24 -38 Q22 -44 17 -42 Q12 -38 11 -25Z','#e8453c',LW);pth(c,'M8 -28 Q8 -42 16 -49','',1.5,'#a3231f');pth(c,'M-11.5 -5 Q-13 -18 -10 -30 Q1 -37 11 -30 Q14 -18 11.5 -5Z','#fffaf0',LW);clip(c,'M-11.5 -5 Q-13 -18 -10 -30 Q1 -37 11 -30 Q14 -18 11.5 -5Z',()=>{c.fillStyle='#e4dcc6';c.fillRect(-14,-38,9,36)});pth(c,'M-12.5 -11 Q0 -6 12.5 -11 L12.5 -3 Q0 2 -12.5 -3Z',GOLD,LW*.9);ell(c,6,-7,2.6,3,'#1fa3a3',LW*.7);box(c,4,-25,4,14,2,GOLD,LW*.7)},
 keman(c){pth(c,'M-10.5 -5 Q-11 -16 -4 -23 Q3 -25 7 -19 Q11 -12 10.5 -5Z','#c23a2e',LW);pth(c,'M-7 -9 Q-6 -16 -2 -20','',2.4,'#e8675a');for(let i=-10;i<=10;i+=4)ell(c,i,-4.5,3.6,3.4,'#7b5230',LW*.7);for(let i=-10;i<=10;i+=4)ell(c,i,-4.8,2.9,2.7,'#8f6340')},
 sarik(c){pth(c,'M-7 -13 Q-6 -24 0 -25 Q6 -24 7 -13Z','#c23a2e',LW);ell(c,0,-8,12.5,7.5,'#fffaf0',LW);pth(c,'M-11 -9 Q-2 -14 11 -5 M-9 -4 Q2 -9 9 -13','',1.6,'#cfc4a8')},
 bez(c,o){pth(c,'M-9 -4 Q-18 -4 -20 5 L-13 3 L-16 11 Q-9 6 -8 0Z',o.hc2||'#22242e',LW);pth(c,'M-11 -1 Q-13 -13 0 -14.5 Q12 -13 11 -3 Q0 -7 -11 -1Z',o.hc||'#343847',LW);pth(c,'M-7 -7 Q0 -11 8 -7','',1.6,'#535a70')},
 karamig(c){pth(c,'M-1 -17 Q-14 -34 -24 -20 Q-20 -14 -12 -10Z','#c0392f',LW);const D='M-12 1 Q-13 -14 0 -17.5 Q13 -14 12 1Z';pth(c,D,'#4d5262',LW);clip(c,D,()=>{c.fillStyle='#333746';c.fillRect(-14,-20,9,24);ell(c,3,-11,3,3.8,'#8d94a8')});pth(c,D,'',LW);box(c,-13,-4,26,4.8,2,'#333746',LW*.8);pth(c,'M-11 1 L11.5 1 Q12.5 11 4 13 Q-8 13 -11 1Z','#4d5262',LW*.9);box(c,-.5,2,12,2.6,1,INK);for(const x of[2,5.4,8.8])ln(c,[x,7,x,10],INK,1.3)},
 kuku(c){pth(c,'M-14 10 Q-20 -10 -8 -18 Q2 -25 10 -15 Q15 -9 12 -5 Q4 -12 -3 -7 Q-8 0 -5 11 Q-9 14 -14 10Z','#3b3e4c',LW);pth(c,'M-9 -14 Q-15 -4 -11 8','',1.8,'#565b70');pth(c,'M10 -8 Q3 -12.500 -3 -7','',1.6,'#59a06e')},
 migfer(c){pth(c,'M-11.5 -1 Q-12 -14 0 -17 Q12 -14 11.5 -1Z','#9aa7b1',LW);clip(c,'M-11.5 -1 Q-12 -14 0 -17 Q12 -14 11.5 -1Z',()=>{c.fillStyle='#74818c';c.fillRect(-13,-18,8,20);ell(c,3,-11,3,3.6,'#dbe4ea')});pth(c,'M-2 -16 L0 -25 L2 -16Z','#74818c',LW*.8);box(c,-12.5,-4,25,4.6,2,'#74818c',LW*.8);box(c,5.5,-3,3.4,10,1.6,'#74818c',LW*.8);pth(c,'M-11 0 Q-13 9 -7 12 L-4 1Z','#74818c',LW*.8)}
};
function face(c,o){
 pth(c,'M-10.5 -1 Q-11 -10 0 -10.5 Q10.5 -10 10.5 0 Q10.5 9.5 1 10.5 Q-9 9.5 -10.5 -1Z',o.skin||SK,LW);
 clip(c,'M-10.5 -1 Q-11 -10 0 -10.5 Q10.5 -10 10.5 0 Q10.5 9.5 1 10.5 Q-9 9.5 -10.5 -1Z',()=>{c.fillStyle=o.skin2||SK2;c.globalAlpha=.55;c.fillRect(-12,-12,6,26);c.globalAlpha=1});
 if(o.beard)pth(c,o.beard==='long'?'M-7 1 Q-9 14 1 21 Q10 14 10 2 Q6 6 2 4 Q-3 5 -7 1Z':'M-8 0 Q-9 11 1 13 Q10 11 10.5 1 Q6 5 2 4 Q-3 5 -8 0Z',o.hair||INK,LW*.8);
 ell(c,2,-1,1.7,2.5,INK);ell(c,8,-1,1.5,2.4,INK);ell(c,2.5,-1.8,.6,.8,'#fff');ell(c,8.4,-1.8,.6,.8,'#fff');
 const bw=o.angry?1:0;ln(c,[-1.5,-5-bw*.4,4,-4+bw],o.hair||INK,2);ln(c,[6.5,-4+bw,10,-5-bw*.4],o.hair||INK,2);
 if(o.mask){pth(c,'M-10.6 .5 Q0 4.5 10.6 .5 Q11 10 1 11 Q-10 10 -10.6 .5Z',o.mask,LW*.9);pth(c,'M-6 5 Q1 8 8 5','',1.3,'#565b70');return}
 ell(c,6.6,2.4,2.3,1.9,o.skin||SK,1.3);
 if(o.mus)pth(c,o.mus===2?'M6 4.2 Q1 3 -2 7 Q-5 9 -6 6 Q-7 12 0 10.5 Q4 10 6 7 Q8 10 11 9.5 Q15 9.5 14.5 5 Q13 7 11 5.5 Q9 3 6 4.2Z':'M6 4 Q2 3.4 -1 7.6 Q3 9.4 6 6.8 Q9 9.2 12 7 Q10 3.4 6 4Z',o.hair||INK,1)
 else if(!o.beard)ln(c,[3,7.5,7,o.angry?6.8:8],INK,1.4)}
// insan figürü. p:{w:yürüyüş 0..1, a:vuruş 0..1, i:bekleme 0..1}
function human(c,o,p){
 const w=p.w,s=w!=null?Math.sin(w*TAU):0,bob=w!=null?-Math.abs(Math.cos(w*TAU))*2.4+1:p.i!=null?Math.sin(p.i*TAU)*.8:0,B=o.bw||11;
 const leg=(x,dx,up,f)=>{limb(c,x,-14,x+dx,-5-up,6,f);at(c,x+dx,-3-up,0,c=>pth(c,'M-5 3.4 Q-6 -4 -1 -4 Q3 -3 8 -.4 Q10 -2 10 1 Q9 3.6 6 3.4Z',o.boot,LW))};
 if(!o.ride){leg(-4,-s*8,Math.max(0,-s)*3,o.pants2||o.pants);leg(4,s*8,Math.max(0,s)*3,o.pants)}
 c.save();c.translate(0,bob);
 let an=.35+s*.25,lx=0;if(p.a!=null){const a=p.a;an=a<.42?lerp(.35,-1.9,ease(a/.42)):a<.62?lerp(-1.9,1.7,ease((a-.42)/.2)):lerp(1.7,.35,ease((a-.62)/.38));lx=a>.42&&a<.8?3:0}
 c.translate(lx,0);
 if(o.cape)pth(c,`M-6 -37 Q-20 -28 ${-22-s*3} -6 Q-12 -4 -4 -9 L4 -34Z`,o.cape,LW);
 if(o.shield){limb(c,-7,-31,-12+s*2,-22,5.5,o.sleeve2||o.robe);}
 else limb(c,-7,-31,-13-s*3,-19,5.5,o.sleeve2||o.robe),ell(c,-13-s*3,-18,3.2,3.2,o.skin||SK,LW*.8);
 const D=`M${-B+3} -38 Q0 -42 ${B-3} -38 L${B+1.5} -12 Q0 -6.5 ${-B-1.5} -12Z`;
 pth(c,D,o.robe,LW);
 clip(c,D,()=>{c.fillStyle=o.robe2;c.fillRect(-B-4,-44,B*.75,42);if(o.vest){pth(c,`M${-B} -42 L-1 -40 L-3 -8 L${-B-4} -6Z`,o.vest);pth(c,`M${B} -42 L5 -40 L6 -8 L${B+4} -6Z`,o.vest)}
  if(o.mail)for(let y=-36;y<-8;y+=4)for(let x=-14;x<14;x+=4)ln(c,[x+(y%8?2:0),y,x+2+(y%8?2:0),y+1.6],'#5f6c77',1);
  if(o.trim){ln(c,[3,-40,4,-6],o.trim,2.2);for(let y=-35;y<-24;y+=4)ln(c,[-1,y,7,y+.6],o.trim,1.4)}
  if(o.hem){c.fillStyle=o.hem;c.beginPath();c.ellipse(0,-10,B+4,4.5,0,0,TAU);c.fill()}});
 pth(c,D,'',LW);
 pth(c,`M${-B} -24 Q0 -20 ${B} -24 L${B+.6} -18.5 Q0 -14.5 ${-B-.6} -18.5Z`,o.belt||'#7a3b20',LW*.8);
 if(o.buckle)box(c,2,-22.5,5.4,5,1.2,GOLD,LW*.7);
 at(c,1,-47,p.a!=null&&p.a>.42&&p.a<.8?.1:0,c=>{face(c,o);if(o.hat){if(o.hat==='bork'||o.hat==='aga')c.translate(0,-3);HAT[o.hat](c,o)}});
 if(o.shield)at(c,-12+s*2,-20,0,c=>{ell(c,0,0,10.5,11.5,o.shield,LW);ell(c,0,0,7,8,'',1.6,0,o.shield2);ell(c,0,0,3,3.2,GOLD,LW*.8)});
 const hx=9+Math.sin(an)*9+2,hy=-31+Math.cos(an)*10;
 if(o.wp&&!o.bow)at(c,hx,hy,an*.95+.1,c=>WP[o.wp](c),o.ws||1);
 limb(c,7,-32,hx,hy,5.8,o.sleeve||o.robe);ell(c,hx,hy,3.4,3.4,o.skin||SK,LW*.8);
 c.restore()}
const LOOK={
 yen:{robe:'#d63a2f',robe2:'#a82620',pants:'#2f6fae',pants2:'#245787',boot:'#f0b73a',belt:'#f4ead2',hat:'bork',mus:1,wp:'yatagan',hair:'#3a2114'},
 yen2:{robe:'#d63a2f',robe2:'#a82620',pants:'#2f6fae',pants2:'#245787',boot:'#f0b73a',belt:'#f4ead2',hat:'bork',mus:1,wp:'yatagan',hair:'#3a2114',trim:GOLD,shield:'#1d8f8f',shield2:'#f4ead2'},
 yen3:{robe:'#234f9c',robe2:'#193a75',pants:'#d63a2f',pants2:'#a82620',boot:'#f0b73a',belt:GOLD,hat:'bork',mus:2,wp:'kilic',ws:.85,hair:'#3a2114',trim:GOLD,hem:GOLD,shield:'#d63a2f',shield2:GOLD},
 aga:{robe:'#c4242b',robe2:'#8f161d',sleeve:'#1d8f8f',sleeve2:'#146a6c',pants:'#f4ead2',pants2:'#d6c8a6',boot:'#f0b73a',belt:GOLD,buckle:1,hat:'aga',mus:2,wp:'kilic',ws:1.1,cape:'#1c4a94',trim:GOLD,hem:'#7b5230',hair:'#3a2114',bw:12},
 oku:{robe:'#2e8a57',robe2:'#1f6640',pants:'#f4ead2',boot:'#8a4b26',belt:'#d63a2f',hat:'keman',mus:1,hair:'#3a2114',bow:1},
 meh:{robe:'#1c4a94',robe2:'#143569',pants:'#d63a2f',boot:'#f0b73a',belt:GOLD,hat:'sarik',mus:2,wp:'tokmak',trim:GOLD,hair:'#3a2114'},
 esk:{robe:'#3b3e4c',robe2:'#272935',vest:'#2b2d3a',pants:'#30323f',pants2:'#22242e',boot:'#5a3a26',belt:'#c0392f',hat:'bez',hc:'#30323f',hc2:'#22242e',mask:'#30323f',wp:'pala',angry:1,hair:'#1c140f',skin:'#e6ae80',skin2:'#bf7f4e'},
 zir:{robe:'#565c6e',robe2:'#3a3e4d',mail:1,sleeve:'#3b3e4c',sleeve2:'#272935',pants:'#30323f',pants2:'#22242e',boot:'#22242e',belt:'#c0392f',hat:'karamig',wp:'gurz',angry:1,shield:'#30323f',shield2:'#c0392f',skin:'#e6ae80',skin2:'#bf7f4e',bw:13},
 ota:{robe:'#3b3e4c',robe2:'#272935',pants:'#22242e',boot:'#22242e',belt:'#4fa86a',hem:'#4fa86a',hat:'kuku',beard:'long',hair:'#d5d8df',wp:'otaasa',skin:'#e6ae80',skin2:'#bf7f4e',bw:12.5},
 atb:{robe:'#3b3e4c',robe2:'#272935',vest:'#2b2d3a',belt:'#e08a2c',hat:'bez',hc:'#30323f',hc2:'#e08a2c',mask:'#30323f',wp:'pala',ws:1.05,angry:1,hair:'#1c140f',skin:'#e6ae80',skin2:'#bf7f4e',cape:'#272935',ride:1}
};
// kara atlı: dörtnala at + binici
function atli(c,p){const w=p.w,s=w!=null?Math.sin(w*TAU):0,q=w!=null?Math.cos(w*TAU):0,F='#4a4650',F2='#2f2c35';let lx=0,hr=0;if(p.a!=null){lx=p.a>.42&&p.a<.8?4:0;hr=p.a<.42?-.12*ease(p.a/.42):0}const up=w!=null?-Math.abs(q)*4:Math.sin((p.i||0)*TAU)*.6;
 const L=(x,k,f)=>{const fx=x+k*12,fy=-3-Math.max(0,k)*5;limb(c,x,-26,fx,fy-2,5.4,f,x+k*3-3,-14);pth(c,`M${fx-4} ${fy+3} L${fx-3} ${fy-3} L${fx+4} ${fy-3} L${fx+6} ${fy+3}Z`,'#8b8794',LW*.8)};
 c.save();c.translate(lx,up);L(-19,-s,F2);L(17,-q,F2);
 pth(c,`M-26 -38 Q-42 ${-40-s*3} -44 ${-20-s*4} Q-38 ${-16-s*3} -34 -24 Q-30 -30 -25 -29Z`,'#1f1d24',LW);
 const D='M-28 -36 Q-26 -45 -12 -43 Q4 -41 18 -45 Q29 -42 27 -30 Q24 -20 10 -19 Q-4 -17 -16 -20 Q-28 -22 -28 -36Z';pth(c,D,F,LW*1.1);clip(c,D,()=>{c.fillStyle=F2;c.fillRect(-34,-27,70,14);ell(c,-14,-39,9,3.4,'#67626f')});pth(c,D,'',LW*1.1);
 L(-15,s,F);L(21,q,F);
 at(c,22,-40,hr,c=>{const N='M-9 6 Q-6 -10 4 -22 L7 -30 L11 -23 Q22 -20 27 -9 Q28 -4 23 -3 Q16 -3 11 -9 Q10 2 5 11Z';pth(c,N,F,LW*1.1);clip(c,N,()=>pth(c,'M-9 10 Q4 4 10 -10 L6 14Z',F2));pth(c,'M-9 4 Q-10 -12 2 -25 L6 -23 Q-1 -12 -3 4Z','#1f1d24',LW*.9);ell(c,13,-14,1.7,2,'#fff',.8);ell(c,13.4,-14,1,1.4,INK);ell(c,24,-7,1,1.2,INK);ln(c,[19,-18,17,-4],'#c0392f',2.2);ln(c,[17,-6,-2,-2],'#c0392f',1.8)});
 pth(c,'M-15 -45 Q-2 -40 10 -45 L12 -27 Q-2 -22 -17 -27Z','#8f1f1a',LW);pth(c,'M-15.500 -31 Q-2 -26 11 -31','',2,'#e08a2c');
 at(c,-3,-27,0,c=>human(c,LOOK.atb,{a:p.a,i:p.a==null?(p.i||0):null}),.86);
 limb(c,-1,-42,6,-30,6.4,'#30323f');at(c,8,-27,.1,c=>pth(c,'M-5 3.4 Q-6 -4 -1 -4 Q3 -3 8 -.4 Q10 -2 10 1 Q9 3.6 6 3.4Z','#5a3a26',LW));c.restore()}
// kara pehlivan: iri yarı, çift elli balta
function pehlivan(c,p){const w=p.w,s=w!=null?Math.sin(w*TAU):0,bob=w!=null?-Math.abs(Math.cos(w*TAU))*3:Math.sin((p.i||0)*TAU),S='#dba173',S2='#b47846',S3='#efc096',K='#3b3e4c',K2='#272935';
 for(const[x,k,f]of[[-11,-1,K2],[11,1,K]]){const dx=s*9*k,up=Math.max(0,s*k)*4;limb(c,x,-30,x+dx,-10-up,15,f);at(c,x+dx,-5-up,0,c=>pth(c,'M-10 6 Q-11 -8 -1 -8 Q8 -6 15 -1 Q17 4 13 6Z','#5a3a26',LW*1.1))}
 let an=.15,lx=0;if(p.a!=null){const a=p.a;an=a<.45?lerp(.15,-1.9,ease(a/.45)):a<.62?lerp(-1.9,1.6,ease((a-.45)/.17)):lerp(1.6,.15,(a-.62)/.38);lx=a>.45&&a<.8?5:0}
 c.save();c.translate(lx,bob);limb(c,-22,-74,-31-s*3,-46,12.5,S2,-36,-62);ell(c,-31-s*3,-44,7.4,7.4,S2,LW);box(c,-38-s*3,-56,13,7,2.4,K2,LW*.9);
 const D='M-22 -82 Q0 -92 23 -82 Q33 -62 26 -34 Q14 -24 0 -24 Q-16 -24 -26 -34 Q-33 -62 -22 -82Z';pth(c,D,S,LW*1.2);clip(c,D,()=>{c.fillStyle=S2;c.fillRect(-36,-94,20,74);ell(c,7,-52,15,16,S3);ln(c,[-4,-68,6,-66],S2,2.4);ln(c,[11,-66,20,-69],S2,2.4);pth(c,'M-34 -96 L-3 -94 Q-9 -60 -5 -20 L-36 -20Z',K);pth(c,'M-34 -96 L-17 -96 L-20 -20 L-36 -20Z',K2);pth(c,'M36 -96 L15 -94 Q22 -60 19 -20 L38 -20Z',K);ln(c,[-3.500,-92,-8,-62,-5,-24],'#565b70',2);ln(c,[15.500,-92,21,-62,19,-24],'#565b70',2)});pth(c,D,'',LW*1.2);
 pth(c,'M-28 -38 Q0 -28 28 -38 L28 -27 Q0 -16 -28 -27Z','#c0392f',LW);pth(c,'M-27 -33 Q0 -23 27 -33','',1.6,'#8f1f1a');pth(c,'M9 -26 L6 -10 L12 -13 L16 -8 L17 -27Z','#c0392f',LW*.9);
 at(c,4,-95,0,c=>{ell(c,-15,2,4,5,S2,LW);const H='M-15 2 Q-17 -17 0 -18 Q17 -17 17 1 Q18 16 2 17 Q-14 16 -15 2Z';pth(c,H,S,LW*1.2);clip(c,H,()=>{c.fillStyle=S2;c.fillRect(-20,-20,11,40)});pth(c,'M-16 -4 Q-18 -20 0 -21.500 Q18 -20 17.500 -5 Q0 -12 -16 -4Z',K,LW*1.1);pth(c,'M-15 -6 Q-26 -8 -29 4 L-20 2 L-24 12 Q-14 6 -13 -1Z',K2,LW);pth(c,'M-10 -12 Q1 -17 13 -11','',2,'#565b70');
  ell(c,4,0,2.4,3.2,INK);ell(c,12.500,0,2.2,3.1,INK);ell(c,4.700,-1,.8,1,'#fff');ell(c,13,-1,.8,1,'#fff');ln(c,[-2,-6,7,-3.500],INK,3);ln(c,[10,-3.500,16.500,-6],INK,3);ell(c,10,4.600,3.400,2.800,S3,LW*.8);pth(c,'M9 8 Q2 6 -3 12 Q-7 15 -9 11 Q-9 19 1 17.500 Q7 16 10 12 Q13 16 18 15 Q23 14 22 9 Q19 12 16 9.500 Q13 6 9 8Z','#1c140f',LW*.8)});
 const hx=28+Math.sin(an)*12,hy=-52+(an<0?an*9:an*5);at(c,hx,hy,an*.92+.2,c=>WP.balta(c),1.12);limb(c,22,-73,hx,hy,12.5,S,35,-68);box(c,hx-9,hy-13,13,7,2.4,K2,LW*.9);ell(c,hx,hy,7.4,7.4,S,LW*1.1);c.restore()}
function tepegoz(c,p){
 const w=p.w,s=w!=null?Math.sin(w*TAU):0,bob=w!=null?-Math.abs(Math.cos(w*TAU))*4:Math.sin((p.i||0)*TAU)*1.4,S='#d98e63',S2='#b0653f',S3='#efb288';
 for(const[x,k,f]of[[-15,-1,S2],[15,1,S]]){const dx=s*10*k,up=Math.max(0,s*k)*5;limb(c,x,-36,x+dx,-12-up,19,f);at(c,x+dx,-6-up,0,c=>{pth(c,'M-13 8 Q-15 -12 0 -12 Q16 -9 20 2 Q20 8 15 8Z',f,LW*1.3);for(const i of[8,13,18])ell(c,i-1,4,2.6,2.4,'#f6e3c4',1.2)})}
 let an=-.1,lx=0,ly=0;if(p.a!=null){const a=p.a;an=a<.5?lerp(-.1,-2.2,ease(a/.5)):a<.65?lerp(-2.2,1.75,ease((a-.5)/.15)):lerp(1.75,-.1,(a-.65)/.35);lx=a>.5&&a<.85?7:0;ly=a<.5?-4*ease(a/.5):0}
 c.save();c.translate(lx,bob+ly);
 limb(c,-34,-98,-46-s*4,-56,18,S2,-54,-80);box(c,-57-s*4,-73,21,11,3.4,'#272935',LW*1.1);ell(c,-46-s*4,-52,11,11,S2,LW*1.2);
 const D='M-32 -108 Q0 -124 32 -108 Q46 -84 38 -44 Q24 -26 0 -26 Q-26 -26 -38 -44 Q-46 -84 -32 -108Z';
 pth(c,D,S,LW*1.4);clip(c,D,()=>{c.fillStyle=S2;c.fillRect(-50,-126,24,110);ell(c,8,-62,24,27,S3);ln(c,[-16,-90,4,-86],S2,3);ln(c,[14,-86,30,-90],S2,3);ell(c,8,-46,2.6,3,S2);pth(c,'M-50 -128 L-8 -126 Q-19 -86 -13 -30 L-52 -30Z','#3b3e4c');pth(c,'M-50 -128 L-28 -128 L-31 -30 L-52 -30Z','#272935');pth(c,'M52 -128 L24 -126 Q35 -86 31 -30 L54 -30Z','#3b3e4c');ln(c,[-8.5,-124,-17,-88,-13,-34],'#565b70',2.6);ln(c,[24.5,-124,33,-88,31,-34],'#565b70',2.6)});pth(c,D,'',LW*1.4);
 const L='M-39 -48 Q0 -34 39 -48 L41 -34 L33 -20 L27 -30 L19 -12 L11 -26 L2 -8 L-6 -25 L-15 -11 L-22 -27 L-31 -16 L-41 -34Z';pth(c,L,'#3b3e4c',LW*1.2);clip(c,L,()=>{for(const q of[[-28,-34],[-8,-30],[14,-32],[30,-36],[2,-20]])ln(c,[q[0]-3,q[1]-5,q[0]-1,q[1]+7],'#565b70',2.2)});
 pth(c,'M-40 -52 Q0 -38 40 -52 L40 -43 Q0 -29 -40 -43Z','#c0392f',LW);ell(c,6,-41,7.5,7.5,GOLD,LW);ell(c,6,-41,3.600,3.600,GOLD2,1.4);
 at(c,6,-124,0,c=>{pth(c,'M-22 -4 Q-32 -8 -31 4 Q-28 12 -20 8Z',S2,LW*1.2);
  const H='M-23 6 Q-28 -24 0 -28 Q28 -26 27 4 Q30 24 4 27 Q-20 26 -23 6Z';pth(c,H,S,LW*1.4);clip(c,H,()=>{c.fillStyle=S2;c.fillRect(-32,-32,16,64);ell(c,10,18,14,8,S3)});pth(c,H,'',LW*1.4);
  pth(c,'M-6 -27 Q-10 -42 -1 -46 Q-2 -38 3 -34 Q6 -44 14 -43 Q9 -36 12 -26Z','#3a2114',LW);
  ell(c,8,-7,12.5,11.5,'#fff7e0',LW*1.2);ell(c,11,-6,6.6,7.2,'#e0a11a',LW*.8);ell(c,12,-5.6,3,4.2,INK);ell(c,9.6,-9,2,2.2,'#fff');
  pth(c,'M-8 -16 Q8 -26 25 -13 L24 -8 Q9 -19 -6 -10Z','#3a2114',LW*.8);ell(c,15,6,5,4,S3,LW*.9);
  pth(c,'M-7 12 Q8 20 25 11 Q23 23 10 23.5 Q-4 23 -7 12Z','#5c1420',LW);pth(c,'M-4 14 Q8 20 22 13 L20.500 16.500 Q9 22 -2 17.500Z','#fffbe9',LW*.6);for(const x of[2,7.500,13])ln(c,[x,16.600,x+.3,19.600],'#c9b99a',1.2)});
 const hx=46+Math.sin(an)*14,hy=-66-Math.max(0,-an)*22+(an>0?an*8:0);at(c,hx,hy,an+.25,c=>WP.kutuk(c),1.25);limb(c,34,-98,hx,hy,18,S,52,-88);box(c,hx-12,hy-21,21,11,3.4,'#272935',LW*1.1);ell(c,hx,hy,11,11,S,LW*1.2);c.restore()}
// okçu: kol ve yay hedefe döner
function archer(c,o,p){const L=LOOK.oku,r=p.r||0,pull=p.a!=null?(p.a<.5?p.a*2:0):.15;
 pth(c,'M-8 -38 Q0 -42 8 -38 L12 -10 Q0 -5 -12 -10Z',L.robe,LW);clip(c,'M-8 -38 Q0 -42 8 -38 L12 -10 Q0 -5 -12 -10Z',()=>{c.fillStyle=L.robe2;c.fillRect(-14,-44,9,40);ln(c,[2,-40,3,-6],o||'#f4ead2',2)});pth(c,'M-11 -24 Q0 -20 11 -24 L11.6 -19 Q0 -15 -11.6 -19Z',L.belt,LW*.8);
 at(c,-9,-33,.3,c=>{box(c,-3,-9,6,18,2,'#7a4a2a',LW*.8);for(const i of[-2,0,2])ln(c,[i,-9,i,-14],'#f4ead2',1.6)});
 at(c,1,-47,r*.35,c=>{face(c,L);HAT.keman(c)});
 at(c,4,-31,r,c=>{pth(c,'M14 -19 Q28 -9 28 0 Q28 9 14 19 Q22 9 21.6 0 Q22 -9 14 -19Z','#a5652f',LW*.8);ln(c,[14,-19,14-pull*13,0,14,19],'#fffaf0',1.3);if(p.a==null||p.a<.5)ln(c,[14-pull*13,0,31-pull*8,0],'#5b3a22',2),pth(c,`M${30-pull*8} -3 L${37-pull*8} 0 L${30-pull*8} 3Z`,'#dfe6ea',1.2);limb(c,-6,2,14-pull*13,0,5,L.robe2);limb(c,0,-1,22,0,5.4,L.robe);ell(c,22,0,3.2,3.2,SK,LW*.8);ell(c,14-pull*13,0,3,3,SK,LW*.8)})}
// ---- kuleler ----
const ST='#e3d2ac',ST2='#bfa77a',ST3='#8d7750',WD='#a86f3d',WD2='#7d4d27',TL='#d9573a',TL2='#a93a26',PB='#8fa3ad',PB2='#6a7f8a',TQ='#1fa3a3',TQ2='#157578';
function bricks(c,l){for(const b of l)box(c,b[0],b[1],b[2]||9,b[3]||5,1.6,b[4]||ST2)}
function alem(c,x,y,s){at(c,x,y,0,c=>{ln(c,[0,0,0,-9],GOLD2,2.4);ell(c,0,-4,2.4,2.4,GOLD,1.2);c.beginPath();c.arc(0,-12.5,4.2,-.9,Math.PI+.9);c.arc(0,-14.2,3.2,Math.PI+.7,-.7,true);c.closePath();c.fillStyle=GOLD;c.fill();c.lineWidth=1.2;c.strokeStyle=INK;c.stroke()},s||1)}
function moon(c,x,y,r,f){c.fillStyle=f||'#fff';c.beginPath();c.arc(x,y,r,.75,TAU-.75);c.arc(x+r*.34,y,r*.76,TAU-1,1,true);c.closePath();c.fill()}
function flag(c,x,y,h,w,ht,t,col){ln(c,[x,y,x,y-h],INK,4.4);ln(c,[x,y,x,y-h],'#caa06a',2);const n=8,pts=[];for(let i=0;i<=n;i++)pts.push([x+1+w*i/n,Math.sin(t*5-i*.75)*2.4*i/n]);c.beginPath();pts.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],y-h+2+q[1]));for(let i=n;i>=0;i--)c.lineTo(pts[i][0],y-h+2+ht+pts[i][1]);c.closePath();c.fillStyle=col||'#d8262c';c.fill();c.lineWidth=LW*.9;c.strokeStyle=INK;c.lineJoin='round';c.stroke();moon(c,x+w*.45,y-h+2+ht/2+pts[4][1],ht*.27);ell(c,x,y-h-1,2.4,2.4,GOLD,1.2)}
function tuft(c,x,y,h){ln(c,[x,y,x,y-h],INK,4.2);ln(c,[x,y,x,y-h],'#caa06a',1.9);pth(c,`M${x-3} ${y-h} Q${x-7} ${y-h+14} ${x-3} ${y-h+22} Q${x} ${y-h+18} ${x+2} ${y-h+23} Q${x+7} ${y-h+12} ${x+3} ${y-h}Z`,'#a8322a',LW*.8);ell(c,x,y-h-2,3.4,3.4,GOLD,1.3)}
const TW={
 archB(c,l){const h=[56,64,72][l-1];ell(c,0,0,38,18,ST3,LW*1.2);
  const D=`M-28 2 L-23 ${-h} L23 ${-h} L28 2 Q0 15 -28 2Z`;pth(c,D,ST,LW*1.2);clip(c,D,()=>{pth(c,`M8 ${-h-4} L40 ${-h-4} L40 20 L12 20Z`,ST2);bricks(c,[[-20,-18],[-6,-30,10],[-17,-42,8],[2,-14,8],[11,-26,9,5,ST3],[14,-44,8,5,ST3],[-4,-50,9],[13,-8,9,5,ST3]]);if(l>1)bricks(c,[[-16,-56,10],[10,-58,9,5,ST3]])});pth(c,D,'',LW*1.2);
  pth(c,'M-8 7 L-8 -8 Q0 -19 8 -8 L8 7 Q0 9 -8 7Z',WD2,LW);ln(c,[0,-12,0,8],INK,1.4);
  pth(c,`M-3 ${-h+26} L-3 ${-h+16} Q0 ${-h+10} 3 ${-h+16} L3 ${-h+26}Z`,INK);
  if(l>2){pth(c,`M-17 ${-h+4} L-7 ${-h+4} L-7 ${-h+28} L-12 ${-h+23} L-17 ${-h+28}Z`,'#d8262c',LW*.8);moon(c,-12.4,-h+13,3.4);pth(c,`M9 ${-h+4} L19 ${-h+4} L19 ${-h+28} L14 ${-h+23} L9 ${-h+28}Z`,TQ,LW*.8)}
  pth(c,`M-28 ${-h-14} Q0 ${-h-24} 28 ${-h-14} L28 ${-h-8} L-28 ${-h-8}Z`,WD2,LW);
  if(l>2){ln(c,[-20,-h-12,-20,-h-58],INK,6);ln(c,[-20,-h-12,-20,-h-58],WD,3);ln(c,[20,-h-12,20,-h-58],INK,6);ln(c,[20,-h-12,20,-h-58],WD,3)}},
 archF(c,l){const h=[56,64,72][l-1];const D=`M-31 ${-h-10} Q0 ${-h+4} 31 ${-h-10} L28 ${-h+5} Q0 ${-h+16} -28 ${-h+5}Z`;pth(c,D,WD,LW*1.2);clip(c,D,()=>{for(let x=-26;x<30;x+=9)ln(c,[x,-h-14,x*.93,-h+18],WD2,1.6);c.fillStyle='rgba(60,25,10,.25)';c.fillRect(12,-h-16,24,40)});
  for(let i=0;i<5;i++){const x=-28+i*14,y=-h-10+Math.sin((i/4)*Math.PI)*7;pth(c,`M${x-5} ${y+4} L${x-5} ${y-5} Q${x} ${y-11} ${x+5} ${y-5} L${x+5} ${y+4}Z`,l>1?ST:WD,LW)}
  if(l===2){ell(c,-14,-h+6,6,6,'#d8262c',LW*.8);ell(c,-14,-h+6,2,2,GOLD);ell(c,14,-h+6,6,6,TQ,LW*.8);ell(c,14,-h+6,2,2,GOLD)}
  if(l>2){const y=-h-56;pth(c,`M-31 ${y+2} Q-14 ${y-22} 0 ${y-32} Q14 ${y-22} 31 ${y+2} Q0 ${y+12} -31 ${y+2}Z`,PB,LW*1.2);clip(c,`M-31 ${y+2} Q-14 ${y-22} 0 ${y-32} Q14 ${y-22} 31 ${y+2} Q0 ${y+12} -31 ${y+2}Z`,()=>{pth(c,`M4 ${y-40} L40 ${y-40} L40 ${y+14} L12 ${y+14}Z`,PB2);ln(c,[-14,y+8,-3,y-28],PB2,1.5)});alem(c,0,y-30,1.2)}},
 barr(c,l){ell(c,0,0,44,20,ST3,LW*1.2);
  if(l>2){pth(c,'M-44 0 L-42 -66 L-24 -66 L-22 4Z',ST,LW*1.1);clip(c,'M-44 0 L-42 -66 L-24 -66 L-22 4Z',()=>{bricks(c,[[-39,-24,8],[-32,-40,7],[-38,-54,8]])});pth(c,'M-47 -64 L-33 -96 L-19 -64 Q-33 -57 -47 -64Z',PB,LW*1.1);pth(c,'M-33 -94 L-21 -64 L-30 -61Z',PB2);alem(c,-33,-94)}
  const G='M-35 4 L-35 -30 L35 -30 L35 4 Q0 17 -35 4Z';pth(c,G,ST,LW*1.2);clip(c,G,()=>{c.fillStyle=ST2;c.fillRect(14,-34,30,50);bricks(c,[[-31,-10],[-29,-22,8],[-19,-6,8],[17,-20,9,5,ST3],[25,-8,8,5,ST3],[-20,-25,8]])});pth(c,G,'',LW*1.2);
  pth(c,'M-11 9 L-11 -11 Q0 -25 11 -11 L11 9 Q0 12 -11 9Z',l>1?'#1c4a94':WD2,LW);ln(c,[0,-17,0,11],INK,1.4);ell(c,-3,-2,1.3,1.3,GOLD);ell(c,3,-2,1.3,1.3,GOLD);pth(c,'M-14 -9 Q0 -28 14 -9','',3,'#fffaf0');
  const U='M-39 -28 L-39 -54 L39 -54 L39 -28 Q0 -21 -39 -28Z';pth(c,U,l>2?'#f7efdd':'#f0dcb0',LW*1.2);clip(c,U,()=>{c.fillStyle='rgba(120,70,30,.22)';c.fillRect(16,-60,30,40)});for(const x of[-38,-13,13,38])ln(c,[x,-54,x,-26],WD2,3);ln(c,[-39,-41,39,-41],WD2,2);
  for(const x of[-31,-6,19]){box(c,x,-51,12,15,2,'#3b2415',LW*.8);ln(c,[x+6,-51,x+6,-36],WD,1.6);ln(c,[x,-44,x+12,-44],WD,1.6)}
  const R='M-48 -51 L-30 -76 L30 -76 L48 -51 Q0 -42 -48 -51Z';pth(c,R,TL,LW*1.2);clip(c,R,()=>{pth(c,'M16 -80 L52 -80 L52 -40 L22 -40Z',TL2);for(let y=-70;y<-46;y+=7)for(let x=-48+(y%2?4:0);x<48;x+=9)pth(c,`M${x} ${y} q4.5 5 9 0`,'',1.3,TL2)});pth(c,R,'',LW*1.2);box(c,-31,-79,62,5,2.4,TL2,LW);
  if(l>1){box(c,17,-92,9,18,1.5,ST,LW);box(c,15,-94,13,4,1.5,ST2,LW*.8)}if(l>1)for(const x of[-22,22])pth(c,`M${x-5} -29 L${x+5} -29 L${x+5} -12 L${x} -16 L${x-5} -12Z`,l>2?TQ:'#d8262c',LW*.8)},
 can(c,l){ell(c,0,1,42,20,ST3,LW*1.2);const h=[26,31,36][l-1],D=`M-37 2 L-34 ${-h} L34 ${-h} L37 2 Q0 20 -37 2Z`;pth(c,D,ST,LW*1.2);clip(c,D,()=>{pth(c,'M10 -50 L50 -50 L50 24 L14 24Z',ST2);bricks(c,[[-31,-14],[-18,-22,10],[-24,-3,9],[-6,-8,10],[-7,-24,9],[14,-18,10,5,ST3],[22,-6,9,5,ST3]]);if(l>1){c.fillStyle=l>2?'#1c4a94':'#7f8b94';c.fillRect(-40,-h+3,80,5);for(let x=-32;x<36;x+=9)ell(c,x,-h+5.5,1.4,1.4,l>2?GOLD:'#dfe6ea')}});pth(c,D,'',LW*1.2);
  ell(c,0,-h,34,15,'#cdb98c',LW*1.2);ell(c,0,-h,26,10.5,'#b79f73');
  for(let i=0;i<4;i++){const a=Math.PI+.35+i*.81,x=Math.cos(a)*32,y=-h+Math.sin(a)*13;pth(c,`M${x-6} ${y+5} L${x-6} ${y-6} Q${x} ${y-12} ${x+6} ${y-6} L${x+6} ${y+5}Z`,ST,LW)}
  at(c,-24,8,0,c=>{ell(c,-6,3,5,5,'#3c4149',LW*.9);ell(c,5,4,5,5,'#3c4149',LW*.9);ell(c,0,-4,5,5,'#4b515b',LW*.9);ell(c,-1.4,-5.6,1.4,1.4,'#8d95a1')});
  if(l>2){pth(c,'M10 -14 L22 -16 L22 6 L16 1 L10 7Z','#d8262c',LW*.8);moon(c,15.6,-6,3.6)}},
 gun(c,l,p){const rc=p.a!=null&&p.a<.5?-(1-p.a*2)*9:0,s=[.88,1,1.14][l-1];at(c,0,0,0,c=>{pth(c,'M-22 2 L-16 -9 L14 -9 L18 2Z',WD,LW);at(c,rc,-10,p.r||-.3,c=>{const D='M-22 -8 Q-28 0 -22 8 L6 8 L6 9 L28 11 L28 -11 L6 -9 L6 -8Z';pth(c,D,l>2?'#d9a441':'#b98a3e',LW*1.2);clip(c,D,()=>{c.fillStyle=l>2?'#a8741f':'#8a6224';c.fillRect(-30,2,64,12);c.fillStyle='rgba(255,245,200,.55)';c.fillRect(-30,-6,64,3)});box(c,-10,-9.5,5,19,2,GOLD,LW*.8);box(c,5,-10.5,5,21,2,GOLD,LW*.8);box(c,25,-13,6.5,26,3,l>2?GOLD:'#c99a48',LW);ell(c,31,0,2.6,8,INK);ell(c,-26,0,4,4,GOLD2,LW*.9);if(l>2){pth(c,'M12 -9 Q16 -18 22 -11','',2.6,GOLD)}});for(const x of[-13,11]){ell(c,x,1,8.5,8.5,WD2,LW);ell(c,x,1,5,5,WD);ell(c,x,1,2,2,INK);for(let i=0;i<4;i++)at(c,x,1,i*.785,c=>ln(c,[-7,0,7,0],WD2,1.5))}},s)},
 mehB(c,l){ell(c,0,1,42,20,ST3,LW*1.2);const D='M-38 2 L-36 -14 L36 -14 L38 2 Q0 20 -38 2Z';pth(c,D,ST,LW*1.2);clip(c,D,()=>{c.fillStyle=ST2;c.fillRect(12,-20,40,50);for(let x=-34;x<36;x+=14)pth(c,`M${x} 9 L${x} -3 Q${x+5} -10 ${x+10} -3 L${x+10} 9Z`,TQ,1.4)});pth(c,D,'',LW*1.2);ell(c,0,-14,36,14,'#c0392f',LW*1.1);ell(c,0,-14,29,10,'',2,0,GOLD);
  if(l>2){tuft(c,-37,-8,70);tuft(c,37,-8,70)}for(const x of[-20,20]){ln(c,[x,-22,x,-74],INK,7);ln(c,[x,-22,x,-74],'#d5c39a',3.6)}},
 mehF(c,l){for(const x of[-33,33]){ln(c,[x,-12,x,-74],INK,8.4);ln(c,[x,-12,x,-74],'#fffaf0',4.6);box(c,x-5,-16,10,5,1.5,GOLD,LW*.8)}
  pth(c,'M-40 -72 L-28 -72 Q-14 -60 0 -72 Q14 -60 28 -72 L40 -72 L40 -80 L-40 -80Z',l>1?TQ:'#f0dcb0',LW);
  const R='M-45 -78 Q0 -68 45 -78 L38 -88 L-38 -88Z';pth(c,R,l>2?GOLD:WD,LW*1.1);
  const D='M-37 -86 Q-37 -122 0 -127 Q37 -122 37 -86 Q0 -78 -37 -86Z';pth(c,D,l>2?TQ:l>1?'#1c4a94':PB,LW*1.2);clip(c,D,()=>{pth(c,'M8 -130 L42 -130 L42 -76 L20 -76 Q24 -104 8 -127Z',l>2?TQ2:l>1?'#143569':PB2);for(const k of[-22,-8,8,22])pth(c,`M${k*1.5} -80 Q${k*1.4} -112 0 -127`,'',1.5,'rgba(255,255,255,.35)');ell(c,-15,-108,4,9,'rgba(255,255,255,.35)',0,.5)});alem(c,0,-125,1.35)}
};
function davul(c,x,y,r,p){const k=p!=null&&p<.3?1+.12*(1-p/.3):1;ell(c,x+3,y,r*k,r*1.05*k,'#8f161d',LW);ell(c,x,y,r*k,r*1.05*k,'#fff4dc',LW);ell(c,x,y,r*.55*k,r*.6*k,'',1.4,0,'#d8b98a')}
function kos(c,x,y){pth(c,`M${x-9} ${y-8} Q${x-9} ${y+5} ${x} ${y+6} Q${x+9} ${y+5} ${x+9} ${y-8}Z`,'#c98a1b',LW);ell(c,x,y-8,9,3.8,'#fff4dc',LW)}
// tam kule (menü simgeleri ve ön izleme için)
function towerFull(c,k,l){if(k==='arch'){TW.archB(c,l);at(c,l>1?-9:0,-[56,64,72][l-1]-2,0,c=>archer(c,0,{r:0}),.8);if(l>1)at(c,10,-[56,64,72][l-1]-1,0,c=>archer(c,0,{r:0}),.8);TW.archF(c,l)}
 else if(k==='barr')TW.barr(c,l);else if(k==='can'){TW.can(c,l);at(c,0,-[26,31,36][l-1]-2,0,c=>TW.gun(c,l,{r:-.3}))}
 else{TW.mehB(c,l);at(c,-3,-16,0,c=>human(c,LOOK.meh,{i:0}),.82);davul(c,10,-32,9);if(l>1){kos(c,-20,-12);kos(c,22,-10)}TW.mehF(c,l)}}
