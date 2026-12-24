// ---- 3. bölüm: Boğaz Hisarı (deniz, kayıklar, iki kol) ----
const UZK=64,kiyi=x=>174+7*Math.sin(x/97+1)+4*Math.sin(x/41)+17*Math.exp(-(((x-396)/92)**2));
const HS={a:'#e6dfce',b:'#cbc2ad',d:'#a69d89',l:'#f7f2e5'};
const HSB=HS;
// yuvarlak burç: x orta, y taban, w yarıçap, h gövde, rf külah boyu
function burc(c,x,y,w,h,rf,win,HS){HS=HS||HSB;const T=y-h,D=`M${x-w} ${y} L${x-w*.93} ${T} L${x+w*.93} ${T} L${x+w} ${y} Q${x} ${y+w*.36} ${x-w} ${y}Z`;pth(c,D,HS.a,LW*1.2);
 clip(c,D,()=>{pth(c,`M${x+w*.18} ${T-4} L${x+w*1.2} ${T-4} L${x+w*1.2} ${y+w*.5} L${x+w*.24} ${y+w*.5}Z`,HS.b);pth(c,`M${x+w*.64} ${T-4} L${x+w*1.2} ${T-4} L${x+w*1.2} ${y+w*.5} L${x+w*.68} ${y+w*.5}Z`,HS.d);const r=rng(Math.abs(x*3+h|0)+7);
  for(let q=T+12;q<y+6;q+=11)for(let i=0;i<5;i++){if(r()<.55)continue;const px=x-w*.9+i*w*.38+r()*4;box(c,px,q+Math.sin((px-x+w)/(2*w)*Math.PI)*w*.12,8+r()*5,5.4,1.6,px>x+w*.1?HS.d:r()<.5?HS.l:HS.b)}
  for(const q of[.36,.7])pth(c,`M${x-w} ${T+h*q} Q${x} ${T+h*q+w*.3} ${x+w} ${T+h*q}`,'',3,'#c98a6a')});pth(c,D,'',LW*1.2);
 for(const q of win||[])pth(c,`M${x+q[0]-2.8} ${y+q[1]} l0 -9 q2.8 -7 5.6 0 l0 9Z`,'#35261f',1.2);
 pth(c,`M${x-w*1.1} ${T+7} Q${x} ${T+7+w*.3} ${x+w*1.1} ${T+7} L${x+w*1.1} ${T-7} Q${x} ${T-7+w*.3} ${x-w*1.1} ${T-7}Z`,HS.b,LW);
 const n=w>34?6:5;for(let i=0;i<n;i++){const u=i/(n-1),px=x-w*1.1+u*(w*2.2-9),py=T-6+Math.sin(u*Math.PI)*w*.15;pth(c,`M${px} ${py} l0 -8 q4.5 -5 9 0 l0 8Z`,u>.6?HS.b:HS.l,LW*.85)}
 if(rf){const Y=T-9,R=`M${x-w*.9} ${Y} Q${x-w*.42} ${Y-rf*.42} ${x} ${Y-rf} Q${x+w*.42} ${Y-rf*.42} ${x+w*.9} ${Y} Q${x} ${Y+w*.28} ${x-w*.9} ${Y}Z`;pth(c,R,PB,LW*1.2);clip(c,R,()=>{pth(c,`M${x} ${Y-rf-4} L${x+w*1.2} ${Y+10} L${x+w*.22} ${Y+14}Z`,PB2);for(const k of[-.62,-.24,.2,.58])pth(c,`M${x} ${Y-rf} Q${x+w*k*.5} ${Y-rf*.42} ${x+w*k} ${Y+w*.2}`,'',1.4,k<.1?'#b9cad2':'#50656f');pth(c,`M${x-w*.62} ${Y-3} Q${x-w*.36} ${Y-rf*.36} ${x-3} ${Y-rf*.84}`,'',2.6,'#c6d6dd')});pth(c,R,'',LW*1.2)}}
function sur(c,P,h,HS){HS=HS||HSB;const D='M'+P.map(q=>`${q[0]} ${q[1]}`).join('L')+'L'+P.slice().reverse().map(q=>`${q[0]} ${q[1]-h}`).join('L')+'Z';for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],n=Math.max(1,Math.round((b[0]-a[0])/17));for(let k=0;k<n;k++){const u=(k+.2)/n,px=lerp(a[0],b[0],u),py=lerp(a[1],b[1],u)-h+2;pth(c,`M${px} ${py} l0 -10 q5.500 -5 11 0 l0 10Z`,HS.a,LW*.9);if(HS.kar)pth(c,`M${px-1} ${py-9} q6.500 -8 13 0 q-3 4 -6.500 1.500 q-3.500 3 -6.500 -1.500Z`,HS.kar,1.4,HS.kc)}}pth(c,D,HS.a,LW*1.1);clip(c,D,()=>{const r=rng(P.length*9+h);for(let i=0;i<70;i++){const px=P[0][0]+r()*(P[P.length-1][0]-P[0][0]),py=P[0][1]-r()*(h+30);box(c,px,py,8+r()*7,5.400,1.6,r()<.6?HS.b:HS.l)}});pth(c,D,'',LW*1.1)}
function hisar(c){const HS=HSB,wall=(P,h)=>sur(c,P,h);ell(c,6,4,150,17,'rgba(20,50,50,.3)');
 burc(c,8,-50,35,122,50,[[-12,-40],[10,-64],[-6,-90]]);
 wall([[-142,-2],[-118,-8],[-70,-20]],52);wall([[-74,-20],[-26,-34]],58);wall([[30,-34],[74,-18]],58);wall([[96,-8],[146,2]],54);
 burc(c,-96,2,33,98,46,[[-14,-34],[8,-52],[-6,-74]]);burc(c,100,4,38,112,52,[[-16,-30],[12,-56],[-8,-80],[18,-26]]);
 wall([[-70,4],[0,4],[70,5]],64);
 for(const[x,f]of[[-56,'#d8262c'],[45,TQ]]){pth(c,`M${x} -52 l13 0 l0 30 l-6.500 -6 l-6.500 6Z`,f,LW*.9);if(x<0)moon(c,x+6,-41,4)}
 gateArt(c,{a:'#efe9da',b:HS.b,d:HS.d,m:HS.l})}
const PM={d:'#8a3f74'};
Object.assign(DR,{
 ergu:[[42,92,84,100],c=>{ell(c,4,1,30,9,'rgba(60,30,60,.24)');pth(c,'M-6 2 Q-4 -14 -9 -28 L-2 -25 L3 -31 L7 -27 Q4 -12 8 2 Q0 5 -6 2Z','#6b4a44',LW);const D='M-30 -30 Q-42 -43 -29 -55 Q-29 -72 -11 -73 Q1 -87 16 -77 Q34 -76 33 -58 Q43 -45 30 -33 Q20 -23 6 -28 Q-8 -20 -18 -26 Q-26 -24 -30 -30Z';pth(c,D,'#e07ab8',LW*1.1);clip(c,D,()=>{pth(c,'M40 -80 L44 -20 L-34 -18 Q-10 -26 8 -38 Q28 -50 22 -80Z','#bb5396');const r=rng(9);for(let i=0;i<46;i++){const x=-34+r()*70,y=-80+r()*56;ell(c,x,y,2+r()*2.400,1.800+r()*1.600,x+y>-22?'#cf68a8':r()<.5?'#f7b9da':'#ee97c8')}ell(c,-12,-61,9,6,'#f7b9da');ell(c,5,-71,6,4,'#f7b9da')});pth(c,D,'',LW*1.1)},{sw:.9}],
 fistik:[[46,104,92,112],c=>{ell(c,4,1,30,8,'rgba(20,40,40,.26)');pth(c,'M-5 2 Q-2 -26 -5 -54 L-16 -66 L-11 -68 L-1 -58 L2 -70 L6 -69 L5 -57 L16 -66 L19 -63 L6 -50 Q4 -24 7 2 Q0 5 -5 2Z','#a06a44',LW);const D='M-39 -62 Q-44 -76 -26 -81 Q-14 -96 4 -92 Q22 -95 28 -80 Q44 -75 38 -62 Q22 -55 6 -59 Q-10 -54 -22 -58 Q-34 -56 -39 -62Z';pth(c,D,'#4f9f55',LW*1.1);clip(c,D,()=>{pth(c,'M44 -90 L46 -50 L-36 -50 Q-6 -58 10 -66 Q26 -74 22 -96Z','#33783f');ell(c,-20,-73,10,4.600,'#7cc070');ell(c,-2,-84,9,4,'#7cc070');ell(c,14,-76,6,3,'#62ad5e')});pth(c,D,'',LW*1.1)},{sw:.7}],
 yali:[[76,104,152,116],(c,v)=>{const W=[['#c65c4c','#9c3f35','#fffaf0','#a84a3d'],['#fdf6e4','#dccfae','#3f8fae','#eadfc4'],['#a8d2de','#79adc0','#fffaf0','#8fc0cf']][v];ell(c,5,3,64,11,'rgba(20,40,40,.28)');
  box(c,-54,-31,108,34,2,HS.a,LW*1.1);c.fillStyle=HS.b;c.fillRect(28,-30,25,32);bricks(c,[[-50,-6,10,5,HS.b],[-16,-27,9,5,HS.b],[33,-6,10,5,HS.d]]);pth(c,'M-9 3 L-9 -14 Q0 -24 9 -14 L9 3Z',WD2,LW);ln(c,[0,-19,0,3],INK,1.3);for(const x of[-45,-29,18,35])pth(c,`M${x} -8 L${x} -19 Q${x+5} -25 ${x+10} -19 L${x+10} -8Z`,'#3b2a2a',LW*.8);
  const U='M-62 -29 L-62 -64 L62 -64 L62 -29Z';pth(c,U,W[0],LW*1.1);c.fillStyle=W[1];c.fillRect(26,-63,35,33);for(let y=-58;y<-30;y+=5.500)ln(c,[-60,y,60,y],W[3],1.1);
  const P=(x,y)=>{box(c,x,y,11,18,1.500,'#33364a',LW*.8);ln(c,[x+5.500,y,x+5.500,y+18],W[2],1.7);ln(c,[x,y+8,x+11,y+8],W[2],1.7);ln(c,[x-1.500,y+19.500,x+12.500,y+19.500],W[2],2)};for(const x of[-54,-38,27,43])P(x,-56);
  box(c,-20,-68,40,41,2,W[0],LW*1.1);c.fillStyle=W[1];c.fillRect(9,-67,10,39);for(const x of[-16,-5.500,5])P(x,-58);pth(c,'M-20 -27 L-13 -18 L13 -18 L20 -27Z',WD2,LW*.9);
  const R='M-73 -60 L-46 -86 L46 -86 L73 -60 Q0 -53 -73 -60Z';pth(c,R,TL,LW*1.1);clip(c,R,()=>{pth(c,'M24 -92 L80 -92 L80 -50 L32 -50Z',TL2);for(let y=-81;y<-54;y+=7)for(let x=-74+(y%2?4:0);x<74;x+=9)pth(c,`M${x} ${y} q4.5 5 9 0`,'',1.3,TL2)});pth(c,R,'',LW*1.1);
  pth(c,'M-27 -63 L0 -84 L27 -63 Q0 -57 -27 -63Z',TL,LW);pth(c,'M2 -82 L25 -63 L9 -61Z',TL2);for(const x of[-37,29]){box(c,x,-98,9,15,1.500,HS.a,LW);box(c,x-2,-100,13,4,1.500,HS.b,LW*.8)}}],
 kiz:[[66,112,132,132],c=>{pth(c,'M-58 5 Q-62 -7 -46 -11 L46 -11 Q62 -7 58 5 Q30 15 0 14 Q-32 15 -58 5Z','#9c9a8e',LW);const r=rng(4);for(let i=0;i<17;i++){const x=-55+i*6.900,w=5+r()*3;ell(c,x,6+Math.sin(i/16*Math.PI)*6,w,w*.62,r()<.5?'#b9b7a8':'#cfcabb',LW*.8);ell(c,x-1.500,4.500+Math.sin(i/16*Math.PI)*6,w*.4,w*.2,'#eceadd')}
  box(c,-50,-24,100,19,2,HS.a,LW*1.1);c.fillStyle=HS.b;c.fillRect(22,-23,27,17);for(let x=-44;x<44;x+=12)pth(c,`M${x} -7 L${x} -13 Q${x+4} -19 ${x+8} -13 L${x+8} -7Z`,'#5b4a40',1.3);
  box(c,-45,-45,48,22,1.500,'#fdf6e4',LW);c.fillStyle='#dccfae';c.fillRect(-9,-44,11,20);for(const x of[-40,-29,-18])box(c,x,-39,6.500,9,1.200,'#33364a',1.4);pth(c,'M-50 -43 L-40 -56 L0 -56 L8 -43 Q-20 -39 -50 -43Z',TL,LW);pth(c,'M-12 -56 L0 -56 L8 -43 L-6 -42Z',TL2);
  const D='M2 -22 L4 -72 L36 -72 L38 -22Z';pth(c,D,'#fbf3e0',LW*1.1);clip(c,D,()=>{c.fillStyle='#dccfae';c.fillRect(24,-74,20,60)});pth(c,D,'',LW*1.1);for(const q of[[10,-60],[22,-60],[10,-42],[22,-42]])pth(c,`M${q[0]} ${q[1]+10} l0 -8 q3.500 -5 7 0 l0 8Z`,'#33364a',1.4);
  box(c,-2,-77,44,6,1.500,HS.b,LW);for(let x=0;x<42;x+=6)ln(c,[x,-77,x,-83],INK,1.5);ln(c,[-2,-83.500,42,-83.500],INK,2);box(c,8,-91,24,15,1.500,'#fdf6e4',LW);c.fillStyle='#dccfae';c.fillRect(23,-90,8,13);for(const x of[11,18,25])box(c,x,-88,4.500,9,1,'#33364a',1.2);pth(c,'M4 -90 Q4 -103 20 -106 Q36 -103 36 -90 Q20 -86 4 -90Z',PB,LW);pth(c,'M22 -106 Q36 -103 36 -90 L26 -88 Q30 -98 22 -106Z',PB2);ell(c,13,-98,2.200,4,'rgba(255,255,255,.5)',0,.5)},{ns:1}],
 ag:[[40,46,80,54],c=>{ell(c,3,2,33,5,'rgba(20,40,40,.24)');for(const x of[-32,0,32]){ln(c,[x,3,x,-38],INK,5);ln(c,[x,3,x,-38],WD,2.6)}const D='M-32 -35 Q-16 -29 0 -35 Q16 -29 32 -35 L30 -9 Q16 0 1 -8 Q-14 1 -30 -9Z';c.save();c.globalAlpha=.4;pth(c,D,'#3f7f8f');c.restore();clip(c,D,()=>{for(let i=-60;i<60;i+=7){ln(c,[i,-40,i+30,4],'#e9dcc0',1.1);ln(c,[i+30,-40,i,4],'#e9dcc0',1.1)}});pth(c,D,'',1.6);for(const q of[[-24,-6],[-8,-4],[9,-5],[24,-6]])ell(c,q[0],q[1],3,3,'#f0a93a',1.2)},{ns:1}],
 sepet:[[24,24,48,32],c=>{ell(c,2,2,19,5,'rgba(20,40,40,.26)');const S=(x,y)=>{pth(c,`M${x-9} ${y-9} L${x+9} ${y-9} L${x+7} ${y+1} L${x-7} ${y+1}Z`,'#c9924e',LW*.9);ln(c,[x-8,y-4,x+8,y-4],'#8a5f38',1.3);for(const q of[[-5,-11,-.3],[1,-12,.2],[6,-10,.5]])at(c,x+q[0],y+q[1],q[2],c=>pth(c,'M-6 0 Q0 -4 5 0 L8 -3 L8 3 L5 0 Q0 4 -6 0Z','#bcd6e2',1.2))};S(-9,0);S(11,2)},{ns:1}],
 baba:[[14,40,28,48],c=>{ell(c,2,2,9,3,'rgba(20,40,40,.26)');box(c,-5,-22,10,25,2.500,'#8a6248',LW);box(c,-6.500,-25,13,6,2,'#6b4a34',LW);pth(c,'M-6 -10 Q0 -5 6 -10','',2.4,'#e9dcc0')},{ns:1}],
 sandal:[[1,1,2,2],()=>{},{ns:1,an(c,o,tm){const y=o.y+Math.sin(tm*1.9+o.x)*1.8;c.globalAlpha=.3;ell(c,o.x,o.y+8,34*o.s,6,'#0d3b52');c.globalAlpha=1;at(c,o.x,y,Math.sin(tm*1.4+o.x)*.035,c=>{const f=o.v?'#2f8f9a':'#c0392f';pth(c,'M-32 -8 Q0 -1 34 -11 Q26 8 12 10 L-14 10 Q-28 8 -32 -8Z',f,LW);pth(c,'M-32 -8 Q0 -1 34 -11 L31 -5 Q0 4 -30 -3Z','#fffaf0',LW*.8);pth(c,'M-27 -9 Q0 -3 28 -12 Q0 -14 -27 -9Z','#7d4d27',1.4);ln(c,[-8,-9,14,2],INK,3.6);ln(c,[-8,-9,14,2],'#c9924e',1.8)},o.s)}}],
 kedi:[[1,1,2,2],()=>{},{ns:1,an(c,o,tm){const f=(tm*.8+o.x*.1)%1*10|0;shd(c,o.x,o.y,7);put(c,spr('kedi'+o.v+f,20,32,40,38,c=>{const[a,b]=[['#eba24c','#c97b2a'],['#4d4f5e','#34353f'],['#c9c4bb','#99938a']][o.v],w=Math.sin(f/10*TAU);pth(c,`M-6 -3 Q-13 -3 ${-13-w*2} -10 Q${-14-w*4} -15 ${-10-w*4} -17`,'',4.600);pth(c,`M-6 -3 Q-13 -3 ${-13-w*2} -10 Q${-14-w*4} -15 ${-10-w*4} -17`,'',2.4,a);pth(c,'M-8 1 Q-10 -12 -1 -16 Q8 -13 7 1Z',a,LW*.9);pth(c,'M3 1 Q8 -6 5 -13 L7 -8 L7 1Z',b);ln(c,[2,0,2,-6],b,1.4);pth(c,'M-4 -23 L-5 -29 L0 -26 L5 -26 L9 -29 L9 -22 Q10 -14 2.500 -14 Q-5 -14 -4 -23Z',a,LW*.9);const bl=f===3;for(const x of[0,6])bl?ln(c,[x-1.200,-20,x+1.200,-20],INK,1.2):ell(c,x,-20,1.2,1.5,INK);ell(c,3.200,-17.600,1,.8,'#e98a9a')}),o.x,o.y,20,32,0,o.s)}}]
});
// balıkçı: savaşa aldırmaz, her haritada bir su bulur (dx,dy: şamandıranın yeri)
function balikci(c,X,Y,tm,dx,dy,al){const tg=Math.sin(tm*.9)>.86;shd(c,X,Y,8);chr(c,'bal',X,Y,1,G&&G.over==='win'?{c:tm}:{i:tm*.26});const bx=X+(dx||62),by=Y+(dy==null?-20:dy)+Math.sin(tm*2.2)*1.3+(tg?3:0);c.lineWidth=1.1;c.strokeStyle='rgba(255,255,255,.85)';c.beginPath();c.moveTo(X+34,Y-54);c.quadraticCurveTo(X+56,Y-40,bx,by-4);c.stroke();if(QL>0)ripple(c,bx,by+2,(tm*(tg?1.8:.6))%1,al||(tg?14:9));ell(c,bx,by,2.6,3.2,'#e5483c',1.2);ell(c,bx,by-1.600,2,1.200,'#fff')}
// uzaktaki cami silueti ve geçen yük kayığı
function cami(c,x,y,s){at(c,x,y,0,c=>{const I='#6f908c';for(const q of[-26,26]){pth(c,`M${q-1.6} 0 L${q-1.600} -34 L${q} -46 L${q+1.600} -34 L${q+1.600} 0Z`,'#f2f3ea',.9,I);ln(c,[q-3,-26,q+3,-26],I,1.3)}pth(c,'M-19 0 L-19 -12 L19 -12 L19 0Z','#f2f3ea',.9,I);for(const q of[-12,12])pth(c,`M${q-7} -11 Q${q-7} -19 ${q} -20 Q${q+7} -19 ${q+7} -11Z`,'#b5cdd0',.9,I);pth(c,'M-13 -13 Q-13 -29 0 -31 Q13 -29 13 -13Z','#a8c4c8',.9,I);ln(c,[0,-31,0,-36],I,1.1);for(const q of[-12,-4,4,12])ell(c,q,-5,1.200,2,'#7fa09c')},s)}
function yelK(c){pth(c,'M-36 -7 Q-38 -16 -46 -21 L-27 -13 L30 -13 L46 -23 Q41 -8 34 2 Q0 8 -30 2Z','#b5733f',2);ln(c,[-35,-8,38,-9],'#f3c23c',2);ln(c,[-3,-10,-3,-66],INK,4);ln(c,[-3,-10,-3,-66],WD,2);pth(c,'M0 -63 Q31 -50 36 -17 Q16 -12 0 -15Z','#fffaf0',2);pth(c,'M20 -48 Q34 -34 36 -17 Q30 -14 22 -14 Q28 -32 20 -48Z','#e4d8bd');pth(c,'M-6 -58 Q-25 -38 -28 -17 Q-15 -13 -6 -15Z','#f4ead2',2);pth(c,'M-3 -67 L-17 -62 L-3 -58Z','#d8262c',1.4)}
function yunus(c,x,y,tm,T,s,p){const q=((tm+(p||0))%T)/1.5;if(q<1){const a=q*Math.PI,X=x-36+q*72,Y=y-Math.sin(a)*34+8;c.save();c.beginPath();c.rect(x-100,y-90,200,93);c.clip();at(c,X,Y,-Math.cos(a)*.95,c=>{pth(c,'M-22 2 Q-10 -12 8 -9 Q20 -7 28 1 Q20 5 10 5 Q-6 8 -22 2Z','#6f97ad',1.9);pth(c,'M-19 2.500 Q-4 3 10 1 Q20 0 26 1.500 Q19 4.500 10 4.500 Q-6 7 -19 2.500Z','#eaf5f7');pth(c,'M0 -9 L-6 -18 L8 -9Z','#567c92',1.6);pth(c,'M-20 2 L-32 -5 L-28 2 L-32 9Z','#567c92',1.6);ell(c,17,-2.500,1.300,1.300,INK)},s||1);c.restore()}if(q<.5)ripple(c,x-36,y+2,q*2,20);if(q>.9&&q<1.7)ripple(c,x+36,y+2,(q-.9)/.8,24)}
// suya yansıma: arka plandan ters dilimler
function yansi(c,y0,h,al,tm){const B=V.bg,w=B.width/V.s,x=-V.ox/V.k,n=h/4|0;for(let i=0;i<n;i++){const sy=(y0-(i+1)*4)*V.s+V.oy*V.dpr;if(sy<0)break;c.globalAlpha=al*(1-i/n);c.drawImage(B,0,sy,B.width,4*V.s,x+Math.sin(tm*1.9+i*.85)*(.8+i*.24),y0+i*4,w,4.500)}c.globalAlpha=1}
function yansiS(c,v,x,y,ox,oy,h,al,tm){const w=v.width/V.s,n=h/4|0;for(let i=0;i<n;i++){const sy=(oy-(i+1)*4/.62)*V.s;if(sy<0)break;c.globalAlpha=al*(1-i/n*.8);c.drawImage(v,0,sy,v.width,4/.62*V.s,x-ox+Math.sin(tm*1.9+i*.85)*(.8+i*.2),y+i*4,w,4.500)}c.globalAlpha=1}
LV.bogaz=(()=>{const T_=[[700,334],[782,286],[866,266],[934,304],[944,380],[884,440],[846,502],[892,558],[992,560],[1084,524],[1152,456],[1162,384],[1162,304]],S_=[[396,196],[400,248],[444,300],[526,330],[616,352],...T_];
 const KY=[];for(let x=-300;x<=1600;x+=20)KY.push([x,kiyi(x),.5+1.15*Math.exp(-(((x-398)/88)**4))]);const kum=x=>x>286&&x<512;
 return{id:'bogaz',alt:1,ways:[{way:[[-460,424],[-300,424],[-120,422],[40,420],[150,416],[250,446],[340,502],[440,522],[530,484],[578,412],[628,358],...T_],d0:[-60,421],s0:[-220,423]},{way:S_,d0:[396,206],s0:[396,196],from:[397,220]},{way:[[420,-70],[410,20],[400,110],...S_],d0:[396,206],s0:[418,-60],from:[397,220],sea:1}],
 boat:[[[-150,104],[334,172]],[[1120,130],[458,174]],[[-150,88],[396,140]]],boatT:6.4,
 gate:[1162,300],cs:.83,flag:421,hero:[1076,520],gold:330,mul:1.12,boss:1.12,introD:-6,marks:[[156,352],[396,132,1]],
 slots:[[112,332],[296,316],[500,238],[372,412],[472,424],[690,240],[706,428],[806,370],[962,470],[1026,330],[756,510],[1216,520]],
 waves:[
 [['esk',12,1,0,0]],
 [['esk',10,.5,0,1]],
 [['atl',12,.7,0,0],['esk',10,.9,3,1]],
 [['zir',8,1.7,0,0],['esk',15,.8,2,1]],
 [['atl',18,.5,0,0],['zir',5,1,2,1],['zir',5,1,13,1]],
 [['ota',7,2,0,0],['esk',20,.6,2,1]],
 [['zir',12,1.1,0,0],['ota',5,1,3,1],['atl',14,.5,10,0]],
 [['peh',3,5,0,0],['zir',10,1.3,3,1],['esk',16,.6,6,0]],
 [['peh',3,5,0,0],['ota',7,1.6,2,0],['peh',2,1,6,1],['atl',20,.4,14,0],['zir',10,1.3,16,1]],
 [['esk',20,.8,0,1],['ota',8,1.5,2,0],['tep',1,1,10,2],['zir',10,1.3,14,0],['peh',2,6,24,0],['atl',16,.45,34,0]]],
 castle:hisar,cbox:[172,262,344,288],sh:['#10323a',.21,.55,.28],dust:'#f7f1de',vg:'radial-gradient(ellipse at 46% 12%,rgba(210,246,255,.2) 0,rgba(210,246,255,0) 46%,rgba(12,52,74,.32) 100%)',
 cflags(c,x,y,t){flag(c,8,-229,26,28,16,t);flag(c,-96,-150,24,24,14,t+1.1);flag(c,100,-167,24,24,14,t+2)},
 go(h,x,y){y=Math.max(y,kiyi(x)+16);if(y<322&&x>1040)y=324;return{x,y,way:[{x,y}]}},
 folk:[{k:'kad',home:[18,300],pts:[[18,300],[64,306],[112,288],[170,300],[214,294]],v:16,ph:2},{k:'koy',home:[640,612],pts:[[640,612],[600,590],[560,604],[500,596]],v:16,ph:10},{k:'koy',home:[1130,640],pts:[[1130,640],[1090,612],[1040,622],[1000,612]],v:15,ph:21}],
 decor(A){
  [['kiz',776,112,.9],['yali',18,292,.92,0],['yali',214,284,.88,1],['baba',84,196,.8],['baba',152,192,.8],['sandal',206,166,.95,0],['sandal',132,160,.8,1],['ag',274,232,.9],['sepet',96,214,.9],['kedi',70,206,.9,0],['fistik',116,268,.95],['cyp',-54,284,1],['cyp',-40,298,.8],
   ['ergu',560,250,1],['fistik',600,214,1],['cyp',640,206,.8],['cyp',656,214,.65],['ergu',780,214,1],['fistik',850,208,1.05],['ergu',914,222,.85],['cyp',980,240,.95],['cyp',996,250,.75],['rock',700,196,.8],['rock',930,192,.9],['rock',548,200,.7],['bush',610,262,.9],['tulip',596,288,1],['tulip',744,232,1],['tulip',850,226,.9],
   ['tulip',206,350,1],['tulip',232,362,.9],['bush',186,372,.8],['ergu',30,350,.8],['bush',330,250,.8],['tulip',346,268,.9],['cyp',420,360,.8],['tulip',446,362,1],['bush',560,392,.8],['tulip',540,408,.9],['rock',300,412,.8],
   ['bush',760,440,.9],['tulip',660,470,1],['tulip',640,448,.9],['ergu',628,440,.9],['tulip',870,350,1],['bush',866,384,.8],['cyp',760,350,.8],['rock',1010,424,.8],['tulip',1040,410,1],['ergu',1072,440,.85],['tulip',1016,494,.9],['bush',936,506,.8],
   ['cesme',596,572,1],['yali',690,640,.95,2],['kedi',628,584,.9,2],['ergu',776,612,1],['tulip',556,560,1],['tulip',566,584,.9],['ergu',500,606,.95],['yali',398,664,.95,1],['fistik',300,626,1],['cyp',478,630,.9],['tulip',660,560,1],
   ['yali',1172,652,.95,0],['fistik',1290,626,1],['ergu',1060,626,.9],['cyp',1100,640,.8],['tulip',1130,590,1],['cyp',1290,480,1],['cyp',1306,492,.8],['ergu',1256,440,.9],['tulip',1226,424,1],['bush',1290,380,1],['fistik',1330,360,1],['rock',1262,352,.8],['kedi',1236,612,.9,1],['bush',860,622,.9],['tulip',900,628,1]].forEach(a=>A(...a));
  const r=rng(41),far=(x,y)=>nearPath(x,y).d>78&&SLOTS.every(s=>hyp(s[0]-x,s[1]-y)>74);for(let i=0;i<800;i++){const x=-420+r()*2120,y=150+r()*820;if(y<kiyi(x)+16||!(y>690||x<-70||x>1350)||!far(x,y)||DEC.some(d=>hyp(d.x-x,(d.y-y)*1.5)<44))continue;const q=r();A(q<.3?'cyp':q<.58?'fistik':q<.8?'ergu':'bush',x,y,.8+r()*.35)}},
 ground(c){const r=rng(23),X=-520,W=2340;
  // karşı kıyı: puslu tepeler, ağaçlar, camiler, yalılar
  c.fillStyle='#c8e8e6';c.fillRect(X,-700,W,800);const hl=(y,a,f,k)=>{const q=[];for(let x=X;x<=X+W;x+=20)q.push(`${x} ${y+a*Math.sin(x/150+k)+a*.5*Math.sin(x/61+k*2)}`);pth(c,new Path2D(`M${X} 90L`+q.join('L')+`L${X+W} 90Z`),f)};
  const row=(y,s,st,ks)=>{for(let x=X+r()*st;x<X+W;x+=st*(.6+r()*.8)){const k=pick2(r,ks);at(c,x,y+(r()-.5)*9,0,c=>DR[k][1](c,0),s*(.85+r()*.3))}},haze=a=>{c.fillStyle=`rgba(200,232,230,${a})`;c.fillRect(X,-700,W,800)};
  hl(-152,16,'#a6d2c4',1);row(-140,.24,20,['cyp','pine','plane']);haze(.2);hl(-100,15,'#8cc49f',2.2);row(-88,.27,22,['plane','pine','fistik']);haze(.16);hl(-52,13,'#7dba84',3.7);row(-42,.3,24,['plane','ergu','cyp']);haze(.12);hl(-8,8,'#74b06f',5);row(8,.31,26,['plane','fistik','ergu','cyp']);haze(.1);cami(c,604,50,1.02);cami(c,-90,50,.9);cami(c,1396,50,.95);hl(36,4,'#8cc56f',6.4);cami(c,930,52,.9);
  row(50,.24,64,['plane','ergu','cyp','fistik']);for(let x=X+20;x<X+W;x+=34+r()*30){if(Math.abs(x-604)<40||Math.abs(x-930)<36)continue;const k=r()<.72?'yali':'house';at(c,x,58+r()*2,0,c=>DR[k][1](c,r()*3|0),.3+r()*.05)}haze(.14);
  c.fillStyle='#e9dfc6';c.fillRect(X,58,W,6);ln(c,[X,64,X+W,64],'rgba(43,60,70,.55)',1.8);
  // deniz
  const g=c.createLinearGradient(0,UZK,0,196);g.addColorStop(0,'#93d6de');g.addColorStop(.22,'#5dbace');g.addColorStop(.66,'#3799ba');g.addColorStop(1,'#3da6bd');c.fillStyle=g;c.fillRect(X,UZK,W,170);
  for(let i=0;i<150;i++){const x=X+r()*W,q=r(),y=72+q*96,w=(10+r()*34)*(.5+q);c.globalAlpha=.24+r()*.2;ell(c,x,y,w,1+q*1.3,r()<.6?'#a9e4ea':'#2a86a8')}c.globalAlpha=1;
  const kl=(w,f,al,dy)=>{c.save();c.globalAlpha=al;c.lineWidth=w;c.strokeStyle=f;c.lineJoin='round';c.beginPath();for(let x=X;x<=X+W;x+=12)c.lineTo(x,kiyi(x)+(dy||0));c.stroke();c.restore()};kl(58,'#54bccb',.45);kl(36,'#7ad3d3',.55);kl(18,'#b2ece4',.7);
  let d=`M${X} 1300L`;for(let x=X;x<=X+W;x+=12)d+=`${x} ${kiyi(x)}L`;const LP=new Path2D(d+`${X+W} 1300Z`),lg=c.createLinearGradient(0,160,0,780);lg.addColorStop(0,'#b4d878');lg.addColorStop(.4,'#9fcd68');lg.addColorStop(.75,'#92c25e');lg.addColorStop(1,'#74a84c');pth(c,LP,lg,LW*1.1);
  c.save();c.clip(LP);patches(c,r,64,['#b9e07c','#c4e68a'],.5,46,96);patches(c,r,54,['#8cbe58','#82b352'],.46,30,74);patches(c,r,26,['#f0b4d4'],.2,24,40);
  pth(c,blob(r,398,220,142,46,13,.22),'#dcc089');pth(c,blob(r,398,216,134,42,13,.22),'#f2ddab');c.save();c.beginPath();c.rect(282,150,234,90);c.clip();kl(17,'#d2b67e',.9,2);kl(8,'#b99c68',.6);c.restore();
  for(let i=0;i<46;i++){const x=290+r()*216,y=kiyi(x)+16+r()*30;ell(c,x,y,1.4+r()*2.2,1+r()*1.2,pick2(r,['#fffaf0','#d8bb84','#c9a86e','#e9a88a']),.7,0,'rgba(90,60,30,.6)')}c.restore();
  // rıhtım taşları
  for(let x=-420;x<1720;x+=15){if(kum(x+7))continue;const a=Math.atan2(kiyi(x+15)-kiyi(x),15);at(c,x,kiyi(x),a,c=>{box(c,0,-4,14.500,10+r()*2,2.4,pick2(r,[HS.a,HS.b,'#d8d0bd']),LW*.8);ln(c,[2.500,-1.500,11,-1.500],HS.l,1.8)})}
  // iskele
  for(const[x,y]of[[36,156],[70,156]]){ln(c,[x,y,x,y+20],INK,8);ln(c,[x,y,x,y+20],'#6b4a34',5)}for(let y=150;y<194;y+=7){box(c,31,y,44,6.400,1.500,pick2(r,['#c9924e','#b9813f','#d6a25e']),LW*.8);ell(c,35,y+3.200,.8,.8,INK);ell(c,71,y+3.200,.8,.8,INK)}
  roads(c,{sh:'#2f4f33',edge:'#7a705e',rim:'#a99d86',base:'#bfb39b',mid:'#c7bca4',hi:'#d3c9b3',rut:'#aea289',st:['#d6cfbf','#bdb5a2','#e3ddcf'],sth:'#f7f3e8',g1:'#bfe47c',g2:'#6fa848'},r);
  // arnavut kaldırımı
  for(const R of ROUTES)for(let i=R.i0+3;i<R.pt.length;i+=3){const q=R.pt[i];if(!R.uq[i]||q.y<232&&q.x<520&&r()<.6)continue;const a=Math.atan2(q.nx,-q.ny)+Math.PI,od=(i/3|0)%2?4.500:0;for(let o=-28+od;o<=28;o+=9.400){if(r()<.07)continue;const e=1-Math.abs(o)/80,w=5.300*e+r()*.8,h=4.300*e+r()*.6;at(c,q.x+q.nx*o+(r()-.5)*1.500,q.y+q.ny*o+(r()-.5)*1.500,a,c=>{ell(c,.7,1,w,h,'rgba(70,58,44,.4)');ell(c,0,0,w,h,pick2(r,['#d3c8b2','#c4b89f','#ddd4c1','#b7ab93','#cbbfa6']));ell(c,-w*.24,-h*.3,w*.5,h*.3,'rgba(255,252,240,.5)')})}}
  for(let i=0;i<150;i++){const q=r()*r(),x=398+(r()-.5)*92,y=kiyi(398)+q*74;c.globalAlpha=.85-q*.7;ell(c,x,y,6+r()*13,3+r()*5,pick2(r,['#f2ddab','#ecd49c','#f7e6bd']),0,(r()-.5)*.5)}c.globalAlpha=1;
  for(let i=0;i<620;i++){const x=-300+r()*1900,y=190+r()*640;if(y<kiyi(x)+14||nearPath(x,y).d<50||kum(x)&&y<262)continue;const q=r();if(q<.62)blade(c,x,y,6+r()*4,q<.3?'#b4de72':'#c6e88a',q<.3?'#74a944':'#8bbb56');else if(q<.8)ell(c,x,y,2,1.300,pick2(r,['#f7b9da','#e98ac0','#fffaf0']),.6,r()*3,'rgba(120,60,100,.5)');else{const f=pick2(r,['#fffaf0','#ffd9ec','#f7e07a']);for(let k=0;k<5;k++)ell(c,x+Math.cos(k*1.257)*2.4,y+Math.sin(k*1.257)*1.8,1.7,1.3,f,.5,0,'#8a7a5a');ell(c,x,y,1.2,1,'#e0a11a')}}
  for(const s of SLOTS)slotArt(c,s[0],s[1],{sh:'rgba(30,55,35,.3)',ring:'#a39a86',in:'#c9bfa8',hi:'#d9d0bc',a:'#e3ddcf',b:'#bdb5a2',h:'#fbf8ef',d:'rgba(40,40,34,.34)'})},
 act(D,tm){D.push([170,9,c=>balikci(c,52,166,tm)])},
 low(c,tm){if(QL>1)yansi(c,UZK,42,.42,tm);
  // geçen yük kayığı ve yansıması
  const sp=W0+520,q=((tm+30)*17)%(sp*1.25);if(q<sp){const x=W0+240-q,y=92+Math.sin(tm*1.3)*1.2,v=spr('yelk',50,72,100,84,yelK);if(QL>0)yansiS(c,v,x,98,50*.66,72*.66,32,.26,tm);c.globalAlpha=.8;ln(c,[x+26,y+5,x+58,y+8],'#fff',1.8);c.globalAlpha=1;put(c,v,x,y,50,72,1,.66)}
  if(QL>1){const o=DEC.find(d=>d.k==='kiz');if(o)yansiS(c,decSpr(o),o.x,o.y+12,66*.9,112*.9,44,.3,tm)}
  // ışıltı, kıyı köpüğü
  c.lineCap='round';c.strokeStyle='rgba(255,255,255,.62)';c.lineWidth=1.9;c.beginPath();for(let i=0;i<34;i++){const u=(i*37%100)/100,y=74+u*92,x=((i*173+tm*(5+u*9))%1760)-240,w=(4+(i*7)%7)*(.6+u*.7)*(.55+.45*Math.sin(tm*1.6+i));if(w<1.5)continue;c.moveTo(x-w,y);c.quadraticCurveTo(x,y+2.4,x+w,y)}c.stroke();
  for(const[a,w,o,p]of[[.85,3.4,5,0],[.42,2.2,13,1.7]]){c.globalAlpha=a;c.lineWidth=w;c.strokeStyle='#fff';c.beginPath();for(let i=0;i<KY.length;i++){const[x,y,b]=KY[i],z=y-o*b-(1+Math.sin(tm*1.25+p+x*.004))*3.400*b+Math.sin(x*.09+tm*.8+p)*1.4;i?c.lineTo(x,z):c.moveTo(x,z)}c.stroke()}c.globalAlpha=1;
  if(QL>0){yunus(c,600,124,tm,13,.9,0);yunus(c,632,116,tm,13,.72,-.45);yunus(c,936,132,tm,19,.8,7)}},
 hi(c,tm){if(QL>0){flock(c,tm,{k:'marti',n:5,y:96,v:58,t:15,s:1,p:9});for(let i=0;i<3;i++){const a=tm*(.62+i*.09)+i*2.2,R=60+i*16,x=112+Math.cos(a)*R*1.5,y=112+Math.sin(a)*R*.34;birdS(c,'marti',x,y,tm*(1.1+i*.2),Math.sin(a)>0,.92)}}
  if(QL>1){// uçuşan erguvan yaprakları
   for(let i=0;i<16;i++){const x=((i*131+tm*(17+i%5*4))%1500)-90,y=((i*89+tm*(13+i%4*3))%460)+190;c.globalAlpha=.9;ell(c,x+Math.sin(tm*1.7+i)*9,y,2.700,1.600,i%2?'#f7b9da':'#e98ac0',.7,tm*1.4+i,'rgba(140,60,110,.5)')}c.globalAlpha=1;flutter(c,656,470,tm,0);flutter(c,590,300,tm+2,3)}}}})();
