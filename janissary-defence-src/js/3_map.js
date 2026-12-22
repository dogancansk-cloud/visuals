// ---- harita: Derbent Geçidi ----
const WAY=[[-460,212],[-300,206],[-120,200],[110,186],[250,200],[328,290],[338,400],[402,486],[520,508],[626,470],[664,366],[642,250],[684,146],[790,98],[900,128],[954,232],[946,356],[976,476],[1066,532],[1152,492],[1180,410],[1180,316]];
const SLOTS=[[214,300],[418,318],[222,432],[582,388],[768,218],[800,352],[628,588],[860,520],[1064,414],[1030,272]];
const GATE=[1180,312],CS=.87;
const PT=[];let PLEN=0;
(function(){const cr=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t),raw=[];
 for(let i=0;i<WAY.length-1;i++){const a=WAY[Math.max(0,i-1)],b=WAY[i],c=WAY[i+1],d=WAY[Math.min(WAY.length-1,i+2)];for(let j=0;j<40;j++)raw.push([cr(a[0],b[0],c[0],d[0],j/40),cr(a[1],b[1],c[1],d[1],j/40)])}raw.push(WAY[WAY.length-1]);
 let acc=0,next=0;for(let i=0;i<raw.length-1;i++){const[a,b]=raw[i],[c,d]=raw[i+1],l=hyp(c-a,d-b);while(next<=acc+l){const t=(next-acc)/l;PT.push({x:lerp(a,c,t),y:lerp(b,d,t)});next+=4}acc+=l}
 PLEN=(PT.length-1)*4;for(let i=0;i<PT.length;i++){const a=PT[Math.max(0,i-2)],b=PT[Math.min(PT.length-1,i+2)],l=hyp(b.x-a.x,b.y-a.y)||1;PT[i].nx=-(b.y-a.y)/l;PT[i].ny=(b.x-a.x)/l;PT[i].tx=(b.x-a.x)/l}})();
const pathAt=(d,off,o)=>{const f=clamp(d/4,0,PT.length-1.001),i=f|0,t=f-i,a=PT[i],b=PT[i+1];o=o||{};o.x=lerp(a.x,b.x,t)+a.nx*(off||0);o.y=lerp(a.y,b.y,t)+a.ny*(off||0);o.tx=a.tx;return o};
const nearPath=(x,y)=>{let b=1e9,k=0;for(let i=0;i<PT.length;i+=2){const d=(PT[i].x-x)**2+(PT[i].y-y)**2;if(d<b){b=d;k=i}}return{d:Math.sqrt(b),s:k*4,x:PT[k].x,y:PT[k].y}};
const riverX=y=>501+13*Math.sin(y/105+.4)+(y<60?(60-y)*.28:0)+(y>620?(y-620)*-.35:0),RW=31,BRY=nearPath(501,508).y;
const D0=nearPath(-60,200).s,S0=nearPath(-220,204).s;
// dekor: tek tek yerleştirilmiş + çevre ormanı
const DEC=[];
(function(){const A=(k,x,y,s,v)=>DEC.push({k,x,y,s:s||1,v:v||0});
 [['house',92,392,1,0],['house',36,470,.92,1],['mill',120,560,1],['cesme',330,592,1],['hay',178,545,1],['plane',30,330,1.1],['cyp',150,372,1],['cyp',166,382,.8],
  ['house',780,610,.95,2],['cart',710,636,1],['cyp',735,585,1],['cyp',838,600,.85],['plane',930,618,1],['rock',668,520,.8],
  ['plane',560,250,1],['bush',586,290,1],['rock',590,190,1],['cyp',430,210,.95],['cyp',412,222,.75],['bush',392,250,.9],['plane',392,110,1.05],['rock',340,140,.7],
  ['cyp',716,300,.8],['tulip',742,290,1],['tulip',838,262,1],['bush',858,300,.9],['rock',870,400,.8],['tulip',740,420,1],['plane',735,470,.8],['bush',880,215,.8],
  ['tulip',1010,440,1],['rock',1120,440,.7],['cyp',1026,160,1],['cyp',1044,174,.8],['bush',1000,330,.8],['plane',1030,600,1],['house',1130,632,.95,0],['cyp',1210,600,1],['cyp',1228,612,.8],
  ['tulip',250,360,1],['tulip',270,300,.9],['bush',170,250,.9],['bush',300,470,.9],['tulip',600,540,1],['rock',450,560,.9],['bush',420,585,1],['tulip',560,610,1],['rock',240,120,1],['bush',60,130,1],['plane',150,110,.95],
  ['sheep',80,250,1,0],['sheep',118,268,.9,1],['sheep',52,276,.85,0],['bush',1280,430,1],['plane',1300,520,1.1],['rock',1270,360,.9]].forEach(a=>A(...a));
 const r=rng(77),far=(x,y)=>nearPath(x,y).d>74&&Math.abs(x-riverX(y))>52&&SLOTS.every(s=>hyp(s[0]-x,s[1]-y)>70);
 for(let i=0;i<900;i++){const x=-420+r()*2120,y=-300+r()*1260,edge=y<52||y>690||x<-60||x>1345;if(!edge||!far(x,y)||(x>1040&&x<1370&&y<330&&y>110))continue;if(DEC.some(d=>hyp(d.x-x,(d.y-y)*1.5)<34))continue;A(r()<.45?'pine':r()<.6?'plane':'cyp',x,y,.8+r()*.4,0)}
 DEC.sort((a,b)=>a.y-b.y)})();
const DR={ // çizim, [ox,oy,w,h]
 cyp:[[22,96,44,104],c=>{ell(c,3,1,17,6,'rgba(30,50,20,.28)');box(c,-3.4,-13,6.8,14,2,'#7d4d27',LW);const D='M0 -90 Q15 -58 14 -28 Q12 -8 0 -8 Q-12 -8 -14 -28 Q-15 -58 0 -90Z';pth(c,D,'#2f7a4a',LW*1.1);clip(c,D,()=>{pth(c,'M4 -92 Q26 -40 14 -4 L4 -6 Q10 -40 0 -90Z','#1f5a37');for(const q of[[-6,-30],[-4,-52],[-7,-18],[0,-68]])ln(c,[q[0],q[1],q[0]-1,q[1]-9],'#58a566',2)});pth(c,D,'',LW*1.1)}],
 pine:[[32,92,64,100],c=>{ell(c,4,1,24,7,'rgba(30,50,20,.28)');box(c,-4,-14,8,15,2,'#7d4d27',LW);for(const[y,w,h]of[[-8,28,30],[-28,23,28],[-48,17,30]]){const D=`M0 ${y-h-4} L${w} ${y} Q${w*.5} ${y+6} 0 ${y+3} Q${-w*.5} ${y+6} ${-w} ${y}Z`;pth(c,D,'#3c8a4b',LW*1.1);clip(c,D,()=>pth(c,`M3 ${y-h-6} L${w+4} ${y+6} L${w*.2} ${y+8}Z`,'#286a39'));pth(c,D,'',LW*1.1)}}],
 plane:[[42,92,84,100],c=>{ell(c,4,1,30,9,'rgba(30,50,20,.28)');pth(c,'M-7 2 Q-5 -14 -6 -30 L6 -30 Q5 -14 9 2 Q0 5 -7 2Z','#a97a4a',LW);ln(c,[2,-24,3,-4],'#7d4d27',2);const D='M-30 -30 Q-41 -44 -29 -55 Q-28 -73 -10 -74 Q2 -88 17 -77 Q34 -75 33 -58 Q43 -44 29 -33 Q20 -22 6 -27 Q-8 -20 -18 -26 Q-26 -24 -30 -30Z';pth(c,D,'#6fae3f',LW*1.1);clip(c,D,()=>{pth(c,'M40 -80 L44 -20 L-34 -18 Q-10 -26 8 -38 Q28 -50 22 -80Z','#4f8c30');ell(c,-12,-60,10,7,'#93cb58');ell(c,6,-70,7,4.6,'#93cb58');ell(c,-20,-46,5,3.6,'#93cb58')});pth(c,D,'',LW*1.1);pth(c,'M4 -50 q6 5 12 0 M-10 -40 q5 4 10 0','',1.8,'#3f7526')}],
 bush:[[26,30,52,36],c=>{ell(c,2,1,21,6,'rgba(30,50,20,.28)');const D='M-20 0 Q-25 -11 -14 -14 Q-10 -24 1 -20 Q12 -25 15 -13 Q25 -9 19 0 Q0 5 -20 0Z';pth(c,D,'#6fae3f',LW);clip(c,D,()=>{pth(c,'M22 -20 L24 6 L-20 6 Q8 0 12 -22Z','#4f8c30');ell(c,-8,-13,5,3,'#93cb58')});pth(c,D,'',LW);for(const q of[[-12,-5],[-2,-12],[8,-6]])ell(c,q[0],q[1],2.2,2.2,'#e5483c',1)}],
 rock:[[26,28,52,34],c=>{ell(c,2,1,22,6,'rgba(30,50,20,.28)');const D='M-20 1 L-17 -11 L-6 -20 L7 -18 L18 -7 L20 1 Q0 6 -20 1Z';pth(c,D,'#b9b7a8',LW);clip(c,D,()=>{pth(c,'M7 -20 L2 -8 L8 6 L24 6 L22 -14Z','#8c8a7c');pth(c,'M-17 -11 L-6 -20 L7 -18 L2 -8 L-10 -6Z','#d5d3c4')});pth(c,D,'',LW)}],
 tulip:[[20,20,40,26],c=>{for(const[x,y,f]of[[-10,0,'#e5483c'],[-1,2,'#f3c23c'],[8,0,'#e5483c'],[3,-5,'#f4ead2'],[-6,-6,'#d63a8a']]){ln(c,[x,y,x,y-7],'#3f7526',1.8);pth(c,`M${x-3} ${y-12} L${x-1.5} ${y-10} L${x} ${y-13} L${x+1.5} ${y-10} L${x+3} ${y-12} Q${x+4} ${y-5} ${x} ${y-5} Q${x-4} ${y-5} ${x-3} ${y-12}Z`,f,1.2)}}],
 hay:[[24,34,48,40],c=>{ell(c,2,1,21,6,'rgba(30,50,20,.28)');const D='M-19 0 Q-20 -22 0 -30 Q20 -22 19 0 Q0 6 -19 0Z';pth(c,D,'#e9c24d',LW);clip(c,D,()=>{pth(c,'M4 -32 Q24 -20 22 6 L6 6 Q12 -14 0 -30Z','#c4972f');for(const q of[-12,-5,2,9])ln(c,[q,-2,q*.6,-20],'#b08526',1.4)});pth(c,D,'',LW)}],
 sheep:[[20,28,40,32],(c,v)=>{if(v)c.scale(-1,1);ell(c,1,0,14,4,'rgba(30,50,20,.28)');for(const x of[-7,-2,5,9])ln(c,[x,-6,x,0],INK,3.2);const D='M-13 -7 Q-18 -13 -12 -17 Q-8 -23 -1 -20 Q6 -23 10 -17 Q16 -12 11 -6 Q0 -1 -13 -7Z';pth(c,D,'#fffaf0',LW);pth(c,'M-8 -11 q3 3 6 0 M1 -13 q3 3 6 0','',1.3,'#cfc4a8');pth(c,'M9 -17 Q17 -20 19 -13 Q19 -8 14 -8 Q9 -9 9 -17Z','#3b2a26',LW*.8);ell(c,15,-14,1,1.2,'#fff')}],
 cart:[[32,34,64,40],c=>{ell(c,0,2,27,6,'rgba(30,50,20,.28)');pth(c,'M-22 -20 L20 -20 L17 -8 L-19 -8Z',WD,LW);ln(c,[-20,-14,18,-14],WD2,1.6);ln(c,[18,-12,30,-4],INK,5);ln(c,[18,-12,30,-4],WD,2.4);for(const q of[[-12,-24,'#e5483c'],[-3,-25,'#8a5a9c'],[6,-24,'#e5483c'],[13,-23,'#6fae3f']])ell(c,q[0],q[1],5,5,q[2],LW*.8);ell(c,-6,-6,8.5,8.5,WD2,LW);ell(c,-6,-6,4.6,4.6,'#caa06a',1);ell(c,-6,-6,1.6,1.6,INK)}],
 cesme:[[36,66,72,74],c=>{ell(c,2,2,33,9,'rgba(30,50,20,.28)');box(c,-27,-44,54,46,2,'#f4ead2',LW*1.1);c.fillStyle='#d6c8a6';c.fillRect(12,-43,14,44);box(c,-31,-4,62,8,2,'#d6c8a6',LW);pth(c,'M-15 -4 L-15 -22 Q-15 -33 0 -40 Q15 -33 15 -22 L15 -4Z',TQ,LW);pth(c,'M-10 -6 L-10 -21 Q-9 -29 0 -34 Q9 -29 10 -21 L10 -6Z','#fffaf0',1.4);pth(c,'M0 -26 Q-6 -20 0 -14 Q6 -20 0 -26Z','#d8262c',1);box(c,-2.5,-14,5,3.4,1,GOLD,1.2);ln(c,[0,-10,0,-3],'#7fd3ea',2.4);pth(c,'M-37 -43 L-29 -56 L29 -56 L37 -43Z',PB,LW*1.1);pth(c,'M12 -56 L29 -56 L37 -43 L18 -43Z',PB2);pth(c,'M-37 -43 L-29 -56 L29 -56 L37 -43Z','',LW*1.1)}],
 house:[[56,98,112,108],(c,v)=>{const W=[['#fbf3e0','#dccfae','#2f6fae'],['#e8b24a','#bd8527','#7d4d27'],['#7fb0c9','#5688a3','#fffaf0']][v];ell(c,3,3,48,11,'rgba(30,50,20,.28)');
  box(c,-34,-34,68,37,2,ST,LW*1.1);c.fillStyle=ST2;c.fillRect(14,-33,19,35);bricks(c,[[-30,-9],[-18,-24,10],[20,-26,9,5,ST3],[22,-12,9,5,ST3]]);pth(c,'M-7 3 L-7 -17 Q0 -25 7 -17 L7 3Z',WD2,LW);box(c,-27,-22,11,11,1.5,'#3b2415',LW*.8);
  const U='M-41 -32 L-41 -62 L41 -62 L41 -32Z';pth(c,U,W[0],LW*1.1);c.fillStyle=W[1];c.fillRect(16,-61,24,28);for(const x of[-35,-33.2,35,33])ln(c,[x,-32,x*.86,-24],WD2,3);for(const x of[-34,-13,8,25]){box(c,x,-55,11,16,1.5,'#3b2415',LW*.8);ln(c,[x+5.5,-55,x+5.5,-39],W[2],1.6);ln(c,[x,-47,x+11,-47],W[2],1.6)}
  const R='M-51 -59 L-31 -84 L31 -84 L51 -59 Q0 -52 -51 -59Z';pth(c,R,TL,LW*1.1);clip(c,R,()=>{pth(c,'M16 -90 L56 -90 L56 -50 L22 -50Z',TL2);for(let y=-79;y<-54;y+=7)for(let x=-52+(y%2?4:0);x<52;x+=9)pth(c,`M${x} ${y} q4.5 5 9 0`,'',1.3,TL2)});pth(c,R,'',LW*1.1);box(c,-22,-96,9,16,1.5,ST,LW);box(c,-24,-97,13,4,1.5,ST2,LW*.8)}],
 mill:[[36,104,72,112],c=>{ell(c,3,3,31,9,'rgba(30,50,20,.28)');const D='M-24 2 L-19 -56 L19 -56 L24 2 Q0 11 -24 2Z';pth(c,D,'#fbf3e0',LW*1.1);clip(c,D,()=>{pth(c,'M7 -60 L30 -60 L30 12 L10 12Z','#d6c8a6')});pth(c,D,'',LW*1.1);pth(c,'M-7 6 L-7 -13 Q0 -21 7 -13 L7 6Z','#2f6fae',LW);box(c,-4,-36,8,9,1.5,'#3b2415',LW*.8);const R='M-25 -54 L0 -92 L25 -54 Q0 -46 -25 -54Z';pth(c,R,WD,LW*1.1);clip(c,R,()=>pth(c,'M0 -96 L30 -50 L8 -44Z',WD2));pth(c,R,'',LW*1.1)}]
};
function millBlades(c,x,y,t){at(c,x,y-62,t*.6,c=>{for(let i=0;i<6;i++)at(c,0,0,i*TAU/6,c=>{ln(c,[0,0,0,-40],INK,3.4);ln(c,[0,0,0,-40],WD,1.4);pth(c,'M1 -12 L15 -34 L1 -39Z','#fffaf0',LW*.9)});ell(c,0,0,4.4,4.4,WD2,LW)})}
// kale cephesi, taban orta (0,0) = kapı
function castleBack(c){ell(c,4,2,128,16,'rgba(30,50,20,.3)');
 const m=(x,y,w,f)=>pth(c,`M${x} ${y} L${x} ${y-9} Q${x+w/2} ${y-17} ${x+w} ${y-9} L${x+w} ${y}Z`,f||ST,LW);
 pth(c,'M-34 -100 Q-34 -138 0 -142 Q34 -138 34 -100Z',PB,LW*1.2);clip(c,'M-34 -100 Q-34 -138 0 -142 Q34 -138 34 -100Z',()=>{pth(c,'M8 -146 L40 -146 L40 -96 L22 -96 Q26 -124 8 -142Z',PB2);ell(c,-13,-124,4,9,'rgba(255,255,255,.4)',0,.5)});alem(c,0,-140,1.4);
 for(let x=-90;x<84;x+=19)m(x,-78,13);
 const W='M-96 2 L-96 -80 L96 -80 L96 2Z';pth(c,W,ST,LW*1.2);clip(c,W,()=>{const r=rng(5);for(let y=-72;y<0;y+=11)for(let x=-94+(y%2?8:0);x<96;x+=20)if(r()<.5)box(c,x+r()*4,y,11+r()*4,6,1.6,r()<.5?ST2:'#efe1c0');c.fillStyle='rgba(90,60,30,.18)';c.fillRect(-96,-80,192,8)});pth(c,W,'',LW*1.2);
 // kapı kulesi
 const K='M-38 4 L-38 -102 L38 -102 L38 4Z';for(const x of[-38,-18,3,24])m(x,-100,14);pth(c,K,'#efe1c0',LW*1.2);clip(c,K,()=>{c.fillStyle=ST2;c.fillRect(24,-110,16,120);bricks(c,[[-34,-20,8],[-34,-48,8],[-33,-84,10],[27,-30,9,6,ST3],[27,-62,9,6,ST3],[-20,-94,10]])});pth(c,K,'',LW*1.2);
 pth(c,'M-29 4 L-29 -40 Q-28 -58 0 -72 Q28 -58 29 -40 L29 4Z',TQ,LW*1.1);for(let i=0;i<9;i++){const t=i/8,x=lerp(-25.5,25.5,t),y=-42-Math.sin(t*Math.PI)*24;ell(c,x,y,1.8,1.8,'#fffaf0')}
 pth(c,'M-23 4 L-23 -38 Q-22 -52 0 -63 Q22 -52 23 -38 L23 4Z','#2a1712',LW);clip(c,'M-23 4 L-23 -38 Q-22 -52 0 -63 Q22 -52 23 -38 L23 4Z',()=>{const g=c.createLinearGradient(0,-60,0,6);g.addColorStop(0,'#1a0e0a');g.addColorStop(1,'#7a5a3a');c.fillStyle=g;c.fillRect(-30,-70,60,80);for(let x=-18;x<=18;x+=9)ln(c,[x,-66,x,-40],'#4b4f57',3);ln(c,[-22,-44,22,-44],'#4b4f57',3)});
 ell(c,0,-85,10,10,'#d8262c',LW);moon(c,-1,-85,5.4);
 for(const s of[-1,1]){const x=s*98,D=`M${x-27} 5 L${x-24} -108 L${x+24} -108 L${x+27} 5 Q${x} 16 ${x-27} 5Z`;pth(c,D,ST,LW*1.2);clip(c,D,()=>{pth(c,`M${x+6} -112 L${x+34} -112 L${x+34} 18 L${x+9} 18Z`,ST2);bricks(c,[[x-21,-22],[x-8,-44,11],[x-20,-66,9],[x-4,-86,10],[x+12,-30,10,6,ST3],[x+13,-70,9,6,ST3],[x-14,-6,9]])});pth(c,D,'',LW*1.2);
  pth(c,`M${x-3.4} -66 L${x-3.4} -80 Q${x} -87 ${x+3.4} -80 L${x+3.4} -66Z`,INK);pth(c,`M${x-29} -102 Q${x} -92 ${x+29} -102 L${x+29} -113 Q${x} -103 ${x-29} -113Z`,ST2,LW);
  const R=`M${x-33} -110 Q${x-14} -134 ${x} -162 Q${x+14} -134 ${x+33} -110 Q${x} -98 ${x-33} -110Z`;pth(c,R,TL,LW*1.2);clip(c,R,()=>{pth(c,`M${x+2} -166 L${x+40} -110 L${x+12} -98Z`,TL2);for(const y of[-122,-134])pth(c,`M${x-30} ${y} Q${x} ${y+10} ${x+30} ${y}`,'',1.5,TL2)});pth(c,R,'',LW*1.2);
  pth(c,`M${x-8} -54 L${x+8} -54 L${x+8} -24 L${x} -31 L${x-8} -24Z`,s<0?'#d8262c':TQ,LW);if(s<0)moon(c,x-1,-43,4.4)}}
const castleFlags=(c,x,y,t)=>{flag(c,x-98,y-160,26,26,15,t);flag(c,x+98,y-160,26,26,15,t+1.3)};
function slotArt(c,x,y){ell(c,x+2,y+3,41,20,'rgba(40,50,15,.3)');ell(c,x,y,38,18.5,'#a98c5c',LW*1.1);ell(c,x,y-1,31,14,'#c9ab74');const r=rng(x*7+y);for(let i=0;i<14;i++){const a=i/14*TAU,px=x+Math.cos(a)*35,py=y+Math.sin(a)*16.4;ell(c,px,py-2,6+r()*1.6,4.6+r(),r()<.5?'#cfcab8':'#b5b09d',LW*.85);ell(c,px-1.6,py-3.6,2,1.2,'#e9e5d6')}ln(c,[x-12,y+3,x-2,y+5],'#a98c5c',2);ln(c,[x+4,y-5,x+13,y-3],'#a98c5c',2)}
// zemin (bir kez çizilir)
function terrain(c){const X=-500,Y=-420,W=2300,H=1500,r=rng(11);const g=c.createLinearGradient(0,-100,0,760);g.addColorStop(0,'#8fc152');g.addColorStop(.5,'#97c858');g.addColorStop(1,'#83b648');c.fillStyle=g;c.fillRect(X,Y,W,H);
 for(let i=0;i<150;i++){const x=X+r()*W,y=Y+r()*H,s=30+r()*80;c.globalAlpha=.32;ell(c,x,y,s,s*.45,r()<.5?'#a9d668':'#79ab40',0,(r()-.5)*.5)}c.globalAlpha=1;
 // tarla
 at(c,40,600,-.06,c=>{box(c,-70,-12,120,58,8,'#c79a55',LW*.9,'#7d5a2a');for(let i=0;i<6;i++){ln(c,[-62,-4+i*9,42,-4+i*9],'#a67a3a',3);for(let x=-58;x<44;x+=11)ln(c,[x,-4+i*9,x+1,-10+i*9],'#5f9a35',2.6)}});
 // nehir
 const rv=(w,f,dx)=>{c.beginPath();for(let y=-420;y<=1080;y+=12)c.lineTo(riverX(y)-w+(dx||0),y);for(let y=1080;y>=-420;y-=12)c.lineTo(riverX(y)+w+(dx||0),y);c.closePath();c.fillStyle=f;c.fill()};
 rv(RW+9,'#6f8f3a');rv(RW+6,'#d9c08a');rv(RW+1.5,INK);rv(RW-1,'#3f9fc4');rv(RW-9,'#58b6d6',-2);rv(RW-20,'#7fcbe2',-4);
 for(let i=0;i<26;i++){const y=-400+i*56+r()*20,s=r()<.5?-1:1;if(Math.abs(y-BRY)<60)continue;const x=riverX(y)+s*(RW+2);ell(c,x,y,6+r()*5,4+r()*2,'#b9b7a8',LW*.8);ell(c,x-1.5,y-1.5,2.4,1.4,'#e0decf')}
 // yol
 const st=(w,f,oy)=>{c.beginPath();for(let i=0;i<PT.length;i+=3)c.lineTo(PT[i].x,PT[i].y+(oy||0));c.lineTo(GATE[0],GATE[1]);c.lineWidth=w;c.strokeStyle=f;c.lineCap='butt';c.lineJoin='round';c.stroke()};
 st(84,'rgba(70,90,25,.35)',4);st(77,'#8a6234');st(72,'#c99f60',1.5);st(64,'#dfbd80');st(40,'#e9cb92');
 for(let i=20;i<PT.length-10;i+=2){const p=PT[i];if(Math.abs(p.x-riverX(p.y))<66)continue;if(r()<.35){const o=(r()-.5)*56;ell(c,p.x+p.nx*o,p.y+p.ny*o,2+r()*3.4,1.4+r()*1.8,r()<.5?'#c79c5d':'#f3dcae')}if(r()<.2){const s=r()<.5?-1:1,o=s*(36+r()*4),x=p.x+p.nx*o,y=p.y+p.ny*o;if(r()<.4){ell(c,x,y,4+r()*3,3+r()*1.6,'#cfcab8',LW*.75);}else for(let k=-1;k<2;k++)ln(c,[x+k*3,y+2,x+k*4.4,y-6-r()*3],k?'#6a9c36':'#86ba48',2.2)}}
 for(let i=0;i<420;i++){const x=-300+r()*1900,y=-120+r()*900;if(nearPath(x,y).d<48||Math.abs(x-riverX(y))<46)continue;const q=r();if(q<.75)for(let k=-1;k<2;k++)ln(c,[x+k*2.6,y,x+k*4,y-5-r()*2],q<.4?'#73a63b':'#b2dc74',1.8);else ell(c,x,y,1.8,1.6,pick2(r,['#fffaf0','#f3c23c','#e98ab0']),.8)}
 // köprü (güverte)
 const bx=riverX(BRY),L=bx-62,R=bx+62;pth(c,`M${L} ${BRY-32} Q${bx} ${BRY-46} ${R} ${BRY-32} L${R} ${BRY+34} Q${bx} ${BRY+20} ${L} ${BRY+34}Z`,'#d8c59a',LW*1.2);
 clip(c,`M${L} ${BRY-32} Q${bx} ${BRY-46} ${R} ${BRY-32} L${R} ${BRY+34} Q${bx} ${BRY+20} ${L} ${BRY+34}Z`,()=>{for(let x=L-6;x<R;x+=13)for(let k=0;k<6;k++)box(c,x+(k%2)*6,BRY-40+k*13-Math.sin((x-L)/(R-L)*Math.PI)*7,11.4,11,2,k%2?'#cbb683':'#e4d3a9',1,'#a98c5c')});
 pth(c,`M${L-3} ${BRY-31} L${L-3} ${BRY-41} Q${bx} ${BRY-57} ${R+3} ${BRY-41} L${R+3} ${BRY-31} Q${bx} ${BRY-47} ${L-3} ${BRY-31}Z`,ST2,LW*1.1);
 for(const s of SLOTS)slotArt(c,s[0],s[1])}
const pick2=(r,a)=>a[r()*a.length|0];
function bridgeFront(c){const bx=riverX(BRY),L=bx-62,R=bx+62,y=BRY+34;const D=`M${L-4} ${y-10} Q${bx} ${y-25} ${R+4} ${y-10} L${R+4} ${y+7} L${bx+27} ${y+22} Q${bx+24} ${y+1} ${bx} ${y} Q${bx-24} ${y+1} ${bx-27} ${y+22} L${L-4} ${y+7}Z`;pth(c,D,ST,LW*1.2);clip(c,D,()=>{for(let x=L;x<R;x+=15)box(c,x,y-4-Math.sin((x-L)/124*Math.PI)*9,10,6,1.5,ST2);pth(c,`M${L-6} ${y-6} Q${bx} ${y-20} ${R+6} ${y-6}`,'',3,'#f4ead2')});pth(c,D,'',LW*1.2);pth(c,`M${bx-27} ${y+20} Q${bx-24} ${y+1} ${bx} ${y} Q${bx+24} ${y+1} ${bx+27} ${y+20}`,'',4.4,ST3);for(const x of[L-3,R+3]){box(c,x-6,y-19,12,28,2,'#efe1c0',LW);pth(c,`M${x-7} ${y-18} L${x} ${y-27} L${x+7} ${y-18}Z`,PB,LW)}}
